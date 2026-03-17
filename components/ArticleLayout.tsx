"use client";

import { CitationPopover } from "@/components/CitationPopover";
import { ReadingProgressBar } from "@/components/ReadingProgressBar";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TableOfContents } from "@/components/TableOfContents";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ZoomableTable } from "@/components/ZoomableTable";
import type { ArticleData, Block, InlineToken, ReferenceItem } from "@/lib/article";
import { parseParagraphTokens } from "@/lib/article";
import { Fragment, useEffect, useMemo, useState } from "react";

interface ArticleLayoutProps {
  article: ArticleData;
}

function renderParagraphTokens(
  tokens: InlineToken[],
  referenceCount: number,
  references: Record<number, ReferenceItem>
) {
  return tokens.map((token, index) => {
    if (token.type === "text") {
      return <Fragment key={`text-${index}`}>{token.value}</Fragment>;
    }

    const hasReference = token.index <= referenceCount;
    const refItem = references[token.index];
    const supNode = (
      <sup className={`citation-sup ${hasReference ? "" : "citation-muted"}`.trim()}>{token.index}</sup>
    );

    if (!hasReference) {
      return (
        <span key={token.anchorId} id={token.anchorId}>
          {supNode}
        </span>
      );
    }

    return (
      <CitationPopover
        key={token.anchorId}
        index={token.index}
        content={refItem?.label || "Nguồn trích dẫn"}
      >
        <a
          id={token.anchorId}
          href={`#ref-${token.index}`}
          className="citation-link"
          aria-label={`Chú thích ${token.index}`}
        >
          {supNode}
        </a>
      </CitationPopover>
    );
  });
}

function renderBlock(
  block: Block,
  key: string,
  citationFirstAnchorByIndex: Record<number, string>,
  referenceCount: number,
  references: Record<number, ReferenceItem>,
  currentUrl: string
) {
  if (block.type === "paragraph") {
    return (
      <div key={key} className="article-paragraph">
        {renderParagraphTokens(block.tokens, referenceCount, references)}
      </div>
    );
  }

  if (block.type === "quote") {
    return (
      <blockquote
        key={key}
        className="border-l-[3px] border-[var(--accent)] pl-5 font-serif text-lg italic leading-relaxed text-[var(--navy)]"
      >
        <div className="mb-2">{block.text}</div>
        <footer className="mt-2 text-sm not-italic tracking-wide text-[var(--burgundy)]">- {block.citation}</footer>
      </blockquote>
    );
  }

  if (block.type === "table") {
    return (
      <div key={key} className="my-10">
        <ZoomableTable>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm md:text-[0.98rem]">
              <thead className="bg-[var(--navy)] text-[var(--paper)]">
                <tr>
                  {block.headers.map((header) => (
                    <th key={header} className="px-6 py-4 font-serif text-base font-semibold tracking-wide">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr
                    key={`${key}-row-${rowIndex}`}
                    className={rowIndex % 2 === 0 ? "bg-transparent" : "bg-[var(--paper-muted)]/40"}
                  >
                    {row.map((cell, cellIndex) => (
                      <td
                        key={`${key}-row-${rowIndex}-cell-${cellIndex}`}
                        className="border-t border-[var(--line)] px-6 py-4 align-top leading-relaxed text-[var(--ink-soft)]"
                      >
                        {renderParagraphTokens(parseParagraphTokens(cell, new Map(), new Map()), referenceCount, references)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ZoomableTable>
      </div>
    );
  }

  return (
    <div key={key} className="border-t border-[var(--line)] pt-12" id="references">
      <ol className="mt-8 space-y-5 text-[0.95rem] leading-relaxed text-[var(--ink-soft)] max-w-[85ch]">
        {block.items.map((item, index) => (
          <li key={`${item.url}-${index}`} id={`ref-${index + 1}`} className="flex gap-4 group">
            <span className="flex-shrink-0 font-serif font-bold text-[var(--burgundy)]/80 w-6">{index + 1}.</span>
            <div>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-[var(--accent)]/40 decoration-1 underline-offset-4 transition-all hover:decoration-[var(--burgundy)] hover:text-[var(--burgundy)]"
              >
                {item.label}
              </a>
              {citationFirstAnchorByIndex[index + 1] ? (
                <a
                  href={`#${citationFirstAnchorByIndex[index + 1]}`}
                  className="reference-backlink opacity-0 group-hover:opacity-100 transition-opacity ml-2 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--burgundy)]/10 text-[var(--burgundy)] text-xs hover:bg-[var(--burgundy)] hover:text-white"
                  aria-label={`Quay lại chú thích ${index + 1}`}
                  title="Quay lại vị trí trích dẫn đầu tiên"
                >
                  ↑
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-20 rounded-2xl bg-[var(--paper-muted)] border border-[var(--line)] p-8 md:p-10 max-w-[85ch] shadow-sm relative overflow-hidden">
        <div className="flex items-center gap-2 mb-6 text-[var(--burgundy)]">
          <div className="w-1 h-4 bg-[var(--burgundy)] rounded-full" />
          <h5 className="text-lg font-serif font-bold uppercase tracking-widest">Trích dẫn bài luận này</h5>
        </div>
        <div className="space-y-6">
          <div className="relative group">
            <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--ink-soft)]/60 font-black mb-3 ml-1">Định dạng APA</div>
            <div className="text-[0.92rem] p-5 bg-[var(--paper)]/60 border border-[var(--line)] rounded-xl select-all leading-relaxed shadow-inner font-medium text-[var(--ink-soft)]">
              Hội Thánh Công Giáo. ({new Date().getFullYear()}). <span className="italic">Sự Hài Hòa giữa Đức Tin và Lý Trí trong Công Giáo</span>. Catholic Academic Press. Truy cập từ {currentUrl}
            </div>
            <div className="absolute top-2 right-4 text-[10px] text-[var(--burgundy)]/30 font-serif italic opacity-0 group-hover:opacity-100 transition-opacity">Select to copy</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ArticleLayout({ article }: ArticleLayoutProps) {
  const [url, setUrl] = useState("https://ductinlytri.vn");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== "undefined") {
      setUrl(window.location.href);
    }
  }, []);

  const referencesMap = useMemo(() => {
    const map: Record<number, ReferenceItem> = {};
    article.sections.forEach((section) => {
      section.blocks.forEach((block) => {
        if (block.type === "references") {
          block.items.forEach((item, idx) => {
            map[idx + 1] = item;
          });
        }
      });
    });
    return map;
  }, [article.sections]);

  return (
    <div className="w-full px-4 pb-24 pt-8 sm:px-8 lg:px-10 lg:pl-[22rem] xl:pr-16">
      <ReadingProgressBar />
      <ThemeToggle />
      <TableOfContents items={article.sections.map(({ id, title, level }) => ({ id, title, level }))} />

      <header className="relative border-b border-[var(--line)] pb-12 pt-6 text-navy md:pb-16 lg:pr-24">
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03] dark:opacity-[0.07]"
          aria-hidden
          style={{
            backgroundImage: "url('https://www.transparenttextures.com/patterns/paper.png')",
          }}
        />
        
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-4">
            <div className="h-px w-8 bg-burgundy/40" />
            <span className="font-serif text-xs font-bold uppercase tracking-[0.3em] text-burgundy/80">
              Báo Cáo Nghiên Cứu Chuyên Sâu
            </span>
          </div>

          <div className="space-y-6">
            <h1 className="max-w-[18ch] font-serif text-4xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-5xl md:text-[3.85rem]">
              {article.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-burgundy/70">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-burgundy/40" />
                Ấn bản Học thuật 2026
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-burgundy/40" />
                Dữ liệu Huấn Quyền
              </span>
            </div>

            <div className="max-w-[75ch] border-l-2 border-accent pl-6 text-base leading-relaxed text-[var(--ink-soft)] md:text-[1.1rem]">
              {article.subtitle}
            </div>
          </div>
        </div>
      </header>

      <main className="article-body mt-10 space-y-14 md:space-y-16">
        {article.sections.map((section) => {
          const isReferences = section.blocks.some((b) => b.type === "references");
          const content = (
            <section id={section.id} className="scroll-mt-28 space-y-6">
              {section.level === 2 ? (
                <h2 className="border-b border-[var(--line)] pb-2 text-[1.6rem] leading-tight text-navy md:text-[2.05rem]">
                  {section.title}
                </h2>
              ) : (
                <h3 className="pb-1 text-[1.3rem] leading-tight text-burgundy md:text-[1.62rem]">
                  {section.title}
                </h3>
              )}

              <div className="space-y-5 md:space-y-6">
                {section.blocks.map((block, index) =>
                  renderBlock(
                    block,
                    `${section.id}-${index}`,
                    article.citationFirstAnchorByIndex,
                    article.referenceCount,
                    referencesMap,
                    url
                  )
                ) || []}
              </div>
            </section>
          );

          if (isReferences) {
            return <div key={section.id}>{content}</div>;
          }

          return <ScrollReveal key={section.id}>{content}</ScrollReveal>;
        })}
      </main>
    </div>
  );
}
