"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { setTheme, useTheme } from "@/lib/theme";

export const SECTIONS = [
  { id: "intro", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

/** The section nearest the top third of the screen. */
const useActiveSection = () => {
  const [active, setActive] = useState<SectionId>("intro");

  useEffect(() => {
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting);
        }
        const current = SECTIONS.find(({ id }) => visible.get(id));
        if (current) setActive(current.id);
      },
      // A thin band a third of the way down the screen.
      { rootMargin: "-33% 0px -66% 0px" },
    );
    for (const { id } of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active;
};

/** Floating bar: jump to a section, and switch theme. */
const Toolbar = () => {
  const active = useActiveSection();
  const theme = useTheme();

  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-4 left-1/2 z-30 flex max-w-[calc(100%-24px)] -translate-x-1/2 items-center gap-0.5 rounded-full border border-line bg-bg-raised/90 p-1.5 shadow-lg backdrop-blur-md"
    >
      <ul className="flex items-center gap-0.5">
        {SECTIONS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={`block rounded-full px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent ${
                active === id
                  ? "bg-primary text-on-primary"
                  : "text-ink-muted hover:bg-ink/5 hover:text-ink"
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <span aria-hidden className="mx-1 h-5 w-px bg-line" />

      <button
        type="button"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        title={theme === "dark" ? "Light theme" : "Dark theme"}
        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-ink/5 hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
      >
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      </button>
    </nav>
  );
};

export default Toolbar;
