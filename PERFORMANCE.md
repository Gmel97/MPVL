# Measuring vault performance

Open Studio → Performance. Choose a graphics budget separately from the renderer mode. Low, Standard and High cap WebGL at 0.92, 1.8 and 3.69 million pixels, subject to viewport and density limits. CPU retains reduced resolution during motion. These are budgets, not guaranteed frame rates. The idle label appears after 500 ms without a draw. No diagnostic render loop runs.

The panel summarizes the last 120 frame intervals below 500 ms, including any intermittent input gaps. Reset by reopening Studio. CPU draw time includes submission and overlays. GPU timing uses a delayed nonblocking timer query where supported. A dash means no result. Mesh count covers visible scene nodes before clipping. Calls and triangles include optical mask refreshes and WebGL guide batches. GPU memory estimates include uploaded mesh buffers and a four-byte depth mask only. They exclude display buffers, driver allocations and multisampling. Geometry count includes hidden equipment.

## Phase 3.8 baseline

Run `node scripts/benchmark.mjs` on Node 24.12.0. Each scenario warms up 60 steps and measures 360 scene updates with visibility traversal. This excludes rasterization, display and DOM work. The idle case forces updates for comparison. Actual idle activity must be checked in a browser. The loaded case combines compatible equipment. Reload alternates ruler insertion and removal.

Intel i7-8750H environment, one run before and after batching static ticks. Times are median update milliseconds. Geometry content stayed constant by triangle count.

| Scenario | Meshes before → after | Triangles | Median before → after (ms) |
|---|---|---|---|
| idle | 706 → 484 | 36736 | 0.251 → 0.140 |
| orbit | 706 → 484 | 36736 | 0.236 → 0.123 |
| gantry | 706 → 484 | 36736 | 0.255 → 0.131 |
| collimator | 706 → 484 | 36736 | 0.266 → 0.130 |
| couch + arms | 706 → 484 | 36736 | 0.257 → 0.124 |
| MLC | 729 → 541 | 30868 | 0.265 → 0.146 |
| water | 770 → 548 | 37360 | 0.260 → 0.126 |
| loaded | 1072 → 550 | 40984 | 0.276 → 0.129 |
| reload | 1072 → 550 | 40984 | 0.258 → 0.129 |

For browser comparisons record browser, device, renderer, viewport and profile. Hold each interaction for ten seconds, then check frame count stops increasing. Repeat the listed motions using the controls, including scanning and loading the ruler. Compare resource counts after warmup. Initial offline Chromium checks used software WebGL and CPU at 1060 × 720, Low, with the frame counter stationary after settling. Physical GPU performance, sustained memory usage and laptop power targets remain unverified.

The subsequent room pass batches fixed wall trim. The same idle scenario submitted 304 meshes and 40,648 triangles, with a 0.105 ms median scene update. Additional triangles may cost more on the CPU rasterizer. This does not establish a rendering speedup.

## Water phantom assembly

The benchmark adds a tenth scenario, assembly, with the full tank, scanning rail and cable connected. In one Node 24.12.0 run, the quick scan used 368 visible meshes and 41,272 triangles with median / P95 update times of 0.104 / 0.164 ms. The assembly used 382 meshes and 42,148 triangles at 0.105 / 0.191 ms. The idle scene stayed at 304 meshes. The test in test/tank.test.js checks for stable visible geometry identities over 24 changes after warmup. These are scene traversal measurements. Actual frame times and hardware memory consumption depend on the renderer and device.

## Tank leveling

The eleventh benchmark scenario changes one screw pair on every update with the other pair fixed at 1.2 mm. With Node 24.12.0 the level assembly used 395 visible meshes and 43,684 triangles at median / P95 of 0.106 / 0.170 ms. Repeated leveling used 395 meshes and 43,688 triangles at 0.134 / 0.244 ms. The quick preset remained at 368 meshes and 41,272 triangles. The tilted liquid uses two 576-byte arrays for positions and normals. Camera movement alone leaves both buffers unchanged. The benchmark excludes browser rendering, GPU timing and power use.

## Reference detector

The twelfth scenario adjusts the optional reference arm on each update. In one Node 24.12.0 run, the connected assembly with this detector used 404 visible meshes and 44,668 triangles at median / P95 of 0.111 / 0.203 ms. The ordinary assembly used 395 meshes and 43,684 triangles at 0.114 / 0.355 ms. Those timings include traversal only and vary between runs. The quick preset retains 368 visible meshes. A regression test repeats attachment and removal with a moving camera and checks stable geometry identities after warmup.

## Department mode and couch pendant

The thirteenth scenario cycles couch Z from −10 to −15 cm in 1 mm increments, including the geometric distance calculation and digit update. One run under Node 24.12.0 on an i7-8750H used the same warmup and traversal procedure as above. Times vary between runs.

| Scenario | Visible meshes | Triangles | Median / P95 before (ms) | Median / P95 after (ms) |
| --- | ---: | ---: | ---: | ---: |
| Idle | 314 | 41,210 | 0.119 / 0.254 | 0.114 / 0.264 |
| Loaded | 380 | 45,458 | 0.110 / 0.186 | 0.108 / 0.150 |
| Assembly | 405 | 44,246 | 0.119 / 0.236 | 0.115 / 0.276 |
| Pendant | 314 | 41,210 | — | 0.144 / 0.282 |

The pendant adds ten visible meshes and 562 triangles. Its digit positions and normals each occupy 2,088 bytes. Only changes to the displayed text rewrite positions. A regression test checks buffer identity and version while the camera moves.

Offline Chromium at 1000 × 710, Standard, repeated 12 round trips between modes with couch edits. Both software WebGL 2 and CPU returned to idle with 314 visible meshes and 225 geometries. The frame counter stayed fixed for a further 650 ms. The WebGL estimate stayed at one texture and about 4.0 MiB of mesh buffers and depth mask. The exported records matched across modes and graphics budgets.

Studio reported P95 / P99 frame intervals of 483.3 / 499.9 ms for software WebGL and 483.3 / 483.3 ms for CPU during this scripted test. The sample includes layout and input gaps and excludes intervals of 500 ms or more. These figures describe a headless mode-switching test. Sustained walking performance, physical GPU time, total memory use and power draw remain unmeasured.

## Connected department

The benchmark now includes an open maze traversal and a control-room stop with the door closed. The same Node 24.12.0 procedure on an i7-8750H gave the following scene update and traversal times in one run.

| Scenario | Visible meshes | Triangles | Median / P95 before (ms) | Median / P95 after (ms) |
| --- | ---: | ---: | ---: | ---: |
| Laboratory idle | 314 | 41,222 | 0.118 / 0.201 | 0.116 / 0.244 |
| Loaded | 380 | 45,470 | 0.111 / 0.189 | 0.111 / 0.263 |
| Assembly | 405 | 44,258 | 0.113 / 0.186 | 0.119 / 0.198 |
| Pendant | 314 | 41,222 | 0.145 / 0.282 | 0.148 / 0.285 |
| Open maze | 359 | 48,966 | — | 0.121 / 0.250 |
| Control room | 61 | 8,524 | — | 0.032 / 0.058 |

The wall cut adds 12 triangles in Laboratory. The staff wing and vault reuse static geometry. Both can be visible through the open maze. A closed access door hides the opposite side. The console reads equipment state without an additional camera feed.

Offline Chromium at 1050 × 740, Standard, made two warmup trips and four further trips between the door, storage, console and pendant. At the returning viewpoint both backends stayed at 327 visible meshes and 287 total geometries. The software WebGL estimate stayed at one texture and approximately 4.6 MiB for mesh buffers and the optical depth mask. The frame counter stayed fixed for 650 ms after each idle indication. At the end Studio reported P95 / P99 intervals of 416.6 / 450.0 ms for software WebGL and 483.3 / 483.3 ms for CPU. The headless route includes modal interactions, discrete jumps and omitted intervals of 500 ms or more. It cannot establish sustained frame rate, total memory usage, power draw or physical GPU performance.

## Equipment rack and camera visibility

Node 24.12.0, i7-8750H. All original scenarios ran before and after the rack changes. The benchmark adds the same open-door rack stop twice, with and without the main camera frustum. Each row uses 60 warmups and 360 samples. Only the final row includes per-mesh camera tests.

| Scenario | Meshes | Triangles | Median / P95 before (ms) | Median / P95 after (ms) |
| --- | ---: | ---: | ---: | ---: |
| Laboratory idle | 314 | 41,222 | 0.109 / 0.191 | 0.110 / 0.206 |
| Assembly | 405 | 44,258 | 0.116 / 0.174 | 0.112 / 0.177 |
| Open maze | 394 | 48,850 | 0.138 / 0.325 | 0.136 / 0.215 |
| Control | 96 | 8,408 | 0.030 / 0.039 | 0.029 / 0.062 |
| Rack | 372 | 46,270 | — | 0.140 / 0.181 |
| Rack with culling | 71 | 5,468 | — | 0.176 / 0.261 |

The separate cases added 35 meshes to the staff wing. Visibility testing adds traversal work and saves rendering work. Studio in offline Chromium, Standard 1080 × 780, reported 71 batches and 5,468 triangles at the rack after culling. An earlier rack run after a return trip reported 367 batches and 45,742 triangles with different cart contents. The two Node rack rows hold inventory constant for comparison. The WebGL rack screenshot matched before and after culling.

During 12 scripted cable transfers, Studio reported P95 / P99 intervals of 250 / 250 ms on software WebGL and 400 / 400 ms on CPU. Both returned to idle and held the same frame count for 660 ms. Both reported 327 geometries. WebGL reported one texture and about 4.4 MiB for mesh buffers and the depth mask. Repeated rack trips reuse the same mesh and geometry objects. Short scripted samples, software rendering and excluded intervals over 500 ms limit these observations. Hardware GPU timing, sustained physical frame rate, total memory and power remain unmeasured.

### Follow-up with indexed rails and sound

Both rails add one merged mesh with 240 triangles when visible. A second mesh marks a selected slot. The final Node run reported 315 meshes and 41,462 triangles for Laboratory idle (median / P95 0.114 / 0.252 ms), 406 and 44,498 for assembly (0.133 / 0.458 ms) and 373 and 46,510 at the full rack (0.138 / 0.194 ms). The rack color pass retained 71 meshes and 5,468 triangles (0.183 / 0.288 ms). Times vary across runs.

After a full manual return trip, the previously occupied solid-water bay also contained its case. At 890 × 660, Standard, both browsers reported 76 submitted meshes, 5,540 triangles and 329 geometries for this rack. During 12 scripted cable transfers Chromium software WebGL 2 reported P95 / P99 of 283.3 / 283.3 ms, one texture and about 4.7 MiB for mesh buffers and the optical depth mask. Firefox CPU reported 333.9 / 333.9 ms, zero textures. Both stopped drawing at idle. These runs used different browser engines and do not compare renderer speed.

The optional ventilation loop adds a 32,000-sample mono buffer, approximately 125 KiB before browser overhead. It keeps the audio context running only when requested and visible. Default ventilation is zero and the context suspends between events. Web Audio analyzer checks confirmed a nonzero speaker cue, ventilation and simulated start signal in headless Firefox. Physical playback and perceived balance still require a listening check.
