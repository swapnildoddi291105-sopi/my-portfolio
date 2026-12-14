"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface IntroCurtainProps {
  open: boolean;
  onDismiss: () => void;
}

/**
 * Chapter 00 full-screen monochrome duotone intro curtain inspired by Ayush Pagar's
 * Field Note opening, showcasing Swapnil's architectural window portrait.
 */
export function IntroCurtain({ open, onDismiss }: IntroCurtainProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-canvas px-6 py-8 sm:px-12"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Introduction"
        >
          {/* Monochrome duotone personal portrait backdrop */}
          <div className="pointer-events-none absolute inset-0">
            <img
              src="/images/portrait-editorial.jpg"
              alt="Swapnil Doddi editorial portrait"
              className="h-full w-full object-cover object-center opacity-35 grayscale contrast-125"
            />
            <div
              className="absolute inset-0 mix-blend-multiply"
              style={{
                background:
                  "linear-gradient(135deg, rgba(84,26,46,0.72) 0%, rgba(13,17,26,0.88) 55%, rgba(13,17,26,0.96) 100%)",
              }}
            />
            <div className="architectural-grid absolute inset-0 opacity-45" />
          </div>

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-highlight">
              FIELD NOTE Nº 001 · PUNE, INDIA
            </span>
            <button
              type="button"
              onClick={onDismiss}
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface/70 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-ink backdrop-blur transition hover:border-highlight hover:text-highlight"
            >
              Skip Intro <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Center Display */}
          <div className="relative z-10 mx-auto w-full max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-3 font-mono text-xs uppercase tracking-[0.26em] text-muted"
            >
              PORTFOLIO EDITION 2026 — CLASS OF 2027
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-serif text-5xl leading-[0.95] tracking-tight text-ink sm:text-7xl md:text-8xl"
            >
              Swapnil <span className="italic text-highlight">Doddi.</span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="my-6 h-[2px] w-full max-w-md origin-left bg-accent"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {PROFILE.degree} · {PROFILE.targetRoles}. Owning backend architecture,
              PostgreSQL schemas, and full-stack interfaces end-to-end.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onDismiss}
                className="group inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3 font-mono text-xs font-medium uppercase tracking-widest text-ink shadow-lg transition hover:brightness-110"
              >
                Enter Story
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <span className="font-mono text-xs text-muted">
                D.Y. Patil Technical Campus · {PROFILE.cgpa} CGPA
              </span>
            </motion.div>
          </div>

          {/* Bottom Coordinate Footer */}
          <div className="relative z-10 flex items-center justify-between border-t border-hairline pt-4 font-mono text-[11px] uppercase tracking-widest text-muted">
            <span>{PROFILE.location}</span>
            <span>JAVA · PYTHON · REACT · POSTGRESQL</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
