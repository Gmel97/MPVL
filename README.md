# Medical Physics Virtual Lab (MPVL)

Practice setting up a linear accelerator (LINAC), shaping a field, aligning phantoms and moving a chamber through water in an interactive 3D treatment room. The lab runs offline in a desktop browser with WebGL 2 and a CPU fallback. Investigate a room laser mismatch using a ball-bearing phantom. Record synthetic chamber readings and plot a percentage depth dose (PDD) curve. All signals are invented for training. The lab does not calculate clinical dose.

MPVL is a free, community-driven, source-available project. Read the [educational and clinical disclaimer](DISCLAIMER.md) before use. MPVL is independent of equipment manufacturers and commercial simulation providers.

## Community and provenance

We welcome [contributions](CONTRIBUTING.md) and scientific corrections. See the [scientific references](REFERENCES.md), [third-party notices](THIRD_PARTY_NOTICES.md), [initial IP audit](IP_AUDIT.md) and [project license](LICENSE). Run `npm run licenses` to review declared dependency licenses.

## Disclosures

### Background and purpose

My background is a PhD in Physics & Biology in Medicine from the University of California, Los Angeles. I vibe coded MPVL for my own practice while preparing for a residency in therapeutic medical physics. I wanted a way to work through equipment setups and troubleshoot measurements without access to a treatment machine. I’m sharing the lab so anyone interested in medical physics can use it for free for personal study and noncommercial learning.

### Clinical limitations

I do not hold post-residency certification in therapeutic medical physics from the American Board of Radiology (ABR). I don’t have the clinical credentials to fully validate this simulator, and MPVL has not been clinically validated. Use it for learning only. Do not rely on it for patient care, treatment planning, machine calibration or clinical QA decisions.

### Feedback

I welcome feedback from anyone who tries the lab. Please [open a GitHub issue](https://github.com/Gmel97/MPVL/issues) with questions, corrections or ideas for new exercises. If a result looks wrong, include your setup, what you expected and what you observed. Please leave out patient information.

### AI assistance

I used OpenAI Codex to help design exercises, write and revise code, create synthetic training data, run automated and browser tests, and draft documentation. I directed the work and reviewed features during development.

The lab runs locally without an AI service. Its synthetic readings come from fixed formulas and tables documented in [PHYSICS.md](PHYSICS.md). Software tests check the implementation and do not establish clinical validity.

## Launch the lab

1. If you already have the project, open its **MPVL** folder. Otherwise, use **Code → Download ZIP** in the [MPVL repository](https://github.com/Gmel97/MPVL) and extract the ZIP.
2. Open **dist** and double-click **LINAC-Vault.html**. You can also drag the file into a desktop browser. This single file contains the entire lab. No installation, server or API key is required.
3. Look for the LINAC, a solid-water stack and **SAD** and **ODI** readings of **100.0 cm**. Open **Lab guide** for exercises.

Drag to orbit, right-drag to pan and scroll to zoom. For precise changes, type a number and press Enter. **Reset lab** or reloading the page clears the setup.

### Try both modes

**Laboratory** opens with the camera menu, side panel and full set of experiments. **Department** puts you on foot in the same vault, with an entrance maze, staff corridor, equipment store, delivery control room and four workrooms. Follow the line past Storage, turn right at the lounge and walk around the tree in the staff atrium. Physics is on the west side, Planning and Simulation are on the north side and Dosimetry is on the east side. Use **Map → Staff atrium** for a view across the court. Each mode remembers your viewpoint. Choose an activity from the list at the top left.

1. Start with the original solid-water setup and select **Department** at the top.
2. Use WASD or the step buttons to approach the marked pendant, or select **Go to pendant**. Drag to look around. Click **Use pendant** or press **E** when close.
3. Select **Record ODI** at 100.0 cm. Press **−1 cm** five times or enter **−15** for **Couch Z** and press Enter. Record again at 105.0 cm. Did the source-to-axis distance (SAD) change?
4. Press **Esc** to put down the pendant. Open **Notes** to compare readings or download a CSV. Switch to **Laboratory → Couch** to check the same setup, add a reading or open the same notes. Switch back at any time.

**Try changing the stack instead.** Start with five 2 cm slabs and the couch at −10 cm. Leave the couch fixed and use **+** on the pendant. The top rises by 2 cm and the ODI falls from 100.0 to 98.0 cm. Check the plate count in **Notes** after recording. The 100 to 105 cm couch exercise requires the same stack for both readings. You can also set the count in **Laboratory → Equipment** or use **Undo** at the manual assembly station.

**Mouse look.** If you selected **Lock mouse**, a station frees the pointer while you use its controls. Click the close button or press the interaction key again (default **E**) to resume mouse look. After **Esc**, your browser may need a movement key to restore the lock. Press **Esc** while walking to unlock intentionally. Drag mode stays in drag mode.

Entering Department pauses an automated scan. Resume or stop it in Laboratory. During a paused scan or temporary QA station you can look around the vault, but the pendant stays unavailable. Resetting or reloading clears the notebook. Save a CSV first to keep a copy.

**Storage** opens the full equipment rack in every activity. Browsing keeps your current task. Taking a case starts manual setup, except that taking solid water keeps the active pattern exercise. Taking the BB keeps an active manual setup or Winston–Lutz exercise and otherwise selects the BB round trip.

When carrying equipment, look down to see the loaded cart or select **Cart** to inspect its contents and bay numbers. The cart follows you, shifts to the side near obstacles and disappears from view in tight spaces and at stations. Use the rack or couch controls to move items. In Storage or the vault, choose **Cart → Park in this room** to leave the load on a fixed parking spot. Step clear of the spot first. Return to that room and choose **Collect cart** before using it elsewhere.

### Try a physics shift

In **Department**, walk to the board beside the lounge clock or choose **Map → Lounge · Rounds board**. Press **E** or click **Today’s rounds**. Review the six tasks and choose **Start shift** to enable staff visits while staying at the board. Walk to the indicated room or use **Visit**. Return to see which observations are saved and what comes next.

**Studio → Start shift in Physics** takes you to room 04 with automatic staff visits enabled. It works in either mode and keeps existing observations. If you already entered the vault, assisted travel stops at a closed vault door. Open it and choose the shortcut again. The regular **Department** button starts in the vault. You can also reach the office using **Map** and turn visits on or off in **Shift log**.

Open **Department → Shift log** or use **Map → Lounge · Rounds board** and press **E**. The lounge clock points to the earliest round without a saved observation and shows 17:00 once all rounds have entries. Each entry has a room shortcut and an activity. The suggested times are optional. Walk up to Jo, Lea, Eli, Sam or Mira and click **Talk to** for hints. With mouse lock, aim at the person until the interaction key appears on their prompt. On wider screens, a conversation frames the speaker beside the dialogue. Close it to return to your view. The chevron beside the room name collapses the activity panel while you explore.

- In rooms 04–07, try **Room controls** to dim the lights, open a cabinet or close the door. Physics, Planning and Dosimetry also have a working desk drawer. Step clear of the threshold first. From the atrium, approach a closed door to open it. Wait for the door to finish sliding before crossing. Just inside a doorway, face the wall switch and press **E** to change the lighting. Map travel opens workroom doors automatically. The vault door always needs a separate action.
- Colleagues move between nearby work areas on their own. In **03 · Control**, Mira uses the aisle between the console and the counter. Staff wait if you block their path. Step aside to let them pass.
- **Automatic handoffs** trigger a visit when you save the first observation in each of rooms 04–07. Select **Independent staff rounds while exploring** in the Shift log to allow visits between rooms even before saving work. The shift log shows who’s visiting. Guests return on their own. Visits pause at closed doors and while you’re away from the workroom wing.
- Ask a colleague about equipment QA to choose an extra exercise. The clock and skylight follow your saved rounds. Taking a break does not advance them.

| Round | How to save an observation |
| --- | --- |
| 08:00 · Physics office | Investigate the reported laser discrepancy, return the BB and choose **Hand off**. |
| 09:30 · Simulation | Find the widest sphere section and choose **Save section to shift**. |
| 11:00 · Planning | Modify one field, choose **Save comparison to shift** and restore the water field. |
| 13:00 · Dosimetry | Complete the water assignment and choose **Finish review**. |
| 14:30 · Instrument bench | Replay a saved charge at three bias settings, measure the input offset and choose **Save to shift**. |
| 15:30 · Control | Measure the field edges, open **Review** and save the 10 cm profile. |

Open **Shift log** again to add equipment notes and **Download handoff · TXT**. Saving replaces only that round’s previous entry. The log is local to this session. Reset and reload clear it. Use fictional equipment observations only.

### Try the daily investigation

Choose **Department → Shift log** or visit the lounge rounds board. The daily investigation rotates between Lea’s field outlines, Jo’s slit alignment and Eli’s leaf positions. The date comes from your computer when the session starts. **Previous day**, **Today** and **Next day** let you revisit requests. Switching dates keeps saved observations in this session. The six scheduled rounds and their clock stay independent.

1. Start the request. At the vault pendant choose **Prepare pattern** and keep the suggested baseline. Use the steps below to collect all views and **Save to shift**.
2. Return to the pendant. Prepare the same pattern with the suggested hidden fault and set number. Keep the suggested pair for the picket comparison. Repeat the acquisition and save the second composite.
3. Select **Compare runs**, open **Shift log** or talk to the requesting colleague. Enter your own comparison and choose **Hand off**. This saves a local note without grading. Use **Download handoff · TXT** before resetting or reloading to keep the records for all started dates.

Conversations change with the colleague’s location and your saved observations. A visiting colleague can still discuss their own work.

### Add equipment QA to the shift

At the lounge rounds board or in **Shift log**, scroll to **Equipment QA · Optional**. Choose an exercise. These four entries appear in the text handoff and leave the six scheduled rounds unchanged.

1. For **Star shot**, **Picket fence** or **Field coincidence**, use the existing solid water or take it from Storage bay 08. At the vault pendant choose **Prepare pattern**. Enter the stack position, select **Baseline** or **Hidden fault** and choose **Place and align**. Repeat the same exercise and fault set number to reproduce the offset.
2. For field coincidence, turn on the light field and choose **Mark light field** before leaving the vault.
3. Go to **03 · Control**, close the vault door, inspect both simulated views and choose **Confirm room clear**. Select an **Aperture**, then **Enable beam → Start simulated beam**. Repeat separately for each of six star angles, five pickets or the single field outline.
4. **Inspect composite** shows only completed views. Repeating a view replaces it in the composite and keeps the earlier QA log entry. Try changing **Inspect leaf pair** for a picket fence. After the last view, write an observation and choose **Save to shift**. For a hidden fault, **Reveal setting** shows what changed. **Review** opens the log and CSV.
5. For **Output factors**, choose **Set up water scan** at the pendant or use an aligned water setup. At Control, sample the central axis at 5 cm depth for 10, 5, 15 and 20 cm square fields. Use the suggested field button and start each sample separately. The first centered 10 cm sample in the shared survey log is the reference. Choose **Save factors to shift**.

### Investigate a reported laser discrepancy

Use **Department → Work board** or **Map → 04 · Physics office**. Choose **Start investigation**. Take the BB from Storage and confirm placement at the pendant. This replaces the current setup and laser offsets with an exercise. Record at the console, return to the pendant for **BB to iso**, and record again. Compare the signed readings, collect the BB and return it to the rack. Open the notebook or visit the office to hand off your observations. **Try the other setup** repeats the investigation with the other cause. Dialogue is optional. Your note stays in this session.

### Take a phantom to the vault

Choose **Department → BB phantom round trip**. Follow the floor markings on foot or use **Map** and the **Go to** buttons. Assisted travel stops at the closed vault door. Face it and press **E** or click **Open door**, then continue. Step clear of the doorway before closing it.

1. At **02 · Storage**, select **Open rack**, take the ball-bearing phantom from **BB 01** and close the rack. The shelf empties and the Laboratory equipment tray shows that you are carrying it.
2. Return to the vault through the maze. Use the pendant and choose **Place BB on couch**. Confirm replacement of the couch setup. This centers the ball and preserves any existing laser offsets. Turn the room lasers on if needed.
3. With zero laser offsets, lower the couch **1 mm** for a visible example. Put down the pendant and go to **03 · Control**. Use the console to compare the laser cross with the ball. Expect a vertical difference of **+1.0 mm**. Choose **Record laser check**. This geometric exercise keeps the simulated beam off.
4. **QA log** and **Laboratory → QA → Log** share the same readings and CSV. Return to the pendant, collect the BB and put it back on the shelf.

### Capture four Winston–Lutz views

1. Choose **Department → Winston–Lutz · Four views**. Take the BB from Storage and go to the couch pendant. Choose **Prepare Winston–Lutz**. Keep the example offsets of +3, +1 and −2 mm and select **Prepare four views**. This replaces the couch setup, resets angles, sets a 2 × 2 cm field and starts an empty series.
2. Leave the vault and use **03 · Control**. Close the vault door, inspect cameras A and B and select **Confirm room clear**.
3. Choose **0°**, **Enable beam** and **Start simulated beam**. Repeat separately at **90°**, **180°** and **270°**. Only a completed sample adds a row. Look for a maximum projected miss of **3.17 mm**. Open **Review** to download the shared QA log as CSV.
4. Try again with three zero offsets. Expect zero miss in all four views. Preparing a new series preserves earlier QA records. These are geometric projections with no image processing, dose calculation or pass threshold.

### Assemble a water kit by hand

1. Choose **Department → Assemble water kit**. Go to **02 · Storage**. Open the rack with **E** or click its marker. Click the cases or use the **Take** buttons for the water tank, Farmer chamber and chamber cable. The cart count follows you between rooms.
2. Press **Esc** or close the rack. Go to the couch and use **Set up equipment** at the pendant. Place the tank and confirm replacing the solid water. For an existing quick setup, choose **Drain for assembly**.
3. **Fill** the tank, **Mount** the chamber and **Connect** the cable. The rail indicator turns green. **Align** the surface for a 100.0 cm SSD. Try **Tilt** and return both screw rises to 0.0 mm. A tilted tank or disconnected cable prevents a new sample.
4. Try a **Couch index** slot. The amber tabs identify the selected position. The chamber follows the tank along the table. **Align** brings it back onto the beam axis without moving the tank relative to the table.
5. Optional items include the reference detector, ruler, thermometer and barometer. Use **Read** for illustrative temperature and pressure values. Open **Simulated conditions** at the couch to change either input, then take a fresh reading. Changing the fill clears the temperature. **Undo** and **Redo** cover your last 32 equipment actions at the current rack or couch station. Leaving the station clears this history. Neither reading adjusts the synthetic signal. Remove the ruler before sampling.
6. Stay in this activity and follow steps 2–4 below at the outside console. To pack up, return to the couch using **Map**. Disconnect cables, collect the chamber, detach the reference detector, remove any ruler, drain the tank and collect it. Return the cart contents at the rack.

At the couch, expand **Manual placement · Couch coordinates** to change the base X and Y for an unrotated tank, stack or BB. Mounted parts follow the base. Align separately. With a connected chamber, switch **Cable routing** between **Rail clips** and **Outer loop**. Both changes support **Undo** and **Redo**.

**Laboratory → Equipment** shares the cart and couch. Selecting a carried item in the tray places it directly. Removing it there returns it to storage. Laboratory presets remain available for quick experiments.

### Make a simulated water exposure

1. Choose **Department → Water exposure**. Use the pendant and confirm **Set up water scan** to replace the setup with a tank and chamber, or continue with an existing valid water setup. The preset keeps your field and readings.
2. Leave the vault. Go through the maze to **03 · Control** and operate the console **outside** the vault. Close the access door. Select **Electrometer**, set depth to **5 cm** and use **100 MU** with the default field.
3. Inspect **A · Vault** and **B · Couch**. Select **Confirm room clear**. Check the equipment status, then select **Enable beam** and **Start simulated beam**. The signs and console lamp change during the 2.5 s sample.
4. Expect **17.600 nC**. Enable each new point separately. Choose **Signal** for a separate log in arbitrary units. **Review** opens the selected log and CSV.

### Investigate a meter offset

1. Save a charge with the Electrometer in either mode. Use the 17.600 nC example above, then leave the console.
2. Visit **07 · Dosimetry lab** and choose **Instrument bench** or use **Studio → Phantom workstations → Instrument bench**. The bench replays the saved charge without another beam start.
3. Choose Chamber A and Offset example. Enter **20 °C** and **101.325 kPa** and select **Load bench**. If you have read both instruments, their latest observations appear as the initial conditions.
4. Choose **Read** for each input. Expect **0.0300 nC** with the input off. Subtracting this offset from the +200 V and −200 V readings gives +17.6000 and −17.4240 nC. Compare their magnitudes. At +100 V the net reading falls to 17.1600 nC.
5. Select **Readings CSV** to keep the individual values and **Save to shift** for a summary. Set up another run with the same source and a different pressure or chamber. Expand **Compare with saved shift entry** before saving the next summary.

The chamber behavior and voltages are fictional. The [bench model](PHYSICS.md#instrument-bench) applies its own air-density correction. The original water measurements stay unchanged. Replacing the run replaces the bench table. Reset and reload clear both.

### Try the control room interlocks

| Try this in Department | What to look for |
| --- | --- |
| With the door open, select **Call staff inside**, then **Radio check**. | Find the staff member on camera A. Read both sides of the intercom exchange. Closing the door with staff inside blocks confirmation. Open the door and **Request exit**. |
| Select **Test camera loss** during a sample. | View B goes offline and the point is discarded. **Restore camera B**, inspect both views and confirm again. |
| Press **Emergency stop** or **F8** at the console, pendant or couch equipment station. | Release each pressed stop at its original station. Use **Reset emergency stop** at the console. Check the room again before enabling. Switching modes keeps the stop latched. |
| Open the door, select **Stop beam**, leave the console or switch away from the browser mid-sample. | No new reading is saved. An interrupted sample never resumes on its own. Follow the console prompt to start again. |

The views come from the simulated room. The scripted intercom and optional sound cues work offline. Neither uses a webcam, microphone or external service.

### Phantom workstations

Use **Department → Map** and select a room. If the vault door blocks the route, open it and select the destination again. Press **E** at the workstation. **Studio → Phantom workstations** opens the same experiments directly.

In **05 · Simulation room**, move Slice Y to −8 mm. The sphere section grows from 17.9 mm to 24.0 mm. Move the phantom in X and Z to bring the center onto the green cross. Set phantom Y and the slice to zero. The diameter should again be 24 mm. **Offset example** restores the exercise.

In **06 · Planning room**, select A or B and vary the gantry, collimator and jaw edges. The drawing shows an XZ section through a geometric phantom. Gold outlines the current section of the insert. Try changing B’s X2 from 3 to 1 cm and compare the shared region. **Read vault field** imports the actual jaws and leaf banks. **Use in vault** explicitly replaces the vault angles, jaws and leaves, and turns on the light field. Return to **Laboratory → Field** to inspect the result. Choose **Restore water field** before the water exercises. This returns the vault to an open 10 × 10 cm field at zero angles and preserves A and B.

**Try a tilted insert.** Expand **3D geometry**. Set X, Y and Z radii to 6, 4 and 2 cm and rotation to 45°. Move Slice Y to 2 cm. The section area is 28.27 cm². Turn **View** to inspect the divergent jaw outlines. Select A, leaf pair 35 and enter 3 cm for both tips. Watch the sampled area change in the slice. The wireframe shows only jaw boundaries. Changing the viewing angle leaves all results unchanged. **Reset insert** restores the sphere. **Retract leaves** affects the selected field.

### Complete the water assignment

1. Open **Department → Work board → Dosimetry · Water assignment** or visit **07 · Dosimetry lab**. Select **Start in Department**. If prompted, go to Planning and choose **Restore water field**.
2. [Assemble the water kit](#assemble-a-water-kit-by-hand). Also bring the reference detector, thermometer and barometer. Attach and plug in the detector. Use **Read** on both instruments. To change a condition, edit it and read that instrument again.
3. At **03 · Control**, follow the [simulated exposure steps](#make-a-simulated-water-exposure). Use **Electrometer** at 2 cm with 50 MU and at 5 cm with 100 MU. Expect **10.000 nC** and **17.600 nC**. At 5 cm choose **Reference pair** and try a +5% output change. Expect 231.0 moving, 105.0 fixed and 220.0 corrected in arbitrary units.
4. Visit Dosimetry or open **Notebook · Water QA**. Compare the saved observations. Dividing each charge by its MU gives 0.200 and 0.176 nC/MU. The ratio is **88.0%**. Review the plot, export charge readings or open the pair log. Choose **Finish review**.

The assignment uses new manual measurements from the Department console. The graph and exports use the shared session logs. Clearing a log leaves the assignment observations intact. Resetting the lab or reloading clears both.

### Compare the detector channels and field sizes

At the outside console, use **Readout** to choose the experiment. Changing a setting disarms the console. Confirm the room again after opening a report.

- **Reference pair** requires the optional rim detector and its own cable. Attach and plug it in at the couch. Use the default field at 5 cm depth. Set **Output change** to +5%. The moving signal rises to 231.0 a.u. and the fixed reference to 105.0 a.u. The corrected value stays at 220.0 a.u. Disconnecting the reference stops this comparison while leaving the ordinary chamber available.
- **Field survey** uses 5 cm depth, 100 cm SSD, retracted leaves, zero couch and collimator angles and square jaws. Record a 10 × 10 cm center point at X = 0. Select 20 × 20 and record at X = 0, −10.5 and +10.5 cm. Expect 233.20 a.u. at the center and half that at each edge in this invented model. Review the profile and the central output factor of 1.0600.
- The field selector moves the jaws. Changing X translates the couch under the beam. Return to X = 0 and 10 × 10 cm before resuming the ordinary depth scan. **Laboratory → Equipment → Profiles & output factors** shares the field log. Reference pairs also appear under **Reference detector**.

These are fictional equipment exercises. The brief delay, room layout, signs and door logic are educational simplifications. They do not validate shielding, room clearance or clinical operating procedures. Laboratory retains direct sampling and automated scans. Its **Beam path** display is a geometric guide. Simulated beam-on activities use the external Department console.

### Measure field width and penumbra

Use **Shift log → Profile guide** or select **Water exposure**. Keep the existing water setup or use the preset at the pendant. At Control choose **Field survey**, 5 cm depth, 100 cm SSD, zero couch and collimator angles and retracted leaves.

1. Choose **Set 10 × 10 · Next X**. This positions the simulated couch and sets the jaws. Check the position before enabling and starting each sample.
2. Record X = 0 and both signs of 4.9, 5.2 and 5.6 cm. The button skips recorded positions. Clear the survey in Review first if you want an entirely new set.
3. In **Review**, the profile gauge should show 50% edges at −5.25 and +5.25 cm, a width of 10.50 cm and 80–20% penumbras of 0.60 cm on both sides. Save the observation to the shift. Return X to 0 before a depth scan.

The same gauge works on manually recorded profiles under **Laboratory → Equipment → Profiles & output factors**.

### Rendering and performance

WebGL 2 adds surface finishes, highlights on equipment, a sky and city view through the windows, cast shadows and blurred reflections on the floor. These are visual approximations. Toggle **Studio → WebGL surface detail** to compare them at the same resolution. The setting starts on. CPU mode uses simpler shading and also renders the simulated vault camera previews. Both paths share the experiment and readings.

Choose a renderer in the desktop footer. The status beside the menu shows the active renderer. Switching preserves your camera, setup and recorded readings. Reloading returns to **Auto**. On narrow screens the footer is hidden.

| Mode | Behavior |
| --- | --- |
| **Auto** | Requests low-power WebGL 2 with consistent resolution during camera and equipment motion. Start here. |
| **Smooth** | Requests WebGL 2 with multisample antialiasing to soften jagged edges. Look for **WebGL 2 + AA** to confirm it is active. Switch back to Auto if motion feels slower. |
| **CPU only** | Uses the software renderer. It reduces resolution during movement and redraws at full detail after a brief pause. |

Both WebGL modes use the same resolution cap and stop drawing when idle. The browser chooses the graphics device and may supply software WebGL. If WebGL cannot start or loses its context, the lab uses CPU until reload. If a mode switch fails, the previous working renderer remains available. All modes use the same measurement geometry.

### Launch from a terminal

Run the command for your environment from the folder containing `package.json`.

| Environment | Command |
| --- | --- |
| Windows PowerShell | `Start-Process .\dist\LINAC-Vault.html` |
| WSL with Windows integration | `explorer.exe dist` then double-click **LINAC-Vault.html** |
| Linux desktop | `xdg-open dist/LINAC-Vault.html` |
| macOS | `open dist/LINAC-Vault.html` |

If the browser shows source code, check that you opened the downloaded HTML file locally. If the lab looks unstyled or blank, open `dist/LINAC-Vault.html` instead of `src/index.html`. The alternative `dist/index.html` requires the other files in `dist/` alongside it.

## Practice LINAC quality assurance

Open **QA** and choose one of 11 procedures from the menu at the top of the panel. The room laser check uses the current vault. The other ten procedures use temporary setups. Change settings inside QA for those exercises. Leaving QA restores the previous vault.

1. Choose **ODI accuracy** and select **Record** at the default 100 cm surface distance.
2. Choose **Add fault**. The modeled surface stays at 100 cm while the optical distance indicator reads 100.30 cm. Record again.
3. Move the surface to 105 cm. Does the discrepancy change? Open **Log** and compare the three readings.
4. Choose **Reset test** and **Try a hidden error**. Change a control to test your explanation, then select **Reveal**. Records taken before the reveal omit the hidden setting. Record again after revealing to include it.

| Procedure | What to investigate |
| --- | --- |
| Room laser check | Distinguish a couch shift from a laser shift using the ball center. |
| ODI accuracy | Compare the indication and geometric distance at multiple heights. |
| Jaw positions & field size | Shift the negative and positive edges in the same direction and compare widths. |
| Gantry & collimator angles | Set the dial to 359° and try a +2° error on each axis. |
| Couch travel | Reverse the commanded travel and compare the signed error on X, Y and Z. |
| Light & radiation fields | Compare the gold light outline and mint synthetic radiation outline. |
| Star shot | Inspect six collimator slit axes and the fitted center after shifting the 60° slit. |
| MLC picket fence | Compare the selected leaf gap at five positions with a 4 mm reference. |
| Winston–Lutz | Rotate the gantry around an offset ball and compare the four cardinal projections. |
| Output constancy | Distinguish signal drift from a change in chamber depth. |
| Flatness & symmetry | Try curvature and tilt separately. Which one changes opposite points equally? |

**Log → Download CSV** exports one row per metric, grouped by record number. Changing procedures or resetting a test keeps the log. Clearing the log, resetting the lab or reloading the page discards the records. The separate water scan has its own export.

These are simplified training exercises. The plots use ideal geometry and invented signals, with no measured radiation images or clinical pass/fail criteria. See [PHYSICS.md](PHYSICS.md) for conventions and formulas.

## Investigate a room laser mismatch

1. Choose **QA → Set up laser check**. The preset replaces the couch equipment with a ball-bearing (BB) phantom. The white ring, green cross and gold dot in the two projections should coincide. The initial laser-to-ball distance is 0.0 mm.
2. Choose **Couch shift**. Note the signed **Laser − BB** readings, then select **BB to iso** to return the ball to mechanical isocenter.
3. Repeat with **Laser shift**. Compare the distance before and after moving the couch.

| Example | Initial difference X / Y / Z (mm) | Initial distance | After BB to iso |
| --- | --- | --- | --- |
| Couch shift | +3 / −4 / 0 | 5.0 mm | 0.0 mm |
| Laser shift | +3 / −4 / 0 | 5.0 mm | 5.0 mm |

Choose **Try an unknown shift** to diagnose a randomly selected example. Use the projections and **BB to iso** before choosing what moved. Switching tabs ends the question and leaves the setup in place.

For manual exploration, adjust the laser offsets under **QA** in millimeters or move the phantom using **Couch** or **Equipment** in centimeters. **Inspect BB** changes only the camera. Select **Zero laser offsets** when finished. A reminder on other tabs links back to QA while offsets are set. The displacements are teaching examples with no clinical pass/fail threshold.

## Assemble the water phantom

1. Choose **Equipment → Build water setup**. This replaces the equipment on the couch and starts with the gantry overhead. Keep the default 10 × 10 cm field and retracted leaves.
2. Choose **Fill to 30 cm**. The tank holds about 50.4 L in this model. Choose **Mount chamber** and **Connect cable**. The plug appears and the indicator changes from amber to mint.
3. Check **Water SSD** at 105 cm and **Cavity depth** at 5 cm. Choose **Align surface to iso** or set couch Z to −31 cm manually. Water SSD should now read 100 cm. Collapse **Tank setup** for easier access to the meter.
4. Try reducing the water column to 28 cm. The gold marker stays put while depth drops to 3 cm and water SSD rises to 102 cm. Refill the tank to restore the synthetic signal. Try **Disconnect** and observe which controls become unavailable.

The rail follows the tank during placement. Moving the chamber sideways or turning it independently releases the mount and cable. Remounting resets the cavity to 5 cm below the full-tank surface. Reconnect before recording. **Reset scan** returns to the quick preset and keeps both logs.

### Level the tank

1. With the assembly aligned and connected at 5 cm depth, open **Tank setup → Leveling**. Choose **Add tilt**. The two screw pairs now have height differences of +2.4 mm and −1.8 mm.
2. Choose **Inspect vial** to look down at the bubble. It moves toward the high side. The water stays horizontal while the rail leans. The chamber moves about **1.88 mm** off axis, even though the displayed SSD still rounds to 100.0 cm.
3. Adjust **X screw pair** and **Y screw pair** until the bubble is centered and the status reads **Level**. You can also choose **Auto level**. Return to **Tank view** and check that the 220.0 a.u. signal has returned.

The screw pairs use the tank’s own axes. Each input is a height difference over 40 cm. Leveling preserves the water volume, cable connection and saved readings. Centering the bubble corrects tilt. If you also shifted the couch, check the axis offset and align the surface again. Inspecting the vial or tank switches from Walk to the orbit camera.

### Compare the moving chamber with a fixed detector

1. Start with the assembled, level tank at 100 cm water SSD and 5 cm cavity depth. Collapse **Tank setup**. Open **Reference detector**, choose **Mount detector**, then **Connect cable**.
2. Choose **Inspect detector**. The violet point marks the reference above the water. The gold point marks the moving chamber. Watch the violet dot in the beam’s-eye view as you change **Reference X** to −6 cm. The reference is now outside the field and **Save pair** is disabled.
3. Choose **Reset position** and set **Output change** to +5%. The synthetic moving and fixed readings rise to 231.00 and 105.00 a.u. The corrected signal is 231 × 100 ÷ 105 = **220.00 a.u.** Choose **Save pair**.
4. Change **Cavity depth** to 10 cm. The moving reading falls to 178.50 a.u. while the fixed reference stays at 105.00 a.u. Save another pair. Open **Pairs** to compare the two snapshots or download their CSV.

The comparison has its own output setting and log. Ordinary scans, PDD plots and electrometer exposures keep their usual values. Only **Save pair** adds a comparison row. Removing the detector or resetting the scan keeps saved pairs. You can still reach them from **Equipment → Reference pairs** after leaving the assembly exercise. **Clear pairs**, **Reset lab** and page reload discard them.

## Try a water scan

1. Open **Equipment → Set up water scan**. This replaces the couch equipment, sets gantry to 0° and puts the water surface at isocenter. The gold dot marks the chamber cavity center.
2. Change **Cavity depth** from 5 to 15 cm. Watch the chamber move down while the tank stays still. **Water SSD** (source-to-water-surface distance) should stay at 100 cm and **Central axis offset** at 0 cm.
3. In **Couch**, set **Vertical · Z** to −36 cm. Return to **Equipment**. Water SSD should now be 105 cm and depth should still be 15 cm.
4. Add the **Ruler**. The optical distance indicator (ODI) now reads 104.7 cm because the beam encounters the ruler first. Water SSD remains 105 cm. **Reset scan** restores the starting tank and chamber.

For manual setup, select **Water phantom**, add **Farmer chamber** and choose **Move cavity to 5 cm depth**. The depth control moves only the chamber vertically. Water SSD is available when the gantry is overhead and the central axis intersects the water surface.

## Record a synthetic depth curve

1. Start with **Reset lab → Equipment → Set up water scan**. Keep the default 10 × 10 cm jaws and fully retracted leaves. At 5 cm depth the **Synthetic signal** should read **220.0 a.u.** (arbitrary units). Choose **Record point**.
2. Enter **2** for **Cavity depth**, press Enter and record the peak of **250.0 a.u.** The chart switches to PDD. The 5 cm point is now **88%** because 100 × 220 / 250 = 88.
3. Record points at 0, 1, 10, 20 and 30 cm. The gold line tracks your depth. The curve connects only your recorded points, sorted by depth. Try adding more points around the peak.
4. Choose **Review** for the plot, table, point deletion and CSV download. Delete the 2 cm point to return to raw units. The CSV leaves PDD blank until you record that reference again.

If recording pauses, follow the message below the meter. Moving off axis or changing the field leaves recorded points intact. **Reset scan** restores the tank and chamber while keeping the field and readings. **Clear readings** in Review leaves the setup intact. **Reset lab** and page reload clear both.

## Try the virtual electrometer

1. Choose **Equipment → Set up water scan → Electrometer**. Keep the default field, 5 cm depth and 100 monitor units (MU). Choose **Expose & log**. The display should hold **17.600 nC** (nanocoulombs).
2. Change **Monitor units** to 50 and expose again. Charge halves to **8.800 nC**. Both readings give **0.176 nC/MU**.
3. Move to 2 cm. The display still identifies the last exposure at 5 cm. Expose at 50 MU to record **10.000 nC** at the peak. Open **Review**. Both 5 cm exposures give **88% PDD** because the lab compares charge per MU.
4. Use **Download CSV** to save each exposure in acquisition order. **Zero display** clears only the held reading. Each new exposure starts at zero. Signal and Electrometer have separate logs, so clearing one preserves the other.

The [ideal chamber response](PHYSICS.md#virtual-electrometer) is invented for training. The 1–500 MU range is an exercise setting. No machine or detector calibration is supplied.

## Run an automated water scan

1. Choose **Equipment → Set up water scan**. Select **Signal** or **Electrometer**. For an isolated curve, clear any earlier readings in that mode using **Review → Clear readings**.
2. Open **Auto scan**. The default **Start** of 0 cm, **End** of 30 cm and **Step** of 1 cm give 31 positions. In Electrometer mode, 50 MU per exposure gives 1,550 simulated MU for this run.
3. Choose **Start scan**. Watch the gold marker move down the tank and the curve grow. Once the scan records 2 cm, the plot switches to PDD. At 10 cm you should see **68%**.
4. **Pause** holds the chamber in place. **Resume** measures the next depth. **Stop** ends the run and keeps the readings. Choose **Review → Download CSV** to export the active mode’s log.

Try **Start** 5, **End** 0 and **Step** 2 for a reverse scan. The chamber visits 5, 3, 1 and 0 cm. The last step shortens to hit the endpoint. This sequence skips 2 cm, so a fresh log stays in raw units until you record the reference. Signal keeps one point per depth. Electrometer appends every exposure, including repeats.

Opening a dialog, collapsing Auto scan or hiding the browser tab pauses acquisition. Switching lab tabs, resetting the scan or changing the setup ends it. **Reset lab** clears both logs and restores the default scan settings.

## Explore the vault

1. Reset the lab. Open **Couch → Inspect isocenter**. The 10 cm solid-water stack starts with its surface at isocenter.
2. Set **Vertical · Z** to −15 cm. ODI should read 105 cm while the source-to-axis distance (SAD) remains 100 cm.
3. Select **Align with isocenter** to restore the reference position.
4. In **Field**, choose **Head cutaway**, then **Circle**. Click the beam’s-eye inset and drag one bank. Compare the leaf tips, jaw limits and projected light field.

## Build and test after editing

Only developers need [Node.js](https://nodejs.org/) 24 and npm. Install them in the environment where you will build. On Windows, use either PowerShell with Windows Node.js or a WSL shell with Linux Node.js. Run these commands in the project folder.

```sh
node --version
npm --version
npm ci
npm test
```

`npm ci` downloads the locked dependencies. Repeat it after dependency changes or when switching between Windows and WSL. `npm test` rebuilds both editions and runs the tests. To rebuild alone, run `npm run build`. Reopen or reload the generated HTML to see changes.

Edit `src/` and keep the rebuilt files in `dist/` with your changes so the next checkout can launch offline. If `dist/` is missing, the build recreates it. See [PHYSICS.md](PHYSICS.md) for model conventions and [ROADMAP.md](ROADMAP.md) for project status.

## Geometry sources

- [Varian Designers’ Desk Reference](https://building-files.com/bf-projects/NH%20-%20File%20Share/LX%20Replacement/Design%20RFP/3.%20Varian%20DDR.pdf) informed the C-arm layout and 129.5 cm isocenter height.
- [Combined kV/MV imaging geometry](https://pmc.ncbi.nlm.nih.gov/articles/PMC9559520/) informed the 100 cm SAD and nominal deployed 150 cm source-to-imager distance.
- [Millennium 120 MLC geometry](https://pmc.ncbi.nlm.nih.gov/articles/PMC5651554/) informed the 40 inner 5 mm and 20 outer 10 mm leaf pairs at isocenter.

## Model
- src/geometry.js contains the state, coordinate frames, leaf strip clipping and ray–box ODI calculation. Distances are cm. Angles are degrees. The fixed room basis X lateral, Y toward gantry, Z up maps to Three.js (X, Z, −Y). Gantry angle increases clockwise from the foot. Collimator coordinates are seen looking along the ray. Positive couch yaw is counterclockwise viewed from above.
- src/vault.js builds the display meshes and kinematic groups. Positions of drawing primitives are illustrative. Markers and alignments derive from geometry.js. The jaws and MLC use projected edge coordinates at the isocenter plane, scaled to representative midplanes for the cutaway.
- src/render.js manages the camera, overlays and CPU rasterizer. src/webgl.js draws the same vault on WebGL 2. Both cache the light-field depth mask until the source frame or setup changes. The visible divergence guide ends in a plane normal to the beam at the central-axis entry distance, or at a display limit. Only the surface lighting follows actual object contours.
- src/main.js handles views, equipment selection, independent setup offsets, numeric input and the leaf editor. The current state is in memory. The laser comparison uses physical coordinates from src/geometry.js. The front and overhead projections in src/laserPlot.js are independent of camera perspective.

## Limits
Generic educational model. No clinical operation, collision prevention, image acquisition, QA tolerances, dose calculation, manufacturer-specific constraints, scatter or attenuation. Optical distance is geometric, with rectangular setup envelopes. Surfaces can overlap. Only one primary phantom is active, plus a chamber and ruler. See the in-app guide for sources and example setups.

## License

Required Notice: Copyright 2026 Gabriel Melendez-Corres (MPVL)

MPVL is available under the [PolyForm Noncommercial License 1.0.0](LICENSE). You can use, modify and share the lab for noncommercial purposes. When sharing copies, include the license text or [official license URL](https://polyformproject.org/licenses/noncommercial/1.0.0) and the required notice above. For uses outside the license, please request permission first.

Three.js, Lucide, Feather and Inter retain their respective licenses. The build includes the license files in `dist/` and embeds the terms in the standalone HTML.

## Explore the room

Open **Studio** to adjust the graphics budget, change room illumination, slide the door or show rendering diagnostics. The standard budget preserves the original WebGL resolution policy. Low reduces the pixel cap on large screens. See [performance notes](PERFORMANCE.md) for interpretation and hardware limitations.

Choose **Walk** in Laboratory for first-person inspection with the side panel still available. Use WASD or the step buttons to move, drag or use the arrow keys to look and press C to crouch. Optional **Lock mouse** captures the pointer until Escape. **Exit walk** returns to the laboratory camera. Walking uses one speed of 2.7 m/s at full input. Studio offers a ZQSD layout, eye height and field of view. Under **Movement → Custom**, choose six distinct letters or digits for movement, crouch and interaction. The footer and station markers follow the last valid layout. Arrow keys still turn the camera. Reload to restore defaults. Department uses the same movement controls.

In **Equipment**, select an item and choose **Position in vault**. Drag the mint handle or focus it and press arrow keys. Shift gives whole-centimeter snapping. **Turn 90°**, **Center**, **Undo** and **Redo** act on the selected item. Use the numeric controls for height or arbitrary angles. When looking along the placement plane, tilt the view or use keys. Finish positioning before changing the setup.

### Use a USB controller

Connect a PS4 controller, focus the lab in your browser and choose **Studio → Controller · USB gamepad → Enable controller**. Press and release a controller button. Look for **Connected**. Select **Test inputs only** to check both sticks and the button labels, then press **○** to end the test. Close Studio and enter Department.

| Control | Action |
| --- | --- |
| Left / right stick | Move / look. In a panel the right stick scrolls. |
| × / ○ | Interact or activate the highlighted button / back |
| □ / △ | Crouch or stand / map |
| L1 / R1 | Shift log / approach a station |
| Options | Toggle Studio |
| D-pad up / down | Highlight the previous or next control |
| D-pad left / right | Change a selected value or list option |

Leave **Stick axes** on **Auto** first. If the right stick reads incorrectly, try **Standard** or **Split triggers**. Raise **Dead zone** for drift. **Look speed** changes turning only. Use a keyboard for notes. If the controller stays on **Waiting**, refocus the lab and press another button. Try the local server in [Launch from a terminal](#launch-from-a-terminal) if the browser blocks access from a file.

## Repeat a troubleshooting exercise

Open **QA → Repeatable QA practice**. Enter a whole set number from 1 to 999999, then choose **Start practice**. Each of the ten temporary stations starts with one hidden equipment fault. Vary the setup, record observations, then reveal and record again. **Retry** restores the original station. **Next** advances after reveal. **End set** restores your vault. Share the set number and version to repeat the sequence. Existing room laser examples remain separate.

## Spatial sound

Sound starts enabled on each page load. Click in the lab or press a key once to let the browser start audio. To check the output, open **Studio → Spatial sound**. Compare **Speaker test** with **Test at isocenter** to check distance attenuation. Both use the Instruments slider. Adjust equipment and instrument levels separately. Connect a cable, fill the tank, try the intercom or start a simulated exposure at the console. Short cues and captions follow the equipment state. A closed vault door muffles sounds from the other side. Each room has a different short reflection.

**Movement & doors** adjusts footsteps, rolling wheels, the parking brake, doors, cabinets, drawers and switches. Footsteps follow distance walked. Try walking with a loaded cart and then parking it. Nearby staff footsteps come from their positions in the room. Set this slider to zero to keep instrument cues without movement sounds.

**Ventilation** adds a quiet filtered room sound. It defaults to zero so audio can suspend between actions. Uncheck **Enable sound** for master mute. All sounds and beam indicators are fictional teaching cues.
