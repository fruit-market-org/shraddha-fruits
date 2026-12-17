import type { ReactNode } from "react";

type Props = { eyebrow: string; title: string; children?: ReactNode; align?: "center" | "left" };

export default function SectionHeading({ eyebrow, title, children, align = "center" }: Props) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-heading__title">{title}</h2>
      {children && <p className="section-heading__text">{children}</p>}
    </div>
  );
}
