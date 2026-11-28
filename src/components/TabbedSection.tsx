"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type TabDef = { id: string; label: string; panel: ReactNode };

/* ---------- Latar gelap (sama keluarga dengan Hero & About) ---------- */
// variant "a" dan "b" dibedakan posisi cahayanya agar section tidak terlihat kembar
const MESH = {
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
} as const;

const BUBBLES = {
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
} as const;

// Titik berkedip: nilai tetap (bukan acak) supaya server dan browser sama
const particleColors = ["bg-white", "bg-sky-300", "bg-blue-200", "bg-slate-300"];
const makeParticles = (off: number) =>
  Array.from({ length: 14 }, (_, i) => ({
    left: (i * 37 + 11 + off) % 100,
    top: (i * 53 + 7 + off * 2) % 100,
    size: 2 + (i % 3) * 1.5,
    dur: 6 + (i % 5) * 1.6,
    color: particleColors[i % 4],
  }));
const PARTICLES = { a: makeParticles(0), b: makeParticles(23) };

/* ---------- Potongan kecil yang dipakai bersama oleh kartu ---------- */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md bg-ink/[0.06] px-2 py-0.5 text-[11.5px] text-ink/65">
      {children}
    </span>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block w-fit rounded-full border border-ink/10 bg-ink/[0.05] px-3 py-1 text-[11.5px] font-medium text-ink">
      {children}
    </span>
  );
}

/* Kerangka kartu: outline gradasi biru ke slate, isi putih ke biru muda.
   Gambar opsional di atas, isi di bawah. */
export function CardShell({
  image,
  alt,
  fit = "cover",
  children,
}: {
  image?: string;
  alt: string;
  fit?: "cover" | "contain"; // contain = gambar tampil utuh (mis. sertifikat)
  children: ReactNode;
}) {
  return (
    <article
      data-card
      className="group h-full rounded-[17px] bg-[linear-gradient(135deg,#7dd3fc,#3b4a63_70%)] p-[1.5px] shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.45),0_0_28px_rgba(125,211,252,0.25)] motion-reduce:transform-none"
    >
      <div className="flex h-full flex-col rounded-[15.5px] bg-linear-to-b from-white to-[#EAF2FF] p-2">
        {image && (
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-card">
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
              className={`${
                fit === "contain" ? "object-contain p-3" : "object-cover"
              } transition-transform duration-500 group-hover:scale-105`}
            />
          </div>
        )}
        <div className="flex flex-1 flex-col p-4">{children}</div>
      </div>
    </article>
  );
}

/* ---------- Section dengan tab ---------- */
export default function TabbedSection({
  id,
  kicker,
  heading,
  tabs,
  variant = "a",
}: {
  id: string;
  kicker: string;
  heading: string;
  tabs: TabDef[];
  variant?: "a" | "b"; // membedakan posisi cahaya latar antar section
}) {
  const uid = useId();
  const root = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mounted = useRef(false);
  const [active, setActive] = useState(tabs[0]?.id);

  const particles = PARTICLES[variant];
  const bubbles = BUBBLES[variant];

  // Kalau tab aktif hilang (mis. data berubah), pakai tab pertama
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  /* Animasi masuk + animasi latar */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      /* ===== Masuk saat di-scroll ===== */
      gsap
        .timeline({
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        })
        .fromTo(
          ".tb-head",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.1,
            clearProps: "opacity,transform",
          }
        )
        .fromTo(
          "[data-card]",
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            stagger: 0.07,
            clearProps: "opacity,transform",
          },
          "-=0.4"
        );

      /* ===== Latar (looping) ===== */
      const loops: gsap.core.Tween[] = [];
      const rand = gsap.utils.random;
      const sign = () => (Math.random() < 0.5 ? -1 : 1);
      const desync = (tw: gsap.core.Tween) => {
        tw.progress(rand(0, 1)); // titik awal siklus diacak
        return tw;
      };
      const loop = { ease: "sine.inOut", yoyo: true, repeat: -1 };

      // Orb besar: mengambang diagonal
      gsap.utils.toArray<HTMLElement>(".tb-orb").forEach((el) => {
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

      // Glass bubble: hanya di layar lebar
      if (window.matchMedia("(min-width: 768px)").matches) {
        gsap.utils.toArray<HTMLElement>(".tb-bubble").forEach((el) => {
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

      // Titik: drift pelan + kedip
      gsap.utils.toArray<HTMLElement>(".tb-particle").forEach((el, i) => {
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

      // Hemat tenaga: jeda semua animasi latar saat section tidak terlihat
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) =>
          loops.forEach((tw) => (self.isActive ? tw.resume() : tw.pause())),
      });
      if (!st.isActive) loops.forEach((tw) => tw.pause());
    }, root);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Animasi saat pindah tab */
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = panelRef.current;
    if (!el) return;
    gsap.fromTo(
      el.querySelectorAll("[data-card]"),
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.06,
        clearProps: "opacity,transform",
      }
    );
  }, [current?.id]);

  /* Navigasi keyboard: panah kiri/kanan, Home, End */
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!current) return;
    const i = tabs.findIndex((t) => t.id === current.id);
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = tabs.length - 1;
    else return;
    e.preventDefault();
    setActive(tabs[n].id);
    tabRefs.current[tabs[n].id]?.focus();
  };

  if (!current) return null;

  return (
    <section
      ref={root}
      id={id}
      className="relative scroll-mt-16 overflow-hidden px-4 py-24 sm:px-8 lg:px-12"
      style={{ backgroundColor: "#0A1020", backgroundImage: MESH[variant] }}
    >
      {/* ===== Latar ===== */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {variant === "a" ? (
          <>
            <div className="tb-orb absolute -left-32 -top-24 h-[30rem] w-[30rem] rounded-full bg-linear-to-br from-blue-700/40 to-indigo-900/30 blur-3xl" />
            <div className="tb-orb absolute -bottom-40 -right-32 h-[32rem] w-[32rem] rounded-full bg-linear-to-br from-slate-500/35 to-slate-700/30 blur-3xl" />
          </>
        ) : (
          <>
            <div className="tb-orb absolute -right-32 -top-24 h-[30rem] w-[30rem] rounded-full bg-linear-to-br from-slate-500/35 to-slate-700/30 blur-3xl" />
            <div className="tb-orb absolute -bottom-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-linear-to-br from-blue-700/40 to-indigo-900/30 blur-3xl" />
          </>
        )}

        {bubbles.map((b, i) => (
          <span
            key={i}
            className="tb-bubble absolute hidden rounded-full border border-white/25 shadow-[inset_0_0_24px_rgba(255,255,255,0.18),0_8px_24px_rgba(0,0,0,0.25)] md:block"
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
            className={`tb-particle absolute rounded-full ${p.color}`}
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

      {/* ===== Konten ===== */}
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="tb-head flex items-center gap-3">
          <span className="h-px w-9 bg-white" />
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-white/85">
            {kicker}
          </p>
        </div>

        <h2 className="tb-head mt-5 font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-tight text-white">
          {heading}
        </h2>

        {/* Tab bergaya glass: bisa digeser ke samping di layar sempit */}
        <div className="tb-head no-scrollbar -mx-4 mt-8 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div
            role="tablist"
            aria-label={kicker}
            onKeyDown={onKey}
            className="inline-flex gap-0.5 rounded-full border border-white/25 bg-white/10 p-1 backdrop-blur-md"
          >
            {tabs.map((tab) => {
              const selected = tab.id === current.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  role="tab"
                  id={`${uid}-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`${uid}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(tab.id)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                    selected
                      ? "bg-white text-[#0A1020]"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={panelRef}
          role="tabpanel"
          id={`${uid}-panel`}
          aria-labelledby={`${uid}-tab-${current.id}`}
          className="mt-8"
        >
          {current.panel}
        </div>
      </div>
    </section>
  );
}