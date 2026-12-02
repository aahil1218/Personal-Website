import Link from "next/link";

type Props = {
  title: string;
  id?: string;
  /** Mono text on the right, e.g. "04 projects". */
  meta?: string;
  /** Optional link on the right instead of meta. */
  link?: { label: string; href: string };
};

export function SectionHeader({ title, id, meta, link }: Props) {
  return (
    <div className="reveal flex items-baseline justify-between border-t border-line py-[18px]">
      <h2 id={id} className="text-[15px] font-medium text-fg">
        {title}
      </h2>
      {link ? (
        <Link href={link.href} className="font-mono text-[12px] text-dim transition-colors hover:text-fg">
          {link.label} <span aria-hidden>→</span>
        </Link>
      ) : (
        meta && <span className="font-mono text-[12px] text-dim">{meta}</span>
      )}
    </div>
  );
}
