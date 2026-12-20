"use client";

import { useThemeStore } from "@/store/useThemeStore";

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();
  return (
    <button
      aria-label="Toggle color mode"
      onClick={toggleTheme}
      className="p-2 text-slate-600 dark:text-gray-700 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center"
      type="button"
    >
      <span aria-hidden="true" className="text-xl leading-none">
        {theme === "dark" ? "☀︎" : "☾"}
      </span>
    </button>
  );
}
