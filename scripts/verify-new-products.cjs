// Verify public product/locale contracts on the actual static export.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const vm = require('node:vm');
const { getStoreDestination } = require('../src/lib/midchainDeviceRedirect.cjs');
const base='https://www.lumisoftstudios.com';
const appStore = 'https://apps.apple.com/tr/app/id6826889871';
const googlePlay = 'https://play.google.com/store/apps/details?id=com.lumisoft.midchain';
const crazyGames = 'https://www.crazygames.com/game/midchain-ocean-survival';
const oldMidchainStatus = /in development|coming soon|closed[- ]test|public store (?:release|download) yet|geliştiriliyor|geliştirilmektedir|geliştirilmekte|kapalı test|yakında|henüz herkese açık/i;

function assertMidchainStores(html, route) {
  for (const url of [appStore, googlePlay]) {
    assert(html.includes(`href="${url}"`), 'MIDCHAIN store link missing ' + route + ': ' + url);
  }
}

function assertMidchainBrowserLink(html, lang, route) {
  const label = lang === 'tr' ? 'Tarayıcıda Oyna' : 'Play in Browser';
  const stage = lang === 'tr' ? 'Temel Lansman' : 'Basic Launch';
  const link = Array.from(html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g))
    .find(([, attributes, content]) => attributes.includes(`href="${crazyGames}"`) && content.startsWith(label));
  assert(link?.[1].includes('aria-describedby="midchain-browser-stage"'), 'MIDCHAIN browser button missing ' + route);
  assert(html.includes(`<small id="midchain-browser-stage">CrazyGames · ${stage}</small>`), 'MIDCHAIN browser launch stage missing ' + route);
  assert(!/full launch|tam lansman/i.test(html), 'Incorrect MIDCHAIN browser launch stage ' + route);
}
const configs=[['midchain','en','MIDCHAIN'],['tr/midchain','tr','MIDCHAIN'],['wondermio','en','Wondermio'],['tr/ogrenimo','tr','Öğrenimo']];
let checked=0;
for(const [route,lang,name] of configs){
 for(const suffix of ['',...(lang==='tr'?['gizlilik','kullanim-kosullari','destek']:['privacy','terms','support'])]){
  const full=route+(suffix?'/'+suffix:'');
  const html=fs.readFileSync(path.join('out',full,'index.html'),'utf8');
  assert(html.includes(`href="${base}/${full}/"`),'Canonical missing '+full);
  assert(html.match(/<title>([^<]+)<\/title>/)?.[1].includes(name),'Wrong title '+full);
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length,1,'One H1 '+full);
  assert(html.includes('hrefLang="tr"')||html.includes('hreflang="tr"'),'TR alternate missing '+full);
  assert(html.includes('hrefLang="en"')||html.includes('hreflang="en"'),'EN alternate missing '+full);
  assert(!html.includes('Wandermio'),'Old product name '+full);
  if(route.includes('wondermio') || route.includes('ogrenimo')) assert(!html.includes('Buddy'),'Internal mascot name leaked '+full);
  for(const match of html.matchAll(/(?:src|href)="(\/media\/[^"]+)"/g))assert(fs.existsSync(path.join('out',match[1])),'Missing image '+match[1]);
  if(suffix)assert(html.includes('mailto:support@lumisoftstudios.com'),'Contact missing '+full);
  else {
   assert(html.includes('application/ld+json'),'Structured data missing '+full);
   if (route.includes('midchain')) {
    assert(html.includes(lang === 'tr' ? '>Yayında<' : '>Available Now<'), 'MIDCHAIN release status missing ' + full);
    assert(html.includes('href="/midchain/download"'), 'MIDCHAIN smart link missing ' + full);
    assertMidchainStores(html, full);
    assertMidchainBrowserLink(html, lang, full);
   }
   else {
    const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]||'';
    assert(!/in development|coming soon|geliştiriliyor|yakında/i.test(main),'Outdated release status '+full);
    assert(main.includes('https://apps.apple.com/tr/app/id6828461134'),'App Store CTA missing '+full);
    assert(main.includes('id=com.lumisoft.ogrenimo&amp;hl=tr&amp;gl=TR'),'Google Play CTA missing '+full);
    assert(main.includes('href="/ogrenimo/download/"')||main.includes('href="/ogrenimo/download"'),'Smart link missing '+full);
   }
  }
  if (route.includes('midchain')) assert(!oldMidchainStatus.test(html), 'Outdated release status ' + full);
  checked++;
 }
}
for(const lang of ['en','tr']){
 const html=fs.readFileSync(path.join('out',lang==='tr'?'tr':'','index.html'),'utf8');
 const feature = html.match(/<article class="midchain-feature">([\s\S]*?)<\/article>/)?.[1];
 assert(feature?.includes(lang === 'tr' ? '>Yayında<' : '>Available Now<'), 'Homepage MIDCHAIN release status missing ' + lang);
 assertMidchainStores(feature, 'homepage ' + lang);
 assertMidchainBrowserLink(feature, lang, 'homepage ' + lang);
 for(const name of ['MIDCHAIN',lang==='tr'?'Öğrenimo':'Wondermio','Neon Siege','Jelly Chain Rush','Roto Blocks','LumiBaby'])assert(html.includes(name),'Homepage product missing '+name);
}
console.log(`PASS: ${checked} new product/legal pages, canonical URLs, locale alternates, headings, assets, release status and both homepage catalogs.`);


const mac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15';
const devices = [
  ['Android phone', 'Mozilla/5.0 (Linux; Android 14; Pixel) Mobile', 5, googlePlay],
  ['Android tablet', 'Mozilla/5.0 (Linux; Android 14; Tablet)', 5, googlePlay],
  ['iPhone', 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', 5, appStore],
  ['iPad', 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X)', 5, appStore],
  ['iPad in desktop mode', mac, 5, appStore],
  ['Mac', mac, 0, null],
  ['Windows touch laptop', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 5, null],
  ['Unknown', 'Unknown', 0, null],
  ['Missing user-agent', undefined, 0, null],
];

for (const route of ['midchain/download', 'tr/midchain/download']) {
  const html = fs.readFileSync(path.join('out', route, 'index.html'), 'utf8');
  const lang = route.startsWith('tr/') ? 'tr' : 'en';
  assert(html.includes(`lang="${lang}"`), 'Download locale missing ' + route);
  assert(html.includes(`rel="canonical" href="${base}/${route}/"`), 'Download canonical missing ' + route);
  assertMidchainStores(html, route);
  const script = html.match(/<script id="midchain-store-redirect">([\s\S]+?)<\/script>/)?.[1];
  assert(script, 'MIDCHAIN inline redirect missing ' + route);

  for (const [label, userAgent, maxTouchPoints, destination] of devices) {
    assert.equal(getStoreDestination(userAgent, maxTouchPoints), destination, label);
    const redirects = [];
    const ctx = {
      navigator: { userAgent, maxTouchPoints },
      window: { location: { replace: (url) => redirects.push(url) } },
    };
    vm.runInNewContext(script, ctx);
    vm.runInNewContext(script, ctx);
    assert.deepEqual(redirects, destination ? [destination] : [], `${route}: ${label}`);
  }
}

console.log(`PASS: MIDCHAIN store links and ${devices.length} device profiles on both static download pages.`);
