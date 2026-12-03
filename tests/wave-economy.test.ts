import { describe, expect, it } from "vitest";
import { lightJet } from "./fixtures/simulationFrames";
import { upgradePrice } from "../src/data/upgrades";
import { WAVE_CONFIGS, shopTierForCompletedWave, validateWaveConfigs } from "../src/data/waves";
import { World } from "../src/simulation/World";

function advance(world: World, seconds: number, fps = 60) {
  for (let i = 0; i < Math.round(seconds * fps); i++) world.frame(1 / fps);
}

function waveWorld(seed = 7, options: { endless?: boolean } = {}) {
  const world = new World(lightJet, seed, { director: false, supply: false, waveEconomy: true, ...options });
  world.player.invulnerable = 10000;
  return world;
}

describe("wave-based in-run economy", () => {
  it("keeps the authored 12-wave schedule and tier unlocks", () => {
    expect(validateWaveConfigs()).toEqual([]);
    expect(WAVE_CONFIGS).toHaveLength(12);
    expect(shopTierForCompletedWave(1)).toBe(1);
    expect(shopTierForCompletedWave(2)).toBe(2);
    expect(shopTierForCompletedWave(4)).toBe(3);
    expect(shopTierForCompletedWave(8)).toBe(4);
  });

  it("ends a wave by time, recovers gold, and blocks the next wave in the shop", () => {
    const world = waveWorld();
    world.spawnEnemy("hunter", world.player.x + 10, world.player.z + 10);
    world.spawnPickup("coin", world.player.x + 10, world.player.z + 10, 3, 0);
    advance(world, 19.9);
    expect(world.phase).toBe("battle");
    advance(world, .2);
    expect(world.phase).toBe("upgrade");
    expect(world.completedWaves).toBe(1);
    expect(world.enemies).toHaveLength(0);
    expect(world.coins).toBeGreaterThanOrEqual(3);
    const time = world.elapsed;
    advance(world, 5);
    expect(world.elapsed).toBe(time);
    expect(world.startNextWave()).toBe(true);
    expect(world.wave).toBe(2);
    expect(world.phase).toBe("battle");
  });

  it("keeps an explicit patrol boundary in flight and opens the shop only on request", () => {
    const world = new World(lightJet, 17, { director: false, supply: false, waveEconomy: true, sortieMode: "patrol", endless: true });
    world.player.invulnerable = 10000;
    world.enemies = [];
    const enemy = world.spawnEnemy("hunter", world.player.x + 10, world.player.z + 20)!;
    advance(world, world.waveDuration);
    expect(world.phase).toBe("battle");
    expect(world.enemies).toContain(enemy);
    expect(world.shopOpen).toBe(false);
    expect(world.openUpgrades()).toBe(true);
    expect(world.shopOpen).toBe(true);
    expect(world.phase).toBe("upgrade");
    expect(world.returnFromUpgrade()).toBe(true);
    expect(world.phase).toBe("battle");
  });

  it("previews and buys a wave shop refit with no pending level-up", () => {
    const world = waveWorld();
    advance(world, world.waveDuration);
    expect(world.shopOpen).toBe(true);
    expect(world.upgradesAvailable).toBe(0);
    const offer = world.choices[0];
    const price = upgradePrice(offer);

    world.coins = price - 1;
    expect(world.selectUpgrade(offer.id)).toBe(true);
    expect(world.selectedUpgradeId).toBe(offer.id);
    expect(world.upgradePreview?.player.upgrades).toContain(offer.id);
    expect(world.confirmUpgrade()).toBe(false);
    expect(world.coins).toBe(price - 1);
    expect(world.player.upgrades).toEqual([]);

    world.coins = price;
    expect(world.confirmUpgrade()).toBe(true);
    expect(world.confirmUpgrade()).toBe(false);
    expect(world.coins).toBe(0);
    expect(world.upgradesAvailable).toBe(0);
    expect(world.player.upgrades).toEqual([offer.id]);
    expect(world.finishUpgradeInstallation()).toBe(true);
    expect(world.shopOpen).toBe(true);
    expect(world.startNextWave()).toBe(true);
    expect(world.wave).toBe(2);
  });

  it("pays one destruction reward and one elite chest even after repeated damage", () => {
    const world = waveWorld();
    const enemy = world.spawnEnemy("hunter", world.player.x + 10, world.player.z + 10)!;
    world.damageEnemy(enemy, enemy.health * 2);
    world.damageEnemy(enemy, 100);
    const events = world.consumeEvents();
    expect(events.filter(event => event.type === "gold_dropped")).toHaveLength(1);
    expect(events.filter(event => event.type === "enemy_destroyed")).toHaveLength(1);

    const elite = world.spawnEnemy("elite", world.player.x + 12, world.player.z + 12)!;
    world.damageEnemy(elite, elite.health * 2);
    const chestEvent = world.consumeEvents().find(event => event.type === "elite_chest_dropped");
    expect(chestEvent?.type).toBe("elite_chest_dropped");
    const chest = world.chests.find(candidate => candidate.id === chestEvent?.chestId)!;
    world.waveState.completedWaves = 8;
    world.waveState.shopTier = 4;
    expect(world.claimEliteChest(chest.id)).toBe(true);
    expect(world.claimEliteChest(chest.id)).toBe(false);
  });

  it("produces the same first wave boundary at different render rates", () => {
    const worlds = [30, 60, 120].map(fps => {
      const world = waveWorld(491);
      advance(world, 20, fps);
      return world;
    });
    for (const world of worlds) {
      expect(world.phase).toBe("upgrade");
      expect(world.wave).toBe(1);
      expect(world.completedWaves).toBe(1);
      expect(world.elapsed).toBeCloseTo(20, 8);
    }
    expect(worlds[0].choices.map(choice => choice.id)).toEqual(worlds[1].choices.map(choice => choice.id));
    expect(worlds[1].choices.map(choice => choice.id)).toEqual(worlds[2].choices.map(choice => choice.id));
  });

  it("replays the complete 12-wave schedule deterministically", () => {
    const replay = (fps: number) => {
      const world = waveWorld(491);
      const choices: string[][] = [];
      for (let wave = 1; wave <= 12; wave++) {
        advance(world, world.waveDuration, fps);
        choices.push(world.choices.map(choice => choice.id));
        if (wave < 12) expect(world.startNextWave()).toBe(true);
      }
      return { wave: world.wave, completed: world.completedWaves, coins: world.coins, choices, phase: world.phase };
    };
    expect(replay(30)).toEqual(replay(60));
    expect(replay(60)).toEqual(replay(120));
  });

  it("distinguishes normal and endless boss completion", () => {
    const normal = waveWorld();
    normal.waveState.wave = 12;
    normal.waveState.duration = 75;
    const boss = normal.spawnEnemy("elite", normal.player.x + 12, normal.player.z + 12)!;
    normal.damageEnemy(boss, boss.health * 2);
    expect(normal.phase).toBe("result");
    expect(normal.result.outcome).toBe("victory");

    const endless = waveWorld(8, { endless: true });
    endless.waveState.wave = 12;
    endless.waveState.duration = .1;
    const endlessBoss = endless.spawnEnemy("elite", endless.player.x + 12, endless.player.z + 12)!;
    endless.damageEnemy(endlessBoss, endlessBoss.health * 2);
    expect(endless.phase).toBe("battle");
    expect(endless.waveState.bossDefeated).toBe(true);
    advance(endless, .2);
    expect(endless.phase).toBe("upgrade");
  });
});

