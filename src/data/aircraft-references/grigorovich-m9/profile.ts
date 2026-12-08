import type { AircraftResearchProfile } from "../types";
import { photos, sectionDrawing, sourcePanels, supplementaryDrawing, threeView } from "./sources";
import { sheet } from "./sheet";
import { rawContours, correctedContours, symmetry } from "./contours";
import { moduleEdges, sections } from "./sections";
import { discrepancyLog, evidenceMatrix } from "./evidence";
import { damageOwnership, effectLandmarks, meshAcceptance } from "./acceptance";

const profile: AircraftResearchProfile = {
  id: "grigorovich-m9",
  prototype: "Grigorovich M-9",
  chineseName: "格里戈罗维奇 M-9",
  period: "1916 · 俄罗斯帝国",
  role: "单发海上侦察飞行艇",
  summary: "宽跨双翼与艇形机身，中线高置单台推进发动机，翼下设辅助浮筒。",
  structuralNotes: [
    "小图正视在右下，侧视在右上且艇首朝右，左侧是横摆的俯视。侧视方向与主图相反。",
    "艇底断阶的横向剖面与中央发动机支架背部接点待补。",
  ],
  modules: [
    { key: "body", label: "艇身与座舱", slot: "center", detail: "核对艇首、艇底台阶、座舱开口及艇尾收束" },
    { key: "structure", label: "高置推进发动机", slot: "center", detail: "核对桨盘、发动机支架及与上下翼之间的净距" },
    { key: "assembly", label: "翼组与辅助浮筒", slot: "leftWing", detail: "量取上下翼、浮筒高度与两侧支杆接点" },
  ],
  owner: "grigorovich-m9",
  era: "ww1",
  match: null,
  matchLabel: "第三阶段 · 部件分拆三视图待审",
  pose: "M-9 基本型，Salmson 水冷推进安装，艇身及翼下浮筒，移除岸上搬运架；平飞、舵面中立、无外挂。",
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
      status: "in-progress", revision: "r9", artifacts: ["sheet.ts", "contours.ts", "sections.ts", "evidence.ts"],
      unresolved: ["已登记 А、Б、В 艇身切站。待补浮筒支承接头、艇底断阶处的横切线和高置动力支架背部接点。"], decision: "水平尾翼前的固定面止于铰线，两侧向前伸出的圆角随升降舵。侧视尾部斜向支架按可见杆边描读，内部留空。浮筒本体和短支柱分别登记。",
    },
    stage4: {
      status: "blocked", revision: "r1", artifacts: ["acceptance.ts"],
      unresolved: ["待 H5 修订获批。"], decision: "待专属网格和实网格叠合。",
    },
  },
  stage1: { identity: "Grigorovich M-9", profilePath: "src/data/aircraft-references/grigorovich-m9/profile.ts", schema: "AircraftResearchProfile" },
  stage2: { sourceQualification: "水面及岸上照片均见单台高置发动机、双翼和翼下浮筒。艇底内部的肋框被外蒙皮遮住。", panelCount: Object.values(sourcePanels).filter(panel => panel.status === "registered").length },
  stage3: { h5Revision: "grigorovich-m9-h5-r9", reviewDecision: "部件分拆三视图待审", symmetryDecision: "正、俯视两侧分别采样；配准与对应站复核中。" },
  stage4: { builder: "", acceptanceRevision: "", runtimeEntry: "" },
  sectionDrawing, supplementaryDrawing, threeView, photos, sourcePanels, sheet, rawContours, correctedContours,
  sections, moduleEdges, evidenceMatrix, symmetry, discrepancyLog,
  generationGate: { preview: "closed", production: "closed" },
  h5Revision: { id: "grigorovich-m9-h5-r9", status: "h5-draft", userDecision: "", date: "2026-12-08" },
  meshAcceptance, effectLandmarks, damageOwnership,
  lessonRefs: ["ARP-L002", "ARP-L006", "ARP-L007", "ARP-L008", "ARP-L009"],
};

export default profile;
