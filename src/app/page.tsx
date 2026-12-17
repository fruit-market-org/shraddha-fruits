import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { ArrowIcon, CheckIcon, PinIcon, ServiceGlyph, WhatsAppIcon } from "@/components/Icons";
import {
  ABOUT,
  BUSINESS,
  CONTACT,
  GALLERY,
  HIGHLIGHTS,
  HOME,
  PRODUCTS,
  SERVICES,
  YEARS_IN_BUSINESS,
  whatsappLink,
} from "@/constants/site";

export default function HomePage() {
  const featured = PRODUCTS.filter((p) => p.featured);
  const [heroMain, heroTop, heroBottom] = HOME.heroImages;

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">{HOME.heroEyebrow}</p>
            <h1 className="hero__title">{HOME.heroTitle}</h1>
            <p className="hero__text">{HOME.heroText}</p>
            <div className="hero__actions">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--lg">
                <WhatsAppIcon size={22} /> WhatsApp Us
              </a>
              <Link href="/products" className="btn btn--outline btn--lg">
                View Our Fruits <ArrowIcon />
              </Link>
            </div>
            <p className="hero__location">
              <PinIcon size={16} /> {CONTACT.address.line1}, {CONTACT.address.line2}, {CONTACT.address.city}
            </p>
          </div>

          <div className="hero__media" aria-hidden="false">
            <div className="hero__img hero__img--main">
              <Image src={heroMain.src} alt={heroMain.alt} fill priority sizes="(max-width: 900px) 60vw, 30vw" />
            </div>
            <div className="hero__img hero__img--top">
              <Image src={heroTop.src} alt={heroTop.alt} fill priority sizes="(max-width: 900px) 40vw, 20vw" />
            </div>
            <div className="hero__img hero__img--bottom">
              <Image src={heroBottom.src} alt={heroBottom.alt} fill sizes="(max-width: 900px) 40vw, 20vw" />
            </div>
            <div className="hero__badge">
              <span className="hero__badge-num">{BUSINESS.establishedYear}</span>
              <span className="hero__badge-label">Established</span>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights strip */}
      <section className="highlights" aria-label="Why buyers choose us">
        <div className="container highlights__grid">
          {HIGHLIGHTS.map((h) => (
            <div key={h.title} className="highlight">
              <span className="highlight__icon"><CheckIcon /></span>
              <div>
                <h3 className="highlight__title">{h.title}</h3>
                <p className="highlight__text">{h.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="framed-img">
              <Image src={ABOUT.image} alt={ABOUT.imageAlt} fill sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
            <div className="stat-card">
              <span className="stat-card__num">{YEARS_IN_BUSINESS}+</span>
              <span className="stat-card__label">years in wholesale fruit trading</span>
            </div>
          </div>
          <div className="split__copy">
            <SectionHeading eyebrow="About Us" title="A family name at New Fruit Market since 1996" align="left" />
            <p className="lead">{ABOUT.intro}</p>
            <p>{ABOUT.paragraphs[0]}</p>
            <p>{ABOUT.paragraphs[3]}</p>
            <Link href="/about" className="text-link">
              Read our story <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section section--tint">
        <div className="container">
          <SectionHeading eyebrow="Our Products" title="Fresh fruit for every season">
            A wide selection of fresh fruits and seasonal products, available in wholesale quantities.
          </SectionHeading>
          <div className="product-grid">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} showDescription={false} />
            ))}
          </div>
          <div className="center-actions">
            <Link href="/products" className="btn btn--outline">
              See all fruits <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Our Services" title="Built around wholesale buyers">
            From daily trading to bulk supply and delivery on request.
          </SectionHeading>
          <div className="service-grid">
            {SERVICES.map((s) => (
              <article key={s.title} className="service-card">
                <span className="service-card__icon"><ServiceGlyph name={s.icon} /></span>
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__text">{s.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="section section--tint">
        <div className="container">
          <SectionHeading eyebrow="From Our Market" title="Straight from the crates">
            Real photos of the fruit we handle every day.
          </SectionHeading>
          <div className="photo-strip">
            {GALLERY.slice(0, 4).map((g) => (
              <div key={g.src} className="photo-strip__item">
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 640px) 50vw, 25vw" />
              </div>
            ))}
          </div>
          <div className="center-actions">
            <Link href="/gallery" className="btn btn--outline">
              Open gallery <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
