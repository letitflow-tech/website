// The guide pages written by tools/build_guides.py: each one is indexable, linked both ways between
// its languages, quotes its studies, and keeps to the site's writing rules (no semicolon in the text).
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const site = new URL('../Website/', import.meta.url);
const read = (p) => readFileSync(new URL(p, site), 'utf8');
const sitemap = read('sitemap.xml');
const llms = read('llms.txt');
const pages = [];
for (const dir of ['guides/', 'fr/guides/', 'de/guides/', 'es/guides/', 'it/guides/', 'ro/guides/']) {
  if (!existsSync(new URL(dir, site))) continue;
  pages.push(dir);
  for (const slug of readdirSync(new URL(dir, site))) if (existsSync(new URL(`${dir}${slug}/index.html`, site))) pages.push(`${dir}${slug}/`);
}
assert.ok(pages.filter(p => /^(fr\/)?guides\/$/.test(p) || /^(fr\/)?guides\/[^/]+\/$/.test(p)).length === 14, 'two indexes and six guides in English and French');

const text = (html) => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<head>[\s\S]*?<\/head>/, '')
  .replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');
for (const p of pages) {
  const html = read(p + 'index.html');
  const url = 'https://letitflow.tech/' + p;
  assert.ok(html.includes(`<link rel="canonical" href="${url}"/>`), p + ' canonical');
  const lang = p.startsWith('guides/') ? 'en' : p.slice(0, 2);
  assert.ok(html.includes(`<html lang="${lang}">`), p + ' lang');
  const alts = [...html.matchAll(/hreflang="(en|fr|de|es|it|ro)" href="([^"]+)"/g)].map(m => m[2]);
  assert.ok(alts.length >= 2, p + ' hreflang to its other languages');
  assert.ok(alts.includes(url), p + ' hreflang names itself');
  for (const other of alts) assert.ok(read(other.replace('https://letitflow.tech/', '') + 'index.html').includes(`href="${url}"`), p + ' hreflang both ways');
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  assert.ok(sitemap.includes(`<loc>${url}</loc>`), p + ' in the sitemap');
  assert.ok(!text(html).includes(';'), p + ' no semicolon in the text');
  const md = read(p + 'index.md');
  assert.ok(md.includes(`\nurl: ${url}\n`) && /\n# \S/.test(md) && !md.includes('<'), p + ' Markdown version');
  if (p.split('/').filter(Boolean).length > (lang === 'en' ? 1 : 2)) {   // a guide, not an index
    const studies = [...html.matchAll(/<ol class="guide-sources">([\s\S]*?)<\/ol>/g)][0][1];
    assert.ok((studies.match(/<li[ >]/g) || []).length >= 3, p + ' quotes at least three studies');
    assert.ok(/"@type": "FAQPage"/.test(html) && /"@type": "Article"/.test(html), p + ' FAQ and Article data');
    assert.ok(llms.includes(`(${url})`), p + ' listed in llms.txt');
  }
}
console.log(`guides: ${pages.length} pages ok`);
