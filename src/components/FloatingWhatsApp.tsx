import { WhatsAppIcon } from "./Icons";
import { whatsappLink } from "@/constants/site";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="fab-whatsapp"
      aria-label="Chat with Shraddha Fruits on WhatsApp"
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
