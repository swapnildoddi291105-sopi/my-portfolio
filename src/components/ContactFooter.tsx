"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Check, Copy, Github, Linkedin, Code2, Mail, MapPin, RotateCcw, Send } from "lucide-react";
import { ChapterHeader } from "@/components/MotionPrimitives";
import { PROFILE } from "@/data/portfolio";

interface ContactFooterProps {
  onReplayIntro: () => void;
}

/**
 * Chapter 06: Contact section with copy-to-clipboard email, mailto composer,
 * verified social links, and clean editorial footer.
 */
export function ContactFooter({ onReplayIntro }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Recruiter / Collaborator"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
  };

  return (
    <footer id="contact" className="relative px-4 pb-24 pt-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <ChapterHeader
          index="06"
          eyebrow="Next Chapter"
          titleRegular="Let's Build"
          titleOutline="Together"
          subtitle="Open to Software Developer, Full-Stack Developer, and pre-placement engineering opportunities across Pune, Bangalore, Hyderabad, Mumbai, or Remote."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-hairline bg-surface/90 p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-highlight">
                Direct Contact
              </p>
              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-hairline bg-canvas/80 px-4 py-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 font-mono text-xs text-ink hover:text-highlight sm:text-sm"
                >
                  <Mail className="h-4 w-4 text-highlight" />
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 rounded-md border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-muted transition hover:border-highlight hover:text-ink"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-highlight" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 flex items-start gap-2.5 font-mono text-xs text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                <span>
                  {PROFILE.location}
                  <span className="mt-1 block text-[11px] text-muted/80">
                    Preferred: {PROFILE.preferredLocations}
                  </span>
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas/80 px-3.5 py-1.5 font-mono text-xs text-ink transition hover:border-highlight hover:text-highlight"
                >
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas/80 px-3.5 py-1.5 font-mono text-xs text-ink transition hover:border-highlight hover:text-highlight"
                >
                  <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                </a>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas/80 px-3.5 py-1.5 font-mono text-xs text-ink transition hover:border-highlight hover:text-highlight"
                >
                  <Code2 className="h-3.5 w-3.5" /> LeetCode
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-hairline bg-surface/60 p-6">
              <p className="font-script text-3xl text-highlight">
                Swapnil O. Doddi
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                &ldquo;A self-starter who thrives with ownership rather than tasklists—from
                database schema design to reliable full-stack delivery.&rdquo;
              </p>
            </div>
          </div>

          {/* Right Message Composer */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-hairline bg-surface/90 p-6 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter or Engineer Name"
                  className="w-full rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/50 focus:border-highlight focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/50 focus:border-highlight focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about the role, team, or project..."
                className="w-full rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/50 focus:border-highlight focus:outline-none"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 font-mono text-xs uppercase tracking-widest text-ink transition hover:brightness-110"
              >
                <Send className="h-3.5 w-3.5" /> Open Email Draft
              </button>
              {sentNotice && (
                <span className="font-mono text-xs text-highlight">
                  Opening your default mail client for {PROFILE.email}
                </span>
              )}
            </div>
          </form>
        </div>

        {/* Bottom Editorial Footer */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-hairline pt-6 font-mono text-xs text-muted sm:flex-row">
          <span>© 2026 {PROFILE.name}</span>
          <div className="flex items-center gap-5">
            <Link href="/resume" className="transition hover:text-highlight">
              Resume
            </Link>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 text-highlight transition hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Replay Intro
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
