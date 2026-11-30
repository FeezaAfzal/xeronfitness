import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = "", showLabel = false }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      type="button"
      className={`p-2 rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-2 group ${
        isDark
          ? "bg-neutral-900 border border-neutral-800 hover:border-amber-500/80 text-amber-400 hover:text-amber-300 shadow-sm hover:shadow-amber-500/20"
          : "bg-slate-100 border border-slate-300 hover:border-indigo-500 text-indigo-600 hover:text-indigo-800 shadow-sm"
      } ${className}`}
      title={isDark ? "Switch to Bright Mode" : "Switch to Dark Mode"}
      aria-label={isDark ? "Switch to Bright Mode" : "Switch to Dark Mode"}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-amber-400 group-hover:rotate-45 transition-transform duration-300 filter drop-shadow-[0_0_6px_rgba(251,191,36,0.6)]" />
      ) : (
        <Moon className="w-5 h-5 text-indigo-600 group-hover:-rotate-12 transition-transform duration-300 filter drop-shadow-[0_0_6px_rgba(79,70,229,0.4)]" />
      )}
      {showLabel && (
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-200">
          {isDark ? "BRIGHT MODE" : "DARK MODE"}
        </span>
      )}
    </button>
  );
};
