# battle/in-run-progression Specification

## Purpose

定义一局战斗内部的金币奖励、波次推进、主动改装商店、精英宝箱和结算循环。局内成长以金币购买飞机改装，以波次编号解锁商店层级，以精英奖励制造阶段性构筑跃迁。

## Requirements

### Requirement: Destruction rewards create gold drops

战斗 MUST 为敌机、气球和其他可奖励固定目标的击毁提供确定性的金币奖励。金币 MUST 在目标击毁区域周围散开，散开数量和范围由奖励价值配置决定。基础金币奖励 MUST 在一次目标击毁确认时结算，不能因同一目标受到多次命中、持续伤害或爆炸影响而重复生成。

#### Scenario: Enemy aircraft reward

- **WHEN** 玩家击毁一架有效敌机
- **THEN** 世界按目标奖励配置在击毁区域生成金币，增加击毁统计和分数，并产生击毁事件

#### Scenario: Fixed target reward

- **WHEN** 玩家击毁一个气球或其他配置为可奖励的固定目标
- **THEN** 世界在目标击毁区域生成对应金币，并产生目标完成或击毁事件

#### Scenario: One destruction reward per target

- **WHEN** 同一目标受到多次命中、持续伤害、爆炸或多炮位攻击后归零
- **THEN** 世界只结算一次基础金币奖励

### Requirement: Gold drops are collectible and recoverable

金币 MUST 使用有界拾取物池。金币 MUST 支持散开、寿命、吸附半径和拾取半径。玩家拾取金币后 MUST 增加本局金币和对应分数。波次结束时仍在场的金币 MUST 进入回收仓或等价的波末回收状态，价值不能在没有反馈的情况下丢失。

#### Scenario: Collect gold near destruction area

- **WHEN** 玩家进入金币吸附或拾取范围
- **THEN** 金币向玩家吸附并计入本局余额，HUD 和拾取事件同步更新

#### Scenario: Recover uncollected gold at wave end

- **WHEN** 普通波次计时结束且场上仍有未拾取金币
- **THEN** 未拾取金币进入回收仓并在波末结算中计入本局余额

#### Scenario: Pickup capacity

- **WHEN** 场上拾取物已经达到容量上限
- **THEN** 新的补给不会无限累积，金币价值按配置并入已有实体或进入回收记录

### Requirement: Continuous timed waves

正式副本和使用波次经济的自由巡航 MUST 按模拟时间推进普通波次。边界到达时 MUST 一次性结算未回收金币、记录进度、切换阶段配置并保持当前飞行模式。存活敌人和在途弹药继续运行。

#### Scenario: Pursuit crosses a boundary

- **WHEN** 普通波次到时，玩家正在反追一架受损普通敌机
- **THEN** 同一敌机保留位置、机况和交战状态，在途弹药继续飞行，玩家保持控制

#### Scenario: Clear sky before the boundary

- **WHEN** 玩家提前清空当前敌群
- **THEN** 导演按当前阶段继续运行，商店保持关闭

### Requirement: Player opens the in-run shop

从首个阶段开始，玩家在使用波次经济的空战或轰炸中 MUST 能主动打开改装商店，无需脱战、到达补给点、升级次数或足额金币。商店和安装期间暂停模拟，离开后 MUST 恢复原飞行模式。

#### Scenario: Inspect and return

- **WHEN** 玩家查看候选，返回战斗，并在同一阶段再次打开商店
- **THEN** 未购买的候选、锁定项和刷新费用保持原状态；开关商店不扣款、不回收金币、不推进波次

#### Scenario: Skip every shop

- **WHEN** 玩家从未打开商店并达成当前模式的胜利条件
- **THEN** 直接结算；教学战役按原任务目标结算，无尽模式按其续波规则推进

### Requirement: Wave-based shop unlocks

商店 MUST 按已完成波次解锁候选层级。开局 MUST 提供 T1 候选。第 2 波商店 MUST 开放 T2。第 4 波商店 MUST 开放 T3。第 8 波商店 MUST 开放 T4。普通阶段推进时 MUST 保留合法锁定项，其余货位按新阶段更新一次，刷新计数归零。未达到波次条件的高层级候选 MUST 不得通过随机刷新出现。

#### Scenario: Unlock T2 after wave 2

- **WHEN** 玩家完成第 2 波并进入商店
- **THEN** 候选池允许 T1 和 T2，T3 与 T4 仍然不可出现

#### Scenario: Unlock T3 after wave 4

- **WHEN** 玩家完成第 4 波并进入商店
- **THEN** 候选池允许 T1、T2 和 T3，T4 仍然不可出现

#### Scenario: Unlock T4 after wave 8

- **WHEN** 玩家完成第 8 波并进入商店
- **THEN** 候选池允许 T1 至 T4

### Requirement: Scout reinforcement experience

正式副本 MUST 对侦察机及其增援按实际击毁实例结算各自配置的经验，每架最多一次。

#### Scenario: Partial reinforcement kills

- **WHEN** 呼叫两架援机后仅击落一架
- **THEN** 只获得该次击毁对应的经验；呼叫、未击毁的援机和绕行均不改变击毁经验

### Requirement: Gold pays for in-run refits

局内金币 MUST 用于购买当前商店层级中合法的飞机改装、刷新候选和需要付费的商店操作。确认安装时 MUST 再次校验候选合法性和金币余额。金币不足时 MUST 保留候选预览，且不得改变金币、飞机构型或商店层级。

#### Scenario: Buy a legal refit

- **WHEN** 玩家在主动改装商店确认一张已解锁且价格不高于当前余额的改装
- **THEN** 世界扣除对应金币，应用改装并更新飞机结构、挂点、武器、操控和碰撞数据

#### Scenario: Cannot buy without enough gold

- **WHEN** 玩家确认一张价格高于当前余额的改装
- **THEN** 世界拒绝安装并保留金币、候选和当前飞机构型

#### Scenario: Reroll costs gold

- **WHEN** 玩家在当前主动改装商店刷新候选
- **THEN** 世界按当前波次和本波刷新次数扣除刷新费用，并生成新的合法候选

### Requirement: Elite chest rewards

精英敌人或配置为精英奖励来源的目标 MUST 能够生成精英宝箱。精英宝箱 MUST 在领取时提供一次高价值奖励。奖励可以是稀有改装、特殊武器、重复改装合并机会或大额金币。精英宝箱 MUST 不提前开启尚未达到波次解锁条件的普通商店层级，除非奖励配置明确允许该例外。

#### Scenario: Elite drops a chest

- **WHEN** 玩家击毁精英敌人
- **THEN** 世界在击毁区域生成一个精英宝箱或生成明确的待领取精英奖励事件

#### Scenario: Claim elite chest

- **WHEN** 玩家领取精英宝箱
- **THEN** 世界发放一次配置的高价值奖励，更新 HUD 和奖励事件，并防止同一宝箱重复领取

### Requirement: Boss wave completion

最终 Boss 波 MUST 与普通波次区分处理。普通模式下，Boss 被击毁后 MUST 结束 Boss 波并进入结算。Endless 模式下，Boss 被击毁后 MUST 不立即结束 Boss 波，而是继续到 Boss 波时长结束并进入后续 Endless 波次。

#### Scenario: Boss defeat ends normal run

- **WHEN** 普通模式下最终 Boss 被击毁
- **THEN** 世界结束 Boss 波并进入结算，不再生成普通敌群或新的商店内容

#### Scenario: Endless boss continues its wave

- **WHEN** Endless 模式下最终 Boss 被击毁
- **THEN** Boss 波继续运行至配置时长，之后进入 Endless 波次

### Requirement: Run result aggregation

一局结束时，系统 MUST 提供分数、局内金币、精英宝箱数量或奖励摘要、击毁数、完成波次、时间和构型摘要供结算读取。局内金币转入局外货币 MUST 按持久化规格单独处理。

#### Scenario: Complete sortie result

- **WHEN** 玩家返航、Boss 胜利或飞机坠毁进入结算
- **THEN** 结算显示本局统计和局内外货币的明确分层
