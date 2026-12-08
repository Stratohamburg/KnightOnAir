import type { AircraftResearchProfile } from "../types";
import { sourcePanels, threeView } from "./sources";

export const evidenceMatrix: AircraftResearchProfile["evidenceMatrix"] = [
  {
    module: "左右尾梁与下翼", decision: "仰视可见交界", primarySource: "three-view",
    sourceLocation: "https://flyingmachines.ru/Images7/Centennial/74%20Italian%202/148-1.jpg", confirmingViews: ["top"],
    value: "第 148 页仰视原图为 1493 × 707 px。沿纸面左、右尾梁向前追到下翼后缘，交点约为 (585,305)、(844,305)，两侧主轮组在其前方。第 147 页俯视可跟踪尾梁从翼后至平尾的走向。两幅图均机头朝上，仰视图左对应俯视图右。两幅图仅定位翼面的出入位置，连接件藏在翼内。", status: "measured",
  },
  {
    module: "常规机鼻与前起落架", decision: "450 hp 实机近照", primarySource: "photo",
    sourceLocation: "https://flyingmachines.ru/Images7/Caproni/43-1.jpg", confirmingViews: ["side", "front"],
    value: "2387 号照片可辨认常规机鼻下缘、前轮对和轮架斜撑。图注确认三台 150 hp V4B。短舱后部横剖仍缺切站依据。", status: "photo-supported",
  },
  {
    module: "中央短舱", decision: "450 hp 常规型切站适用范围", primarySource: "three-view",
    sourceLocation: "https://www.airwar.ru/enc/bww1/ca3.html", confirmingViews: [],
    value: "Ca.3 资料页所列整机三视图可对照短舱外廓。C.1160 的特装机鼻有独立记录，常规机鼻后方的横切面与双尾梁接头仍缺带站号的图纸。", status: "unresolved",
  },
  {
    module: "crew-nacelle、engine-nacelle", decision: "可见边界", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["front"], status: "measured",
    value: "核对中央短舱前壁横缘与侧发动机短舱底缘。", note: "各侧原图坐标见 contours.ts。遮挡端点止于最后可见边界。",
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
    sourceLocation: "https://www.aviastar.org/air/italy/caproni_ca-3.php",
    confirmingViews: [], value: "普通构型斜照显示分离的尾面和尾梁。C.1160 特装照片仅用于辨认 450 hp 系列与车轮布置。", status: "photo-supported",
  },
  {
    module: "构型与遮挡区域", decision: "待补证据", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: [], value: "中央短舱尾端、侧发动机与尾梁的连接截面仍缺局部图。", status: "unresolved",
  },
  {
    module: "生产构型", decision: "选取校验台基准", primarySource: "reviewer-constraint",
    sourceLocation: "2026-12-04 用户审定", confirmingViews: [], value: "用户选定 Ca.33 450 hp 常规量产型，以常规机鼻三视图为准。", status: "review-constrained",
  },
];

export const discrepancyLog: AircraftResearchProfile["discrepancyLog"] = [
  { view: "top", classification: "source", mismatch: "俯视主图的上翼遮住尾梁进入下翼时的交界。",
    change: "第 148 页注明 UNDERSIDE，左右按仰视方向回配，分别登记机体两侧的出翼点。翼内接点仍待局部结构图。", evidence: "https://flyingmachines.ru/Images7/Centennial/74%20Italian%202/148-1.jpg" },
  { view: "front", classification: "topology", mismatch: "张线图层只覆盖了部分可见索段。",
    change: "450 hp 构型靠侧发动机的两格仍有交叉索，补录至舱侧和桨叶遮挡处。", evidence: threeView.source },
  { view: "top", classification: "topology", mismatch: "上版的整机轮廓合并了固定件、活动面或索线。",
    change: "常规 450 hp 构型的三片方向舵在俯视分列两根尾梁与中线，侧视互相遮挡。方向舵前下角按舵面圆角起线。翼格交叉线与中央短舱立柱分别描读。平尾后缘可见连续铰线，中央分缝未定。", evidence: threeView.source },

  { view: "side", classification: "silhouette", mismatch: "尾橇上缘紧贴尾梁，直线切过原图弯曲段。",
    change: "按尾梁后端、尾橇弯折和触地点重读侧视。", evidence: threeView.source },
  { view: "front", classification: "module", mismatch: "中央短舱下部斜线与翼间张线重叠，不能据此闭合舱底。",
    change: "退回该段，改读原图 y=123 两侧立边之间的前壁横缘。短舱下缘保留待证。", evidence: threeView.source },
  { view: "top", classification: "silhouette", mismatch: "r1 的轮廓未能按投影区分部件，连同旧截面、对称读数一起退回。",
    change: "从原图分别取左右可见段。左外翼前缘、外翼尖转角和端边。",
    evidence: threeView.source },
];
