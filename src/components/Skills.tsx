"use client";

import { motion } from "motion/react";
import { lensInfo, operations, skills } from "@/data/content";
import { lensColor, lenses, useLens } from "./lens";
import { Heading, Reveal } from "./Motion";

export default function Skills() {
  const { lens, setLens } = useLens();
  return (
    <section id="skills" className="scroll-mt-20 border-t border-line/60 py-20 sm:py-28">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <Heading text="Skills" />
        <p className="mt-3 max-w-lg text-mute">Grouped by the kind of work. Click a group to switch the whole page to it.</p>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {lenses.map((l, col) => {
            const active = lens === "all" || l === lens;
            return (
              <Reveal key={l} delay={col * 0.1}>
              <button
                onClick={() => setLens(l)}
                aria-pressed={l === lens}
                className="flex h-full w-full flex-col justify-start rounded-3xl border p-6 text-left transition-[color,background-color,border-color,transform] duration-300 hover:-translate-y-1 active:scale-[0.99] sm:p-7"
                style={{
                  borderColor: active ? lensColor[l] : "#26324F",
                  background: active ? `${lensColor[l]}0D` : "transparent",
                }}
              >
                <h3 className="font-display text-3xl font-semibold" style={{ color: active ? lensColor[l] : "#E8ECF4" }}>
                  {lensInfo[l].label}
                </h3>
                <motion.ul
                  className="mt-5 flex flex-wrap gap-2"
                  initial="hidden"
                  whileInView="shown"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ staggerChildren: 0.035, delayChildren: 0.15 + col * 0.1 }}
                >
                  {skills[l].map((s) => (
                    <motion.li
                      key={s}
                      variants={{ hidden: { opacity: 0, scale: 0.8 }, shown: { opacity: 1, scale: 1 } }}
                      className="rounded-full border bg-ink/60 px-3 py-1 text-[15px] text-fog/90 transition-colors duration-300"
                      style={{ borderColor: active ? `${lensColor[l]}66` : "#26324F" }}
                    >
                      {s}
                    </motion.li>
                  ))}
                </motion.ul>
              </button>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-6">
          <span className="font-medium">Operations:</span> <span className="text-fog/85">{operations.join(", ")}</span>
        </p>
        <p className="mt-2 text-mute">Languages: English, Hindi, Marathi, Kannada.</p>
      </div>
    </section>
  );
}
