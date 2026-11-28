import type { Metadata } from "next";
import OgrenimoDownloadPage from "@/components/OgrenimoDownloadPage";

export const metadata: Metadata = {
  title: "Öğrenimo’yu indir",
  description: "Öğrenimo’yu iOS ve Android için indir. App Store veya Google Play’i seç ya da telefonunda uygun mağazayı otomatik aç.",
  alternates: { canonical: "https://www.lumisoftstudios.com/tr/ogrenimo/download/", languages: { en: "https://www.lumisoftstudios.com/ogrenimo/download/", tr: "https://www.lumisoftstudios.com/tr/ogrenimo/download/" } },
  openGraph: { title: "Öğrenimo’yu indir", description: "2–12 yaş için öğrenme oyunları. iOS ve Android’de yayında.", url: "https://www.lumisoftstudios.com/tr/ogrenimo/download/", locale: "tr_TR", images: [{ url: "/media/wandermio/icon.webp", width: 256, height: 256, alt: "Öğrenimo" }] },
};
export default function Page() { return <OgrenimoDownloadPage lang="tr" />; }
