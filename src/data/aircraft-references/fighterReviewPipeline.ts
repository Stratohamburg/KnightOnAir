import type { AircraftReference } from "./types";

export type FighterPipelineDetails = Pick<NonNullable<AircraftReference["pipeline"]>, "architecture" | "edgeRecords" | "evidenceMatrix" | "discrepancyLog">;

export function fighterReviewPipeline(
  envelope: NonNullable<AircraftReference["pipeline"]>["envelope"],
  details: FighterPipelineDetails,
): AircraftReference["pipeline"] {
  return {
    generatedFromApprovedSheet: true,
    envelope,
    ...details,
  };
}
