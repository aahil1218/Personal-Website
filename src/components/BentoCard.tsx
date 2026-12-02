import type { Project } from "@/lib/types";
import { ScreenshotFrame } from "./ScreenshotFrame";
import { StatRow } from "./StatRow";
import { SpotlightGrid } from "./motion/SpotlightGrid";

type Props = {
  project: Project;
  index: number;
  /** Full-width cards split text and screenshot side by side. */
  wide: boolean;
  preloadImage?: boolean;
};

export function BentoCard({ project, index, wide, preloadImage }: Props) {
  const [primary, ...secondary] = project.links;
  const number = String(index + 1).padStart(2, "0");
  const split = wide && project.image;

  const title = (
    <h3 className="flex items-center justify-between gap-4 text-[22px] leading-tight font-medium tracking-[-0.02em] text-fg">
      {primary ? (
        // Stretched link: the whole card is clickable, extra links sit above it.
        <a
          href={primary.href}
          target="_blank"
          rel="noopener noreferrer"
          className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px] focus-visible:after:outline-fg"
        >
          {project.name}
        </a>
      ) : (
        project.name
      )}
      {primary && (
        <span aria-hidden className="text-[16px] text-dim transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg">
          ↗
        </span>
      )}
    </h3>
  );

  const text = (
    <div className="flex flex-col gap-3.5">
      <p className="flex flex-wrap gap-x-2.5 font-mono text-[11.5px] tracking-[0.02em] text-dim uppercase">
        <span>{number}</span>
        {project.kicker.map((k) => (
          <span key={k}>{k}</span>
        ))}
      </p>
      {title}
      <p className="max-w-[60ch]">{project.summary}</p>
    </div>
  );

  const footer = (
    <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 font-mono text-[12px] text-dim">
      <span>{project.stack.join(" / ")}</span>
      {secondary.length > 0 && (
        <span className="relative z-10 flex gap-4">
          {secondary.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-soft underline-offset-4 hover:text-fg hover:underline">
              {l.label} ↗
            </a>
          ))}
        </span>
      )}
    </div>
  );

  return (
    <article
      data-spotlight
      className={`crosshair group reveal relative flex flex-col gap-3.5 border-r border-b border-line p-(--pad) [--pad:22px] md:[--pad:28px] ${
        wide ? "col-span-6" : "col-span-6 md:col-span-3"
      }`}
    >
      <span aria-hidden className="spotlight pointer-events-none absolute inset-0" />
      {split ? (
        <div className="grid items-center gap-8 md:grid-cols-[1fr_1.35fr]">
          <div className="flex flex-col gap-3.5">
            {text}
            {footer}
          </div>
          <ScreenshotFrame image={project.image!} sizes="(min-width: 860px) 640px, 100vw" preload={preloadImage} />
        </div>
      ) : (
        <>
          {text}
          {project.image && <ScreenshotFrame image={project.image} sizes="(min-width: 860px) 560px, 100vw" />}
          {footer}
        </>
      )}
      {project.stats && (
        <div className="mt-1.5">
          <StatRow stats={project.stats} />
        </div>
      )}
    </article>
  );
}

/** Gapless 6-column grid. First and last cards span the full row. */
export function Bento({ projects, preloadFirst }: { projects: Project[]; preloadFirst?: boolean }) {
  return (
    <SpotlightGrid className="grid grid-cols-6 border-t border-l border-line">
      {projects.map((p, i) => (
        <BentoCard key={p.slug} project={p} index={i} wide={i === 0 || i === projects.length - 1} preloadImage={preloadFirst && i === 0} />
      ))}
    </SpotlightGrid>
  );
}
