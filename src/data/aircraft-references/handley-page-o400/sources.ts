import sheetImage from "./originals/sheet.jpg";
import type { AircraftResearchProfile } from "../types";
import { photo } from "../sources";

export const threeView = {
  src: new URL("./originals/detail.gif", import.meta.url).href,
  source: "https://www.airwar.ru/image/idop/bww1/hp400/hp400-1.gif",
  alt: "Handley Page O/400 整机投影原图",
  note: "1200 × 1657 像素。从上到下为正视、俯视、侧视。",
  loading: "verified",
} as const;

export const photos = [
  photo(new URL("./originals/o400-frame.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Images7/Putnam/HP/28-1.jpg", "British Caudron 工厂的 O/400 机身",
    "机尾朝左。后机身侧面的竖框与上下纵梁可见，框内细斜线通向相邻框角。照片未注明 D8350。", "C. H. Barnes · Handley Page Aircraft since 1907"),
  photo(new URL("./originals/cutaway.gif", import.meta.url).href,
    "https://airwar.ru/image/idop/bww1/hp400/hp400-2.gif", "O/400 结构剖视，翼根接点及两级尾翼", "O/400 结构剖视，翼根接点及两级尾翼", "Airwar 图纸资料"),
  photo(new URL("./originals/photo-1.jpg", import.meta.url).href,
    "https://www.aviastar.org/air/england/handley_hp12.php", "Handley Page O/400 · D8350 地面斜视 · 短舱、支柱和尾部", "D8350 地面斜视 · 短舱、支柱和尾部", "Aviastar"),
  photo(new URL("./originals/photo-2.jpg", import.meta.url).href,
    "https://www.aviastar.org/air/england/handley_hp12.php", "Handley Page O/400 · 地面前斜视 · 翼组外段与支柱", "地面前斜视 · 翼组外段与支柱", "Aviastar"),
];

export const supplementaryDrawing = {
  image: sheetImage,
  source: "https://www.the-blueprints.com/blueprints/ww1planes/ww1-english/36124/view/handley_page_hp12_o400_england_1915/",
  note: "小幅图将半缺的正视放在右下，全幅俯视与它横向重叠。独立左右检查使用完整的 O/400 主图。",
};

export const sourcePanels: AircraftResearchProfile["sourcePanels"] = {
  front: {
    view: "front", asset: threeView.src, dimensions: [1200, 1657], crop: [0, 26, 1200, 301],
    origin: [599, 194], rotation: 0, scale: 1, orientation: "机头朝观察者",
    datum: "机身中面前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "正视上翼较长，翼端上方细线构成撑线。双短舱分置中央机身两侧，短舱前可见桨叶及回转圆。",
    landmarks: [
      { point: [954, 47], label: "翼上撑线顶点" },
      { point: [497, 178], label: "一侧动力安装" },
      { point: [627, 291], label: "主轮" },
      { point: [386, 224], label: "内翼格下角，斜索从此向动力舱上方延伸" },
      { point: [694, 226], label: "另一侧内翼格的下角紧邻桨叶" },
      { point: [566, 231], label: "机身旁斜索的可见段止于中央下翼" },
    ],
  },
  side: {
    view: "side", asset: threeView.src, dimensions: [1200, 1657], crop: [206, 1337, 800, 306],
    origin: [246, 1513], rotation: 0, scale: 1, orientation: "机头朝左",
    datum: "机首前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "机鼻朝左，发动机与机鼻在纵向并非同一站位。前桨与机鼻之间可见投影错位，尾部的上下两层水平面分开。",
    landmarks: [
      { point: [346, 1470], label: "侧短舱的桨叶" },
      { point: [409, 1600], label: "主轮" },
      { point: [933, 1449], label: "尾部舵面" },
      { point: [449, 1363], label: "上翼上方外段桅杆的侧投影顶点" },
      { point: [673, 1474], label: "机背在此处分出通往上层尾翼的斜索" },
      { point: [896, 1496], label: "双层尾翼前立柱下接点" },
    ],
  },
  plan: {
    displayFrame: { size: [501, 448], matrix: [0.288097, 0.3089462, -0.3089462, 0.288097, 337.5000569, -208.231602] },
    view: "plan", asset: threeView.src, dimensions: [1200, 1657], crop: [151, 357, 900, 959],
    origin: [431, 696], rotation: 0, scale: 1, orientation: "机头朝左上",
    datum: "机身纵向中心线前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "机首朝左上。中线机鼻旁分别可见两枚向前伸出的桨，中线后机身一直延伸至尾面。",
    landmarks: [
      { point: [431, 694], label: "中线机鼻" },
      { point: [561, 668], label: "一侧前桨" },
      { point: [935, 1091], label: "水平尾面" },
      { point: [328, 1072], label: "翼上两条撑索的交点投影" },
      { point: [738, 674], label: "对侧翼上撑索靠机身一端的后排接点" },
      { point: [840, 603], label: "固定上翼后缘与突出副翼内角" },
      { point: [866, 1210], label: "双层平尾和升降舵的可见交界" },
    ],
  },
};
