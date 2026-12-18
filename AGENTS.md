# Medical Physics Virtual Lab

## Start here

Read ROADMAP.md for project intent and current scope, PHYSICS.md for coordinate conventions and model limits, and README.md for setup. Inspect the current source, tests and Git changes before editing. This repository is the handoff between sessions. The original brainstorming conversation is not required.

The project owner has a medical physics research background and is preparing for therapeutic medical physics residency. The goal is to practice setting up equipment, making measurements and troubleshooting clinical procedures without access to a treatment machine. Assume a technically experienced learner. Keep explanations concise and make the physical experiment visible.

Phase 1 is the implemented baseline. Follow the current user request. The roadmap records future ideas and does not authorize implementing all phases at once.

## Design priorities

- Start each learning activity with the apparatus and the task. Make it clear what moves, what stays fixed, what the instrument reads and how the learner can check the result. Introduce equations alongside the observation they explain.
- Preserve free exploration and precise numeric entry. Keep automatic alignment available as a convenience. Learners should also be able to position equipment manually and inspect residual offsets.
- Prefer a smaller, testable model with explicit assumptions. Distinguish geometric projections, synthetic signals and measured data. Never present illustrative output as a clinical measurement or patient treatment recommendation.
- The browser was chosen for easy distribution. The owner is open to a standalone application if a concrete need arises. Preserve offline use when practical. Explain tradeoffs before a major platform change.

## Code map

- `src/geometry.js` owns state defaults, physical frames, aperture clipping, reference points and distance calculations. Keep new physical calculations independent of the camera and DOM.
- `src/vault.js` builds the Three.js scene hierarchy and moving components. Keep accessories attached to the appropriate parent frame.
- `src/render.js` draws the scene with a CPU rasterizer. This choice supports machines without WebGL 2. Pixel coordinates and display meshes are unsuitable as measurement inputs.
- `src/main.js` connects controls and camera views to state, including the leaf editor and lab guide. Markup and styles are in `src/index.html` and `src/style.css`.
- `build.js` generates the site and a standalone HTML export. Edit source files. Generated `dist/` and local `node_modules/` are ignored by Git.

## Working and verifying

Use Node.js 24 and npm. Run `npm ci` on a clean clone and `npm test` after changes. The pretest script rebuilds the app. Use `npm run build` for a build alone. Windows and WSL are both relevant to the owner.

For geometry changes, add numerical tests with independently calculated expectations in `test/`. Include off-axis or rotated cases where relevant. Check PHYSICS.md before changing signs, units or reference planes. Cite reliable public references for new clinical parameters and explicitly label approximations.

For UI or renderer changes, exercise the affected controls in the browser. Check the regular build and `dist/LINAC-Vault.html`. Verify a reset, the relevant numerical readout and the visible physical motion. State which checks were actually run and any remaining limitations.

Keep the current user’s changes intact. Update the relevant documentation when behavior or scope changes. Record major decisions and unresolved issues in ROADMAP.md so subsequent sessions can continue from the repository. The initial package runs checks on push and pull requests. GitHub Pages publication is a separate manual workflow.
