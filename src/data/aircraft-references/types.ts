export const REFERENCE_ERAS = {
  pioneer: "航空萌芽期",
  ww1: "一战",
  ww2: "二战",
  earlyJet: "早期喷气",
} as const;

export type ReferenceEra = keyof typeof REFERENCE_ERAS;

/** Source-pixel paths on a qualified drawing. Crops retain its orientation and datum. */
export interface AircraftTraceStudy {
  source: string;
  credit: string;
  image: string;
  size: [number, number];
  panels: Array<{
    label: string;
    crop: [number, number, number, number];
    projection?: { view: "top" | "side" | "front"; origin: [number, number]; scale: number; angle?: number };
    datum?: { axis: "x" | "y"; at: number; points: Array<[number, number]> };
    traces: Array<[part: string, path: string, kind: "skin" | "body" | "strut" | "wire" | "opening"]>;
    detail?: { image: string; size: [number, number]; source: string; credit: string };
  }>;
  readings: string[];
  pending: string;
  /** Reviewer-authorized approximation for the inspection mesh. */
  modelNote?: string;
}

export interface ReferencePhoto {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  source: string;
}

export interface ReferenceModule {
  key: string;
  label: string;
  slot: string;
  detail: string;
}

export interface ReferenceEvidenceRow {
  module: string;
  decision: string;
  primarySource: "three-view" | "photo" | "reviewer-constraint";
  sourceLocation: string;
  confirmingViews: Array<"front" | "side" | "top">;
  value: string;
  status: "measured" | "photo-supported" | "review-constrained" | "estimate" | "unresolved";
  note?: string;
}

export interface AircraftReference {
  id: string;
  era: ReferenceEra;
  frameId?: string;
  legacyFrameId?: string;
  prototype: string;
  chineseName: string;
  period: string;
  role: string;
  match: number | null;
  matchLabel: string;
  summary: string;
  structuralNotes: string[];
  modules: ReferenceModule[];
  build?: {
    quality: string;
    quantity: string;
    headline: string;
    detail: string;
  };
  threeView?: {
    src: string;
    alt: string;
    source: string;
    note: string;
    fileName?: string;
    variant?: string;
    viewCoverage?: string;
    dimensions?: string;
    loading?: "verified" | "pending";
  };
  photos: ReferencePhoto[];
  study?: AircraftTraceStudy;
  pipeline?: {
    generatedFromApprovedSheet?: boolean;
    envelope: {
      length: number;
      wingspanToLength: number;
      maxFuselageWidthToLength: number;
      maxFuselageHeightToLength: number;
      cockpitStationToLength: number;
      wingRootStationToLength: number;
      tailStationToLength: number;
    };
    architecture: {
      layout: "conventional" | "twinBoom" | "flyingWing";
      fuselage: "tube" | "integratedWing";
      mainCenterline: string;
      secondaryCenterlines: string[];
      wingRelation: "branch" | "parallel" | "vertical" | "longitudinal";
      tailRelation: string;
    };
    edgeRecords: Array<{
      module: string;
      leading: string;
      trailing: string;
      seam: string;
      span: number;
      rootChord: number;
      tipChord?: number;
      sweep: number;
      station: string;
      clearance: string;
    }>;
    evidenceMatrix?: ReferenceEvidenceRow[];
    discrepancyLog: Array<{
      view: "front" | "side" | "top";
      mismatch: string;
      classification: "source" | "silhouette" | "topology" | "module" | "assembly" | "camera";
      change: string;
      evidence: string;
    }>;
  };
}

export type AircraftStageStatus = "blocked" | "in-progress" | "ready-for-review" | "passed" | "rejected";
export type AircraftGateStatus = "closed" | "open";

export interface AircraftStageRecord {
  status: AircraftStageStatus;
  revision: string;
  artifacts: string[];
  unresolved: string[];
  decision: string;
}

export interface AircraftSourcePanel {
  view: "front" | "side" | "plan";
  asset: string;
  dimensions: [number, number];
  crop: [number, number, number, number];
  rotation: number;
  orientation: string;
  origin: [number, number];
  scale: number;
  datum: string;
  lineWidth: string;
  status: "registered" | "pending";
}

export interface AircraftContourRecord {
  role?: "fixed" | "control" | "rigging";
  partLabel?: string;
  view: "front" | "side" | "plan";
  partId: string;
  side: "left" | "right" | "center";
  source: string;
  corrected: string;
  tolerance: string;
  evidence: string;
  disposition: "raw" | "corrected" | "pending";
}

export interface AircraftAcceptanceRecord {
  view: "front" | "side" | "plan" | "section";
  module: string;
  reference: string;
  measurement: string;
  tolerance: string;
  result: "passed" | "pending";
}

export interface AircraftVariantProfile extends AircraftReference {
  stageLedger: {
    stage1: AircraftStageRecord;
    stage2: AircraftStageRecord;
    stage3: AircraftStageRecord;
    stage4: AircraftStageRecord;
  };
  stage1: { identity: string; profilePath: string; schema: string };
  stage2: { sourceQualification: string; panelCount: number };
  stage3: { h5Revision: string; reviewDecision: string; symmetryDecision: string };
  stage4: { builder: string; acceptanceRevision: string; runtimeEntry: string };
  sourcePanels: Record<"front" | "side" | "plan", AircraftSourcePanel>;
  rawContours: AircraftContourRecord[];
  correctedContours: AircraftContourRecord[];
  evidenceMatrix: ReferenceEvidenceRow[];
  generationGate: { preview: AircraftGateStatus; production: AircraftGateStatus };
  h5Revision: { id: string; status: "research" | "h5-draft" | "approved"; userDecision: string; date: string };
  meshAcceptance: AircraftAcceptanceRecord[];
  /** Reusable pipeline lessons that were applicable while this profile was reviewed. */
  lessonRefs: string[];
}

/** In-progress reference records can own fewer than three registered projections. */
export interface AircraftResearchProfile extends Omit<AircraftVariantProfile, "sourcePanels"> {
  owner: string;
  supplementaryDrawing?: { image: string; source: string; note: string };
  sectionDrawing?: { image: string; source: string; note: string; stationImage?: string };
  pose: string;
  sourcePanels: Partial<Record<AircraftSourcePanel["view"], AircraftReviewedPanel>>;
  sheet: Partial<NonNullable<AircraftReference["pipeline"]>["envelope"]>;
  sections: Array<{ partId: string; station: string; points: [number, number][]; source: string; open?: boolean }>;
  moduleEdges: NonNullable<AircraftReference["pipeline"]>["edgeRecords"];
  symmetry: Array<{ partId: string; left: number; right: number; tolerance: number; decision: string }>;
  discrepancyLog: NonNullable<AircraftReference["pipeline"]>["discrepancyLog"];
  effectLandmarks: Array<{ id: string; owner: string; origin: [number, number, number]; evidence: string }>;
  damageOwnership: Array<{ partId: string; owner: string; evidence: string }>;
}

/** Points identify visible features on the original drawing, in source pixels. */
export interface AircraftReviewedPanel extends AircraftSourcePanel {
  reading: string;
  /** Paper-to-display transform shared by the original and all contour layers. */
  displayFrame?: { size: [number, number]; matrix: [number, number, number, number, number, number] };
  landmarks: { point: [number, number]; label: string }[];
  /** Paper boundary isolating this projection where adjacent views share its crop. */
  mask?: [number, number][];
}
