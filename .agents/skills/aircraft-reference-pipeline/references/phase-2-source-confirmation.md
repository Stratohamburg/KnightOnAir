# Phase 2 · Source collection and confirmation

## Purpose

Turn the empty profile into a qualified evidence record. This phase establishes which sources are usable and registers the original panels. It does not draw the corrected H5 geometry and does not authorize a model.

## Inputs

- A stage 1 profile with `stage1.status = passed`.
- Variant-specific technical drawings, three-view sheets, photographs, museum or archive records and qualified technical references.
- The source qualification and panel registration tables in the profile template.
- The module-edge record for the boundaries and stations that must be supported by multiple views.

## Procedure

1. Collect sources for the exact variant and depicted configuration. Record the feature each source establishes and distinguish historical evidence from gameplay decisions.
   When a second archive or caption supplies apparent corroboration, establish whether the underlying plate or photograph is shared. Compare decoded pixels for lossless copies, or compare identifiable details and framing for crops or rescans. Cite one drawing once as geometry evidence. Distinct views on that drawing can still locate a feature. For plan and underside views, assign aircraft left and right from the viewing direction before pairing a landmark (ARP-L010).
2. Select or create separate front, side and plan panels. Record source dimensions, crop rectangle, rotation, orientation, panel origin, scale, datum and source line width for each panel.
3. Mark a panel `registered` only after its orientation, scale and datum can be reproduced. If a view is unavailable or ambiguous, keep that panel pending and record the missing evidence.
4. Build the variant-specific part inventory. Include structural modules, controls, cockpit, propulsion, landing arrangement, supports, cooling, armament, sensors and distinctive surface construction where applicable.
5. For each required geometry decision, add an evidence-matrix row with primary source, source location, confirming view, value and status. Use `measured`, `photo-supported`, `review-constrained`, `estimate` or `unresolved` honestly.
6. Identify sections and concealed attachments needed to distinguish the geometry. A value read from only one projection remains unresolved until a second view, section, qualified photo or explicit review constraint supports it.
   For a section on a separate plate, read the figure title, configuration, station letters and part depicted. Link both the section page and the page that locates the cuts. When transferring longitudinal positions between drawings, record the matching datums and test the mapping at an independently measured feature. Compare the residual in target pixels to the source reading and registration uncertainty. Record configuration applicability and station fit separately. Keep discrepant stations pending. Preserve the extent shown for partial frames, half-sections and openings through H5 review (ARP-L009).
7. Check bilateral evidence and note the independent center-plane datum, but preserve the detailed symmetry measurements for phase 3.
8. Mark unresolved fields explicitly. Do not fill them with family defaults or values copied from another aircraft.
9. Start the module-edge record for each active structural layer. Leave an edge unresolved when the required confirming view or supplementary source is missing.

## Deliverables

- Three independent source-panel records, or an explicit missing-panel record for each unavailable view.
- Source list with feature-level qualification.
- Variant-specific part inventory.
- Evidence matrix and unresolved-field list.
- Candidate section and concealed-attachment records.

## Pass criteria

Stage 2 passes only when all required panels are registered, every required geometry decision has evidence or an explicit unresolved record, the part inventory matches the selected configuration, and copied family geometry is absent. A pending required panel or unresolved architecture decision keeps `stage2.status = blocked` and stages 3–4 closed.

## Failure and return

Return to stage 1 if the profile cannot represent a required source or evidence artifact. Return to stage 2 from phase 3 when a contour, section or locator lacks source support. Never repair missing research by editing the H5 plate.
