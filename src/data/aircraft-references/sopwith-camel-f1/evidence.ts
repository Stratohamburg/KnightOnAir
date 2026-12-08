import type { AircraftResearchProfile } from "../types";
import { photos, sectionDrawing, sourcePanels, threeView } from "./sources";

export const evidenceMatrix: AircraftResearchProfile["evidenceMatrix"] = [
  {
    module: "机身切站与座舱后缘", decision: "第 65 页到主侧视的纵向配准复测", primarySource: "three-view",
    sourceLocation: sectionDrawing.source, confirmingViews: ["side"],
    value: "两图均机头朝左。以罩壳最前缘（第 65 页 x≈188，主图 x≈266）和尾柱 K（1802，928）试配，主图 x≈266+(原图 x−188)×662/1614。独立检查固定垂尾最前缘 x≈1609，预测 849，主图约 845；座舱后方隆起机背的前端 x≈721，预测 485，主图约 478。",
    note: "主图线宽约 2–5 px。座舱后缘偏差约 7 px，十站保留第 65 页原坐标。两图座舱位置差异待局部图核对。", status: "unresolved",
  },
  {
    module: "机身横切站", decision: "陆基 F.1 构型与框位", primarySource: "three-view",
    sourceLocation: sectionDrawing.source, confirmingViews: ["side", "top"],
    value: "Sheet 06 的十个字母与 Sheet 07 两个纵向投影的切线对应。Sheet 08 图注写明 130 hp Clerget 9B；另以 Jane’s 同动力总图核对机鼻。登记可见半边，K 站只见尾柱窄边。",
    note: "站号后的 x 以第 65 页原图左缘为零。另见同页的纵向配准复测。", status: "measured",
  },
  {
    module: "下翼根与座舱", decision: "去上翼俯视对照", primarySource: "three-view",
    sourceLocation: "https://www.airwar.ru/other/draw/sopwithcamelkagero.zip", confirmingViews: ["top", "side"],
    value: "第 60 页 Sheet 02 右图移去上翼，能定位下翼根及座舱侧缘。机身各站轮廓与纵向位置另见 Sheet 06–07。", status: "measured",
  },
  {
    module: "cowling", decision: "可见边界", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["front"], status: "measured",
    value: "核对桨叶遮挡边以下的圆罩外缘。", note: "各侧原图坐标见 contours.ts。遮挡端点止于最后可见边界。",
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
    confirmingViews: [], value: "实机前斜照片与早期量产 N6332 侧照支持圆罩、翼间支柱与下翼上反角。N6332 的序号不能鉴定另一架飞机的发动机。", status: "photo-supported",
  },
  {
    module: "Clerget 9B 圆罩", decision: "确定本次外形依据", primarySource: "three-view",
    sourceLocation: "https://flyingmachines.ru/Images7/01-Istreb-1/Janes/Sopwith_Camel-p.jpg", confirmingViews: ["front", "side", "top"],
    value: "B6385 的带机号照片给出 Clerget 9B 与圆罩的直接对应。Jane’s 的 130 hp Clerget 总图补证正侧外廓。camel-2.gif 用于量产 F.1 整机投影。", status: "measured",
  },
  {
    module: "Clerget 9B 圆罩补证", decision: "照片及文献的适用范围", primarySource: "photo",
    sourceLocation: "https://flyingmachines.ru/Site2/Crafts/Craft25445.htm", confirmingViews: ["side"], value: "B6385 前斜照。照片原图注明 130 hp Clerget 9B；可见圆罩开口、外缘和露出的气缸。", status: "photo-supported",
  },
  {
    module: "未定细节", decision: "后续截面与安装核对", primarySource: "three-view",
    sourceLocation: "https://flyingmachines.ru/Images7/01-Istreb-1/Janes/Sopwith_Camel-p.jpg", confirmingViews: [], value: "罩内遮挡的发动机外形及内侧接点仍待截面。", status: "unresolved",
  },
];

export const discrepancyLog: AircraftResearchProfile["discrepancyLog"] = [
  { view: "side", classification: "source", mismatch: "两端对齐后，D 站旁机背开始抬高的位置在主图仍相差约 7 px。",
    change: "记录罩壳、尾柱及两个独立检点的原像素。保持原图半剖和字母站号，暂停整组纵向平移。", evidence: sectionDrawing.source },
  { view: "side", classification: "source", mismatch: "原档案只有去上翼的俯视，缺少半框和切站的对应关系。",
    change: "对读第 64、65 页的切站字母，将可见半边、开口框和尾柱登记为开放折线。", evidence: sectionDrawing.source },
  { view: "top", classification: "topology", mismatch: "上版的整机轮廓合并了固定件、活动面或索线。",
    change: "上下翼后缘各有左右副翼，下翼在上翼之后露出。翼间索与中央实体斜架分别记录。垂尾与带条纹的方向舵沿尾柱相接。", evidence: threeView.source },

  { view: "top", classification: "source", mismatch: "之前使用的 camel-1.gif 图注为 F.1/1 Taper-Wing 原型。",
    change: "按同页图注改用量产 F.1 的 camel-2.gif，重新裁切三幅投影并定位。",
    evidence: "https://www.airwar.ru/enc/fww1/camel.html" },
];
