import { zero21Sheet } from "../../data/aircraft-references/a6m2-21/sheet";
import { buildPistonFighter } from "./pistonFighterModel";
import type { AircraftModelContext } from "./aircraftModels";

export function buildA6m2Model(context: AircraftModelContext) {
  buildPistonFighter(context, zero21Sheet);
}
