import type { EarlierRole, Role } from "@/lib/types";

// Newest first. Bullets follow the newest resume.
export const experience: Role[] = [
  {
    title: "Researcher & Web Developer",
    org: "SEAL Lab, University of Washington",
    logo: "/logos/orgs/uw.png",
    location: "Seattle, WA",
    start: "2026.06",
    end: "2026.09",
    bullets: [
      "Built interactive UI components and data visualizations in React for the SEAL Lab Dashboard, making energy and sensor data easier to explore for 150+ active users.",
      "Automated report generation with Python pipelines that pull, clean and format lab data, cutting manual reporting time by 50%.",
      "Contributed to a research paper on HCI and data visualization for sustainable systems, building analysis scripts with graduate researchers.",
    ],
  },
  {
    title: "Project Manager & Lead Software Engineer",
    org: "AI Collective at the University of Washington",
    initials: "AI",
    location: "Seattle, WA",
    start: "2026.01",
    end: "2026.03",
    bullets: [
      "Led a 4-person team through end-to-end development of VeriText, running weekly standups and demoing a live product to 15+ industry judges.",
      "Engineered a multi-stage LLM pipeline with RAG-based fact-checking over the OpenAI and Anthropic APIs, cutting processing time by 40% and manual review by 25%.",
      "Built the React frontend with ShadCN and React Query, returning results in under 6 seconds across the web app and Chrome extension.",
    ],
  },
  {
    title: "Backend Software Engineer Intern",
    org: "The House of Wisdom",
    logo: "/logos/orgs/houseofwisdom.png",
    location: "Bothell, WA",
    start: "2025.06",
    end: "2025.09",
    bullets: [
      "Built the Firebase backend (Firestore, Auth, real-time sync) for a tutoring portal serving 200+ students and tutors: login, sessions, class registration and scheduling.",
      "Designed and tested 10+ REST endpoints in Postman with frontend and product teams, catching 5 critical integration bugs before production.",
    ],
  },
  {
    title: "Web Developer & Digital Marketing Lead",
    org: "Fun and Study Learning Center",
    initials: "F&S",
    location: "Redmond, WA",
    start: "2024.09",
    end: "now",
    current: true,
    href: "https://funandstudy.com",
    bullets: [
      "Design, build and maintain funandstudy.com as sole technical owner: a mobile-first site handling up to 100 enrollment inquiries a month and cutting parent response time by 75%.",
      "Led local SEO and Google Business strategy, growing organic traffic 40% and inbound leads 60% over 24 months.",
    ],
  },
];

export const earlierRoles: EarlierRole[] = [
  {
    date: "2024.09",
    title: "STEM Facilitator Intern",
    org: "Odyssey STEM Institute",
    logo: "/logos/orgs/odyssey.png",
    note: "Taught hands-on robotics with VEX GO and IQ kits to ~60 elementary students a day.",
  },
  {
    date: "2023.07",
    title: "Software Engineer Intern",
    org: "Quadrant Technologies / Microsoft Mentorship",
    logo: "/logos/orgs/quadrant.png",
    note: "Six-week internship working with Azure DevOps, SQL databases and Power BI.",
  },
  {
    date: "2022.10",
    title: "Intern",
    org: "ACE Mentor Program of America",
    logo: "/logos/orgs/ace.png",
    note: "Mentorship program in architecture, construction and engineering.",
  },
  {
    date: "2021.06",
    title: "Outreach Intern",
    org: "Muslim Community Resource Center (MAPS-MCRC)",
    logo: "/logos/orgs/maps.png",
    darkTile: true,
    note: "Remote community outreach internship.",
  },
];
