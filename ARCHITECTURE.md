# Vault architecture

The current simulation owns the scientific state in main.js. Geometry, dosimetry, depth scanning and QA derive measurements independently of rendering. The camera and overlays in render.js and both backends consume the same procedural scene. Renderer choice changes neither saved measurements nor physical coordinates.

The original scene submitted a mesh for each tick mark. Static tick batches now share the owning frame. Independent moving parts remain separate. The CPU scratch space allows two extra vertices for clipping. Diagnostics observe existing draws, with bounded frame history. Resource counts are limited by the prebuilt equipment inventory. Context replacement retires the previous WebGL context when supported.

Extend navigation and interaction as adapters to shared state. Keep renderer options and illustrative room details separate from equipment transforms, the optical depth pass and the QA models. The original single-file build limits external asset loading.

walk.js supplies an optional eye pose to both backends. Movement integrates bounded time steps on demand. Horizontal travel uses conservative renderer X/Z footprints, transforming the couch back into its local frame. The orbit camera remains available. Presets selected by an exercise still update the underlying orbit view. Navigation never writes to the experiment.

placement.js uses the current rendered camera only for input mapping. The handle edits the selected object in the same experiment state as numeric input. History is bounded and stores local X, Y and yaw only. Reset the tool before replacing an equipment object or entering automated acquisition.

The optional water.fill in centimeters identifies an assembly exercise. The tray tank and quick preset default to a full column. geometry.js computes the surface reference and propagates tank placement to the mounted chamber through updateMount. Independent edits outside the rail release the chamber and cable. dosimetry.js checks the assembly in sample so manual readings, exposures and automatic acquisition share the same rules. vault.js reuses the liquid, carriage, lead and indicator meshes. The optical mask key already includes the equipment state.

level.js defines tilt in tank coordinates, the pivot transform and the water volume calculation. geometry.js applies the transform to the tank and mounted chamber, and intersects the inclined envelope with the horizontal water plane for ODI. The original box remains the fast path for level tanks. The tilted liquid has a fixed 16-triangle capacity. Its positions and normals update only after changes to fill or screw settings. Both renderers consume the same mesh. webgl.js checks the version of dynamic attributes before the optical mask and color passes and updates the existing buffers in place.

detector.js projects the optional water.detector through the equipment and collimator frames. It reads the standard profile and produces separate comparison values. detectorPanel.js displays both channels. main.js saves pairs explicitly and exports the snapshots independently of the automated depth scan. The output multiplier input refDrift lives outside the equipment object so changing it leaves the optical mask valid. Both the 3D marker and the beam’s-eye dot use the same physical point.

qa.js creates a numbered station independently from the other stations and delegates to the existing fault models. The QA panel logs each snapshot without exposing hidden settings until reveal. Changes in a temporary station do not alter the saved vault.

audio.js observes camera pose, changes between displayed machine positions, door and handling events and accepted readings. Eight reusable voices share one gesture-activated audio context. Approximate head, couch, imager and door anchors use renderer coordinates converted to meters. A segment crossing the back pedestal reduces level and filter cutoff. A brief gain envelope decays after each movement update. The context suspends after 1.5 seconds without cues and on mute or page hiding. No sound callback advances a scan or alters a measurement.
