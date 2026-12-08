# GreenLand plots page: setup

## Files
- `GreenLand-lots.html`: the page. It works on its own, with all data built in.
- `plots.geojson`: the shape of every plot, already aligned to the satellite image. Each plot has a `plot_id`.
- `plots-status.json`: the status feed: `plot_id`, `status` (Available / Reserved / Sold), `price` (JOD, or empty for "on request"), `area_sqm`.
- `plan-lines.geojson`: the street and plot lines drawn over the satellite image.

Upload all four to the same folder on greenland.jo (for example `greenland.jo/plots/`).
The page then reads the files live and checks for status changes every 60 seconds.

## Changing a plot's status
**Simplest:** edit `plots-status.json` on the server, for example change `"status":"Available"` to `"Reserved"`.

**Google Sheet (recommended for the sales team):**
1. Make a sheet with the columns `plot_id | status | price | area_sqm` and one row per plot.
2. File → Share → Publish to web → choose the sheet → **CSV** → Publish, then copy the link.
3. In `GreenLand-lots.html`, find `CONFIG` near the bottom and set `statusUrl:'<that link>'`.

**Firebase Realtime Database:**
1. Store the data as `plots/<plot_id>: {status, price, area_sqm}`.
2. Set `statusUrl:'https://YOUR-PROJECT.firebaseio.com/plots.json'`.
3. Allow public read on `plots`.

## Other settings (in `CONFIG`)
- `refreshSeconds`: how often to check for status changes (default 60).
- `whatsapp`: the number used by every WhatsApp button (default 962797033330).
- `pricePerSqmFrom`: shown when a plot has no price (default 290).

## "Where am I?" (live GPS)
Browsers only share a visitor's location on secure (https) pages, so this button works once the page is on greenland.jo with https.
It may not work when the file is opened straight from a computer.
