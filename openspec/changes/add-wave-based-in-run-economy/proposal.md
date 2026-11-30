# Proposal

## Why

现行主规格已经确认了金币掉落、固定时长波次、波末商店、按波次商店层级、精英宝箱和局内外货币分层，但运行时代码仍保留 XP、等级、升级次数和旧的即时改装入口。现在需要一个独立的实现变更，把已确认的主规格落实到模拟、商店、HUD、结算和存档流程中。

## What Changes

- 用敌机、气球和可奖励固定目标的击毁金币掉落替代命中奖励，保证同一目标只结算一次基础金币。
- 支持金币在击毁区域周围散落、吸附、拾取和波末回收，避免未拾取金币无反馈丢失。
- 将普通波次结束条件定义为固定时长，不要求清空敌人，也不允许未结束的波次提前进入商店。
- 增加波末结算和商店阶段，处理金币回收、目标结算、改装候选、购买、刷新和锁定。
- 按已完成波次开放商店层级，采用第 1、2、4、8 波分别开放 T1、T2、T3、T4 的节奏。
- 用金币购买当前商店层级的合法飞机改装、武器、系统强化和刷新操作。
- 增加精英宝箱奖励，提供稀有改装、特殊武器、重复改装合并机会或大额金币。
- 区分普通波次和 Boss 波。普通模式 Boss 被击毁后直接结算，Endless 模式继续完成 Boss 波后进入后续波次。
- 第一版移除 XP、等级和升级次数对局内购买与商店解锁的作用。HUD 聚焦本局金币、波次、商店层级和精英宝箱状态。
- 明确局内金币与局外货币的结算边界，避免本局购买预算和永久成长货币混用。

## Capabilities

### New Capabilities

None. The behavior has already been synchronized into the existing main specifications before this implementation proposal was created.

### Modified Capabilities

None. This change implements the current main specifications and does not introduce a new behavior contract.

## Impact

- 模拟层将影响 `World` 的波次计时、敌人清理、金币拾取、波末回收、商店状态、精英宝箱和 Boss 结束条件。
- 数据层将为敌机、固定目标、升级和波次增加奖励、商店层级和精英奖励配置。
- HUD 和事件层将增加波次、商店、金币和宝箱事件，并复用现有暂停、升级、拾取和击毁反馈入口。
- 改装逻辑将从“升级次数消费”调整为“波次层级合法性加金币支付”，同时保留现有飞机工厂、挂点、部件损伤和构型应用逻辑。
- 现有 XP、等级和 `upgradesAvailable` 实现需要在后续实施中移除或隔离为可选驾驶员成长实验。本变更只负责实现和验证已确认的主规格，不在 proposal 阶段修改实现代码。
