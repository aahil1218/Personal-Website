import type { Stat } from "@/lib/types";
import { CountUp } from "./motion/CountUp";

const cols: Record<number, string> = { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3" };

/** A strip of numbers that bleeds to the edges of its card (uses the card's --pad). */
export function StatRow({ stats }: { stats: Stat[] }) {
  return (
    <dl className={`-mx-(--pad) grid border-t border-line ${cols[stats.length] ?? "grid-cols-3"}`}>
      {stats.map((s) => (
        <div key={s.caption} className="flex flex-col-reverse border-r border-line px-(--pad) pt-[18px] pb-1 last:border-r-0">
          <dt className="mt-1.5 font-mono text-[11.5px] leading-snug text-dim">{s.caption}</dt>
          <dd className="tabular text-[24px] font-medium tracking-[-0.03em] text-fg md:text-[28px]">
            <CountUp value={s.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
