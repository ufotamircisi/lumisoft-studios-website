import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MidchainStoreBadges from "@/components/MidchainStoreBadges";
import MidchainStoreRedirect from "@/components/MidchainStoreRedirect";
import { MIDCHAIN_RELEASE_STATUS, REDIRECT_INLINE_SCRIPT } from "@/lib/midchainRelease";
import { newProductPath, type ProductLocale } from "@/lib/newProductMetadata";

export default function MidchainDownloadPage({ lang }: { lang: ProductLocale }) {
  const tr = lang === "tr";
  return (
    <>
      <Header />
      <main id="main-content" className="new-product-page midchain-page">
        <section className="midchain-download">
          <div className="midchain-download-card">
            <Image src="/media/midchain/icon.webp" width={104} height={104} alt="" preload />
            <p className="studio-kicker">{MIDCHAIN_RELEASE_STATUS[lang]}</p>
            <h1>MIDCHAIN: Ocean Survival</h1>
            <p>{tr ? "MIDCHAIN’i App Store veya Google Play’den indir." : "Download MIDCHAIN from the App Store or Google Play."}</p>
            <MidchainStoreBadges lang={lang} />
            <Link className="studio-text-link" href={newProductPath("midchain", lang)}>
              {tr ? "MIDCHAIN’i keşfet" : "Explore MIDCHAIN"}
            </Link>
          </div>
        </section>
        <script id="midchain-store-redirect" dangerouslySetInnerHTML={{ __html: REDIRECT_INLINE_SCRIPT }} />
        <MidchainStoreRedirect />
      </main>
      <Footer lang={lang} />
    </>
  );
}
