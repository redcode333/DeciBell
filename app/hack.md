# Where we are

Read this first, every session. Change it in the same commit as the work, so it is always true.
Rules: `docs/RULES.md`. How the thinking works: `docs/BRAIN.md`. Music: `docs/MUSIC.md`.

**Goal:** Sarvam Year-End Hackathon, "Hit the Gym" track. Deadline Wed 30 Dec 2026.
**Repo:** `main` is the live waitlist site and stays as it is. The app is in `app/`, on the branch `app`.

## Now

Step 2, real voice. The Sarvam code is written but has never run with a real key.

## Steps

- [ ] 1. Foundation: live address, database, log saved on the server (`api/sync.js`, `api/link.js`, `api/health.js`). Work exists on the laptop, not in this branch yet
- [ ] 2. Real voice: `npm run sarvam` and `/voice-test.html` pass with the real key
- [ ] 3. The brain and the voice inside the workout screen
- [ ] 4. Android app: lock screen, listening while locked, music
- [ ] 5. Song log with real songs, patterns, every language filled in
- [ ] 6. Effort from the voice, after the Voice lab recording
- [ ] 7. Demo video, README, submission

## Works, and how we know

| Part | Checked with |
| --- | --- |
| Brain: next set, gym sense, swaps, pain, food, water, rest | tests, and two real training logs |
| Commands in 12 languages, 0 to 100 in each | typed sentences only |
| Songs as plates, record screen | browser, sample songs |
| `api/hear.js`, `api/say.js`, action picker | tests with a pretend Sarvam |

## Not checked yet

- Real Sarvam key, real microphone, real gym noise
- Real Android phone, real YouTube key
- Lines and menus by a native speaker (`draft` is true in `public/data/lang`)

## Decisions

- The rules on the phone answer first, then the English copy, then the Sarvam model. The model never picks a weight, reps or rest.
- Speech uses `saaras:v4`, voice uses `bulbul:v3`, the action picker uses `sarvam-105b`.
- Recordings go through and are not kept.

## Log

Newest first. Date, what changed, test result, what failed.

- 26 Dec: app added to the repo. 78 of 78 tests pass.
