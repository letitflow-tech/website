// Every 5 minutes on the live site: a message whose summary mail was not returned after 10 minutes goes to Telegram,
// a message whose summary bounced is dropped (netlify/lib/contact-core.mjs). Scheduled functions do not run on previews.
import { processPending } from '../lib/contact-core.mjs';
import { contactStore } from '../lib/store.mjs';

export default async () => {
  const done = await processPending({ env: process.env, fetch, store: contactStore('production') });
  console.log('contact check', JSON.stringify(done));
};

export const config = { schedule: '*/5 * * * *' };
