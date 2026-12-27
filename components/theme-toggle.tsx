"use client";

import { useEffect, useSyncExternalStore } from "react";

/*
  The site follows the system's theme. The button overrides it, and picking
  the system's own theme again goes back to following it. The script in the
  layout applies a saved choice before the first paint.
*/

const KEY = "theme";
const PAPER = { light: "#ffffff", dark: "#111214" };
const listeners = new Set<() => void>();

type Theme = keyof typeof PAPER;

function systemQuery(): MediaQueryList {
  return window.matchMedia("(prefers-color-scheme: dark)");
}

function systemTheme(): Theme {
  return systemQuery().matches ? "dark" : "light";
}

function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  return chosen === "dark" || chosen === "light" ? chosen : systemTheme();
}

function subscribe(listener: () => void) {
  const query = systemQuery();
  listeners.add(listener);
  query.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    query.removeEventListener("change", listener);
  };
}

function choose(theme: Theme) {
  const root = document.documentElement;
  const follow = theme === systemTheme();
  if (follow) delete root.dataset.theme;
  else root.dataset.theme = theme;
  try {
    if (follow) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
  } catch {
    // Storage may be disabled; the choice then lasts until the page is left.
  }
  listeners.forEach((listener) => listener());
}

export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(subscribe, currentTheme, () => null);

  // The browser's own bars take the colour of the page.
  useEffect(() => {
    if (!theme) return;
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute("content", PAPER[theme]));
  }, [theme]);

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Dark theme"
      aria-pressed={theme === "dark"}
      onClick={() => choose(currentTheme() === "dark" ? "light" : "dark")}
    >
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
        <circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5z" fill="currentColor" />
      </svg>
    </button>
  );
}
