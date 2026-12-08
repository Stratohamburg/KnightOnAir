---
name: aircraft-reference-pipeline
description: Build or review a variant-specific low-poly aircraft in KnightOnAir through four gated stages, from profile framework and source qualification to registered H5 three-view approval and dedicated 3D assembly.
---

# Aircraft Reference Pipeline

This skill uses four mandatory stages. Complete and pass each stage before starting the next one.

## Skill routing

When the task says to create, regenerate, migrate, review or complete a real aircraft variant, this skill is the sole primary workflow. This remains true when the requested deliverable includes a three-view plate, H5 data, a low-poly mesh, a builder, a factory registration or a playable aircraft.

Do not load or use the `runtime-content-library` skill while stages 1–3 are active. It cannot provide source evidence, measurements, contours, sections, part placement, H5 decisions or geometry. Do not use its catalog, fitting or factory guidance to fill a missing reference record.

Stage 4 first generates and accepts the variant-specific mesh from the passed H5 profile. Only after the geometry and mesh overlay checks are complete may the task enter the runtime handoff portion for model registration, leases, anchors, effect sites and lifecycle. If runtime implementation is a separate deliverable, switch skills at that handoff boundary and keep the approved variant data as the only geometry input.

| Stage | Name | Primary output | Gate to pass |
| --- | --- | --- | --- |
| 1 | Data framework initialization | Variant profile skeleton and stage ledger | Exact variant identity, profile path, schema and empty generation gate are recorded |
| 2 | Source collection and confirmation | Qualified sources and registered front, side and plan panels | Each required geometry decision has variant-specific evidence or an explicit unresolved record |
| 3 | Abstract three-view | Registered H5 plate with source overlays, raw traces, corrected contours and locators | User-reviewed H5 revision, symmetry disposition, sections and generation inputs are approved |
| 4 | 3D model generation | Dedicated builder, assembled mesh and acceptance evidence | Front, side and plan mesh overlays, anchors, damage ownership and combat-view checks pass |

Read the [profile template](references/aircraft-profile-template.md) before stage 1. For the active stage, read only its phase document, then read the next phase document after the current gate passes. The phase documents are [phase 1](references/phase-1-data-framework.md), [phase 2](references/phase-2-source-confirmation.md), [phase 3](references/phase-3-h5-three-view.md), and [phase 4](references/phase-4-3d-generation.md).

## Gate protocol

Every profile stores a stage ledger with `status`, `revision`, `artifacts`, `unresolved` and `decision` for all four stages. Use these states consistently.

- `blocked` means required input is missing. Do not begin the stage.
- `in-progress` means work is being performed. It is never permission to enter the next stage.
- `ready-for-review` means the stage artifacts are complete and waiting for review.
- `passed` means the required review decision is recorded. Only this state opens the next stage.
- `rejected` means the artifacts must return to the current stage. Do not work around the rejection in a later stage.

A later stage must not create, infer, repair or silently replace an artifact owned by an earlier stage. If a later review discovers a bad input, return the profile to the owning earlier stage, increment its revision, and close all dependent gates. Keep the preview and production model unavailable until stage 3 passes.

## Error-to-lesson protocol

Every user correction, rejected gate, failed test, unexpected overlay, clone failure, shared-boundary violation or undocumented approximation is a lesson trigger. Stop at the current stage and record the concrete variant finding in its `evidence.ts` discrepancy log or `acceptance.ts` record. Then classify the cause. A variant-only fact stays in that variant directory. A reusable process or architecture cause receives the next `ARP-L###` entry in [LESSONS_LEARNED.md](LESSONS_LEARNED.md).

Each promoted lesson must state its trigger, scope, root cause, rule, executable prevention, promotion path and status. Convert the prevention into a skill or phase rule, validator, checklist item or regression test. Add the lesson ID to the affected profile's `lessonRefs`, rerun the named prevention check, and only then reopen the stage gate. A prose reminder without a check does not close the finding. The lesson ledger records reusable experience. It does not replace variant evidence, the stage ledger or any of the three reference norms.

## Variant structure authority

Use [aircraft-profile-template.md](references/aircraft-profile-template.md) as the single source of truth for the canonical variant directory, required files, file responsibilities, companion review and model entries, and variant-local extension rules. Do not repeat or redefine that structure in a phase document or runtime source.

The review plate and model builder remain variant-specific. They may call shared low-level drawing, projection, mesh, catalog, anchor and effect utilities when those utilities consume explicit variant data. They must not select geometry through family defaults, profile conditionals or fallback aircraft.

## Shared boundary

Shared code is infrastructure only. The approved shared surface is limited to the profile and stage-ledger types, source-panel types, coordinate registration and conversion helpers, SVG or Three.js primitive drawing and mesh algorithms, mesh-overlay measurement helpers, `ContentCatalog` leasing, anchor parsing and resolution, effect-site registration, profile indexing and runtime registration interfaces, and validators. Shared code may accept a complete variant record as an argument and return derived geometry or presentation nodes.

Variant directories own the original image paths, crop and registration values, measured sheets, raw and corrected contours, sections, part boundaries, anchors, damage regions, effect landmarks, evidence matrix, H5 revision, discrepancy log, mesh overlay acceptance, and the builder entry point. A shared function must not contain a branch keyed by a variant ID, profile name, family name or era in order to choose geometry, materials, modules, stations, anchors or acceptance data. Move such values into the variant's `sheet.ts`, `contours.ts`, `sections.ts`, `evidence.ts` or `acceptance.ts`, then pass them explicitly.

Compatibility barrels may re-export a variant-owned file during migration. They cannot contain a second copy of the data and new internal imports must target the variant directory or the shared infrastructure file directly. Delete a compatibility barrel when its callers have migrated and no public compatibility requirement remains.

The examples establish a quality floor, not a template to copy. Every new profile must match or exceed the baseline in source registration, independent traces, module coverage, cross-view evidence, section records, symmetry disposition, H5 review and mesh acceptance. A more complex aircraft requires additional records for its extra engines, booms, floats, bays, controls, supports or stations. Removing an example aircraft must not remove any required type, validator, phase rule or renderer capability.

## Non-negotiable data rules

- Use one variant directory and one `profile.ts` per exact aircraft variant and depicted configuration. A dossier summary, model name or family label cannot stand in for a variant profile. Supporting files must remain inside that variant's directory.
- Keep profile and geometry records structured-clone-safe because simulation snapshots, refit previews and review comparisons clone the active frame. Measurements, contours, sections, stations, anchors and acceptance data must be plain serializable values. An executable renderer hook must be attached outside the cloneable record or made non-enumerable by an explicit registration helper, and the clone path must restore the approved hook before rendering.
- Apply the workflow extracted from the accepted Spitfire and Fokker Dr.I work. The process is defined by this skill, the phase documents and the profile template. Example aircraft files are evidence of the workflow and quality baseline only. The pipeline must remain complete and usable if those example files, IDs or registrations are removed. For stacked wings or open structural bays, add the station, rib, wing-bay and discrepancy records required by the variant.
- Register separate front, side and plan source panels before drawing geometry. Record source dimensions, crop, rotation, orientation, origin, scale, datum and line width. Render each registered original in the same coordinate container as its overlays.
- Trace bilateral contours independently before applying symmetry correction. Preserve raw readings, corrected contours, tolerance, evidence and user disposition.
- Keep source evidence, measured geometry, review constraints, gameplay annotations and generated mesh acceptance in separate fields. A gameplay approximation cannot silently become historical geometry.
- Shared renderers may traverse SVG, toggle layers, convert coordinates or interpolate explicitly supplied points. They may not generate aircraft geometry, default landmarks, default landing installations or cross-variant fallback content.
- A profile with missing panels, copied geometry, unregistered source, unresolved required fields, `h5-draft`, `estimate` or `unresolved` data cannot receive a preview or production builder.
- Every generated variant needs an explicit model registration and dedicated builder. Family or era builders cannot be used as fallbacks.

## Stop conditions

Stop at the current stage and record the reason when any of the following occurs.

- The exact variant or depicted pose is ambiguous.
- A required front, side or plan panel cannot be registered.
- A contour or module position comes from a shared formula instead of variant evidence.
- The raw bilateral readings were not captured before mirroring or correction.
- A section, opening, gap, attachment, engine axis, landing interface or part boundary has no supporting view, section, qualified photo or explicit review constraint.
- A user decision is required for a confirmed asymmetry and has not been recorded.
- A model is requested while stage 3 is not `passed`.
- Mesh, anchor, collision or effect review exposes a discrepancy with the approved H5 plate.

## Reference documents and use order

The four phase documents control stage entry and exit. The three reference documents below provide the records and checks used inside those stages.

| Reference document | Use it when | Main output or decision | Gate relationship |
| --- | --- | --- | --- |
| [aircraft-profile-template.md](references/aircraft-profile-template.md) | At stage 1 and whenever a later stage discovers a missing record field | Creates the variant directory, assigns file ownership, defines the ledger fields and identifies the records that each later stage must fill | A schema or ownership gap returns the profile to stage 1 and closes stages 2–4 |
| [module-edge-record.md](references/module-edge-record.md) | After stage 2 has qualified sources and before stage 3 finalizes H5 contours, then again while stage 4 compares the projected mesh | Converts source views into ordered module edges, stations, sections, gaps, parent seams and structural joins | Missing edge evidence keeps stage 3 blocked. A mesh edge mismatch returns to stage 2 or stage 3 |
| [three-view-checklist.md](references/three-view-checklist.md) | At the stage 3 H5 review and the stage 4 assembled-mesh review | Checks camera registration, evidence, symmetry, front / side / top views, module edges, runtime assembly, damage ownership, refits, low-poly readability and final acceptance | Any unchecked required item keeps the relevant gate closed. The final acceptance section is required before stage 4 passes |

Use the template first. Use the module-edge record after the required source panels and evidence rows exist. Use the checklist at the H5 review, then repeat the applicable sections after model assembly. A checklist item never authorizes a later stage by itself. The stage ledger in `profile.ts` records the decision that opens the gate.

## Existing early profiles

Existing profiles created before this four-stage workflow are research material until their stage ledger and artifacts satisfy these gates. Do not infer that a profile is approved because it has a `plate`, a `source` image or an `audit.status` field. In particular, do not use a generic path set split across multiple files as a stage 3 artifact.

Use the [profile template](references/aircraft-profile-template.md) before stage 1 work and whenever the profile schema changes. Use [module-edge-record.md](references/module-edge-record.md) after stage 2 source qualification and during stage 4 mesh comparison. Use [three-view-checklist.md](references/three-view-checklist.md) during the stage 3 H5 review and repeat its applicable assembly and acceptance sections during stage 4.
Run `node .agents/skills/aircraft-reference-pipeline/scripts/validate-profile-stages.mjs .` before entering a later phase and before registering a builder. The default command validates canonical variant directories. Use `--variant=<id>[,<id>...]` for a focused check and `--include-legacy` when auditing the remaining legacy dossier files. A legacy dossier is not a migrated variant profile and cannot open a preview or production gate. Do not weaken the validator to make an incomplete profile pass.
