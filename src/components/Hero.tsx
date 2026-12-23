"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { lensInfo, profile, type Focus } from "@/data/content";
import { focuses, lensColor, useLens } from "./lens";
import { DotField, Magnetic } from "./Motion";

export default function Hero() {
  const { lens, setLens } = useLens();
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <DotField color={lensColor[lens]} />
      <div className="relative mx-auto grid max-w-page gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16 lg:pb-28">
        <div>
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-2xl border leading-snug sm:rounded-full border-line bg-panel/60 px-3 py-1 text-sm text-mute">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-measure opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-measure" />
            </span>
            {profile.status}
          </p>

          <h1 className="font-display text-[clamp(3rem,9vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.035em]">
            {profile.name.split(" ").map((word, i) => (
              <span key={word} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="mt-8">
            <p className="mb-3 text-mute" id="lens-label">
              What I do. Pick a side to see more:
            </p>
            <div
              role="tablist"
              aria-labelledby="lens-label"
              className="flex flex-wrap gap-x-5 gap-y-2 sm:gap-x-7"
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                const i = focuses.indexOf(lens);
                const next = focuses[(i + (e.key === "ArrowRight" ? 1 : focuses.length - 1)) % focuses.length];
                setLens(next);
                (e.currentTarget.querySelector(`[data-lens="${next}"]`) as HTMLElement | null)?.focus();
              }}
            >
              {focuses.map((l) => {
                const active = l === lens;
                return (
                  <button
                    key={l}
                    role="tab"
                    data-lens={l}
                    tabIndex={active ? 0 : -1}
                    aria-selected={active}
                    aria-controls="lens-panel"
                    onClick={() => setLens(l)}
                    className="group relative pb-2 font-display text-[clamp(1.5rem,4.2vw,2.75rem)] font-semibold tracking-tight transition-colors"
                    style={{ color: active ? lensColor[l] : "#5B6886" }}
                  >
                    <span className="group-hover:text-fog/80">{lensInfo[l].label}</span>
                    {active && (
                      <motion.span
                        layoutId="lens-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-[3px] rounded-full"
                        style={{ background: lensColor[l] }}
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 min-h-[3.5rem] max-w-xl">
              <AnimatePresence mode="wait">
                <motion.p
                  key={lens}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="text-xl leading-snug text-fog/90"
                >
                  <span className="accent-text font-medium">{lensInfo[lens].verb}.</span> {lensInfo[lens].line}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-6 max-w-xl text-mute">{profile.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium text-ink transition-colors duration-500"
              style={{ background: lensColor[lens] }}
            >
              See {lensInfo[lens].label.toLowerCase()} projects <ArrowDown size={17} aria-hidden />
            </a>
            </Magnetic>
            <Magnetic>
            <a
              href={profile.cvs[0].file}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-fog/50"
            >
              <Download size={17} aria-hidden /> Download CV
            </a>
            </Magnetic>
            <div className="ml-1 flex items-center gap-1">
              {[
                { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
                { href: profile.github, label: "GitHub", Icon: Github },
                { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
              ]
                .filter((s) => s.href)
                .map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full text-mute transition-colors hover:bg-panel hover:text-fog"
                  >
                    <Icon size={19} aria-hidden />
                  </a>
                ))}
            </div>
          </div>
        </div>

        <HeroVisual lens={lens} />
      </div>
    </section>
  );
}

function HeroVisual({ lens }: { lens: Focus }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 18 });

  return (
    <motion.div
      className="relative mx-auto w-full max-w-md [perspective:1200px] lg:max-w-none"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-10 rounded-full opacity-40 blur-[90px] transition-colors duration-700"
        style={{ background: `radial-gradient(closest-side, ${lensColor[lens]}, transparent)` }}
      />
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-line">
        <Image
          src={profile.photo}
          alt="Portrait of Niraj Kadekar"
          fill
          priority
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
        <p className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-2.5 py-0.5 text-xs backdrop-blur sm:left-5 sm:top-5 sm:px-3 sm:py-1 sm:text-sm">
          <MapPin size={14} aria-hidden /> {profile.location}
        </p>
      </div>

      <div
        id="lens-panel"
        role="tabpanel"
        className="relative -mt-28 mx-3 rounded-2xl border bg-deep/90 p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md transition-colors duration-500 sm:mx-8"
        style={{ borderColor: `${lensColor[lens]}55`, transform: "translateZ(40px)" }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={lens}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {lens === "all" && <OverviewPanel />}
            {lens === "build" && <BuildPanel />}
            {lens === "measure" && <MeasurePanel />}
            {lens === "grow" && <GrowPanel />}
          </motion.div>
        </AnimatePresence>
      </div>
      </motion.div>
    </motion.div>
  );
}

function OverviewPanel() {
  const items = [
    { name: "Analytics", detail: "GA4 · KPIs · dashboards", color: lensColor.measure },
    { name: "Development", detail: "Web apps · AI tools", color: lensColor.build },
    { name: "Marketing", detail: "Google & Meta ads · SEO", color: lensColor.grow },
    { name: "Operations", detail: "Coordination · QA", color: lensColor.all },
  ];
  return (
    <div>
      <p className="mb-3 text-sm text-mute">Areas I&apos;ve worked in</p>
      <ul className="space-y-2.5">
        {items.map((it) => (
          <li key={it.name} className="flex items-baseline justify-between gap-3">
            <span className="flex shrink-0 items-center gap-2.5 font-medium">
              <span className="h-2 w-2 rounded-full" style={{ background: it.color }} aria-hidden />
              {it.name}
            </span>
            <span className="text-right text-sm text-mute">{it.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BuildPanel() {
  const items = [
    { name: "My Society", detail: "Next.js · Supabase" },
    { name: "Café POS", detail: "Helped build · Next.js" },
    { name: "ResGenie", detail: "React · Node.js · LLM APIs" },
    { name: "Border surveillance", detail: "Python · Raspberry Pi" },
  ];
  return (
    <div>
      <p className="mb-3 text-sm text-mute">Things I&apos;ve worked on</p>
      <ul className="space-y-2.5">
        {items.map((it) => (
          <li key={it.name} className="flex items-baseline justify-between gap-4">
            <span className="shrink-0 font-medium">{it.name}</span>
            <span className="text-right text-sm text-mute">{it.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// sample numbers, clearly labelled as such
const trend = [12, 18, 15, 24, 22, 31, 28, 37, 34, 40];

function MeasurePanel() {
  const reduce = useReducedMotion();
  const max = Math.max(...trend);
  const d = trend.map((v, i) => `${i === 0 ? "M" : "L"}${(i / (trend.length - 1)) * 100} ${40 - (v / max) * 34}`).join(" ");
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <p className="text-sm text-mute">Leads per day</p>
        <p className="text-xs text-mute">sample data</p>
      </div>
      <svg viewBox="0 0 100 42" className="h-20 w-full" preserveAspectRatio="none" aria-label="Line chart of leads per day rising from 12 to 40">
        <motion.path
          d={d}
          fill="none"
          stroke="#5CE1C6"
          strokeWidth="1.2"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduce ? 0 : 1.1, ease: "easeOut" }}
        />
      </svg>
      <dl className="mt-3 grid grid-cols-3 gap-3 text-sm">
        {[
          ["CTR", "3.8%"],
          ["CPA", "₹112"],
          ["ROAS", "3.1×"],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="text-mute">{k}</dt>
            <dd className="font-display text-lg font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function GrowPanel() {
  const reduce = useReducedMotion();
  const funnel = [
    { label: "Views", value: "20,000+", w: 100 },
    { label: "Clicks", value: "~1,400", w: 62 },
    { label: "Leads", value: "~40 a day", w: 30 },
  ];
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <p className="text-sm text-mute">One client campaign</p>
        <p className="text-xs text-mute">clicks are illustrative</p>
      </div>
      <ul className="space-y-2.5">
        {funnel.map((f, i) => (
          <li key={f.label}>
            <div className="mb-1 flex justify-between text-sm">
              <span>{f.label}</span>
              <span className="text-mute">{f.value}</span>
            </div>
            <div className="h-2 rounded-full bg-line/60">
              <motion.div
                className="h-2 rounded-full bg-grow"
                initial={{ width: 0 }}
                animate={{ width: `${f.w}%` }}
                transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : i * 0.12, ease: "easeOut" }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
