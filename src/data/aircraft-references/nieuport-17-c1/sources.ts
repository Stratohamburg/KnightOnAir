import sheetImage from "./originals/sheet.jpg";
import type { AircraftResearchProfile } from "../types";
import { photo } from "../sources";

export const threeView = {
  src: new URL("./originals/detail.gif", import.meta.url).href,
  source: "https://www.airwar.ru/image/idop/fww1/nieup17/nieup17-1.gif",
  alt: "Nieuport 17 C.1 整机投影原图",
  note: "1200 × 2000 像素。从上到下为正视、俯视、侧视。",
  loading: "verified",
} as const;

export const photos = [
  photo(new URL("./originals/photo-1.jpg", import.meta.url).href,
    "https://www.aviastar.org/air/france/nieuport-17.php", "Nieuport 17 C.1 · 英军标识飞机侧视 · V 形支柱及下翼", "英军标识飞机侧视 · V 形支柱及下翼", "Aviastar"),
  photo(new URL("./originals/nieup17-5.jpg", import.meta.url).href,
    "https://www.airwar.ru/enc/fww1/n17.html", "Nieuport 17 C.1 历史照片", "左前斜视，可见窄下翼、V 形支柱与机鼻上方安装。", "Airwar.ru"),
];

export const supplementaryDrawing = {
  image: sheetImage,
  source: "https://www.the-blueprints.com/blueprints/ww1planes/ww1-france/31375/view/nieuport_17/",
  note: "小幅图旁列的 A–C 是机身截面，D–D 是翼型。B1566 照片上的翼上安装仅供识别英军构型。",
};

export const sourcePanels: AircraftResearchProfile["sourcePanels"] = {
  front: {
    view: "front", asset: threeView.src, dimensions: [1200, 2000], crop: [0, 23, 1200, 431],
    origin: [600, 214], rotation: 0, scale: 1, orientation: "机头朝观察者",
    datum: "机身中面前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "正面圆罩与外侧细桨盘弧同心。上翼与窄弦下翼的跨度接近，弦长差要到侧视辨认。",
    landmarks: [
      { point: [597, 206], label: "发动机罩及桨毂" },
      { point: [291, 97], label: "上翼" },
      { point: [289, 266], label: "下翼" },
      { point: [201, 266], label: "V 形翼间支柱在正视重合，下端接窄弦下翼" },
      { point: [523, 391], label: "起落架斜杆与轮轴的连接" },
    ],
  },
  side: {
    view: "side", asset: threeView.src, dimensions: [1200, 2000], crop: [174, 1574, 906, 420],
    origin: [211, 1754], rotation: 0, scale: 1, orientation: "机头朝左",
    datum: "机首前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "桨叶在前，圆罩之后是座舱。V 形支柱从下翼的同一小区域分向上翼前后两个站位。",
    landmarks: [
      { point: [206, 1689], label: "前桨" },
      { point: [423, 1777], label: "翼间支柱下接点" },
      { point: [960, 1643], label: "尾舵" },
      { point: [492, 1810], label: "下翼的后缘投影" },
      { point: [894, 1688], label: "方向舵前轴穿过平尾投影" },
    ],
  },
  plan: {
    displayFrame: { size: [501, 497], matrix: [0.2913199, 0.2913199, -0.2913199, 0.2913199, 364.7800238, -211.450654] },
    view: "plan", asset: threeView.src, dimensions: [1200, 2000], crop: [60, 471, 1091, 1078],
    origin: [434, 803], rotation: 0, scale: 1, orientation: "机头朝左上",
    datum: "机身纵向中心线前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "机头朝左上。上翼中央后缘靠近座舱；翼面圆徽、翼肋线和副翼边界具有不同用途。",
    landmarks: [
      { point: [894, 631], label: "翼面圆徽" },
      { point: [591, 991], label: "座舱" },
      { point: [1029, 1297], label: "水平尾面" },
      { point: [550, 1034], label: "中央翼后缘在座舱旁的转折" },
      { point: [341, 1185], label: "上翼副翼铰线的内端" },
      { point: [894, 1339], label: "升降舵内缘绕过中央舵柱" },
    ],
  },
};
