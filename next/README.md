# GreenLand · المجسّم الحيّ / The living model

**العربية**

صفحة تجريبية مستقلة: https://abdulraheemalkurdi.github.io/greenland-plots/next/
لا تغيّر شيئاً في الموقع الحالي، ولا تظهر في نتائج البحث (`noindex`).

- **من بعيد**: صورة القمر الصناعي الموجودة أصلاً في الموقع الرئيسي (مجلد `sat/`، من Mapbox) مفروشة على ارتفاعات الأرض المقاسة، والقطع مرسومة عليها. هذه الصورة أقدم من تصوير 09/05/2026، فلا تظهر فيها بعض البيوت الجديدة.
- **من قريب**: كل تقريب يفتح صورة حقيقية من الدرون بدقة 4K، والقطع مرسومة عليها بحالتها الآن. عدد الصور 216، ولكل قطعة من 3 إلى 9 زوايا. معظمها من تصوير 09/05/2026، والأماكن التي لم يغطّها هذا التصوير، ومنها الفيلا والقطعتان 319 و320، من تصوير 04/05/2024 فقد تختلف عن الواقع اليوم. تاريخ التصوير مكتوب تحت كل صورة.
- **بعد البناء والمساء**: صور تخيلية صُنعت بالذكاء الاصطناعي (Higgsfield) فوق عشر من صور الدرون: بيت وحديقة داخل حدود كل قطعة، وما خارج القطع يبقى الصورة الحقيقية كما هي. ثلاث منها لها نسخة مسائية، وفيها تغيّر الضوء على الصورة كلها. مكتوب على كل منظر منها أنه صورة تخيلية وليس تصميماً معتمداً. القطعة المباعة يختفي رقمها، لكن بيتها يبقى في الصورة. القطعة 395 تظهر في صورة الحي فقط لأن صور الدرون العشر تقصّها عند الحافة.
- **من كاميرا الدرون**: اثنا عشر مقطعاً من تصوير 09/05/2026 تظهر فيها كل القطع المعروضة والمحجوزة حالياً، ترسم الصفحة القطع فوقها بحالتها الحالية وقت المشاهدة. لا شيء مرسوم داخل الصور أو الفيديو، فعند بيع قطعة تختفي منها كلها وحدها.
- القطع مأخوذة من مخطط الأراضي ومطابقة على الشوارع في التصوير. الفرق في معظم المواقع أقل من متر، ووصل في جدار واحد في أقصى الغرب إلى نحو 3.7 متر.
- حالة القطع تُقرأ مباشرة من `plots-status.json` في المجلد الرئيسي كل 60 ثانية. عند تغيير حالة قطعة لا يلزم أي تعديل هنا.
- لإضافة قطعة جديدة للبيع، أو تعديل مساحة أو سعر المتر، يُعدَّل `model.json`، وشكل القطعة موجود في `model.bin`.
- المساحات والأطوال للتوضيح. المرجع الرسمي هو مخطط الأراضي وسند التسجيل (القوشان) ومخطط الموقع.

**English**

A separate demo page. It changes nothing on the current site and is kept out of search results (`noindex`).

- **From far away**: the satellite picture the main site already has (`../sat/`, from Mapbox), laid on the measured ground heights, with the plots drawn on it. It is older than 09/05/2026, so some new houses are missing in it.
- **Close up**: every zoom opens a real drone picture in 4K with the plots drawn on it at their present status. There are 216 pictures, and each plot has 3 to 9 angles. Most are from 09/05/2026. Places that shoot did not cover, among them the villa and plots 319 and 320, are from 04/05/2024 and may differ from today. The date is written under every picture.
- **Once built, and in the evening**: imagined pictures made with AI (Higgsfield) on top of ten of the drone pictures: a house and garden inside the borders of each plot, while everything outside the plots stays the real photograph. Three of them also have an evening version, in which the light of the whole picture changes. Each of these views says that it is imagined and not an approved design. When a plot is sold its number disappears, but its house stays in the picture. Plot 395 appears only in the neighbourhood picture, because the ten pictures cut it off at the edge.
- **From the drone's camera**: twelve clips of 09/05/2026; every plot now for sale or reserved appears in at least one. The page draws the plots over them at their status at the time of viewing. Nothing is painted into the pictures or films, so a sold plot disappears from all of them by itself.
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
| `?built`, `?built=2` | the neighbourhood once built, and in the evening |
| `?plot=383&built=1` | one plot once built (`2` for the evening) |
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
| `src/real.js` | the view from far away: satellite pictures on the hills, the plots with straight borders |
| `src/photo.js` | the close views: which picture to open, gliding between pictures, plots and planned houses drawn on them |
| `src/fly.js` | drone clips: every moment is a picture whose place is known, shown by `photo.js` |
| `src/world.js`, `camera.js`, `sun.js`, `villa.js` | drawn model, camera, sun position for Naour, house builder |
| `src/ask.js` | understands requests such as "corner about 700 m²" in Arabic and English, on the device |
| `src/i18n.js` | words on the page, Arabic and English |
| `real/photos.json` | place, angle, lens and hour of the 216 pictures, and which of them show each plot best |
| `real/p*.webp`, `q*.webp`, `m*.webp` | each picture in 4K, a small version that opens first, and a mask of what stands above the ground, so that borders pass behind houses |
| `real/b*.webp`, `qb*`, `t*`, `mb*`, `e*` | the imagined houses: sharp cut-out, small whole picture, map of when each point appears and which plot it belongs to, mask with the new houses, evening version. The files carry the standard note for pictures made partly with AI |
| `real/index.json`, `real/*_*_*.g` | shapes of houses and trees worked out from the videos. They are never shown, they only hide the borders behind houses in the films |
| `real/ground.bin` | ground heights measured by the drone |
| `real/flights.json`, `flights.bin` | where the camera was at every moment of each clip |
| `real/f*.h.mp4`, `f*.m.mp4`, `f*.webp` | the clips in 1440p and 900p, and their pictures |
| `greenland.glb`, `greenland.usdz` | table-top model for Android and iPhone; no plot status in it |
| `og.jpg`, `ar.jpg` | link preview and AR pictures |

## Build

```
cd next
npm install
npm run build
```

To try it locally, serve the repository root (`npx serve .`) and open `/next/`. The page also uses `../plots-status.json`, `../vid/`, `../villa/` and the logo from the main site.

## To take the imagined houses out

Delete the key `b` from `real/photos.json`. The buttons “بعد البناء” and “المساء” then disappear, and the tour shows the simple drawn house again.

## Before this becomes the main site

- The satellite pictures are sharp up to about 650 m around the project and softer beyond. For sharp pictures everywhere, create a Mapbox public token limited to the site's address (https://account.mapbox.com/access-tokens/create, field "URL restrictions") and put it in `index.html`: `<meta name="mapbox-token" content="...">`. The page then loads Mapbox Satellite by itself. GitHub blocks tokens in a push until the owner allows them.
- `real/` is about 600 MB and the published site is limited to 1 GB. GitHub Pages is meant for light traffic, so move `real/` to a content network if visits grow. A visitor only loads what is on screen: about 0.2 MB for a picture when it opens and 1 to 2 MB for its 4K version.

Ground heights in the drawn model use the street levels on the land plan and Terrain Tiles (SRTM courtesy of the U.S. Geological Survey).

Made with three.js, meshoptimizer, fflate and uqr (MIT), Tabler icons (MIT), and the Lexend and Readex Pro fonts (OFL).
