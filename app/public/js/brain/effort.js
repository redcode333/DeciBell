// How hard was that set? Read from the same recording that logs it.
// The formula has no trained weights: six things that effort does to a voice, counted equally, each in a direction known from physiology. On 58 people it did as well as a trained model, so training would only have added luck.
// What we learned from real recordings, and the rules that follow:
//  1. Voices differ too much. You are compared only with your own calm voice.
//  2. Learn that calm voice in the same room. A calm voice learned in silence gives false alarms in a loud gym.
//  3. A high score is trustworthy. A low score means "cannot tell", never "easy".
// This is a guess about effort. It is not a medical measurement.
import { listen } from './sound.js';
export { listen as features };
// direction, and how much each one moves by itself when a person is calm (6 second and 3 second phrases)
const F = { pause: [1, .103, .129], gapLen: [1, .42, .881], run: [-1, .369, .379], pitch: [1, 1.132, 1.526], breath: [1, 3.683, 6.379], breathHi: [-1, 3.411, 5.513] }, KEYS = Object.keys(F), cl = (v, a, b) => Math.min(b, Math.max(a, v));
export class Effort {
  constructor(s) { this.s = { shift: 0, seen: 0, ...s }; this.calmNow = []; this.last = []; }
  get ready() { return this.calmNow.length >= 3; }
  // Rested phrases, said in this room today, before the first set
  calm(f) { if (!f || f.snr < 12 || f.sec < 1) return false; this.calmNow.push(f); if (this.calmNow.length > 8) this.calmNow.shift(); return true; }
  newSession() { this.calmNow = []; this.last = []; }
  score(f) { const C = this.calmNow, k = cl((f.sec - 3) / 3, 0, 1); let t = 0; for (const n of KEYS) { const [dir, a, b] = F[n], m = C.reduce((x, c) => x + c[n], 0) / C.length; t += cl(dir * (f[n] - m) / (b + (a - b) * k), -3, 3); } return t / KEYS.length; }
  // { hard: chance that this was clearly hard, say: true when it is safe to act on }. null when we cannot tell.
  read(f) { if (!f || !this.ready) return null; const C = this.calmNow, snr = C.reduce((a, c) => a + c.snr, 0) / C.length; if (f.snr < 12 || f.sec < 1.5 || Math.abs(f.snr - snr) > 10) return null; const z = this.score(f), k = cl((f.sec - 3) / 3, 0, 1), hard = 1 / (1 + Math.exp(-((.98 + .27 * k) * z - .26 - .12 * k + this.s.shift))); this.last.push(hard); if (this.last.length > 3) this.last.shift(); return { hard: +hard.toFixed(3), say: hard >= .6 }; }
  // Your own words teach it, but only by moving the line a little. One number, so it cannot overfit.
  teach(r, hard) { if (!r) return; const s = this.s; s.seen++; s.shift = cl(s.shift + ((hard ? 1 : 0) - r.hard) * .6 / (4 + s.seen) - s.shift * .01, -1, 1); }
}
// Put everything together. What you say and what you did count first. The voice may only add "that was hard".
export function fuse({ voice = null, said = null, got, plan }) { const miss = got != null && plan && got < plan - 1, more = got != null && plan && got > plan + 1; if (miss) return { e: cl(.85 + (plan - got) * .03, 0, 1), from: 'reps' }; if (said === 'heavy') return { e: .92, from: 'words' }; if (said === 'easy') return { e: .2, from: 'words' }; if (voice?.say) return { e: cl(voice.hard, .82, .95), from: 'voice' }; if (more) return { e: .3, from: 'reps' }; return { e: null, from: null }; }
