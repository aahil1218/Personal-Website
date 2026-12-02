import type { MinorProject, Project } from "@/lib/types";

// Featured projects, in display order. The bento layout on Home and /projects
// gives the first and last a full row and pairs the middle two.
export const projects: Project[] = [
  {
    slug: "back-of-house",
    name: "Back of House",
    kicker: ["dubhacks 2026", "frontend owner"],
    dates: "Sep 2026 – Present",
    summary:
      "AI ordering for small cafés. Customers text over iMessage; agents draft replies, Square payment links and supplier reorders; the owner approves each one from a live control room I built.",
    stack: ["next.js", "typescript", "tailwind", "supabase realtime", "vercel"],
    stats: [
      { value: "5", caption: "keyboard-driven views" },
      { value: "3s", caption: "polling fallback" },
      { value: "6", caption: "replayable demo scenarios" },
    ],
    image: {
      src: "/images/projects/back-of-house.png",
      width: 1440,
      height: 900,
      alt: "Back of House control room: a queue of customer orders on the left, and a drafted reply waiting for the owner's approval on the right.",
    },
    links: [
      { label: "github", href: "https://github.com/mojipao/DubHacks2026" },
      { label: "live", href: "https://dub-hacks2026.vercel.app" },
    ],
  },
  {
    slug: "campus-signal",
    name: "CampusSignal",
    kicker: ["hackathon", "full-stack"],
    dates: "Apr – May 2026",
    summary:
      "Turns Canvas, Handshake, email and a 257-row campus catalog into a ranked weekly action list per student, with a deterministic fallback so demos never depend on an external API.",
    stack: ["python", "react", "tailwind", "databricks"],
    image: {
      src: "/images/projects/campus-signal.jpg",
      width: 1280,
      height: 720,
      alt: "CampusSignal compare view: the same campus feed ranked differently for two student profiles.",
    },
    links: [{ label: "github", href: "https://github.com/aahil1218/CampusSignal" }],
  },
  {
    slug: "veritext",
    name: "VeriText",
    kicker: ["ai collective uw", "lead · team of 4"],
    dates: "Jan – Mar 2026",
    summary:
      "Web app and Chrome extension that scores text for AI likelihood, accuracy and bias, with RAG-based fact-checking over OpenAI and Anthropic models.",
    stack: ["react", "node.js", "azure functions", "firebase", "shadcn"],
    stats: [
      { value: "−40%", caption: "processing time" },
      { value: "<6s", caption: "to results" },
      { value: "15+", caption: "industry judges" },
    ],
    links: [{ label: "github", href: "https://github.com/aahil1218/VeriText" }],
  },
  {
    slug: "career-quest",
    name: "CareerQuest",
    kicker: ["gemini api", "frontend"],
    dates: "Jan – Mar 2026",
    summary:
      "Gamified career exploration: the Gemini API generates personalized recommendations and custom artwork from each user's interests. Reworked API handling and asset loading to cut page load from 3s to 1s.",
    stack: ["react", "typescript", "vite", "gemini api"],
    stats: [
      { value: "3s → 1s", caption: "page load" },
      { value: "20", caption: "prototype testers" },
    ],
    links: [{ label: "github", href: "https://github.com/aahil1218/Career-Quest" }],
  },
];

// Smaller projects, listed as rows on /projects.
export const moreProjects: MinorProject[] = [
  {
    date: "2026.03",
    name: "Minecraft Biome Explorer",
    note: "React and Firebase app for filtering and comparing biomes and mobs, with shared favorites. INFO 340.",
    href: "https://github.com/raccha3/info340project",
  },
  {
    date: "2025.10",
    name: "FactAI",
    note: "Chrome extension backed by a Flask API and a TF-IDF classifier that flags AI-written text.",
    href: "https://github.com/aahil1218/FactAIUpdated",
  },
  {
    date: "2025.03",
    name: "Reflectly",
    note: "Hackathon therapy app that records sessions, transcribes them with the ChatGPT API, and returns feedback.",
  },
];
