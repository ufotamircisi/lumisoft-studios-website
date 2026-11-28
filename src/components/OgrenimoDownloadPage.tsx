import Image from "next/image";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import NewProductLinks from "./NewProductLinks";
import OgrenimoStoreLinks from "./OgrenimoStoreLinks";
import OgrenimoStoreRedirect from "./OgrenimoStoreRedirect";
import { REDIRECT_INLINE_SCRIPT } from "@/lib/ogrenimoDownload";
import { newProductPath } from "@/lib/newProductMetadata";

export default function OgrenimoDownloadPage({ lang = "en" }: { lang?: "en" | "tr" }) {
  const tr = lang === "tr", name = tr ? "Öğrenimo" : "Wondermio";
  return <><Header /><main id="main-content" className="new-product-page wandermio-page">
    <section className="learning-download-page"><div className="learning-download-card">
      <Image src="/media/wandermio/icon.webp" width={104} height={104} alt={name} preload />
      <p className="learning-platforms">iOS &amp; Android</p><h1>{name}</h1>
      <p>{tr ? "Harfler, hikâyeler, sayılar ve öğrenme oyunları. Öğrenimo’yu cihazına indir." : "Letters, stories, numbers and learning games. Download Wondermio, called Öğrenimo in Turkish."}</p>
      <OgrenimoStoreLinks lang={lang} smart={false} />
      <p className="learning-download-help">{tr ? "Mağaza açılmazsa yukarıdaki seçeneklerden birini kullanabilirsin." : "If the store does not open automatically, choose one of the options above."}</p>
      <Link className="learning-smart-link" href={newProductPath("wandermio", lang)}>{tr ? "Öğrenimo’yu keşfet" : "Explore Wondermio"}</Link>
      <NewProductLinks product="wandermio" lang={lang} />
    </div></section>
    <script id="ogrenimo-store-redirect" dangerouslySetInnerHTML={{ __html: REDIRECT_INLINE_SCRIPT }} />
    <OgrenimoStoreRedirect />
  </main><Footer lang={lang} /></>;
}
