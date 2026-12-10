# Gym Buddy

A small web app that plans which of five trainer workouts to do on each gym day, and logs what you did.

- Friday sessions with the trainer rotate 1 to 5, one step per week.
- On your own gym days (up to two a week) it suggests the workout that sits furthest from its nearest repeat, before or after, counting trainer sessions.
- Everything is stored on the device (localStorage). Settings has Copy backup and Restore.

## Run it

It is a static site with no build step. Open `index.html`, or serve the folder:

```
npx serve .
```

## Deploy

Import the repo in Vercel as a static project (Framework preset: Other, no build command, output directory `.`).

## Add to an iPhone

Open the site in Safari, tap Share, then Add to Home Screen.
