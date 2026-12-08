import sheetImage from "./originals/sheet.jpg";
import type { AircraftResearchProfile } from "../types";
import { photo } from "../sources";

export const threeView = {
  src: new URL("./originals/detail.gif", import.meta.url).href,
  source: "https://www.airwar.ru/enc/fww1/s16.html",
  alt: "Sikorsky S-16 整机投影原图",
  note: "1200 × 2007 像素。从上到下为正视、俯视、侧视。",
  loading: "verified",
} as const;

export const photos = [
  photo(new URL("./originals/radutskiy-1.png", import.meta.url).href,
    "https://airwar.ru/other/draw/siks16.html", "Радуцкий C-XVI · 侧投影与 А、Б、В、Г 切站",
    "原稿第 1 张。保留切站字母与剖面原像素，供比较第 39 页座舱局部。该图图题仅标 С-XVI。", "А. Радуцкий · Airwar"),
  photo(new URL("./originals/radutskiy-2.png", import.meta.url).href,
    "https://airwar.ru/other/draw/siks16.html", "Радуцкий C-XVI · 正视及机翼投影",
    "正视只展示一侧翼尖，能读取同侧上下半翼展。Д–Д 和 Е–Е 标的是翼型。", "А. Радуцкий · Airwar"),
  photo(new URL("./originals/series-38.png", import.meta.url).href,
    "https://airwar.ru/other/draw/sikorskycXVI.zip", "С-16сер 第 38 页 · 轮式量产型",
    "与第 39 页相邻。第 38 页图注写明 С-16сер，完整正视可复核上下翼展，侧视可复核座舱整流罩后缘。", "Airwar 图纸资料"),
  photo(new URL("./originals/series-30.png", import.meta.url).href,
    "https://airwar.ru/other/draw/sikorskycXVI.zip", "С-16сер 图册第 30 页 · 四轮架和中央安装", "С-16сер 图册第 30 页 · 四轮架和中央安装", "Airwar 图纸资料"),
  photo(new URL("./originals/series-31.png", import.meta.url).href,
    "https://airwar.ru/other/draw/sikorskycXVI.zip", "С-16сер 图册第 31 页 · 翼梁、后桁架与尾翼连接", "С-16сер 图册第 31 页 · 翼梁、后桁架与尾翼连接", "Airwar 图纸资料"),
  photo(new URL("./originals/series-39.png", import.meta.url).href,
    "https://airwar.ru/other/draw/sikorskycXVI.zip", "С-16сер 图册第 39 页 · 座舱局部与对侧投影", "С-16сер 图册第 39 页 · 座舱局部与对侧投影", "Airwar 图纸资料"),
  photo(new URL("./originals/maslov-s16.jpg", import.meta.url).href,
    "https://flyingmachines.ru/Images7/Russian_M/153-1.jpg", "Maslov 图版底部为短下翼四轮构型正视，右侧下表面投影可辨认被上翼遮挡的下翼。", "Maslov 图版底部为短下翼四轮构型正视，右侧下表面投影可辨认被上翼遮挡的下翼。", "М. Маслов · Русские самолеты Первой Мировой"),
  photo(new URL("./originals/photo-1.jpg", import.meta.url).href,
    "https://www.airwar.ru/enc/fww1/s16.html", "西科尔斯基 S-16 地面侧视", "地面侧视 · 机身和主轮站位", "Airwar.ru"),
  photo(new URL("./originals/photo-2.jpg", import.meta.url).href,
    "https://www.airwar.ru/enc/fww1/s16.html", "西科尔斯基 S-16 地面斜视", "地面斜视 · 上下翼和翼间支撑", "Airwar.ru"),
];

export const supplementaryDrawing = {
  image: sheetImage,
  source: "https://www.the-blueprints.com/blueprints/ww1planes/ww1-russia/36171/view/sikorsky_s-16_russia_1915/",
  note: "早期小图可见上下翼近似等展，与量产详图的短下翼不符。两图的轮架、翼展和站位分开使用。",
};

export const sourcePanels: AircraftResearchProfile["sourcePanels"] = {
  front: {
    view: "front", asset: threeView.src, dimensions: [1200, 2007], crop: [0, 23, 1200, 496],
    origin: [599, 250], rotation: 0, scale: 1, orientation: "机头朝观察者",
    datum: "机身中面前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "量产图下翼短于上翼，前方两组轮架与中线桨毂分开。左右翼间的交叉张线可从端点识别。登记图 x=139、1059 的上翼上缘墨线为 y=57–58、50，实际差 7–8 px。旧描线插值在 x=139 读到 59。内站 x=239、959 的墨线为 63–64、57，差 6–7 px。Maslov 的四轮、短下翼正视图上，中线约 x=371，x=146、596 的上翼上缘均为 y=960，x=82、660 均为 y=955。登记图轮架横杆和尾面也略向纸面右侧升高；保留主图读数，现有证据不足以认定单侧翼高差。",
    landmarks: [
      { point: [600, 250], label: "机鼻桨毂" },
      { point: [212, 172], label: "翼间立柱" },
      { point: [467, 462], label: "主轮组" },
      { point: [216, 289], label: "外侧翼间柱下端与交叉张线共用翼格角点" },
      { point: [463, 425], label: "轮式量产型轮架的外侧轮轴端" },
    ],
  },
  side: {
    view: "side", asset: threeView.src, dimensions: [1200, 2007], crop: [123, 1520, 1005, 476],
    origin: [158, 1737], rotation: 0, scale: 1, orientation: "机头朝左",
    datum: "机首前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "侧投影的轮轴下方可见车轮；后机身内的斜杆和外缘分开。尾端上翘的外形属于垂直尾面。",
    landmarks: [
      { point: [298, 1930], label: "主轮" },
      { point: [644, 1743], label: "后机身斜撑" },
      { point: [1002, 1649], label: "垂直尾面" },
      { point: [414, 1747], label: "后翼间柱穿过下翼上缘处" },
      { point: [992, 1683], label: "方向舵铰轴与平尾侧投影相交" },
    ],
  },
  plan: {
    displayFrame: { size: [501, 454], matrix: [0.2327014, 0.2873624, -0.2873624, 0.2327014, 424.9097542, -188.2764219] },
    view: "plan", asset: threeView.src, dimensions: [1200, 2007], crop: [57, 496, 1080, 1061],
    origin: [430, 780], rotation: 0, scale: 1, orientation: "机头朝左上",
    datum: "机身纵向中心线前端识别点；保留原纸方向，单位为原图像素",
    lineWidth: "约 2–5 px", status: "registered",
    reading: "机头朝左上，座舱之后的纵向桁架通向尾部。翼端肋线止于翼缘，横跨翼面的操纵线需另认。",
    landmarks: [
      { point: [610, 978], label: "座舱开口" },
      { point: [765, 1158], label: "后机身桁架" },
      { point: [1017, 1336], label: "水平尾面" },
      { point: [412, 1099], label: "图左副翼内缘与铰线相接" },
      { point: [836, 1285], label: "桁架尾段接入水平安定面" },
      { point: [938, 1396], label: "升降舵中间让出尾柱的位置" },
    ],
  },
};
