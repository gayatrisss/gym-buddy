# Gym Buddy

A small web app that plans which of five trainer workouts to do on each gym day, and logs what you did.

- On your usual gym days it suggests the workout you have gone longest without, less a penalty for muscles trained in the three days around it. The muscle map is `MUS` in `index.html`.
- It suggests up to the number of sessions a week you choose, with rest days between them when your gym days allow.
- Past sessions with the trainer stay in the history and count toward spacing.
- Start a workout to log weight, reps or time for each set, next to what you did last time. The exercise lists are in `program.js`; sets are saved in the session's `log`.
- Tap Swap on an exercise to replace it for that session. The exercises it offers are in `exercises.js`, grouped by movement and equipment.
- Sign in with Google (through Supabase) to keep your plan and history in your account and sync between phones. Without a Supabase project configured, it runs with data on the device only.

## Run it

It is a static site with no build step. Open `index.html`, or serve the folder:

```
npx serve .
```

## Deploy

Import the repo in Vercel as a static project (Framework preset: Other, no build command, output directory `.`).

## Upgrade an existing Supabase project

To sync sets and weights, run this once in the SQL Editor before deploying:

```sql
alter table public.sessions add column if not exists log jsonb;
```

## Add to an iPhone

Open the site in Safari, tap Share, then Add to Home Screen.

## Google sign-in setup

1. Create a free project at supabase.com. In SQL Editor, run `supabase/schema.sql`.
2. In Google Cloud Console, create an OAuth client ID (Web application). Add `https://YOUR-PROJECT.supabase.co/auth/v1/callback` as an authorized redirect URI.
3. In Supabase, go to Authentication, Providers, Google: turn it on and paste the Google client ID and secret.
4. In Supabase, Authentication, URL Configuration: set Site URL to the deployed URL and add it to Redirect URLs.
5. Put the project URL, publishable (anon) key and Google OAuth Client ID in `config.js`. All three are public; row-level security keeps each person's rows private. With a Client ID set, the app shows Google's own button (Google displays this site's address, not the Supabase one) and signs in with an id token; "Trouble signing in?" falls back to the redirect flow.

`vendor/supabase-2.119.2.js` is the UMD build of `@supabase/supabase-js` 2.119.2 (MIT, see `vendor/supabase-LICENSE`).
