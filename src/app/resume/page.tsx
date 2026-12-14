"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { CREDENTIALS, FEATURED_PROJECTS, PROFILE, SKILL_GROUPS } from "@/data/portfolio";

/**
 * Clean, ATS-safe, print-ready resume view mirroring Swapnil's verified profile
 * with zero PDF spacing defects.
 */
export default function ResumePage() {
  return (
    <div className="min-h-screen bg-canvas px-4 py-8 text-ink sm:px-8">
      {/* Top Toolbar */}
      <div className="no-print mx-auto mb-6 flex max-w-4xl items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink transition hover:border-highlight"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 font-mono text-xs uppercase tracking-widest text-ink transition hover:brightness-110"
        >
          <Printer className="h-3.5 w-3.5" /> Print / Save PDF
        </button>
      </div>

      {/* Printable Resume Sheet */}
      <main className="mx-auto max-w-4xl rounded-2xl border border-hairline bg-white p-8 text-slate-900 shadow-2xl sm:p-12 print:border-0 print:p-0 print:shadow-none">
        <header className="border-b border-slate-300 pb-4">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            {PROFILE.name}
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-700">
            {PROFILE.targetRoles} · {PROFILE.location}
          </p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
            <span>{PROFILE.email}</span>
            <span>·</span>
            <a href={PROFILE.links.github} className="underline">
              github.com/swapnildoddi291105-sopi
            </a>
            <span>·</span>
            <a href={PROFILE.links.linkedin} className="underline">
              linkedin.com/in/swapnil-doddi-651948343
            </a>
            <span>·</span>
            <a href={PROFILE.links.leetcode} className="underline">
              leetcode.com/u/QRz5QXKLv6
            </a>
          </p>
        </header>

        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800">
            Professional Summary
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
            Computer Engineering undergraduate (graduating {PROFILE.graduation}, {PROFILE.cgpa}{" "}
            {PROFILE.cgpaNote}) with hands-on software engineering experience in Java,
            Python, TypeScript/JavaScript, Flutter, and PostgreSQL/Supabase. Comfortable
            owning projects end-to-end—analyzing requirements, modeling relational schemas
            with Row-Level Security, and building, testing, and debugging production-minded
            APIs and interfaces.
          </p>
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800">
            Education
          </h2>
          <div className="mt-2 space-y-2 text-xs text-slate-700">
            <div className="flex flex-wrap justify-between gap-2">
              <div>
                <span className="font-semibold text-slate-900">
                  {PROFILE.degree} — {PROFILE.college}
                </span>
              </div>
              <span>
                Sep 2024 – Expected Jun 2027 · {PROFILE.cgpa} ({PROFILE.cgpaNote})
              </span>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <span className="font-semibold text-slate-900">
                Diploma in Information Technology — K. K. Wagh Polytechnic, Nashik
              </span>
              <span>Aug 2021 – May 2024 · Score: 85%</span>
            </div>
          </div>
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800">
            Experience
          </h2>
          <div className="mt-2 space-y-3 text-xs text-slate-700">
            <div>
              <div className="flex justify-between font-semibold text-slate-900">
                <span>AI/ML Intern — 3SkillTraining</span>
                <span>Jul – Sep 2026 | Remote</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                <li>
                  Completed a project-based AI/ML internship applying model-building
                  workflows and data preprocessing under practical constraints.
                </li>
              </ul>
            </div>
            <div>
              <div className="flex justify-between font-semibold text-slate-900">
                <span>Android App Development Intern — Innovation Hub Pvt Limited</span>
                <span>Jun – Aug 2023 | Nashik</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                <li>
                  Built Java Android features using Material Design components, integrated
                  REST APIs, and resolved Android app lifecycle bottlenecks.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800">
            Selected Projects
          </h2>
          <div className="mt-2 space-y-3 text-xs text-slate-700">
            {FEATURED_PROJECTS.map((project) => (
              <div key={project.id}>
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="font-semibold text-slate-900">
                    {project.name} — {project.subtitle}
                  </span>
                  <span className="text-slate-600">
                    {project.stack.slice(0, 5).join(" · ")}
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                  {project.highlights.slice(0, 2).map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1 text-xs text-slate-700">
            {SKILL_GROUPS.map((group) => (
              <p key={group.category}>
                <span className="font-semibold text-slate-900">{group.category}: </span>
                {group.items.join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800">
            Publication, Certifications &amp; Achievements
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700">
            <li>
              <span className="font-semibold text-slate-900">Published Research:</span>{" "}
              &ldquo;EduGram&rdquo; An Android Application — IJARSCT, Vol. 4, Issue 2,
              June 2024 (DOI: 10.48175/IJARSCT-18855).
            </li>
            <li>
              <span className="font-semibold text-slate-900">Problem Solving:</span>{" "}
              {PROFILE.leetcode.solved} problems solved in {PROFILE.leetcode.language} on
              LeetCode ({PROFILE.leetcode.badge}, {PROFILE.leetcode.maxStreak}).
            </li>
            <li>
              <span className="font-semibold text-slate-900">Awards:</span>{" "}
              {CREDENTIALS.achievements.map((a) => `${a.title} (${a.detail})`).join(" · ")}
            </li>
            <li>
              <span className="font-semibold text-slate-900">Certifications:</span>{" "}
              {CREDENTIALS.certifications.map((c) => `${c.title} — ${c.issuer}`).join(" · ")}
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
