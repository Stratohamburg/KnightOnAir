import type { AircraftAcceptanceRecord } from "../types";

export const generationGate = { preview: "open" as const, production: "open" as const };
export const h5Revision = { id: "dr1-h5-r3", status: "approved" as const, userDecision: "Approved the three wing layers, circular front section, forward wing group, tail surfaces and landing gear relationships.", date: "2026-12-04" };
export const meshAcceptance: AircraftAcceptanceRecord[] = [
  { view: "front", module: "three wing layers", reference: "accepted H5 front plate", measurement: "layer heights and span order match the sheet", tolerance: "recorded drawing-unit tolerance", result: "passed" },
  { view: "side", module: "fuselage and propeller", reference: "accepted H5 side plate", measurement: "wing group, cowling, propeller disk and tail stations match", tolerance: "recorded station tolerance", result: "passed" },
  { view: "plan", module: "wing bays and tailplane", reference: "accepted H5 plan plate", measurement: "roots, terminal bays, ailerons and elevators align", tolerance: "recorded outline tolerance", result: "passed" },
  { view: "section", module: "hull and rib", reference: "accepted section records", measurement: "circular cowling, hull bays and shared rib are represented", tolerance: "section-specific", result: "passed" },
];
