"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { dict } from "@/data/dictionary";
import TechChip from "./TechChip";

export default function ProjectDetail({
  p,
  lang,
  onClose,
}: {
  p: Project;
  lang: "en" | "id";
  onClose: () => void;
}) {
  const t = dict[lang].projects;
  const short = lang === "id" ? p.description : p.descriptionEn || p.description;
  const long = lang === "id" ? p.detail : p.detailEn || p.detail;
  const paragraphs = (long || short).split("\n\n");
  const stack = [...p.framework, ...p.database];
  const hasGithub = p.github && p.github !== "#";

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-card p-5 shadow-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition-opacity hover:opacity-80"
        >
          ✕
        </button>

        {p.image && (
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-bg-alt">
            <Image src={p.image} alt={`Mockup ${p.title}`} fill sizes="640px" className="object-cover" />
          </div>
        )}

        <h3 className="mt-5 font-display text-[24px] font-semibold text-ink">{p.title}</h3>

        <div className="mt-3 space-y-3">
          {paragraphs.map((para, i) => (
            <p key={i} className="font-body text-[15px] leading-relaxed text-ink/75">
              {para}
            </p>
          ))}
        </div>

        <h4 className="mt-6 text-[11px] font-medium uppercase tracking-wide text-muted">{t.techUsed}</h4>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {stack.map((x) => (
            <TechChip key={x} name={x} />
          ))}
        </div>

        {p.testing.length > 0 && (
          <>
            <h4 className="mt-5 text-[11px] font-medium uppercase tracking-wide text-muted">{t.testing}</h4>
            <p className="mt-1 font-body text-[14px] text-ink">{p.testing.join(", ")}</p>
          </>
        )}

        {p.gallery && p.gallery.length > 0 && (
          <>
            <h4 className="mt-6 text-[11px] font-medium uppercase tracking-wide text-muted">{t.gallery}</h4>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {p.gallery.map((src) => (
                <div key={src} className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-bg-alt">
                  <Image src={src} alt={`${p.title} documentation`} fill sizes="320px" className="object-cover" />
                </div>
              ))}
            </div>
          </>
        )}

        {(hasGithub || p.demo) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {hasGithub && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-white transition-opacity hover:opacity-80"
              >
                {t.github} ↗
              </a>
            )}
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line px-5 py-2.5 text-[14px] font-medium text-ink transition-opacity hover:opacity-70"
              >
                {t.demo} ↗
              </a>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}