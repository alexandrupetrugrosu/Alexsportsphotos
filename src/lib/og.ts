// Vorschaubild für WhatsApp, Instagram & Co. Next.js ersetzt openGraph/twitter einer Seite
// komplett statt sie mit dem Layout zu mischen, deshalb nutzt jede Seite diese Konstante.
//
// Absolute Adresse, damit WhatsApp & Co. das Bild auch von Unterseiten aus finden.
const ogUrl = "https://www.alexsportsphotos.de/img/og-collage.jpg";
export const ogImages = [{ url: ogUrl, width: 1200, height: 630, alt: "Collage mit Handballfotos von Alexsportsphotos" }];
export const twitterImages = [ogUrl];
