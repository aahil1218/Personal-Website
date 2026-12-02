import type { Metadata } from "next";
import { Bento } from "@/components/BentoCard";
import { LogList } from "@/components/LogRow";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { moreProjects, projects } from "@/content/projects";
import { PageTransition } from "@/components/motion/PageTransition";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things Aahil Irfan has shipped: Back of House, CampusSignal, VeriText, CareerQuest and more.",
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <PageHeader lead="Projects:" rest=" things I've shipped, mostly with a team and against a deadline." />

      <section aria-labelledby="featured" className="pb-[120px]">
        <SectionHeader id="featured" title="Featured" meta={`${String(projects.length).padStart(2, "0")} projects`} />
        <Bento projects={projects} preloadFirst />
      </section>

      <section aria-labelledby="more" className="pb-[120px]">
        <SectionHeader id="more" title="More" meta={`${String(moreProjects.length).padStart(2, "0")} projects`} />
        <LogList label="More projects" rows={moreProjects} />
      </section>
    </PageTransition>
  );
}
