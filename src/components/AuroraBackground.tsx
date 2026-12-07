"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type AuroraVariant = "a" | "b" | "c";

const MESH: Record<AuroraVariant, string> = {
  a:
    "radial-gradient(at 12% 18%, #1b2f6b 0px, transparent 50%)," +
    "radial-gradient(at 88% 12%, #3b4a63 0px, transparent 50%)," +
    "radial-gradient(at 80% 88%, #1a2f66 0px, transparent 50%)," +
    "radial-gradient(at 8% 85%, #2b3442 0px, transparent 50%)," +
    "radial-gradient(at 50% 50%, #1d2740 0px, transparent 60%)",
  b:
    "radial-gradient(at 85% 15%, #1b2f6b 0px, transparent 50%)," +
    "radial-gradient(at 12% 10%, #2b3442 0px, transparent 50%)," +
    "radial-gradient(at 20% 90%, #1a2f66 0px, transparent 50%)," +
    "radial-gradient(at 90% 85%, #3b4a63 0px, transparent 50%)," +
    "radial-gradient(at 50% 45%, #1d2740 0px, transparent 60%)",
  c:
    "radial-gradient(at 50% 100%, #1b2f6b 0px, transparent 55%)," +
    "radial-gradient(at 12% 8%, #2b3442 0px, transparent 50%)," +
    "radial-gradient(at 88% 14%, #3b4a63 0px, transparent 50%)," +
    "radial-gradient(at 50% 40%, #1d2740 0px, transparent 60%)",
};

const ORBS: Record<AuroraVariant, string[]> = {
  a: [
    "-left-32 -top-24 h-[30rem] w-[30rem] from-blue-700/40 to-indigo-900/30",
    "-bottom-40 -right-32 h-[32rem] w-[32rem] from-slate-500/35 to-slate-700/30",
  ],
  b: [
    "-right-32 -top-24 h-[30rem] w-[30rem] from-slate-500/35 to-slate-700/30",
    "-bottom-40 -left-32 h-[32rem] w-[32rem] from-blue-700/40 to-indigo-900/30",
  ],
  c: [
    "-bottom-48 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 from-blue-700/45 to-indigo-900/30",
    "-right-32 top-0 h-[26rem] w-[26rem] from-slate-500/35 to-slate-700/30",
  ],
};

const BUBBLES: Record<AuroraVariant, { left: string; top: string; size: number }[]> = {
  a: [
    { left: "4%", top: "18%", size: 84 },
    { left: "92%", top: "62%", size: 100 },
    { left: "50%", top: "94%", size: 60 },
  ],
  b: [
    { left: "94%", top: "12%", size: 90 },
    { left: "3%", top: "70%", size: 110 },
    { left: "48%", top: "4%", size: 56 },
  ],
  c: [
    { left: "6%", top: "60%", size: 96 },
    { left: "90%", top: "22%", size: 76 },
    { left: "78%", top: "88%", size: 58 },
  ],
};

const particleColors = ["bg-white", "bg-sky-300", "bg-blue-200", "bg-slate-300"];
const makeParticles = (off: number) =>
  Array.from({ length: 14 }, (_, i) => ({
    left: (i * 37 + 11 + off) % 100,
    top: (i * 53 + 7 + off * 2) % 100,
    size: 2 + (i % 3) * 1.5,
    dur: 6 + (i % 5) * 1.6,
    color: particleColors[i % 4],
  }));
const PARTICLES: Record<AuroraVariant, ReturnType<typeof makeParticles>> = {
  a: makeParticles(0),
  b: makeParticles(23),
  c: makeParticles(47),
};

export default function AuroraBackground({
    variant = "a",
    divider = false,
  }: {
    variant?: AuroraVariant;
    divider?: boolean;
  }) {
  const ref = useRef<HTMLDivElement>(null);
  const particles = PARTICLES[variant];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = ref.current;
    const section = host?.parentElement;
    if (!host || !section) return;

    const ctx = gsap.context(() => {
      const loops: gsap.core.Tween[] = [];
      const rand = gsap.utils.random;
      const sign = () => (Math.random() < 0.5 ? -1 : 1);
      const desync = (tw: gsap.core.Tween) => {
        tw.progress(rand(0, 1)); // titik awal siklus diacak
        return tw;
      };
      const loop = { ease: "sine.inOut", yoyo: true, repeat: -1 };

      gsap.utils.toArray<HTMLElement>(".ab-orb").forEach((el) => {
        loops.push(
          desync(
            gsap.to(el, {
              x: sign() * rand(60, 110),
              y: sign() * rand(40, 80),
              scale: rand(0.95, 1.15),
              duration: rand(8, 12),
              ...loop,
            })
          )
        );
      });

      if (window.matchMedia("(min-width: 768px)").matches) {
        gsap.utils.toArray<HTMLElement>(".ab-bubble").forEach((el) => {
          loops.push(
            desync(
              gsap.to(el, {
                x: sign() * rand(15, 30),
                y: sign() * rand(25, 45),
                rotation: sign() * rand(90, 180),
                duration: rand(10, 14),
                ...loop,
              })
            )
          );
        });
      }

      gsap.utils.toArray<HTMLElement>(".ab-particle").forEach((el, i) => {
        loops.push(
          desync(
            gsap.to(el, {
              y: -rand(8, 24),
              x: sign() * rand(4, 14),
              opacity: rand(0.1, 0.6),
              duration: particles[i]?.dur ?? 8,
              ...loop,
            })
          )
        );
      });

      const scrub = { trigger: section, start: "top bottom", end: "bottom top", scrub: true };
      gsap.utils.toArray<HTMLElement>(".ab-orb").forEach((el, i) => {
        gsap.to(el, { yPercent: i % 2 ? -18 : 18, ease: "none", scrollTrigger: scrub });
      });
      gsap.utils.toArray<HTMLElement>(".ab-bubble").forEach((el, i) => {
        gsap.to(el, { yPercent: i % 2 ? -60 : 45, ease: "none", scrollTrigger: scrub });
      });

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) =>
          loops.forEach((tw) => (self.isActive ? tw.resume() : tw.pause())),
      });
      if (!st.isActive) loops.forEach((tw) => tw.pause());
    }, host);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{ backgroundColor: "#0A1020", backgroundImage: MESH[variant] }}
    >
      {ORBS[variant].map((cls) => (
        <div
          key={cls}
          className={`ab-orb absolute rounded-full bg-linear-to-br blur-3xl ${cls}`}
        />
      ))}

      {BUBBLES[variant].map((b, i) => (
        <span
          key={i}
          className="ab-bubble absolute hidden rounded-full border border-white/25 shadow-[inset_0_0_24px_rgba(255,255,255,0.18),0_8px_24px_rgba(0,0,0,0.25)] md:block"
          style={{
            left: b.left,
            top: b.top,
            width: b.size,
            height: b.size,
            background:
              "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.12) 35%, rgba(255,255,255,0.03) 70%)",
          }}
        />
      ))}

      {particles.map((p, i) => (
        <span
          key={i}
          className={`ab-particle absolute rounded-full ${p.color}`}
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            opacity: 0.25,
          }}
        />
      ))}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      }}
    />
      {divider && (
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/25 to-transparent" />
        )}
    </div>
  );
}