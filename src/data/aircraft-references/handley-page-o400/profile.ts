import type { AircraftResearchProfile } from "../types";
import { photos, sourcePanels, supplementaryDrawing, threeView } from "./sources";
import { sheet } from "./sheet";
import { rawContours, correctedContours, symmetry } from "./contours";
import { moduleEdges, sections } from "./sections";
import { discrepancyLog, evidenceMatrix } from "./evidence";
import { damageOwnership, effectLandmarks, meshAcceptance } from "./acceptance";

const profile: AircraftResearchProfile = {
  id: "handley-page-o400",
  prototype: "Handley Page O/400",
  chineseName: "汉德利·佩奇 O/400",
  period: "1918 · 英国",
  role: "双发重型轰炸机",
  summary: "超宽双翼、两台前桨短舱和双层水平尾翼。",
  structuralNotes: [
    "小幅图将半缺的正视放在右下，全幅俯视与它横向重叠。独立左右检查使用完整的 O/400 主图。",
    "通型图支持展开翼；D8350 折翼铰链截面与短舱内侧安装待近照核对。",
  ],
  modules: [
    { key: "body", label: "超宽翼组", slot: "leftWing", detail: "以展开状态核对翼尖、外段上反角与支柱群" },
    { key: "structure", label: "牵引式双短舱", slot: "leftWing", detail: "确认桨盘在短舱前方及短舱与翼面接点" },
    { key: "assembly", label: "双层尾翼", slot: "tail", detail: "区分上下平尾、垂直面与尾部支撑" },
  ],
  owner: "handley-page-o400",
  era: "ww1",
  match: null,
  matchLabel: "第三阶段 · 部件分拆三视图待审",
  pose: "O/400 D8350，双牵引发动机，机翼展开，固定轮架；平飞、舵面中立、无外挂。",
  stageLedger: {
    stage1: {
      status: "passed", revision: "r1",
      artifacts: ["profile.ts", "sources.ts", "sheet.ts", "contours.ts", "sections.ts", "evidence.ts", "acceptance.ts"],
      unresolved: [], decision: "Codex 核对校验台 ID、目标构型、姿态与独立档案，准许收集资料。",
    },
    stage2: {
      status: "passed", revision: "r4", artifacts: ["sources.ts", "evidence.ts"],
      unresolved: [], decision: "D8350 照片记录已选外观。Barnes 厂照补证 O/400 后机身侧框与纵梁的连接。",
    },
    stage3: {
      status: "in-progress", revision: "r8", artifacts: ["sheet.ts", "contours.ts", "sections.ts", "evidence.ts"],
      unresolved: ["翼根、短舱支撑及双层尾翼的连接关系见 O/400 剖视图。待找到与 D8350 安装相符的机身和短舱切站尺寸。"], decision: "后机身背线在侧视近水平，斜索从机背通向双层尾翼上方。上翼外段桅杆与索分开。俯视长上翼两端的突出部分随副翼，侧视可见近侧方向舵与前立柱。重合的两层升降舵仅记录可见边。",
    },
    stage4: {
      status: "blocked", revision: "r1", artifacts: ["acceptance.ts"],
      unresolved: ["待 H5 修订获批。"], decision: "待专属网格和实网格叠合。",
    },
  },
  stage1: { identity: "Handley Page O/400", profilePath: "src/data/aircraft-references/handley-page-o400/profile.ts", schema: "AircraftResearchProfile" },
  stage2: { sourceQualification: "D8350 编号可从侧斜照机身识别，展开翼外段与前斜照的桨和主轮组可分别核对。D8350 照片记录已选外观。Barnes 厂照补证 O/400 后机身侧框与纵梁的连接。", panelCount: Object.values(sourcePanels).filter(panel => panel.status === "registered").length },
  stage3: { h5Revision: "handley-page-o400-h5-r8", reviewDecision: "部件分拆三视图待审", symmetryDecision: "正、俯视两侧分别采样；配准与对应站复核中。" },
  stage4: { builder: "", acceptanceRevision: "", runtimeEntry: "" },
  supplementaryDrawing, threeView, photos, sourcePanels, sheet, rawContours, correctedContours,
  sections, moduleEdges, evidenceMatrix, symmetry, discrepancyLog,
  generationGate: { preview: "closed", production: "closed" },
  h5Revision: { id: "handley-page-o400-h5-r8", status: "h5-draft", userDecision: "", date: "2026-12-07" },
  meshAcceptance, effectLandmarks, damageOwnership,
  lessonRefs: ["ARP-L002", "ARP-L006", "ARP-L007", "ARP-L008"],
};

export default profile;
