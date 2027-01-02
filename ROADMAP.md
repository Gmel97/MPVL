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

Tests cover exact endpoints, reverse scans, grid validation, fixed SSD, pause and resume, cancellation and failed acquisitions. Both offline builds passed Chromium checks for a 31-point signal scan, reverse electrometer acquisition, CSV order, interruption and reset with software WebGL 2 and CPU rendering. The fixed depth scan remains limited to 10 × 10 cm and 100 cm water SSD. Phase 3.12 adds a separate field survey at one depth.

## Continuing development

Record milestones here when the model changes. Include what now works, what was tested, remaining limitations and the next open decision.

## Current development priority and temporary limits

Continue advanced water dosimetry using the virtual electrometer. Equipment mechanics, QA and imaging, shielding and fundamental physics remain candidates. Limit Phase 4A to manually arranged beams on geometric phantoms. Defer automated clinical assessment, planning optimization (Phase 4B) and integrated patient cases (Phase 5) pending human review and maintainer approval. See [AGENTS.md](AGENTS.md#temporary-scope-for-future-work) for the full boundary and [IP_AUDIT.md](IP_AUDIT.md) for review questions.

## Phase 3.8 · Diagnostics and static batching

Studio exposes display budgets and frame diagnostics. Both renderers now skip static geometry outside the camera frustum while preserving the independent optical pass. See PERFORMANCE.md for baseline measurements and limitations. Hardware profiling remains open.

## Phase 3.9 · Room detail and lighting

The first visual pass adds a paneled ceiling, lights, storage, vents, sockets and a sliding door with a status lamp. Studio offers three illumination levels. The initial door and lighting were illustrative. See Phase 3.15 for the connected entrance and simulated exposure controls. Both couch rails now show ten index positions with paired markers for a tank at a slot. The rack and chamber socket have dedicated close-up views.

## Phase 3.10 · Walk mode

First-person inspection adds keyboard, drag, optional mouse capture and step controls. Coarse room and machine footprints guide navigation. Moving equipment into the viewer can return the camera to the entrance position. These bounds do not test machine collisions. Six movement and interaction keys can be remapped in Studio. Oriented equipment footprints include chamber stem offset and follow the couch rotation. Clickable storage bays and cable prompts mirror accessible buttons. Phase 3.15 adds room-to-room navigation in Department.

## Phase 3.11 · Direct placement

The selected instrument can be moved on its horizontal reference plane in either view. Undo and redo cover the last 50 handle operations in this positioning session. Switching tabs or equipment, numeric edits of equipment offsets and starting a scan end the session. The water setup exercise adds variable filling, a moving chamber holder, cable connection and surface alignment. Full, connected assemblies share the existing synthetic profile and acquisition history. Browser checks covered both builds in Chromium and Firefox, using WebGL 2 and CPU, including partial fills, disconnection, remounting, scan pause and reset.

Leveling adds paired screw controls, a repeatable tilt, a bull’s-eye vial with an inspection view and a horizontal free surface. The attached chamber follows the tank. A tilted setup keeps existing logs and blocks new readings until level. Tests cover rotated offsets, dry corners, water volume, horizontal surfaces and mesh reuse. The model assumes static equilibrium.

An optional reference detector now has its own arm, cable, beam’s-eye marker, synthetic output comparison and paired CSV. It remains fixed relative to the tank during a depth scan. Tests cover rotated projections, field edges, disconnected channels, cancellation of shared output changes, CSV snapshots and repeated mounting. The model treats the detector as a point with uniform response inside the opening.

Department now supports a complete manual water setup and return trip. The rack has nine bays. The tank, chamber cable, rim detector and accessories use the same experiment as Laboratory. The cart is an inventory abstraction. Thermometer and barometer observations can be varied independently and must be retaken after a change. Rack and bench undo and redo are scoped to one visit. General attachment ports, film holders and detector arrays remain open.

## Phase 3.12 · Equipment troubleshooting

Numbered practice sets connect the ten existing temporary QA stations with seeded faults, retry, reveal and logging. Existing measurement models and temporary scope restrictions apply. No patient records, clinical assessment or treatment workflow is added.

Manual Department measurements now include synthetic reference pairs, lateral profiles and output factors. A two-channel exercise isolates a common output change. The field survey drives the actual couch and jaws at a fixed depth and SSD. Separate logs prevent off-axis readings from entering the PDD normalization. Interrupted starts, wrong depth, detached cables, tilt, chamber position and cross-mode logging are covered. Absolute reference dosimetry and measured beam models remain outside this exercise.

## Phase 3.13 · Procedural spatial cues

Studio offers equipment and instrument sounds, a test cue, separate levels, master mute and event captions. Audio follows the active camera. Each room has a short reflection, the vault door attenuates remote sounds and an optional ventilation level defaults to zero. Connector, pump and simulated start cues follow device state. The context suspends between events with ventilation off. The intercom was added in 3.15. More detailed motor or fault sounds remain open. No real-world warning sequences are reproduced.

Walk camera regression check: turn sideways and away from the treatment head, both by dragging and with mouse lock. Toggling the beam path should leave the scene unchanged when the beam is entirely out of view. Both renderers now clip guide segments and translucent beam faces to the camera frustum before projection.

## Phase 3.14 · Laboratory and Department modes

Laboratory remains the default. Department opens the same vault in first person with an interactive couch pendant. Walk to the marker or use the assisted approach. Change couch height, switch the lasers and light field, and record the optical distance over solid water at 100 and 105 cm. The 3D display, controls and notebook share the laboratory measurement. Both modes can record and export notes. Switching preserves camera poses, equipment, connections and history. Automated scans pause until explicitly resumed in Laboratory. Temporary QA stations allow inspection only in Department.

Regression tests cover rotated reach, approach paths, saved measurements, task progress, CSV and display buffer reuse. Offline browser checks in Firefox and Chromium covered the site and standalone builds across WebGL 2 and CPU, including paused scans, reference readings, QA inspection and reset. See [PERFORMANCE.md](PERFORMANCE.md) for hardware limitations.

## Phase 3.15 · Connected rooms and console

Department now connects the LINAC vault, entrance maze, staff corridor, equipment storage and delivery control room. A map and assisted stops complement walking. Both stop at a closed door. The control station faces the outer entrance. The new BB round trip covers retrieval, confirmed placement at isocenter, the existing laser measurement, a shared QA record and return to the shelf.

The **Water exposure** activity adds an explicit simulated beam start and stop at the outside console. A closed door and valid setup are required. Opening the door or leaving the station interrupts the pending point. An interrupted sample requires a new start. Laboratory retains its direct controls, including automated scans. The facility is conceptual. See [the design references](REFERENCES.md#department-access-and-layout) and [model limits](PHYSICS.md#immersive-display).

Offline checks in Chromium and Firefox covered the regular and standalone builds across CPU and software WebGL 2. They included a 1 mm laser offset, BB return, a blocked start, interruption, manual restart, signal and charge acquisition, switching modes and reset. Tests also cover the route, console sightline, display resources and interrupted timers.

### Phase 3.15 follow-up · Monitoring and interruptions

Both Department water activities now share two local vault views at the outside console. A scripted intercom lets the learner invite a staff member through the open door and request an exit. The learner inspects both views and confirms the room before enabling one sample. Camera B loss, staff presence and latched stops block acquisition. The console and vault stops release locally with a separate reset at the console. Warning signs, optional tones and text track the simulated exposure. The ordinary stop cancels one reading. A fault, door change or loss of the station also clears room confirmation.

The camera views reuse the Three.js scene and sleep when unchanged. Hardware profiling remains open. See [the measurements](PERFORMANCE.md#vault-monitoring). The staff member has a fixed position and scripted replies. Staff navigation remains open. The first assignment is described in 3.16. The simulated room check cannot establish actual occupancy or clinical readiness.

The [current priorities](IMMERSIVE_ROADMAP.md#13-execution-instructions) retain equipment and performance work alongside the first assignment. Mouse lock now resumes after station interactions. A movement key supplies a fresh gesture if the browser declines a lock request after Escape.

## Verification of the 3.8–3.13 follow-up

The manual equipment round trip, leveling and couch indexing, shared Laboratory setup, signal and charge, reference pairs, field survey, interrupted starts, CSV, reset and earlier ODI and BB activities passed offline browser checks in Chromium with software WebGL 2 and Firefox with CPU rendering. Tests also covered custom interaction keys, the narrow couch view and all three graphics budgets. See [PERFORMANCE.md](PERFORMANCE.md#equipment-rack-and-camera-visibility) for measurements and hardware limitations. Continue with hardware profiling, additional physical accessories, deeper equipment QA and further work on the [first staff assignment](IMMERSIVE_ROADMAP.md#13-execution-instructions).

### 3.8–3.13 follow-up · Circulation and equipment practice

The main passage is wider, the vault and adjoining rooms have more floor area and higher ceilings, and both renderers use less edge darkening. Static signs use stroke geometry. Studio still controls brightness and field of view. Storage now opens the full rack for every activity. Manual practice adds undo, redo and adjustable instrument observations.

### 3.16 · First assignment and staff

The Physics office and Department work board offer an optional laser investigation. The therapist reports a discrepancy. The mentor provides the independent reference. Bring the BB from Storage, confirm the exercise setup, record at the console, recenter at the pendant, repeat and return the BB. The local notebook takes a handoff note and offers the other example. Both paths passed in offline Chromium using software WebGL and CPU. Colleagues have fixed locations and optional scripted prompts. Free exploration still starts in the vault.

### 3.17 · Simulation room

The simulated scanner, table and offset phantom share local X, Y and Z translations with a synthetic section viewer. Adjust the slice and table separately. Studio also opens the experiment directly. Both browser builds reproduced the 24 mm sphere at its central plane and retained the centered setup in Laboratory. This is an analytic phantom exercise only.

### 3.18 · Geometric planning room

Compare two manually arranged apertures in a geometric section and transfer a selected light field to the vault. Both distributions reproduced a shared area change from 65.3% to 44.2% when reducing field B’s X2 to 1 cm. The comparison is independent of the simulation phantom and the water logs. It does not create a treatment plan.

### 3.19 · Dosimetry lab and connected workrooms

The manual water assignment connects Storage, the pendant, the delivery console and Dosimetry. The instrument checks, two electrometer readings, reference pair, graph and exports share the existing water model. The equipment assignment keeps a separate set of observations for review. Planning can restore the required open field without losing either comparison field.

The first layout extended the corridor past Storage to the four new rooms. The map, signs, floor routes, lighting, scenery, workstation displays and optional colleagues support the same visits on foot. The larger vault keeps the offset maze and external control desk. [Measurements](PERFORMANCE.md#expanded-department) cover doorway visibility, room visits, camera motion and idle behavior.

Browser checks included both distributions in Chromium, the Firefox site with software WebGL and the Firefox standalone build in CPU mode. The optical comparison, 24 mm sphere, two-field overlap and 88% water ratio reproduced the expected examples. The assignment and handoff are optional. No clinical plan, image acquisition or scoring is involved.

Remaining work includes physical integrated-GPU profiling, more varied staff interactions, additional accessories and deeper equipment troubleshooting. The existing scope limits for clinical workflows still apply.

## Physics shift and Phase 4A geometry

### Visuals and performance · 3.8–3.10

The vault head now shows live gantry and collimator angles. Daylight panels, linear lights, work surfaces and floor shading use original procedural details. Both renderers track furniture and staff contact shadows. See [the performance measurements](PERFORMANCE.md#physics-shift).

### Staff and workday · 3.16–3.19

The optional shift log initially linked five rounds with assisted travel, direct activity access, local observations and text handoff. Jo, Mira, Lea, Eli and Sam offer scripted conversations. Staff in rooms 04–07 can make a short trip between two positions in their own room. They stop for the viewer. Interactions in Control and the vault occupancy exercise remain separate.

### Equipment and procedures · 3.11–3.12

The profile gauge estimates field width and both penumbras from saved readings. Guided X positions move the couch, with a fresh manual acquisition required for each position. The shift saves separate observations for laser QA, sphere inspection, field projection, chamber response and field edges.

### Phase 4A · Manual phantom study

Planning now supports ellipsoid dimensions, transverse offset, rotation, an adjustable section plane, a rotatable jaw wireframe and individual leaf-pair editing. Both the section and the vault copy respect the same field geometry. Only the selected aperture and machine angles can be transferred. The study uses ideal geometric projections and has no patient data or dose engine.

### Remaining work

Profile the expanded department on integrated hardware. Consider additional equipment accessories, wider staff routes with obstruction checks, more independent apparatus investigations and further geometric visualizations. Keep the Phase 4B and Phase 5 deferrals in AGENTS.md.

## Staff atrium and instrument bench

- **3.8–3.10 and 3.15–3.19**. A lounge now connects the original staff hall to a skylit atrium. Four workrooms face the tree bench from three sides. New map stops, floor markings, doorway visibility checks and the rounds board share the same room coordinates. The board clock shows the next unsaved shift time. The vault, maze and operator sightline remain in place. See [performance checks](PERFORMANCE.md#staff-atrium).
- **3.11–3.12**. A sixth shift entry lets the learner replay one saved charge, investigate a meter offset, compare two synthetic chambers and vary bias and air density. Sam, the Dosimetry station, Studio and the shift log open the same session. Existing water measurements retain their original model.

## Workroom visits, equipment transport and four-view QA

- **3.9–3.11, 3.15 and 3.19**. In either mode, Studio offers a start in Physics with staff visits enabled. The vault remains the regular Department starting point. Saving a first observation can send a colleague to the next workroom. The four routes cross the atrium one at a time. Try a closed door, step aside and talk to a visitor. Visitors return automatically. Visits pause away from the staff wing. The lounge clock and daylight follow round completion without a background timer. Workroom doors, cabinets, switches and desk drawers have inspection controls. The vault access door remains separate.
- **3.11–3.12**. A visible cart and manifest follow the nine rack bays. The cart chooses clearance automatically while following the learner. A variable 1–10 plate stack changes the observed distance in both modes. The notebook and optical CSV retain the count. Existing default exercises still start with five plates.
- **3.12 and 3.15**. Department adds a manual Winston–Lutz exercise with user-selected ball offsets. The external console uses the shared interlocks and requires four individual starts. Completed views appear in the shared QA log and CSV. Laboratory keeps its instant four-angle comparison. No clinical scoring or synthetic image analysis was added.
- **Verification**. Numerical and scene tests cover independent projected coordinates, optical distances, inventory, both directions of workroom passage, blocked visits, return paths and reset. Browser checks included the cart, room controls, staff travel, an interrupted projection and a completed series with CSV. Both builds completed the six-round shift, exported the text handoff and reset in offline Chromium. See [workroom performance](PERFORMANCE.md#workroom-visits-and-equipment).

The lounge rounds board now offers a shift start in place, room names, task status and the next unfinished round. It shares observations and staff visits with the shift log and Studio shortcut.

Workroom doors slide aside and stay visible from the atrium. The doorway clearance overlaps the court perimeter to allow slow steps across all four thresholds in both directions.

## Optional equipment rounds and Department controls

- **3.11–3.12 and 3.15–3.16**. The board, Shift log and colleagues offer four optional equipment assignments. Individual console acquisitions build up a star, five pickets or a field comparison. The setup can reproduce a hidden geometric offset. The water assignment uses four field widths and the existing survey reference. Each saves a separate handoff entry.
- **3.9–3.11 and 3.19**. Workroom doors animate and switches respond in place. The cart can park at one designated spot in each of Storage and the vault. Manual setup adds couch coordinates and two cable paths. Independent staff errands are optional and use active exploration time.
- **3.8, 3.10 and 3.13**. Hidden cabinet contents and closed rooms can skip drawing. A USB gamepad can drive walking, looking, interaction and panel navigation. Walking uses 270 cm/s at full input. Sound defaults on after browser activation and retains master mute.
- The maintainer confirmed the USB controller works. Further controller features are deferred.

## Daily investigations, movement sounds and material detail

- **3.12, 3.16 and 3.19**. Daily comparisons rotate through three equipment requests. Each uses a baseline and a repeatable offset. Staff follow up on saved work and alternate between nearby equipment and visits. The shift handoff includes all started dates.
- **3.13**. Steps, wheels, brakes, light switches, drawers, cabinets and doors use separate procedural effects with a shared movement slider.
- **3.8 and 3.9**. Static LINAC parts share material batches. The department adds architectural lighting, workstation details and branched foliage. WebGL receives the richer surface effects. The CPU path remains available for previews and fallback.
- **Next**. Profile the new lighting and the atrium route on a physical integrated GPU. Review material scale and footstep levels on the target PC. Consider further detail for the workstation displays and staff gestures within the existing equipment-only scope.

## Staff conversations and department lighting

- **3.9, 3.10 and 3.19**. Staff now move independently within rooms 03–07. Mira has a clear aisle beside the console. Optional visits and saved handoffs include an automatic return. Conversations focus on observations and exercises. Desktop views frame the speaker, and the activity panel can fold away.
- **3.8 and 3.9**. Close views use individual faces, hair, clothing and articulated legs. Distant stationary figures use simpler meshes. WebGL adds a continuous view through the daylight panels, roof shadows in the atrium and a separate cached depth map for selected equipment and furniture. The optical pass remains independent.
- **Next**. Check close conversations, moving visitors and the cost of shadows on a physical integrated GPU. The lighting is illustrative and the people remain stylized.
