export function StatusChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line-strong py-[5px] pr-3 pl-2.5 font-mono text-[12px] text-soft">
      <span aria-hidden className="pulse-ring size-[7px] rounded-full bg-ok" />
      {children}
    </span>
  );
}
