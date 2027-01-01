# Physics and geometry conventions

This document describes the initial implementation in src/geometry.js, src/vault.js and src/render.js. It is a generic teaching model. It has no clinical calibration or manufacturer-specific safety constraints.

## Fixed room and moving frames

Distances are in centimeters. Angles are entered in degrees and converted to radians for transforms. Mechanical isocenter is the fixed room origin. At zero couch angle, stand at the foot of the couch facing the gantry.

| Room direction | Positive direction | Three.js direction |
| --- | --- | --- |
| X | Right | +x |
| Y | Toward the gantry | −z |
| Z | Up | +y |

A room point (X, Y, Z) maps to renderer coordinates (X, Z, −Y). These are simulator conventions. Explicitly map any future vendor, IEC or DICOM coordinate system before importing values.

- **Gantry.** At 0° the MV source is overhead. At 90° it lies on room +X. The room source position is S = (100 sin g, 0, 100 cos g). The central ray runs from S through the origin along −S/100.
- **Collimator.** Positive rotation is clockwise looking from the MV source toward isocenter. It rotates the aperture around the beam axis while leaving the source fixed. The independent imaging assemblies follow the gantry.
- **Couch.** Positive yaw is counterclockwise from above. Local translations are applied before yaw about the fixed vertical axis. Couch Z is the tabletop elevation relative to isocenter.
- **Equipment.** Apply the object’s own yaw and local offsets within the tabletop frame, then apply the couch transform. The reference height is measured from the equipment base. The automatic alignment command changes couch translations and preserves yaw.

In renderer coordinates with column vectors, the gantry rotation is Rz(−g). The beam transform is Rz(−g) Ry(−c). The couch transform is Ry(yaw) T(x, z, −y). The rightmost operation acts first.

## Reference planes and field shaping

The nominal SAD is 100 cm. The floor is 129.5 cm below isocenter. The deployed MV and kV arrangements use a nominal source-to-imager distance of 150 cm along perpendicular axes. Detector surfaces and housings are schematic.

The four jaw values and both banks of leaf tips are signed positions projected to the plane through isocenter perpendicular to the central axis. The jaw readout is (X2 − X1) by (Y2 − Y1). Leaves may reduce or completely close this opening without altering those dimensions.

The 60 pairs cover 40 cm along leaf-bank Y. The central 40 pairs are 0.5 cm wide. Each outer group has ten 1 cm pairs. The UI numbers pairs 1–60 in order of increasing Y. The state uses indices 0–59. For a strip spanning [a,b] with opposing tips A and B, the open rectangle is

- X from max(X1,A) to min(X2,B)
- Y from max(Y1,a) to min(Y2,b)

Discard intervals of zero or negative width. The cutaway uses illustrative device midplanes. Use the projected aperture for calculations.

For a parallel plane a distance d from the source, similar triangles give **width(d) = width at isocenter × d / SAD**. A 10 cm opening therefore spans 10.5 cm at 105 cm. On an oblique surface, intersect individual rays with the surface. A single scale factor does not describe its footprint.

## Setup references and optical distance

| Item | Modeled reference | Height above base |
| --- | --- | ---: |
| Solid water | Top center of 1–10 plates, each 2 cm thick | 2 cm × count, initially 10 cm |
| Water phantom | Surface above the inner floor center, or floor center when empty | 1 cm + fill when level |
| Ball-bearing phantom | Ball center | 5 cm |
| Farmer-type chamber | Nominal cavity center | 0.4 cm |
| Ruler | Top center | 0.3 cm |

The chamber reference is geometric. No effective point of measurement correction is applied. The water tank rim sits above the modeled water surface.

The optical distance indicator (ODI) uses a central ray intersecting idealized rectangular envelopes of the tabletop and placed items. The nearest hit supplies the reported distance. A miss displays a dash. At oblique angles the ray may meet a side wall, another object or the couch first. Always identify the surface before calling this value SSD.

Both the couch pendant and Laboratory use this same ray. The pendant itself is outside the intersection model. At gantry 0° with the initial 10 cm stack, its upper surface is at Z = couch Z + 10 cm. Lowering couch Z from −10 to −15 cm moves that surface from 0 to −5 cm, so ODI increases from 100 to 105 cm while SAD remains 100 cm. Progress uses the two recorded solid-water observations in order. The notebook captures geometric distances before display rounding and excludes temporary QA instrument offsets.

The light field projects the aperture onto visible geometry. The divergence guide uses a plane at the central-axis entry distance, subject to a display limit. Neither overlay represents absorbed dose, attenuation, scatter, leakage or penumbra.

## Room laser check

The simulator models three orthogonal planes at room X = Lx, Y = Ly and Z = Lz. The intersection **L** is fixed in room coordinates. The QA controls translate the planes independently in 0.1 mm steps over ±5 mm. These are illustrative control ranges. The model excludes laser tilt, line width calibration, independent emitters, mechanical sag and radiation isocenter measurements.

The ball center **B** is the transformed phantom reference 5 cm above its base. Both points are expressed relative to the fixed mechanical isocenter. For a renderer point (x, y, z) in cm the QA panel reports (10x, −10z, 10y) in room mm. The vector from the ball to the lasers is **L − B**. Its length is √(ΔX² + ΔY² + ΔZ²). The calculation uses unrounded coordinates. Display values are rounded to 0.1 mm.

The front view shows X and Z. The overhead view shows X and Y. Both share a scale that expands for large displacements. In perspective the dark disk shows the internal ball and the green traces lie on visible surfaces. Perspective can separate their apparent centers even at perfect alignment. The numerical check and projections use the model coordinates directly.

The two examples start with identical differences. One translates the couch by (−3, +4, 0) mm at zero yaw. The other translates the lasers by (+3, −4, 0) mm. **BB to iso** changes couch translations only. A residual therefore exposes any remaining laser displacement. Conversely, moving the ball to a shifted laser intersection can give zero separation while both points remain away from isocenter. The simulator supplies an ideal independent mechanical reference for this exercise. No clinical tolerance or calibration procedure is implied.

## QA practice setups

The [AAPM Medical Physics Practice Guideline 8.b](https://pmc.ncbi.nlm.nih.gov/articles/PMC10647991/) provides background on LINAC performance tests. All exercise settings, fault magnitudes, sampling patterns and displays here are illustrative choices. They do not prescribe clinical test frequencies, thresholds or equipment adjustments. The code in [src/qa.js](src/qa.js) generates a separate setup per exercise. Each reading is deterministic for a given set of inputs.

### Position and field checks

- **ODI.** The tabletop moves a 10 cm stack under a vertical beam. The geometric reference is first entry into the stack. Only the simulated indicator adds the selected bias, converted from mm to cm.
- **Jaws.** Each nominal edge is ± half the requested width. A positive bias moves the selected edge toward positive local X or Y. Measured opening = positive edge − negative edge. All dimensions refer to the isocenter plane. The MLC is retracted.
- **Angles.** The model applies an error to the selected dial position. The comparison uses source orientation for gantry angle and the transformed aperture X axis in the gantry frame for collimator angle. The difference wraps to [−180°, 180°). Both are ideal geometric references with no gravity or encoder noise.
- **Couch.** Start with the ball at room zero and no yaw. Actual travel = commanded travel × (1 + scale error / 100). The check subtracts the command from the transformed ball displacement and reports mm.
- **Field coincidence.** The light outline follows the jaws. A synthetic radiation square has the same size and an independent in-plane translation. The center separation is √(ΔX² + ΔY²). No penumbra or detector response is modeled.

### Composite and projection checks

- **Star shot.** A geometric proxy for collimator-axis stability at fixed gantry. The diagram combines six ideal slit centerlines at 30° intervals, with a perpendicular displacement on the 60° slit only. The vault shows the selected exposure. For each normal n = (cos c, −sin c) and offset b in mm, the line satisfies n · p = b. The least-squares center is p = (2/6) Σ b n because the normals are uniformly spaced over half a turn. The reported miss is max |n · p − b| at this fit. This is a least-squares residual, distinct from a minimum enclosing circle radius or a full 3D isocenter measurement.
- **Picket fence.** Five ideal apertures have centers at −80, −40, 0, 40 and 80 mm. Each has a nominal 4 mm gap. One selected pair receives the same shift of its bank A tip in all five exposures. The vault shows one picket and the composite diagram stacks all 60 pairs in increasing Y. The enlarged strip compares gap widths. Gap = B − A. Center error = (A + B)/2 − nominal center. No leaf transmission or EPID pixels are simulated.
- **Winston–Lutz.** Only the ball position varies relative to a perfect axis and a centered 2 cm square field. Transform its center into the beam frame, giving renderer coordinates (x, y, z) in cm. The projected displacement at isocenter in mm is (U, V) = 10 × (x, −z) × SAD / (SAD − y). The distance is √(U² + V²). The circle indicates the ball schematically. The reported maximum uses gantry 0°, 90°, 180° and 270° only, independent of the current view. There is no image segmentation, gantry sag or 3D reconstruction.

### Signal checks

- **Output constancy.** The fixed comparison is the synthetic 5 cm reading of 220 a.u. in the water scan below. Multiply the current depth signal by (1 + drift / 100). The reported change is 100 × (result / 220 − 1). Changing depth can mimic an output change. Restore the reference depth to isolate drift.
- **Flatness and symmetry.** An invented lateral profile P(t) = 100 + curvature × t² + tilt × t uses position t in units of field half-width. The diagram samples 81 locations from −0.8 to +0.8. Flatness = 100 × (max P − min P) / (max P + min P). Symmetry difference = 100 × max |P(t) − P(−t)| / P(0). These conventions apply only to this exercise. The profile scales with field width and is independent of the depth curve.

## Water scan geometry

The inner floor is 1 cm above the base. The level tank has a 41 × 41 cm inner footprint and a water column F from 0 to 30 cm. The quick preset and tray tank use F = 30 cm. The assembly exercise displays 41 × 41 × F / 1000 liters, ignoring displacement by the instruments. Filling and draining change the surface height without moving the cavity. With an empty tank, the floor remains available for positioning and ODI. Water SSD and depth are undefined. The idealized ODI envelope excludes the scanning rail and cable.

The mount initially places the cavity center 26 cm above the tank base. The vertical carriage can travel from 1 to 31 cm above the base. The depth control limits the nominal cavity center to the current water column. The endpoints represent point locations. The chamber body can intersect the surface or tank floor. The gold dot and dashed vertical guide are visible through the opaque tank for inspection.

- Vertical depth = water surface room Z − cavity center room Z. Changing depth adjusts only the chamber base height. Depth is unavailable outside the rotated water footprint. Above and below the volume the panel reports the gap.
- For gantry 0° or 360°, the central ray follows room X = Y = 0. Water SSD = 100 cm − water surface room Z when this ray intersects the inner square. The chamber offset from the axis is √(X² + Y²) at the cavity center. On axis, source-to-cavity distance equals water SSD plus depth.
- At other gantry angles the panel keeps vertical depth and suppresses the scan SSD and offset. It does not model an oblique scan. ODI still uses the first intersected envelope, including the 42 cm outer tank width.

### Tank leveling

The assembly starts level. The two controls are signed height differences across opposite supports spaced 400 mm apart along the tank axes. Each pair moves symmetrically about the center. The pivot is the inner floor center. A positive difference raises the positive end and moves the bubble toward that end. The bubble travel is illustrative. The supports, vial, rail and cable are outside the ODI model.

For differences X and Y in millimeters, let a = X / 400, b = Y / 400 and c = √(1 − a² − b²). Room up has components (a, c, −b) in local renderer coordinates. The angle from vertical is arccos(c). The mounted chamber follows the tilted rail. At distance L above the pivot along the rail, its lateral displacement from the pivot is L × √(a² + b²). At the starting depth L = 25 cm. The +2.4 and −1.8 mm example gives 0.430° and 1.875 mm of displacement. The panel reports distance from the beam axis, which also depends on positioning.

The fill setting F always specifies volume through the equivalent level depth. The free surface stays horizontal. When all corners are wet its vertical height H above the pivot is c × F. At a tank location (x, y) in centimeters, the local water thickness along the tank normal is max(0, (H − a × x − b × y) / c). For partial floor coverage, [level.js](src/level.js) clips the wet footprint, integrates this linear thickness over triangles and finds H by bisection to preserve volume. The ±3 mm adjustment range keeps the modeled full surface below the rim. Water SSD is unavailable where the central ray meets dry floor. The model assumes static equilibrium with no sloshing or meniscus.

Both screw differences must be zero to use the vertical depth control or acquire readings. This exact constraint keeps the synthetic profile within its original geometry. It is a simulator convention with no clinical tolerance implied.

## Synthetic chamber exercise

The [IAEA training slides on depth dose](https://gnssn.iaea.org/main/FNRBA/Activity%20Documents%20%20Public/Regional%20Training%20Course%20on%20Authorization%20and%20Inspection%20of%20Radiotherapy%20Facilities%20with%20Linear%20Accelerators/Day%202%20Regulation%20and%20Licensing%20Linear%20Accelerators.pdf#page=30) illustrate buildup and falloff of central-axis PDD curves. All numbers in this exercise are invented for MPVL. They have no assigned energy, machine, detector calibration or measured provenance.

[The training profile](src/dosimetry.js) uses linear interpolation between the following points. The model assumes an ideal point detector whose signal is exactly proportional to the illustrative relative dose. It ignores noise, chamber geometry, corrections and changes in scatter conditions. The surface and floor are mathematical endpoints.

| Depth (cm) | 0 | 0.5 | 1 | 1.5 | 2 | 3 | 5 | 10 | 15 | 20 | 25 | 30 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Signal (a.u.) | 50 | 175 | 225 | 245 | 250 | 244 | 220 | 170 | 130 | 100 | 77 | 59 |

Recording requires a full, level tank and, in the assembly exercise, a mounted chamber with a connected cable. The cable is a binary connection with no electrical model. The profile also requires an overhead beam, a cavity center in the water on the central axis, 100 cm water SSD, centered 10 × 10 cm jaws, fully retracted leaves and no ruler. Other configurations have no profile. Unmodeled variables such as chamber yaw have no effect on the signal.

Each depth on the 0.1 cm grid has one repeatable value. The model peak is at 2 cm. After recording that reference, **synthetic PDD(d) = 100 × signal(d) / signal(2 cm)**. For example, the 10 cm reading gives 100 × 170 / 250 = 68%. Using the largest available sample without the reference could incorrectly mark a deeper point as 100%. Lines between recorded points are visual guides only.

### Fixed reference detector

The optional left-rim arm places a synthetic point detector at tank coordinates (X, Y, 35 cm), initially (−3, 2, 35) cm. A full, level tank puts this point 4 cm above the water. It follows tank movement, yaw and tilt independently of chamber depth. The point marker stays visible through the apparatus as an inspection aid. Like the scanning hardware, the reference assembly is excluded from the idealized ODI envelopes.

[detector.js](src/detector.js) transforms the point into the collimator frame. For renderer coordinates (x, y, z) there, the projected point at isocenter is (x, −z) × 100 / (100 − y). The nominal projection is (−3.125, 2.0833) cm. A connected overhead reference responds if the point lies inside both the jaws and the open leaf pair. Leaf rows include their lower edge and exclude their upper edge. The calculation ignores the light switch, displayed marker size, attenuation, shadowing, field gradients and penumbra.

The output change p is an invented common multiplier k = 1 + p / 100, adjustable from −10% to +10%. The fixed response R = 100 × k a.u. is uniform in the opening. The moving response M = S(d) × k uses the existing synthetic depth signal under its usual setup constraints. Either channel can show its own valid reading independently. A pair requires both. The corrected value M × 100 / R recovers S(d) exactly in this ideal model. This exercise uses a separate log and leaves the existing 2 cm PDD normalization and charge readings unchanged.

## Virtual electrometer

The electrometer uses the same fixed setup and synthetic profile as Signal mode. Let S(d) be the table value interpolated at depth d. For this exercise MPVL defines an ideal point chamber with peak response **R = 0.200 nC/MU**. This invented scale gives a convenient 20 nC at 100 monitor units (MU) at the 2 cm peak. It has no connection to a measured beam output, a Farmer chamber calibration or absorbed dose in Gy.

Each **Expose & log** starts from zero and simulates instantaneous delivery of the selected whole number M of monitor units (1–500). The ideal integrator collects a positive charge magnitude with unity gain, complete collection and no leakage, saturation, noise, polarity, dose-rate or environmental effects. There is no delivery timer or cumulative charge across exposures.

- **Charge** Q(d, M) = M × R × S(d) / S(2 cm), in nC.
- **Response** r(d) = Q(d, M) / M, in nC/MU. At 5 cm and 50 MU this is 8.8 / 50 = 0.176 nC/MU.
- **Synthetic PDD** = 100 × r(d) / r(2 cm). The reference comes from the first remaining exposure at 2 cm. At 5 cm this gives 100 × 0.176 / 0.200 = 88%, even when the reference used different MU.

The display holds the original charge, depth and MU until the next exposure, zeroing, deletion of the held entry or clearing the log. Charge is displayed to 0.001 nC. The calculation uses unrounded values. CSV retains six decimal places for charge and response. The plot shows one point per depth since repeats share the same ideal response. Removing the last peak restores the nC/MU plot and leaves PDD blank in the export.

## Automated depth sampling

[Auto scan](src/depthScan.js) visits the requested depths using the same chamber positioning, geometry checks, signal and exposure functions as manual acquisition. The start and end are distinct values in 0–30 cm. The positive step is 0.1–30 cm. All three use the 0.1 cm grid. Positions are computed in integer millimeters, in the direction from start to end. Both endpoints are included exactly once. A shorter final interval reaches the requested end without overshoot. The most detailed scan has 301 positions.

The first measurement is immediate. Subsequent steps use a 350 ms browser timer for visualization. The delay is independent of MU and represents neither a physical tank drive speed nor an exposure duration. Only sampled positions contribute readings. No extra reference point is inserted. A previously recorded 2 cm point in the same mode still enables PDD.

The active mode, MU and settings stay fixed during acquisition. Progress counts positions visited in this run, including previously recorded signal depths. In Electrometer each position adds a separate exposure, so the run total is the number of completed positions times MU per exposure. The curve combines all retained depths in the selected mode. Neither stopping nor completing the run changes earlier measurements.

## Regression examples

Start each check from reset unless specified otherwise.

| Change | Expected result |
| --- | --- |
| Leave couch Z at −10 cm | Solid-water surface at room Z = 0, ODI 100 cm |
| Lower couch Z to −15 cm | Surface at −5 cm, ODI 105 cm, SAD still 100 cm |
| Rotate only the collimator with an asymmetric field | Aperture rotates, source and room isocenter stay fixed |
| Set gantry to 90° and couch Z to −5 cm | Central ray enters the side of the 30 cm stack at 85 cm |
| Advance bank A of pair 31 to X = 0 in the default field | Geometric open area falls from 100 to 97.5 cm² |

With **Set up water scan**, changing depth from 5 to 15 cm moves the center from room Z = −5 to −15 cm at 100 cm water SSD. Lowering couch Z from −31 to −36 cm increases water SSD to 105 cm at unchanged depth.

## Public references

- [Varian Designers’ Desk Reference, TrueBeam/VitalBeam edition](https://building-files.com/bf-projects/NH%20-%20File%20Share/LX%20Replacement/Design%20RFP/3.%20Varian%20DDR.pdf) informed the room layout and nominal isocenter height.
- [Combined kV/MV CBCT imaging study, section 2.A](https://pmc.ncbi.nlm.nih.gov/articles/PMC9559520/) describes the 100 cm SAD and 150 cm imaging arrangement used as a reference.
- [Millennium 120 MLC study, background](https://pmc.ncbi.nlm.nih.gov/articles/PMC5651554/) describes the projected leaf widths and field extent.

These sources inform selected design parameters. The simulator does not reproduce every mechanical dimension or operating constraint of a commercial system.

## Immersive display

The viewer position, room lights, door and rendering budgets do not enter physical calculations. Walk bounds are approximate horizontal clearances. They ignore height and cannot assess machine safety.

The Department control console uses the same laser-minus-ball vector, synthetic water profile and ideal electrometer as Laboratory. The room lasers and optical distance indicator require no simulated radiation. In Department, each synthetic water sample requires the outside console, a closed door, both simulated views, a manual room confirmation, a valid setup and a separate enable. A scripted staff presence, camera loss or latched stop blocks acquisition. These software conditions affect whether a point is saved. They never change its value. The 2.5 s interval is a fixed interface delay independent of MU, frame rate and depth. Only completion commits a point. Interruption discards the pending point without estimating a partial reading. Closing the door cannot restart it. Laboratory retains direct acquisition and separate automated sampling.

The maze and sightlines are fictional. Wall and door dimensions are display geometry. There is no radiation transport, shielding verification, occupancy sensing, hardware interlock or clinical room-clearance model.

The positioning handle unprojects a pointer ray to the plane through the current reference, maps it through the inverse couch transform and applies the local displacement to numeric X and Y. Near-parallel rays are rejected. Existing travel limits and 0.1 cm increments apply. Center sets local X and Y to zero. No placement action infers clinical alignment.

## Repeatable practice sets

The ten non-laser QA stations use the existing hidden fault models. Each starts at its default setpoints. For zero-based station i the initial positive integer state is the set number plus 1,000,000 × i. Each draw multiplies the state by 48,271 modulo 2,147,483,647 and divides by that modulus. Skip the first draw, then use three draws to choose fault, integer magnitude from 1 through the control maximum and sign. The log identifies the set and station. The number reproduces the initial fault, not later edits. This is a deterministic teaching sequence with no clinical scoring or statistical interpretation.

### Department equipment

Changing the plate count keeps the couch and stack base fixed. A loose chamber or ruler at the previous top height follows the new surface. With a centered stack at base height zero, gantry 0°, couch Z = −10 cm and no tool in the ray, ODI = 100 − (−10 + 2 × count) cm. Six plates give 98 cm. Align moves the couch to put the top back at isocenter. The count travels with the kit and appears in the optical log.

Department uses the same Winston–Lutz point projection as Laboratory. Each completed console sample captures one angle and the actual BB center. The live table uses the most recent result per cardinal angle at matching coordinates. For BB XYZ = (+3, +1, −2) mm the four (U, V) numerators in mm are (3, 1), (2, 1), (−3, 1) and (−2, 1). Multiply each pair by 1000 divided by its source distance along the axis in mm (1002, 997, 998 and 1003 respectively). The largest projected radius rounds to 3.17 mm at 180°. The ±5 mm input range and display precision are exercise choices.

Manual assembly uses the same water column, mounting, leveling and alignment tests as Laboratory. The cart represents carried items without a mass or transport model. The optional thermometer and barometer start at 21.4 °C and 99.8 kPa. The configurable ranges of 10–35 °C and 50–110 kPa in steps of 0.1 are invented exercise limits. Each change invalidates only the corresponding observation. Temperature belongs to the current fill. Neither instrument changes charge, signal or reference ratios. No equilibrium, correction factor or calibration protocol is modeled.

The ten illustrative couch slots run from equipment Y = −5 to −95 cm in 10 cm increments. Indexing sets only this local coordinate and carries the rail assembly. With a centered tank and zero yaw, selecting slot 3 moves it to Y = −25 cm. Align then sets couch Y to +25 cm. There is no locking or load model.

### Synthetic field survey

The independent field survey uses the same mounting, cable and leveling requirements as the depth scan. It requires a vertical beam, zero couch and collimator angles (modulo a full turn for the collimator), retracted leaves, no ruler, centerline Y, 5 cm depth and 100 cm SSD. Chamber X is the actual room position in cm, sampled from −12 to +12 in 0.1 cm steps. The square setting changes all four jaws. The position control moves the couch laterally and keeps the chamber mount fixed relative to the tank.

For a square side w of 5, 10, 15 or 20 cm at isocenter, project the half-width to the chamber plane as h = (w/2) × 105/100. Define the invented edge weight as clamp(0.5 + (h − |X|)/(1 cm), 0, 1). The invented reading is 220 × (1 + 0.006 × (w in cm − 10)) × weight, in arbitrary units. The one-centimeter linear edge and field dependence are teaching choices. They have no machine, scatter or calibration data behind them.

Only recorded X = 0 points receive an output factor, equal to that point divided by the first recorded center for w = 10. Before that reference exists, the factor stays blank. The plot joins recorded positions for each width. The field series is independent of the fixed depth curve, charge, output drift and detector pairs. No absorbed dose is calculated.

## Geometric sections

The simulation-room phantom is an invented cylinder of radius 100 mm and half-length 60 mm along local Y. The central sphere has radius 12 mm. At slice coordinate S, the section radius is √(144 − (S − Y)²) mm when |S − Y| < 12 mm. The cylinder is visible for |S − Y| ≤ 60 mm. The insert center appears at (X,Z) when intersected. The other four discs depict longitudinal rods at ±68 mm on either transverse axis. The 3D face cross marks the axis of the cylinder. The green reticle is a fixed visual reference. No X-rays, attenuation, reconstruction or CT values are calculated.

## Geometric light-field comparison

A 30 cm square XZ section at the selected Y is sampled at 1 mm cell centers. The gold insert defaults to a sphere of radius 4 cm centered at (3, 0, 0) cm. Its adjustable ellipsoid has principal radii a, b, c and center (X₀, 0, Z₀). Rotate its XZ axes by θ about the center. At |Y| < b the section has semiaxes a k and c k where k = √(1 − Y²/b²). The analytic area is π a c k². The 6, 4, 2 cm example at Y = 2 cm gives 9π cm² regardless of rotation. At tangency or outside, area is zero and coverage is undefined.

Use renderer coordinates (X, Z, −Y). Transform each point into the existing beam frame (u, h, −v) and multiply (u, v) by SAD / (SAD − h) to test the jaw limits and leaf pair at isocenter. Aperture intervals include their lower edge and exclude their upper edge. The percentages count insert samples inside field A, field B or their intersection. A and B each include their overlap. They are resolution-dependent area estimates. They contain no weights, energy deposition, optimization or volumetric dose.

## Two-depth water assignment

The assignment reuses the existing synthetic charge and fixed-detector models. For the required depths of 2 and 5 cm, compute 100 × (Q₅ / MU₅) ÷ (Q₂ / MU₂). The example gives 100 × (17.600 / 100) ÷ (10.000 / 50) = 88%. At 5 cm the separate reference-pair example with +5% common output change gives 231 × 100 / 105 = 220 arbitrary units. Temperature and pressure are illustrative instrument observations. They do not enter either calculation. The full notebook and exports continue to use their existing log conventions.

## Profile gauge

Use the most recent sample at each X for a given square width. Starting from the recorded central signal R, search independently toward decreasing and increasing X. For each level T = 0.8R, 0.5R and 0.2R, use an exact crossing or interpolate between consecutive positions with gap ≤ 0.5 cm. For readings A and B at positions u and v, the crossing is u + (v − u)(T − A)/(B − A). Missing measurements give a blank result. The spacing limit is an exercise choice.

Width is the separation of the two 50% crossings. Each penumbra is the absolute separation of the 80% and 20% crossings on that side. At 5 cm depth the synthetic 10 cm square projects to 10.50 cm. The 1 cm linear ramp places 80% and 20% at absolute distances 4.95 and 5.55 cm. The illustrative penumbra is 0.60 cm. Sampling that straddles the ends of the ramp can bias interpolation. The gauge does not infer unrecorded edges from the model.

## Instrument bench

The bench replays a logged synthetic charge Q with its original depth and MU. It treats Q as the input at 20 °C and 101.325 kPa. These are fixed reference conditions for this separate illustration. It copies both current tank observations when available or starts at 21.4 °C and 99.8 kPa. The learner can edit the replay conditions, which stay fixed across one run.

For the vented chamber illustration, kTP = [(T + 273.15) / 293.15] × (101.325 / P), with T in °C and P in kPa. See [the air-density reference](REFERENCES.md#instrument-bench). The replay scales the input by 1/kTP, then adds the fixed electronics offset D. The signed raw reading is D + Q × gain × response / kTP. Input off reads D alone.

| Invented setting | Chamber A | Chamber B |
| --- | ---: | ---: |
| Gain | 1 | 0.4 |
| +200 V response | 1 | 1 |
| −200 V response | −0.99 | −1.015 |
| +100 V response | 0.975 | 0.94 |

The clean input uses D = 0. The offset example uses +0.030 nC. The table shows (raw − measured dark) × kTP only after the input-off reading exists. Call these signed values A at +200 V, B at −200 V and C at +100 V. The summary displays A/MU, 100 × (|B|/A − 1) and 100 × (1 − C/A). It uses unrounded values.

Only the air-density scaling follows a published relationship. The voltage labels, simplified response ratios, gains and offsets are invented. The exercise omits leakage current over time, equilibration, humidity, recombination physics, dose conversion and clinical recommendations. It leaves the depth curve, charge per MU, PDD and reference pair logs unchanged.

## Optional equipment rounds

The stack top locates the isocenter plane. The pendant aligns it by compensating the selected lateral and longitudinal placement with couch travel. The composite depicts the full geometric aperture on that plane, including parts outside the stack. There is no simulated film response, image analysis or pass threshold.

- **Star shot** records the perpendicular offset of each slit axis. The existing least-squares fit becomes available after all six distinct angles. In hidden set 1 the 60° line moves −4 mm. The resulting fitted center is (−0.67, +1.15) mm and the largest distance to a line is 2.67 mm.
- **Picket fence** captures 60 tip pairs at each of five picket centers from −80 to +80 mm. For tips a and b in mm and nominal center p, the gap is b − a and the center error is (a + b)/2 − p. The affected pair is 1 + ((17 × set number) mod 60). Set 1 shifts bank A of pair 18 by +1 mm. Its gap changes from 4 to 3 mm and its center error becomes +0.5 mm.
- **Field coincidence** requires marking the illuminated 10 cm square before acquiring the synthetic radiation outline. Set 1 translates the latter by (0, +1) mm. The two outlines share a plane.
- **Output factors** use the existing invented survey signal at 100 cm SSD and 5 cm depth. The latest central reading per width is divided by the first centered 10 cm reading in the survey log. The 5, 10, 15 and 20 cm widths give 0.970, 1.000, 1.030 and 1.060 respectively. Off-axis readings do not enter this calculation.

Set numbers reproduce the software examples. All offsets and signal values are fictional. Cable path changes are visual only.
