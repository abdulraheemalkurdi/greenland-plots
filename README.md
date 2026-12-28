# GreenLand plots page

**بالعربية باختصار:** `index.html` هي صفحة الأراضي. حالة كل قطعة تُقرأ من `plots-status.json` كل 60 ثانية، فتغيير الحالة يكون بتعديل هذا الملف فقط. فيديو القطعة يختفي تلقائياً إذا تغيّرت حالة أي قطعة مرسومة فيه، إلى أن يُعاد إخراجه.

## Files
- `index.html`: the page (build 25, 21/12/2026). Plot shapes, texts and a fallback copy of the status are built in.
- `plots-status.json`: the live status feed: `plot_id`, `status` (Available / Reserved / Sold), `price` (JOD, or empty for "on request"), `area_sqm`. A plot that is not in the file is shown as not available.
- `sat/`: the satellite pictures of the map (12 files).
- `vid/`: the aerial video of each plot (`.mp4` + its poster `.webp`), the welcome clip (`c60`, `c60h`) and the villa video.
- `villa/`: the villa photos.
- `favicon.svg`, `apple-touch-icon.png`, `logo-white.svg`: icons and logo.
- `demo.html`, `plots.geojson`, `plan-lines.geojson`: the earlier map page and its data. `index.html` no longer reads the two `.geojson` files: editing them does not change the page.

- `next/`: demo of the next version, the whole project in 3D from the drone footage. It has its own `README.md`.
- `CLAUDE.md`: guide for working on this site with Claude Code. `tools/scene/`: how the 3D scene was made.

Keep `index.html`, `plots-status.json`, `sat/`, `vid/`, `villa/` and the two icon files in the same folder.

## Changing a plot's status
Edit `plots-status.json`, for example change `"status":"Available"` to `"Reserved"`, or add `"price": 250000`.
The page reads the file when it opens and again every 60 seconds, then updates the map, the counters, the filters and the lists.
If the file cannot be read, the page shows the status that was built in on 21/12/2026.

The page also accepts a CSV sheet (columns `plot_id,status,price,area_sqm`) or a JSON object keyed by plot number.
To use another address, set `statusUrl` in `CONFIG` near the top of the script in `index.html`.

## Videos and status
Each plot video has the status painted into the picture: green for available, a dark card for reserved.
The page therefore shows a video only while every plot painted in it still has that status in `plots-status.json`.
When a status changes, the videos that show that plot disappear from the page by themselves; the plot still opens with its size, sides, price and buttons.
To bring a video back, it has to be rendered again with the new status.

## Links
- `index.html?plot=384` opens the page on plot 384. The share button of a plot gives this kind of link.
- `index.html#plots` skips the welcome clip.

## "Where am I?"
Browsers share a visitor's location only on secure (https) pages. It does not work when the file is opened straight from a computer.

## Tracking
The page loads the Google tag `GTM-KW5L7R4N` and sends these events: `plot_open`, `villa_open`, `group_open`, `whatsapp_tap`, `call_tap`, `directions_tap`, `share_tap`.

## Going back
The page before build 25 is commit `b97085c`. `git revert` of the build-25 commit restores it.
