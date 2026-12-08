import type { AircraftResearchProfile } from "../types";
import { photos, sectionDrawing, sourcePanels, supplementaryDrawing, threeView } from "./sources";
import { sheet } from "./sheet";
import { rawContours, correctedContours, symmetry } from "./contours";
import { moduleEdges, sections } from "./sections";
import { discrepancyLog, evidenceMatrix } from "./evidence";
import { damageOwnership, effectLandmarks, meshAcceptance } from "./acceptance";

const profile: AircraftResearchProfile = {
  id: "sopwith-camel-f1",
  prototype: "Sopwith Camel F.1",
  chineseName: "索普威思「骆驼」F.1",
  period: "1917 · 英国",
  role: "单座双翼战斗机",
  summary: "短机身、圆发动机罩和座舱前驼峰。上下翼的上反角不同。",
  structuralNotes: [
    "小幅图侧视机身呈尾低姿态，俯视机头朝下。用主图单一姿态识别三视结构。",
    "罩内遮挡的发动机外形及内侧接点仍待截面。",
  ],
  modules: [
    { key: "body", label: "机身与座舱", slot: "center", detail: "核对驼峰外覆面、座舱开口与前后机身截面" },
    { key: "structure", label: "发动机罩", slot: "nose", detail: "核对圆罩下缘开口与桨轴" },
    { key: "assembly", label: "上下翼与支柱", slot: "leftWing", detail: "区分平直上翼和带上反角的下翼，分别描读两侧" },
  ],
  owner: "sopwith-camel-f1",
  era: "ww1",
  match: null,
  matchLabel: "第三阶段 · 部件分拆三视图待审",
  pose: "F.1 陆基量产型，Clerget 9B，固定轮架；平飞、舵面中立、无外挂。",
  stageLedger: {
    stage1: {
      status: "passed", revision: "r1",
      artifacts: ["profile.ts", "sources.ts", "sheet.ts", "contours.ts", "sections.ts", "evidence.ts", "acceptance.ts"],
      unresolved: [], decision: "Codex 核对校验台 ID、目标构型、姿态与独立档案，准许收集资料。",
    },
    stage2: {
      status: "passed", revision: "r3", artifacts: ["sources.ts", "evidence.ts"],
      unresolved: [], decision: "B6385 的带机号照片给出 Clerget 9B 与圆罩的直接对应。Jane’s 的 130 hp Clerget 总图补证正侧外廓。camel-2.gif 用于量产 F.1 整机投影。",
    },
    stage3: {
      status: "in-progress", revision: "r8", artifacts: ["sheet.ts", "contours.ts", "sections.ts", "evidence.ts"],
      unresolved: ["已有陆基 F.1 的十个半切站。第 65 页配准后座舱后缘仍差约 7 px，待核对局部站位、座舱侧缘和下翼根遮挡段。"], decision: "上下翼后缘各有左右副翼，下翼在上翼之后露出。翼间索与中央实体斜架分别记录。垂尾与带条纹的方向舵沿尾柱相接。",
    },
    stage4: {
      status: "blocked", revision: "r1", artifacts: ["acceptance.ts"],
      unresolved: ["待 H5 修订获批。"], decision: "待专属网格和实网格叠合。",
    },
  },
  stage1: { identity: "Sopwith Camel F.1", profilePath: "src/data/aircraft-references/sopwith-camel-f1/profile.ts", schema: "AircraftResearchProfile" },
  stage2: { sourceQualification: "B6385 的带机号照片给出 Clerget 9B 与圆罩的直接对应。Jane’s 的 130 hp Clerget 总图补证正侧外廓。camel-2.gif 用于量产 F.1 整机投影。", panelCount: Object.values(sourcePanels).filter(panel => panel.status === "registered").length },
  stage3: { h5Revision: "sopwith-camel-f1-h5-r8", reviewDecision: "部件分拆三视图待审", symmetryDecision: "正、俯视两侧分别采样；配准与对应站复核中。" },
  stage4: { builder: "", acceptanceRevision: "", runtimeEntry: "" },
  sectionDrawing, supplementaryDrawing, threeView, photos, sourcePanels, sheet, rawContours, correctedContours,
  sections, moduleEdges, evidenceMatrix, symmetry, discrepancyLog,
  generationGate: { preview: "closed", production: "closed" },
  h5Revision: { id: "sopwith-camel-f1-h5-r8", status: "h5-draft", userDecision: "", date: "2026-12-08" },
  meshAcceptance, effectLandmarks, damageOwnership,
  lessonRefs: ["ARP-L002", "ARP-L006", "ARP-L007", "ARP-L009"],
};

export default profile;
