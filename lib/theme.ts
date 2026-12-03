"use client";

import { useSyncExternalStore } from "react";
import { THEME_COLOR, THEME_KEY, type Theme } from "./theme-script";

export type { Theme };

const read = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
};

export function setTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "dark") root.dataset.theme = "dark";
  else delete root.dataset.theme;

  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLOR[theme]);

  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be blocked; the theme still applies for this visit.
  }
}

/** The current theme, kept in sync with the data-theme attribute. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "light");
}
