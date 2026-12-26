# Music

The person says "change the music" or "gaana band karo". Buddy does it in whichever app is playing: Spotify, Apple Music, YouTube Music or any other. No music account is linked and no music API is used.

## Why it needs the Android app

A web page cannot see or control other apps. On Android, an app with notification access can. The person turns it on once, in the phone's settings. In the web version, music commands answer "Music control works in the Android app".

## The bridge (Capacitor plugin, our own Java)

- A `NotificationListenerService` with an empty body. It is only there to get access. **It must not read, keep or send any notification.**
- `MediaSessionManager.getActiveSessions(component)` gives the players. Use the one that is playing, or else the last one that was.
- `MediaController.getMetadata()` gives title and artist. `getPackageName()` gives the app. `MediaController.Callback` tells us when the song changes.
- `getTransportControls()`: `play`, `pause`, `skipToNext`, `skipToPrevious`, `playFromSearch(query)`. Some players ignore `playFromSearch`. Then open the `INTENT_ACTION_MEDIA_PLAY_FROM_SEARCH` intent, and if that fails, say so.
- Softer and louder: `AudioManager.adjustStreamVolume(STREAM_MUSIC, ...)`, two steps at a time.

To the web side it looks like this:

    music.now()              // { title, artist, app, playing } or null
    music.do(act, query)     // true, or false when the player refused
    music.on(song => ...)    // the song changed

## Never in the way

- While Buddy speaks, ask for `AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK` and give it back at once. The music gets quieter for a second and comes back. Never pause it to talk.
- Listening to the microphone must not stop the music. Do not ask for audio focus to record.
- Buddy only touches the music when asked. He may offer the power song before a big set, once each session, and it plays only if the person agrees.
- Leave the player's own notification alone.

## What is saved

Title, artist, app, and which set it was on for. Only for real sets. No cover art and no listening history outside a workout. It can be switched off, and "Delete everything" removes it.

A day in `store.js` gets `mu: [[time, title, artist, app, sets, record], ...]`. Totals live in the brain (`brain.music`).

## How it looks

- In rest: one quiet line under the timer, song and artist. Nothing during a set.
- On a record: the amber flash shows the weight first, and the song under it in small text.
- In Progress: one "Your sound" card. Most played, record songs, and the mood you said that day.

## Mood

Mood is saved only when the person says it: "aaj thaka hua hoon", "feeling great". Never guess it from the song or the voice.

## Album art

The Android app calls `window.decibell.playing({ title, artist, app, art })` when the song changes, and `playing(null)` when it stops. `art` is a data URL of the player's own picture. `ui/plates.js` shrinks it to 144 px and keeps the last 40 on the phone. Art is never uploaded and never put on a shared card.
