# GreenLand · المشهد الحقيقي / The real scene

**العربية**

صفحة تجريبية مستقلة: https://abdulraheemalkurdi.github.io/greenland-plots/next/
لا تغيّر شيئاً في الموقع الحالي، ولا تظهر في نتائج البحث (`noindex`).

- **مشهد واحد ثلاثي الأبعاد** للمشروع كله، محسوب من تصوير الدرون نفسه. السحب يميناً ويساراً يدوّر، والسحب للأعلى والأسفل يطير فوق الأرض، وإصبعان يقرّبان ويحرّكان ويميلان. لا أسهم ولا قوائم مشاهد.
- **البداية**: الأرض وحدها على كامل الشاشة، مع زرّين في الأسفل: «اليوم / بعد البناء» وعدد القطع المتاحة. زر العدد يفتح البحث والقائمة.
- **الضغط على أي قطعة** يطير إليها ويشغّل فيديو الدرون لها وحده، والقطع مرسومة عليه بحالتها الآن. أي سحب أثناء الفيديو يعيد المشهد من النقطة نفسها. الفيلا ليس لها فيديو جوي خام، فتظهر لها صورة الدرون الحقيقية من 04/05/2024 بالطريقة نفسها.
- **بعد البناء**: بيت وحديقة تخيّليان على كل قطعة معروضة أو محجوزة، يدور المشهد حولهما مثل غيره. ألوان البيوت من عشر صور صُنعت بالذكاء الاصطناعي (Higgsfield)، والجهات التي لا تظهر في تلك الصور مكمّلة من الجهات الظاهرة. مكتوب على الشاشة دائماً أنها صورة تخيلية وليست تصميماً معتمداً.
- معظم المشهد من تصوير 09/05/2026. الأماكن التي لم يغطّها، ومنها الفيلا والقطعتان 319 و320، من تصوير 04/05/2024 فقد تختلف عن الواقع اليوم.
- تقترب الكاميرا من كل مكان بقدر ما صوّره الدرون عن قرب، وتبتعد وحدها فوق الأماكن التي لم يصوّرها إلا من بعيد، حتى لا يظهر بيت مشوّه. الفيديو هو الصورة الأدق.
- القطع مأخوذة من مخطط الأراضي ومطابقة على الشوارع في التصوير. الفرق في معظم المواقع أقل من متر، ووصل في جدار واحد في أقصى الغرب إلى نحو 3.7 متر.
- حالة القطع تُقرأ مباشرة من `plots-status.json` في المجلد الرئيسي كل 60 ثانية. عند تغيير حالة قطعة لا يلزم أي تعديل هنا: تختفي المباعة من المشهد ومن الفيديو ومن «بعد البناء» وحدها.
- المساحات والأطوال للتوضيح. المرجع الرسمي هو مخطط الأراضي وسند التسجيل (القوشان) ومخطط الموقع.

**English**

A separate demo page. It changes nothing on the current site and is kept out of search results (`noindex`).

- **One 3D scene** of the whole project, worked out from the drone footage itself. A swipe to the side turns, a swipe up or down flies over the land, two fingers zoom, move and tilt. No arrows and no list of views.
- **At the start** there is only the land, filling the screen, with two buttons below: today / once built, and the number of available plots, which opens the search and the list.
- **Tapping a plot** flies to it and plays its drone film by itself, with the plots drawn on it at their present status. Any swipe during the film gives the scene back at the same spot. The villa has no such film, so its real drone photograph of 04/05/2024 appears in the same way.
- **Once built**: an imagined house and garden on every plot that is for sale or reserved. The view turns around them like around anything else. The colours of the houses come from ten pictures made with AI (Higgsfield); sides those pictures do not show are completed from the sides they do. The screen always says that this is imagined and not an approved design.
- Most of the scene is from 09/05/2026. Places that shoot did not cover, among them the villa and plots 319 and 320, are from 04/05/2024 and may differ from today.
- The camera comes as near to each place as the drone did, and backs off by itself where the drone only saw it from afar, so that no house looks melted. The film is the sharper record.
- Plots come from the land plan and are fitted to the streets in the pictures. The difference is under a metre in most places checked, and about 3.7 m at one wall in the far west.
- Plot status is read live from `../plots-status.json` every 60 seconds. A status change needs no edit here: a sold plot leaves the scene, the films and the houses by itself.
- Areas, price per m², groups and the villa's figures are in `model.json`. Plot shapes, streets, houses, trees and ground heights of the drawn model are in `model.bin`.
- `vst` in `model.json` is a copy of the table in the main `index.html`: the status painted inside each older clip in `../vid/`. Only the drawn model uses those clips. When a clip is rendered again, update both copies.
- A plot that was not for sale when `model.json` was made needs a new entry there before it can appear.
- Areas and lengths are for illustration. The land plan, title deed (Qoushan) and site plan are the official reference.

## Links

| Address | What it opens |
| --- | --- |
| `?plot=412` | one plot, with its film |
| `?plot=412&built` | the same plot once built |
| `?plot=412#b=2.60.1.1.1.1` | a house of the visitor's own on it: floors, size 0–100, roof, stone, pool, trees |
| `?plot=225` | the villa |
| `?built` | the whole project once built |
| `?fly=0401` | one film from its start |
| `?q=زاوية 700` | a search |
| `?view=draw` | the drawn model with the moving sun |
| `?lang=en` | English |
| `?tv` | office screen, runs by itself |
| `?ar` | the model on a table (phone) |

## Files

| File | Purpose |
| --- | --- |
| `app.js` | built from `src/`; do not edit by hand |
| `src/main.js` | the page: views, search, sharing, tour, office screen, the scene's controls |
| `src/camera.js` | swipe, zoom, tilt, flights between views; the drawn model has its own older handling in the same file |
| `src/splat.js` | the scene: loads, sorts and draws several million soft points (3D Gaussian splats), and the imagined houses |
| `src/film.js`, `src/fly.js` | a drone film as a layer over the scene, at the exact place of the drone; which film shows which plot best |
| `src/real.js` | the plots with straight borders on the measured ground, and the unseen shapes that hide a border behind a house |
| `src/world.js`, `sun.js`, `villa.js` | drawn model, sun position for Naour, house builder |
| `src/ask.js` | understands requests such as "corner about 700 m²" in Arabic and English, on the device |
| `src/i18n.js` | words on the page, Arabic and English. The words of the scene are in `XT` in `main.js` |
| `real/gs.json` | index of the scene: squares of 64 m, number of points, heights, which points lie on which plot, the houses, and `q`: how near the camera may come at each place and from each side before the scene has less detail than the screen |
| `real/sa.s`, `sb.s` | light version of the whole land, and the country around it. Loaded first |
| `real/m*_*.s`, `s*_*.s` | the same squares in a middle and a fine version. Loaded when the camera comes near |
| `real/hb.s`, `n*.s`, `h*.s` | the imagined houses: all in one light file, then a middle and a fine file per plot |
| `real/index.json`, `real/*_*_*.g` | shapes of houses and trees worked out from the videos. Never shown |
| `real/ground.bin` | ground heights measured by the drone |
| `real/flights.json`, `flights.bin` | where the camera was at every moment of each film |
| `real/f*.h.mp4`, `f*.m.mp4` | the twelve films of 09/05/2026 in 1440p and 900p, without anything painted into them |
| `real/p2151.webp` | the drone photograph of the villa; its place is in `gs.json` under `u` |
| `greenland.glb`, `greenland.usdz` | table-top model for Android and iPhone; no plot status in it |
| `og.jpg`, `ar.jpg` | link preview and AR pictures |

A `.s` file is one raw-deflate stream of byte planes, 17 bytes per point: x, y, z (16 bits, each the difference to the point before, folded to positive), three sizes, three turn values with their high bits, green, red−green, blue−green, opacity. `open()` in `splat.js` reads it, `enc()` in `tools/scene/splats/pack.py` writes it, `tools/scene/splats/export3.py` makes all of them.

## What a visitor downloads

The page and the light version are about 15 MB. Sharper squares follow by themselves, about 7 MB more for the first view of a phone and up to 30 MB on a computer, and a film takes 5 to 20 MB. Phones carry up to 760,000 sharper points at a time on top of the light version, computers 3 million. When a device draws slowly the page first lowers the number of pixels, then the number of points.

## Build

```
cd next
npm install
npm run build
```

To try it locally, serve the repository root (`npx serve .`) and open `/next/`. The page also uses `../plots-status.json`, `../vid/`, `../villa/` and the logo from the main site.

## To take the imagined houses out

Delete the keys `b` and `h` from `real/gs.json`. The buttons “اليوم / بعد البناء” then disappear.

## Before this becomes the main site

- GitHub Pages is meant for light traffic, and the published site is limited to 1 GB. If visits grow, move `real/` to a content network.
- The page has no visitor statistics yet: the Google tag of the main site is not on it.

Ground heights in the drawn model use the street levels on the land plan and Terrain Tiles (SRTM courtesy of the U.S. Geological Survey).

Made with three.js, meshoptimizer, fflate and uqr (MIT), Tabler icons (MIT), and the Lexend and Readex Pro fonts (OFL).
