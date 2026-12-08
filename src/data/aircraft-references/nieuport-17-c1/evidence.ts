import type { AircraftResearchProfile } from "../types";
import { photos, sourcePanels, supplementaryDrawing, threeView } from "./sources";

export const evidenceMatrix: AircraftResearchProfile["evidenceMatrix"] = [
  {
    module: "机身截面", decision: "补图切站与登记侧视图的纵向配准", primarySource: "three-view",
    sourceLocation: supplementaryDrawing.source, confirmingViews: ["side"],
    value: "以桨盘和方向舵转轴作两点配准。补图 x=48、198 对应主侧视 x=215、897。各切站 x（补图 → 主图，px）为 A–A 57 → 256，B–B 118 → 533，C–C 179 → 811。",
    note: "独立校验用主轮轴。补图 x=68 换算 x=306，主图实读 x=310。两图在轮轴处相差约 4 px。A–A 靠近前罩，B–B、C–C 约束机身中后段。", status: "measured",
  },
  {
    module: "机身截面", decision: "补图切站与外缘", primarySource: "three-view",
    sourceLocation: supplementaryDrawing.source, confirmingViews: ["side"], status: "measured",
    value: "A–A 近圆，B–B 有折肩及平底，C–C 为窄小尾段。小图限制 C 站圆角读数。", note: "保留补图原像素坐标；切站 x 取同页侧视。描读容差 2 px。",
  },
  {
    module: "interplane-strut、lower-wing", decision: "可见边界", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["side"], status: "measured",
    value: "核对 V 形支柱在下翼的汇合处及机身 A–C 截面。", note: "各侧原图坐标见 contours.ts。遮挡端点止于最后可见边界。",
  },
  {
    module: "正视结构", decision: "原图投影与部件辨认", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["front"],
    value: sourcePanels.front!.reading, status: "measured", note: "结构位置见本视图的原图像素定位点。",
  },
  {
    module: "侧视结构", decision: "原图投影与部件辨认", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["side"],
    value: sourcePanels.side!.reading, status: "measured", note: "结构位置见本视图的原图像素定位点。",
  },
  {
    module: "俯视结构", decision: "原图投影与部件辨认", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["top"],
    value: sourcePanels.plan!.reading, status: "measured", note: "结构位置见本视图的原图像素定位点。",
  },
  {
    module: "整机安装", decision: "照片补证范围", primarySource: "photo",
    sourceLocation: photos.map(photo => photo.source).filter((url, i, urls) => urls.indexOf(url) === i).join(" · "),
    confirmingViews: [], value: "新增的 N.17 前斜实拍可见窄下翼、外侧 V 形支柱和座舱前机身上部；与英军 B1566 的翼上安装分开记录。", status: "photo-supported",
  },
  {
    module: "构型与遮挡区域", decision: "待补证据", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: [], value: "原图的固定设备细部、圆罩下缘和下翼根被遮挡的接缝待近照补齐。", status: "unresolved",
  },
];

export const discrepancyLog: AircraftResearchProfile["discrepancyLog"] = [
  { view: "top", classification: "topology", mismatch: "上版的整机轮廓合并了固定件、活动面或索线。",
    change: "翼间 V 形支柱的两臂在窄下翼汇合，跨翼格的细索单列。方向舵整片绕尾柱活动；俯视平尾后缘铰线两侧各有一片升降舵。", evidence: threeView.source },
];
