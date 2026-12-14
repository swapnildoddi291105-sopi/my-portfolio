"use client";

import { useEffect, useState } from "react";
import { SmoothScrollProvider } from "@/components/MotionPrimitives";
import { IntroCurtain } from "@/components/IntroCurtain";
import { FloatingPillNav, Navbar } from "@/components/NavbarAndSwitch";
import { HeroSection } from "@/components/HeroSection";
import { JourneySection } from "@/components/JourneySection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsAndCredentials } from "@/components/SkillsAndCredentials";
import { ContactFooter } from "@/components/ContactFooter";

export function PortfolioClient() {
  const [introOpen, setIntroOpen] = useState(true);
  const [mode, setMode] = useState<"story" | "builder">("story");

  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
  }, [mode]);

  useEffect(() => {
    document.body.style.overflow = introOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [introOpen]);

  const handleDismissIntro = () => {
    setIntroOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleToggleMode = () => {
    setMode((prev) => (prev === "story" ? "builder" : "story"));
  };

  return (
    <SmoothScrollProvider>
      <IntroCurtain open={introOpen} onDismiss={handleDismissIntro} />

      <div className="relative min-h-screen bg-canvas text-ink">
        {/* Faint architectural vertical gridlines across the viewport */}
        <div
          aria-hidden="true"
          className="architectural-grid pointer-events-none fixed inset-0 z-0 opacity-45"
        />

        <Navbar mode={mode} onToggleMode={handleToggleMode} />

        <main className="relative z-10">
          <HeroSection mode={mode} onToggleMode={handleToggleMode} />
          <JourneySection />
          <ProjectsSection />
          <SkillsAndCredentials />
        </main>

        <ContactFooter onReplayIntro={() => setIntroOpen(true)} />
        <FloatingPillNav onReplayIntro={() => setIntroOpen(true)} />
      </div>
    </SmoothScrollProvider>
  );
}
