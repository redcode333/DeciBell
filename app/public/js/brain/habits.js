// Water, steps and food through the day. It learns the shape of YOUR day and says early if you will fall short.
const H = 24, cl = (v, a, b) => Math.min(b, Math.max(a, v));
// How much of a normal day is done by the end of each hour. Used until your own days take over.
const DAY = { steps: [0, 0, 0, 0, 0, .01, .03, .06, .12, .18, .24, .30, .37, .44, .51, .57, .64, .72, .81, .89, .95, .98, .99, 1], water: [0, 0, 0, 0, 0, 0, .03, .09, .16, .23, .30, .38, .45, .53, .60, .66, .72, .78, .84, .90, .95, .98, 1, 1] };
export class Rhythm {
  // state: { steps: { c: 24 numbers, n: days, t: usual total, v: spread } }
  constructor(s = {}) { this.s = s; }
  // One finished day: the amount in each hour
  learn(k, hours) { const T = hours.reduce((a, b) => a + b, 0); if (!(T > 0)) return; const x = this.s[k] ??= { c: [...(DAY[k] || DAY.water)], n: 0, t: T, v: .12 }; let run = 0; const a = 1 / (Math.min(x.n, 28) + 6); hours.forEach((h, i) => { run += h; x.c[i] += a * (run / T - x.c[i]); }); x.t += (T - x.t) / Math.min(x.n + 1, 14); x.n++; }
  // Where will today end? Early in the day it leans on your usual total, later on what you have really done.
  end(k, now, hour) { const x = this.s[k], c = (x?.c || DAY[k] || DAY.water), at = c[cl(Math.floor(hour) - 1, 0, 23)] ?? 0, part = cl(at + ((c[cl(Math.floor(hour), 0, 23)] ?? 1) - at) * (hour % 1), 0, 1); if (hour < 1) return x ? Math.round(x.t) : null; const add = x ? x.t * (1 - part) : null, scale = part > .05 ? now / part : null; if (add == null) return scale; if (scale == null) return now + add; const w = cl(part, 0, .8) ** 1.5; return now + (1 - w) * add + w * (scale - now); }
  // null while you are fine. Otherwise what is missing and how to spread it over the hours left
  short(k, now, hour, goal, sleep = 22) { if (now >= goal) return null; const end = this.end(k, now, hour); if (end == null || end >= goal * .95 || hour >= sleep) return null; const left = goal - now, hrs = Math.max(1, sleep - hour); return { left, end, per: left / hrs, hrs }; }
}
// When should Buddy speak up? This part learns from rewards: did you do it within an hour?
// Thompson sampling: it tries the times that worked, still tests others now and then, and goes quiet if you ignore it.
export const SLOTS = [8, 11, 14, 17, 20];
const gamma = (a, rnd) => { if (a < 1) return gamma(a + 1, rnd) * rnd() ** (1 / a); const d = a - 1 / 3, c = 1 / Math.sqrt(9 * d); for (;;) { let x; do x = Math.sqrt(-2 * Math.log(rnd() || 1e-9)) * Math.cos(2 * Math.PI * rnd()); while (1 + c * x <= 0); const v = (1 + c * x) ** 3; if (Math.log(rnd() || 1e-9) < x * x / 2 + d - d * v + d * Math.log(v)) return d * v; } };
export class Nudge {
  constructor(s = {}, rnd = Math.random) { this.s = s; this.rnd = rnd; }
  arms(k) { return this.s[k] ??= { a: SLOTS.map(() => [1.2, 2]), day: null, sent: 0 }; }
  // Pick today's time. null means stay quiet today.
  plan(k, day) { const x = this.arms(k), n = x.a.reduce((t, [a, b]) => t + a + b - 3.2, 0), best = Math.max(...x.a.map(([a, b]) => a / (a + b))); if (n > 8 && best < .22 && day % 4) return null; const v = x.a.map(([a, b]) => { const g = gamma(a, this.rnd); return g / (g + gamma(b, this.rnd)); }); return SLOTS[v.indexOf(Math.max(...v))]; }
  // did: true if it was done within an hour of the reminder. Old days slowly fade, because habits change.
  learn(k, slot, did) { const x = this.arms(k), i = SLOTS.indexOf(slot); if (i < 0) return; x.a = x.a.map(([a, b]) => [1.2 + (a - 1.2) * .985, 2 + (b - 2) * .985]); x.a[i][did ? 0 : 1]++; }
}
