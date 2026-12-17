// Where waiting messages and daily counters are kept: Netlify Blobs, one store for the live site, one for previews.
// The store is opened on first use only, so a message that goes straight to Telegram never needs it.
import { getStore } from '@netlify/blobs';

export function contactStore(deployContext = 'production') {
  let s;
  const open = () => (s ??= getStore({ name: deployContext === 'production' ? 'contact' : 'contact-test', consistency: 'strong' }));
  return {
    get: (...a) => open().get(...a), setJSON: (...a) => open().setJSON(...a),
    delete: (...a) => open().delete(...a), list: (...a) => open().list(...a),
  };
}
