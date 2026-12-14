# 🌹 Smriti's 21st Birthday Surprise (`15 · 12 · 2005 → 2026`)

A mobile-first, interactive 21st birthday website built for **Smriti** (*Hina / Rozy*) featuring **Ghost — Justin Bieber**.

## ✨ What's Inside
1. **Midnight Countdown Gate** — Counts down to `00:00` on December 15, 2026 and unlocks music on tap.
2. **Justin Bieber — Ghost Vinyl Player** — Plays `ghost.mp3` automatically when placed in this folder (with an automatic Spotify embed fallback if `ghost.mp3` isn't present).
3. **Girlfriend Clearance Check** — Beauty slider + playful dodging *"No, I'm stubborn"* button.
4. **21 Candles Cake** — Blow out all 21 candles using your **phone/laptop microphone** or the tap button.
5. **21 Things I Adore About You** — Interactive unlockable notes grid.
6. **Polaroid Frames** — Tap captions to edit or upload photos directly.
7. **Wax-Sealed Love Letter + Rose-Gold Scratch-Off Ticket** — Finger/mouse scratch-off canvas revealing her gift or date plan.

## 🛠️ Quick Setup Before Midnight
1. **Add the song:** Save *Justin Bieber - Ghost* as `ghost.mp3` inside this `smriti-21st` folder (optional — Spotify fallback works automatically if skipped).
2. **Add real photos (optional):** Put photos inside a `photos/` subfolder and update `DEFAULT_CONFIG.photos` in `app.js` (e.g. `src: "photos/1.jpg"`), or test locally with the **Add Our Photos** button.
3. **Personalize your letter & gift:** Open `index.html`, click **⚙️ Customize** in the top right, edit your love letter, 21 reasons, and scratch-off gift text, and click **Save Changes**.
4. **Deploy in 30 seconds:**
   - Drag and drop the `smriti-21st` folder onto **https://app.netlify.com/drop** (or push to GitHub Pages / Vercel).
   - Send her the deployed link (append `?gift=1` if you want to hide the `⚙️ Customize` button, e.g. `https://your-site.netlify.app/?gift=1`).
