import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-art" aria-hidden="true"><span>{project.slug === "unlv-parking" ? "P" : project.title === "H.O.S.T." ? "HOST" : project.title === "RebelHacks Portal" ? "RH" : project.title === "HomeSavvyDeals" ? "HSD" : "F1"}</span><div className="project-art-ring"/></div>
      <div className="project-card-body">
        <div className="card-heading"><span className="eyebrow">{project.eyebrow}</span><span className="status-chip">{project.status}</span></div>
        <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p>{project.summary}</p>
        <div className="tech-tags">{project.stack.slice(0, 4).map(tech => <span key={tech}>{tech}</span>)}</div>
        <div className="project-links">
          <Link className="text-link" href={`/projects/${project.slug}`}>
            Project details<span className="sr-only"> for {project.title}</span> →
          </Link>
          {project.demo && (
            <a className="text-link" href={project.demo} target="_blank" rel="noopener noreferrer">
              {project.slug === "unlv-parking" ? "Live prototype" : "Live site"}
              <span className="sr-only"> for {project.title} (opens in a new tab)</span> ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
