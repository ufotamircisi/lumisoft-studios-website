const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const base = 'https://www.lumisoftstudios.com';
const suffixes = ['', 'privacy/', 'terms/', 'support/'];
const read = route => fs.readFileSync(path.join('out', route, 'index.html'), 'utf8');
const rules = fs.readFileSync('out/_redirects', 'utf8').split(/\r?\n/)
  .filter(line => line.trim() && !line.trim().startsWith('#'))
  .map(line => line.trim().split(/\s+/));
assert.equal(rules.length, 8, 'Only the four legacy Wondermio routes, with and without trailing slash');
for (const suffix of suffixes) {
  const destination = '/wondermio/' + suffix;
  const legacy = '/wandermio/' + suffix;
  for (const source of [legacy, legacy.replace(/\/$/, '')]) {
    assert.deepEqual(rules.find(rule => rule[0] === source), [source, destination, '301'], 'Permanent redirect: ' + source);
  }
  assert(!rules.some(rule => rule[0] === destination), 'No redirect loop: ' + destination);
  const html = read(destination);
  assert(html.includes('rel="canonical" href="' + base + destination + '"'), 'Canonical: ' + destination);
  assert(html.includes('property="og:url" content="' + base + destination + '"'), 'OpenGraph URL: ' + destination);
  assert.equal(html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0], read(legacy).match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0], 'Existing page content is reused: ' + destination);
}
const sitemap = fs.readFileSync('out/sitemap.xml', 'utf8');
assert(!sitemap.includes(base + '/wandermio'), 'Legacy spelling excluded from sitemap');
for (const suffix of suffixes) assert(sitemap.includes('<loc>' + base + '/wondermio/' + suffix + '</loc>'), 'New sitemap URL');
function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? walk(path.join(directory, entry.name)) : [path.join(directory, entry.name)]);
}
for (const file of walk('out').filter(file => file.endsWith('.html'))) {
  const html = fs.readFileSync(file, 'utf8');
  assert(!/(?:href|content)="(?:https:\/\/www\.lumisoftstudios\.com)?\/wandermio(?:\/|")/.test(html), 'No old navigation or canonical links: ' + file);
}
const tr = read('/tr/ogrenimo/');
assert(tr.includes('rel="canonical" href="' + base + '/tr/ogrenimo/"'), 'Turkish canonical retained');
assert(tr.includes('hrefLang="en" href="' + base + '/wondermio/"'), 'Turkish English alternate corrected');
const product = read('/wondermio/');
assert(product.includes('"url":"' + base + '/wondermio/"'), 'Structured data URL corrected');
for (const route of ['/wondermio/', '/tr/ogrenimo/', '/ogrenimo/download/']) {
  const html = read(route);
  assert(html.includes('href="https://apps.apple.com/tr/app/id6828461134"'), 'App Store unchanged: ' + route);
  assert(html.includes('href="https://play.google.com/store/apps/details?id=com.lumisoft.ogrenimo&amp;hl=tr&amp;gl=TR"'), 'Google Play unchanged: ' + route);
}

async function verifyHttp(origin) {
  for (const suffix of suffixes) {
    const target = '/wondermio/' + suffix;
    for (const source of ['/wandermio/' + suffix, ('/wandermio/' + suffix).replace(/\/$/, '')]) {
      const response = await fetch(origin + source, { redirect: 'manual' });
      assert.equal(response.status, 301, source + ': HTTP 301');
      assert.equal(new URL(response.headers.get('location'), origin).pathname, target, source + ': exact destination');
    }
    const response = await fetch(origin + target, { redirect: 'manual' });
    assert.equal(response.status, 200, target + ': direct HTTP 200, without a loop');
    const html = await response.text();
    assert(html.includes('rel="canonical" href="' + base + target + '"'), target + ': HTTP canonical');
  }
  for (const route of ['/tr/ogrenimo/', '/ogrenimo/download/']) {
    const response = await fetch(origin + route, { redirect: 'manual' });
    assert.equal(response.status, 200, route + ': preserved HTTP 200');
    const html = await response.text();
    assert(html.includes('href="https://apps.apple.com/tr/app/id6828461134"') && html.includes('id=com.lumisoft.ogrenimo&amp;hl=tr&amp;gl=TR'), route + ': preserved stores');
  }
  console.log('PASS: HTTP 301 for all eight legacy URL variants; four direct 200 destinations; unchanged Turkish and smart-download pages: ' + origin);
}
const baseArg = process.argv.indexOf('--base-url');
if (baseArg >= 0) verifyHttp(process.argv[baseArg + 1]).catch(error => { console.error(error); process.exitCode = 1; });
console.log('PASS: Wondermio canonical routes, eight permanent redirects, reused product/legal content, sitemap, internal links, locale alternates, structured data and preserved store destinations.');
