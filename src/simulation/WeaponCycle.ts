import type { RuntimeWeapon } from "./types";

export function advanceWeaponCycle(weapon: RuntimeWeapon, dt: number, time: number) {
  const { magazine, thermal } = weapon.config;
  if (magazine) {
    weapon.rounds ??= magazine.capacity;
    if (weapon.reloadRemaining) {
      weapon.reloadRemaining = Math.max(0, weapon.reloadRemaining - dt);
      if (!weapon.reloadRemaining) weapon.rounds = magazine.capacity;
    }
  }
  if (thermal) {
    weapon.heat = Math.max(0, (weapon.heat ?? 0) - thermal.coolingPerSecond * dt);
    if (weapon.overheated && weapon.heat <= thermal.resumeAt) {
      weapon.overheated = false;
      weapon.heatReleasedAt = time;
    }
  }
}

export function recordRoundsFired(weapon: RuntimeWeapon, count: number) {
  const { magazine, thermal } = weapon.config;
  if (magazine) {
    weapon.rounds = Math.max(0, (weapon.rounds ?? magazine.capacity) - count);
    if (!weapon.rounds) weapon.reloadRemaining = magazine.reloadSeconds;
  }
  if (thermal) {
    weapon.heatReleasedAt = undefined;
    weapon.heat = Math.min(1, (weapon.heat ?? 0) + count * thermal.perRound);
    if (weapon.heat === 1) {
      weapon.overheated = true;
      weapon.heatReleasedAt = undefined;
    }
  }
}
