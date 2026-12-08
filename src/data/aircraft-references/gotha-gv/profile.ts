import type { AircraftResearchProfile } from "../types";
import { photos, sectionDrawing, sourcePanels, supplementaryDrawing, threeView } from "./sources";
import { sheet } from "./sheet";
import { rawContours, correctedContours, symmetry } from "./contours";
import { moduleEdges, sections } from "./sections";
import { discrepancyLog, evidenceMatrix } from "./evidence";
import { damageOwnership, effectLandmarks, meshAcceptance } from "./acceptance";

const profile: AircraftResearchProfile = {
  id: "gotha-gv",
  prototype: "Gotha G.V",
  chineseName: "哥达 G.V",
  period: "1917 · 德国",
  role: "双发重型轰炸机",
  summary: "宽跨双翼，左右各有一个短舱，桨盘位于各自短舱后方。",
  structuralNotes: [
    "小图的俯视机头朝下、侧视机头朝左。粗笔画合并的短舱轮廓须回看详图与照片。",
    "两短舱内侧接头和机腹通道横截面未显露。",
  ],
  modules: [
    { key: "body", label: "双推进式短舱", slot: "leftWing", detail: "量两侧短舱的横向、纵向、桨轴高度和支撑" },
    { key: "structure", label: "大型翼组", slot: "leftWing", detail: "分层复核上反角、翼尖差异和起落架位置" },
    { key: "assembly", label: "机身与尾段", slot: "tail", detail: "核对机腹开口、尾面层次与垂尾型式" },
  ],
  owner: "gotha-gv",
  era: "ww1",
  match: null,
  matchLabel: "第三阶段 · 部件分拆三视图待审",
  pose: "G.V 基本型，双 Mercedes D.IVa 后推安装，固定轮架；平飞、舵面中立、无外挂。",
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
      unresolved: ["已登记 G.V 的 A–C 机身截面。仍需量取短舱侧边界、主轮组安装及翼间接点。"], decision: "上翼副翼端部伸出固定翼尖。正视短舱后的大圆及箭头是桨回转示意，侧视另有后推桨的实际边缘。带十字标记的方向舵包含铰轴前上方的平衡部分。",
    },
    stage4: {
      status: "blocked", revision: "r1", artifacts: ["acceptance.ts"],
      unresolved: ["待 H5 修订获批。"], decision: "待专属网格和实网格叠合。",
    },
  },
  stage1: { identity: "Gotha G.V", profilePath: "src/data/aircraft-references/gotha-gv/profile.ts", schema: "AircraftResearchProfile" },
  stage2: { sourceQualification: "同型地面照片可对照上、下翼间的支柱和后推式安装；侧视遮挡了远侧短舱。", panelCount: Object.values(sourcePanels).filter(panel => panel.status === "registered").length },
  stage3: { h5Revision: "gotha-gv-h5-r9", reviewDecision: "部件分拆三视图待审", symmetryDecision: "正、俯视两侧分别采样；配准与对应站复核中。" },
  stage4: { builder: "", acceptanceRevision: "", runtimeEntry: "" },
  sectionDrawing, supplementaryDrawing, threeView, photos, sourcePanels, sheet, rawContours, correctedContours,
  sections, moduleEdges, evidenceMatrix, symmetry, discrepancyLog,
  generationGate: { preview: "closed", production: "closed" },
  h5Revision: { id: "gotha-gv-h5-r9", status: "h5-draft", userDecision: "", date: "2026-12-08" },
  meshAcceptance, effectLandmarks, damageOwnership,
  lessonRefs: ["ARP-L002", "ARP-L006", "ARP-L007", "ARP-L009"],
};

export default profile;
