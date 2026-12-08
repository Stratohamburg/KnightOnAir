import type { AircraftSourcePanel } from "../types";

export const sourcePanels: Record<"front" | "side" | "plan", AircraftSourcePanel> = {
  front: { view: "front", asset: "https://upload.wikimedia.org/wikipedia/commons/5/54/Fokker_Dr.I_dwg.jpg", dimensions: [1204, 895], crop: [0, 0, 1204, 895], rotation: 0, orientation: "nose-on", origin: [0, 0], scale: 1, datum: "fokkerReviewViews.front.datum", lineWidth: "source drawing", status: "registered" },
  side: { view: "side", asset: "https://upload.wikimedia.org/wikipedia/commons/5/54/Fokker_Dr.I_dwg.jpg", dimensions: [1204, 895], crop: [0, 0, 1204, 895], rotation: 0, orientation: "nose-left", origin: [0, 0], scale: 1, datum: "fokkerReviewViews.side.datum", lineWidth: "source drawing", status: "registered" },
  plan: { view: "plan", asset: "https://upload.wikimedia.org/wikipedia/commons/5/54/Fokker_Dr.I_dwg.jpg", dimensions: [1204, 895], crop: [0, 0, 1204, 895], rotation: 0, orientation: "nose-up", origin: [0, 0], scale: 1, datum: "fokkerReviewViews.top.datum", lineWidth: "source drawing", status: "registered" },
};

export const sourceQualification = "Fokker Dr.I 1917 production layout. The three-view drawing controls stations and straight edges. Hiller and Hahnweide photographs corroborate the rotary cowling, open cockpit, interplane supports, landing gear and tail transition.";
