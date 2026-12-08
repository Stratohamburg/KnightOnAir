export const fighterUnit = .025;
export const fighterSpan = 460 * fighterUnit;

export type BodyRing = [station: number, halfWidth: number, deck: number, belly: number];
export type SurfaceRib = [span: number, fore: number, aft: number, upper: number, lower: number];
export type FighterView = "front" | "side" | "plan";
export type WingReading = [sheetX: number, leftUpper: number, leftLower: number, rightUpper: number, rightLower: number];
type SheetPoint = [x: number, y: number];

export interface FighterModelSpec {
  liveryId: string;
  cowlingUsesEngineMaterial: boolean;
  canopyFrameIndices: number[];
  wingTerminalPart: "outer-wing" | "folding-tip";
  wingAttachment: "cannon-fairing" | "wing-cannon";
  wingAttachmentGeometry: { from: [number, number, number]; to: [number, number, number]; radius: number; endRadius: number };
  foldSpan?: number;
  exhaust: { count: number; firstStation: number; stationStep: number; xMagnitude: number; yStart: number; yEnd: number; stationEndOffset: number; radius: number; endRadius: number };
  marking: { x: number; z: number; layers: { radius: number; color: string; layer: number }[] };
  pitot: { x: number; station: number; endStation: number; y: number; strut?: { x: number; station: number; y: number } };
  coolers: { name: "oil" | "radiator"; offset: number; radius: number; station: number; endStation: number; height: number; middle: number; shape: "round" | "rectangular" }[];
  mast: [number, number, number, number];
  wheel: { station: number; y: number };
  tailHook?: { from: [number, number, number]; to: [number, number, number] };
  aileron: { inner: number; outer: number; fore: number; tip: number };
}

export type FighterModule = "机身" | "主翼" | "发动机罩" | "桨毂" | "三叶桨" | "风挡" | "滑动舱盖" | "后窗"
  | "平尾" | "升降舵" | "垂尾" | "方向舵" | "副翼" | "襟翼" | "折叠翼尖" | "右翼散热器" | "左翼油冷器"
  | "左翼空速管" | "翼内炮整流罩" | "尾轮" | "尾钩";
type Marker = [part: FighterModule, x: number, y: number, labelX: number, labelY: number, label?: string];

export interface FighterSheet {
  title: string;
  asset: string;
  moduleColors: Record<string, string>;
  pose: string;
  sizes: Record<FighterView, [number, number]>;
  readings: Record<"front" | "plan", WingReading[]>;
  wingRoot: Record<"front" | "plan", { imageLeft: SheetPoint[]; imageRight: SheetPoint[] }>;
  outlines: Record<FighterView, Partial<Record<FighterModule, string>>>;
  markers: Record<FighterView, Marker[]>;
  source: string;
  frontSource: string;
  credit: string;
  aftSections: { station: number; left: number; right: number; deck: number; belly: number }[];
  wingSectionSource: string;
  asymmetryViews: ("front" | "top")[];
  acceptedAsymmetry: string;
  review: string;
  sectionDecision: string;
  assembly: {
    profile: string;
    frameId: string;
    length: number;
    color: string;
    trim: string;
    body: BodyRing[];
    canopy: BodyRing[];
    fin: BodyRing[];
    tailplane: SurfaceRib[];
    propStation: number;
    propRadius: number;
    model: FighterModelSpec;
  };
}

export const fighterStationZ = (sheet: FighterSheet, station: number) =>
  (sheet.assembly.length / 2 - station) * fighterUnit;

export const fighterReviewRegistration = {
  centerlineX: 250,
  sideDatumY: 95,
  span: 460,
  pixelsPerUnit: 2,
  pairTolerance: 2,
} as const;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function frontEdges(rows: WingReading[], x: number) {
  const i = rows.findIndex(row => row[0] >= x);
  const b = rows[i < 0 ? rows.length - 1 : i];
  const a = rows[Math.max(0, i < 0 ? rows.length - 1 : i - 1)];
  const t = b[0] === a[0] ? 0 : (x - a[0]) / (b[0] - a[0]);
  return [mix(a[1] + a[3], b[1] + b[3], t) / 2, mix(a[2] + a[4], b[2] + b[4], t) / 2];
}

export function wingRibs(sheet: FighterSheet) {
  const result = sheet.readings.plan.map<SurfaceRib>(([x, lu, ll, ru, rl]) => {
    const [top, bottom] = frontEdges(sheet.readings.front, x);
    return [250 - x, (lu + ru) / 2, (ll + rl) / 2, top, bottom];
  }).reverse();
  const [, fore, aft, high, low] = result[0];
  result.unshift([0, fore - 1, aft + 3, high, low]);
  return result;
}

export function ribAt(rows: SurfaceRib[], x: number): SurfaceRib {
  const i = rows.findIndex(row => row[0] >= x);
  if (i < 0) return rows[rows.length - 1];
  const b = rows[i];
  const a = rows[Math.max(0, i - 1)];
  const t = a === b ? 0 : (x - a[0]) / (b[0] - a[0]);
  return [x, mix(a[1], b[1], t), mix(a[2], b[2], t), mix(a[3], b[3], t), mix(a[4], b[4], t)];
}
