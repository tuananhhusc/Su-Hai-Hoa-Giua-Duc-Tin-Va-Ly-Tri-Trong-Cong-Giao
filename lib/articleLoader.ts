import { promises as fs } from "node:fs";
import path from "node:path";
import { 
  ARTICLE_FILENAME, 
  ArticleData, 
  ArticleSection, 
  ReferenceItem, 
  createUniqueSlug, 
  pickHeadingLevel, 
  isLikelyHeading, 
  parseReference, 
  maybeInsertQuote, 
  parseParagraphTokens 
} from "./article";

export async function loadArticle(): Promise<ArticleData> {
  const articlePath = path.join(process.cwd(), ARTICLE_FILENAME);
  const raw = await fs.readFile(articlePath, "utf8");
  const lines = raw.split(/\r?\n/).map((line) => line.trim());
  const firstNonEmpty = lines.find((line) => line.length > 0) ?? "Khảo luận thần học";
  const sections: ArticleSection[] = [];
  const slugCounter = new Map<string, number>();
  const emittedQuotes = new Set<string>();
  const citationCounts = new Map<number, number>();
  const citationFirstAnchors = new Map<number, string>();
  let referenceCount = 0;

  const getNextNonEmpty = (startIndex: number): string => {
    for (let i = startIndex; i < lines.length; i += 1) {
      if (lines[i]) {
        return lines[i];
      }
    }
    return "";
  };

  let current: ArticleSection | null = null;

  for (let i = lines.indexOf(firstNonEmpty) + 1; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmedLine = line.trim();
    if (!trimmedLine) {
      continue;
    }

    const normalizedLine = trimmedLine.toLowerCase().replace(/\s+/g, " ");

    if (normalizedLine === "nguon trich dan" || normalizedLine === "nguồn trích dẫn") {
      if (current) {
        sections.push(current);
        current = null;
      }

      const items: ReferenceItem[] = [];
      for (let j = i + 1; j < lines.length; j += 1) {
        const candidate = lines[j];
        if (!candidate) continue;
        const parsed = parseReference(candidate);
        if (parsed) {
          items.push(parsed);
        }
      }
      referenceCount = items.length;

      sections.push({
        id: createUniqueSlug("Nguồn trích dẫn", slugCounter),
        title: "Nguồn trích dẫn",
        level: 2,
        blocks: [{ type: "references", items }]
      });
      break;
    }

    if (normalizedLine === "tieu chi phan tich" || normalizedLine === "tiêu chí phân tích") {
      if (!current) {
        current = {
          id: createUniqueSlug("Bảng so sánh", slugCounter),
          title: "Bảng so sánh",
          level: 3,
          blocks: []
        };
      }

      const tableCells: string[] = [];
      let cursor = i;
      while (cursor < lines.length) {
        const tableLine = lines[cursor].trim();
        if (!tableLine) {
          cursor += 1;
          continue;
        }

        if (tableLine.startsWith("Học thuyết của Aquinô")) {
          break;
        }

        tableCells.push(tableLine);
        cursor += 1;
      }

      const headers = tableCells.slice(0, 3);
      const rows: string[][] = [];
      for (let idx = 3; idx < tableCells.length; idx += 3) {
        const row = tableCells.slice(idx, idx + 3);
        if (row.length === 3) {
          rows.push(row);
        }
      }

      if (headers.length === 3 && rows.length > 0) {
        current.blocks.push({ type: "table", headers, rows });
      }

      i = cursor - 1;
      continue;
    }

    const nextLine = getNextNonEmpty(i + 1);
    if (isLikelyHeading(line, nextLine)) {
      if (current) {
        sections.push(current);
      }

      current = {
        id: createUniqueSlug(line, slugCounter),
        title: line,
        level: pickHeadingLevel(line),
        blocks: []
      };
      continue;
    }

    if (!current) {
      current = {
        id: createUniqueSlug("Nội dung mở đầu", slugCounter),
        title: "Nội dung mở đầu",
        level: 2,
        blocks: []
      };
    }

    maybeInsertQuote(current.blocks, line, emittedQuotes);
    current.blocks.push({
      type: "paragraph",
      tokens: parseParagraphTokens(line, citationCounts, citationFirstAnchors)
    });
  }

  if (current) {
    sections.push(current);
  }

  return {
    title: firstNonEmpty,
    subtitle:
      "Khảo luận thần học đa chiều về truyền thống trí thức Công giáo, từ nền tảng kinh điển đến các vấn đề khoa học và công nghệ đương đại.",
    sections,
    citationFirstAnchorByIndex: Object.fromEntries(citationFirstAnchors),
    referenceCount
  };
}
