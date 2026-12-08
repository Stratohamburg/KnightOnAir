import type { AircraftResearchProfile } from "../types";
import { supplementaryDrawing } from "./sources";

export const sections: AircraftResearchProfile["sections"] = [
  {
    partId: "fuselage", station: "A–A · 补图侧视 x=80 px", source: supplementaryDrawing.source,
    points: [[220, 259], [220, 252], [222, 246], [224, 242], [227, 239], [230, 238], [233, 237], [236, 238], [239, 241], [242, 246], [243, 251], [244, 256], [244, 262], [242, 265], [239, 267], [234, 268], [229, 268], [225, 267], [222, 265], [220, 263]],
  },
  {
    partId: "fuselage", station: "B–B · 补图侧视 x=141 px", source: supplementaryDrawing.source,
    points: [[257, 273], [257, 252], [257, 249], [259, 244], [261, 241], [264, 239], [268, 238], [271, 238], [275, 240], [278, 244], [280, 248], [281, 252], [281, 273]],
  },
  {
    partId: "fuselage", station: "C–C · 补图侧视 x=232 px", source: supplementaryDrawing.source,
    points: [[294, 245], [313, 245], [313, 266], [294, 266]],
  },
];
export const moduleEdges: AircraftResearchProfile["moduleEdges"] = [];
