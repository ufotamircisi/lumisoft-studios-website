import type { Metadata } from "next";
import OgrenimoDownloadPage from "@/components/OgrenimoDownloadPage";

export const metadata: Metadata = {
  title: "Download Wondermio",
  description: "Get Wondermio (Öğrenimo) for iOS and Android. Choose the App Store or Google Play, or open the right store automatically on your phone.",
  alternates: { canonical: "https://www.lumisoftstudios.com/ogrenimo/download/", languages: { en: "https://www.lumisoftstudios.com/ogrenimo/download/", tr: "https://www.lumisoftstudios.com/tr/ogrenimo/download/" } },
  openGraph: { title: "Download Wondermio", description: "Learning games for ages 2–12. Available on iOS and Android.", url: "https://www.lumisoftstudios.com/ogrenimo/download/", images: [{ url: "/media/wandermio/icon.webp", width: 256, height: 256, alt: "Wondermio" }] },
};
export default function Page() { return <OgrenimoDownloadPage />; }
