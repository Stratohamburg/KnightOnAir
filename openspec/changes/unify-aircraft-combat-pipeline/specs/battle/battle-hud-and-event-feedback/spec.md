# Spec Delta

## MODIFIED Requirements

### Requirement: Threat awareness

HUD MUST 通过雷达、边缘指示、攻击状态和开火告警表达屏幕外威胁，不依赖持续瞄准线。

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

#### Scenario: Lock warning clears without a launch

- **WHEN** 敌方挂点开始积累锁定，随后因目标规避而失锁且没有发射
- **THEN** HUD 随锁定进度更新并清除预警。开火告警仍由实际开火事件触发
