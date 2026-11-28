# MIDCHAIN ve Öğrenimo / Wondermio yayına hazırlık kaydı

28 Kasım 2026, Europe/Istanbul.

## Değişiklikler

- Mevcut Games ve Apps featured yerleşimleri, dark studio shell, yazı sistemi, header/footer ve diğer ürünlerin içeriği korundu. MIDCHAIN Games, Öğrenimo/Wondermio Apps alanında öne çıkmaya devam ediyor.
- Öğrenimo/Wondermio katalogda, featured alanda, ürün sayfasında, SEO açıklamalarında, structured data ve destek/koşul metinlerinde yayınlanmış uygulama olarak gösteriliyor.
- Ürün hero ve kapanış alanına birbirinden ayrı App Store ve Google Play butonları, `/ogrenimo/download` smart bağlantısı eklendi. Tam mağaza URL'leri kullanıcının verdiği değerlerle korundu; iki adres HTTP 200 ile doğrulandı.
- Smart download Android telefon/tabletleri Google Play'e; iPhone/iPad ve masaüstü görünümündeki dokunmatik iPad'i App Store'a yönlendiriyor. Desktop/bilinmeyen cihaz iki mağaza butonu ve gerçek ikon içeren sayfada kalıyor. JavaScript kapalıyken de butonlar kullanılabilir. React yüklenmeden çalışan script ve site içi geçişi karşılayan effect aynı cihaz algılamasını kullanıyor; aynı ziyaret için yinelenen yönlendirme engelleniyor.
- İngilizce fallback `/ogrenimo/download/`, Türkçe fallback `/tr/ogrenimo/download/`. Ortak paylaşım bağlantısı istenen `/ogrenimo/download`. Mevcut `/wandermio/` ürün ve legal URL'leri uyumluluk için korundu; görünen marka adı yalnız Wondermio veya Öğrenimo. Yeni download sayfaları dil seçicisine ve sitemap'e eklendi.
- MIDCHAIN'in gerçek oyun HUD'sini gösteren avlanma ve saklanma görüntüleri iki dilde eklendi. Her biri 1200×675, WebP quality 84, yaklaşık 19–41 KB. Kaynaklar `F:/Projeler/below/art/store/source_final/{01_hunt,02_hide}_aphone_{tr,en}.jpg`. Bunlar gerçek oyun motoruyla yakalanmış sahnelerdir; kesintisiz oyuncu kaydı olarak sunulmuyor.
- MIDCHAIN hero, tür ve bölge görselleri ile final ikonu; Öğrenimo gerçek ikonu, iki dilde dünya/harf/etkinlik ekranları korundu. Kaynak geçmişi `docs/media-sources.json` ve `docs/product-content-sources.md` içinde. Hiçbir ikon değiştirilmedi; stock veya üretilmiş görsel eklenmedi.
- Öğrenimo gizlilik metnindeki eski test reklamı paragrafı uygulama reposunun `docs/store/PRIVACY_PUBLICATION_2026-11-15.md` belgesindeki TR/EN metinlerle birebir değiştirildi. Gerçek AdMob birimleri kullanıldığı, test kanalı ile test cihazının aynı olmadığı ve reklam bulunmasının Google uygunluğuna bağlı olduğu doğru temsil ediliyor. Kaynak `src/config/ads.ts` ile karşılaştırıldı. RevenueCat, ML Kit, yerel çocuk verisi ve silme sınırları korundu. Terms ve Support'taki eski yayın/test durumu da eşitlendi. Yeni fiyat veya abonelik şartı eklenmedi.
- Privacy/Terms/Support yolları, karşılıklı dil bağlantıları, canonical/OpenGraph ve SoftwareApplication bilgileri doğrulandı. MIDCHAIN'e mağaza veya indirme bağlantısı eklenmedi.

## Doğrulamalar

- PASS: `npm.cmd run lint` (PowerShell ortamında npm.ps1 engellendiği için aynı npm komutunun .cmd girişi kullanıldı; sistem politikası değiştirilmedi).
- PASS: `npm.cmd run build:cloudflare`, Next.js üretim derlemesi ve TypeScript dahil. 67 HTML sayfasının link/anchor/headings/main/language kontrolleri; mevcut Jelly Chain Rush ve Roto Blocks indirme regresyonları; 16 yeni ürün/legal sayfası ve privacy sözleşmesi geçti.
- PASS: `npm.cmd run verify:contracts`: 46 public URL, 53 korunan dosya, eski indirme akışları ve 16 mevcut ürün mağaza CTA'sı. Baseline hash listesi değiştirilmedi; yalnız açıkça izin verilen yeni katalog bilgisi ve iki sitemap satırı hash karşılaştırmasından önce geri alınır.
- PASS: `scripts/verify-ogrenimo-download-route.cjs`, Cloudflare build zincirine de eklendi. 10 cihaz sınıfı; ortak algılayıcı ve her iki derlenmiş HTML'deki gerçek inline script; birebir URL, çift yönlendirme koruması, ikon, dil, iki ayrı buton, JavaScript'siz ve engellenen yönlendirme fallback'i.
- PASS: Gerçek tarayıcıda doğrudan URL ve site içi navigasyon: Android telefon/tablet, iPhone, masaüstü UA'lı iPad ve desktop için 10 akış. Mağaza hedef istekleri yakalanıp birebir doğrulandı. JavaScript kapalı Android'de fallback ayrıca denendi.
- PASS: Ana sayfa EN/TR, MIDCHAIN EN/TR, Wondermio/Öğrenimo ürün sayfaları ve iki download sayfası × 320, 375, 390, 430, 768, 1024, 1280, 1366, 1440, 1920 = 80 tarayıcı kontrolü. HTTP 200, taşma yok, yüklenmiş bozuk görsel yok, yeni mağaza butonları en az 44 px. Konsol ve sayfa/hydration hata listeleri boş.
- PASS: Ürün, download ve legal alanlarında 9 EN/TR sayfa çifti için iki yönlü dil geçişi. Türkçe içerik mevcut sitenin `lang="tr"` kapsayıcısını kullanıyor.
- PASS: 390 ve 1440 genişliklerinde hero/fallback, ana sayfa featured alanları ve yeni MIDCHAIN oyun sahneleri ekran görüntüleri gözle incelendi. Yerel kanıtlar `artifacts/release-*.png`; bu klasör Git'e eklenmez.
- PASS: `git diff --check`.

## Sınırlar ve yayın takibi

- MIDCHAIN için 5–8 saniyelik gerçek gameplay video çekilmedi; kaliteli gerçek screenshot showcase kullanıldı. Yeni video indirme veya otomatik oynatma yükü eklenmedi. Görseller lazy load; ürün hero ekranları öncelikli yüklenir.
- Fiziksel telefon ve mağazadan uygulama kurulumu bu web görevinin parçası olarak denenmedi. Cihaz yönlendirmesi gerçek tarayıcıda UA/touch emülasyonuyla doğrulandı.
- Uygulama/oyun kaynak repoları, mağaza ürünleri, AdMob kimlikleri ve deployment mimarisi değiştirilmedi.
- Görev öncesinde bulunan `erseroloLumiAppsWebsite` kullanıcı dosyası değiştirilmedi ve commit'e alınmayacak.
- Commit/push sonrasında mevcut GitHub → Cloudflare Pages deployment sonucu ve canlı URL doğrulaması bu kayda eklenecek. Bu paragraf tek başına production yayını yapıldığı anlamına gelmez.
