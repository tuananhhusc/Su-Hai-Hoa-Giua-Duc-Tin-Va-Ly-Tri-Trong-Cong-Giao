// This file should contain pure types and functions that don't depend on node:fs or path
// to avoid bundling issues in Client Components.

export type InlineToken =
  | { type: "text"; value: string }
  | { type: "citation"; index: number; anchorId: string };

export type Block =
  | { type: "paragraph"; tokens: InlineToken[] }
  | { type: "quote"; text: string; citation: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "references"; items: ReferenceItem[] };

export type HeadingLevel = 2 | 3;

export interface ReferenceItem {
  label: string;
  url: string;
}

export interface ArticleSection {
  id: string;
  title: string;
  level: HeadingLevel;
  blocks: Block[];
}

export interface ArticleData {
  title: string;
  subtitle: string;
  sections: ArticleSection[];
  citationFirstAnchorByIndex: Record<number, string>;
  referenceCount: number;
}

interface QuotePattern {
  key: string;
  pattern: RegExp;
  citation: string;
}

export const ARTICLE_FILENAME = "ductinlytri.txt";

export const quotePatterns: QuotePattern[] = [
  {
    key: "fides-et-ratio",
    pattern: /Đức tin và lý trí được ví như đôi cánh giúp tâm trí con người vươn cao lên trong sự chiêm nghiệm chân lý\./i,
    citation: "Thánh Gioan Phaolô II, Fides et Ratio"
  },
  {
    key: "augustine-credo",
    pattern: /Credo ut intellegam \(Tôi tin để tôi hiểu\) và Intellego ut credam \(Tôi hiểu để tôi tin\)\./i,
    citation: "Thánh Augustinô"
  },
  {
    key: "ccc-human-capable-of-god",
    pattern: /"Con người có khả năng đón nhận Thiên Chúa"/i,
    citation: "Sách Giáo Lý Hội Thánh Công Giáo"
  },
  {
    key: "open-the-doors",
    pattern: /"Đừng sợ\. Hãy mở rộng cửa"/i,
    citation: "Thánh Gioan Phaolô II"
  }
];

export const citationPattern = /\d{1,2}(?=(?:\s|[),.;:!?'"”]|$))/g;

export function slugify(input: string): string {
  const base = input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

  return base || "section";
}

export function createUniqueSlug(input: string, seen: Map<string, number>): string {
  const base = slugify(input);
  const count = seen.get(base) ?? 0;
  seen.set(base, count + 1);
  return count === 0 ? base : `${base}-${count + 1}`;
}

export function pickHeadingLevel(line: string): HeadingLevel {
  if (line.includes(":") || line.split(/\s+/).length >= 7 || line === line.toUpperCase()) {
    return 2;
  }

  return 3;
}

export function isLikelyHeading(line: string, nextLine: string): boolean {
  if (!line || line.length > 100 || line.length < 3) {
    return false;
  }

  // Not a heading if it ends with standard punctuation
  if (/[.!?]$/.test(line)) {
    return false;
  }

  // Skip URLs
  if (/https?:\/\//i.test(line)) {
    return false;
  }

  // Very short lines or pure numbers are likely not headings in this doc
  if (/^\d+$/.test(line)) {
    return false;
  }

  // If the next line is very long or ends with punctuation, this is likely a heading
  if (!nextLine) {
    return true;
  }

  const isNextLong = nextLine.length > 120;
  const isNextSentence = /[.!?]$/.test(nextLine);
  
  return isNextLong || isNextSentence;
}

export function parseReference(line: string): ReferenceItem | null {
  const urlMatch = line.match(/https?:\/\/\S+$/);
  if (!urlMatch) {
    return null;
  }

  const url = urlMatch[0];
  const label = line.slice(0, urlMatch.index).replace(/[,\s]+$/, "").trim();
  if (!label) {
    return null;
  }

  return { label, url };
}

export function parseParagraphTokens(
  line: string,
  citationCounts: Map<number, number>,
  firstCitations: Map<number, string>
): InlineToken[] {
  const tokens: InlineToken[] = [];
  let cursor = 0;

  for (const match of line.matchAll(citationPattern)) {
    const value = match[0];
    if (!value || typeof match.index !== "number") {
      continue;
    }

    const start = match.index;
    const end = start + value.length;
    const prev = start > 0 ? line[start - 1] : "";
    const beforePrev = start > 1 ? line[start - 2] : "";
    if (!prev || /\s/.test(prev) || /\d/.test(prev)) {
      continue;
    }

    // Avoid parsing decimals like 3.14 as citations.
    if (prev === "." && /\d/.test(beforePrev)) {
      continue;
    }

    const number = Number.parseInt(value, 10);
    if (!Number.isFinite(number) || number <= 0) {
      continue;
    }

    if (start > cursor) {
      tokens.push({ type: "text", value: line.slice(cursor, start) });
    }

    const count = (citationCounts.get(number) ?? 0) + 1;
    citationCounts.set(number, count);
    const anchorId = `cite-${number}-${count}`;
    if (!firstCitations.has(number)) {
      firstCitations.set(number, anchorId);
    }

    tokens.push({ type: "citation", index: number, anchorId });
    cursor = end;
  }

  if (cursor < line.length) {
    tokens.push({ type: "text", value: line.slice(cursor) });
  }

  if (tokens.length === 0) {
    return [{ type: "text", value: line }];
  }

  return tokens;
}

export function maybeInsertQuote(blocks: Block[], line: string, emitted: Set<string>): void {
  for (const quote of quotePatterns) {
    if (emitted.has(quote.key)) {
      continue;
    }

    const match = line.match(quote.pattern);
    if (!match) {
      continue;
    }

    const text = match[0].replace(/^"|"$/g, "").trim();
    blocks.push({ type: "quote", text, citation: quote.citation });
    emitted.add(quote.key);
  }
}
