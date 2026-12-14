"use client";

import Link from "next/link";
import { ArrowUpRight, FileText, Github, Linkedin, Code2 } from "lucide-react";
import { CipherText, HalftoneCanvas } from "@/components/MotionPrimitives";
import { PROFILE } from "@/data/portfolio";

interface HeroSectionProps {
  mode: "story" | "builder";
  onToggleMode: () => void;
}

/**
 * Chapter 01 Hero: Immediate readability (no initial opacity=0 trap), cipher-decoded
 * editorial serif headline, dual-pill CTA, proof bar, and interactive portrait card
 * that flips cleanly between Swapnil's formal photo and stylized builder persona.
 */
export function HeroSection({ mode, onToggleMode }: HeroSectionProps) {
  const isBuilder = mode === "builder";

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-hairline px-4 pb-20 pt-14 sm:px-8 sm:pt-20"
    >
      <HalftoneCanvas mode={mode} />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Left Story Column */}
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-highlight backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-highlight" />
            <span>SD / 001 · Open to SWE &amp; Full-Stack Roles</span>
          </div>

          <p className="mb-2 font-script text-2xl text-highlight sm:text-3xl">
            Hello, I&apos;m {PROFILE.shortName}
          </p>

          <h1 className="font-serif text-5xl leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            <CipherText text="Building software" />{" "}
            <span className="italic text-highlight">that ships,</span>{" "}
            <span className="text-stroke-editorial">scales,</span>{" "}
            <span className="italic">&amp; endures.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Computer Engineering undergraduate at{" "}
            <span className="text-ink">{PROFILE.college}</span> (Class of{" "}
            {PROFILE.graduation}). I own software end-to-end—designing PostgreSQL
            schemas, crafting Java/Python backends, and shipping responsive React &amp;
            Flutter interfaces.
          </p>

          {/* Gooey / Dual-pill inspired CTA cluster */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-1.5"
            >
              <span className="rounded-full bg-accent px-6 py-3 font-mono text-xs font-medium uppercase tracking-widest text-ink transition group-hover:brightness-110">
                Explore Projects
              </span>
              <span className="-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-canvas bg-accent text-ink transition-transform group-hover:translate-x-1 group-hover:brightness-110">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/85 px-5 py-3 font-mono text-xs uppercase tracking-widest text-ink transition hover:border-highlight hover:text-highlight"
            >
              <FileText className="h-3.5 w-3.5 text-highlight" />
              View / Print Resume
            </Link>
          </div>

          {/* Social Row */}
          <div className="mt-8 flex flex-wrap items-center gap-5 font-mono text-xs text-muted">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-highlight"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-highlight"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-highlight"
            >
              <Code2 className="h-4 w-4" /> LeetCode (114+ Java)
            </a>
          </div>
        </div>

        {/* Right Portrait Frame with Story <-> Builder Persona Switch */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm">
            {/* Ambient glow behind portrait */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl opacity-45 blur-2xl transition-colors duration-500"
              style={{
                background: isBuilder
                  ? "radial-gradient(circle, rgba(106,47,200,0.65), transparent 70%)"
                  : "radial-gradient(circle, rgba(181,26,43,0.45), transparent 70%)",
              }}
            />

            <div className="relative overflow-hidden rounded-2xl border border-hairline bg-surface p-3 shadow-2xl">
              {/* Top frame telemetry */}
              <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                <span>
                  {isBuilder ? "FIG. 01B · BUILDER MODE" : "FIG. 01A · SWAPNIL DODDI"}
                </span>
                <button
                  type="button"
                  onClick={onToggleMode}
                  className="text-highlight underline decoration-hairline underline-offset-4 transition hover:text-ink"
                >
                  {isBuilder ? "Flip to Real" : "Flip Switch"}
                </button>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-canvas">
                {/* Real formal portrait */}
                <img
                  src="/images/portrait-formal.jpg"
                  alt="Swapnil Omprakash Doddi portrait"
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 ${
                    isBuilder
                      ? "scale-105 opacity-0"
                      : "scale-100 opacity-100 contrast-[1.04] brightness-[0.94]"
                  }`}
                />

                {/* Stylized builder portrait (cropped slightly to hide corner watermark cleanly) */}
                <img
                  src="/images/portrait-illustrated.jpg"
                  alt="Swapnil Doddi illustrated builder persona"
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 ${
                    isBuilder ? "scale-[1.08] opacity-100" : "scale-100 opacity-0"
                  }`}
                />

                {/* Subtle bottom gradient blend into dark editorial surface */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                  style={{
                    background:
                      "linear-gradient(to top, var(--bg-surface) 0%, transparent 100%)",
                  }}
                />

                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-highlight">
                      Pune · Class of 2027
                    </p>
                    <p className="font-serif text-xl text-ink">
                      {PROFILE.shortName}
                    </p>
                  </div>
                  <span className="rounded border border-hairline bg-canvas/85 px-2.5 py-1 font-mono text-[11px] text-ink backdrop-blur">
                    {PROFILE.cgpa} CGPA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Proof Bar */}
      <div className="relative z-10 mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-3 border-t border-hairline pt-6 sm:grid-cols-4">
        <div className="rounded-xl border border-hairline bg-surface/60 px-4 py-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
            Academic Standing
          </p>
          <p className="mt-1 font-serif text-2xl text-ink">
            {PROFILE.cgpa} <span className="text-sm font-sans text-highlight">CGPA</span>
          </p>
        </div>
        <div className="rounded-xl border border-hairline bg-surface/60 px-4 py-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
            DSA · Java
          </p>
          <p className="mt-1 font-serif text-2xl text-ink">
            114+ <span className="text-sm font-sans text-highlight">LeetCode</span>
          </p>
        </div>
        <div className="rounded-xl border border-hairline bg-surface/60 px-4 py-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
            Research
          </p>
          <p className="mt-1 font-serif text-2xl text-ink">
            IJARSCT <span className="text-sm font-sans text-highlight">2024</span>
          </p>
        </div>
        <div className="rounded-xl border border-hairline bg-surface/60 px-4 py-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
            Competitions
          </p>
          <p className="mt-1 font-serif text-2xl text-ink">
            2× 2nd <span className="text-sm font-sans text-highlight">Place</span>
          </p>
        </div>
      </div>
    </section>
  );
}
