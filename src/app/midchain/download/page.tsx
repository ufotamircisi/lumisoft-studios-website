import MidchainDownloadPage from "@/components/MidchainDownloadPage";
import { newProductMetadata } from "@/lib/newProductMetadata";

export const metadata = newProductMetadata("midchain", "en", "download");

export default function Page() {
  return <MidchainDownloadPage lang="en" />;
}
