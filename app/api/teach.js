// "Hey Buddy, teach me this." Gives back up to three videos, best first.
import { limit, who, safe, Oops } from '../server/sarvam.js';
import { teach } from '../server/youtube.js';
export const config = { maxDuration: 30 };
export default safe(async (req, res) => {
  if (req.method !== 'GET') throw new Oops('Not allowed.', 405); limit('t' + who(req), 40);
  const ex = String(req.query.ex || '').replace(/[^\p{L}\p{M}\p{N} ()/,'-]/gu, '').trim().slice(0, 70), l = /^[a-z]{2,3}(-IN)?$/.test(req.query.lang) ? req.query.lang.split('-')[0].replace(/^od$/, 'or') : 'en'; if (ex.length < 2) throw new Oops('Which exercise?', 400);
  const r = await teach(ex, l); res.setHeader('Cache-Control', r.videos.length ? 'public, s-maxage=86400' : 'no-store'); res.status(200).json(r);
});
