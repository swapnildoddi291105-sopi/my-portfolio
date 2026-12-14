"use client";

import { Sparkles, Terminal } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface NavbarProps {
  mode: "story" | "builder";
  onToggleMode: () => void;
}

const NAV_LINKS = [
  { href: "#journey", num: "02", label: "Journey" },
  { href: "#projects", num: "03", label: "Builds" },
  { href: "#skills", num: "04", label: "Arsenal" },
  { href: "#credentials", num: "05", label: "Proof" },
  { href: "#contact", num: "06", label: "Contact" },
];

/**
 * Sticky editorial navbar housing the signature "Crazy Switch" toggle that shifts
 * between Midnight Story Mode and Ultraviolet Builder Mode.
 */
export function Navbar({ mode, onToggleMode }: NavbarProps) {
  const isBuilder = mode === "builder";

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-8">
        <a
          href="#hero"
          className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-ink"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-hairline bg-surface font-serif text-sm italic text-highlight">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline">{PROFILE.shortName}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted transition hover:text-ink"
            >
              <span className="text-[10px] text-highlight/75">{item.num}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Interactive "Crazy Switch" inspired by Awwwards Flipping the Crazy Switch */}
          <button
            type="button"
            onClick={onToggleMode}
            aria-pressed={isBuilder}
            title="Switch between Editorial Story Mode and Ultraviolet Builder Mode"
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink transition hover:border-highlight"
          >
            <span
              className={`inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${
                isBuilder ? "bg-accent justify-end" : "bg-surface-hover justify-start"
              }`}
            >
              <span className="h-3 w-3 rounded-full bg-ink transition-transform" />
            </span>
            {isBuilder ? (
              <span className="inline-flex items-center gap-1 text-highlight">
                <Sparkles className="h-3 w-3" /> Builder
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-muted">
                <Terminal className="h-3 w-3 text-highlight" /> Story
              </span>
            )}
          </button>

          <a
            href="#contact"
            className="hidden rounded-full bg-accent px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-ink transition hover:brightness-110 sm:inline-flex"
          >
            Let&apos;s Talk
          </a>
        </div>
      </div>
    </header>
  );
}

/**
 * Floating bottom-center quick-jump pill bar inspired by Awwwards Elements.
 */
export function FloatingPillNav({ onReplayIntro }: { onReplayIntro: () => void }) {
  return (
    <div className="no-print pointer-events-none fixed bottom-4 left-0 right-0 z-30 flex justify-center px-4">
      <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-hairline bg-surface/90 p-1.5 shadow-2xl backdrop-blur-md">
        <a
          href="#hero"
          className="rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted transition hover:bg-surface-hover hover:text-ink"
        >
          Top
        </a>
        <a
          href="#projects"
          className="rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted transition hover:bg-surface-hover hover:text-ink"
        >
          Projects
        </a>
        <a
          href="#journey"
          className="rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted transition hover:bg-surface-hover hover:text-ink"
        >
          Story
        </a>
        <a
          href="/resume"
          className="rounded-full bg-accent px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink transition hover:brightness-110"
        >
          Resume
        </a>
        <button
          type="button"
          onClick={onReplayIntro}
          className="hidden rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-highlight transition hover:bg-surface-hover sm:inline-flex"
        >
          Replay Intro
        </button>
      </div>
    </div>
  );
}
