import type { AircraftAcceptanceRecord } from "../types";

export const generationGate = { preview: "open" as const, production: "open" as const };
export const h5Revision = { id: "spitfire-vb-h5-r4", status: "approved" as const, userDecision: "Approved the bilateral averaged wing contour while retaining the right radiator, left oil cooler and single left-wing pitot asymmetry.", date: "2026-12-04" };
export const meshAcceptance: AircraftAcceptanceRecord[] = [
  { view: "front", module: "main wing and coolers", reference: "spitfire-vb-mesh-overlay.png", measurement: "maximum outer-wing deviation 1.5 units, cooler openings retained", tolerance: "recorded front overlay tolerance", result: "passed" },
  { view: "side", module: "fuselage, canopy and tail", reference: "accepted H5 side plate", measurement: "body rings, canopy and fin follow measured stations", tolerance: "section-specific", result: "passed" },
  { view: "plan", module: "elliptical wing and cannon fairings", reference: "spitfire-vb-mesh-overlay.png", measurement: "maximum outer-wing deviation 1.0 unit", tolerance: "recorded plan overlay tolerance", result: "passed" },
  { view: "section", module: "aft fuselage", reference: "stations 250 and 300", measurement: "measured width and height extents preserved", tolerance: "section-specific", result: "passed" },
];
