import { useEffect, useState } from "react";

const SECTION_IDS = [
  "hero",
  "about",
  "tech-stack",
  "projects",
  "experience",
  "contact",
];

function getActivationOffset() {
  const nav = document.querySelector("header nav");
  const navbarHeight = nav?.offsetHeight ?? 64;
  const section =
    document.getElementById(SECTION_IDS[1]) ??
    document.getElementById(SECTION_IDS[0]);
  const scrollMargin = section
    ? parseFloat(getComputedStyle(section).scrollMarginTop) || navbarHeight
    : navbarHeight;

  return Math.max(navbarHeight, scrollMargin);
}

function detectActiveSection() {
  const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
    Boolean
  );
  if (elements.length === 0) return SECTION_IDS[0];

  const offset = getActivationOffset();
  const scrollBottom = window.scrollY + window.innerHeight;
  const docHeight = document.documentElement.scrollHeight;

  if (scrollBottom >= docHeight - 2) {
    return SECTION_IDS[SECTION_IDS.length - 1];
  }

  for (let i = elements.length - 1; i >= 0; i--) {
    const { top } = elements[i].getBoundingClientRect();
    if (top <= offset) {
      return elements[i].id;
    }
  }

  return elements[0].id;
}

export function useActiveSection() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const next = detectActiveSection();
      setActiveId((prev) => (prev === next ? prev : next));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    const onClick = (e) => {
      const anchor = e.target.closest?.("a[href^='#']");
      if (!anchor) return;
      const id = anchor.getAttribute("href")?.slice(1);
      if (id && SECTION_IDS.includes(id)) {
        setActiveId(id);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    document.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return activeId;
}
