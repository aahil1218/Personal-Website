import type { ShipLogEntry } from "@/lib/types";

// The "ship-log" panel in the Home hero. Newest first, 5–7 rows.
export const shipLog: ShipLogEntry[] = [
  { date: "2026.10", slug: "back-of-house", note: "owner control room, 5 views" },
  { date: "2026.09", slug: "seal-dashboard", note: "react data viz, 150+ users" },
  { date: "2026.09", slug: "report-pipeline", note: "python, −50% manual reporting" },
  { date: "2026.05", slug: "campus-signal", note: "ranked weekly action board" },
  { date: "2026.03", slug: "veritext", note: "rag fact-check, −40% processing" },
  { date: "2026.03", slug: "career-quest", note: "gemini app, 3s → 1s load" },
  { date: "2025.09", slug: "house-of-wisdom", note: "firebase backend, 200+ users" },
];

// The blinking last row: what's next. Links to the contact form.
export const shipLogNext = {
  date: "2027.06",
  slug: "your-team?",
  note: "summer swe internship",
  href: "/#contact",
};
