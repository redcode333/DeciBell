# Decibell

The gym buddy that hears how hard it was. Say your set, leave the phone on the floor, and Buddy logs it, picks the next weight and tells you why.

## Folders

    public/            the app. Plain ES modules, no build step
      js/app.js        starts everything
      js/brain/        the thinking: gym sense, next set, effort, voice commands. No screen code in here
      js/data/         the day records, exercise library, plans, imports
      js/voice/        sound, notifications, old voice door
      js/screens/      one file for each big screen
      js/buddy/        the 3D character and his face
      js/lang/         languages
      js/ui/           small drawings and charts
      data/            exercise and food lists
    api/               server functions, one file for each address
    server/            code the functions share: Sarvam, YouTube
    db/                tables and every query
    tests/             node --test
    tools/             database setup, brain check

## Run

    npm install
    npm test
    cp .env.example .env.local     # fill it in yourself, never commit it
    npm run db:setup
    npm run dev

Start with `hack.md`. See `docs/BRAIN.md` for how the thinking works.

## Credits

Exercise data by [MoveKit](https://movekit.com), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Exercise steps: free-exercise-db (public domain). Food values: Indian Nutrient Databank (INDB). 3D: three.js (MIT). Speech and language: Sarvam AI.
