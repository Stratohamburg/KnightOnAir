import type { AircraftContourRecord } from "../types";

export const rawContours: AircraftContourRecord[] = [
  { view: "front", partId: "right-wing", side: "right", source: "sheet.readings.front, right upper/lower edges", corrected: "right wing uses averaged H5 outer contour with rectangular radiator retained", tolerance: "2 units pair tolerance, 3-unit tip height discrepancy recorded", evidence: "registered front panel and accepted asymmetry", disposition: "raw" },
  { view: "front", partId: "left-wing", side: "left", source: "sheet.readings.front, left upper/lower edges", corrected: "left wing uses averaged H5 outer contour with oil cooler and pitot retained", tolerance: "2 units pair tolerance", evidence: "registered front panel and accepted asymmetry", disposition: "raw" },
  { view: "plan", partId: "main-wing", side: "left", source: "sheet.readings.plan left fore/aft edges", corrected: "left planform follows measured elliptical leading edge and aileron boundary", tolerance: "2 units pair tolerance", evidence: "registered plan panel", disposition: "raw" },
  { view: "plan", partId: "main-wing", side: "right", source: "sheet.readings.plan right fore/aft edges", corrected: "right planform follows measured elliptical leading edge and aileron boundary", tolerance: "2 units pair tolerance", evidence: "registered plan panel", disposition: "raw" },
  { view: "side", partId: "fuselage", side: "center", source: "body outline and aft sections at stations 250 and 300", corrected: "elliptical aft fuselage through measured width and height", tolerance: "section-specific", evidence: "side panel and aft section records", disposition: "raw" },
];

export const correctedContours: AircraftContourRecord[] = rawContours.map(record => ({ ...record, disposition: "corrected" }));
