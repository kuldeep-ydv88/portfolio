"use client";
import { useLayoutEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function LenisScroll() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ anchors: { offset: -52 }, autoRaf: true });
      lenis.on("scroll", ScrollTrigger.update);
      const defaults = { ease: "power3.out", duration: 0.85 };
      gsap
        .timeline({ defaults })
        .from("h1 b", { yPercent: 104, stagger: 0.11 })
        .from(".intro", { opacity: 0, y: 18, stagger: 0.13 }, 0)
        .from(".portrait", { clipPath: "inset(100% -30% -20% -20%)" }, 0.08);
      gsap.from(".progress", {
        scaleX: 0,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: true },
      });
      for (const el of document.querySelectorAll(
        "h2,article:not(.projects article),.filters",
      )) {
        gsap.from(el, {
          ...defaults,
          y: 38,
          opacity: 0,
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
        });
      }
      for (const list of document.querySelectorAll(".skills ul")) {
        gsap.from(list.querySelectorAll("li"), {
          opacity: 0,
          y: 8,
          stagger: 0.055,
          duration: 0.4,
          scrollTrigger: { trigger: list, start: "top 94%", once: true },
        });
      }
      const observer = new ResizeObserver(() => ScrollTrigger.refresh());
      observer.observe(document.querySelector("main"));
      return () => {
        observer.disconnect();
        lenis.destroy();
      };
    });
    return () => media.revert();
  }, []);
  return null;
}
