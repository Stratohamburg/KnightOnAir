import type { AircraftResearchProfile } from "../types";
import { supplementaryDrawing } from "./sources";

export const sections: AircraftResearchProfile["sections"] = [
  {
    partId: "fuselage", station: "A–A · 补图侧视 x=66 px", source: supplementaryDrawing.source,
    points: [[203, 258], [203, 253], [205, 249], [207, 246], [211, 243], [215, 241], [220, 241], [225, 242], [230, 244], [233, 248], [236, 252], [237, 257], [236, 263], [235, 265], [204, 265], [203, 263]],
  },
  {
    partId: "fuselage", station: "B–B · 补图侧视 x=157 px", source: supplementaryDrawing.source,
    points: [[255, 247], [275, 247], [275, 269], [255, 269]],
  },
  {
    partId: "fuselage", station: "C–C · 补图侧视 x=233 px", source: supplementaryDrawing.source,
    points: [[294, 254], [309, 254], [309, 262], [294, 262]],
  },
];
export const moduleEdges: AircraftResearchProfile["moduleEdges"] = [];
