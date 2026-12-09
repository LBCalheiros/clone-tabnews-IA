"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "theme";

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getStoredTheme() {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const syncTheme = () => {
      const stored = getStoredTheme();
      setTheme(stored ?? (mediaQuery.matches ? "dark" : "light"));
    };

    syncTheme();
    mediaQuery.addEventListener("change", syncTheme);
    return () => mediaQuery.removeEventListener("change", syncTheme);
  }, []);

  const toggleTheme = () => {
    const current = theme ?? getSystemTheme();
    const next = current === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = next;
    setTheme(next);

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignora erro de armazenamento em modos restritos do navegador.
    }
  };

  const isDark = theme === "dark";
  const label =
    theme === null
      ? "Alternar tema"
      : isDark
        ? "Alternar para tema claro"
        : "Alternar para tema escuro";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={theme === null ? undefined : isDark}
    >
      <span aria-hidden="true">
        {theme === null ? "◐" : isDark ? "☀" : "☾"}
      </span>
      <span>{theme === null ? "Tema" : isDark ? "Claro" : "Escuro"}</span>
    </button>
  );
}
