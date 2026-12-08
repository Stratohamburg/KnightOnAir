import type { ReferenceEvidenceRow } from "../types";
import type { FighterPipelineDetails } from "../fighterReviewPipeline";

export const evidenceMatrix: ReferenceEvidenceRow[] = [
  { module: "main wing", decision: "bilateral outer wing readings", primarySource: "three-view", sourceLocation: "registered front and plan panels", confirmingViews: ["front", "top"], value: "460-unit full span with 2-unit pair tolerance", status: "measured" },
  { module: "pitot", decision: "single left outer-wing probe", primarySource: "photo", sourceLocation: "plan panel and Model 21 photograph", confirmingViews: ["front", "top"], value: "x≈64, 186 units from centerline, 23 units forward", status: "photo-supported" },
  { module: "folding wingtip", decision: "extended rounded tip and folding seam", primarySource: "three-view", sourceLocation: "plan outline", confirmingViews: ["front", "top"], value: "both tips retain the visible folding boundary", status: "measured" },
  { module: "fuselage", decision: "elliptical aft section", primarySource: "reviewer-constraint", sourceLocation: "stations 210 and 240", confirmingViews: ["side", "top"], value: "33.75×41.8 and 29.5×37.6 drawing units", status: "review-constrained" },
  { module: "tail hook", decision: "deployed hook endpoint shown in side view", primarySource: "three-view", sourceLocation: "side panel", confirmingViews: ["side"], value: "tail hook follows the depicted pose", status: "measured" },
];

export const discrepancyLog = [
  { view: "top" as const, mismatch: "pitot was treated as symmetric wing geometry", classification: "module" as const, change: "kept a single left-wing pitot with its own part and effect anchor", evidence: "accepted A6M2 review" },
  { view: "front" as const, mismatch: "folding tips were merged into a generic wing", classification: "topology" as const, change: "preserved the folding seam and separate tip section", evidence: "front and plan overlays" },
];

export const pipelineDetails = {
  architecture: {
    layout: "conventional", fuselage: "tube", mainCenterline: "propeller-to-tail",
    secondaryCenterlines: ["left-wing", "right-wing", "tail"], wingRelation: "branch", tailRelation: "tailplane and fin branch from aft fuselage",
  },
  edgeRecords: [{
    module: "extended rounded main wing", leading: "paired plan readings before correction", trailing: "paired plan readings with folding seam and controls",
    seam: "folding boundary at span 204", span: 230 / 351, rootChord: 98.5 / 351,
    tipChord: 58 / 351, sweep: 0, station: "plan readings x=20–221", clearance: "front and plan pair tolerance 2 units",
  }],
  evidenceMatrix,
  discrepancyLog,
} satisfies FighterPipelineDetails;
