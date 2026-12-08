import { fighterWingSilhouette } from "../shared/fighterSilhouette";
import { withCustomSilhouette, type AircraftGeometryProfile } from "../shared/geometry";
import { zero21Sheet } from "./sheet";

export const zero21Geometry: AircraftGeometryProfile = withCustomSilhouette({
  id: "zero21",
  layout: "conventional",
  fuselage: { construction: "tube", width: .48, cockpitZ: .11, sections: [] },
  wing: {
    rootZ: 0,
    chord: .37,
    tipChord: .16,
    sweep: .13,
    planform: "elliptical",
    profile: "straight",
    tierGap: 0,
    spanScale: 1,
  },
  tail: { kind: "single", z: -.34, span: .42, chord: .18 },
  engine: { style: "propeller", pusher: false },
  parts: {
    fighter: { sheet: zero21Sheet, muzzleStation: 86, muzzleY: (95 - 106) * .025, muzzleX: 85 * .025 },
  },
}, fighterWingSilhouette(zero21Sheet));
