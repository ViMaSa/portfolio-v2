export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  details: string;
  highlights: string[];
  stack: string[];
  status: "Shipped" | "In progress" | "Academic";
  category: "Professional" | "Academic" | "Independent";
  repo?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "unlv-parking",
    title: "UNLV Parking",
    eyebrow: "2nd place · Computer Science",
    summary: "An accessible garage map for a campus parking prototype. Our seven-person team modeled about 4,400 spaces across two garages.",
    details: "How do you find parking if you cannot use a visual map? I added keyboard navigation and an HTML stall list so users could explore the same spaces in two ways. The demo uses simulated occupancy for Cottage Grove and Tropicana.",
    highlights: [
      "Built responsive garage and floor selectors using simulated data.",
      "Added visible focus, keyboard controls and accessible labels to Leaflet parking spaces.",
      "Our team earned second place in Computer Science at the Fall 2026 Fred & Harriet Cox Senior Design Competition."
    ],
    stack: ["Next.js", "React", "TypeScript", "Leaflet"],
    status: "Academic",
    category: "Academic",
    demo: "https://cs-472-better-parking.vercel.app/",
    repo: "https://github.com/EthanT-young/CS-472-better-parking",
  },
  {
    slug: "homesavvydeals",
    title: "HomeSavvyDeals",
    eyebrow: "Production product engineering",
    summary: "Built product search and recommendations for an affiliate shopping site. Contract completed May 2026.",
    details: "Full-stack contract work connecting product-selection UI to search-intent classification, relational data and reusable database operations.",
    highlights: ["Developed a configurable Next.js product-selection pipeline", "Implemented database-backed search and product-discovery workflows", "Shipped production changes across UI, data and deployment layers"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Vercel"],
    status: "Shipped",
    category: "Professional",
  },
  {
    slug: "rebelhacks",
    demo: "https://rebelhacks.com/",
    title: "RebelHacks Portal",
    eyebrow: "Software engineering internship",
    summary: "Built registration controls and a responsive waiting room for UNLV’s annual hackathon.",
    details: "The portal needs to guide participants before registration opens and preserve their details while they verify their university email.",
    highlights: ["Migrated registration to Symfony Forms and Twig", "Handled registration opening and closing times across public routes", "Added school suggestions while allowing students to enter unlisted schools"],
    stack: ["PHP", "Symfony", "Twig", "MariaDB", "Git"],
    status: "In progress",
    category: "Professional",
  },
  {
    slug: "host",
    title: "H.O.S.T.",
    eyebrow: "Hotel Operations Service Ticketing",
    summary: "Role-based service-ticket management inspired by hotel operations.",
    details: "A web application for recording, assigning, tracking and resolving service tickets with authentication and workflow modeling.",
    highlights: ["Built role-aware service-ticket workflows", "Designed REST APIs and relational ticket data", "Implemented JWT-based authentication"],
    stack: ["Node.js", "Express", "PostgreSQL", "JWT", "Web UI"],
    status: "Shipped",
    category: "Independent",
    repo: "https://github.com/ViMaSa/hotel-operations-service-ticketing",
  },
  {
    slug: "f1tenth",
    title: "Autonomous Racing (F1TENTH)",
    eyebrow: "UNLV autonomous systems",
    summary: "ROS 2 autonomous-driving algorithms and sensor-driven vehicle control.",
    details: "Academic autonomous racing work using LiDAR sensor processing, waypoint tracking and control-parameter tuning.",
    highlights: ["Implemented and tuned autonomous-driving behaviors", "Worked with ROS 2 and sensor processing", "Reduced fastest lap time by 27% between recorded trials"],
    stack: ["Python", "ROS 2", "LiDAR", "Control Systems"],
    status: "Academic",
    category: "Academic",
  },
];

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
