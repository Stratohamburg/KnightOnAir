# Phase 4 · Dedicated 3D model generation

## Purpose

Generate and accept the aircraft-specific mesh from the passed H5 profile. This phase cannot repair research or H5 gaps.

## Inputs

- A profile with `stage3.status = passed` and an approved H5 revision.
- Corrected contours, sections, module boundaries, parent relationships, effect landmarks and generation gate.
- The runtime handoff summary in this document and the applicable OpenSpec scenarios. Runtime library documentation is consulted only after the mesh and overlay checks pass.
- The module-edge record for projected boundary comparison and the stage 4 portions of the three-view checklist.

## Procedure

1. Create the variant-specific builder entry from the exact aircraft ID. Keep it outside the runtime registry until the geometry review passes. Do not use a family, era or generic fallback builder.
2. Read geometry from the approved profile's corrected contours and sections. Use shared mesh algorithms only when all variant measurements are passed as explicit inputs.
3. Preserve stable part IDs and parent relationships in the model. Derive collision regions, local anchors, weapon mounts, engine outlets, airflow landmarks and damage surfaces from the same approved part boundaries.
4. Generate the assembled mesh from the approved variant data. The geometry pass may use shared low-level mesh algorithms, but it must receive all variant measurements explicitly.
5. Render the assembled mesh in registered front, side and plan orthographic views. Overlay it against the passed H5 plate at the same scale, datum and pose.
6. Record maximum edge deviations, sections, openings, joins, part ownership, anchor positions and effect origins. Check the model at normal battle-camera distance and in the 360 × 640 viewport.
7. If any mesh, anchor, collision or effect result disagrees with the approved H5 data, close stage 4 and return the discrepancy to phase 2 or phase 3. Do not patch the model with an unrecorded offset or a generic fitting.
   Follow the skill's error-to-lesson protocol for the discrepancy before reopening stage 4. Record the variant finding, promote a reusable cause to `LESSONS_LEARNED.md`, link its `ARP-L###` ID from `profile.ts`, and pass the prevention check.
8. Complete the geometry, assembly, damage ownership, readability and mesh-acceptance portions of the three-view checklist. Record the final result and measured deviations in `acceptance.ts`.
9. After the geometry review is complete, perform the runtime handoff. Register the dedicated builder in `AircraftFactory`, acquire shared resources through `ContentCatalog`, resolve approved local anchors and effect sites, and verify normal instance disposal. These operations consume approved variant data and cannot add or repair geometry.
10. Open the production gate only after mesh overlays, runtime handoff, damage ownership, anchors, effects and combat-view checks pass. Set `stage4.status = passed`.

## Deliverables

- Dedicated model registration and builder.
- Assembled mesh using the approved profile.
- Front, side and plan mesh overlays.
- Mesh acceptance, discrepancy log, anchor and effect checks.
- Explicit production-gate decision.

## Pass criteria

Stage 4 passes only when the assembled mesh matches the approved H5 plate within recorded tolerances, every configured part and anchor has the approved owner, the post-approval runtime handoff works without adding geometry, and the combat-view checks pass. Set `stage4.status = passed` and open the production gate.

## Failure and return

Return to phase 3 for silhouette, section, station, topology or locator discrepancies. Return to phase 2 for source or evidence disputes. Return to phase 1 for schema or identity problems. A model with an unresolved discrepancy remains unavailable.
