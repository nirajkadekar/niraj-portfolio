"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUp } from "lucide-react";
import { operations, skills } from "@/data/content";
import { lensColor } from "./lens";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.65, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Section heading whose words slide up one after another. */
export function Heading({ text, className = "text-4xl sm:text-5xl" }: { text: string; className?: string }) {
  return (
    <motion.h2
      className={`font-display font-bold tracking-tight ${className}`}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.09 }}
    >
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <motion.span
              className="inline-block"
              variants={{ hidden: { y: "115%" }, shown: { y: 0 } }}
              transition={{ duration: 0.7, ease }}
            >
              {word}
            </motion.span>
          </span>
        </span>
      ))}
    </motion.h2>
  );
}

/** Pulls its child slightly towards the mouse. Does nothing on touch screens. */
export function Magnetic({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  return (
    <motion.span
      className="inline-block"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.22);
        y.set((e.clientY - r.top - r.height / 2) * 0.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/** Text that counts up when it starts with a number, e.g. "98% parsing effectiveness". */
export function CountUp({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const match = text.match(/^(\d+)(.*)$/);
  const end = match ? Number(match[1]) : 0;

  useEffect(() => {
    if (!match || !inView || reduce) return;
    const controls = animate(0, end, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v));
      },
    });
    return () => {
      controls.stop();
      if (ref.current) ref.current.textContent = String(end);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, end]);

  if (!match) return <>{text}</>;
  return (
    <>
      <span ref={ref} className="font-display text-lg font-semibold tabular-nums accent-text">
        {match[1]}
      </span>
      {match[2]}
    </>
  );
}

/** Dot field behind the hero. Dots light up and move away from the pointer. */
export function DotField({ color }: { color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorRef = useRef(color);
  const reduce = useReducedMotion();

  useEffect(() => {
    colorRef.current = color;
  }, [color]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx || reduce) return;

    const gap = 34;
    const reach = 150;
    let w = 0;
    let h = 0;
    let frame = 0;
    let visible = false;
    let pointer: { x: number; y: number } | null = null;
    const eye = { x: 0, y: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      // with no pointer (or on touch) the light drifts slowly by itself
      const tx = pointer ? pointer.x : w * (0.5 + 0.38 * Math.sin(t / 3800));
      const ty = pointer ? pointer.y : h * (0.42 + 0.28 * Math.cos(t / 5100));
      eye.x += (tx - eye.x) * 0.09;
      eye.y += (ty - eye.y) * 0.09;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = colorRef.current;
      for (let x = gap / 2; x < w; x += gap) {
        for (let y = gap / 2; y < h; y += gap) {
          const dx = x - eye.x;
          const dy = y - eye.y;
          const d = Math.hypot(dx, dy) || 1;
          const f = Math.max(0, 1 - d / reach);
          ctx.globalAlpha = 0.1 + f * 0.65;
          ctx.beginPath();
          ctx.arc(x + (dx / d) * f * 14, y + (dy / d) * f * 14, 1 + f * 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (visible) frame = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => {
      pointer = null;
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(host);
    // only draw while the hero is on screen
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });
    seen.observe(host);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce]);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
}

/** Endless strip of skills. Pauses on hover. The full list is in the Skills section. */
export function SkillStrip() {
  // mixed on purpose, so no single kind of work dominates
  const items = [0, 1, 2, 3, 4].flatMap((i) => [
    ...(["measure", "build", "grow"] as const).map((l) => ({ name: skills[l][i], color: lensColor[l] })),
    ...(operations[i] ? [{ name: operations[i], color: lensColor.all }] : []),
  ]);
  return (
    <div className="marquee overflow-hidden border-t border-line/60 py-5" aria-hidden>
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0">
            {items.map((s) => (
              <li key={s.name} className="flex items-center gap-3 whitespace-nowrap px-5 font-display text-lg text-mute transition-colors hover:text-fog sm:text-xl">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} />
                {s.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#top"
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-30 grid h-12 w-12 place-items-center rounded-full border border-line bg-panel/90 text-fog backdrop-blur transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowUp size={20} aria-hidden />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
