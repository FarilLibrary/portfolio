"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import { FaRotate } from "react-icons/fa6";

type Labels = {
  rotate: string;
  birthdayLabel: string;
  birthday: string;
  shioLabel: string;
  shio: string;
  mbtiLabel: string;
  mbti: string;
};

const DEG_PER_PX = 0.6; // makin besar, makin sensitif saat di-drag

export default function ProfileCard({
  src,
  name,
  role,
  labels,
}: {
  src: string;
  name: string;
  role: string;
  labels: Labels;
}) {
  const inner = useRef<HTMLDivElement>(null);
  const reduce = useRef(false);
  const drag = useRef<{ x: number; start: number; last: number; t: number; v: number } | null>(null);
  const [side, setSide] = useState<"front" | "back">("front");

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = inner.current;
    return () => {
      if (el) gsap.killTweensOf(el);
    };
  }, []);

  const getRot = () => Number(gsap.getProperty(inner.current, "rotationY")) || 0;

  // Berhenti selalu tepat di depan (kelipatan 360) atau belakang (180)
  const snapTo = (target: number) => {
    gsap.to(inner.current, {
      rotationY: target,
      duration: reduce.current ? 0 : 0.9,
      ease: "power3.out",
      overwrite: true,
      onComplete: () => setSide(Math.round(target / 180) % 2 === 0 ? "front" : "back"),
    });
  };

  const flip = () => snapTo(Math.round(getRot() / 180) * 180 + 180);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    gsap.killTweensOf(inner.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, start: getRot(), last: e.clientX, t: performance.now(), v: 0 };
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const now = performance.now();
    d.v = (e.clientX - d.last) / Math.max(now - d.t, 1); // px per ms
    d.last = e.clientX;
    d.t = now;
    gsap.set(inner.current, { rotationY: d.start + (e.clientX - d.x) * DEG_PER_PX });
  };

  const onUp = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    // Inersia: lanjut meluncur sebentar sesuai kecepatan lepasan, maksimal satu putaran
    const push = gsap.utils.clamp(-360, 360, d.v * DEG_PER_PX * 250);
    snapTo(Math.round((getRot() + push) / 180) * 180);
  };

  const flipBtn = (
    <button
      type="button"
      onClick={flip}
      aria-label={labels.rotate}
      className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-2 text-[12px] font-medium text-white backdrop-blur-md transition-colors duration-300 hover:bg-white/25"
    >
      <FaRotate size={12} aria-hidden="true" />
      {labels.rotate}
    </button>
  );

  const rows: [string, string][] = [
    [labels.birthdayLabel, labels.birthday],
    [labels.shioLabel, labels.shio],
    [labels.mbtiLabel, labels.mbti],
  ];

  return (
    <div className="hero-img relative aspect-[4/5] w-full">
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="absolute inset-0 cursor-grab touch-pan-y select-none [perspective:1100px] active:cursor-grabbing"
      >
        <div ref={inner} className="relative h-full w-full [transform-style:preserve-3d]">
          {/* ===== Depan: foto ===== */}
          <div
            inert={side === "back"}
            className="absolute inset-0 overflow-hidden rounded-3xl border border-white/25 bg-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.5)] [backface-visibility:hidden]"
          >
            <Image
              src={src}
              alt={`Foto profil ${name}`}
              fill
              priority
              draggable={false}
              sizes="(min-width: 1024px) 320px, 80vw"
              className="pointer-events-none object-cover"
            />
            <div className="absolute bottom-3 right-3">{flipBtn}</div>
          </div>

          {/* ===== Belakang: kartu ID ===== */}
          <div
            inert={side === "front"}
            className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-white/25 bg-linear-to-br from-[#1b2f6b] via-[#14203f] to-[#0A1020] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
          >
            <span
              aria-hidden="true"
              className="mx-auto h-2 w-16 rounded-full bg-black/40 shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)]"
            />

            <div className="mt-8">
              <p className="font-display text-[26px] font-bold leading-tight text-white">{name}</p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-white/70">
                {role}
              </p>
            </div>

            <dl className="mt-8 space-y-4">
              {rows.map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-baseline justify-between border-b border-white/15 pb-3"
                >
                  <dt className="text-[12px] uppercase tracking-[0.18em] text-white/55">{k}</dt>
                  <dd className="font-display text-[17px] font-semibold text-white">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto self-end">{flipBtn}</div>
          </div>
        </div>
      </div>
    </div>
  );
}