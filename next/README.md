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
| `?fps` | a small panel that shows how smoothly this device draws. Ask for a screenshot of it when somebody reports a slow phone |
| `?tv` | office screen, runs by itself |
| `?ar` | the model on a table (phone) |

## Files

| File | Purpose |
| --- | --- |
| `app.js` | built from `src/`; do not edit by hand |
| `src/main.js` | the page: views, search, sharing, tour, office screen, the scene's controls |
| `src/camera.js` | swipe, zoom, tilt, flights between views; the drawn model has its own older handling in the same file |
| `src/splat.js` | the scene's points (3D Gaussian splats) and the imagined houses: which squares are needed, loading, unpacking and sorting beside the page |
| `src/view.js` | how the scene gets onto the screen smoothly on every device, see below |
| `src/film.js`, `src/fly.js` | a drone film as a layer over the scene, at the exact place of the drone; which film shows which plot best |
| `src/real.js` | the plots with straight borders on the measured ground |
| `src/world.js`, `sun.js`, `villa.js` | drawn model, sun position for Naour, house builder |
| `src/ask.js` | understands requests such as "corner about 700 m²" in Arabic and English, on the device |
| `src/i18n.js` | words on the page, Arabic and English. The words of the scene are in `XT` in `main.js` |
| `real/gs.json` | index of the scene: squares of 64 m, number of points, heights, which points lie on which plot, the houses, and `q`: how near the camera may come at each place and from each side before the scene has less detail than the screen |
| `real/bo.webp`, `bp.webp`, `bw.webp` | the land from straight above: around the project (1.07 m to a pixel), the project itself (0.5 m), the country (20 m). This is the ground of every picture |
| `real/bh.webp`, `bg.webp` | heights. In `bh.webp` red is today with houses and trees, green the same with the imagined houses, blue the bare ground; metres = value × 100 / 255 − 25. `bg.webp`: the country, value × 200 / 255 − 40 |
| `real/ta.s`, `tb.s` | what stands on that ground, very light, and the country. Loaded first by every device |
| `real/sb.s` | a richer version of the country, for computers only |
| `real/m*_*.s`, `s*_*.s` | squares of 64 m in a middle and a fine version. Loaded when the camera comes near |
| `real/hb.s`, `n*.s`, `h*.s` | the imagined houses: all in one light file, then a middle and a fine file per plot |
| `real/index.json` | size and place of the ground heights, dates of the footage |
| `real/ground.bin` | ground heights measured by the drone |
| `real/flights.json`, `flights.bin` | where the camera was at every moment of each film |
| `real/f*.h.mp4`, `f*.m.mp4` | the twelve films of 09/05/2026 in 1440p and 900p, without anything painted into them |
| `real/p2151.webp` | the drone photograph of the villa; its place is in `gs.json` under `u` |
| `greenland.glb`, `greenland.usdz` | table-top model for Android and iPhone; no plot status in it |
| `og.jpg`, `ar.jpg` | link preview and AR pictures |

A `.s` file is one raw-deflate stream of byte planes, 17 bytes per point: x, y, z (16 bits, each the difference to the point before, folded to positive), three sizes, three turn values with their high bits, green, red−green, blue−green, opacity. `open()` in `splat.js` reads it, `enc()` in `tools/scene/splats/pack.py` writes it, `tools/scene/splats/export3.py` and `export_tiny.py` make all of them.

## How it stays smooth

The first version of 28/12/2026 drew every point of the view in every screen refresh: 1,154,179 points at the start on a phone. That was far too much for most phones. Now (`src/view.js`):

- A picture of the scene is drawn **in parts beside the screen**, a part per refresh, each as large as this device can do without missing a refresh. The page finds that out while it runs (`pace`) and remembers it.
- In the meantime **every refresh shows the last finished picture, bent to where the camera is now** with the measured heights. So the view follows the hand at once and its details follow a blink later. When the view rests, one picture in full sharpness is made and then nothing is drawn any more.
- The **ground is a picture from above** on the real heights. Points are only needed for what stands on it, except close up.
- A device that can draw everything at once does so, without any of this.
- Borders behind houses and trees are hidden with the measured heights (`SEEN` in `src/world.js`).

Do not raise `max`, `r1`, `r2` in `src/splat.js` or the pixel ratio `cr` in `src/view.js` because it looks fine on a fast computer. Check `?fps` on a real mid-range phone first.

## What a visitor downloads

A phone opens the page after about 5.5 MB and has the whole start view at 7 MB. A computer loads up to 40 MB of finer squares by itself. Near a plot a few MB of fine squares follow. A film takes 4 to 10 MB on a phone (900p) and up to 19 MB on a large screen (1440p).
