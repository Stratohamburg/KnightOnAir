import sheetImage from "./originals/sheet.jpg";
import type { AircraftResearchProfile } from "../types";
import { photo } from "../sources";

export const threeView = {
  src: new URL("./originals/detail.gif", import.meta.url).href,
  source: "https://www.airwar.ru/image/idop/fww1/camel/camel-2.gif",
  alt: "Sopwith Camel F.1 整机投影原图",
  note: "原站图注为 F.1 Camel，图内标有 SOPWITH F.1 CAMEL。1200 × 1971 像素。从上到下为正视、俯视、侧视。",
  loading: "verified",
} as const;

export const photos = [
  photo(new URL("./originals/f1-plan-without-upper-wing.jpg", import.meta.url).href,
    "https://www.airwar.ru/other/draw/sopwithcamelkagero.zip", "F.1 俯视及去上翼俯视",
    "Kagero 第 60 页，Sheet 02。右图移去上翼，展示左右下翼根与座舱的位置。", "M. Noszczak · Kagero"),
  photo(new URL("./originals/b6385.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Site2/Crafts/Craft25445.htm", "B6385 前斜照",
    "B6385 前斜照。照片原图注明 130 hp Clerget 9B；可见圆罩开口、外缘和露出的气缸。", "Pilots and Planes 图档"),
  photo(new URL("./originals/clerget-arrangement.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Site2/Crafts/Craft25445.htm", "Jane’s 1919 年总布置图",
    "Jane’s 1919 年总布置图。图注指定 130 hp Clerget，正视、侧视分别给出罩口与罩后缘。", "Jane’s All the World’s Aircraft 1919"),
  photo(new URL("./originals/photo-1.jpg", import.meta.url).href,
    "https://www.aviastar.org/air/england/sopwith_camel.php", "Sopwith Camel F.1 · 前斜视 · 圆罩、下翼与起落架", "前斜视 · 圆罩、下翼与起落架", "Aviastar"),
  photo(new URL("./originals/camel-8.jpg", import.meta.url).href,
    "https://www.airwar.ru/enc/fww1/camel.html", "Sopwith Camel F.1 历史照片", "早期量产 F.1 N6332，侧视机身序号与翼间支撑。", "Airwar.ru"),
];

export const sectionDrawing = {
  image: new URL("./originals/f1-sections.jpg", import.meta.url).href,
  source: "https://www.airwar.ru/other/draw/sopwithcamelkagero.zip",
  stationImage: new URL("./originals/f1-stations.jpg", import.meta.url).href,
  note: "Noszczak，Kagero，Sheet 06–07。第 64 页画 A 至 K 的半剖及可见框边，第 65 页标出同字母侧视和俯视切站，两页标尺均为 1/24。编号从 I 跳至 K。第 66 页发动机图注为 Clerget 9B。",
};

export const supplementaryDrawing = {
  image: sheetImage,
  source: "https://www.the-blueprints.com/blueprints/ww1planes/ww1-english/18694/view/sopwith_f-1_camel/",
  note: "小幅图侧视机身呈尾低姿态，俯视机头朝下。用主图单一姿态识别三视结构。",
};

export const sourcePanels: AircraftResearchProfile["sourcePanels"] = {
  front: {
    view: "front", asset: threeView.src, dimensions: [1200, 1971], crop: [8, 39, 1184, 409],
    origin: [603, 239], rotation: 0, scale: 1, orientation: "机头朝观察者",
    datum: "机身中面前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "平直上翼与向翼尖升高的下翼清晰分层。斜置的实心桨叶覆盖圆形发动机罩，罩内可见气缸。",
    landmarks: [
      { point: [603, 239], label: "桨毂" },
      { point: [206, 175], label: "翼间支柱" },
      { point: [363, 267], label: "下翼上反角" },
      { point: [499, 93], label: "上翼中央斜支柱的上接点" },
      { point: [688, 388], label: "轮轴横杆在主轮内侧收束" },
    ],
  },
  side: {
    view: "side", asset: threeView.src, dimensions: [1200, 1971], crop: [217, 1543, 822, 422],
    origin: [254, 1734], rotation: 0, scale: 1, orientation: "机头朝左",
    datum: "机首前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "圆罩在桨后，座舱开口位于短上翼侧投影之后。主轮和轮腿组成独立支承。",
    landmarks: [
      { point: [299, 1715], label: "发动机罩" },
      { point: [408, 1582], label: "上翼侧投影" },
      { point: [358, 1901], label: "主轮" },
      { point: [478, 1653], label: "座舱开口的后缘接向机背" },
      { point: [923, 1707], label: "尾舵铰线穿过平尾侧影" },
    ],
  },
  plan: {
    displayFrame: { size: [501, 493], matrix: [0.2925281, 0.313698, -0.313698, 0.2925281, 390.7118656, -220.8990509] },
    view: "plan", asset: threeView.src, dimensions: [1200, 1971], crop: [101, 479, 1017, 1011],
    origin: [465, 859], rotation: 0, scale: 1, orientation: "机头朝左上",
    datum: "机身纵向中心线前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "机头朝左上，桨与圆罩在主翼之前。翼面圆徽与翼肋线重叠，座舱位于上翼后缘中央缺口之后。",
    landmarks: [
      { point: [814, 642], label: "翼面圆徽" },
      { point: [592, 994], label: "座舱开口" },
      { point: [975, 1236], label: "水平尾面" },
      { point: [338, 1226], label: "图左上翼副翼内角" },
      { point: [789, 716], label: "图右上翼副翼内角" },
      { point: [578, 1048], label: "下翼在上翼后缘与机身之间露出" },
    ],
  },
};
