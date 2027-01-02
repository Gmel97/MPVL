# Initial intellectual property audit

Reviewed 2026-12-27 against commit `4444090` before editing. Scope covered tracked documentation, source, tests, package manifests, build process, static distribution and standalone HTML. Compared distributed notices and font bytes with installed packages and checked dependency declarations, imports and asset sources. This is a repository review, not a legal opinion, exhaustive similarity search, clinical validation or guarantee of freedom to operate.

## Findings and actions

| Classification | Evidence and disposition |
| --- | --- |
| Low concern | The project license matches the [official PolyForm Noncommercial 1.0.0 text](https://polyformproject.org/licenses/noncommercial/1.0.0.txt) followed by the project's Required Notice. Preserved both. Keep this notice and the license or official link with copies. |
| Low concern | The lockfile contains 30 third-party entries. Three.js 0.180.0 is MIT, Lucide 0.468.0 is ISC and Inter via Fontsource Variable 5.2.8 is OFL-1.1. All three had license files in the static build and embedded notices offline. Their terms appear compatible with bundling when the separate permissions and notices are preserved. Keep the font under OFL. See [component obligations](THIRD_PARTY_NOTICES.md). |
| Requires review | Lucide credits Feather under MIT but its installed ISC file did not include the MIT permission text. Added the [Feather notice](notices/feather.txt) in both distributions while retaining Lucide's original credits. Confirm the precise upstream lineage and copyright years if individual icons are extracted, modified or updated. |
| Low concern | esbuild 0.25.11 has an MIT license file. All 26 optional platform packages declare MIT in registry metadata. The installed Linux x64 package declares MIT without a separate license file. No compiler is shipped. Recheck binary contents and bundled notices before distributing a toolchain. Other platform binaries were not individually unpacked. |
| Low concern | The tracked SVG mark, CSS visuals, diagrams, motion, procedural room and equipment geometry, CPU rendering and WebGL shaders appear project-authored using library primitives. No separate vendor CAD, mesh, texture pack, screenshots, audio, animation files, clinical datasets or imported training illustrations were identified. The signal table and fault examples are synthetic. [References](REFERENCES.md) distinguishes factual inputs from incorporated assets. |
| Unknown provenance | The README discloses AI assistance. Source inspection cannot establish the origin of every historical snippet, illustration or explanation. No separately attributed external algorithm implementation beyond the listed libraries was found. Ask authors to document any borrowed portions, permissions and original sources. Verify the technical manual edition against a primary copy and the depth-dose slide citation before quoting either. |
| Potential conflict | No specific incompatible dependency or unauthorized vendor reproduction was identified. Applying MPVL's noncommercial restriction to upstream components, or importing proprietary training screens or tables without rights, could conflict with upstream terms or third-party rights. Keep licenses distinct and resolve uncertain permissions before merging. |

Keep equipment generic. VERT, VERT Physics, Physics Flex, SIMAC, CETSOL RT, Varian and Elekta systems, Eclipse, RayStation and Monaco are awareness references only. Do not use their designs, interfaces or implementations as templates. Similar functionality alone does not justify removing an exercise. Review any proposed close visual resemblance with the maintainer.

## Patent screening — requires review

[US11043142B2, Virtual radiation oncology clinic and methods of use thereof](https://patents.google.com/patent/US11043142B2/en#claims) is a US grant. Google Patents lists it as active and records a fourth-year maintenance payment in December 2024. This secondary status indicator is provisional. Check application 15/065,028 in [USPTO Patent Center](https://patentcenter.uspto.gov/) and verify maintenance, claim changes, related filings and relevant national rights before relying on it.

| Independent claim | Selected elements compared with MPVL |
| --- | --- |
| 1, method | Virtual care from patient evaluation through follow-up, electronic medical record retrieval and display, trainee treatment planning, comparison and error feedback. The vault checks equipment settings and simulated readings. It has no virtual patient chart, treatment plan submission or course of care. |
| 12, system | Electronic patient record, simulated treatment record generated from an electronic plan, metrics and trainee feedback across the course. The QA exercise log stores equipment results and does not generate patient treatment records. |
| 19, computer-readable medium | Instructions involving an electronic medical record and plan, simulated treatment record, performance metrics and error feedback. Current fault injection and scoring operate on apparatus geometry and synthetic signals. The patient record and plan inputs are absent. |

Feedback and error detection warrant attention even though several listed elements are absent. This comparison selects elements for triage and does not construe claims. Before extending Phase 3 automation or building Phase 4 planning and Phase 5 cases, map proposed features to complete independent and dependent claims, including imaging, contouring and treatment errors where relevant. Search separately for automated QA, optimization, troubleshooting and patient-specific workflows in deployment jurisdictions. Seek qualified patent review where scope or status remains uncertain. Neither independent authorship nor noncommercial use settles patent risk.

## Safeguards implemented and verification

- Added contribution terms retaining contributor ownership, issue and PR templates, a scientific source register, third-party inventory and persistent instructions across all five phases. Added the educational disclaimer to the README via link and to the lab guide in both builds.
- Updated the build to ship the notice inventory and supplemental MIT text, preserve the project notice in the script and distribute the disclaimer. Added regression coverage. No equipment, physics, dependencies or license terms changed.
- Added a read-only GitHub Actions report and local `npm run licenses` command. It screens lockfile declarations against reviewed versions and licenses without installing packages. A synthetic license change triggered a warning. Reviewers must inspect actual upstream files, assets and permissions. Warnings are advisory. Hosted execution remains to be observed.
- Rebuilt with `npm test`. All six test files passed, comprising 36 tests. Offline Chromium smoke checks covered both distributions, guide visibility, software WebGL and CPU rendering, couch movement, 105 cm optical distance, a 5 mm laser exercise and reset to 100 cm. These checks do not establish clinical accuracy or hardware GPU coverage.

## Immersive update

Low concern for the reviewed assets. The new room geometry, placement controls and procedural effects have local provenance in ASSETS.md. The Three.js geometry merge utility is covered by the existing MIT notice. The numbered sets sequence existing apparatus faults and record observations. They add no patient chart, treatment record, clinical scoring or diagnostic recommendations. The existing patent review limitations still apply.

## Department equipment activities

Phase 3.15 connects original rooms to the existing BB laser check and synthetic chamber model. The simulated door, operator, scripted staff presence, manual confirmation, camera status and stop controls gate a manual synthetic sample. The intercom uses fixed responses. No procedure is scored and no real-world system is monitored or controlled. The map and prompts track equipment location and saved readings. The activity uses no patient record, treatment plan, treatment record, automated diagnosis or learner score. See the [facility references](REFERENCES.md#department-access-and-layout) for conceptual guidance. The existing review boundaries and uncertainties still apply.

The equipment rack, manual reference comparisons and field survey extend the existing generic equipment exercises. Each acquisition is initiated by the learner. The measured quantities are synthetic, and the logs, normalization and charts operate on apparatus readings. No patient record, treatment course, plan optimization, automated clinical assessment or learner score is involved. The existing scope limits remain in force.

## Equipment assignments and geometric workstations

Revisited [US11043142B2, claims 1–20](https://patents.google.com/patent/US11043142B2/en#claims) and the US family listing. The index still labels the US grant active, subject to the verification caveats above. The proposed board, fictional colleagues and handoff notes concern equipment observations. Claims 1, 12 and 19 involve medical records or electronic plans for virtual patients. The dependent claims add elements including CT contours, comparisons or simulated treatment delivery. The proposed phantom slices are direct geometric sections. Manual aperture comparisons do not produce a clinical plan. No patient, medical record, treatment course, automated diagnosis or performance score enters these exercises. Keep them independent. This limited screen does not resolve other rights or establish clearance.

The follow-up shift log groups apparatus observations from independent activities. The characters use fixed instructional exchanges. The profile gauge interpolates measurements, and the planning study samples a user-positioned geometric insert with manually edited apertures. The [US11043142B2 claims](https://patents.google.com/patent/US11043142B2/en#claims) review above remains relevant. These changes do not add patient records, a course of treatment, clinical decisions, optimization or automated assessment. The same review limits apply.

## Atrium and instrument bench

Rechecked [US11043142B2, independent claims 1, 12 and 19](https://patents.google.com/patent/US11043142B2/en#claims) for the proposed exercise. The lounge clock reflects local equipment notes. The bench takes one synthetic charge snapshot, applies invented instrument responses and displays manually collected comparisons. It creates no patient chart, patient plan, treatment record, clinical error assessment or score. The earlier limits on the scope of this review remain in effect.

## Workroom movement and BB projections

Revisited [US11043142B2, claims 1, 12 and 19](https://patents.google.com/patent/US11043142B2/en#claims). The staff visits are triggered by optional apparatus observations. The proposed console exercise uses a physical ball phantom, the existing point projection and four manually requested angles. It records geometric offsets only. There is no virtual patient record, treatment plan, treatment course or assessment of clinical errors. The earlier review limits still apply.

## Department pattern studies and staff routines

Reviewed [US11043142B2, claims 1, 12 and 19](https://patents.google.com/patent/US11043142B2/en#claims) again for these extensions. Optional tasks collect individual synthetic aperture projections, chamber ratios and the learner’s equipment observations. Seeded examples change an apparatus parameter. Staff routines operate on room geometry and exploration time. No patient chart, electronic treatment record, treatment course, plan comparison or trainee scoring is involved. The review limits above still apply.

## Rotating equipment requests

Revisited [US11043142B2, claims 1, 12 and 19](https://patents.google.com/patent/US11043142B2/en#claims) for the dated requests. These pair existing geometric apparatus checks with learner-written comparisons. There is no patient record, clinical plan, course of treatment, follow-up simulation, automated diagnosis or assessment. Existing scope limits remain in effect. This review does not establish legal clearance.
