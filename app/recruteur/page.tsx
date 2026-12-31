import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download, Github, Mail } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import { projects, skillGroups } from "@/data/portfolio";

export const metadata = {
  title: "Mode recruteur",
  description: "Une vue synthétique du profil, des projets et des compétences de Malang Kiya Cissé."
};

export default function RecruiterPage() {
  return (
    <div className="site-shell recruiter-mode">
      <SiteNav />
      <main className="page-container inner-page recruiter-page">
        <div className="breadcrumb"><Link href="/">ACCUEIL</Link> / MODE RECRUTEUR</div>
        <section className="recruiter-intro">
          <div>
            <p className="section-index">PROFIL PROFESSIONNEL / 01</p>
            <h1>Malang Kiya Cissé</h1>
            <p>Développeur web et mobile, orientation full stack. Je conçois des applications utiles en reliant interface, logique métier, API et données.</p>
            <div className="recruiter-contact">
              <Link className="button-primary" href="mailto:papac8443@gmail.com"><Mail size={15} /> Me contacter</Link>
              <Link className="button-secondary" href="https://github.com/mkcdigitallab" target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={13} /></Link>
              <span className="button-secondary"><Download size={15} /> CV PDF : À COMPLÉTER</span>
            </div>
          </div>
        </section>

        <section className="recruiter-block">
          <h2>Compétences utilisées</h2>
          <div className="recruiter-list">
            {skillGroups.flatMap((group) => group.items).map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        </section>

        <section className="recruiter-block">
          <h2>Projets sélectionnés</h2>
          <div className="recruiter-list">
            {projects.map((project) => <span key={project.slug}><Link href={`/projets/${project.slug}`}>{project.title}</Link> — {project.category}</span>)}
          </div>
        </section>

        <section className="recruiter-block">
          <h2>Formation</h2>
          <div className="recruiter-list">
            <span>Sonatel Academy / Orange Digital Center — Développement web et mobile</span>
            <span>Université Numérique Cheikh Hamidou Kane — Ingénierie logicielle, 2e année</span>
            <span>Dates des formations : À COMPLÉTER</span>
            <span>Expériences professionnelles : À COMPLÉTER</span>
          </div>
        </section>

        <div className="detail-actions">
          <Link className="button-secondary" href="/"><ArrowLeft size={15} /> Retour au portfolio interactif</Link>
        </div>
      </main>
    </div>
  );
}
