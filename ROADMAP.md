# Medical Physics Virtual Lab roadmap

## Project goal

Build a practical training environment for a therapeutic medical physics residency. A learner should eventually be able to enter a virtual treatment room, set up a measurement, acquire readings, detect setup errors and reason through their clinical consequences.

The idea started with interactive simulation as a way to learn by making decisions and seeing the consequences. A virtual treatment planning system was considered first. Realistic dose calculation would have made that a difficult starting point. Starting in the vault allows later activities to reuse the same machine, geometry, positioning tools and equipment.

## Phase 1 · Interactive LINAC vault

**Implemented in the initial repository.** The browser lab runs locally and has a standalone HTML build. The scene represents a generic C-arm machine. It is intended for geometry practice.

- Orbit, pan, zoom and inspect the vault, treatment head or isocenter.
- Rotate the gantry and collimator independently. Set four jaw edges and edit 60 opposing leaf pairs in the beam’s-eye editor. Inspect the head cutaway.
- Deploy the MV EPID and the orthogonal kV source and panel. Toggle lasers, light field, beam path and source/isocenter markers.
- Translate and rotate the couch. Place solid water, a water phantom or a ball-bearing phantom. Add a Farmer-type chamber and ruler. Check reference offsets or move the couch to align the selected reference.
- Read the fixed SAD and modeled optical distance. The initial setup places the top of a 10 cm solid-water stack at isocenter.

**Known limits.** The first version has no image acquisition, dose engine, chamber signal, collision prevention or mechanical interlocks. Equipment can overlap. A new primary phantom replaces the current one. Reloading clears the setup. The visual housing, internal device depths and travel limits are approximate.

**Baseline checks.** Six automated tests passed on the initial clean build. Manual checks included imager deployment, independent leaf editing, a 5 cm couch drop and alignment of an offset chamber. Repeat relevant checks when changing the model.

## Phase 2 and later

The exercises below are proposals. Their scope can change as the simulator is used.

| Phase | Learning objective | Candidate first exercise |
| --- | --- | --- |
| 2 · Water phantom and beam dosimetry | Set up a detector and relate its position to a measured quantity. | Move a chamber along the central axis at fixed SSD, then build a percentage depth dose curve from labeled training data. |
| 3 · Clinical LINAC QA | Reproduce a check, introduce a known error and investigate the discrepancy. | Compare the laser intersection with a ball-bearing reference after a controlled offset. |
| 3.5 · Rendering performance | Keep interaction smooth with modest GPU use. | Compare camera and equipment motion on the CPU and WebGL 2 renderers. |
| 4 · Virtual treatment planning | Explore beam geometry, field shaping and planning tradeoffs. | Place beams around a synthetic target and compare geometric coverage before adding a dose model. |
| 5 · Integrated clinical cases | Connect simulation, planning, verification and delivery decisions. | Carry a synthetic case through setup and verification with a deliberate discrepancy to resolve. |

## Phase 2 · Chamber positioning implemented

Equipment now offers a water scan preset and manual placement. The learner can move the cavity center through 0–30 cm of water and check the axis offset, water SSD and on-axis source-to-cavity distance. Only overhead vertical scans are supported. A ruler above the water can change ODI independently of SSD.

Ten automated checks cover the original vault and new water geometry. Offline Chromium checks on both builds included depth changes, offsets, a couch drop, a ruler, gantry rotation, manual placement and reset.

## Phase 2 · Synthetic depth scan implemented

The Equipment panel now supports manual sampling, plotting, review and CSV export. The model uses a documented synthetic profile at one SSD and field setting. The learner must record its 2 cm peak before the chart switches to PDD. Invalid setups pause recording and preserve the series. See [PHYSICS.md](PHYSICS.md) for the assumptions.

Four additional automated tests cover interpolation, reference normalization, CSV output and setup checks. Any future measured profiles need documented provenance and separate labeling.

## Phase 3 · Room laser alignment implemented

The first QA exercise uses a BB phantom, adjustable room laser planes and two projected views. The couch and laser examples produce the same initial 5 mm separation. Returning the BB to mechanical isocenter distinguishes them. An unknown-shift exercise hides the individual position readouts until the learner answers.

Four geometry tests cover room-to-renderer mapping, controlled shifts, rotated and elevated setups, and coincident centers away from isocenter. The model uses ideal orthogonal planes and an exact mechanical reference. It does not simulate a clinical calibration or assign tolerances.

## Phase 3 · QA practice suite implemented

The QA selector now includes ten temporary vault setups alongside the original laser check. They cover ODI, jaws, angle indicators, couch travel, field coincidence, collimator star shots, MLC pickets, Winston–Lutz projections, output constancy and lateral profiles. Each temporary setup supports nominal, example and hidden errors. The shared log records snapshots and exports a CSV. The geometric composites and synthetic signals are described in PHYSICS.md.

Thirteen additional automated tests check reference calculations, projections, fault isolation and records. The exercises do not include acquired images, clinical tolerances or scheduling. A future decision is whether to add multi-test practice sessions with an explicitly chosen training protocol.

## Phase 3.5 · Rendering performance implemented

Auto requests low-power WebGL 2. The CPU rasterizer remains selectable and takes over on initialization failure or context loss. The two paths share the Three.js scene, camera, measurement functions and guide geometry. The GPU uses cached mesh buffers and a depth-only pass for optical masking. Both paths reuse the mask across camera movements. No new water effects or dynamic shadows were added.

WebGL keeps a stable resolution during motion and at rest, capped at approximately 1.8 million pixels. Adaptive WebGL resolution caused visible edge shimmer and a change in apparent laser thickness during camera motion. Auto keeps multisampling off. Smooth requests antialiasing for users who prefer softer edges. Only the CPU renderer switches from approximately 300,000 pixels during motion to a maximum of 2.3 million after a pause. Drawing is event-driven. Browser checks cover camera motion, the shifted laser exercise, light-field clipping, chamber movement, renderer switching, context loss and reset. Automated tests cover resolution budgets and mask invalidation.

The test environment uses software WebGL. An open check is to compare Auto, Smooth and CPU only on a physical GPU at the same viewport size, both while orbiting the vault and moving equipment. Measure frame intervals during motion and verify idle activity after the last detail pass before increasing the pixel budget.

## Phase 3.6 · Virtual electrometer implemented

Equipment now offers an Electrometer mode alongside the original arbitrary-unit water scan. Each exposure logs depth, MU and simulated charge with a separate CSV. The plot uses charge per MU until a 2 cm exposure enables PDD. The ideal response is synthetic and limited to the existing fixed field and SSD. See [PHYSICS.md](PHYSICS.md#virtual-electrometer).

Tests cover MU limits, linearity, unsupported geometry, repeat exposures, reference deletion, export and agreement with the original PDD across the 301 depth settings. Both offline builds passed Chromium checks with software WebGL 2 and CPU rendering. Automated depth sampling follows below.

## Phase 3.6 · Automated water scanning implemented

Auto scan moves the chamber in either direction with user-selected start, end and step. Signal and Electrometer share the same depth sequence, live plot, pause, resume and stop controls. Runs retain earlier points and use the existing review and export tools. Sampling is discrete. The timer is for visualization only.

Tests cover exact endpoints, reverse scans, grid validation, fixed SSD, pause and resume, cancellation and failed acquisitions. Both offline builds passed Chromium checks for a 31-point signal scan, reverse electrometer acquisition, CSV order, interruption and reset with software WebGL 2 and CPU rendering. The next decision is how to model field size and SSD dependence while keeping different scan conditions and their reference points separate. Until then only the existing 10 × 10 cm field and 100 cm water SSD support measurements.

## Continuing development

Record milestones here when the model changes. Include what now works, what was tested, remaining limitations and the next open decision.

## Current development priority and temporary limits

Continue advanced water dosimetry using the virtual electrometer. Equipment mechanics, QA and imaging, shielding and fundamental physics remain candidates. Limit Phase 4A to manually arranged beams on geometric phantoms. Defer automated clinical assessment, planning optimization (Phase 4B) and integrated patient cases (Phase 5) pending human review and maintainer approval. See [AGENTS.md](AGENTS.md#temporary-scope-for-future-work) for the full boundary and [IP_AUDIT.md](IP_AUDIT.md) for review questions.

## Phase 3.8 · Diagnostics and static batching

Studio exposes display budgets and frame diagnostics. See PERFORMANCE.md for baseline measurements and limitations. Hardware profiling remains open.

## Phase 3.9 · Room detail and lighting

The first visual pass adds a paneled ceiling, lights, storage, vents, sockets and a sliding door with a status lamp. Studio offers three illumination levels. Door positions and lighting are illustrative, with no shielding, safety interlock or measurement effects. Detailed materials, console displays and the adjacent control room remain future work.

## Phase 3.10 · Walk mode

First-person inspection adds keyboard, drag, optional mouse capture and step controls. Coarse room and machine footprints guide navigation. Moving equipment into the viewer can return the camera to the entrance position. These bounds do not test machine collisions. A connected control room and arbitrary key remapping remain open.

## Phase 3.11 · Direct placement

The selected instrument can be moved on its horizontal reference plane in either view. Undo and redo cover the last 50 handle operations in this positioning session. Switching tabs or equipment, numeric edits of equipment offsets and starting a scan end the session. The water setup exercise adds variable filling, a moving chamber holder, cable connection and surface alignment. Full, connected assemblies share the existing synthetic profile and acquisition history. Browser checks covered both builds in Chromium and Firefox, using WebGL 2 and CPU, including partial fills, disconnection, remounting, scan pause and reset.

Leveling adds paired screw controls, a repeatable tilt, a bull’s-eye vial with an inspection view and a horizontal free surface. The attached chamber follows the tank. A tilted setup keeps existing logs and blocks new readings until level. Tests cover rotated offsets, dry corners, water volume, horizontal surfaces and mesh reuse. The model assumes static equilibrium.

An optional reference detector now has its own arm, cable, beam’s-eye marker, synthetic output comparison and paired CSV. It remains fixed relative to the tank during a depth scan. Tests cover rotated projections, field edges, disconnected channels, cancellation of shared output changes, CSV snapshots and repeated mounting. The model treats the detector as a point with uniform response inside the opening.

Temperature and pressure controls are the next water setup decision. Equipment storage, carrying and general-purpose attachment ports remain open.

## Phase 3.12 · Equipment troubleshooting

Numbered practice sets connect the ten existing temporary QA stations with seeded faults, retry, reveal and logging. Existing measurement models and temporary scope restrictions apply. No patient records, clinical assessment or treatment workflow is added.

## Phase 3.13 · Procedural spatial cues

Studio offers opt-in equipment and instrument sounds, a test cue, separate levels, master mute and event captions. Audio uses the active camera and suspends between events. Continuous ambience, a second room, richer motor and abnormal sound models are future work. No real-world warning sequences are reproduced.

Walk camera regression check: turn sideways and away from the treatment head, both by dragging and with mouse lock. Toggling the beam path should leave the scene unchanged when the beam is entirely out of view. Both renderers now clip guide segments and translucent beam faces to the camera frustum before projection.
