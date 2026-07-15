import { motion } from "framer-motion";
import { Section } from "./Section.jsx";
import { SKILL_GROUPS } from "../data/site.js";

export function TechStack() {
  return (
    <Section
      id="tech-stack"
      subtitle="TECH STACK"
      title="Technologies I Use"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((group, i) => (
          <motion.article
            key={group.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-soft transition hover:border-accent/30 hover:shadow-lg dark:bg-surface-muted/40 dark:shadow-soft-dark"
          >
            <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-lg text-accent transition group-hover:bg-accent/15">
              {group.icon}
            </span>

            <h3 className="text-lg font-semibold text-ink">
              {group.title}
            </h3>

            <ul className="mt-4 flex flex-1 flex-col gap-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-ink-muted transition group-hover:text-ink"
                >
                  <span
                    className="h-1 w-1 shrink-0 rounded-full bg-accent/60"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}