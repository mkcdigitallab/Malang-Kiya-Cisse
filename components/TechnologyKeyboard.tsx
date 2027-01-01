"use client";

import { useState } from "react";
import Link from "next/link";
import { ALL_SKILLS } from "@/lib/skills";
import { useLanguage } from "@/components/LanguageProvider";

const groups = [
  { fr: "Langages et web", en: "Languages and web" },
  { fr: "Frameworks et API", en: "Frameworks and APIs" },
  { fr: "Données et outils", en: "Data and tools" },
  { fr: "Infra et mobile", en: "Infrastructure and mobile" },
];
const pressAudio = typeof Audio !== "undefined" ? new Audio("/sounds/switch_press.mp3") : null;
const releaseAudio = typeof Audio !== "undefined" ? new Audio("/sounds/switch_release.mp3") : null;
function play(audio: HTMLAudioElement | null) {
  if (!audio) return;
  const copy = audio.cloneNode(true) as HTMLAudioElement;
  copy.volume = 0.5;
  void copy.play().catch(() => undefined);
}
const projectNames: Record<string, string> = {
  flexedu: "FlexEdu", "siya-business": "SIYA Business",
  "signalement-urbain": "Signalement Urbain", "atelier-cafe": "Atelier Café",
};
function GenericIcon({ kind }: { kind: string }) {
  const paths: Record<string, string> = {
    sql: "M4 5c0-2 16-2 16 0v14c0 2-16 2-16 0V5Zm0 0c0 2 16 2 16 0M4 10c0 2 16 2 16 0M4 15c0 2 16 2 16 0",
    "rest-api": "M5 7h14M5 12h14M5 17h14M8 4 5 7l3 3m8 4 3 3-3 3",
    jwt: "M12 2 20 6v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4Zm-3 10 2 2 4-4",
    cicd: "M4 7h11l-2-2m2 2-2 2M20 17H9l2 2m-2-2 2-2",
    tcmpp: "M4 4h16v16H4zM8 8h8v8H8z",
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="tech-key-generic"><path d={paths[kind] ?? "M4 4h16v16H4z"} /></svg>;
}
export default function TechnologyKeyboard() {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState<string | null>(null);
  const skill = ALL_SKILLS.find((item) => item.slug === selected) ?? null;
  return <div className="tech-board">
    <div className="tech-rows">
      {groups.map((group, row) => <section className={`tech-category tech-category-${row}`} key={group.fr} aria-label={group[lang]}>
        <h3 className="tech-category-title"><span>{String(row + 1).padStart(2, "0")}</span>{group[lang]}</h3>
        <div className="tech-key-grid">
          {ALL_SKILLS.slice(row * 8, row * 8 + 8).map((item) => {
            const title = item.title.replace(/\\s*\\(en apprentissage\\)/i, "");
            const selectedNow = selected === item.slug;
            const generic = ["sql", "rest-api", "jwt", "cicd", "tcmpp"].includes(item.slug);
            return <button key={item.slug} type="button" className={`tech-key ${selectedNow ? "is-selected" : ""}`} aria-pressed={selectedNow} onClick={() => { if (selectedNow) { setSelected(null); play(releaseAudio); } else { setSelected(item.slug); play(pressAudio); } }}>
              <span className="tech-key-face">
                <span className="tech-key-icon">{item.path && !generic ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={item.path} fill={`#${item.hex}`} /></svg> : <GenericIcon kind={item.slug} />}</span>
                <span className="tech-key-name">{title}</span>
                {item.learning ? <span className="tech-learning-badge">{lang === "fr" ? "En apprentissage" : "Learning"}</span> : null}
              </span>
            </button>;
          })}
        </div>
      </section>)}
    </div>
    {skill ? <aside className="tech-detail" aria-live="polite">
      <div className="tech-detail-icon">{skill.path && !["sql","rest-api","jwt","cicd","tcmpp"].includes(skill.slug) ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={skill.path} fill={`#${skill.hex}`} /></svg> : <GenericIcon kind={skill.slug} />}</div>
      <div className="tech-detail-body">
        <h3>{skill.title.replace(/\\s*\\(en apprentissage\\)/i, "")}</h3>
        <p className="tech-detail-category">{skill.category[lang]}</p>
        <p>{skill.description[lang]}</p>
        <div className="tech-detail-projects"><strong>{lang === "fr" ? "Projets" : "Projects"}</strong>
          {skill.projects.length ? skill.projects.map((slug) => <Link key={slug} href={`/projets/${slug}`}>{projectNames[slug]}</Link>) : <span>—</span>}
        </div>
      </div>
      <button type="button" className="tech-detail-close" onClick={() => { setSelected(null); play(releaseAudio); }} aria-label={lang === "fr" ? "Fermer le détail" : "Close details"}>×</button>
    </aside> : null}
  </div>;
}
