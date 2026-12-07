import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Config ScrollTrigger seragam: main saat masuk, reset saat keluar (dua arah). */
export const sectionTrigger = (trigger: Element | null): ScrollTrigger.Vars => ({
  trigger,
  start: "top 65%",
  end: "bottom 15%",
  // urutan: onEnter, onLeave, onEnterBack, onLeaveBack
  toggleActions: "play reset play reset",
});