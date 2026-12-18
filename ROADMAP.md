# Medical Physics Virtual Lab roadmap

## Original goal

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

## Future phases

The phase sequence came from the original brainstorming. The exercises below are proposals. Their scope can change as the simulator is used.

| Phase | Learning objective | Candidate first exercise |
| --- | --- | --- |
| 2 · Water phantom and beam dosimetry | Set up a detector and relate its position to a measured quantity. | Move a chamber along the central axis at fixed SSD, then build a percentage depth dose curve from labeled training data. |
| 3 · Clinical LINAC QA | Reproduce a check, introduce a known error and investigate the discrepancy. | Compare the laser intersection with a ball-bearing reference after a controlled offset. |
| 4 · Virtual treatment planning | Explore beam geometry, field shaping and planning tradeoffs. | Place beams around a synthetic target and compare geometric coverage before adding a dose model. |
| 5 · Integrated clinical cases | Connect simulation, planning, verification and delivery decisions. | Carry a synthetic case through setup and verification with a deliberate discrepancy to resolve. |

## Suggested next increment when Phase 2 is requested

Start with a water tank, a chamber and a depth readout. Define the reference point, central axis and water surface explicitly. Keep the tank and couch fixed while the chamber moves. Verify that the reported chamber depth changes while the source-to-water distance stays constant. The current ODI can hit another object first, so it cannot always serve as the water SSD.

Only after the positioning check works, add a documented source of training readings, normalization and a plot. Keep the signal model separate from geometry. Decide whether to use a measured reference dataset with known provenance or a clearly labeled synthetic model before implementing readings.

## Continuing development

Record milestones here when the model changes. Include what now works, what was tested, remaining limitations and the next open decision. The GitHub checkout and the originally hosted private preview are independent copies. Changes in one do not automatically update the other.
