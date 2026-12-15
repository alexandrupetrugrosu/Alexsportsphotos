// Vorschaubild für WhatsApp, Instagram & Co. Next.js ersetzt openGraph/twitter einer Seite
// komplett statt sie mit dem Layout zu mischen, deshalb nutzt jede Seite diese Konstante.
//
// Absolute Adresse, weil www.alexsportsphotos.de noch auf Pixieset zeigt. Die workers.dev-Adresse
// bleibt auch nach dem Domain-Umzug erreichbar. Nach dem Umzug hier auf
// "https://www.alexsportsphotos.de/img/og-collage.jpg" umstellen.
const ogUrl = "https://alexsportsphotoswebsite.grosu-alexandru-2017.workers.dev/img/og-collage.jpg";
export const ogImages = [{ url: ogUrl, width: 1200, height: 630, alt: "Collage mit Handballfotos von Alexsportsphotos" }];
export const twitterImages = [ogUrl];
