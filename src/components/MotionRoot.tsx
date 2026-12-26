"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One small engine for every effect on the site, driven by data attributes in the markup:
 * data-reveal (slide in from a side), data-parallax (drift while scrolling), data-tilt (3D lean toward the pointer).
 * Content is fully visible without JavaScript and for visitors who prefer reduced motion.
 */
export function MotionRoot() {
  const path = usePathname();

  useEffect(() => {
    // The tall top margin counts everything already scrolled past as seen, so fast jumps never leave gaps.
    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-in", "");
        seen.unobserve(entry.target);
      }
    }, { rootMargin: "100000px 0px -8% 0px", threshold: 0.08 });
    const watch = (root: ParentNode) => root.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => seen.observe(el));
    watch(document);
    const added = new MutationObserver((changes) => changes.forEach((c) => c.addedNodes.forEach((n) => {
      if (!(n instanceof HTMLElement)) return;
      if (n.matches("[data-reveal]:not([data-in])")) seen.observe(n);
      watch(n);
    })));
    added.observe(document.body, { childList: true, subtree: true });
    return () => { seen.disconnect(); added.disconnect(); };
  }, [path]);

  useEffect(() => {
    const root = document.documentElement;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const paint = () => {
      frame = 0;
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--scroll", String(max > 0 ? scrollY / max : 0));
      root.toggleAttribute("data-scrolled", scrollY > 40);
      if (calm.matches) return;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const box = (el.parentElement ?? el).getBoundingClientRect();
        if (box.bottom < -200 || box.top > innerHeight + 200) return;
        const offset = (box.top + box.height / 2 - innerHeight / 2) * Number(el.dataset.parallax);
        el.style.setProperty("--shift", `${offset.toFixed(1)}px`);
      });
    };
    const queue = () => { frame ||= requestAnimationFrame(paint); };
    const lean = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || calm.matches) return;
      const card = (event.target as Element).closest?.<HTMLElement>("[data-tilt]");
      if (!card) return;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
      card.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
      card.style.setProperty("--rx", `${((0.5 - y) * 9).toFixed(2)}deg`);
      card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    };
    const settle = (event: PointerEvent) => {
      const card = (event.target as Element).closest?.<HTMLElement>("[data-tilt]");
      if (card && !card.contains(event.relatedTarget as Node)) { card.style.removeProperty("--rx"); card.style.removeProperty("--ry"); }
    };
    // The page curtain only plays when moving between pages, never on the first load.
    const leaving = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a");
      if (link && link.origin === location.origin && link.pathname !== location.pathname) root.setAttribute("data-nav", "");
    };
    paint();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    document.addEventListener("pointermove", lean, { passive: true });
    document.addEventListener("pointerout", settle);
    document.addEventListener("click", leaving, true);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue); removeEventListener("resize", queue);
      document.removeEventListener("pointermove", lean); document.removeEventListener("pointerout", settle);
      document.removeEventListener("click", leaving, true);
    };
  }, []);

  return <div className="progress" aria-hidden="true" />;
}
