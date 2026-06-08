import { SITE } from "../data/site.js";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-sm text-ink-muted sm:flex-row sm:text-left sm:px-6 lg:px-8">
        <p>
          © {year} {SITE.name}. All rights reserved.
        </p>
        <p className="text-xs sm:text-sm">Crafted with React, Vite, and Tailwind CSS.</p>
      </div>
    </footer>
  );
}
