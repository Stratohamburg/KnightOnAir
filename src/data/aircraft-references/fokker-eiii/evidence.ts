import type { AircraftResearchProfile } from "../types";
import { photos, sourcePanels, supplementaryDrawing, threeView } from "./sources";

export const evidenceMatrix: AircraftResearchProfile["evidenceMatrix"] = [
  {
    module: "机身截面", decision: "补图切站与登记侧视图的纵向配准", primarySource: "three-view",
    sourceLocation: supplementaryDrawing.source, confirmingViews: ["side"],
    value: "以桨盘和方向舵转轴作两点配准。补图 x=49、253 对应主侧视 x=185、978。各切站 x（补图 → 主图，px）为 A–A 66 → 251，B–B 157 → 605，C–C 233 → 900。",
    note: "独立校验用主轮轴。补图 x=77 换算 x=294，主图实读 x=298。两图在轮轴处相差约 4 px。站位可用于对照，各截面尺寸仍取对应侧、俯视外廓。", status: "measured",
  },
  {
    module: "机身截面", decision: "补图切站与外缘", primarySource: "three-view",
    sourceLocation: supplementaryDrawing.source, confirmingViews: ["side"], status: "measured",
    value: "A–A 圆拱上部、平底，B–B 与 C–C 均为矩形。C 站图幅仅约 16 × 8 px，仅支持截面类别。", note: "保留补图原像素坐标；切站 x 取同页侧视。描读容差 2 px。",
  },
  {
    module: "正视中面与高差", decision: "原图墨线复测", primarySource: "three-view", sourceLocation: threeView.source,
    confirmingViews: ["front"], status: "measured", value: "正视原图 x=140、1060 的主翼上缘墨线分别占 y=106–107、112–113，端点取法给出 5–7 px 高差。轮底在 x=482、715 分别为 y=302、304，以两轮连线的斜率外推 920 px 约为 7.9 px。",
  },
  {
    module: "正视中面与高差", decision: "同构型图版对读", primarySource: "three-view",
    sourceLocation: "https://flyingmachines.ru/Images7/Putnam/German_Fighter/18-2.jpg", confirmingViews: ["front"], status: "measured", value: "Kosin 的 E.III 正视中，纸面右侧的翼线和轮底均略高，方向与登记图相反。两图支持图面倾斜的解释；短轮距会放大读线误差，保留原始坐标。",
  },
  {
    module: "undercarriage", decision: "可见边界", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["front"], status: "measured",
    value: "以两轮接地线复测主翼高差，补入 A–C 截面与轮架支腿。", note: "各侧原图坐标见 contours.ts。遮挡端点止于最后可见边界。",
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
    confirmingViews: [], value: "军事航空博物馆复制机的前斜照片能辨认翼根、翼上立柱和轮轴支架。后景另有其他飞机。", status: "photo-supported",
  },
  {
    module: "构型与遮挡区域", decision: "待补证据", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: [], value: "复制机只支持可见安装关系；翼根张线的遮挡端点和原机内部接头待补。", status: "unresolved",
  },
];

export const discrepancyLog: AircraftResearchProfile["discrepancyLog"] = [
  { view: "top", classification: "topology", mismatch: "张线图层只覆盖了部分可见索段。",
    change: "俯视翼面有内外两排索端黑点，补录内段可见索线。", evidence: threeView.source },
  { view: "top", classification: "topology", mismatch: "上版的整机轮廓合并了固定件、活动面或索线。",
    change: "单翼采用扭翼操纵，桅杆到翼面的张线独立描读。水平尾部由左右两片全动舵面组成，侧视圆舵位于尾柱之后。主轮中心与桨轴分开归属。", evidence: threeView.source },

  { view: "side", classification: "silhouette", mismatch: "缩图上主轮中心圆与桨毂后端容易读宽。",
    change: "放大侧投影重描主轮中心和桨毂可见边。", evidence: threeView.source },
  { view: "front", classification: "source", mismatch: "主翼正视原图在对应横站存在高差。中面 ±460 px 处纵坐标为 113、106 px，相差 7 px，超过两侧合计的 6 px 描读容差。",
    change: "正视原图 x=140、1060 的主翼上缘墨线分别占 y=106–107、112–113，端点取法给出 5–7 px 高差。轮底在 x=482、715 分别为 y=302、304，以两轮连线的斜率外推 920 px 约为 7.9 px。Kosin 的 E.III 正视中，纸面右侧的翼线和轮底均略高，方向与登记图相反。两图支持图面倾斜的解释；短轮距会放大读线误差，保留原始坐标。", evidence: threeView.source },
  { view: "top", classification: "silhouette", mismatch: "r1 的轮廓未能按投影区分部件，连同旧截面、对称读数一起退回。",
    change: "从原图分别取左右可见段。左翼前缘至翼尖，进入圆弧后沿端边后退。",
    evidence: threeView.source },
];
