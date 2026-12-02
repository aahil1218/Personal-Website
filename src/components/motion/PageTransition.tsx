import { ViewTransition } from "react";

/**
 * Wraps a page's content so route changes fade and slide it (see `.page` in globals.css).
 * It has to live in each page, not the layout: layouts persist across navigations,
 * so their enter/exit animations never fire.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
