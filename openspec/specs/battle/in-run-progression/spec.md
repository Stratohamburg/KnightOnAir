# battle/in-run-progression Specification

## Purpose

定义一局战斗内部的金币奖励、波次推进、波末商店、精英宝箱和结算循环。局内成长以金币购买飞机改装，以波次编号解锁商店层级，以精英奖励制造阶段性构筑跃迁。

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

### Requirement: Wave ends by duration

普通波次 MUST 使用固定时长作为结束条件。普通波次 MUST 不要求玩家击毁当前波次生成的全部敌人。当前画面没有敌人时，波次计时仍可继续，直到达到该波次时长。普通波次结束后，未击杀的普通敌人 MUST 不带入下一波，世界 MUST 进入波末结算和商店流程。

#### Scenario: Timer ends a normal wave

- **WHEN** 普通波次达到配置的持续时间
- **THEN** 世界结束当前波次，停止该波次的敌人生成，处理金币回收并进入波末商店

#### Scenario: Clearing visible enemies does not end wave

- **WHEN** 玩家在普通波次计时结束前击毁当前画面中的全部敌人
- **THEN** 波次继续运行并允许导演生成后续敌人，不能仅因当前画面清空而提前进入商店

#### Scenario: Enemies do not carry to next wave

- **WHEN** 普通波次计时结束时仍有敌人存活
- **THEN** 世界清理或结束这些普通敌人的当前波次状态，不把它们作为敌人实体带入下一波

### Requirement: Wave-end intermission

普通波次结束后 MUST 进入波末结算和商店阶段。系统 MUST 先回收金币、结算目标和掉落，再打开当前波次商店。玩家完成商店操作或主动开始下一波后，世界才可以进入下一波。商店阶段 MUST 暂停战斗模拟。

#### Scenario: Open shop after wave completion

- **WHEN** 普通波次计时结束
- **THEN** 世界依次完成金币回收和波次结算，打开三张当前合法改装候选，并暂停敌人、投射物、风场、冷却和战斗计时

#### Scenario: Shop blocks next wave

- **WHEN** 玩家仍在波末商店中浏览、刷新、锁定或安装改装
- **THEN** 下一波不会开始，当前波次结果和候选状态保持不变

#### Scenario: Start next wave after shop

- **WHEN** 玩家完成波末商店并选择开始下一波
- **THEN** 世界清理未锁定候选，进入下一波并按新波次配置生成敌群

### Requirement: Wave-based shop unlocks

商店 MUST 按已完成波次解锁候选层级。第 1 波商店 MUST 提供 T1 候选。第 2 波商店 MUST 开放 T2。第 4 波商店 MUST 开放 T3。第 8 波商店 MUST 开放 T4。未达到波次条件的高层级候选 MUST 不得通过随机刷新出现。

#### Scenario: Unlock T2 after wave 2

- **WHEN** 玩家完成第 2 波并进入商店
- **THEN** 候选池允许 T1 和 T2，T3 与 T4 仍然不可出现

#### Scenario: Unlock T3 after wave 4

- **WHEN** 玩家完成第 4 波并进入商店
- **THEN** 候选池允许 T1、T2 和 T3，T4 仍然不可出现

#### Scenario: Unlock T4 after wave 8

- **WHEN** 玩家完成第 8 波并进入商店
- **THEN** 候选池允许 T1 至 T4

### Requirement: Gold pays for in-run refits

局内金币 MUST 用于购买当前商店层级中合法的飞机改装、刷新候选和需要付费的商店操作。确认安装时 MUST 再次校验候选合法性和金币余额。金币不足时 MUST 保留候选预览，且不得改变金币、飞机构型或商店层级。

#### Scenario: Buy a legal refit

- **WHEN** 玩家在波末商店确认一张已解锁且价格不高于当前余额的改装
- **THEN** 世界扣除对应金币，应用改装并更新飞机结构、挂点、武器、操控和碰撞数据

#### Scenario: Cannot buy without enough gold

- **WHEN** 玩家确认一张价格高于当前余额的改装
- **THEN** 世界拒绝安装并保留金币、候选和当前飞机构型

#### Scenario: Reroll costs gold

- **WHEN** 玩家在当前波末商店刷新候选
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
