# Proposal

## Why

同机型敌机仍会从角色模板取得另一套飞行与挂载数据。即使回放敌机直接引用玩家机型，开火、锁定和弹着仍走阵营分支，导致同一装配在实战中表现不同，敌机长时间保住射界时仍只有零星齐射。主规格已明确共享规则，本变更把它们接入正常出击路径。

## What Changes

- 玩家、空中 NPC 和回放按机型 ID 复用基础构型与装配入口。战役和自由巡航可通过改装 ID 预设敌机装配，复用现有兼容性校验和改装效果。
- 玩家输入与 NPC 分别控制飞行。追猎机根据间距和闭合速度选择继续占位、侧向掠过或重新切入，导演按实际机型能力选入口与编组。
- 自动武器按挂点独立捕获目标、转动炮塔、锁定和开火。相同挂点与目标条件产生相同的射击节奏，锁定预警在发射前随实际锁定进度出现。
- 双方共用弹着、投放后的运动、爆炸和火区结算。接触伤害与玩家受击保护由会话或遭遇规则指定，计分、掉落和任务进度消费结算结果。

## Capabilities

### New Capabilities

### Modified Capabilities

- `world/combat-content-and-eras` 约定战役与自由巡航使用共享机型和已登记装配。
- `battle/aircraft-refit` 约定敌机预装、校验失败与实例隔离。
- `battle/air-combat-behavior` 约定实际构型与可恢复射界决定尾追、换位和脱离。
- `battle/encounter-director` 约定进场与编组如何适配机型能力。
- `battle/weapons-targeting-and-bombing` 统一自动开火、炮塔、锁定、弹着和投放后的结算。
- `battle/aircraft-damage` 约定接触伤害和受击保护接入共享伤害流程。
- `battle/battle-hud-and-event-feedback` 约定锁定预警和实际开火事件的关系。

## Impact

主要涉及 `src/data/combatants.ts`、`src/data/eraEnemies.ts`、战役装配、`AirframeActor.ts`、`RefitRules.ts`、`Controllers.ts` 和 `World.ts`。继续通过现有模型工厂、挂点、战斗事件和内容库呈现。验收覆盖常规玩家出击、自由巡航、战役和回放，重点比较同机型同装配的发射与命中序列，以及一快一慢机型的交锋。
