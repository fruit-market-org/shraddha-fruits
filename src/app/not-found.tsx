import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container not-found__inner">
        <LogoMark size={72} />
        <h1 className="page-hero__title">Page not found</h1>
        <p>The page you&apos;re looking for has moved or doesn&apos;t exist.</p>
        <Link href="/" className="btn btn--primary">Back to home</Link>
      </div>
    </section>
  );
}
