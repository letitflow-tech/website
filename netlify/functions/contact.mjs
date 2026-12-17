// POST /api/contact: the contact form of letitflow.tech. The path of a message is described in netlify/lib/contact-core.mjs.
// Environment variables in Netlify: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, and for the summary mail MS_TENANT_ID, MS_CLIENT_ID,
// MS_CLIENT_SECRET, MAIL_FROM (noreply@letitflow.tech), REPLY_TO (support@letitflow.tech: replies go there, and checked messages are copied there).
import { Resolver } from 'node:dns/promises';
import { handleContact } from '../lib/contact-core.mjs';
import { contactStore } from '../lib/store.mjs';

const reply = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export default async (req, context) => {
  if (req.method !== 'POST') return reply({ ok: false, error: 'method' }, 405);
  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(req.url).host) return reply({ ok: false, error: 'origin' }, 403);
  let data;
  try { data = await req.json(); } catch { return reply({ ok: false, error: 'body' }, 400); }
  if (!data || typeof data !== 'object') return reply({ ok: false, error: 'body' }, 400);
  const [status, body] = await handleContact(data, {
    env: process.env, fetch, dns: new Resolver({ timeout: 2500, tries: 2 }),
    store: contactStore(context?.deploy?.context), ip: context?.ip,
  });
  return reply(body, status);
};

export const config = {
  path: '/api/contact',
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
