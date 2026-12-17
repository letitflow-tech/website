// POST /api/contact-check: runs the same check by hand on a deploy preview, where scheduled functions do not run.
// It respects the 10-minute wait and only touches the preview store. On the live site it does not exist (404).
import { processPending } from '../lib/contact-core.mjs';
import { contactStore } from '../lib/store.mjs';

export default async (req, context) => {
  const where = context?.deploy?.context ?? 'production';
  if (where === 'production') return new Response('Not found', { status: 404 });
  if (req.method !== 'POST') return new Response('', { status: 405 });
  return Response.json(await processPending({ env: process.env, fetch, store: contactStore(where) }));
};

export const config = { path: '/api/contact-check', rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
