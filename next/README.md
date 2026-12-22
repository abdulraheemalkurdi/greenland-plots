# GreenLand · المجسّم الحيّ / The living model

**العربية**

صفحة تجريبية مستقلة: https://abdulraheemalkurdi.github.io/greenland-plots/next/
لا تغيّر شيئاً في الموقع الحالي، ولا تظهر في نتائج البحث (`noindex`).

- **المنظر الحقيقي**: الأرض والشوارع والبيوت محسوبة من فيديوهات الدرون نفسها، ومعظمها من تصوير 09/05/2026. الأماكن التي لم يغطّها هذا التصوير مأخوذة من تصوير 04/05/2024، فقد تختلف عن الواقع اليوم، وشكلها أبسط لأن اللقطات فيها أقل. حولها صور الأقمار الموجودة أصلاً في الموقع الرئيسي (مجلد `sat/`، من Mapbox).
- **من كاميرا الدرون**: اثنا عشر مقطعاً من تصوير 09/05/2026 تظهر فيها كل القطع المعروضة والمحجوزة حالياً، ترسم الصفحة القطع فوقها بحالتها الحالية وقت المشاهدة. لا شيء مرسوم داخل الفيديو نفسه، فعند بيع قطعة تختفي من الفيديو وحدها.
- القطع مأخوذة من مخطط الأراضي ومطابقة على الشوارع في التصوير. الفرق في معظم المواقع أقل من متر، ووصل في جدار واحد في أقصى الغرب إلى نحو 3.7 متر.
- حالة القطع تُقرأ مباشرة من `plots-status.json` في المجلد الرئيسي كل 60 ثانية. عند تغيير حالة قطعة لا يلزم أي تعديل هنا.
- لإضافة قطعة جديدة للبيع، أو تعديل مساحة أو سعر المتر، يُعدَّل `model.json`، وشكل القطعة موجود في `model.bin`.
- المساحات والأطوال للتوضيح. المرجع الرسمي هو مخطط الأراضي وسند التسجيل (القوشان) ومخطط الموقع.

**English**

A separate demo page. It changes nothing on the current site and is kept out of search results (`noindex`).

- **Real view**: the ground, streets and houses are computed from the drone videos themselves, mostly the shoot of 09/05/2026. Places it did not cover come from the shoot of 04/05/2024, so they may differ from today, and their shapes are simpler because fewer pictures show them. The satellite pictures the main site already has (`../sat/`, from Mapbox) surround the model.
- **From the drone's camera**: twelve clips of 09/05/2026; every plot now for sale or reserved appears in at least one. The page draws the plots over them at their status at the time of viewing. Nothing is painted into the video files, so a sold plot disappears from the films by itself.
- Plots come from the land plan and are fitted to the streets in the pictures. The difference is under a metre in most places checked, and about 3.7 m at one wall in the far west.
- Plot status is read live from `../plots-status.json` every 60 seconds. A status change needs no edit here.
- Areas, price per m², groups and the villa's figures are in `model.json`. Plot shapes, streets, houses, trees and ground heights are in `model.bin`.
- `vst` in `model.json` is a copy of the table in the main `index.html`: the status painted inside each older drone clip in `../vid/`. A clip is hidden while its painted status differs from the live one. When a clip is re-edited, update both copies.
- A plot that was not for sale when `model.json` was made needs a new entry there before it can appear.
- Areas and lengths are for illustration. The land plan, title deed (Qoushan) and site plan are the official reference.

## Links

| Address | What it opens |
| --- | --- |
| `?plot=412` | one plot |
| `?plot=412#b=2.60.1.1.1.1` | a house on it: floors, size 0–100, roof, stone, pool, trees |
| `?plot=225` | the villa |
| `?plot=390&fly=1` | the drone film at the moment it shows this plot |
| `?plot=390&fly=1#b=2.60.1.1.1.1` | the same film with a house standing on the plot |
| `?fly=0401` | one film from its start |
| `?q=زاوية 700` | a search |
| `?view=draw` | the drawn model only |
| `?lang=en` | English |
| `?tv` | office screen, runs by itself |
| `?ar` | the model on a table (phone) |

## Files

| File | Purpose |
| --- | --- |
| `app.js` | built from `src/`; do not edit by hand |
| `src/main.js` | the page: views, search, sharing, tour, office screen |
| `src/real.js` | the real view: photo tiles by distance, satellite pictures, plots painted on the ground |
| `src/fly.js` | drone clips played from their true place, with the plots over them |
| `src/world.js`, `camera.js`, `sun.js`, `villa.js` | drawn model, camera, sun position for Naour, house builder |
| `src/ask.js` | understands requests such as "corner about 700 m²" in Arabic and English, on the device |
| `src/i18n.js` | words on the page, Arabic and English |
| `real/index.json`, `real/*_*_*.bin` | the photo model in four levels of detail, squares of 400, 200, 100 and 50 m |
| `real/ground.bin` | ground heights measured by the drone |
| `real/flights.json`, `flights.bin` | where the camera was at every moment of each clip |
| `real/f*.h.mp4`, `f*.m.mp4`, `f*.webp` | the clips in 1080p and 720p, and their pictures |
| `greenland.glb`, `greenland.usdz` | table-top model for Android and iPhone; no plot status in it |
| `og.jpg`, `ar.jpg` | link preview and AR pictures |

## Build

```
cd next
npm install
npm run build
```

To try it locally, serve the repository root (`npx serve .`) and open `/next/`. The page also uses `../plots-status.json`, `../vid/`, `../villa/` and the logo from the main site.

## Before this becomes the main site

- The satellite pictures are sharp up to about 650 m around the project and softer beyond. For sharp pictures everywhere, create a Mapbox public token limited to the site's address (https://account.mapbox.com/access-tokens/create, field "URL restrictions") and put it in `index.html`: `<meta name="mapbox-token" content="...">`. The page then loads Mapbox Satellite by itself. GitHub blocks tokens in a push until the owner allows them.
- `real/` is large. GitHub Pages is meant for light traffic, so move `real/` to a content network if visits grow.

Ground heights in the drawn model use the street levels on the land plan and Terrain Tiles (SRTM courtesy of the U.S. Geological Survey).

Made with three.js, meshoptimizer, fflate and uqr (MIT), Tabler icons (MIT), and the Lexend and Readex Pro fonts (OFL).
