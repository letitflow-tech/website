// Tests of the contact form (Microsoft, Telegram, DNS and storage are stand-ins, nothing leaves the machine): npm test
import assert from 'node:assert/strict';
const base = (process.argv[2] || new URL('..', import.meta.url).href).replace(/\/$/, '');
const core = await import(base + '/netlify/lib/contact-core.mjs');
const { handleContact, processPending, recap, receivesMail, WAIT_MS, DROP_MS } = core;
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
  if (url.startsWith('https://login.microsoftonline.com/')) return net.token ? res(200, { access_token: 'AT' }) : res(401, { error: 'invalid_client', error_codes: [7000215] });
  if (url.endsWith('/sendMail')) return res(net.send, net.send === 202 ? {} : { error: { code: net.sendCode } });
  if (url.includes('/mailFolders/inbox/messages')) return res(net.inbox, { value: net.ndr });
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
// Zammad: each message becomes a ticket, its number is in the summary, the ticket is closed when the address bounces
{ const z = { send: 202, sendCode: '', ndr: [], down: false, next: 7 }, zc = [];
  const res = (status, body) => ({ ok: status >= 200 && status < 300, status, json: async () => body });
  const f3 = async (url, opt = {}) => {
    url = String(url); const body = url.startsWith('https://login.') || !opt.body ? null : JSON.parse(opt.body);
    zc.push({ url, method: opt.method || 'GET', headers: opt.headers || {}, body });
    if (url.startsWith('https://login.microsoftonline.com/')) return res(200, { access_token: 'AT' });
    if (url.endsWith('/sendMail')) return res(z.send, z.send === 202 ? {} : { error: { code: z.sendCode } });
    if (url.includes('/mailFolders/inbox/messages')) return res(200, { value: z.ndr });
    if (url.startsWith('https://api.telegram.org/')) return res(200, { ok: true });
    if (url.startsWith('https://lif.zammad.test/api/v1/')) {
      if (z.down) throw err('ECONNREFUSED');
      if (url.endsWith('/api/v1/tickets') && opt.method === 'POST') { const id = z.next++; return res(201, { id, number: String(31000 + id) }); }
      if (/\/api\/v1\/tickets\/\d+$/.test(url) && opt.method === 'PUT') return res(200, { id: +url.split('/').pop() });
      if (url.endsWith('/api/v1/ticket_articles') && opt.method === 'POST') return res(201, { id: 99 });
      if (url.endsWith('/api/v1/tags/add') && opt.method === 'POST') return res(201, true);
    }
    throw new Error('unexpected ' + url);
  };
  const ndrOf = subject => ({ subject, bodyPreview: 'Delivery has failed', singleValueExtendedProperties: [{ id: 'String 0x1a', value: 'REPORT.IPM.Note.NDR' }] });
  const tgz = () => zc.filter(c => c.url.startsWith('https://api.telegram.org/'));
  const ZE = { ...MS, MAIL_FROM: 'noreply@letitflow.tech', REPLY_TO: 'support@letitflow.tech', ZAMMAD_URL: ' https://lif.zammad.test/ ', ZAMMAD_TOKEN: ' ZT\n' };
  const st = makeStore(), zctx = (o = {}) => ({ env: ZE, fetch: f3, dns, store: st, ip: '203.0.113.20', now: T0, ...o });

  // the summary with a ticket: Zammad's hook in the subject, the number in words, in every language
  const rt = recap('fr', 'Bonjour', '31007', 'Ticket#'); eq(rt.subject, 'Votre demande à Let It Flow [Ticket#31007]');
  ok(rt.body.includes('nous vous répondrons prochainement. Votre demande porte le numéro 31007.\n\n> Bonjour'), rt.body);
  for (const L of ['en', 'fr', 'de', 'es', 'it', 'ro']) { const x = recap(L, 'x', '31007', 'Ticket#');
    ok(x.subject.endsWith(' [Ticket#31007]') && x.body.includes(' 31007.\n\n> x') && !/[;{}]/.test(x.body + x.subject), L + ': ' + x.subject); }
  eq(recap('fr', 'x', 'K7Q2ZP').subject, 'Votre message à Let It Flow (réf. K7Q2ZP)', 'without Zammad: as before');

  // a message: the ticket first (customer guessed from the address, type web, no agent notification yet), then the summary
  eq(await handleContact({ email: 'Anne@Lab.fr', message: '\nBonjour, une question sur les dies.\nMerci', lang: 'fr', page: '/fr/' }, zctx()), [200, { ok: true, recap: true }]);
  const create = zc.find(c => c.url === 'https://lif.zammad.test/api/v1/tickets');
  eq([create.method, create.headers.authorization, create.headers['x-zammad-suppress-notifications']], ['POST', 'Token token=ZT', 'true']);
  eq([create.body.customer_id, create.body.group, create.body.title], ['guess:Anne@Lab.fr', 'Users', 'Bonjour, une question sur les dies.']);
  eq(create.body.article, { subject: 'Bonjour, une question sur les dies.', body: 'Bonjour, une question sur les dies.\nMerci\n\n(letitflow.tech, fr, /fr/)',
    type: 'web', sender: 'Customer', internal: false, content_type: 'text/plain' });
  ok(zc.indexOf(create) < zc.findIndex(c => c.url.endsWith('/sendMail')), 'the ticket first, then the summary');
  const sm = zc.find(c => c.url.endsWith('/sendMail')).body.message;
  eq(sm.subject, 'Votre demande à Let It Flow [Ticket#31007]'); ok(sm.body.content.includes('Votre demande porte le numéro 31007.'));
  eq(sm.replyTo, [{ emailAddress: { address: 'support@letitflow.tech' } }]);
  const pv = JSON.parse([...st.m.entries()].find(([k]) => k.startsWith('pending/'))[1]);
  eq([pv.ref, pv.ticket, pv.hook], ['31007', { id: 7, number: '31007' }, 'Ticket#']); eq(tgz().length, 0);

  // the address answers: a note in the ticket, Telegram with the ticket and its link, the ticket stays open
  zc.length = 0; let dz = await processPending({ env: ZE, fetch: f3, store: st, now: T0 + WAIT_MS + 60000 }); eq(dz.sent, 1);
  const note = zc.find(c => c.url.endsWith('/api/v1/ticket_articles')).body;
  eq([note.ticket_id, note.type, note.internal, note.body], [7, 'note', true, 'Address checked: the summary sent to it was not returned after 11 min.']);
  const tz = tgz()[0].body.text;
  ok(tz.startsWith('Message from letitflow.tech (fr, /fr/, ticket 31007)\nReply to: Anne@Lab.fr\nAddress checked') && tz.endsWith('\nhttps://lif.zammad.test/#ticket/zoom/7\n\nBonjour, une question sur les dies.\nMerci'), tz);
  ok(!zc.some(c => c.method === 'PUT'), 'a checked ticket stays open');

  // the bounce is found by [Ticket#number], closing bracket included: 31008 is not 310080
  zc.length = 0; eq((await handleContact({ email: 'nobody@lab.fr', message: 'Bonjour' }, zctx({ now: T0 + 1000 })))[0], 200);
  z.ndr = [ndrOf('Undeliverable: Votre demande à Let It Flow [Ticket#310080]')];
  dz = await processPending({ env: ZE, fetch: f3, store: st, now: T0 + WAIT_MS + 2000 }); eq([dz.bounced, dz.sent], [0, 1], '31008 is not 310080');
  zc.length = 0; eq((await handleContact({ email: 'nobody@lab.fr', message: 'Bonjour' }, zctx({ now: T0 + 3000 })))[0], 200);
  z.ndr = [ndrOf('Undeliverable: Votre demande à Let It Flow [Ticket#31009]')];
  dz = await processPending({ env: ZE, fetch: f3, store: st, now: T0 + WAIT_MS + 4000 }); eq([dz.bounced, dz.sent], [1, 0]); z.ndr = [];
  const put = zc.find(c => c.method === 'PUT'); eq([put.url, put.body.state, put.body.article.internal], ['https://lif.zammad.test/api/v1/tickets/9', 'closed', true]);
  ok(put.body.article.body.startsWith('The summary sent to nobody@lab.fr came back undeliverable'), put.body.article.body);
  eq(zc.find(c => c.url.endsWith('/api/v1/tags/add')).body, { item: 'not-verified', object: 'Ticket', o_id: 9 });
  eq(tgz().length, 0, 'no Telegram for an address that bounced');

  // Microsoft refuses the address: no summary, the visitor is told, the ticket is closed
  zc.length = 0; z.send = 400; z.sendCode = 'ErrorInvalidRecipients';
  eq(await handleContact({ email: 'c@lab.fr', message: 'Bonjour' }, zctx()), [400, { ok: false, error: 'email' }]);
  const put2 = zc.find(c => c.method === 'PUT'); ok(put2 && put2.url.endsWith('/tickets/10') && put2.body.article.body.startsWith('Microsoft refused this address'));
  z.send = 202; z.sendCode = '';

  // Zammad down when the message comes: random reference in the summary, the ticket is made at the check
  zc.length = 0; logged.length = 0; z.down = true;
  eq((await handleContact({ email: 'd@lab.fr', message: 'Zammad en panne', lang: 'fr' }, zctx({ now: T0 + 5000 })))[0], 200);
  ok(/\(réf\. [A-HJ-NP-Z2-9]{6}\)$/.test(zc.find(c => c.url.endsWith('/sendMail')).body.message.subject), 'Zammad down: a random reference');
  ok(logged.some(l => l === 'zammad unreachable POST /api/v1/tickets ECONNREFUSED'), logged.join('|')); ok(!logged.join('').includes('ZT'), 'no token in the log');
  z.down = false; dz = await processPending({ env: ZE, fetch: f3, store: st, now: T0 + WAIT_MS + 6000 }); eq(dz.sent, 1);
  const tz3 = tgz().at(-1).body.text; ok(/\(fr, \/, ticket 31011, summary ref\. [A-HJ-NP-Z2-9]{6}\)/.test(tz3) && tz3.includes('\nhttps://lif.zammad.test/#ticket/zoom/11\n'), tz3);

  // Telegram down: the ticket and its note are kept for the next run, the note is not written twice
  zc.length = 0; eq((await handleContact({ email: 'f@lab.fr', message: 'Bonjour' }, zctx({ now: T0 + 7000 })))[0], 200);
  const f4 = async (url, opt) => String(url).startsWith('https://api.telegram.org/') ? res(502, {}) : f3(url, opt);
  dz = await processPending({ env: ZE, fetch: f4, store: st, now: T0 + WAIT_MS + 8000 }); eq(dz.failed, 1);
  dz = await processPending({ env: ZE, fetch: f3, store: st, now: T0 + WAIT_MS + 308000 }); eq(dz.sent, 1);
  eq(zc.filter(c => c.url.endsWith('/api/v1/ticket_articles')).length, 1, 'one note only');

  // without Microsoft: the ticket, then Telegram; Zammad alone is enough, nothing working is an error
  zc.length = 0; const ZO = { ZAMMAD_URL: 'https://lif.zammad.test', ZAMMAD_TOKEN: 'ZT' };
  eq(await handleContact({ email: 'e@lab.fr', message: 'Sans Microsoft' }, { env: { ...TG, ...ZO }, fetch: f3, dns, store: makeStore() }), [200, { ok: true }]);
  eq(tgz()[0].body.text, 'Message from letitflow.tech (en, /, ticket 31013)\nReply to: e@lab.fr\nhttps://lif.zammad.test/#ticket/zoom/13\n\nSans Microsoft');
  eq(await handleContact({ email: 'e@lab.fr', message: 'Zammad seul' }, { env: ZO, fetch: f3, dns, store: makeStore() }), [200, { ok: true }]);
  z.down = true; eq(await handleContact({ email: 'e@lab.fr', message: 'Bonjour' }, { env: ZO, fetch: f3, dns, store: makeStore() }), [502, { ok: false, error: 'send' }]);
  z.down = false;
  zc.length = 0; await core.createTicket(ZE, f3, { email: 'g@lab.fr', message: 'x'.repeat(100), lang: 'en', page: '' });
  eq(zc[0].body.title, 'x'.repeat(79) + '…', 'long first line: the title is cut'); }
console.info(`contact form: ${n} checks ok`);
