import type { AircraftResearchProfile } from "../types";
import { photos, sectionDrawing, sourcePanels, threeView } from "./sources";

export const evidenceMatrix: AircraftResearchProfile["evidenceMatrix"] = [
  {
    module: "机身", decision: "带站号的横截面", primarySource: "three-view",
    sourceLocation: sectionDrawing.source, confirmingViews: ["side", "front"],
    value: "按本页图题 G-V、基本型单垂尾和双后推短舱定位。A、B 两站机身呈近方形，C 站腹侧轮廓向内折回。D–D 的薄截面属于机翼。", note: sectionDrawing.note, status: "measured",
  },
  {
    module: "nacelle", decision: "可见边界", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["front"], status: "measured",
    value: "分别描读双短舱前部，排除桨盘回转圆。", note: "各侧原图坐标见 contours.ts。遮挡端点止于最后可见边界。",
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
    confirmingViews: [], value: "同型地面照片可对照上、下翼间的支柱和后推式安装；侧视遮挡了远侧短舱。", status: "photo-supported",
  },
  {
    module: "构型与遮挡区域", decision: "待补证据", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: [], value: "两短舱内侧接头和机腹通道横截面未显露。", status: "unresolved",
  },
];

export const discrepancyLog: AircraftResearchProfile["discrepancyLog"] = [
  { view: "top", classification: "topology", mismatch: "上版的整机轮廓合并了固定件、活动面或索线。",
    change: "上翼副翼端部伸出固定翼尖。正视短舱后的大圆及箭头是桨回转示意，侧视另有后推桨的实际边缘。带十字标记的方向舵包含铰轴前上方的平衡部分。", evidence: threeView.source },

  { view: "top", classification: "silhouette", mismatch: "垂尾投影前端与后机身纵线邻近。",
    change: "从平尾根部向后读出中线窄面，保留机身两侧原线。", evidence: threeView.source },
  { view: "top", classification: "silhouette", mismatch: "r1 的轮廓未能按投影区分部件，连同旧截面、对称读数一起退回。",
    change: "从原图分别取左右可见段。左上翼前缘沿外翼折向翼尖，到首个翼尖角。",
    evidence: threeView.source },
];
