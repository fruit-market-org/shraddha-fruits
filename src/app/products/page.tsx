import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, PRODUCTS_NOTE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Wholesale apples, mangoes, bananas, grapes, guavas, sitafal and seasonal fruits from Shraddha Fruits, Ahmedabad.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero eyebrow="Our Products" title="Fresh fruit, in wholesale quantities">
        <p>Apples, mangoes, bananas, grapes, guavas, sitafal and many other seasonal fruits.</p>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="product-grid">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          <p className="note">{PRODUCTS_NOTE}</p>
        </div>
      </section>

      <CtaBand title="Looking for a specific fruit?" text="Tell us the fruit, grade and quantity you need. We'll confirm availability and rates on WhatsApp." />
    </>
  );
}
