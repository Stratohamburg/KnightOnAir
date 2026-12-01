import type { Slot, Stats } from "../simulation/types";
import type { Airframe } from "./aircrafts";
import { WEAPONS } from "./weapons";
import type { ShopTier } from "./waves";
export interface PartRecipe {
  kind: string;
  slot: Slot;
  health: number;
  vital?: boolean;
  vitalBonus?: number;
  x?: number;
  z?: number;
  weight?: number;
}
export interface Upgrade {
  wingBay?: { insertion: "root-before" | "tip-before"; width: number };
  id: string;
  name: string;
  rarity: "common" | "rare" | "epic";
  tag: string;
  description: string;
  benefit: string;
  cost: string;
  price?: number;
  stackLimit?: number;
  structureLength?: number;
  capacityContribution?: number;
  preview: string;
  add?: Partial<Stats>;
  multiply?: Partial<Stats>;
  parts: PartRecipe[];
  weapons?: string[];
  conflicts?: string[];
  requires?: string[];
  unique?: boolean;
  /** Earliest wave-end shop tier that may offer this upgrade. */
  shopTier?: ShopTier;
}
const DEFAULT_UPGRADE_PRICES: Record<Upgrade["rarity"], number> = {
  common: 4,
  rare: 8,
  epic: 12,
};

export function upgradePrice(upgrade: Upgrade): number {
  return upgrade.price ?? DEFAULT_UPGRADE_PRICES[upgrade.rarity];
}

const engine = (slot: Slot): PartRecipe => ({
  kind: "engine",
  slot,
  health: 28,
  weight: 8,
});
export const UPGRADES: Upgrade[] = [
  {
    id: "quick_feed",
    name: "快速供弹",
    rarity: "common",
    tag: "火力",
    description: "全机自动武器共享供弹节奏，后装炮位也立即获得收益。",
    benefit: "所有自动武器射速 ×1.15",
    cost: "仅影响自动开火挂点",
    preview: "top",
    parts: [],
    multiply: { fireRate: 1.15 },
  },
  {
    id: "twin_mount",
    name: "同座双联",
    rarity: "common",
    tag: "火力",
    description: "把一处单管直射枪座改为并列双管，共用原枪座结构。",
    benefit: "选中枪座齐射两发 · 单发伤害 ×0.65",
    cost: "占用同一枪位 · 枪座损伤同步",
    preview: "nose",
    parts: [],
    unique: true,
  },
  {
    id: "radiator",
    name: "额外散热器",
    rarity: "common",
    tag: "能量",
    description: "在机身外侧增加散热百叶，降低持续加力的消耗。",
    benefit: "加力持续消耗 −20%",
    cost: "机身外露部件增加",
    preview: "center",
    multiply: { energyDrain: 0.8 },
    parts: [{ kind: "cooler", slot: "center", health: 22, weight: 4 }],
  },
  {
    id: "cooling_loop",
    name: "快速冷却回路",
    rarity: "common",
    tag: "能量",
    description: "松开加力后打开回流口，加快储备恢复。",
    benefit: "能量回充 +30%",
    cost: "回流口成为可受损部件",
    preview: "tail",
    multiply: { energyRecover: 1.3 },
    parts: [{ kind: "cooler", slot: "tail", health: 20, weight: 4 }],
  },
  {
    id: "stable_bomb_rack",
    name: "稳定投放架",
    rarity: "common",
    tag: "轰炸",
    description: "在现有弹舱外增加稳定鳍，帮助准心更快收拢。",
    benefit: "稳定速度 +20%",
    cost: "沿用原弹舱装填",
    preview: "bottom",
    multiply: { bombSettle: 1.2 },
    parts: [{ kind: "bombBay", slot: "bottom", health: 20, weight: 4 }],
    requires: ["bomb_bay"],
  },
  {
    id: "turret_fast_traverse",
    name: "炮塔快转座",
    rarity: "common",
    tag: "火力",
    description: "为旋转炮塔换装低阻力回转环，缩短跟踪横穿目标的时间。",
    benefit: "炮塔回转速度 +25%",
    cost: "只影响旋转炮塔",
    preview: "top",
    multiply: { turnRate: 1 },
    parts: [],
    requires: ["top_turret"],
    unique: true,
  },
  {
    id: "left_wing_segment",
    structureLength: .7,
    capacityContribution: 1,
    name: "左翼延长机枪段",
    rarity: "rare",
    tag: "结构",
    description: "沿左翼外端接上一节可承载枪位的翼段，可在同侧继续扩建。",
    benefit: "左翼 +1 结构 · 新增独立机枪",
    cost: "左侧翼展和受弹面积增加",
    preview: "leftWing",
    multiply: { leftTurn: 0.96, rightTurn: 1.02 },
    parts: [{ kind: "wing", slot: "leftWing", health: 24, weight: 7 }],
    weapons: ["light_cannon"],
  },
  {
    id: "right_wing_segment",
    structureLength: .7,
    capacityContribution: 1,
    name: "右翼延长机枪段",
    rarity: "rare",
    tag: "结构",
    description: "沿右翼外端接上一节可承载枪位的翼段，可在同侧继续扩建。",
    benefit: "右翼 +1 结构 · 新增独立机枪",
    cost: "右侧翼展和受弹面积增加",
    preview: "rightWing",
    multiply: { rightTurn: 0.96, leftTurn: 1.02 },
    parts: [{ kind: "wing", slot: "rightWing", health: 24, weight: 7 }],
    weapons: ["light_cannon"],
  },
  {
    id: "tail_side_bay",
    structureLength: .7,
    capacityContribution: 1,
    name: "尾段侧射舱",
    rarity: "rare",
    tag: "结构",
    description: "在尾翼前插入一节侧舱，炮口朝向斜后方并独立承伤。",
    benefit: "新增侧向枪位 · 尾翼后移",
    cost: "机长和尾部受弹面积增加",
    preview: "tail",
    multiply: { acceleration: 0.97 },
    parts: [{ kind: "tailGun", slot: "tail", health: 26, weight: 8 }],
    weapons: ["light_cannon"],
  },
  {
    id: "serial_bomb_bay",
    structureLength: .7,
    name: "串列弹舱",
    rarity: "rare",
    tag: "轰炸",
    description: "在机身中段增加第二个舱位，沿航线连续投放两枚弹药。",
    benefit: "新增连续投放舱段",
    cost: "机身加长 · 投放阶段增加",
    preview: "bottom",
    parts: [{ kind: "bombBay", slot: "bottom", health: 26, weight: 6 }],
    requires: ["bomb_bay"],
  },
  {
    id: "float_pylon",
    capacityContribution: 1,
    name: "浮筒外托架",
    rarity: "rare",
    tag: "结构",
    description: "在浮筒横撑外侧安装侧向托架，提供独立枪口或投放点。",
    benefit: "浮筒两侧增加连接端",
    cost: "水面轮廓和翼展增加",
    preview: "leftWing",
    parts: [{ kind: "wing", slot: "leftWing", health: 22, weight: 5 }],
    weapons: ["light_cannon"],
  },
  {
    id: "airship_gun_gallery",
    capacityContribution: 1,
    name: "飞艇舷侧炮廊",
    rarity: "rare",
    tag: "火力",
    description: "沿吊舱舷侧延伸一段炮廊，覆盖侧向目标。",
    benefit: "新增侧向独立炮位",
    cost: "飞艇侧面受弹面积增加",
    preview: "leftWing",
    parts: [{ kind: "tailGun", slot: "leftWing", health: 30, weight: 10 }],
    weapons: ["light_cannon"],
  },
  {
    id: "wingtip_rail",
    capacityContribution: 1,
    name: "翼尖发射轨",
    rarity: "rare",
    tag: "火力",
    description: "从翼尖伸出短梁，为导弹或火箭提供新的发射位置。",
    benefit: "翼尖新增发射点",
    cost: "仅适用于可用的喷气武器",
    preview: "rightWing",
    parts: [{ kind: "rocket", slot: "rightWing", health: 20, weight: 4 }],
    weapons: ["rocket_pod"],
    requires: ["nose_radar"],
  },
  {
    id: "right_engine",
    name: "右侧辅助发动机",
    rarity: "common",
    tag: "动力",
    description: "在右翼前缘安装独立发动机，向左转弯更加灵活。",
    benefit: "加速度 +16% · 极速 +0.8",
    cost: "能耗 +8% · 右转 −8%",
    preview: "rightWing",
    add: { maxSpeed: 0.8, wingspan: 1.2 },
    multiply: {
      acceleration: 1.16,
      energyDrain: 1.08,
      rightTurn: 0.92,
      leftTurn: 1.04,
    },
    parts: [engine("rightWing")],
    conflicts: ["dual_engine"],
  },
  {
    id: "left_engine",
    name: "左侧辅助发动机",
    rarity: "common",
    tag: "动力",
    description: "在左翼前缘安装独立发动机，向右转弯更加灵活。",
    benefit: "加速度 +16% · 极速 +0.8",
    cost: "能耗 +8% · 左转 −8%",
    preview: "leftWing",
    add: { maxSpeed: 0.8, wingspan: 1.2 },
    multiply: {
      acceleration: 1.16,
      energyDrain: 1.08,
      leftTurn: 0.92,
      rightTurn: 1.04,
    },
    parts: [engine("leftWing")],
    conflicts: ["dual_engine"],
  },
  {
    id: "dual_engine",
    name: "双侧动力组",
    rarity: "common",
    tag: "动力",
    description: "对称动力短舱，形成稳定的四发动机轮廓。",
    benefit: "加速度 +28% · 极速 +1.3",
    cost: "能耗 +16% · 转向 −8%",
    preview: "engines",
    add: { maxSpeed: 1.3, wingspan: 2 },
    multiply: { acceleration: 1.28, energyDrain: 1.16, turnRate: 0.92 },
    parts: [engine("leftWing"), engine("rightWing")],
    conflicts: ["right_engine", "left_engine"],
  },
  {
    id: "nose_radar",
    unique: true,
    name: "机头锁定雷达",
    rarity: "common",
    tag: "锁定",
    description: "增加低面数雷达罩和环形天线，开启导弹锁定。",
    benefit: "锁定时间 −0.25秒 · 扇形 +4°",
    cost: "机头延长 0.6 · 转向 −3%",
    preview: "nose",
    add: { lockTime: -0.25, lockArc: 4, length: 0.6 },
    multiply: { turnRate: 0.97 },
    parts: [{ kind: "radar", slot: "nose", health: 20 }],
    weapons: ["lock_missile"],
  },
  {
    id: "right_gun",
    name: "右翼机枪",
    rarity: "common",
    tag: "火力",
    description: "独立枪管与弹药盒，枪口火线从右翼外侧发出。",
    benefit: "新增右翼机枪 · 独立火线",
    cost: "右翼 +0.8 · 右转 −5%",
    preview: "rightWing",
    add: { wingspan: 0.8 },
    multiply: { rightTurn: 0.95, leftTurn: 1.02 },
    parts: [{ kind: "gun", slot: "rightWing", health: 18, weight: 6 }],
    weapons: ["light_cannon"],
  },
  {
    id: "left_gun",
    name: "左翼机枪",
    rarity: "common",
    tag: "火力",
    description: "为左翼安装独立机枪，可与右翼组成对称火力。",
    benefit: "新增左翼机枪 · 独立火线",
    cost: "左翼 +0.8 · 左转 −5%",
    preview: "leftWing",
    add: { wingspan: 0.8 },
    multiply: { leftTurn: 0.95, rightTurn: 1.02 },
    parts: [{ kind: "gun", slot: "leftWing", health: 18, weight: 6 }],
    weapons: ["light_cannon"],
  },
  {
    id: "top_turret",
    name: "机背旋转炮塔",
    rarity: "common",
    tag: "火力",
    description: "独立旋转的双炮管，覆盖侧后方的追击者。",
    benefit: "新增自动炮塔 · 270° 覆盖",
    cost: "转向 −4% · 机背增高",
    preview: "top",
    multiply: { turnRate: 0.96 },
    parts: [{ kind: "turret", slot: "top", health: 30, weight: 12 }],
    weapons: ["top_turret"],
  },
  {
    id: "tail_armor",
    name: "机尾装甲舱",
    rarity: "common",
    tag: "结构",
    description: "延长尾部并安装装甲板，让直线巡航更稳。",
    benefit: "生命 +35 · 滑行更稳定",
    cost: "加速度 −6% · 机尾 +0.8",
    preview: "tail",
    add: { health: 35, length: 0.8 },
    multiply: { acceleration: 0.94 },
    parts: [{ kind: "armor", slot: "tail", health: 30 }],
  },
  {
    id: "bomb_bay",
    name: "稳定炸弹舱",
    rarity: "common",
    tag: "轰炸",
    description: "机腹增加舱门和稳定鳍，更快捕获绿色落点。",
    benefit: "稳定速度 +20% · 冷却 −0.5秒",
    cost: "机腹轮廓增大",
    preview: "bottom",
    add: { bombCooldown: -0.5 },
    multiply: { bombSettle: 1.2 },
    parts: [{ kind: "bombBay", slot: "bottom", health: 24 }],
  },
  {
    id: "low_drag",
    name: "低阻力短翼",
    rarity: "common",
    tag: "机动",
    description: "收窄两侧翼尖，形成小巧、敏捷的机体。",
    benefit: "极速 +1 · 转向 +8% · 稳定 +10%",
    cost: "生命 −12 · 翼展 −0.8",
    preview: "wings",
    add: { maxSpeed: 1, health: -12, wingspan: -0.8 },
    multiply: { turnRate: 1.08, bombSettle: 1.1 },
    parts: [
      { kind: "winglet", slot: "leftWing", health: 20 },
      { kind: "winglet", slot: "rightWing", health: 20 },
    ],
    conflicts: ["giant_wing"],
  },
  {
    id: "giant_wing",
    capacityContribution: 2,
    name: "巨型外挂翼",
    rarity: "rare",
    tag: "结构",
    description: "两翼伸展为宽梯形翼，并增加两门翼侧机枪。",
    benefit: "生命 +45 · 新增双翼火力",
    cost: "翼展 +3.6 · 转向 −16% · 加速 −12%",
    preview: "wings",
    add: { health: 45, wingspan: 3.6 },
    multiply: { turnRate: 0.84, acceleration: 0.88, windResponse: 1.15 },
    parts: [
      { kind: "wing", slot: "leftWing", health: 45 },
      { kind: "wing", slot: "rightWing", health: 45 },
    ],
    weapons: ["light_cannon", "light_cannon"],
    conflicts: ["low_drag"],
  },
  {
    id: "nose_cannon",
    name: "机头重型机炮",
    rarity: "rare",
    tag: "火力",
    description: "机头安装重型双管机炮，发射穿透弹药。",
    benefit: "新增双联重炮 · 火力增强",
    cost: "射速 −18% · 机头 +0.9",
    preview: "nose",
    add: { length: 0.9 },
    multiply: { fireRate: 0.82 },
    parts: [{ kind: "cannon", slot: "nose", health: 28 }],
    weapons: ["nose_cannon_pair"],
  },
  {
    id: "wing_turret",
    name: "右翼端旋转炮塔",
    rarity: "rare",
    tag: "火力",
    description: "翼尖增加独立旋转环，建立非对称侧向火力。",
    benefit: "新增翼端炮塔 · 穿透 +1",
    cost: "右翼 +1.4 · 右转 −9%",
    preview: "rightWing",
    add: { wingspan: 1.4 },
    multiply: { rightTurn: 0.91, leftTurn: 1.03 },
    parts: [{ kind: "turret", slot: "rightWing", health: 32, weight: 14 }],
    weapons: ["wing_turret"],
  },
  {
    id: "heavy_armor",
    name: "重型装甲",
    rarity: "rare",
    tag: "防御",
    description: "机身和翼根覆盖厚装甲，降低部件伤害传递。",
    benefit: "生命 +75 · 伤害传递 −20%",
    cost: "加速 −14% · 转向 −10% · 体积 +12%",
    preview: "center",
    add: { health: 75, radius: 0.12 },
    multiply: { acceleration: 0.86, turnRate: 0.9, damageTransfer: 0.8 },
    parts: [{ kind: "armor", slot: "center", health: 55, weight: 22 }],
  },
  {
    id: "pressure_engine",
    name: "高压发动机",
    rarity: "rare",
    tag: "动力",
    description: "延长喷口、增强尾焰，以能耗换取强劲推进。",
    benefit: "加速 +28% · 极速 +1.5",
    cost: "能耗 +20% · 发动机更脆弱",
    preview: "tail",
    add: { maxSpeed: 1.5 },
    multiply: { acceleration: 1.28, energyDrain: 1.2 },
    parts: [{ kind: "engine", slot: "tail", health: 22, vital: true, vitalBonus: .5 }],
  },
  {
    id: "twin_tail",
    name: "双尾防御组",
    rarity: "epic",
    tag: "防御",
    description: "分叉机尾安装双后向炮，阻击背后的追猎机。",
    benefit: "生命 +30 · 双联后向炮",
    cost: "加速度 −8% · 机尾 +1",
    preview: "tail",
    add: { health: 30, length: 1 },
    multiply: { acceleration: 0.92 },
    parts: [{ kind: "tailGun", slot: "tail", health: 35 }],
    weapons: ["nose_cannon_pair"],
  },
  {
    id: "reactor",
    name: "过载核心",
    rarity: "epic",
    tag: "能量",
    description: "中央发光核心与散热环，让能量恢复更快。",
    benefit: "能量 +45 · 恢复 +35% · 射速 +8%",
    cost: "满油门能耗 +18%",
    preview: "center",
    add: { energyMax: 45 },
    multiply: { energyRecover: 1.35, fireRate: 1.08, energyDrain: 1.18 },
    parts: [{ kind: "reactor", slot: "center", health: 35 }],
  },
  {
    id: "modular_frame",
    capacityContribution: 3,
    name: "模块化机架",
    rarity: "epic",
    tag: "结构",
    description: "外露连接梁释放三个额外挂点，保护已安装部件。",
    benefit: "挂点 +3 · 伤害传递 −15%",
    cost: "机身 +0.5 · 转向 −3%",
    preview: "center",
    add: { length: 0.5 },
    multiply: { damageTransfer: 0.85, turnRate: 0.97 },
    parts: [{ kind: "frame", slot: "center", health: 45 }],
  },
  {
    id: "rocket",
    name: "翼下火箭巢",
    rarity: "rare",
    tag: "火力",
    description: "外挂四联火箭，爆炸能波及相邻目标。",
    benefit: "四枚齐射 · 2.2m 范围爆炸",
    cost: "转向 −5% · 翼下体积增大",
    preview: "leftWing",
    multiply: { turnRate: 0.95 },
    parts: [{ kind: "rocket", slot: "leftWing", health: 24 }],
    weapons: ["rocket_pod"],
  },
  {
    id: "napalm",
    unique: true,
    name: "凝固汽油弹舱",
    rarity: "rare",
    tag: "轰炸",
    description: "用持续五秒的火焰封锁地面区域。",
    benefit: "投弹改为燃烧区域 · 28伤害/秒",
    cost: "投弹冷却变为 8秒",
    preview: "bottom",
    parts: [{ kind: "bombBay", slot: "bottom", health: 30 }],
  },
  {
    id: "ammo",
    name: "强化弹药箱",
    rarity: "common",
    tag: "火力",
    description: "安装额外弹药盒，提高所有空中武器输出。",
    benefit: "武器伤害 +12%",
    cost: "转向 −2%",
    preview: "top",
    multiply: { damage: 1.12, turnRate: 0.98 },
    parts: [{ kind: "ammo", slot: "top", health: 20 }],
  },
  {
    id: "cooler",
    name: "能量冷却鳍",
    rarity: "common",
    tag: "能量",
    description: "机身增加散热鳍片，缩短下一次加速的等待。",
    benefit: "能量恢复 +15% · 上限 +10",
    cost: "机身轮廓略微增大",
    preview: "center",
    add: { energyMax: 10 },
    multiply: { energyRecover: 1.15 },
    parts: [{ kind: "cooler", slot: "center", health: 22 }],
  },
  {
    id: "armor_belt",
    name: "快拆装甲带",
    rarity: "common",
    tag: "结构",
    description: "可快速更换的机身装甲带，持续提高结构强度。",
    benefit: "生命上限 +12",
    cost: "转向 −1%",
    preview: "center",
    add: { health: 12 },
    multiply: { turnRate: 0.99 },
    parts: [],
  },
];

const SHOP_TIER_BY_ID: Record<string, ShopTier> = {
  twin_mount: 2,
  stable_bomb_rack: 2,
  turret_fast_traverse: 2,
  left_wing_segment: 3,
  right_wing_segment: 3,
  left_engine: 3,
  right_engine: 3,
  giant_wing: 3,
  bomb_bay: 3,
  wing_turret: 3,
  tail_side_bay: 3,
  airship_gun_gallery: 3,
  float_pylon: 3,
  dual_engine: 4,
  heavy_armor: 4,
  modular_frame: 4,
  twin_tail: 4,
  reactor: 4,
  rocket: 4,
  napalm: 4,
};

// Keep the existing configuration readable while giving every enabled card a
// deterministic tier for the wave-gated shop.
for (const upgrade of UPGRADES) upgrade.shopTier ??= SHOP_TIER_BY_ID[upgrade.id] ?? (upgrade.rarity === "epic" ? 4 : upgrade.rarity === "rare" ? 2 : 1);

const ho229Bays = (["left", "right"] as const).flatMap((hand): Upgrade[] => {
  const label = hand === "left" ? "左" : "右";
  const slot = hand === "left" ? "leftWing" : "rightWing";
  const spar: PartRecipe = { kind: "wing", slot, health: 24, weight: 5 };
  return [
    { id: "ho229_" + hand + "_engine", name: label + "翼根发动机段", rarity: "common", tag: "动力",
      description: "在中央翼段与" + label + "主翼之间接入一段带单台喷气发动机的翼根。", benefit: "发动机 +1 · 加速度 +16% · 极速 +0.8",
      cost: "同侧翼展增加 · 能耗 +8%", preview: slot,
      wingBay: { insertion: "root-before", width: 1.05 }, parts: [spar, engine(slot)],
      add: { maxSpeed: .8 }, multiply: { acceleration: 1.16, energyDrain: 1.08 }, shopTier: 3 },
    { id: "ho229_" + hand + "_cannon", name: label + "外翼机炮段", rarity: "common", tag: "火力",
      description: "在" + label + "主翼与翼尖之间接入一段带单门前射机炮的翼段。", benefit: "新增一门独立航空机炮",
      cost: "同侧翼展增加 · 占用武器挂点", preview: slot,
      wingBay: { insertion: "tip-before", width: .58 }, capacityContribution: 1, parts: [spar, { kind: "cannon", slot, health: 22, weight: 4 }],
      weapons: ["ww2_autocannon"], shopTier: 3 },
  ];
});
export const HO229_UPGRADES = [...ho229Bays,
  ...UPGRADES.filter(u => ["quick_feed", "low_drag", "armor_belt"].includes(u.id))];
export const upgradeById = (id: string) => UPGRADES.find(u => u.id === id) ?? ho229Bays.find(u => u.id === id);

export const refitStructureLength = (upgrade: Upgrade, geometryProfile?: string) =>
  geometryProfile === "fokkerDr1" && (upgrade.id === "left_wing_segment" || upgrade.id === "right_wing_segment")
    ? 1
    : upgrade.structureLength;

export const FOKKER_REFIT_IDS = [
  "quick_feed", "left_wing_segment", "right_wing_segment",
  "left_engine", "right_engine", "radiator", "cooling_loop", "ammo",
  "heavy_armor", "armor_belt", "bomb_bay",
] as const;

export const FOKKER_UPGRADES = UPGRADES
  .filter((upgrade) => FOKKER_REFIT_IDS.some((id) => id === upgrade.id))
  .map((upgrade): Upgrade => {
    if (upgrade.id === "left_engine" || upgrade.id === "right_engine")
      return { ...upgrade, add: { maxSpeed: upgrade.add?.maxSpeed } };
    if (upgrade.id === "heavy_armor")
      return {
        ...upgrade,
        add: { health: 55 },
        description: "在座舱两侧安装铆接护板，降低部件伤害传递。",
        benefit: "生命 +55 · 伤害传递 −20%",
        cost: "加速 −14% · 转向 −10%",
      };
    return upgrade;
  });

const positiveInteger = (value: number) => Number.isSafeInteger(value) && value > 0;
const positiveLength = (value: number) => Number.isFinite(value) && value > 0;

export function validateUpgrade(upgrade: Upgrade): string[] {
  const errors: string[] = [];
  if (!/^[a-z][a-z0-9_]*$/.test(upgrade.id)) errors.push("invalid upgrade ID");
  if (!positiveInteger(upgradePrice(upgrade))) errors.push("invalid upgrade price");
  if (upgrade.shopTier === undefined || ![1, 2, 3, 4].includes(upgrade.shopTier)) errors.push("invalid shop tier");
  if (upgrade.stackLimit !== undefined && (!positiveInteger(upgrade.stackLimit) || upgrade.unique))
    errors.push("invalid upgrade stack limit");
  if (upgrade.structureLength !== undefined && (!positiveLength(upgrade.structureLength) || !upgrade.parts.length))
    errors.push("invalid structure length");
  if (upgrade.wingBay && (!positiveLength(upgrade.wingBay.width) || !upgrade.parts.length))
    errors.push("invalid wing bay length");
  if (upgrade.capacityContribution !== undefined && (!positiveInteger(upgrade.capacityContribution) || !upgrade.parts.length))
    errors.push("invalid weapon capacity contribution");
  for (const id of [...upgrade.requires ?? [], ...upgrade.conflicts ?? []])
    if (id === upgrade.id || !upgradeById(id)) errors.push("invalid dependency " + id);
  for (const id of upgrade.weapons ?? [])
    if (!Object.hasOwn(WEAPONS, id)) errors.push("unknown weapon " + id);
  return errors;
}

export function upgradeConfigDiagnostics(frames: readonly Airframe[]) {
  const diagnostics: { id: string; errors: string[] }[] = [];
  for (const upgrade of [...UPGRADES, ...ho229Bays, ...FOKKER_UPGRADES]) {
    const errors = validateUpgrade(upgrade);
    if (errors.length) diagnostics.push({ id: upgrade.id, errors });
  }
  for (const frame of frames) {
    const errors: string[] = [];
    for (const [id, limit] of Object.entries(frame.upgradeStackLimits ?? {})) {
      const upgrade = upgradeById(id);
      if (!upgrade || upgrade.unique || !positiveInteger(limit))
        errors.push("invalid stack limit for " + id);
    }
    if (errors.length) diagnostics.push({ id: frame.id, errors });
  }
  return diagnostics;
}
