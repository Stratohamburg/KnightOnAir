export type ShopTier = 1 | 2 | 3 | 4;

export interface WaveConfig {
  wave: number;
  duration: number;
  shopTier: ShopTier;
  elite: boolean;
  reinforcement: boolean;
  boss: boolean;
  directorBudget: number;
}

export const ELITE_CHEST_REWARDS = [
  { kind: "upgrade" as const, upgradeId: "rocket", allowTierBypass: false },
  { kind: "upgrade" as const, upgradeId: "reactor", allowTierBypass: false },
  { kind: "merge" as const, upgradeId: "quick_feed", allowTierBypass: false },
  { kind: "coins" as const, amount: 48 },
] as const;

/**
 * The short-sortie schedule is intentionally data driven.  The simulation
 * reads this table at fixed-step boundaries, so changing the presentation
 * layer cannot alter a wave's duration or unlock timing.
 */
export const WAVE_CONFIGS: readonly WaveConfig[] = [
  { wave: 1, duration: 20, shopTier: 1, elite: false, reinforcement: false, boss: false, directorBudget: 6 },
  { wave: 2, duration: 25, shopTier: 2, elite: false, reinforcement: true, boss: false, directorBudget: 7 },
  { wave: 3, duration: 30, shopTier: 2, elite: false, reinforcement: false, boss: false, directorBudget: 8 },
  { wave: 4, duration: 35, shopTier: 3, elite: false, reinforcement: true, boss: false, directorBudget: 9 },
  { wave: 5, duration: 40, shopTier: 3, elite: true, reinforcement: false, boss: false, directorBudget: 10 },
  { wave: 6, duration: 45, shopTier: 3, elite: false, reinforcement: true, boss: false, directorBudget: 11 },
  { wave: 7, duration: 50, shopTier: 3, elite: true, reinforcement: false, boss: false, directorBudget: 12 },
  { wave: 8, duration: 55, shopTier: 4, elite: false, reinforcement: true, boss: false, directorBudget: 13 },
  { wave: 9, duration: 60, shopTier: 4, elite: true, reinforcement: false, boss: false, directorBudget: 14 },
  { wave: 10, duration: 60, shopTier: 4, elite: false, reinforcement: true, boss: false, directorBudget: 15 },
  { wave: 11, duration: 60, shopTier: 4, elite: false, reinforcement: true, boss: false, directorBudget: 16 },
  { wave: 12, duration: 75, shopTier: 4, elite: true, reinforcement: true, boss: true, directorBudget: 18 },
];

export const waveConfig = (wave: number) =>
  WAVE_CONFIGS[Math.max(1, Math.min(WAVE_CONFIGS.length, Math.floor(wave) || 1)) - 1];

export const shopTierForCompletedWave = (completedWave: number): ShopTier =>
  completedWave >= 8 ? 4 : completedWave >= 4 ? 3 : completedWave >= 2 ? 2 : 1;

export function validateWaveConfigs(configs: readonly WaveConfig[] = WAVE_CONFIGS): string[] {
  const errors: string[] = [];
  if (configs.length !== 12) errors.push("expected 12 wave configurations");
  configs.forEach((config, index) => {
    if (config.wave !== index + 1) errors.push(`wave ${index + 1} has invalid number`);
    if (!Number.isFinite(config.duration) || config.duration <= 0) errors.push(`wave ${config.wave} has invalid duration`);
    if (![1, 2, 3, 4].includes(config.shopTier)) errors.push(`wave ${config.wave} has invalid shop tier`);
    if (!Number.isFinite(config.directorBudget) || config.directorBudget <= 0) errors.push(`wave ${config.wave} has invalid director budget`);
  });
  for (const [wave, tier] of [[1, 1], [2, 2], [4, 3], [8, 4]] as const) {
    if (configs[wave - 1]?.shopTier !== tier) errors.push(`wave ${wave} must unlock T${tier}`);
  }
  if (!configs.at(-1)?.boss) errors.push("wave 12 must be the boss wave");
  return errors;
}

