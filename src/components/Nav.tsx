"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { profile } from "@/data/content";

const links = [
  { href: "#work", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the section currently in the middle of the screen
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = `#${e.target.id}`;
          if (e.isIntersecting) setActive(id);
          else setActive((a) => (a === id ? "" : a));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) seen.observe(el);
    });
    return () => seen.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line/70 bg-ink/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-page items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          Niraj Kadekar
        </a>

        <ul className="hidden items-center gap-8 text-[15px] text-mute md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? "location" : undefined}
                className={`relative py-1.5 transition-colors hover:text-fog ${active === l.href ? "text-fog" : ""}`}
              >
                {l.label}
                {active === l.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full"
                    style={{ background: "var(--accent)" }}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.cvs[0].file}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-fog transition-colors hover:border-[var(--accent)]"
            >
              <Download size={15} aria-hidden /> CV
            </a>
          </li>
        </ul>

        <button
          className="-mr-2 grid h-11 w-11 place-items-center rounded-md text-fog md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence initial={false}>
      {open && (
        <motion.div
          className="overflow-hidden md:hidden"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
        <ul className="space-y-1 border-t border-line/70 px-5 pb-5 pt-3">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-2 text-lg">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.cvs[0].file} download className="mt-2 inline-flex items-center gap-2 py-2 text-lg accent-text">
              <Download size={18} aria-hidden /> Download CV
            </a>
          </li>
        </ul>
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  );
}
