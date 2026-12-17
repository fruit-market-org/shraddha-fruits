import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { ServiceGlyph } from "@/components/Icons";
import { SERVICES } from "@/constants/site";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Wholesale fruit trading, bulk fruit supply, seasonal availability, custom supply enquiries and delivery on request across Ahmedabad.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Our Services" title="How we work with wholesale buyers">
        <p>Dependable supply, built on long-term relationships.</p>
      </PageHero>

      <section className="section">
        <div className="container service-list">
          {SERVICES.map((s, i) => (
            <article key={s.title} className="service-row">
              <span className="service-row__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="service-row__icon"><ServiceGlyph name={s.icon} size={30} /></span>
              <div>
                <h2 className="service-row__title">{s.title}</h2>
                <p className="service-row__text">{s.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
