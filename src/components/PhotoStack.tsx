"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Photo = { src: string; alt: string; fit?: "cover" | "contain" };

const SLOTS = [
  { x: 0, y: 0, r: 0, s: 1, z: 30 },
  { x: 17, y: 5, r: 7, s: 0.93, z: 20 },
  { x: -17, y: 9, r: -8, s: 0.86, z: 10 },
];
const INTERVAL = 3500; 

export default function PhotoStack({
  photos,
  labels,
}: {
  photos: readonly Photo[];
  labels: readonly string[];
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = photos.length;
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const go = (i: number) => setActive(((i % n) + n) % n);

  useEffect(() => {
    if (paused || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), INTERVAL);
    return () => clearInterval(id);
  }, [paused, n, active]);

  return (
    <div
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
          <div
        className="relative mx-auto aspect-[1/1.1] w-full max-w-[300px] touch-pan-y"
        onPointerDown={(e) => {
          startX.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) {
            swiped.current = true; // geser: jangan dihitung sebagai klik
            go(active + (dx < 0 ? 1 : -1));
          }
        }}
        onPointerCancel={() => (startX.current = null)}
      >
        {/* Lingkaran lembut di belakang kartu */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[88%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-card"
        />

        {photos.map((p, i) => {
          const pos = (i - active + n) % n;
          const s = SLOTS[Math.min(pos, SLOTS.length - 1)];
          return (
            <div
              key={`${p.src}-${i}`}
              aria-hidden={pos !== 0}
              role={pos === 0 ? "button" : undefined}
              tabIndex={pos === 0 ? 0 : undefined}
              aria-label={pos === 0 ? "Foto berikutnya" : undefined}
              onClick={() => {
                if (swiped.current) {
                  swiped.current = false;
                  return;
                }
                go(pos === 0 ? active + 1 : i);
              }}
              onKeyDown={
                pos === 0
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        go(active + 1);
                      }
                    }
                  : undefined
              }
              className="absolute left-[11%] top-[4%] aspect-[4/5] w-[78%] cursor-pointer rounded-3xl border-2 border-[#2f343b]/70 bg-white p-2 shadow-[0_16px_40px_rgba(0,0,0,0.14)] will-change-transform"
              style={{
                transform: `translate(${s.x}%, ${s.y}%) rotate(${s.r}deg) scale(${s.s})`,
                zIndex: s.z,
                transition:
                  "transform 800ms cubic-bezier(0.22, 1, 0.36, 1), z-index 0s linear 250ms",
              }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-2xl bg-card">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="240px"
                  priority={i === 0}
                  className={
                    p.fit === "contain" ? "object-contain object-bottom" : "object-cover"
                  }
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Label + indikator */}
      <div className="mt-5 flex flex-col items-center gap-3">
        {labels[active] && (
          <p className="rounded-lg border border-line bg-white px-3 py-1.5 text-[12px] font-medium text-ink shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
            {labels[active]}
          </p>
        )}
        <div className="flex gap-2">
          {photos.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Foto ${i + 1}`}
              aria-current={i === active}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-6 bg-ink" : "w-1.5 bg-ink/25 hover:bg-ink/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}