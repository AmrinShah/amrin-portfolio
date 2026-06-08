import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Section({
  id,
  className = "",
  children,
  title,
  subtitle,
  ...props
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 py-20 md:py-28 ${className}`}
      {...props}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <motion.header
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="mb-12 md:mb-16"
          >
            {subtitle && (
              <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl tracking-tight text-ink md:text-4xl lg:text-5xl">
                {title}
              </h2>
            )}
          </motion.header>
        )}
        {children}
      </div>
    </section>
  );
}
