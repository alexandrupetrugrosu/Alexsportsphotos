import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer relative shrink-0 bg-court py-7 text-[.95rem] text-paper/80">
      <div className="wrap flex flex-wrap justify-between gap-x-6 gap-y-3">
        <p className="m-0">© 2026 Alexsportsphotos. Alle Fotos sind urheberrechtlich geschützt.</p>
        <nav aria-label="Rechtliches" className="flex flex-wrap gap-x-5 [&_a]:py-2">
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <a href={site.instagram}>Instagram</a>
        </nav>
      </div>
    </footer>
  );
}
