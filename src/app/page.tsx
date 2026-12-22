import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import ProfileHero from "@/components/ProfileHero";
import TechStack from "@/components/TechStack";

export default function HomePage() {
  return (
    <main>
      <section className="hero container-wide intro">
        <div>
          <p className="eyebrow">Full-stack software engineer</p>
          <h1>Victor <span>Sarmiento</span></h1>
          <p className="hero-description">
            I build web applications with React, TypeScript and Ruby on Rails.
            I spent nearly three years at Silversheet and now build registration tools for RebelHacks.
          </p>
          <ul className="career-results" aria-label="Career highlights">
            <li><strong>As little as 5 minutes</strong> to review and sign documents online at Silversheet, down from up to two weeks by mail.</li>
            <li>My product carousel ranked among the <strong>5 most-clicked features</strong> at HomeSavvyDeals.</li>
            <li><strong>2nd place</strong> in Computer Science for our UNLV Parking team at Senior Design.</li>
          </ul>
          <p className="availability">I’m looking to relocate to Seattle or San Diego. I’m also open to Las Vegas and remote roles.</p>
          <div className="actions">
            <a className="button-primary" href="#work">Explore projects ↓</a>
            <a className="button-outline" download href="/resume/Victor_Sarmiento_Resume.pdf">Download résumé (PDF)</a>
          </div>
          <div className="social-links">
            <Link href="/experience">Experience</Link>
            <a href="https://github.com/ViMaSa">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/vimasa/">LinkedIn ↗</a>
          </div>
        </div>
        <figure className="portrait">
          <ProfileHero />
          <figcaption>UNLV · B.S. Computer Science · 2026</figcaption>
        </figure>
      </section>
      <section id="work" className="container-wide work-block">
        <div className="section-heading">
          <h2>Selected projects</h2>
          <Link className="text-link" href="/projects">All projects →</Link>
        </div>
        <div className="project-grid">
          {projects.slice(0, 3).map(project => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>
      <TechStack />
      <section className="container-wide section">
        <div className="cta-panel">
          <div>
            <h2>Beyond the code</h2>
            <p>I follow the Vegas Golden Knights and build small tools to explore the numbers behind the game.</p>
            <div className="actions">
              <Link href="/playground" className="text-link">Try the hockey calculator →</Link>
              <Link href="/about" className="text-link">My story →</Link>
            </div>
          </div>
          <Link className="button-primary" href="/connect">Get in touch</Link>
        </div>
      </section>
    </main>
  );
}
