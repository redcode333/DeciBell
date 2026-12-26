// Checks the effort reading on your own Voice lab file: node tools/voice-eval.js decibell-voice-....json
import fs from 'node:fs'; import { Effort } from '../public/js/brain/effort.js';
const C = process.argv.slice(2).flatMap(f => JSON.parse(fs.readFileSync(f, 'utf8')).clips), days = [...new Set(C.map(c => c.day))], out = [[], [], [], []]; let skipped = 0;
for (const d of days) { const T = C.filter(c => c.day === d), calm = T.filter(c => c.k === 0); for (const c of T) { const e = new Effort(); calm.filter(x => x !== c).forEach(x => e.calm(x.f)); const r = e.read(c.f); r ? out[c.k].push(r) : skipped++; } }
const pc = a => a.length ? `${Math.round(100 * a.filter(r => r.say).length / a.length)}% called hard (${a.length} clips)` : 'no clips yet';
console.log(`${C.length} clips, ${days.length} days, ${skipped} could not be compared`); ['Calm, should be near 0', 'Easy set', 'Hard set', 'My limit, should be high'].forEach((n, i) => console.log(`${n}: ${pc(out[i])}`)); if (out[0].length < 12 || out[2].length + out[3].length < 12) console.log('Too few clips to trust these numbers. Aim for 12 calm and 12 hard, over 3 days.');
