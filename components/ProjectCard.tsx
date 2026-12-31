"use client";

import Link from "next/link";
import { ArrowUpRight, Layers3 } from "lucide-react";
import type { PointerEvent } from "react";
import type { PortfolioProject } from "@/data/portfolio";

export default function ProjectCard({ project }: { project: PortfolioProject }) {
  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty("--shine-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--shine-y", `${y * 100}%`);
    event.currentTarget.style.setProperty("--rx", `${(0.5 - y) * 5}deg`);
    event.currentTarget.style.setProperty("--ry", `${(x - 0.5) * 6}deg`);
  }

  function resetPointer(event: PointerEvent<HTMLAnchorElement>) {
    event.currentTarget.style.setProperty("--shine-x", "50%");
    event.currentTarget.style.setProperty("--shine-y", "50%");
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  }

  return (
    <Link
      className="project-card"
      href={`/projets/${project.slug}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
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
