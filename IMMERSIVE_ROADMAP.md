# MPVL — Immersive Simulation and Graphics Development

## 1. Project objective

Build one browser-based medical physics simulator with two equally supported ways to use it.

- **Laboratory mode** keeps today's camera views and side menu. A learner can go straight to an experiment, change one variable and compare readings.
- **Department mode** is a first-person game set in a connected radiation oncology department. A learner can walk between rooms, meet staff, collect equipment and carry out the day's physics tasks.

A learner might spend five minutes investigating a laser offset in the lab or follow a morning QA assignment from the physics office to the vault and back. Both use the same instruments, physics and measurement history.

The current build supports both modes. Department starts in the vault. The access maze leads to the staff corridor, equipment store, control room, physics office, simulation room, planning room and dosimetry lab. The work board offers laser and water assignments. The shift log connects five optional rounds. Workroom staff offer scripted conversations and short walks to the equipment. See [ROADMAP.md](ROADMAP.md) for implemented work.

## 2. Before implementation

Read and understand the current repository, particularly:

- AGENTS.md
- README.md
- ROADMAP.md
- PHYSICS.md
- IP_AUDIT.md
- src/geometry.js
- src/vault.js
- src/render.js
- src/webgl.js
- src/main.js
- Existing tests and build configuration

Inspect any additional files introduced since this prompt
was written.

The repository's current implementation and documentation
take precedence over outdated assumptions in this prompt.

Do not discard existing functionality or unnecessarily rewrite
working systems.

Preserve all existing intellectual property safeguards,
licensing requirements and temporary development restrictions.

## 3. Core design philosophy

Treat MPVL as three cooperating systems:

1. Scientific simulation
2. Graphical representation
3. User interaction

Scientific calculations must remain independent of rendering
quality, camera position, frame rate and interaction mode.

A low-end computer must produce the same simulated measurements
as a high-end computer under identical simulation conditions.

Use a shared simulation state as the authoritative source of
equipment positions, machine settings, measurements and
experimental conditions.

Avoid duplicating scientific calculations across rendering
or interaction modules.

## 4. Technology requirements

Continue using the existing browser-based architecture.

Preferred technologies:

- Three.js
- WebGL 2
- JavaScript ES modules
- GLSL shaders
- Web Workers where beneficial
- WebAssembly where computationally justified
- IndexedDB for substantial local datasets
- glTF/GLB for complex original 3D assets when appropriate
- Blender as an optional external asset creation tool

Preserve:

- Existing WebGL 2 renderer
- CPU rendering fallback
- Offline functionality
- Static website hosting compatibility
- Existing scientific models
- Current equipment functionality
- Existing QA exercises
- Existing automated tests
- Existing coordinate conventions
- Existing measurement and export functionality

Do not migrate to Unity, Unreal Engine, Electron or another
framework without a documented technical justification and
maintainer approval.

Evaluate whether the existing custom WebGL renderer or
Three.js WebGLRenderer is more appropriate for future
features through profiling and controlled prototypes.

Do not replace the existing renderer solely because another
renderer offers more built-in features.

## 5. Performance targets

Design for consumer-grade laptops, including machines with
integrated graphics.

Establish three scalable graphics profiles.

| Feature | Low | Standard | High |
|---|---|---|---|
| Target FPS | 30 | 60 | 60+ |
| Resolution | 720p | 1080p | 1440p |
| Lighting | Baked | Hybrid | Enhanced |
| Shadows | Simplified | Selective | Dynamic |
| Reflections | Simplified | Environment | Enhanced |
| Model detail | Reduced | Medium | High |
| Physics accuracy | Full | Full | Full |

Additional engineering targets:

- No continuous rendering while completely idle.
- Target less than 1 GB browser memory on Low.
- Target less than 2 GB browser memory on Standard.
- Target initial download below 30 MB.
- Target total standard assets below 100 MB.
- Load optional high-resolution assets on demand.
- Avoid unnecessary network dependencies.
- Avoid unnecessary background CPU and GPU activity.
- Maintain responsive controls during scientific calculations.

These are engineering targets subject to actual benchmarking.

Never report estimated performance as measured performance.

## 6. Development roadmap

### Phase 3.8 — Performance profiling and optimization

Complete this phase before introducing substantial graphical
complexity.

Implement a developer-accessible performance diagnostic panel
displaying, where available:

- Current renderer
- FPS during interaction
- Average frame time
- 95th and 99th percentile frame time
- CPU frame preparation time
- GPU frame time when supported
- Draw calls
- Rendered triangle count
- Visible mesh count
- Geometry count
- Texture count
- Estimated GPU resource usage
- Render resolution
- Active graphics profile
- Idle rendering activity

Do not rely on browser-specific memory APIs as the sole
source of profiling information.

Create repeatable benchmark scenarios:

1. Idle treatment vault.
2. Continuous camera orbit.
3. Continuous gantry rotation.
4. Collimator rotation with light field enabled.
5. Simultaneous couch and imaging arm movement.
6. MLC leaf movement.
7. Automated water phantom scanning.
8. Maximum visible equipment configuration.
9. Repeated equipment loading and unloading.

Profile the existing implementation before optimizing.

Investigate:

- GPU instancing for repeated geometry
- Static mesh batching
- Geometry and material reuse
- Redundant scene graph updates
- Frustum culling
- Level-of-detail systems
- Shader efficiency
- Buffer reuse
- Texture compression
- Resource disposal
- Memory leaks
- Optical field calculation caching
- Background execution of expensive calculations

Pay particular attention to repeated angular markings,
MLC leaves, equipment components and architectural details.

Preserve stable laser thickness and optical field accuracy.

Do not reintroduce adaptive resolution artifacts previously
documented in ROADMAP.md.

Produce a PERFORMANCE.md document containing benchmark
procedures, hardware information, results and limitations.

### Phase 3.9 — Visual realism

Improve graphical fidelity while maintaining performance.

Target a clean, realistic, contemporary radiation oncology
treatment facility.

Treatment vault:

- Detailed architectural walls
- Realistic flooring
- Ceiling panels
- Ceiling lighting
- Wall-mounted equipment
- Equipment cabinets
- Electrical outlets
- Cable connection points
- Treatment room cameras
- Patient positioning references
- Warning lights
- Treatment room entrance
- Functional shielding door
- Realistic room laser emitters

LINAC:

- Detailed mechanical assemblies
- Rounded and beveled surfaces
- Realistic material separation
- Panel seams
- Original hardware controls
- Status indicators
- Functional equipment displays
- Couch rails and indexing positions
- Adjustable imaging arms
- Mechanical joints and supports
- Optional removable exterior panels
- Educational cutaway mode

Rendering:

- Physically based or physically inspired materials
- Baked ambient occlusion
- Baked environmental lighting
- Selective dynamic shadows
- Environment-based reflections
- Normal maps where appropriate
- Realistic metallic, plastic, glass and rubber surfaces
- Adjustable room lighting
- Appropriate contrast for laser alignment

Prefer inexpensive rendering techniques that provide
substantial visual improvements.

Avoid real-time ray tracing, unnecessarily expensive
post-processing and excessive polygon counts.

All equipment must remain generic and independently designed.

### Phase 3.10 — First-person navigation

Extend the existing Walk controls into the navigation system for Department mode. Keep Walk available for quick inspections in Laboratory mode.

Features:

- WASD movement
- Mouse-controlled viewing direction
- Pointer lock with clear exit controls
- Single walking speed of 270 cm/s at full input, with analog stick control
- Adjustable simulated eye height
- Crouching
- Camera collision detection
- Wall and equipment collision detection
- Adjustable field of view
- Interaction highlighting
- Context-sensitive interaction prompts
- Keyboard shortcut customization
- Accessible alternatives to pointer lock

Allow the user to:

- Walk around the treatment vault.
- Inspect equipment from all accessible angles.
- Approach the gantry and treatment couch.
- Inspect equipment alignment at eye level.
- Move between treatment and control rooms.
- Interact with physical equipment controls.
- Read virtual displays.

Avoid unnecessary camera shake, head bobbing and motion
effects that interfere with precision or accessibility.

Preserve the existing orbital camera and preset views.

### Phase 3.11 — Physical equipment interaction

Develop a modular equipment interaction framework.

Each equipment object should support applicable properties:

- Unique identifier
- Physical dimensions
- Position and orientation
- Equipment state
- Interaction points
- Collision geometry
- Attachment points
- Connection ports
- Placement constraints
- Calibration parameters
- Measurement capabilities
- Storage location

Implement:

- Picking up equipment
- Carrying equipment
- Placing equipment
- Rotating equipment
- Fine positional adjustment
- Surface snapping
- Alignment guides
- Cable connection and disconnection
- Equipment assembly
- Equipment storage and retrieval
- Undo and redo
- Reset to known configuration

Use deterministic positioning for precision equipment.

Avoid relying exclusively on rigid-body physics for
measurement-critical positioning.

Implement realistic interactions for:

- Water phantoms
- Solid water slabs
- Ionization chambers
- Chamber holders
- Electrometers
- Triaxial cables
- Ball-bearing phantoms
- Rulers
- Spirit levels
- Thermometers
- Barometers
- Film holders
- Detector arrays
- Other future QA equipment

Water phantom interactions should eventually include:

- Filling and draining
- Leveling screws
- Water surface orientation
- Chamber mounting
- Chamber alignment
- Reference detector positioning
- Scanning arm movement
- Cable connections
- Water temperature
- Configurable setup errors

Use simplified water surface simulation unless a more
advanced fluid model provides demonstrated educational value.

### Phase 3.12 — Procedural simulation and troubleshooting

Introduce configurable clinical training scenarios.

Potential scenarios:

- Daily LINAC QA
- Mechanical isocenter checks
- Laser alignment
- Optical distance indicator verification
- Light and radiation field coincidence
- Gantry angle verification
- Collimator angle verification
- Couch movement verification
- MLC positioning tests
- Water phantom setup
- Reference dosimetry
- PDD acquisition
- Beam profile acquisition
- Output factor acquisition

Potential simulated faults:

- Laser offsets
- ODI calibration errors
- Gantry sag
- Couch positioning errors
- Collimator misalignment
- MLC positioning deviations
- Chamber displacement
- Incorrect chamber orientation
- Incorrect electrometer configuration
- Environmental measurement errors
- Beam output drift
- Beam symmetry deviations
- Water phantom leveling errors

Each fault should affect the appropriate simulated physical
or measurement quantity through a documented model.

Avoid arbitrary penalties disconnected from the underlying
physics.

Support reproducible scenarios using deterministic random seeds.

Allow instructors or users to configure fault magnitudes,
equipment conditions and initial setup parameters.

Preserve existing restrictions concerning automated
patient-specific assessment and integrated clinical cases.

### Phase 3.13 — Spatial Audio and Equipment Acoustics

Implement a modular, event-driven audio simulation system
using the Web Audio API and Three.js positional audio
where appropriate.

Requirements:

- Spatial audio linked to equipment positions.
- Audio listener synchronized with the active camera.
- Distance-based attenuation.
- Simplified environmental occlusion.
- Room-dependent acoustic characteristics.
- Smooth audio transitions.
- Equipment-state-dependent sounds.
- Independent volume controls.
- Master mute.
- Optional ambient sounds.
- User-initiated audio activation.
- Offline-compatible audio assets.

Implement sound categories for:

- Mechanical equipment
- LINAC operation
- Beam delivery
- Imaging equipment
- Measurement instrumentation
- Equipment handling
- Safety interlocks
- Environmental ambience
- User interface feedback

Synchronize motor sounds with actual simulated movement,
including acceleration, velocity and deceleration.

Avoid playing mechanical sounds when equipment is stationary.

Support future troubleshooting scenarios involving abnormal
equipment sounds, with clear documentation of illustrative
behavior.

Use original procedural audio synthesis, independently
recorded sounds or appropriately licensed sound assets.

Prefer procedural synthesis for motor sounds, electrical
hum, cooling fans, mechanical movement and electronic tones.

Do not extract sounds from proprietary commercial simulators.

All warning and operational tones must have corresponding
visual indicators for accessibility.

Implement audio resource pooling and suspend unnecessary
processing when muted or inactive.

Audio must never affect scientific simulation results,
measurement timing or equipment geometry.

Include an audio diagnostic mode and document all sound
asset origins in ASSETS.md.

## 7. Two ways to use MPVL

### Laboratory mode

Keep the current interface as the default entry point. Preserve the orbit camera, preset views, Walk inspection, side menu, direct equipment selection, numeric entry, setup presets, plots, QA logs and CSV exports. Every experiment should remain accessible without walking through the building or accepting an assignment.

### Department mode

Let the learner choose free exploration or an assignment from the work board. Keep the physics office accessible from the map. Use first-person movement, doors, signs and recognizable landmarks to make the building navigable. Give each room a purpose and a task the learner can perform there.

- Keep the permanent side menu out of the main view. Show a short action prompt when the learner approaches an object, such as **Open cabinet**, **Pick up chamber** or **Read meter**.
- Let the learner operate equipment through pendants, switches, connectors and workstation screens. Offer precise numeric adjustment during close inspection. Restore the previous stance and sightline on exit.
- Give the learner a notebook for the current task, observations, readings and handoff notes. Allow revisiting a station, repeating a measurement and leaving a task unfinished.
- Support keyboard interaction, click-to-interact, navigation without pointer lock, captions and optional directions. Keep time pressure and mandatory dialogue out of routine practice.

### Switching modes

Provide a visible mode selector. Switching changes how the learner interacts with the experiment. Keep the current room, equipment locations, connections, faults, measurements, logs and assignment progress. Remember the last camera in each mode. A learner can inspect a plot in the lab, adjust the setup there and return to the same place in the department with the changes visible.

Use one inventory. A chamber placed from the lab menu should appear on the couch and leave its storage slot. Keep quick setup and reset actions explicit, with a clear description of what they replace. Switching modes alone must never reset a setup, repeat an exposure or advance an assignment.

## 8. A connected radiation oncology department

### Proposed layout and activities

Start with a short corridor connecting a few working rooms. Expand the same facility as new experiments become available. The layout is fictional and intended for learning.

| Location | What the learner can do |
| --- | --- |
| Physics office and QA bench | Pick up an assignment, inspect a previous synthetic baseline, prepare instruments and discuss results with a mentor. |
| Equipment storage | Find labeled cases, collect a phantom, detector, cables and electrometer, check the kit and return it after use. |
| Treatment delivery room (LINAC vault) | Position phantoms, operate the couch pendant, check room lasers, level the water tank and mount detectors. |
| Delivery control room | Look into the vault through a simulated monitor, check equipment and door status, use the intercom and acquire synthetic QA readings. |
| CT simulation room and console | Set up a geometric phantom, align its markings with room lasers and compare known dimensions or offsets in synthetic slices. |
| Treatment planning room | Explore beam geometry on a synthetic phantom, arrange fields manually and compare illustrative coverage with the projected field in the vault. |
| Dosimetry lab | Compare chamber and reference readings, investigate environmental effects and review depth curves. |

Keep the simulation and planning rooms within the [current scope](AGENTS.md#temporary-scope-for-future-work). Use independent phantom exercises. Patient charts, patient-specific planning, automated optimization, integrated treatment courses and competency scoring remain deferred.

### Staff and other non-player characters (NPCs)

Start with a small cast of fictional colleagues. Give each a location, a reason to be there and a useful interaction.

- A supervising physicist in the office offers a task, shares a baseline and asks which observation supports the learner's conclusion.
- A radiation therapist at the console can explain a reported setup discrepancy and coordinate access to the vault.
- A simulation technologist can point out phantom markings and explain the intended scan geometry.
- A dosimetrist in the planning room can ask the learner to compare two manually arranged fields.

Use short, optional, locally scripted conversations with readable text and replayable instructions. Make the same information available in the notebook. Staff should remember relevant handoffs and avoid repeating a completed request. Keep background movement lightweight and keep doorways and controls accessible. No task should depend on waiting for an NPC to appear.

### Example assignment — investigate a morning laser discrepancy

1. In the office, read a therapist's note that the laser cross misses the ball-bearing phantom. The note gives the observation and leaves the cause open.
2. Collect the phantom from storage, walk to the delivery room and place it on the couch.
3. Record the signed laser-to-ball displacement. Recenter the ball at mechanical isocenter and measure again.
4. Compare the two readings at the control workstation. A couch shift and a laser shift can produce the same initial 5 mm discrepancy. Which one persists after recentering?
5. Return the phantom and share the before-and-after readings with the physicist. Offer a repeat with the other fault. The learner interprets the evidence.

The lab shortcut opens the same laser exercise directly. Reuse the existing fault model, coordinate conventions and readings in both modes.

### Delivery control room details

Keep the controlled entrance distinct from general circulation. Preserve the offset path from the treatment room, the external operator’s view of the entrance, posted access warnings and separate door and beam states. Use the [facility references](REFERENCES.md#department-access-and-layout) when extending the fictional department. Document which safeguards the educational model omits.

For Department exercises requiring simulated irradiation, start from an occupied console outside the closed vault. Door opening, leaving the controls or loss of focus must interrupt the sample. Require a deliberate restart. Keep the geometry overlays, lasers and optical checks independent of this state. Retain the Laboratory shortcuts.

Use an original generic console with keyboard and hardware controls, machine status, door indicators, simulated beam enable and emergency stop controls, equipment monitoring and a measurement workstation. Make simulated interlocks explicit. Use reduced resolution and refresh rates for camera feeds and suspend them when hidden. Keep room audio optional and pair intercom messages with text.

### Build order and checks

These milestones extend Phases 3.8–3.13. Each should deliver a usable activity before adding more rooms.

| Milestone | Completion check |
| --- | --- |
| 3.14 · Mode switching and vault interaction | Walk to an instrument, operate it without the side menu, switch to the lab and back, and verify that the indicated value and setup agree. |
| 3.15 · Corridor, storage and control room | Retrieve a phantom, record its laser offset and return it. Verify the separate water sample from the outside console. Try staff entry, a camera fault, door opening and both stops. No interrupted point should be saved. |
| 3.16 · First assignment and staff | Complete the laser investigation with a therapist and mentor. Repeat it using only the work board and notebook. |
| 3.17 · Simulation room | Align a known phantom and compare its measured offsets with a synthetic image using the same coordinates. |
| 3.18 · Planning room | Arrange a field on a geometric phantom and compare its projection with the vault geometry. |
| 3.19 · Dosimetry lab and department expansion | Complete a water measurement assignment across storage, vault, console and lab. Confirm that inactive rooms and staff stay within the performance budget. |

## 9. Scientific simulation and computational scalability

Keep graphical complexity independent from computational
physics complexity.

Support future implementation of:

- Analytical radiation beam models
- Measured reference datasets
- Interpolated beam data
- Detector response models
- Simplified attenuation models
- Scatter approximations
- Three-dimensional dose distributions
- Educational particle transport simulations

Use background workers for computationally intensive tasks.

Consider precomputed datasets, lookup tables and progressive
calculations before introducing expensive real-time numerical
simulations.

Do not force the scientific simulation to execute at the
graphics frame rate.

Document approximations, assumptions, supported ranges and
validation methods in PHYSICS.md.

Never imply clinical accuracy without appropriate evidence.

## 10. Intellectual property and licensing

Continue complying with the existing:

- PolyForm Noncommercial License 1.0.0
- AGENTS.md
- IP_AUDIT.md
- CONTRIBUTING.md
- Third-party license requirements

All new assets must have documented provenance.

Do not incorporate:

- Proprietary manufacturer CAD models
- Extracted commercial simulator assets
- Proprietary console screenshots
- Copyrighted textures without permission
- Manufacturer logos
- Unlicensed sound effects
- Unlicensed 3D models
- Proprietary software implementations

Prefer independently generated procedural assets and
appropriately licensed third-party resources.

Preserve free access, offline functionality and community
contribution capabilities.

## 11. Testing requirements

For each implemented milestone:

- Run all existing tests.
- Add regression tests.
- Verify WebGL rendering.
- Verify CPU fallback functionality.
- Verify offline operation.
- Verify coordinate transformations.
- Verify existing measurement accuracy.
- Verify equipment positioning.
- Verify interaction consistency.
- Check memory and resource disposal.
- Compare performance against the established baseline.
- Inspect the visual result through browser testing.
- Verify that graphics settings do not change scientific results.

For Department mode, repeat a known exercise through both interfaces and compare numerical results and exported records. Switch modes mid-task, revisit rooms and check that inventory, equipment and notes remain consistent. Check the route with pointer lock and sound disabled. Verify that hidden rooms, screens and inactive NPCs do not keep the renderer busy.

Clearly identify any hardware-dependent behavior that could
not be verified in the development environment.

Do not claim physical GPU benchmarking based solely on
software-rendered browser tests.

## 12. Documentation

Maintain the following documents:

- README.md
- ROADMAP.md
- PHYSICS.md
- PERFORMANCE.md
- ARCHITECTURE.md
- ASSETS.md
- AGENTS.md
- IP_AUDIT.md

Document architectural decisions, technical limitations,
asset origins, benchmark results and future extension points.

Avoid unnecessary documentation duplication.

## 13. Execution instructions

This document describes the long-term direction of the
project. Do not implement every milestone simultaneously.

Initial work on Phases 3.8–3.19 is recorded in [ROADMAP.md](ROADMAP.md). Continue with Three.js and the existing browser builds. Keep free exploration and each activity available independently.

1. **3.8–3.10 and 3.13** — Measure the longer corridor, the open maze and console views on integrated graphics. Check narrow layouts, sightlines while walking, keyboard access and room acoustics.
2. **3.11–3.12** — Extend equipment practice beyond the nine storage bays. Preserve manual positioning, instrument observations, independent logs and the physical setup checks.
3. **3.14–3.15** — Preserve both modes and the external console. Repeat the camera, staff, door, stop and interruption tests when changing room geometry or the acquisition path.
4. **3.16** — The laser investigation has two setups, fictional colleagues, optional dialogue and a local handoff. Keep the shift log optional. Staff can step between two workroom positions. Check obstructions, idle behavior and the separate vault occupancy state before extending their routes.
5. **3.17–3.19** — Exercise the phantom table and sections, compare manually shaped fields, then restore the vault field and complete the water assignment. Keep phantom geometry separate from patient workflows. Preserve readings across rooms and renderer changes.

For each milestone, review the existing architecture and performance baseline, identify reusable controls and scientific functions, implement the smallest complete activity, run the checks in Section 11 and update the documentation. Reprofile after changes to room loading, displays or character behavior.

Preserve existing functionality throughout development.

Do not introduce major architectural replacements without
maintainer approval.

Do not proceed to the next major milestone until the current
one is functional, tested and documented.

## 14. Long-term vision

The ultimate objective is to create a freely accessible
virtual medical physics training facility.

A learner should eventually be able to enter a simulated
radiation oncology department, retrieve equipment, prepare
a measurement, operate the necessary instrumentation,
acquire data, troubleshoot abnormalities and understand
the underlying physics.

The experience should combine the visual immersion of a
professional 3D simulator with the scientific transparency
of a computational physics laboratory.

Prioritize educational value, scientific correctness,
accessibility, maintainability and performance throughout
development.
