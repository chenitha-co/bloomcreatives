"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HomeMotion({ children, className }: { children: ReactNode; className: string }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const page = root.current;
    if (!page) return;
    const media = gsap.matchMedia(page);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(page);

      // Opening sequence
      gsap.timeline({ defaults: { ease: "power4.out", duration: 1.1 } })
        .from(q("[data-frame]"), { opacity: 0, y: 60, scale: 0.96 })
        .from(q("[data-portrait]"), { opacity: 0, scale: 1.18, y: 40, duration: 1.6 }, "-=0.8")
        .from(q("[data-line]"), { yPercent: 115, stagger: 0.12 }, "-=1.3")
        .from(q("[data-intro]"), { opacity: 0, y: 30, stagger: 0.07, duration: 0.8 }, "-=0.9");

      // Sections and cards rise in as they are scrolled to
      q("[data-reveal]").forEach((el: Element) => {
        gsap.from(el, {
          opacity: 0, y: 70, scale: 0.95, duration: 1, ease: "power3.out",
          delay: Number(el.getAttribute("data-reveal")) || 0,
          scrollTrigger: { trigger: el, start: "top 98%", once: true }
        });
      });

      q("[data-words]").forEach((el: Element) => {
        gsap.from(el.querySelectorAll("[data-word]"), {
          opacity: 0.08, yPercent: 40, stagger: 0.07, ease: "none",
          scrollTrigger: { trigger: el, start: "top 92%", end: "top 55%", scrub: 0.6 }
        });
      });

      // Count numbers up
      q("[data-count]").forEach((el: Element) => {
        const end = Number(el.getAttribute("data-count"));
        const counter = { value: 0 };
        gsap.to(counter, {
          value: end, duration: 2, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
          onUpdate: () => { el.textContent = String(Math.round(counter.value)); }
        });
      });

      // Scroll parallax
      q("[data-parallax]").forEach((el: Element) => {
        const distance = Number(el.getAttribute("data-parallax"));
        gsap.fromTo(el, { yPercent: -distance }, {
          yPercent: distance, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true }
        });
      });
    });

    // Pointer depth on the hero (mouse only)
    media.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      const hero = page.querySelector<HTMLElement>("[data-hero]");
      if (!hero) return;
      const layers = Array.from(hero.querySelectorAll<HTMLElement>("[data-depth]"));
      const move = (event: PointerEvent) => {
        const box = hero.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        layers.forEach((layer) => {
          const depth = Number(layer.dataset.depth);
          gsap.to(layer, { x: x * depth, y: y * depth, duration: 0.8, ease: "power2.out", overwrite: "auto" });
        });
      };
      hero.addEventListener("pointermove", move);
      return () => hero.removeEventListener("pointermove", move);
    });

    return () => media.revert();
  }, []);

  return <main ref={root} className={className}>{children}</main>;
}
