import sheetImage from "./originals/sheet.jpg";
import type { AircraftResearchProfile } from "../types";
import { photo } from "../sources";

export const threeView = {
  src: new URL("./originals/detail.gif", import.meta.url).href,
  source: "https://www.airwar.ru/image/idop/other1/m9/m9-1.gif",
  alt: "Grigorovich M-9 整机投影原图",
  note: "1200 × 1672 像素。从上到下为正视、俯视、侧视。",
  loading: "verified",
} as const;

export const photos = [
  photo(new URL("./originals/photo-1.jpg", import.meta.url).href,
    "https://www.airwar.ru/enc/other1/m9.html", "格里戈罗维奇 M-9 地面斜视", "地面斜视 · 艇底与翼下浮筒", "Airwar.ru"),
  photo(new URL("./originals/photo-2.jpg", import.meta.url).href,
    "https://www.airwar.ru/enc/other1/m9.html", "格里戈罗维奇 M-9 水面前视", "水面前视 · 座舱、翼组和发动机支撑", "Airwar.ru"),
];

export const sectionDrawing = {
  image: new URL("./originals/section-sheet.png", import.meta.url).href,
  source: "https://www.airwar.ru/other/draw/m9.zip",
  note: "m9/m_9_4a.tif。M-9 图册第二张将 А、Б、В 切站标在侧视艇身，正视及侧视可见单台翼间推进发动机、翼下浮筒与同一处艇底断阶。Б–Б 只提供侧壁和底部外伸边。以艇首、尾舵转轴为基准，切站图 x=820、2716 对应主侧视 x=278、875。以艇底断阶独立校验，换算 x=514，主图墨线 x=512–514。",
};

export const supplementaryDrawing = {
  image: sheetImage,
  source: "https://www.the-blueprints.com/blueprints/ww1planes/ww1-russia/36121/view/grigorovich_m-9_russia_1915/",
  note: "小图正视在右下，侧视在右上且艇首朝右，左侧是横摆的俯视。侧视方向与主图相反。",
};

export const sourcePanels: AircraftResearchProfile["sourcePanels"] = {
  front: {
    view: "front", asset: threeView.src, dimensions: [1200, 1672], crop: [0, 50, 1200, 282],
    origin: [600, 275], rotation: 0, scale: 1, orientation: "机头朝观察者",
    datum: "机身中面前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "中央 V 形艇底与外侧浮筒分离。翼间中线为动力安装，在该正投影中与前后支架重叠。",
    landmarks: [
      { point: [602, 287], label: "中央艇底" },
      { point: [1059, 263], label: "外侧浮筒" },
      { point: [545, 158], label: "翼间动力支架" },
      { point: [138, 239], label: "外侧浮筒的顶面位于下翼之下" },
      { point: [551, 227], label: "艇身侧壁与下翼的接点" },
    ],
  },
  side: {
    view: "side", asset: threeView.src, dimensions: [1200, 1672], crop: [246, 1328, 729, 323],
    origin: [275, 1548], rotation: 0, scale: 1, orientation: "机头朝左",
    datum: "机首前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "艇首朝左，侧视可见上方的推进桨盘侧缘、艇底断阶及尾舵。艇身上方的竖直细线沿桨盘平面。",
    landmarks: [
      { point: [595, 1412], label: "推进桨侧投影" },
      { point: [512, 1612], label: "艇底台阶" },
      { point: [901, 1455], label: "垂直尾面" },
      { point: [599, 1557], label: "推进桨下端与艇身上缘之间的间隙" },
      { point: [779, 1484], label: "平尾前端在尾架上的支点" },
    ],
  },
  plan: {
    displayFrame: { size: [501, 406], matrix: [0.2820592, 0.3024715, -0.3024715, 0.2820592, 337.0060579, -195.2973099] },
    view: "plan", asset: threeView.src, dimensions: [1200, 1672], crop: [115, 356, 968, 982],
    origin: [421, 664], rotation: 0, scale: 1, orientation: "机头朝左上",
    datum: "机身纵向中心线前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "机首朝左上，艇首开口在横向主翼之前。垂直尾面投为近中线的薄线，两侧是水平尾面。",
    landmarks: [
      { point: [478, 721], label: "艇首开口" },
      { point: [605, 853], label: "中央动力安装" },
      { point: [806, 1187], label: "水平尾面" },
      { point: [478, 803], label: "艇首轮廓在上翼前缘处被遮挡" },
      { point: [895, 619], label: "副翼内端与主翼后缘的折角" },
      { point: [799, 1151], label: "图左升降舵的铰线穿过尾面" },
    ],
  },
};
