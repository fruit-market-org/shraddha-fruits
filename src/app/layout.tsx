import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { BUSINESS, CONTACT, FULL_ADDRESS } from "@/constants/site";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: `${BUSINESS.name} | ${BUSINESS.tagline} in Ahmedabad`,
    template: `%s | ${BUSINESS.name}`,
  },
  description: BUSINESS.description,
  keywords: [
    "wholesale fruits Ahmedabad",
    "fruit merchant Ahmedabad",
    "New Fruit Market Naroda Road",
    "bulk fruit supplier",
    "Shraddha Fruits",
    "sitafal wholesale",
    "mango wholesale Ahmedabad",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} | ${BUSINESS.tagline}`,
    description: BUSINESS.description,
    images: [{ url: "/images/gallery/guava-box.jpg", width: 1600, height: 1200, alt: BUSINESS.name }],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFBF4",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WholesaleStore",
  name: BUSINESS.name,
  description: BUSINESS.description,
  foundingDate: String(BUSINESS.establishedYear),
  telephone: `+${CONTACT.countryCode}${CONTACT.people[0].phone}`,
  email: CONTACT.email,
  url: BUSINESS.siteUrl,
  hasMap: CONTACT.mapsUrl,
  founder: CONTACT.people[0].name,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${CONTACT.address.line1}, ${CONTACT.address.line2}`,
    addressLocality: CONTACT.address.city,
    postalCode: CONTACT.address.pincode,
    addressRegion: CONTACT.address.state,
    addressCountry: "IN",
  },
  areaServed: CONTACT.address.city,
  slogan: BUSINESS.slogan,
  image: `${BUSINESS.siteUrl}/images/gallery/guava-box.jpg`,
  disambiguatingDescription: FULL_ADDRESS,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
