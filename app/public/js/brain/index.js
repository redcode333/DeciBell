// One object for the whole brain. It runs on the phone, works offline and saves as plain JSON.
import { Strength } from './strength.js'; import { Guess } from './guess.js'; import { Effort, features, fuse } from './effort.js'; import { bodyFirst, bodyAfter } from './calis.js'; import { Rhythm, Nudge } from './habits.js'; import { Rest } from './learn.js'; import { Music, isRecord } from './music.js'; import { Words } from './words.js'; import { patterns } from './patterns.js'; import { card } from './screen.js'; import { parseFood, usual, fill } from './food.js'; import { understand } from './hear.js'; import { first, after, rested, swap, squeeze, hurts } from './coach.js'; import { intent, numbers, tokens } from './intent.js'; import { say } from './say.js'; import { check, TOOLS } from './tools.js';
export { isRecord, patterns, card, features, fuse, parseFood, usual, fill, bodyFirst, rested, swap, squeeze, hurts, intent, numbers, tokens, say, check, TOOLS };
export class Brain {
  constructor(s = {}) { this.strength = new Strength(s.strength); this.guess = new Guess(s.guess); this.effort = new Effort(s.effort); this.rest = new Rest(s.rest); this.rhythm = new Rhythm(s.rhythm); this.nudge = new Nudge(s.nudge); this.music = new Music(s.music); this.words = new Words(s.words); }
  save() { return { v: 3, strength: this.strength.s, guess: this.guess.s, effort: this.effort.s, rest: this.rest.s, rhythm: this.rhythm.s, nudge: this.nudge.s, music: this.music.s, words: this.words.s }; }
  // Rebuild from the log: [[day, move, kg, reps], ...], oldest first
  static from(log, old = {}) { const b = new Brain({ effort: old.effort, rest: old.rest, rhythm: old.rhythm, nudge: old.nudge, music: old.music, words: old.words }); for (const [day, ex, kg, r] of log) b.learn(ex, { kg: kg || 0, r, day }); return b; }
  learn(ex, { kg, r, day, plan }) { if (!(r > 0)) return; this.guess.learn(ex, day, { kg: kg || 0, r }, plan); this.strength.learn(ex, { kg, r, day }); }
  // What you will most likely say next, best first
  next(ex, day, plan) { return this.guess.next(ex, day, plan); }
  // Turn the numbers that were heard into a set, or into one short question
  hear(said, { ex, day, plan, body = false, noise = .3, lang }) { const p = plan || {}; if (!said.spare?.length && said.kg == null && said.r == null) return { kg: body ? undefined : p.kg, r: p.r, sure: 1, ask: null }; const u = understand(said, { ex, day, body, noise, lang, planKg: p.kg, planR: p.r, lastKg: this.strength.knows(ex)?.kg, model: this.strength, guesses: this.next(ex, day, p.r ? { kg: p.kg || 0, r: p.r } : undefined) }); return { ...u, kg: body ? undefined : u.kg ?? p.kg, r: u.r ?? p.r }; }
  first(past, plan) { return first(past, plan); }
  // Weights: next weight. Bodyweight and holds: next goal. Both use the rest you need.
  after(o) { const rest = this.rest.pick(o.ex); if (o.got.kg) return after({ ...o, rest, model: this.strength }); if (!o.next) return { why: 'last' }; const goal = o.plan.h ?? o.plan.r, F = fuse({ voice: o.voice, said: o.said, got: o.got.h ?? o.got.r, plan: goal }), s = { ex: o.ex, hold: o.plan.h != null }, same = o.next.ex === o.ex; if (!same) return { ...o.next, rest, why: 'same' }; const n = bodyAfter({ s, got: o.got, goal, e: F.e, from: F.from }); return { ...o.next, [s.hold ? 'h' : 'r']: n.goal, goal: n.goal, rest: Math.max(rest, n.why === 'missed' ? 150 : 0) + (n.why === 'sounded' || n.why === 'fewer' ? 30 : 0), why: n.why === 'missed' ? 'keep' : n.why }; }
  // Call this after every set that repeats the same weight and goal. It is how Buddy learns the rest you need.
  kept(ex, rest, got, goal) { this.rest.learn(ex, rest, got >= goal); }
}
