import type { AircraftResearchProfile } from "../types";
import { photos, sourcePanels, supplementaryDrawing, threeView } from "./sources";

export const evidenceMatrix: AircraftResearchProfile["evidenceMatrix"] = [
  {
    module: "机身截面", decision: "补图切站与登记侧视图的纵向配准", primarySource: "three-view",
    sourceLocation: supplementaryDrawing.source, confirmingViews: ["side"],
    value: "以桨盘和方向舵转轴作两点配准。补图 x=76、290 对应主侧视 x=264、956。各切站 x（补图 → 主图，px）为 A–A 80 → 277，B–B 141 → 474，C–C 232 → 768。",
    note: "独立校验用主轮轴。补图 x=118 换算 x=400，主图实读 x=404。两图在轮轴处相差约 4 px，可将这些切站用于比较机身前、中、后段。", status: "measured",
  },
  {
    module: "机身截面", decision: "补图切站与外缘", primarySource: "three-view",
    sourceLocation: supplementaryDrawing.source, confirmingViews: ["side"], status: "measured",
    value: "A–A 下缘圆收。B–B 有圆顶、直立侧壁和平底，C–C 为矩形。", note: "保留补图原像素坐标；切站 x 取同页侧视。描读容差 2 px。",
  },
  {
    module: "lower-wing、fuselage", decision: "可见边界", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["front"], status: "measured",
    value: "核对机腹与下翼中央段的净空及机身 A–C 截面。", note: "各侧原图坐标见 contours.ts。遮挡端点止于最后可见边界。",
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
    confirmingViews: [], value: "J8251 的侧斜照可辨认前后座舱及机腹与下翼间隙。", status: "photo-supported",
  },
  {
    module: "构型与遮挡区域", decision: "待补证据", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: [], value: "机腹短支柱被下翼遮住的端点和蒙皮内安装深度待截面补证。", status: "unresolved",
  },
];

export const discrepancyLog: AircraftResearchProfile["discrepancyLog"] = [
  { view: "front", classification: "topology", mismatch: "张线图层只覆盖了部分可见索段。",
    change: "沿两侧内柱向中央翼段补可见斜索，保留与近侧桨叶重叠的断口。", evidence: threeView.source },
  { view: "top", classification: "topology", mismatch: "上版的整机轮廓合并了固定件、活动面或索线。",
    change: "两根翼间斜柱在侧视有可见厚度，跨接前后柱的细线单列为张线。俯视沿上下翼各自露出的后缘分开副翼。侧视沿尾柱分开固定垂尾和方向舵。", evidence: threeView.source },

  { view: "top", classification: "silhouette", mismatch: "r1 的轮廓未能按投影区分部件，连同旧截面、对称读数一起退回。",
    change: "从原图分别取左右可见段。上翼前缘至纸面左下翼尖，沿圆徽外侧转弯。",
    evidence: threeView.source },
];
