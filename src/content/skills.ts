import {
  Blocks,
  Boxes,
  BrainCircuit,
  Cpu,
  Database,
  FileSearch,
  Gauge,
  Layers,
  MessageSquareCode,
  Network,
  Scale,
  Shapes,
  Webhook,
  Workflow,
} from "lucide-react";
import { logo, lucide, type SkillIcon } from "@/lib/icons";

export type Skill = { name: string; icon: SkillIcon };
export type SkillGroup = { title: string; blurb: string; skills: Skill[] };

// Grouped from the newest resume. Order within a group = roughly how much I use it.
export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    blurb: "What I write most days, and what I've used for coursework and side projects.",
    skills: [
      { name: "TypeScript", icon: logo("typescript") },
      { name: "JavaScript", icon: logo("javascript") },
      { name: "Python", icon: logo("python") },
      { name: "Java", icon: logo("java") },
      { name: "SQL", icon: lucide(Database) },
      { name: "C", icon: logo("c") },
      { name: "C++", icon: logo("cplusplus") },
      { name: "C#", icon: logo("csharp") },
      { name: "Go", icon: logo("go") },
      { name: "Swift", icon: logo("swift") },
      { name: "R", icon: logo("r") },
      { name: "HTML", icon: logo("html") },
      { name: "CSS", icon: logo("css") },
    ],
  },
  {
    title: "Frameworks & libraries",
    blurb: "The frontend and server stack behind Back of House, VeriText and CareerQuest.",
    skills: [
      { name: "React", icon: logo("react") },
      { name: "Next.js", icon: logo("nextjs") },
      { name: "Node.js", icon: logo("nodejs") },
      { name: "Tailwind CSS", icon: logo("tailwindcss") },
      { name: "shadcn/ui", icon: logo("shadcn") },
      { name: "React Query", icon: logo("reactquery") },
      { name: "Vite", icon: logo("vite") },
      { name: "TensorFlow", icon: logo("tensorflow") },
      { name: "REST APIs", icon: lucide(Webhook) },
    ],
  },
  {
    title: "Cloud & data",
    blurb: "Where the data lives and where the apps run.",
    skills: [
      { name: "AWS", icon: logo("aws") },
      { name: "Azure", icon: logo("azure") },
      { name: "Firebase", icon: logo("firebase") },
      { name: "Supabase", icon: logo("supabase") },
      { name: "Vercel", icon: logo("vercel") },
      { name: "PostgreSQL", icon: logo("postgresql") },
      { name: "MySQL", icon: logo("mysql") },
      { name: "MongoDB", icon: logo("mongodb") },
    ],
  },
  {
    title: "AI & ML",
    blurb: "Model APIs and the techniques for putting them in real products.",
    skills: [
      { name: "OpenAI API", icon: logo("openai") },
      { name: "Anthropic API", icon: logo("anthropic") },
      { name: "Gemini API", icon: logo("gemini") },
      { name: "LLM integration", icon: lucide(BrainCircuit) },
      { name: "RAG", icon: lucide(FileSearch) },
      { name: "Prompt engineering", icon: lucide(MessageSquareCode) },
      { name: "Deep learning", icon: lucide(Network) },
    ],
  },
  {
    title: "Tools & DevOps",
    blurb: "Shipping, collaborating and keeping things running.",
    skills: [
      { name: "Git", icon: logo("git") },
      { name: "GitHub", icon: logo("github") },
      { name: "Docker", icon: logo("docker") },
      { name: "Kubernetes", icon: logo("kubernetes") },
      { name: "Linux", icon: logo("linux") },
      { name: "CI/CD", icon: logo("githubactions") },
      { name: "Postman", icon: logo("postman") },
      { name: "Jira", icon: logo("jira") },
      { name: "Figma", icon: logo("figma") },
    ],
  },
  {
    title: "AI dev tools",
    blurb: "Coding assistants I use to move faster.",
    skills: [
      { name: "Claude Code", icon: logo("claudecode") },
      { name: "Cursor", icon: logo("cursor") },
      { name: "GitHub Copilot", icon: logo("githubcopilot") },
      { name: "Codex", icon: logo("codex") },
    ],
  },
  {
    title: "Concepts",
    blurb: "The fundamentals underneath all of it.",
    skills: [
      { name: "Data structures", icon: lucide(Boxes) },
      { name: "Algorithms", icon: lucide(Workflow) },
      { name: "OOP", icon: lucide(Shapes) },
      { name: "System design", icon: lucide(Blocks) },
      { name: "Operating systems", icon: lucide(Cpu) },
      { name: "Scalable systems", icon: lucide(Layers) },
      { name: "Load balancing", icon: lucide(Scale) },
      { name: "Performance optimization", icon: lucide(Gauge) },
    ],
  },
];
