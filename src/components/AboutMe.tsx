"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PhotoStack from "./PhotoStack";
import { about } from "@/data/content";
import { useLang } from "@/lib/i18n";
import { dict } from "@/data/dictionary";

// Ganti dengan 3 fotomu di public/about/ (rasio 4:5, di bawah ~200 KB per file)
const PHOTOS = [
  { src: "/photo1.jpg", alt: "Foto Faril 1", fit: "cover" },
  { src: "/photo2.jpg", alt: "Foto Faril 2", fit: "contain" },
  { src: "/photo3.jpg", alt: "Foto Faril 3", fit: "cover" },
] as const;

/* ---------- Latar (sama dengan hero, versi lebih ringan) ---------- */
const MESH_BG =
  "radial-gradient(at 12% 18%, #1b2f6b 0px, transparent 50%)," +
  "radial-gradient(at 88% 12%, #3b4a63 0px, transparent 50%)," +
  "radial-gradient(at 80% 88%, #1a2f66 0px, transparent 50%)," +
  "radial-gradient(at 8% 85%, #2b3442 0px, transparent 50%)," +
  "radial-gradient(at 50% 50%, #1d2740 0px, transparent 60%)";

// Titik berkedip: nilai tetap (bukan acak) supaya server dan browser sama
const particleColors = ["bg-white", "bg-sky-300", "bg-blue-200", "bg-slate-300"];
const particles = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: (i * 53 + 7) % 100,
  size: 2 + (i % 3) * 1.5,
  dur: 6 + (i % 5) * 1.6,
  color: particleColors[i % 4],
}));

const bubbles = [
  { left: "4%", top: "14%", size: 84 },
  { left: "92%", top: "60%", size: 110 },
  { left: "50%", top: "93%", size: 64 },
];

const brackets = [
  "origin-top-left left-4 top-4 rounded-tl-lg border-l-2 border-t-2",
  "origin-top-right right-4 top-4 rounded-tr-lg border-r-2 border-t-2",
  "origin-bottom-left bottom-4 left-4 rounded-bl-lg border-b-2 border-l-2",
  "origin-bottom-right bottom-4 right-4 rounded-br-lg border-b-2 border-r-2",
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

      /* ================= Animasi latar (looping) ================= */
      const loops: gsap.core.Tween[] = [];
      const rand = gsap.utils.random;
      const sign = () => (Math.random() < 0.5 ? -1 : 1);
      const desync = (tw: gsap.core.Tween) => {
        tw.progress(rand(0, 1)); // titik awal siklus diacak
        return tw;
      };
      const loop = { ease: "sine.inOut", yoyo: true, repeat: -1 };

      // Orb besar: mengambang diagonal
      gsap.utils.toArray<HTMLElement>(".about-orb").forEach((el) => {
        loops.push(
          desync(
            gsap.to(el, {
              x: sign() * rand(60, 110),
              y: sign() * rand(40, 80),
              scale: rand(0.95, 1.15),
              duration: rand(12, 18),
              ...loop,
            })
          )
        );
      });

      // Glass bubble: hanya di layar lebar
      if (window.matchMedia("(min-width: 768px)").matches) {
        gsap.utils.toArray<HTMLElement>(".about-bubble").forEach((el) => {
          loops.push(
            desync(
              gsap.to(el, {
                x: sign() * rand(15, 30),
                y: sign() * rand(25, 45),
                rotation: sign() * rand(90, 180),
                duration: rand(12, 18),
                ...loop,
              })
            )
          );
        });
      }

      // Titik: drift pelan + kedip
      gsap.utils.toArray<HTMLElement>(".about-particle").forEach((el, i) => {
        loops.push(
          desync(
            gsap.to(el, {
              y: -rand(8, 24),
              x: sign() * rand(4, 14),
              opacity: rand(0.1, 0.6),
              duration: particles[i].dur,
              ...loop,
            })
          )
        );
      });

      // Cahaya yang berputar di tepi card
      loops.push(gsap.to(".about-spin", { rotation: 360, duration: 9, ease: "none", repeat: -1 }));

      // Hemat tenaga: jeda semua animasi latar saat section tidak terlihat
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => loops.forEach((tw) => (self.isActive ? tw.resume() : tw.pause())),
      });
      if (!st.isActive) loops.forEach((tw) => tw.pause());
    }, root);

    return () => ctx.revert();
  }, []);

  <div
  aria-hidden="true"
  className="pointer-events-none absolute inset-x-0 top-0 z-0 h-px bg-linear-to-r from-transparent via-white/25 to-transparent"
/>

  return (
    <section
      ref={root}
      id="about"
      className="relative scroll-mt-16 overflow-hidden px-4 py-24 sm:px-8 lg:px-12"
      style={{ backgroundColor: "#0A1020", backgroundImage: MESH_BG }}
    >
      {/* ===== Latar ===== */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="about-orb absolute -left-32 -top-24 h-[30rem] w-[30rem] rounded-full bg-linear-to-br from-blue-700/40 to-indigo-900/30 blur-3xl" />
        <div className="about-orb absolute -bottom-40 -right-32 h-[32rem] w-[32rem] rounded-full bg-linear-to-br from-slate-500/35 to-slate-700/30 blur-3xl" />

        {bubbles.map((b, i) => (
          <span
            key={i}
            className="about-bubble absolute hidden rounded-full border border-white/25 shadow-[inset_0_0_24px_rgba(255,255,255,0.18),0_8px_24px_rgba(0,0,0,0.25)] md:block"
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
            className={`about-particle absolute rounded-full ${p.color}`}
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              opacity: 0.25,
            }}
          />
        ))}
      </div>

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
                <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-[15px] font-medium text-ink">
                    {t.exploring.map((item, i) => (
                    <span key={item} className="flex items-center gap-3">
                        {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink/30" />}
                        {item}
                    </span>
                    ))}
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