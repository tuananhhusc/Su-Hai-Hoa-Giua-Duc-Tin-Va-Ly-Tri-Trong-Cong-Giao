"use client";

import { Maximize2, X } from "lucide-react";
import { useState, ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";

interface ZoomableTableProps {
  children: ReactNode;
}

export function ZoomableTable({ children }: ZoomableTableProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isZoomed) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isZoomed]);

  const toggleZoom = () => setIsZoomed(!isZoomed);

  const modalContent = isZoomed && (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-xl" 
        onClick={toggleZoom} 
      />
      
      <div className="relative w-full max-w-[95vw] max-h-[90vh] bg-[var(--paper)] rounded-2xl shadow-2xl border border-[var(--line)] flex flex-col overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--line)] bg-[var(--paper-muted)]/50 z-10">
          <h3 className="font-serif font-bold text-[var(--navy)] text-xl">Phân tích chuyên sâu</h3>
          <button
            onClick={toggleZoom}
            className="p-2.5 rounded-full hover:bg-black/10 transition-colors text-[var(--ink)] bg-[var(--paper)] shadow-sm border border-[var(--line)]"
            aria-label="Đóng"
          >
            <X size={22} />
          </button>
        </div>
        
        <div className="flex-1 overflow-auto p-4 md:p-12">
          <div className="min-w-full inline-block align-middle">
            {children}
          </div>
        </div>
        
        <div className="px-6 py-3 border-t border-[var(--line)] bg-[var(--paper-muted)]/30 text-right">
          <p className="text-xs text-[var(--ink-soft)] font-serif italic">Ấn bản học thuật Catholic Academic Edition</p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="group relative">
        <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={toggleZoom}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--burgundy)] text-[var(--paper)] text-xs font-bold shadow-lg hover:scale-105 active:scale-95 transition-all"
            aria-label="Phóng to bảng"
          >
            <Maximize2 size={14} />
            Phóng to
          </button>
        </div>
        <div className="overflow-hidden rounded-xl border border-[var(--line)] shadow-sm">
          {children}
        </div>
      </div>

      {mounted && isZoomed && typeof document !== "undefined" && 
        createPortal(modalContent, document.getElementById("portal-root") || document.body)}
    </>
  );
}
