import type { AircraftResearchProfile } from "../types";
import { photos, sourcePanels, supplementaryDrawing, threeView } from "./sources";
import { sheet } from "./sheet";
import { rawContours, correctedContours, symmetry } from "./contours";
import { moduleEdges, sections } from "./sections";
import { discrepancyLog, evidenceMatrix } from "./evidence";
import { damageOwnership, effectLandmarks, meshAcceptance } from "./acceptance";

const profile: AircraftResearchProfile = {
  id: "fokker-eiii",
  prototype: "Fokker E.III",
  chineseName: "福克 E.III 单翼机",
  period: "1915 · 德国",
  role: "单座单翼战斗机",
  summary: "中置单翼、机身上方的撑线立柱和细长后机身。",
  structuralNotes: [
    "小图俯视一端缺幅，只用其 A–C 机身截面和 D–D 翼型识别截面类别。",
    "复制机只支持可见安装关系；翼根张线的遮挡端点和原机内部接头待补。",
  ],
  modules: [
    { key: "body", label: "单层主翼", slot: "leftWing", detail: "核对翼根、翼尖与翼翘中立轮廓" },
    { key: "structure", label: "撑线系统", slot: "center", detail: "区分上方立柱、翼下拉线与起落架" },
    { key: "assembly", label: "机身和尾翼", slot: "tail", detail: "核对后机身截面与活动尾面外缘" },
  ],
  owner: "fokker-eiii",
  era: "ww1",
  match: null,
  matchLabel: "第三阶段 · 部件分拆三视图待审",
  pose: "E.III 单座量产型，Oberursel U.I，完整蒙皮、固定轮架，翼翘中立；平飞、舵面中立、无外挂。",
  stageLedger: {
    stage1: {
      status: "passed", revision: "r1",
      artifacts: ["profile.ts", "sources.ts", "sheet.ts", "contours.ts", "sections.ts", "evidence.ts", "acceptance.ts"],
      unresolved: [], decision: "Codex 核对校验台 ID、目标构型、姿态与独立档案，准许收集资料。",
    },
    stage2: {
      status: "passed", revision: "r3", artifacts: ["sources.ts", "evidence.ts"],
      unresolved: [], decision: "三幅原图按本机图题、结构与照片逐视图核对。可见结构已核定；不可见接点详见证据矩阵。",
    },
    stage3: {
      status: "in-progress", revision: "r7", artifacts: ["sheet.ts", "contours.ts", "sections.ts", "evidence.ts"],
      unresolved: ["待定位翼根张线隐藏接点、校对俯视对应站，并将补图截面配准到主图。"], decision: "单翼采用扭翼操纵，桅杆到翼面的张线独立描读。水平尾部由左右两片全动舵面组成，侧视圆舵位于尾柱之后。主轮中心与桨轴分开归属。",
    },
    stage4: {
      status: "blocked", revision: "r1", artifacts: ["acceptance.ts"],
      unresolved: ["待 H5 修订获批。"], decision: "待专属网格和实网格叠合。",
    },
  },
  stage1: { identity: "Fokker E.III", profilePath: "src/data/aircraft-references/fokker-eiii/profile.ts", schema: "AircraftResearchProfile" },
  stage2: { sourceQualification: "军事航空博物馆复制机的前斜照片能辨认翼根、翼上立柱和轮轴支架。后景另有其他飞机。", panelCount: Object.values(sourcePanels).filter(panel => panel.status === "registered").length },
  stage3: { h5Revision: "fokker-eiii-h5-r7", reviewDecision: "部件分拆三视图待审", symmetryDecision: "正视原图 x=140、1060 的主翼上缘墨线分别占 y=106–107、112–113，端点取法给出 5–7 px 高差。轮底在 x=482、715 分别为 y=302、304，以两轮连线的斜率外推 920 px 约为 7.9 px。Kosin 的 E.III 正视中，纸面右侧的翼线和轮底均略高，方向与登记图相反。两图支持图面倾斜的解释；短轮距会放大读线误差，保留原始坐标。" },
  stage4: { builder: "", acceptanceRevision: "", runtimeEntry: "" },
  supplementaryDrawing, threeView, photos, sourcePanels, sheet, rawContours, correctedContours,
  sections, moduleEdges, evidenceMatrix, symmetry, discrepancyLog,
  generationGate: { preview: "closed", production: "closed" },
  h5Revision: { id: "fokker-eiii-h5-r7", status: "h5-draft", userDecision: "", date: "2026-12-07" },
  meshAcceptance, effectLandmarks, damageOwnership,
  lessonRefs: ["ARP-L002", "ARP-L006", "ARP-L007", "ARP-L008"],
};

export default profile;
