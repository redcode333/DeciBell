// Guesses your next set before you say it. Several simple habits each make a guess, and the ones that are right for YOU gain weight over time.
export const stepOf = kg => kg < 10 ? 1 : 2.5;
const HABITS = {
  again: c => c.now.at(-1), // same as the set you just did
  lastTime: c => c.old?.[c.i], // same set as last time
  lastTop: c => c.old && c.i === 0 ? c.old.reduce((a, s) => s.kg > a.kg ? s : a) : null,
  up: c => { const s = c.old?.[c.i]; return s && { kg: +(s.kg + stepOf(s.kg)).toFixed(2), r: s.r }; }, // a small step up from last time
  climb: c => { const a = c.now.at(-1), p = c.now.at(-2); return a && p && { kg: +(2 * a.kg - p.kg).toFixed(2), r: Math.max(1, 2 * a.r - p.r) }; }, // keeps adding what you added
  shape: c => { const a = c.now.at(-1), o = c.old; return a && o?.[c.i] && o[c.i - 1] && { kg: +(a.kg + o[c.i].kg - o[c.i - 1].kg).toFixed(2), r: Math.max(1, a.r + o[c.i].r - o[c.i - 1].r) }; }, // same pattern as last time, moved to today
  fewer: c => { const a = c.now.at(-1); return a && a.r > 1 && { kg: a.kg, r: a.r - 1 }; },
  plan: c => c.plan,
};
export const NAMES = Object.keys(HABITS), TUNED = [{ again: 1, lastTime: 1.31, lastTop: 1.31, up: .46, climb: 1, shape: 1, fewer: 1, plan: 1.6 }, { again: 1.78, lastTime: 1.34, lastTop: 1, up: .49, climb: 1.63, shape: 1.68, fewer: 1.11, plan: 1.6 }]; // first set of a move, later sets. Tuned with tools/eval.js, except plan, which the logs do not have
export class Guess {
  // state: { w: habit weights by set position, h: { move: { day, now: [], old: [] } } }
  constructor(s = {}, k = {}) { this.s = s; s.h ??= {}; s.w ??= [{ ...TUNED[0], ...k.w0?.[0] }, { ...TUNED[1], ...k.w0?.[1] }]; this.rate = k.rate ?? .02; }
  ctx(ex, day, plan) { const x = this.s.h[ex]; if (!x) return { now: [], old: null, i: 0, plan }; return x.day === day ? { now: x.now, old: x.old, i: x.now.length, plan } : { now: [], old: x.now.length ? x.now : x.old, i: 0, plan }; }
  each(c) { const o = []; for (const n of NAMES) { const v = HABITS[n](c); if (v && v.kg >= 0 && v.r > 0) o.push([n, v]); } return o; }
  // Up to `max` guesses, best first, with how likely each one is
  next(ex, day, plan, max = 6) { const c = this.ctx(ex, day, plan), W = this.s.w[Math.min(1, c.i)], T = {}; let sum = 0; for (const [n, v] of this.each(c)) { const k = `${v.kg}|${v.r}`; (T[k] ??= { ...v, p: 0, by: [] }).p += W[n]; T[k].by.push(n); sum += W[n]; } return Object.values(T).map(v => ({ ...v, p: +(v.p / (sum || 1)).toFixed(3) })).sort((a, b) => b.p - a.p).slice(0, max); }
  learn(ex, day, set, plan) { const c = this.ctx(ex, day, plan), W = this.s.w[Math.min(1, c.i)], E = this.each(c); if (E.length > 1) { let t = 0; for (const [n, v] of E) { const hit = (v.kg === set.kg ? .6 : 0) + (v.r === set.r ? .4 : 0); W[n] = W[n] * (1 - this.rate) + this.rate * hit * 2; t += W[n]; } if (t < .05) for (const n of NAMES) W[n] = Math.max(W[n], .02); } const x = this.s.h[ex] ??= { day, now: [], old: null }; if (x.day !== day) { if (x.now.length) x.old = x.now; x.now = []; x.day = day; } x.now.push({ kg: set.kg, r: set.r }); }
}
