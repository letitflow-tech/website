/* Guide pages: "Contact us" opens the home page's contact form under the buttons.
   Same request as js/main.js (initContact): /api/contact mails the visitor a summary and passes the message on to us.
   The words come from the form's data attributes, written in the page's language by tools/build_guides.py. */
(function () {
  const panel = document.getElementById('guide-contact');
  const form = document.getElementById('contact-form');
  if (!panel || !form) return;
  const openers = [...document.querySelectorAll('[data-contact-open]')];
  const status = document.getElementById('cf-status');
  const send = document.getElementById('cf-send');
  const say = (key, err) => { status.textContent = form.dataset[key]; status.classList.toggle('is-error', !!err); status.hidden = false; };

  const show = on => {
    panel.hidden = !on;
    openers.forEach(o => o.setAttribute('aria-expanded', String(on)));
    if (on) {
      panel.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      setTimeout(() => document.getElementById('cf-email').focus({ preventScroll: true }), 60);
    }
  };
  openers.forEach(o => o.addEventListener('click', e => {
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;   // a modified click still opens the mail app
    e.preventDefault(); show(panel.hidden);
  }));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || panel.hidden || !panel.contains(document.activeElement)) return;
    show(false); if (openers[0]) openers[0].focus();
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const agent = e.agentInvoked && e.respondWith;
    if (!form.reportValidity()) {
      if (agent) e.respondWith(Promise.resolve('Not sent: the email address or the message is missing or not valid.'));
      return;
    }
    send.disabled = true; say('sending');
    const data = { email: form.email.value.trim(), message: form.message.value.trim(), website: document.getElementById('cf-web').value,
                   lang: (document.documentElement.lang || 'en').slice(0, 2), page: location.pathname };
    const job = (async () => {
      try {
        const r = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
        const res = await r.json().catch(() => ({}));
        if (!r.ok || res.ok !== true) throw Object.assign(new Error('send'), { why: res.error });
        form.reset(); say(res.recap ? 'sentRecap' : 'sent');
        return res.recap ? `Sent. A summary was emailed to ${data.email}, and the Let It Flow team will reply to that address.`
                         : `Sent. The Let It Flow team will reply by email to ${data.email}.`;
      } catch (err) {
        if (err.why === 'domain' || err.why === 'email') {
          say('badAddress', true); form.email.focus();
          return `Not sent: ${data.email} cannot receive email. A working address is needed for the reply.`;
        }
        say(err.why === 'limit' ? 'limit' : 'error', true);
        return err.why === 'limit' ? 'Not sent: the daily limit for this address is reached. The address support@letitflow.tech can be used instead.'
                                   : 'Not sent: the server did not accept the message. The address support@letitflow.tech can be used instead.';
      } finally {
        send.disabled = false;
      }
    })();
    if (agent) e.respondWith(job);
  });
  // an agent that fills the contact form opens the panel that holds it
  if (document.modelContext && document.modelContext.addEventListener) {
    document.modelContext.addEventListener('toolactivated', ({ toolName }) => { if (toolName === 'send_message' && panel.hidden) show(true); });
  }

  const copy = document.getElementById('cf-copy');
  copy.addEventListener('click', async () => {
    const addr = 'support@letitflow.tech';
    let done = false;
    try { await navigator.clipboard.writeText(addr); done = true; } catch (err) {
      const tmp = document.createElement('textarea'); tmp.value = addr; tmp.setAttribute('readonly', '');
      tmp.style.position = 'fixed'; tmp.style.opacity = '0'; document.body.appendChild(tmp); tmp.select();
      try { done = document.execCommand('copy'); } catch (e2) { done = false; }
      tmp.remove();
    }
    if (!done) return;
    copy.textContent = form.dataset.copied;
    clearTimeout(copy._t); copy._t = setTimeout(() => { copy.textContent = form.dataset.copy; }, 2500);
  });
})();
