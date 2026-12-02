export const modes = {
  frontend: {
    key: "frontend",
    label: "Frontend",
    title: "Frontend Engineer",
    tagline:
      "I build React, Next.js, and TypeScript applications — turning ambiguous requirements into production-ready products with a strong point of view on component architecture and polished UX.",
    summary:
      "Frontend Engineer with 4+ years of experience building React, Next.js, and TypeScript applications from ambiguous requirements into production-ready products. Strong point of view on component architecture, server/client boundaries, REST API integration, performance, and polished UX for information-dense web screens.",
    resumeFile: "/resumes/andrew-park-frontend-resume.pdf",
    resumeLabel: "Frontend Resume",
    experienceBullets: [
      "Built scalable frontend features in React, Next.js, and TypeScript for web properties serving 5M+ monthly users, improving maintainability and creating reusable patterns for future feature development.",
      "Designed and shipped Sportle, a full-stack daily sports game — owning frontend architecture, API integration, testing strategy, CI/CD with GitHub Actions, and production deployment. Increased engagement ~30% and session duration ~25%.",
      "Improved page load times ~35% through image optimization, metadata updates, and structured schema improvements, lifting Core Web Vitals and ad viewability across high-traffic pages.",
      "Integrated REST and GraphQL data flows into Next.js applications, shaping frontend data contracts with backend systems.",
      "Implemented polished loading, default, and empty states to improve perceived performance and reduce friction across high-traffic experiences.",
      "Set up and maintained frontend delivery workflows with GitHub Actions for repeatable builds and safer deployments.",
    ],
    skills: [
      {
        category: "Frontend Architecture",
        items: [
          "React",
          "Next.js",
          "TypeScript",
          "Server/client rendering",
          "Component architecture",
          "Design systems",
        ],
      },
      {
        category: "Data & APIs",
        items: [
          "REST",
          "GraphQL",
          "Data contracts",
          "Server state",
          "Caching",
          "Optimistic updates",
        ],
      },
      {
        category: "UI & Accessibility",
        items: [
          "Responsive design",
          "WCAG 2.1",
          "Dashboards & tables",
          "Empty/skeleton states",
        ],
      },
      {
        category: "Tooling & Quality",
        items: ["GitHub Actions", "CI/CD", "Testing strategy", "Code review"],
      },
      {
        category: "Performance & Analytics",
        items: [
          "Core Web Vitals",
          "SEO",
          "Asset optimization",
          "Google Analytics",
          "GTM",
        ],
      },
    ],
  },
  fullstack: {
    key: "fullstack",
    label: "Full-Stack",
    title: "Software Engineer",
    tagline:
      "I design and ship high-impact web applications end to end — translating ambiguous business requirements into scalable, production-ready solutions with React, TypeScript, and Node.js.",
    summary:
      "Software Engineer with 4+ years of experience designing and shipping high-impact web applications in fast-paced environments. Skilled at translating ambiguous business requirements into scalable, production-ready solutions using React, TypeScript, Node.js, and modern web architectures.",
    resumeFile: "/resumes/andrew-park-software-engineer-resume.pdf",
    resumeLabel: "SWE Resume",
    experienceBullets: [
      "Led development and optimization of high-traffic sports web pages and revenue-driving digital experiences serving ~5M+ monthly users, improving user engagement ~20% and lifting ad CTR and revenue performance.",
      "Engineered scalable front-end features using React, TypeScript, and Next.js, focused on performance, reusability, and maintainable component architecture.",
      "Designed and shipped Sportle, a full-stack interactive daily sports game inspired by Wordle — owning system architecture, API integration, performance, testing, and CI/CD via GitHub Actions. Increased engagement ~30% and session duration ~25%.",
      "Drove technical execution of ad campaign and takeover infrastructure with revenue stakeholders, translating monetization requirements into production-ready implementations.",
      "Enhanced site performance via image assets, SEO metadata, and structured schema markup — reducing page load times ~35% and improving Core Web Vitals.",
      "Collaborated with designers and backend developers to transform UI/UX mockups into fully functional websites.",
    ],
    skills: [
      { category: "Languages", items: ["JavaScript (ES6+)", "TypeScript"] },
      { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
      {
        category: "Backend",
        items: ["Node.js", "REST APIs", "GraphQL", "WPGraphQL"],
      },
      {
        category: "Performance & Optimization",
        items: ["Core Web Vitals", "SEO", "Asset optimization", "WCAG 2.1"],
      },
      { category: "Tools", items: ["Google Analytics", "Tag Manager", "Bash"] },
    ],
  },
};

export const project = [
  {
    name: "The Congressional Almanac",
    tag: "Solo Project",
    url: "https://congressional-almanac.vercel.app/",
    repoUrl: "https://github.com/andrewkyungwonpark/congressional-almanac",
    description:
      "An interactive infographic of the U.S. House and Senate: every seat in every Congress since 1789, color-coded by party, with profiles and committee assignments for each member.",
    bullets: [
      "Built a TypeScript data pipeline that turns 12,000+ historical legislator records into seat-by-seat snapshots of all 119 Congresses. It handles mid-term vacancies, party switches, multi-member at-large districts, and changes to when Congress convened.",
      "Wrote a custom SVG hemicycle layout algorithm in React that spaces seats across concentric rows and groups each party into a contiguous wedge. Hover tooltips and profile popups show portraits, term history, and committee and subcommittee roles.",
      "Added filters by state and committee that can be combined, and kept performance smooth by loading each Congress on demand, prefetching neighboring Congresses, memoizing the seat chart, and falling back from official portraits to Wikipedia images to initials.",
      "Deployed on Vercel with a scripted data refresh that pulls the latest membership and committee assignments as Congress changes.",
    ],
    stack: ["React", "TypeScript", "Vercel", "CI/CD"],
  },
  {
    name: "162-0",
    tag: "Solo Project",
    url: "https://mlb-162.vercel.app/",
    repoUrl: "https://github.com/andrewkyungwonpark/mlb-162",
    description:
      "An interactive MLB drafting game — build an all-time roster from randomly generated franchises and decades, then simulate a full 162-game season.",
    bullets: [
      "Reusable component architecture with dynamic player filtering, roster management, drag-and-drop position assignment, and real-time lineup updates.",
      "Optimized frontend performance through component memoization, lazy loading, and efficient state management for a responsive experience on desktop and mobile.",
      "Deployed and maintained on Vercel with Git-based CI/CD, iterating on features and UI from user feedback.",
    ],
    stack: ["React", "TypeScript", "Vercel", "CI/CD"],
  },
];

export const experienceMeta = {
  company: "ClutchPoints, Inc.",
  role: "Software Engineer — Front End",
  location: "Los Angeles, CA",
  dates: "Dec 2021 – Nov 2025",
  url: "https://clutchpoints.com",
};

export const education = [
  {
    school: "Cornell University",
    detail: "B.S., Industrial and Labor Relations",
  },
  {
    school: "Learning Fuze",
    detail: "Front End Web Development Bootcamp — Jul 2020 to Oct 2020",
  },
];

export const contact = {
  name: "Andrew Park",
  email: "parkkandrew@gmail.com",
  location: "Brea, CA",
  linkedin: "https://www.linkedin.com/in/andrewkyungwonpark/",
};
