"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { lensInfo, projects, type Focus, type Lens, type Project } from "@/data/content";
import { lensColor, lenses, useLens } from "./lens";
import { CountUp, Heading, Reveal } from "./Motion";
import { CampaignVisual, PosVisual } from "./Visuals";

type Filter = Focus;

export default function Work() {
  const { lens } = useLens();
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<Project | null>(null);
  const first = useRef(true);
  const reduce = useReducedMotion();

  // choosing a lens in the hero also filters the projects
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setFilter(lens);
  }, [lens]);

  const shown = projects.filter((p) => filter === "all" || p.lenses.includes(filter));

  return (
    <section id="work" className="scroll-mt-20 border-t border-line/60 py-20 sm:py-28">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Heading text="Projects" />
            <p className="mt-3 max-w-lg text-mute">
              Real projects from college, my course and my job. Open any of them for the full story.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {(["all", ...lenses] as Filter[]).map((f) => {
              const active = filter === f;
              const color = f === "all" ? "#E8ECF4" : lensColor[f];
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  aria-pressed={active}
                  className="rounded-full border px-4 py-2 text-[15px] transition-[color,background-color,border-color,transform] duration-300 active:scale-95"
                  style={{
                    borderColor: active ? color : "#26324F",
                    color: active ? "#0E1525" : "#8C97AE",
                    background: active ? color : "transparent",
                  }}
                >
                  {f === "all" ? "All" : lensInfo[f].label}
                </button>
              );
            })}
          </div>
        </div>

        <LayoutGroup>
          <motion.ul layout={!reduce} className="mt-12 grid gap-6 md:grid-cols-2">
            <AnimatePresence initial={false}>
              {shown.map((p) => (
                <motion.li
                  key={p.id}
                  layout={!reduce}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className={p.featured && filter !== "grow" ? "md:col-span-2" : ""}
                >
                  <Reveal className="h-full">
                    <ProjectCard project={p} wide={!!p.featured && filter !== "grow"} onOpen={() => setOpen(p)} />
                  </Reveal>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>

      <AnimatePresence>{open && <CaseStudy project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

function LensTags({ items }: { items: Lens[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((l) => (
        <li
          key={l}
          className="rounded-full px-2.5 py-0.5 text-[13px]"
          style={{ color: lensColor[l], background: `${lensColor[l]}18` }}
        >
          {lensInfo[l].label}
        </li>
      ))}
    </ul>
  );
}

function Cover({ project, large = false }: { project: Project; large?: boolean }) {
  if (project.visual === "pos") return <PosVisual large={large} />;
  if (project.visual === "campaign") return <CampaignVisual large={large} />;
  return (
    <Image
      src={project.cover!}
      alt={`${project.title} screenshot`}
      fill
      sizes="(min-width: 768px) 50vw, 100vw"
      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
}

function ProjectCard({ project, wide, onOpen }: { project: Project; wide: boolean; onOpen: () => void }) {
  return (
    <article
      onClick={onOpen}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
        const lean = wide ? 2 : 4;
        e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * lean}deg`);
        e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * lean}deg`);
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.setProperty("--rx", "0deg");
        e.currentTarget.style.setProperty("--ry", "0deg");
      }}
      className={`spotlight tilt group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-line bg-panel/40 ${
        wide ? "md:flex-row" : ""
      }`}
    >
      <div className={`relative overflow-hidden bg-deep ${wide ? "aspect-[16/10] md:aspect-auto md:w-[58%]" : "aspect-[16/10]"}`}>
        <Cover project={project} />
      </div>
      <div className={`relative z-[3] flex flex-1 flex-col p-6 sm:p-7 ${wide ? "md:justify-center lg:p-10" : ""}`}>
        <LensTags items={project.lenses} />
        <h3 className={`mt-4 font-display font-semibold tracking-tight ${wide ? "text-3xl sm:text-[2.6rem] leading-none" : "text-2xl sm:text-[1.75rem]"}`}>{project.title}</h3>
        <p className="mt-1 text-sm text-mute">
          {project.context}, {project.year}
        </p>
        <p className="mt-3 text-fog/85">{project.summary}</p>
        <div className="mt-auto pt-6">
          {/* the click bubbles up to the card, which opens the case study */}
          <button
            className="inline-flex items-center gap-1.5 font-medium accent-text underline-offset-4 hover:underline"
            aria-haspopup="dialog"
          >
            Read the case study{" "}
            <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </button>
        </div>
      </div>
    </article>
  );
}

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const [shot, setShot] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus();
    };
  }, [onClose]);

  const count = project.gallery.length;
  const hasGallery = count > 0;
  const step = (by: number) => setShot((s) => (s + by + count) % count);

  useEffect(() => {
    if (count < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setShot((s) => (s + 1) % count);
      if (e.key === "ArrowLeft") setShot((s) => (s - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        data-lenis-prevent
        className="h-full w-full max-w-3xl overflow-y-auto border-l border-line bg-ink"
        initial={reduce ? { opacity: 0 } : { x: "100%" }}
        animate={reduce ? { opacity: 1 } : { x: 0 }}
        exit={reduce ? { opacity: 0 } : { x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 36 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line/70 bg-ink/90 px-6 py-4 backdrop-blur sm:px-10">
          <LensTags items={project.lenses} />
          <button ref={closeRef} onClick={onClose} className="rounded-full p-2 text-mute hover:bg-panel hover:text-fog" aria-label="Close case study">
            <X size={22} />
          </button>
        </div>

        <div className="px-6 pb-16 pt-8 sm:px-10">
          <h2 id="case-title" className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {project.title}
          </h2>
          <p className="mt-2 text-mute">
            {project.context}, {project.year}
          </p>
          {project.links.length > 0 && (
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
              {project.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 font-medium accent-text underline-offset-4 hover:underline"
                >
                  {l.label} <ArrowUpRight size={17} aria-hidden />
                </a>
              ))}
            </p>
          )}

          <div className="mt-8 overflow-hidden rounded-2xl border border-line">
            {hasGallery ? (
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden bg-deep">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={shot}
                      className={`absolute inset-0 ${count > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      drag={count > 1 ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.25}
                      onDragEnd={(_, info) => {
                        if (Math.abs(info.offset.x) > 50) step(info.offset.x < 0 ? 1 : -1);
                      }}
                    >
                      <Image
                        src={project.gallery[shot].src}
                        alt={project.gallery[shot].caption}
                        fill
                        draggable={false}
                        sizes="(min-width: 768px) 720px, 100vw"
                        className="object-contain"
                      />
                    </motion.div>
                  </AnimatePresence>
                  {count > 1 && (
                    <>
                      <button onClick={() => step(-1)} aria-label="Previous screenshot" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink/80 backdrop-blur transition-colors hover:border-[var(--accent)]">
                        <ChevronLeft size={20} aria-hidden />
                      </button>
                      <button onClick={() => step(1)} aria-label="Next screenshot" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink/80 backdrop-blur transition-colors hover:border-[var(--accent)]">
                        <ChevronRight size={20} aria-hidden />
                      </button>
                    </>
                  )}
                </div>
                <figcaption className="border-t border-line px-4 py-3 text-sm text-mute">{project.gallery[shot].caption}</figcaption>
              </figure>
            ) : (
              <div className="relative grid min-h-[230px] sm:aspect-[16/10]">
                <Cover project={project} large />
              </div>
            )}
          </div>

          {project.gallery.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Choose screenshot">
              {project.gallery.map((g, i) => (
                <button
                  key={g.src}
                  onClick={() => setShot(i)}
                  aria-label={`Show: ${g.caption}`}
                  aria-current={i === shot}
                  className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-colors"
                  style={{ borderColor: i === shot ? "var(--accent)" : "#26324F" }}
                >
                  <Image src={g.src} alt="" fill sizes="96px" className="object-cover object-top" />
                </button>
              ))}
            </div>
          )}

          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-mute">My role</dt>
              <dd className="mt-1">{project.role}</dd>
            </div>
            <div>
              <dt className="text-sm text-mute">Tools</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <span key={s} className="rounded-md border border-line px-2 py-0.5 text-sm">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          {project.about && (
            <>
              <h3 className="mt-12 font-display text-2xl font-semibold">What it is</h3>
              <p className="mt-3 max-w-prose text-fog/85">{project.about}</p>
            </>
          )}

          <h3 className={`font-display text-2xl font-semibold ${project.about ? "mt-10" : "mt-12"}`}>The problem</h3>
          <p className="mt-3 max-w-prose text-fog/85">{project.problem}</p>

          {project.how && (
            <>
              <h3 className="mt-10 font-display text-2xl font-semibold">How it works</h3>
              <ol className="mt-5 max-w-prose">
                {project.how.map((s, i) => (
                  <motion.li
                    key={s.title}
                    className="relative flex gap-4 pb-6 last:pb-0"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                  >
                    {i < project.how!.length - 1 && <span className="absolute bottom-0 left-4 top-8 w-px bg-line" aria-hidden />}
                    <span
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border bg-ink text-sm font-semibold accent-text"
                      style={{ borderColor: "var(--accent)" }}
                      aria-hidden
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h4 className="pt-0.5 font-medium">{s.title}</h4>
                      <p className="mt-1 text-fog/85">{s.text}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </>
          )}

          <h3 className="mt-10 font-display text-2xl font-semibold">What I did</h3>
          <ul className="mt-3 max-w-prose space-y-2.5">
            {project.did.map((d) => (
              <li key={d} className="flex gap-3 text-fog/85">
                <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} aria-hidden />
                {d}
              </li>
            ))}
          </ul>

          {project.built && (
            <>
              <h3 className="mt-10 font-display text-2xl font-semibold">How it&apos;s built</h3>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.built.map((b) => (
                  <div key={b.title} className="rounded-xl border border-line bg-panel/40 p-4">
                    <dt className="font-medium">{b.title}</dt>
                    <dd className="mt-1 text-[15px] text-fog/85">{b.text}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}

          <h3 className="mt-10 font-display text-2xl font-semibold">Results</h3>
          <ul className="mt-3 max-w-prose space-y-2.5">
            {project.outcome.map((o) => (
              <li key={o} className="rounded-xl border border-line bg-panel/40 px-4 py-3">
                <CountUp text={o} />
              </li>
            ))}
          </ul>

          {project.next && (
            <>
              <h3 className="mt-10 font-display text-2xl font-semibold">What&apos;s next</h3>
              <p className="mt-3 max-w-prose text-fog/85">{project.next}</p>
            </>
          )}

          {project.links.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-4">
              {project.links.map((l) => (
                <div key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-medium text-ink"
                    style={{ background: "var(--accent)" }}
                  >
                    {l.label} <ArrowUpRight size={17} aria-hidden />
                  </a>
                  {l.note && <p className="mt-2 text-sm text-mute">{l.note}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
