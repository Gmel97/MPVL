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

## Phase 3.5 · Rendering performance (planned)

Aim for smoother orbiting, zooming and equipment motion on everyday hardware. Profile the current CPU renderer first. Reuse the Three.js scene for a lightweight WebGL 2 renderer where supported, with automatic CPU fallback. Keep the current visual style. Realistic water, dynamic shadows and other costly effects are out of scope.

Render only when the view or scene changes, cap drawing resolution on high-density screens and lower it during interaction if needed. Compare frame times on the same hardware and confirm that rendering stops when idle. Verify that both renderers preserve laser and field alignment, measurement readouts, offline use and GitHub Pages compatibility.

## Future option · Virtual electrometer

Explore a simulated charge readout in nanocoulombs (nC). Define the chamber response, calibration assumptions, delivered monitor units and electrometer behavior before adding physical units. Keep the current synthetic readings in arbitrary units.

## Continuing development

Record milestones here when the model changes. Include what now works, what was tested, remaining limitations and the next open decision.
