import type { Metadata } from "next";
import { SkillChip } from "@/components/SkillChip";
import { PageTransition } from "@/components/motion/PageTransition";
import { SpotlightGrid } from "@/components/motion/SpotlightGrid";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skillGroups } from "@/content/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Languages, frameworks, cloud, AI and tools Aahil Irfan builds with: TypeScript, React, Next.js, Python, Firebase, Supabase, RAG and more.",
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function SkillsPage() {
  const total = skillGroups.reduce((n, g) => n + g.skills.length, 0);

  return (
    <PageTransition>
      <PageHeader lead="Skills:" rest=" the tools I build with, and the fundamentals underneath them." />

      <section aria-labelledby="toolkit" className="pb-16">
        <SectionHeader id="toolkit" title="Toolkit" meta={`${total} skills · ${pad(skillGroups.length)} areas`} />
        <SpotlightGrid className="grid grid-cols-6 border-t border-l border-line">
          {skillGroups.map((group, i) => {
            const wide = i === skillGroups.length - 1 && skillGroups.length % 2 === 1;
            return (
              <article
                key={group.title}
                data-spotlight
                aria-labelledby={`skills-${i}`}
                className={`crosshair group reveal relative flex flex-col gap-3 border-r border-b border-line p-(--pad) [--pad:22px] md:[--pad:28px] ${
                  wide ? "col-span-6" : "col-span-6 md:col-span-3"
                }`}
              >
                <span aria-hidden className="spotlight pointer-events-none absolute inset-0" />
                <p className="flex gap-2.5 font-mono text-[11.5px] tracking-[0.02em] text-dim uppercase">
                  <span>{pad(i + 1)}</span>
                  <span>{group.skills.length} skills</span>
                </p>
                <h2 id={`skills-${i}`} className="text-[22px] leading-tight font-medium tracking-[-0.02em] text-fg">
                  {group.title}
                </h2>
                <p className="max-w-[52ch]">{group.blurb}</p>
                <ul className="relative mt-2 flex flex-wrap gap-2">
                  {group.skills.map((s) => (
                    <SkillChip key={s.name} name={s.name} icon={s.icon} />
                  ))}
                </ul>
              </article>
            );
          })}
        </SpotlightGrid>
      </section>

      <div className="reveal flex flex-wrap items-center gap-4 pb-[120px]">
        <Button href="/projects" variant="primary">
          See them in projects
        </Button>
        <Button href="/experience">Experience</Button>
      </div>
    </PageTransition>
  );
}
