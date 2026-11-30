# Weapons Targeting and Bombing Delta

## MODIFIED Requirements

### Requirement: Locking and guided fire

玩家与空中 NPC 的锁定武器 MUST 按有效挂点、目标层、射界和距离积累每个挂点的锁定进度，并在失去条件时按武器配置衰减。完成锁定且冷却就绪后发射，弹体记录合法目标身份和发射时的预测方向。制导按弹体的目标身份和武器配置运行。普通辅助瞄准只调整初始发射方向。

#### Scenario: Lost lock decay

- **WHEN** 已锁定目标离开有效范围
- **THEN** 锁定进度按定义速率下降，并在再次满足条件时继续积累

#### Scenario: Guided projectile

- **WHEN** 锁定武器完成合法锁定并开火
- **THEN** 投射物记录目标并在生命周期内按制导规则追踪

#### Scenario: Maintain player steering while aiming a guided weapon

- **WHEN** 玩家用飞行输入使目标进入制导武器的射界
- **THEN** 武器自动积累锁定并在满足条件时发射，机体航向仍按玩家飞行输入推进

#### Scenario: Hostile lock develops before launch

- **WHEN** 敌方挂点开始对玩家积累锁定
- **THEN** 模拟在积累期间提供锁定预警。失去射界时进度按配置衰减，进度不足时该武器不发射
