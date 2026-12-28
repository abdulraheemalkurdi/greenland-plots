# GreenLand plots

Website for the plots of GreenLand, a gated compound in Naour, Amman. Plain static files on GitHub Pages, served from the root of `main`.

- **A push to `main` is live for everyone within a minute or two.** There is no staging copy. Check on a phone size and a desktop size before pushing.
- **This repository is public.** Never commit anything internal: names of buyers, notes, messages, unpublished prices, keys or tokens. Private notes belong in `CLAUDE.local.md`, which git ignores.

## The pages

| Address | File | What it is |
| --- | --- | --- |
| [/](https://abdulraheemalkurdi.github.io/greenland-plots/) | `index.html` (one self-contained file) | The main page that customers use |
| [/demo.html](https://abdulraheemalkurdi.github.io/greenland-plots/demo.html) | `demo.html` | The earlier map page, still online |
| [/next/](https://abdulraheemalkurdi.github.io/greenland-plots/next/) | `next/` | Demo of the next version: the whole project in 3D from drone footage. `noindex` |

New ideas go into `next/`. Change `index.html` or `demo.html` only when the owner asks for that page, with one exception: status and content updates (sold, reserved, prices, phone, texts) go to **every** page.

`README.md` describes the main page, `next/README.md` the demo, `tools/scene/README.md` how the 3D scene was made.

## Changing the status of a plot

1. `plots-status.json`: `Available`, `Reserved` or `Sold`. All pages read it when they open and every 60 seconds.
2. The fallback copies built into the pages, used when that file cannot be read: the JSON in `<script id="data">` in `index.html`, and `window.EMBED` in `demo.html`.
3. `next/` needs nothing: it draws the plots live over the scene and over the films.
4. The clips in `vid/` have the status of that day painted into the picture. `index.html` hides a clip by itself while its painted status (table `vst` in the same JSON) differs from the live one. Do not edit `vst` to bring a clip back, render the clip again.

Put it all in one commit. A sold plot disappears from every list and map.

## Rules for everything visible

- Arabic first, English second. Every text exists in both languages and both reading directions.
- Buttons, chips and boxes are full squares: no rounded corners. Light: GreenLand green `#00874b`. Dark: white outline.
- Few words, few buttons. The visitor swipes, zooms and taps a plot, and the rest happens by itself.
- Numbers with thousands separators and no decimals, unit beside the amount. Dates as DD/MM/YYYY.
- Plot borders are straight lines. No haze or cloud effect over the land. Nothing melted or distorted: stop the camera before a view turns ugly.
- Far away, the plots are strongly coloured. They get lighter as the visitor zooms in, so that the land itself can be seen.
- Every page that shows sizes or borders keeps the disclaimer: only the land plan, the title deed (القوشان) and the site plan (مخطط الموقع) are official.
- Anything imagined with AI says so on the picture itself, also in shared pictures.
- Removed on request, do not bring back: left and right arrows, the list of drone clips, a "replay tour" button, a "last updated" line, a floating call button, an "all plots" chip.

## Working on `next/`

```
cd next
npm install
npm run build        # bundles src/ into app.js and stamps ?v=… into index.html
cd .. && npx serve . # then open http://localhost:3000/next/
```

- Edit `next/src/*.js`, `next/style.css` and `next/index.html`. Never edit `next/app.js` by hand: it is the built file. Commit it together with the sources.
- It needs WebGL2. `next/real/` holds about 380 MB of films and scene files, and a visitor loads only what the view needs.
- The camera keeps a distance at which each place still looks sharp (`reach` and `hold` in `src/camera.js`, table `q` in `real/gs.json`). Do not lower it to get nearer: houses the drone saw only from afar turn into melted shapes.
- It has to run smoothly on a mid-range phone. How that works stands in `next/README.md` (How it stays smooth). `?fps` shows the pace of a device: ask for a screenshot of it when a phone is slow, and do not judge by a fast computer.
- Test links: `?plot=383`, `?plot=383&built`, `?built`, `?plot=225` (the villa), `?fly=0286`, `?tv`, `?lang=en`, `?view=draw`.
- `window.GL` holds the page's parts for tests in the browser console, for example `GL.plotV('383')`, `GL.built(true)`, `GL.cam.s`.

## Git

- The history holds about 1 GB of earlier pictures. `git clone --depth 1` is much faster.
- GitHub refuses files above 100 MB, and a published site above 1 GB.
