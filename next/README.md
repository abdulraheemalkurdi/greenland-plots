# GreenLand · المجسّم الحيّ / The living model

**العربية**

صفحة تجريبية مستقلة: https://abdulraheemalkurdi.github.io/greenland-plots/next/
لا تغيّر شيئاً في الموقع الحالي، ولا تظهر في نتائج البحث (`noindex`).

- حالة القطع تُقرأ مباشرة من `plots-status.json` في المجلد الرئيسي كل 60 ثانية. عند تغيير حالة قطعة لا يلزم أي تعديل هنا.
- لإضافة قطعة جديدة للبيع، أو تعديل مساحة أو سعر المتر، يُعدَّل `model.json`، وشكل القطعة موجود في `model.bin`.
- المساحات والأطوال للتوضيح. المرجع الرسمي هو مخطط الأراضي وسند التسجيل (القوشان) ومخطط الموقع.

**English**

A separate demo page. It changes nothing on the current site and is kept out of search results (`noindex`).

- Plot status is read live from `../plots-status.json` every 60 seconds. A status change needs no edit here.
- Areas, price per m², groups and the villa's figures are in `model.json`. Plot shapes, streets, houses, trees and ground heights are in `model.bin`.
- `vst` in `model.json` is a copy of the table in the main `index.html`: the status painted inside each drone clip. A clip is hidden while its painted status differs from the live one. When a clip is re-edited, update both copies.
- A plot that was not for sale when `model.json` was made needs a new entry there before it can appear.
- Areas and lengths are for illustration. The land plan, title deed (Qoushan) and site plan are the official reference.

## Links

| Address | What it opens |
| --- | --- |
| `?plot=412` | one plot |
| `?plot=412#b=2.60.1.1.1.1` | a house on it: floors, size 0–100, roof, stone, pool, trees |
| `?plot=225` | the villa |
| `?q=زاوية 700` | a search |
| `?lang=en` | English |
| `?tv` | office screen, runs by itself |
| `?ar` | the model on a table (phone) |

## Files

| File | Purpose |
| --- | --- |
| `app.js` | built from `src/`; do not edit by hand |
| `src/main.js` | the page: views, search, sharing, tour, office screen |
| `src/world.js`, `camera.js`, `sun.js`, `villa.js` | 3D model, camera, sun position for Naour, house builder |
| `src/ask.js` | understands requests such as "corner about 700 m²" in Arabic and English, on the device |
| `src/i18n.js` | every word on the page, Arabic and English |
| `greenland.glb`, `greenland.usdz` | table-top model for Android and iPhone; no plot status in it |
| `og.jpg`, `ar.jpg` | link preview and AR pictures |

## Build

```
cd next
npm install
npm run build
```

To try it locally, serve the repository root (`npx serve .`) and open `/next/`. The page also uses `../plots-status.json`, `../vid/`, `../villa/` and the logo from the main site.

Ground heights use the street levels on the land plan and Terrain Tiles (SRTM courtesy of the U.S. Geological Survey).

Made with three.js, fflate and uqr (MIT), Tabler icons (MIT), and the Lexend and Readex Pro fonts (OFL).
