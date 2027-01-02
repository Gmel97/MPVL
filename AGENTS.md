# Medical Physics Virtual Lab

## Start here

Read README.md for setup, ROADMAP.md for implemented milestones, [IMMERSIVE_ROADMAP.md](IMMERSIVE_ROADMAP.md) for future development, PHYSICS.md for scientific conventions and IP_AUDIT.md for review boundaries. Inspect Git changes, relevant source modules, tests and build configuration before editing. Resolve stale roadmap assumptions against the current implementation and documentation.

The lab helps medical physics learners practice setting up equipment, making measurements and troubleshooting clinical procedures without access to a treatment machine. Assume a technically experienced learner. Keep explanations concise and make the physical experiment visible.

The vault, automated water scan, virtual electrometer, QA exercises and dual renderers are implemented. Follow the current user request. Treat both roadmaps as guidance. Complete, test and document one milestone before moving to the next.

## Immersive development sequence

Initial implementations of Phases 3.8–3.19 are recorded in ROADMAP.md. Recheck the full route through rooms 01–07 after layout changes. Keep assignments optional. Continue with Three.js. Read ARCHITECTURE.md, PERFORMANCE.md and ASSETS.md before extending them. Revisit Phase 3.8 profiling before adding substantial visual complexity. Follow sections 5–8 and 13 of IMMERSIVE_ROADMAP.md. Audit the architecture, distinguish existing features from gaps, propose modular changes and establish a repeatable baseline. Use Studio diagnostics and run all scenarios in `node scripts/benchmark.mjs`. Apply only low-risk optimizations supported by measurements and repeat the benchmarks.

Record procedures, hardware, renderer, frame-time percentiles, resource use, idle activity and limitations in PERFORMANCE.md. Label estimates and unavailable metrics. Low, Standard and High are pixel budgets distinct from the existing Auto, Smooth and CPU choices. Never report software WebGL results as physical GPU measurements.

Immersive milestones cover visual realism (3.9), optional first-person navigation (3.10), equipment handling (3.11), procedural troubleshooting (3.12) and spatial audio (3.13). Keep the following constraints throughout.

- Separate science, rendering and interaction. Laboratory and immersive modes must share one authoritative setup and measurement history. Preserve orbital and preset views, accessible controls, precise numeric entry, plots, QA and exports when switching modes.
- Preserve the offset vault entrance and the operator’s view of the access door. In Department, keep any future simulated beam-on work at an occupied external console. Require a fresh start after interruption. Keep laser and optical observations independent of the beam. Document omissions from real facility design and safety systems.
- Keep equipment placement deterministic. Model reproducible faults through documented physical quantities. Run expensive calculations independently of frame timing, using workers where beneficial. Camera, graphics quality, audio and input mode must never change measurements or acquisition timing.
- Target integrated graphics. Preserve event-driven rendering, stable resolution during WebGL motion, laser thickness and optical accuracy. Suspend invisible secondary views and idle processing. Prefer simple water and lighting effects with demonstrated educational value.
- Provide alternatives to pointer lock. Enable positional audio by default after browser activation. Keep audio synchronized with equipment state and provide a master mute. Pair operational and warning tones with visual indicators. Document original or licensed visual and audio assets in ASSETS.md.
- Keep the browser architecture, WebGL 2, CPU fallback, static hosting and offline build. Compare renderer alternatives through controlled prototypes and profiling. Major architectural replacements or platform migrations require documented technical justification and maintainer approval.

## Temporary scope for future work

Advanced water dosimetry remains in scope alongside the immersive roadmap. Keep experiments centered on generic equipment, synthetic measurements and learner interpretation. Other candidates include mechanical realism, accessories, equipment QA and imaging, shielding and fundamental physics. Preserve existing exercises and feedback. Automated sampling, plotting and numerical comparisons are within scope.

For Phase 4A, limit exploration to geometric phantoms, manually arranged beams, field shaping and illustrative coverage or dose displays. Keep phantom studies independent of patient records and clinical workflows.

Defer Phase 4B and Phase 5, including virtual patient charts (even synthetic ones), patient-specific planning, automated plan optimization or assessment, integrated treatment courses, automated clinical error diagnosis and competency scoring. Do not recreate commercial interfaces.

If a proposal crosses this boundary or its scope is unclear, continue separable equipment work. Before implementing the uncertain portion, document the workflow and relevant patent claims in IP_AUDIT.md and obtain explicit maintainer approval after human review. These priorities guide development and do not establish legal clearance.

## Design priorities

- Start each learning activity with the apparatus and the task. Make it clear what moves, what stays fixed, what the instrument reads and how the learner can check the result. Introduce equations alongside the observation they explain.
- Preserve free exploration and precise numeric entry. Keep automatic alignment available as a convenience. Learners should also be able to position equipment manually and inspect residual offsets.
- Prefer a smaller, testable model with explicit assumptions. Distinguish geometric projections, synthetic signals and measured data. Never present illustrative output as a clinical measurement or patient treatment recommendation.

## Code map

- `src/geometry.js` owns state defaults, physical frames, aperture clipping, reference points and distance calculations. Keep new physical calculations independent of the camera and DOM.
- `src/dosimetry.js` owns the synthetic water profile, chamber response and both scan exports. Preserve separate signal and exposure logs and normalize charge per MU before calculating PDD.
- `src/survey.js` owns the independent synthetic field survey. Keep output factors separate from the depth, charge and reference-detector logs. `src/keys.js` defines session-only navigation controls.
- `src/vault.js` builds the Three.js scene hierarchy and moving components. Keep accessories attached to the appropriate parent frame.
- `src/department.js` coordinates the mode switch, interaction prompts and notebook. `src/walk.js` keeps separate first-person poses. `src/pendant.js` defines instrument placement, reach and optical distance records. Keep both modes on the same experiment state.
- `src/route.js` defines the room boundaries, assisted stops and BB shortcut. `src/inventory.js` owns cart and assembly transitions. `src/kit.js` handles equipment views and controls. `src/wing.js` builds the maze, adjacent rooms and signage. `src/delivery.js` owns the interlocks and timed Department sample. `src/controlRoom.js` connects the console, stop controls and scripted intercom. `src/feeds.js` defines the two vault viewpoints and their redraw policy. Keep scientific readings in the existing geometry, QA and dosimetry modules. `src/cart.js` visualizes carried inventory. `src/cardinal.js` handles individual console projections and the live four-view table. `src/pattern.js` and `src/patternPanel.js` handle manual synthetic aperture studies. `src/gamepad.js` routes controller input to existing controls.
- `src/campus.js` defines the additional rooms, their local axes and obstacles. `src/atrium.js` builds the shared court and lounge. `src/suites.js` builds the workrooms. `src/fittings.js` builds the interactive furnishings. Keep the opening widths, visibility bounds, staff waypoints and walkable area consistent. `src/interior.js` and `src/signs.js` supply reusable scenery.
- `src/workboard.js` and `src/waterStudy.js` track optional equipment assignments. Keep handoffs local and unscored. `src/bench.js` and `src/benchPanel.js` replay a saved charge independently of the acquisition logs. `src/sections.js` and `src/fieldStudy.js` own the independent geometric phantom studies. Keep vault field transfers explicit.
- `src/shift.js` owns the optional schedule, conversations and local text report. `src/briefing.js` owns optional dated equipment comparisons. `src/colleague.js` and `src/portrait.js` build the staff models. `src/conversation.js` frames conversations. Let staff manage their own travel and returns. Keep the separate vault safety exercise explicit. Keep the route array in `src/campus.js` aligned with navigation, prompts and `src/lighting.js`. The workroom staff have no effect on vault interlocks.
- `src/phantom.js` defines the geometric insert and jaw preview. Keep the section calculation independent of display orientation. The profile gauge in `src/survey.js` must use recorded measurements only.
- `src/render.js` owns the shared camera, overlays and CPU fallback. `src/webgl.js` renders the same meshes with WebGL 2. `src/finishes.js` owns WebGL surface shading. `src/shadows.js` caches scenery shadows separately from optical depth. `src/audio.js` and `src/foley.js` handle instrumentation and movement sounds. `src/display.js` sets pixel budgets and defines the optical mask cache key. Pixel coordinates and display meshes are unsuitable as measurement inputs.
- `src/main.js` connects controls and camera views to state, including the leaf editor and lab guide. Markup and styles are in `src/index.html` and `src/style.css`.
- `build.js` generates the site and a standalone HTML export. Edit source files. Keep the tracked `dist/` builds current. Git ignores local `node_modules/`.

## Working and verifying

Use Node.js 24 and npm. Run `npm ci` on a clean clone and `npm test` after changes. The pretest script rebuilds the app. Use `npm run build` for a build alone. Keep setup instructions compatible with Windows and WSL.

For geometry changes, add numerical tests with independently calculated expectations in `test/`. Include off-axis or rotated cases where relevant. Check PHYSICS.md before changing signs, units or reference planes. Cite reliable public references for new clinical parameters and explicitly label approximations.

For every immersive milestone, add regression tests and check coordinate transforms, equipment placement and identical scientific results across graphics settings and supported interaction modes. Check resource disposal and memory growth during repeated equipment changes. Compare with the performance baseline. Record architecture decisions and extension points in ARCHITECTURE.md as they arise.

For UI or renderer changes, exercise the affected controls in the browser. Check the regular build and offline `dist/LINAC-Vault.html` with WebGL 2 and CPU fallback. Verify a reset, the relevant numerical readout and the visible physical motion. State which checks were actually run and any remaining limitations.

Keep the current user’s changes intact. Update the relevant documentation when behavior or scope changes. Record major decisions and unresolved issues in ROADMAP.md so subsequent sessions can continue from the repository. Keep verification separate from publication. Only `dist/` is intended for GitHub Pages.

## Rights and provenance across Phases 1–5

MPVL is free and source-available. Preserve PolyForm Noncommercial 1.0.0, required notices, contributor ownership and independent third-party terms. Follow CONTRIBUTING.md and DISCLAIMER.md. No license changes, CLA or copyright assignment without explicit owner approval.

Develop original logic, generic equipment, interfaces, visuals and lessons from public scientific principles. Never reverse-engineer or use proprietary implementations, branding, CAD, screenshots, textbook figures or training assets as templates. Functional overlap alone warrants no removal. Public access and educational purpose do not establish permission or fair use. Review AI output for rights, originality and accuracy. Use synthetic cases only, without confidential clinical or identifiable patient data.

Update REFERENCES.md for science and THIRD_PARTY_NOTICES.md for dependencies, assets, datasets and external code. Verify actual terms, changes, attribution and both distributions. Run npm run licenses. Prefer permissive terms and flag copyleft, restricted, ambiguous or incompatible materials for human review before integration. Never remove functionality, redesign equipment or replace major dependencies over IP concerns without explaining the concern and obtaining approval.

Before novel training, automated QA, patient simulation, optimization or assessment workflows, check public patent claims, jurisdictions and status where practical. Revisit US11043142B2 and record concerns in IP_AUDIT.md. Neither automation nor independent development establishes legal clearance.
