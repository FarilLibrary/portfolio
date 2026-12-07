"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AuroraBackground, { type AuroraVariant } from "./AuroraBackground";
import { useTabCardsPop } from "@/hooks/useTabCardsPop";
import { useCardTilt } from "@/hooks/useCardTilt";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export type TabDef = { id: string; label: string; panel: ReactNode };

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

export function CardShell({
  image,
  alt,
  fit = "cover",
  children,
}: {
  image?: string;
  alt: string;
  fit?: "cover" | "contain";
  children: ReactNode;
}) {
  return (
    <article
      data-card
      className="group h-full rounded-[17px] overflow-hidden bg-[linear-gradient(135deg,#7dd3fc,#3b4a63_70%)] p-[1.5px] shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.45),0_0_28px_rgba(125,211,252,0.25)] [transform-style:preserve-3d] motion-reduce:transform-none"
    >
      <div className="relative flex h-full flex-col rounded-[15.5px] bg-linear-to-b from-white to-[#EAF2FF] p-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[15.5px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgba(125,211,252,0.28),transparent_70%)]"
        />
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
  const pillRef = useRef<HTMLSpanElement>(null);
  const pillInit = useRef(true);
  const [active, setActive] = useState(tabs[0]?.id);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];
  const labelsKey = tabs.map((t) => t.label).join("|");

  useTabCardsPop(panelRef, current?.id, tabs.map((t) => t.id));
  useCardTilt(panelRef);
  useScrollReveal(root, ".tb-head, [data-reveal]");

  // Posisi trigger section di bawahnya bergeser saat tinggi panel berubah
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 700);
    return () => clearTimeout(t);
  }, [current?.id]);

  // Pill tab meluncur
  useLayoutEffect(() => {
    const btn = current ? tabRefs.current[current.id] : null;
    const pill = pillRef.current;
    if (!btn || !pill) return;
    const to = { x: btn.offsetLeft, width: btn.offsetWidth };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (pillInit.current || reduce) {
      gsap.set(pill, to);
      pillInit.current = false;
    } else {
      gsap.to(pill, { ...to, duration: 0.45, ease: "power3.out", overwrite: true });
    }
  }, [current?.id, labelsKey]); // eslint-disable-line react-hooks/exhaustive-deps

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

        <div className="tb-head no-scrollbar -mx-4 mt-8 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div
            role="tablist"
            aria-label={kicker}
            onKeyDown={onKey}
            className="relative inline-flex gap-0.5 rounded-full border border-white/25 bg-white/10 p-1 backdrop-blur-md"
          >
            <span
              ref={pillRef}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 left-0 top-1 rounded-full bg-white"
            />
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
                  className={`relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                    selected ? "text-[#0A1020]" : "text-white/70 hover:text-white"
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
          data-reveal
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