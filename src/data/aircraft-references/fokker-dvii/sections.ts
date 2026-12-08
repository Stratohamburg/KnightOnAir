import type { AircraftResearchProfile } from "../types";
import { supplementaryDrawing } from "./sources";

export const sections: AircraftResearchProfile["sections"] = [
  {
    partId: "fuselage", station: "B–B · 补图侧视 x=135 px", source: supplementaryDrawing.source,
    points: [[218, 260], [218, 232], [219, 230], [221, 228], [225, 226], [229, 225], [233, 226], [237, 228], [240, 231], [240, 233], [240, 260]],
  },
  {
    partId: "fuselage", station: "C–C · 补图侧视 x=185 px", source: supplementaryDrawing.source,
    points: [[259, 256], [259, 235], [260, 233], [263, 231], [267, 230], [272, 230], [277, 232], [280, 234], [280, 236], [280, 256]],
  },
];
export const moduleEdges: AircraftResearchProfile["moduleEdges"] = [];
