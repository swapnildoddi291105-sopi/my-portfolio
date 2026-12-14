"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Briefcase, GraduationCap } from "lucide-react";
import { ChapterHeader } from "@/components/MotionPrimitives";
import { TIMELINE_BEATS, type TimelineBeat } from "@/data/portfolio";

const TYPE_ICON: Record<TimelineBeat["type"], typeof GraduationCap> = {
  education: GraduationCap,
  experience: Briefcase,
  research: BookOpen,
};

/**
 * Chapter 02: Narrative Journey combining a sticky vertical editorial photo slice
 * (inspired by Pinterest Pin 1) with chronological engineering milestones.
 */
export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative border-b border-hairline px-4 py-20 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <ChapterHeader
          index="02"
          eyebrow="Narrative Arc · 2021 – 2027"
          titleRegular="From Nashik Diploma"
          titleOutline="to Full-Stack Systems"
          subtitle="A chronological story of building Android foundations, publishing peer-reviewed research, and shipping end-to-end backend & web platforms."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Sticky Editorial Portrait Slice (Pin 1 inspiration) */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 overflow-hidden rounded-2xl border border-hairline bg-surface p-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-canvas">
                <img
                  src="/images/portrait-editorial.jpg"
                  alt="Swapnil Doddi standing beside arched window"
                  className="h-full w-full object-cover object-center grayscale contrast-115 transition-transform duration-700 hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 mix-blend-multiply"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(22,30,47,0.28) 0%, rgba(84,26,46,0.58) 65%, rgba(13,17,26,0.92) 100%)",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-4 origin-top-right rotate-90 font-mono text-[9px] uppercase tracking-[0.28em] text-highlight/80"
                >
                  NASHIK · PUNE · BUILDER LOG
                </span>

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-script text-2xl text-highlight">
                    ownership over tasklists
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink/90">
                    Analyzing · Modeling Schemas · Shipping
                  </p>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px]">
                <div className="rounded-lg border border-hairline bg-canvas/70 px-3 py-2">
                  <span className="block text-[9px] uppercase tracking-widest text-muted">
                    Diploma IT
                  </span>
                  <span className="text-ink">85% · 2024</span>
                </div>
                <div className="rounded-lg border border-hairline bg-canvas/70 px-3 py-2">
                  <span className="block text-[9px] uppercase tracking-widest text-muted">
                    B.E. Comp Eng
                  </span>
                  <span className="text-ink">9.10 · 2027</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Chronological Story Beats */}
          <div className="space-y-5 lg:col-span-8">
            {TIMELINE_BEATS.map((beat, idx) => {
              const Icon = TYPE_ICON[beat.type];
              return (
                <motion.article
                  key={beat.index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="group relative rounded-2xl border border-hairline bg-surface/85 p-6 transition hover:border-highlight/50 hover:bg-surface-hover/50"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-hairline bg-canvas font-mono text-xs text-highlight">
                        {beat.index}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-highlight">
                        <Icon className="h-3.5 w-3.5" />
                        {beat.period}
                      </span>
                    </div>

                    <span className="rounded-full border border-hairline bg-canvas/80 px-3 py-1 font-mono text-[11px] text-ink">
                      {beat.metricBadge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl tracking-tight text-ink sm:text-3xl">
                    {beat.role}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted">
                    {beat.org} · {beat.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {beat.description}
                  </p>

                  {beat.linkUrl && (
                    <a
                      href={beat.linkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-highlight transition hover:underline"
                    >
                      {beat.linkLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
