export function SkillTable({ groups }: { groups: { group: string; items: string[] }[] }) {
  return (
    <dl className="border-t border-line">
      {groups.map((g) => (
        <div key={g.group} className="reveal grid gap-1.5 border-b border-line py-4 md:grid-cols-[200px_1fr] md:gap-8">
          <dt className="font-mono text-[12px] text-dim">{g.group}</dt>
          <dd className="text-soft">{g.items.join(" / ")}</dd>
        </div>
      ))}
    </dl>
  );
}
