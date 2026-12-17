import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { LeafIcon, UserIcon } from "@/components/Icons";
import { ABOUT, BUSINESS, CONTACT, YEARS_IN_BUSINESS } from "@/constants/site";

export const metadata: Metadata = {
  title: "About Us",
  description: ABOUT.intro,
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={`Established ${BUSINESS.establishedYear}`} title="About Shraddha Fruits">
        <p>{BUSINESS.slogan}</p>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="framed-img">
              <Image src={ABOUT.image} alt={ABOUT.imageAlt} fill sizes="(max-width: 900px) 100vw, 45vw" priority />
            </div>
            <div className="stat-card">
              <span className="stat-card__num">{YEARS_IN_BUSINESS}+</span>
              <span className="stat-card__label">years of trust</span>
            </div>
          </div>
          <div className="split__copy">
            <SectionHeading eyebrow="Our Story" title={BUSINESS.tagline} align="left" />
            <p className="lead">{ABOUT.intro}</p>
            {ABOUT.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHeading eyebrow="What We Stand For" title="Our values" />
          <div className="value-grid">
            {ABOUT.values.map((v) => (
              <article key={v.title} className="value-card">
                <span className="value-card__icon"><LeafIcon size={22} /></span>
                <h3 className="value-card__title">{v.title}</h3>
                <p>{v.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="The People" title="Who you'll be dealing with" />
          <div className="people-grid">
            {CONTACT.people.map((p) => (
              <article key={p.name} className="person-card">
                <span className="person-card__avatar"><UserIcon size={28} /></span>
                <div>
                  <h3 className="person-card__name">{p.name}</h3>
                  <p className="person-card__role">{p.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
