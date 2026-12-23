"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { experience } from "@/data/content";
import { lensColor, useLens } from "./lens";
import { Heading, Reveal } from "./Motion";

export default function Experience() {
  const { lens } = useLens();
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 60%"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 160, damping: 32 });
  return (
    <section id="experience" className="scroll-mt-20 border-t border-line/60 py-20 sm:py-28">
      <div className="mx-auto grid max-w-page gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <Heading text="Experience" />
          <p className="mt-3 text-mute">Most recent first. Roles that match the side you picked above are highlighted.</p>
        </div>

        <ol ref={list} className="relative border-l border-line">
          {/* line that draws itself as you scroll */}
          <motion.li role="presentation" aria-hidden className="absolute -left-px top-0 h-full w-0.5 origin-top list-none" style={{ scaleY: drawn, background: "var(--accent)" }} />
          {experience.map((e) => {
            const match = lens === "all" || e.lenses.includes(lens);
            return (
              <li key={e.org + e.when} className="relative pb-10 pl-8 last:pb-0">
                <span
                  className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 transition-colors duration-500"
                  style={{
                    borderColor: match ? lensColor[lens] : "#26324F",
                    background: match ? lensColor[lens] : "#0E1525",
                  }}
                  aria-hidden
                />
                <Reveal>
                <p className="text-sm text-mute">{e.when}</p>
                <h3 className={`mt-1 font-display text-2xl font-semibold transition-opacity duration-500 ${match ? "" : "opacity-60"}`}>
                  {e.title} <span className="font-normal text-mute">at {e.org}</span>
                </h3>
                <ul className={`mt-3 space-y-1.5 text-fog/85 transition-opacity duration-500 ${match ? "" : "opacity-60"}`}>
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
