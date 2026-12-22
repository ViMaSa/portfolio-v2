import type { Metadata } from "next";

export const metadata: Metadata = { title: "Experience" };

const roles = [
  { title: "Software Engineering Intern", organization: "RebelHacks · UNLV Software Engineering Club", date: "Oct 2026 – Present", body: "Built a responsive waiting room and registration controls in Symfony and Twig. Extended the email verification flow to preserve participant details across registration steps." },
  { title: "Contract Software Engineer", organization: "HomeSavvyDeals", date: "Nov 2025 – May 2026", body: "Built a Next.js product carousel and used PostgreSQL functions and materialized views to select products based on search intent." },
  { title: "Software Engineer", organization: "Silversheet", date: "Jan 2019 – Nov 2021", body: "Built provider enrollment tools with Rails, React and PostgreSQL. Helped move document review and signature online so providers could complete that step in as little as five minutes instead of waiting up to two weeks by mail." },
];

export default function ExperiencePage() {
  return <main className="container-wide page narrow-page"><header className="page-header"><p className="eyebrow">THE BACKGROUND</p><h1>My engineering <span className="gradient-text">journey.</span></h1><p>Select a role to explore my work in healthcare, e-commerce and hackathon registration.</p></header><div className="timeline">{roles.map(role=><article className="timeline-item" key={role.organization}><div className="timeline-marker"/><div><span className="eyebrow">{role.date}</span><details open={role.organization === "Silversheet"}>
  <summary>{role.title} · {role.organization}</summary>
  <p>{role.body}</p>
</details></div></article>)}</div><section className="detail-panel"><p className="eyebrow">EDUCATION</p><h2>University of Nevada, Las Vegas</h2><p>Bachelor of Science in Computer Science · December 2026</p><p className="muted-copy">Selected work: autonomous racing, operating systems, algorithms, databases and cloud computing.</p></section><section className="detail-panel"><p className="eyebrow">TOOLS AND TECHNOLOGIES</p><h2>What I build with</h2><div className="tech-tags large-tags">{["PHP", "Symfony", "TypeScript", "JavaScript", "Python", "Ruby", "C++", "React", "Next.js", "Ruby on Rails", "Node.js", "PostgreSQL", "Supabase", "AWS S3", "Git", "CI/CD"].map(t=><span key={t}>{t}</span>)}</div></section></main>;
}
