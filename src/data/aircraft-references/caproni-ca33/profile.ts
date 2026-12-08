import type { AircraftResearchProfile } from "../types";
import { photos, sourcePanels, supplementaryDrawing, threeView } from "./sources";
import { sheet } from "./sheet";
import { rawContours, correctedContours, symmetry } from "./contours";
import { moduleEdges, sections } from "./sections";
import { discrepancyLog, evidenceMatrix } from "./evidence";
import { damageOwnership, effectLandmarks, meshAcceptance } from "./acceptance";

const profile: AircraftResearchProfile = {
  id: "caproni-ca33",
  prototype: "Caproni Ca.3 (Ca.33)",
  chineseName: "卡普罗尼 Ca.3（Ca.33）",
  period: "1917 · 意大利",
  role: "三发双尾梁重型轰炸机",
  summary: "两侧牵引发动机和中央推进发动机配双尾梁。基准为 450 hp 型。",
  structuralNotes: [
    "小幅图的俯视机头朝下，中央短舱和两条尾梁轴线可与斜置主图交叉核对。",
    "中央短舱尾端、侧发动机与尾梁的连接截面仍缺局部图。",
  ],
  modules: [
    { key: "body", label: "中央短舱与后桨", slot: "center", detail: "核对乘员短舱、中央推进桨与尾面净距" },
    { key: "structure", label: "左右发动机与双尾梁", slot: "leftWing", detail: "分别测量两条尾梁轴线、左右前桨与主翼接口" },
    { key: "assembly", label: "尾翼与起落架", slot: "tail", detail: "确认垂直面数量、下缘和各组车轮关系" },
  ],
  owner: "caproni-ca33",
  era: "ww1",
  match: null,
  matchLabel: "第三阶段 · 部件分拆三视图待审",
  pose: "Ca.33 450 hp 常规量产型，双牵引与中线推进安装，固定轮架；平飞、舵面中立、无外挂。",
  stageLedger: {
    stage1: {
      status: "passed", revision: "r2",
      artifacts: ["profile.ts", "sources.ts", "sheet.ts", "contours.ts", "sections.ts", "evidence.ts", "acceptance.ts"],
      unresolved: [], decision: "用户选定 Ca.33 450 hp 常规量产型，以常规机鼻三视图为准。",
    },
    stage2: {
      status: "passed", revision: "r4", artifacts: ["sources.ts", "evidence.ts"],
      unresolved: [], decision: "Davilla 第 147、148 页分别为俯视与仰视。以 2387 号实机核对常规机鼻及前轮架。",
    },
    stage3: {
      status: "in-progress", revision: "r8", artifacts: ["sheet.ts", "contours.ts", "sections.ts", "evidence.ts"],
      unresolved: ["已定位两条尾梁穿出下翼后缘的投影。待补翼内连接件及中央短舱后部横切面。"], decision: "常规 450 hp 构型的三片方向舵在俯视分列两根尾梁与中线，侧视互相遮挡。方向舵前下角按舵面圆角起线。翼格交叉线与中央短舱立柱分别描读。平尾后缘可见连续铰线，中央分缝未定。",
    },
    stage4: {
      status: "blocked", revision: "r1", artifacts: ["acceptance.ts"],
      unresolved: ["待 H5 修订获批。"], decision: "待专属网格和实网格叠合。",
    },
  },
  stage1: { identity: "Caproni Ca.3 (Ca.33)", profilePath: "src/data/aircraft-references/caproni-ca33/profile.ts", schema: "AircraftResearchProfile" },
  stage2: { sourceQualification: "普通构型斜照显示分离的尾面和尾梁。C.1160 特装照片仅用于辨认 450 hp 系列与车轮布置。Davilla 第 147、148 页分别为俯视与仰视。以 2387 号实机核对常规机鼻及前轮架。", panelCount: Object.values(sourcePanels).filter(panel => panel.status === "registered").length },
  stage3: { h5Revision: "caproni-ca33-h5-r8", reviewDecision: "部件分拆三视图待审", symmetryDecision: "正、俯视两侧分别采样；配准与对应站复核中。" },
  stage4: { builder: "", acceptanceRevision: "", runtimeEntry: "" },
  supplementaryDrawing, threeView, photos, sourcePanels, sheet, rawContours, correctedContours,
  sections, moduleEdges, evidenceMatrix, symmetry, discrepancyLog,
  generationGate: { preview: "closed", production: "closed" },
  h5Revision: { id: "caproni-ca33-h5-r8", status: "h5-draft", userDecision: "", date: "2026-12-08" },
  meshAcceptance, effectLandmarks, damageOwnership,
  lessonRefs: ["ARP-L002", "ARP-L006", "ARP-L007", "ARP-L008", "ARP-L010"],
};

export default profile;
