"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa6";
import { useLang } from "@/lib/i18n";
import { dict } from "@/data/dictionary";

const PROFILE_SRC = "/profile.jpg"; 
const PHOTO_STYLE: "framed" | "cutout" = "framed";
const CV_HREF = "/cv.pdf";
const EMAIL = "farilrahman27@email.com";
const GITHUB = "https://github.com/username";
const LINKEDIN = "https://www.linkedin.com/in/username";

const cards = [
  { label: "Flutter Developer", image: "/mockups/github-banner.png", variant: 0, pos: "left-[34%] top-[0%]" },
  { label: "Laravel Developer", image: "/mockups/fashionstore-ecommerce.png", variant: 1, pos: "left-[0%] top-[34%]" },
  { label: "UI/UX Design", image: "/mockups/angkringanku-showcase.png", variant: 2, pos: "left-[30%] top-[68%]" },
] as const;

const SPEED = 0.68; 
const PARALLAX = true; 

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = mulberry32(11);
const PARTICLE_COUNT = 50;
const particleColors = ["bg-white", "bg-slate-300", "bg-sky-300", "bg-blue-200"];
const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  left: +(rnd() * 100).toFixed(2),
  top: +(rnd() * 100).toFixed(2),
  size: +(2 + rnd() * 4).toFixed(1),
  opacity: +(0.2 + rnd() * 0.35).toFixed(2),
  color: particleColors[i % particleColors.length],
}));

const bubbles = [
  { left: "3%", top: "16%", size: 96 },
  { left: "91%", top: "10%", size: 64 },
  { left: "5%", top: "70%", size: 124 },
  { left: "92%", top: "64%", size: 84 },
  { left: "54%", top: "92%", size: 72 },
] as const;

// Mesh gradient: Midnight Blue + Slate + Charcoal
const MESH_BG =
  "radial-gradient(at 12% 18%, #1b2f6b 0px, transparent 50%)," +
  "radial-gradient(at 88% 12%, #3b4a63 0px, transparent 50%)," +
  "radial-gradient(at 80% 88%, #1a2f66 0px, transparent 50%)," +
  "radial-gradient(at 8% 85%, #2b3442 0px, transparent 50%)," +
  "radial-gradient(at 50% 50%, #1d2740 0px, transparent 60%)";

// Sudut frame foto: 4 siku putih transparan
const brackets = [
  "origin-top-left -left-3 -top-3 rounded-tl-xl border-l-2 border-t-2",
  "origin-top-right -right-3 -top-3 rounded-tr-xl border-r-2 border-t-2",
  "origin-bottom-left -bottom-3 -left-3 rounded-bl-xl border-b-2 border-l-2",
  "origin-bottom-right -bottom-3 -right-3 rounded-br-xl border-b-2 border-r-2",
];

/* ---------- Nama: fade in + slide up per kata ---------- */
function Name({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span
          key={i}
          // Mau kata kedua lebih redup? ganti "text-white" jadi: i === 0 ? "text-white" : "text-white/60"
          className="name-word mr-[0.25em] inline-block text-white last:mr-0"
        >
          {w}
        </span>
      ))}
    </>
  );
}

/* ---------- Efek mesin ketik untuk teks profesi ---------- */
function Typewriter({ text, active }: { text: string; active: boolean }) {
  const [n, setN] = useState(0);
  const firstRun = useRef(true);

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
    id = setTimeout(tick, firstRun.current ? 3000 : 200);
    firstRun.current = false;
    return () => clearTimeout(id);
  }, [text, active]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="relative inline-block">
        {/* Teks penuh tak terlihat: menjaga lebar agar layout tidak bergeser */}
        <span className="invisible whitespace-nowrap">{text}</span>
        <span className="absolute left-0 top-0 whitespace-nowrap">
          {text.slice(0, n)}
          {n > 0 && (
            <span className="ml-0.5 inline-block h-[1em] w-px translate-y-[0.15em] bg-white motion-safe:animate-pulse" />
          )}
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

  useEffect(() => {
    if (!ready) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let removeParallax = () => {};

    const ctx = gsap.context(() => {
      /* ================= Animasi masuk ================= */
      gsap.fromTo(
        ".corner-bracket",
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          delay: 2.2,
        }
      );

      gsap
        .timeline({ delay: 1.5 })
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

      /* ================= Animasi latar ================= */
      const sign = () => (Math.random() < 0.5 ? -1 : 1);
      const dur = (a: number, b: number) => gsap.utils.random(a, b) * SPEED;
      const eases = ["sine.inOut", "power1.inOut", "power2.inOut"];
      const loop = () => ({
        ease: gsap.utils.random(eases) as string,
        yoyo: true,
        repeat: -1,
      });
      const desync = (tw: gsap.core.Tween) => {
        tw.progress(gsap.utils.random(0, 1));
      };

      gsap.utils.toArray<HTMLElement>(".orb-lg").forEach((el) => {
        desync(
          gsap.to(el, {
            x: sign() * gsap.utils.random(70, 120),
            y: sign() * gsap.utils.random(50, 90),
            scale: gsap.utils.random(0.95, 1.15),
            duration: dur(12, 18),
            ...loop(),
          })
        );
      });

      gsap.utils.toArray<HTMLElement>(".orb-sm").forEach((el) => {
        desync(
          gsap.to(el, {
            y: sign() * gsap.utils.random(35, 60),
            x: sign() * gsap.utils.random(5, 20),
            duration: dur(8, 12),
            ...loop(),
          })
        );
      });

      gsap.utils.toArray<HTMLElement>(".particle").forEach((el) => {
        desync(
          gsap.to(el, {
            x: sign() * gsap.utils.random(30, 90),
            y: sign() * gsap.utils.random(30, 90),
            duration: dur(10, 20),
            ...loop(),
          })
        );
        desync(
          gsap.to(el, {
            opacity: gsap.utils.random(0.08, 0.6),
            duration: dur(4, 8),
            ...loop(),
          })
        );
      });

      gsap.utils.toArray<HTMLElement>(".bubble").forEach((el) => {
        desync(
          gsap.to(el, {
            x: sign() * gsap.utils.random(15, 30),
            y: sign() * gsap.utils.random(25, 45),
            rotation: sign() * gsap.utils.random(90, 180),
            duration: dur(15, 20),
            ...loop(),
          })
        );
      });

      // Glow pulse di belakang foto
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

      /* ================= Parallax mengikuti mouse ================= */
      const section = root.current;
      if (
        PARALLAX &&
        section &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches
      ) {
        // depth positif = latar bergerak berlawanan kursor; negatif = searah
        const layers = [
          { sel: ".parallax-orbs", depth: 25 },
          { sel: ".parallax-particles", depth: 40 },
          { sel: ".parallax-bubbles", depth: 60 },
          { sel: ".parallax-photo", depth: -10 },
          { sel: ".parallax-cards", depth: -16 },
        ]
          .map(({ sel, depth }) => {
            const el = section.querySelector<HTMLElement>(sel);
            if (!el) return null;
            const opts = { duration: 0.9, ease: "power3.out" };
            return {
              depth,
              x: gsap.quickTo(el, "x", opts),
              y: gsap.quickTo(el, "y", opts),
            };
          })
          .filter((l): l is NonNullable<typeof l> => l !== null);

        const onMove = (e: PointerEvent) => {
          const r = section.getBoundingClientRect();
          const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
          const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
          layers.forEach((l) => {
            l.x(-nx * l.depth);
            l.y(-ny * l.depth);
          });
        };
        const onLeave = () => {
          layers.forEach((l) => {
            l.x(0);
            l.y(0);
          });
        };
        section.addEventListener("pointermove", onMove);
        section.addEventListener("pointerleave", onLeave);
        removeParallax = () => {
          section.removeEventListener("pointermove", onMove);
          section.removeEventListener("pointerleave", onLeave);
        };
      }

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
      removeParallax();
      ctx.revert();
    };
  }, [ready]);

  return (
    <section
      ref={root}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 sm:px-8 lg:px-12"
      style={{ backgroundColor: "#0A1020", backgroundImage: MESH_BG }}
    >
      {/* ===== Latar: Midnight Blue + Slate + Charcoal ===== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="parallax-orbs absolute inset-0">
          <div className="orb-lg absolute -left-32 -top-24 h-[34rem] w-[34rem] rounded-full bg-linear-to-br from-blue-700/40 to-indigo-900/30 blur-3xl" />
          <div className="orb-lg absolute -bottom-40 -right-32 h-[38rem] w-[38rem] rounded-full bg-linear-to-br from-slate-500/35 to-slate-700/30 blur-3xl" />
          <div className="orb-sm absolute right-[12%] top-[6%] h-56 w-56 rounded-full bg-linear-to-br from-blue-500/35 to-sky-700/25 blur-2xl" />
          <div className="orb-sm absolute bottom-[10%] left-[8%] h-48 w-48 rounded-full bg-linear-to-br from-slate-400/30 to-slate-600/25 blur-2xl" />
          <div className="orb-sm absolute left-[38%] -top-12 h-40 w-40 rounded-full bg-linear-to-br from-zinc-500/30 to-neutral-700/30 blur-2xl" />
          <div className="orb-sm absolute bottom-[26%] right-[3%] h-44 w-44 rounded-full bg-linear-to-br from-indigo-500/35 to-blue-800/25 blur-2xl" />
        </div>

        <div className="parallax-bubbles absolute inset-0">
          {bubbles.map((b, i) => (
            <span
              key={i}
              className="bubble absolute rounded-full border border-white/25 shadow-[inset_0_0_24px_rgba(255,255,255,0.18),0_8px_24px_rgba(0,0,0,0.25)] backdrop-blur-sm"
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
        </div>

        <div className="parallax-particles absolute inset-0">
          {particles.map((p, i) => (
            <span
              key={i}
              className={`particle absolute rounded-full ${p.color}`}
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: p.size,
                height: p.size,
                opacity: p.opacity,
              }}
            />
          ))}
        </div>
      </div>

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
              <Typewriter text={t.role} active={ready} />
            </p>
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

            {PHOTO_STYLE === "cutout" ? (
              <div className="hero-img relative aspect-[4/5] w-full">
                <div className="absolute left-1/2 top-[8%] aspect-square w-[92%] -translate-x-1/2 rounded-full bg-white/10 backdrop-blur-sm" />
                <Image
                  src={PROFILE_SRC}
                  alt="Foto profil Faril"
                  fill
                  priority
                  sizes="(min-width: 1024px) 320px, 80vw"
                  className="object-contain object-bottom"
                />
              </div>
            ) : (
              <div className="hero-img relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/25 bg-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
                <Image
                  src={PROFILE_SRC}
                  alt="Foto profil Faril"
                  fill
                  priority
                  sizes="(min-width: 1024px) 320px, 80vw"
                  className="object-cover"
                />
              </div>
            )}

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