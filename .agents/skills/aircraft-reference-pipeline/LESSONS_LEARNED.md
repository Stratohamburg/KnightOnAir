# Aircraft Reference Pipeline Lessons Learned

This file is the reusable experience ledger for the aircraft-reference workflow. It records mistakes that can recur across variants and the checks that prevent them. It does not replace the four phase documents, the profile template, the module-edge record or the three-view checklist. Those documents define the gates. This ledger records why a rule exists and how to verify it.

## Ownership

- A fact about one aircraft, source panel, contour, station or mesh remains in that variant's `evidence.ts`, `sections.ts`, `acceptance.ts` or `discrepancyLog`.
- A lesson that applies to multiple variants belongs in this file with a stable `ARP-L###` ID.
- A lesson that changes a required workflow becomes a normative rule in `SKILL.md` or the owning phase document. Keep the lesson ID in the rule's explanation and in the affected profile's `lessonRefs`.
- A validator, checklist item or regression test is the executable prevention for a lesson. A prose reminder without a check is incomplete.

## Required lesson record

Every promoted lesson records all of these fields.

| Field | Required content |
| --- | --- |
| ID | Stable `ARP-L###` identifier that is never reused |
| Trigger | The review finding, user correction, failed test or rejected gate that exposed the problem |
| Scope | Affected phase and whether the lesson is variant-local or reusable |
| Root cause | The process or boundary failure that produced the result |
| Rule | The behavior required from future work |
| Executable check | Validator, checklist item, test or gate condition that can fail |
| Promotion | The file changed when the rule became normative |
| Status | `recorded`, `promoted` or `verified` |

## Reusable lessons

| ID | Trigger | Scope | Root cause | Rule | Executable check | Promotion | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ARP-L001` | Multiple variants were represented by a centralized geometry/specification table. | Stage 1 and shared-boundary review | Variant ownership was separated from the data that made the geometry decision. | Keep every variant's measurements, geometry, evidence and acceptance in its own directory. Shared code may only consume explicit variant data. | Profile-stage validator rejects centralized multi-variant spec patterns and shared generation files containing variant IDs. | `SKILL.md`, profile template, `validate-profile-stages.mjs` | verified |
| `ARP-L002` | A second generation pass reused a family or generic template instead of the reviewed Spitfire/Dr.I evidence process. | Stages 1–3 | Example output was treated as a reusable geometry source. | Use the exact variant profile, registered panels, independent traces, evidence matrix and H5 gate before model work. | Stage ledger, required profile artifacts, source-panel and contour checks. | `SKILL.md`, phase 1–3 documents | verified |
| `ARP-L003` | Runtime content-library guidance was used while source and H5 decisions were still open. | Stages 1–3 | Runtime assembly concerns were allowed to fill missing research records. | Use `aircraft-reference-pipeline` as the sole workflow through stage 3. Enter runtime handoff only after mesh overlay acceptance. | Skill routing rule and phase 4 handoff boundary. | `SKILL.md`, runtime skill | verified |
| `ARP-L004` | Shared combatant and layout code still contained Dr.I, Ho 229, Spitfire or Zero geometry decisions. | Stage 4 and shared-boundary review | Variant geometry was left in the consumer instead of the variant directory. | Put part recipes, engine stations, wing segments and weapon offsets in the variant geometry record. Shared assembly reads explicit data. | Shared-boundary scan and no-variant-ID geometry checks. | `SKILL.md`, `validate-profile-stages.mjs` | verified |
| `ARP-L005` | Executable silhouette callbacks made a simulation snapshot fail with `DataCloneError`. | Stage 4 runtime and refit preview | A renderer hook was stored as enumerable profile data even though frames are cloned. | Keep profile records serializable. Attach executable hooks through the explicit non-enumerable registration helper and restore them before rendering. | Clone-based upgrade and UI tests plus the structured-clone-safe data rule. | `SKILL.md`, shared geometry helper | verified |
| `ARP-L006` | Rejected WWI traces confused drawing contents and used thumbnail coordinates. | Stages 2–3, projection and contour review | An image sheet was treated as a single projection or configuration. | Identify each panel, check the caption and follow one named visible boundary in native source pixels. Read each side independently. | WWI reference regression checks registered assets, crops, bilateral traces and withdrawn revisions. Inspect the named edge along its full run with the source layer on and off. | Phase 3 procedure and tests/ww1-reference-profiles.test.ts | promoted |
| `ARP-L007` | WWI rigging was drawn as load-bearing outlines and movable surfaces shared their parent path. | Stage 3 part ownership | An ink match did not establish the physical owner. | Follow both ends in the registered views. Split control surfaces along evidenced hinges, retain all-moving exceptions, and isolate rigging. | WWI profile tests check wire and control roles, independent aileron paths and the wing-warping exception. The H5 part-ownership checklist checks the visible edges against their source. | Phase 3 procedure, three-view-checklist.md and tests/ww1-reference-profiles.test.ts | promoted |
| `ARP-L008` | Rigging isolation passed with visible inner bays and overwing runs missing. | Stage 3 projection coverage | Checking the wires already drawn skipped untraced source lines. | Start at the fuselage and walk outward through each visible bay on both sides. Check the area above the upper wing and the plan projection. Mark the visible wire ends, hinges and occlusion limits in the corresponding panels. | Run the O/400 bilateral rigging regression and compare the isolated layer against the original at each bay. | three-view-checklist.md and tests/ww1-reference-profiles.test.ts | promoted |
| `ARP-L009` | A station fit missed an independent wheel axle on the SPAD XIII, and open or half-sections occurred in the M-9 and Camel sources. | Stages 2–3, cross-section review | A labelled drawing or a two-point fit alone did not establish variant, station and perimeter. | Qualify the configuration, link the station key, check a separate landmark when transferring stations and trace the visible boundary. | Compare the independent residual to drawing uncertainty and inspect the H5 overlay with the original visible. The WWI regression exercises partial sections and source selection. | Phase 2 source confirmation and tests/ww1-reference-profiles.test.ts | promoted |
| `ARP-L010` | Two differently encoded S-16 drawing archives contained identical plates, and two factory photographs with nearby captions depicted different assembly states. | Stage 2 source qualification | Archive identity and image identity were conflated. | Check the underlying image before counting independent evidence or declaring a caption conflict. | Compare dimensions and decoded grayscale pixels page by page for matching monochrome scans. For different crops or frames, check visible assemblies against both captions. | Phase 2 source confirmation and the S-16 discrepancy record | promoted |

## Promotion procedure

1. Stop at the stage where the problem was found. Record the concrete mismatch in the variant-owned discrepancy or acceptance record, including view, configuration, evidence and measured result.
2. Decide whether the cause can recur on another variant. Keep a variant-only correction in the variant record. Promote a reusable cause to this file and assign the next unused ID.
3. Convert the lesson into an executable prevention. Update the owning skill or phase rule, validator, checklist or regression test. Record the changed path in the `Promotion` field.
4. Add the lesson ID to the affected variant profile's `lessonRefs`. A profile can use an empty list when no reusable lesson applies. The reference points to this file and does not replace the local discrepancy record.
5. Re-run the validator and the checks named by the lesson before reopening the stage gate. A lesson without a passing prevention check keeps the current stage `rejected` or `in-progress`.
6. During later reviews, mark the lesson `verified` only after the prevention check has passed on a different variant or configuration. Update the lesson record when the check changes.

## Review rule

User corrections, rejected gates, failed tests, unexpected overlays, clone failures, shared-boundary violations and undocumented approximations are all lesson triggers. Do not close such a finding with a local code edit alone. The finding must have a variant record, a reusable lesson decision and an executable prevention outcome before the relevant gate can pass.
