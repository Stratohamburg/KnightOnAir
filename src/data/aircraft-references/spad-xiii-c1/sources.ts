import sheetImage from "./originals/sheet.jpg";
import type { AircraftResearchProfile } from "../types";
import { photo } from "../sources";

export const threeView = {
  src: new URL("./originals/detail.gif", import.meta.url).href,
  source: "https://www.airwar.ru/image/idop/fww1/spads13/spads13-1.gif",
  alt: "SPAD XIII C.1 整机投影原图",
  note: "1420 × 2391 像素。从上到下为正视、俯视、侧视。",
  loading: "verified",
} as const;

export const photos = [
  photo(new URL("./originals/early-late-wings.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Site2/Crafts/Craft25468.htm", "Davilla 与 Soltan 的俯视对照图，纸面上半翼标 Late wing，下半翼标 Early wing",
    "Davilla 与 Soltan 的俯视对照图，纸面上半翼标 Late wing，下半翼标 Early wing。右侧三个小图为机身截面。", "French Aircraft of the First World War"),
  photo(new URL("./originals/spa97.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Site2/Crafts/Craft25468.htm", "Spa.97 的晚期量产机侧前照",
    "Spa.97 的晚期量产机侧前照。驾驶员前方斜向拉线外的木整流罩容易误读为额外支柱。", "Pilots and Planes 图档"),
  photo(new URL("./originals/photo-1.jpg", import.meta.url).href,
    "https://www.airwar.ru/enc/fww1/spads13.html", "SPAD XIII C.1 · 左后斜视 · 机身与尾部", "左后斜视 · 机身与尾部", "Airwar.ru"),
  photo(new URL("./originals/photo-2.jpg", import.meta.url).href,
    "https://www.airwar.ru/enc/fww1/spads13.html", "SPAD XIII C.1 · 右侧斜视 · 机鼻、翼间支柱与张线", "右侧斜视 · 机鼻、翼间支柱与张线", "Airwar.ru"),
  photo(new URL("./originals/spads13-4.jpg", import.meta.url).href,
    "https://www.airwar.ru/enc/fww1/spads13.html", "SPAD XIII C.1 历史照片", "从尾部观察上下翼、水平尾翼及翼间支柱。", "Airwar.ru"),
];

export const supplementaryDrawing = {
  image: sheetImage,
  source: "https://www.airwar.ru/other/draw2/spad13.html",
  note: "小幅图有 A、B、C 机身切站与 D–D 翼型。它们的位置由截线字母索引，不能当作整机俯视散件。",
};

export const sourcePanels: AircraftResearchProfile["sourcePanels"] = {
  front: {
    view: "front", asset: threeView.src, dimensions: [1420, 2391], crop: [3, 10, 1414, 526],
    origin: [707, 236], rotation: 0, scale: 1, orientation: "机头朝观察者",
    datum: "机身中面前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "正面带栅格的圆形散热器位于桨毂之后。正视外层大圆弧是桨盘；支柱和张线在翼间分别可见。",
    landmarks: [
      { point: [700, 239], label: "桨毂与散热器" },
      { point: [191, 208], label: "外侧翼间支柱" },
      { point: [413, 191], label: "内侧支柱位置" },
      { point: [417, 211], label: "中间竖杆在交叉张线中心处通过" },
      { point: [618, 448], label: "轮架斜杆与横轴的接点" },
    ],
  },
  side: {
    view: "side", asset: threeView.src, dimensions: [1420, 2391], crop: [178, 1872, 1109, 516],
    origin: [218, 2107], rotation: 0, scale: 1, orientation: "机头朝左",
    datum: "机首前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "桨叶侧投影在散热器之前；机鼻整流板沿机身向后，侧面排气管与蒙皮外缘分离。",
    landmarks: [
      { point: [222, 1998], label: "桨叶侧投影" },
      { point: [304, 2087], label: "机鼻整流板" },
      { point: [1191, 2015], label: "方向舵" },
      { point: [576, 2018], label: "座舱后唇抬高并接向机背" },
      { point: [938, 2041], label: "垂尾前缘从后机背抬升" },
    ],
  },
  plan: {
    displayFrame: { size: [486, 501], matrix: [0.2370012, 0.2541526, -0.2541526, 0.2370012, 386.3973745, -219.8299344] },
    view: "plan", asset: threeView.src, dimensions: [1420, 2391], crop: [68, 574, 1297, 1270],
    origin: [481, 1028], rotation: 0, scale: 1, orientation: "机头朝左上",
    datum: "机身纵向中心线前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "机头朝左上，上翼覆盖下翼的主要部分。可见翼尖拐角、肋线和圆徽；方形翼尖仍有局部圆角。",
    landmarks: [
      { point: [1010, 786], label: "翼面圆徽" },
      { point: [696, 1219], label: "座舱开口" },
      { point: [1219, 1523], label: "平尾" },
      { point: [492, 1417], label: "图左副翼内缘和铰线交点" },
      { point: [633, 1324], label: "中央后缘切口让出座舱位置" },
      { point: [1126, 1618], label: "左右升降舵之间的中央间隙" },
    ],
  },
};
