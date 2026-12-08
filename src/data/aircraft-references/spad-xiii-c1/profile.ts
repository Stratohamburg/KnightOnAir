import type { AircraftResearchProfile } from "../types";
import { photos, sourcePanels, supplementaryDrawing, threeView } from "./sources";
import { sheet } from "./sheet";
import { rawContours, correctedContours, symmetry } from "./contours";
import { moduleEdges, sections } from "./sections";
import { discrepancyLog, evidenceMatrix } from "./evidence";
import { damageOwnership, effectLandmarks, meshAcceptance } from "./acceptance";

const profile: AircraftResearchProfile = {
  id: "spad-xiii-c1",
  prototype: "SPAD XIII C.1",
  chineseName: "SPAD XIII C.1",
  period: "1917 · 法国",
  role: "单座双翼战斗机",
  summary: "长机鼻、正面圆形散热器和多组翼间支柱。线稿另有局部机身截面。",
  structuralNotes: [
    "小幅图有 A、B、C 机身切站与 D–D 翼型。它们的位置由截线字母索引，不能当作整机俯视散件。",
    "主图未注明发动机后缀，8Be 只作为文献支持的安装选项。内部尺寸及子型专属细节仍待证。",
  ],
  modules: [
    { key: "body", label: "整流罩与散热器", slot: "nose", detail: "核对开口、外缘、排气管与机鼻总长" },
    { key: "structure", label: "机翼与支柱", slot: "leftWing", detail: "核对翼尖型式、支柱与张线接点" },
    { key: "assembly", label: "座舱和后机身", slot: "center", detail: "把开口位置与线稿截面配准" },
  ],
  owner: "spad-xiii-c1",
  era: "ww1",
  match: null,
  matchLabel: "第三阶段 · 部件分拆三视图待审",
  pose: "法军 XIII C.1 晚期钝翼尖量产型，220 hp Hispano-Suiza，固定轮架；平飞、舵面中立、无外挂。",
  stageLedger: {
    stage1: {
      status: "passed", revision: "r1",
      artifacts: ["profile.ts", "sources.ts", "sheet.ts", "contours.ts", "sections.ts", "evidence.ts", "acceptance.ts"],
      unresolved: [], decision: "Codex 核对校验台 ID、目标构型、姿态与独立档案，准许收集资料。",
    },
    stage2: {
      status: "passed", revision: "r3", artifacts: ["sources.ts", "evidence.ts"],
      unresolved: [], decision: "主图回正后，两端均有近直端边及小圆角，与 Davilla、Soltan 图中 Late wing 对应。Green、Swanborough 记载晚期钝翼尖可配 220 hp 8Bc、8Bd 或 8Be。机鼻按登记图可见的散热器开口描读。",
    },
    stage3: {
      status: "in-progress", revision: "r7", artifacts: ["sheet.ts", "contours.ts", "sections.ts", "evidence.ts"],
      unresolved: ["待复核散热器开口、翼根和补图切站在主图中的位置。"], decision: "正视两组竖向翼间支柱与跨过立柱的张线分开，侧视交叉线独立归属。俯视左右升降舵保留各自的波形后缘，方向舵按尾柱位置分界。",
    },
    stage4: {
      status: "blocked", revision: "r1", artifacts: ["acceptance.ts"],
      unresolved: ["待 H5 修订获批。"], decision: "待专属网格和实网格叠合。",
    },
  },
  stage1: { identity: "SPAD XIII C.1", profilePath: "src/data/aircraft-references/spad-xiii-c1/profile.ts", schema: "AircraftResearchProfile" },
  stage2: { sourceQualification: "主图回正后，两端均有近直端边及小圆角，与 Davilla、Soltan 图中 Late wing 对应。Green、Swanborough 记载晚期钝翼尖可配 220 hp 8Bc、8Bd 或 8Be。机鼻按登记图可见的散热器开口描读。", panelCount: Object.values(sourcePanels).filter(panel => panel.status === "registered").length },
  stage3: { h5Revision: "spad-xiii-c1-h5-r7", reviewDecision: "部件分拆三视图待审", symmetryDecision: "正、俯视两侧分别采样；配准与对应站复核中。" },
  stage4: { builder: "", acceptanceRevision: "", runtimeEntry: "" },
  supplementaryDrawing, threeView, photos, sourcePanels, sheet, rawContours, correctedContours,
  sections, moduleEdges, evidenceMatrix, symmetry, discrepancyLog,
  generationGate: { preview: "closed", production: "closed" },
  h5Revision: { id: "spad-xiii-c1-h5-r7", status: "h5-draft", userDecision: "", date: "2026-12-08" },
  meshAcceptance, effectLandmarks, damageOwnership,
  lessonRefs: ["ARP-L002", "ARP-L006", "ARP-L007", "ARP-L009"],
};

export default profile;
