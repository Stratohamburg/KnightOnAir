import type { AircraftResearchProfile } from "../types";
import { photos, sourcePanels, supplementaryDrawing, threeView } from "./sources";

export const evidenceMatrix: AircraftResearchProfile["evidenceMatrix"] = [
  {
    module: "机身截面", decision: "补图切站与登记侧视图的纵向配准", primarySource: "three-view",
    sourceLocation: supplementaryDrawing.source, confirmingViews: ["side"],
    value: "以桨盘和方向舵转轴作两点配准。补图 x=48、245 对应主侧视 x=222、1137。各切站 x（补图 → 主图，px）为 A–A 54 → 250，B–B 132 → 612，C–C 198 → 919。",
    note: "独立校验用主轮轴。补图 x=75 换算 x=347，主图实读 x=372。轮轴偏差约 25 px，超过主图墨线宽度。三个换算位置仅供对照，封闭机身网格前须复核中部站位。", status: "measured",
  },
  {
    module: "机身截面", decision: "补图切站与外缘", primarySource: "three-view",
    sourceLocation: supplementaryDrawing.source, confirmingViews: ["side"], status: "measured",
    value: "三处截面沿同图侧视的字母切线定位。B–B 顶部有小凸起，底面圆收，与 A–A 的圆润过渡有别。", note: "保留补图原像素坐标；切站 x 取同页侧视。描读容差 2 px。",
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
    confirmingViews: [], value: "实机正后照可独立核对上下翼、水平尾翼和支柱。侧前照片可核对圆形机鼻，均缺少可辨认的发动机铭牌。", status: "photo-supported",
  },
  {
    module: "晚期翼尖与机鼻", decision: "确定本次外形依据", primarySource: "three-view",
    sourceLocation: "https://flyingmachines.ru/Images7/France/542-1.jpg", confirmingViews: ["front", "side", "top"],
    value: "主图回正后，两端均有近直端边及小圆角，与 Davilla、Soltan 图中 Late wing 对应。Green、Swanborough 记载晚期钝翼尖可配 220 hp 8Bc、8Bd 或 8Be。机鼻按登记图可见的散热器开口描读。", status: "measured",
  },
  {
    module: "晚期翼尖与机鼻补证", decision: "照片及文献的适用范围", primarySource: "photo",
    sourceLocation: "https://flyingmachines.ru/Site2/Crafts/Craft25468.htm", confirmingViews: ["side"], value: "Spa.97 的晚期量产机侧前照。驾驶员前方斜向拉线外的木整流罩容易误读为额外支柱。", status: "photo-supported",
  },
  {
    module: "未定细节", decision: "后续截面与安装核对", primarySource: "three-view",
    sourceLocation: "https://flyingmachines.ru/Images7/France/542-1.jpg", confirmingViews: [], value: "主图未注明发动机后缀，8Be 只作为文献支持的安装选项。内部尺寸及子型专属细节仍待证。", status: "unresolved",
  },
];

export const discrepancyLog: AircraftResearchProfile["discrepancyLog"] = [
  { view: "side", classification: "source", mismatch: "两端配准后，独立轮轴在主侧视为 x=372 px，换算约 x=347 px，相差约 25 px。",
    change: "保留补图三站的原始截面。换算后的纵向站位待同构型资料复核。", evidence: supplementaryDrawing.source },
  { view: "top", classification: "topology", mismatch: "上版的整机轮廓合并了固定件、活动面或索线。",
    change: "正视两组竖向翼间支柱与跨过立柱的张线分开，侧视交叉线独立归属。俯视左右升降舵保留各自的波形后缘，方向舵按尾柱位置分界。", evidence: threeView.source },
];
