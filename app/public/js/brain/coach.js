// Decides what comes next. The numbers always come from your own logs and these rules. Language models only say them out loud.
import { fuse } from './effort.js';
import { stepOf } from './guess.js';
export { stepOf };
 const snap = (kg, s) => Math.max(s, Math.round(kg / s) * s), fix = n => +n.toFixed(2);
// After a set: the next weight, reps and rest, with one reason
// rest: the rest this person needs, from learn.js. voice: what effort.read() gave.
export function after({ ex, plan, got, next, i = 0, voice = null, said = null, model, rest = 90 }) {
  if (!next) return { why: 'last' }; const F = fuse({ voice, said, got: got.r, plan: plan.r }), e = F.e, step = stepOf(got.kg || 0), same = next.ex === ex, out = { ...next, rest, e, why: 'same' };
  if (e != null && e > .8) out.rest = Math.min(180, rest + 30); if (next.h) return out; if (!same || !got.kg) { if (same && !got.kg && e > .85) { out.r = Math.max(3, Math.min(next.r, got.r) - 1); out.why = 'fewer'; } return out; }
  const fit = model?.knows(ex) ? model.fits(ex, got.kg + step, next.r) : null, miss = got.r < plan.r - 1;
  if (miss || (said === 'heavy') || (e > .88 && F.from !== 'voice')) { const drop = miss ? Math.min(.2, .05 + (plan.r - got.r) * .025) : .05; out.kg = Math.min(got.kg - step, snap(got.kg * (1 - drop), step)); if (out.kg <= 0) { out.kg = got.kg; out.r = Math.max(3, next.r - 2); } out.why = miss ? 'missed' : 'heavy'; }
  // The sound of your voice alone never drops the weight. It holds it and gives you more rest.
  else if (e > .8) { out.kg = got.kg; out.why = 'sounded'; }
  else if ((said === 'easy' || F.from === 'reps' && e < .5) && (fit == null || fit > .4)) { out.kg = got.kg + step; out.why = 'easy'; }
  else out.kg = got.kg; out.kg = fix(out.kg); return out;
}
// First set of a move. You go up only after every set reached the target, and down only after two short sessions in a row.
// past: earlier sessions of this move, oldest first, each a list of { kg, r }
export function first(past, { kg: planKg, r = 8 }) { const L = past.filter(s => s.length); if (!L.length) return { kg: planKg, why: 'plan' }; const top = s => Math.max(...s.map(x => x.kg)), ok = s => s.filter(x => x.kg === top(s)).every(x => x.r >= r), A = L.at(-1), kg = top(A), step = stepOf(kg), B = L.at(-2), short = s => s.filter(x => x.kg === top(s)).some(x => x.r < r - 2); if (ok(A) && A.filter(x => x.kg === kg).length > 1) return { kg: fix(kg + step), last: A.find(x => x.kg === kg), why: 'up' }; if (short(A) && B && short(B) && top(B) === kg) return { kg: fix(snap(kg * .9, step)), last: A.find(x => x.kg === kg), why: 'down' }; return { kg, last: A.find(x => x.kg === kg), why: 'hold' }; }
// Rest ends when its time is up. If you still sound out of breath, it waits up to a minute more. Sounding calm never cuts it short, because a calm voice proves nothing.
export const rested = ({ sec, voice, target = 90 }) => sec >= 240 || (sec >= target && !(voice?.say && sec < target + 60));
const FAM = [['press', /bench|chest press|push.?up|dip|floor press/i], ['fly', /fly|flye|pec/i], ['row', /row/i], ['pull', /pull.?up|chin.?up|pull.?down/i], ['squat', /squat|leg press|hack/i], ['hinge', /deadlift|hinge|hip thrust|bridge|good morning|swing/i], ['lunge', /lunge|split|step.?up/i], ['ohp', /overhead|shoulder press|military|arnold/i], ['raise', /raise|face pull/i], ['curl', /curl/i], ['tri', /tricep|pushdown|skull|extension/i], ['core', /plank|crunch|sit.?up|climber|leg raise|knee raise/i]];
export const family = n => /leg curl|hamstring curl/i.test(n) ? 'legcurl' : /leg extension/i.test(n) ? 'legext' : (FAM.find(f => f[1].test(n)) || [''])[0];
// "Bench is taken": same muscle, same kind of push or pull, different equipment, and Buddy can show it
export function swap(name, list, { skip = [], poseOf = () => '', known = () => false, classics = [] } = {}) { const me = list.find(m => m.n === name) || list.find(m => m.n.toLowerCase().includes(name.toLowerCase())), mus = me?.m, fam = family(name), eq = me?.eq; return list.filter(m => m.n !== name && m.n !== me?.n && !skip.includes(m.n) && (!mus || m.m === mus) && family(m.n) === fam && m.eq !== eq && m.pt !== 'Stretch').map(m => ({ m, s: (known(m.n) ? 3 : 0) + (classics.includes(m.n) ? 2 : 0) + (poseOf(m.n, m.eq, m.pt) ? 1.5 : 0) + (m.lv === 'Easy' ? .5 : m.lv === 'Hard' ? -1 : 0) - m.n.length / 60 })).sort((a, b) => b.s - a.s).slice(0, 3).map(x => x.m); }
const cost = s => (s.h ? s.h : s.r * 3.5) + 20;
// "I only have 20 minutes": first shorter rest, then fewer sets, and every move keeps at least one
export function squeeze(sets, minutes) { const T = minutes * 60, time = (S, rest) => S.reduce((a, s) => a + cost(s) + rest, 0) - (S.length ? rest : 0); let S = [...sets]; for (const rest of [90, 75, 60]) if (time(S, rest) <= T) return { sets: S, rest, cut: 0 }; while (S.length > 1 && time(S, 60) > T) { const n = {}; S.forEach(s => { n[s.ex] = (n[s.ex] || 0) + 1; }); const many = Math.max(...Object.values(n)); let k = S.length - 1; if (many > 1) while (n[S[k].ex] < many) k--; S.splice(k, 1); } return { sets: S, rest: 60, cut: sets.length - S.length }; }
const HURT = { shoulder: /press|raise|dip|push.?up|fly|flye|upright|handstand|pull.?up|pulldown|snatch|jerk|overhead|lateral|front/i, back: /deadlift|row|good morning|squat|swing|hyperext|clean|snatch/i, knee: /squat|lunge|leg press|leg ext|jump|step|split|pistol|hack/i, elbow: /curl|tricep|skull|pushdown|dip|extension|press|pull.?up/i, wrist: /curl|push.?up|press|handstand|clean|front squat|plank/i, neck: /shrug|neck|overhead|sit.?up|crunch/i, hip: /squat|lunge|deadlift|thrust|swing|leg raise/i, ankle: /calf|jump|squat|lunge|run|skip/i };
export const PARTS = Object.keys(HURT);
// "My shoulder hurts": drop what loads it. Buddy never guesses the injury.
export function hurts(sets, part) { const R = HURT[part]; if (!R) return { sets, out: [] }; const keep = sets.filter(s => !R.test(s.ex) || (part !== 'elbow' && /leg/i.test(s.ex) && !['knee', 'hip', 'back', 'ankle'].includes(part))); return { sets: keep, out: [...new Set(sets.filter(s => !keep.includes(s)).map(s => s.ex))] }; }
