// One door for the voice. Send any sentence from speech-to-text to window.decibell.heard(text) and this decides what it means.
import { intent } from '../brain/intent.js';
// Other Indian scripts go to the brain's own rules, then into the few actions this screen knows
const OTHER = /[\u0600-\u06ff\u0900-\u0d7f]/, viaBrain = t => { const a = intent(t, { what: 'set' }) || intent(t, { what: 'rest' }); if (!a) return null; if (a.do === 'set') { const S = [...a.spare], r = a.r ?? S.pop(), kg = a.kg ?? S.pop(); return { do: 'done', ...(kg != null && { kg }), ...(r != null && { r }) }; } return { teach: { do: 'teach', q: t }, undo: { do: 'undo' }, skip: { do: 'skip' }, wait: { do: 'more' } }[a.do] || null; };
const W = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, ek: 1, do: 2, teen: 3, char: 4, chaar: 4, paanch: 5, panch: 5, chhe: 6, saat: 7, aath: 8, nau: 9, das: 10, gyarah: 11, barah: 12, pandrah: 15, bees: 20, pachees: 25, tees: 30, chalis: 40, pachas: 50, 'एक': 1, 'दो': 2, 'तीन': 3, 'चार': 4, 'पांच': 5, 'पाँच': 5, 'छह': 6, 'सात': 7, 'आठ': 8, 'नौ': 9, 'दस': 10, 'ग्यारह': 11, 'बारह': 12, 'पंद्रह': 15, 'बीस': 20, 'पच्चीस': 25, 'तीस': 30, 'चालीस': 40, 'पचास': 50 };
const KG = /^(kg|kgs|kilo|kilos|kilogram|kilograms|किलो|केजी)$/, REP = /^(rep|reps|times|bar|baar|रेप|रेप्स|बार)$/, has = (T, ...w) => w.some(x => T.includes(x));
const TEACH = / (teach|sikha|sikhao|sikhado|sikhana|dikhao|kaise|how (do|to|does)|show me|सिखा|सिखाओ|दिखाओ|कैसे|কিভাবে|শেখাও|எப்படி|ఎలా|ಹೇಗೆ|എങ്ങനെ|કેવી|ਕਿਵੇਂ|कसे|कसं|କିପରି) /;
export function parse(text) {
  const other = OTHER.test(text) && viaBrain(String(text)); if (other) return other;
  const T = String(text).toLowerCase().replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d)).replace(/(\d)([a-z\u0900-\u097f])/g, '$1 $2').replace(/[^\p{L}\p{M}\p{N}. ]/gu, ' ').split(/\s+/).map(x => x.replace(/^\.+|\.+$/g, '')).filter(Boolean);
  if (TEACH.test(' ' + T.join(' ') + ' ')) return { do: 'teach', q: String(text) };
  if (!T.some(w => /\d/.test(w)) && has(T, 'back', 'got', 'wapas', 'samajh', 'samjha', 'वापस', 'समझ')) return { do: 'back' };
  if (has(T, 'undo', 'galat', 'wrong', 'गलत', 'ग़लत', 'अनडू')) return { do: 'undo' };
  if (has(T, 'skip', 'ready', 'chalo', 'चलो', 'स्किप', 'रेडी')) return { do: 'skip' };
  if (has(T, 'wait', 'ruko', 'रुको')) return { do: 'more' };
  const o = {}, spare = []; T.forEach((w, i) => { const n = /^\d+(\.\d+)?$/.test(w) ? +w : W[w]; if (n === undefined) return; const nx = T[i + 1] || ''; if (KG.test(nx)) o.kg = n; else if (REP.test(nx)) o.r = n; else spare.push(n); });
  if (spare.length && o.r === undefined) o.r = spare.pop(); if (spare.length && o.kg === undefined) o.kg = spare.pop();
  if (o.r || o.kg || has(T, 'done', 'finished', 'ho', 'hogaya', 'डन', 'हो')) return { do: 'done', ...o };
  return null;
}
