"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Smooth scrolling and entrance animation. Content is fully visible without it.
export default function Motion({ children }) {
  const root = useRef(null);

  useGSAP(
    (context, contextSafe) => {
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lenis = calm ? null : new Lenis({ anchors: { offset: -60 } });
      const tick = (time) => lenis.raf(time * 1000);
      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
      }
      const go = (e) => (lenis ? lenis.scrollTo(e.detail, { duration: 1.6 }) : window.scrollTo(0, e.detail));
      window.addEventListener("tour:go", go);

      const animate = contextSafe(() => {
        gsap.utils.toArray("[data-title]").forEach((el) => {
          const split = SplitText.create(el, { type: "lines,words", mask: "lines" });
          gsap.from(split.words, {
            yPercent: 110, rotate: 4, duration: 0.9, ease: "power4.out", stagger: 0.05,
            scrollTrigger: { trigger: el, start: "top 88%" },
            onComplete: () => split.revert(),
          });
        });
        gsap.utils.toArray("[data-group]").forEach((el) => {
          gsap.from(el.children, { y: 60, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 85%" } });
        });
        gsap.utils.toArray("[data-drift]").forEach((el) => {
          gsap.fromTo(el, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });
        gsap.from(".portrait", { scale: 0.8, rotate: -5, ease: "none", scrollTrigger: { trigger: "#about", start: "top 85%", end: "top 20%", scrub: 0.6 } });
        gsap.to(".tape-row", { xPercent: -50, ease: "none", duration: 28, repeat: -1 });
        gsap.from(".neon span", { opacity: 0.12, duration: 0.12, stagger: { each: 0.09, from: "random" }, scrollTrigger: { trigger: ".neon", start: "top 85%" } });
      });
      if (!calm) document.fonts.ready.then(animate);

      const watcher = new ResizeObserver(() => ScrollTrigger.refresh());
      watcher.observe(root.current);
      return () => {
        window.removeEventListener("tour:go", go);
        watcher.disconnect();
        gsap.ticker.remove(tick);
        lenis?.destroy();
      };
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
