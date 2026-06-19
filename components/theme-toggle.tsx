"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted ? resolvedTheme === "dark" : true;

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="grid h-10 w-10 place-items-center rounded-full border border-slate-300/70 bg-white/70 text-slate-900 shadow-sm backdrop-blur transition hover:border-cobalt hover:text-cobalt dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:border-cyanblue dark:hover:text-cyanblue"
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
