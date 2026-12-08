import type { AircraftContourRecord } from "../types";

export const rawContours: AircraftContourRecord[] = [
  { view: "front", partId: "lower-wing", side: "left", source: "wings.lower.span=250, height=-21, chord=50..98", corrected: "lower wing follows the lower fuselage tangent", tolerance: "drawing-unit layer tolerance", evidence: "Fokker_Dr.I_dwg front and plan panels", disposition: "raw" },
  { view: "front", partId: "middle-wing", side: "right", source: "wings.middle.span=272, height=21, chord=36..87", corrected: "middle wing follows the upper fuselage tangent", tolerance: "drawing-unit layer tolerance", evidence: "Fokker_Dr.I_dwg front and plan panels", disposition: "raw" },
  { view: "front", partId: "upper-wing", side: "left", source: "wings.upper.span=315, height=63, chord=25..76", corrected: "upper wing remains one fuselage diameter above the middle wing", tolerance: "drawing-unit layer tolerance", evidence: "Fokker_Dr.I_dwg front and plan panels", disposition: "raw" },
  { view: "side", partId: "fuselage", side: "center", source: "hull stations 8,18,73,94,112,180,225", corrected: "seven-station hull with broad center section and tapered tail", tolerance: "station interpolation tolerance", evidence: "side and plan hull readings", disposition: "raw" },
  { view: "plan", partId: "tailplane", side: "center", source: "tailplaneHalf stations 175..244", corrected: "mirrored horizontal tail with separate elevator halves", tolerance: "tail outline tolerance", evidence: "accepted plan outline", disposition: "raw" },
];

export const correctedContours: AircraftContourRecord[] = rawContours.map(record => ({ ...record, disposition: "corrected" }));
