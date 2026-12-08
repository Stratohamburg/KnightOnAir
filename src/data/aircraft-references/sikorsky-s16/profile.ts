import type { AircraftResearchProfile } from "../types";
import { photos, sourcePanels, supplementaryDrawing, threeView } from "./sources";
import { sheet } from "./sheet";
import { rawContours, correctedContours, symmetry } from "./contours";
import { moduleEdges, sections } from "./sections";
import { discrepancyLog, evidenceMatrix } from "./evidence";
import { damageOwnership, effectLandmarks, meshAcceptance } from "./acceptance";

const profile: AircraftResearchProfile = {
  id: "sikorsky-s16",
  prototype: "Sikorsky S-16",
  chineseName: "西科尔斯基 S-16",
  period: "1915 · 俄罗斯帝国",
  role: "轻型双翼战斗机",
  summary: "紧凑的牵引式双翼机，曾用于护航伊利亚·穆罗梅茨。轮式构型的短机身、前置旋转发动机和双翼支撑是取形重点。",
  structuralNotes: [
    "早期小图可见上下翼近似等展，与量产详图的短下翼不符。两图的轮架、翼展和站位分开使用。",
    "轮轴内侧接头、座舱底部和下翼根被遮挡的截面待补。",
  ],
  modules: [
    { key: "body", label: "机鼻与机身", slot: "center", detail: "核对发动机罩外缘、座舱开口及后机身截面" },
    { key: "structure", label: "上下翼与支柱", slot: "leftWing", detail: "分别描读翼展、上反角、前后站位与张线接点" },
    { key: "assembly", label: "轮式起落架与尾段", slot: "tail", detail: "核对主轮轴、支架和尾橇的位置" },
  ],
  owner: "sikorsky-s16",
  era: "ww1",
  match: null,
  matchLabel: "第三阶段 · 部件分拆三视图待审",
  pose: "С-16сер 轮式量产型，单台旋转发动机，量产翼组与轮架；平飞、舵面中立、无外挂。",
  stageLedger: {
    stage1: {
      status: "passed", revision: "r2",
      artifacts: ["profile.ts", "sources.ts", "sheet.ts", "contours.ts", "sections.ts", "evidence.ts", "acceptance.ts"],
      unresolved: [], decision: "用户选定轮式量产型，三幅投影统一采用标有 С-16сер 的同一张详图。",
    },
    stage2: {
      status: "passed", revision: "r4", artifacts: ["sources.ts", "evidence.ts"],
      unresolved: [], decision: "第 38 页确认轮式 С-16сер。Радуцкий 的两套图档来自同一对原图；第 39 页局部与 Б–Б 的框位关系待证。",
    },
    stage3: {
      status: "in-progress", revision: "r8", artifacts: ["sheet.ts", "contours.ts", "sections.ts", "evidence.ts"],
      unresolved: ["С-16сер 图册第 30–31 页可定位轮架与翼梁接点。还需确定第 39 页局部剖面的切站及其余机身切站。"], decision: "С-16сер 量产图的后机身俯视有虚线交叉撑线，蒙皮外廓沿两侧纵缘。左右副翼在倾斜原纸上分别取铰线。起落架四个车轮与支架分层描读。",
    },
    stage4: {
      status: "blocked", revision: "r1", artifacts: ["acceptance.ts"],
      unresolved: ["待 H5 修订获批。"], decision: "待专属网格和实网格叠合。",
    },
  },
  stage1: { identity: "Sikorsky S-16", profilePath: "src/data/aircraft-references/sikorsky-s16/profile.ts", schema: "AircraftResearchProfile" },
  stage2: { sourceQualification: "地面照片支持轮式安装。用户选定的 С-16сер 图题、短下翼和侧视轮架共同确定本次主图。第 38 页确认轮式 С-16сер。Радуцкий 的两套图档来自同一对原图；第 39 页局部与 Б–Б 的框位关系待证。", panelCount: Object.values(sourcePanels).filter(panel => panel.status === "registered").length },
  stage3: { h5Revision: "sikorsky-s16-h5-r8", reviewDecision: "部件分拆三视图待审", symmetryDecision: "登记图 x=139、1059 的上翼上缘墨线为 y=57–58、50，实际差 7–8 px。旧描线插值在 x=139 读到 59。内站 x=239、959 的墨线为 63–64、57，差 6–7 px。Maslov 的四轮、短下翼正视图上，中线约 x=371，x=146、596 的上翼上缘均为 y=960，x=82、660 均为 y=955。登记图轮架横杆和尾面也略向纸面右侧升高；保留主图读数，现有证据不足以认定单侧翼高差。" },
  stage4: { builder: "", acceptanceRevision: "", runtimeEntry: "" },
  supplementaryDrawing, threeView, photos, sourcePanels, sheet, rawContours, correctedContours,
  sections, moduleEdges, evidenceMatrix, symmetry, discrepancyLog,
  generationGate: { preview: "closed", production: "closed" },
  h5Revision: { id: "sikorsky-s16-h5-r8", status: "h5-draft", userDecision: "", date: "2026-12-07" },
  meshAcceptance, effectLandmarks, damageOwnership,
  lessonRefs: ["ARP-L002", "ARP-L006", "ARP-L007", "ARP-L010"],
};

export default profile;
