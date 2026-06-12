"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = stored ?? (systemPrefersDark ? "dark" : "light");
    setTheme(initial);
    applyTheme(initial);
  }, []);

  const applyTheme = (theme) => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.style.setProperty("--background", "#000000");
      document.documentElement.style.setProperty("--foreground", "#ededed");
      document.body.classList.add("dark");
      document.documentElement.style.setProperty("--dot-color", "rgba(255,255,255,0.25)");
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
    localStorage.setItem("theme", next);
    applyTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className="hidden lg:inline-flex items-center justify-center px-4 py-2 rounded-full bg-purple-900/20 hover:bg-purple-900/35 border border-white/10"
    >
      {theme === "dark" ? (
        <i className="ri-moon-line text-2xl text-white"></i>
      ) : (
        <i className="ri-sun-line text-2xl text-yellow-400"></i>
      )}
    </button>
  );
}
