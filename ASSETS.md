# Asset provenance

MPVL constructs the vault in src/vault.js from Three.js primitives and programmatic transforms. Wall panels, lights, ceiling, vents, cabinets, monitor, sockets, door, machine and instruments are illustrative project designs with no imported vendor models, textures or screenshots. The adjustable feet, bull’s-eye level, scanning rail, reference arm, holder, indicator and curved cables use original geometry, including a tube along a short spline. Display ticks and fixed trim are batched by color. See THIRD_PARTY_NOTICES.md for libraries, typography and icons.

The couch pendant, cradle, keys and seven-segment readout are original procedural geometry. The mode selector and notebook use the existing Lucide icon library.

src/audio.js creates brief illustrative effects with Web Audio oscillators, gain envelopes and filters. The motor, door, handling, test and measurement cues were synthesized locally for MPVL. The pendant uses the existing reading cue at its own position. There are no audio files, recordings or external audio services.

The fictional access maze, storage cases, shelving, control desk, status lamps, access symbol and station signs in src/wing.js use original primitive meshes and programmatically drawn lettering. The map uses HTML and CSS. The console reuses MPVL’s laser projections, segmented readout and positional cues. The facility references describe design principles. No reference drawings, clinical screens, sound files or new packages were imported.

The equipment rack, color-coded cases, bay number glyphs and inspection markers are original procedural elements. Connector, pump and simulated beam-start cues use short Web Audio oscillators. Ventilation uses a generated two-second mono noise buffer with a room-dependent low-pass filter. No recordings, external textures or models were added.

The couch ticks and amber position tabs use merged Three.js box primitives in the tabletop frame.

The two ceiling cameras, interior signs, red stops and staff member in scrubs are original Three.js primitives and lettering. Both views render the local scene. The scripted intercom exchanges and emergency-stop tones use original text and locally synthesized Web Audio cues. No device camera or microphone is accessed.

The staff wing uses original monoline signage from signs.js and reusable geometry from interior.js. The landscape prints are layered triangles with a disc and a timber frame. Wall panels, cabinetry, potted plants and paper notices use local primitives. All lighting and color changes run in the existing renderers.

The staff office, colleagues, shelving, lighting, monitors, signs and desk equipment use local procedural geometry. The characters and exchanges are fictional. They require no model downloads or dialogue service.

The scanner ring, table, cross marks, geometric phantom and section display were constructed from original primitives, paths and local drawing commands. No medical images are included.

The workrooms use original three-dimensional desk accessories, adjustable table, daylight panels, blinds and room-specific monitor graphics. Field icons on the desks are decorative. The water charge display reads the local log. The phantom section, two-field map and response graph use browser drawing commands and local numbers. No third-party assets or additional dependencies were added.

colleague.js builds original staff silhouettes from elliptical garment sections, tapered limbs and articulated heads. Eye contact reacts to the visitor’s location during rendered frames. The skyline inserts, linear fixtures, equipment details and analytical floor shading use local geometry and arithmetic. No external model or texture is required.

The staff atrium in `src/atrium.js` uses original procedural seating, a planted island, timber roof, skyline panels, a rounds board and a clock with movable hands. Its signage reuses the local line alphabet. The atrium ambience uses the existing synthetic sound system.

The three-shelf cart, cargo, plate layers, workroom doors, cabinet fronts, desk drawers and wall switches are original Three.js primitives in cart.js, vault.js and fittings.js. Staff visits reuse the articulated figures. The skylight and window colors follow the rounds clock. No new external assets or sounds were added.

The desk chairs, mice, notebooks, cable paths and light-field marks use original procedural geometry. The composite views reuse the local QA diagram code. Controller labels use text. No external models, controller artwork or audio samples were added.

Movement and room effects in `src/foley.js` use original damped tones and filtered noise generated locally at 22,050 samples per second. The shoe, caster, brake, switch, drawer, cabinet, door slide, latch and vault effects reuse short mono buffers. No recordings or new dependencies are required.

The atrium tree uses original seeded branches and clusters of two-sided leaves merged into four foliage batches. Equipment trim, service buttons, timber wall panels, pendant lamps, task boards, furniture and desk accessories use locally constructed geometry. Wood grain, fabric detail and reflected light are procedural. No image maps, external models or lighting captures are required.

The five colleagues and separate vault assistant are original parametric Three.js figures. Face contours, hair, glasses, uniforms, pocket details, shoes, gait and greetings are generated in `src/portrait.js` and `src/colleague.js`. The clouds, ridgelines, skyline and skylight patterns are original shader functions. They use no external images, likenesses, motion captures or hosted assets.
