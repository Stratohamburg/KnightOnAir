import sheetImage from "./originals/sheet.jpg";
import type { AircraftResearchProfile } from "../types";
import { photo } from "../sources";

export const threeView = {
  src: new URL("./originals/detail.gif", import.meta.url).href,
  source: "https://www.airwar.ru/image/idop/fww1/bristf2b/brisrtf2b-1.gif",
  alt: "Bristol F.2B Fighter 整机投影原图",
  note: "1200 × 1859 像素。从上到下为正视、俯视、侧视。",
  loading: "verified",
} as const;

export const photos = [
  photo(new URL("./originals/photo-1.jpg", import.meta.url).href,
    "https://www.aviastar.org/air/england/bristol_f-2b.php", "Bristol F.2B Fighter · 侧面历史照片 · 前后座舱和机腹间隙", "侧面历史照片 · 前后座舱和机腹间隙", "Aviastar"),
];

export const supplementaryDrawing = {
  image: sheetImage,
  source: "https://www.the-blueprints.com/blueprints/ww1planes/ww1-english/31336/view/bristol_f2b/",
  note: "小幅图中的 A–C 为沿机身切取的截面，D–D 为翼型。其俯视下侧翼尖出框，完整翼展取主图。",
};

export const sourcePanels: AircraftResearchProfile["sourcePanels"] = {
  front: {
    view: "front", asset: threeView.src, dimensions: [1200, 1859], crop: [0, 11, 1200, 355],
    origin: [600, 175], rotation: 0, scale: 1, orientation: "机头朝观察者",
    datum: "机身中面前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "圆形桨盘围住散热器，下翼横跨机腹下方，交叉线终止在翼间立柱。",
    landmarks: [
      { point: [600, 146], label: "机鼻散热器" },
      { point: [377, 157], label: "翼间立柱" },
      { point: [308, 220], label: "下翼" },
      { point: [379, 228], label: "内侧翼间立柱下端，两翼格的斜索在此收束" },
      { point: [532, 309], label: "轮轴横杆与左图侧轮架的接点" },
    ],
  },
  side: {
    view: "side", asset: threeView.src, dimensions: [1200, 1859], crop: [210, 1493, 836, 366],
    origin: [244, 1662], rotation: 0, scale: 1, orientation: "机头朝左",
    datum: "机首前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "桨毂在左，主轮位于前座下方。上下翼在侧视缩成短翼弦，机身和下翼间仍见空隙。",
    landmarks: [
      { point: [441, 1540], label: "上翼翼弦" },
      { point: [512, 1724], label: "下翼后缘" },
      { point: [658, 1662], label: "机身圆徽" },
      { point: [543, 1616], label: "后座开口前缘高于后机背" },
      { point: [953, 1660], label: "方向舵铰线穿过平尾投影" },
    ],
  },
  plan: {
    displayFrame: { size: [501, 460], matrix: [0.285881, 0.285881, -0.285881, 0.285881, 347.1995333, -198.8331389] },
    view: "plan", asset: threeView.src, dimensions: [1200, 1859], crop: [85, 438, 1035, 1020],
    origin: [422, 762], rotation: 0, scale: 1, orientation: "机头朝左上",
    datum: "机身纵向中心线前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "机头朝左上。上翼中央后缘内凹，后方两个圆形开口沿机身排列。圆徽位于两侧翼面内部。",
    landmarks: [
      { point: [897, 563], label: "翼面圆徽" },
      { point: [658, 996], label: "后座开口" },
      { point: [990, 1184], label: "水平尾翼" },
      { point: [538, 972], label: "上翼中央后缘切口，露出前座" },
      { point: [907, 1286], label: "左半升降舵内端向尾柱收窄" },
      { point: [302, 1188], label: "副翼内缘与铰线相交" },
    ],
  },
};
