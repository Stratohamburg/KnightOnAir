import { bodyRadius, sheetLength, sheetSpan, wings } from "./sheet";
import type { AircraftVariantProfile } from "../types";
import { commons } from "../sources";
import { sourcePanels } from "./sources";
import { rawContours, correctedContours } from "./contours";
import { evidenceMatrix } from "./evidence";
import { generationGate, h5Revision, meshAcceptance } from "./acceptance";

export default {
  id: "fokker-dr1",
  era: "ww1",
  frameId: "heron_09",
  prototype: "Fokker Dr.I",
  chineseName: "福克 Dr.I 三翼机",
  period: "1917 · 第一次世界大战",
  role: "三翼近距格斗",
  match: 92,
  matchLabel: "三翼骨架高度吻合",
  summary: "三层机翼沿同一机身中心线上下叠放，适合把局内爆改的第一层乐趣做成清晰的垂直增殖。",
  structuralNotes: [
    "机身是一条连续的纵向中心线，座舱位于机翼根部之后。",
    "从上到下翼展逐层缩短。下翼贴机身下缘，中翼贴上缘，上翼高出中翼一个机身直径。俯视可沿重叠的前后缘辨认三层翼。",
    "翼组在侧视图中明显前置，最前缘接近螺旋桨盘，并保留可测的净距。下翼下方的双支柱、轮轴和轮子是独立起落架模块。",
    "发动机、同步机枪和尾翼都应保持在中心线附近，避免模型看起来像悬浮的零件集合。",
  ],
  modules: [
    { key: "center", label: "机身中心线", slot: "center", detail: "生命、座舱与核心质量" },
    { key: "wing", label: "三层翼组", slot: "leftWing", detail: "左右翼根同步生成，上下层可插入" },
    { key: "engine", label: "前置发动机", slot: "nose", detail: "牵引式螺旋桨与同步机炮" },
    { key: "landingGear", label: "下翼起落架", slot: "bottom", detail: "双支柱、轮轴和左右轮组" },
    { key: "tail", label: "尾翼组", slot: "tail", detail: "方向稳定和滚转反馈" },
  ],
  build: {
    quality: "提质",
    quantity: "中量",
    headline: "把三翼机变成会转弯的空中陀螺",
    detail: "优先加转向、能量恢复和翼面插槽，再用少量机枪补足近距击落速度。",
  },
  threeView: {
    src: "https://upload.wikimedia.org/wikipedia/commons/5/54/Fokker_Dr.I_dwg.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    alt: "福克 Dr.I 三视图线稿",
    source: `${commons}File:Fokker_Dr.I_dwg.jpg`,
    note: "三翼层高、翼根前后错位和尾段比例以线稿为准。",
    fileName: "Fokker_Dr.I_dwg.jpg",
    variant: "Fokker Dr.I (Dreidecker), 1917 production layout",
    viewCoverage: "front / side / top",
    dimensions: "1204 × 895 px source image",
    loading: "verified",
  },
  photos: [
    {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/1917_Fokker_Dr.I_replica_at_Hiller_Aviation_Museum.jpg/960px-1917_Fokker_Dr.I_replica_at_Hiller_Aviation_Museum.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "Hiller Aviation Museum 的福克 Dr.I 复制机",
      caption: "三翼上下间距",
      credit: "Wikimedia Commons",
      source: `${commons}File:1917_Fokker_Dr.I_replica_at_Hiller_Aviation_Museum.jpg`,
    },
    {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Fokker_Dr.I_%27Dreidecker%27_triplane_replica_front_view.jpg/960px-Fokker_Dr.I_%27Dreidecker%27_triplane_replica_front_view.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "福克 Dr.I 复制机正面",
      caption: "中心线与翼根",
      credit: "Wikimedia Commons",
      source: `${commons}File:Fokker_Dr.I_'Dreidecker'_triplane_replica_front_view.jpg`,
    },
    {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Fokker_Dr.I_D-EFTJ_Hahnweide_2011.jpg/960px-Fokker_Dr.I_D-EFTJ_Hahnweide_2011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "Hahnweide 的福克 Dr.I 复制机",
      caption: "机身尾段比例",
      credit: "Wikimedia Commons",
      source: `${commons}File:Fokker_Dr.I_D-EFTJ_Hahnweide_2011.jpg`,
    },
  ],
  pipeline: {
    generatedFromApprovedSheet: true,
    envelope: {
      length: 1,
      wingspanToLength: sheetSpan / sheetLength,
      maxFuselageWidthToLength: bodyRadius * 2 / sheetLength,
      maxFuselageHeightToLength: bodyRadius * 2 / sheetLength,
      cockpitStationToLength: .5 - 97 / sheetLength,
      wingRootStationToLength: .5 - 74 / sheetLength,
      tailStationToLength: .5 - 175 / sheetLength,
    },
    architecture: {
      layout: "conventional",
      fuselage: "tube",
      mainCenterline: "fuselage",
      secondaryCenterlines: ["left-wing-0..2", "right-wing-0..2", "tail", "landing_gear"],
      wingRelation: "vertical",
      tailRelation: "branch from fuselage",
    },
    edgeRecords: wings.map(w => ({
      module: w.label, leading: "parallel main span", trailing: "local tip outline",
      seam: { lower: "机身下缘", middle: "机身上缘", upper: "支柱托起上翼" }[w.id],
      span: w.span / sheetSpan, rootChord: (w.trailing - w.leading) / sheetLength,
      sweep: 0, station: `距桨盘 ${w.leading}–${w.trailing} · 轴高 ${w.height}`,
      clearance: "图板单位",
    })),
    evidenceMatrix: [
      { module: "three wing layers", decision: "span order and tip coordinates", primarySource: "three-view", sourceLocation: "plan panel, source rows 386/701, 408/680, 420/670", confirmingViews: ["front", "top"], value: "upper 315 px, middle 272 px, lower 250 px", status: "measured", note: "The same named tip pairs drive front and top." },
      { module: "three wing layers", decision: "vertical seams and layer gap", primarySource: "reviewer-constraint", sourceLocation: "front panel body tangencies and accepted review constraint", confirmingViews: ["front", "side"], value: "lower -21, middle +21, upper +63 drawing units", status: "review-constrained", note: "Lower and middle seams follow the circular body edges. Upper is one body height above middle." },
      { module: "three wing layers", decision: "near-rectangular planform", primarySource: "three-view", sourceLocation: "side and plan leading/trailing edges", confirmingViews: ["side", "top"], value: "sweep 0, parallel edges, terminal rounding only", status: "measured" },
      { module: "fuselage", decision: "circular front section", primarySource: "reviewer-constraint", sourceLocation: "front section and side/plan body stations", confirmingViews: ["front", "side", "top"], value: "42-unit diameter at the cowling station", status: "review-constrained", note: "The accepted front circle and independent longitudinal sections define the body." },
      { module: "propeller and engine", decision: "tractor disk station and wing clearance", primarySource: "three-view", sourceLocation: "side wing-group and propeller stations, plan propeller centerline", confirmingViews: ["side", "top"], value: "wing group forward, upper leading edge 25 drawing units aft of the disk", status: "measured" },
      { module: "tail and landing gear", decision: "tail surfaces, struts, axle, and wheels", primarySource: "photo", sourceLocation: "front replica photo and side/rear replica photos", confirmingViews: ["front", "side"], value: "horizontal tail, vertical fin, two struts, axle, two wheels", status: "photo-supported" },
    ],
    discrepancyLog: [
      { view: "top", mismatch: "旧三维使用独立翼展缩放。", classification: "assembly", change: "本版从确认图板生成上下三层翼、翼尖和尾面。", evidence: "上、中、下翼全展分别对应图板 315、272、250 单位。" },
      { view: "front", mismatch: "旧装配把三层翼视为同一高度，且翼根与机身边缘关系不清。", classification: "silhouette", change: "为下翼、中翼、上翼分别写入 y、根弦、尖弦和 spanScale，并按圆形机身上下缘布置。", evidence: "固定正视图显示 y=-.58、.58、1.74 的机身高度关系。" },
      { view: "side", mismatch: "旧装配翼组偏后，且螺旋桨盘与上翼前缘关系错误。", classification: "topology", change: "将三条翼线前置到 z=1.57/1.76/1.94，并把牵引桨盘固定在发动机前端。", evidence: "上翼前缘距桨盘约 .28，侧视轮廓连续。" },
      { view: "top", mismatch: "旧装配翼根锚点与几何根缘不一致，出现结构偏移。", classification: "assembly", change: "结构翼根使用翼线 station 0，翼尖按实际有效线长定位。", evidence: "左右翼根与机身中心线对齐，三层翼前后缘保持零后掠。" },
      { view: "top", mismatch: "翼面沿全跨度线性收窄，生成了参考中不存在的梯形轮廓。", classification: "silhouette", change: "主体 82% 翼展保持等弦，仅在圆角翼尖处收束。", evidence: "固定俯视图显示主体前缘和后缘平行。" },
      { view: "side", mismatch: "机身前后截面连续收尖，形成细长纺锤形。", classification: "silhouette", change: "改用宽中段、钝机鼻和渐收尾段的专属截面序列。", evidence: "固定侧视图显示短粗机身和宽发动机侧过渡。" },
      { view: "front", mismatch: "二维抽象把中翼放在中心线，并漏画水平尾翼和垂直尾翼。", classification: "topology", change: "下翼对齐机身下缘，中翼对齐机身上缘，上翼上移一个机身高度，并补齐两种尾翼关键线。", evidence: "更新后的二维正视和侧视板同时显示三层翼与两种尾翼。" },
      { view: "top", mismatch: "二维抽象把三层主翼沿纵向分开，误读成三个独立平面。", classification: "module", change: "让三层主翼在俯视图接近重叠，只保留小幅前后站位差。", evidence: "更新后的二维俯视板显示接近重叠的翼组。" },
      { view: "front", mismatch: "二维抽象使用椭圆表示机身截面。", classification: "silhouette", change: "正视改用圆形截面，侧视和俯视继续使用拉长轮廓。", evidence: "更新后的二维正视板显示正圆机身截面。" },
    ],
  },
  stageLedger: {
    stage1: { status: "passed", revision: "dr1-s1-r1", artifacts: ["profile.ts", "sheet.ts"], unresolved: [], decision: "Exact 1917 production layout and neutral flight pose recorded." },
    stage2: { status: "passed", revision: "dr1-s2-r2", artifacts: ["sources.ts", "three-view", "photos"], unresolved: [], decision: "Drawing and corroborating photographs qualified." },
    stage3: { status: "passed", revision: "dr1-s3-r3", artifacts: ["contours.ts", "sections.ts", "fokkerReviewPlate.ts"], unresolved: [], decision: "H5 revision dr1-h5-r3 accepted." },
    stage4: { status: "passed", revision: "dr1-s4-r2", artifacts: ["fokkerDr1Model.ts", "mesh-overlay"], unresolved: [], decision: "Dedicated builder and combat-view checks accepted." },
  },
  stage1: { identity: "Fokker Dr.I · 1917 production layout", profilePath: "src/data/aircraft-references/fokker-dr1/profile.ts", schema: "aircraft-reference-pipeline/4-stage" },
  stage2: { sourceQualification: "Qualified drawing plus Hiller, front-replica and Hahnweide photographs", panelCount: 3 },
  stage3: { h5Revision: h5Revision.id, reviewDecision: h5Revision.userDecision, symmetryDecision: "The accepted drawing uses centered three-wing and hull relationships. Bilateral geometry follows the recorded mirrored contours." },
  stage4: { builder: "src/content/3d/fokkerDr1Model.ts", acceptanceRevision: "dr1-s4-r2", runtimeEntry: "heron_09" },
  sourcePanels,
  rawContours,
  correctedContours,
  evidenceMatrix,
  generationGate,
  h5Revision,
  meshAcceptance,
  lessonRefs: ["ARP-L001", "ARP-L002", "ARP-L004"],
  } satisfies AircraftVariantProfile;


