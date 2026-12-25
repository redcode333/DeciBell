import { animate, inView, stagger } from 'motion';
import 'number-flow';
import { createScene } from './scene.js';

const $ = id => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)], wait = ms => new Promise(r => setTimeout(r, ms));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, body = document.body.classList;
const END = (window.DECIBELL_ENDPOINT || '').trim(), PREVIEW = !END && !!window.DECIBELL_PREVIEW, SITE = new URL('./', location.href).href;
let scene = null, state = 'story', vow = 'my best shape', joined = '', total = 0;

// ---------- Small sounds, made in the browser. They only start after a tap. ----------
let ac, out, hiss, muted = false;
function sound() { if (ac) return ac.resume(); ac = new AudioContext(); out = ac.createGain(); out.gain.value = muted ? 0 : .5; out.connect(ac.destination); }
function noise(dur, type, from, to, vol, q = .8) {
  if (!ac) return; const n = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = n; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(.05, dur / 4)); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(f).connect(g).connect(out); s.start(); return { stop() { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(0, ac.currentTime, .06); } };
}
const boom = () => { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(34, t + .7); g.gain.setValueAtTime(.9, t); g.gain.exponentialRampToValueAtTime(.001, t + .9); o.connect(g).connect(out); o.start(); o.stop(t + .95); noise(1.5, 'lowpass', 2600, 160, .5); noise(1.9, 'highpass', 3800, 7200, .07); };
$('mute').onclick = () => { muted = !muted; if (out) out.gain.value = muted ? 0 : .5; $('mute').textContent = muted ? 'Sound off' : 'Sound on'; };

// ---------- The headline is the promise, and it is written on the rocket's tag ----------
const VOWS = ['my best shape', 'showing up daily', 'zero excuses', 'one more rep'];
let at = 0, turns = 0, spin = 0;
async function nextVow() {
  const el = $('vow'); at = (at + 1) % VOWS.length; vow = VOWS[at]; scene?.promise(vow);
  if (calm) { el.textContent = vow + '.'; return; }
  await animate(el, { y: '-45%', opacity: 0, filter: 'blur(8px)' }, { duration: .22, ease: 'easeIn' }); el.textContent = vow + '.'; animate(el, { y: ['45%', '0%'], opacity: [0, 1], filter: ['blur(8px)', 'blur(0px)'] }, { type: 'spring', duration: .7, bounce: .25 });
}
// It turns once through all four by itself, then rests until someone taps it.
if (!calm) spin = setInterval(() => { if (state !== 'story') return; nextVow(); if (++turns >= VOWS.length) clearInterval(spin); }, 2800);
$('pick').onclick = () => { clearInterval(spin); nextVow(); };

// ---------- Scratch the match ----------
// On phones one swipe or a tap is enough, and the rocket itself can be tapped too.
const phone = matchMedia('(max-width:860px)'), need = () => phone.matches ? 110 : 330;
const strike = $('strike'); let down = false, lx = 0, lt = 0, heat = 0, lastS = 0;
const warm = () => { $('heat').style.scale = `${Math.min(1, heat / need())} 1`; strike.classList.toggle('hot', heat > 0); };
function place() { if (state === 'story' && scene) { const b = scene.boxAt(), small = phone.matches, W = Math.max(150, b.r * (small ? 1.8 : 2.3)), x = small ? Math.min(b.x, hero.clientWidth - 16 - W / 2) : b.x; strike.style.transform = `translate(${x}px,${b.y}px) translate(-50%,-50%)`; strike.style.width = W + 'px'; strike.style.height = Math.max(small ? 78 : 90, b.r * 1.05) + 'px'; } requestAnimationFrame(place); }
strike.onpointerdown = e => { down = true; lx = e.clientX; lt = performance.now(); strike.setPointerCapture(e.pointerId); sound(); scene?.drag(e.clientX, e.clientY); };
strike.onpointermove = e => { if (!down || state !== 'story' || !scene) return; const n = performance.now(); let dx = 0; for (const c of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { dx += Math.abs(c.clientX - lx); lx = c.clientX; } const sp = dx / Math.max(8, n - lt); lt = n; scene.drag(e.clientX, e.clientY); if (dx > 2) { heat += dx * Math.min(1.4, .6 + sp); scene.scratch(Math.min(7, 1 + sp * 4 | 0)); if (n - lastS > 90) { lastS = n; noise(.13, 'bandpass', 2600, 4600, .3, 1.4); } } warm(); if (heat > need()) ignite(); };
strike.onpointerup = strike.onpointercancel = e => { const tap = down && e.type === 'pointerup' && phone.matches; down = false; if (tap) { sound(); return ignite(); } if (state === 'story') { scene?.release(); setTimeout(() => { if (!down && state === 'story') { heat = 0; warm(); } }, 500); } };
$('gl').onclick = e => { if (!phone.matches || state !== 'story' || Math.abs(e.clientX - innerWidth / 2) > innerWidth * .2) return; if (document.activeElement?.matches('input')) return document.activeElement.blur(); sound(); ignite(); };
const hero = document.querySelector('.hero'), fitScene = () => { if (!scene || !phone.matches) return; const [h1, lead, form] = ['h1', '.lead', '.glass'].map(q => hero.querySelector('.say ' + q)); scene.frame(Math.max(h1.offsetTop + h1.offsetHeight, lead.offsetTop + lead.offsetHeight) + 6, form.offsetTop - 48); };
strike.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sound(); ignite(); } };

// ---------- Launch ----------
const OLD = ['Bas ek aur', '3 am reels', '5 more minutes', 'Kal se pakka', 'Cheat day, daily'];
function ignite() {
  if (state !== 'story') return; down = false; heat = 0; warm(); clearInterval(spin); scrollTo({ top: 0, behavior: 'instant' });
  if (!scene || calm) { state = 'burn'; if (scene) scene.skip(); else sky(); return; }
  state = 'burn'; body.add('burning'); noise(.7, 'highpass', 1800, 5200, .5); scene.light();
}
const EV = {
  fuse() { hiss = noise(3.2, 'highpass', 4200, 6400, .16); },
  habit(i) { const s = document.createElement('s'); s.textContent = OLD[i]; $('bye').replaceChildren(s); noise(.4, 'bandpass', 900, 300, .22); },
  launch() { $('bye').replaceChildren(); hiss?.stop(); noise(2, 'bandpass', 380, 2600, .85, .6); },
  boom() { boom(); navigator.vibrate?.(120); sky(); },
};
async function sky() {
  state = 'sky'; body.remove('burning'); body.add('sky'); await wait(calm ? 0 : 2200);
  if (!calm) { $('wish').hidden = false; animate('#wish *', { opacity: [0, 1], y: [30, 0], scale: [.9, 1] }, { delay: stagger(.12), type: 'spring', duration: .8, bounce: .3 }); await wait(2100); await animate('#wish', { opacity: 0 }, { duration: .3 }); $('wish').hidden = true; $('wish').style.opacity = ''; }
  if (state === 'sky') card();
}
function card() {
  $('after').hidden = false; body.add('soft'); $('ask').hidden = !!joined; $('thanks').hidden = !joined; $('vowLine').textContent = `I owe 2027: ${vow}`;
  if (!calm) animate('#after .glass', { opacity: [0, 1], y: [60, 0], scale: [.96, 1] }, { type: 'spring', duration: .9, bounce: .2 });
  if (joined) cheer(); else if (innerWidth > 860) $('ask').querySelector('input').focus({ preventScroll: true });
}
function cheer() {
  scene?.party(); if (state === 'sky' && ac) { boom(); }
  $('thanks').focus({ preventScroll: true }); if (!calm) animate('#thanks > *', { opacity: [0, 1], y: [18, 0] }, { delay: stagger(.09, { startDelay: .15 }), duration: .5, ease: 'easeOut' });
  const t = `I owe 2027: ${vow}. I just joined the Decibell waitlist. Your turn.`; $('share').href = 'https://x.com/intent/tweet?text=' + encodeURIComponent(t) + '&url=' + encodeURIComponent(SITE);
}
$('again').onclick = () => { state = 'story'; body.remove('sky', 'soft'); $('after').hidden = true; scene?.reset(); };
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(SITE); $('copy').textContent = 'Link copied'; } catch { $('copy').textContent = 'Copy it from the address bar'; } setTimeout(() => { $('copy').textContent = 'Copy link'; }, 2500); };

// ---------- Live counter ----------
function count(n) {
  if (!Number.isFinite(n)) return; total = n;
  for (const c of all('.count')) { c.hidden = false; c.querySelector('.none').hidden = n > 0; const s = c.querySelector('.some'); s.hidden = n < 1; s.querySelector('number-flow').update(n); s.querySelector('.w').textContent = n === 1 ? 'person has joined' : 'people have joined'; }
}
const load = async () => { try { const j = await (await fetch(END)).json(); if (j.ok) count(j.count); } catch { /* The page works without the counter. */ } };
if (END) { load(); setInterval(() => { if (!document.hidden) load(); }, 60000); } else if (PREVIEW) count(0);

// ---------- Waitlist ----------
async function post(b) { if (PREVIEW) { await wait(500); return { ok: true, count: total + 1, place: total + 1 }; } const j = await (await fetch(END, { method: 'POST', body: JSON.stringify(b) })).json(); if (!j.ok) throw new Error(j.error); return j; }
for (const f of all('form.join')) f.onsubmit = async e => {
  e.preventDefault(); const inp = f.querySelector('[type=email]'), btn = f.querySelector('button'), err = f.querySelector('.err'), mail = inp.value.trim(); err.textContent = '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { err.textContent = 'Enter an email like you@example.com'; inp.focus(); if (!calm) animate(f, { x: [0, -8, 7, -4, 0] }, { duration: .35 }); return; }
  if (!END && !PREVIEW) { err.textContent = "Sign-ups aren't open yet, so nothing was saved. Please come back soon."; return; }
  if (phone.matches) inp.blur(); // closes the keyboard, so the launch is in view
  clearInterval(spin); sound(); btn.disabled = true; btn.textContent = 'Saving...';
  try {
    const j = await post({ email: mail, promise: vow, website: f.querySelector('[name=website]').value }); joined = mail; if (j.count) count(j.count);
    $('place').hidden = !j.place; if (j.place) $('placeN').textContent = j.place;
    for (const g of all('form.join')) { g.hidden = true; const d = document.createElement('p'); d.className = 'in'; d.textContent = "You're on the list. See you in 2027."; g.after(d); }
    if (state === 'story') ignite(); else { scrollTo({ top: 0, behavior: calm ? 'instant' : 'smooth' }); card(); }
  } catch { err.textContent = "That didn't save. Check your internet and try again."; btn.disabled = false; btn.textContent = 'Join the waitlist'; }
};
$('tell').onsubmit = async e => { e.preventDefault(); const v = $('why').value.trim(), b = $('tell').querySelector('button'); if (!v) return $('why').focus(); b.disabled = true; $('tellErr').textContent = ''; try { await post({ email: joined, criticism: v }); const p = document.createElement('p'); p.className = 'in'; p.textContent = "Thank you. We'll build it so that doesn't happen."; $('tell').replaceWith(p); } catch { $('tellErr').textContent = "That didn't send. Please try again."; b.disabled = false; } };
if (PREVIEW) $('note').hidden = false;

// ---------- Hold to talk ----------
// "One more set!" in each language.
const SAY = [['हिन्दी', 'एक और सेट!', 'hi'], ['தமிழ்', 'இன்னும் ஒரு செட்!', 'ta'], ['తెలుగు', 'ఇంకో సెట్!', 'te'], ['বাংলা', 'আর একটা সেট!', 'bn'], ['मराठी', 'अजून एक सेट!', 'mr'], ['ગુજરાતી', 'હજુ એક સેટ!', 'gu'], ['ಕನ್ನಡ', 'ಇನ್ನೊಂದು ಸೆಟ್!', 'kn'], ['മലയാളം', 'ഒരു സെറ്റ് കൂടി!', 'ml'], ['ਪੰਜਾਬੀ', 'ਇੱਕ ਹੋਰ ਸੈੱਟ!', 'pa'], ['English', 'One more set!', 'en']];
$('bars').innerHTML = '<i></i>'.repeat(33); const bars = all('#bars i'); let talk = false, amp = 0, said = 0;
const phrase = i => { const [l, t, c] = SAY[i % SAY.length]; $('said').lang = $('lang').lang = c; $('said').textContent = t; $('lang').textContent = l; if (!calm) animate('#said', { opacity: [0, 1], y: [22, 0], filter: ['blur(6px)', 'blur(0px)'] }, { type: 'spring', duration: .6, bounce: .3 }); };
phrase(0);
const press = on => { if (talk === on) return; talk = on; $('hold').classList.toggle('on', on); $('hold').querySelector('span').textContent = on ? 'Listening' : 'Hold to talk'; if (on) phrase(++said); };
$('hold').onpointerdown = e => { $('hold').setPointerCapture(e.pointerId); press(true); }; $('hold').onpointerup = $('hold').onpointercancel = $('hold').onblur = () => press(false); $('hold').oncontextmenu = e => e.preventDefault();
$('hold').onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(true); } }; $('hold').onkeyup = () => press(false);
let vis = false; inView('#voice', () => { vis = true; wave(); return () => { vis = false; }; });
function wave() { if (!vis) return; amp += ((talk ? 1 : .22) - amp) * .12; const t = performance.now() / 1000; bars.forEach((b, i) => { const m = 1 - Math.abs(i - 16) / 19, v = .5 + .5 * Math.sin(t * (calm ? 0 : 7) + i * .9) * Math.sin(t * (calm ? 0 : 3.1) + i * 1.7); b.style.scale = `1 ${Math.max(.05, m * v * amp).toFixed(3)}`; }); if (!calm || talk) requestAnimationFrame(wave); }
$('strip').innerHTML = [SAY.slice(0, 5), SAY.slice(5)].map((r, k) => `<div class="marquee${k ? ' back' : ''}">${`<ul${''}>${[...r, ...r].map(([, t, c]) => `<li lang="${c}">${t}</li>`).join('')}</ul>`.repeat(2)}</div>`).join(''); all('#strip ul + ul').forEach(u => u.setAttribute('aria-hidden', 'true'));

// ---------- Friends: a tiny scoreboard you can win ----------
const TEAM = [['Rohan', 4], ['Meera', 3], ['You', 2], ['Kabir', 1]]; const board = $('board');
board.innerHTML = TEAM.map(([n, d]) => `<li data-n="${n}"><b>${n}</b><i><u></u></i><span></span></li>`).join('');
function rank(first) {
  const li = all('li', board), old = new Map(li.map(l => [l, l.offsetTop])); [...li].sort((a, b) => TEAM.find(t => t[0] === b.dataset.n)[1] - TEAM.find(t => t[0] === a.dataset.n)[1] || (b.dataset.n === 'You') - (a.dataset.n === 'You')).forEach(l => board.append(l));
  for (const l of li) { const d = TEAM.find(t => t[0] === l.dataset.n)[1]; l.querySelector('span').textContent = d + (d === 1 ? ' day' : ' days'); l.querySelector('u').style.width = d / 7 * 100 + '%'; const y = old.get(l) - l.offsetTop; if (y && !first && !calm) animate(l, { y: [y, 0] }, { type: 'spring', duration: .6, bounce: .25 }); }
}
rank(true); $('train').onclick = () => { const me = TEAM.find(t => t[0] === 'You'); if (me[1] >= 6) me[1] = 1; me[1]++; rank(); $('train').textContent = me[1] >= 6 ? 'You win. Again?' : me[1] >= 4 ? 'You lead. Keep going' : 'Add a workout'; };

// ---------- Surprises ----------
const GIFTS = ['Plank. 60 seconds. Go.', '20 squats before this song ends.', 'Last set? Make it two.', 'Text a friend. Make them come.', 'Rest today. You earned it.']; let gift = -1;
$('gift').onclick = async () => { const f = $('giftIn'); gift = (gift + 1) % GIFTS.length; if (!calm) await animate(f, { rotateY: [0, 90] }, { duration: .18, ease: 'easeIn' }); f.classList.add('open'); f.textContent = GIFTS[gift]; if (!calm) animate(f, { rotateY: [-90, 0] }, { type: 'spring', duration: .7, bounce: .35 }); $('giftGo').textContent = 'Another one'; };

// ---------- Buddy grows ----------
const AGE = ['Day 1', 'Week 2', 'Week 4', 'Week 7', 'Week 10'];
$('grow').oninput = e => { const i = +e.target.value; e.target.setAttribute('aria-valuetext', AGE[i]); $('age').textContent = AGE[i]; all('#forms img').forEach((m, k) => { m.classList.toggle('on', k === i); }); if (!calm) animate(all('#forms img')[i], { scale: [.9, 1] }, { type: 'spring', duration: .5, bounce: .5 }); };

// ---------- Film ----------
const film = $('film').querySelector('video'); $('play').onclick = () => { $('play').remove(); film.controls = true; film.focus(); film.play().catch(() => {}); };

// ---------- Light follows the pointer on cards (after Magic UI's Magic Card) ----------
for (const c of all('.card')) c.onpointermove = e => { const r = c.getBoundingClientRect(); c.style.setProperty('--x', e.clientX - r.left + 'px'); c.style.setProperty('--y', e.clientY - r.top + 'px'); };

// ---------- Sections arrive as you scroll ----------
if (!calm) for (const s of all('[data-in]')) { const k = [...s.children]; k.forEach(x => { x.style.opacity = 0; }); inView(s, () => { animate(k, { opacity: [0, 1], y: [36, 0] }, { delay: stagger(.09), type: 'spring', duration: .9, bounce: .12 }).then(() => k.forEach(x => { x.style.transform = ''; })); }, { amount: .15 }); }

// ---------- Start ----------
if (!calm) animate('.say > *', { opacity: [0, 1], y: [26, 0] }, { delay: stagger(.1), type: 'spring', duration: .9, bounce: .1 });
await Promise.all([document.fonts.load('400 60px "Dela Gothic One"'), document.fonts.load('600 30px Onest')]).catch(() => {});
try { scene = createScene($('gl')); scene.on(EV); scene.promise(vow); scene.scroll = 3; if (phone.matches) scene.land(); /* phones start with the match ready */ body.add('live'); fitScene(); const ro = new ResizeObserver(fitScene); [hero, ...hero.querySelectorAll('h1,.say .lead,.say .glass')].forEach(x => ro.observe(x)); place(); }
catch (e) { console.warn('3D is not available here. The page still works.', e); body.add('flat'); }
