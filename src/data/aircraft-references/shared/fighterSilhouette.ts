import { fighterStationZ, fighterUnit, type FighterSheet } from "./fighterSheet";
import type { GeometrySilhouetteBuilder } from "./geometry";

export function fighterWingSilhouette(sheet: FighterSheet): GeometrySilhouetteBuilder {
  return (part) => {
    if (!/^((left|right)_wing)(_tip)?$/.test(part.id)) return false;
    const side = part.side ?? 1;
    const ribs = sheet.readings.plan.map(([sheetX, leftFore, leftAft, rightFore, rightAft]) => ({
      x: side * (250 - sheetX) * fighterUnit,
      fore: fighterStationZ(sheet, (leftFore + rightFore) / 2 - 14),
      aft: fighterStationZ(sheet, (leftAft + rightAft) / 2 - 14),
    }));
    const root = { ...ribs.at(-1)!, x: 0 };
    ribs.push(root);
    part.silhouette = [[
      ...ribs.map(({ x, fore }) => ({ x, y: part.y ?? 0, z: fore })),
      ...ribs.reverse().map(({ x, aft }) => ({ x, y: part.y ?? 0, z: aft })),
    ]];
    return true;
  };
}
