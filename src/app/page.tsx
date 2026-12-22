import type { Metadata } from "next";
import { ogImages, twitterImages } from "@/lib/og";
import { site } from "@/lib/site";
import { Statistics } from "@/components/home/statistics";
import { Hero } from "@/components/home/hero";
import { Services, Process, Gallery, About, Pricing, Experience, Faq, Contact } from "@/components/home/sections";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { images: ogImages, url: "/" }, twitter: { card: "summary_large_image", images: twitterImages } };

// Für Google und KI-Suche: wer, was, wo, Preis.
const business = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: "Handballfotograf aus Augsburg für Teams und Vereine",
  url: site.url,
  image: ogImages[0].url,
  email: site.email,
  telephone: site.phone,
  priceRange: "ab 70 € pro Spiel",
  founder: { "@type": "Person", name: "Alexandru Grosu" },
  address: { "@type": "PostalAddress", streetAddress: "Offinger Straße 1", postalCode: "86156", addressLocality: "Augsburg", addressCountry: "DE" },
  areaServed: ["Bayern", "Baden-Württemberg"],
  sameAs: [site.instagram],
};

export default function LandingPage() {
  return (
    <main id="inhalt" className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      <Hero />
      <Services />
      <Gallery />
      <Statistics />
      <Experience />
      <Pricing />
      <Process />
      <About />
      <Faq />
      <Contact />
    </main>
  );
}
