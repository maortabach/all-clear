# All Clear

A tiny household checklist for the moments you stand on the stairs wondering "did I turn off the boiler?"

Two iPhones, live sync via Firebase. Toggle something on one phone and it appears on the other within a second. When you open the app within ~100m of home, everything resets so the next time you head out you start fresh.

## What's in this folder

```
all-clear/
├── index.html             ← the whole app (HTML + CSS + JS)
├── manifest.webmanifest   ← tells iOS this is an installable app
├── sw.js                  ← service worker, makes it work offline
├── apple-touch-icon.png   ← icon iOS uses on the home screen
├── icon-192.png           ← icons for the manifest
├── icon-512.png
└── README.md              ← this file
```

## Step 1 — Firebase setup (one-time, free)

The app syncs between phones using Firebase Realtime Database (Google's free tier). You set this up once and never touch it again.

1. Go to https://console.firebase.google.com and create a project.
2. In the left sidebar: **Databases & Storage → Realtime Database → Create database**. Pick any region, start in test mode.
3. Go to **Settings (gear icon) → Project settings → Your apps → </> Web**. Register the app and copy the `firebaseConfig` values.
4. In `index.html`, find the `FIREBASE_CONFIG` object near the top of the `<script>` section and paste your values in.
5. In the Realtime Database **Rules** tab, publish these rules so both phones can read and write:

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

The config being in the HTML is normal and safe for Firebase web apps — your data is protected by the rules, not by hiding the config. For a private household checklist with no sensitive data this is completely fine.

## Step 2 — Get it onto the internet (free, HTTPS required)

Apple requires HTTPS for geolocation and "Add to Home Screen" to work properly.

### GitHub Pages (recommended)

1. Create a free account at https://github.com.
2. Create a new **public** repository (e.g. `all-clear`). Check "Add a README" so it's not empty.
3. Click **Add file → Upload files** and drag in all files from this folder.
4. Go to **Settings → Pages**. Under "Branch", pick `main`, root folder. Click Save.
5. Wait ~1 minute. Your app is live at `https://YOUR-USERNAME.github.io/all-clear/`.

To update later: go to the repo, click the file, click the pencil icon to edit — or use **Add file → Upload files** to replace files. GitHub Pages rebuilds in ~30 seconds.

### Netlify Drop (alternative, even simpler)

1. Go to https://app.netlify.com/drop
2. Drag the entire `all-clear` folder onto the page.
3. Netlify gives you a URL like `https://random-name-123.netlify.app`. That's your app.

## Step 3 — Install it on each iPhone

1. On the iPhone, open **Safari** (must be Safari — Chrome on iOS won't install PWAs).
2. Go to your URL.
3. Tap the **Share** button (square with arrow pointing up).
4. Scroll down and tap **Add to Home Screen**.
5. Name it "All Clear" and tap **Add**.

You'll see the icon on the home screen. Tapping it opens it full-screen with no browser chrome. Repeat on the second iPhone.

## Step 4 — One-time setup on each phone

**Both phones need to do this independently** — home location is per-device, not synced.

1. While you're at home, open the app.
2. Tap **Set this location as home**.
3. Tap **Allow** on the iOS location prompt.

Now whenever either phone opens the app within ~100m of home, the list resets automatically. The **I'm Home — Reset All** button is the manual fallback.

Note: your partner needs to tap "Set this location as home" on her phone too — it won't carry over from yours.

## How sync works

- Toggle, reset, add or remove an item on one phone → the other phone updates within ~1 second.
- The small dot next to "All Clear" in the header shows connection status: green = synced, red = offline.
- If a phone goes offline, any changes are queued locally and sync automatically when the connection returns.
- **What syncs:** the checklist items and their toggle states.
- **What doesn't sync:** home location (each phone has its own) and theme preference (each phone picks their own).

## Daily flow

1. Heading out — open the app, toggle each item as you confirm it.
2. When all toggles are green, the banner says "All set, safe travels."
3. Get back home — the app auto-resets when you open it within 100m of home, or tap "I'm Home" manually.

## Editing the list

Tap **Edit list** to enable delete (✕) buttons and an **+ Add item** button. Each item has an emoji, a name, and an action word ("Off", "Locked", "Closed", etc.). Changes sync to the other phone immediately.

## Theme

Tap the circle/sun/moon button in the top right to cycle between Auto (follows iOS), Light, and Dark. Theme is per-phone.

## Things to know

- **Auto-reset only fires when the app is open or coming to the foreground.** PWAs on iOS can't run location checks in the background. The "I'm Home" button is your fallback.
- **Geolocation accuracy varies.** iOS sometimes reports a position 50m off due to wifi positioning. The 100m radius gives plenty of buffer. If needed, search for `< 100` in `index.html` to adjust it.
- **Firebase free tier limits** are 1 GB storage and 10 GB/month transfer. A checklist app with two users will use a few kilobytes per month — nowhere near the limit.

## Updating the app

When you change `index.html`:

1. Open `sw.js` and bump `const CACHE = 'all-clear-v2';` to `'all-clear-v3'` (or any new string). This forces iPhones to fetch the new version instead of loading the cached one.
2. Re-upload both files to GitHub (or Netlify).
3. On the iPhone, fully close the app (swipe up and flick it away) and reopen.

## Cost

Zero. GitHub Pages, Netlify, and Firebase's Spark plan are all free. No Apple Developer account needed.

## Future ideas

- Push notifications ("you left without confirming the door")
- Apple Shortcuts integration so Siri can ask "did you lock the door?"
- Per-item snooze ("remind me again in 5 minutes")
