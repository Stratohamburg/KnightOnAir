import type { FighterSheet } from "./fighterSheet";
import type { Point3 } from "../../../content/3d/anchors";
import type { CenterlineMount } from "../../../simulation/CenterlineLayout";

export type AircraftGeometryProfileId =
  | "fokkerDr1"
  | "ho229V2"
  | "spitfireVb"
  | "zero21"
  | "pioneerReview"
  | "meteorF3"
  | "vampireFb5";

export type GeometryPlanform = "tapered" | "nearRectangular" | "elliptical" | "swept" | "flyingWing";
export type GeometryWingProfile = "straight" | "up" | "down" | "gull" | "inverted-gull";

export interface GeometrySilhouettePart {
  id: string;
  role?: string;
  side?: number;
  x: number;
  y?: number;
  z: number;
  silhouette?: { x: number; y: number; z: number }[][];
  centerline?: { lineId?: string; segmentRole?: string; segmentLength?: number };
}

export interface GeometrySilhouetteContext {
  parts: readonly GeometrySilhouettePart[];
  wingspan: number;
  length: number;
  wingLength: number;
  sideWingspans?: { left: number; right: number };
  lineExtension: (lineId: string) => number;
}

export type GeometrySlot = "center" | "leftWing" | "rightWing" | "tail" | "nose" | "bottom" | "top";

export interface GeometryWingSegment {
  id: string;
  parentId: string;
  side: -1 | 1;
  slot: "leftWing" | "rightWing";
  role: "root" | "main" | "tip";
  lineId: string;
  healthShare: number;
  weight: number;
  lift: number;
  detachable: boolean;
}

export interface GeometryPartData {
  id: string;
  kind?: string;
  parentId?: string;
  role: "body" | "wing" | "tail" | "engine" | "gun" | "bay" | "turret";
  slot: GeometrySlot;
  side: -1 | 0 | 1;
  x?: number;
  y?: number;
  z?: number;
  healthShare: number;
  damageTransfer: number;
  detachable: boolean;
  radius?: number;
  weight?: number;
  lift?: number;
  thrust?: number;
  centerline?: CenterlineMount;
  engineInstallation?: "tractor" | "pusher";
}

export interface GeometryEnginePlacement {
  x: number;
  y: number;
  z: number;
  side: -1 | 0 | 1;
  slot: GeometrySlot;
  parentId?: string;
  centerline?: CenterlineMount;
  outletOffset?: Point3;
  engineInstallation?: "tractor" | "pusher";
  healthShare: number;
  damageTransfer: number;
  thrust: number;
}

export interface GeometryFighterMount {
  sheet: FighterSheet;
  muzzleStation: number;
  muzzleY: number;
  muzzleX: number;
}

export interface GeometryParts {
  fighter?: GeometryFighterMount;
  wingSegments?: readonly GeometryWingSegment[];
  landingGear?: GeometryPartData;
  replacePart?: { fromId: string; with: GeometryPartData };
  nosePatch?: { kind?: string; parentId?: string; z?: number; centerline?: CenterlineMount };
  reparentWingParts?: boolean;
  enginePlacements?: readonly GeometryEnginePlacement[];
  primaryMount?: { count?: number; offset?: Point3; barrelSpacing?: number };
}

export type GeometrySilhouetteBuilder = (
  part: GeometrySilhouettePart,
  context: GeometrySilhouetteContext,
) => boolean;

export interface GeometryWingShape {
  rootX: number;
  y: number;
  z: number;
  span: number;
  chord: number;
  sweep: number;
  tipChord?: number;
  planform?: GeometryPlanform;
  profile?: GeometryWingProfile;
}

export interface GeometryWingLayerProfile {
  y: number;
  z: number;
  rootOffset?: number;
  spanScale?: number;
  chord?: number;
  tipChord?: number;
  sweep?: number;
  planform?: GeometryPlanform;
  profile?: GeometryWingProfile;
  bays?: readonly { role: "root" | "main" | "tip"; start: number; end: number }[];
  edge?: {
    leading: "straight" | "swept" | "elliptical";
    trailing: "straight" | "tapered" | "elliptical";
    root: "upper" | "center" | "lower" | "integrated";
  };
  edgeNote?: string;
}

export interface AircraftGeometryProfile {
  id: AircraftGeometryProfileId;
  layout: "conventional" | "twinBoom" | "flyingWing";
  fuselage: {
    construction: "tube" | "integratedWing";
    width: number;
    cockpitZ: number;
    sections: readonly (readonly [number, number, number])[];
  };
  wing: {
    rootZ: number;
    chord: number;
    tipChord: number;
    sweep: number;
    planform: GeometryPlanform;
    profile: GeometryWingProfile;
    tierGap: number;
    spanScale: number;
    layers?: readonly GeometryWingLayerProfile[];
  };
  tail: {
    kind: "single" | "twin" | "none";
    z: number;
    span: number;
    chord: number;
  };
  engine: {
    style: "propeller" | "jet";
    pusher: boolean;
  };
  parts?: GeometryParts;
  customSilhouette?: GeometrySilhouetteBuilder;
  upgradeMounts?: Readonly<Record<string, { x: number; y: number; z: number }>>;
  upgradeTailStation?: number;
}

/** Keep the executable renderer hook out of cloned simulation snapshots. */
export function withCustomSilhouette<T extends AircraftGeometryProfile>(profile: T, builder: GeometrySilhouetteBuilder): T {
  Object.defineProperty(profile, "customSilhouette", { value: builder, enumerable: false, configurable: true });
  return profile;
}
