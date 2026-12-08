import type { AircraftResearchProfile } from "../types";
import { photos, sectionDrawing, sourcePanels, threeView } from "./sources";

export const evidenceMatrix: AircraftResearchProfile["evidenceMatrix"] = [
  {
    module: "艇身", decision: "带站号的横截面", primarySource: "three-view",
    sourceLocation: sectionDrawing.source, confirmingViews: ["side", "front"],
    value: "А–А 的底部两侧过渡到中线龙骨，В–В 为后艇身四边截面；Б–Б 只有两侧壁、底板及外伸边的局部剖面，开口处保留。三站沿同图侧视字母定位。", note: sectionDrawing.note, status: "measured",
  },
  {
    module: "wing-float", decision: "可见边界", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["front"], status: "measured",
    value: "分别描读左右外浮筒侧边与底边。", note: "各侧原图坐标见 contours.ts。遮挡端点止于最后可见边界。",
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
    confirmingViews: [], value: "水面及岸上照片均见单台高置发动机、双翼和翼下浮筒。艇底内部的肋框被外蒙皮遮住。", status: "photo-supported",
  },
  {
    module: "构型与遮挡区域", decision: "待补证据", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: [], value: "艇底断阶的横向剖面与中央发动机支架背部接点待补。", status: "unresolved",
  },
];

export const discrepancyLog: AircraftResearchProfile["discrepancyLog"] = [
  { view: "front", classification: "topology", mismatch: "张线图层只覆盖了部分可见索段。",
    change: "由外浮筒向内逐格核对，将内一格的两组交叉索分开登记。", evidence: threeView.source },
  { view: "top", classification: "topology", mismatch: "上版的整机轮廓合并了固定件、活动面或索线。",
    change: "水平尾翼前的固定面止于铰线，两侧向前伸出的圆角随升降舵。侧视尾部斜向支架按可见杆边描读，内部留空。浮筒本体和短支柱分别登记。", evidence: threeView.source },

  { view: "top", classification: "silhouette", mismatch: "尾部中线旁的纵线在缩图中重合。",
    change: "按平尾前缘和升降舵铰线的可见交点缩短尾翼中线。", evidence: threeView.source },
  { view: "top", classification: "silhouette", mismatch: "r1 的轮廓未能按投影区分部件，连同旧截面、对称读数一起退回。",
    change: "从原图分别取左右可见段。左外翼前缘到翼端前角，止于端边。",
    evidence: threeView.source },
];
