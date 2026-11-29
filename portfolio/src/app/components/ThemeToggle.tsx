"use client";

import { FiMoon, FiSun } from "react-icons/fi";

// Both icons are always rendered and CSS picks one from data-theme,
// so server and client markup match and there is no hydration flicker.
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    const favicon = document.getElementById("favicon") as HTMLLinkElement | null;
    if (favicon) favicon.href = `/favicon-${next}.svg`;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle color theme"
      className="-m-2 grid place-items-center rounded-md p-2 text-muted transition-colors hover:text-fg"
    >
      <FiMoon className="h-4 w-4 [[data-theme=dark]_&]:hidden" />
      <FiSun className="hidden h-4 w-4 [[data-theme=dark]_&]:block" />
    </button>
  );
}
