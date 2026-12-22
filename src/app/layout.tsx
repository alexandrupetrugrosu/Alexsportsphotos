import type { Metadata } from "next";
import { ogImages, twitterImages } from "@/lib/og";
import { SiteHeader } from "@/components/site-header";
import { SiteMotion } from "@/components/site-motion";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";
import "./globals.css";

const title = "Handball-Fotograf in Augsburg | Bilder direkt nach Abpfiff";
const description = "Fotos von eurem Handballspiel: rund 130 bearbeitete Bilder, die meisten direkt nach Abpfiff online. Für Teams und Vereine in Bayern und Baden-Württemberg, ab 70 € pro Spiel.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Alexsportsphotos" },
  description,
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/icon-96.png", sizes: "96x96", type: "image/png" }], apple: "/apple-touch-icon.png" },
  openGraph: {
    type: "website", locale: "de_DE", siteName: site.name,
    title, description,
    images: ogImages,
  },
  twitter: { card: "summary_large_image", title, description, images: twitterImages },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <head><link rel="preload" href="/fonts/bigshoulders-800.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head>
      <body className="flex min-h-dvh flex-col">
        <a href="#inhalt" className="absolute -top-20 left-3 z-[100] bg-accent px-3.5 py-2.5 font-semibold text-court focus:top-3">Zum Inhalt springen</a>
        <SiteMotion />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
