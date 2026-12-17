import type { ReactNode } from "react";

type Props = { eyebrow: string; title: string; children?: ReactNode };

export default function PageHero({ eyebrow, title, children }: Props) {
  return (
    <section className="page-hero">
      <div className="container page-hero__inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-hero__title">{title}</h1>
        {children && <div className="page-hero__text">{children}</div>}
      </div>
    </section>
  );
}
