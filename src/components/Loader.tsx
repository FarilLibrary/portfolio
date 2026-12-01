"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { getIntroPhase, setIntroPhase } from "@/lib/intro";

const COUNT_TIME = 2.2; // detik untuk 0 sampai 100

export default function Loader() {
  const bg = useRef<HTMLDivElement>(null);
  const counterBox = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLParagraphElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Lewati loading untuk reduced motion, atau kalau sudah pernah berjalan
    if (
      getIntroPhase() !== "loading" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIntroPhase("done");
      setDone(true);
      return;
    }

    document.body.style.overflow = "hidden";
    const counter = { v: 0 };
    let out: gsap.core.Timeline | null = null;

    const fly = () => {
      const el = title.current;
      const target = document.getElementById("nav-logo");
      setIntroPhase("fly"); // Hero dan Navbar mulai

      out = gsap.timeline({
        onComplete: () => {
          setIntroPhase("done");
          document.body.style.overflow = "";
          setDone(true);
        },
      });
      out.to(bg.current, { opacity: 0, duration: 0.9, ease: "power2.inOut" }, 0.15);

      if (el && target) {
        const a = el.getBoundingClientRect();
        const b = target.getBoundingClientRect();
        out
          .to(
            el,
            {
              x: b.left + b.width / 2 - (a.left + a.width / 2),
              y: b.top + b.height / 2 - (a.top + a.height / 2),
              scale: b.width / a.width,
              duration: 1.1,
              ease: "power3.inOut",
            },
            0
          )
          .to(el, { color: "#171717", duration: 0.35, ease: "power1.out" }, 0.8);
      } else {
        out.to(el, { opacity: 0, duration: 0.5 }, 0);
      }
    };

    const tl = gsap.timeline();
    tl.to(counter, {
      v: 100,
      duration: COUNT_TIME,
      ease: "power2.inOut",
      onUpdate: () => {
        if (num.current) num.current.textContent = String(Math.round(counter.v));
      },
    })
      .to(bar.current, { scaleX: 1, duration: COUNT_TIME, ease: "power2.inOut" }, 0)
      .to(counterBox.current, { opacity: 0, y: -20, duration: 0.4, ease: "power2.in" }, ">0.2")
      .fromTo(
        title.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      )
      .to({}, { duration: 0.7 }) // jeda sebentar
      .add(fly);

    return () => {
      tl.kill();
      out?.kill();
      document.body.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Latar polos (tanpa aurora) */}
      <div ref={bg} className="absolute inset-0 bg-[#0A1020]" />

      {/* Hitungan 0 sampai 100 */}
      <div
        ref={counterBox}
        className="absolute inset-0 flex flex-col items-center justify-center text-white"
      >
        <p
          ref={num}
          className="font-display text-[clamp(5rem,16vw,11rem)] font-bold leading-none tabular-nums"
        >
          0
        </p>
        <div className="mt-8 h-px w-48 bg-white/20">
          <div
            ref={bar}
            className="h-px bg-white"
            style={{ transform: "scaleX(0)", transformOrigin: "left" }}
          />
        </div>
      </div>

      {/* Tulisan yang nanti terbang ke navbar */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span
          ref={title}
          className="whitespace-nowrap font-display text-[clamp(2rem,6vw,4rem)] font-bold text-white opacity-0 will-change-transform"
        >
          Faril Portfolio
        </span>
      </div>
    </div>
  );
}