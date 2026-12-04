import Image from "next/image";
import { MIDCHAIN_STORES } from "@/lib/midchainRelease";
import type { ProductLocale } from "@/lib/newProductMetadata";

export default function MidchainStoreBadges({ lang }: { lang: ProductLocale }) {
  const tr = lang === "tr";
  return (
    <div className="midchain-store-badges" role="group" aria-label={tr ? "İndirme seçenekleri" : "Download options"}>
      <a href={MIDCHAIN_STORES.appStore}>
        <Image
          className="midchain-app-store-badge"
          src={`/media/midchain/app-store-${lang}.svg`}
          width={tr ? 151 : 120}
          height={40}
          alt={tr ? "App Store’dan indir" : "Download on the App Store"}
        />
      </a>
      <a href={MIDCHAIN_STORES.googlePlay}>
        <Image
          className="midchain-google-play-badge"
          src={`/media/midchain/google-play-${lang}.png`}
          width={646}
          height={250}
          alt={tr ? "Google Play’den indir" : "Get it on Google Play"}
        />
      </a>
    </div>
  );
}
