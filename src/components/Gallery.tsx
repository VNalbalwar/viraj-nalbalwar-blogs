import type { ReactNode } from "react";

/**
 * A grid of <Figure>s for a set of related photos (slides from one talk, the exhibit hall). Put the
 * <Figure>s inside; each keeps its own alt, caption and credit. Used when one post has many pictures.
 */
export function Gallery({ children }: { children: ReactNode }) {
  return <div className="fig-gallery wide">{children}</div>;
}
