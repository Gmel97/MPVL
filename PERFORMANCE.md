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
