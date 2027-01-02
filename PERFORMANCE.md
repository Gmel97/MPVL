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

## Vault monitoring

The two 320 × 180 canvases reuse the existing scene and a single CPU raster buffer, including when the main view uses WebGL. The optical mask in the preview is 192 × 192. No extra WebGL context or continuous camera loop is created. Scene changes refresh the pair. Imager motion is sampled at most once per 125 ms with a final update at rest. The cameras suspend outside the water console, behind dialogs and on focus loss. Studio counts individual camera views separately from the main pass.

The Node 24.12.0 benchmark ran before and after the console changes. The last row alternates the two viewpoints with a water setup, open door and staff member. It measures one scene update and traversal per sample. It excludes rasterization.

| Scenario | Meshes before → after | Triangles before → after | Median / P95 after (ms) |
| --- | ---: | ---: | ---: |
| Laboratory idle | 315 → 315 | 41,462 → 41,462 | 0.116 / 0.206 |
| Water assembly | 406 → 406 | 44,498 → 44,498 | 0.124 / 0.221 |
| Open maze | 395 → 408 | 49,090 → 50,602 | 0.138 / 0.210 |
| Control | 96 → 98 | 8,408 → 8,600 | 0.028 / 0.033 |
| Rack after culling | 71 → 71 | 5,468 → 5,468 | 0.180 / 0.229 |
| Vault cameras | 410 | 48,058 | 0.139 / 0.207 |

Offline headless checks at 900 × 665, Standard, changed the chamber depth 14 times from Control. The operator pass submitted 46 meshes and 6,306 triangles. Studio reported 349 geometries. Firefox software WebGL 2 reported one texture, about 4.5 MiB of mesh buffers and depth mask, and a P95 frame interval of 133 ms. Chromium CPU reported zero textures and 416.7 ms P95. Main and camera frame counts held steady for another 700 ms after idle. Repeated staff and warning transitions reused the same geometry objects in the scene test.

These short runs include scripted input and exclude gaps of 500 ms or more. They cannot predict sustained hardware performance. The buffer estimates exclude CPU preview storage and browser allocations. Integrated GPU timing, total process memory, power and physical speaker balance remain unmeasured.

## Expanded department

Node 24.12.0, Intel i7-8750H, same 60 warmups and 360 measured updates per scenario. The first run included the console and camera changes. The second includes the expanded vault, rooms 04–07 and doorway visibility checks. The corridor scenario moves 6 cm each step. Simulation moves the table. Counts are peak traversal counts before rasterization. Only “rack culled” includes the camera frustum test. Timing varies with machine load.

| Scenario | Meshes after | Triangles after | Earlier median / P95 (ms) | New median / P95 (ms) |
| --- | ---: | ---: | ---: | ---: |
| idle | 326 | 42,810 | 0.119 / 0.209 | 0.137 / 0.334 |
| orbit | 326 | 42,810 | 0.112 / 0.157 | 0.118 / 0.261 |
| gantry | 326 | 42,810 | 0.115 / 0.250 | 0.117 / 0.149 |
| collimator | 326 | 42,810 | 0.117 / 0.275 | 0.117 / 0.152 |
| couch + arms | 326 | 42,810 | 0.110 / 0.155 | 0.118 / 0.152 |
| MLC | 383 | 36,942 | 0.127 / 0.167 | 0.135 / 0.170 |
| water | 390 | 43,434 | 0.123 / 0.222 | 0.129 / 0.260 |
| loaded | 392 | 47,058 | 0.177 / 0.289 | 0.122 / 0.167 |
| reload | 392 | 47,058 | 0.117 / 0.157 | 0.123 / 0.155 |
| assembly | 417 | 45,846 | 0.123 / 0.217 | 0.126 / 0.173 |
| leveling | 417 | 45,850 | 0.186 / 0.372 | 0.155 / 0.254 |
| detector | 426 | 46,830 | 0.124 / 0.235 | 0.127 / 0.168 |
| pendant | 326 | 42,810 | 0.150 / 0.292 | 0.148 / 0.227 |
| maze | 554 | 70,628 | 0.197 / 0.339 | 0.153 / 0.224 |
| control | 167 | 15,484 | 0.029 / 0.033 | 0.115 / 0.171 |
| rack | 200 | 18,050 | 0.143 / 0.235 | 0.142 / 0.282 |
| rack culled | 72 | 4,962 | 0.176 / 0.277 | 0.052 / 0.097 |
| vault cameras | 423 | 48,584 | 0.145 / 0.233 | 0.131 / 0.269 |
| corridor | 315 | 45,136 | — | 0.042 / 0.060 |
| office | 236 | 25,208 | — | 0.033 / 0.064 |
| simulation | 93 | 16,940 | — | 0.015 / 0.027 |
| planning | 83 | 10,868 | — | 0.012 / 0.012 |
| dosimetry | 84 | 11,752 | — | 0.013 / 0.015 |

An intermediate open-maze run traversed 669 meshes and 93,648 triangles. Caching fixed wing matrices and limiting furniture traversal through suite openings reduced that workload. The larger maze still submits more geometry than the earlier build.

Offline headless Chromium, Standard, 900 × 665 viewport, 1170 × 741 settled canvas. Open the vault door, enable Studio diagnostics and use the map to visit 04 through 07 three times. The dosimetry desk view settled at 53 visible meshes, 9,744 triangles and 643 scene geometries on both renderers. Each round stopped drawing at idle for at least another 650 ms. The software WebGL estimate held at 6.4 MiB for uploaded mesh buffers and depth mask with one texture. CPU used no textures.

Reset diagnostics and hold the left arrow in Dosimetry for 3.4 seconds, then release and let the frame settle. Frame intervals include input and settling. CPU motion uses the reduced pixel budget.

| Build and renderer | Frames | Mean (ms) | P95 / P99 (ms) | Final frame CPU draw (ms) |
| --- | ---: | ---: | ---: | ---: |
| Site, CPU | 64 | 63.8 | 83.3 / 283.4 | 287.6 |
| Standalone, software WebGL 2 | 32 | 116.7 | 133.4 / 150.0 | 1.0 |

The WebGL estimate reached 6.5 MiB after turning. GPU timing was unavailable. These short software runs measure the headless environment. Physical integrated graphics, sustained frame rates, total memory, power and speaker response remain unmeasured.

## Physics shift

Node 24.12.0 on the Intel i7-8750H environment, all 23 benchmark scenarios. The earlier column uses the expanded department baseline above. These are scene updates with traversal. The room cases include stationary colleagues. They exclude browser rasterization and are subject to timing variation.

| Scenario | Meshes before → after | Triangles after | New median / P95 ms |
| --- | ---: | ---: | ---: |
| Laboratory idle | 326 → 332 | 43,522 | 0.126 / 0.251 |
| Water assembly | 417 → 423 | 46,558 | 0.131 / 0.244 |
| Maze | 554 → 582 | 73,932 | 0.183 / 0.297 |
| Control | 167 → 179 | 16,996 | 0.030 / 0.070 |
| Rack after culling | 72 → 72 | 4,962 | 0.061 / 0.114 |
| Corridor | 315 → 365 | 50,908 | 0.056 / 0.149 |
| Office | 236 → 266 | 28,832 | 0.047 / 0.069 |
| Simulation | 93 → 107 | 18,728 | 0.022 / 0.029 |
| Planning | 83 → 102 | 12,980 | 0.020 / 0.028 |
| Dosimetry | 84 → 100 | 13,732 | 0.020 / 0.051 |

Studio diagnostics in offline headless Chromium, Standard at 900 × 665, measured a requested staff walk in Physics and a 3.4 second left turn in Dosimetry. Between them, three map tours through rooms 04–07 each settled at 67 submitted meshes and 11,448 triangles in Dosimetry. Studio counted 738 geometries including hidden objects. The frame count stayed unchanged for 650 ms after each idle indication. The software WebGL estimate stayed at 6.5 MiB after the tours with one texture. CPU used no textures.

| Action | Site CPU mean / P95 / P99 ms | Standalone software WebGL mean / P95 / P99 ms |
| --- | ---: | ---: |
| Staff walk | 71.0 / 83.4 / 116.6 | 143.0 / 183.4 / 183.4 |
| Turn | 71.0 / 83.4 / 299.9 | 124.7 / 149.9 / 150.1 |

The added detail costs geometry and the WebGL turn took longer than the previous software run. The samples are short and include settling. Physical GPU timing, sustained hardware performance, process memory and power remain unverified.

## Staff atrium

Ran all 25 scenarios with Node 24.12.0 on the Intel i7-8750H host. The first 23 retain the previous scene test setup with 60 warmups and 360 measured updates. The corridor path now turns at the lounge and crosses the court. The two new camera cases use 1080 × 686, a 72° vertical field of view, the map stops, the doorway tests and per-mesh frustum culling. The unculled cases conservatively include meshes behind the camera. Scene traversal timings exclude rasterization.

| Scenario | Meshes before → after | Triangles after | New median / P95 ms |
| --- | ---: | ---: | ---: |
| Laboratory idle | 332 → 332 | 43,522 | 0.127 / 0.218 |
| Water assembly | 423 → 423 | 46,558 | 0.132 / 0.182 |
| Maze | 582 → 771 | 113,936 | 0.204 / 0.304 |
| Control | 179 → 179 | 16,996 | 0.031 / 0.057 |
| Rack after culling | 72 → 75 | 5,250 | 0.059 / 0.108 |
| Corridor to court | 365 → 499 | 77,420 | 0.085 / 0.134 |
| Office | 266 → 281 | 48,320 | 0.053 / 0.077 |
| Simulation | 107 → 244 | 46,752 | 0.043 / 0.071 |
| Planning | 102 → 281 | 48,320 | 0.052 / 0.072 |
| Dosimetry | 100 → 453 | 70,324 | 0.075 / 0.103 |
| Atrium after culling | 204 | 43,478 | 0.135 / 0.203 |
| Office after culling | 63 | 9,246 | 0.031 / 0.036 |

The open court increases work when several doorways are in view. The initial rack prototype submitted 22,566 triangles after frustum culling. Testing the storage jamb and the turn into the atrium brought that down to 5,250. During room visits the frustum can exclude the entire exterior through the doorway test.

Studio diagnostics in offline headless Chromium used Standard at 900 × 665. The sequence was a staff walk in Physics, three map tours through 04–07 and the atrium, then a 3.4 s left turn at the atrium stop. Both renderers settled at 208 visible meshes and 43,664 triangles with 783 geometries in the scene after each tour. Frame counts stayed fixed for 650 ms at idle each time. CPU used zero textures. Software WebGL reported one texture and an estimated 7.0 MiB after each tour, then 7.4 MiB after the turn exposed additional geometry.

| Action | Site CPU mean / P95 / P99 ms | Standalone software WebGL mean / P95 / P99 ms |
| --- | ---: | ---: |
| Staff walk | 64.4 / 83.4 / 83.4 | 127.2 / 150.0 / 150.0 |
| Atrium turn | 101.6 / 150.0 / 383.4 | 172.2 / 233.3 / 233.4 |

These short software runs include settling frames. The earlier turn was in a smaller room. GPU timer queries were unavailable. Physical integrated graphics, power consumption, sustained performance and process memory remain unmeasured.

## Workroom visits and equipment

On the Intel i7-8750H, Node 24.12.0 ran the full scene traversal benchmark before and after the changes. The original 25 scenarios use the same 60 warmup and 360 timed updates. Two additional cases use the atrium stop. The downward cart view carries all nine items and tests placement on each frame. The visitor case follows the office to Simulation route and return at 100 ms steps. Counts are peak visible meshes and triangles. The traversal timings exclude rasterization.

| Selected scenario | Meshes before → after | Triangles after | Previous median / P95 ms | Current median / P95 ms |
| --- | ---: | ---: | ---: | ---: |
| Vault idle | 332 → 332 | 43,522 | 0.131 / 0.227 | 0.141 / 0.221 |
| Manual assembly | 423 → 423 | 46,558 | 0.133 / 0.197 | 0.135 / 0.193 |
| Maze | 771 → 803 | 114,668 | 0.219 / 0.364 | 0.221 / 0.333 |
| Rack after culling | 75 → 75 | 5,250 | 0.060 / 0.133 | 0.059 / 0.117 |
| Vault cameras | 441 → 441 | 50,808 | 0.137 / 0.172 | 0.145 / 0.188 |
| Corridor to court | 499 → 531 | 78,128 | 0.088 / 0.145 | 0.092 / 0.181 |
| Atrium after culling | 204 → 225 | 43,934 | 0.131 / 0.200 | 0.161 / 0.221 |
| Office after culling | 63 → 68 | 9,378 | 0.032 / 0.047 | 0.035 / 0.041 |
| Cart after culling | — → 208 | 41,774 | — | 0.170 / 0.268 |
| Visitor after culling | — → 246 | 48,358 | — | 0.191 / 0.514 |

For the browser comparison, run the preceding atrium procedure in offline headless Chromium with a 900 × 665 viewport, Standard budget and a 1170 × 741 resting buffer. Compare the previous commit and this batch in one session. Each tour visits Physics, Simulation, Planning, Dosimetry and the atrium. Wait for idle, check the counters again after 650 ms and repeat three times. Reopen diagnostics before holding the left arrow for 3.4 seconds. Each cell below gives mean / P95 / P99 frame interval in milliseconds.

| Action | Previous build | Workroom build |
| --- | ---: | ---: |
| Site CPU, office walk | 65.5 / 83.4 / 116.5 | 66.1 / 66.8 / 100.0 |
| Site CPU, atrium turn | 106.0 / 333.2 / 400.0 | 103.7 / 150.0 / 383.3 |
| Standalone software WebGL, office walk | 162.3 / 216.6 / 216.6 | 147.4 / 166.6 / 166.6 |
| Standalone software WebGL, atrium turn | 199.1 / 366.7 / 366.7 | 242.2 / 333.3 / 333.3 |

The new atrium view added 21 visible meshes and 456 triangles. Both renderers returned to 229 visible meshes, 44,120 triangles and 862 total geometries after each tour. The previous build had 783 geometries. Neither build advanced the frame counter during the idle checks. CPU used zero textures. Software WebGL reported one texture and an estimated 7.0 MiB for mesh buffers and the depth mask after each tour, rising to 7.3 MiB after turning.

The software WebGL turn took longer on average. This short test samples different headings at low frame rates. Its final views differed substantially in visible geometry. Use a fixed sequence of camera poses on the target hardware before drawing conclusions about a GPU slowdown. No physical GPU timing, power or process memory measurements were available.

## Optional equipment rounds

Repeated the 27-case scene benchmark before and after adding the room details and skipping hidden cabinet contents. Node 24.12, i7-8750H, 60 warm-up steps and 360 measured steps. Selected results show visible geometry and CPU update times in ms. These runs precede the final controller and audio defaults.

| View | Meshes before → after | Triangles before → after | Median / P95 before | Median / P95 after |
| --- | ---: | ---: | ---: | ---: |
| Idle | 332 → 332 | 43,522 → 43,522 | .141 / .280 | .134 / .284 |
| Manual assembly | 423 → 425 | 46,558 → 46,582 | .133 / .192 | .134 / .192 |
| Maze | 835 → 841 | 115,532 → 112,532 | .226 / .354 | .232 / .342 |
| Corridor | 563 → 572 | 78,992 → 76,988 | .100 / .183 | .103 / .168 |
| Atrium, culled | 252 → 258 | 44,654 → 42,902 | .175 / .352 | .159 / .251 |
| Office, culled | 68 → 71 | 9,378 → 9,126 | .035 / .055 | .039 / .067 |
| Cart, culled | 226 → 226 | 42,242 → 40,034 | .173 / .302 | .181 / .301 |
| Visitor, culled | 273 → 279 | 49,078 → 47,326 | .183 / .322 | .194 / .392 |

Repeated the preceding three-tour browser check. Both builds settled at 262 visible meshes, 43,088 triangles and 910 geometries on each return. Frame counters stayed still for 650 ms at rest. CPU used no textures. Software WebGL used one texture and estimated 7.0 MiB of mesh and depth buffers on return and 7.3 MiB after turning.

| Standard profile | Office walk mean / P95 / P99 (ms) | Atrium turn mean / P95 / P99 (ms) |
| --- | ---: | ---: |
| Site CPU | 74.3 / 116.6 / 116.6 | 106.8 / 333.4 / 400.0 |
| Standalone software WebGL | 206.1 / 283.3 / 283.3 | 220.6 / 283.2 / 283.2 |

The added furnishings increased mesh counts, while several views submitted fewer triangles. Frame times varied by view and renderer. These software runs do not establish a speedup on integrated graphics. Hardware timing, power and process memory remain unmeasured.

## Daily investigations and WebGL finishes

Repeated all 27 scenarios in `node scripts/benchmark.mjs` on an i7-8750H with Node 24.12. The previous equipment release and final scene use 60 warm-up steps and 360 measured steps per case. The numbers below cover scene updates and traversal. They exclude browser rasterization.

| View | Visible meshes before → after | Triangles before → after | Median / P95 before (ms) | Median / P95 after (ms) |
| --- | ---: | ---: | ---: | ---: |
| Idle | 332 → 264 | 43,522 → 44,952 | .138 / .256 | .174 / .451 |
| Assembly | 425 → 357 | 46,582 → 48,012 | .132 / .193 | .126 / .210 |
| Maze | 841 → 779 | 112,532 → 111,610 | .220 / .378 | .195 / .387 |
| Corridor | 572 → 578 | 76,988 → 73,996 | .100 / .178 | .102 / .171 |
| Atrium, culled | 258 → 263 | 42,902 → 43,378 | .180 / .276 | .176 / .399 |
| Office, culled | 71 → 72 | 9,126 → 8,954 | .037 / .047 | .039 / .073 |
| Visitor, culled | 279 → 284 | 47,326 → 46,778 | .203 / .348 | .198 / .370 |

Batching fixed trim removed 68 meshes from the idle vault. The branched tree and new furnishings raised some triangle counts. CPU tail times increased in several scenarios. The WebGL shader uses the existing color pass with no extra render target or external material maps. A trial ordering all meshes by camera distance gave a similar average turn time to the first material pass. Only the floor planes are deferred in the final version.

In offline Chromium, Standard at 900 × 665 CSS pixels (1170 × 741 drawing buffer), take the map through rooms 04–07 and back to the atrium three times. Wait for Idle and check again after 650 ms on every return. Reset diagnostics and hold Left Arrow for 3.4 seconds. The comparison below starts after the first scene improvements, before the WebGL finishes and foliage. Times are mean / P95 / P99 in ms.

| Atrium turn | Before finishes | With finishes |
| --- | ---: | ---: |
| Site, software WebGL 2 | 211.1 / 300.0 / 300.0 | 400.0 / 466.7 / 466.7 |
| Standalone, CPU | 99.6 / 116.7 / 383.3 | 113.1 / 316.6 / 400.0 |

The frame counter stopped at rest. Each return had 267 meshes, 43,564 triangles and 911 geometries. The software WebGL estimate settled at 7.4 MiB for buffers and the depth mask, rising to 7.5 MiB after turning. WebGL reported one texture and CPU reported zero. The nine movement and fitting samples consume about 275 KiB of mono sample data once all are cached.

The turn slowed down in this software environment. Timed turns sample different headings because movement time steps are capped. Studio excludes gaps of 500 ms or longer. No physical GPU timings, process memory or power measurements were available.

For a second comparison in the standalone WebGL build, start at the atrium stop and rotate left in 24 steps of 15 degrees, one per animation callback. Skip four startup steps each time. Repeat with detail on, off, off and on. Across 40 intervals per setting, mean / P95 / P99 in milliseconds was **470.0 / 700 / 933** with surface detail and **483.4 / 850 / 950** without. This check includes gaps over 500 ms. Both settings showed large variation with viewing direction. These software figures do not predict physical GPU performance.

## Staff portraits and directional shadows

The scene comparison uses the same i7-8750H WSL environment, Node 24.12 and all 27 scenarios in `node scripts/benchmark.mjs`. Each case has 60 warm-up and 360 timed updates. These are scene traversal and update times in milliseconds. They exclude drawing pixels, the WebGL shadow pass and browser presentation. The baseline includes the preceding movement sounds, tree and surface finishes.

| Scene | Peak meshes before → after | Peak triangles before → after | Median / P95 before | Median / P95 after |
| --- | ---: | ---: | ---: | ---: |
| Idle vault | 264 → 264 | 44,952 → 44,952 | 0.126 / 0.266 | 0.128 / 0.279 |
| Maze | 779 → 715 | 111,610 → 102,334 | 0.237 / 0.425 | 0.281 / 0.698 |
| Control | 181 → 195 | 15,972 → 22,292 | 0.032 / 0.062 | 0.041 / 0.092 |
| Corridor | 578 → 497 | 73,996 → 62,332 | 0.107 / 0.232 | 0.108 / 0.241 |
| Atrium, culled | 263 → 231 | 43,378 → 38,674 | 0.170 / 0.287 | 0.171 / 0.348 |
| Office, culled | 72 → 86 | 8,954 → 15,530 | 0.038 / 0.064 | 0.050 / 0.099 |
| Visitor, culled | 284 → 264 | 46,778 → 47,670 | 0.183 / 0.320 | 0.206 / 0.423 |

The first portrait build submitted 283 meshes and 54,074 triangles in the culled atrium. Using a simpler figure for distant stationary staff reduced that count to 231 meshes and 38,674 triangles. Nearby staff retain articulated legs, face details and separate eye movement. Some traversal times increased even where the mesh count fell.

WebGL reserves a second 1024 × 1024 depth texture for the visible space. The memory estimate allows 4 MiB for that texture. Changes to equipment geometry or the active space refresh the projection. Camera movement alone within the space reuses it. Disabling surface detail skips the draw and shader comparisons while retaining the allocation.

Offline Chromium used Standard at 900 × 665 CSS pixels with a 1170 × 741 drawing buffer. Open a conversation in Physics, close it, then follow the preceding three-tour route through 04–07 and back to the atrium. Each idle count was stable over a 650 ms check. Reset diagnostics before holding Arrow Left for 3.4 seconds. Studio reported the following mean / P95 / P99 frame intervals in milliseconds.

| Atrium turn | Before | With portraits and shadows |
| --- | ---: | ---: |
| Site, software WebGL 2 | 400.0 / 466.7 / 466.7 | 466.6 / 483.3 / 483.3 |
| Standalone, CPU | 113.1 / 316.6 / 400.0 | 98.0 / 116.7 / 383.3 |

The three returns in each renderer held at 235 visible meshes and 1,022 scene geometries. On arrival, software WebGL submitted 244 calls and 46,116 triangles including the shadow refresh. Two textures and uploaded buffers accounted for an estimated 12.0 MiB, rising to 12.1 MiB after turning. The CPU view reported 38,860 triangles and zero textures. Separate checks covered the opposite renderer on each build, a 30° gantry turn, both sides of the access door, all five staff conversations and the 100.0 cm reading after reset.

The software WebGL turn was slower. Its short sample ended at eight reported frames. The timed turn can cover different angles at different speeds and Studio omits gaps of 500 ms or longer. These observations do not establish a hardware speedup or slowdown. Physical GPU times, power and total process memory remain unmeasured.
