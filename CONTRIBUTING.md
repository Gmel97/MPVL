# Contributing to MPVL

MPVL is a free, community-driven, source-available educational project. We welcome bug reports, scientific corrections, documentation, new modules and ongoing maintenance. Read the [disclaimer](DISCLAIMER.md) and [license](LICENSE) first.

## Contribution policy

By submitting a contribution to Medical Physics Virtual Lab
(MPVL), you agree to license your contribution under the
PolyForm Noncommercial License 1.0.0. You confirm that you
have the necessary rights to submit the contribution and
that it does not contain unauthorized proprietary or
copyrighted material. Contributors retain copyright
ownership of their respective contributions.

There is no copyright assignment or separate contributor agreement. Dependencies retain their own terms.

## From idea to review

1. Open an issue for a bug, correction or proposal. Use synthetic cases only. Never submit confidential information, identifiable patient data or private records, even in logs or screenshots. For ongoing maintenance, describe which features you can test and support.
2. Fork the public repository, clone your fork and create a branch with `git switch -c feature/short-description`. Discuss major modules first. Describe the learning goal, apparatus, controls, expected observations, failure cases and limits.
3. With Node.js 24, run `npm ci`. Edit source files and documentation. Add independent numerical examples with units, frame conventions and edge cases for physics changes. Record the evidence in [REFERENCES.md](REFERENCES.md) and assumptions in [PHYSICS.md](PHYSICS.md).
4. Run `npm run licenses` and `npm test`. Exercise affected controls, movement, readouts and reset in both builds, including CPU and WebGL where available. Report unavailable checks and include regenerated tracked files from `dist/`.
5. Commit a focused change, push your branch to your fork and open a pull request against main. Complete the checklist, link related issues, explain the validation and respond to review.

## Rights and scientific integrity

Develop original code, generic equipment, interfaces, diagrams, animations and teaching materials from documented principles. Do not reverse-engineer commercial products or use proprietary code, screens, CAD, textures, training materials or copied textbook content. Shared functionality alone does not imply copying. Public access, educational purpose and noncommercial use do not establish permission or fair use.

Identify third-party origins, exact versions, changes, permissions, license text and redistribution duties in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Include all required notices in both builds. Prefer permissive licenses. Seek human review before integrating restricted, copyleft, ambiguous or potentially incompatible materials. Cite facts separately from incorporated assets. Review AI-assisted work for originality, licensing, accuracy and reproducibility and describe its use in the PR.

For novel workflows, especially automated assessment, patient simulation, planning optimization and troubleshooting, review public patent claims where practical. Record jurisdiction, status, similarities, differences and unresolved issues in [IP_AUDIT.md](IP_AUDIT.md). Escalate concerns before integration. Independent creation and free access do not establish patent clearance.

## Publishing updates

See the [Pages release procedure](.github/PAGES.md) for branch protection, verification and manual publication from main.
