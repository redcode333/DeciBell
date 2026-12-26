// Calisthenics and holds. There is no weight to change, so progress is reps, seconds, then the next step on the ladder.
// Reps and seconds share one rule: finish every set at the top of the range twice, then move on.
export const RANGE = { reps: [5, 12], hold: [10, 30], plank: [20, 60] };
const range = s => /plank/i.test(s.ex) ? RANGE.plank : s.hold ? RANGE.hold : RANGE.reps, val = x => x.h ?? x.r;
// past: earlier sessions of this move, oldest first, each a list of { r } or { h }. ladder: names from easy to hard.
export function bodyFirst(past, s, ladder = []) {
  const [lo, hi] = range(s), L = past.filter(p => p.length).map(p => p.map(val)), i = ladder.indexOf(s.ex), harder = i >= 0 ? ladder[i + 1] : null, easier = i > 0 ? ladder[i - 1] : null, plan = s.goal ?? lo, step = s.hold ? 5 : 1; if (!L.length) return { goal: plan, why: 'plan' };
  const A = L.at(-1), B = L.at(-2), low = Math.min(...A), aim = Math.min(hi, Math.max(lo, plan)), full = x => x && x.length >= 2 && Math.min(...x) >= hi;
  if (full(A) && full(B)) return harder ? { goal: lo, move: harder, why: 'next' } : { goal: hi, why: 'slow' }; if (A.length >= 2 && low >= aim) return { goal: Math.min(hi, low + step), why: 'more' };
  if (B && Math.max(...A) < lo && Math.max(...B) < lo) return easier ? { goal: aim, move: easier, why: 'back' } : { goal: Math.max(1, Math.max(...A)), why: 'start' };
  return { goal: Math.max(step, Math.min(aim, Math.max(lo, Math.round((low + aim) / 2)))), why: 'keep' };
}
// The next set. You tire, so the goal follows what you just did. Quality first: stop before form breaks.
export function bodyAfter({ s, got, goal, e = null, from = null }) { const v = val(got), step = s.hold ? 5 : 1, rest = e != null ? Math.round((75 + e * 105) / 15) * 15 : 90; if (v < goal * .6) return { goal: Math.max(1, s.hold ? Math.max(5, Math.round(v / 5) * 5) : v), rest: Math.max(rest, 150), why: 'missed' }; if (from === 'words' && e > .85) return { goal: Math.max(1, Math.min(goal, v) - step), rest, why: 'fewer' }; if (e != null && e > .8) return { goal: Math.min(goal, v), rest, why: 'sounded' }; if (v < goal) return { goal: v, rest: Math.max(rest, 120), why: 'keep' }; return { goal, rest, why: 'same' }; }
