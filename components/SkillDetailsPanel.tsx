"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { ALL_SKILLS } from "@/lib/skills";
import { useLanguage } from "@/components/LanguageProvider";

type SelectDetail = { slug: string };

export default function SkillDetailsPanel() {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState<string | null>(null);
  const skill = useMemo(() => ALL_SKILLS.find((item) => item.slug === selected) ?? null, [selected]);
  const title = skill && lang === "en" ? skill.title.replace("en apprentissage", "learning") : skill?.title;
  const projectNames: Record<string, string> = {
    flexedu: "FlexEdu",
    "siya-business": "SIYA Business",
    "signalement-urbain": "Signalement Urbain",
    "atelier-cafe": "Atelier Café",
  };

  useEffect(() => {
    const select = (event: Event) => {
      const detail = (event as CustomEvent<SelectDetail | string>).detail;
      const slug = typeof detail === "string" ? detail : detail?.slug;
      if (slug && ALL_SKILLS.some((item) => item.slug === slug)) setSelected(slug);
    };
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setSelected(null); return; }
      if (event.altKey || event.ctrlKey || event.metaKey || event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      const match = ALL_SKILLS.find((item) => item.key.toLowerCase() === event.key.toLowerCase());
      if (match) window.dispatchEvent(new CustomEvent("portfolio:skill-select", { detail: match.slug }));
    };
    window.addEventListener("portfolio:skill-select", select);
    window.addEventListener("keydown", keydown);
    return () => {
      window.removeEventListener("portfolio:skill-select", select);
      window.removeEventListener("keydown", keydown);
    };
  }, []);

  return (
    <div className="skill-interaction pointer-events-auto">
      <div className="sr-only skill-keyboard-controls" role="group" aria-label={lang === "fr" ? "Sélection des technologies" : "Technology selection"}>
        {ALL_SKILLS.map((item, index) => (
          <button key={item.slug} data-skill-index={index} type="button" onClick={() => window.dispatchEvent(new CustomEvent("portfolio:skill-select", { detail: item.slug }))} aria-label={item.title}
            onKeyDown={(event) => {
              if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)) return;
              event.preventDefault();
              const buttons = Array.from(event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("button") ?? []);
              const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
              buttons[(index + direction + buttons.length) % buttons.length]?.focus();
            }}>
            {item.title}
          </button>
        ))}
      </div>
      {skill && (
        <aside className="skill-detail-panel" aria-live="polite" aria-labelledby="skill-detail-title">
          <button className="skill-detail-close" type="button" onClick={() => { setSelected(null); window.dispatchEvent(new Event("portfolio:skill-close")); }} aria-label={lang === "fr" ? "Fermer le détail" : "Close details"}>
            <X size={18} />
          </button>
          <div className="skill-detail-icon" aria-hidden="true">{skill.path ? <svg viewBox="0 0 24 24" role="presentation"><path d={skill.path} fill={`#${skill.hex}`} /></svg> : <span>{skill.key}</span>}</div>
          <div className="skill-detail-copy">
            <p className="skill-detail-category">{skill.category[lang]}</p>
            <p className="skill-detail-status">{skill.learning ? t("recruiter.skillLearning") : skill.projects.length ? t("recruiter.skillProject") : t("recruiter.skillExplored")}</p>
            <div className="skill-detail-title"><h3 id="skill-detail-title">{title}</h3><kbd className="skill-shortcut">{skill.key}</kbd></div>
            <p>{skill.description[lang]}</p>
            {skill.projects.length > 0 && (
              <div className="skill-used-in">
                <strong>{lang === "fr" ? "Utilisé dans :" : "Used in:"}</strong>
                {skill.projects.map((slug) => <Link key={slug} href={`/projets/${slug}`}>{projectNames[slug]}</Link>)}
              </div>
            )}
          </div>
        </aside>
      )}
    </div>
  );
}
