import type { AircraftContourRecord } from "../types";

export const rawContours: AircraftContourRecord[] = [
  { view: "front", partId: "main-wing", side: "left", source: "sheet.readings.front left upper/lower edges", corrected: "left wing uses the measured circular-tip contour", tolerance: "2 units pair tolerance", evidence: "registered front panel", disposition: "raw" },
  { view: "front", partId: "main-wing", side: "right", source: "sheet.readings.front right upper/lower edges", corrected: "right wing uses the measured circular-tip contour", tolerance: "2 units pair tolerance", evidence: "registered front panel", disposition: "raw" },
  { view: "plan", partId: "left-pitot", side: "left", source: "pitot at x≈64, 186 units from centerline, 23 units forward", corrected: "single left-wing pitot retained", tolerance: "source-line tolerance", evidence: "plan panel and Model 21 photo", disposition: "raw" },
  { view: "plan", partId: "folding-wingtip", side: "left", source: "left folding break in plan outline", corrected: "extended rounded tip with explicit folding seam", tolerance: "wing-tip tolerance", evidence: "registered plan panel", disposition: "raw" },
  { view: "side", partId: "fuselage", side: "center", source: "body outline and sections at stations 210 and 240", corrected: "elliptical aft fuselage with long tapered body", tolerance: "section-specific", evidence: "side panel and aft section records", disposition: "raw" },
];

export const correctedContours: AircraftContourRecord[] = rawContours.map(record => ({ ...record, disposition: "corrected" }));
