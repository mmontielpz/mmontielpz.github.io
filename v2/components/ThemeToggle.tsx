"use client";

import { useEffect, useSyncExternalStore } from "react";

const storageKey = "ml-theme";
const themeChange = "portfolio-theme-change";

function getTheme() {
  return window.localStorage.getItem(storageKey) === "light" ? "light" : "dark";
}

function subscribe(onThemeChange: () => void) {
  window.addEventListener(themeChange, onThemeChange);
  window.addEventListener("storage", onThemeChange);
  return () => {
    window.removeEventListener(themeChange, onThemeChange);
    window.removeEventListener("storage", onThemeChange);
  };
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "dark" as const);
  const next = theme === "dark" ? "light" : "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = () => {
    window.localStorage.setItem(storageKey, next);
    window.dispatchEvent(new Event(themeChange));
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      {next === "light" ? "Light" : "Dark"}
    </button>
  );
}
