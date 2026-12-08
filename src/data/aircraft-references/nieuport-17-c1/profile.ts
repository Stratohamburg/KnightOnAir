import type { AircraftResearchProfile } from "../types";
import { photos, sourcePanels, supplementaryDrawing, threeView } from "./sources";
import { sheet } from "./sheet";
import { rawContours, correctedContours, symmetry } from "./contours";
import { moduleEdges, sections } from "./sections";
import { discrepancyLog, evidenceMatrix } from "./evidence";
import { damageOwnership, effectLandmarks, meshAcceptance } from "./acceptance";

const profile: AircraftResearchProfile = {
  id: "nieuport-17-c1",
  prototype: "Nieuport 17 C.1",
  chineseName: "纽波特 17 C.1",
  period: "1916 · 法国",
  role: "单座一翼半战斗机",
  summary: "窄弦下翼与 V 形支柱构成一翼半布局。",
  structuralNotes: [
    "小幅图旁列的 A–C 是机身截面，D–D 是翼型。B1566 照片上的翼上安装仅供识别英军构型。",
    "原图的固定设备细部、圆罩下缘和下翼根被遮挡的接缝待近照补齐。",
  ],
  modules: [
    { key: "body", label: "上翼与窄下翼", slot: "leftWing", detail: "分别读出翼尖、上下翼弦长和相对站位" },
    { key: "structure", label: "V 形翼间支柱", slot: "leftWing", detail: "标出两臂接点和下翼连接" },
    { key: "assembly", label: "短圆鼻与座舱", slot: "nose", detail: "核对半罩、座舱开口和翼上安装差异" },
  ],
  owner: "nieuport-17-c1",
  era: "ww1",
  match: null,
  matchLabel: "第三阶段 · 部件分拆三视图待审",
  pose: "法军 17 C.1，Le Rhône 9J，固定轮架，标准机身上方安装；平飞、舵面中立、无外挂。",
  stageLedger: {
    stage1: {
      status: "passed", revision: "r1",
      artifacts: ["profile.ts", "sources.ts", "sheet.ts", "contours.ts", "sections.ts", "evidence.ts", "acceptance.ts"],
      unresolved: [], decision: "Codex 核对校验台 ID、目标构型、姿态与独立档案，准许收集资料。",
    },
    stage2: {
      status: "passed", revision: "r2", artifacts: ["sources.ts", "evidence.ts"],
      unresolved: [], decision: "三幅原图按本机图题、结构与照片逐视图核对。可见结构已核定；不可见接点详见证据矩阵。",
    },
    stage3: {
      status: "in-progress", revision: "r6", artifacts: ["sheet.ts", "contours.ts", "sections.ts", "evidence.ts"],
      unresolved: ["待补 V 形支柱另一臂、下翼根遮挡段及机罩下缘。"], decision: "翼间 V 形支柱的两臂在窄下翼汇合，跨翼格的细索单列。方向舵整片绕尾柱活动；俯视平尾后缘铰线两侧各有一片升降舵。",
    },
    stage4: {
      status: "blocked", revision: "r1", artifacts: ["acceptance.ts"],
      unresolved: ["待 H5 修订获批。"], decision: "待专属网格和实网格叠合。",
    },
  },
  stage1: { identity: "Nieuport 17 C.1", profilePath: "src/data/aircraft-references/nieuport-17-c1/profile.ts", schema: "AircraftResearchProfile" },
  stage2: { sourceQualification: "新增的 N.17 前斜实拍可见窄下翼、外侧 V 形支柱和座舱前机身上部；与英军 B1566 的翼上安装分开记录。", panelCount: Object.values(sourcePanels).filter(panel => panel.status === "registered").length },
  stage3: { h5Revision: "nieuport-17-c1-h5-r6", reviewDecision: "部件分拆三视图待审", symmetryDecision: "正、俯视两侧分别采样；配准与对应站复核中。" },
  stage4: { builder: "", acceptanceRevision: "", runtimeEntry: "" },
  supplementaryDrawing, threeView, photos, sourcePanels, sheet, rawContours, correctedContours,
  sections, moduleEdges, evidenceMatrix, symmetry, discrepancyLog,
  generationGate: { preview: "closed", production: "closed" },
  h5Revision: { id: "nieuport-17-c1-h5-r6", status: "h5-draft", userDecision: "", date: "2026-12-07" },
  meshAcceptance, effectLandmarks, damageOwnership,
  lessonRefs: ["ARP-L002", "ARP-L006", "ARP-L007"],
};

export default profile;
