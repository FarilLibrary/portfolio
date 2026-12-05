"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { Project } from "@/data/projects";
import { skillGroups } from "@/data/content";
import { useLang } from "@/lib/i18n";
import { techClass } from "@/lib/techColor";

const RADIUS = 38; // % dari lebar stage
const SPIN = 45; // detik per putaran

export default function SkillOrbit({ projects }: { projects: Project[] }) {
  const { lang } = useLang();
  const [gi, setGi] = useState(0);
  const [skill, setSkill] = useState<string | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const visible = useRef(true);

  const group = skillGroups[gi];
  const t =
    lang === "id"
      ? {
          hint: "Klik sebuah skill untuk melihat proyek yang memakainya.",
          used: (n: number) => `Dipakai di ${n} proyek`,
          none: "Belum dipakai di proyek yang ditampilkan.",
        }
      : {
          hint: "Click a skill to see the projects that use it.",
          used: (n: number) => `Used in ${n} project${n > 1 ? "s" : ""}`,
          none: "Not used in the projects shown yet.",
        };

  const usedIn = skill
    ? projects.filter((p) =>
        [...p.framework, ...p.database, ...p.testing].some(
          (x) => x.toLowerCase() === skill.toLowerCase()
        )
      )
    : [];

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".orbit-holder", {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        ease: "back.out(1.6)",
        stagger: 0.06,
      });
      const line = gsap.timeline({ repeat: -1, defaults: { ease: "none" } });
      line
        .fromTo(".orbit-wrap", { rotation: 0 }, { rotation: 360, duration: SPIN }, 0)
        .fromTo(".orbit-chip", { rotation: 0 }, { rotation: -360, duration: SPIN }, 0);
      line.paused(!visible.current);
      tl.current = line;
    }, el);

    // hemat tenaga: berhenti berputar saat tidak terlihat
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (e.isIntersecting) tl.current?.play();
      else tl.current?.pause();
    });
    io.observe(el);

    return () => {
      io.disconnect();
      ctx.revert();
      tl.current = null;
    };
  }, [gi]);

  const pause = () => tl.current?.pause();
  const resume = () => visible.current && tl.current?.play();

  return (
    <div>
      <div
        ref={stage}
        onPointerEnter={(e) => e.pointerType === "mouse" && pause()}
        onPointerLeave={(e) => e.pointerType === "mouse" && resume()}
        onFocusCapture={pause}
        onBlurCapture={resume}
        className="relative mx-auto aspect-square w-full max-w-[460px]"
      >
        {/* cincin dekoratif */}
        <div className="absolute left-1/2 top-1/2 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/25" />
        <div className="absolute left-1/2 top-1/2 h-[96%] w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />

        {/* planet */}
        <div className="absolute left-1/2 top-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_30%,#7dd3fc,#3b4a63_70%)] p-2 text-center shadow-[0_0_40px_rgba(125,211,252,0.35)]">
          <span className="font-display text-[13px] font-semibold leading-tight text-white sm:text-[15px]">
            {group.group[lang]}
          </span>
        </div>

        {/* chip yang mengorbit */}
        <div key={gi} className="orbit-wrap absolute inset-0">
          {group.items.map((name, i) => {
            const a = (i / group.items.length) * Math.PI * 2 - Math.PI / 2;
            const left = Number((50 + RADIUS * Math.cos(a)).toFixed(2));
            const top = Number((50 + RADIUS * Math.sin(a)).toFixed(2));
            const selected = skill === name;
            return (
              <div
                key={name}
                className="orbit-holder absolute flex h-0 w-0 items-center justify-center"
                style={{ left: `${left}%`, top: `${top}%` }}
              >
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSkill((s) => (s === name ? null : name))}
                  className={`orbit-chip shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-medium shadow-md transition-shadow hover:ring-2 hover:ring-white/70 ${techClass(
                    name
                  )} ${selected ? "ring-2 ring-white" : ""}`}
                >
                  {name}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* pilih grup */}
      <div className="no-scrollbar mt-6 flex flex-wrap justify-center gap-2">
        {skillGroups.map((g, i) => (
          <button
            key={g.group.en}
            type="button"
            aria-pressed={i === gi}
            onClick={() => {
              setGi(i);
              setSkill(null);
            }}
            className={`rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors duration-300 ${
              i === gi
                ? "border-white bg-white text-[#0A1020]"
                : "border-white/25 bg-white/10 text-white/75 hover:text-white"
            }`}
          >
            {g.group[lang]}
          </button>
        ))}
      </div>

      {/* skill -> proyek */}
      <div
        aria-live="polite"
        className="mx-auto mt-6 flex min-h-[84px] max-w-xl flex-col items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 p-4 text-center backdrop-blur-md"
      >
        {!skill ? (
          <p className="font-body text-[14px] text-white/70">{t.hint}</p>
        ) : (
          <>
            <p className="font-display text-[15px] font-semibold text-white">
              {skill}
              <span className="ml-2 font-body text-[13px] font-normal text-white/70">
                {usedIn.length > 0 ? t.used(usedIn.length) : t.none}
              </span>
            </p>
            {usedIn.length > 0 && (
              <div className="flex flex-wrap justify-center gap-1.5">
                {usedIn.map((p) => (
                  <span
                    key={p.slug}
                    className="rounded-full bg-white/15 px-3 py-1 text-[12.5px] text-white"
                  >
                    {p.title}
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}