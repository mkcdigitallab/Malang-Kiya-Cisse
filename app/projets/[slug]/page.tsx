import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Layers3 } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import { projects } from "@/data/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Projet introuvable" };
  return {
    title: project.title,
    description: project.summary
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <div className="site-shell">
      <SiteNav />
      <main className="page-container inner-page">
        <div className="breadcrumb"><Link href="/#projets">PROJETS</Link> / {project.number} — {project.title.toUpperCase()}</div>
        <div className="project-detail-header">
          <p className="section-index">{project.number} / {project.category}</p>
          <h1>{project.title}<span className="gradient-text">.</span></h1>
          <p>{project.description}</p>
          <div className="detail-actions">
            {project.repository ? <Link className="button-primary" href={project.repository} target="_blank" rel="noreferrer">Voir le dépôt <ArrowUpRight size={15} /></Link> : null}
            {project.demo ? <Link className="button-secondary" href={project.demo} target="_blank" rel="noreferrer">Voir la démo <ArrowUpRight size={15} /></Link> : <span className="button-secondary">Démo : À COMPLÉTER</span>}
          </div>
        </div>

        <div className="detail-columns">
          <article className="detail-box">
            <h2>Mon rôle</h2>
            <p>{project.role}</p>
          </article>
          <article className="detail-box">
            <h2>Résultat & validation</h2>
            <p>{project.outcome}</p>
          </article>
        </div>

        <section aria-labelledby="xray-title">
          <div className="xray-heading">
            <Layers3 color="#00e5ff" size={22} strokeWidth={1.5} />
            <div><span>RAYON X FULL STACK</span><h2 id="xray-title">Décomposer le projet.</h2></div>
          </div>
          <div className="xray-grid">
            {project.layers.map((layer, index) => (
              <article className="xray-layer" key={layer.name}>
                <span className="mono-label">LAYER 0{index + 1}</span>
                <h3>{layer.name}</h3>
                <p>{layer.description}</p>
                <div className="skill-list">{layer.technologies.map((technology) => <span className="skill-chip" key={technology}>{technology}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <div className="notice" style={{ marginTop: 24 }}>
          Les informations marquées « À COMPLÉTER » attendent une confirmation. Aucun chiffre, rôle, résultat ou lien de démonstration n’a été inventé.
        </div>
        <div className="detail-actions">
          <Link className="button-secondary" href="/#projets"><ArrowLeft size={15} /> Retour aux projets</Link>
        </div>
      </main>
    </div>
  );
}
