---
name: runtime-content-library
description: Apply KnightOnAir's runtime content library rules when creating or changing dynamic 3D content, combat effects, projectiles, smoke, debris, anchors, or 2D HUD and overlay components.
---

# Runtime Content Library

Use this skill for any new or refactored dynamic content in KnightOnAir, including runtime aircraft instance visuals, weapons, projectiles, muzzle effects, impact effects, smoke, debris, terrain-facing markers, HUD elements, radar contacts, labels, overlays, and reusable icons. Use the aircraft-reference-pipeline skill for the aircraft variant's source evidence, measured geometry, H5 review and dedicated builder before this runtime skill is applied.

This skill is not the primary workflow for creating or regenerating a real aircraft variant. When a task mentions a new aircraft, a rebuilt aircraft, a three-view plate, H5 data, source measurements, contours, sections, part placement or a dedicated builder, route the task to `aircraft-reference-pipeline` and stop at the runtime boundary. Load this skill only for the post-approval handoff that registers an accepted builder or implements runtime effects, anchors, resource leases and instance lifecycle.

Follow the existing design contract before tuning visual intensity. Trace a missing effect through its source event, configured part, local anchor, material, pool and lifetime, then restore the prescribed behavior. Do not introduce extra particles, repeated emitters, longer lifetimes or additional effect layers only to amplify a symptom. New visual output requires a corresponding documented damage state, event, anchor or lifecycle rule.

Read the governing spec before changing code.

- Read openspec/specs/rendering/runtime-content-library/spec.md.
- Read the related rendering, weapons, damage, HUD, or combat behavior spec when the change crosses that boundary.
- Inspect existing catalogs, factories, pools, anchor utilities, and event types before adding a new helper.

Classify every requested object into one of three libraries.

- The 3D content library owns runtime-shared geometry resources, static materials, aircraft factories for registered variant builders, projectile geometry, scene nodes, and local three-dimensional anchors.
- The effects library owns effect profiles, emissive bursts, emissive particles, smoke, sparks, impact residue, trails, explosions, and debris.
- The 2D content library owns DOM or SVG components, HUD view models, icons, labels, radar contacts, edge threats, feedback lists, buttons, and overlays.

Keep simulation independent from Three.js and DOM.

- Simulation produces state, public events, and pure effect requests.
- Rendering consumes those events and requests.
- UI consumes view models and public events.
- Effects must not directly modify health, parts, flight state, or other simulation state.

Use content IDs and pure data descriptors. Do not place Three.js objects, DOM nodes, mutable uniforms, or runtime state in data configuration.

## Aircraft reference boundary

For a real aircraft variant, this skill owns the runtime boundary after the aircraft-reference-pipeline gates have passed. It covers the `AircraftFactory` entry point, model registration, `ContentCatalog` leases, local anchor resolution, effect-site registration, damage surfaces, gameplay fittings, instance updates and disposal.

The aircraft-reference-pipeline and the variant directory own the historical and measured source material. That includes original image paths, panel registration, independent raw traces, corrected contours, stations, sections, part boundaries, evidence, H5 revisions, discrepancy decisions, mesh overlay acceptance records and the dedicated variant builder. Those records and decisions must not be moved into this shared runtime library.

`AircraftFactory` may call only a registered dedicated builder whose profile has passed the required stage gates. `ContentCatalog` caches resources explicitly requested by that builder. It must not infer an aircraft silhouette, select geometry from a family or era, or create a default model for an unknown variant. `aircraftFittings.ts` may assemble configured gameplay equipment that the dedicated builder leaves to the runtime boundary, but it cannot replace historically measured airframe geometry or an H5-approved part.

Do not add branches keyed by aircraft ID, profile name, family or era to choose reference geometry, measurements, stations, anchors, damage ownership or acceptance data. When a variant needs a new structural record or runtime capability, extend that variant's directory and return to the reference-pipeline stage that owns the missing record before registering the builder.

Use shared local anchors for parts, weapon mounts, engine outlets, smoke, hit effects, and detachable debris. Resolve world transforms through the common anchor transform with actor position, heading, bank, local height, local rotation, and inherited velocity.

## Aircraft effects

Project contacts and sample fallback holes only on surfaces marked for damage on configured major assemblies. Filter out rigging, thin rods and fittings even when they share a parent part with eligible skin or carry airflow anchors. Verify that a shot through rigging alone leaves no hole and a subsequent wing contact places one on the wing.

For aircraft effects, use the [aircraft effects guide](../../../docs/RENDERING_GUIDE.md#飞机-3d-low-poly-特效制作与验收) to select the low-poly shape, driving state and acceptance scene. Resolve the generated part-local airflow landmarks, including weaker but clearly visible streams from protruding points. Drive piston and jet effects from effective throttle and boost, and wing flow from acceleration and turn load. Consume each successful gunshot once for its 3D muzzle sphere, individual smoke puff and configured casing port.

Track surface damage by aircraft instance, part and hole. Place a small black faceted mark at each distinct damaged surface site and emit its smoke or fire from that same pose. Keep each site independently addressable through banking, repair and detachment. Keep the flame root at the hole, follow it with dense smoke, and release emitted smoke into world space. Check two holes on one part, a detached smoking fragment and a clean reset under bounded pool usage.

Use the hit-time pose to map a usable contact onto the damaged surface. Only when that fails, sample a random point on the attributed part's damageable surface. If attribution is missing, sample from attached parts damaged by that event. Treat blast and actor centers as fallback coordinates. Select once when the hole opens and share that local pose across its mark, smoke and flame.

## Reuse and lifecycle

- Cache static geometry, base materials, and reusable textures by content ID.
- Use bounded pools or instance batches for bullets, trails, glow bursts, particles, smoke, sparks, rings, debris, and repeated HUD nodes.
- Give pooled objects an explicit reset and release path.
- Preserve per-entity dynamic state when using shared geometry or materials.
- Add low-quality fallback behavior for particle-heavy effects.
- Define disposal ownership so an instance cannot dispose shared resources.

When an existing path creates the same kind of content directly, move the creation through the matching library instead of adding another parallel factory. Update the relevant OpenSpec when a new reusable content category, anchor type, pool, event, or lifecycle rule is introduced.

For detailed boundaries and examples, read references/architecture.md.

