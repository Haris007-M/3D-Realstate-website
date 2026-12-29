"use client";

import { useEffect } from "react";

// Older phones (iOS before 26) and Firefox lack CSS scroll-driven animations.
// There, anything marked data-reveal rises into place once as it scrolls into view.
export function RevealFallback() {
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        (target as HTMLElement).style.opacity = "";
        target.animate([{ opacity: 0, transform: "translateY(60px) scale(0.95)" }, {}], { duration: 900, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
      }
    });
    const waiting = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter((el) => el.getBoundingClientRect().top > innerHeight);
    for (const el of waiting) {
      el.style.opacity = "0";
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      for (const el of waiting) el.style.opacity = "";
    };
  }, []);

  return null;
}
