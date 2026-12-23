"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import type { Lens } from "@/data/content";
import { LensContext, lensColor } from "@/components/lens";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import { ScrollProgress, SmoothScroll } from "@/components/Effects";
import { BackToTop, SkillStrip } from "@/components/Motion";

export default function Page() {
  const [lens, setLens] = useState<Lens>("build");

  // the active lens colour drives focus rings, selection and accents across the page
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", lensColor[lens]);
  }, [lens]);

  return (
    <LensContext.Provider value={{ lens, setLens }}>
      <MotionConfig reducedMotion="user">
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-fog focus:px-3 focus:py-2 focus:text-ink">
        Skip to projects
      </a>
      <SmoothScroll />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <SkillStrip />
        <Work />
        <Experience />
        <Skills />
        <Background />
        <Contact />
      </main>
      <BackToTop />
      </MotionConfig>
    </LensContext.Provider>
  );
}
