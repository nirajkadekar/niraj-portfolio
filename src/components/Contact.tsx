"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, Copy, Download, Github, Linkedin, Loader2, Mail, Phone } from "lucide-react";
import { contactEndpoint, profile } from "@/data/content";
import { Heading, Reveal } from "./Motion";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: the address is still visible and clickable
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      setError("Fill in your name, email and a message so I can reply.");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio message from ${name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
      setError(`The message didn't go through. Email me directly at ${profile.email}.`);
    }
  }

  const field =
    "w-full rounded-xl border border-line bg-deep px-4 py-3 text-fog placeholder:text-mute/70 transition-[border-color,box-shadow] duration-300 focus:border-[var(--accent)] focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--accent)_15%,transparent)] focus:outline-none";

  return (
    <section id="contact" className="scroll-mt-20 border-t border-line/60 pb-10 pt-20 sm:pt-28">
      <div className="mx-auto grid max-w-page gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <Heading text="Let's work together" className="text-[clamp(2.5rem,6vw,4rem)] leading-[1.02]" />
          <p className="mt-5 max-w-md text-mute">
            I&apos;m a fresher with intern-level experience in several fields, looking for an entry-level role as an analyst, developer or in digital marketing. Send a message
            or download the CV that fits the role.
          </p>

          <ul className="mt-8 space-y-3">
            <li className="flex items-center gap-1">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 hover:text-[var(--accent)]">
                <Mail size={19} className="shrink-0" aria-hidden /> <span className="break-all">{profile.email}</span>
              </a>
              <button type="button" onClick={copyEmail} aria-label="Copy email address" className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-mute transition-colors hover:bg-panel hover:text-fog">
                <motion.span key={copied ? "done" : "copy"} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                  {copied ? <Check size={17} className="text-measure" aria-hidden /> : <Copy size={17} aria-hidden />}
                </motion.span>
              </button>
              <span aria-live="polite" className="text-sm text-measure">
                {copied && "Copied"}
              </span>
            </li>
            <li>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-3 hover:text-[var(--accent)]">
                <Phone size={19} aria-hidden /> {profile.phone}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-[var(--accent)]">
                <Linkedin size={19} aria-hidden /> LinkedIn
              </a>
            </li>
            {profile.github && (
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-[var(--accent)]">
                  <Github size={19} aria-hidden /> GitHub
                </a>
              </li>
            )}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            {profile.cvs.map((cv) => (
              <a
                key={cv.file}
                href={cv.file}
                download
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 transition-colors hover:border-[var(--accent)]"
              >
                <Download size={17} aria-hidden /> {cv.label}
              </a>
            ))}
          </div>
        </div>

        <Reveal>
        <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-3xl border border-line bg-panel/40 p-6 sm:p-8">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm text-mute">
              Your name
            </label>
            <input id="name" name="name" autoComplete="name" className={field} placeholder="Priya Sharma" />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm text-mute">
              Email
            </label>
            <input id="email" name="email" type="email" autoComplete="email" className={field} placeholder="priya@company.com" />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm text-mute">
              Message
            </label>
            <textarea id="message" name="message" rows={5} className={`${field} resize-none`} placeholder="Tell me about the role or project" />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full py-3 font-medium text-ink transition-[opacity,transform] active:scale-[0.98] disabled:opacity-60"
            style={{ background: "var(--accent)" }}
          >
            {status === "sending" ? (
              <>
                <Loader2 size={18} className="animate-spin" aria-hidden /> Sending
              </>
            ) : (
              "Send message"
            )}
          </button>

          <p aria-live="polite" className="min-h-[1.5rem] text-sm">
            {status === "sent" && (
              <motion.span
                className="inline-flex items-center gap-1.5 text-measure"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
              >
                <Check size={16} aria-hidden /> Message sent. I'll get back to you soon.
              </motion.span>
            )}
            {status === "error" && <span className="text-grow">{error}</span>}
          </p>
        </form>
        </Reveal>
      </div>

      <footer className="mx-auto mt-24 flex max-w-page flex-col gap-2 border-t border-line/60 px-5 pt-8 text-sm text-mute sm:flex-row sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {profile.fullName}</p>
        <p>Built with Next.js, Tailwind CSS and Motion</p>
      </footer>
    </section>
  );
}
