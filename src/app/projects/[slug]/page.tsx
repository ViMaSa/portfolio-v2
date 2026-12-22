import Image from "next/image";
import ParkingDemo from "@/components/ParkingDemo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, findProject } from "@/data/projects";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  return { title: project?.title || "Project" };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  return <main className="container-wide page narrow-page"><Link className="text-link" href="/projects">← All projects</Link><header className="page-header"><p className="eyebrow">{project.eyebrow} · {project.status}</p><h1>{project.title}</h1><p>{project.summary}</p><div className="tech-tags">{project.stack.map(tech=><span key={tech}>{tech}</span>)}</div><div className="actions">{project.demo && <a className="button-primary" href={project.demo} target="_blank" rel="noopener noreferrer">{slug === "unlv-parking" ? "Open live prototype" : "Visit live site"} ↗</a>}{project.repo && <a className="button-outline" href={project.repo} target="_blank" rel="noopener noreferrer">View repository ↗</a>}</div></header>{slug === "unlv-parking" && (
    <>
      <section className="parking-views" aria-label="UNLV Parking prototype screenshots">
        <figure>
          <a href="/images/parking-overview.webp">
            <Image src="/images/parking-overview.webp" width={1647} height={992}
              sizes="(max-width: 960px) 94vw, 920px"
              alt="Open full screenshot of the Cottage Grove garage dashboard with level availability and the Level 6 stall map" />
          </a>
          <figcaption>Compare simulated availability by garage and floor. The map shows open, occupied and restricted spaces.</figcaption>
        </figure>
        <figure>
          <a href="/images/parking-stalls.webp">
            <Image src="/images/parking-stalls.webp" width={1423} height={990}
              sizes="(max-width: 960px) 94vw, 920px"
              alt="Open full screenshot of the stall list with student space L6-A-21 selected below the map" />
          </a>
          <figcaption>I added a keyboard-accessible list so drivers can check individual spaces without navigating the map.</figcaption>
        </figure>
      </section>
      <ParkingDemo />
    </>
  )}<section className="detail-panel"><p className="eyebrow">OVERVIEW</p><h2>Why this exists</h2><p>{project.details}</p><h2>Engineering highlights</h2><ul className="bullet-list">{project.highlights.map(item=><li key={item}>{item}</li>)}</ul></section></main>;
}
