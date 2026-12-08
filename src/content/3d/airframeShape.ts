import type {
  AircraftGeometryProfile,
  GeometryPlanform,
  GeometryWingProfile,
  GeometryWingShape,
} from "../../data/aircraft-references/shared/geometry";

export type { AircraftGeometryProfile, GeometryPlanform, GeometryWingProfile };
export type WingShape = GeometryWingShape;

export function wingSection(shape: WingShape, from = 0, to = 1) {
  const chordAt = (t: number) => {
    const tipChord = shape.tipChord ?? shape.chord * .62;
    if (shape.planform === "elliptical") {
      return tipChord + (shape.chord - tipChord) * Math.sqrt(Math.max(0, 1 - t * t));
    }
    if (shape.planform === "flyingWing") {
      return tipChord + (shape.chord - tipChord) * (1 - Math.pow(t, 1.35));
    }
    if (shape.planform === "nearRectangular") {
      const terminalStart = .82;
      if (t <= terminalStart) return shape.chord;
      return shape.chord + (tipChord - shape.chord) * ((t - terminalStart) / (1 - terminalStart));
    }
    return shape.chord + (tipChord - shape.chord) * t;
  };
  const edge = (t: number, leading: boolean) => ({
    x: shape.rootX + shape.span * t,
    y: shape.y + profileLift(shape.profile, t),
    // Keep the trailing edge tied to the local chord. The previous version
    // used the root chord for the whole span, which made tapered and
    // elliptical wings grow a thick rectangular tip.
    z: shape.z + (leading ? chordAt(t) * .46 : -chordAt(t) * .54) - shape.sweep * t,
  });
  if (shape.planform === "elliptical") {
    const steps = 6;
    const leading = Array.from({ length: steps + 1 }, (_, index) =>
      edge(from + (to - from) * index / steps, true));
    const trailing = Array.from({ length: steps + 1 }, (_, index) =>
      edge(to - (to - from) * index / steps, false));
    return [...leading, ...trailing];
  }
  return [edge(from, true), edge(to, true), edge(to, false), edge(from, false)];
}

function profileLift(profile: WingShape["profile"], t: number) {
  if (profile === "up") return t * t * .7;
  if (profile === "down") return -t * t * .7;
  if (profile === "gull") return t < .42 ? t * .9 : .38 - (t - .42) * .35;
  if (profile === "inverted-gull") return t < .42 ? -t * .9 : -.38 + (t - .42) * .35;
  return 0;
}

export function mainWing(span: number, length: number, side: number): WingShape {
  return { rootX: side * .3, y: -.02, z: .12, span: (span / 2 - .3) * side, chord: length * .37, tipChord: length * .16, sweep: length * .13, planform: "tapered" };
}

export const WING_TIP_START = .78;

export const FUSELAGE_SECTIONS = [
  [-.5, .22, .2], [-.32, .75, .72], [-.1, 1, 1], [.15, .83, .92], [.34, .46, .55], [.5, .025, .05],
] as const;
