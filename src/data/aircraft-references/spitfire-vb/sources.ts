import type { AircraftSourcePanel } from "../types";

export const sourcePanels: Record<"front" | "side" | "plan", AircraftSourcePanel> = {
  plan: { view: "plan", asset: new URL("../../../assets/reference/spitfire-vb/plan.png", import.meta.url).href, dimensions: [1920, 2915], crop: [0, 735, 1920, 2915], rotation: 90, orientation: "nose-up", origin: [1118.5, 127], scale: 460 / 1961, datum: "centerline x=250", lineWidth: "0.5–1 source pixel", status: "registered" },
  side: { view: "side", asset: new URL("../../../assets/reference/spitfire-vb/side.png", import.meta.url).href, dimensions: [1920, 2915], crop: [0, 0, 1920, 640], rotation: 0, orientation: "nose-left", origin: [127, 361], scale: 460 / 1961, datum: "shaft y=95", lineWidth: "0.5–1 source pixel", status: "registered" },
  front: { view: "front", asset: new URL("../../../assets/reference/spitfire-vb/front.png", import.meta.url).href, dimensions: [1200, 1941], crop: [0, 0, 1200, 405], rotation: 0, orientation: "nose-on", origin: [601, 176], scale: 460 / 1174, datum: "shaft y=95", lineWidth: "0.5–1 source pixel", status: "registered" },
};

export const sourceQualification = "Mk Vb B-wing configuration with closed canopy, retracted main gear, and separate Airwar front panel. Side and plan use the registered Marek Cel drawing. BM597 supplies the volume and asymmetric cooling details.";
