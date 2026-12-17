// Contact form of letitflow.tech, shared by the functions in netlify/functions.
// 1. The visitor's message is checked, then a summary with a reference (ref. K7Q2MX) is mailed to the visitor from MAIL_FROM
//    (noreply@letitflow.tech, Microsoft Graph). Replies to it go to REPLY_TO (support@letitflow.tech).
// 2. The message waits in Netlify Blobs. Ten minutes later a scheduled check looks for a non-delivery report in the MAIL_FROM
//    inbox: none means the address receives mail, so the message is copied to REPLY_TO, under the subject of the summary and
//    with the visitor as reply address, and our Telegram chat is told. A bounce drops it.
//    In Outlook the copy and the visitor's replies then share one conversation, and answering the copy writes to the visitor.
// Until the Microsoft app is set up (MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET, MAIL_FROM), messages go straight to Telegram.
import { createHash, randomInt } from 'node:crypto';

export const WAIT_MS = 10 * 60 * 1000;          // a mailbox that does not exist bounces within minutes
export const DROP_MS = 48 * 60 * 60 * 1000;     // nothing waits longer than two days
export const BLIND_MS = 30 * 60 * 1000;        // inbox unreadable for this long: the message is passed on unchecked rather than lost
export const LIMITS = { address: 3, ip: 10, all: 200 };   // summaries per day: one address, one visitor, the whole site
export const DNS_MS = 4000;                     // a DNS slower than this is not waited for: the address is not refused for it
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

export function recap(lang, message, ref) {
  const L = RECAP[LANGS.includes(lang) ? lang : 'en'];
  let q = message.replace(URLS, L.link);
  if (q.length > QUOTE_MAX) q = q.slice(0, QUOTE_MAX) + ' […]';
  const quote = q.split('\n').map(l => '> ' + l).join('\n');
  // a function, so that $& or $' typed by the visitor stays text instead of a replacement pattern
  return { subject: L.subject.replace('{ref}', () => ref), body: L.body.replace('{quote}', () => quote) };
}

const trim = v => (v || '').trim();   // a space or line break pasted with a value makes the services refuse it
export const mailReady = env => ['MS_TENANT_ID', 'MS_CLIENT_ID', 'MS_CLIENT_SECRET', 'MAIL_FROM'].every(k => trim(env[k]));
const sha = s => createHash('sha256').update(s).digest('hex').slice(0, 24);
const day = now => new Date(now).toISOString().slice(0, 10);
const escRe = s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
// A bounce names the visitor's address or ref as a whole word: the bounce of xanne@lab.fr or anne@lab.fr.example is not
// one of anne@lab.fr, so it never drops another visitor's message. ' ` and = may also start an address, but bounces put them
// around it ('anne@lab.fr', to=anne@lab.fr), so they are not counted as part of it.
const hasWord = (text, w, before, after) => new RegExp(`(?<!${before})${escRe(w)}(?!${after})`).test(text);
const hasAddress = (text, a) => hasWord(text, a, '[\\w.!#$%&*+/?^{|}~-]', '[\\w-]|\\.\\w');
const hasRef = (text, ref) => hasWord(text, ref, '[a-z0-9]', '[a-z0-9]');
async function within(ms, p) {                   // the answer of p, or null after ms
  let t;
  try { return await Promise.race([p, new Promise(r => { t = setTimeout(r, ms, null); })]); } finally { clearTimeout(t); }
}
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
  let r;
  try {
    r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true }),
    });
  } catch (e) { console.error('telegram unreachable', e.name || ''); return { ok: false, error: 'send' }; }   // never the URL: it holds the token
  if (r.ok) return { ok: true };
  // Telegram says why it refused (wrong token, unknown chat, bot blocked): written to the function log, never the token
  const why = await r.json().catch(() => ({}));
  console.error('telegram refused', r.status, why.description || '');
  return { ok: false, error: 'send' };
}

export async function graphToken(env, fetch) {
  let r;
  try { r = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(trim(env.MS_TENANT_ID))}/oauth2/v2.0/token`, {
    method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: trim(env.MS_CLIENT_ID), client_secret: trim(env.MS_CLIENT_SECRET),
      scope: 'https://graph.microsoft.com/.default', grant_type: 'client_credentials' }).toString(),
  }); } catch (e) { console.error('microsoft sign-in unreachable', e.name || ''); return null; }
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) { console.error('microsoft sign-in refused', r.status, j.error || '', (j.error_codes || []).join(',')); return null; }
  return j.access_token;
}

const graph = (env, path) => `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(trim(env.MAIL_FROM))}${path}`;

async function sendMail(env, fetch, token, { to, replyTo, subject, body, save, what }) {
  let r;
  try { r = await fetch(graph(env, '/sendMail'), {
    method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ message: { subject, body: { contentType: 'Text', content: body },
      toRecipients: [{ emailAddress: { address: to } }],
      ...(replyTo ? { replyTo: [{ emailAddress: { address: replyTo } }] } : {}) }, saveToSentItems: save }),
  }); } catch (e) { console.error(`microsoft unreachable for the ${what}`, e.name || ''); return { ok: false, error: 'send' }; }
  if (r.status === 202 || r.ok) return { ok: true };
  const j = await r.json().catch(() => ({})); const code = (j.error && j.error.code) || '';
  console.error(`microsoft refused the ${what}`, r.status, code);
  return { ok: false, error: /InvalidRecipient/i.test(code) ? 'email' : 'send' };
}

// replies go to REPLY_TO (support@) when MAIL_FROM is a mailbox nobody reads
export const sendRecap = (env, fetch, token, to, mail) =>
  sendMail(env, fetch, token, { to, replyTo: trim(env.REPLY_TO), subject: mail.subject, body: mail.body, save: true, what: 'summary' });

// The copy in support@, read by us: in French. Same subject as the summary, so that Outlook keeps it in one conversation with
// the visitor's replies, and the visitor as reply address, so that "Reply" writes to the visitor.
export function copyMail(v, checked, age) {
  const check = checked ? `Adresse vérifiée : le récapitulatif envoyé à cette adresse n’est pas revenu après ${age} min.`
    : `Adresse NON vérifiée : notre boîte d’envoi n’a pas pu être lue pendant ${age} min, le récapitulatif est peut-être revenu.`;
  return { subject: recap(v.lang, v.message, v.ref).subject,
    body: `Message reçu par le formulaire de contact de letitflow.tech.\n\nDe : ${v.email}\nRéf. ${v.ref} (la même que dans le récapitulatif envoyé)\n`
      + `Langue : ${v.lang}, page ${v.page || '/'}\n${check}\n\nCliquez sur Répondre : la réponse part à ${v.email}, avec la référence dans l’objet.\n\n`
      + `----\n\n${v.message}` };
}
export const sendCopy = (env, fetch, token, v, mail) =>
  sendMail(env, fetch, token, { to: trim(env.REPLY_TO), replyTo: v.email, subject: mail.subject, body: mail.body, save: false, what: 'copy' });

// Non-delivery reports in the MAIL_FROM inbox since a given time: message class REPORT.IPM.Note.NDR
export async function bounces(env, fetch, token, since) {
  const q = new URLSearchParams({ $filter: `receivedDateTime ge ${new Date(since).toISOString()}`, $top: '50',
    $select: 'subject,bodyPreview,receivedDateTime', $expand: "singleValueExtendedProperties($filter=id eq 'String 0x001A')" });
  let url = graph(env, `/mailFolders/inbox/messages?${q}`); const out = [];
  for (let page = 0; url && page < 6; page++) {
    let r, j;
    try { r = await fetch(url, { headers: { authorization: `Bearer ${token}` } }); if (r.ok) j = await r.json(); }
    catch (e) { console.error('microsoft unreachable for the inbox check', e.name || ''); return null; }
    if (!r.ok) { console.error('microsoft refused the inbox check', r.status); return null; }
    for (const m of j.value || []) {
      const cls = ((m.singleValueExtendedProperties || [])[0] || {}).value || '';
      if (/^REPORT\..*\.NDR$/i.test(cls)) out.push(`${m.subject || ''}\n${m.bodyPreview || ''}`.toLowerCase());
    }
    url = j['@odata.nextLink'];
  }
  return out;
}

async function count(store, key, max) {
  const n = ((await store.get(key, { type: 'json' })) || {}).n || 0;
  return { key, n, over: n >= max };
}

// POST /api/contact. data = the form fields, ip = the visitor's address (only its hash is kept, for the daily limits).
export async function handleContact(data, { env, fetch, dns, store, ip, now = Date.now(), dnsMs = DNS_MS }) {
  if (data.website) return [200, { ok: true }];          // hidden field filled in: a robot, drop it quietly
  const email = String(data.email || '').trim(), message = String(data.message || '').trim();
  if (email.length > 254 || !EMAIL.test(email)) return [400, { ok: false, error: 'email' }];
  if (message.length < 2 || message.length > 3500) return [400, { ok: false, error: 'message' }];
  const lang = LANGS.includes(String(data.lang)) ? String(data.lang) : 'en';
  const page = String(data.page || '').replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, ' ').slice(0, 80);   // one line in the copy and on Telegram
  // a domain that takes no mail is refused even without the Microsoft settings (the mailbox itself is checked by the summary)
  if ((await within(dnsMs, receivesMail(email.split('@')[1].toLowerCase(), dns))) === false) return [400, { ok: false, error: 'domain' }];
  if (!mailReady(env)) {
    if (!trim(env.TELEGRAM_BOT_TOKEN) || !trim(env.TELEGRAM_CHAT_ID)) return [503, { ok: false, error: 'setup' }];
    const t = await telegram(env, `Message from letitflow.tech (${lang}, ${page || '/'})\nReply to: ${email}\n\n${message}`, fetch);
    return t.ok ? [200, { ok: true }] : [502, { ok: false, error: t.error }];
  }
  const d = day(now), counters = [await count(store, `count/${d}/all`, LIMITS.all), await count(store, `count/${d}/a/${sha(email.toLowerCase())}`, LIMITS.address)];
  if (ip) counters.push(await count(store, `count/${d}/i/${sha(ip)}`, LIMITS.ip));
  if (counters.some(c => c.over)) return [429, { ok: false, error: 'limit' }];
  const token = await graphToken(env, fetch);
  if (!token) return [502, { ok: false, error: 'send' }];
  const ref = newRef(), key = `pending/${now}-${ref}`;
  await store.setJSON(key, { ts: now, ref, email, message, lang, page });
  const s = await sendRecap(env, fetch, token, email, recap(lang, message, ref));
  if (!s.ok) { await store.delete(key); return [s.error === 'email' ? 400 : 502, { ok: false, error: s.error }]; }
  try { for (const c of counters) await store.setJSON(c.key, { n: c.n + 1 }); }   // the summary is sent: the visitor must not be told otherwise
  catch (e) { console.error('daily counters not saved', ref, e.name || ''); }
  return [200, { ok: true, recap: true }];   // recap: the page tells the visitor to look for the summary
}

// Scheduled every 5 minutes: messages whose summary was not returned after WAIT_MS are copied to support@ and told on Telegram,
// bounced ones are dropped. A step that fails is tried again at the next run, and a step done is never done twice.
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
    for (const [key, v] of due) try {             // an item that fails is retried at the next run, the others go on
      const age = Math.round((now - v.ts) / 60000);
      if (ndr && ndr.some(t => hasRef(t, v.ref.toLowerCase()) || hasAddress(t, v.email.toLowerCase()))) {
        await store.delete(key); done.bounced++; console.log('summary returned, message dropped', v.ref); continue;
      }
      if (!ndr && now - v.ts < BLIND_MS) { done.failed++; continue; }   // the inbox could not be read: try again at the next run
      const check = ndr ? `Address checked: the summary sent to it was not returned after ${age} min`
                        : `Address NOT checked: our inbox could not be read for ${age} min, the summary may have bounced`;
      const support = trim(env.REPLY_TO), chat = trim(env.TELEGRAM_BOT_TOKEN) && trim(env.TELEGRAM_CHAT_ID);
      if (support && !v.copied && token && (await sendCopy(env, fetch, token, v, copyMail(v, !!ndr, age))).ok) {
        v.copied = true; await store.setJSON(key, v);   // saved at once: a later failure never sends the copy twice
      }
      if (chat && !v.told && (await telegram(env, `Message from letitflow.tech (${v.lang}, ${v.page || '/'}, ref. ${v.ref})\nReply to: ${v.email}\n${check}`
        + `${v.copied ? '\nCopied to support@, reply from there' : ''}\n\n${v.message}`, fetch)).ok) { v.told = true; await store.setJSON(key, v); }
      if ((support || chat) && (!support || v.copied) && (!chat || v.told)) { await store.delete(key); done.sent++; }
      else if (now - v.ts > DROP_MS) {
        await store.delete(key); done.dropped++;
        console.error('message dropped after two days', v.ref, v.copied ? '(its copy is in support@)' : v.told ? '(it went to Telegram)' : '');
      }
      else { done.failed++; await store.setJSON(key, v); }   // keeps what was done, for the next run
    } catch (e) { done.failed++; console.error('pending message not handled, tried again at the next run', v.ref, e.name || ''); }
  }
  if (due.length && !mailReady(env)) {             // the Microsoft settings were removed: nothing can be checked any more
    for (const [key, v] of due) if (now - v.ts > DROP_MS) { await store.delete(key); done.dropped++; } else done.failed++;
  }
  const today = day(now);                          // daily counters of earlier days are no longer needed
  for (const b of (await store.list({ prefix: 'count/' })).blobs) if (b.key.slice(6, 16) < today) await store.delete(b.key);
  return done;
}
