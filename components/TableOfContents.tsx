"use client";

import { List, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { HeadingLevel } from "@/lib/article";

interface TocItem {
  id: string;
  title: string;
  level: HeadingLevel;
}

interface TableOfContentsProps {
  items: TocItem[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const [isOpen, setIsOpen] = useState(false);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const observed = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (observed.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 1]
      }
    );

    observed.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [items]);

  if (!mounted) return null;

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-[60] flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--paper)] text-[var(--burgundy)] shadow-2xl transition-all hover:scale-110 active:scale-95 lg:hidden"
        aria-label="Mục lục"
      >
        <List size={24} />
      </button>

      {/* Mobile Overlay/Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end lg:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsOpen(false)}
          />
          <aside className="relative h-full w-[85%] max-w-sm border-l border-[var(--line)] bg-[var(--paper)] p-8 shadow-2xl animate-in slide-in-from-right duration-500">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-6 top-6 rounded-full p-2 text-[var(--ink-soft)] hover:bg-black/5"
            >
              <X size={24} />
            </button>
            <div className="flex items-center gap-2 mb-8 mt-4">
              <div className="w-1.5 h-4 bg-[var(--burgundy)] rounded-full" />
              <p className="font-serif text-lg uppercase tracking-widest font-bold text-[var(--burgundy)]">Mục lục</p>
            </div>
            <nav className="max-h-[calc(100vh-8rem)] overflow-y-auto">
              <ul className="space-y-2">
                {items.map((item) => {
                  const isActive = item.id === activeId;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setIsOpen(false)}
                        className={[
                          "block rounded-xl px-4 py-3 text-[1rem] leading-snug transition-all duration-300",
                          item.level === 3 ? "ml-4 text-[0.95rem] opacity-80" : "font-semibold",
                          isActive
                            ? "bg-[var(--burgundy)] text-[var(--paper)] shadow-xl"
                            : "text-[var(--ink-soft)] hover:bg-[var(--burgundy)]/5"
                        ].join(" ")}
                      >
                        {item.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>
        </div>
      )}

      {/* Desktop TOC */}
      <aside className="hidden lg:block lg:fixed lg:left-6 lg:top-24 lg:z-30 lg:w-[18rem] 2xl:left-10 animate-in fade-in duration-700">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--paper-muted)]/90 p-6 shadow-soft backdrop-blur-xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-4 bg-[var(--burgundy)] rounded-full" />
            <p className="font-serif text-sm uppercase tracking-widest font-bold text-[var(--burgundy)]">Mục lục</p>
          </div>
          <nav className="max-h-[calc(100vh-12rem)] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-[var(--line)]">
            <ul className="space-y-1">
              {items.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={[
                        "block rounded-xl px-4 py-2 text-[0.9rem] leading-snug transition-all duration-300",
                        item.level === 3 ? "ml-4 text-[0.85rem] opacity-80" : "font-medium",
                        isActive
                          ? "bg-[var(--burgundy)] text-[var(--paper)] shadow-lg shadow-burgundy/20 translate-x-1"
                          : "text-[var(--ink-soft)] hover:bg-[var(--burgundy)]/5 hover:text-[var(--burgundy)] hover:translate-x-1"
                      ].join(" ")}
                    >
                      {item.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}
