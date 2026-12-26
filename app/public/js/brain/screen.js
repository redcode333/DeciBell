// Which card is on the screen now. One big thing at a time. A language model never draws a screen, it only triggers a moment.
export function card(s) {
  if (s.ask) return { id: 'ask' }; if (s.teaching) return { id: 'teach' }; if (s.what === 'set') return { id: 'set', under: s.reason ? 'why' : null }; if (s.what === 'hold') return { id: 'hold' };
  if (s.what === 'rest') return s.record ? { id: 'record' } : s.swapped ? { id: 'swap' } : { id: 'rest', under: s.song ? 'song' : s.reason ? 'why' : null };
  if (s.done) return s.proteinLeft > 15 && s.minutesSince < 180 ? { id: 'protein' } : s.pattern ? { id: 'pattern' } : { id: 'recap' };
  if (s.short) return { id: s.short }; if (s.trainToday && !s.trained && s.hour >= (s.usualHour ?? 17) - 1) return { id: 'go' }; if (s.usualFood && !s.ateNow) return { id: 'usual' }; return { id: 'home' };
}
