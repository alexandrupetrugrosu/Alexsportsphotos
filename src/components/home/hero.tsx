import { ButtonLink } from "@/components/button-link";
import { CourtFull } from "@/components/court-full";
import { HeroStack } from "./hero-stack";

export function Hero() {
  return (
    <section className="motion-hero overflow-hidden bg-court text-paper">
      <div className="wrap flex flex-col desktop:grid desktop:grid-cols-[1.1fr_1fr] desktop:gap-10">
      <div className="relative flex items-center pt-[38px] pb-[34px] desktop:pt-16 desktop:pb-14">
        <CourtFull className="top-1/2 left-1/2 w-[104%] -translate-x-1/2 -translate-y-1/2 opacity-[.13] desktop:left-0 desktop:w-[112%] desktop:-translate-x-[8%] desktop:opacity-[.16]" />
        <div className="relative w-full">
          <hgroup>
            <h1 className="text-[clamp(3.1rem,10vw,5.6rem)] leading-[.98] tracking-[-.015em] desktop:text-[clamp(3.6rem,6.5vw,8rem)]">
              <span className="block">Euer Spiel.</span>{" "}
              <span className="block">Die Bilder noch</span>{" "}
              <span className="block">vor dem Duschen.</span>
            </h1>
          </hgroup>
          <p className="mt-[22px] max-w-[41ch] text-[1.05rem] leading-[1.55] text-[#d4d8e0] desktop:mt-7 desktop:text-[1.2rem]">Handballfotograf aus Augsburg. Vom Jugendspiel bis zur Jugendbundesliga – in Bayern und Baden‑Württemberg.</p>
          <div className="mt-[30px] flex flex-wrap gap-3.5">
            <ButtonLink href="/#kontakt">Spiel anfragen</ButtonLink>
            <ButtonLink href="/#bilder" variant="ghost" className="bg-court!">Impressionen ansehen</ButtonLink>
          </div>
          <ul className="m-0 list-none p-0 mt-7 flex flex-wrap gap-x-5 gap-y-3 border-t border-[#354159] pt-[22px] text-[.9rem] text-[#c7ced9] desktop:mt-[42px] desktop:gap-x-7 desktop:text-[.95rem]">
            <li>Ab <strong className="text-paper">70 €</strong> pro Spiel</li>
            <li>Rund <strong className="text-paper">130</strong> bearbeitete Bilder</li>
          </ul>
        </div>
      </div>
      <HeroStack />
      </div>
    </section>
  );
}
