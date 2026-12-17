# Shraddha Fruits — Website

Marketing website for **Shraddha Fruits**, Wholesale Fruit Merchant & Order Suppliers, New Fruit Market, Naroda Road, Ahmedabad (since 1996).

Built with **Next.js (App Router) + TypeScript**. Plain CSS, no UI framework.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start   # production
```

## Editing content

**All text, contacts, products, services and images live in [`src/constants/site.ts`](src/constants/site.ts).** Change them there and every page updates.

- Phone / WhatsApp number, email, address, Google Maps link → `CONTACT`
- Fruits on the Products page → `PRODUCTS` (set `image` to a file in `public/images/products/`; leave it `""` to show a styled name tile)
- Services → `SERVICES`
- Gallery photos → `GALLERY` (files in `public/images/gallery/`)

## Pages

Home · About · Products · Services · Gallery · Contact (WhatsApp button only, no form)

## Brand assets

- `src/components/Logo.tsx`: SVG logo used across the site
- `public/logo.svg`, `public/logo-mark.svg`: standalone logo files
- `src/app/icon.svg`, `src/app/favicon.ico`, `src/app/apple-icon.png`, `public/icon-*.png`: favicons and app icons
