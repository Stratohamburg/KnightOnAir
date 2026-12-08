import type { AircraftResearchProfile } from "../types";
import { photos, sourcePanels, supplementaryDrawing, threeView } from "./sources";
import { sheet } from "./sheet";
import { rawContours, correctedContours, symmetry } from "./contours";
import { moduleEdges, sections } from "./sections";
import { discrepancyLog, evidenceMatrix } from "./evidence";
import { damageOwnership, effectLandmarks, meshAcceptance } from "./acceptance";

const profile: AircraftResearchProfile = {
  id: "bristol-f2b",
  prototype: "Bristol F.2B Fighter",
  chineseName: "布里斯托 F.2B",
  period: "1917 · 英国",
  role: "双座战斗／侦察机",
  summary: "前后开放座舱。机身位于翼间，机腹与下翼之间留有空隙。",
  structuralNotes: [
    "小幅图中的 A–C 为沿机身切取的截面，D–D 为翼型。其俯视下侧翼尖出框，完整翼展取主图。",
    "机腹短支柱被下翼遮住的端点和蒙皮内安装深度待截面补证。",
  ],
  modules: [
    { key: "body", label: "长机身与双座舱", slot: "center", detail: "区分前后开口、舱缘与后座环架" },
    { key: "structure", label: "翼组与机腹间隙", slot: "leftWing", detail: "由正侧视核对机腹至下翼的高度和支撑点" },
    { key: "assembly", label: "机鼻和起落架", slot: "nose", detail: "用同型照片复核散热器和主支柱位置" },
  ],
  owner: "bristol-f2b",
  era: "ww1",
  match: null,
  matchLabel: "第三阶段 · 部件分拆三视图待审",
  pose: "一战 F.2B，Rolls-Royce Falcon III，固定轮架；平飞、舵面中立、无外挂。",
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
      unresolved: ["待补上下翼后缘、两座舱口及翼根遮挡段。"], decision: "两根翼间斜柱在侧视有可见厚度，跨接前后柱的细线单列为张线。俯视沿上下翼各自露出的后缘分开副翼。侧视沿尾柱分开固定垂尾和方向舵。",
    },
    stage4: {
      status: "blocked", revision: "r1", artifacts: ["acceptance.ts"],
      unresolved: ["待 H5 修订获批。"], decision: "待专属网格和实网格叠合。",
    },
  },
  stage1: { identity: "Bristol F.2B Fighter", profilePath: "src/data/aircraft-references/bristol-f2b/profile.ts", schema: "AircraftResearchProfile" },
  stage2: { sourceQualification: "J8251 的侧斜照可辨认前后座舱及机腹与下翼间隙。", panelCount: Object.values(sourcePanels).filter(panel => panel.status === "registered").length },
  stage3: { h5Revision: "bristol-f2b-h5-r7", reviewDecision: "部件分拆三视图待审", symmetryDecision: "正、俯视两侧分别采样；配准与对应站复核中。" },
  stage4: { builder: "", acceptanceRevision: "", runtimeEntry: "" },
  supplementaryDrawing, threeView, photos, sourcePanels, sheet, rawContours, correctedContours,
  sections, moduleEdges, evidenceMatrix, symmetry, discrepancyLog,
  generationGate: { preview: "closed", production: "closed" },
  h5Revision: { id: "bristol-f2b-h5-r7", status: "h5-draft", userDecision: "", date: "2026-12-07" },
  meshAcceptance, effectLandmarks, damageOwnership,
  lessonRefs: ["ARP-L002", "ARP-L006", "ARP-L007", "ARP-L008"],
};

export default profile;
