import type { AircraftResearchProfile } from "../types";
import { sectionDrawing } from "./sources";

export const sections: AircraftResearchProfile["sections"] = [
  {
    partId: "fuselage", station: "A–A · 前舱段 · 主侧视 x≈355 px", source: sectionDrawing.source,
    points: [[750, 2111], [913, 2111], [912, 2150], [905, 2153], [904, 2268], [749, 2268]],
  },
  {
    partId: "fuselage", station: "B–B · 中段 · 主侧视 x≈554 px", source: sectionDrawing.source,
    points: [[973, 2124], [1127, 2124], [1127, 2280], [973, 2280]],
  },
  {
    partId: "fuselage", station: "C–C · 后机身腹部通道 · 主侧视 x≈700 px", source: sectionDrawing.source,
    points: [[1190, 2143], [1280, 2143], [1280, 2264], [1271, 2264], [1263, 2223], [1260, 2204], [1254, 2190], [1247, 2184], [1237, 2182], [1227, 2183], [1219, 2188], [1213, 2200], [1209, 2225], [1205, 2264], [1190, 2264]],
  },
];
export const moduleEdges: AircraftResearchProfile["moduleEdges"] = [];
