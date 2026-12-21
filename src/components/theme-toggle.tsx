"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("theme-change", callback);
  window.addEventListener("storage", callback);
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", callback);
  return () => {
    window.removeEventListener("theme-change", callback);
    window.removeEventListener("storage", callback);
    media.removeEventListener("change", callback);
  };
}

function getThemeSnapshot() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch (error) {
    console.warn("Theme preference could not be read.", error);
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, () => "light");
  const dark = theme === "dark";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  function toggleTheme() {
    const next = !dark;
    const nextTheme = next ? "dark" : "light";
    try {
      localStorage.setItem("theme", nextTheme);
    } catch (error) {
      console.warn("Theme preference could not be saved.", error);
    }
    document.documentElement.setAttribute("data-theme", nextTheme);
    window.dispatchEvent(new Event("theme-change"));
  }

  return (
    <button
      className="icon-button"
      onClick={toggleTheme}
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
      aria-pressed={dark}
    >
      <span className={`theme-icon moon-icon${dark ? " hidden" : ""}`} aria-hidden="true">
        <Moon size={18} />
      </span>
      <span className={`theme-icon sun-icon${dark ? "" : " hidden"}`} aria-hidden="true">
        <Sun size={18} />
      </span>
    </button>
  );
}
