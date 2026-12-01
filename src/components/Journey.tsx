"use client";

import { useState } from "react";
import { journey, type JourneyCategory, type JourneyItem } from "@/data/content";
import { useLang } from "@/lib/i18n";
import { dict } from "@/data/dictionary";
import TabbedSection, { Badge, CardShell, Chip, type TabDef } from "./TabbedSection";
import JourneyDetail from "./JourneyDetail";

// Urutan tab. Tab yang datanya kosong otomatis tidak ditampilkan.
const order: JourneyCategory[] = ["work", "education", "certification", "organization"];

// Tombol "Lihat detail" hanya muncul kalau ada isi detail (more) atau gambar
const hasDetail = (it: JourneyItem) => Boolean(it.more || it.image);

function JourneyCard({
  item,
  lang,
  viewDetail,
  onOpen,
}: {
  item: JourneyItem;
  lang: "en" | "id";
  viewDetail: string;
  onOpen: (item: JourneyItem) => void;
}) {
  const meta = [item.place, item.period[lang]].filter(Boolean).join(" · ");
  const detail = item.detail[lang];
  const fit = item.imageFit ?? (item.category === "certification" ? "contain" : "cover");

  const footerClass =
    "group/btn flex w-full items-center justify-between border-t border-ink/10 pt-4 text-left text-[13px] font-medium text-ink";
  const arrow = (
    <span
      aria-hidden="true"
      className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 motion-reduce:transform-none"
    >
      ↗
    </span>
  );

  return (
    <CardShell image={item.image} alt={item.title[lang]} fit={fit}>
      {item.badge && <Badge>{item.badge[lang]}</Badge>}

      <h3
        className={`font-display text-[18px] font-semibold leading-snug text-ink ${
          item.badge ? "mt-3" : ""
        }`}
      >
        {item.title[lang]}
      </h3>

      {meta && <p className="mt-1 text-[13px] text-muted">{meta}</p>}

      {detail && (
        <p className="mt-3 line-clamp-3 font-body text-[14px] leading-relaxed text-ink/70">
          {detail}
        </p>
      )}

      {item.tags && item.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.tags.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
      )}

      {hasDetail(item) ? (
        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={() => onOpen(item)}
            aria-haspopup="dialog"
            aria-label={`${viewDetail}: ${item.title[lang]}`}
            className={footerClass}
          >
            <span>{viewDetail}</span>
            {arrow}
          </button>
        </div>
      ) : item.href ? (
        <div className="mt-auto pt-5">
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={footerClass}
          >
            <span>{viewDetail}</span>
            {arrow}
          </a>
        </div>
      ) : null}
    </CardShell>
  );
}

export default function Journey() {
  const { lang } = useLang();
  const t = dict[lang].journey;
  const [open, setOpen] = useState<JourneyItem | null>(null);

  const tabs: TabDef[] = order.flatMap((cat) => {
    const items = journey.filter((j) => j.category === cat);
    if (items.length === 0) return [];
    return [
      {
        id: cat,
        label: t.tabs[cat],
        panel: (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => (
              <JourneyCard
                key={`${it.place}-${it.title.en}`}
                item={it}
                lang={lang}
                viewDetail={t.viewDetail}
                onOpen={setOpen}
              />
            ))}
          </div>
        ),
      },
    ];
  });

  return (
    <>
      <TabbedSection
        id="journey"
        kicker={t.kicker}
        heading={t.heading}
        tabs={tabs}
        variant="a"
        divider
      />

      {open && (
        <JourneyDetail
          item={open}
          lang={lang}
          labels={{
            close: t.close,
            technologies: t.technologies,
            gallery: t.gallery,
            openLink: t.openLink,
            categoryLabel: t.tabs[open.category],
          }}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}