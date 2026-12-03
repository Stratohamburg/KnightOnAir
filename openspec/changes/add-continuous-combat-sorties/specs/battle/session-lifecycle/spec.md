## MODIFIED Requirements

### Requirement: Starter sortie

教学战役 MUST 默认选择第 01 关「黎明草甸」，该关座机为福克 Dr.I（`heron_09`）。新档案 MUST 默认装备并解锁福克 Dr.I。

#### Scenario: Launch the first sortie

- **WHEN** 新档案或已装备其他机体的旧档案进入教学战役并使用默认教学关出击
- **THEN** 出击页、准备页和战斗 HUD 显示「黎明草甸」，玩家在该关操控配有双联同步机枪的福克 Dr.I

#### Scenario: Choose another mission

- **WHEN** 玩家通过出击页的「选关」按钮改选关卡
- **THEN** 预览、出击过渡、战斗 HUD 和敌群使用所选关卡，第二至第四关使用当前装备机体及其兼容强化。选择关卡不改写存档中的装备

### Requirement: Tutorial campaign and combat sorties

原有战役的全部 20 关 MUST 作为可重玩的教学内容保留，各关沿用原 ID、顺序、目标、座机与挂载规则、成败条件和已有完成记录。正式副本 MUST 可独立出击，以连续敌群、主动改装和终局战斗构成一局。自由巡航继续按其模式规则运行。

#### Scenario: Replay a tutorial

- **WHEN** 玩家重玩中继站防守、护航或投弹教学
- **THEN** 原目标和已有进度可读取，教学按原规则推进，正式副本的持续增援不会进入该关

#### Scenario: Play a regular combat sortie

- **WHEN** 玩家选择正式副本
- **THEN** 系统加载对应时代的波次编排，普通阶段按模拟时间推进，最终指定首领被击毁即结算；其余普通敌人和进店次数均不影响胜利

### Requirement: Battle phase transitions

战斗 MUST 支持普通战斗、轰炸、主动改装商店、升级安装、暂停、死亡和结算阶段，并且每个阶段只能通过定义的动作进入或退出。使用波次经济时，普通波次到时 MUST 自动推进；玩家主动进入商店时才因购物暂停模拟。

#### Scenario: Enter bombing mode

- **WHEN** 玩家在普通战斗中切换轰炸模式并具有兼容的轰炸挂载
- **THEN** 世界进入轰炸阶段并使用轰炸规则更新玩家和准心

#### Scenario: Timer ends normal wave

- **WHEN** 普通波次达到配置的持续时间
- **THEN** 世界结束该波次，不要求清空所有敌人，回收未拾取金币并继续飞行

#### Scenario: Visible clear does not end normal wave

- **WHEN** 玩家在普通波次计时结束前击毁当前画面中的全部敌人
- **THEN** 世界继续推进当前波次并允许后续敌人生成，不提前进入商店

#### Scenario: Shop blocks next wave

- **WHEN** 世界处于主动改装商店或安装改装状态
- **THEN** 敌人、投射物、风场、冷却、金币寿命和波次计时停止，下一波不会开始

#### Scenario: Resume current flight

- **WHEN** 玩家离开主动改装商店
- **THEN** 世界退出商店阶段，恢复此前的空战或轰炸、原有实体和战斗计时

#### Scenario: Normal boss defeat ends final wave

- **WHEN** 普通模式下最终 Boss 被击毁
- **THEN** 世界跳过后续普通敌群和商店，进入结算阶段

#### Scenario: Endless boss does not end immediately

- **WHEN** Endless 模式下最终 Boss 被击毁
- **THEN** 世界继续当前 Boss 波直到时长结束，再进入后续 Endless 波次

#### Scenario: Death reaches result

- **WHEN** 玩家生命归零
- **THEN** 世界先进入死亡阶段，经过固定死亡时长后进入结算并停止战斗时间

### Requirement: Pause freezes simulation

暂停、主动改装商店和升级安装期间，战斗时间、波次计时、敌人、投射物、风场、拾取物、金币寿命、准心稳定度和冷却 MUST 停止推进。

#### Scenario: Pause and resume

- **WHEN** 玩家暂停战斗并等待一段真实时间后恢复
- **THEN** 世界时间只增加恢复后的模拟时间，不产生追赶跳变

#### Scenario: Upgrade preserves phase

- **WHEN** 玩家在轰炸阶段打开升级并完成一次选择
- **THEN** 世界恢复到轰炸阶段并保留升级前的战斗状态

#### Scenario: Intermission preserves wave result

- **WHEN** 玩家在主动改装商店中等待或操作一段真实时间
- **THEN** 当前波次结果、回收金币、候选和商店刷新状态保持不变，世界时间不增加
