import { localToWorld, partAnchor } from "../content/3d/anchors";
import { weaponMountActive } from "./AirframeActor";
import type { World } from "./World";
import type { Enemy, Player, RuntimeWeapon } from "./types";

export interface WeaponGuide {
  x: number;
  y: number;
  z: number;
  range: number;
  heading: number;
  bearing: number;
  halfAngle: number;
  turret: boolean;
  ammo?: number;
  reloading: boolean;
  heat?: number;
  hot: boolean;
  cooling: boolean;
  releaseFade: number;
}

function envelope(world: World, actor: Player | Enemy, weapon: RuntimeWeapon) {
  const config = weapon.config;
  if (config.category === "area" || !weaponMountActive(actor.parts, weapon)) return;
  const muzzle = world.weaponMuzzle(actor, weapon, (config.count - 1) / 2);
  if (!muzzle) return;
  const bearing = Math.atan2(muzzle.direction.x, muzzle.direction.z);
  const turret = config.category === "turret";
  return { x: muzzle.x, y: muzzle.y, z: muzzle.z, range: config.range, bearing, turret,
    heading: turret ? actor.heading + weapon.baseAngle : bearing,
    halfAngle: (turret ? config.turretArc : config.arc) * Math.PI / 360 };
}

export function weaponGuides(world: World) {
  const guides: WeaponGuide[] = [];
  const enemyGuides: WeaponGuide[] = [];
  const threats: Enemy[] = [];
  const player = world.player;
  if (player.health <= 0) return { guides, enemyGuides, threats };
  for (const weapon of player.weapons) {
    const shape = envelope(world, player, weapon);
    if (shape) guides.push(displayGuide(world, player, weapon, shape));
  }
  for (const enemy of world.enemies) {
    if (enemy.health <= 0 || enemy.factionId === player.factionId) continue;
    let threatening = false;
    for (const weapon of enemy.weapons) {
      const shape = envelope(world, enemy, weapon);
      if (!shape) continue;
      enemyGuides.push(displayGuide(world, enemy, weapon, shape));
      if (threatening || !(weapon.config.targetLayers ?? ["air"]).includes(player.layer)) continue;
      const dx = player.x - shape.x, dz = player.z - shape.z;
      if (Math.hypot(dx, dz) > shape.range) continue;
      const direction = Math.atan2(dx, dz);
      const within = (axis: number, half: number) => Math.cos(direction - axis) >= Math.cos(half) - 1e-9;
      if (within(shape.heading, shape.halfAngle) && within(shape.bearing, weapon.config.arc * Math.PI / 360)) {
        threats.push(enemy);
        threatening = true;
      }
    }
  }
  return { guides, enemyGuides, threats };
}

function displayGuide(world: World, actor: Player | Enemy, weapon: RuntimeWeapon, shape: NonNullable<ReturnType<typeof envelope>>): WeaponGuide {
  if (shape.turret) {
    const anchor = partAnchor(actor.parts.find(part => part.id === weapon.partId)!);
    // The guide is anchored at the turret's rotation base. The muzzle still
    // supplies the bearing, since that is the barrel's current orientation.
    const pivot = localToWorld(world.actorPose(actor), anchor);
    shape = { ...shape, x: pivot.x, y: pivot.y, z: pivot.z };
  }
  const { magazine, thermal } = weapon.config;
  const reloading = !!magazine && (weapon.reloadRemaining ?? 0) > 0;
  return { ...shape, reloading, ammo: magazine && (reloading
    ? 1 - weapon.reloadRemaining! / magazine.reloadSeconds : (weapon.rounds ?? magazine.capacity) / magazine.capacity),
    heat: thermal && (weapon.heat ?? 0), hot: !!weapon.overheated,
    cooling: weapon.heatReleasedAt !== undefined || !!weapon.overheated,
    releaseFade: weapon.heatReleasedAt === undefined ? 0 : Math.max(0, 1 - (world.elapsed - weapon.heatReleasedAt) / .18) };
}
