import type { AircraftResearchProfile } from "../types";
import { sourcePanels, threeView } from "./sources";

export const evidenceMatrix: AircraftResearchProfile["evidenceMatrix"] = [
  {
    module: "上下翼展", decision: "独立图版的构型检验", primarySource: "three-view",
    sourceLocation: "https://airwar.ru/other/draw/siks16.html · https://airwar.ru/other/draw/sikorskycXVI.zip", confirmingViews: ["front"],
    value: "Радуцкий 第 2 张原图左侧上、下翼端 x=47、196，桨毂 x≈2062，同侧半翼展之比约 0.926。量产图第 38 页原图为 93、210 和约 1173，比值约 0.892。按前图上半展折算，下翼端相差约 69 px。该差值影响两图的轮廓通用性；座舱局部需另行核实。",
    status: "measured",
  },
  {
    module: "座舱前框与机身切站", decision: "C-XVI 两份转存的原图比对", primarySource: "three-view",
    sourceLocation: "https://airwar.ru/other/draw/siks16.html", confirmingViews: ["side", "front"],
    value: "Радуцкий 的 А、Б、В、Г 带切站，第 2 张 Д、Е 是翼型。两个归档的第 1 张均为 3063 × 4120，第 2 张均为 3145 × 4090，逐页解码后的灰度像素完全相同。Б–Б 与量产图第 39 页局部均有拱顶和立边，但第 39 页未标 Б 或切线。仍须确认所切框位及外缘。", status: "unresolved",
  },
  {
    module: "安装接点", decision: "同构型结构图核对", primarySource: "three-view",
    sourceLocation: "https://airwar.ru/other/draw/sikorskycXVI.zip", confirmingViews: ["side", "front"],
    value: "第 30–31 页合图题为 С-16сер，四轮支架与前后翼梁连接分别编号。第 38–39 页的轮式量产构型与主图相符。第 39 页局部剖面缺乏明确纵向切站，暂用于局部结构辨认。", status: "measured",
  },
  {
    module: "正视中面与高差", decision: "原图墨线复测", primarySource: "three-view", sourceLocation: threeView.source,
    confirmingViews: ["front"], status: "measured", value: "登记图 x=139、1059 的上翼上缘墨线为 y=57–58、50，实际差 7–8 px。旧描线插值在 x=139 读到 59。内站 x=239、959 的墨线为 63–64、57，差 6–7 px。",
  },
  {
    module: "正视中面与高差", decision: "同构型图版对读", primarySource: "three-view",
    sourceLocation: "https://flyingmachines.ru/Images7/Russian_M/153-1.jpg", confirmingViews: ["front"], status: "measured", value: "Maslov 的四轮、短下翼正视图上，中线约 x=371，x=146、596 的上翼上缘均为 y=960，x=82、660 均为 y=955。登记图轮架横杆和尾面也略向纸面右侧升高；保留主图读数，现有证据不足以认定单侧翼高差。",
  },
  {
    module: "undercarriage", decision: "可见边界", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: ["front"], status: "measured",
    value: "用短下翼四轮构型的第二幅正视复测两处高差，定位桨叶遮挡的轮架段。", note: "各侧原图坐标见 contours.ts。遮挡端点止于最后可见边界。",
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
    sourceLocation: "https://www.airwar.ru/enc/fww1/s16.html",
    confirmingViews: [], value: "地面照片支持轮式安装。用户选定的 С-16сер 图题、短下翼和侧视轮架共同确定本次主图。", status: "photo-supported",
  },
  {
    module: "构型与遮挡区域", decision: "待补证据", primarySource: "three-view",
    sourceLocation: threeView.source, confirmingViews: [], value: "轮轴内侧接头、座舱底部和下翼根被遮挡的截面待补。", status: "unresolved",
  },
  {
    module: "生产构型", decision: "选取校验台基准", primarySource: "reviewer-constraint",
    sourceLocation: "2026-12-04 用户审定", confirmingViews: [], value: "用户选定轮式量产型，三幅投影统一采用标有 С-16сер 的同一张详图。", status: "review-constrained",
  },
];

export const discrepancyLog: AircraftResearchProfile["discrepancyLog"] = [
  { view: "side", classification: "source", mismatch: "Радуцкий 两份转存一度被列为独立的切站候选资料。",
    change: "逐页灰度像素相同。两份图共用同一来源。另对读两张工厂照片，Durkota 图为裸框，Maslov №246 图可见整片机翼和翼间柱，两图拍摄对象的装配状态不同。均未提供量产机身横剖的切线。",
    evidence: "https://flyingmachines.ru/Site2/Crafts/Craft25450.htm" },
  { view: "top", classification: "topology", mismatch: "上版的整机轮廓合并了固定件、活动面或索线。",
    change: "С-16сер 量产图的后机身俯视有虚线交叉撑线，蒙皮外廓沿两侧纵缘。左右副翼在倾斜原纸上分别取铰线。起落架四个车轮与支架分层描读。", evidence: threeView.source },

  { view: "front", classification: "source", mismatch: "上翼正视原图在对应横站存在高差。中面 ±360、±460 px 两站左右高度差分别为 7、9 px，超过两侧合计的 6 px 描读容差。",
    change: "登记图 x=139、1059 的上翼上缘墨线为 y=57–58、50，实际差 7–8 px。旧描线插值在 x=139 读到 59。内站 x=239、959 的墨线为 63–64、57，差 6–7 px。Maslov 的四轮、短下翼正视图上，中线约 x=371，x=146、596 的上翼上缘均为 y=960，x=82、660 均为 y=955。登记图轮架横杆和尾面也略向纸面右侧升高；保留主图读数，现有证据不足以认定单侧翼高差。", evidence: threeView.source },
  { view: "top", classification: "silhouette", mismatch: "r1 的轮廓未能按投影区分部件，连同旧截面、对称读数一起退回。",
    change: "从原图分别取左右可见段。量产图左外翼前缘与端边，操纵线在翼内汇合。",
    evidence: threeView.source },
];
