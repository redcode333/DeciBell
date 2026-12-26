// POST a photo or PDF of the coach's page: returns { job }. GET ?job= until it returns { text }.
import { submit, result, tidy, limit, who, body, safe, Oops, TYPES } from '../server/sarvam.js';
export const config = { api: { bodyParser: false }, maxDuration: 60 };
export default safe(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'POST') { const type = (req.headers['content-type'] || '').split(';')[0]; if (!TYPES[type]) throw new Oops('Send a JPG, PNG or PDF.', 415); limit(who(req), 8); const b = await body(req, 4.2e6); if (b.length < 200) throw new Oops('That file is empty.', 400); return res.status(202).json({ job: await submit(b, type) }); }
  if (req.method === 'GET') { const job = String(req.query?.job || ''); if (!/^[\w-]{6,80}$/.test(job)) throw new Oops('Unknown page.', 400); const md = await result(job); return res.status(200).json(md ? { text: await tidy(md) } : { wait: true }); }
  res.setHeader('Allow', 'GET, POST'); throw new Oops('Not allowed.', 405);
});
