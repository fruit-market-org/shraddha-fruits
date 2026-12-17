import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import { GALLERY } from "@/constants/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of fresh fruit handled by Shraddha Fruits at New Fruit Market, Ahmedabad.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="From our market">
        <p>Real photos of the guavas, sitafal, pomegranates, mangoes, grapes and ber we supply.</p>
      </PageHero>
      <section className="section">
        <div className="container">
          <Gallery images={GALLERY} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
