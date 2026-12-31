"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github, Mail } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import { projects } from "@/data/portfolio";
import { useLanguage } from "@/components/LanguageProvider";

export default function RecruiterPage() {
  const { t, lang } = useLanguage();
  const isEn = lang === "en";
  return (
    <div className="site-shell recruiter-mode">
      <SiteNav />
      <main className="page-container inner-page recruiter-page">
        <div className="breadcrumb"><Link href="/">{t("recruiter.breadcrumb").split(" / ")[0]}</Link> / {t("recruiter.breadcrumb").split(" / ")[1]}</div>
        <section className="recruiter-intro">
          <div>
            <p className="section-index">{t("recruiter.kicker")}</p>
            <h1>Malang Kiya Cissé</h1>
            <p>{t("recruiter.intro")}</p>
            <div className="recruiter-contact">
              <Link className="button-primary" href="mailto:papac8443@gmail.com"><Mail size={15} /> {t("recruiter.contact")}</Link>
              <Link className="button-secondary" href="https://github.com/mkcdigitallab" target="_blank" rel="noreferrer"><Github size={15} /> {t("recruiter.github")} <ArrowUpRight size={13} /></Link>
            </div>
          </div>
        </section>

        <section className="recruiter-block">
          <h2>{t("recruiter.skills")}</h2>
          <div className="recruiter-list">
            {["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vue.js", "Node.js", "Express", "PHP", "Laravel", "PostgreSQL", "MySQL", "MariaDB", "SQLite", "Sequelize", "Git", "GitHub", "GitLab", "Docker", "Linux", "Nginx", "Swagger / OpenAPI", "LiveKit", "TCMpp"].map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        </section>

        <section className="recruiter-block">
          <h2>{t("recruiter.projects")}</h2>
          <div className="recruiter-list">
            {projects.filter((project) => ["flexedu", "siya-business", "signalement-urbain", "atelier-cafe"].includes(project.slug)).map((project) => <span key={project.slug}><Link href={`/projets/${project.slug}`}>{project.title}</Link> — {project.category}</span>)}
          </div>
        </section>

        <section className="recruiter-block">
          <h2>{t("recruiter.education")}</h2>
          <div className="recruiter-list">
            <span>Sonatel Academy / Orange Digital Center — {t("recruiter.sonatel")}</span>
            <span>Université Numérique Cheikh Hamidou Kane — {t("recruiter.university")}</span>
          </div>
        </section>

        <div className="detail-actions">
          <Link className="button-secondary" href="/"><ArrowLeft size={15} /> {t("recruiter.back")}</Link>
        </div>
      </main>
    </div>
  );
}
