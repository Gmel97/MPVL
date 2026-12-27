# Third-party notices

PolyForm applies to MPVL’s own work. The following components retain their upstream licenses. Versions refer to package-lock.json. No local edits to upstream sources were identified. Bundling, minification, selecting icons and embedding fonts are distribution steps.

| Component and use | Evidence and redistribution obligations |
| --- | --- |
| [Three.js 0.180.0](https://www.npmjs.com/package/three/v/0.180.0), scene graph, geometry, math and RoundedBoxGeometry | MIT, Three.js authors. Preserve the copyright and permission text in copies and substantial portions, including modifications. Full terms in dist/three.txt. |
| [Lucide 0.468.0](https://www.npmjs.com/package/lucide/v/0.468.0), interface icons | ISC, Lucide Contributors and Cole Bemis. Keep the copyright and permission notice in all copies, including modifications. See dist/lucide.txt. |
| [Feather](https://github.com/feathericons/feather/blob/v4.29.2/LICENSE), acknowledged by Lucide | MIT, Cole Bemis. Preserve copyright and permission notice for derived portions. Supplemental text from tag v4.29.2 in notices/feather.txt and dist/feather.txt. The tag identifies the notice source only. Exact icon ancestry is unverified. |
| [Inter via Fontsource Variable 5.2.8](https://www.npmjs.com/package/@fontsource-variable/inter/v/5.2.8), Latin normal WOFF2 | SIL OFL 1.1, Inter Project Authors. Keep copyright and license with the font, including when embedded. Do not sell the font by itself. Keep modified fonts under OFL, respect reserved names and avoid endorsement claims. See dist/inter.txt. |
| [esbuild 0.25.11](https://github.com/evanw/esbuild/blob/v0.25.11/LICENSE.md) and 26 optional @esbuild platform packages | Build tools only. MIT, Evan Wallace. Retain copyright and permission notice if redistributing the tool or substantial portions, including modified copies. Review binary-specific notices first. No compiler binaries in dist/. |

The [lockfile](package-lock.json) identifies each platform alternative and integrity digest. The build ships the runtime notices with the static site and standalone edition. Keep these notices with redistributed builds. See [REFERENCES.md](REFERENCES.md) for scientific influences.

For build and CI tooling, Node.js, npm, the hosted runner and GitHub checkout are used externally. They are not packaged with the simulator. Review upstream notices if distributing a toolchain or runner image.

The CI workflows use MIT-licensed [checkout](https://github.com/actions/checkout/blob/v7.0.1/LICENSE), [setup-node](https://github.com/actions/setup-node/blob/v7.2.0/LICENSE), [upload-pages-artifact](https://github.com/actions/upload-pages-artifact/blob/v5.0.1/LICENSE) and [deploy-pages](https://github.com/actions/deploy-pages/blob/v5.0.1/LICENSE). The workflow files pin the versions. Preserve upstream copyright and permission notices if redistributing copies or substantial portions.
