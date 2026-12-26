<img src="docs/assets/decibell-icon.svg" width="120" alt="Decibell logo: a kettlebell with a sound wave">

# Decibell

**Live: [decibell-smoky.vercel.app](https://decibell-smoky.vercel.app)**

**The gym buddy you talk to.** Say your set with the phone locked and the music on, and Buddy logs it, asks when it isn't sure, and grows as you train.

> **Status: day 1.** Built in public for the Sarvam Year-End Hackathon (Dec 25 to 29, 2026), Hit the Gym track. The waitlist site is ready. Voice logging is not built yet.

The app is being built in [`app/`](app). This page is about the waitlist site.

## Plan
- [x] Idea, logo and waitlist site
- [ ] Say a set, see it saved
- [ ] Undo, and a check when it is unsure
- [ ] Try to break Buddy: a web demo with gym noise
- [ ] Android app that works with the phone locked
- [ ] Accuracy test in a real gym, with the results published here
- [ ] Workout planning, and a Buddy that grows

## The logo
A kettlebell for the gym. The bars inside are your voice, and also a dumbbell seen from the side. The last two letters get taller, like volume going up.

## The website
One page in `docs/`: a rocket on a rooftop, a waitlist that launches it, a live counter, hints of what's coming, and a short film.

```sh
npm install
npm run build   # only after changing src/
npm run dev     # opens on http://localhost:8000
```
### The waitlist
Sign-ups go to `api/waitlist.js`, a Vercel function, and are saved in a Neon Postgres database. The page can only read the total, never the emails.

```sh
npm test            # checks the waitlist against a local Postgres
npm run db:setup    # creates the table, once
npm run db:export   # saves everyone to waitlist.csv, which git ignores
```

**Privacy:** the only things saved are the email, the promise and the feedback you choose to send.

## Open source we use
| What | Licence |
| --- | --- |
| [three.js](https://threejs.org), the 3D scene | MIT |
| [Motion](https://motion.dev), the animations | MIT |
| [NumberFlow](https://number-flow.barvian.me), the counter | MIT |
| [Magic UI](https://magicui.design), the border beam, marquee and card light, rewritten without React | MIT |
| [Neon serverless driver](https://github.com/neondatabase/serverless), the database connection | MIT |
| [PGlite](https://pglite.dev), Postgres for the tests | Apache 2.0 |
| [esbuild](https://esbuild.github.io), the build tool | MIT |
| [Dela Gothic One](https://fonts.google.com/specimen/Dela+Gothic+One) and [Onest](https://fonts.google.com/specimen/Onest) fonts | SIL OFL |

The film, its music, the rocket scene and all the sounds are made in code. There are no stock models, images or audio files.
