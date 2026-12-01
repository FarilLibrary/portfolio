"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { IconType } from "react-icons";
import { FaArrowUp, FaCheck, FaCopy, FaEnvelope, FaGithub, FaLinkedinIn, FaLink } from "react-icons/fa6";
import AuroraBackground from "./AuroraBackground";
import { contact } from "@/data/content";
import { useLang } from "@/lib/i18n";
import { dict } from "@/data/dictionary";

const CV_HREF = "/cv.pdf"; // sama dengan Hero: file di folder /public

// Ikon untuk tiap tautan sosial (berdasarkan label di content.ts)
const iconFor = (label: string): IconType => {
  const l = label.toLowerCase();
  if (l.includes("github")) return FaGithub;
  if (l.includes("linkedin")) return FaLinkedinIn;
  return FaLink;
};

// Siku charcoal di empat sudut card (sama seperti About)
const brackets = [
  "origin-top-left left-4 top-4 rounded-tl-lg border-l-2 border-t-2",
  "origin-top-right right-4 top-4 rounded-tr-lg border-r-2 border-t-2",
  "origin-bottom-left bottom-4 left-4 rounded-bl-lg border-b-2 border-l-2",
  "origin-bottom-right bottom-4 right-4 rounded-br-lg border-b-2 border-r-2",
];

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="ct-word mr-[0.25em] inline-block last:mr-0">
          {w}
        </span>
      ))}
    </>
  );
}

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);
  const { lang } = useLang();
  const t = dict[lang].contact;
  const name = dict[lang].hero.name;
  const [year, setYear] = useState<number | null>(null);
  
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  /* ---------- Animasi masuk saat di-scroll (gaya sama dengan About) ---------- */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: { trigger: root.current, start: "top 65%", once: true },
        })
        .fromTo(
          ".ct-card",
          { opacity: 0, y: 48, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" }
        )
        .fromTo(
          ".ct-bracket",
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out", stagger: 0.08 },
          "-=0.5"
        )
        .fromTo(
          ".ct-line",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.6, ease: "power3.out", stagger: 0.1 },
          "-=0.6"
        )
        .fromTo(
          ".ct-word",
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.07 },
          "-=0.4"
        )
        .fromTo(
          ".ct-item",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.1 },
          "-=0.5"
        )
        .fromTo(
          ".ct-foot",
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: "power2.out" },
          "-=0.3"
        );
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  /* ---------- Salin email ---------- */
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard diblokir (mis. bukan HTTPS): buka aplikasi email saja
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const primaryBtn =
    "inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-bg shadow-[0_4px_12px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(0,0,0,0.22)] active:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none";
  const secondaryBtn =
    "inline-flex items-center justify-center rounded-full border border-ink/15 bg-white px-6 py-3 text-[15px] font-medium text-ink transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(0,0,0,0.10)] active:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none";

  return (
    <section
      ref={root}
      id="contact"
      className="relative scroll-mt-16 overflow-hidden px-4 pb-10 pt-24 sm:px-8 lg:px-12"
    >
      <AuroraBackground variant="c" divider/>

      {/* ===== Card: outline gradasi biru ke slate, isi putih ke biru muda ===== */}
      <div className="ct-card relative z-10 mx-auto max-w-3xl">
        <div className="rounded-[32px] bg-[linear-gradient(135deg,#7dd3fc,#3b4a63_70%)] p-[1.5px] shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
          <div className="relative overflow-hidden rounded-[30.5px] bg-linear-to-b from-white to-[#EAF2FF] px-6 py-12 text-center md:px-14 md:py-16">
            {brackets.map((c) => (
              <span
                key={c}
                aria-hidden="true"
                className={`ct-bracket pointer-events-none absolute h-6 w-6 border-[#2f343b] ${c}`}
              />
            ))}

            <div className="relative z-10">
              {/* Penanda judul: garis, label, garis */}
              <div className="flex items-center justify-center gap-3">
                <span className="ct-line h-px w-9 origin-right bg-ink" />
                <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-ink">
                  {t.kicker}
                </p>
                <span className="ct-line h-px w-9 origin-left bg-ink" />
              </div>

              <h2 className="mx-auto mt-5 max-w-xl font-display text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.05] tracking-tight text-ink">
                <Words text={t.heading} />
              </h2>

              <p className="ct-item mx-auto mt-5 max-w-lg font-body text-[16px] leading-relaxed text-ink/70">
                {t.blurb}
              </p>

              {/* Status */}
              <span className="ct-item mt-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-3.5 py-1.5 text-[12.5px] text-ink shadow-[0_4px_14px_rgba(0,0,0,0.05)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-green-500/60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                {dict[lang].hero.status}
              </span>

              {/* Tombol utama */}
              <div className="ct-item mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <a href={`mailto:${contact.email}`} className={primaryBtn}>
                  <FaEnvelope size={15} aria-hidden="true" />
                  {t.emailCta}
                </a>
                <a href={CV_HREF} download className={secondaryBtn}>
                  {dict[lang].hero.ctaCv}
                </a>
              </div>

              {/* Alamat email + salin */}
              <div className="ct-item mt-6 flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={copy}
                  className="group inline-flex max-w-full items-center gap-2.5 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-[13px] text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_8px_18px_rgba(0,0,0,0.08)] motion-reduce:transform-none"
                >
                  <span className="truncate">{contact.email}</span>
                  <span className="flex shrink-0 items-center gap-1.5 text-ink/60 transition-colors group-hover:text-ink">
                    {copied ? (
                      <FaCheck size={12} aria-hidden="true" />
                    ) : (
                      <FaCopy size={12} aria-hidden="true" />
                    )}
                    <span className="text-[12px]">{copied ? t.copied : t.copy}</span>
                  </span>
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? t.copied : ""}
                </span>
              </div>

              {/* Tautan sosial */}
              <div className="ct-item mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-ink/10 pt-8">
                {contact.links.map((l) => {
                  const Icon = iconFor(l.label);
                  return (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2.5 text-[14px] font-medium text-ink shadow-[0_4px_14px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:bg-ink hover:text-bg hover:shadow-[0_12px_24px_rgba(0,0,0,0.18)] active:translate-y-0 motion-reduce:transform-none"
                    >
                      <Icon size={15} aria-hidden="true" />
                      {l.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Footer ===== */}
      <footer className="ct-foot relative z-10 mx-auto mt-10 flex max-w-3xl flex-col items-center justify-between gap-3 text-[13px] text-white/60 sm:flex-row">
        <p>
        © {year ?? ""} {name}
        </p>
        <a
          href="#home"
          className="group inline-flex items-center gap-2 transition-colors duration-300 hover:text-white"
        >
          {t.backToTop}
          <FaArrowUp
            size={11}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transform-none"
          />
        </a>
      </footer>
    </section>
  );
}