# Phase 1 · Data framework initialization

## Purpose

Create the empty, variant-specific record that later stages will fill. This phase defines identity and data ownership. It does not collect evidence, draw contours or generate a model.

## Inputs

- User-requested aircraft variant and depicted configuration, if supplied.
- Repository guidance, OpenSpec scenarios, `docs/aircraft-profiles/README.md` and the profile template.
- Existing runtime frame and aircraft ID when the variant is already in the catalog.

## Procedure

1. Apply the [aircraft-profile-template](aircraft-profile-template.md) to create one variant record under `src/data/aircraft-references/<variant-id>/`. Use a stable ID that matches the configured aircraft ID. The template is the authority for required files and file ownership.
2. Add `parts/`, `anchors/`, `damage/`, `effects/` or `mesh-overlay/` only when the variant's review records need that separation. Each added directory belongs to this variant alone.
3. Record prototype, variant, production or service state, pose, gear state, control state, engine installation and starting loadout state.
4. Add a stage ledger with all four stages set to `blocked`, a profile revision, owner and artifact paths. Set preview and production generation to `closed`.
5. Add empty sections for `sourcePanels`, raw traces, corrected contours, module inventory, sections, evidence matrix, symmetry, effect landmarks, generation gate, mesh acceptance and discrepancy log.
   Add `lessonRefs: []` to `profile.ts`. Later corrections append applicable `ARP-L###` IDs after following the skill's error-to-lesson protocol.
6. Add only identifiers and empty records. Do not invent span, station, outline, gear, engine or section values to make the type compile.
7. Link the profile to the exact reference catalog entry. If the entry or model ID is absent, record the missing dependency and keep the stage blocked.
8. If the variant needs an artifact that the base seven-file layout cannot represent, add a named file or subdirectory under the variant directory during this phase. Record its ownership, schema and artifact path in `profile.ts` before source collection begins. A schema gap returns the profile to stage 1 and closes stages 2–4 until the record shape is defined.

## Deliverables

- One variant record created according to the profile template, with one `profile.ts` for one exact variant.
- Empty records in the required supporting files where the current phase has no approved values.
- Optional complexity directories owned by that same variant when their records need a separate review surface.
- Stage ledger with four independent gate states.
- Empty but typed records for all geometry and evidence sections.
- Explicit closed preview and production gates.
- Any variant-specific extension files required to represent the aircraft's structure, with their ownership recorded before stage 2.

## Pass criteria

Stage 1 passes only when the exact variant and pose are unambiguous, the profile has an independent file and ID, the record can represent all later artifacts, and no geometry value has been estimated to fill the skeleton. Record `stage1.status = passed`, the revision and the reviewer decision.

## Failure and return

Keep stage 1 `blocked` when the variant is ambiguous, the profile would need a shared family record, or the schema cannot represent a required artifact. If a later phase discovers that a field was never represented, return to stage 1 and close stages 2–4.
