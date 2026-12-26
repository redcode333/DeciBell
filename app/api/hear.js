// POST a short recording (30 seconds at most). Back comes what was said and what to do. Nothing is stored and the words are not logged.
import { ear } from '../server/ear.js'; import { body, limit, safe, who, Oops } from '../server/sarvam.js';
export const config = { api: { bodyParser: false } }, OK = /^audio\/(webm|wav|x-wav|ogg|mp4|mpeg)/;
export default safe(async (req, res) => {
  if (req.method !== 'POST') throw new Oops('Send a recording.', 405); const type = String(req.headers['content-type'] || ''); if (!OK.test(type)) throw new Oops('That is not a recording.', 415); limit(`h${who(req)}`, 240);
  const what = ['set', 'rest', 'home'].includes(req.query?.what) ? req.query.what : 'home'; res.setHeader('Cache-Control', 'no-store'); res.status(200).json(await ear(await body(req, 1.5e6), type.split(';')[0], { what, music: req.query?.music === '1', terms: String(req.query?.terms || '').split(',').map(t => t.trim()).filter(Boolean) }));
});
