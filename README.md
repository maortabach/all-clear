# All Clear

A tiny household checklist for the moments you stand on the stairs wondering "did I turn off the boiler?"

Two iPhones, no backend, no app store. Each phone keeps its own state. When you open the app within ~100m of home, everything resets so the next time you head out you start fresh.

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

## Step 1 — Get it onto the internet (free)

Apple requires HTTPS for geolocation and "Add to Home Screen" to work properly. So you can't just open the file from your hard drive — it needs to live on a real URL. Two easy free options:

### Option A — Netlify Drop (easiest, no account needed at first)

1. Go to https://app.netlify.com/drop
2. Drag the entire `all-clear` folder onto the page.
3. Netlify gives you a URL like `https://random-name-123.netlify.app`. That's your app.
4. (Optional) Sign up for a free Netlify account so the URL stays permanent and you can update the app later.

### Option B — GitHub Pages (slightly more setup, but versions everything)

1. Create a free account at https://github.com.
2. Make a new repository (let's call it `all-clear`). Upload all the files in this folder.
3. In the repo, go to **Settings → Pages**. Under "Source," pick `main` branch, root folder. Save.
4. Wait ~30 seconds. Your app is live at `https://YOUR-USERNAME.github.io/all-clear/`.

Both options give you HTTPS for free, which is what we need.

## Step 2 — Install it on each iPhone

1. On the iPhone, open **Safari** (must be Safari — Chrome on iOS won't install PWAs the same way).
2. Go to your URL.
3. Tap the **Share** button (the square with the arrow pointing up).
4. Scroll down and tap **Add to Home Screen**.
5. Name it "All Clear" and tap **Add**.

You'll see the icon on the home screen. Tapping it opens it full-screen, no Safari address bar, no toolbar. It looks like a real app.

Repeat on the second iPhone.

## Step 3 — One-time setup at home

1. While you're at home, open the app.
2. Tap **Set this location as home**.
3. Tap **Allow** on the iOS location prompt. (Choose "Allow While Using App" — it's the only option a PWA can get anyway.)

That's it. Now whenever you open the app within ~100m of that point, anything you'd checked off resets automatically. There's also an **I'm Home — Reset All** button at the bottom as a manual fallback.

## Daily flow

1. Heading out, open the app, toggle each item as you confirm it (boiler off, door locked, etc.).
2. When all toggles are green, the banner says "All set, safe travels." That's your peace-of-mind moment.
3. Get back home, open the app — it auto-resets (or tap "I'm Home" to be sure).

## Editing the list

Tap **Edit list** to enable delete (✕) buttons next to each row, plus an **+ Add item** button. Each item has an emoji, a name, and an action word ("Off", "Locked", "Closed", whatever fits).

## Theme

Tap the circle/sun/moon button in the top right to toggle between Auto (follows iOS), Light, and Dark.

## Things to know about this approach

- **Each phone is independent.** When she toggles a switch, you don't see it. You picked this for simplicity. If you change your mind later, the app can be upgraded to use a free Firebase or Supabase backend for live sync.
- **Auto-reset only fires when the app is open or coming to the foreground.** PWAs on iOS can't run location checks in the background. The "I'm Home" button is your fallback when you forget to open it.
- **Geolocation accuracy varies.** Sometimes iOS reports a position 50m off due to wifi-based positioning. The 100m radius gives plenty of buffer. If your home is in a tightly packed apartment building you may want to widen it (search for `< 100` in `index.html`).

## Updating the app later

When you change `index.html`:

1. Open `sw.js` and bump `const CACHE = 'all-clear-v1';` to `'all-clear-v2'`. This forces iPhones to fetch the new version.
2. Re-upload to Netlify Drop (or push to your GitHub repo).
3. On the iPhone, fully close the app (swipe up from the bottom and flick it away) and reopen. New version loads.

## Cost

Zero. Netlify and GitHub Pages free tiers are way more than this app will ever need. No Apple Developer account ($99/yr) needed because we never put it through the App Store.

## Future stage 2 ideas (when you're ready)

- Live sync between the two phones (Firebase free tier, ~50 lines of code)
- Push notifications ("you left without confirming the door")
- Apple Shortcuts integration so Siri can ask "did you lock the door?"
- Native iOS app (if you ever get Mac access — same logic, prettier)
