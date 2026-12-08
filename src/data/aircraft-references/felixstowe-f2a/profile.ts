import type { AircraftResearchProfile } from "../types";
import { photos, sourcePanels, threeView } from "./sources";
import { sheet } from "./sheet";
import { rawContours, correctedContours, symmetry } from "./contours";
import { moduleEdges, sections } from "./sections";
import { discrepancyLog, evidenceMatrix } from "./evidence";
import { damageOwnership, effectLandmarks, meshAcceptance } from "./acceptance";

const profile: AircraftResearchProfile = {
  id: "felixstowe-f2a",
  prototype: "Felixstowe F.2A",
  chineseName: "费利克斯托 F.2A",
  period: "1918 · 英国",
  role: "双发海上巡逻飞行艇",
  summary: "艇形机身、翼下辅助浮筒与翼间双发动机。",
  structuralNotes: [
    "正、俯视来自同张交错排版的原图，以各自遮罩裁切；侧视改用 F.2A 的 FIG.1。",
    "人员遮挡处的舱缘宽度、风挡厚度与截面待补。",
  ],
  modules: [
    { key: "body", label: "艇身与座舱", slot: "center", detail: "复核艇底台阶、水线、船体截面及开放或封闭座舱" },
    { key: "structure", label: "翼间发动机", slot: "leftWing", detail: "区分短舱、支撑架、两侧桨盘与翼间净距" },
    { key: "assembly", label: "翼下辅助浮筒", slot: "leftWing", detail: "明确浮筒的独立轮廓、支杆接点和离翼高度" },
  ],
  owner: "felixstowe-f2a",
  era: "ww1",
  match: null,
  matchLabel: "第三阶段 · 部件分拆三视图待审",
  pose: "F.2A 开放座舱型，双 Rolls-Royce Eagle，艇身及翼下浮筒，移除岸上搬运架；平飞、舵面中立、无外挂。",
  stageLedger: {
    stage1: {
      status: "passed", revision: "r1",
      artifacts: ["profile.ts", "sources.ts", "sheet.ts", "contours.ts", "sections.ts", "evidence.ts", "acceptance.ts"],
      unresolved: [], decision: "Codex 核对校验台 ID、目标构型、姿态与独立档案，准许收集资料。",
    },
    stage2: {
      status: "passed", revision: "r4", artifacts: ["sources.ts", "evidence.ts"],
      unresolved: [], decision: "保留开放驾驶位 N4545 的姿态依据。Owers 厂照补证 F.2A 艇身侧板和折角的可见分界。",
    },
    stage3: {
      status: "in-progress", revision: "r6", artifacts: ["sheet.ts", "contours.ts", "sections.ts", "evidence.ts"],
      unresolved: ["待核实驾驶位遮挡段、艇身截面以及浮筒与下翼的支承接点。"], decision: "正视外翼桅杆顶的斜索与翼间立柱分开。FIG.1 尾部标出的方向舵、固定垂尾和尾翼有各自边界。俯视副翼内端以翼后缘台阶定位，翼内交叉线止于后梁。",
    },
    stage4: {
      status: "blocked", revision: "r1", artifacts: ["acceptance.ts"],
      unresolved: ["待 H5 修订获批。"], decision: "待专属网格和实网格叠合。",
    },
  },
  stage1: { identity: "Felixstowe F.2A", profilePath: "src/data/aircraft-references/felixstowe-f2a/profile.ts", schema: "AircraftResearchProfile" },
  stage2: { sourceQualification: "N4545 的图注与俯斜照片共同确认开放驾驶位，在艏部圆形开口之后。Owers 的 F.2A 图 1 侧视补证低矮风挡、前甲板及艇底断阶；下方正视缺一侧翼尖。保留开放驾驶位 N4545 的姿态依据。Owers 厂照补证 F.2A 艇身侧板和折角的可见分界。", panelCount: Object.values(sourcePanels).filter(panel => panel.status === "registered").length },
  stage3: { h5Revision: "felixstowe-f2a-h5-r6", reviewDecision: "部件分拆三视图待审", symmetryDecision: "正、俯视两侧分别采样；配准与对应站复核中。" },
  stage4: { builder: "", acceptanceRevision: "", runtimeEntry: "" },
  threeView, photos, sourcePanels, sheet, rawContours, correctedContours,
  sections, moduleEdges, evidenceMatrix, symmetry, discrepancyLog,
  generationGate: { preview: "closed", production: "closed" },
  h5Revision: { id: "felixstowe-f2a-h5-r6", status: "h5-draft", userDecision: "", date: "2026-12-07" },
  meshAcceptance, effectLandmarks, damageOwnership,
  lessonRefs: ["ARP-L002", "ARP-L006", "ARP-L007", "ARP-L008"],
};

export default profile;
