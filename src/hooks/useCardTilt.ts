"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";

/** Tilt 3D + spotlight mengikuti kursor. Event delegation: kartu tidak perlu diubah. */
export function useCardTilt(panelRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    if (!mq.matches) return;

    const MAX = 7; // derajat

    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>("[data-card]");
      if (!card) return;
      // jangan ganggu animasi pop-up yang sedang berjalan
      if (Number(gsap.getProperty(card, "opacity")) < 1) return;

      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;

      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);

      gsap.to(card, {
        rotationY: (px - 0.5) * 2 * MAX,
        rotationX: -(py - 0.5) * 2 * MAX,
        transformPerspective: 900,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onLeave = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>("[data-card]");
      if (!card || card.contains(e.relatedTarget as Node)) return;
      gsap.to(card, {
        rotationX: 0,
        rotationY: 0,
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto",
        clearProps: "transform",
      });
    };

    panel.addEventListener("pointermove", onMove);
    panel.addEventListener("pointerout", onLeave);
    return () => {
      panel.removeEventListener("pointermove", onMove);
      panel.removeEventListener("pointerout", onLeave);
    };
  }, [panelRef]);
}