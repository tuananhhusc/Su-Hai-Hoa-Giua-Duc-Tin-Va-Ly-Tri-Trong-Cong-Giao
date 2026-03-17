"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Check initial theme
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const initialTheme = savedTheme || systemTheme;
    
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  if (!mounted) return (
    <div className="fixed top-6 right-6 z-50 w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--paper)]/80 backdrop-blur-md animate-pulse" />
  );

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "fixed top-6 right-6 z-50 flex items-center justify-center w-12 h-12 rounded-2xl border border-[var(--line)] bg-[var(--paper)]/90 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 active:scale-95 group overflow-hidden",
        theme === "dark" 
          ? "border-slate-700 shadow-indigo-500/10" 
          : "border-amber-200 shadow-amber-500/10"
      )}
      aria-label="Chuyển chế độ sáng/tối"
    >
      {/* Background Glow Effect */}
      <div className={cn(
        "absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500",
        theme === "dark" ? "bg-indigo-500" : "bg-amber-500"
      )} />

      <div className="relative w-6 h-6 z-10">
        <Sun 
          className={cn(
            "absolute inset-0 text-amber-500 transition-all duration-700 cubic-bezier(0.4, 0, 0.2, 1)",
            theme === "dark" ? "-rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
          )} 
          strokeWidth={2.5}
        />
        <Moon 
          className={cn(
            "absolute inset-0 text-indigo-400 transition-all duration-700 cubic-bezier(0.4, 0, 0.2, 1)",
            theme === "dark" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0"
          )} 
          strokeWidth={2.5}
        />
      </div>

      <div className="absolute -bottom-full group-hover:bottom-2 left-0 right-0 text-center transition-all duration-300 pointer-events-none">
        <span className="text-[8px] uppercase tracking-tighter font-black text-[var(--ink)]/40">
           Theme
        </span>
      </div>
    </button>
  );
}
