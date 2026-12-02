// Everything about Aahil that isn't a project, a role, or a skill.
// Source of truth: the newest resume (public/Aahil_Irfan_Resume.pdf).

export const profile = {
  name: "Aahil Irfan",
  role: "Software Engineer",
  location: "Seattle, WA",
  email: "aahilirfan1218@gmail.com",
  resume: "/Aahil_Irfan_Resume.pdf",
  headshot: "/images/headshot.webp",
  /** Shown in the footer. Update each January. */
  year: 2026,

  status: "open to summer 2027 swe internships",

  /** Home headline: `lead` renders bright, `rest` renders gray. */
  headline: {
    lead: "Software engineer",
    rest: "building AI products end to end, from the LLM pipeline to the interface you click.",
  },

  /** Home lede. Wrap phrases in **double asterisks** to brighten them. */
  lede:
    "Informatics at the **University of Washington**, class of 2028. Lately: a real-time control room for cafés that take orders over iMessage, a RAG fact-checker for AI-written text, and React dashboards for **150+** lab users.",

  /** About page bio, one string per paragraph. Supports **bright** phrases. */
  bio: [
    "I'm a junior at the **University of Washington** studying Informatics, with minors in Business Administration and Applied Math. I like the whole path from data to interface: the pipeline that pulls and cleans it, the model call that makes sense of it, and the screen someone actually uses.",
    "Most of my recent work sits on that path. At UW's **SEAL Lab** I built React visualizations and Python reporting pipelines for researchers. With the **AI Collective** I led a four-person team building VeriText, a RAG fact-checker. At **DubHacks 2026** I owned the frontend for Back of House, an ordering system where AI drafts every reply and a café owner approves it.",
    "Before any of that, I built the website for my family's Montessori school, **Fun & Study**, which I still maintain, and spent a year teaching robotics to elementary students with Odyssey STEM.",
  ],

  contactPitch:
    "Hiring for a software engineering internship, or building something interesting? I'd like to hear about it.",

  links: {
    email: "mailto:aahilirfan1218@gmail.com",
    linkedin: "https://www.linkedin.com/in/aahil-irfan/",
    github: "https://github.com/aahil1218",
  },
} as const;
