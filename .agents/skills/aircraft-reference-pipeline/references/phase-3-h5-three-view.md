# Phase 3 · Abstract three-view and H5 approval

## Purpose

Create a reviewable, variant-specific H5 plate from the registered evidence. This is the only phase that approves abstract three-view geometry. It does not generate the production mesh.

## Inputs

- A stage 2 profile with `stage2.status = passed`.
- Registered front, side and plan panels in one reproducible coordinate system.
- Variant-specific evidence, section records and the profile template.
- The module-edge record and the stage 3 sections of the three-view checklist.

## Procedure

1. Render each registered original panel in the same SVG coordinate container as its datum and overlays. Keep source, corrected contours and raw traces as separate togglable layers.
2. Identify the view, depicted configuration and named part on the native image before tracing. Check for alternative half-wing variants, section insets, markings and overlaid projections (ARP-L006). Trace left and right bilateral contours independently in front and plan. Preserve source coordinates, ordered landmarks, station and tolerance for each raw trace.
3. Establish the center plane from an independent datum. Compare paired lateral offsets, front-view heights and plan-view stations. Record resolution, line width, registration uncertainty, tolerance, differences and disposition.
4. Create corrected contours only after the raw comparison. Mirror only when the evidence supports a symmetric correction. Keep the original traces visible through a layer toggle.
5. Use stable part IDs across front, side and plan. Give each major module its own contour or line, parent, locator, visibility state and evidence row. Add section or keyed detail panels for concealed or ambiguous geometry.
   For a disputed line, trace its visible endpoints and check their attachments in another projection or a photo of the same configuration. Record what identifies the line as rigging, a rigid member, a skin edge or a drawing annotation. At a superposition, identify the near part and record which other part it hides. Leave the hidden seam open if its position is unresolved. Use the evidenced pivot and moving perimeter to assign a control surface, including any balance ahead of the hinge. For wing warping or an all-moving tail, record the actual moving member and its attachment. Review ownership with the [isolation checks](three-view-checklist.md#part-ownership) (ARP-L007).
6. Record wing edges, hull or fuselage stations, nacelle boundaries, openings, supports, tail surfaces, controls, landing interfaces, propulsion axes and visible gaps with ordered landmarks. Do not use a generic path generator or a fit-to-view transform to hide bad coordinates.
7. Show the source visible and hidden. Check that the corrected plate remains legible without the source and that every overlay aligns with the registered original.
8. Record the active H5 revision, user review decision, confirmed asymmetry decisions, unresolved fields and generation gate. Keep preview and production generation closed until the review decision passes.
9. Complete the H5 portions of the three-view checklist. Record failed checks as discrepancies and return them to stage 2 when they require source evidence or to the current stage when they require contour or section correction.

## Deliverables

- H5 plate with three registered source overlays.
- Raw left and right traces and paired measurements.
- Corrected contours with stable part IDs.
- Component locators, module parents and section or keyed details.
- Symmetry disposition, evidence links, H5 revision and review decision.

## Quality floor and pass criteria

The accepted example profiles establish a minimum quality floor. A new profile passes only when it has at least the same evidence chain and review visibility, with additional records for any extra structure or installation in the variant. The reviewer must be able to trace every major visible decision from source panel to raw trace, corrected contour, locator, section or evidence row without relying on an example aircraft.

Stage 3 passes only when the user or designated reviewer approves the H5 revision, every required contour and section is measured, photo-supported or explicitly review-constrained, symmetry is within tolerance or has a recorded user decision, and the plate can be checked with the source both visible and hidden. Set `stage3.status = passed` and open only the stage 4 input gate.

## Failure and return

Keep stage 3 `ready-for-review` or `blocked` when source overlays are unregistered, raw traces are missing, locators have no evidence, or required geometry is estimated. Return to stage 2 when the missing information is source or evidence. Return to phase 1 when the profile schema cannot hold the artifact.
