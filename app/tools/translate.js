// Fills data/lang/<id>.json with Sarvam Translate, for all 21 languages besides Hindi and English. Run it yourself: node --env-file=.env.local tools/translate.js [ta bn ...]
// It only fills what is missing, so a line fixed by a native speaker is never overwritten. A line that lost a number, a gap or a name is thrown away and stays in English.
import { readFile, writeFile, mkdir } from 'node:fs/promises'; import { translate } from '../server/sarvam.js'; import { TEXT } from '../public/js/brain/say.js'; import { PHRASES } from '../public/js/lang/hindi.js';
export const CODE = { bn: 'bn-IN', ta: 'ta-IN', te: 'te-IN', mr: 'mr-IN', gu: 'gu-IN', kn: 'kn-IN', ml: 'ml-IN', pa: 'pa-IN', od: 'od-IN', as: 'as-IN', ur: 'ur-IN', ne: 'ne-IN', kok: 'kok-IN', mai: 'mai-IN', doi: 'doi-IN', ks: 'ks-IN', sd: 'sd-IN', mni: 'mni-IN', brx: 'brx-IN', sat: 'sat-IN', sa: 'sa-IN' };
const NUM = ['{0} of {1} sets', '{0} sets', '{0} reps', '{0} sec', '{0} min', 'Set {0} of {1}', '{0} days', 'of {0} L. Tap to change.', '{0} L of water to go.', '{0} steps today'], DIR = ['{by}', '{dir}'];
// Gaps, names and units travel as short codes that a translator leaves alone
const KEEP = /\{\w+\}|Decibell|Buddy|Sarvam|\bkg\b/g; export const hide = s => { const k = []; return [s.replace(KEEP, x => `X${k.push(x) + 10}`), k]; };
export const show = (t, k) => { const seen = []; const o = t.replace(/X\s?(\d\d)/g, (_, i) => { seen.push(+i - 11); return k[+i - 11] ?? '?'; }); return seen.length === k.length && new Set(seen).size === k.length && !o.includes('?X') ? o : null; };
export async function one(s, code, f) { const [h, k] = hide(s), t = await translate(h, code, f), o = show(t, k), d = x => (x.replace(KEEP, '').match(/\d+/g) || []).sort().join(); return o && d(o) === d(s) ? o : null; }
if (process.argv[1]?.endsWith('translate.js')) {
  const ask = process.argv.slice(2), dir = new URL('../public/data/lang/', import.meta.url); await mkdir(dir, { recursive: true });
  for (const id of ask.length ? ask : Object.keys(CODE)) { if (!CODE[id]) { console.log('unknown language', id); continue; } const at = new URL(`${id}.json`, dir), P = JSON.parse(await readFile(at, 'utf8').catch(() => '{"draft":true,"say":{},"menu":{}}')); let n = 0, bad = 0;
    const jobs = [...Object.entries(TEXT).filter(([k, t]) => !P.say[k] && !DIR.some(d => t.includes(d))).map(([k, t]) => ['say', k, t]), ...[...PHRASES, ...NUM].filter(t => !P.menu[t]).map(t => ['menu', t, t])];
    for (const [w, k, t] of jobs) { try { const o = await one(t, CODE[id]); if (o) { P[w][k] = o; n++; } else bad++; } catch (e) { if (e.status === 503) throw e; bad++; await new Promise(r => setTimeout(r, 4000)); } if ((n + bad) % 25 === 0) await writeFile(at, JSON.stringify(P, null, 1)); }
    await writeFile(at, JSON.stringify(P, null, 1)); console.log(id, 'added', n, 'left in English', bad); }
}
