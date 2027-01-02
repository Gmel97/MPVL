# Scientific references and provenance

These sources inform the simulation and lab guide. For redistributed material and its license terms, see [third-party notices](THIRD_PARTY_NOTICES.md). A citation alone does not authorize copying.

## Vault and equipment

- Varian Medical Systems, [Designers’ Desk Reference, TrueBeam/VitalBeam edition](https://building-files.com/bf-projects/NH%20-%20File%20Share/LX%20Replacement/Design%20RFP/3.%20Varian%20DDR.pdf), vol. 16 no. 4, pp. 33 and 119. Room layout context and nominal 1,295 mm isocenter height. Secondary PDF host, publication year unverified. Equipment shapes are illustrative.
- C. Lindsay et al., [Investigation of combined kV/MV CBCT imaging with a high-DQE MV detector](https://pmc.ncbi.nlm.nih.gov/articles/PMC9559520/), Medical Physics 46 (2019), 563–575, [DOI](https://doi.org/10.1002/mp.13291), §2.A. Reference distances of 100 cm from source to axis and 150 cm from source to detector.
- R. Shende et al., [Validation of Dosimetric Leaf Gap (DLG) prior to its implementation in Treatment Planning System (TPS): TrueBeam™ millennium 120 leaf MLC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5651554/), 2017, [DOI](https://doi.org/10.1016/j.rpor.2017.09.001), §1. Projected widths of 5 mm across the central 20 cm and 10 mm in each outer 10 cm inform the 60 leaf pairs. No measured DLG values are used.

## Training and measurements

- AAPM, [Medical Physics Practice Guideline 8.b, Linear accelerator performance tests](https://pmc.ncbi.nlm.nih.gov/articles/PMC10647991/), 2023. Mechanical and dosimetric performance tests provide context for setup, field, alignment and signal exercises. MPVL defines its own faults, sampling, comparisons and feedback. These exercises do not implement a clinical compliance protocol.
- IAEA-hosted [Day 2 training on authorization and inspection of linear accelerators used in radiotherapy](https://gnssn.iaea.org/main/FNRBA/Activity%20Documents%20%20Public/Regional%20Training%20Course%20on%20Authorization%20and%20Inspection%20of%20Radiotherapy%20Facilities%20with%20Linear%20Accelerators/Day%202%20Regulation%20and%20Licensing%20Linear%20Accelerators.pdf#page=30), depth-dose discussion. The existing project citation points to PDF page 30. Verify the slide location, author and date before quoting. Buildup and falloff inform the lesson qualitatively. All [signal samples](src/dosimetry.js) are synthetic.

## Project conventions and limits

### Department access and layout

The fictional external-beam area draws on the IAEA’s [Radiotherapy Facilities, Human Health Reports No. 10, §5.3 and Figs. 3–4](https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1645web-46536742.pdf#page=18) for the relationship between treatment room, access maze, nearby equipment storage and external controls. [Safety Reports Series No. 47, §§3.5–3.9](https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1223_web.pdf#page=26) informs the view of the entrance, warning displays, observation of the room, two-way communication, interruption and deliberate restart. MPVL’s two camera poses, intercom script, confirmation button, stop sequence and timing are fictional exercise choices. The software omits real monitoring, communication, shielding and safety systems. It cannot verify a facility design or local regulatory compliance.

### Exercise models

The [couch pendant activity](PHYSICS.md#setup-references-and-optical-distance) reuses the original solid-water height and central-axis intersection model. The two example readings follow from a 5 cm couch displacement. The controls and reach distances are illustrative design choices.

[Physics and geometry conventions](PHYSICS.md) documents local room axes, rotations, beam projections, water depth and optical distance calculations. No formal coordinate standard conformance is asserted. The QA sections derive the geometric comparisons used in [the exercises](src/qa.js), including least-squares slit fitting and ball projection. The synthetic chamber section documents linear interpolation and normalization to the maximum signal. The [virtual electrometer](PHYSICS.md#virtual-electrometer) uses an original linear scaling exercise. Its peak response, MU limits and ideal integration behavior are MPVL teaching choices without a manufacturer or clinical calibration source. The [automated scan](PHYSICS.md#automated-depth-sampling) uses a project-defined depth grid and display timing with the same synthetic measurements. No external measurement dataset or validated dose calculation is incorporated.

The [tank assembly exercise](PHYSICS.md#water-scan-geometry) derives fill volume and surface height from the existing rectangular tank dimensions. The [leveling exercise](PHYSICS.md#tank-leveling) uses rigid rotation and volume conservation. Screw spacing, travel, bubble response and the example tilt are original illustrative choices. The initial couch offset, carriage travel and connection checks are project-defined teaching choices. The same synthetic profile applies only at full fill.

The [fixed reference detector](PHYSICS.md#fixed-reference-detector) uses the existing point-source projection and a synthetic multiplier common to both channels. Its dimensions, travel limits, response scale and output range are original teaching choices. There is no measured off-axis beam profile or detector calibration.

No radiation transport solver or treatment planning algorithm is implemented. Before introducing either, record the model, equations, source edition and sections, data rights, assumptions and validation cases here. Update this record for new educational content as well.

The room, movement bounds and sound cues are original illustrative design choices in [ASSETS.md](ASSETS.md) and [ARCHITECTURE.md](ARCHITECTURE.md). Numbered fault sets use the existing QA models with the reproducible selection rule documented in [PHYSICS.md](PHYSICS.md#repeatable-practice-sets). No new clinical data, tolerances or measured acoustic values are implied.

### Additional synthetic experiments

The configurable environmental readings, field-size multiplier, linear profile edge and example observations are invented for MPVL. Their definitions are in [PHYSICS.md](PHYSICS.md#synthetic-field-survey). No external dataset, protocol values or calibration coefficients were used.

The [geometric sections](PHYSICS.md#geometric-sections) use a sphere-plane intersection. The [light-field comparison](PHYSICS.md#geometric-light-field-comparison) uses the existing source and aperture transforms. Phantom dimensions, grid spacing and examples are original exercise choices. No patient or treatment data are used.

The [two-depth assignment](PHYSICS.md#two-depth-water-assignment) uses the existing synthetic profile, charge per monitor unit and common-output reference example. Its fictional instrument observations and equipment notes contain no patient data or measured calibration values.

The [profile gauge](PHYSICS.md#profile-gauge) uses direct linear interpolation of MPVL’s synthetic samples. The [ellipsoid sections](PHYSICS.md#geometric-light-field-comparison) use analytic geometry and existing aperture conventions. The shift order, times, character exchanges and examples are invented for the project.

### Instrument bench

The independent replay uses the vented-chamber temperature and pressure relationship from IAEA [Technical Reports Series No. 483, §5.4.1, Eq. 36](https://www-pub.iaea.org/MTCD/Publications/PDF/D483_web.pdf#page=115). The [AAPM TG-51 addendum](https://pmc.ncbi.nlm.nih.gov/articles/PMC5148035/) provides context for why polarity, voltage response and leakage are distinct influences. The [bench](PHYSICS.md#instrument-bench) uses fictional parameters for these comparisons. It does not implement either clinical protocol.

### Adjustable stack and four-view exercise

The plate-count example uses the existing geometric distance model. The Department BB exercise reuses the Laboratory point projection described in [PHYSICS.md](PHYSICS.md#department-equipment). Plate limits, example offsets, equipment movement and sample timing are original teaching choices. No machine measurements or clinical action limits were added.

### Optional equipment rounds and controller input

The Department exercises reuse the geometric checks and invented field survey documented in [PHYSICS.md](PHYSICS.md#optional-equipment-rounds). The example faults and schedules are original teaching choices. The controller follows the [W3C standard gamepad layout](https://www.w3.org/TR/gamepad/#remapping) and [MDN browser discovery guidance](https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API/Using_the_Gamepad_API). [Mozilla’s controller mapping](https://github.com/mozilla-firefox/firefox/blob/main/dom/gamepad/GamepadRemapping.cpp) identifies supported DualShock 4 models. No browser source code is bundled.

### Daily comparisons

The daily equipment requests pair the same synthetic [geometric checks](PHYSICS.md#optional-equipment-rounds) with a baseline. Dates, task rotation and staff dialogue are original teaching choices. No clinical parameters or scoring criteria were introduced.
