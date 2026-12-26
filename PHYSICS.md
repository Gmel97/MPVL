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
| Solid water | Top center of five 2 cm slabs | 10 cm |
| Water phantom | Water surface center | 31 cm |
| Ball-bearing phantom | Ball center | 5 cm |
| Farmer-type chamber | Nominal cavity center | 0.4 cm |
| Ruler | Top center | 0.3 cm |

The chamber reference is geometric. No effective point of measurement correction is applied. The water tank rim sits above the modeled water surface.

The optical distance indicator (ODI) uses a central ray intersecting idealized rectangular envelopes of the tabletop and placed items. The nearest hit supplies the reported distance. A miss displays a dash. At oblique angles the ray may meet a side wall, another object or the couch first. Always identify the surface before calling this value SSD.

The light field projects the aperture onto visible geometry. The divergence guide uses a plane at the central-axis entry distance, subject to a display limit. Neither overlay represents absorbed dose, attenuation, scatter, leakage or penumbra.

## Water scan geometry

The water occupies a 41 × 41 cm square in tank coordinates from 1 to 31 cm above the base. The depth control places the nominal cavity center between these planes. The endpoints represent point locations. The chamber body can intersect the surface or tank floor. The gold dot and dashed vertical guide are visible through the opaque tank for inspection.

- Vertical depth = water surface room Z − cavity center room Z. Changing depth adjusts only the chamber base height. Depth is unavailable outside the rotated water footprint. Above and below the volume the panel reports the gap.
- For gantry 0° or 360°, the central ray follows room X = Y = 0. Water SSD = 100 cm − water surface room Z when this ray intersects the inner square. The chamber offset from the axis is √(X² + Y²) at the cavity center. On axis, source-to-cavity distance equals water SSD plus depth.
- At other gantry angles the panel keeps vertical depth and suppresses the scan SSD and offset. It does not model an oblique scan. ODI still uses the first intersected envelope, including the 42 cm outer tank width.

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
