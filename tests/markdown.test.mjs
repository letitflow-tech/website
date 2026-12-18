import assert from 'node:assert/strict';
const mod = await import(new URL("../netlify/edge-functions/markdown.js", import.meta.url).href);
const served = [];
globalThis.fetch = async (u) => { served.push(String(u)); return new Response('# md', { status: 200 }); };
const run = async (path, accept) => mod.default(new Request('https://letitflow.tech' + path, { headers: accept ? { accept } : {} }), {});
const chrome = 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8';
assert.equal(await run('/fr/', chrome), undefined, 'browser gets HTML');
assert.equal(await run('/fr/', ''), undefined, 'no Accept: HTML');
assert.equal(await run('/fr/', '*/*'), undefined, 'curl default: HTML');
let r = await run('/fr/', 'text/markdown'); assert.equal(r.headers.get('content-type'), 'text/markdown; charset=utf-8'); assert.equal(served.pop(), 'https://letitflow.tech/fr/index.md');
assert.equal(r.headers.get('link'), '<https://letitflow.tech/fr/>; rel="canonical"');
r = await run('/', 'text/markdown, text/html;q=0.9'); assert.ok(r); assert.equal(served.pop(), 'https://letitflow.tech/index.md');
assert.equal(await run('/', 'text/html, text/markdown;q=0.5'), undefined, 'HTML preferred');
r = await run('/de/index.html', 'text/markdown;q=1, */*;q=0.1'); assert.ok(r); assert.equal(served.pop(), 'https://letitflow.tech/de/index.md');
r = await run('/fr/guides/limite-sous-gingivale-scan-intra-oral/', 'text/markdown'); assert.ok(r); assert.equal(served.pop(), 'https://letitflow.tech/fr/guides/limite-sous-gingivale-scan-intra-oral/index.md');
assert.equal(r.headers.get('link'), '<https://letitflow.tech/fr/guides/limite-sous-gingivale-scan-intra-oral/>; rel="canonical"');
assert.deepEqual(mod.config.path.length, 18);   // 12 pages (with and without index.html) and the guides of six languages
console.log('edge function: 12 checks ok');

// the built files: one Markdown page per language, announced in the head of the HTML page
import { readFileSync } from 'node:fs';
for (const l of ['', 'fr/', 'de/', 'es/', 'it/', 'ro/']) {
  const md = readFileSync(new URL(`../Website/${l}index.md`, import.meta.url), 'utf8');
  const html = readFileSync(new URL(`../Website/${l}index.html`, import.meta.url), 'utf8');
  assert.ok(md.startsWith('---\ntitle: "') && md.includes(`\nurl: https://letitflow.tech/${l}\n`), l + ' front matter');
  assert.ok(/\n# \S/.test(md) && !md.includes('<'), l + ' title and no HTML left');
  assert.ok(html.includes(`<link rel="alternate" type="text/markdown" href="/${l}index.md"/>`), l + ' head link');
}
console.log('markdown pages: 6 languages ok');
