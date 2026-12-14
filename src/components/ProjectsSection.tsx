"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Github, ShieldCheck, Terminal, Database, Radio } from "lucide-react";
import { ChapterHeader } from "@/components/MotionPrimitives";
import {
  FEATURED_PROJECTS,
  PROFILE,
  SECONDARY_PROJECTS,
  type ProjectItem,
} from "@/data/portfolio";

/**
 * Interactive telemetry mockup inside each project card representing authentic
 * verified architecture without relying on generic stock photography.
 */
function ProjectArchitecturePreview({ project }: { project: ProjectItem }) {
  if (project.previewType === "codepilot") {
    return (
      <div className="rounded-xl border border-hairline bg-canvas/90 p-3.5 font-mono text-[11px]">
        <div className="mb-2 flex items-center justify-between text-[10px] text-muted">
          <span className="inline-flex items-center gap-1.5 text-highlight">
            <Terminal className="h-3 w-3" /> POST /runs → SSE /stream
          </span>
          <span className="rounded bg-accent/20 px-1.5 py-0.5 text-highlight">
            isolated
          </span>
        </div>
        <div className="space-y-1 text-muted">
          <p className="text-ink">$ docker.run(network_disabled=True, read_only=True)</p>
          <p>↳ cap_drop=[&quot;ALL&quot;] · _safe_path() verified</p>
          <p className="text-highlight">✓ pytest tests/ (api, agent, tools, docker)</p>
        </div>
      </div>
    );
  }

  if (project.previewType === "gatepass") {
    return (
      <div className="rounded-xl border border-hairline bg-canvas/90 p-3.5 font-mono text-[11px]">
        <div className="mb-2 flex items-center justify-between text-[10px] text-muted">
          <span className="inline-flex items-center gap-1.5 text-highlight">
            <Database className="h-3 w-3" /> Supabase · PostgreSQL
          </span>
          <span className="rounded bg-accent/20 px-1.5 py-0.5 text-highlight">
            8 tables
          </span>
        </div>
        <div className="space-y-1 text-muted">
          <p className="text-ink">CREATE TRIGGER assign_parking_slot_on_entry</p>
          <p>↳ RLS SECURITY DEFINER · QR pass + FCFS waitlist</p>
          <p className="text-highlight">✓ pg_cron auto-expiry &amp; 6-mo visit archive</p>
        </div>
      </div>
    );
  }

  if (project.previewType === "jobpilot") {
    return (
      <div className="rounded-xl border border-hairline bg-canvas/90 p-3.5 font-mono text-[11px]">
        <div className="mb-2 flex items-center justify-between text-[10px] text-muted">
          <span className="inline-flex items-center gap-1.5 text-highlight">
            <ShieldCheck className="h-3 w-3" /> Express + Gemini + n8n
          </span>
          <span className="rounded bg-accent/20 px-1.5 py-0.5 text-highlight">
            24 commits
          </span>
        </div>
        <div className="space-y-1 text-muted">
          <p className="text-ink">POST /resumes/parse → ATS Score &amp; JSONB skills</p>
          <p>↳ Helmet + RateLimiter + 10-table Supabase RLS</p>
          <p className="text-highlight">✓ React 19 + TanStack Query + n8n workflow</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-hairline bg-canvas/90 p-3.5 font-mono text-[11px]">
      <div className="mb-2 flex items-center justify-between text-[10px] text-muted">
        <span className="inline-flex items-center gap-1.5 text-highlight">
          <Radio className="h-3 w-3" /> STOMP /ws → /topic/messages
        </span>
        <span className="rounded bg-accent/20 px-1.5 py-0.5 text-highlight">
          Java 21
        </span>
      </div>
      <div className="space-y-1 text-muted">
        <p className="text-ink">@MessageMapping(&quot;/sendMessage&quot;) → MySQL JPA</p>
        <p>↳ Spring Boot 4 WebSocket broker + SockJS fallback</p>
        <p className="text-highlight">✓ GET /messages persistent chat history</p>
      </div>
    </div>
  );
}

/**
 * Chapter 03: Selected Builds & Published Research Case Studies.
 */
export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative border-b border-hairline px-4 py-20 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <ChapterHeader
          index="03"
          eyebrow="Selected Engineering Builds"
          titleRegular="Systems Built"
          titleOutline="End-to-End"
          subtitle="Four flagship engineering repositories plus peer-reviewed research—every link points directly to real source code and verified documentation."
        />

        {/* Flagship 2x2 Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col justify-between rounded-2xl border border-hairline bg-surface/90 p-6 transition hover:border-highlight/60"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-highlight">
                    {project.index} / {project.telemetryTag}
                  </span>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.name} GitHub repository`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-canvas text-muted transition group-hover:border-highlight group-hover:text-highlight"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <ProjectArchitecturePreview project={project} />

                <h3 className="mt-5 font-serif text-3xl tracking-tight text-ink">
                  {project.name}
                </h3>
                <p className="mt-0.5 font-mono text-xs uppercase tracking-wider text-highlight">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-hairline pt-4 text-xs leading-relaxed text-ink/90">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-hairline bg-canvas/75 px-2 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-highlight transition hover:underline"
                >
                  <Github className="h-3.5 w-3.5" /> Source
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Highlighted Research Publication Banner (IJARSCT) */}
        <div className="mt-8 rounded-2xl border border-highlight/35 bg-gradient-to-br from-surface via-surface to-accent-deep/40 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-highlight">
                <FileText className="h-3.5 w-3.5" /> Peer-Reviewed Publication · IJARSCT
                (June 2024)
              </div>
              <h3 className="font-serif text-2xl text-ink sm:text-3xl">
                &ldquo;EduGram&rdquo; An Android Application
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Co-authored with Prof. M. S. Karande, Jivan Sawant &amp; Karan Gore at K. K.
                Wagh Polytechnic, Nashik (Vol. 4, Issue 2, pp. 488–491 · DOI:{" "}
                <span className="text-ink">10.48175/IJARSCT-18855</span> · Impact Factor
                7.53). Designed an Android social-learning platform bridging study-resource
                sharing, real-time chat, and content moderation.
              </p>
            </div>

            <a
              href={PROFILE.links.ijarsctPaper}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-xs uppercase tracking-widest text-ink transition hover:brightness-110"
            >
              Read Paper PDF <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Additional Verified Builds Strip */}
        <div className="mt-10">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Additional Engineering &amp; Applied AI Builds
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SECONDARY_PROJECTS.map((item) => (
              <a
                key={item.name}
                href={item.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="group rounded-xl border border-hairline bg-surface/60 p-4 transition hover:border-highlight/50 hover:bg-surface"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-xl text-ink group-hover:text-highlight">
                    {item.name}
                  </h4>
                  <ArrowUpRight className="h-4 w-4 text-muted transition group-hover:text-highlight" />
                </div>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-highlight">
                  {item.stack}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{item.note}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
