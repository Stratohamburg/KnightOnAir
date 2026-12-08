import type { AircraftResearchProfile } from "../types";
import { sourcePanels, threeView } from "./sources";

export const evidenceMatrix: AircraftResearchProfile["evidenceMatrix"] = [
  {
    module: "艇身侧板与折角", decision: "工厂照片的可见边界", primarySource: "photo",
    sourceLocation: "https://flyingmachines.ru/Images7/Centennial/23%20America%202/27-2.jpg", confirmingViews: ["side"],
    value: "Owers 图注指定 Aircraft Manufacturing Co 工厂的 F.2A 艇身。工作架之间可见侧板下缘与下部折线。照片缺机号、横切方向和站位，仅用于辨认边界，N4545 的艏部与断阶横剖仍待证。", status: "photo-supported",
  },
  {
    module: "艇身切站", decision: "艇身构型与出版资料核对", primarySource: "photo",
    sourceLocation: "https://flyingmachines.ru/Site2/Crafts/Craft25636.htm", confirmingViews: [],
    value: "Bruce 在 F.2A/F.2C 条目中把倒三角底肋和阶距归于 Porte II 原型；Owers 图注另列改装 F.2A 艇身的 H-12。开放座舱 N4545 的切站形状和站号仍待证。", status: "unresolved",
  },
  {
    module: "wing-float", decision: "可见边界", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["front"], status: "measured",
    value: "分别读出左右浮筒在下翼外侧露出的轮廓。", note: "各侧原图坐标见 contours.ts。遮挡端点止于最后可见边界。",
  },
  {
    module: "正视结构", decision: "原图投影与部件辨认", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["front"],
    value: sourcePanels.front!.reading, status: "measured", note: "结构位置见本视图的原图像素定位点。",
  },
  {
    module: "侧视结构", decision: "原图投影与部件辨认", primarySource: "three-view",
    sourceLocation: "https://flyingmachines.ru/Images7/Centennial/23%20America%202/20-1.jpg", confirmingViews: ["side"],
    value: sourcePanels.side!.reading, status: "measured", note: "结构位置见本视图的原图像素定位点。",
  },
  {
    module: "俯视结构", decision: "原图投影与部件辨认", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["top"],
    value: sourcePanels.plan!.reading, status: "measured", note: "结构位置见本视图的原图像素定位点。",
  },
  {
    module: "整机安装", decision: "照片补证范围", primarySource: "photo",
    sourceLocation: "https://www.aviastar.org/air/england/felixstowe_f2.php",
    confirmingViews: [], value: "两张实机斜照可见左右发动机、艇身和外侧浮筒。背光和机翼遮挡了座舱上缘。", status: "photo-supported",
  },
  {
    module: "开放驾驶位与艏部开口", decision: "确定本次外形依据", primarySource: "three-view",
    sourceLocation: "https://flyingmachines.ru/Images7/Centennial/23%20America%202/20-1.jpg", confirmingViews: ["front", "side", "top"],
    value: "N4545 的图注与俯斜照片共同确认开放驾驶位，在艏部圆形开口之后。Owers 的 F.2A 图 1 侧视补证低矮风挡、前甲板及艇底断阶；下方正视缺一侧翼尖。", status: "measured",
  },
  {
    module: "开放驾驶位与艏部开口补证", decision: "照片及文献的适用范围", primarySource: "photo",
    sourceLocation: "https://flyingmachines.ru/Site2/Crafts/Craft25636.htm", confirmingViews: ["side"], value: "N4545 上方斜照，可分别定位艏部圆形开口与靠后的开放驾驶位。", status: "photo-supported",
  },
  {
    module: "未定细节", decision: "后续截面与安装核对", primarySource: "three-view",
    sourceLocation: "https://flyingmachines.ru/Images7/Centennial/23%20America%202/20-1.jpg", confirmingViews: [], value: "人员遮挡处的舱缘宽度、风挡厚度与截面待补。", status: "unresolved",
  },
];

export const discrepancyLog: AircraftResearchProfile["discrepancyLog"] = [
  { view: "top", classification: "topology", mismatch: "张线图层只覆盖了部分可见索段。",
    change: "对照正视桅杆与俯视交叉线，补两侧翼上撑索、翼间柱之间的斜索及艇首至上翼前缘的拉索。侧视 Fig. 1 标注 Upper Drag Cables。", evidence: threeView.source },
  { view: "top", classification: "topology", mismatch: "上版的整机轮廓合并了固定件、活动面或索线。",
    change: "正视外翼桅杆顶的斜索与翼间立柱分开。FIG.1 尾部标出的方向舵、固定垂尾和尾翼有各自边界。俯视副翼内端以翼后缘台阶定位，翼内交叉线止于后梁。", evidence: threeView.source },
];
