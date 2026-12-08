import sheetImage from "./originals/sheet.gif";
import type { AircraftResearchProfile } from "../types";
import { photo } from "../sources";

export const threeView = {
  src: new URL("./originals/detail.gif", import.meta.url).href,
  source: "https://www.airwar.ru/image/idop/bww1/ca3/ca3-1.gif",
  alt: "Caproni Ca.3 (Ca.33) 整机投影原图",
  note: "1200 × 1586 像素。从上到下为正视、俯视、侧视。",
  loading: "verified",
} as const;

export const photos = [
  photo(new URL("./originals/caproni-148.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Images7/Centennial/74%20Italian%202/148-1.jpg", "Ca.3 第 148 页 · 仰视",
    "原图标 UNDERSIDE。由左上角计，两条尾梁约在 (585,305)、(844,305) 穿过下翼后缘投影。中央短舱位于两者之间。", "J. Davilla · Italian Aviation in the First World War, Vol. 2"),
  photo(new URL("./originals/caproni-147.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Images7/Centennial/74%20Italian%202/147-1.jpg", "Ca.3 第 147 页 · 俯视",
    "原图标 PLAN。中央短舱前后两段在上翼两侧露出，左右尾梁向后延伸至平尾。", "J. Davilla · Italian Aviation in the First World War, Vol. 2"),
  photo(new URL("./originals/ca2387.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Images7/Caproni/43-1.jpg", "Ca.3 2387 · 中央短舱与前轮",
    "舱侧可读机号 2387，图注为三台 150 hp Isotta Fraschini V4B。可见常规机鼻底边、前轮对和向后上方连接的斜撑。", "R. Abate、G. Alegi、G. Apostolo · Aeroplani Caproni"),
  photo(new URL("./originals/photo-1.jpg", import.meta.url).href,
    "https://www.aviastar.org/air/italy/caproni_ca-3.php", "Caproni Ca.3 (Ca.33) · 地面侧斜视 · 双尾梁和尾翼", "地面侧斜视 · 双尾梁和尾翼", "Aviastar"),
  photo(new URL("./originals/photo-2.jpg", import.meta.url).href,
    "https://www.aviastar.org/air/italy/caproni_ca-3.php", "Caproni Ca.3 (Ca.33) · C.1160 历史近照 · 中央短舱与起落架", "C.1160 历史近照 · 中央短舱与起落架", "Aviastar"),
];

export const supplementaryDrawing = {
  image: sheetImage,
  source: "https://www.avionslegendaires.net/avion-militaire/caproni-ca-3/",
  note: "小幅图的俯视机头朝下，中央短舱和两条尾梁轴线可与斜置主图交叉核对。",
};

export const sourcePanels: AircraftResearchProfile["sourcePanels"] = {
  front: {
    view: "front", asset: threeView.src, dimensions: [1200, 1586], crop: [2, 16, 1196, 254],
    origin: [600, 161], rotation: 0, scale: 1, orientation: "机头朝观察者",
    datum: "机身中面前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "两侧动力位置在中央乘员短舱以外。两层长翼之间的竖向构件与交叉张线分别可见。",
    landmarks: [
      { point: [600, 134], label: "中央乘员短舱" },
      { point: [706, 102], label: "侧发动机" },
      { point: [278, 118], label: "翼间张线交叉" },
      { point: [352, 169], label: "第三根翼间柱下接点，内外翼格在此相邻" },
      { point: [568, 167], label: "中央短舱底缘与横向下翼的交接" },
    ],
  },
  side: {
    view: "side", asset: threeView.src, dimensions: [1200, 1586], crop: [292, 1307, 663, 272],
    origin: [351, 1446], rotation: 0, scale: 1, orientation: "机头朝左",
    datum: "机首前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "侧投影把两条纵向尾梁叠在一起。前轮位于中央舱前段，后部垂直尾面落在尾梁末端。",
    landmarks: [
      { point: [376, 1523], label: "前轮" },
      { point: [749, 1441], label: "尾梁侧投影" },
      { point: [892, 1389], label: "垂直尾面" },
      { point: [633, 1430], label: "中央短舱后方的推进桨轴线" },
      { point: [841, 1428], label: "尾舵前轴与尾梁末端交接" },
    ],
  },
  plan: {
    displayFrame: { size: [501, 257], matrix: [0.2899498, 0.3109331, -0.3109331, 0.2899498, 325.7971473, -326.1818615] },
    view: "plan", asset: threeView.src, dimensions: [1200, 1586], crop: [149, 329, 883, 938],
    origin: [462, 680], rotation: 0, scale: 1, orientation: "机头朝左上",
    datum: "机身纵向中心线前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "机头朝左上。中央短舱止于主翼后方，两条分立的尾梁继续通向共同的水平尾翼。",
    landmarks: [
      { point: [480, 691], label: "中央舱前端" },
      { point: [632, 836], label: "中央舱后端" },
      { point: [614, 981], label: "一侧尾梁" },
      { point: [831, 1004], label: "水平尾翼" },
      { point: [558, 894], label: "图左尾梁从翼后缘露出，对照第 148 页仰视图右交点" },
      { point: [685, 755], label: "图右尾梁从翼后缘露出，对照第 148 页仰视图左交点" },
      { point: [737, 1076], label: "图左尾梁穿过平尾的站位" },
      { point: [643, 850], label: "中央推进桨在短舱后方" },
      { point: [862, 517], label: "外翼后段的副翼内界" },
    ],
  },
};
