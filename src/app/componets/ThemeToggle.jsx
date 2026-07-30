"use client";

import { useEffect, useState } from "react";

function getPreferredTheme() {
  const systemPrefersDark =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
  return systemPrefersDark ? "dark" : "light";
}

function safeGetLocalStorageTheme() {
  try {
    if (typeof window === "undefined") return null;
    if (!window.localStorage) return null;
    return window.localStorage.getItem("theme");
  } catch {
    return null;
  }
}

function safeSetLocalStorageTheme(value) {
  try {
    if (typeof window === "undefined") return;
    if (!window.localStorage) return;
    window.localStorage.setItem("theme", value);
  } catch {
    // storage blocked (privacy/extension). Ignore.
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const stored = safeGetLocalStorageTheme();
    const initial = stored ?? getPreferredTheme();
    setTheme(initial);
    applyTheme(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyTheme = (t) => {
    if (t === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.style.setProperty("--background", "#000000");
      document.documentElement.style.setProperty("--foreground", "#ededed");
      document.body.classList.add("dark");
      document.documentElement.style.setProperty(
        "--dot-color",
        "rgba(255,255,255,0.25)"
      );
    } else {
      document.documentElement.classList.remove("dark");
      document.body.classList.remove("dark");
      document.documentElement.style.setProperty("--background", "#ffffff");
      document.documentElement.style.setProperty("--foreground", "#171717");
      document.documentElement.style.setProperty("--dot-color", "rgba(0,0,0,0.25)");
    }
  };

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    safeSetLocalStorageTheme(next);
    applyTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-purple-900/20 hover:bg-purple-900/35 border border-white/10"
    >
      {theme === "dark" ? (
        <i className="ri-moon-line text-2xl text-white"></i>
      ) : (
        <i className="ri-sun-line text-2xl text-yellow-400"></i>
      )}
    </button>
  );
}
