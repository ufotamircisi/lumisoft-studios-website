import Link from "next/link";
import { OGRENIMO_STORES } from "@/lib/ogrenimoDownload";

export default function OgrenimoStoreLinks({ lang = "en", smart = true }: { lang?: "en" | "tr"; smart?: boolean }) {
  const tr = lang === "tr";
  return <div className="learning-download-options">
    <div className="learning-store-buttons" aria-label={tr ? "İndirme seçenekleri" : "Download options"}>
      <a className="learning-store-button" href={OGRENIMO_STORES.appStore}>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.13.09-2.19 1.28-2.17 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.85M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" /></svg>
        <span><small>{tr ? "Şimdi indir" : "Download on the"}</small><strong>App Store</strong></span>
      </a>
      <a className="learning-store-button" href={OGRENIMO_STORES.googlePlay}>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M3 2.5v19l12-9.5L3 2.5Zm13.3 8.4L19 9.3 5.4 1.5l10.9 9.4Zm0 2.2L5.4 22.5 19 14.7l-2.7-1.6Zm1.4-1.1 2.8 1.6c1.2-.7 1.2-2.5 0-3.2L17.7 12Z" /></svg>
        <span><small>{tr ? "Şimdi edin" : "Get it on"}</small><strong>Google Play</strong></span>
      </a>
    </div>
    {smart && <Link className="learning-smart-link" href="/ogrenimo/download">{tr ? "Cihazına uygun mağazayı aç" : "Open the right store for your device"}</Link>}
  </div>;
}
