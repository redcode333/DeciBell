// Gym sense. In a loud gym "saath" (60) sounds like "saat" (7). This weighs what was heard against what you can really lift.
import { alike } from './tongues.js';
const PAIRS = [[7, 60], [8, 60], [7, 8], [20, 30], [25, 50], [50, 55], [4, 40], [2, 10], [6, 10], [17, 70], [18, 80], [13, 30], [14, 40], [15, 50], [16, 60], [19, 90], [12, 20], [70, 60], [9, 100], [62.5, 60], [25, 20], [5, 9]];
const map = P => { const N = {}; for (const [a, b] of P) { (N[a] ??= []).push(b); (N[b] ??= []).push(a); } return N; }, BY = {}, near = lang => BY[lang] ??= lang && lang !== 'hi' && lang !== 'en' && alike(lang).length ? map(alike(lang)) : map(PAIRS);
const bell = (x, m, s) => Math.exp(-(((x - m) / s) ** 2) / 2) / s;
// noise: 0 in a quiet room, 1 when it is very loud
export const heard = (n, noise, lang) => { const o = [[n, 1]], p = .05 + .3 * noise; for (const b of near(lang)[n] || []) o.push([b, p]); return o; };
// How believable is this weight here? Exact guesses from your habits count most, then anything close to them, then anything you have shown you can lift.
function kgPrior(kg, { guesses = [], plan, last, model, ex, r = 8, day }) { let p = 1e-4; const L = Math.log(Math.max(.5, kg)); for (const g of guesses) if (g.kg > 0) p += g.p * ((Math.abs(g.kg - kg) < .01 ? 1 : 0) + .12 * bell(L, Math.log(g.kg), .12)); for (const [v, w] of [[plan, .3], [last, .3]]) if (v) p += w * ((v === kg ? .6 : 0) + .1 * bell(L, Math.log(v), .12)); const t = model?.knows(ex); if (t) { p += .02 * bell(L, Math.log(Math.max(1, t.kg)), .4); p *= .02 + .98 * model.fits(ex, kg, r, day); } return p; }
const repPrior = (r, plan = 8, guesses = []) => Number.isInteger(r) && r > 0 && r <= 50 ? (.01 + bell(r, plan, 2.2) + .15 * bell(r, plan, 6) ) + guesses.reduce((a, g) => a + (g.r === r ? g.p * .8 : 0), 0) : 1e-6;
// Give it the numbers that were heard. Back comes the best reading, how sure it is, and what to ask if it is not sure.
export function understand({ kg, r, spare = [] }, ctx) {
  const { planKg, planR = 8, lastKg, noise = .3, body = false, lang } = ctx, C = [], add = (K, R, l) => { const pk = body ? 1 : K == null ? .6 : kgPrior(K, { guesses: ctx.guesses, plan: planKg, last: lastKg, model: ctx.model, ex: ctx.ex, day: ctx.day, r: R ?? planR }), pr = R == null ? .1 : repPrior(R, planR, ctx.guesses); C.push({ kg: body ? undefined : K ?? undefined, r: R ?? undefined, p: l * pk * pr }); };
  const K = kg != null ? heard(kg, noise, lang) : [[null, 1]], R = r != null ? heard(r, noise, lang) : [[null, 1]];
  if (spare.length === 1 && kg == null && r == null) { for (const [n, l] of heard(spare[0], noise, lang)) { add(null, n, l); if (!body) add(n, null, l); }
    // "Sixty, eight" said fast can come back as 68. 608 is the same slip. Read both as weight and reps too.
    const n = spare[0]; if (!body && n > 20 && n < 100 && Number.isInteger(n) && n % 10) add(n - n % 10, n % 10, .3);
    if (!body && n > 200 && Number.isInteger(n)) for (const c of [10, 100]) if (n % c) add(Math.floor(n / c), n % c, .3); }
  else if (spare.length >= 2) { const [a, b] = spare; for (const [x, l] of heard(a, noise, lang)) for (const [y, q] of heard(b, noise, lang)) { add(x, y, l * q); add(y, x, l * q * .15); } }
  else if (spare.length === 1) { for (const [n, l] of heard(spare[0], noise, lang)) kg != null ? K.forEach(([k, q]) => add(k, n, l * q)) : R.forEach(([x, q]) => add(n, x, l * q)); }
  else for (const [k, l] of K) for (const [x, q] of R) add(k, x, l * q);
  C.sort((a, b) => b.p - a.p); const sum = C.reduce((a, c) => a + c.p, 0) || 1, top = C[0], two = C.find(c => c.kg !== top.kg || c.r !== top.r), sure = top.p / sum, said = kg ?? r ?? spare[0];
  // A number you clearly said is never replaced in silence unless it makes no sense for this move
  const what = two && (top.kg !== two.kg ? 'kg' : 'r'), ask = sure < .72 && two ? { what, of: [top[what] ?? said, two[what] ?? said] } : null;
  return { kg: top.kg, r: top.r, sure: +sure.toFixed(3), ask };
}
