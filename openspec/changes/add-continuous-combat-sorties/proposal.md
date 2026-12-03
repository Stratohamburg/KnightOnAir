# 正式副本与连续波次空战

## Why

现有 20 关适合练习操作与任务目标。正式出击需要让玩家在一场连续交锋里完成反追、击毁和改装，并用提前清敌赢得的时间决定下一次接敌位置。

## What Changes

- 将原关卡作为完整教学战役保留，沿用关卡 ID、完成记录、座机与目标。正式副本独立出击，击落指定首领即胜。
- 正式副本以固定步模拟时间分批放行，每批 1–4 架，多批可共存。全场针对玩家的追猎机连同已预留名额最多 4 架。编队按任务、护航、横穿与追猎职责接近，给玩家可辨认的来向。
- 提前清敌保留下一窗口前的整备时间。连续截击与精英交锋分别检验转火和持续输出，同构型敌机重现以供玩家比较改装成效。
- **BREAKING** 使用波次经济的出击取消到时清敌、自动进店和关店推进。阶段自动回收金币与解锁层级，玩家主动改装后继续原来的空战或轰炸。

## Capabilities

### New Capabilities

本次复用既有能力目录。

### Modified Capabilities

- `battle/session-lifecycle` 教学、正式副本与自由巡航的出击及结算。
- `battle/encounter-director` 时间窗口、角色编队、预算与接敌提前量。
- `battle/in-run-progression` 连续阶段、金币、层级与主动商店。
- `battle/aircraft-refit` 货位、锁定、刷新及安装合法性。
- `battle/battle-hud-and-event-feedback` 来向预告及非阻断阶段提示。

## Impact

涉及出击选择、World 固定步状态机、波次配置、生成队列、改装货架、雷达与相关回归测试。承接 add-sortie-campaign-and-environment 的教学内容及 add-wave-based-in-run-economy 的金币与候选系统。当前工作区已在五份主规格中记录目标行为，本变更将相关行为归集为同一轮实施和验收的依据。
