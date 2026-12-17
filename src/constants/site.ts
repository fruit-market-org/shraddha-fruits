/**
 * ─────────────────────────────────────────────────────────────
 *  SHRADDHA FRUITS — SITE CONTENT
 *  Every piece of text, contact detail, product and image used on
 *  the website lives in this file. Edit here; the pages update.
 * ─────────────────────────────────────────────────────────────
 */

/* ---------- Business ---------- */

export const BUSINESS = {
  name: "Shraddha Fruits",
  shortName: "Shraddha",
  tagline: "Wholesale Fruit Merchant & Order Suppliers",
  slogan: "Your Trusted Wholesale Fruit Partner Since 1996.",
  establishedYear: 1996,
  siteUrl: "https://shraddhafruits.com",
  description:
    "Shraddha Fruits is a wholesale fruit merchant and order supplier at New Fruit Market, Naroda Road, Ahmedabad. Fresh apples, mangoes, bananas, grapes, guavas, sitafal and seasonal fruits in bulk since 1996.",
} as const;

/** Years in business, computed so it never goes stale. */
export const YEARS_IN_BUSINESS = new Date().getFullYear() - BUSINESS.establishedYear;

/* ---------- Contact ---------- */

export type Person = {
  name: string;
  role: string;
  phone: string; // 10-digit Indian mobile number
  whatsapp: boolean;
};

export const CONTACT = {
  countryCode: "91",
  people: [
    { name: "Rajesh T. Makhija", role: "Owner", phone: "9727156575", whatsapp: true },
    { name: "Darsh R. Makhija", role: "Second Contact", phone: "7359054482", whatsapp: false },
  ] satisfies Person[],
  /** Number used for every "WhatsApp us" button. */
  whatsappNumber: "9727156575",
  whatsappMessage:
    "Hello Shraddha Fruits, I would like to enquire about a wholesale fruit order.",
  email: "Rajeshvictor2030@gmail.com",
  address: {
    line1: "20, New Fruit Market",
    line2: "Naroda Road",
    city: "Ahmedabad",
    pincode: "380025",
    state: "Gujarat",
    country: "India",
  },
  mapsUrl: "https://maps.app.goo.gl/GRFUuw82mMrX1ver5",
  /** Used for the embedded map on the contact page (no API key needed). */
  mapsEmbedQuery: "New Fruit Market, Naroda Road, Ahmedabad 380025, Gujarat",
  visitNote: "Market timings can vary during festivals and peak season. Please call or WhatsApp before visiting.",
} as const;

export const FULL_ADDRESS = `${CONTACT.address.line1}, ${CONTACT.address.line2}, ${CONTACT.address.city} – ${CONTACT.address.pincode}, ${CONTACT.address.state}, ${CONTACT.address.country}`;

export const formatPhone = (phone: string) =>
  `+${CONTACT.countryCode} ${phone.slice(0, 5)} ${phone.slice(5)}`;

export const telLink = (phone: string) => `tel:+${CONTACT.countryCode}${phone}`;

export const whatsappLink = (message: string = CONTACT.whatsappMessage) =>
  `https://wa.me/${CONTACT.countryCode}${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  CONTACT.mapsEmbedQuery,
)}&output=embed`;

/* ---------- Navigation ---------- */

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

/* ---------- Products ---------- */

export type Product = {
  slug: string;
  name: string;
  localName?: string;
  season: string;
  description: string;
  /** Path in /public or full URL. Leave empty to show a styled name tile. */
  image: string;
  imageAlt: string;
  /** Fallback tile colours [background, text] used when there is no image. */
  accent?: [string, string];
  featured?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    slug: "apples",
    name: "Apples",
    localName: "Safarjan",
    season: "Year-round · peak Aug – Feb",
    description:
      "Crisp, juicy apples sourced from trusted growing regions, graded and packed for wholesale buyers.",
    image: "/images/products/apples.jpg",
    imageAlt: "Fresh red apples",
    featured: true,
  },
  {
    slug: "mangoes",
    name: "Mangoes",
    localName: "Keri",
    season: "Apr – Jul",
    description:
      "Popular Indian mango varieties at their seasonal best, supplied by the crate for traders and retailers.",
    image: "/images/gallery/mangoes-crate.jpg",
    imageAlt: "Ripe yellow mangoes",
    featured: true,
  },
  {
    slug: "bananas",
    name: "Bananas",
    localName: "Kela",
    season: "Year-round",
    description:
      "Consistent, year-round banana supply in the ripeness you need, ideal for regular bulk orders.",
    image: "", // add e.g. "/images/products/bananas.jpg"
    accent: ["#fbedc0", "#c99a1c"],
    imageAlt: "Bunch of ripe bananas",
    featured: true,
  },
  {
    slug: "grapes",
    name: "Grapes",
    localName: "Draksh",
    season: "Jan – Apr",
    description:
      "Green and black seedless grapes, freshly harvested and carefully packed to travel well.",
    image: "/images/gallery/black-grapes.jpg",
    imageAlt: "Bunches of green and black grapes",
    featured: true,
  },
  {
    slug: "guavas",
    name: "Guavas",
    localName: "Jamfal",
    season: "Aug – Mar",
    description:
      "Firm, fragrant white and pink guavas, foam-netted and boxed to arrive in perfect condition.",
    image: "/images/gallery/guava-box.jpg",
    imageAlt: "Fresh green guavas",
    featured: true,
  },
  {
    slug: "sitafal",
    name: "Sitafal",
    localName: "Custard Apple",
    season: "Sep – Dec",
    description:
      "Sweet, creamy custard apples handled gently and packed in crates straight from the season's harvest.",
    image: "/images/gallery/sitafal-crate.jpg",
    imageAlt: "Custard apples (sitafal)",
    featured: true,
  },
  {
    slug: "pomegranates",
    name: "Pomegranates",
    localName: "Dadam",
    season: "Year-round · peak Sep – Feb",
    description:
      "Deep red, well-coloured pomegranates, packed in protective layers for bulk dispatch.",
    image: "/images/gallery/pomegranate-tray.jpg",
    imageAlt: "Red pomegranates",
  },
  {
    slug: "ber",
    name: "Ber",
    localName: "Indian Jujube",
    season: "Dec – Mar",
    description:
      "Crunchy green ber, a winter favourite, available by the box during the season.",
    image: "/images/gallery/ber-boxes.jpg",
    imageAlt: "Green ber (Indian jujube)",
  },
  {
    slug: "dragon-fruit",
    name: "Dragon Fruit",
    localName: "Kamalam",
    season: "Jul – Nov",
    description:
      "Vibrant pink dragon fruit with white flesh, for buyers looking to add exotic fruit to their range.",
    image: "/images/products/dragon-fruit.jpg",
    imageAlt: "Pink dragon fruit cut in half",
  },
];

export const PRODUCTS_NOTE =
  "…and many other seasonal fruits. Availability changes with the season. WhatsApp us for today's stock and rates.";

/* ---------- Services ---------- */

export type ServiceIcon = "trade" | "truck" | "calendar" | "chat" | "delivery";

export type Service = {
  title: string;
  description: string;
  icon: ServiceIcon;
};

export const SERVICES: Service[] = [
  {
    title: "Wholesale Fruit Trading",
    description:
      "Daily wholesale trading at New Fruit Market, Naroda Road, with a wide selection of fresh fruit for traders, retailers and businesses.",
    icon: "trade",
  },
  {
    title: "Bulk Fruit Supply",
    description:
      "Crate and box quantities for shops, hotels, caterers, juice centres and events, sorted and packed for bulk handling.",
    icon: "truck",
  },
  {
    title: "Seasonal Fruit Availability",
    description:
      "From summer mangoes to winter sitafal and ber, we bring each season's best fruit to our buyers as it arrives.",
    icon: "calendar",
  },
  {
    title: "Customer-Specific Supply Enquiries",
    description:
      "Need a particular fruit, grade, size or quantity? Tell us your requirement and we will work to arrange it.",
    icon: "chat",
  },
  {
    title: "Delivery Arrangements on Request",
    description:
      "Delivery can be arranged on request, subject to location and agreement. We primarily serve all of Ahmedabad, and other locations can be considered.",
    icon: "delivery",
  },
];

/* ---------- Why choose us ---------- */

export const HIGHLIGHTS = [
  {
    title: `Trusted since ${BUSINESS.establishedYear}`,
    description: "Decades of experience in wholesale fruit trading in Ahmedabad.",
  },
  {
    title: "Wide Selection",
    description: "Apples, mangoes, bananas, grapes, guavas, sitafal and more.",
  },
  {
    title: "Dependable Service",
    description: "Consistent quality and supply that buyers can plan around.",
  },
  {
    title: "Long-Term Relationships",
    description: "We grow with our customers through fair dealing and satisfaction.",
  },
] as const;

/* ---------- About page ---------- */

export const ABOUT = {
  intro: `${BUSINESS.name} is an established wholesale fruit trading business located at New Fruit Market, Naroda Road, Ahmedabad, Gujarat.`,
  paragraphs: [
    `Since ${BUSINESS.establishedYear}, we have been engaged in wholesale fruit trading, serving customers with a wide selection of fresh fruits and seasonal products.`,
    "Our product range includes apples, mangoes, bananas, grapes, guavas, sitafal and many other seasonal fruits.",
    "We primarily serve wholesale customers throughout Ahmedabad. Supply to other locations can also be considered depending on customer requirements.",
    "Our business focuses on building long-term relationships with wholesale buyers through dependable service and customer satisfaction.",
  ],
  values: [
    {
      title: "Freshness",
      description: "Fruit is handled with care and moved quickly from arrival to dispatch.",
    },
    {
      title: "Reliability",
      description: "Buyers count on us for steady supply, season after season.",
    },
    {
      title: "Integrity",
      description: "Honest dealing and clear communication on every order.",
    },
  ],
  image: "/images/gallery/guava-leaves.jpg",
  imageAlt: "Guavas packed with leaves at Shraddha Fruits",
} as const;

/* ---------- Gallery (real photos from our market) ---------- */

export type GalleryImage = { src: string; alt: string; width: number; height: number };

export const GALLERY: GalleryImage[] = [
  { src: "/images/gallery/guava-box.jpg", alt: "A box of fresh guavas", width: 1600, height: 1200 },
  { src: "/images/gallery/black-grapes.jpg", alt: "A bunch of black grapes on the vine", width: 576, height: 1280 },
  { src: "/images/gallery/pomegranate-tray.jpg", alt: "Pomegranates packed with leaves", width: 676, height: 1290 },
  { src: "/images/gallery/sitafal-box.jpg", alt: "Custard apples packed in a box", width: 1280, height: 575 },
  { src: "/images/gallery/mangoes-crate.jpg", alt: "A crate of ripe mangoes", width: 1072, height: 1600 },
  { src: "/images/gallery/guava-leaves.jpg", alt: "Guavas in foam nets with leaves", width: 960, height: 1280 },
  { src: "/images/gallery/ber-boxes.jpg", alt: "Boxes of green ber", width: 1160, height: 1140 },
  { src: "/images/gallery/sitafal-crate.jpg", alt: "A crate of sitafal with leaves", width: 720, height: 1200 },
  { src: "/images/gallery/guava-stack.jpg", alt: "A stack of guavas", width: 960, height: 1280 },
  { src: "/images/gallery/pomegranate-boxes.jpg", alt: "Trays of red pomegranates", width: 640, height: 1090 },
  { src: "/images/gallery/sitafal-box-2.jpg", alt: "Sitafal arranged in a box", width: 1280, height: 575 },
  { src: "/images/gallery/pink-guava-cut.jpg", alt: "Pink guavas cut open in a box", width: 710, height: 1090 },
  { src: "/images/gallery/shraddha-fruits-basket.jpg", alt: "Shraddha Fruits basket of fresh fruit", width: 1448, height: 1086 },
];

/* ---------- Home page ---------- */

export const HOME = {
  heroEyebrow: `Wholesale fruit merchant · Since ${BUSINESS.establishedYear}`,
  heroTitle: "Fresh fruit, in bulk, from people you can trust.",
  heroText:
    "Shraddha Fruits supplies apples, mangoes, bananas, grapes, guavas, sitafal and seasonal fruits to wholesale buyers across Ahmedabad, straight from New Fruit Market, Naroda Road.",
  heroImages: [
    { src: "/images/gallery/pomegranate-tray.jpg", alt: "Pomegranates packed with leaves" },
    { src: "/images/gallery/guava-box.jpg", alt: "A box of fresh guavas" },
    { src: "/images/gallery/black-grapes.jpg", alt: "Black grapes on the vine" },
  ],
  ctaTitle: "Planning a bulk order?",
  ctaText:
    "Send us your fruit, quantity and location on WhatsApp. We'll reply with availability and rates.",
} as const;
