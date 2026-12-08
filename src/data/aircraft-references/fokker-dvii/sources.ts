import sheetImage from "./originals/sheet.jpg";
import type { AircraftResearchProfile } from "../types";
import { photo } from "../sources";

export const threeView = {
  src: new URL("./originals/detail.gif", import.meta.url).href,
  source: "https://www.airwar.ru/image/idop/fww1/fokd7/fokd7-1.gif",
  alt: "Fokker D.VII 整机投影原图",
  note: "1200 × 2200 像素。从上到下为正视、侧视、俯视。",
  loading: "verified",
} as const;

export const photos = [
  photo(new URL("./originals/d244-18.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Site2/Crafts/Craft25495.htm", "D.244/18 到达部队时的实机照，图注标明福克厂号 2329 与 Mercedes 安装",
    "D.244/18 到达部队时的实机照，图注标明福克厂号 2329 与 Mercedes 安装。", "Herris、Leckscheid · Fokker Aircraft of WWI Vol. 5"),
  photo(new URL("./originals/initial-side-panel.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Site2/Crafts/Craft25495.htm", "首批生产机左侧板照片，前侧板有一扇矩形检修门",
    "首批生产机左侧板照片，前侧板有一扇矩形检修门。", "Herris、Leckscheid · Fokker Aircraft of WWI Vol. 5"),
  photo(new URL("./originals/fokker-built-mercedes.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Site2/Crafts/Craft25495.htm", "Mercedes 厂型详图",
    "Mercedes 厂型详图。上方为早期左侧整机；下方为各生产状态的局部对照。", "Herris、Leckscheid · Fokker Aircraft of WWI Vol. 5"),
  photo(new URL("./originals/photo-1.jpg", import.meta.url).href,
    "https://www.aviastar.org/air/germany/fokker_d-7.php", "Fokker D.VII · 飞行后斜视 · 翼组、箱形机身和尾翼", "飞行后斜视 · 翼组、箱形机身和尾翼", "Aviastar"),
  photo(new URL("./originals/fokd7-4.jpg", import.meta.url).href,
    "https://www.airwar.ru/enc/fww1/fokd7.html", "Fokker D.VII 历史照片", "早期量产 D.VII 侧斜视，座舱与机鼻侧板位置。", "Airwar.ru"),
];

export const supplementaryDrawing = {
  image: sheetImage,
  source: "https://www.the-blueprints.com/blueprints/ww1planes/ww1-germany/31348/view/fokker_d-vii/",
  note: "小图右侧 A–C 为机身截面，D–D 为翼型。主图翼尖邻近纸边，应保留原始边界。",
};

export const sourcePanels: AircraftResearchProfile["sourcePanels"] = {
  front: {
    view: "front", asset: threeView.src, dimensions: [1200, 2200], crop: [0, 57, 1200, 462],
    origin: [600, 258], rotation: 0, scale: 1, orientation: "机头朝观察者",
    datum: "机身中面前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "上翼展长于下翼。低位横轴连接两主轮，桨盘圆弧与正面散热器分开。",
    landmarks: [
      { point: [311, 123], label: "上翼" },
      { point: [248, 321], label: "下翼" },
      { point: [591, 261], label: "正面散热器" },
      { point: [479, 420], label: "轮轴横翼的端部贴近主轮内侧" },
      { point: [539, 292], label: "中央支架在散热器侧缘汇合" },
    ],
  },
  side: {
    view: "side", asset: new URL("./originals/fokker-built-mercedes.jpg", import.meta.url).href,
    dimensions: [1106, 934], crop: [85, 77, 900, 400], origin: [96, 263],
    rotation: 0, scale: 1, orientation: "左侧，机头朝左",
    datum: "整机桨毂中心，单位为本页原图像素", lineWidth: "1–3 px", status: "registered",
    mask: [[85, 77], [985, 77], [985, 345], [451, 345], [339, 476], [85, 476]],
    reading: "上排左侧全机是早期 Mercedes 安装。机首椭圆侧板有矩形检修门；下方独立小图列出另一侧及后续生产状态。",
    landmarks: [
      { point: [202, 254], label: "左侧板矩形检修门" },
      { point: [211, 309], label: "N 形支柱下端" },
      { point: [258, 418], label: "主轮" },
      { point: [442, 202], label: "座舱侧缘低点与后机背过渡" },
      { point: [892, 288], label: "舵轴下端紧邻尾橇安装位" },
    ],
  },
  plan: {
    displayFrame: { size: [501, 390], matrix: [0, 0.4049587, -0.4049587, 0, 893.8842975, -50.8842975] },
    view: "plan", asset: threeView.src, dimensions: [1200, 2200], crop: [116, 981, 971, 1219],
    origin: [154, 1593], rotation: 0, scale: 1, orientation: "机头朝左",
    datum: "机身纵向中心线前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "机头朝左，翼展在纸面上竖向展开。翼上深色十字是涂装，尾面与机身之间的接缝另行辨认。",
    landmarks: [
      { point: [377, 1188], label: "上翼识别标志" },
      { point: [506, 1590], label: "座舱" },
      { point: [1002, 1417], label: "平尾外缘" },
      { point: [466, 2067], label: "下翼后缘从上翼后方露出" },
      { point: [449, 1894], label: "外侧副翼铰线内端" },
      { point: [985, 1743], label: "固定平尾与升降舵的铰线端点" },
    ],
  },
};
