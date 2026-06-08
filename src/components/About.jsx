import { motion } from "framer-motion";
import { Section } from "./Section.jsx";

export function About() {
  return (
    <Section
      id="about"
      subtitle="About"
      title="Building full-stack web applications end-to-end"
      className="bg-surface-muted/50"
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface-muted to-surface shadow-soft dark:shadow-soft-dark"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80')] bg-cover bg-center opacity-90 dark:opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent dark:from-surface" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-sm font-medium text-ink-muted">Workspace</p>
            <p className="mt-1 font-display text-2xl text-ink">Build. Ship. Iterate.</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="space-y-5"
        >
          <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
            Full Stack Developer with hands-on experience in building responsive web
            applications, admin dashboards, CRUD systems, CMS platforms, and
            database-driven solutions. Skilled in React, JavaScript, Node.js,
            Express.js, MySQL, PostgreSQL, and Strapi CMS.
          </p>
          <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
            Passionate about creating scalable applications, clean user interfaces,
            and efficient backend architectures. Continuously learning modern
            technologies and applying them through real-world projects focused on
            solving practical business problems.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}
