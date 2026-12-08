## MODIFIED Requirements

### Requirement: Aircraft flight envelopes and pilot roles

空中敌人的速度范围、加速度、转向响应、最大倾角和加力能力 MUST 来自机型、当前装配与受损状态。飞行员 MUST 在此包线内通过控制意图选择接近航线、攻击速度和脱离动作。普通飞行员和王牌的行为差异体现在切入时机、维持射界、受威胁时规避和失位后重新占位的决策上。

NPC 行为类型 MUST NOT 改写机型的飞行包线。普通敌人 MUST 不请求加力。精英敌人只能按其加力策略在短时切入、脱离或重新占位时偶尔请求加力。王牌敌人可以按策略频繁请求加力，但所有加力参数、能量消耗和性能结果仍 MUST 来自其机型和当前合法装配。

NPC 行为类型 MUST NOT 改写机型的飞行包线。普通敌人 MUST 不请求加力。精英敌人只能按其加力策略在短时切入、脱离或重新占位时偶尔请求加力。王牌敌人可以按策略频繁请求加力，但所有加力参数、能量消耗和性能结果仍 MUST 来自其机型和当前合法装配。

#### Scenario: Standard pilot and ace share an aircraft build

- **WHEN** 普通飞行员和王牌驾驶相同机型、相同装配且机况一致的飞机
- **THEN** 两者使用相同飞行包线和自动武器规则，交锋差异来自各自选择的航线、油门、加力和维持射界的能力

#### Scenario: Regular pilot cannot boost

- **WHEN** 普通敌人驾驶具备加力能力的机型
- **THEN** 普通飞行员的控制意图始终将加力请求置为零，普通油门仍按该机型包线工作

#### Scenario: Elite and ace boost by pilot tier

- **WHEN** 精英或王牌驾驶具备加力能力的机型
- **THEN** 精英按冷却和触发场景偶尔使用加力，王牌按策略更频繁使用加力；两者不会获得机型装配之外的速度、加速度或能量参数

#### Scenario: Agile slow aircraft

- **WHEN** 飞行员驾驶适合低速转弯的侦察机或轻型格斗机进入近距离空战
- **THEN** 飞行员可利用该机型的低速转弯能力争取有利位置

#### Scenario: High-speed boom-and-zoom aircraft

- **WHEN** 截击机或俯冲攻击机进入攻击阶段
- **THEN** 飞行员通过提高油门或使用该机型具备的加力能力获取攻击速度，攻击结束后继续掠过并拉开距离，向玩家暴露可读的反击窗口

#### Scenario: Slow attack aircraft

- **WHEN** 轰炸机执行横穿或区域攻击
- **THEN** 飞行员按当前机型的包线维持任务航线，优先取得路线上的攻击机会

#### Scenario: Regular pilot cannot boost

- **WHEN** 普通敌人驾驶具备加力能力的机型
- **THEN** 普通飞行员的控制意图始终将加力请求置为零，普通油门仍按该机型包线工作

#### Scenario: Elite and ace boost by pilot tier

- **WHEN** 精英或王牌驾驶具备加力能力的机型
- **THEN** 精英按冷却和触发场景偶尔使用加力，王牌按策略更频繁使用加力；两者不会获得机型装配之外的速度、加速度或能量参数
