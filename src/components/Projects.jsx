import { motion } from "framer-motion";
import { Section } from "./Section.jsx";
import { PROJECTS } from "../data/site.js";

export function Projects() {
  return (
    <Section
      id="projects"
      subtitle="Work"
      title="Selected projects"
      className="bg-surface-muted/50"
    >
      <div className="grid items-stretch gap-8 md:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project, index }) {
  const isFeatured = project.featured;
  const isFoodTheme = project.theme === "food";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group/card relative h-full overflow-hidden rounded-2xl border border-border bg-surface shadow-soft transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-xl dark:bg-surface-muted/30 dark:shadow-soft-dark dark:hover:shadow-2xl ${
        isFoodTheme
          ? "hover:border-amber-400/35 hover:shadow-amber-500/10"
          : project.theme === "stranger"
            ? "hover:border-red-500/35 hover:shadow-red-950/20"
            : ""
      } ${
        isFeatured
          ? "md:col-span-2 md:grid md:grid-cols-2 md:items-stretch"
          : "flex flex-col"
      }`}
    >
      <ProjectPreview project={project} isFeatured={isFeatured} />

      <div
        className={`flex min-w-0 flex-col p-6 sm:p-7 ${
          isFeatured ? "md:justify-center md:p-8" : "flex-1"
        }`}
      >
        {(project.featured || project.category || project.statusBadge || project.status) && (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {project.featured && (
            <span className="inline-flex w-fit items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold tracking-wide text-accent">
              Featured project
            </span>
          )}
          {project.category && (
            <span
              className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
                isFoodTheme
                  ? "bg-amber-500/10 text-amber-800 dark:text-amber-200"
                  : "bg-surface-muted text-ink-muted"
              }`}
            >
              {project.category}
            </span>
          )}
          {project.statusBadge && (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border/80 bg-surface-muted/80 px-3 py-1 text-xs font-semibold tracking-wide">
              <span className="text-emerald-700 dark:text-emerald-300">
                {project.statusBadge.live}
              </span>
              <span className="text-ink-muted/40" aria-hidden="true">
                |
              </span>
              <span className="text-amber-800 dark:text-amber-200">
                {project.statusBadge.local}
              </span>
            </span>
          )}
          {project.status && (
            <span className="inline-flex w-fit items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-300">
              {project.status}
            </span>
          )}
        </div>
        )}

        <h3
          className={`font-semibold text-ink ${isFeatured ? "text-2xl leading-tight" : "text-xl"}`}
        >
          {project.title}
        </h3>

        <p
          className={`mt-3 leading-relaxed text-ink-muted ${isFeatured ? "text-base" : "flex-1 text-sm"}`}
        >
          {project.description}
        </p>

        {project.features?.length > 0 && (
          <ul
            className={`mt-5 grid gap-2 ${
              isFeatured || project.features.length > 4
                ? "sm:grid-cols-2"
                : "grid-cols-1"
            }`}
          >
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm text-ink-muted"
              >
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <span
              key={t}
              className="rounded-md border border-border/80 bg-surface-muted/80 px-2.5 py-1 text-xs font-medium text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-accent/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/30 sm:flex-none"
            >
              Live Demo
              <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex flex-1 cursor-not-allowed items-center justify-center rounded-full border border-dashed border-border bg-transparent px-5 py-2.5 text-sm font-semibold text-ink-muted sm:flex-none"
              title="Live URL coming soon"
            >
              Demo soon
            </button>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-surface-muted/60 px-5 py-2.5 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface-muted hover:text-accent hover:shadow-md sm:flex-none"
          >
            <GitHubIcon className="h-4 w-4" />
            {project.githubLabel ?? "GitHub"}
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectPreview({ project, isFeatured }) {
  const isFoodTheme = project.theme === "food";
  const isStrangerTheme = project.theme === "stranger";
  const useContainFit =
    project.imageFit === "contain" || isFoodTheme || isFeatured;
  const imageObjectClass = useContainFit
    ? "object-contain object-center"
    : "object-cover object-top";
  const previewFrameClass = isFoodTheme
    ? "border-amber-200/70 bg-gradient-to-br from-amber-50/90 via-orange-50/50 to-rose-50/40 shadow-sm shadow-amber-500/10 dark:border-amber-500/20 dark:from-amber-950/30 dark:via-orange-950/20 dark:to-rose-950/15 dark:shadow-amber-900/20"
    : isStrangerTheme
      ? "border-red-900/30 bg-gradient-to-br from-neutral-950 via-red-950/40 to-neutral-900 shadow-sm shadow-red-950/30 dark:border-red-500/20"
      : "border-border/70 bg-white dark:bg-surface";
  const previewShellClass = isFoodTheme
    ? "bg-gradient-to-br from-amber-50/60 via-orange-50/30 to-rose-50/20 dark:from-amber-950/25 dark:via-orange-950/15 dark:to-transparent"
    : isStrangerTheme
      ? "bg-gradient-to-br from-neutral-900/90 via-red-950/50 to-neutral-950 dark:from-neutral-950 dark:via-red-950/30 dark:to-neutral-950"
      : "bg-surface-muted/50";

  if (project.image) {
    if (isFeatured) {
      return (
        <div
          className={`flex min-h-[220px] flex-col border-b border-border md:min-h-0 md:border-b-0 md:border-r ${previewShellClass}`}
        >
          <div className="flex flex-1 items-center justify-center p-4 sm:p-5 md:p-6">
            <figure className="group/image m-0 w-full max-w-lg md:max-w-none">
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border shadow-sm transition-shadow duration-300 group-hover/card:shadow-md ${previewFrameClass}`}
              >
                <img
                  src={project.image}
                  alt={`${project.title} homepage preview`}
                  className={`absolute inset-0 size-full transition-[transform,filter] duration-500 ease-out group-hover/image:scale-[1.015] group-hover/image:brightness-[1.03] ${imageObjectClass}`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>
          </div>
        </div>
      );
    }

    return (
      <div className={`border-b border-border p-4 ${previewShellClass}`}>
        <figure className="group/image m-0 overflow-hidden rounded-xl">
          <div
            className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border shadow-sm transition-shadow duration-300 group-hover/card:shadow-md ${previewFrameClass}`}
          >
            <img
              src={project.image}
              alt={`${project.title} homepage preview`}
              className={`absolute inset-0 size-full transition-[transform,filter] duration-500 ease-out group-hover/image:scale-[1.015] group-hover/image:brightness-[1.03] ${imageObjectClass}`}
              loading="lazy"
              decoding="async"
            />
          </div>
        </figure>
      </div>
    );
  }

  return (
    <div
      className={`relative border-b border-border bg-gradient-to-br ${project.accent} ${
        isFeatured
          ? "min-h-[200px] md:min-h-0 md:border-b-0 md:border-r"
          : "h-44"
      }`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_40%,rgb(255_255_255/0.06)_50%,transparent_60%)] dark:bg-[linear-gradient(120deg,transparent_40%,rgb(255_255_255/0.04)_50%,transparent_60%)]" />
    </div>
  );
}

function CheckIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ArrowIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function GitHubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}
