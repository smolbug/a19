# 🎂 Happy 19th Birthday, Anany — A Birthday Experience

A mobile-first, cinematic birthday website for Anany. Anyone with the link can watch it. Pure HTML, CSS and vanilla JS (plus a bundled copy of three.js for the 3D cake). No backend, no paid services. Works on GitHub Pages.

## What's inside
Opening screen · letter with text reveal · scrapbook photo collage with lightbox · family wishes (Papa, Mummy, Bhaiya) as chat-style cards · 19 reasons · party-popper entrance · **interactive 3D cake** (drag to rotate, pinch/＋－ to zoom, tap candles, or blow into the mic) · candles out → final message opens automatically with fireworks · pop-able balloons (pop 19 for a surprise) · shooting stars, progress bar, reduced-motion and keyboard support.

```
index.html  style.css  script.js     ← ✏️ all text/media is in CONFIG at the top of script.js
assets/images   photo1…photo12
assets/music    birthday-song.mp3
assets/sounds   balloon-pop.mp3  cracker.mp3
assets/vendor   three.min.js  (3D engine, bundled so it works offline / on GitHub Pages)
```

## Customize (everything in `CONFIG`, top of `script.js`)
| What | Edit |
|---|---|
| Signature / footer / finale name | `CONFIG.from` (default "The ones who are always yours") |
| Letter | `CONFIG.letter` |
| Photos | Just drop `photo13.jpg`, `photo14.png` … into `assets/images/` (numbered, no gaps over 10). They appear automatically. Optional captions: `CONFIG.captions` by number |
| Birth moment (live counters) | `CONFIG.dob` (default `2007-12-11T23:15:00+05:30`) |
| Family wishes | `CONFIG.wishes` (each has `who`, `role`, `emoji`, and a list `t` of chat bubbles — replace with their real words) |
| 19 reasons, finale text | `CONFIG.reasons`, `CONFIG.finale` |
| Real age in days | `CONFIG.dob = "YYYY-MM-DD"` |
| Background music | replace `assets/music/birthday-song.mp3` |

Colors live at the top of `style.css` (`--gold`, `--violet`, `--navy`).

## Run locally
`python3 -m http.server` in this folder, then open http://localhost:8000 (opening index.html directly also works, but 3D loads best via a server).

## Deploy on GitHub Pages
1. Create a free GitHub account, click **New repository**, name it `anany-birthday`, set **Public**.
2. In this folder run:
   ```bash
   git init && git add . && git commit -m "Birthday website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/anany-birthday.git
   git push -u origin main
   ```
   (No Git? Use **Add file → Upload files** and drag in everything, including `assets` and `tools`.)
3. **Settings → Pages → Deploy from a branch → main → / (root) → Save.**
4. After 1–2 minutes it is live at `https://YOUR-USERNAME.github.io/anany-birthday/`. Send the link on his birthday! 🎉

## Notes
- Browsers block autoplay, so music starts when he taps **Enter the Celebration**. The mic feature needs HTTPS (GitHub Pages provides it).
- Total size is about 6 MB.
- Only use music you have the rights to.
