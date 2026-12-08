import type { ReferenceEvidenceRow } from "../types";
import type { FighterPipelineDetails } from "../fighterReviewPipeline";

export const evidenceMatrix: ReferenceEvidenceRow[] = [
  { module: "main wing", decision: "left and right outer wing readings", primarySource: "three-view", sourceLocation: "registered front and plan panels", confirmingViews: ["front", "top"], value: "460-unit full span with independent bilateral readings", status: "measured" },
  { module: "cooling installation", decision: "right radiator and left oil cooler", primarySource: "reviewer-constraint", sourceLocation: "front panel and BM597 photo", confirmingViews: ["front", "side"], value: "right rectangular radiator about 29 units, left circular oil cooler about 11 units", status: "review-constrained" },
  { module: "pitot", decision: "single left-wing probe", primarySource: "photo", sourceLocation: "BM597 and front panel", confirmingViews: ["front", "top"], value: "single probe on aircraft left wing", status: "photo-supported" },
  { module: "aft fuselage", decision: "elliptical section", primarySource: "reviewer-constraint", sourceLocation: "stations 250 and 300", confirmingViews: ["side", "top"], value: "29.25×51.6 and 21×40.4 drawing units", status: "review-constrained" },
  { module: "wing armament", decision: "B-wing internal cannon fairings", primarySource: "three-view", sourceLocation: "plan panel markers at x=165 and x=335", confirmingViews: ["top", "front"], value: "two wing-root cannon fairings", status: "measured" },
];

export const discrepancyLog = [
  { view: "front" as const, mismatch: "left and right radiator openings were previously treated as a common cooler", classification: "module" as const, change: "kept right radiator, left oil cooler and left pitot as separate parts", evidence: "accepted Spitfire review" },
  { view: "top" as const, mismatch: "outer wing was previously represented by a generic tapered panel", classification: "silhouette" as const, change: "uses the registered bilateral elliptical contours and measured aileron boundary", evidence: "plan overlay" },
];

export const pipelineDetails = {
  architecture: {
    layout: "conventional", fuselage: "tube", mainCenterline: "propeller-to-tail",
    secondaryCenterlines: ["left-wing", "right-wing", "tail"], wingRelation: "branch", tailRelation: "tailplane and fin branch from aft fuselage",
  },
  edgeRecords: [{
    module: "elliptical main wing", leading: "independently traced front edge", trailing: "independently traced rear edge with aileron boundary",
    seam: "wing-root fairing ends at the visible outer edge", span: 230 / 390, rootChord: 107.6 / 390,
    tipChord: 67 / 390, sweep: 0, station: "plan readings x=20–221", clearance: "front and plan pair tolerance 2 units",
  }],
  evidenceMatrix,
  discrepancyLog,
} satisfies FighterPipelineDetails;
