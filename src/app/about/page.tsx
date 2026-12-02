import type { Metadata } from "next";
import Image from "next/image";
import { OrgLogo } from "@/components/OrgLogo";
import { SkillChip } from "@/components/SkillChip";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Rich } from "@/components/ui/Rich";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { education } from "@/content/education";
import { profile } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import { PageTransition } from "@/components/motion/PageTransition";

export const metadata: Metadata = {
  title: "About",
  description: "Aahil Irfan: software engineer and Informatics student at the University of Washington, based in Seattle.",
};

export default function AboutPage() {
  return (
    <PageTransition>
      <PageHeader lead="About:" rest=" software engineer, UW Informatics '28, based in Seattle." />

      <section aria-label="Bio" className="grid gap-10 pb-[120px] md:grid-cols-[1fr_320px] md:gap-16">
        <div className="bright flex max-w-[60ch] flex-col gap-5 text-[16px] leading-relaxed">
          {profile.bio.map((p) => (
            <p key={p.slice(0, 24)}>
              <Rich text={p} />
            </p>
          ))}
          <div className="mt-3 flex flex-wrap gap-2.5">
            <Button href="/#contact" variant="primary">
              Get in touch
            </Button>
            <Button href={profile.resume} external>
              Resume
            </Button>
          </div>
        </div>
        <figure className="order-first max-w-[320px] md:order-none">
          <div className="overflow-hidden rounded-lg border border-line-strong bg-[#111]">
            <Image
              src={profile.headshot}
              alt="Portrait of Aahil Irfan"
              width={800}
              height={800}
              sizes="320px"
              quality={90}
              preload
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-2.5 font-mono text-[12px] text-dim">{profile.location.toLowerCase()}</figcaption>
        </figure>
      </section>

      <section aria-labelledby="education" className="pb-[120px]">
        <SectionHeader id="education" title="Education" />
        <div className="grid gap-3 border-t border-b border-line py-7 md:grid-cols-[200px_1fr] md:gap-8">
          <p className="font-mono text-[12px] text-dim tabular md:pt-[7px]">
            {education.start} → {education.end}
          </p>
          <div className="grid grid-cols-[44px_1fr] gap-x-4">
            <OrgLogo org={education.school} logo={education.logo} />
            <div>
              <h3 className="text-[20px] leading-tight font-medium tracking-[-0.02em] text-fg md:text-[22px]">
                {education.degree}, {education.school}
              </h3>
              <p className="mt-1.5 font-mono text-[12.5px] text-soft">
                {education.minors.toLowerCase()} · {education.details.join(" · ").toLowerCase()}
              </p>
              <p className="mt-4 font-mono text-[12px] leading-relaxed text-dim">{education.coursework.join(" / ")}</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="skills" className="pb-[120px]">
        <SectionHeader id="skills" title="Skills" link={{ label: "all skills", href: "/skills" }} />
        <ul className="reveal flex flex-wrap gap-2 pt-2">
          {skillGroups
            .slice(0, 5)
            .flatMap((g) => g.skills.slice(0, 3))
            .map((s) => (
              <SkillChip key={s.name} name={s.name} icon={s.icon} />
            ))}
        </ul>
      </section>
    </PageTransition>
  );
}
