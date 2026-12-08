import { pioneerWings } from "../data/pioneerWingStations";
import { fighterStationZ, fighterUnit, ribAt, wingRibs, type SurfaceRib } from "../data/aircraft-references/shared/fighterSheet";
import { spitfireVbSheet } from "../data/aircraft-references/spitfire-vb/sheet";
import { zero21Sheet } from "../data/aircraft-references/a6m2-21/sheet";
import type { Part } from "./types";

// Coordinates in aircraft metres: positive half-span, fore/aft z, upper/lower y.
export interface WingRefitProfile { ribs: SurfaceRib[]; seam: number; width: number; axis: "span" | "leading"; upper?: SurfaceRib[]; coupled?: boolean }
const profiles = new Map<string, WingRefitProfile>();
for (const [id, wing] of Object.entries(pioneerWings)) {
  if (!wing) continue;
  const convert = (ribs: typeof wing.ribs, offset: number): SurfaceRib[] =>
    ribs.map(([x, f, b, h]) => [x, f, b, h + offset, h + offset]);
  const upper = wing.upper ?? (wing.upperOffset !== undefined ? wing.ribs : undefined);
  profiles.set(id, { ...wing, ribs: convert(wing.ribs, wing.offsetY),
    upper: upper && convert(upper, wing.upperOffset ?? 0) });
}
// Zero's folding hinge and the Spitfire's outboard aileron termination.
for (const [sheet, seam, pitch] of [[zero21Sheet,204,26],[spitfireVbSheet,202,32]] as const) {
  profiles.set(sheet.assembly.frameId, { axis: "span", seam: seam*fighterUnit, width: pitch*fighterUnit,
    ribs: wingRibs(sheet).map(([x,f,b,h,l]) => [x*fighterUnit,fighterStationZ(sheet,f-14),
      fighterStationZ(sheet,b-14),(95-h)*fighterUnit,(95-l)*fighterUnit]) });
}
export const wingRefitProfile = (id: string) => profiles.get(id);
export const installedWingBays = (parts: readonly Part[], side: number) => parts.filter(p =>
  p.side === side && p.role === "wing" && p.centerline?.segmentRole === "insert" && p.centerline.insertion === "tip-before");

export function placedWing(profile: WingRefitProfile, bays: Part[]) {
  const {ribs,seam} = profile;
  const join = ribAt(ribs,seam);
  const inner = ribs.filter(r => r[0] < seam - 1e-7).at(-1)!;
  const span = seam-inner[0];
  const sweep = profile.axis === "span" ? 0 : (join[1]-inner[1])/span;
  const rise = (join[3]-inner[3])/span;
  const extension = bays.reduce((sum,p) => sum+p.centerline!.segmentLength!,0);
  const displacement = (x: number) => extension*Math.max(0,Math.min(1,(x-inner[0])/span));
  // Stretch the measured panel along its configured structural line. Its narrowing chord,
  // section thickness and terminal contour remain bounded even at ten copies.
  const shift = (r: SurfaceRib): SurfaceRib => {
    const dx = displacement(r[0]);
    return [r[0]+dx,r[1]+dx*sweep,r[2]+dx*sweep,r[3]+dx*rise,r[4]+dx*rise];
  };
  const rows = [...ribs.filter(r=>r[0]<seam),join,...ribs.filter(r=>r[0]>seam)].map(shift);
  const inboard = [...rows.filter(r=>r[0]<seam),ribAt(rows,seam)];
  const outboard = rows.filter(r=>r[0]>=join[0]+extension);
  let start = seam;
  const panels = bays.map(part => {
    const end = start + part.centerline!.segmentLength!;
    const section = [ribAt(rows,start),ribAt(rows,end)];
    start = end;
    return {part,section};
  });
  return {inboard,outboard,panels,shift,displacement,sweep,rise};
}

export function applyWingRefit(parts: Part[], frameId: string) {
  const profile = profiles.get(frameId);
  if (!profile) return;
  for (const side of [-1,1]) {
    const bays = installedWingBays(parts,side);
    if (!bays.length) continue;
    const layout = placedWing(profile,bays);
    const outline = (rows: SurfaceRib[]) => rows.slice(1).map((r,i) => {
      const point = (v: SurfaceRib, edge: 1|2) => ({x: side*v[0],y:(v[3]+v[4])/2,z:v[edge]});
      return [point(rows[i],1),point(r,1),point(r,2),point(rows[i],2)];
    });
    const main = parts.find(p=>p.id===(side<0?"left_wing":"right_wing"))!;
    const otherLayers = profile.upper && !profile.coupled ? outline(profile.upper) : [];
    main.silhouette = [...outline(layout.inboard),...outline(layout.outboard),...otherLayers];
    const upperOffset = profile.coupled ? profile.upper![0][3]-profile.ribs[0][3] : 0;
    const above = (r: SurfaceRib): SurfaceRib => [r[0],r[1],r[2],r[3]+upperOffset,r[4]+upperOffset];
    if (upperOffset) main.silhouette.push(...outline(layout.inboard.map(above)),...outline(layout.outboard.map(above)));
    for (const {part,section} of layout.panels) {
      const mid = ribAt(section,(section[0][0]+section[1][0])/2);
      Object.assign(part,{x:side*mid[0],y:(mid[3]+mid[4])/2,z:(mid[1]+mid[2])/2});
      part.silhouette = outline(section);
      if (upperOffset) part.silhouette.push(...outline(section.map(above)));
    }
  }
}
