import Link from "next/link";
import Logo from "./Logo";
import { PhoneIcon, PinIcon, WhatsAppIcon, MailIcon } from "./Icons";
import {
  BUSINESS,
  CONTACT,
  FULL_ADDRESS,
  NAV_LINKS,
  PRODUCTS,
  formatPhone,
  telLink,
  whatsappLink,
} from "@/constants/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p className="footer__tagline">{BUSINESS.tagline}</p>
          <p className="footer__slogan">{BUSINESS.slogan}</p>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--sm">
            <WhatsAppIcon size={18} /> WhatsApp Us
          </a>
        </div>

        <div>
          <h3 className="footer__title">Explore</h3>
          <ul className="footer__list">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Our Fruits</h3>
          <ul className="footer__list">
            {PRODUCTS.filter((p) => p.featured).map((p) => (
              <li key={p.slug}>
                <Link href={`/products#${p.slug}`}>{p.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/products">Seasonal fruits</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Get in Touch</h3>
          <ul className="footer__contact">
            {CONTACT.people.map((p) => (
              <li key={p.phone}>
                <PhoneIcon size={16} />
                <span>
                  <a href={telLink(p.phone)}>{formatPhone(p.phone)}</a>
                  <small>{p.name}</small>
                </span>
              </li>
            ))}
            <li>
              <MailIcon size={16} />
              <a href={`mailto:${CONTACT.email}`} className="break">{CONTACT.email}</a>
            </li>
            <li>
              <PinIcon size={16} />
              <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer">{FULL_ADDRESS}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {year} {BUSINESS.name}. All rights reserved.</p>
          <p>Wholesale fruit merchant since {BUSINESS.establishedYear} · Ahmedabad, Gujarat</p>
        </div>
      </div>
    </footer>
  );
}
