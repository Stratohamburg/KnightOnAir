## MODIFIED Requirements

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
