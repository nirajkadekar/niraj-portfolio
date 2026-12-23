import { ArrowUpRight, FileText } from "lucide-react";
import { education, research } from "@/data/content";
import { Heading, Reveal } from "./Motion";

export default function Background() {
  return (
    <section id="background" className="scroll-mt-20 border-t border-line/60 py-20 sm:py-28">
      <div className="mx-auto grid max-w-page gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <Heading text="Research" />
          <Reveal>
          <article className="mt-8 rounded-3xl border border-line bg-panel/40 p-6 transition-colors duration-300 hover:border-[var(--accent)] sm:p-7">
            <FileText className="text-build" size={26} aria-hidden />
            <h3 className="mt-4 font-display text-2xl font-semibold leading-snug">{research.title}</h3>
            <p className="mt-1 text-sm text-mute">{research.venue}</p>
            <p className="mt-4 text-fog/85">{research.summary}</p>
            <p className="mt-4 text-sm text-mute">{research.authors}</p>
            {research.link && (
              <a href={research.link} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1.5 font-medium accent-text">
                Read the paper <ArrowUpRight size={17} aria-hidden />
              </a>
            )}
          </article>
          </Reveal>
        </div>

        <div>
          <Heading text="Education" />
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {education.map((e, i) => (
              <li key={e.title}>
                <Reveal delay={i * 0.08} className="grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:gap-6">
                <div>
                  <h3 className="text-lg font-medium">{e.title}</h3>
                  <p className="text-mute">
                    {e.place} · {e.score}
                  </p>
                </div>
                <p className="text-sm text-mute sm:pt-1">{e.when}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
