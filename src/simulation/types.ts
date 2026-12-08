import type { Airframe } from "../data/aircrafts";
import type { WeaponConfig } from "../data/weapons";
import type { Point3 } from "../content/3d/anchors";
import type { CenterlineMount } from "./CenterlineLayout";
export type Phase =
  "battle" | "bombing" | "upgrade" | "paused" | "dying" | "result";
export type Slot =
  "center" | "nose" | "tail" | "leftWing" | "rightWing" | "top" | "bottom";
/** Sign of the world heading change. Screen-clockwise is -1. */
export type ContinuousTurn = -1 | 1;

export interface Intent {
  x: number;
  z: number;
  magnitude: number;
  active: boolean;
  boost?: number;
  travel?: number;
  continuousTurn?: ContinuousTurn;
}
export const NO_INPUT: Intent = { x: 0, z: 1, magnitude: 0, active: false };
export interface Part {
  id: string;
  kind: string;
  slot: Slot;
  x: number;
  y?: number;
  z: number;
  radius: number;
  health: number;
  maxHealth: number;
  destroyed: boolean;
  /** The assembly has physically left the airframe. Damage state remains in `destroyed` while attached. */
  detached?: boolean;
  /** A direct hit on this assembly can receive the configured vital-hit bonus. */
  vital?: boolean;
  /** Additional damage multiplier applied to the base hit when `vital` is true. */
  vitalBonus?: number;
  weight: number;
  addedMass: number;
  role?: PartRole;
  side?: -1 | 0 | 1;
  lift?: number;
  thrust?: number;
  weaponIds?: string[];
  damageTransfer?: number;
  state?: PartDamageState;
  disabled?: boolean;
  visual?: { kind: string; scale: number; detachable: boolean };
  hitCircles?: { x: number; z: number; r: number }[];
  silhouette?: Point3[][];
  layeredWing?: boolean;
  detachSeed?: number;
  parentId?: string;
  connection?: { side: -1 | 0 | 1; x: number; z: number };
  centerline?: CenterlineMount;
  outletOffset?: { x: number; y: number; z: number };
  engineInstallation?: "tractor" | "pusher";
}
export type PartRole =
  | "body"
  | "wing"
  | "engine"
  | "tail"
  | "gun"
  | "bay"
  | "turret"
  | "float"
  | "radar";
export type PartDamageState =
  | "intact"
  | "damaged"
  | "critical"
  | "disabled"
  | "destroyed";
export interface ControlDamage {
  liftLeft: number;
  liftRight: number;
  thrustLeft: number;
  thrustRight: number;
  rollAuthorityLeft: number;
  rollAuthorityRight: number;
  turnAuthorityLeft: number;
  turnAuthorityRight: number;
  yawStability: number;
  instability: number;
  engineFactor: number;
  weaponFactor: number;
  lockFactor: number;
  bombFactor: number;
  response: number;
  rollBias: number;
  yawDrift: number;
}
export interface Player extends AirMotionState {
  id: string;
  configId: string;
  factionId: string;
  layer: "air";
  controllerId: string;
  frame: Airframe;
  x: number;
  z: number;
  prevX: number;
  prevZ: number;
  prevHeading?: number;
  prevBank?: number;
  /** Total current health across all body segments and attached parts. */
  health: number;
  maxHealth: number;
  damageTransfer: number;
  hitFlash: number;
  invulnerable: number;
  burn: number;
  slow: number;
  armorBreak: number;
  stats: Stats;
  parts: Part[];
  weapons: RuntimeWeapon[];
  upgrades: string[];
  revision: number;
  damage: ControlDamage;
  partRevision: number;
  hitExtent: number;
  damageRevision: number;
}
export interface UpgradePreview {
  player: Player;
  partIds: string[];
  focusPartIds: string[];
  mountIds: string[];
}
export interface Stats {
  maxSpeed: number;
  acceleration: number;
  turnRate: number;
  energyMax: number;
  energyDrain: number;
  energyRecover: number;
  health: number;
  wingspan: number;
  length: number;
  radius: number;
  leftTurn: number;
  rightTurn: number;
  bombSettle: number;
  bombCooldown: number;
  lockTime: number;
  lockArc: number;
  damage: number;
  fireRate: number;
  damageTransfer: number;
  windResponse: number;
}
export interface RuntimeWeapon {
  rounds?: number;
  reloadRemaining?: number;
  heat?: number;
  overheated?: boolean;
  heatReleasedAt?: number;
  config: WeaponConfig;
  anchorId: string;
  partId: string;
  offset: Point3;
  barrelSpacing: number;
  cooldown: number;
  targetId: number;
  targetEntityId?: number | string;
  lockProgress: number;
  lockLost: boolean;
  /** Time remaining for the short, pre-launch threat cue. */
  warning?: number;
  warningTargetId?: number;
  warningTargetEntityId?: number | string;
  warningProgress?: number;
  heading: number;
  baseAngle: number;
  centerline?: CenterlineMount;
}
export interface Enemy extends AirMotionState {
  id: number;
  kind: string;
  configId?: string;
  profileId?: string;
  formationCourse?: number;
  /** Formal sortie batch that owns this instance. */
  batchId?: string;
  /** Opening-scout contact state used by continuous combat sorties. */
  scoutContactTime?: number;
  scoutReported?: boolean;
  holdFire?: boolean;
  sortieRole?: import("../data/combatSorties").FormationRole;
  layer: "air" | "ground" | "water";
  x: number;
  z: number;
  prevX?: number;
  prevZ?: number;
  prevHeading?: number;
  prevBank?: number;
  health: number;
  maxHealth: number;
  radius: number;
  age: number;
  cooldown: number;
  warning: number;
  aimX: number;
  aimZ: number;
  flash: number;
  burn: number;
  slow: number;
  armorBreak: number;
  called: boolean;
  state: "entering" | "cruising" | "attacking" | "defending" | "breaking" | "reentering" | "fleeing";
  phaseTime: number;
  breakHeading: number;
  attackWindow: number;
  tailAttack: boolean;
  attackTargetHeading: number;
  lostAttackTime?: number;
  breakWindow: number;
  combatGeometry?: AirCombatGeometry;
  factionId?: string;
  controllerId?: string;
  /** Per-instance motion after an ordered refit preset has been applied. */
  runtimeFrame?: import("../data/combatants").MotionConfig;
  buildStats?: Stats;
  refitIds?: string[];
  parts: Part[];
  weapons: RuntimeWeapon[];
  damage: ControlDamage;
  damageTransfer: number;
  partRevision: number;
  hitExtent: number;
  damageRevision: number;
  routeId?: string;
  routeDistance?: number;
  laneOffset?: number;
}
export interface AirCombatGeometry {
  distance: number;
  bearing: number;
  targetHeadingDelta: number;
  closingSpeed: number;
  lateralOffset: number;
  energy: number;
  targetEnergy: number;
  predicted: { x: number; z: number };
  aimError: number;
  weaponSolution: boolean;
}
export interface Projectile {
  effectId?: string;
  active: boolean;
  id: number;
  team: "player" | "enemy";
  targetLayers?: WeaponConfig["targetLayers"];
  armorPierce?: number;
  kind: "bullet" | "missile" | "flak";
  x: number;
  z: number;
  y: number;
  prevY?: number;
  vy: number;
  weaponId: string;
  damageType: DamageType;
  prevX: number;
  prevZ: number;
  heading: number;
  speed: number;
  life: number;
  age: number;
  damage: number;
  targetId: number | string;
  pierce: number;
  bounce: number;
  explosion: number;
  homing: number;
  homingLife: number;
  escort: boolean;
  hitIds: (number | string)[];
  burn: number;
  slow: number;
  armorBreak: number;
}
export interface AirMotionState {
  effectiveThrottle?: number;
  acceleration?: number;
  turnLoad?: number;
  heading: number;
  speed: number;
  vx: number;
  vz: number;
  turnVelocity: number;
  bank: number;
  rollVelocity: number;
  energy: number;
  boost: number;
  boosting: boolean;
  boostLocked: boolean;
}
export interface ControllerIntent {
  targetHeading?: number;
  continuousTurn?: ContinuousTurn;
  targetPoint?: { x: number; z: number };
  attackPoint?: { x: number; z: number };
  throttle: number;
  boost: number;
  fire: boolean;
  bomb: boolean;
  brake: boolean;
}
export interface GroundMotionState {
  heading: number;
  speed: number;
  routeId?: string;
  routeDistance?: number;
  laneOffset?: number;
}
export interface WaterMotionState extends GroundMotionState {}
export interface CombatEntity {
  id: number | string;
  configId?: string;
  factionId?: string;
  layer: "air" | "ground" | "water";
  position?: { x: number; z: number; y: number };
  previous?: { x: number; z: number; y: number };
  motion?: AirMotionState | GroundMotionState | WaterMotionState;
  x: number;
  z: number;
  heading: number;
  health: number;
  maxHealth: number;
  parts: Part[];
  weapons: RuntimeWeapon[];
  damageTransfer: number;
  damage: ControlDamage;
  partRevision: number;
  damageRevision: number;
  controllerId?: string;
}
export type PickupKind = "coin" | "repairSmall" | "repairLarge";
export type DamageType = "kinetic" | "explosive" | "fire" | "contact";
export interface CombatSnapshot {
  aircraftHit?: {
    targetId?: number | string;
    amount?: number;
    maxHealth: number;
    vital: boolean;
    critical: boolean;
    disabled: { id?: string; x: number; z: number }[];
    disabledPartIds?: string[];
  };
  effectId?: string;
  damageSiteId?: number;
  actorPose?: import("../content/3d/anchors").ActorPose;
  contact?: boolean;
  barrel?: { partId: string; index: number };
  ammunition?: "gun" | "powered" | "bomb";
  surface?: "metal" | "fabric" | "ground" | "water";
  damagedParts?: { id: string; amount: number }[];
  position: Point3;
  direction: Point3;
  velocity: Point3;
  heading: number;
  bank: number;
  damageType: DamageType;
  weaponId?: string;
}
export interface UpgradeInstalledEvent {
  type: "upgrade_installed";
  time: number;
  upgradeId: string;
  partIds: string[];
  mountIds: string[];
  pose: import("../content/3d/anchors").ActorPose;
  animation: "extension" | "mount" | "system";
}
export type WorldEvent =
  | UpgradeInstalledEvent
  | { type: "effect_requested"; time: number; profile: "burst" | "coin" | "heal"; surface?: "water" | "ground"; position: Point3; size: number; duration: number }
  | { type: "weapon_fired"; time: number; owner: "player" | "enemy"; entityId: number | string; anchorId: string; projectileId?: number; snapshot: CombatSnapshot }
  | { type: "part_detached"; time: number; owner: "player" | "enemy"; entityId: number | string; partId: string; partKind: string; color: string; snapshot: CombatSnapshot }
  | { type: "player_destroyed"; time: number; snapshot: CombatSnapshot }
  | { type: "enemy_fire"; time: number; enemyId: number; heading: number; aimX: number; aimZ: number; count: number; threat: number }
  | { type: "ground_attack"; time: number; enemyId: number; heading: number; aimX: number; aimZ: number; count: number; threat: number }
  | { type: "missile_lock_warning"; time: number; enemyId: number; heading: number; aimX: number; aimZ: number; count: number; threat: number; lockProgress?: number }
  | { type: "enemy_hit"; time: number; enemyId: number; amount: number; part?: string; snapshot: CombatSnapshot }
  | { type: "enemy_destroyed"; time: number; enemyId: number; kind: string; score: number; coins: number; combo: number; snapshot: CombatSnapshot }
  | { type: "gold_dropped"; time: number; sourceId: number | string; amount: number; position: Point3; fragments: number }
  | { type: "player_hit"; time: number; amount: number; source: string; part?: string; snapshot: CombatSnapshot }
  | { type: "part_disabled"; time: number; owner: "player" | "enemy"; entityId: number | string; partId: string; label: string; snapshot: CombatSnapshot }
  | { type: "pickup"; time: number; kind: PickupKind; amount: number }
  | { type: "coins_recovered"; time: number; amount: number; remaining: number }
  | { type: "wave_started"; time: number; wave: number; duration: number; shopTier: number; boss: boolean }
  | { type: "wave_warning"; time: number; wave: number; seconds: number }
  | { type: "wave_completed"; time: number; wave: number; shopTier: number; recoveredCoins: number }
  | { type: "shop_tier_unlocked"; time: number; tier: number; wave: number }
  | { type: "intermission_opened"; time: number; wave: number; shopTier: number; pendingRecoveryCoins: number }
  | { type: "intermission_closed"; time: number; wave: number }
  | { type: "elite_chest_dropped"; time: number; chestId: number; sourceId: number | string; position: Point3 }
  | { type: "elite_chest_claimed"; time: number; chestId: number; reward: string; amount?: number };
export interface Pickup {
  active: boolean;
  x: number;
  z: number;
  value: number;
  xp: number;
  life: number;
  kind: PickupKind;
  sourceId?: number | string;
}

export interface EliteChest {
  active: boolean;
  id: number;
  x: number;
  z: number;
  life: number;
  sourceId: number | string;
  claimed: boolean;
  reward: { kind: "coins" | "upgrade" | "merge"; amount?: number; upgradeId?: string; allowTierBypass?: boolean };
}

export interface WaveState {
  wave: number;
  elapsed: number;
  duration: number;
  completedWaves: number;
  shopTier: number;
  pendingRecoveryCoins: number;
  pendingPickupCoins: number;
  rerollsThisWave: number;
  lockedUpgradeId?: string;
  bossDefeated: boolean;
}

export interface RunResult {
  outcome: string;
  score: number;
  coins: number;
  eliteChests: number;
  completedWaves: number;
  kills: number;
  elapsed: number;
  configuration: { frameId: string; upgrades: string[] };
  settlementId: string;
}
export interface Bomb {
  startY: number;
  x: number;
  z: number;
  startX: number;
  startZ: number;
  age: number;
  weapon: WeaponConfig;
  owner: "player" | "enemy";
  sourceId: number | string;
}
export interface FireZone {
  x: number;
  z: number;
  radius: number;
  life: number;
  dps: number;
  owner?: "player" | "enemy";
  targetLayers?: WeaponConfig["targetLayers"];
}
