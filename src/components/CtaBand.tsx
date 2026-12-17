import { PhoneIcon, WhatsAppIcon } from "./Icons";
import { CONTACT, HOME, formatPhone, telLink, whatsappLink } from "@/constants/site";

export default function CtaBand({ title = HOME.ctaTitle, text = HOME.ctaText }: { title?: string; text?: string }) {
  const owner = CONTACT.people[0];
  return (
    <section className="section">
      <div className="container">
        <div className="cta-band">
          <div className="cta-band__copy">
            <h2 className="cta-band__title">{title}</h2>
            <p className="cta-band__text">{text}</p>
          </div>
          <div className="cta-band__actions">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--lg">
              <WhatsAppIcon size={22} /> WhatsApp Us
            </a>
            <a href={telLink(owner.phone)} className="btn btn--ghost-light btn--lg">
              <PhoneIcon size={18} /> {formatPhone(owner.phone)}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
