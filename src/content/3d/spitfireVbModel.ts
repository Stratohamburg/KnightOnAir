import { spitfireVbSheet } from "../../data/aircraft-references/spitfire-vb/sheet";
import { buildPistonFighter } from "./pistonFighterModel";
import type { AircraftModelContext } from "./aircraftModels";

export function buildSpitfireVbModel(context: AircraftModelContext) {
  buildPistonFighter(context, spitfireVbSheet);
}
