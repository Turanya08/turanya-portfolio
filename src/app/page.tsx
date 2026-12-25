"use client";

import { useState, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import { MoonverseIntro } from "@/components/MoonverseIntro";
import { CustomCursor } from "@/components/CustomCursor";
import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { DeveloperIDE } from "@/components/DeveloperIDE";
import { AboutSection } from "@/components/AboutSection";
import { AchievementsUniverse } from "@/components/AchievementsUniverse";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { SkillsDashboard } from "@/components/SkillsDashboard";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-void text-[var(--text-primary)]">
        {!introDone && <MoonverseIntro onComplete={handleIntroComplete} />}
        <CustomCursor />
        <Navigation />
        <main>
          <HeroSection />
          <DeveloperIDE />
          <AboutSection />
          <AchievementsUniverse />
          <ProjectShowcase />
          <SkillsDashboard />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}
