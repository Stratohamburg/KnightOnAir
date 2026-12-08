import type { AircraftResearchProfile } from "../types";
import { photos, sourcePanels, supplementaryDrawing, threeView } from "./sources";
import { sheet } from "./sheet";
import { rawContours, correctedContours, symmetry } from "./contours";
import { moduleEdges, sections } from "./sections";
import { discrepancyLog, evidenceMatrix } from "./evidence";
import { damageOwnership, effectLandmarks, meshAcceptance } from "./acceptance";

const profile: AircraftResearchProfile = {
  id: "fokker-dvii",
  prototype: "Fokker D.VII",
  chineseName: "福克 D.VII",
  period: "1918 · 德国",
  role: "单座双翼战斗机",
  summary: "箱形机鼻、厚上翼和 N 形翼间支柱。以量产 D.VII 为目标。",
  structuralNotes: [
    "小图右侧 A–C 为机身截面，D–D 为翼型。主图翼尖邻近纸边，应保留原始边界。",
    "D.244/18 图注只确认 Mercedes；精确后缀与内部截面待证。原通型侧图的百叶不参加本修订。",
  ],
  modules: [
    { key: "body", label: "机鼻和整流板", slot: "nose", detail: "复核散热器外形、排气侧及整流板开口" },
    { key: "structure", label: "厚翼与 N 形支柱", slot: "leftWing", detail: "核对各层翼根、翼尖和支柱接点" },
    { key: "assembly", label: "尾段与起落架", slot: "tail", detail: "核对尾面轮廓、尾橇和轮轴整流翼" },
  ],
  owner: "fokker-dvii",
  era: "ww1",
  match: null,
  matchLabel: "第三阶段 · 部件分拆三视图待审",
  pose: "什未林福克厂首批 D.VII，D.244/18 所见 Mercedes 安装与早期侧板，固定轮架；平飞、舵面中立、无外挂。",
  stageLedger: {
    stage1: {
      status: "passed", revision: "r1",
      artifacts: ["profile.ts", "sources.ts", "sheet.ts", "contours.ts", "sections.ts", "evidence.ts", "acceptance.ts"],
      unresolved: [], decision: "Codex 核对校验台 ID、目标构型、姿态与独立档案，准许收集资料。",
    },
    stage2: {
      status: "passed", revision: "r3", artifacts: ["sources.ts", "evidence.ts"],
      unresolved: [], decision: "以什未林首批 D.244/18 的 Mercedes 安装和首批左侧板近照为基准。专图上排整机显示矩形检修门；右侧早期集气排气口的位置见其下的反向局部图。后续批次增设的成组百叶留在对照图中。",
    },
    stage3: {
      status: "in-progress", revision: "r6", artifacts: ["sheet.ts", "contours.ts", "sections.ts", "evidence.ts"],
      unresolved: ["待补首批右侧排气口与翼根，并确认通型 B、C 截面对 D.244/18 的适用范围。"], decision: "俯视上翼两端向前突出的平衡部位连在副翼上，下翼后缘位于更靠中线的位置。正视机身旁的支柱有可见宽度，交叉张线记录在轮架之间。尾部沿弯曲平衡角及尾柱分出方向舵。",
    },
    stage4: {
      status: "blocked", revision: "r1", artifacts: ["acceptance.ts"],
      unresolved: ["待 H5 修订获批。"], decision: "待专属网格和实网格叠合。",
    },
  },
  stage1: { identity: "Fokker D.VII", profilePath: "src/data/aircraft-references/fokker-dvii/profile.ts", schema: "AircraftResearchProfile" },
  stage2: { sourceQualification: "以什未林首批 D.244/18 的 Mercedes 安装和首批左侧板近照为基准。专图上排整机显示矩形检修门；右侧早期集气排气口的位置见其下的反向局部图。后续批次增设的成组百叶留在对照图中。", panelCount: Object.values(sourcePanels).filter(panel => panel.status === "registered").length },
  stage3: { h5Revision: "fokker-dvii-h5-r6", reviewDecision: "部件分拆三视图待审", symmetryDecision: "正、俯视两侧分别采样；配准与对应站复核中。" },
  stage4: { builder: "", acceptanceRevision: "", runtimeEntry: "" },
  supplementaryDrawing, threeView, photos, sourcePanels, sheet, rawContours, correctedContours,
  sections, moduleEdges, evidenceMatrix, symmetry, discrepancyLog,
  generationGate: { preview: "closed", production: "closed" },
  h5Revision: { id: "fokker-dvii-h5-r6", status: "h5-draft", userDecision: "", date: "2026-12-07" },
  meshAcceptance, effectLandmarks, damageOwnership,
  lessonRefs: ["ARP-L002", "ARP-L006", "ARP-L007"],
};

export default profile;
