import type { AircraftResearchProfile } from "../types";
import { sourcePanels, threeView } from "./sources";

export const evidenceMatrix: AircraftResearchProfile["evidenceMatrix"] = [
  {
    module: "后机身侧框", decision: "工厂裸架的构件辨认", primarySource: "photo",
    sourceLocation: "https://flyingmachines.ru/Images7/Putnam/HP/28-1.jpg", confirmingViews: ["side"],
    value: "Barnes 图注指定 British Caudron 在 Cricklewood 制造的 O/400 机身。沿后机身下纵梁可依次看见竖框连接，格内细斜线与下纵梁分别可辨。照片只能核对侧框构造，未给 D8350 机身横剖或动力短舱站位。", status: "photo-supported",
  },
  {
    module: "安装接点", decision: "同构型结构图核对", primarySource: "three-view",
    sourceLocation: "https://airwar.ru/image/idop/bww1/hp400/hp400-2.gif", confirmingViews: ["side", "front"],
    value: "O/400 剖视图中 108 标出翼身接点，107 标出短舱支撑，75–81 和 85–87 可分别识别上下活动面、尾翼支柱与接点。图中缺乏短舱横切站号，D8350 短舱外形仍需对应剖面。", status: "measured",
  },
  {
    module: "lower-wing", decision: "可见边界", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["front"], status: "measured",
    value: "核对双短舱与中央机身之间两侧下翼可见段。", note: "各侧原图坐标见 contours.ts。遮挡端点止于最后可见边界。",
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
    sourceLocation: "https://www.aviastar.org/air/england/handley_hp12.php",
    confirmingViews: [], value: "D8350 编号可从侧斜照机身识别，展开翼外段与前斜照的桨和主轮组可分别核对。", status: "photo-supported",
  },
  {
    module: "构型与遮挡区域", decision: "待补证据", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: [], value: "通型图支持展开翼；D8350 折翼铰链截面与短舱内侧安装待近照核对。", status: "unresolved",
  },
];

export const discrepancyLog: AircraftResearchProfile["discrepancyLog"] = [
  { view: "front", classification: "topology", mismatch: "张线图层只覆盖了部分可见索段。",
    change: "按柱头、桨叶遮挡边缘及机身侧缘拆出左右内翼格与机身至动力舱的索段。俯视另录两侧翼上撑索，侧视补入桅杆的前后两脚。桨后的具体接头仍待近照。", evidence: threeView.source },
  { view: "top", classification: "topology", mismatch: "上版的整机轮廓合并了固定件、活动面或索线。",
    change: "后机身背线在侧视近水平，斜索从机背通向双层尾翼上方。上翼外段桅杆与索分开。俯视长上翼两端的突出部分随副翼，侧视可见近侧方向舵与前立柱。重合的两层升降舵仅记录可见边。", evidence: threeView.source },

  { view: "top", classification: "silhouette", mismatch: "r1 的轮廓未能按投影区分部件，连同旧截面、对称读数一起退回。",
    change: "从原图分别取左右可见段。较长上翼外侧前缘到翼尖，圆徽在其内侧。",
    evidence: threeView.source },
];
