"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa6";
import { useLang } from "@/lib/i18n";
import { dict } from "@/data/dictionary";
import { contact } from "@/data/content";
import AuroraBackground from "./AuroraBackground";
import ProfileCard from "./ProfileCard";
import { useIntroPhase } from "@/lib/intro";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PROFILE_SRC = "/photo-profile.png"; 
const CV_HREF = "/cv.pdf";
const link = (label: string) => contact.links.find((l) => l.label === label)?.href ?? "#";
const EMAIL = contact.email;
const GITHUB = link("GitHub");
const LINKEDIN = link("LinkedIn");

const cards = [
  { label: "Flutter Developer", image: "/mockups/angkringanku-showcase.png", variant: 0, pos: "left-[34%] top-[0%]" },
  { label: "Laravel Developer", image: "/mockups/fashionstore-ecommerce.png", variant: 1, pos: "left-[0%] top-[34%]" },
  { label: "Back-End & API", image: "/mockups/Back-End-&-API-Integration-Showcase.png", variant: 2, pos: "left-[30%] top-[68%]" },
] as const;

const brackets = [
  "origin-top-left -left-3 -top-3 rounded-tl-xl border-l-2 border-t-2",
  "origin-top-right -right-3 -top-3 rounded-tr-xl border-r-2 border-t-2",
  "origin-bottom-left -bottom-3 -left-3 rounded-bl-xl border-b-2 border-l-2",
  "origin-bottom-right -bottom-3 -right-3 rounded-br-xl border-b-2 border-r-2",
];

function Name({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span
          key={i}
          className="name-word mr-[0.25em] inline-block text-white last:mr-0"
        >
          {w}
        </span>
      ))}
    </>
  );
}

function Typewriter({ text, active }: { text: string; active: boolean }) {
  const [n, setN] = useState(0);
  const firstRun = useRef(true);
  const caret = useRef<HTMLSpanElement>(null);

  // Mengetik
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(text.length);
      return;
    }
    setN(0);
    let i = 0;
    let id: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 1;
      setN(i);
      if (i < text.length) id = setTimeout(tick, 65);
    };
    id = setTimeout(tick, firstRun.current ? 1500 : 200);
    firstRun.current = false;
    return () => clearTimeout(id);
  }, [text, active]);

  // Kursor berkedip tegas (nyala-mati), terus berjalan setelah selesai mengetik
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tw = gsap.fromTo(
      caret.current,
      { opacity: 1 },
      { opacity: 0, duration: 0.001, repeat: -1, yoyo: true, repeatDelay: 0.55 }
    );
    return () => {
      tw.kill();
    };
  }, []);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="relative inline-block">
        {/* Teks penuh tak terlihat: menjaga lebar agar layout tidak bergeser */}
        <span className="invisible whitespace-nowrap">{text}</span>
        <span className="absolute left-0 top-0 whitespace-nowrap">
          {text.slice(0, n)}
          <span
            ref={caret}
            className="ml-0.5 inline-block h-[1.15em] w-[2px] translate-y-[0.2em] bg-white"
          />
        </span>
      </span>
    </>
  );
}

/* ---------- Placeholder mockup (dipakai kalau belum ada gambar) ---------- */
function Placeholder({ variant }: { variant: number }) {
  if (variant === 0) {
    return (
      <div className="flex h-full flex-col gap-1.5 p-3">
        <span className="h-1.5 w-1/2 rounded-full bg-white/25" />
        <span className="h-1.5 w-4/5 rounded-full bg-white/15" />
        <span className="mt-auto h-4 w-2/5 rounded-md bg-white/30" />
      </div>
    );
  }
  if (variant === 1) {
    return (
      <div className="flex h-full gap-1.5 p-3">
        <span className="w-1/4 rounded-md bg-white/25" />
        <span className="flex-1 rounded-md bg-white/15" />
      </div>
    );
  }
  return (
    <div className="grid h-full grid-cols-2 gap-1.5 p-3">
      <span className="rounded-md bg-white/25" />
      <span className="rounded-md bg-white/15" />
      <span className="rounded-md bg-white/15" />
      <span className="rounded-md bg-white/25" />
    </div>
  );
}

/* ---------- Kartu mockup bergaya glass ---------- */
function MockupCard({
  label,
  image,
  variant,
}: {
  label: string;
  image: string;
  variant: number;
}) {
  return (
    <div className="mock-card group w-full">
      <div className="rounded-xl border border-white/25 bg-white/10 p-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-300 group-hover:-translate-y-1 group-hover:border-white/40 group-hover:shadow-[0_18px_36px_rgba(0,0,0,0.45)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-white/10">
          {image ? (
            <Image
              src={image}
              alt={label}
              fill
              sizes="160px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <Placeholder variant={variant} />
          )}
        </div>
      </div>
      <p className="mx-auto mt-2 w-fit rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur-md">
        {label}
      </p>
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { lang, ready } = useLang();
  const t = dict[lang].hero;
  const started = useIntroPhase() !== "loading";

  useEffect(() => {
    if (!ready || !started) return;
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const brk = gsap.fromTo(
        ".corner-bracket",
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          delay: 1.0,
        }
      );

        const intro = gsap
        .timeline({ delay: 0.5 })
        .fromTo(
          ".status-badge",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }
        )
        .fromTo(
          ".name-word",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.14 },
          "-=0.4"
        )
        .fromTo(
          ".role-line",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          ".fade-up",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.12 },
          "-=0.5"
        )
        .fromTo(
          ".mock-card",
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.7, ease: "power2.out", stagger: 0.15 },
          "-=0.9"
        )
        .fromTo(
          ".hero-img",
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" },
          "-=1.2"
        );

        // Reset saat Hero keluar layar, main lagi (tanpa delay) saat kembali
        ScrollTrigger.create({
          trigger: root.current,
          start: "top 40%",
          end: "bottom 15%",
          onLeave: () => { intro.pause(0); brk.pause(0); },
          onEnterBack: () => {
            intro.delay(0).restart();
            brk.delay(0).restart();
          },
        });

        const desync = (tw: gsap.core.Tween) => {
          tw.progress(gsap.utils.random(0, 1));
        };

      desync(
        gsap.to(".halo", {
          opacity: 0.95,
          scale: 1.06,
          duration: gsap.utils.random(3.2, 4.4),
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        })
      );

      /* ================= Kartu mockup melayang ================= */
      if (window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) {
        gsap.utils.toArray<HTMLElement>(".card-float").forEach((el) => {
          gsap.to(el, {
            y: gsap.utils.random(8, 14),
            duration: gsap.utils.random(3.5, 5.5),
            delay: gsap.utils.random(0, 1.5),
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        });
      }
    }, root);

    return () => {
      ctx.revert();
    };
  }, [ready, started]);

  return (
      <section
        ref={root}
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 sm:px-8 lg:px-12"
      >
        <AuroraBackground variant="a" />

      {/* ===== Konten langsung di atas latar (tanpa card) ===== */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.4fr_0.8fr_320px] lg:gap-6">
        {/* Teks */}
        <div className="order-2 lg:order-1">
          <span className="status-badge inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[12.5px] text-white backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400/60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            {t.status}
          </span>

          <h1 className="mt-5 whitespace-nowrap font-display text-[clamp(2.25rem,4.8vw,4.5rem)] font-bold leading-[1.02] tracking-tight">
            <Name text={t.name} />
          </h1>

          {/* Peran: garis + mesin ketik */}
          <div className="mt-5 flex items-center gap-3">
            <span className="role-line h-px w-9 origin-left bg-white" />
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-white/85">
            <Typewriter text={t.role} active={ready && started} />            </p>
          </div>

          <p className="fade-up mt-5 max-w-md font-body text-[16px] leading-relaxed text-white/70">
            {t.subtitle}
          </p>

          {/* Tombol: hover lift + shadow */}
          <div className="fade-up mt-8 flex flex-wrap gap-3">
            <a
              href="#portfolio"
              className="rounded-full bg-white px-6 py-3 text-[15px] font-medium text-[#0A1020] shadow-[0_8px_24px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(125,211,252,0.3)] active:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none"
            >
              {t.ctaProjects}
            </a>
            <a
              href={CV_HREF}
              download
              className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[15px] font-medium text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:shadow-[0_12px_28px_rgba(0,0,0,0.3)] active:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none"
            >
              {t.ctaCv}
            </a>
          </div>

          {/* Sosial: scale saat hover */}
          <div className="fade-up mt-8 flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${EMAIL}`}
              className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[13px] text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20 motion-reduce:transform-none"
            >
              {EMAIL}
            </a>
            {[
              { href: `mailto:${EMAIL}`, label: "Email", Icon: FaEnvelope },
              { href: GITHUB, label: "GitHub", Icon: FaGithub },
              { href: LINKEDIN, label: "LinkedIn", Icon: FaLinkedinIn },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:scale-125 hover:bg-white hover:text-[#0A1020] active:scale-95 motion-reduce:transform-none"
              >
                <Icon size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Kartu mockup glass: melayang di desktop (tengah) */}
        <div className="parallax-cards order-3 hidden lg:order-2 lg:block">
          <div
            className="relative h-[440px]"
            role="list"
            aria-label={t.toolsLabel}
          >
            {cards.map((c) => (
              <div
                key={c.label}
                role="listitem"
                className={`card-float absolute w-[150px] ${c.pos}`}
              >
                <MockupCard label={c.label} image={c.image} variant={c.variant} />
              </div>
            ))}
          </div>
        </div>

        {/* Foto dengan frame, bracket, dan glow (kanan di desktop, atas di HP) */}
        <div className="parallax-photo order-1 mx-auto w-full max-w-[320px] lg:order-3">
          <div className="relative">
            {/* Glow pulse di belakang foto */}
            <div
              aria-hidden="true"
              className="halo pointer-events-none absolute -inset-6 -z-10 rounded-[44px] bg-linear-to-br from-sky-400/50 via-blue-500/40 to-slate-300/40 blur-3xl"
              style={{ opacity: 0.5 }}
            />

            <ProfileCard src={PROFILE_SRC} name={t.name} role={t.role} labels={t.card} 
            />

            {/* Corner bracket di sekeliling frame foto */}
            {brackets.map((c) => (
              <span
                key={c}
                aria-hidden="true"
                className={`corner-bracket pointer-events-none absolute h-7 w-7 border-white/70 ${c}`}
              />
            ))}
          </div>
        </div>

        {/* Kartu mockup: tiga kolom di HP/tablet */}
        <div
          className="order-3 grid grid-cols-3 gap-3 lg:hidden"
          role="list"
          aria-label={t.toolsLabel}
        >
          {cards.map((c) => (
            <div key={c.label} role="listitem">
              <MockupCard label={c.label} image={c.image} variant={c.variant} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}