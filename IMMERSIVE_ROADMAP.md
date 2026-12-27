# MPVL — Immersive Simulation and Graphics Development

## 1. Project objective

Evolve the Medical Physics Virtual Lab (MPVL) into a realistic,
interactive, browser-based medical physics training environment
with the visual quality and interactive capabilities of a
professional equipment simulation game.

The simulator should eventually allow learners to independently
practice clinical medical physics procedures without physical
access to a treatment facility.

Maintain accessibility, scientific accuracy, modularity and
performance on consumer-grade computers.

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

Introduce an optional immersive navigation system.

Features:

- WASD movement
- Mouse-controlled viewing direction
- Pointer lock with clear exit controls
- Adjustable movement speed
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

## 7. Dual interaction modes

Maintain two complementary interaction modes.

### Laboratory mode

Designed for efficient experimentation and physics education.

- Existing orbital camera
- Direct numerical inputs
- Immediate equipment selection
- Precise position controls
- Measurement panels
- Graphs and plots
- Data export
- Rapid experimental configuration

### Immersive mode

Designed for procedural practice and clinical familiarization.

- First-person navigation
- Physical equipment manipulation
- Manual equipment retrieval
- Functional pendants
- Virtual hardware buttons
- Interactive electrometers
- Equipment assembly
- Treatment console interaction
- Configurable procedural interlocks

Both modes must share the same underlying scientific models,
equipment state and measurement history.

Users should be able to switch between modes without losing
their experimental setup.

## 8. Future control room

Design the architecture to accommodate an adjacent control
room containing:

- Generic treatment delivery console
- Functional keyboard and hardware controls
- Machine status displays
- Simulated CCTV monitors
- Treatment room intercom
- Door status indicators
- Beam enable controls
- Emergency stop controls
- Equipment monitoring
- Measurement acquisition workstation

Use original interface designs.

Avoid proprietary manufacturer console replicas.

Render secondary camera feeds at reduced resolution and
refresh rates when appropriate.

Deactivate or suspend secondary rendering when those
displays are not visible.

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

For the first development session:

1. Audit the current architecture.
2. Identify completed and partially implemented features.
3. Identify architectural limitations.
4. Establish a performance baseline.
5. Propose a modular implementation strategy.
6. Implement Phase 3.8 performance diagnostics.
7. Apply low-risk optimizations supported by profiling.
8. Run regression tests.
9. Update project documentation.
10. Summarize results and recommended next steps.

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