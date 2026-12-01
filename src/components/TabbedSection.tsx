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
import AuroraBackground, { type AuroraVariant } from "./AuroraBackground";

export type TabDef = { id: string; label: string; panel: ReactNode };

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
  divider = false,
}: {
  id: string;
  kicker: string;
  heading: string;
  tabs: TabDef[];
  variant?: AuroraVariant;
  divider?: boolean;
}) {
  const uid = useId();
  const root = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mounted = useRef(false);
  const [active, setActive] = useState(tabs[0]?.id);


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
      }, root);
  
      return () => ctx.revert();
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
    >
      <AuroraBackground variant={variant} divider={divider} />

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