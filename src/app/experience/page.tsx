import type { Metadata } from "next";
import { LogList } from "@/components/LogRow";
import { Timeline } from "@/components/TimelineRow";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { earlierRoles, experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { PageTransition } from "@/components/motion/PageTransition";

export const metadata: Metadata = {
  title: "Experience",
  description: "Where Aahil Irfan has worked: SEAL Lab at UW, AI Collective, The House of Wisdom and more.",
};

export default function ExperiencePage() {
  return (
    <PageTransition>
      <PageHeader lead="Experience:" rest=" research, internships, and the website I run for my family's school." />

      <section aria-labelledby="roles" className="pb-[120px]">
        <SectionHeader id="roles" title="Roles" meta={`${String(experience.length).padStart(2, "0")} roles`} />
        <Timeline roles={experience} />
      </section>

      <section aria-labelledby="earlier" className="pb-16">
        <SectionHeader id="earlier" title="Earlier" meta="2021 – 2025" />
        <LogList
          label="Earlier roles"
          rows={earlierRoles.map((r) => ({
            date: r.date,
            name: `${r.title}, ${r.org}`,
            note: r.note,
            mark: { org: r.org, logo: r.logo, initials: r.initials, darkTile: r.darkTile },
          }))}
        />
      </section>

      <div className="flex flex-wrap items-center gap-4 pb-[120px]">
        <Button href={profile.resume} variant="primary" external>
          Download resume
        </Button>
        <span className="font-mono text-[12px] text-dim">pdf, updated nov 2026</span>
      </div>
    </PageTransition>
  );
}
