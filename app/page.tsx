import Link from "next/link";
import { ArrowUpRight, Code2, Database, Layers3, Terminal } from "lucide-react";
import HoloCore from "@/components/HoloCore";
import ProjectCard from "@/components/ProjectCard";
import SiteNav from "@/components/SiteNav";
import ContactForm from "@/components/ContactForm";
import { exploringSkills, projects, skillGroups } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="site-shell">
      <SiteNav />
      <main className="page-container">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-kicker">Développeur web & mobile · Sénégal</p>
            <h1 id="hero-title">Je construis des produits numériques <span className="gradient-text">de l’interface à la donnée.</span></h1>
            <p className="hero-lead">
              Je suis Malang Kiya Cissé. J’aime transformer un besoin concret en application structurée :
              comprendre le métier, concevoir l’expérience, développer les API et organiser les données.
            </p>
            <div className="hero-actions">
              <Link className="button-primary" href="#projets">Explorer mes projets <ArrowUpRight size={16} /></Link>
              <Link className="button-secondary" href="#contact">Me contacter</Link>
            </div>
            <div className="hero-meta">
              <span><i className="status-dot" /> Opportunités professionnelles · Contact ouvert</span>
              <span><Code2 size={13} /> Full stack</span>
            </div>
          </div>
          <div className="hero-visual">
            <HoloCore />
            <div className="hero-side-note"><strong>PROJECTION 3D</strong>Interactive core / 01</div>
            <div className="projection-label">FULL STACK / X-RAY<strong>UI → API → DATA</strong></div>
          </div>
        </section>

        <section className="section" id="projets" aria-labelledby="projects-title">
          <div className="section-heading">
            <div><p className="section-index">01 / Réalisations</p><h2 id="projects-title">Projets matérialisés.</h2></div>
            <p className="section-description">Des produits et prototypes qui partent de besoins concrets. Ouvre une fiche pour explorer les couches interface, API et données.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </section>

        <section className="section" id="competences" aria-labelledby="skills-title">
          <div className="section-heading">
            <div><p className="section-index">02 / Stack technique</p><h2 id="skills-title">Les outils derrière l’écran.</h2></div>
            <p className="section-description">Les technologies listées ici ont été utilisées dans des projets ou sont actuellement explorées. Aucun niveau artificiel en pourcentage.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = [Layers3, Code2, Database, Terminal][index];
              return (
                <article className="skill-panel" key={group.title}>
                  <Icon size={18} color="#00e5ff" strokeWidth={1.6} />
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <div className="skill-list">{group.items.map((item) => <span className="skill-chip" key={item}>{item}</span>)}</div>
                </article>
              );
            })}
          </div>
          <div className="exploring">
            <strong>EN COURS D’EXPLORATION / APPROFONDISSEMENT</strong>
            <div className="skill-list">{exploringSkills.map((item) => <span className="skill-chip" key={item}>{item}</span>)}</div>
          </div>
        </section>

        <section className="section" id="parcours" aria-labelledby="journey-title">
          <div className="section-heading">
            <div><p className="section-index">03 / Parcours</p><h2 id="journey-title">Apprendre en construisant.</h2></div>
            <p className="section-description">Formation et études en développement logiciel. Les dates détaillées restent à confirmer.</p>
          </div>
          <div className="timeline">
            <article className="timeline-item">
              <span className="mono-label">Formation professionnelle</span>
              <h3>Sonatel Academy / Orange Digital Center</h3>
              <p>Développement web et mobile — parcours couvrant le frontend et le backend.</p>
              <small>DATES : À COMPLÉTER</small>
            </article>
            <article className="timeline-item">
              <span className="mono-label">Études supérieures</span>
              <h3>Université Numérique Cheikh Hamidou Kane</h3>
              <p>Ingénierie logicielle — deuxième année.</p>
              <small>DATES : À COMPLÉTER</small>
            </article>
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-title">
          <div className="contact-panel">
            <div>
              <p className="section-index">04 / Contact</p>
              <h2 id="contact-title">Parlons d’un projet concret.</h2>
              <p>Pour une opportunité, une collaboration ou une question technique, tu peux m’écrire directement. Le formulaire est protégé contre les soumissions automatisées et limite les tentatives.</p>
              <p className="mono-label">MKC DIGITAL LAB · BUILD WITH INTENT</p>
              <div className="contact-links">
                <Link className="contact-link" href="mailto:papac8443@gmail.com">papac8443@gmail.com <span>EMAIL ↗</span></Link>
                <Link className="contact-link" href="https://github.com/mkcdigitallab" target="_blank" rel="noreferrer">GitHub / mkcdigitallab <span>CODE ↗</span></Link>
                <Link className="contact-link" href="https://gitlab.com/mkcdigitallab" target="_blank" rel="noreferrer">GitLab / mkcdigitallab <span>REPOS ↗</span></Link>
                <span className="contact-link">LinkedIn <span>À COMPLÉTER</span></span>
              </div>
            </div>
            <div><ContactForm /></div>
          </div>
        </section>
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} MALANG KIYA CISSÉ · MKC DIGITAL LAB</span>
          <span><Link href="/recruteur">MODE RECRUTEUR</Link> · CONÇU AVEC NEXT.JS</span>
        </footer>
      </main>
    </div>
  );
}
