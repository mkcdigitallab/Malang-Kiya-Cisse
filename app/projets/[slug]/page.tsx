"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Layers3 } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import { projects } from "@/data/portfolio";
import { useLanguage } from "@/components/LanguageProvider";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, lang } = useLanguage();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <main className="page-container inner-page"><p>{t("projectPage.notFound")}</p><Link href="/">{t("recruiter.back")}</Link></main>;
  const isEn = lang === "en";
  const valid = (value: string) => !value.includes("À COMPLÉTER");
  const title = isEn && project.slug === "signalement-urbain" ? "Urban Reporting" : project.title;
  const category = isEn ? ({
    "Éducation · Plateforme full stack": "Education · Full-stack platform",
    "Commerce · Application métier": "Commerce · Business application",
    "Service citoyen · Application web": "Civic service · Web application",
    "Mobile · Mini-app TCMPP": "Mobile · TCMpp mini-app",
  } as Record<string, string>)[project.category] ?? project.category : project.category;
  const layerName = (name: string) => isEn ? ({ "Interface": "Interface", "API / métier": "API / business logic", "Données": "Data" } as Record<string, string>)[name] ?? name : name;
  const layerDescriptions: Record<string, string[]> = {
    flexedu: ["Learning platform and teacher / learner spaces.", "Business services, permissions, assessments and live sessions.", "Relational persistence and API documentation."],
    "siya-business": ["Catalogue, configurator, cart and order tracking.", "Order rules, quotes, workflow and administration.", "Database engine and schema."],
    "signalement-urbain": ["Create and track urban reports.", "Processing and business rules for reports.", "Data persistence."],
    "atelier-cafe": ["Native screens and mobile navigation.", "Integration with the Coffee Shop service.", "Catalogue data and demo orders."],
  };
  const description = isEn ? ({
    flexedu: "FlexEdu brings together courses, lessons, enrolments, assessments, progress tracking and virtual classrooms. It uses a React/Vite frontend and a Node.js, Express and TypeScript API, with Sequelize and MySQL. Live sessions use LiveKit.",
    "siya-business": "SIYA Business structures an ordering workflow for custom textile and printing: product selection, requests, quotes, mockup approval, production and tracking. The project also includes an administration area.",
    "signalement-urbain": "The project focuses on a clear reporting flow, structured information and tracking the status of a report. It combines a web interface with business logic built using Laravel.",
    "atelier-cafe": "A mobile-first experience built for the TCMpp environment: catalogue and search, filters, bestsellers, product details, favourites, cart totals, simulated checkout, order history and phone sign-in. The app consumes a dedicated catalogue API."
  } as Record<string,string>)[project.slug] : project.description;
  return (
    <div className="site-shell">
      <SiteNav />
      <main className="page-container inner-page">
        <div className="breadcrumb"><Link href="/#projets">{t("projectPage.breadcrumb")}</Link> / {project.number} — {title.toUpperCase()}</div>
        <div className="project-detail-header">
          <p className="section-index">{project.number} / {category}</p>
          <h1>{title}<span className="gradient-text">.</span></h1>
          <p>{description}</p>
          <div className="detail-actions">
            {project.repository ? <Link className="button-primary" href={project.repository} target="_blank" rel="noreferrer">{t("projectPage.repository")} <ArrowUpRight size={15} /></Link> : null}
            {project.demo ? <Link className="button-secondary" href={project.demo} target="_blank" rel="noreferrer">{t("projectPage.demo")} <ArrowUpRight size={15} /></Link> : null}
          </div>
        </div>

        <div className="detail-columns">
          {valid(project.role) ? <article className="detail-box"><h2>{t("projectPage.role")}</h2><p>{isEn ? "Project contribution details have not been provided." : project.role}</p></article> : null}
          {valid(project.outcome) ? <article className="detail-box"><h2>{t("projectPage.outcome")}</h2><p>{isEn ? "Verified outcomes have not been provided." : project.outcome}</p></article> : null}
        </div>

        <section aria-labelledby="xray-title">
          <div className="xray-heading">
            <Layers3 color="#00e5ff" size={22} strokeWidth={1.5} />
            <div><span>{t("projectPage.xray")}</span><h2 id="xray-title">{t("projectPage.decompose")}</h2></div>
          </div>
          <div className="xray-grid">
            {project.layers.filter((layer) => layer.technologies.every(valid)).map((layer, index) => (
              <article className="xray-layer" key={layer.name}>
                <span className="mono-label">LAYER 0{index + 1}</span>
                <h3>{layerName(layer.name)}</h3>
                <p>{isEn ? layerDescriptions[project.slug]?.[index] ?? layer.description : layer.description}</p>
                <div className="skill-list">{layer.technologies.map((technology) => <span className="skill-chip" key={technology}>{technology}</span>)}</div>
              </article>
            ))}
          </div>
        </section>
        <div className="detail-actions"><Link className="button-secondary" href="/#projets"><ArrowLeft size={15} /> {t("projectPage.back")}</Link></div>
      </main>
    </div>
  );
}
