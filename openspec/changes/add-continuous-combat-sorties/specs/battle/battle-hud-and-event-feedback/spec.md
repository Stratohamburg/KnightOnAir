## MODIFIED Requirements

### Requirement: Threat awareness

HUD MUST 通过雷达、边缘指示、攻击状态和开火告警表达屏幕外威胁，不依赖持续瞄准线。正式副本的已生成来机进入探测范围时，雷达 MUST 按实际相对方位报告接触，符合现有条件时显示边缘提示。开火与锁定告警仍由对应战斗事件驱动。

#### Scenario: Player enters an enemy firing envelope

- **WHEN** 玩家进入敌方有效挂点的射程与当前射界
- **THEN** 己机靠近来敌的一侧显示朝向己机的红色双折角，脱离该挂点射界时移除其提示。锁定预警和实际开火告警仍由各自的模拟状态或事件驱动

#### Scenario: Off-screen attacker

- **WHEN** 空中敌人位于屏幕外且距离在边缘提示范围内
- **THEN** 雷达和边缘提示显示其相对方位，并按威胁优先级选择有限数量的提示

#### Scenario: Enemy attack state

- **WHEN** 空中敌人进入 attacking 或 breaking
- **THEN** HUD 显示与状态匹配的威胁提示，状态结束后清除或更新该提示。实际开火由挂点武器事件确认

#### Scenario: Enemy fire event

- **WHEN** 世界产生敌人开火或地面攻击事件
- **THEN** HUD 显示短促的战斗告警

#### Scenario: Incoming lock warning before launch

- **WHEN** 敌方挂点开始对玩家积累锁定
- **THEN** HUD 在发射前根据锁定状态显示预警。预警随失锁或发射更新，武器持续按挂点锁定和冷却规则推进

### Requirement: Combat event consumption

HUD 和音频系统 MUST 通过公开战斗事件消费击毁、金币掉落、金币拾取、金币回收、精英宝箱、波次结束、商店层级解锁、部件损伤、部件禁用、命中和告警，不直接修改模拟状态。

#### Scenario: Enemy hit

- **WHEN** 世界发出敌人命中事件
- **THEN** 场景播放与伤害类型匹配的局部命中特效和音频确认，HUD 不显示整机闪白

#### Scenario: Part disabled

- **WHEN** 世界发出部件禁用事件
- **THEN** HUD 显示对应部件损坏提示，音频播放短促的部件状态变化提示，且不会重复消费同一事件

#### Scenario: Enemy destroyed

- **WHEN** 世界发出敌人击毁事件
- **THEN** HUD 显示目标类型和分数，场景播放强于普通命中的爆炸、烟雾和碎屑反馈，反馈列表只保留最近三项

#### Scenario: Gold scattered after destruction

- **WHEN** 敌机、气球或固定目标被击毁并产生金币奖励
- **THEN** 场景在击毁区域显示金币散落，HUD 显示待拾取价值，且同一目标不重复产生基础奖励

#### Scenario: Wave completed

- **WHEN** 普通波次计时结束
- **THEN** HUD 以非阻断提示显示阶段进展、回收金币和开放层级。可负担合法候选时，改装入口给出轻提示；阶段和余额变化不得打开商店、抢占摇杆输入或遮蔽威胁告警
