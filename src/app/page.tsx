import { Bento } from "@/components/BentoCard";
import { ContactForm } from "@/components/ContactForm";
import Image from "next/image";
import { Timeline } from "@/components/TimelineRow";
import { Button } from "@/components/ui/Button";
import { Rich } from "@/components/ui/Rich";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusChip } from "@/components/ui/StatusChip";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { PageTransition } from "@/components/motion/PageTransition";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export default function Home() {
  return (
    <PageTransition>
      <section className="grid items-center gap-10 pt-14 pb-16 md:grid-cols-[1fr_320px] md:gap-16 md:pt-[88px] md:pb-24">
        <div>
          <div className="rise">
            <StatusChip>{profile.status}</StatusChip>
          </div>
          <h1 className="headline mt-7 mb-[22px]">
            <b>{profile.headline.lead}</b> {profile.headline.rest}
            <span aria-hidden className="caret ml-[0.12em] inline-block h-[0.82em] w-[0.42em] translate-y-[0.1em] bg-ok/85" />
          </h1>
          <p className="bright rise max-w-[52ch] text-[16px] leading-relaxed" style={delay(80)}>
            <Rich text={profile.lede} />
          </p>
          <div className="rise mt-8 flex flex-wrap gap-2.5" style={delay(120)}>
            <Button href="/projects" variant="primary">
              View work
            </Button>
            <Button href="#contact">Get in touch</Button>
            <Button href={profile.resume} external>
              Resume
            </Button>
          </div>
        </div>
        <figure className="rise hidden md:block" style={delay(120)}>
          <div className="crosshair relative border border-line-strong p-2">
            <Image
              src={profile.headshot}
              alt={`Portrait of ${profile.name}`}
              width={800}
              height={800}
              sizes="320px"
              quality={90}
              className="h-auto w-full rounded-[3px]"
            />
          </div>
          <figcaption className="mt-3 flex justify-between font-mono text-[12px] text-dim">
            <span>{profile.name.toLowerCase()}</span>
            <span>{profile.location.toLowerCase()}</span>
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="work" className="pb-[120px]">
        <SectionHeader id="work" title="Selected work" meta={`${String(projects.length).padStart(2, "0")} projects`} />
        <Bento projects={projects} preloadFirst />
      </section>

      <section aria-labelledby="experience" className="pb-[120px]">
        <SectionHeader id="experience" title="Experience" link={{ label: "all experience", href: "/experience" }} />
        <Timeline roles={experience.slice(0, 3)} />
      </section>

      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 pb-[120px]">
        <SectionHeader id="contact-title" title="Contact" />
        <div className="grid gap-8 pt-6 md:grid-cols-[1fr_1.35fr] md:gap-14">
          <div>
            <p className="max-w-[40ch] text-[16px] leading-relaxed">{profile.contactPitch}</p>
            <ul className="mt-6 flex flex-col gap-2 font-mono text-[12.5px]">
              <li>
                <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-soft hover:text-fg">
                  linkedin ↗
                </a>
              </li>
              <li>
                <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="text-soft hover:text-fg">
                  github ↗
                </a>
              </li>
              <li>
                <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="text-soft hover:text-fg">
                  resume (pdf) ↗
                </a>
              </li>
            </ul>
          </div>
          <ContactForm to={profile.email} />
        </div>
      </section>
    </PageTransition>
  );
}
