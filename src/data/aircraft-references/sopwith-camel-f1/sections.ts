import type { AircraftResearchProfile } from "../types";
import { sectionDrawing } from "./sources";

export const sections: AircraftResearchProfile["sections"] = [
  {
    partId: "fuselage", station: "A–A · 机首隔框外弧 · 第 65 页 x≈315 px", source: sectionDrawing.source, open: true,
    points: [[226, 176], [200, 177], [168, 186], [140, 196], [117, 215], [93, 240], [76, 267], [63, 299], [57, 333], [57, 355], [61, 378], [70, 407], [84, 436], [101, 458], [116, 475]],
  },
  {
    partId: "fuselage", station: "B–B · 前机身可见侧缘 · 第 65 页 x≈491 px", source: sectionDrawing.source, open: true,
    points: [[530, 140], [458, 141], [438, 179], [422, 211], [406, 247], [394, 290], [389, 324], [389, 362], [402, 412], [414, 448]],
  },
  {
    partId: "fuselage", station: "C–C · 座舱前部可见侧缘 · 第 65 页 x≈607 px", source: sectionDrawing.source, open: true,
    points: [[737, 194], [725, 232], [717, 274], [712, 324], [711, 355], [715, 401], [725, 454]],
  },
  {
    partId: "fuselage", station: "D–D · 座舱后方机背与底缘 · 第 65 页 x≈721 px", source: sectionDrawing.source, open: true,
    points: [[1142, 149], [1099, 149], [1082, 156], [1069, 169], [1050, 192], [1038, 222], [1038, 461], [1030, 461], [1030, 477], [1142, 477]],
  },
  {
    partId: "fuselage", station: "E–E · 后机身前框 · 第 65 页 x≈920 px", source: sectionDrawing.source, open: true,
    points: [[1444, 174], [1412, 174], [1387, 185], [1367, 199], [1350, 219], [1347, 226], [1348, 475], [1444, 475]],
  },
  {
    partId: "fuselage", station: "F–F · 后机身框 · 第 65 页 x≈1120 px", source: sectionDrawing.source, open: true,
    points: [[224, 1121], [206, 1122], [183, 1127], [161, 1137], [136, 1156], [134, 1161], [134, 1376], [224, 1377]],
  },
  {
    partId: "fuselage", station: "G–G · 后机身框 · 第 65 页 x≈1321 px", source: sectionDrawing.source, open: true,
    points: [[530, 1147], [509, 1149], [489, 1154], [470, 1161], [452, 1174], [452, 1360], [530, 1360]],
  },
  {
    partId: "fuselage", station: "H–H · 后机身框 · 第 65 页 x≈1487 px", source: sectionDrawing.source, open: true,
    points: [[833, 1169], [808, 1172], [789, 1178], [771, 1188], [771, 1346], [833, 1346]],
  },
  {
    partId: "fuselage", station: "I–I · 尾段框 · 第 65 页 x≈1643 px", source: sectionDrawing.source, open: true,
    points: [[1140, 1188], [1118, 1191], [1097, 1195], [1094, 1199], [1095, 1333], [1140, 1333]],
  },
  {
    partId: "fuselage", station: "K–K · 尾柱侧缘 · 第 65 页 x≈1802 px", source: sectionDrawing.source, open: true,
    points: [[1443, 1219], [1439, 1219], [1439, 1319], [1443, 1319]],
  },
];
export const moduleEdges: AircraftResearchProfile["moduleEdges"] = [];
