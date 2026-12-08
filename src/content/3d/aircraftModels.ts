import * as THREE from "three";
import { pioneerReviewModel } from "./pioneerReviewModels";
import { AIRFRAMES, type Airframe } from "../../data/aircrafts";
import type { Part, Player, Enemy } from "../../simulation/types";
import { AIRCRAFT_REFERENCES, aircraftReferenceByFrameId, type AircraftReference } from "../../data/aircraftReferences";
import { bristolF2bReviewPlate } from "../2d/bristolF2bReviewPlate";
import { caproniCa33ReviewPlate } from "../2d/caproniCa33ReviewPlate";
import { fokkerEiiiReviewPlate } from "../2d/fokkerEiiiReviewPlate";
import { gothaGvReviewPlate } from "../2d/gothaGvReviewPlate";
import { grigorovichM9ReviewPlate } from "../2d/grigorovichM9ReviewPlate";
import { handleyPageO400ReviewPlate } from "../2d/handleyPageO400ReviewPlate";
import { nieuport17C1ReviewPlate } from "../2d/nieuport17C1ReviewPlate";
import { sikorskyS16ReviewPlate } from "../2d/sikorskyS16ReviewPlate";
import { sopwithCamelF1ReviewPlate } from "../2d/sopwithCamelF1ReviewPlate";
import { spadXiiiC1ReviewPlate } from "../2d/spadXiiiC1ReviewPlate";
import { fokkerDviiReviewPlate } from "../2d/fokkerDviiReviewPlate";
import { felixstoweF2aReviewPlate } from "../2d/felixstoweF2aReviewPlate";
import { aircraftTracePlate } from "../2d/aircraftTracePlate";
import { fokkerReviewPlate } from "../2d/fokkerReviewPlate";
import { buildHo229Model } from "./ho229Model";
import { ho229ReviewPlate } from "../2d/ho229ReviewPlate";
import { createFighterPreview, fighterFrame } from "./pistonFighterModel";
import { spitfireVbSheet } from "../../data/aircraft-references/spitfire-vb/sheet";
import { zero21Sheet } from "../../data/aircraft-references/a6m2-21/sheet";
import { spitfireVbReviewPlate } from "../2d/spitfireVbReviewPlate";
import { a6m2ReviewPlate } from "../2d/a6m2ReviewPlate";
import { buildSpitfireVbModel } from "./spitfireVbModel";
import { buildA6m2Model } from "./a6m2Model";
import { buildFokkerDr1Model } from "./fokkerDr1Model";
import { meteorF3ReviewPlate, meteorOverlayPanels } from "../2d/meteorF3ReviewPlate";
import type { OverlayPanel } from "./aircraftMeshOverlay";
import { meteorF3Id } from "../../data/meteorF3Sheet";
import { meteorF3Frame } from "../../data/meteorF3ModelSheet";
import { buildMeteorF3Model, createMeteorF3Preview } from "./meteorF3Model";
import vampire from "../../data/aircraft-references/vampire";
import { fb5Frame } from "../../data/vampireFb5Sheet";
import { buildVampireFb5Model, createVampireFb5Preview } from "./vampireFb5Model";
import type { ReferenceAircraft } from "./AircraftFactory";
import type { AircraftEffectSites } from "./aircraftEffectSites";
import spitfireVbProfile from "../../data/aircraft-references/spitfire-vb/profile";
import a6m2Profile from "../../data/aircraft-references/a6m2-21/profile";
import fokkerDr1Profile from "../../data/aircraft-references/fokker-dr1/profile";
import type { AircraftVariantProfile } from "../../data/aircraft-references/types";

export type AircraftVisualFrame = Omit<Pick<Airframe,
  "id" | "liveryId" | "name" | "role" | "color" | "accent" | "length" | "wingspan" | "shape" | "era" | "missionEra" | "geometryProfile" | "liftCenterY" | "liftCenterZ" | "airflowEffects"
>, "geometryProfile"> & { geometryProfile?: Airframe["geometryProfile"] | "meteorF3" | "vampireFb5"; geometry?: Airframe["geometry"] };

export interface AircraftModelContext {
  effectSites: AircraftEffectSites;
  actor: Player | Enemy | ReferenceAircraft;
  frame: AircraftVisualFrame;
  handledParts: Set<string>;
  partRoot(part: Part): { root: THREE.Group; material: THREE.ShaderMaterial };
  geometry<T extends THREE.BufferGeometry>(key: string, create: () => T): T;
  paint(color: string, accent?: boolean): THREE.ShaderMaterial;
  mesh(geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D, x?: number, y?: number, z?: number): THREE.Mesh;
  registerPropeller(mesh: THREE.Mesh, part: Part, direction?: number): void;
  partPaint(part: Part, color: string): THREE.ShaderMaterial;
}

export type AircraftModelBuilder = (context: AircraftModelContext) => void;

interface AircraftModelRegistration {
  reviewPlate?: (blockedReason?: string) => string;
  overlayPanels?: readonly OverlayPanel[];
  preview?: { frame: AircraftVisualFrame; create: () => ReferenceAircraft };
  model?: {
    profileId: NonNullable<AircraftVisualFrame["geometryProfile"]>;
    build: AircraftModelBuilder;
    buildFittings?: boolean;
    approval?: NonNullable<AircraftReference["pipeline"]>;
  };
}

function gateVariantRegistration(profile: AircraftVariantProfile, registration: AircraftModelRegistration): AircraftModelRegistration {
  return {
    ...registration,
    preview: profile.stageLedger.stage3.status === "passed" ? registration.preview : undefined,
    model: profile.stageLedger.stage4.status === "passed" ? registration.model : undefined,
  };
}

// A plate may be reviewed before its variant has an approved mesh builder.
const aircraftModels = new Map<string, AircraftModelRegistration>([
  ["bristol-f2b", { reviewPlate: bristolF2bReviewPlate }],
  ["caproni-ca33", { reviewPlate: caproniCa33ReviewPlate }],
  ["fokker-eiii", { reviewPlate: fokkerEiiiReviewPlate }],
  ["gotha-gv", { reviewPlate: gothaGvReviewPlate }],
  ["grigorovich-m9", { reviewPlate: grigorovichM9ReviewPlate }],
  ["handley-page-o400", { reviewPlate: handleyPageO400ReviewPlate }],
  ["nieuport-17-c1", { reviewPlate: nieuport17C1ReviewPlate }],
  ["sikorsky-s16", { reviewPlate: sikorskyS16ReviewPlate }],
  ["sopwith-camel-f1", { reviewPlate: sopwithCamelF1ReviewPlate }],
  ["spad-xiii-c1", { reviewPlate: spadXiiiC1ReviewPlate }],
  ["fokker-dvii", { reviewPlate: fokkerDviiReviewPlate }],
  ["felixstowe-f2a", { reviewPlate: felixstoweF2aReviewPlate }],
  [fb5Frame.id, {
    reviewPlate: () => aircraftTracePlate(vampire.study),
    preview: { frame: fb5Frame, create: createVampireFb5Preview },
    model: { profileId: "vampireFb5", build: buildVampireFb5Model },
  }],
  [spitfireVbSheet.assembly.frameId, gateVariantRegistration(spitfireVbProfile, {
    reviewPlate: spitfireVbReviewPlate,
    preview: { frame: fighterFrame(spitfireVbSheet), create: () => createFighterPreview(spitfireVbSheet) },
    model: { profileId: "spitfireVb", build: buildSpitfireVbModel, buildFittings: true },
  })],
  [zero21Sheet.assembly.frameId, gateVariantRegistration(a6m2Profile, {
    reviewPlate: a6m2ReviewPlate,
    preview: { frame: fighterFrame(zero21Sheet), create: () => createFighterPreview(zero21Sheet) },
    model: { profileId: "zero21", build: buildA6m2Model, buildFittings: true },
  })],
  ["stingray_16", { reviewPlate: ho229ReviewPlate, model: { profileId: "ho229V2", build: buildHo229Model } }],
  ["heron_09", gateVariantRegistration(fokkerDr1Profile, { reviewPlate: fokkerReviewPlate, model: { profileId: "fokkerDr1", build: buildFokkerDr1Model } })],
  [meteorF3Id, {
    reviewPlate: meteorF3ReviewPlate,
    overlayPanels: meteorOverlayPanels,
    preview: { frame: meteorF3Frame, create: createMeteorF3Preview },
    model: { profileId: "meteorF3", build: buildMeteorF3Model },
  }],
]);

for (const { frameId, study } of AIRCRAFT_REFERENCES) {
  if (frameId && study && !aircraftModels.has(frameId)) {
    const frame = AIRFRAMES.find(candidate => candidate.id === frameId);
    const review = frame && study.modelNote ? pioneerReviewModel(frame) : undefined;
    aircraftModels.set(frameId, { reviewPlate: () => aircraftTracePlate(study), ...review });
  }
}

export const aircraftReviewPlate = (frameId: string) => aircraftModels.get(frameId)?.reviewPlate;
export const aircraftReferencePreview = (frameId: string) => aircraftModels.get(frameId)?.preview;
export const aircraftOverlayPanels = (frameId: string) => aircraftModels.get(frameId)?.overlayPanels;

export function resolveAircraftModel(frame: AircraftVisualFrame) {
  const registration = aircraftModels.get(frame.id);
  if (!registration) return { error: "缺少该机型的专属 H5 图板与装配器" };
  const reference = aircraftReferenceByFrameId(frame.id);
  if (frame.geometryProfile === "pioneerReview" && reference?.study?.modelNote &&
      registration.model?.profileId === frame.geometryProfile && registration.preview?.frame.id === frame.id)
    return { model: registration.model };
  if (reference?.study?.pending) return { error: reference.study.pending };
  const pipeline = reference?.pipeline ?? registration.model?.approval;
  if (!pipeline?.evidenceMatrix?.length) return { error: "缺少该机型的几何证据记录" };
  const pending = pipeline.evidenceMatrix.filter(({ status }) => status === "unresolved" || status === "estimate");
  if (pending.length) {
    const modules = [...new Set(pending.map(({ module }) => module))];
    return { error: `三维几何待核对 · ${modules.join("、")}` };
  }
  if (!pipeline.generatedFromApprovedSheet) return { error: "三维生成所需的 H5 特征尚待确认" };
  const { model } = registration;
  if (!model || model.profileId !== frame.geometryProfile || (!registration.preview && !frame.geometry))
    return { error: "缺少该机型的专属几何资料或装配器" };
  return { model };
}
