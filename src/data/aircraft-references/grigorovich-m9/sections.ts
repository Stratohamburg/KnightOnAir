import type { AircraftResearchProfile } from "../types";
import { sectionDrawing } from "./sources";

export const sections: AircraftResearchProfile["sections"] = [
  {
    partId: "hull", station: "А–А · 前艇身 · 主侧视 x≈330 px", source: sectionDrawing.source,
    points: [[1168, 1899], [1197, 1892], [1233, 1887], [1267, 1885], [1310, 1887], [1345, 1890], [1367, 1895], [1368, 2042], [1346, 2043], [1325, 2049], [1304, 2056], [1283, 2067], [1270, 2077], [1253, 2067], [1230, 2056], [1205, 2049], [1186, 2045], [1170, 2043]],
  },
  {
    partId: "hull", station: "Б–Б · 中部侧壁与底板（开口） · 主侧视 x≈451 px", source: sectionDrawing.source, open: true,
    points: [[1604, 1890], [1606, 2095], [1601, 2108], [1588, 2125], [1555, 2157], [1594, 2136], [1623, 2118], [1888, 2114], [1915, 2133], [1950, 2151], [1924, 2125], [1901, 2091], [1903, 1888]],
  },
  {
    partId: "hull", station: "В–В · 后艇身 · 主侧视 x≈688 px", source: sectionDrawing.source,
    points: [[183, 752], [353, 748], [358, 902], [184, 908]],
  },
];
export const moduleEdges: AircraftResearchProfile["moduleEdges"] = [];
