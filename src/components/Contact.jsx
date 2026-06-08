import { motion } from "framer-motion";
import { Section } from "./Section.jsx";
import { SITE, SOCIAL } from "../data/site.js";

export function Contact() {
  const phoneHref = `tel:${SITE.phone.replace(/\s/g, "")}`;

  return (
    <Section
      id="contact"
      subtitle="Contact"
      title="Let’s build something solid"
      className="bg-surface-muted/50"
    >
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4 }}
        className="mb-8 max-w-2xl text-base leading-relaxed text-ink-muted sm:mb-10 sm:text-lg"
      >
        Open to full-time roles, internships, and project collaborations. Reach out
        directly — I typically respond within two business days.
      </motion.p>

      <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ContactCard index={0} label="Email" icon={EnvelopeIcon}>
          <a
            href={`mailto:${SITE.email}`}
            className="break-all text-base font-medium text-ink transition hover:text-accent sm:text-lg"
          >
            {SITE.email}
          </a>
        </ContactCard>

        <ContactCard index={1} label="Phone" icon={PhoneIcon}>
          <a
            href={phoneHref}
            className="text-base font-medium tracking-wide text-ink transition hover:text-accent sm:text-lg"
          >
            {SITE.phone}
          </a>
        </ContactCard>

        <ContactCard index={2} label="Location" icon={MapPinIcon} className="md:col-span-2 lg:col-span-1">
          <p className="text-base font-medium text-ink sm:text-lg">{SITE.location}</p>
        </ContactCard>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.4, delay: 0.12 }}
        className="mt-10 flex flex-wrap items-center gap-3 border-t border-border/80 pt-10 sm:mt-12 sm:pt-12"
      >
        <span className="w-full text-sm font-medium text-ink-muted sm:w-auto">Also on</span>
        <a
          href={SOCIAL.linkedIn}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-accent/40 hover:text-accent"
        >
          LinkedIn
        </a>
        <a
          href={SOCIAL.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-accent/20 transition hover:bg-accent-hover"
        >
          GitHub
        </a>
      </motion.div>
    </Section>
  );
}

function ContactCard({ label, icon: Icon, index, children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={className}
    >
      <div className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-surface p-6 shadow-soft transition hover:border-accent/30 hover:shadow-lg dark:bg-surface-muted/30 dark:shadow-soft-dark sm:flex-row sm:items-center sm:gap-5 sm:p-7">
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {label}
          </p>
          {children}
        </div>
      </div>
    </motion.div>
  );
}

function EnvelopeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
      />
    </svg>
  );
}

function PhoneIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 6.75z"
      />
    </svg>
  );
}

function MapPinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
      />
    </svg>
  );
}
