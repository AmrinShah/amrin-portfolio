import { motion } from "framer-motion";
import { Section } from "./Section.jsx";
import { EXPERIENCE } from "../data/site.js";

export function Experience() {
  return (
    <Section
      id="experience"
      subtitle="Experience"
      title="Experience"
      className="bg-surface-muted/50"
    >
      <div className="relative mx-auto max-w-3xl">
        <div
          className="absolute left-[1.125rem] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent/40 via-border to-transparent md:block"
          aria-hidden="true"
        />

        <ol className="space-y-8 md:space-y-10">
          {EXPERIENCE.map((entry, i) => (
            <ExperienceCard key={entry.company} entry={entry} index={i} />
          ))}
        </ol>
      </div>
    </Section>
  );
}

function ExperienceCard({ entry, index }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="relative md:pl-14"
    >
      <span
        className="absolute left-0 top-6 hidden h-9 w-9 items-center justify-center rounded-full border-2 border-accent/30 bg-surface shadow-soft md:inline-flex dark:bg-surface-muted"
        aria-hidden="true"
      >
        <BriefcaseIcon className="h-4 w-4 text-accent" />
      </span>

      <article className="rounded-2xl border border-border bg-surface p-6 shadow-soft transition hover:border-accent/25 hover:shadow-lg dark:bg-surface-muted/30 dark:shadow-soft-dark sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex items-start gap-2 md:hidden">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                <BriefcaseIcon className="h-4 w-4 text-accent" />
              </span>
            </div>
            <h3 className="text-lg font-semibold leading-snug text-ink sm:text-xl">
              {entry.company}
            </h3>
            {entry.role && (
              <p className="mt-1.5 text-base font-medium text-accent">{entry.role}</p>
            )}
          </div>
          <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-accent sm:mt-1">
            <CalendarIcon className="h-3.5 w-3.5" />
            {entry.duration}
          </span>
        </div>

        <ul className="mt-6 space-y-3 border-t border-border/80 pt-6">
          {entry.responsibilities.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </article>
    </motion.li>
  );
}

function BriefcaseIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.449.148-.9.286-1.35.408m-13.5 0c.45.122.9.26 1.35.408M9.75 8.25H5.625c-.621 0-1.125.504-1.125 1.125v3.659M15 8.25h4.125c.621 0 1.125.504 1.125 1.125v3.659M9.75 8.25v-1.5a2.25 2.25 0 012.25-2.25h.75a2.25 2.25 0 012.25 2.25v1.5m-6 0h6"
      />
    </svg>
  );
}

function CalendarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
      />
    </svg>
  );
}
