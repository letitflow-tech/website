// An agent that asks for Markdown (Accept: text/markdown) gets the Markdown version of the page, written by
// tools/build_markdown.py next to each index.html. Browsers never ask for it and get the HTML page as usual.
const PAGES = ['/', '/fr/', '/de/', '/es/', '/it/', '/ro/'];

// quality of a media type in an Accept header (0 when absent); "text/*" and "*/*" count for text/html only
function quality(accept, type) {
  let best = 0;
  for (const part of accept.split(',')) {
    const [range, ...params] = part.trim().toLowerCase().split(';').map(s => s.trim());
    const ok = range === type || (type === 'text/html' && (range === 'text/*' || range === '*/*'));
    if (!ok) continue;
    const q = params.find(p => p.startsWith('q='));
    best = Math.max(best, q ? Number(q.slice(2)) || 0 : 1);
  }
  return best;
}

export default async (request, context) => {
  const accept = request.headers.get('accept') || '';
  const md = quality(accept, 'text/markdown');
  if (md === 0 || md < quality(accept, 'text/html')) return;   // nothing returned: Netlify serves the HTML page
  const url = new URL(request.url);
  const dir = url.pathname.replace(/index\.html$/, '');
  const res = await fetch(new URL(dir + 'index.md', url));
  if (!res.ok) return;
  return new Response(res.body, {
    status: 200,
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      'vary': 'Accept',
      'link': `<${new URL(dir, 'https://letitflow.tech/').href}>; rel="canonical"`,
      'access-control-allow-origin': '*',
      'x-content-type-options': 'nosniff',
    },
  });
};

// guide pages (tools/build_guides.py): a guide without a Markdown file falls back to its HTML page
const GUIDES = ['/guides/*', '/fr/guides/*', '/de/guides/*', '/es/guides/*', '/it/guides/*', '/ro/guides/*'];

export const config = { path: [...PAGES, ...PAGES.map(p => p + 'index.html'), ...GUIDES] };
