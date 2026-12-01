"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PhotoStack from "./PhotoStack";
import { about } from "@/data/content";
import { useLang } from "@/lib/i18n";
import { dict } from "@/data/dictionary";
import AuroraBackground from "./AuroraBackground";

// Ganti dengan 3 fotomu di public/about/ (rasio 4:5, di bawah ~200 KB per file)
const PHOTOS = [
  { src: "/Kelulusan 2.jpg", alt: "Foto Faril 1", fit: "cover" },
  { src: "/photo_2.jpg", alt: "Foto Faril 2", fit: "contain" },
  { src: "/photo3.jpg", alt: "Foto Faril 3", fit: "cover" },
] as const;

const brackets = [
  "origin-top-left left-4 top-4 rounded-tl-lg border-l-2 border-t-2",
  "origin-top-right right-4 top-4 rounded-tr-lg border-r-2 border-t-2",
  "origin-bottom-left bottom-4 left-4 rounded-bl-lg border-b-2 border-l-2",
  "origin-bottom-right bottom-4 right-4 rounded-br-lg border-b-2 border-r-2",
];

const EXPLORING_COLORS = [
  { text: "text-emerald-600", dot: "bg-emerald-500" }, // Web Dev
  { text: "text-blue-600", dot: "bg-blue-500" },       // AI / ML
  { text: "text-amber-600", dot: "bg-amber-500" },     // Data
  { text: "text-rose-600", dot: "bg-rose-500" },       // Cybersecurity
];

/* ---------- Judul: muncul kata demi kata ---------- */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="about-word mr-[0.25em] inline-block last:mr-0">
          {w}
        </span>
      ))}
    </>
  );
}

export default function AboutMe() {
  const root = useRef<HTMLElement>(null);
  const { lang } = useLang();
  const t = dict[lang].about;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      /* ================= Animasi masuk (saat di-scroll) ================= */
      gsap
        .timeline({
          scrollTrigger: { trigger: root.current, start: "top 65%", once: true },
        })
        .fromTo(
          ".about-card",
          { opacity: 0, y: 48, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" }
        )
        .fromTo(
          ".about-bracket",
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out", stagger: 0.08 },
          "-=0.5"
        )
        .fromTo(
          ".about-vline",
          { scaleY: 0 },
          { scaleY: 1, duration: 0.8, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          ".about-line",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.6, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          ".about-word",
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.07 },
          "-=0.4"
        )
        .fromTo(
          ".about-fade",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.12 },
          "-=0.5"
        )
        .fromTo(
          ".about-photo",
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 1, ease: "power3.out" },
          "-=1.2"
        );

      /* ================= Cahaya berputar di tepi card ================= */
      const spin = gsap.to(".about-spin", { rotation: 360, duration: 9, ease: "none", repeat: -1 });
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (self.isActive ? spin.resume() : spin.pause()),
      });
      if (!st.isActive) spin.pause();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="about"
      className="relative scroll-mt-16 overflow-hidden px-4 py-24 sm:px-8 lg:px-12"
    >
    <AuroraBackground variant="b" divider />

      {/* ===== Card ===== */}
      <div className="about-card relative z-10 mx-auto max-w-7xl">        {/* Bingkai: cahaya biru yang berputar di tepi card */}
        <div className="relative overflow-hidden rounded-[32px] bg-white/20 p-[1.5px] shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="about-spin h-full w-full bg-[conic-gradient(from_0deg,transparent_0%,transparent_72%,rgba(125,211,252,0.95)_86%,transparent_100%)]" />
          </div>

          <div className="relative overflow-hidden rounded-[30.5px] bg-white px-6 py-10 md:px-10 md:py-12 lg:px-14 lg:py-14">
            {/* Pola titik halus di sisi foto */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(23,23,23,0.09)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_right,black,transparent_55%)]"
            />

            {brackets.map((c) => (
              <span
                key={c}
                aria-hidden="true"
                className={`about-bracket pointer-events-none absolute h-6 w-6 border-[#2f343b] ${c}`}
              />
            ))}

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[300px_1px_1fr] lg:gap-12">
              {/* Foto */}
              <div className="about-photo">
                <PhotoStack photos={PHOTOS} labels={t.photoLabels} />
                <ul className="mt-8 space-y-2.5 text-[13px] text-ink/70">
                {t.facts.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink/40" />
                    {f}
                    </li>
                ))}
                </ul>
              </div>
              

              {/* Garis pemisah vertikal */}
              <div
                aria-hidden="true"
                className="about-vline hidden w-px origin-top self-stretch bg-line lg:block"
              />

              {/* Teks */}
              <div>
                <div className="flex items-center gap-3">
                  <span className="about-line h-px w-9 origin-left bg-ink" />
                  <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-ink">
                    {t.kicker}
                  </p>
                </div>

                <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-tight text-ink">
                  <Words text={t.headline} />
                </h2>

                <div className="mt-6 max-w-2xl space-y-4">
                  {about.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className="about-fade font-body text-[16px] leading-relaxed text-ink/75 text-left"                      
                      >
                      {p[lang]}
                    </p>
                  ))}
                </div>

                <div className="about-fade mt-4 max-w-2xl border-t border-line pt-5">
                <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-muted">
                    {t.exploringLabel}
                </p>
                <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-display text-[15px] font-medium">
                  {t.exploring.map((item, i) => {
                    const c = EXPLORING_COLORS[i % EXPLORING_COLORS.length];
                    return (
                      <span key={item} className={`flex items-center gap-2 ${c.text}`}>
                        <span aria-hidden="true" className={`h-2 w-2 rounded-full ${c.dot}`} />
                        {item}
                      </span>
                    );
                  })}
                </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}