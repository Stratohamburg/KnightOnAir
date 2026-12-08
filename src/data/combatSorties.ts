import { combatantById, npcProfileById } from "./combatants";
import { ERAS } from "./eras";
import type { EraId } from "./aircrafts";

export type SortieMode = "tutorial" | "combat" | "patrol";
export type FormationRole = "mission" | "escort" | "hunter" | "elite" | "boss";

export interface CombatFormationMember {
  kind: string;
  role: FormationRole;
  bearing: number;
  offset?: number;
}

export interface CombatSortieBatch {
  id: string;
  window: readonly [number, number];
  members: readonly CombatFormationMember[];
}

export interface CombatSortieConfig {
  id: string;
  era: EraId;
  aircraftLimit: number;
  hunterLimit: number;
  checkInterval: number;
  batches: readonly CombatSortieBatch[];
  bossKind: string;
  /** Opening patrol aircraft. It is resolved independently from regular batches. */
  scoutKind?: string;
  scoutReportTime?: number;
}

const batch = (id: string, start: number, end: number, members: readonly CombatFormationMember[]): CombatSortieBatch => ({
  id,
  window: [start, end],
  members,
});

const intercept = (kind: string, role: FormationRole, bearing: number, offset?: number): CombatFormationMember => ({
  kind, role, bearing, offset,
});

export const COMBAT_SORTIES: readonly CombatSortieConfig[] = [
  {
    id: "ww1-continuous",
    era: "ww1",
    aircraftLimit: 10,
    hunterLimit: 4,
    checkInterval: .25,
    bossKind: "elite",
    scoutKind: "scout",
    scoutReportTime: 5,
    batches: [
      batch("opening-intercept", 0, 10, [intercept("scout", "mission", -.18, -1), intercept("scout", "mission", -.02, 1), intercept("escort", "escort", .16)]),
      batch("first-hunter", 17, 27, [intercept("hunter", "hunter", Math.PI)]),
      batch("crossing-flight", 34, 46, [intercept("scout", "mission", .82, -1), intercept("scout", "mission", .98, 1), intercept("escort", "escort", 1.14), intercept("hunter", "hunter", -.95)]),
      batch("repeat-flight", 58, 70, [intercept("hunter", "hunter", .65), intercept("escort", "escort", .9)]),
      batch("elite-escort", 80, 96, [intercept("elite", "elite", -.6), intercept("escort", "escort", -.35)]),
      batch("final-boss", 108, 125, [intercept("elite", "boss", Math.PI), intercept("escort", "escort", .22)]),
    ],
  },
  {
    id: "ww2-continuous",
    era: "ww2",
    aircraftLimit: 12,
    hunterLimit: 4,
    checkInterval: .25,
    bossKind: "ace",
    scoutKind: "interceptor",
    scoutReportTime: 5,
    batches: [
      batch("opening-intercept", 0, 10, [intercept("interceptor", "mission", -.2, -1), intercept("hunter", "mission", .08, 1), intercept("escort", "escort", .28)]),
      batch("crossing-flight", 22, 36, [intercept("bomber", "mission", .8, -1), intercept("bomber", "mission", 1, 1), intercept("escort", "escort", 1.18), intercept("hunter", "hunter", -.92)]),
      batch("heavy-pursuit", 48, 63, [intercept("heavy_fighter", "hunter", Math.PI), intercept("interceptor", "hunter", 2.7)]),
      batch("elite-escort", 76, 94, [intercept("ace", "elite", -.55), intercept("escort", "escort", -.25)]),
      batch("final-boss", 108, 125, [intercept("ace", "boss", Math.PI), intercept("escort", "escort", .2)]),
    ],
  },
  {
    id: "jet-continuous",
    era: "jet",
    aircraftLimit: 12,
    hunterLimit: 4,
    checkInterval: .25,
    bossKind: "ace",
    scoutKind: "scout",
    scoutReportTime: 5,
    batches: [
      batch("opening-intercept", 0, 10, [intercept("scout", "mission", -.2, -1), intercept("hunter", "mission", .08, 1), intercept("escort", "escort", .28)]),
      batch("crossing-flight", 22, 36, [intercept("interceptor", "mission", .8, -1), intercept("bomber", "mission", 1, 1), intercept("escort", "escort", 1.18), intercept("hunter", "hunter", -.92)]),
      batch("heavy-pursuit", 48, 63, [intercept("heavy_fighter", "hunter", Math.PI)]),
      batch("elite-escort", 76, 94, [intercept("ace", "elite", -.55), intercept("escort", "escort", -.25)]),
      batch("final-boss", 108, 125, [intercept("ace", "boss", Math.PI), intercept("escort", "escort", .2)]),
    ],
  },
];

export function combatSortieForEra(era: EraId): CombatSortieConfig | undefined {
  return COMBAT_SORTIES.find((sortie) => sortie.era === era);
}

export function validateCombatSorties(configs: readonly CombatSortieConfig[] = COMBAT_SORTIES): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const sortie of configs) {
    if (!sortie.id || ids.has(sortie.id)) errors.push(`duplicate or empty combat sortie ID ${sortie.id}`);
    ids.add(sortie.id);
    if (!Object.hasOwn(ERAS, sortie.era)) errors.push(`${sortie.id} has unknown era ${sortie.era}`);
    if (!Number.isInteger(sortie.aircraftLimit) || sortie.aircraftLimit < 4) errors.push(`${sortie.id} has invalid aircraft limit`);
    if (!Number.isInteger(sortie.hunterLimit) || sortie.hunterLimit < 1 || sortie.hunterLimit > 4) errors.push(`${sortie.id} has invalid hunter limit`);
    if (!(sortie.checkInterval > 0 && Number.isFinite(sortie.checkInterval))) errors.push(`${sortie.id} has invalid check interval`);
    if (!npcProfileById(sortie.bossKind, sortie.era)) errors.push(`${sortie.id} has unknown boss ${sortie.bossKind}`);
    let previousEnd = -Infinity;
    for (const formation of sortie.batches) {
      const [start, end] = formation.window;
      if (!(start >= 0 && end > start && start >= previousEnd && Number.isFinite(start) && Number.isFinite(end)))
        errors.push(`${sortie.id}/${formation.id} has invalid window`);
      previousEnd = end;
      if (formation.members.length < 1 || formation.members.length > 4) errors.push(`${sortie.id}/${formation.id} must contain 1-4 aircraft`);
      for (const member of formation.members) {
        const profile = npcProfileById(member.kind, sortie.era);
        const config = profile && combatantById(profile.combatantId);
        if (!profile || !config || config.layer !== "air") errors.push(`${sortie.id}/${formation.id} references unavailable aircraft ${member.kind}`);
        if (!["mission", "escort", "hunter", "elite", "boss"].includes(member.role)) errors.push(`${sortie.id}/${formation.id} has invalid role ${member.role}`);
      }
    }
    if (!sortie.batches.some((formation) => formation.members.some((member) => member.role === "boss" && member.kind === sortie.bossKind)))
      errors.push(`${sortie.id} has no configured boss member`);
    if (sortie.scoutKind && !npcProfileById(sortie.scoutKind, sortie.era)) errors.push(`${sortie.id} has unknown scout ${sortie.scoutKind}`);
    if (sortie.scoutReportTime !== undefined && (!(sortie.scoutReportTime > 0) || !Number.isFinite(sortie.scoutReportTime))) errors.push(`${sortie.id} has invalid scout report time`);
  }
  return errors;
}
