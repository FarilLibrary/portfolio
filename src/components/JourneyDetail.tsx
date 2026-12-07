"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import gsap from "gsap";
import type { JourneyItem } from "@/data/content";
import { Badge } from "./TabbedSection";
import TechChip from "./TechChip";

type Lang = "en" | "id";

export type DetailLabels = {
  close: string;
  technologies: string;
  gallery: string;
  openLink: string;
  categoryLabel: string; // mis. "Sertifikasi" / "Kerja & magang"
};

// Siku charcoal seperti di About (3 sudut; sudut kanan atas dipakai tombol tutup)
const brackets = [
  "origin-top-left left-4 top-4 rounded-tl-lg border-l-2 border-t-2",
  "origin-bottom-left bottom-4 left-4 rounded-bl-lg border-b-2 border-l-2",
  "origin-bottom-right bottom-4 right-4 rounded-br-lg border-b-2 border-r-2",
];

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="dm-word mr-[0.25em] inline-block last:mr-0">
          {w}
        </span>
      ))}
    </>
  );
}

function SectionTitle({ children }: { children: string }) {
  return (
    <h3 className="flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.22em] text-ink">
      <span aria-hidden="true" className="h-px w-6 bg-ink" />
      {children}
    </h3>
  );
}

export default function JourneyDetail({
  item,
  lang,
  labels,
  onClose,
}: {
  item: JourneyItem;
  lang: Lang;
  labels: DetailLabels;
  onClose: () => void;
}) {
  const titleId = useId();
  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const drag = useRef<{ y: number } | null>(null);

  const more = item.more;
  const fit = item.imageFit ?? (item.category === "certification" ? "contain" : "cover");
  const tech = more?.tech ?? item.tags ?? [];
  const meta = [item.place, item.period[lang]].filter(Boolean).join(" · ");
  const gallery = more?.gallery ?? [];

  // Tautan: dari `more.links` + `href` item (jika belum ada)
  const links = (more?.links ?? []).map((l) => ({ label: l.label[lang], href: l.href }));
  if (item.href && !links.some((l) => l.href === item.href)) {
    links.push({ label: labels.openLink, href: item.href });
  }

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDesktop = () => window.matchMedia("(min-width: 768px)").matches;

  /* ---------- Animasi masuk ---------- */
  useLayoutEffect(() => {
    if (reduced()) return;
    const desktop = isDesktop();

    const ctx = gsap.context(() => {
      gsap.set(".dm-backdrop", { opacity: 0 });
      gsap.set(".dm-panel", desktop ? { opacity: 0, y: 48, scale: 0.97 } : { yPercent: 100 });
      gsap.set(".dm-bracket", { opacity: 0, scale: 0.5 });
      gsap.set(".dm-line", { scaleX: 0 });
      gsap.set(".dm-word", { opacity: 0, y: 36 });
      gsap.set(".dm-item", { opacity: 0, y: 20 });

      gsap
        .timeline()
        .to(".dm-backdrop", { opacity: 1, duration: 0.35, ease: "power2.out" }, 0)
        .to(
          ".dm-panel",
          desktop
            ? { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out" }
            : { yPercent: 0, duration: 0.6, ease: "power3.out" },
          0
        )
        .to(".dm-line", { scaleX: 1, duration: 0.6, ease: "power3.out" }, 0.3)
        .to(
          ".dm-bracket",
          { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out", stagger: 0.08 },
          0.35
        )
        .to(
          ".dm-word",
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.06 },
          0.35
        )
        .to(
          ".dm-item",
          { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.07 },
          0.45
        );
    }, overlayRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- Tutup dengan animasi ---------- */
  const requestClose = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    if (reduced()) {
      onClose();
      return;
    }
    const desktop = isDesktop();
    gsap
      .timeline({ onComplete: onClose })
      .to(
        panelRef.current,
        desktop
          ? { opacity: 0, y: 24, scale: 0.97, duration: 0.3, ease: "power2.in" }
          : { yPercent: 100, y: 0, duration: 0.4, ease: "power3.in" },
        0
      )
      .to(backdropRef.current, { opacity: 0, duration: 0.3, ease: "power2.in" }, 0);
  }, [onClose]);

  /* ---------- Kunci scroll halaman, fokus, dan kembalikan fokus ---------- */
  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    closeBtnRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, []);

  /* ---------- Keyboard: Esc menutup, Tab berputar di dalam dialog ---------- */
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      requestClose();
      return;
    }
    if (e.key !== "Tab") return;
    const nodes = panelRef.current?.querySelectorAll<HTMLElement>(
      'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'
    );
    if (!nodes || nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  /* ---------- Geser ke bawah untuk menutup (HP) ---------- */
  const onHandleDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onHandleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    gsap.set(panelRef.current, { y: Math.max(0, e.clientY - drag.current.y) });
  };
  const onHandleUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dy = e.clientY - drag.current.y;
    drag.current = null;
    if (dy > 110) requestClose();
    else gsap.to(panelRef.current, { y: 0, duration: 0.4, ease: "power3.out" });
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    // data-lenis-prevent: smooth scroll Lenis tidak ikut menggulung halaman di belakang
    <div
      ref={overlayRef}
      data-lenis-prevent
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-[60]"
    >
      <div
        ref={backdropRef}
        onClick={requestClose}
        className="dm-backdrop absolute inset-0 bg-[#050a18]/70 backdrop-blur-sm"
      />

      <div className="pointer-events-none absolute inset-0 flex items-end justify-center md:items-center md:p-6">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="dm-panel pointer-events-auto relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[28px] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.45)] md:max-h-[88vh] md:rounded-[28px]"
        >
          {/* Pegangan geser (HP) */}
          <div
            onPointerDown={onHandleDown}
            onPointerMove={onHandleMove}
            onPointerUp={onHandleUp}
            onPointerCancel={onHandleUp}
            className="flex shrink-0 cursor-grab touch-none justify-center pb-1 pt-3 md:hidden"
          >
            <span aria-hidden="true" className="h-1 w-10 rounded-full bg-ink/20" />
          </div>

          {/* Tombol tutup (menggantikan siku kanan atas) */}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={requestClose}
            aria-label={labels.close}
            className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink shadow-[0_4px_14px_rgba(0,0,0,0.08)] transition-all duration-300 hover:scale-110 hover:bg-ink hover:text-bg active:scale-95 motion-reduce:transform-none md:right-4 md:top-4"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 2l10 10M12 2L2 12" />
            </svg>
          </button>

          {brackets.map((c) => (
            <span
              key={c}
              aria-hidden="true"
              className={`dm-bracket pointer-events-none absolute z-10 hidden h-6 w-6 border-[#2f343b] md:block ${c}`}
            />
          ))}

          {/* Isi yang bisa digulir */}
          <div
            data-lenis-prevent
            className="overflow-y-auto overscroll-contain px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-3 md:px-10 md:pb-10 md:pt-10"
          >
            <div className="dm-item flex items-center gap-3">
              <span className="dm-line h-px w-9 origin-left bg-ink" />
              <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-ink">
                {labels.categoryLabel}
              </p>
            </div>

            <h2
              id={titleId}
              className="mt-4 pr-12 font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.08] tracking-tight text-ink"
            >
              <Words text={item.title[lang]} />
            </h2>

            {(item.badge || meta) && (
              <div className="dm-item mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                {item.badge && <Badge>{item.badge[lang]}</Badge>}
                {meta && <p className="text-[14px] text-muted">{meta}</p>}
              </div>
            )}

            {/* Gambar utama (sertifikat: ditampilkan utuh) */}
            {item.image && (
              <div
                className={`dm-item relative mt-6 overflow-hidden rounded-2xl bg-card ${
                  fit === "contain" ? "aspect-[4/3]" : "aspect-[16/10]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title[lang]}
                  fill
                  priority
                  sizes="(min-width: 768px) 720px, 92vw"
                  className={fit === "contain" ? "object-contain p-3" : "object-cover"}
                />
              </div>
            )}

            {/* Fakta singkat (peran, periode, IPK, nomor sertifikat, dll.) */}
            {more?.facts && more.facts.length > 0 && (
              <dl className="dm-item mt-6 grid grid-cols-2 gap-x-6 gap-y-4 rounded-2xl border border-line bg-bg-alt p-5 sm:grid-cols-3">
                {more.facts.map((f) => (
                  <div key={f.label.en}>
                    <dt className="text-[11.5px] uppercase tracking-[0.14em] text-muted">
                      {f.label[lang]}
                    </dt>
                    <dd className="mt-1 text-[14px] font-medium leading-snug text-ink">
                      {f.value[lang]}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Ringkasan: dari `more.summary`, atau deskripsi singkat jika belum ada bagian rinci */}
            {(more?.summary?.[lang] || (!more?.sections && item.detail[lang])) && (
              <p className="dm-item mt-6 font-body text-[15px] leading-relaxed text-ink/75">
                {more?.summary?.[lang] || item.detail[lang]}
              </p>
            )}

            {/* Bagian rinci (tanggung jawab, aktivitas, kompetensi, dll.) */}
            {more?.sections?.map((s) => (
              <div key={s.title.en} className="dm-item mt-7">
                <SectionTitle>{s.title[lang]}</SectionTitle>
                {s.style === "text" ? (
                <div className="mt-3 space-y-3">
                  {s.items.map((it) => (
                    <p key={it.en} className="font-body text-[15px] leading-relaxed text-ink/75">
                      {it[lang]}
                    </p>
                  ))}
                </div>
              ) : (
                <ul className="mt-3 space-y-2.5">
                  {s.items.map((it) => (
                    <li
                      key={it.en}
                      className="flex gap-3 font-body text-[15px] leading-relaxed text-ink/75"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-ink/40"
                      />
                      {it[lang]}
                    </li>
                  ))}
                </ul>
              )}
              </div>
            ))}

            {/* Teknologi */}
            {tech.length > 0 && (
              <div className="dm-item mt-7">
                <SectionTitle>{labels.technologies}</SectionTitle>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {tech.map((x) => (
                    <TechChip key={x} name={x} />                  ))}
                </div>
              </div>
            )}

            {/* Galeri / screenshot: digeser di HP, dua kolom di desktop */}
            {gallery.length > 0 && (
              <div className="dm-item mt-7">
                <SectionTitle>{labels.gallery}</SectionTitle>
                <div className="no-scrollbar -mx-5 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0">
                  {gallery.map((src, i) => (
                    <div
                      key={src}
                      className="relative aspect-[16/10] w-[78%] shrink-0 snap-center overflow-hidden rounded-xl bg-card md:w-auto"
                    >
                      <Image
                        src={src}
                        alt={`${item.title[lang]} ${i + 1}`}
                        fill
                        sizes="(min-width: 768px) 340px, 78vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tombol tautan (verifikasi sertifikat, demo, dll.) */}
            {links.length > 0 && (
              <div className="dm-item mt-8 flex flex-wrap gap-3">
                {links.map((l, i) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      i === 0
                        ? "rounded-full bg-ink px-6 py-3 text-[14px] font-medium text-bg shadow-[0_4px_12px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(0,0,0,0.22)] active:translate-y-0 motion-reduce:transform-none"
                        : "rounded-full border border-line bg-card px-6 py-3 text-[14px] font-medium text-ink transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_12px_24px_rgba(0,0,0,0.10)] active:translate-y-0 motion-reduce:transform-none"
                    }
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}