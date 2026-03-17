"use client";

import { useEffect, useState } from "react";

export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const windowScroll = window.scrollY;
      const totalHeight = scrollHeight - clientHeight;

      if (totalHeight > 0) {
        setProgress((windowScroll / totalHeight) * 100);
      }
    };

    window.addEventListener("scroll", updateProgress);
    window.addEventListener("resize", updateProgress);
    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="fixed left-0 top-0 z-[100] h-1.5 w-full bg-paper-muted/30 pointer-events-none">
      <div
        className="h-full bg-burgundy transition-all duration-150 ease-out shadow-[0_0_12px_rgba(95,29,47,0.6)]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
