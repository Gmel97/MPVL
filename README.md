# Medical Physics Virtual Lab

Phase 1 is an interactive 3D treatment vault for exploring LINAC geometry. Rotate the gantry, inspect a cutaway of the jaws and 120 leaves, deploy the imagers, then position a phantom and align it with room lasers. The lab uses a software renderer and runs in a desktop browser without a GPU requirement.

## Run locally

Extract this archive before opening it. Double-click **dist/LINAC-Vault.html** for the bundled offline lab. No installation is needed for this route. The initial ZIP includes dist for convenience. Git ignores generated files, so build them after a fresh clone.

For development, install Node.js 24 and run these commands from the directory containing package.json.

```sh
npm ci
npm test
```

The test command builds the lab first. Run `npm run build` to rebuild after edits. Open `dist/index.html` or the single-file edition in `dist/LINAC-Vault.html`. The application does not need an API key or a server. Setup changes last until reload or reset.

## First experiment

1. Open **Couch** and select **Inspect isocenter**. Starting with the 10 cm solid-water stack, check that ODI reads 100 cm.
2. Set vertical Z to −15 cm. The surface moves 5 cm away from the source. ODI should read 105 cm while SAD remains 100 cm.
3. Select **Align with isocenter** to restore the reference position.
4. In **Field**, choose **Head cutaway**, then **Circle**. Click the beam’s-eye inset and drag one bank. Compare the leaf tips, jaw limits and projected light field.

## Put the project on GitHub

Create an empty repository on GitHub. Choose its visibility deliberately and leave the README, license and gitignore options unchecked. Open PowerShell, Git Bash or WSL in the extracted project directory. Replace YOUR-USERNAME and the repository name if needed.

```sh
git init -b main
git add .
git status --short
git commit -m "Add interactive LINAC vault and geometry tests"
git remote add origin https://github.com/YOUR-USERNAME/medical-physics-virtual-lab.git
git push -u origin main
```

The check workflow runs the build and tests on pushes and pull requests. The separate Pages workflow requires a manual run. To use it, select **Settings → Pages → Build and deployment → Source → GitHub Actions**, then **Actions → Publish lab to Pages → Run workflow**. Verify the intended audience before deployment. Only the static dist directory is published. See [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Geometry sources

- [Varian Designers’ Desk Reference](https://building-files.com/bf-projects/NH%20-%20File%20Share/LX%20Replacement/Design%20RFP/3.%20Varian%20DDR.pdf) informed the C-arm layout and 129.5 cm isocenter height.
- [Combined kV/MV imaging geometry](https://pmc.ncbi.nlm.nih.gov/articles/PMC9559520/) informed the 100 cm SAD and nominal deployed 150 cm source-to-imager distance.
- [Millennium 120 MLC geometry](https://pmc.ncbi.nlm.nih.gov/articles/PMC5651554/) informed the 40 inner 5 mm and 20 outer 10 mm leaf pairs at isocenter.

## Model
- src/geometry.js contains the state, coordinate frames, leaf strip clipping and ray–box ODI calculation. Distances are cm. Angles are degrees. The fixed room basis X lateral, Y toward gantry, Z up maps to Three.js (X, Z, −Y). Gantry angle increases clockwise from the foot. Collimator coordinates are seen looking along the ray. Positive couch yaw is counterclockwise viewed from above.
- src/vault.js builds the display meshes and kinematic groups. Positions of drawing primitives are illustrative. Markers and alignments derive from geometry.js. The jaws and MLC use projected edge coordinates at the isocenter plane, scaled to representative midplanes for the cutaway.
- src/render.js handles CPU rasterization, light-field projection and depth masking. The visible divergence guide ends in a plane normal to the beam at the central-axis entry distance, or at a display limit. Only the surface lighting follows actual object contours.
- src/main.js handles views, equipment selection, independent setup offsets, numeric input and the leaf editor. The current state is in memory. Future dosimetry, QA and planning modules should consume physical coordinates and aperture strips directly, independent of camera or pixel scale.

## Limits
Generic educational model. No clinical operation, collision prevention, image acquisition, QA tolerances, dose calculation, manufacturer-specific constraints, scatter or attenuation. Optical distance is geometric, with rectangular setup envelopes. Surfaces can overlap. Only one primary phantom is active, plus a chamber and ruler. See the in-app guide for sources and example setups.

## Reuse

No project-wide open-source license has been selected. Choose one before inviting others to redistribute or modify the project. Third-party licenses for Three.js, Lucide and Inter are copied into dist and embedded in the standalone edition.
