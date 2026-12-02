"use client";

/**
 * Tracks the pointer over the bento grid and writes its position into the hovered
 * card's --mx/--my, which the `.spotlight` gradient reads. One listener for all cards.
 */
export function SpotlightGrid({ className, children }: { className: string; children: React.ReactNode }) {
  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-spotlight]");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <div className={className} onPointerMove={onPointerMove}>
      {children}
    </div>
  );
}
