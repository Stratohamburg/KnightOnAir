import type { ReferenceEvidenceRow } from "../types";

export const evidenceMatrix: ReferenceEvidenceRow[] = [
  { module: "three wing layers", decision: "span order and tip coordinates", primarySource: "three-view", sourceLocation: "plan panel rows 386/701, 408/680 and 420/670", confirmingViews: ["front", "top"], value: "upper 315, middle 272, lower 250 drawing units", status: "measured" },
  { module: "three wing layers", decision: "vertical seams and layer gap", primarySource: "reviewer-constraint", sourceLocation: "front panel tangencies", confirmingViews: ["front", "side"], value: "lower -21, middle +21, upper +63", status: "review-constrained" },
  { module: "fuselage", decision: "circular cowling section and hull stations", primarySource: "three-view", sourceLocation: "front, side and plan hull readings", confirmingViews: ["front", "side", "top"], value: "42-unit diameter at station 18", status: "measured" },
  { module: "propeller and engine", decision: "tractor disk and wing clearance", primarySource: "three-view", sourceLocation: "side and plan propeller stations", confirmingViews: ["side", "top"], value: "upper leading edge 25 units aft of disk", status: "measured" },
  { module: "tail and landing gear", decision: "tail surfaces, struts, axle and wheels", primarySource: "photo", sourceLocation: "front replica and rear replica photographs", confirmingViews: ["front", "side"], value: "horizontal tail, vertical fin, two struts, axle and two wheels", status: "photo-supported" },
];

export const discrepancyLog = [
  { view: "front" as const, mismatch: "旧装配把三层翼看成同一高度", classification: "silhouette" as const, change: "按 lower=-21, middle=21, upper=63 分层", evidence: "accepted Dr.I sheet" },
  { view: "side" as const, mismatch: "翼组偏后且螺旋桨盘关系错误", classification: "topology" as const, change: "使用 measured wing and propeller stations", evidence: "side panel overlay" },
  { view: "top" as const, mismatch: "翼根与中心线脱开", classification: "assembly" as const, change: "wing root uses station zero and measured terminal bays", evidence: "plan panel overlay" },
];
