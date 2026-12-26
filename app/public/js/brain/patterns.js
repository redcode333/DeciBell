// Finds what goes with your good days: food before training, music, time of day, water, days off.
// It is hard to impress on purpose. Each idea needs enough days on both sides, a real size, and must survive a shuffle test that also counts how many ideas were tried.
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
export const IDEAS = {
  ate: { of: d => d.ateMin == null ? null : d.ateMin <= 180 }, music: { of: d => d.music == null ? null : !!d.music }, morning: { of: d => d.hour == null ? null : d.hour < 12 }, evening: { of: d => d.hour == null ? null : d.hour >= 17 },
  waterp: { of: d => d.waterBefore == null ? null : d.waterBefore >= 1 }, rested: { of: d => d.gap == null ? null : d.gap >= 3 }, protein: { of: d => d.proteinDayBefore == null ? null : d.proteinDayBefore >= .9 }, happy: { of: d => d.mood == null ? null : ['good', 'pumped'].includes(d.mood) },
};
// Score for one day: how each lift compares with your own trend around that day, so getting stronger over time does not fool it. days: [{ day, lifts: { move: strength } }]
export function scores(days) { const by = {}; days.forEach((d, i) => { for (const [ex, v] of Object.entries(d.lifts)) (by[ex] ??= []).push([i, Math.log(v)]); }); const S = days.map(() => []); for (const L of Object.values(by)) L.forEach(([i, v], k) => { const near = L.slice(Math.max(0, k - 4), k + 5).filter(x => x[0] !== i); if (near.length >= 3) S[i].push(v - mean(near.map(x => x[1]))); }); return S.map(s => s.length ? mean(s) : null); }
export function patterns(days, { min = 8, size = .02, rnd = Math.random, tries = 2000, level = .05 } = {}) {
  const S = scores(days), T = []; for (const [id, I] of Object.entries(IDEAS)) { const y = [], g = []; days.forEach((d, i) => { const v = I.of(d); if (v != null && S[i] != null) { y.push(S[i]); g.push(v); } }); const n = g.filter(Boolean).length; if (n < min || g.length - n < min) continue; const diff = G => { let a = 0, b = 0; for (let i = 0; i < y.length; i++) G[i] ? a += y[i] : b += y[i]; return a / n - b / (y.length - n); }, real = diff(g); let more = 1; const G = [...g]; for (let t = 0; t < tries; t++) { for (let i = G.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [G[i], G[j]] = [G[j], G[i]]; } if (Math.abs(diff(G)) >= Math.abs(real)) more++; } T.push({ id, by: real, p: more / (tries + 1), with: n, without: y.length - n }); }
  return T.filter(t => t.p * T.length < level && Math.abs(t.by) >= size).sort((a, b) => a.p - b.p).map(t => ({ ...t, by: +(t.by * 100).toFixed(1) }));
}
