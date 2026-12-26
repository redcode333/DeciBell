// Learns the shortest rest that still lets YOU keep your reps. One number for big moves, one for small ones.
// This is reinforcement learning kept small on purpose: a safe range, a strong starting point, and a reward we can check.
export const RESTS = [60, 75, 90, 105, 120, 150, 180];
const sig = z => 1 / (1 + Math.exp(-z)), cl = (v, a, b) => Math.min(b, Math.max(a, v));
export const big = ex => /squat|deadlift|bench|press|row|pull.?up|chin.?up|dip|lunge|thrust|handstand|lever/i.test(ex) && !/leg press calf|pushdown|extension/i.test(ex);
export class Rest {
  // need: the rest where you keep your reps half of the time. p: how unsure we are.
  constructor(s = {}, rnd = Math.random) { this.s = s; this.rnd = rnd; }
  of(ex) { const k = big(ex) ? 'big' : 'small'; return this.s[k] ??= { need: k === 'big' ? 75 : 45, p: 25 * 25, n: 0 }; }
  kept(x, rest) { return sig((rest - x.need) / 22); }
  // Rest that keeps your reps about 85% of the time. try: explore a little around it, never by more than 15 seconds.
  pick(ex, { hard = false, explore = true } = {}) { const x = this.of(ex); let r = x.need + 38; if (explore && x.n >= 3) r += (this.rnd() - .6) * 30; if (hard) r += 30; return RESTS.reduce((a, b) => Math.abs(b - r) < Math.abs(a - r) ? b : a); }
  // kept: did the next set at the same weight reach the goal, or at least match the set before?
  learn(ex, rest, kept) { if (!(rest >= 20 && rest <= 400)) return; const x = this.of(ex), m = this.kept(x, rest), g = 1 / 22, S = x.p * g * g * m * (1 - m) + 1, K = x.p * g / S; x.p = Math.max(36, x.p - K * K * m * (1 - m) * S + 2); x.need = cl(x.need - K * ((kept ? 1 : 0) - m), 15, 140); x.n++; }
}
