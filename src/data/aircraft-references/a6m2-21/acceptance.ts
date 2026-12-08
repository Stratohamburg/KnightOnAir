import type { AircraftAcceptanceRecord } from "../types";

export const generationGate = { preview: "open" as const, production: "open" as const };
export const h5Revision = { id: "a6m2-21-h5-r3", status: "approved" as const, userDecision: "Approved the extended rounded tips, explicit folding seams, single left-wing pitot and depicted tail-hook state.", date: "2026-12-04" };
export const meshAcceptance: AircraftAcceptanceRecord[] = [
  { view: "front", module: "main wing and engine cowling", reference: "a6m2-21-mesh-overlay.png", measurement: "maximum outer-wing deviation 0.5 unit", tolerance: "recorded front overlay tolerance", result: "passed" },
  { view: "side", module: "fuselage, canopy and tail hook", reference: "accepted H5 side plate", measurement: "long body, cockpit, fin and hook endpoint follow the sheet", tolerance: "section-specific", result: "passed" },
  { view: "plan", module: "folding tips and pitot", reference: "a6m2-21-mesh-overlay.png", measurement: "maximum outer-wing deviation about 1.12 units", tolerance: "recorded plan overlay tolerance", result: "passed" },
  { view: "section", module: "aft fuselage", reference: "stations 210 and 240", measurement: "measured width and height extents preserved", tolerance: "section-specific", result: "passed" },
];
