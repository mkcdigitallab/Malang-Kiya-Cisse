import Link from "next/link";
import { ArrowUpRight, Layers3 } from "lucide-react";
import type { PortfolioProject } from "@/data/portfolio";

export default function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <Link className="project-card" href={`/projets/${project.slug}`}>
      <div className="project-card-top">
        <span className="project-number">{project.number} / 06</span>
        <span className="project-icon"><Layers3 size={17} strokeWidth={1.6} /></span>
      </div>
      <div className="project-card-content">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
      </div>
      <div className="project-card-bottom">
        <div className="tag-row">
          {project.technologies.slice(0, 3).map((technology) => <span className="tech-tag" key={technology}>{technology}</span>)}
        </div>
        <span className="project-arrow" aria-label={`Voir le projet ${project.title}`}><ArrowUpRight size={19} /></span>
      </div>
    </Link>
  );
}
