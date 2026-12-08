import { describe, expect, it } from "vitest";
import { World } from "../src/simulation/World";
import { weaponGuides } from "../src/simulation/WeaponGuides";
import { localToWorld, partAnchor } from "../src/content/3d/anchors";
import { lightJet } from "./fixtures/simulationFrames";

function encounter() {
  const world = new World(lightJet, 18, { director: false });
  const p = world.player;
  const gun = p.weapons.find(weapon => weapon.config.category === "directional" && !weapon.config.lockTime)!;
  p.weapons = [gun];
  const enemy = world.spawnEnemy("hunter", p.x, p.z + 10)!;
  function step() {
    Object.assign(enemy, { x: p.x, z: p.z + 10, health: enemy.maxHealth });
    world.frame(1 / 60);
    return world.consumeEvents().filter(event => event.type === "weapon_fired" && event.owner === "player");
  }
  return { world, gun, enemy, step };
}

describe("per-mount firing guides", () => {
  it("warns from an enemy's current muzzle direction, including between shots", () => {
    const { world, enemy } = encounter();
    const gun = enemy.weapons.find(w => w.config.category === "directional")!;
    enemy.weapons = [gun];
    enemy.heading = Math.PI - gun.baseAngle;
    gun.cooldown = 2;
    expect(weaponGuides(world).threats).toContain(enemy);
    enemy.heading += Math.PI;
    expect(weaponGuides(world).threats).not.toContain(enemy);
    const muzzle = world.weaponMuzzle(enemy, gun, (gun.config.count - 1) / 2)!;
    const atMuzzle = () => weaponGuides(world).enemyGuides.some(g =>
      g.x === muzzle.x && g.z === muzzle.z && g.range === gun.config.range);
    expect(atMuzzle()).toBe(true);
    enemy.parts.find(part => part.id === gun.partId)!.health = 0;
    expect(atMuzzle()).toBe(false);
  });

  it("keeps ordinary shot intervals free of ammo and thermal indicators", () => {
    const { world, gun, step } = encounter();
    step();
    expect(gun.cooldown).toBeGreaterThan(0);
    expect(weaponGuides(world).guides[0]).toMatchObject({ ammo: undefined, heat: undefined });
    world.player.parts.find(part => part.id === gun.partId)!.health = 0;
    expect(weaponGuides(world).guides).toHaveLength(0);
  });

  it("can reload the last round while a mount is still overheated", () => {
    const { world, gun, step } = encounter();
    gun.config = { ...gun.config, magazine: { capacity: 1, reloadSeconds: .2 },
      thermal: { perRound: 1, coolingPerSecond: 1, resumeAt: .5 } };
    expect(step()).toHaveLength(1);
    expect(weaponGuides(world).guides[0]).toMatchObject({ hot: true, heat: 1, ammo: 0, reloading: true });
    for (let i = 0; i < 15; i++) expect(step()).toHaveLength(0);
    expect(weaponGuides(world).guides[0]).toMatchObject({ hot: true, ammo: 1, reloading: false });
    const shots = Array.from({ length: 20 }, step).flat();
    expect(shots).toHaveLength(1);
  });

  it("keeps optional mechanisms independent and turret coverage fixed as the barrel turns", () => {
    const { world, gun } = encounter();
    gun.config = { ...gun.config, category: "turret", turretArc: 360, magazine: { capacity: 8, reloadSeconds: 1 } };
    const before = weaponGuides(world).guides[0];
    expect(before).toMatchObject({ ammo: 1, heat: undefined, halfAngle: Math.PI });
    gun.heading += .6;
    gun.config = { ...gun.config, magazine: undefined, thermal: { perRound: .1, coolingPerSecond: .1, resumeAt: .3 } };
    const after = weaponGuides(world).guides[0];
    expect(after).toMatchObject({ x: before.x, z: before.z, heading: before.heading, ammo: undefined, heat: 0 });
    expect(after.bearing).not.toBeCloseTo(before.bearing);
  });

  it("anchors a turret guide at the turret root while following barrel bearing", () => {
    const { world, gun } = encounter();
    gun.config = { ...gun.config, category: "turret", turretArc: 180 };
    const part = world.player.parts.find(candidate => candidate.id === gun.partId)!;
    const root = localToWorld(world.actorPose(world.player), partAnchor(part));
    const guide = weaponGuides(world).guides[0];
    expect(guide.x).toBeCloseTo(root.x);
    expect(guide.y).toBeCloseTo(root.y);
    expect(guide.z).toBeCloseTo(root.z);
  });
});

