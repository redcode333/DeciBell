// A glass with real waves. The surface is a row of springs, so a drop makes ripples, and Buddy floats on top.
import { Face } from '../buddy/face.js';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, N = 30;
export class Glass {
  constructor(host) {
    this.host = host; this.c = document.createElement('canvas'); this.f = document.createElement('span'); this.f.className = 'fl'; host.append(this.c, this.f); this.face = new Face(this.f, { mood: 'calm' }); this.face.base = 'calm';
    this.h = new Float32Array(N); this.v = new Float32Array(N); this.lv = this.to = 0; this.vl = 0; this.d = []; this.raf = 0; new ResizeObserver(() => { this.size(); this.draw(0); }).observe(host); this.size();
  }
  size() { const r = Math.min(2, devicePixelRatio || 1); this.W = this.host.clientWidth; this.H = this.host.clientHeight; this.c.width = this.W * r; this.c.height = this.H * r; this.r = r; }
  set(k, now) { this.to = Math.max(0, Math.min(1, k)); if (now || calm) { this.lv = this.to; this.draw(0); } else this.go(); }
  pour(k, big = 1) { if (calm) return this.set(k, 1); for (let i = 0; i < 5 + big * 3; i++) this.d.push({ x: .5 + (Math.random() - .5) * .16, y: -.12 - i * .055, v: .3, r: 3 + Math.random() * 4, hit: 1 }); setTimeout(() => { this.to = Math.min(1, k); }, 260); this.go(); }
  top() { return this.H * (.9 - this.lv * .72); }
  go() { if (!this.raf) { this.t = performance.now(); this.raf = requestAnimationFrame(q => this.step(q)); } }
  step(q) {
    const dt = Math.min(.033, (q - this.t) / 1000); this.t = q; this.vl += ((this.to - this.lv) * 26 - this.vl * 7) * dt; this.lv += this.vl * dt; let e = Math.abs(this.vl) + Math.abs(this.to - this.lv);
    for (const p of this.d) { p.v += 3.6 * dt; p.y += p.v * dt; if (p.vx) p.x += p.vx * dt; if (p.hit && p.v > 0 && p.y * this.H > Math.min(this.top(), this.H * .9)) { const i = Math.round(p.x * (N - 1)); this.v[i] += 95; this.v[i - 1] += 60; this.v[i + 1] += 60; p.dead = 1; if (Math.random() < .55) this.d.push({ x: p.x, y: p.y - .02, v: -.75 - Math.random() * .5, vx: (Math.random() - .5) * .9, r: p.r * .55 }); } else if (!p.hit && p.v > 0 && p.y * this.H > this.top()) p.dead = 1; }
    this.d = this.d.filter(p => !p.dead); for (let s = 0; s < 3; s++) { for (let i = 0; i < N; i++) this.v[i] += (((this.h[i - 1] ?? this.h[i]) + (this.h[i + 1] ?? this.h[i]) - 2 * this.h[i]) * 900 - this.h[i] * 26 - this.v[i] * 1.9) * dt / 3; for (let i = 0; i < N; i++) { this.h[i] = Math.max(-16, Math.min(16, this.h[i] + this.v[i] * dt / 3)); e += Math.abs(this.v[i]) * .002; } }
    this.draw(q / 1000); this.raf = e > .02 || this.d.length ? requestAnimationFrame(z => this.step(z)) : 0;
  }
  draw() {
    const { W, H, r } = this, g = this.c.getContext('2d'); if (!W) return; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H); const a = W * .05, b = W * .15, y0 = H * .06, y1 = H * .95, R = 20, side = y => a + (b - a) * (y - y0) / (y1 - y0);
    const shape = m => { g.beginPath(); g.moveTo(a + m, y0); g.lineTo(b + m - 2, y1 - R); g.quadraticCurveTo(b + m, y1 - m, b + R + m, y1 - m); g.lineTo(W - b - R - m, y1 - m); g.quadraticCurveTo(W - b - m, y1 - m, W - b - m + 2, y1 - R); g.lineTo(W - a - m, y0); g.closePath(); };
    shape(0); g.fillStyle = '#e9f2ff'; g.fill(); const T = this.top(); g.save(); shape(6); g.clip();
    if (this.lv > .004) for (const [o, c, k] of [[-5, '#9cc6ff', -1], [0, '#4a93f5', 1]]) { g.beginPath(); g.moveTo(0, H); for (let i = 0; i < N; i++) g.lineTo(i / (N - 1) * W, T + o - this.h[k > 0 ? i : N - 1 - i]); g.lineTo(W, H); g.closePath(); g.fillStyle = c; g.fill(); }
    g.fillStyle = '#4a93f5'; for (const p of this.d) { g.beginPath(); g.arc(p.x * W, p.y * H, p.r, 0, 7); g.fill(); } g.restore();
    g.strokeStyle = '#ffffff'; g.globalAlpha = .75; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(side(H * .2) + 16, H * .2); g.lineTo(side(H * .62) + 16, H * .62); g.stroke(); g.globalAlpha = 1;
    g.lineWidth = 2; g.strokeStyle = '#17130f33'; for (let i = 1; i < 4; i++) { const y = H * (.9 - .72 * i / 4); g.beginPath(); g.moveTo(W - side(y) - 8, y); g.lineTo(W - side(y) - 20, y); g.stroke(); }
    const m = N >> 1, sl = Math.atan2(this.h[m - 4] - this.h[m + 4], W * 8 / N), s = W * .4, fy = Math.min(T - this.h[m], H * .9); this.f.style.cssText = `width:${s}px;height:${s * 1.19}px;transform:translate(${W / 2 - s / 2}px,${fy - s * .86}px) rotate(${(sl * .8).toFixed(3)}rad)`;
  }
}
