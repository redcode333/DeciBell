// Learns what you call things. "Chest wali machine" becomes your chest press after you have told Buddy once.
import { tokens } from './intent.js';
const SKIP = new Set('the a an my that this one do did on in at with and i it wala wali wale vala vali ka ki ke ko mein me pe par karo karna kar please buddy hey set sets reps rep kg kilo wo woh vo yeh ye वाला वाली वाले का की के को में पर यह वह ये वो करो'.split(' ')), SAME = /^(wahi|same|vahi|phir se|again|वही|फिर से)/;
const sig = t => tokens(t).filter(w => !SKIP.has(w) && !/^\d/.test(w)).sort().join(' ');
export class Words {
  constructor(s = {}) { this.s = s; }
  // You answered which move you meant
  learn(said, move) { const k = sig(said); if (!k || k.length > 60 || !move) return false; const x = this.s[k]; if (x && x.m !== move) this.s[k] = { m: move, n: 1 }; else this.s[k] = { m: move, n: (x?.n || 0) + 1 }; return true; }
  // last: the move you did just before. null means ask.
  find(said, last) { const s = tokens(said).join(' '); if (last && SAME.test(s) && !sig(said).split(' ').filter(w => !/^(wahi|same|vahi|again|phir|se|वही|फिर|से)$/.test(w)).join('')) return last; return this.s[sig(said)]?.m || null; }
  forget(said) { delete this.s[sig(said)]; }
}
