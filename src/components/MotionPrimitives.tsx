"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";

const CIPHER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*";

interface CipherTextProps {
  text: string;
  className?: string;
  delayMs?: number;
}

/**
 * Decodes display text through brief glyph scrambling on mount without ever
 * hiding the element (preserves instant LCP and respects reduced motion).
 */
export function CipherText({ text, className = "", delayMs = 80 }: CipherTextProps) {
  const [rendered, setRendered] = useState(text);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setRendered(text);
      return;
    }

    let frame = 0;
    const totalFrames = 16;
    let timer: ReturnType<typeof setInterval> | null = null;

    const timeout = setTimeout(() => {
      timer = setInterval(() => {
        frame += 1;
        const progress = frame / totalFrames;
        const next = text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx / text.length < progress) return char;
            return CIPHER_CHARS[(idx + frame * 3) % CIPHER_CHARS.length];
          })
          .join("");
        setRendered(next);

        if (frame >= totalFrames && timer) {
          clearInterval(timer);
          setRendered(text);
        }
      }, 28);
    }, delayMs);

    return () => {
      clearTimeout(timeout);
      if (timer) clearInterval(timer);
    };
  }, [text, delayMs]);

  return <span className={className}>{rendered}</span>;
}

interface HalftoneCanvasProps {
  mode: "story" | "builder";
}

/**
 * Subtle animated halftone dot-matrix canvas inspired by Razorpay AI Builders.
 */
export function HalftoneCanvas({ mode }: HalftoneCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animId = 0;
    let tick = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const gap = 26;
      const accentColor =
        mode === "builder" ? "rgba(157, 113, 232, 0.24)" : "rgba(255, 165, 134, 0.16)";
      const baseColor =
        mode === "builder" ? "rgba(106, 47, 200, 0.14)" : "rgba(56, 67, 88, 0.25)";

      for (let x = gap / 2; x < w; x += gap) {
        for (let y = gap / 2; y < h; y += gap) {
          const wave = Math.sin(x * 0.015 + tick) * Math.cos(y * 0.015 - tick * 0.7);
          const radius = wave > 0.45 ? 1.7 : 0.9;
          ctx.fillStyle = wave > 0.45 ? accentColor : baseColor;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduced) {
        tick += 0.018;
        animId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
    />
  );
}

/**
 * Smooth inertia scroll wrapper via Lenis, disabled automatically if user prefers reduced motion.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

interface ChapterHeaderProps {
  index: string;
  eyebrow: string;
  titleRegular: string;
  titleOutline: string;
  subtitle?: string;
}

/**
 * Consistent editorial chapter header mixing solid serif and hollow stroked display typography.
 */
export function ChapterHeader({
  index,
  eyebrow,
  titleRegular,
  titleOutline,
  subtitle,
}: ChapterHeaderProps) {
  return (
    <div className="mb-12 border-b border-hairline pb-6">
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-highlight">
        <span>{index} /</span>
        <span className="h-px w-8 bg-accent" />
        <span className="text-muted">{eyebrow}</span>
      </div>
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2 className="font-serif text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {titleRegular}{" "}
          <span className="italic text-stroke-editorial">{titleOutline}</span>
        </h2>
        {subtitle && (
          <p className="max-w-md text-sm leading-relaxed text-muted">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
