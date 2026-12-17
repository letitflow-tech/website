// Tests of the contact form (Microsoft, Telegram, DNS and storage are stand-ins, nothing leaves the machine): npm test
import assert from 'node:assert/strict';
const base = (process.argv[2] || new URL('..', import.meta.url).href).replace(/\/$/, '');
const core = await import(base + '/netlify/lib/contact-core.mjs');
const { handleContact, processPending, recap, receivesMail, copyMail, WAIT_MS, DROP_MS } = core;
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; }; const eq = (a, b, m) => { assert.deepEqual(a, b, m); n++; };
const logged = []; console.error = (...a) => logged.push(a.join(' ')); console.log = () => {};

function makeStore() {
  const m = new Map();
  return { m, get: async (k) => (m.has(k) ? JSON.parse(m.get(k)) : null), setJSON: async (k, v) => { m.set(k, JSON.stringify(v)); },
    delete: async (k) => { m.delete(k); }, list: async ({ prefix }) => ({ blobs: [...m.keys()].filter(k => k.startsWith(prefix)).map(key => ({ key })) }) };
}
const calls = []; const net = { token: true, send: 202, sendCode: '', inbox: 200, ndr: [], telegram: true };
const fetch = async (url, opt = {}) => {
  url = String(url); calls.push({ url, opt });
  const res = (status, body) => ({ ok: status >= 200 && status < 300, status, json: async () => body });
  if (url.startsWith('https://login.microsoftonline.com/') && net.token === 'throw') throw new TypeError('fetch failed');
  if (url.startsWith('https://login.microsoftonline.com/')) return net.token ? res(200, { access_token: 'AT' }) : res(401, { error: 'invalid_client', error_codes: [7000215] });
  if (url.endsWith('/sendMail')) return res(net.send, net.send === 202 ? {} : { error: { code: net.sendCode } });
  if (url.includes('/mailFolders/inbox/messages')) return res(net.inbox, { value: net.ndr });
  if (url.startsWith('https://api.telegram.org/') && net.telegram === 'throw') throw new TypeError('fetch failed');
  if (url.startsWith('https://api.telegram.org/')) return net.telegram ? res(200, { ok: true }) : res(400, { ok: false, description: 'Bad Request: chat not found' });
  throw new Error('unexpected ' + url);
};
const err = code => Object.assign(new Error(code), { code });
const dns = { resolveMx: async d => { if (d === 'lab.fr') return [{ exchange: 'mx.lab.fr', priority: 10 }]; if (d === 'nomx.fr') throw err('ENODATA');
  if (d === 'nullmx.fr') return [{ exchange: '.', priority: 0 }]; if (d === 'slow.fr') throw err('ETIMEOUT'); throw err('ENOTFOUND'); },
  resolve4: async d => { if (d === 'nomx.fr') return ['192.0.2.1']; throw err('ENODATA'); }, resolve6: async () => { throw err('ENODATA'); } };
const TG = { TELEGRAM_BOT_TOKEN: 'T', TELEGRAM_CHAT_ID: '42' };
const MS = { ...TG, MS_TENANT_ID: 'tid', MS_CLIENT_ID: 'cid', MS_CLIENT_SECRET: ' sec\n', MAIL_FROM: 'support@letitflow.tech' };
const T0 = Date.UTC(2026, 11, 17, 10, 0, 0);
const tg = () => calls.filter(c => c.url.startsWith('https://api.telegram.org/'));
const mails = () => calls.filter(c => c.url.endsWith('/sendMail'));

// the domain check
eq(await receivesMail('lab.fr', dns), true); eq(await receivesMail('nomx.fr', dns), true, 'no MX but an address: mail goes there');
eq(await receivesMail('nullmx.fr', dns), false, 'null MX: the domain takes no mail'); eq(await receivesMail('nowhere.example', dns), false);
eq(await receivesMail('slow.fr', dns), null, 'a DNS that does not answer is not a refusal');

// the summary: language, links taken out, quoted
const r = recap('fr', 'Bonjour,\nvoir https://evil.example/x et www.spam.example', 'K7Q2ZP');
ok(r.subject === 'Votre message à Let It Flow (réf. K7Q2ZP)', r.subject);
ok(r.body.startsWith('Bonjour,\n\nMerci de nous avoir contactés.'), r.body);
ok(r.body.includes('> Bonjour,\n> voir [lien retiré] et [lien retiré]'), r.body); ok(!/evil|spam\.example/.test(r.body));
ok(recap('xx', 'Hi', 'R').subject.startsWith('Your message'), 'unknown language: English');
for (const L of ['en', 'fr', 'de', 'es', 'it', 'ro']) ok(!recap(L, 'x', 'R').body.includes(';'), 'no semicolon in ' + L);
ok(recap('en', 'x'.repeat(3000), 'R').body.includes('x'.repeat(1500) + ' […]'), 'long messages are cut in the summary');
{ const b = recap('fr', "prix $& et $' et $` et $$", 'R').body;
  ok(b.includes("> prix $& et $' et $` et $$\n\nL’équipe"), 'dollar signs typed by the visitor stay text: ' + b); }

// without the Microsoft settings: straight to Telegram, as before
let s = makeStore();
eq(await handleContact({ email: 'a@lab.fr', message: 'Bonjour' }, { env: {}, fetch, dns, store: s }), [503, { ok: false, error: 'setup' }]);
eq(await handleContact({ email: 'a@lab.fr', message: 'Bonjour' }, { env: TG, fetch, dns, store: s }), [200, { ok: true }]);
eq(tg().length, 1); ok(JSON.parse(tg()[0].opt.body).text.includes('Reply to: a@lab.fr\n\nBonjour')); eq(s.m.size, 0, 'nothing stored');
eq(await handleContact({ email: 'a@lab.fr', message: 'spam', website: 'x' }, { env: TG, fetch, dns, store: s }), [200, { ok: true }]); eq(tg().length, 1, 'robot dropped');
eq(await handleContact({ email: 'a@nowhere.example', message: 'Bonjour' }, { env: TG, fetch, dns, store: s }), [400, { ok: false, error: 'domain' }]);
eq(await handleContact({ email: 'a@nullmx.fr', message: 'Bonjour' }, { env: TG, fetch, dns, store: s }), [400, { ok: false, error: 'domain' }]);
eq(await handleContact({ email: 'a@slow.fr', message: 'Bonjour' }, { env: TG, fetch, dns, store: s }), [200, { ok: true }], 'DNS silent: sent');
eq(tg().length, 2, 'no Telegram for a domain that takes no mail');

// with the Microsoft settings: refusals before anything is sent
calls.length = 0; s = makeStore(); const env = MS, ctx = (o = {}) => ({ env, fetch, dns, store: s, ip: '203.0.113.9', now: T0, ...o });
eq(await handleContact({ email: 'pas-une-adresse', message: 'Bonjour' }, ctx()), [400, { ok: false, error: 'email' }]);
eq(await handleContact({ email: 'a@lab', message: 'Bonjour' }, ctx()), [400, { ok: false, error: 'email' }]);
eq(await handleContact({ email: 'a@lab.fr', message: ' ' }, ctx()), [400, { ok: false, error: 'message' }]);
eq(await handleContact({ email: 'a@nowhere.example', message: 'Bonjour' }, ctx()), [400, { ok: false, error: 'domain' }]);
eq(await handleContact({ email: 'a@nullmx.fr', message: 'Bonjour' }, ctx()), [400, { ok: false, error: 'domain' }]);
eq(calls.length, 0, 'no mail, no Telegram for a refused address');

// a good message: summary mailed from support@, message waits, no Telegram yet
eq(await handleContact({ email: ' Anne@Lab.fr ', message: 'Bonjour, un essai.', lang: 'fr', page: '/fr/' }, ctx()), [200, { ok: true, recap: true }]);
eq(mails().length, 1); ok(mails()[0].url === 'https://graph.microsoft.com/v1.0/users/support%40letitflow.tech/sendMail', mails()[0].url);
const tokenCall = calls.find(c => c.url.startsWith('https://login.microsoftonline.com/'));
ok(tokenCall.url === 'https://login.microsoftonline.com/tid/oauth2/v2.0/token'); ok(tokenCall.opt.body.includes('client_secret=sec&'), 'secret trimmed');
ok(tokenCall.opt.body.includes('grant_type=client_credentials') && tokenCall.opt.body.includes('scope=https%3A%2F%2Fgraph.microsoft.com%2F.default'));
const sent = JSON.parse(mails()[0].opt.body); eq(sent.message.toRecipients, [{ emailAddress: { address: 'Anne@Lab.fr' } }]);
eq(sent.message.replyTo, undefined, 'no reply-to without REPLY_TO'); eq(sent.message.body.contentType, 'Text'); ok(sent.message.body.content.includes('> Bonjour, un essai.'));
eq(mails()[0].opt.headers.authorization, 'Bearer AT');
const pend = [...s.m.keys()].filter(k => k.startsWith('pending/')); eq(pend.length, 1); eq(tg().length, 0);
const ref = JSON.parse(s.m.get(pend[0])).ref; ok(/^[A-HJ-NP-Z2-9]{6}$/.test(ref), ref); ok(sent.message.subject.endsWith(`(réf. ${ref})`));
ok(![...s.m.keys()].some(k => k.includes('203.0.113.9') || k.toLowerCase().includes('anne')), 'neither the address nor the IP in a key');

// the check: before 10 minutes nothing happens, after it the message goes to Telegram
let d = await processPending({ env, fetch, store: s, now: T0 + 5 * 60000 }); eq([d.waiting, d.sent], [1, 0]); eq(tg().length, 0);
d = await processPending({ env, fetch, store: s, now: T0 + WAIT_MS + 60000 }); eq([d.sent, d.bounced], [1, 0]); eq(tg().length, 1);
const text = JSON.parse(tg()[0].opt.body).text; ok(text.includes(`ref. ${ref}`) && text.includes('Reply to: Anne@Lab.fr') && text.endsWith('Bonjour, un essai.'), text);
ok(text.includes('not returned after 11 min'), text); eq([...s.m.keys()].filter(k => k.startsWith('pending/')).length, 0);
const inboxCall = calls.find(c => c.url.includes('/mailFolders/inbox/messages')); ok(inboxCall.url.includes('receivedDateTime+ge+2026-12-17T09%3A59%3A00.000Z'), inboxCall.url);

// a summary that bounces: the message is dropped, nothing on Telegram
calls.length = 0;
eq(await handleContact({ email: 'nobody@lab.fr', message: 'Bonjour' }, ctx({ now: T0 + 1000 })), [200, { ok: true, recap: true }]);
const ref2 = JSON.parse([...s.m.entries()].find(([k]) => k.startsWith('pending/'))[1]).ref;
net.ndr = [{ subject: 'Undeliverable: Votre message à Let It Flow (réf. ' + ref2 + ')', bodyPreview: 'Delivery has failed to these recipients',
  singleValueExtendedProperties: [{ id: 'String 0x1a', value: 'REPORT.IPM.Note.NDR' }] },
  { subject: 'Re: unrelated (réf. ZZZZZZ)', bodyPreview: 'hello', singleValueExtendedProperties: [{ id: 'String 0x1a', value: 'IPM.Note' }] }];
d = await processPending({ env, fetch, store: s, now: T0 + WAIT_MS + 2000 }); eq([d.bounced, d.sent], [1, 0]); eq(tg().length, 0);
eq([...s.m.keys()].filter(k => k.startsWith('pending/')).length, 0); net.ndr = [];

// limits: three summaries per address per day
s = makeStore(); calls.length = 0;
for (let i = 0; i < 3; i++) eq((await handleContact({ email: 'b@lab.fr', message: 'm' + i }, ctx({ ip: '198.51.100.' + i })))[0], 200);
eq(await handleContact({ email: 'B@lab.fr', message: 'm3' }, ctx({ ip: '198.51.100.7' })), [429, { ok: false, error: 'limit' }]);
eq(mails().length, 3);
eq((await handleContact({ email: 'b@lab.fr', message: 'next day' }, ctx({ now: T0 + 86400000 })))[0], 200, 'a new day, a new count');
await processPending({ env: {}, fetch, store: s, now: T0 + 86400000 });
ok(![...s.m.keys()].some(k => k.startsWith('count/2026-12-17')), 'counters of earlier days removed');

// failures: Microsoft refuses the sign-in or the mail, the inbox cannot be read, Telegram refuses
s = makeStore(); calls.length = 0; logged.length = 0; net.token = false;
eq(await handleContact({ email: 'c@lab.fr', message: 'Bonjour' }, ctx()), [502, { ok: false, error: 'send' }]); eq(s.m.size, 0);
ok(logged.some(l => l.startsWith('microsoft sign-in refused 401 invalid_client 7000215')), logged.join('|')); ok(!logged.join('').includes('sec'));
net.token = true; net.send = 400; net.sendCode = 'ErrorInvalidRecipients';
eq(await handleContact({ email: 'c@lab.fr', message: 'Bonjour' }, ctx()), [400, { ok: false, error: 'email' }]);
net.sendCode = 'ErrorAccessDenied'; net.send = 403;
eq(await handleContact({ email: 'c@lab.fr', message: 'Bonjour' }, ctx()), [502, { ok: false, error: 'send' }]);
eq([...s.m.keys()].filter(k => k.startsWith('pending/')).length, 0, 'a message whose summary was not sent does not wait');
eq([...s.m.keys()].filter(k => k.startsWith('count/')).length, 0, 'and is not counted');
net.send = 202; eq((await handleContact({ email: 'c@lab.fr', message: 'Bonjour' }, ctx()))[0], 200);
net.inbox = 500; d = await processPending({ env, fetch, store: s, now: T0 + WAIT_MS }); eq([d.failed, d.sent], [1, 0], 'inbox unreadable: wait');
const before = tg().length; d = await processPending({ env, fetch, store: s, now: T0 + core.BLIND_MS });
eq(d.sent, 1, 'inbox unreadable for 30 min: passed on rather than lost');
ok(JSON.parse(tg().at(-1).opt.body).text.includes('Address NOT checked: our inbox could not be read for 30 min'), 'marked as not checked');
eq(tg().length, before + 1); net.inbox = 200;
eq((await handleContact({ email: 'c@lab.fr', message: 'Bonjour' }, ctx()))[0], 200); net.telegram = false;
d = await processPending({ env, fetch, store: s, now: T0 + DROP_MS + 1 }); eq(d.dropped, 1, 'Telegram refusing for two days: dropped'); net.telegram = true;
eq((await handleContact({ email: 'c@lab.fr', message: 'Bonjour' }, ctx()))[0], 200); net.telegram = false;
d = await processPending({ env, fetch, store: s, now: T0 + WAIT_MS }); eq([d.failed, d.sent], [1, 0]);
ok(logged.some(l => l === 'telegram refused 400 Bad Request: chat not found')); ok(!logged.join('').includes('botT'));
net.telegram = true; d = await processPending({ env, fetch, store: s, now: T0 + WAIT_MS + 300000 }); eq(d.sent, 1, 'sent at the next run');

// the function itself: method, origin, body (these never reach the store)
const fn = (await import(base + '/netlify/functions/contact.mjs')).default;
const call = (body, headers = {}, method = 'POST') => fn(new Request('https://letitflow.tech/api/contact', { method, headers: { 'content-type': 'application/json', ...headers }, body: method === 'GET' ? undefined : (typeof body === 'string' ? body : JSON.stringify(body)) }), { deploy: { context: 'production' }, ip: '203.0.113.9' });
const j = async r => [r.status, await r.json()];
eq(await j(await call({}, {}, 'GET')), [405, { ok: false, error: 'method' }]);
eq(await j(await call({ email: 'a@lab.fr', message: 'Bonjour' }, { origin: 'https://evil.example' })), [403, { ok: false, error: 'origin' }]);
eq(await j(await call('{bad')), [400, { ok: false, error: 'body' }]); eq(await j(await call('null')), [400, { ok: false, error: 'body' }]);
eq(await j(await call({ email: 'a@lab.fr', message: 'spam', website: 'x' })), [200, { ok: true }]);
const fnNow = (await import(base + '/netlify/functions/contact-check-now.mjs')).default;
eq((await fnNow(new Request('https://letitflow.tech/api/contact-check', { method: 'POST' }), { deploy: { context: 'production' } })).status, 404, 'hand check absent on the live site');
// REPLY_TO: the summary comes from a no-reply mailbox, the visitor's reply goes to support@
{ const c2 = []; const f2 = async (url, opt) => { c2.push({ url, opt }); return new Response(null, { status: 202 }); };
  const env2 = { ...MS, MAIL_FROM: 'noreply@letitflow.tech', REPLY_TO: ' support@letitflow.tech ' };
  eq(await core.sendRecap(env2, f2, 'AT', 'anne@lab.fr', { subject: 's', body: 'b' }), { ok: true });
  ok(c2[0].url === 'https://graph.microsoft.com/v1.0/users/noreply%40letitflow.tech/sendMail', c2[0].url);
  eq(JSON.parse(c2[0].opt.body).message.replyTo, [{ emailAddress: { address: 'support@letitflow.tech' } }]); }

// the copy in support@: after the check, under the summary's subject, with the visitor as reply address
{ const E = { ...MS, MAIL_FROM: 'noreply@letitflow.tech', REPLY_TO: 'support@letitflow.tech' };
  const copies = () => mails().filter(c => JSON.parse(c.opt.body).message.toRecipients[0].emailAddress.address === 'support@letitflow.tech');
  const pending = st => [...st.m.entries()].filter(([k]) => k.startsWith('pending/')).map(([, v]) => JSON.parse(v));
  let st = makeStore(); calls.length = 0; logged.length = 0;
  const cx = (o = {}) => ({ env: E, fetch, dns, store: st, ip: '203.0.113.9', now: T0, ...o });
  eq((await handleContact({ email: 'Anne@Lab.fr', message: 'Bonjour,\nune question.', lang: 'de', page: '/de/' }, cx()))[0], 200);
  eq(copies().length, 0, 'no copy before the address is checked');
  const rf = pending(st)[0].ref, summary = JSON.parse(mails()[0].opt.body).message;
  let dd = await processPending({ env: E, fetch, store: st, now: T0 + WAIT_MS + 60000 }); eq([dd.sent, dd.failed], [1, 0]);
  eq(copies().length, 1); const cp = JSON.parse(copies()[0].opt.body);
  ok(copies()[0].url === 'https://graph.microsoft.com/v1.0/users/noreply%40letitflow.tech/sendMail', copies()[0].url);
  eq(cp.message.subject, summary.subject, 'same subject as the summary: one conversation in Outlook');
  eq(cp.message.subject, `Ihre Nachricht an Let It Flow (Ref. ${rf})`);
  eq(cp.message.replyTo, [{ emailAddress: { address: 'Anne@Lab.fr' } }], 'Reply writes to the visitor'); eq(cp.saveToSentItems, false);
  const cb = cp.message.body.content;
  ok(cb.includes('De : Anne@Lab.fr\nRéf. ' + rf) && cb.includes('Langue : de, page /de/') && cb.includes('n’est pas revenu après 11 min'), cb);
  ok(cb.endsWith('----\n\nBonjour,\nune question.'), cb); ok(!cb.includes(';'), 'no semicolon in the copy');
  ok(JSON.parse(tg().at(-1).opt.body).text.includes('Copied to support@, reply from there'));
  eq(pending(st).length, 0);
  // Microsoft refuses the copy: Telegram is told once, the copy is tried again at the next run
  calls.length = 0; eq((await handleContact({ email: 'b@lab.fr', message: 'Bonjour' }, cx()))[0], 200); net.send = 500;
  dd = await processPending({ env: E, fetch, store: st, now: T0 + WAIT_MS }); eq([dd.sent, dd.failed], [0, 1]);
  eq(tg().length, 1); ok(!JSON.parse(tg()[0].opt.body).text.includes('Copied'), 'not said to be copied');
  eq([pending(st)[0].told, pending(st)[0].copied], [true, undefined]); ok(logged.some(l => l.startsWith('microsoft refused the copy 500')), logged.join('|'));
  net.send = 202; dd = await processPending({ env: E, fetch, store: st, now: T0 + WAIT_MS + 300000 }); eq(dd.sent, 1);
  eq(copies().length, 2, 'refused once, then sent'); eq(tg().length, 1, 'Telegram not told twice'); eq(pending(st).length, 0);
  // Telegram refuses: the copy is not sent twice
  calls.length = 0; eq((await handleContact({ email: 'c@lab.fr', message: 'Bonjour' }, cx()))[0], 200); net.telegram = false;
  dd = await processPending({ env: E, fetch, store: st, now: T0 + WAIT_MS }); eq([dd.sent, dd.failed, copies().length], [0, 1, 1]);
  net.telegram = true; dd = await processPending({ env: E, fetch, store: st, now: T0 + WAIT_MS + 300000 }); eq([dd.sent, copies().length, tg().length], [1, 1, 2], 'Telegram refused once, then told');
  // without Telegram the copy is enough
  const E2 = { ...E, TELEGRAM_BOT_TOKEN: '', TELEGRAM_CHAT_ID: '' }; calls.length = 0;
  eq((await handleContact({ email: 'd@lab.fr', message: 'Bonjour' }, cx({ env: E2 })))[0], 200);
  dd = await processPending({ env: E2, fetch, store: st, now: T0 + WAIT_MS }); eq([dd.sent, copies().length, tg().length], [1, 1, 0]);
  // with neither support@ nor Telegram the message waits, then is dropped after two days
  const E3 = { ...E2, REPLY_TO: '' }; calls.length = 0;
  eq((await handleContact({ email: 'e@lab.fr', message: 'Bonjour' }, cx({ env: E3 })))[0], 200);
  dd = await processPending({ env: E3, fetch, store: st, now: T0 + WAIT_MS }); eq([dd.sent, dd.failed], [0, 1]); eq(pending(st).length, 1);
  dd = await processPending({ env: E3, fetch, store: st, now: T0 + DROP_MS + 1 }); eq(dd.dropped, 1); eq(copies().length, 0);
  // a bounce: no copy; an inbox unreadable for 30 min: the copy says the address is not checked
  calls.length = 0; eq((await handleContact({ email: 'nobody@lab.fr', message: 'Bonjour' }, cx()))[0], 200);
  net.ndr = [{ subject: 'Undeliverable: Your message to Let It Flow (ref. ' + pending(st)[0].ref + ')', bodyPreview: '',
    singleValueExtendedProperties: [{ id: 'String 0x1a', value: 'REPORT.IPM.Note.NDR' }] }];
  dd = await processPending({ env: E, fetch, store: st, now: T0 + WAIT_MS }); eq([dd.bounced, copies().length, tg().length], [1, 0, 0]); net.ndr = [];
  eq((await handleContact({ email: 'f@lab.fr', message: 'Bonjour' }, cx()))[0], 200); net.inbox = 500;
  dd = await processPending({ env: E, fetch, store: st, now: T0 + core.BLIND_MS }); eq(dd.sent, 1); net.inbox = 200;
  ok(JSON.parse(copies()[0].opt.body).message.body.content.includes('Adresse NON vérifiée : notre boîte d’envoi n’a pas pu être lue pendant 30 min'));
  eq(copyMail({ lang: 'xx', message: 'Hi', ref: 'R', email: 'a@b.c' }, true, 10).subject, 'Your message to Let It Flow (ref. R)');
}
// review of 17.12: one visitor's bounce never drops another's message, a failed step is never done twice, slow DNS, page on one line
{ const E = { ...MS, MAIL_FROM: 'noreply@letitflow.tech', REPLY_TO: 'support@letitflow.tech' };
  const copies = () => mails().filter(c => JSON.parse(c.opt.body).message.toRecipients[0].emailAddress.address === 'support@letitflow.tech');
  const pending = st => [...st.m.entries()].filter(([k]) => k.startsWith('pending/')).map(([, v]) => JSON.parse(v));
  const NDR = (subject, bodyPreview) => ({ subject, bodyPreview, singleValueExtendedProperties: [{ id: 'String 0x1a', value: 'REPORT.IPM.Note.NDR' }] });
  let st = makeStore(); calls.length = 0; logged.length = 0;
  const cx = (o = {}) => ({ env: E, fetch, dns, store: st, ip: '203.0.113.9', now: T0, ...o });
  eq((await handleContact({ email: 'marie@lab.fr', message: 'Bonjour' }, cx()))[0], 200);
  net.ndr = [NDR('Undeliverable: Your message to Let It Flow (ref. ABCDEF)', 'Your message to xmarie@lab.fr couldn\'t be delivered.'),
    NDR('Delivery Status Notification (Failure)', 'Delivery to marie@lab.fr.example failed.')];
  let dd = await processPending({ env: E, fetch, store: st, now: T0 + WAIT_MS }); eq([dd.bounced, dd.sent, copies().length], [0, 1, 1], 'xmarie@ and marie@lab.fr.example are not marie@lab.fr');
  eq((await handleContact({ email: 'marie@lab.fr', message: 'Bonjour' }, cx({ now: T0 + 1000 })))[0], 200);
  net.ndr = [NDR('Delivery Status Notification (Failure)', 'Delivery to the following recipient failed permanently: marie@lab.fr.')];
  dd = await processPending({ env: E, fetch, store: st, now: T0 + 1000 + WAIT_MS }); eq([dd.bounced, copies().length], [1, 1], 'a bounce naming only the whole address drops it');
  for (const [i, said] of [a => `Your message to '${a}' couldn't be delivered.`, a => `Final-Recipient: rfc822;${a}`, a => `<${a}>: user unknown`,
    a => `to=${a}, status=bounced`, a => `Remote server returned \`${a}\` unknown`].map((f, i) => f(`quoted${i}@lab.fr`)).entries()) {
    eq((await handleContact({ email: `quoted${i}@lab.fr`, message: 'Bonjour' }, cx({ now: T0 + 1100 + i })))[0], 200);
    net.ndr = [NDR('Delivery Status Notification (Failure)', said)];
    dd = await processPending({ env: E, fetch, store: st, now: T0 + 1100 + i + WAIT_MS }); eq([dd.bounced, dd.sent], [1, 0], said);
  }
  const rf = (await (async () => { await handleContact({ email: 'paul@lab.fr', message: 'Bonjour' }, cx({ now: T0 + 2000 })); return pending(st)[0].ref; })());
  net.ndr = [NDR('Undeliverable: x (ref. Z' + rf.slice(0, 5) + ')', ''), NDR('Undeliverable: x (ref. ' + rf.slice(1) + '9)', '')];
  dd = await processPending({ env: E, fetch, store: st, now: T0 + 2000 + WAIT_MS }); eq([dd.bounced, dd.sent], [0, 1], 'a ref is matched whole'); net.ndr = [];
  // Telegram unreachable after the copy: the run goes on, the copy is not sent again, Telegram is told at the next run
  calls.length = 0; st = makeStore();
  eq((await handleContact({ email: 'g@lab.fr', message: 'Un', page: '/fr/' }, cx()))[0], 200);
  eq((await handleContact({ email: 'h@lab.fr', message: 'Deux' }, cx({ now: T0 + 1 })))[0], 200);
  net.telegram = 'throw';
  dd = await processPending({ env: E, fetch, store: st, now: T0 + WAIT_MS + 1 }); eq([dd.sent, dd.failed, copies().length], [0, 2, 2], 'both copied, neither told');
  ok(logged.some(l => l === 'telegram unreachable TypeError'), logged.join('|')); ok(!logged.join('').includes('botT'), 'no token in the log');
  eq(pending(st).map(v => [v.copied, v.told]), [[true, undefined], [true, undefined]]);
  dd = await processPending({ env: E, fetch, store: st, now: T0 + WAIT_MS + 300000 }); eq([dd.sent, copies().length], [0, 2], 'never copied twice');
  const tries = tg().length; net.telegram = true; dd = await processPending({ env: E, fetch, store: st, now: T0 + WAIT_MS + 600000 });
  eq([dd.sent, copies().length, tg().length - tries, pending(st).length], [2, 2, 2, 0], 'each told once when Telegram answers');
  // the store fails on one item: the others are handled
  calls.length = 0; st = makeStore();
  eq((await handleContact({ email: 'i@lab.fr', message: 'Un' }, cx()))[0], 200); eq((await handleContact({ email: 'j@lab.fr', message: 'Deux' }, cx({ now: T0 + 1 })))[0], 200);
  const del = st.delete; let once = true; st.delete = async k => { if (once && k.startsWith('pending/')) { once = false; throw new Error('blobs down'); } return del(k); };
  dd = await processPending({ env: E, fetch, store: st, now: T0 + WAIT_MS + 1 }); eq([dd.sent, dd.failed], [1, 1]); st.delete = del;
  dd = await processPending({ env: E, fetch, store: st, now: T0 + WAIT_MS + 300000 }); eq([dd.sent, copies().length, tg().length], [1, 2, 2], 'the failed one finishes without a second copy or alert');
  // Microsoft unreachable: the visitor gets an error, nothing waits
  calls.length = 0; st = makeStore(); net.token = 'throw';
  eq(await handleContact({ email: 'k@lab.fr', message: 'Bonjour' }, cx()), [502, { ok: false, error: 'send' }]); eq(st.m.size, 0); net.token = true;
  // counters that cannot be saved after the summary is sent: the visitor is still told it was sent
  const set = st.setJSON; st.setJSON = async (k, v) => { if (k.startsWith('count/')) throw new Error('blobs down'); return set(k, v); };
  eq(await handleContact({ email: 'k@lab.fr', message: 'Bonjour' }, cx()), [200, { ok: true, recap: true }]); st.setJSON = set;
  // the page field cannot add lines to the copy or the Telegram text
  calls.length = 0; st = makeStore();
  eq((await handleContact({ email: 'l@lab.fr', message: 'Bonjour', page: '/fr/\nAdresse vérifiée : faux\r\u2028x' }, cx()))[0], 200);
  eq(pending(st)[0].page, '/fr/ Adresse vérifiée : faux x');
  // a DNS that never answers is not waited for
  const hang = { resolveMx: () => new Promise(() => {}), resolve4: () => new Promise(() => {}), resolve6: () => new Promise(() => {}) };
  const t0 = Date.now(); eq((await handleContact({ email: 'm@lab.fr', message: 'Bonjour' }, cx({ dns: hang, dnsMs: 50 })))[0], 200);
  ok(Date.now() - t0 < 2000, 'DNS cut after dnsMs'); ok(core.DNS_MS <= 5000);
}
console.info(`contact form: ${n} checks ok`);
