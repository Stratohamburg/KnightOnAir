# Spec Delta

## MODIFIED Requirements

### Requirement: Shared air control model

玩家、空中敌人和需要重放的空中实体 MUST 使用同一个空中运动积分器、同一套 AirMotionState 和同一种 ControllerIntent 飞行输入。玩家输入、AI 和回放各自产生目标航向、油门、加力或刹车意图，飞行积分器统一推进位置、速度和航向。自动武器按独立的挂点规则运行，主动投放武器由控制者提交投放请求。

#### Scenario: Enemy uses player flight control

- **WHEN** 空中敌人需要追击、拦截、护航或脱离
- **THEN** 敌人使用同一套规则解释其机体配置、控制意图和损伤状态，推进加速、巡航、滚转和转向

#### Scenario: AI changes throttle intent

- **WHEN** AI 从巡航阶段进入攻击或脱离阶段
- **THEN** AI 改变油门或加力意图，由共享飞行模型自然产生加速、减速和速度保持

#### Scenario: Damaged enemy flight

- **WHEN** 敌人的机翼、尾翼或发动机受到损伤
- **THEN** 同一套 ControlDamage 修正同时影响玩家和敌人的升力、推力、滚转响应、转向权限和稳定性

#### Scenario: Identical flight inputs

- **WHEN** 玩家、空中 NPC 和回放实体具有相同初始飞行状态、机体配置、损伤、风场和逐步控制意图
- **THEN** 三者在固定步进下得到一致的航向、滚转、位置、速度和加力储备

### Requirement: Air-combat state machine

空中敌人 MUST 使用可观察的有限状态机。状态至少包括 entering、cruising、attacking、breaking 和 fleeing。能进行机动空战的角色还 MUST 支持 defending。状态转换 MUST 由距离、相对速度、目标提前量、攻击角、攻击窗口和生命状态共同决定。

战术状态和动作计时器 MUST 用于飞行决策与威胁反馈。处于任一战术状态时，自动武器的开火、锁定和冷却仍由挂点规则决定。

#### Scenario: Enter attack window

- **WHEN** 敌人进入攻击距离并且预测目标位于可用攻击角
- **THEN** 敌人进入 attacking，使用攻击目标点和定义的攻击速度窗口

#### Scenario: Break after attack

- **WHEN** 攻击窗口结束、敌人超过目标或目标离开有效攻击角
- **THEN** 敌人进入 breaking，沿横向或预设脱离方向拉开距离，不立即重新指向玩家当前位置

#### Scenario: Re-enter combat

- **WHEN** 敌人在 breaking 中达到重新切入距离
- **THEN** 敌人进入 cruising 或 attacking，根据当前目标提前量重新建立攻击路线

#### Scenario: Flee after critical damage

- **WHEN** 敌人生命或关键机动部件低于 profile 定义的逃逸阈值
- **THEN** 敌人进入 fleeing，提高脱离油门并停止不必要的贴身追击

### Requirement: Aircraft flight envelopes and pilot roles

空中敌人的速度范围、加速度、转向响应、最大倾角和加力能力 MUST 来自机型、当前装配与受损状态。飞行员 MUST 在此包线内通过控制意图选择接近航线、攻击速度和脱离动作。普通飞行员和王牌的行为差异体现在切入时机、维持射界、受威胁时规避和失位后重新占位的决策上。

#### Scenario: Standard pilot and ace share an aircraft build

- **WHEN** 普通飞行员和王牌驾驶相同机型、相同装配且机况一致的飞机
- **THEN** 两者使用相同飞行包线和自动武器规则，交锋差异来自各自选择的航线、油门、加力和维持射界的能力

#### Scenario: Agile slow aircraft

- **WHEN** 飞行员驾驶适合低速转弯的侦察机或轻型格斗机进入近距离空战
- **THEN** 飞行员可利用该机型的低速转弯能力争取有利位置

#### Scenario: High-speed boom-and-zoom aircraft

- **WHEN** 截击机或俯冲攻击机进入攻击阶段
- **THEN** 飞行员通过提高油门或使用该机型具备的加力能力获取攻击速度，攻击结束后继续掠过并拉开距离，向玩家暴露可读的反击窗口

#### Scenario: Slow attack aircraft

- **WHEN** 轰炸机执行横穿或区域攻击
- **THEN** 飞行员按当前机型的包线维持任务航线，优先取得路线上的攻击机会

### Requirement: Tail pursuit role

普通追猎机 MUST 通过后方接近、尾后保持和失位脱离形成连续的空间关系。尾后保持时间、距离带、失位角度和脱离偏移 MUST 由敌人 profile 配置，玩家的转弯或加力 MUST 能够逐步破坏这段关系。

#### Scenario: Tail pursuit creates pressure

- **WHEN** 玩家以同代常用巡航速度直线飞行，追猎机从同向后方接近
- **THEN** 追猎机在有效武器距离内保持尾后位置一段可读时间，并产生至少一次有效攻击窗口

#### Scenario: Hunter closes on normal throttle

- **WHEN** 追猎机从后方接近使用常用普通油门直飞的同代玩家机
- **THEN** 距离超出尾后距离带时，追猎机使用机体包线内的闭合速度接近，在射击距离内根据间隔收油或减速
- **AND** 固定种子验收使用实际出击机体记录间距和首轮开火

#### Scenario: Hunter follows a small correction

- **WHEN** 玩家轻微转向且追猎机仍可恢复尾后射击角
- **THEN** 追猎机继续修正航线，暂时丢失射界时停火，并在超出可恢复条件后脱离

#### Scenario: Tail pursuit becomes a counterattack window

- **WHEN** 玩家持续转向或加力，追猎机失去尾后角度并进入脱离
- **THEN** 追猎机沿横向或超越航线拉开距离，玩家能够在其重新切入前建立反向追击窗口

#### Scenario: Threatened fighter defends

- **WHEN** 玩家在可机动敌机的后半球用可用武器形成射击威胁
- **THEN** 敌机执行一段可读的规避转弯并调整油门，威胁持续时可以反向规避，拉开射界后重新寻找交锋位置

#### Scenario: Hunter responds to a drop in player speed

- **WHEN** 玩家在尾追中收油，追猎机仍在接近
- **THEN** 飞行员按当前间距、闭合速度和自身减速能力选择维持尾后位置或沿可读的侧向航线掠过
- **AND** 当机体无法在安全间距内消除过快闭合时，脱离航线让玩家获得重新占位的机会
