import Image from "next/image";
import Link from "next/link";
import {relatedProducts,productName} from "@/lib/products";
import { MIDCHAIN_RELEASE_STATUS } from "@/lib/midchainRelease";
export default function RelatedProducts({currentSlug,lang="en"}:{currentSlug:string;lang?:"en"|"tr"}) {
 return <section className="related-section studio-width"><h2>{lang==="tr"?"Stüdyodan diğer ürünler.":"Also from our studio."}</h2><div className="related-list">{relatedProducts(currentSlug).map(p=><Link key={p.slug} href={p.href![lang]}><Image src={p.iconImage!} alt="" width={56} height={56} /><div><h3>{productName(p,lang)}</h3><p>{p.tagline[lang]}{p.slug === "midchain" && <> · {MIDCHAIN_RELEASE_STATUS[lang]}</>}</p></div><span aria-hidden="true">↗</span></Link>)}</div></section>;
}
