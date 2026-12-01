"use client";

import Link from "next/link";
import type { Project } from "@/data/projects";
import { skillGroups } from "@/data/content";
import { useLang } from "@/lib/i18n";
import { dict } from "@/data/dictionary";
import TabbedSection, { Badge, CardShell, Chip, type TabDef } from "./TabbedSection";

const MAX_PROJECTS = 6; // sisanya lewat tombol "Lihat semua" (/projects)

/* Baris chip berlabel: Framework / Database / Pengujian */
function ChipRow({ label, items }: { label: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="mr-1 text-[11.5px] text-muted/80">{label}</span>
      {items.map((x) => (
        <Chip key={x}>{x}</Chip>
      ))}
    </div>
  );
}

function ProjectCard({ p, lang }: { p: Project; lang: "en" | "id" }) {
  const t = dict[lang].projects;
  const desc = lang === "id" ? p.description : p.descriptionEn || p.description;
  const hasGithub = p.github && p.github !== "#";

  return (
    <CardShell image={p.image} alt={p.title}>
      {p.framework[0] && <Badge>{p.framework[0]}</Badge>}

      <h3 className="mt-3 font-display text-[18px] font-semibold leading-snug text-ink">
        {p.title}
      </h3>

      {desc && (
        <p className="mt-2 line-clamp-3 font-body text-[14px] leading-relaxed text-ink/70">
          {desc}
        </p>
      )}

      <div className="mt-4 space-y-2">
        <ChipRow label={t.framework} items={p.framework} />
        <ChipRow label={t.database} items={p.database} />
        <ChipRow label={t.testing} items={p.testing} />
      </div>

      {hasGithub && (
        <a
          href={p.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto pt-5 text-[13px] font-medium text-ink transition-opacity hover:opacity-70"
        >
          {t.github} ↗
        </a>
      )}
    </CardShell>
  );
}

export default function Portfolio({ projects }: { projects: Project[] }) {
  const { lang } = useLang();
  const t = dict[lang].portfolio;
  const seeAll = dict[lang].projects.seeAll;

  const tabs: TabDef[] = [];

  if (projects.length > 0) {
    tabs.push({
      id: "projects",
      label: t.tabs.projects,
      panel: (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, MAX_PROJECTS).map((p) => (
              <ProjectCard key={p.slug} p={p} lang={lang} />
            ))}
          </div>

          {projects.length > MAX_PROJECTS && (
            <div className="mt-8 flex justify-center">
              <Link
                href="/projects"
                className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[14px] font-medium text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:shadow-[0_12px_28px_rgba(0,0,0,0.3)] motion-reduce:transform-none"
              >
                {seeAll} ({projects.length})
              </Link>
            </div>
          )}
        </>
      ),
    });
  }

  tabs.push({
    id: "skills",
    label: t.tabs.skills,
    panel: (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <CardShell key={g.group.en} alt={g.group[lang]}>
            <h3 className="font-display text-[16px] font-semibold text-ink">
              {g.group[lang]}
            </h3>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {g.items.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
            </div>
          </CardShell>
        ))}
      </div>
    ),
  });

  return (
    <TabbedSection
      id="portfolio"
      kicker={t.kicker}
      heading={t.heading}
      tabs={tabs}
      variant="b"
      divider
    />
  );
}