import type { AircraftResearchProfile } from "../types";
import { photos, sourcePanels, supplementaryDrawing, threeView } from "./sources";

export const evidenceMatrix: AircraftResearchProfile["evidenceMatrix"] = [
  {
    module: "机身截面", decision: "补图切站与登记侧视图的纵向配准", primarySource: "three-view",
    sourceLocation: supplementaryDrawing.source, confirmingViews: ["side"],
    value: "以桨盘和方向舵转轴作两点配准。补图 x=37、235 对应主侧视 x=105、899。各切站 x（补图 → 主图，px）为 B–B 135 → 498，C–C 185 → 698。",
    note: "独立校验用主轮轴。补图 x=75 换算 x=257，主图实读 x=257。轮轴纵向位置吻合。B、C 为通型截面，仍须核实其对首批 D.244/18 的适用范围。", status: "measured",
  },
  {
    module: "机身截面", decision: "补图切站与外缘", primarySource: "three-view",
    sourceLocation: supplementaryDrawing.source, confirmingViews: ["side"], status: "measured",
    value: "B–B 和 C–C 均可读出直侧、平底及弧顶。A–A 上缘在图中开放。B、C 为通型补图读数，D.244/18 的逐站尺寸仍待比对。", note: "保留补图原像素坐标；切站 x 取同页侧视。描读容差 2 px。",
  },
  {
    module: "正视结构", decision: "原图投影与部件辨认", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["front"],
    value: sourcePanels.front!.reading, status: "measured", note: "结构位置见本视图的原图像素定位点。",
  },
  {
    module: "侧视结构", decision: "原图投影与部件辨认", primarySource: "three-view",
    sourceLocation: "https://flyingmachines.ru/Images7/Centennial/55b%20Fokker%20Vb/14-1.jpg", confirmingViews: ["side"],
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
    confirmingViews: [], value: "早期量产 D.VII 侧斜照可交叉核对 N 形支柱、机鼻侧板与座舱的先后位置。", status: "photo-supported",
  },
  {
    module: "首批什未林机鼻侧板", decision: "确定本次外形依据", primarySource: "three-view",
    sourceLocation: "https://flyingmachines.ru/Images7/Centennial/55b%20Fokker%20Vb/14-1.jpg", confirmingViews: ["front", "side", "top"],
    value: "以什未林首批 D.244/18 的 Mercedes 安装和首批左侧板近照为基准。专图上排整机显示矩形检修门；右侧早期集气排气口的位置见其下的反向局部图。后续批次增设的成组百叶留在对照图中。", status: "measured",
  },
  {
    module: "首批什未林机鼻侧板补证", decision: "照片及文献的适用范围", primarySource: "photo",
    sourceLocation: "https://flyingmachines.ru/Site2/Crafts/Craft25495.htm", confirmingViews: ["side"], value: "D.244/18 到达部队时的实机照，图注标明福克厂号 2329 与 Mercedes 安装。", status: "photo-supported",
  },
  {
    module: "未定细节", decision: "后续截面与安装核对", primarySource: "three-view",
    sourceLocation: "https://flyingmachines.ru/Images7/Centennial/55b%20Fokker%20Vb/14-1.jpg", confirmingViews: [], value: "D.244/18 图注只确认 Mercedes；精确后缀与内部截面待证。原通型侧图的百叶不参加本修订。", status: "unresolved",
  },
];

export const discrepancyLog: AircraftResearchProfile["discrepancyLog"] = [
  { view: "top", classification: "topology", mismatch: "上版的整机轮廓合并了固定件、活动面或索线。",
    change: "俯视上翼两端向前突出的平衡部位连在副翼上，下翼后缘位于更靠中线的位置。正视机身旁的支柱有可见宽度，交叉张线记录在轮架之间。尾部沿弯曲平衡角及尾柱分出方向舵。", evidence: threeView.source },

  { view: "side", classification: "silhouette", mismatch: "椭圆检修侧板后方的接缝在侧视中受遮挡。",
    change: "按早期 Mercedes 侧视重读前板可见弧段和矩形检修门。", evidence: sourcePanels.side!.asset },
];
