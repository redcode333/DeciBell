// What you have shown you can lift. Most sets stop before your limit, so this is a safe floor, not your true maximum.
export const one = (kg, r) => kg * (1 + Math.min(r, 15) / 30);
export class Strength {
  constructor(state = {}) { this.s = state; }
  learn(ex, { kg, r, day }) { if (!(kg > 0) || !(r > 0)) return; const v = one(kg, r), x = this.s[ex] ??= { top: v, day, n: 0, kg, r }, now = this.top(ex, day); if (v >= now) { x.top = v; x.day = day; } x.kg = kg; x.r = r; x.n++; x.seen = day; }
  // Fades slowly: nothing for two weeks, then about 1% a week, never more than 25%
  top(ex, day) { const x = this.s[ex]; return x ? x.top * Math.max(.75, 1 - Math.max(0, (day ?? x.seen) - x.day - 14) / 7 * .01) : null; }
  knows(ex) { return this.s[ex]; }
  // Is this weight and rep count believable? 1 is normal, near 0 is far above anything you have done
  fits(ex, kg, r, day) { const t = this.top(ex, day); return t ? 1 / (1 + Math.exp((one(kg, r) / t - 1.12) * 30)) : 1; }
}
