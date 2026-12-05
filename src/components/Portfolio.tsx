"use client";

import Link from "next/link";
import type { Project } from "@/data/projects";
import { skillGroups } from "@/data/content";
import { useLang } from "@/lib/i18n";
import { dict } from "@/data/dictionary";
import TabbedSection, { Badge, CardShell, Chip, type TabDef } from "./TabbedSection";
import { useState } from "react";
import TechChip from "./TechChip";
import ProjectDetail from "./ProjectDetail";

const MAX_PROJECTS = 6; // sisanya lewat tombol "Lihat semua" (/projects)

function ProjectCard({ p, lang }: { p: Project; lang: "en" | "id" }) {
  const [open, setOpen] = useState(false);
  const t = dict[lang].projects;
  const desc = lang === "id" ? p.description : p.descriptionEn || p.description;
  const stack = [...p.framework, ...p.database];

  return (
    <>
      <CardShell image={p.image} alt={p.title}>
        <h3 className="font-display text-[18px] font-semibold leading-snug text-ink">{p.title}</h3>

        {desc && (
          <p className="mt-2 line-clamp-3 font-body text-[14px] leading-relaxed text-ink/70">{desc}</p>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {stack.map((x) => (
            <TechChip key={x} name={x} />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-auto flex items-center justify-between border-t border-line pt-4 text-left text-[13px] font-medium text-ink transition-opacity hover:opacity-70"
        >
          {t.viewDetails}
          <span aria-hidden>↗</span>
        </button>
      </CardShell>

      {open && <ProjectDetail p={p} lang={lang} onClose={() => setOpen(false)} />}
    </>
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