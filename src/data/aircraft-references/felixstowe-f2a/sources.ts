import sheetImage from "./originals/sheet.jpg";
import type { AircraftResearchProfile } from "../types";
import { photo } from "../sources";

export const threeView = {
  src: sheetImage,
  source: "https://www.the-blueprints.com/blueprints/ww2planes/various/63190/view/felixstowe_f_2a/",
  alt: "Felixstowe F.2A 整机投影原图",
  note: "500 × 379 像素。三幅投影在纸面交错排列。",
  loading: "verified",
} as const;

export const photos = [
  photo(new URL("./originals/f2a-hull-works.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Images7/Centennial/23%20America%202/27-2.jpg", "Aircraft Manufacturing Co 工厂的 F.2A 艇身",
    "前景工作架遮住部分艇体。画面右部仍可沿亮色侧板下缘追到与深色底部相接的折线。图注未给机号。", "C. Owers · The Fighting America Flying Boats of WWI, Vol. 2"),
  photo(new URL("./originals/n4545-open-cockpit.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Site2/Crafts/Craft25636.htm", "N4545 上方斜照，可分别定位艏部圆形开口与靠后的开放驾驶位",
    "N4545 上方斜照，可分别定位艏部圆形开口与靠后的开放驾驶位。", "C. Owers · The Fighting America Flying Boats of WWI Vol. 1"),
  photo(new URL("./originals/f2a-fig1.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Site2/Crafts/Craft25636.htm", "F.2A 图 1 上方为完整侧视，下方是部分正视；标注线和图外尺寸线分别保留",
    "F.2A 图 1 上方为完整侧视，下方是部分正视；标注线和图外尺寸线分别保留。", "C. Owers · The Fighting America Flying Boats of WWI Vol. 2"),
  photo(new URL("./originals/photo-1.jpg", import.meta.url).href,
    "https://www.aviastar.org/air/england/felixstowe_f2.php", "Felixstowe F.2A · 岸上前斜视 · 艇身、翼间发动机和浮筒", "岸上前斜视 · 艇身、翼间发动机和浮筒", "Aviastar"),
  photo(new URL("./originals/photo-2.jpg", import.meta.url).href,
    "https://www.aviastar.org/air/england/felixstowe_f2.php", "Felixstowe F.2A · 水面前上方视角 · 艇身与翼组", "水面前上方视角 · 艇身与翼组", "Aviastar"),
];

export const sourcePanels: AircraftResearchProfile["sourcePanels"] = {
  front: {
    view: "front", asset: threeView.src, dimensions: [500, 379], crop: [0, 0, 500, 95],
    origin: [249, 66], rotation: 0, scale: 1, orientation: "机头朝观察者",
    datum: "机身中面前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "1–3 px", status: "registered",
    reading: "正视可见两台发动机和两组桨叶，艇身居中。两翼下的小浮筒与中线艇底分离。",
    mask: [[0, 0], [499, 0], [499, 79], [275, 80], [274, 95], [222, 95], [217, 79], [0, 79]],
    landmarks: [
      { point: [219, 39], label: "一侧桨叶及桨轴" },
      { point: [83, 69], label: "翼下浮筒" },
      { point: [250, 82], label: "艇底" },
      { point: [83, 3], label: "上翼外段桅杆顶端，两侧撑索向翼面下收" },
      { point: [173, 59], label: "翼间立柱下端，交叉张线接向相邻翼格" },
    ],
  },
  side: {
    view: "side", asset: new URL("./originals/f2a-fig1.jpg", import.meta.url).href,
    dimensions: [1626, 1084], crop: [211, 52, 1264, 504], origin: [248, 412],
    rotation: 0, scale: 1, orientation: "艇首朝左",
    datum: "FIG.1 艇首最前缘，单位为本页原图像素", lineWidth: "2–5 px", status: "registered",
    reading: "FIG.1 侧视中，艏部圆环、驾驶位风挡、翼间发动机依次向后排列。下浮筒投在艇身侧面，艇底阶差位于更低处。",
    landmarks: [
      { point: [405, 340], label: "驾驶位风挡" },
      { point: [679, 406], label: "翼下浮筒侧投影" },
      { point: [768, 535], label: "第一处艇底断阶" },
      { point: [633, 145], label: "前翼间柱在上翼的接点" },
      { point: [1357, 297], label: "方向舵铰线与平尾重合处" },
    ],
  },
  plan: {
    displayFrame: { size: [501, 246], matrix: [0.9919028, 0, 0, 0.9919028, 3.0161943, -132.8744939] },
    view: "plan", asset: threeView.src, dimensions: [500, 379], crop: [0, 135, 500, 244],
    origin: [251, 147], rotation: 0, scale: 1, orientation: "机头朝上",
    datum: "机身纵向中心线前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "1–3 px", status: "registered",
    reading: "机首朝上，艇身纵轴与长翼近乎垂直。艏部开口、平尾和外翼端可独立定位。",
    mask: [[0, 202], [153, 202], [226, 159], [243, 138], [253, 135], [270, 154], [340, 202], [499, 202], [499, 378], [0, 378]],
    landmarks: [
      { point: [251, 151], label: "艏部开口" },
      { point: [130, 225], label: "主翼肋线" },
      { point: [273, 350], label: "水平尾翼" },
      { point: [168, 210], label: "艇首斜索止于上翼前缘" },
      { point: [389, 226], label: "翼上两条斜线在外翼格内交叉" },
      { point: [248, 356], label: "两半升降舵的中央缺口" },
    ],
  },
};
