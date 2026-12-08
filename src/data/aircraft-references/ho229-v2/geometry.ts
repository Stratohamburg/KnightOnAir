import { hoEngines, hoEngineMount, hoGear, hoUnit, hoX, hoZ } from "../../ho229V2Sheet";
import type { AircraftGeometryProfile } from "../shared/geometry";

export const ho229V2Geometry: AircraftGeometryProfile = {
  id: "ho229V2",
  layout: "flyingWing",
  fuselage: { construction: "integratedWing", width: 109 * hoUnit, cockpitZ: hoZ(342), sections: [] },
  wing: {
    rootZ: hoZ(469),
    chord: 312 / 523,
    tipChord: 0,
    sweep: 351 / 523,
    planform: "flyingWing",
    profile: "straight",
    tierGap: 0,
    spanScale: 1,
  },
  tail: { kind: "none", z: 0, span: 0, chord: 0 },
  engine: { style: "jet", pusher: false },
  parts: {
    nosePatch: {
      kind: "cannon", parentId: "center_body", z: hoZ(270),
      centerline: { lineId: "fuselage", station: hoZ(270), layer: "weapon" },
    },
    replacePart: {
      fromId: "tail",
      with: {
        id: "landing_gear", kind: "landingGear", role: "body", slot: "bottom", side: 0,
        parentId: "center_body", x: 0, y: hoGear[0].height * hoUnit, z: hoZ(hoGear[0].row),
        healthShare: .08, damageTransfer: 1, detachable: false,
      },
    },
    reparentWingParts: true,
    enginePlacements: hoEngines.map((engine, index) => {
      const x = hoX(engine.column), mount = hoEngineMount(engine), side = index === 0 ? -1 as const : 1 as const;
      return {
        x, y: mount.y, z: mount.z, side, slot: side < 0 ? "leftWing" as const : "rightWing" as const,
        parentId: "center_body", outletOffset: mount.outletOffset,
        centerline: { lineId: "fuselage", station: mount.z, layer: "engine", offset: { x, y: mount.y, z: 0 } },
        healthShare: .05, damageTransfer: .35, thrust: 1,
      };
    }),
    primaryMount: { count: 2, offset: { x: 0, y: .20, z: .34 }, barrelSpacing: .55 },
  },
  upgradeTailStation: hoZ(650),
};
