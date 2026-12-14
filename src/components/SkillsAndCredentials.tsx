"use client";

import { useState } from "react";
import { Award, BadgeCheck, Code2, ArrowUpRight } from "lucide-react";
import { ChapterHeader } from "@/components/MotionPrimitives";
import { CREDENTIALS, PROFILE, SKILL_GROUPS } from "@/data/portfolio";

const FILTER_TABS = ["All", ...SKILL_GROUPS.map((g) => g.category)];

/**
 * Chapters 04 & 05: Interactive Tech Stack filter (inspired by Ayush Pagar)
 * paired with LeetCode problem-solving telemetry, certifications, and awards.
 */
export function SkillsAndCredentials() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const visibleGroups =
    activeCategory === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === activeCategory);

  return (
    <>
      {/* Chapter 04: Interactive Tech Arsenal */}
      <section
        id="skills"
        className="relative border-b border-hairline px-4 py-20 sm:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <ChapterHeader
            index="04"
            eyebrow="Technical Arsenal"
            titleRegular="Tools Used"
            titleOutline="in Production"
            subtitle="Skills mapped strictly to shipped codebases, PostgreSQL schemas, and competitive problem-solving."
          />

          {/* Interactive Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="mb-8 flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeCategory === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveCategory(tab)}
                  className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition ${
                    selected
                      ? "border-accent bg-accent text-ink"
                      : "border-hairline bg-surface text-muted hover:border-highlight hover:text-ink"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-hairline bg-surface/85 p-6 transition hover:border-highlight/45"
              >
                <div className="mb-3 flex items-center justify-between font-mono text-xs text-highlight">
                  <span>{group.index} /</span>
                  <span className="text-[10px] uppercase tracking-widest text-muted">
                    {group.items.length} skills
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-ink">{group.category}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {group.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-hairline bg-canvas/80 px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 05: Problem Solving, Certifications & Achievements */}
      <section
        id="credentials"
        className="relative border-b border-hairline px-4 py-20 sm:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <ChapterHeader
            index="05"
            eyebrow="Problem Solving & Recognition"
            titleRegular="Verified"
            titleOutline="Track Record"
            subtitle="Consistent DSA practice in Java, peer-reviewed research, cloud/AI foundations, and competitive hackathon placements."
          />

          <div className="grid gap-6 lg:grid-cols-12">
            {/* LeetCode Bento Card */}
            <div className="rounded-2xl border border-hairline bg-surface/90 p-6 lg:col-span-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-highlight">
                  <Code2 className="h-4 w-4" /> LeetCode · {PROFILE.leetcode.language}
                </span>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-highlight"
                >
                  Profile <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-serif text-5xl text-ink">
                  {PROFILE.leetcode.solved}
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-muted">
                  Problems Solved in Java
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5 font-mono text-xs">
                <div className="rounded-xl border border-hairline bg-canvas/75 p-3">
                  <span className="block text-[10px] uppercase text-muted">Easy</span>
                  <span className="mt-1 block text-lg text-ink">
                    {PROFILE.leetcode.easy}
                  </span>
                </div>
                <div className="rounded-xl border border-hairline bg-canvas/75 p-3">
                  <span className="block text-[10px] uppercase text-highlight">
                    Medium
                  </span>
                  <span className="mt-1 block text-lg text-ink">
                    {PROFILE.leetcode.medium}
                  </span>
                </div>
                <div className="rounded-xl border border-hairline bg-canvas/75 p-3">
                  <span className="block text-[10px] uppercase text-muted">Hard</span>
                  <span className="mt-1 block text-lg text-ink">
                    {PROFILE.leetcode.hard}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-muted">
                <span className="rounded-full border border-hairline bg-canvas/70 px-3 py-1 text-highlight">
                  {PROFILE.leetcode.badge}
                </span>
                <span className="rounded-full border border-hairline bg-canvas/70 px-3 py-1">
                  {PROFILE.leetcode.maxStreak}
                </span>
              </div>
            </div>

            {/* Achievements & Certifications */}
            <div className="grid gap-6 lg:col-span-7">
              <div className="rounded-2xl border border-hairline bg-surface/90 p-6">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-highlight">
                  <Award className="h-4 w-4" /> Competitive Placements &amp; Hackathons
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {CREDENTIALS.achievements.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-hairline bg-canvas/75 p-3.5"
                    >
                      <p className="font-serif text-lg leading-snug text-ink">
                        {item.title}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-muted">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-hairline bg-surface/90 p-6">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-highlight">
                  <BadgeCheck className="h-4 w-4" /> Certifications
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {CREDENTIALS.certifications.map((cert) => (
                    <div
                      key={cert.title}
                      className="rounded-xl border border-hairline bg-canvas/75 p-4"
                    >
                      <p className="text-sm font-medium text-ink">{cert.title}</p>
                      <p className="mt-1 font-mono text-[11px] text-muted">
                        {cert.issuer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
