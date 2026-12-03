import { describe, expect, it } from "vitest";
import { AIRFRAMES } from "../src/data/aircrafts";
import { COMBAT_SORTIES, validateCombatSorties } from "../src/data/combatSorties";
import { World } from "../src/simulation/World";

function advance(world: World, seconds: number) {
  for (let index = 0; index < Math.round(seconds * 60); index++) world.step(1 / 60);
}

describe("continuous combat sorties", () => {
  it("validates era aircraft, windows and four-aircraft formation limits", () => {
    expect(validateCombatSorties()).toEqual([]);
    expect(validateCombatSorties([{ ...COMBAT_SORTIES[0], batches: [{ ...COMBAT_SORTIES[0].batches[0], members: [...COMBAT_SORTIES[0].batches[0].members, { kind: "scout", role: "mission", bearing: 0 }, { kind: "scout", role: "mission", bearing: 0 }] }] }])).toContain("ww1-continuous/opening-intercept must contain 1-4 aircraft");
    expect(validateCombatSorties([{ ...COMBAT_SORTIES[0], bossKind: "missing" }])).toContain("ww1-continuous has unknown boss missing");
  });

  it("starts a formal sortie without using the tutorial mission director", () => {
    const frame = AIRFRAMES.find((candidate) => candidate.id === "heron_09")!;
    const world = new World(frame, 491, { sortieMode: "combat", missionEra: "ww1", supply: false });
    world.player.invulnerable = 10000;
    advance(world, 3);
    expect(world.sortieMode).toBe("combat");
    expect(world.mission).toBeUndefined();
    expect(world.combatSortieConfig?.id).toBe("ww1-continuous");
    expect(world.enemies.length + world.pendingCombatSpawns.length).toBeGreaterThan(0);
    expect(world.enemies.filter((enemy) => enemy.sortieRole === "hunter").length).toBeLessThanOrEqual(4);
  });
});
