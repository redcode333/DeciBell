// GET ?text=&lang=ta : Buddy says one short line. Languages he cannot speak get a 204, and the app shows the text instead.
import { speak, limit, safe, who, Oops } from '../server/sarvam.js';
const CODE = { hi: 'hi-IN', en: 'en-IN', bn: 'bn-IN', ta: 'ta-IN', te: 'te-IN', mr: 'mr-IN', gu: 'gu-IN', kn: 'kn-IN', ml: 'ml-IN', pa: 'pa-IN', od: 'od-IN' };
export default safe(async (req, res) => {
  if (req.method !== 'GET') throw new Oops('Not allowed.', 405); const text = String(req.query?.text || '').trim(), code = CODE[req.query?.lang]; if (!text || text.length > 220) throw new Oops('One short line only.', 400); if (!code) return res.status(204).end(); limit(`s${who(req)}`, 200);
  const b = await speak(text, code); res.setHeader('Content-Type', 'audio/mpeg'); res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=2592000'); res.status(200).send(b);
});
