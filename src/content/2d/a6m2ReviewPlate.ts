import { zero21Sheet } from "../../data/aircraft-references/a6m2-21/sheet";
import { pistonFighterReviewPlate } from "./pistonFighterReviewPlate";

export function a6m2ReviewPlate(blockedReason?: string) {
  return pistonFighterReviewPlate(zero21Sheet, blockedReason);
}
