import type { AircraftResearchProfile } from "../types";
import { supplementaryDrawing } from "./sources";

export const sections: AircraftResearchProfile["sections"] = [
  {
    partId: "fuselage", station: "A–A · 补图侧视 x=54 px", source: supplementaryDrawing.source,
    points: [[181, 303], [182, 298], [184, 294], [187, 291], [192, 288], [195, 287], [199, 288], [204, 290], [208, 293], [210, 297], [211, 302], [210, 308], [209, 314], [206, 317], [202, 319], [197, 321], [192, 320], [188, 318], [184, 315], [182, 310]],
  },
  {
    partId: "fuselage", station: "B–B · 补图侧视 x=132 px", source: supplementaryDrawing.source,
    points: [[228, 302], [228, 296], [230, 292], [233, 290], [238, 288], [242, 285], [244, 284], [248, 288], [252, 290], [256, 292], [258, 296], [259, 301], [259, 317], [258, 319], [254, 322], [249, 323], [243, 324], [238, 323], [232, 321], [228, 319]],
  },
  {
    partId: "fuselage", station: "C–C · 补图侧视 x=198 px", source: supplementaryDrawing.source,
    points: [[277, 302], [277, 294], [279, 292], [281, 290], [284, 288], [288, 289], [291, 291], [293, 296], [293, 310], [291, 312], [288, 314], [284, 314], [280, 313], [277, 312]],
  },
];
export const moduleEdges: AircraftResearchProfile["moduleEdges"] = [];
