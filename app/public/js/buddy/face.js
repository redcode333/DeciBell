// Buddy's face as a light SVG: the logo, with moods. Used everywhere the 3D model would be too heavy.
const v = (x, h, r = 10, y = 0, l = 0) => [x - l, y + h, x, y, x + l, y - h, r], X = [-57, -29, 0, 29, 57];
export const MOOD = {
  open: X.map((x, i) => v(x, [16, 30, .4, 30, 16][i])),
  happy: [v(-68, .4, 8.5, 5), [-42, 4, -28, -34, -15, 4, 9], [-16, 30, 0, 52, 16, 30, 9], [15, 4, 28, -34, 42, 4, 9], v(68, .4, 8.5, 5)],
  calm: [v(-62, .4, 8), [-42, 0, -29, 5, -16, 0, 8], v(0, .4, 8, 14), [16, 0, 29, 5, 42, 0, 8], v(62, .4, 8)],
  strong: [v(-62, 7, 8.5, -20, -10), v(-30, 11, 9.5, -6, -15), [-12, 36, 0, 36, 12, 36, 8], v(30, 11, 9.5, -6, 15), v(62, 7, 8.5, -20, 10)],
  wow: [v(-66, 7, 9, -4), v(-32, 12, 13, -8), [-6, 34, 0, 34, 6, 34, 13], v(32, 12, 13, -8), v(66, 7, 9, -4)],
  wink: [v(-68, .4, 8.5, 5), v(-29, 26, 10, -4), [-14, 32, 2, 48, 18, 28, 9], [15, 2, 28, -22, 42, 2, 9], v(68, .4, 8.5, 5)],
};
const live = new Set(); let raf = 0, last = 0;
function tick(t) { const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; for (const f of live) if (!f.step(dt, t / 1000)) live.delete(f); raf = live.size ? requestAnimationFrame(tick) : 0; }
const wake = f => { live.add(f); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
export class Face {
  constructor(host, { color = '#ffb31a', dark = '#ee9105', hair = '', mood = 'open', label = '' } = {}) {
    this.mood = mood; this.cur = MOOD[mood].map(b => [...b]); this.ox = this.oy = this.tx = this.ty = 0; this.talking = 0;
    host.innerHTML = `<svg viewBox="-120 -190 240 285" width="100%" height="100%" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} style="display:block;overflow:visible">${hair ? `<path d="M44 -150C120 -200 176 -140 164 -76C158 -36 140 -10 120 4C124 -44 104 -78 70 -94C52 -104 40 -124 44 -150z" fill="#2a1b20"/>` : ''}<path d="M-58 -42C-80 -92 -68 -142 -26 -142H26C68 -142 80 -92 58 -42" fill="none" stroke="${dark}" stroke-width="32" stroke-linecap="round"/><path d="M-44 90A100 100 0 1 1 44 90Z" fill="${color}" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>${hair ? `<rect x="38" y="-146" width="20" height="44" rx="10" fill="${hair}" transform="rotate(-24 48 -124)"/>` : ''}<g fill="none" stroke="#1c1013" stroke-linecap="round">${'<path/>'.repeat(5)}</g></svg>`;
    this.svg = host.firstElementChild; this.g = this.svg.lastElementChild; this.p = [...this.g.children]; this.draw(); this.blink();
  }
  draw() { this.cur.forEach((b, i) => { this.p[i].setAttribute('d', `M${b[0].toFixed(1)} ${b[1].toFixed(1)}Q${b[2].toFixed(1)} ${b[3].toFixed(1)} ${b[4].toFixed(1)} ${b[5].toFixed(1)}`); this.p[i].setAttribute('stroke-width', (b[6] * 2).toFixed(1)); }); this.g.setAttribute('transform', `translate(${this.ox.toFixed(1)} ${this.oy.toFixed(1)})`); }
  step(dt, t) {
    const k = calm ? 1 : 1 - Math.exp(-dt * 17), F = MOOD[this.mood]; let d = 0;
    this.cur.forEach((b, i) => { let q = F[i]; if (this.talking) q = v(X[i], 8 + 44 * Math.abs(Math.sin(t * 9.3 + i * 1.7) * Math.cos(t * 5.1 + i * .9))); else if (this.shut && this.mood !== 'calm') q = v(X[i], .6); for (let j = 0; j < 7; j++) { const e = q[j] - b[j]; b[j] += e * k; d += Math.abs(e); } });
    this.ox += (this.tx - this.ox) * k * .6; this.oy += (this.ty - this.oy) * k * .6; d += Math.abs(this.tx - this.ox) + Math.abs(this.ty - this.oy); this.draw(); return this.talking || d > .4;
  }
  set(m, back = 0) { this.mood = m; wake(this); clearTimeout(this.tm); if (back) this.tm = setTimeout(() => this.set(this.base || 'open'), back); return this; }
  talk(on) { this.talking = on; wake(this); }
  look(x, y) { this.tx = Math.max(-16, Math.min(16, x)); this.ty = Math.max(-12, Math.min(12, y)); wake(this); }
  blink() { if (calm) return; setTimeout(() => { if (!this.svg.isConnected) return; if (this.svg.getClientRects().length && !document.hidden) { this.shut = 1; wake(this); setTimeout(() => { this.shut = 0; wake(this); }, 130); } this.blink(); }, 2200 + Math.random() * 3600); }
}
