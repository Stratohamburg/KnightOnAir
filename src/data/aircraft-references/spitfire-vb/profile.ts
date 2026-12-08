import { fighterReviewPipeline } from "../fighterReviewPipeline";
import type { AircraftVariantProfile } from "../types";
import { commons } from "../sources";
import { sourcePanels } from "./sources";
import { rawContours, correctedContours } from "./contours";
import { evidenceMatrix, pipelineDetails } from "./evidence";
import { generationGate, h5Revision, meshAcceptance } from "./acceptance";

export default {
  id: "spitfire-vb",
  era: "ww2",
  frameId: "falcon_13",
  pipeline: fighterReviewPipeline({
    length: 1, wingspanToLength: 460 / 390, maxFuselageWidthToLength: 42 / 390,
    maxFuselageHeightToLength: 65 / 390, cockpitStationToLength: 157 / 390,
    wingRootStationToLength: 79 / 390, tailStationToLength: 328 / 390,
  }, pipelineDetails),
  prototype: "Supermarine Spitfire Mk Vb",
  chineseName: "超级马林 喷火 Mk Vb",
  period: "1941 · 第二次世界大战",
  role: "单发高机动截击",
  match: null,
  matchLabel: "已生成三维外形",
  summary: "低翼、液冷发动机和椭圆翼是这架机的识别骨架，爆改时应该让翼尖变化保持在同一根主翼中心线上。",
  structuralNotes: [
    "机鼻、座舱、主翼和尾翼沿同一纵向轴线排列。",
    "主翼前缘较圆，不能用两块尖锐的三角板替代椭圆轮廓。",
    "机炮应放在翼内或翼根附近，武器增殖要沿主翼方向排列。",
  ],
  modules: [
    { key: "center", label: "机身中心线", slot: "center", detail: "发动机、座舱、油箱和核心生命" },
    { key: "wing", label: "椭圆主翼", slot: "leftWing", detail: "高速转向的主要升力面" },
    { key: "nose", label: "机鼻动力舱", slot: "nose", detail: "液冷发动机罩、排气口和桨毂" },
    { key: "tail", label: "尾翼与方向舵", slot: "tail", detail: "细长尾段维持高速稳定" },
  ],
  build: {
    quality: "提质",
    quantity: "少量",
    headline: "把灵活性变成持续锁定时间",
    detail: "优先增加转向、锁定弧和机炮精度。翼面扩展只加一到两层，避免破坏高速回转。",
  },
  threeView: {
    src: new URL("../../../assets/reference/spitfire-vb/plan.png", import.meta.url).href,
    alt: "喷火 Mk Vb 标准椭圆翼俯视原图裁切",
    source: `${commons}File:Supermarine_Spitfire_Mk_Vb_3-view.svg`,
    note: "Marek Cel 绘制的 Mk Vb 俯视图。审核板另配准同型号的迎头正视图。",
  },
  photos: [
    {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Spitfire_F_VB_BM597.jpg/960px-Spitfire_F_VB_BM597.jpg",
      alt: "喷火 Mk Vb BM597 左侧实机，舱盖打开，起落架放下",
      caption: "BM597 · 左翼下空速管、桨毂与展开的主轮",
      credit: "Kogo · Wikimedia Commons",
      source: `${commons}File:Spitfire_F_VB_BM597.jpg`,
    },
  ],
  stageLedger: {
    stage1: { status: "passed", revision: "spitfire-s1-r1", artifacts: ["profile.ts", "sheet.ts"], unresolved: [], decision: "Mk Vb B-wing, closed canopy and retracted gear pose recorded." },
    stage2: { status: "passed", revision: "spitfire-s2-r2", artifacts: ["sources.ts", "front", "side", "plan", "photo"], unresolved: [], decision: "Side, plan and front panels qualified with BM597 corroboration." },
    stage3: { status: "passed", revision: "spitfire-s3-r4", artifacts: ["contours.ts", "sections.ts", "spitfireVbReviewPlate.ts"], unresolved: [], decision: "H5 revision spitfire-vb-h5-r4 accepted." },
    stage4: { status: "passed", revision: "spitfire-s4-r3", artifacts: ["spitfireVbModel.ts", "mesh-overlay"], unresolved: [], decision: "Dedicated builder and front, side and plan overlays accepted." },
  },
  stage1: { identity: "Supermarine Spitfire Mk Vb · B-wing", profilePath: "src/data/aircraft-references/spitfire-vb/profile.ts", schema: "aircraft-reference-pipeline/4-stage" },
  stage2: { sourceQualification: "Registered Marek Cel side/plan panels, Airwar front panel and BM597 photo", panelCount: 3 },
  stage3: { h5Revision: h5Revision.id, reviewDecision: h5Revision.userDecision, symmetryDecision: "Main wing uses the approved bilateral average. Right radiator, left oil cooler and left pitot remain explicit asymmetries." },
  stage4: { builder: "src/content/3d/spitfireVbModel.ts", acceptanceRevision: "spitfire-s4-r3", runtimeEntry: "falcon_13" },
  sourcePanels,
  rawContours,
  correctedContours,
  evidenceMatrix,
  generationGate,
  h5Revision,
  meshAcceptance,
  lessonRefs: ["ARP-L001", "ARP-L002", "ARP-L004"],
  } satisfies AircraftVariantProfile;



