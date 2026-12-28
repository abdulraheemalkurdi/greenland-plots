# How the 3D scene of `/next/` was made

These are the scripts as they ran in December 2026 on one Linux machine with two processor cores, 8 GB of memory and no graphics card. They are here so that the scene can be made again when new drone footage arrives. They are not needed to run or change the page.

**Paths are written into the scripts:** `solve/` lived in `/home/claude/real`, `splats/` in `/home/claude/gs`, the page's sources in `/home/claude/next`. Put the folders there or replace the paths first. The footage, the cut pictures and the learned model are too large for this repository. What is kept in `data/`:

| File | Content |
| --- | --- |
| `data/cams_poses.npz` | place, direction and lens of all 2,526 solved pictures: `names` (clip and frame number), `kind` (0 film of 09/05/2026, 1 photograph of 09/05/2026, 2 film of 04/05/2024), `K` (focal length, middle, one distortion value), `R`, `t`, `wh`. This took the longest to work out, so start from it and add new pictures to it |
| `data/reg.npz` | the step from the pictures' frame to the metres of the land plan (`Reg` in `solve/maketiles.py`) |
| `data/ids.npy` | which pictures were used for the surface |

Plan metres, used everywhere in the page: x to the right on the plan, z down the plan, y up (level on the plan minus 60).

## 1. Where every picture was taken (`solve/`)

1. `geo.py`, `cov.py`, `cov2.py`, `sel.py`: rough places from the drone's own GPS track, and which frames to cut from the films.
2. `feat.py`, `feat24.py`, `packdesc.py`, `pairs.py`, `pairs24.py`, `domatch.py`, `domatchX.py`, `verify.py`: features and matches (pycolmap, `c/fmatch.c`).
3. `sfm.py`, `align.py`, `blocks.py`, `cross.py`, `tie.py`, `lift.py`, `tri.py`, `ba.py`, `tilt.py`, `level.py`, `export.py`: solve all cameras, join the two years, level everything → `cams.npz`.
4. `ortho.py`, `reg.py`, `reg2.py`, `run_reg.py`: straight-down picture of the ground and its fit to the kerbs on the land plan → `reg.npz`.

## 2. Surface: ground heights and unseen shapes (`solve/`)

`choose.py`, `dense.py`, `run_dense.py`, `run_extra.py`, `refill.py` (distance of every pixel, `c/mvs.c`) → `run_ground.py`, `run_ground2.py`, `build.py` (bare ground) → `mesh.py`, `run_mesh.py`, `run_blocks.py`, `islands.py`, `relief.py`, `run_lod2.py` (one surface in levels) → `maketiles.py`, `finish.py` (`real/*.g`, `ground.bin`, `index.json`).

The page never shows this surface. It hides plot borders behind houses, and it gives the splats their starting points.

## 3. Drone films with live plots (`solve/`)

`flight.py`, `flexport.py`, `run_flights.py`: follow the solved points from frame to frame, camera for every frame of each web clip → `real/flights.json`, `flights.bin`.

## 4. The scene itself: 3D Gaussian splats (`splats/`)

`gs.c` draws splats and learns from pictures on the processor (AVX-512). Build it with `gcc -O3 -march=native -ffast-math -fopenmp -shared -fPIC -o libsplat.so gs.c -lm`, and `vox.c` the same way as `libvox.so`.

1. `prep.py`: which pixels may teach, sky colour. `init2.py`: starting points from the surface. `far.py`: the country out to 5 km.
2. `train.py`: 1,983 pictures, about 0.6 seconds a step. Runs of 6,000 steps, then `dens_far.py` (the land right around the project in four times the detail), then on to 9,600. From step 4,000 on, a random colour stands behind the land, so that the ground learns to be solid.
3. `cmap.py`: colour curve from the learning pictures to the neutral look of the films and photographs. `back.py`: a plain ground layer under thin spots.
4. `reach.py`, `reach2.py`: from which sides and how closely every place was filmed → how near the camera may come there (`q` in `gs.json`).
5. `export3.py`: squares of 64 m in three levels → `next/site/real/*.s` and `gs.json`.

6. `tiny.py` keeps the finished points for the next steps in `/tmp/sets.npz`. `base.py`, `base2.py` draw the land from straight above, colours and heights, and `base_out.py` packs them: `next/site/real/b?.webp` (`bp.webp` is `/tmp/bp62.webp` of `base2.py`).
7. `export_tiny.py 1.8 4.5 3.0`: the very light set `ta.s`, `tb.s` of what stands on that ground. Every device loads it first. It adds `z` to `gs.json`, so run it after `export3.py`. `sa.s` of `export3.py` is no longer used.

Run only one large step at a time: learning takes 2.5 GB, the export up to 4 GB.

`pr.py` draws any scene from any place, which is the quickest way to judge a result.

## 5. The imagined houses (`splats/`)

`hx.py` takes the simple guide houses out of the page, ten drone pictures with these houses on them went to an image model (Higgsfield), `hs.py` lays the colours of the returned pictures on the shapes, `hs2.py` completes the sides that no picture shows and adds trees. The result goes into the files of step 5 above.

## With new footage

1. Cut frames, add them to the matches, and solve them against `cams_poses.npz` (parts 1 and 3).
2. If houses have been built since, learn the scene again from the starting points; for small changes go on from the present scene. The learned model is not kept here: read the fine squares `next/real/s*.s` and the country `next/real/sb.s` back (layout of the bytes in `next/README.md`). Their colours already carry the curve of `cmap.py`.
3. Export, then check on a phone and a computer: the start view, one plot at the edge, the villa, the park.
