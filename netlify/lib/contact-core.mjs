// Contact form of letitflow.tech, shared by the functions in netlify/functions.
// 1. The visitor's message is checked. With Zammad set up (ZAMMAD_URL, ZAMMAD_TOKEN) it becomes a ticket at once, and the
//    summary mailed to the visitor from MAIL_FROM (Microsoft Graph) gives the ticket number, with Zammad's ticket hook in the
//    subject so that the visitor's reply to support@ lands in the same ticket.
// 2. The message waits in Netlify Blobs. Ten minutes later a scheduled check looks for a non-delivery report in the MAIL_FROM
//    inbox: none means the address receives mail, so the message goes to our Telegram chat (and a note says so in the ticket).
//    A bounce drops it and closes its ticket.
// Until the Microsoft app is set up (MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET, MAIL_FROM), messages go straight to Telegram
// (and to Zammad when it is set up).
// REPLY_TO (optional): where the visitor's reply to the summary goes, when MAIL_FROM is a no-reply mailbox.
// ZAMMAD_GROUP (optional, default Users) and ZAMMAD_HOOK (optional, default Ticket#) follow the Zammad settings.
import { createHash, randomInt } from 'node:crypto';

export const WAIT_MS = 10 * 60 * 1000;          // a mailbox that does not exist bounces within minutes
export const DROP_MS = 48 * 60 * 60 * 1000;     // nothing waits longer than two days
export const BLIND_MS = 30 * 60 * 1000;        // inbox unreadable for this long: the message is passed on unchecked rather than lost
export const LIMITS = { address: 3, ip: 10, all: 200 };   // summaries per day: one address, one visitor, the whole site
export const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/;
const LANGS = ['en', 'fr', 'de', 'es', 'it', 'ro'];
const URLS = /\b(?:https?:\/\/|www\.)[^\s<>"]+/gi;
const QUOTE_MAX = 1500;

// The summary, in the language of the page the visitor wrote from. Links are taken out of the quoted message, so the form
// cannot be used to send links to someone else's address from ours.
const RECAP = {
  en: { subject: 'Your message to Let It Flow (ref. {ref})', link: '[link removed]',
    body: 'Hello,\n\nThank you for contacting us. Here is a summary of your message, and we will reply soon.\n\n{quote}\n\nThe Let It Flow team\nhttps://letitflow.tech\n\nYou are receiving this email because this address was entered in the contact form on letitflow.tech. If that was not you, you can ignore it.' },
  fr: { subject: 'Votre message à Let It Flow (réf. {ref})', link: '[lien retiré]',
    body: 'Bonjour,\n\nMerci de nous avoir contactés. Voici un récapitulatif de votre message, nous vous répondrons prochainement.\n\n{quote}\n\nL’équipe Let It Flow\nhttps://letitflow.tech\n\nVous recevez cet e-mail parce que cette adresse a été saisie dans le formulaire de contact de letitflow.tech. Si ce n’est pas vous, vous pouvez l’ignorer.' },
  de: { subject: 'Ihre Nachricht an Let It Flow (Ref. {ref})', link: '[Link entfernt]',
    body: 'Guten Tag,\n\nvielen Dank für Ihre Nachricht. Hier ist eine Zusammenfassung, wir antworten Ihnen in Kürze.\n\n{quote}\n\nIhr Let It Flow Team\nhttps://letitflow.tech\n\nSie erhalten diese E-Mail, weil diese Adresse im Kontaktformular auf letitflow.tech angegeben wurde. Falls Sie das nicht waren, können Sie sie ignorieren.' },
  es: { subject: 'Su mensaje a Let It Flow (ref. {ref})', link: '[enlace eliminado]',
    body: 'Hola:\n\nGracias por ponerse en contacto con nosotros. Aquí tiene un resumen de su mensaje, le responderemos en breve.\n\n{quote}\n\nEl equipo de Let It Flow\nhttps://letitflow.tech\n\nRecibe este correo porque esta dirección se introdujo en el formulario de contacto de letitflow.tech. Si no fue usted, puede ignorarlo.' },
  it: { subject: 'Il vostro messaggio a Let It Flow (rif. {ref})', link: '[link rimosso]',
    body: 'Buongiorno,\n\ngrazie per averci contattato. Ecco un riepilogo del vostro messaggio, vi risponderemo a breve.\n\n{quote}\n\nIl team di Let It Flow\nhttps://letitflow.tech\n\nRicevete questa e-mail perché questo indirizzo è stato inserito nel modulo di contatto di letitflow.tech. Se non siete stati voi, potete ignorarla.' },
  ro: { subject: 'Mesajul dumneavoastră către Let It Flow (ref. {ref})', link: '[link eliminat]',
    body: 'Bună ziua,\n\nVă mulțumim că ne-ați contactat. Iată un rezumat al mesajului dumneavoastră, vă vom răspunde în curând.\n\n{quote}\n\nEchipa Let It Flow\nhttps://letitflow.tech\n\nPrimiți acest e-mail pentru că această adresă a fost introdusă în formularul de contact de pe letitflow.tech. Dacă nu ați fost dumneavoastră, îl puteți ignora.' },
};

// With a ticket: the subject carries Zammad's hook ([Ticket#31007]) and the body says the request number in words.
const TICKET = {
  en: { subject: 'Your request to Let It Flow [{hook}{ref}]', number: 'Your request number is {ref}.' },
  fr: { subject: 'Votre demande à Let It Flow [{hook}{ref}]', number: 'Votre demande porte le numéro {ref}.' },
  de: { subject: 'Ihre Anfrage an Let It Flow [{hook}{ref}]', number: 'Ihre Anfrage hat die Nummer {ref}.' },
  es: { subject: 'Su solicitud a Let It Flow [{hook}{ref}]', number: 'Su solicitud tiene el número {ref}.' },
  it: { subject: 'La vostra richiesta a Let It Flow [{hook}{ref}]', number: 'La vostra richiesta ha il numero {ref}.' },
  ro: { subject: 'Solicitarea dumneavoastră către Let It Flow [{hook}{ref}]', number: 'Solicitarea dumneavoastră are numărul {ref}.' },
};

export function recap(lang, message, ref, hook = '') {
  const lg = LANGS.includes(lang) ? lang : 'en', L = RECAP[lg];
  let q = message.replace(URLS, L.link);
  if (q.length > QUOTE_MAX) q = q.slice(0, QUOTE_MAX) + ' […]';
  const quote = q.split('\n').map(l => '> ' + l).join('\n');
  if (!hook) return { subject: L.subject.replace('{ref}', ref), body: L.body.replace('{quote}', quote) };
  const T = TICKET[lg];
  return { subject: T.subject.replace('{hook}', hook).replace('{ref}', ref),
    body: L.body.replace('\n\n{quote}', ' ' + T.number.replace('{ref}', ref) + '\n\n{quote}').replace('{quote}', quote) };
}

const trim = v => (v || '').trim();   // a space or line break pasted with a value makes the services refuse it
export const mailReady = env => ['MS_TENANT_ID', 'MS_CLIENT_ID', 'MS_CLIENT_SECRET', 'MAIL_FROM'].every(k => trim(env[k]));
const sha = s => createHash('sha256').update(s).digest('hex').slice(0, 24);
const day = now => new Date(now).toISOString().slice(0, 10);
export function newRef() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let r = '';
  for (let i = 0; i < 6; i++) r += A[randomInt(A.length)];
  return r;
}

// Does the domain take mail? false only when the DNS says so (no such domain, or no mail server and no address).
// A DNS that does not answer gives null: the message is not refused for that, the bounce check still runs.
export async function receivesMail(domain, dns) {
  try {
    const mx = await dns.resolveMx(domain);
    return mx.some(r => r.exchange && r.exchange !== '.');
  } catch (e) {
    if (e.code === 'ENOTFOUND') return false;
    if (e.code !== 'ENODATA') return null;
  }
  for (const f of ['resolve4', 'resolve6']) {     // no MX record: mail goes to the domain's own address (RFC 5321)
    try { if ((await dns[f](domain)).length) return true; } catch { /* next */ }
  }
  return false;
}

export async function telegram(env, text, fetch) {
  const token = trim(env.TELEGRAM_BOT_TOKEN), chat = trim(env.TELEGRAM_CHAT_ID);
  if (!token || !chat) return { ok: false, error: 'setup' };
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true }),
  });
  if (r.ok) return { ok: true };
  // Telegram says why it refused (wrong token, unknown chat, bot blocked): written to the function log, never the token
  const why = await r.json().catch(() => ({}));
  console.error('telegram refused', r.status, why.description || '');
  return { ok: false, error: 'send' };
}

export async function graphToken(env, fetch) {
  const r = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(trim(env.MS_TENANT_ID))}/oauth2/v2.0/token`, {
    method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: trim(env.MS_CLIENT_ID), client_secret: trim(env.MS_CLIENT_SECRET),
      scope: 'https://graph.microsoft.com/.default', grant_type: 'client_credentials' }).toString(),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) { console.error('microsoft sign-in refused', r.status, j.error || '', (j.error_codes || []).join(',')); return null; }
  return j.access_token;
}

const graph = (env, path) => `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(trim(env.MAIL_FROM))}${path}`;

export async function sendRecap(env, fetch, token, to, mail) {
  const r = await fetch(graph(env, '/sendMail'), {
    method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ message: { subject: mail.subject, body: { contentType: 'Text', content: mail.body },
      toRecipients: [{ emailAddress: { address: to } }],
      // replies go to REPLY_TO (support@) when MAIL_FROM is a mailbox nobody reads
      ...(trim(env.REPLY_TO) ? { replyTo: [{ emailAddress: { address: trim(env.REPLY_TO) } }] } : {}) }, saveToSentItems: true }),
  });
  if (r.status === 202 || r.ok) return { ok: true };
  const j = await r.json().catch(() => ({})); const code = (j.error && j.error.code) || '';
  console.error('microsoft refused the summary', r.status, code);
  return { ok: false, error: /InvalidRecipient/i.test(code) ? 'email' : 'send' };
}

// Non-delivery reports in the MAIL_FROM inbox since a given time: message class REPORT.IPM.Note.NDR
export async function bounces(env, fetch, token, since) {
  const q = new URLSearchParams({ $filter: `receivedDateTime ge ${new Date(since).toISOString()}`, $top: '50',
    $select: 'subject,bodyPreview,receivedDateTime', $expand: "singleValueExtendedProperties($filter=id eq 'String 0x001A')" });
  let url = graph(env, `/mailFolders/inbox/messages?${q}`); const out = [];
  for (let page = 0; url && page < 6; page++) {
    const r = await fetch(url, { headers: { authorization: `Bearer ${token}` } });
    if (!r.ok) { console.error('microsoft refused the inbox check', r.status); return null; }
    const j = await r.json();
    for (const m of j.value || []) {
      const cls = ((m.singleValueExtendedProperties || [])[0] || {}).value || '';
      if (/^REPORT\..*\.NDR$/i.test(cls)) out.push(`${m.subject || ''}\n${m.bodyPreview || ''}`.toLowerCase());
    }
    url = j['@odata.nextLink'];
  }
  return out;
}

// Zammad (hosted in Germany): the ticket manager behind support@. The token is an agent token (ticket.agent), never logged.
export const zammadReady = env => ['ZAMMAD_URL', 'ZAMMAD_TOKEN'].every(k => trim(env[k]));
export const ticketHook = env => trim(env.ZAMMAD_HOOK) || 'Ticket#';
const zammad = (env, path) => trim(env.ZAMMAD_URL).replace(/\/+$/, '') + path;
export const ticketLink = (env, id) => zammad(env, `/#ticket/zoom/${id}`);
async function zammadCall(env, fetch, method, path, body, extra = {}) {
  try {
    const r = await fetch(zammad(env, path), { method, body: JSON.stringify(body),
      headers: { authorization: `Token token=${trim(env.ZAMMAD_TOKEN)}`, 'content-type': 'application/json', ...extra } });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) console.error('zammad refused', method, path.replace(/\/\d+(?=\/|$)/g, '/N'), r.status, (j && j.error) || '');
    return r.ok ? (j || {}) : null;
  } catch (e) { console.error('zammad unreachable', method, path.replace(/\/\d+(?=\/|$)/g, '/N'), e.code || e.name); return null; }
}

// The ticket, with the visitor as customer (created by Zammad if new). Type web: a message from the site, no mail goes out.
// Agent notifications are held back: the address is not checked yet, Telegram tells us once it is.
export async function createTicket(env, fetch, { email, message, lang, page }) {
  const first = (message.split('\n').find(l => l.trim()) || message).trim();
  const title = first.length > 80 ? first.slice(0, 79) + '…' : first;
  const j = await zammadCall(env, fetch, 'POST', '/api/v1/tickets', {
    title, group: trim(env.ZAMMAD_GROUP) || 'Users', customer_id: `guess:${email}`,
    article: { subject: title, body: `${message}\n\n(letitflow.tech, ${lang}, ${page || '/'})`, type: 'web', sender: 'Customer',
      internal: false, content_type: 'text/plain' },
  }, { 'x-zammad-suppress-notifications': 'true' });
  return j && j.id && j.number ? { id: j.id, number: String(j.number) } : null;
}
export const ticketNote = (env, fetch, id, body) => zammadCall(env, fetch, 'POST', '/api/v1/ticket_articles',
  { ticket_id: id, subject: 'letitflow.tech contact form', body, content_type: 'text/plain', type: 'note', internal: true });
// A ticket whose address bounced, or whose summary could not be sent: closed with a note and a tag, kept for the record.
export async function closeTicket(env, fetch, id, why) {
  const done = await zammadCall(env, fetch, 'PUT', `/api/v1/tickets/${id}`, { state: 'closed',
    article: { subject: 'letitflow.tech contact form', body: why, content_type: 'text/plain', type: 'note', internal: true } });
  await zammadCall(env, fetch, 'POST', '/api/v1/tags/add', { item: 'not-verified', object: 'Ticket', o_id: id });
  return !!done;
}

async function count(store, key, max) {
  const n = ((await store.get(key, { type: 'json' })) || {}).n || 0;
  return { key, n, over: n >= max };
}

// POST /api/contact. data = the form fields, ip = the visitor's address (only its hash is kept, for the daily limits).
export async function handleContact(data, { env, fetch, dns, store, ip, now = Date.now() }) {
  if (data.website) return [200, { ok: true }];          // hidden field filled in: a robot, drop it quietly
  const email = String(data.email || '').trim(), message = String(data.message || '').trim();
  if (email.length > 254 || !EMAIL.test(email)) return [400, { ok: false, error: 'email' }];
  if (message.length < 2 || message.length > 3500) return [400, { ok: false, error: 'message' }];
  const lang = LANGS.includes(String(data.lang)) ? String(data.lang) : 'en', page = String(data.page || '').slice(0, 80);
  // a domain that takes no mail is refused even without the Microsoft settings (the mailbox itself is checked by the summary)
  if ((await receivesMail(email.split('@')[1].toLowerCase(), dns)) === false) return [400, { ok: false, error: 'domain' }];
  if (!mailReady(env)) {
    const tk = zammadReady(env) ? await createTicket(env, fetch, { email, message, lang, page }) : null;
    if (!trim(env.TELEGRAM_BOT_TOKEN) || !trim(env.TELEGRAM_CHAT_ID)) {
      if (tk) return [200, { ok: true }];
      return zammadReady(env) ? [502, { ok: false, error: 'send' }] : [503, { ok: false, error: 'setup' }];
    }
    const t = await telegram(env, `Message from letitflow.tech (${lang}, ${page || '/'}${tk ? `, ticket ${tk.number}` : ''})\nReply to: ${email}`
      + `${tk ? '\n' + ticketLink(env, tk.id) : ''}\n\n${message}`, fetch);
    return t.ok || tk ? [200, { ok: true }] : [502, { ok: false, error: t.error }];   // with a ticket the message is safe in Zammad
  }
  const d = day(now), counters = [await count(store, `count/${d}/all`, LIMITS.all), await count(store, `count/${d}/a/${sha(email.toLowerCase())}`, LIMITS.address)];
  if (ip) counters.push(await count(store, `count/${d}/i/${sha(ip)}`, LIMITS.ip));
  if (counters.some(c => c.over)) return [429, { ok: false, error: 'limit' }];
  const token = await graphToken(env, fetch);
  if (!token) return [502, { ok: false, error: 'send' }];
  // the ticket comes first, so that the summary can give its number (without Zammad, a random reference)
  const tk = zammadReady(env) ? await createTicket(env, fetch, { email, message, lang, page }) : null;
  const ref = tk ? tk.number : newRef(), key = `pending/${now}-${ref}`, hook = tk ? ticketHook(env) : '';
  await store.setJSON(key, { ts: now, ref, email, message, lang, page, ...(tk ? { ticket: tk, hook } : {}) });
  const s = await sendRecap(env, fetch, token, email, recap(lang, message, ref, hook));
  if (!s.ok) {
    await store.delete(key);
    if (tk) await closeTicket(env, fetch, tk.id, s.error === 'email'
      ? 'Microsoft refused this address, so no summary was sent. The visitor was asked to check the address. Not verified.'
      : 'The summary could not be sent (Microsoft error). The visitor was asked to try again. Not verified.');
    return [s.error === 'email' ? 400 : 502, { ok: false, error: s.error }];
  }
  for (const c of counters) await store.setJSON(c.key, { n: c.n + 1 });
  return [200, { ok: true, recap: true }];   // recap: the page tells the visitor to look for the summary
}

// Scheduled every 5 minutes: messages whose summary was not returned after WAIT_MS go to Telegram, bounced ones are dropped.
export async function processPending({ env, fetch, store, now = Date.now() }) {
  const done = { sent: 0, bounced: 0, waiting: 0, dropped: 0, failed: 0 };
  const { blobs } = await store.list({ prefix: 'pending/' });
  const items = [];
  for (const b of blobs) { const v = await store.get(b.key, { type: 'json' }); if (v) items.push([b.key, v]); }
  const due = items.filter(([, v]) => now - v.ts >= WAIT_MS);
  done.waiting = items.length - due.length;
  if (due.length && mailReady(env)) {
    const token = await graphToken(env, fetch);
    const ndr = token && await bounces(env, fetch, token, Math.min(...due.map(([, v]) => v.ts)) - 60000);
    for (const [key, v] of due) {
      const age = Math.round((now - v.ts) / 60000);
      // with a ticket the subject carried [Ticket#31007]: the closing bracket keeps 31007 from matching 310071
      const mark = (v.hook ? `${v.hook}${v.ref}]` : v.ref).toLowerCase();
      if (ndr && ndr.some(t => t.includes(mark) || t.includes(v.email.toLowerCase()))) {
        if (v.ticket && zammadReady(env)) await closeTicket(env, fetch, v.ticket.id,
          `The summary sent to ${v.email} came back undeliverable: this address does not receive mail. Nothing was sent to Telegram.`);
        await store.delete(key); done.bounced++; console.log('summary returned, message dropped', v.ref); continue;
      }
      if (!ndr && now - v.ts < BLIND_MS) { done.failed++; continue; }   // the inbox could not be read: try again at the next run
      const check = ndr ? `Address checked: the summary sent to it was not returned after ${age} min`
                        : `Address NOT checked: our inbox could not be read for ${age} min, the summary may have bounced`;
      // Zammad did not answer when the message came: one more try now (the summary then had a random reference)
      if (zammadReady(env) && !v.ticket && !v.tried) { v.tried = true; const tk = await createTicket(env, fetch, v); if (tk) v.ticket = tk; }
      if (v.ticket && zammadReady(env) && !v.noted && await ticketNote(env, fetch, v.ticket.id, check + '.')) v.noted = true;
      const which = !v.ticket ? `ref. ${v.ref}` : v.hook ? `ticket ${v.ref}` : `ticket ${v.ticket.number}, summary ref. ${v.ref}`;
      const link = v.ticket ? '\n' + ticketLink(env, v.ticket.id) : zammadReady(env) ? '\nNo ticket: Zammad refused it, see the function log' : '';
      const t = await telegram(env, `Message from letitflow.tech (${v.lang}, ${v.page || '/'}, ${which})\nReply to: ${v.email}\n${check}${link}\n\n${v.message}`, fetch);
      if (t.ok) { await store.delete(key); done.sent++; }
      else if (now - v.ts > DROP_MS) { await store.delete(key); done.dropped++; console.error('message dropped after two days', v.ref); }
      else { done.failed++; await store.setJSON(key, v); }   // keeps the ticket and the note for the next run
    }
  }
  if (due.length && !mailReady(env)) {             // the Microsoft settings were removed: nothing can be checked any more
    for (const [key, v] of due) if (now - v.ts > DROP_MS) { await store.delete(key); done.dropped++; } else done.failed++;
  }
  const today = day(now);                          // daily counters of earlier days are no longer needed
  for (const b of (await store.list({ prefix: 'count/' })).blobs) if (b.key.slice(6, 16) < today) await store.delete(b.key);
  return done;
}
