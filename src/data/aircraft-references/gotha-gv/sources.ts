import sheetImage from "./originals/sheet.jpg";
import type { AircraftResearchProfile } from "../types";
import { photo } from "../sources";

export const threeView = {
  src: new URL("./originals/detail.gif", import.meta.url).href,
  source: "https://www.airwar.ru/image/idop/bww1/gothag5/gothag5-1.gif",
  alt: "Gotha G.V 整机投影原图",
  note: "1200 × 1467 像素。从上到下为正视、俯视、侧视。",
  loading: "verified",
} as const;

export const photos = [
  photo(new URL("./originals/photo-1.jpg", import.meta.url).href,
    "https://www.aviastar.org/air/germany/gotha_g-5.php", "Gotha G.V · 地面侧斜视 · 大翼、短舱和尾段", "地面侧斜视 · 大翼、短舱和尾段", "Aviastar"),
];

export const sectionDrawing = {
  image: new URL("./originals/section-sheet.png", import.meta.url).href,
  source: "https://www.airwar.ru/other/draw/gotha_g5.zip",
  note: "14-Gotha_G2.gif。原图题为 «Гота» G-V，比例 1/80。正视与俯视可辨双后推短舱、分立的主轮组及基本型单垂尾。A–C 为侧视机身切线，D–D 为翼型。以图中机鼻前缘、方向舵轴为基准，切站图 x=47、1652 对应主侧视 x=285、869。以主轮轴独立校验，换算 x=434，主图约 x=434。",
};

export const supplementaryDrawing = {
  image: sheetImage,
  source: "https://www.the-blueprints.com/blueprints/ww1planes/ww1-germany/36112/view/gotha_gv_germany_1917/",
  note: "小图的俯视机头朝下、侧视机头朝左。粗笔画合并的短舱轮廓须回看详图与照片。",
};

export const sourcePanels: AircraftResearchProfile["sourcePanels"] = {
  front: {
    view: "front", asset: threeView.src, dimensions: [1200, 1467], crop: [0, 10, 1200, 241],
    origin: [601, 132], rotation: 0, scale: 1, orientation: "机头朝观察者",
    datum: "机身中面前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "中央机身与左右短舱是三个独立位置。主轮组在短舱下方；大圆弧标示桨的回转范围。",
    landmarks: [
      { point: [601, 132], label: "中央机身" },
      { point: [708, 107], label: "侧发动机短舱" },
      { point: [490, 207], label: "短舱下轮组" },
      { point: [237, 151], label: "粗斜撑和细交叉索在翼格下角交接" },
      { point: [835, 158], label: "图右内侧立柱的下接点" },
    ],
  },
  side: {
    view: "side", asset: threeView.src, dimensions: [1200, 1467], crop: [268, 1218, 664, 245],
    origin: [289, 1341], rotation: 0, scale: 1, orientation: "机头朝左",
    datum: "机首前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "短舱、两侧桨轴和轮组在侧视重叠。机身向后收束，尾部垂直面升到上方。",
    landmarks: [
      { point: [431, 1421], label: "主轮" },
      { point: [658, 1333], label: "后机身" },
      { point: [882, 1266], label: "垂直尾面" },
      { point: [762, 1320], label: "后机背与尾鳍前缘开始分离" },
      { point: [871, 1319], label: "方向舵前轴与平尾的交点" },
    ],
  },
  plan: {
    displayFrame: { size: [501, 386], matrix: [0.2852284, 0.30587, -0.30587, 0.2852284, 303.9626532, -192.7308797] },
    view: "plan", asset: threeView.src, dimensions: [1200, 1467], crop: [138, 295, 934, 900],
    origin: [467, 599], rotation: 0, scale: 1, orientation: "机头朝左上",
    datum: "机身纵向中心线前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "机头朝左上。中线前、后开口属于乘员舱；后推桨位于翼后缘附近两侧。翼面十字是识别标记。",
    landmarks: [
      { point: [482, 614], label: "前舱开口" },
      { point: [616, 750], label: "后部开口" },
      { point: [942, 407], label: "翼面标记" },
      { point: [488, 867], label: "图左动力短舱后方的推进桨" },
      { point: [321, 1015], label: "副翼内端与后缘铰线交接" },
      { point: [862, 1003], label: "平尾中央可见左右舵面内端" },
    ],
  },
};
