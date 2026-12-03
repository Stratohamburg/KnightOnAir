export const fighterUnit = .025;
export const fighterSpan = 460 * fighterUnit;

export const fighterStationZ = (sheet: FighterSheet, station: number) =>
  (sheet.assembly.length / 2 - station) * fighterUnit;

export type BodyRing = [station: number, halfWidth: number, deck: number, belly: number];
export type SurfaceRib = [span: number, fore: number, aft: number, upper: number, lower: number];
export type FighterView = "front" | "side" | "plan";
export type WingReading = [sheetX: number, leftUpper: number, leftLower: number, rightUpper: number, rightLower: number];
type SheetPoint = [x: number, y: number];
export type FighterModule = "机身" | "主翼" | "发动机罩" | "桨毂" | "三叶桨" | "风挡" | "滑动舱盖" | "后窗"
  | "平尾" | "升降舵" | "垂尾" | "方向舵" | "副翼" | "襟翼" | "折叠翼尖" | "右翼散热器" | "左翼油冷器"
  | "左翼空速管" | "翼内炮整流罩" | "尾轮" | "尾钩";
type Marker = [part: FighterModule, x: number, y: number, labelX: number, labelY: number, label?: string];

export interface FighterSheet {
  title: string;
  asset: string;
  pose: string;
  sizes: Record<FighterView, [number, number]>;
  readings: Record<"front" | "plan", WingReading[]>;
  // Visible fairing contour from the inboard end of the upper/leading edge
  // around the fuselage join to the lower/trailing edge, in image coordinates.
  wingRoot: Record<"front" | "plan", { imageLeft: SheetPoint[]; imageRight: SheetPoint[] }>;
  outlines: Record<FighterView, Partial<Record<FighterModule, string>>>;
  markers: Record<FighterView, Marker[]>;
  source: string;
  frontSource: string;
  credit: string;
  // Source coordinates on the registered plan and side panels, in plate units.
  aftSections: { station: number; left: number; right: number; deck: number; belly: number }[];
  wingSectionSource: string;
  asymmetryViews: ("front" | "top")[];
  acceptedAsymmetry: string;
  review: string;
  sectionDecision: string;
  assembly: {
    profile: "spitfireVb" | "zero21";
    frameId: string;
    length: number;
    color: string;
    trim: string;
    // Station from nose, half width, deck and belly (side-view pixel ordinates).
    body: BodyRing[];
    canopy: BodyRing[];
    fin: BodyRing[];
    // Lateral distance, fore/aft plan ordinates and upper/lower front ordinates.
    tailplane: SurfaceRib[];
    propStation: number;
    propRadius: number;
  };
}

// Both sides were read separately from the registered drawings. The first
// column is the sampling line on the image left; its reflection is 500 - x.
// In front view the aircraft's port side is on the viewer's right.
export const spitfireVbSheet: FighterSheet = {
  title: "喷火 Mk Vb", asset: "spitfire-vb",
  pose: "标准椭圆翼尖 · 舱盖闭合 · 主轮收起，正视虚线另示放下位置",
  sizes: { front: [500, 187], side: [442, 157], plan: [500, 419] },
  wingRoot: {
    front: {
      imageLeft: [[228,117],[234,117],[236,122],[240,127],[243,129.8],[235,130],[228,130]],
      imageRight: [[272,116.8],[266,117],[264,122],[260,127],[257,129.8],[265,130],[272,130]],
    },
    plan: {
      imageLeft: [[227,93.2],[232,93.2],[230.5,118],[230.5,155],[231,185],[232,199],[233,221],[230,213],[226.5,206],[223,202.5]],
      imageRight: [[273,93.2],[268,93.2],[269.5,118],[269.5,155],[269,185],[268,199],[267,221],[270,213],[273.5,206],[277,202.5]],
    },
  },
  readings: {
    plan: [
      [20,133.8,133.8,133.2,133.2], [21,129,138.5,130,137.2], [23,126.8,142.5,127,142],
      [27,123,147.2,123.2,147], [38,116.8,156.8,116.8,156.8], [56,110.2,168.2,110.2,167.8],
      [76,105.8,177.2,105.8,177.2], [104,101.2,186,101.2,185.8], [126,98.8,191.2,98.8,191],
      [148,96.8,194.8,96.8,194.8], [176,95,197.5,95,197.5], [207,93.8,199,93.8,199],
      [221,93.2,200.8,93.2,200.8],
    ],
    front: [
      [20,106,106,103,103], [38,105.8,108.8,103.2,106.2], [56,106.2,111.2,103.8,108.8],
      [76,106.8,113.8,105.2,111.8], [104,108.2,117.2,107.2,115.5], [126,109.8,120,109,118.5],
      [148,111.2,122.8,110.8,121.5], [176,113.8,125.8,113.2,125.2], [207,116.2,129.5,116,129],
      [221,117.2,130.2,116.8,129.8],
    ],
  },
  outlines: {
    front: {
      "垂尾": "M248 66L249.5 39L251 66Z",
      "平尾": "M236 82Q188 82 185 85Q185 87 235 88Z M264 82Q312 82 314 85Q311 87 265 88Z",
      "风挡": "M234 84Q242 75 242 71Q249 57 256 71L262 82Z",
      "发动机罩": "M233 88Q230 105 235 119Q249 136 265 118Q270 103 266 88Q251 72 233 88Z",
      "桨毂": "M250 82C233 82 232 105 244 108Q250 111 256 108C268 102 266 82 250 82Z",
      "右翼散热器": "M198 129L198 137Q198 139 201 139L224 140Q227 139 227 131Z",
      "左翼油冷器": "M285 130Q282 138 290 138Q297 138 295 129Z",
      "左翼空速管": "M433 111L434 121",
    },
    side: {
      "机身": "M130 79L162 79L184 73L211 71Q264 73 341 80L353 79L412 94Q413 106 397 111L276 126L205 133L145 134L130 133Z",
      "发动机罩": "M50 81L130 79V133Q88 132 51 109Z",
      "桨毂": "M24 95Q29 86 50 81L51 109Q32 104 24 95Z",
      "垂尾": "M348 80Q361 80 368 63Q376 41 391 43L388 50V110L347 114Z",
      "方向舵": "M391 43Q409 44 412 86L413 94Q413 106 397 111L388 110V50Z",
      "风挡": "M162 79L180 67L185 84Z",
      "滑动舱盖": "M180 68L184 69Q197 65 208 71L208 83L185 84Z",
      "后窗": "M208 71L225 72L225 81L208 81Z",
      "主翼": "M102 123Q105 110 123 108L172 108Q197 110 208 132L145 134Q116 132 102 123Z",
      "右翼散热器": "M147 132L148 141Q148 146 172 143Q192 141 194 132Z",
    },
    plan: {
      "平尾": "M242 342Q210 342 191 359Q183 368 184 375H246Z M258 342Q290 342 309 359Q317 368 316 375H254Z",
      "升降舵": "M184 375Q184 394 238 394L246 375Z M316 375Q316 394 262 394L254 375Z",
      "机身": "M231 122Q229 163 232 204L241 340Q245 357 248 402L252 402Q255 357 259 340L268 204Q271 163 269 122Z",
      "发动机罩": "M234 42L234 93L231 122H269L266 93L266 42Z",
      "桨毂": "M250 14Q239 21 234 42H266Q261 21 250 14Z",
      "风挡": "M239 160Q250 147 261 160L263 177H237Z",
      "滑动舱盖": "M237 177H263L262 200H238Z",
      "后窗": "M238 200H262L258 216H242Z",
      "副翼": "M48 159L136 176L136 193Q86 183 48 163Z M452 159L364 176L364 193Q414 183 452 163Z",
      "翼内炮整流罩": "M162 97L165 63L166 63L168 97Z M332 97L334 63L335 63L338 97Z",
    },
  },
  markers: {
    front: [["桨毂",250,95,261,56],["右翼散热器",212,139,135,162],["左翼油冷器",290,137,316,157],["左翼空速管",434,121,449,145]],
    side: [["桨毂",26,95,15,68],["发动机罩",89,80,58,58],["风挡",178,72,159,47],["滑动舱盖",196,67,197,45],["方向舵",403,78,395,19]],
    plan: [["主翼",107,101,91,74],["翼内炮整流罩",165,64,120,43],["副翼",105,179,80,210],["主翼",219,199,190,230,"翼根"],["平尾",198,355,160,332],["升降舵",213,389,174,409]],
  },
  source: "https://commons.wikimedia.org/wiki/File:Supermarine_Spitfire_Mk_Vb_3-view.svg",
  frontSource: "http://www.airwar.ru/image/idop/fww2/spit5/spit5-3.gif",
  credit: "侧、俯视取自 Marek Cel 的 Mk Vb 图（CC0）。正视取自 Airwar 的 Spitfire VB 图页。",
  aftSections: [
    { station: 250, left: 235.25, right: 264.5, deck: 74.2, belly: 125.8 },
    { station: 300, left: 239.25, right: 260.25, deck: 78.8, belly: 119.2 },
  ],
  wingSectionSource: "Supermarine 349 Spitfire VB 条目给出翼根 NACA 2213、翼尖 NACA 2209.4。",
  asymmetryViews: ["front"],
  acceptedAsymmetry: "右翼保留矩形冷却液散热器，左翼保留圆口滑油冷却器及单根空速管。",
  review: "迎头看，图左的右机翼是宽约 29 图板单位的矩形冷却液散热器，图右的左机翼是宽约 11 单位的圆口滑油冷却器。左翼另有单侧空速管。原稿的两端翼尖还有约 3 单位高差，模型采用两侧平均翼线，原读数可叠合对照。",
  sectionDecision: "后机身椭圆截面通过实测宽高，正视主翼取双侧均值，机罩按可见外缘收合。",
  assembly: {
    profile: "spitfireVb", frameId: "falcon_13", length: 390, color: "#67775e", trim: "#b8c4bb",
    body: [[0,0,95,95],[4,5,90,100],[12,10.5,85,105],[26,16,81,109],
      [40,16,81,119],[76,16.5,80,130],[108,19,79.5,133],[138,20,79,134],
      [161,20,80,133],[185,18.5,81,132],[202,17.5,73,130],
      [324,8,80,116],[346,5,82,113],[365,3,85,110],[381,1.9,88,104],[390,.4,92,95]],
    canopy: [[138,.6,79,80],[148,7,73,83],[157,11,67,85],[162,11.5,69,85],
      [173,12.4,67.5,85],[181,12,68,85],[185,11.8,71,85],[200,9.5,72,82],[203,7.5,73,81]],
    fin: [[322,2,81,99],[333,3,77,108],[343,3.4,63,112],[353,3.3,49,113],
      [362,3,43.8,112],[369,2.8,42.8,111],[376,2.5,45,109],[382,2.1,53,105],[387,1.6,70,100],[390,.4,93,95]],
    tailplane: [[0,342,379,83,89],[10,342,391,82,88],[18,343,393,82,88],
      [30,345,393,82.4,87.7],[46,350,391,82.8,87.4],[57,356,387,83.2,87],
      [64,365,381,83.8,86.4],[66,371,375,84.8,85.5]],
    propStation: 23, propRadius: 58,
  },
};

export const zero21Sheet: FighterSheet = {
  title: "零式 A6M2 二一型", asset: "a6m2-21",
  pose: "圆翼尖展开 · 舱盖闭合 · 主轮收起，侧图另示尾钩放下",
  sizes: { front: [500, 158], side: [422, 165], plan: [500, 382] },
  wingRoot: {
    front: {
      imageLeft: [[226,101],[229,99.3],[231,106],[235,112],[240,115.8],[244,117.2],[233,115.8],[226,115]],
      imageRight: [[274,100.8],[271,99.3],[269,106],[265,112],[260,115.8],[256,117.2],[267,115.8],[274,115]],
    },
    plan: {
      imageLeft: [[228.5,80.5],[230,108],[230.5,141],[231.5,174],[232,189],[229.5,184],[227,180],[225,178.6]],
      imageRight: [[271.5,80.5],[270,108],[269.5,141],[268.5,174],[268,189],[270.5,184],[273,180],[275.5,178.6]],
    },
  },
  readings: {
    plan: [
      [20,119.5,119.5,119.5,119.5], [21,112.8,126.2,113,125.5], [23,108.5,130.2,108.5,130],
      [25,105.5,133,105.5,133], [38,97,142.5,97,142.5], [56,93,148.2,93,148.2],
      [76,91.5,152,91.5,152], [104,89.5,156.8,89.5,156.8], [126,88,160.8,88,160.8],
      [148,86.2,164.8,86.2,164.8], [176,84.5,169.8,84.5,169.8], [207,82,175.2,82,175.2],
      [221,81,177.8,81,177.8],
    ],
    front: [
      [20,89.8,89.8,89.8,89.8], [21,88.8,90.2,89,90.2], [38,88,92.8,88,92.8],
      [56,89.5,95,89.5,95], [76,90.8,97.2,90.8,97], [104,92.5,100.5,92.5,100.5],
      [126,94,103.2,94,103.2], [148,95.5,106,95.5,106], [176,97.5,109.2,97.5,109.2],
      [186,98,110.5,98,110.5], [207,99.5,113,99.5,113], [221,100.5,114.5,100.5,114.5],
    ],
  },
  outlines: {
    front: {
      "垂尾": "M248 56L250 29L252 56Z",
      "平尾": "M226 85Q167 84 160 87Q162 90 227 90Z M274 85Q333 84 340 87Q338 90 273 90Z",
      "风挡": "M235 76Q239 57 250 57Q262 58 265 76Z",
      "发动机罩": "M250 75Q273 75 273 96Q272 116 250 117Q228 116 227 96Q227 76 250 75Z",
      "三叶桨": "M241 89Q224 77 203 66Q199 64 201 69Q218 84 239 95Z M259 88Q274 76 295 65Q301 62 298 69Q280 86 261 95Z M247 105Q244 126 248 150Q252 155 253 144L253 105Z",
      "桨毂": "M250 85A10 10 0 1 0 250.1 85Z",
    },
    side: {
      "机身": "M80 72L105 69L122 65L197 69L286 78L365 81L375 97Q369 99 355 100L329 107L287 111L206 117Q165 118 110 118L80 123Z",
      "发动机罩": "M42 85Q43 72 52 72L80 72V123L77 124L74 120L52 120Q42 118 42 104Z",
      "桨毂": "M24 95Q26 87 38 85L42 85V104L36 104Q26 103 24 95Z",
      "风挡": "M105 69L126 56V74H122Z",
      "滑动舱盖": "M126 56L151 56V74H126Z",
      "后窗": "M151 56Q176 59 201 70L198 75L151 74Z M175 62L175 74",
      "垂尾": "M286 78Q293 77 302 65L324 37Q331 27 341 32L338 35V84L286 92Z",
      "方向舵": "M341 32Q353 34 356 54L365 81Q367 91 375 97L338 102V35Z",
      "主翼": "M95 114Q101 90 123 89L152 89Q173 92 192 114L109 118Z",
      "尾钩": "M302 109L324 125L325 124L322 108",
      "尾轮": "M352 108A3 3 0 1 0 358 108A3 3 0 1 0 352 108Z",
    },
    plan: {
      "平尾": "M237 274L171 298Q158 303 160 315H238Z M263 274L329 298Q342 303 340 315H262Z",
      "升降舵": "M160 315Q162 322 179 323L242 330L238 315Z M340 315Q338 322 321 323L258 330L262 315Z",
      "机身": "M228 70V81L225 150L226 178L232 203L237 274L245 330L249 363H251L255 330L263 274L268 203L274 178L275 150L272 81V70Z",
      "发动机罩": "M233 34Q228 35 228 43V70H272V43Q272 35 267 34Z",
      "桨毂": "M250 14Q241 16 241 34H259Q259 16 250 14Z",
      "风挡": "M250 98Q240 98 237 106V115H263V106Q260 98 250 98Z",
      "滑动舱盖": "M237 115H263V144H237Z",
      "后窗": "M237 144H263V175Q263 194 250 197Q237 194 237 175Z M237 159L263 159",
      "折叠翼尖": "M46 95Q20 99 20 119.5Q20 137 46 146Z M454 95Q480 99 480 119.5Q480 137 454 146Z",
      "副翼": "M40 130L150 142V165L56 148Q46 145 40 142Z M460 130L350 142V165L444 148Q454 145 460 142Z",
      "襟翼": "M150 151L225 157V178L150 165Z M350 151L275 157V178L350 165Z",
      "左翼空速管": "M64 92L64 70",
    },
  },
  markers: {
    front: [["桨毂",250,95,205,59],["三叶桨",279,76,309,48],["发动机罩",271,100,303,131],["垂尾",250,38,270,24]],
    side: [["桨毂",25,95,12,65],["发动机罩",52,72,46,49],["风挡",120,64,103,39],["滑动舱盖",147,57,139,37],["尾钩",324,124,302,149],["尾轮",355,111,367,135]],
    plan: [["左翼空速管",64,70,49,46],["折叠翼尖",46,104,27,79],["副翼",107,152,88,182],["襟翼",188,169,175,198],["主翼",225,178,212,217,"翼根"],["平尾",179,299,156,274],["升降舵",193,322,176,346]],
  },
  source: "https://commons.wikimedia.org/wiki/File:Mitsubishi_A6M_Zero_drawing.svg",
  frontSource: "https://commons.wikimedia.org/wiki/File:Mitsubishi_A6M_Zero_drawing.svg",
  credit: "三视裁图改编自 Kaboldy 的 Mitsubishi A6M2 Zero，按 CC BY-SA 3.0 提供。二一型外部构型另对照制造号 500 的实机照片。",
  aftSections: [
    { station: 210, left: 233, right: 266.75, deck: 73, belly: 114.8 },
    { station: 240, left: 235.25, right: 264.75, deck: 75.2, belly: 112.8 },
  ],
  wingSectionSource: "Mitsubishi A6M Reisen 系列条目给出修形 MAC118，根、尖厚度比分别为 14.3% 与 9.4%。模型在展开折缝处沿相邻翼肋连续过渡。",
  asymmetryViews: ["top"],
  acceptedAsymmetry: "空速管只装在左外翼，按俯视实测位置向前伸出。",
  review: "俯视图左翼空速管位于距中心线约 186 单位处，突出前缘约 23 单位。右翼同位置保持光顺。图中两侧圆翼尖都有折叠分界。",
  sectionDecision: "后机身按实测宽高作椭圆过渡，展开翼面连续通过折叠缝，机罩按可见外缘收合。",
  assembly: {
    profile: "zero21", frameId: "dragonfly_06", length: 351, color: "#b7bbaa", trim: "#384343",
    body: [[0,0,95,95],[3,5,90,100],[10,9,86,104],[16,9.2,85,105],
      [18,17,78,112],[22,20.8,73,118],[28,22,71.8,120],[49,22.2,72,120],
      [56,21.8,72,123],[77,21,70,119],[94,21.7,70,118],[130,21,71,118],
      [154,20,74,117],[178,18.8,71,116],[260,12,77,111],[288,10,79,109],
      [313,6.8,82,105],[337,3.6,91,100],[351,.5,96,98]],
    canopy: [[81,.5,69,71],[89,7.2,64,74],[101,12,56.5,75],[111,13,55.8,75],
      [128,13,56,75],[147,13,60,75],[151,13,61.5,75],[168,11,66,75],[178,4,71,75]],
    fin: [[262,2,78,94],[271,3,74,101],[282,3.4,59,104],[297,3.5,41,104],
      [307,3.3,32,104],[314,3,31.4,104],[322,2.8,35,103],[328,2.5,45,103],
      [335,2,66,102],[342,1.4,83,99],[351,.5,96,98]],
    tailplane: [[0,273,334,84.5,91],[13,274,330,84.5,91],[38,283,326.5,85,90.5],
      [62,291,324,85.5,90],[77,296,322.5,86,89.6],[85,300,320,86.5,89.2],[90,307,315,87,89],[90.6,311,312,87.5,88.5]],
    propStation: 15, propRadius: 55,
  },
};
export const fighterReviewRegistration = {
  centerlineX: 250,
  sideDatumY: 95,
  span: 460,
  pixelsPerUnit: 2,
  pairTolerance: 2,
} as const;


const mix = (a: number, b: number, t: number) => a + (b-a)*t;
function frontEdges(rows: WingReading[], x: number) {
  const i = rows.findIndex(row => row[0] >= x);
  const b = rows[i < 0 ? rows.length - 1 : i];
  const a = rows[Math.max(0, i < 0 ? rows.length - 1 : i - 1)];
  const t = b[0] === a[0] ? 0 : (x - a[0]) / (b[0] - a[0]);
  return [mix(a[1]+a[3], b[1]+b[3],t)/2, mix(a[2]+a[4], b[2]+b[4],t)/2];
}

export function wingRibs(sheet: FighterSheet) {
  const result = sheet.readings.plan.map<SurfaceRib>(([x,lu,ll,ru,rl]) => {
    const [top, bottom] = frontEdges(sheet.readings.front, x);
    return [250-x,(lu+ru)/2,(ll+rl)/2,top,bottom];
  }).reverse();
  const [,fore,aft,high,low] = result[0];
  result.unshift([0,fore-1,aft+3,high,low]);
  return result;
}

export function ribAt(rows: SurfaceRib[], x: number): SurfaceRib {
  const i = rows.findIndex(row => row[0] >= x);
  if (i < 0) return rows[rows.length-1];
  const b = rows[i];
  const a = rows[Math.max(0,i-1)];
  const t = a === b ? 0 : (x-a[0])/(b[0]-a[0]);
  return [x,mix(a[1],b[1],t),mix(a[2],b[2],t),mix(a[3],b[3],t),mix(a[4],b[4],t)];
}

