"use client";

import { ReactNode, useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

interface CitationPopoverProps {
  children: ReactNode;
  content: string;
  index: number;
}

export function CitationPopover({ children, content, index }: CitationPopoverProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const updatePosition = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setPosition({
        top: rect.top + window.scrollY - 10,
        left: rect.left + rect.width / 2
      });
    }
  };

  useEffect(() => {
    if (isVisible) {
      updatePosition();
      window.addEventListener("scroll", updatePosition);
      window.addEventListener("resize", updatePosition);
    }
    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, [isVisible]);

  const popoverContent = isVisible && (
    <span
      className="fixed z-[300] -translate-x-1/2 -translate-y-full px-5 py-4 rounded-2xl border border-[var(--line)] bg-[var(--paper)]/95 shadow-2xl backdrop-blur-md pointer-events-none w-[300px] sm:w-[340px] transition-all duration-200 animate-in fade-in slide-in-from-bottom-2 flex gap-4"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`
      }}
    >
      <span className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-[var(--burgundy)] text-[var(--paper)] text-[0.8rem] font-bold font-serif shadow-sm">
        {index}
      </span>
      <span className="text-[1rem] leading-relaxed text-[var(--ink)] font-medium block">
        {content}
      </span>
      <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[var(--paper)] border-r border-b border-[var(--line)] rotate-45" />
    </span>
  );

  return (
    <span
      className="inline-block relative"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      ref={triggerRef}
    >
      {children}
      {mounted && typeof document !== "undefined" && 
        createPortal(popoverContent, document.getElementById("portal-root") || document.body)}
    </span>
  );
}
