import type { ProductLocale } from "@/lib/newProductMetadata";

const CRAZYGAMES_URL = "https://www.crazygames.com/game/midchain-ocean-survival";

export default function MidchainBrowserLink({ lang }: { lang: ProductLocale }) {
  const tr = lang === "tr";
  return (
    <div className="midchain-browser-link">
      <a className="studio-button secondary" href={CRAZYGAMES_URL} aria-describedby="midchain-browser-stage">
        {tr ? "Tarayıcıda Oyna" : "Play in Browser"}<span aria-hidden="true">↗</span>
      </a>
      <small id="midchain-browser-stage">{tr ? "CrazyGames · Temel Lansman" : "CrazyGames · Basic Launch"}</small>
    </div>
  );
}
