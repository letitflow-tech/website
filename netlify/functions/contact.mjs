// Contact form of letitflow.tech: checks the message and passes it on to our Telegram chat.
// Needs two environment variables in Netlify: TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID.
const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
const reply = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export default async (req) => {
  if (req.method !== 'POST') return reply({ ok: false, error: 'method' }, 405);
  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(req.url).host) return reply({ ok: false, error: 'origin' }, 403);
  let data;
  try { data = await req.json(); } catch { return reply({ ok: false, error: 'body' }, 400); }
  if (data.website) return reply({ ok: true });            // hidden field filled in: a robot, drop it quietly
  const email = String(data.email || '').trim();
  const message = String(data.message || '').trim();
  if (email.length > 254 || !EMAIL.test(email)) return reply({ ok: false, error: 'email' }, 400);
  if (message.length < 2 || message.length > 3500) return reply({ ok: false, error: 'message' }, 400);
  // trimmed: a space or line break pasted with a value makes Telegram refuse the request
  const token = (process.env.TELEGRAM_BOT_TOKEN || '').trim(), chat = (process.env.TELEGRAM_CHAT_ID || '').trim();
  if (!token || !chat) return reply({ ok: false, error: 'setup' }, 503);
  const lang = String(data.lang || '').slice(0, 5), page = String(data.page || '').slice(0, 80);
  const text = `Message from letitflow.tech (${lang || '?'}, ${page || '/'})\nReply to: ${email}\n\n${message}`;
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true }),
  });
  if (!r.ok) {
    // Telegram says why it refused (wrong token, unknown chat, bot blocked): written to the function log, never the token
    const why = await r.json().catch(() => ({}));
    console.error('telegram refused', r.status, why.description || '');
    return reply({ ok: false, error: 'send' }, 502);
  }
  return reply({ ok: true });
};

export const config = {
  path: '/api/contact',
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
