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

  it("opens from one sector and keeps scouts on their assigned flight path", () => {
    const world = new World(AIRFRAMES[0], 491, { sortieMode: "combat", missionEra: "ww1" });
    world.step(1 / 60);
    expect(world.enemies).toHaveLength(3);
    for (const enemy of world.enemies) {
      expect(Math.abs(Math.atan2(enemy.x - world.player.x, enemy.z - world.player.z))).toBeLessThan(.6);
      expect(enemy.formationCourse).toBeDefined();
    }
    advance(world, 9);
    expect(world.enemies.every(e => e.sortieRole !== undefined)).toBe(true);
  });

  it("holds a forward batch during rear pursuit and releases it within its window", () => {
    const world = new World(AIRFRAMES[0], 491, { sortieMode: "combat", missionEra: "ww1" });
    const hunter = world.spawnEnemy("hunter", 0, -14)!;
    hunter.heading = world.player.heading;
    hunter.sortieRole = "hunter";
    world.step(1 / 60);
    expect(world.enemies).toHaveLength(1);
    expect(world.pendingCombatSpawns).toHaveLength(3);
    hunter.health = 0;
    advance(world, .3);
    expect(world.enemies.length).toBeGreaterThan(0);
    expect(world.pendingCombatSpawns).toHaveLength(0);
  });

  it("limits actual pilots and weapon targets in an eight-aircraft encounter", () => {
    const world = new World(AIRFRAMES[0], 491, { sortieMode: "combat", missionEra: "ww2" });
    for (const kind of ["hunter","hunter","interceptor","interceptor","escort","escort","bomber","heavy_fighter"])
      world.spawnEnemy(kind, 0, -10);
    expect(world.enemies).toHaveLength(8);
    world.step(1 / 60);
    expect(world.enemies.filter(e => !e.holdFire)).toHaveLength(4);
    for (const e of world.enemies.filter(e => e.holdFire)) {
      expect(e.state).toBe("cruising");
      expect(e.weapons.every(w => w.targetEntityId !== world.player.id)).toBe(true);
    }
  });
});
