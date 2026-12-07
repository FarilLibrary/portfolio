"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Pop-up dua arah saat scroll.
 * Tandai elemen dengan atribut data-reveal. Masuk dari bawah/atas: muncul,
 * keluar ke bawah/atas: menghilang cepat. Mati bila prefers-reduced-motion.
 */
export function useScrollReveal(
  rootRef: RefObject<HTMLElement | null>,
  selector = "[data-reveal]"
) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
        const tween = gsap.from(el, {
          opacity: 0,
          y: 30,
          scale: 0.96,
          duration: 0.6,
          ease: "power2.out",
          paused: true,
        });

        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          end: "bottom 12%",
          onEnter: () => tween.timeScale(1).play(),
          onEnterBack: () => tween.timeScale(1).play(),
          onLeave: () => tween.timeScale(2.5).reverse(),
          onLeaveBack: () => tween.timeScale(2.5).reverse(),
        });
      });
    }, root);

    return () => ctx.revert();
  }, [rootRef, selector]);
}