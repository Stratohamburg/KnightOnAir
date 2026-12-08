import sheetImage from "./originals/sheet.jpg";
import type { AircraftResearchProfile } from "../types";
import { photo } from "../sources";

export const threeView = {
  src: new URL("./originals/detail.gif", import.meta.url).href,
  source: "https://www.airwar.ru/image/idop/fww1/foke3/foke3-1.gif",
  alt: "Fokker E.III 整机投影原图",
  note: "1200 × 1774 像素。从上到下为正视、俯视、侧视。",
  loading: "verified",
} as const;

export const photos = [
  photo(new URL("./originals/kosin-eiii.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Images7/Putnam/German_Fighter/18-2.jpg", "Kosin 的 E.III 正、侧、俯视，纸面右侧轮底及翼线上抬。", "Kosin 的 E.III 正、侧、俯视，纸面右侧轮底及翼线上抬。", "R. Kosin · The German Fighter since 1915"),
  photo(new URL("./originals/photo-1.jpg", import.meta.url).href,
    "https://www.militaryaviationmuseum.org/aircraft/fokker-e-iii-eindecker/",
    "军事航空博物馆福克 E.III 复制机", "复制机 · 外覆面、翼上撑线和起落架位置对照", "Military Aviation Museum"),
];

export const supplementaryDrawing = {
  image: sheetImage,
  source: "https://www.the-blueprints.com/blueprints/ww1planes/ww1-germany/31351/view/fokker_e-iii/",
  note: "小图俯视一端缺幅，只用其 A–C 机身截面和 D–D 翼型识别截面类别。",
};

export const sourcePanels: AircraftResearchProfile["sourcePanels"] = {
  front: {
    view: "front", asset: threeView.src, dimensions: [1200, 1774], crop: [0, 10, 1200, 309],
    origin: [600, 134], rotation: 0, scale: 1, orientation: "机头朝观察者",
    datum: "机身中面前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "单翼穿过机身中段。上方撑线汇于中线立柱，翼下拉线汇向轮架；两组线之间是开放空间。正视原图 x=140、1060 的主翼上缘墨线分别占 y=106–107、112–113，端点取法给出 5–7 px 高差。轮底在 x=482、715 分别为 y=302、304，以两轮连线的斜率外推 920 px 约为 7.9 px。Kosin 的 E.III 正视中，纸面右侧的翼线和轮底均略高，方向与登记图相反。两图支持图面倾斜的解释；短轮距会放大读线误差，保留原始坐标。",
    landmarks: [
      { point: [600, 29], label: "翼上立柱顶" },
      { point: [261, 122], label: "单层主翼" },
      { point: [600, 267], label: "轮架中央接点" },
      { point: [172, 111], label: "上撑索在外翼上缘的落点" },
      { point: [600, 258], label: "下方翼索汇入轮架中央" },
    ],
  },
  side: {
    view: "side", asset: threeView.src, dimensions: [1200, 1774], crop: [154, 1379, 932, 382],
    origin: [185, 1546], rotation: 0, scale: 1, orientation: "机头朝左",
    datum: "机首前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "机头朝左。上撑线立柱在座舱前段，整流罩前方的细长竖形是桨叶的侧投影。",
    landmarks: [
      { point: [190, 1477], label: "桨叶侧投影" },
      { point: [314, 1455], label: "上撑线立柱" },
      { point: [1000, 1538], label: "尾舵" },
      { point: [428, 1692], label: "轮架后部支撑的下接点" },
      { point: [913, 1569], label: "尾橇前端在机腹的接点" },
    ],
  },
  plan: {
    displayFrame: { size: [501, 479], matrix: [0.2870931, 0.3078697, -0.3078697, 0.2870931, 347.396408, -199.1798774] },
    view: "plan", asset: threeView.src, dimensions: [1200, 1774], crop: [86, 370, 1028, 1014],
    origin: [430, 694], rotation: 0, scale: 1, orientation: "机头朝左上",
    datum: "机身纵向中心线前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "机鼻至尾端沿左上到右下。每一侧只有一片主翼，跨越翼面肋线的斜线通向撑线立柱。",
    landmarks: [
      { point: [304, 1014], label: "翼面与张线" },
      { point: [542, 829], label: "座舱开口" },
      { point: [1043, 1151], label: "水平尾面" },
      { point: [268, 1151], label: "翘曲翼外段的后排索端" },
      { point: [886, 558], label: "对侧后排索端与翼肋交接" },
      { point: [899, 1220], label: "全动水平尾面靠近尾柱的内端" },
    ],
  },
};
