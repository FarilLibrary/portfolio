"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import gsap from "gsap";

export function useTabCardsPop(
  panelRef: RefObject<HTMLElement | null>,
  tabId: string | undefined,
  order: string[]
) {
  const prevIndex = useRef<number | null>(null);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel || !tabId) return;

    const idx = order.indexOf(tabId);
  
    if (prevIndex.current === null) {
      prevIndex.current = idx;
      return;
    }
    if (idx === prevIndex.current) return; 
    const dir = idx > prevIndex.current ? 1 : -1;
    prevIndex.current = idx;

    const cards = panel.querySelectorAll<HTMLElement>("[data-card]");
    if (!cards.length) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { reduce } = ctx.conditions as { reduce?: boolean };

        if (reduce) {
          gsap.fromTo(
            cards,
            { opacity: 0 },
            { opacity: 1, duration: 0.2, clearProps: "opacity" }
          );
          return;
        }

        gsap.fromTo(
          cards,
          { opacity: 0, scale: 0.85, y: 24, x: dir * 40 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            x: 0,
            duration: 0.55,
            ease: "back.out(1.6)",
            stagger: 0.08,
            overwrite: "auto",
            clearProps: "transform,opacity",
          }
        );
      }
    );

    return () => mm.revert();
  }, [tabId]); 
}