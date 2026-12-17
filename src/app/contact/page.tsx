import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { MailIcon, PhoneIcon, PinIcon, UserIcon, WhatsAppIcon } from "@/components/Icons";
import {
  BUSINESS,
  CONTACT,
  FULL_ADDRESS,
  formatPhone,
  mapsEmbedUrl,
  telLink,
  whatsappLink,
} from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `WhatsApp or call ${BUSINESS.name} at ${FULL_ADDRESS}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk fruit">
        <p>The quickest way to reach us is WhatsApp. Send your requirement and we&apos;ll get back to you.</p>
      </PageHero>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-main">
            <div className="whatsapp-card">
              <span className="whatsapp-card__icon"><WhatsAppIcon size={34} /></span>
              <h2 className="whatsapp-card__title">Chat with us on WhatsApp</h2>
              <p className="whatsapp-card__text">
                Share the fruit, quantity and delivery location. We&apos;ll reply with availability and rates.
              </p>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--lg">
                <WhatsAppIcon size={22} /> WhatsApp Us
              </a>
              <p className="whatsapp-card__number">{formatPhone(CONTACT.whatsappNumber)}</p>
            </div>

            <div className="contact-cards">
              {CONTACT.people.map((p) => (
                <div key={p.phone} className="contact-card">
                  <span className="contact-card__icon"><UserIcon /></span>
                  <div>
                    <p className="contact-card__label">{p.role}</p>
                    <p className="contact-card__value">{p.name}</p>
                    <a href={telLink(p.phone)} className="contact-card__link">
                      <PhoneIcon size={15} /> {formatPhone(p.phone)}
                      {p.whatsapp && <span className="tag">WhatsApp</span>}
                    </a>
                  </div>
                </div>
              ))}
              <div className="contact-card">
                <span className="contact-card__icon"><MailIcon /></span>
                <div>
                  <p className="contact-card__label">Email</p>
                  <a href={`mailto:${CONTACT.email}`} className="contact-card__value break">{CONTACT.email}</a>
                </div>
              </div>
              <div className="contact-card">
                <span className="contact-card__icon"><PinIcon /></span>
                <div>
                  <p className="contact-card__label">Address</p>
                  <address className="contact-card__value">
                    {CONTACT.address.line1}, {CONTACT.address.line2},<br />
                    {CONTACT.address.city} – {CONTACT.address.pincode}, {CONTACT.address.state}, {CONTACT.address.country}
                  </address>
                  <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="contact-card__link">
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="map-wrap">
            <iframe
              title={`Map showing ${BUSINESS.name}`}
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <p className="note">{CONTACT.visitNote}</p>
          </div>
        </div>
      </section>
    </>
  );
}
