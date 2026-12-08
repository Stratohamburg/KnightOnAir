import { spitfireVbSheet } from "../../data/aircraft-references/spitfire-vb/sheet";
import { pistonFighterReviewPlate } from "./pistonFighterReviewPlate";

export function spitfireVbReviewPlate(blockedReason?: string) {
  return pistonFighterReviewPlate(spitfireVbSheet, blockedReason);
}
