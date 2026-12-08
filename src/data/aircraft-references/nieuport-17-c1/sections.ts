import type { AircraftResearchProfile } from "../types";
import { supplementaryDrawing } from "./sources";

export const sections: AircraftResearchProfile["sections"] = [
  {
    partId: "fuselage", station: "A–A · 补图侧视 x=57 px", source: supplementaryDrawing.source,
    points: [[164, 254], [165, 249], [167, 244], [172, 240], [176, 238], [180, 237], [185, 238], [189, 240], [193, 245], [195, 249], [196, 254], [194, 259], [192, 263], [188, 267], [183, 269], [179, 269], [175, 268], [170, 265], [167, 261], [165, 258]],
  },
  {
    partId: "fuselage", station: "B–B · 补图侧视 x=118 px", source: supplementaryDrawing.source,
    points: [[215, 268], [213, 243], [214, 241], [218, 239], [221, 238], [223, 236], [225, 238], [229, 239], [233, 241], [234, 243], [232, 268]],
  },
  {
    partId: "fuselage", station: "C–C · 补图侧视 x=179 px", source: supplementaryDrawing.source,
    points: [[251, 242], [253, 242], [255, 241], [258, 242], [260, 244], [259, 256], [251, 256]],
  },
];
export const moduleEdges: AircraftResearchProfile["moduleEdges"] = [];
