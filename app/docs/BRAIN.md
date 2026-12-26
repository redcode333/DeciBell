# How Buddy thinks

Everything is in `public/js/brain/`. It has no dependencies, runs on the phone, and saves as plain JSON.

| File | Job |
|---|---|
| `intent.js` | A sentence becomes one action. English and Hindi, offline |
| `tools.js` | The actions Sarvam's chat model may choose when `intent.js` does not know, and the check on them |
| `hear.js` | Gym sense: "saat" (7) or "saath" (60)? |
| `guess.js` | Guesses the next set from habits, and learns which habits are yours |
| `strength.js` | What you have shown you can lift |
| `effort.js` | How hard a set sounded, compared with your own calm voice |
| `coach.js` | Next weight, swaps, short on time, pain |
| `calis.js` | Calisthenics and holds: more reps, more seconds, then the next step on the ladder |
| `learn.js` | Learns the shortest rest that still lets you keep your reps |
| `habits.js` | Water and steps: where today will end, and the best time to remind you |
| `food.js` | "Do roti aur dal" becomes foods, your usual meals, and how to fill a protein gap |
| `music.js` | Which song was on for each set, your record songs, your power song |
| `words.js` | Learns what you call things: "chest wali machine" |
| `patterns.js` | What goes with your good days, only when it survives a strict test |
| `screen.js` | Which one card is on the screen now |
| `sound.js` | Measures pauses, breath and pitch in a voice clip |
| `say.js` | Buddy's one-line reasons |
| `index.js` | `Brain`: use this from the app |

    const b = Brain.from(log)                       // [[day, move, kg, reps], ...]
    const a = intent('saat kilo aath rep', { what: 'set' })
    const s = b.hear(a, { ex: 'Bench press', day, plan: { kg: 60, r: 8 } })   // { kg: 60, r: 8, sure, ask: null }
    const v = b.effort.read(features(pcm, sampleRate))                        // { hard: 0.8, say: true } or null
    const n = b.after({ ex, plan, got: s, next, said: a.feel, voice: v })     // { kg, r, rest, why }
    say(n.why, n, 'hi')

`day` is a day number. `ask` is null, or `{ what: 'kg', of: [60, 7] }` when Buddy should ask. For bodyweight moves and holds, `after` gives `goal` instead of a new weight.

At the start of a workout call `b.effort.newSession()`, then give it 3 or 4 calm phrases with `b.effort.calm(features(...))` before the first set, in the same room.

## What we measured

No test data is in this project. All of it is public, and none of it is ours.

**Hearing the weight right, and guessing the next set.** Two people's training logs. Tuned on the first, tested on the second (1,832 sets). The mishearing is simulated, from the same list the brain uses, so real microphones will do worse.

| | |
|---|---|
| Next set guessed exactly | 43% (repeating the last set: 33%) |
| Misheard weight fixed without asking | 73% |
| Asked, with the right answer offered | 15% |
| Wrong weight saved | 10% |

For bodyweight sets the guess was no better than repeating the last set (79%).

**Effort from the voice.** Columbia University's recordings of 59 people talking right after running at different speeds, with how hard it felt (Nie et al., SenSys 2025, MIT licence). Six second phrases, each person compared with their own easiest run, using the same code the phone runs.

| How it felt, compared with their easiest run | Called hard |
|---|---|
| The same (false alarm) | 8% of 32 people's clips |
| One step harder | 9% |
| Two steps harder | 30% |
| Three or more steps harder | 85%, but only 4 people, and half of those clips were refused |

So it hears very hard, misses medium, and rarely cries wolf. Things we learned:

- A trained model did no better than counting six signs equally. We ship the equal one: it has no trained weights that could overfit.
- With loud music, a calm voice learned in silence gave false alarms 36 to 85% of the time. Learned in the same noise, 9 to 15%. That is why the calm phrases come from the gym, every session.
- It was running, not lifting. Each run was also harder than the one before, so some of the effect may just be time. Your own recordings in `lab.html` decide whether it stays.

Because of this the voice can only do one thing: say "that sounded hard", which keeps the weight and adds rest. It never lowers a weight, never raises one, and never means "easy". It is not a medical measurement.

**Steps for the rest of the day.** 33 people's Fitbit data for a month (public domain). At 3 pm the guess for the day's total was off by 1,970 steps. Using your usual total: 2,580. When it warned "you will miss 8,000", it was right 83% of the time (56% by chance).

**Reminders and rest** learn from rewards. They were tested only on made-up people, so these show that the learning works, not how much you will gain. When someone had one good time of day, reminders worked 49% of the time after six weeks, against 22% at a fixed time. When someone ignored them all, Buddy sent fewer. Learned rest kept reps at 81 to 86% for fast, normal and slow recoverers. A fixed 90 seconds ranged from 16 to 93%.

**Patterns.** On 40 made-up people with a real 5% effect and 60 training days, it found the effect in all 40. On 40 with no effect at all, it spoke up for 1. It says nothing before there are at least 8 days on each side. It finds what goes together, not what causes it: a day can be lighter because you planned it that way.

**Songs.** "Record songs" and "most played" are facts from the log. The power song is a guess, and needs at least 3 sets on 2 different days. We never say that a song made you stronger.

## How we avoid overfitting

- Tune on some people, test on others.
- Few numbers to learn: one for the voice, two for rest, five for each reminder.
- Strong starting values, slow learning and hard limits, so one strange day cannot move much.
- If the simple rule wins, we ship the simple rule. We removed two models that lost.

Check it on your own data with `npm run eval -- train.csv test.csv` and `node tools/voice-eval.js your-file.json`.

## Every Indian language

1. `tongues.js` turns gym words in Bengali, Marathi, Gujarati, Punjabi, Odia, Tamil, Telugu, Kannada, Malayalam and Urdu (a few in Nepali and Assamese) into the English words the rules know. Works offline.
2. `num-words.js` has 0 to 100 in 12 languages, and which numbers sound alike in each. The sound-alike list comes from spelling, not from recordings.
3. If the words mean nothing, `server/ear.js` asks Sarvam for the same recording in English. This covers all 22 languages.
4. Buddy's lines and the menus are in `public/data/lang`. Nine languages have the main lines as drafts. `tools/translate.js` fills the rest with Sarvam. `draft` stays true until a native speaker has read the file.

Checked with typed sentences by the same author as the word lists: 139 of 150, then 69 of 108, then after fixes 67 of 72 new ones, with no wrong action in the last batch. This is not a test of real speech.

## Testing Sarvam

`npm run sarvam` speaks 33 gym sentences in 11 languages, hears them again and checks the action, then tries all five speech modes, translation into 21 languages and the action picker. `/voice-test.html` does the same with your own voice on a phone.
If neither the words nor the English copy mean anything, the chat model may pick one action from `tools.js`. `check()` drops anything it made up.
Not used, on purpose: long recordings and speaker labels (one person, short sets).
