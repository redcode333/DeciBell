// Your gym songs. It logs which song was on for each set, finds the ones you lift best with, and can ask for the right one.
// It never plays anything itself: the phone's own player does that. Song names stay in your log.
const cl = (v, a, b) => Math.min(b, Math.max(a, v)), plain = t => String(t || '').toLowerCase().replace(/\((official|lyric|audio|video|remaster)[^)]*\)|\[[^\]]*\]|\s+-\s+(remaster|official).*$/g, '').replace(/\s+/g, ' ').trim(), key = s => `${plain(s.title)}|${plain(s.artist)}`;
export class Music {
  // state: { songs: { key: { title, artist, app, sets, days, sum, prs, skips, last } }, prs: [...] }
  constructor(s = {}) { this.s = s; s.songs ??= {}; s.prs ??= []; }
  // Call after a real set. song: what the phone says is on now, or null. better: how far over (+) or under (-) the goal, as a share of it
  set({ song, day, ex, kg, r, better = 0, pr = false, mood = null }) { if (pr) { this.s.prs.push({ day, ex, kg, r, ...(song && { title: song.title, artist: song.artist }), ...(mood && { mood }) }); if (this.s.prs.length > 200) this.s.prs.shift(); } if (!song?.title) return; const k = key(song), x = this.s.songs[k] ??= { title: song.title, artist: song.artist, app: song.app, sets: 0, days: [], sum: 0, prs: 0, skips: 0 }; x.sets++; x.sum += cl(better, -.5, .5); if (pr) x.prs++; if (x.days.at(-1) !== day) x.days.push(day); if (x.days.length > 60) x.days.shift(); x.last = day; this.trim(); }
  skip(song) { const x = song && this.s.songs[key(song)]; if (x) x.skips++; }
  trim() { const K = Object.entries(this.s.songs); if (K.length > 600) K.sort((a, b) => a[1].sets - b[1].sets || a[1].last - b[1].last).slice(0, 100).forEach(([k]) => delete this.s.songs[k]); }
  most(n = 3) { return Object.values(this.s.songs).sort((a, b) => b.sets - a.sets || b.last - a.last).slice(0, n); }
  // Songs that were on when you set a record. A fact from your log, not a claim that the song did it.
  records(n = 3) { return Object.values(this.s.songs).filter(x => x.prs).sort((a, b) => b.prs - a.prs || b.sets - a.sets).slice(0, n); }
  // The song for a big set. Few plays count for little, skips count against it, and a song from the last 15 minutes is left alone.
  forBigSet({ recent = [] } = {}) { const no = new Set(recent.map(key)), L = Object.entries(this.s.songs).filter(([k, x]) => x.sets >= 3 && x.days.length >= 2 && !no.has(k)).map(([, x]) => [x, x.sum / (x.sets + 8) + .04 * Math.min(3, x.prs) + .01 * Math.min(5, x.days.length) - .08 * x.skips / (x.sets + x.skips)]).sort((a, b) => b[1] - a[1]); return L[0]?.[1] > 0 ? L[0][0] : null; }
}
// Is this a record? More weight for at least as many reps, or more reps at a weight you have done. past: [[kg, r], ...]
export const isRecord = (past, kg, r) => past.length >= 3 && r > 0 && !past.some(([k, x]) => k >= (kg || 0) && x >= r);
