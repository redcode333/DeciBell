// One recording in, one action out, in any of the 22 languages.
// First the words as spoken, matched on the spot. If they mean nothing to the rules, Sarvam gives the same recording in English and the rules try again.
// If that fails too, Sarvam's chat model may pick one action from the list in tools.js.
import { intent } from '../public/js/brain/intent.js'; import { stt, act as pick } from './sarvam.js';
export async function ear(buf, type, { what = 'home', music = false, terms = [] } = {}, f) {
  const a = await stt(buf, type, 'transcribe', f, terms); if (!a.text) return { text: '', lang: a.lang, action: null }; const act = intent(a.text, { what, music }); if (act) return { ...a, by: 'rules', action: act };
  const b = await stt(buf, type, 'translate', f, terms), e = b.text && intent(b.text, { what, music }); if (e) return { ...a, english: b.text, by: 'english', action: e };
  const c = await pick(b.text || a.text, what, f).catch(() => null); return { ...a, english: b.text, by: c ? 'sarvam' : null, action: c };
}
