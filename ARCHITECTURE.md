# Vault architecture

The current simulation owns the scientific state in main.js. Geometry, dosimetry, depth scanning and QA derive measurements independently of rendering. The camera and overlays in render.js and both backends consume the same procedural scene. Renderer choice changes neither saved measurements nor physical coordinates.

The original scene submitted a mesh for each tick mark. Static tick batches now share the owning frame. Independent moving parts remain separate. The CPU scratch space allows two extra vertices for clipping. Diagnostics observe existing draws, with bounded frame history. Resource counts are limited by the prebuilt equipment inventory. Context replacement retires the previous WebGL context when supported.

Extend navigation and interaction as adapters to shared state. Keep renderer options and illustrative room details separate from equipment transforms, the optical depth pass and the QA models. The original single-file build limits external asset loading.

walk.js supplies an optional eye pose to both backends. Movement integrates bounded time steps on demand. Horizontal travel uses conservative renderer X/Z footprints, transforming the couch back into its local frame. The orbit camera remains available. Presets selected by an exercise still update the underlying orbit view. Navigation never writes to the experiment.

department.js switches the visible controls while the Laboratory panel stays mounted. walk.js saves separate first-person poses for Laboratory Walk and Department, including stance, eye height and field of view. Approaching the pendant searches for a clear stop in the rotating base frame. Operating it stops movement and releases mouse capture. The projected marker only guides interaction. Reach depends on floor distance and the side of the couch.

main.js owns the experiment and optical distance notebook in both modes. Entering Department pauses a running scan. The pendant cannot edit a paused acquisition or temporary QA setup. pendant.js snapshots the existing geometric reading on request, derives task progress from saved observations and produces the CSV. The 3D display in vault.js reuses a single position buffer and changes only when the formatted reading changes. Future instruments should route edits through the same experiment controls and keep the displayed values independent of the camera.

placement.js uses the current rendered camera only for input mapping. The handle edits the selected object in the same experiment state as numeric input. History is bounded and stores local X, Y and yaw only. Reset the tool before replacing an equipment object or entering automated acquisition.

The optional water.fill in centimeters identifies an assembly exercise. The tray tank and quick preset default to a full column. geometry.js computes the surface reference and propagates tank placement to the mounted chamber through updateMount. Independent edits outside the rail release the chamber and cable. dosimetry.js checks the assembly in sample so manual readings, exposures and automatic acquisition share the same rules. vault.js reuses the liquid, carriage, lead and indicator meshes. The optical mask key already includes the equipment state.

level.js defines tilt in tank coordinates, the pivot transform and the water volume calculation. geometry.js applies the transform to the tank and mounted chamber, and intersects the inclined envelope with the horizontal water plane for ODI. The original box remains the fast path for level tanks. The tilted liquid has a fixed 16-triangle capacity. Its positions and normals update only after changes to fill or screw settings. Both renderers consume the same mesh. webgl.js checks the version of dynamic attributes before the optical mask and color passes and updates the existing buffers in place.

detector.js projects the optional water.detector through the equipment and collimator frames. It reads the standard profile and produces separate comparison values. detectorPanel.js displays both channels. main.js saves pairs explicitly and exports the snapshots independently of the automated depth scan. The output multiplier input refDrift lives outside the equipment object so changing it leaves the optical mask valid. Both the 3D marker and the beam’s-eye dot use the same physical point.

qa.js creates a numbered station independently from the other stations and delegates to the existing fault models. The QA panel logs each snapshot without exposing hidden settings until reveal. Changes in a temporary station do not alter the saved vault.

audio.js observes camera pose, changes between displayed machine positions, door and handling events and accepted readings. Reusable voices share one gesture-activated audio context. Approximate head, couch, imager and door anchors use renderer coordinates converted to meters. A segment crossing the back pedestal reduces level and filter cutoff. A brief gain envelope decays after each movement update. At the default zero ventilation level the context suspends after 1.5 seconds without cues. Mute and page hiding suspend the context even with ventilation enabled. A short reflection tracks the room. An optional looping noise buffer is allocated on demand. The closed outer door attenuates distant sources. Department readings and the beam-start cue originate at the console. No sound callback advances a scan or alters a measurement.

## Connected rooms and the delivery console

route.js defines the walkable extension, station anchors and assisted stops in renderer centimeters. walk.js applies the same door state to walking and assisted travel. The operator view temporarily faces the entrance and restores the saved pose on release. The Laboratory orbit and Walk views keep their original extent. Its sliding door represents the same state at the edge of the simplified room.

wing.js builds the shared static maze and staff wing. The outer access door and indicators move independently of the batches. A visibility check through the two offset openings keeps the far corner visible when looking diagonally through the open door. Behind a closed door the renderer omits the far side and skips unnecessary optical passes. Only the vault setup contributes to the optical depth map. The physical display and status lights consume monitor state from main.js. They supply no measurement inputs.

inventory.js derives each bay from the shared couch objects, mounted detector, physical cable and cart flags in `s.carried`. The ideal quick scan omits the separate cable. A manual setup uses the existing fill, tilt and mounting model. Laboratory presets consume only the corresponding carried items. Replaced couch objects return to storage. Temporary QA previews use the saved inventory and disable interaction. BB shortcuts preserve laser offsets and saved records.

kit.js projects action buttons onto the nine reusable bays and chamber socket. The same actions are available from a keyboard-accessible list. The rack and bench cameras shift parallel to the image plane to leave space for the controls. Neither changes the stored walking pose. The console and Laboratory share laserRecord and the same sample validation.

delivery.js owns the single pending timer and the fictional interlock state. controlRoom.js connects it to the active station, document focus, access door, manual room check, one-sample enable, emergency stops, intercom and cameras. Each sample checks the actual operator position and the current instrument validation at start and completion. Leaving the station, opening the door or a camera fault clears confirmation and cancels any pending sample. Releasing a stop leaves a separate reset pending. Stops, simulated camera loss and the staff position persist across mode switches until resolved or the lab is reset. Only completion calls the selected depth, reference-pair, survey or single BB projection acquisition function. Laboratory automation remains separate.

feeds.js schedules two fixed views of the same Three.js scene. render.js lazily allocates a single CPU preview buffer for both canvases. Camera passes run before the operator pass, which restores the operator's visibility and transforms. Studio counts individual views. Unchanged frames reuse the canvases. A capture error hides stale images, cancels acquisition and offers a retry. The staff marker and scripted replies reflect an explicit occupancy flag. No pixels, audio or cameras supply numerical measurements.

walk.js remembers whether an active mouse lock was released to use a station or dialog. Nested dialogs defer restoration until the station closes. A browser that requires fresh user activation can retry on movement. Focus loss, a mode change or an intentional unlock cancels restoration.

Both color passes use the same Three.js camera frustum. The optical depth pass always considers the full setup, including offscreen blockers. Deforming geometry bypasses the cached bounding sphere check. Studio counts submitted meshes, while the benchmark counts the uncropped scene unless the scenario explicitly includes culling.

keys.js validates session-only movement, crouch and interaction bindings. Walk mode stops movement on edits and keeps the last valid mapping. Its equipment check uses each rotated footprint with a 22 cm navigation margin. The chamber footprint is asymmetric about its sensitive center. These bounds guide the viewer only.

The rail slot list belongs to geometry.js. The paired tabs and selector derive from the tank’s local Y value, so a Laboratory edit can place the tank between slots. Indexing changes local Y and propagates the mount. Align translates the tabletop independently.

survey.js reads the same room coordinates, jaw limits and assembly checks as the other experiments. It owns the separate field equations, series normalization and CSV. surveyPanel.js supplies both control surfaces. The Department console selects the matching validation and recording functions before a timed sample. Reference pairs and field samples enter the same logs used in Laboratory. Output factors are derived when reviewing or exporting. Each point is an immutable numerical snapshot for that purpose.

KitHistory in inventory.js holds up to 32 session snapshots of equipment, meter choice and task selection. Leaving a rack or bench drops the history. Logs and delivery state remain outside it. The manual tank stores optional environmental inputs separately from observations made with the instruments.

Signs use a local monoline alphabet in signs.js. interior.js builds static fixtures and artwork in local coordinates. The batcher preserves material tags so ceiling lights keep their own brightness under the room lighting control. The CPU and WebGL paths limit screen-edge falloff, including at wide aspect ratios. Rack geometry, interaction points and sightlines share the expanded room coordinates in route.js.

campus.js defines the lounge and atrium clearance, the central island and each doorway’s inward unit vector. worldAt and localAt convert suite depth and lateral offset to and from world X/Z. The room meshes, staff, scanner view, collision tests, lighting and prompts use the same frames. atrium.js builds the court and the rounds board. The clock reads the first unsaved shift time during scene updates. route.js derives the station targets and assisted stops. suites.js builds the adjoining rooms once. workboard.js keeps signed observation snapshots and a local handoff note outside the QA log. It calls the existing laser setup, alignment and measurement functions. A mode change leaves the assignment intact. The Department reset discards it. Notes stay in textarea values and never enter HTML strings.

sections.js keeps a local phantom offset independent of vault equipment. The simulation suite rotates its local frame by −90° about renderer Y. Its table translates by (X,Z,−Y)/10 cm in that frame. The same input in millimeters drives the analytic cross-section. The close view is temporary. The stored walking pose is unchanged.

fieldStudy.js stores two isolated copies of aperture coordinates and angles. On edits it transforms the comparison grid once per field using the inverse beam frame. A manual copy to the vault writes only the two angles, jaws, leaf array and light switch. This path is unavailable during temporary QA, scans and occupied stations. Studio shortcuts and room controls share the same local study state.

waterStudy.js receives snapshots from the successful Department console callback. Only manual equipment with both instrument readings and the connected reference detector can contribute. The assignment tracks the last qualifying reading at each requested depth until all three observations are present. Stopping a sample, automated scanning and Laboratory sampling cannot populate it. The existing exposure and reference logs supply the graph, exports and last-charge display. The water preset in Planning explicitly restores the vault field without changing the comparison slots.

The staff wing is a separate scene subtree with fixed world matrices. The simulation table and console stop update their own transforms. Dynamic seven-segment displays reuse their position buffers. Opening sightlines limit which room contents are traversed from the atrium. The lounge and court have separate visibility tests at the two turns beyond Storage. Keep new furnishings behind the visibility bound in suites.js or revise that bound. The lab and vault optical passes keep their original projection range. Outside the access door the color camera extends to 42 m for views across the department. The geometry and setup calculations use no camera data.

## Physics shift

shift.js stores one text snapshot per activity plus free-form notes. Workstations and the external console continue to own their physical state and authoritative logs. The earliest unsaved round sets the lounge clock and skylight colors. Only a learner action can start an exposure. Handoff text uses textContent or textarea values, and download uses a local plain-text Blob. Reset clears the shift.

StaffRoutes in campus.js shares the same progress array with the motion checks, interaction prompts, articulated staff and both floor shaders. A local workstation walk consists of a short turn, step and turn back. Only the occupied workroom advances on an existing viewer frame. Pausing for a nearby viewer stops requesting frames until a new input. Idle head poses use the current camera direction and distance. The collision model is a conservative personal radius. A room change pauses a local walk. A new local walk replaces the previous one. The independent vault staff flag and console interlocks remain in delivery.js.

colleague.js batches each leg, torso and head separately. Static marks merge within material and index format, discarding unused UV data. lighting.js provides analytic falloff for both color passes. The four workrooms map to a four-component shader uniform. Expand that mapping if adding another workroom.

survey.js evaluates the gauge on review. The suggested sequence only sets the aperture and position. A separate confirmation path in Control collects each reading. phantom.js holds the independent geometric insert and wireframe projection. Changing the preview viewpoint redraws the wireframe alone. Field and insert edits recompute the sampled area in fieldStudy.js.

## Atrium visibility and equipment replay

The color camera passes its frustum through vault.js and wing.js to suites.js. Each workroom has a separate entrance wall and an interior. A padded box encloses the opening. From inside a room, a view that misses that box can skip the external rooms and court. The continuous floor remains. A view outside a room can skip its interior if the opening falls outside the frustum. The update path also works without a camera frustum for scene tests and conservative traversal benchmarks. Door access and beam state are independent of rendering.

bench.js copies one saved exposure into a BenchRun. The bench only accepts a stored charge as its input. The run has its own four reading slots, air correction, comparisons and CSV. benchPanel.js owns the active run in both modes. Replacing the run clears only those slots. Deleting a source log entry preserves an existing snapshot. Reset clears the run and the shift. The shift stores a text summary independently of the water assignment and profile.

## Workroom visits and carried equipment

StaffRoutes also owns a single cross-room visitor, a queue and the four sets of workroom controls. First saves in rooms 04–07 can enqueue a visit. Independent visits use the same waypoints. The visitor heads back after twelve seconds of active exploration at the destination or sooner if another handoff is queued. The visitor travels in world coordinates under the staff wing, then returns to the home room’s local frame. Floor shading, prompts and collisions consume the same pose. Visits advance on viewer frames in the atrium or a suite. Blocked paths, dialogs and stations pause progress. No separate timer runs.

fittings.js builds independent workroom doors, dimmers, cabinet fronts and drawers. The walking camera can borrow an inspection view without moving the operator. Assisted travel opens workroom doors along its route. The vault entrance retains its own door and interlocks.

cart.js chooses a visible position from sampled wheel tracks using the walking collision query. The cart and nine reusable cargo groups read the shared inventory. They skip the optical depth pass. While parked, a fixed pose in StaffRoutes replaces the sampled position and adds a walking obstacle. The slab count belongs to the shared setup even while the kit is stowed. refHeight supplies the same height to alignment, support placement and measurement. Changing count invalidates the optical depth mask.

cardinal.js validates the live BB setup before a console acquisition and reuses ballProjection from qa.js. Its four table slots hold references to completed records in the common QA log. A changed ball position cannot mix with a previous set. Clearing the log makes those records unavailable. Preparing a new series clears the table while retaining the log.

## Optional rounds and input

`pattern.js` shares Laboratory apertures and geometry with Department. A prepared series holds a stack reference, plate count, selected aperture and fixed exercise parameters. Console completion validates those against the live setup. The shared QA log owns the records. The latest completed record per aperture contributes to the composite, and clearing the log removes the corresponding views. The star fit is withheld until every angle exists. `patternPanel.js` handles preparation, inspection and saving a snapshot to the shift. Output factors read the survey log directly. Optional records stay outside the six-entry clock.

Workroom door travel takes 520 ms and can reverse. The walker and visiting staff wait for full opening. Assisted travel clears pending door motion. Independent errands reuse the visitor route and start after 15 seconds of active exploration. The next departure waits at least 60 seconds and requires a free route. Idle gaps of 500 ms or more do not advance that clock. No timer keeps the scene drawing between errands.

`gamepad.js` polls only when enabled, visible and focused. It stops on disconnect and resumes on discovery. The first sample establishes button state without activating a control. A radial dead zone and unit length cap feed the same collision routine as the keyboard. Controller polling alone does not invalidate the scene. Input test mode displays readings and suppresses actions. The audio context starts on a trusted gesture when enabled. The speaker test stays explicit.

## Daily investigations and staff

`briefing.js` holds one optional request per local calendar date. The date selects an existing geometric check and reproducible fault set. The board and conversations share the same session. Preparing a matching run binds it to that date. A user save copies the completed summary into the baseline or fault slot. Editing and saving that run again updates its own slot. Changing the date leaves the previous report intact. Completing the comparison needs an explicit handoff. The text is rendered with DOM value and text properties and included in the existing local text download.

`StaffRoutes` reuses the existing collision checks for short workstation visits, initially after 6.5 seconds of active exploration and then at least 18 seconds apart. Shared errands retain their own departure cadence. Existing scene frames drive motion, including eased workstation steps, turning and arm swing. No additional idle animation timer runs.

## Movement audio and WebGL surfaces

The walker passes the distance actually covered after obstacle checks to `audio.js`. Assisted travel bypasses this path. `foley.js` counts distance, caches mono buffers and limits simultaneous one-shot effects to twelve. The master mix and room reflections are shared with the equipment cues. Door start and latch events follow accepted motion and its endpoint. Muting or hiding the page stops the voices.

`finishes.js` maps construction colors to persistent surface tags and supplies WebGL shading. The existing material uniform carries the tag. Explicit optical and display tags take precedence. The shader uses object coordinates for grain and world coordinates for daylight and view-dependent highlights. The WebGL color pass defers the floor planes until after furniture so the depth buffer can reject covered pixels. Studio can disable the finish calculations without changing pixel budgets. The CPU preview and fallback retain the original material colors. Optical masking, field edges and lasers remain separate from the new finish calculations.

## Staff movement and camera framing

Local movement runs in rooms 03–07 without a shift. Optional cross-room errands and handoffs use the existing queue. The conversation and shift panels report activity and contain no routing commands. Mira’s aisle coordinates come from `controlStaff` in `campus.js`. The model, approach check, prompt and two floor shading paths read that same position. The separate vault assistant and room-clearance exercise continue to use the explicit occupancy flag.

`portrait.js` supplies head contours, eye pivots, individual builds and facial details. `colleague.js` uses the route heading and distance to pose each leg, with separate thigh, calf and shoe transforms. Beyond 6.4 m, stationary residents use a simpler silhouette. Geometry is built once and reused. `conversation.js` computes a temporary camera pose for views wider than 760 CSS pixels. A visiting colleague remains on the original line of sight. A greeting ends after 900 ms or immediately with reduced motion enabled. Closing the dialogue restores the saved walking view.

## Directional shadows

`shadows.js` selects caster groups for the occupied space. It uses a 1024 × 1024 depth texture on texture unit 1. Unit 0 remains dedicated to the optical mask. Only scene meshes marked with a shadow area participate in the directional pass. The map follows the hardware transforms, including moving imager arms and the simulation table. Looking around a single space reuses the last projection. Staff retain contact shading. The atrium window and roof patterns are analytical. The surface detail switch bypasses the directional pass and extra shading. Both depth buffers belong to the WebGL context and are released with it.
