/** Top of an inner page: a two-tone title and an optional lede. */
export function PageHeader({ lead, rest, lede }: { lead: string; rest: string; lede?: string }) {
  return (
    <header className="pt-14 pb-16 md:pt-[88px] md:pb-24">
      <h1 className="headline max-w-[22ch]">
        <b>{lead}</b>
        {rest}
      </h1>
      {lede && (
        <p className="rise mt-6 max-w-[60ch] text-[16px] leading-relaxed" style={{ "--delay": "60ms" } as React.CSSProperties}>
          {lede}
        </p>
      )}
    </header>
  );
}
