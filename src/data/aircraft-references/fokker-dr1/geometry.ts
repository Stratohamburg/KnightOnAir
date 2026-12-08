import { bayOutline, bodyRadius, baseLength, hull, sheetLength, sheetSpan, stationZ, unit, wingBays, wingOutline, wingSegments, wings } from "./sheet";
import { withCustomSilhouette, type AircraftGeometryProfile } from "../shared/geometry";

const customSilhouette = (part: Parameters<NonNullable<AircraftGeometryProfile["customSilhouette"]>>[0],
  context: Parameters<NonNullable<AircraftGeometryProfile["customSilhouette"]>>[1]) => {
  if (part.role !== "wing") return false;
  const segment = wingSegments.find((candidate) => candidate.id === part.id);
  if (segment) {
    const span = (segment.side < 0 ? context.sideWingspans?.left : context.sideWingspans?.right) ?? context.wingspan;
    const offset = segment.role === "tip" ? context.lineExtension(segment.lineId) : 0;
    part.silhouette = [bayOutline(wingOutline(segment.wing), segment.start, segment.end)
      .map(([x, s]) => ({ x: segment.side * (x * span / sheetSpan + offset), y: segment.wing.height * unit, z: stationZ(s) }))];
    return true;
  }
  const mount = part.centerline;
  if (mount?.segmentRole !== "insert" || !mount.segmentLength) return false;
  const terminal = wingSegments.find((candidate) => candidate.lineId === mount.lineId && candidate.role === "tip");
  if (!terminal) return false;
  const side = terminal.side;
  const half = mount.segmentLength / 2;
  const { height, leading, trailing } = terminal.wing;
  part.silhouette = [[[-half, leading], [half, leading], [half, trailing], [-half, trailing]]
    .map(([x, s]) => ({ x: part.x + side * x, y: height * unit, z: stationZ(s) }))];
  return true;
};

const sections = hull.map(({ s, w, deck, belly }) =>
  [stationZ(s) / baseLength, w / bodyRadius, (deck - belly) / (2 * bodyRadius)] as const);

const wingSegmentData = wingSegments.map((segment) => {
  const share = (segment.end - segment.start) / (segment.wing.span / 2) / 3;
  return {
    id: segment.id,
    parentId: segment.parentId,
    side: segment.side,
    slot: segment.side < 0 ? "leftWing" as const : "rightWing" as const,
    role: segment.role,
    lineId: segment.lineId,
    healthShare: .12 * share,
    weight: 10 * share,
    lift: share,
    detachable: segment.role === "tip",
  };
});

export const fokkerDr1Geometry: AircraftGeometryProfile = withCustomSilhouette({
  id: "fokkerDr1",
  layout: "conventional",
  fuselage: { construction: "tube", width: bodyRadius * unit, cockpitZ: stationZ(97), sections },
  wing: {
    rootZ: stationZ((wings[0].leading + wings[0].trailing) / 2),
    chord: (wings[0].trailing - wings[0].leading) / sheetLength,
    tipChord: (wings[0].trailing - wings[0].leading) / sheetLength,
    sweep: 0,
    planform: "nearRectangular",
    profile: "straight",
    tierGap: bodyRadius * 2 * unit,
    spanScale: wings[0].span / sheetSpan,
    layers: wings.map((wing) => ({
      y: wing.height * unit,
      z: stationZ((wing.leading + wing.trailing) / 2),
      rootOffset: 0,
      spanScale: wing.span / sheetSpan,
      chord: (wing.trailing - wing.leading) / sheetLength,
      sweep: 0,
      planform: "nearRectangular" as const,
      profile: "straight" as const,
      bays: wingBays(wing).map(({ role, start, end }) => ({ role, start, end })),
    })),
  },
  tail: { kind: "single", z: stationZ(175) / baseLength, span: 116 / sheetSpan, chord: 69 / sheetLength },
  engine: { style: "propeller", pusher: false },
  parts: {
    wingSegments: wingSegmentData,
    landingGear: {
      id: "landing_gear", kind: "landingGear", role: "body", slot: "bottom", side: 0,
      x: 0, y: -55 * unit, z: stationZ(42), healthShare: .04, damageTransfer: .4,
      detachable: false, radius: .56, weight: 2,
    },
    enginePlacements: [{
      x: 0, y: 0, z: stationZ(12), side: 0, slot: "nose", parentId: "center_body",
      centerline: { lineId: "fuselage", layer: "engine", station: stationZ(12), offset: { x: 0, y: 0, z: 0 }, axis: "tractor" },
      engineInstallation: "tractor", healthShare: .1, damageTransfer: .35, thrust: 1,
    }],
    primaryMount: { offset: { x: 0, y: .2, z: .9 }, barrelSpacing: .2 },
  },
  upgradeMounts: {
    radiator: { x: 0, y: -.12, z: stationZ(68) },
    cooling_loop: { x: 0, y: .34, z: stationZ(150) },
    ammo: { x: 0, y: .43, z: stationZ(76) },
    heavy_armor: { x: 0, y: .05, z: stationZ(104) },
    bomb_bay: { x: 0, y: -.46, z: stationZ(102) },
  },
}, customSilhouette);
