import type { Metadata } from "next";
import { ogImages, twitterImages } from "@/lib/og";
import { Statistics } from "@/components/home/statistics";
import { Hero } from "@/components/home/hero";
import { Services, Process, Gallery, About, Pricing, Experience, Faq, Contact } from "@/components/home/sections";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { images: ogImages, url: "/" }, twitter: { card: "summary_large_image", images: twitterImages } };

export default function LandingPage() {
  return (
    <main id="inhalt" className="flex-1">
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
