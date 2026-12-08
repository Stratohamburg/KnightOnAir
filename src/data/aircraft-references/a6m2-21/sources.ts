import type { AircraftSourcePanel } from "../types";

export const sourcePanels: Record<"front" | "side" | "plan", AircraftSourcePanel> = {
  plan: { view: "plan", asset: new URL("../../../assets/reference/a6m2-21/plan.png", import.meta.url).href, dimensions: [936, 1550], crop: [0, 352, 936, 1550], rotation: 90, orientation: "nose-up", origin: [600, 17], scale: 460 / 1184, datum: "centerline x=250", lineWidth: "0.5–1 source pixel", status: "registered" },
  side: { view: "side", asset: new URL("../../../assets/reference/a6m2-21/side.png", import.meta.url).href, dimensions: [936, 1550], crop: [0, 0, 936, 325], rotation: 0, orientation: "nose-left", origin: [17, 176], scale: 460 / 1184, datum: "shaft y=95", lineWidth: "0.5–1 source pixel", status: "registered" },
  front: { view: "front", asset: new URL("../../../assets/reference/a6m2-21/front.png", import.meta.url).href, dimensions: [1280, 1550], crop: [950, 345, 1280, 1550], rotation: -90, orientation: "nose-on", origin: [604, 181], scale: 460 / 1184, datum: "shaft y=95", lineWidth: "0.5–1 source pixel", status: "registered" },
};

export const sourceQualification = "A6M2 Model 21 with extended rounded wingtips, closed canopy and retracted main gear. The registered Kaboldy drawing supplies the projections. Manufacturer number 500 photographs corroborate the cowling, propeller, pitot and tail-hook details.";
