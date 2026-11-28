const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { APP_STORE_URL, GOOGLE_PLAY_URL, getStoreDestination, REDIRECT_FLAG, REDIRECT_INLINE_SCRIPT } = require('../src/lib/ogrenimoDeviceRedirect.cjs');

assert.equal(APP_STORE_URL, 'https://apps.apple.com/tr/app/id6828461134');
assert.equal(GOOGLE_PLAY_URL, 'https://play.google.com/store/apps/details?id=com.lumisoft.ogrenimo&hl=tr&gl=TR');
const cases = [
  ['Android phone', 'Mozilla/5.0 (Linux; Android 15; Pixel 9) Mobile', 5, GOOGLE_PLAY_URL],
  ['Android tablet', 'Mozilla/5.0 (Linux; Android 14; SM-X710)', 5, GOOGLE_PLAY_URL],
  ['iPhone', 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', 5, APP_STORE_URL],
  ['iPad', 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X)', 5, APP_STORE_URL],
  ['iPad desktop mode', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)', 5, APP_STORE_URL],
  ['iOS Chrome', 'Mozilla/5.0 CriOS/130.0', 5, APP_STORE_URL],
  ['Windows', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 0, null],
  ['Mac', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)', 0, null],
  ['Linux', 'Mozilla/5.0 (X11; Linux x86_64)', 0, null],
  ['Unknown', '', 0, null],
];
function checkRedirect(script, userAgent, maxTouchPoints, expected, label) {
  const calls = [];
  const window = { location: { replace: destination => calls.push(destination) } };
  const context = { navigator: { userAgent, maxTouchPoints }, window };
  vm.runInNewContext(script, context);
  vm.runInNewContext(script, context);
  assert.deepEqual(calls, expected ? [expected] : [], label + ': redirect and duplicate guard');
  assert.equal(Boolean(window[REDIRECT_FLAG]), Boolean(expected), label + ': state flag');
}
for (const [label, ua, touch, target] of cases) {
  assert.equal(getStoreDestination(ua, touch), target, label + ': shared detector');
  checkRedirect(REDIRECT_INLINE_SCRIPT, ua, touch, target, label);
}
for (const [route, name] of [['ogrenimo/download', 'Wondermio'], ['tr/ogrenimo/download', 'Öğrenimo']]) {
  const html = fs.readFileSync(path.join('out', route, 'index.html'), 'utf8');
  assert(html.includes('<h1>' + name + '</h1>'), route + ': localized product name');
  assert(html.includes('rel="canonical" href="https://www.lumisoftstudios.com/' + route + '/"'), route + ': canonical');
  assert(html.includes('src="/media/wandermio/icon.webp"'), route + ': real app icon');
  assert(html.includes('href="' + APP_STORE_URL + '"'), route + ': separate App Store link');
  assert(html.includes('href="' + GOOGLE_PLAY_URL.replaceAll('&', '&amp;') + '"'), route + ': separate Google Play link');
  assert(!/http-equiv=["']refresh/i.test(html), route + ': fallback must remain without JavaScript');
  const script = html.match(/<script id="ogrenimo-store-redirect">([\s\S]*?)<\/script>/)?.[1];
  assert(script, route + ': pre-hydration redirect missing');
  for (const [label, ua, touch, target] of cases) checkRedirect(script, ua, touch, target, route + ': ' + label);
  assert.doesNotThrow(() => vm.runInNewContext(script, { navigator: { userAgent: 'Android' }, window: { location: { replace() { throw Error('Navigation blocked'); } } } }), route + ': blocked store keeps fallback');
}
console.log('PASS: exact store URLs; 10 device cases in shared logic and both exported routes; duplicate guards, real icon, localized fallback, separate stores and blocked-navigation fallback.');
