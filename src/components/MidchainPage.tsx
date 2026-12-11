import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MidchainBrowserLink from "@/components/MidchainBrowserLink";
import MidchainStoreBadges from "@/components/MidchainStoreBadges";
import { MIDCHAIN_DOWNLOAD_PATH, MIDCHAIN_RELEASE_STATUS } from "@/lib/midchainRelease";
import NewProductLinks from "@/components/NewProductLinks";
import RelatedProducts from "@/components/RelatedProducts";
import { newProductPath, SITE_URL, type ProductLocale } from "@/lib/newProductMetadata";

export default function MidchainPage({ lang = "en" }: { lang?: ProductLocale }) {
  const tr = lang === "tr";
  const species = tr ? ["Levrek", "Balon", "Kalamar", "Fener"] : ["Sea Bass", "Puffer", "Squid", "Anglerfish"];
  const zones = tr ? ["Resif", "Batık", "Mavi Boşluk", "Karanlık", "Abyss"] : ["Reef", "Wreck", "Open", "Dark", "Abyss"];
  const cycle = tr ? ["Doğ", "Avlan", "Saklan", "Büyü", "Göç et", "Olgunlaş", "Üre", "Sonraki nesil"] : ["Born", "Hunt", "Hide", "Grow", "Migrate", "Mature", "Reproduce", "Next generation"];
  const schema = { "@context": "https://schema.org", "@type": "VideoGame", name: "MIDCHAIN", alternateName: "MIDCHAIN: An Ocean Survival Game", description: tr ? "Besin zincirinin ortasında geçen bir okyanus hayatta kalma oyunu. App Store ve Google Play’de yayında." : "An ocean survival game set in the middle of the food chain, available on the App Store and Google Play.", url: SITE_URL + newProductPath("midchain",lang), image: SITE_URL + "/media/midchain/hero.webp", inLanguage: lang, genre: "Survival", author: { "@type": "Organization", name: "Lumisoft Studio" } };
  return <><Header /><main id="main-content" className="new-product-page midchain-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
    <section className="ocean-hero">
      <Image className="ocean-hero-image" src="/media/midchain/hero.webp" alt={tr ? "Büyük beyaz köpekbalığı, levrek ve sardalyalar: MIDCHAIN’in besin zinciri" : "A great white shark, sea bass and sardines in MIDCHAIN’s food chain"} width={1920} height={1080} preload sizes="100vw" />
      <div className="ocean-hero-copy studio-width">
        <Link className="studio-text-link" href={tr ? "/tr/#games" : "/#games"}>{tr ? "Oyunlarımız" : "Our games"}</Link>
        <div className="new-product-identity">
          <Image src="/media/midchain/icon.webp" width={56} height={56} alt="" />
          <span>{MIDCHAIN_RELEASE_STATUS[lang]}</span>
        </div>
        <h1>MIDCHAIN</h1>
        <p className="midchain-subtitle">An Ocean Survival Game</p>
        <p className="ocean-brand-line">{tr ? <>Aşağıda avlan.<br />Yukarıdan saklan.</> : <>Hunt below.<br />Hide from above.</>}</p>
        <MidchainStoreBadges lang={lang} />
        <div className="midchain-actions">
          <MidchainBrowserLink lang={lang} />
          <a className="studio-button secondary" href="#food-chain">{tr ? "Derinlere in" : "Go deeper"}<span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
    <section id="food-chain" className="new-product-section studio-width ocean-intro"><h2>{tr ? <>Avcısın.<br />Ama aynı zamanda avsın.</> : <>You are a predator.<br />You are also prey.</>}</h2><div><p>{tr ? "Küçük balıkların peşine düş. Üzerinden geçen gölgeyi fark et. MIDCHAIN’de besin zincirinin ortasındasın. Büyüdükçe yeni yollar açılır, ama okyanusun en büyük avcısı asla sen olmazsın." : "Chase the smaller fish. Notice the shadow passing overhead. In MIDCHAIN, you live in the middle of the food chain. Growing opens new paths, but you never become the ocean’s apex predator."}</p><p>{tr ? "Bir sonraki öğün ile bir sonraki tehlike aynı suda." : "Your next meal and your next threat share the same water."}</p></div></section>
    <section className="ocean-stories studio-width" aria-label={tr ? "Gerçek oyun görüntüleri" : "Gameplay images"}>
      {[
        ["hunt",tr ? "Avın peşinde." : "The chase is on.",tr ? "Resifte küçük canlıları avla. Her öğün, yaşamını sürdürmek için bir fırsat." : "Hunt smaller creatures through the reef. Every meal is another chance to survive."],
        ["hide",tr ? "Gözden kaybol." : "Stay out of sight.",tr ? "Batığın içinden süzülen avcıyı izle. Açıkta kalmakla sığınmak arasında karar ver." : "Watch the predator moving past the wreck. Decide when to cross open water and when to take cover."],
      ].map(([image,title,body])=><article className="ocean-story" key={image}><Image src={`/media/midchain/${image}-${lang}.webp`} width={1200} height={675} alt={tr ? `MIDCHAIN ${image === "hunt" ? "resifte avlanma" : "batıkta saklanma"} sahnesi` : `MIDCHAIN ${image === "hunt" ? "hunting in the reef" : "hiding inside a wreck"}`} sizes="(max-width: 760px) 100vw, 50vw" /><div><h2>{title}</h2><p>{body}</p></div></article>)}
    </section>
    <section className="new-product-section studio-width"><div className="new-section-heading"><h2>{tr ? "Dört farklı yaşam." : "Four lives to lead."}</h2><p>{tr ? "Aynı okyanus, farklı bir beden. Levrek, balon, kalamar veya fener balığı olarak hayatta kal." : "The same ocean, a different body. Survive as a sea bass, puffer, squid or anglerfish."}</p></div><div className="species-grid">{["levrek","balon","kalamar","fener"].map((key,i)=><figure key={key}><Image src={`/media/midchain/${key}.webp`} width={480} height={480} alt={species[i]} sizes="(max-width: 760px) 42vw, 22vw" /><figcaption>{species[i]}</figcaption></figure>)}</div></section>
    <section className="new-product-section ocean-zones"><div className="studio-width"><div className="new-section-heading"><h2>{tr ? "Işık azalır. Tehlike değişir." : "Less light. Different dangers."}</h2><p>{tr ? "Resiften Abyss’e uzanan beş bölge. Sığ sulardaki renkler, yerini batıklara, açık suya ve karanlığa bırakır." : "Five environments from the reef to the abyss. Shallow-water colour gives way to wrecks, open water and darkness."}</p></div><div className="zone-grid">{["reef","wreck","open","dark","abyss"].map((key,i)=><figure key={key}><Image src={`/media/midchain/${key}.webp`} width={480} height={853} alt={tr ? `MIDCHAIN ${zones[i]} bölgesi` : `MIDCHAIN ${zones[i]} environment`} sizes="(max-width: 760px) 40vw, 18vw" /><figcaption>{zones[i]}</figcaption></figure>)}</div></div></section>
    <section className="new-product-section studio-width life-section"><div><h2>{tr ? "Bir yaşam biter. Soyun sürer." : "One life ends. Your lineage continues."}</h2><p>{tr ? "Hayatta kalmak yalnız bugünü geçirmek değil. Beslen, büyü, yeni sulara göç et. Olgunluğa erişip ürediğinde hikâye bir sonraki nesle geçer." : "Survival is more than making it through today. Feed, grow and migrate to new waters. Reach maturity and reproduce, and the story passes to the next generation."}</p><ol className="life-cycle">{cycle.map(step=><li key={step}>{step}</li>)}</ol></div><Image src="/media/midchain/lifecycle.webp" width={1200} height={675} alt={tr ? "MIDCHAIN yaşam döngüsünün sonunda levrek sürüsü" : "Sea bass gathering at the end of MIDCHAIN’s life cycle"} sizes="(max-width: 760px) 90vw, 50vw" /></section>
    <section className="product-release studio-width">
      <div>
        <h2>{tr ? "MIDCHAIN’i indir" : "Download MIDCHAIN"}</h2>
        <MidchainStoreBadges lang={lang} />
        <a className="studio-text-link" href={MIDCHAIN_DOWNLOAD_PATH}>
          {tr ? "Cihazına uygun mağazayı aç" : "Open the right store for your device"}
        </a>
      </div>
      <NewProductLinks product="midchain" lang={lang} />
    </section>
    <RelatedProducts currentSlug="midchain" lang={lang} />
  </main><Footer lang={lang} /></>;
}
