# Spec Delta

## MODIFIED Requirements

### Requirement: Mount-aware weapon behavior

玩家与空中 NPC 的自动武器 MUST 使用同一固定步挂点执行流程。每个有效挂点按阵营、目标层、射程、当前射界、装配后的射速、部件状态和自身冷却独立工作。需要锁定的武器还须完成锁定。飞行员可以提出优先目标，目标仍须通过每个挂点的合法性检查。自动武器的发射条件不得包含控制者类型、AI 攻击阶段、额外开火指令、整机冷却或告警计时。

#### Scenario: Disabled mount

- **WHEN** 武器所属部件被禁用
- **THEN** 该武器不能继续发射，其他有效挂点仍可按规则工作

#### Scenario: Target layer filtering

- **WHEN** 武器目标层不包含当前目标层
- **THEN** 武器不会对该目标产生命中或锁定

#### Scenario: Automatic fire follows each mount's firing arc

- **WHEN** 合格敌对目标进入某个有效挂点的射程和射界
- **THEN** 挂点在冷却和锁定等条件就绪后自动开火，持续满足条件时按装配后的射速继续发射，射界内失去合格目标时停止发射新弹体

#### Scenario: Same automatic weapon on player and NPC aircraft

- **GIVEN** 两架飞机的机型、装配、挂点初始状态、部件状态和相对目标轨迹一致
- **WHEN** 在固定步下分别由玩家和 NPC 控制，即使 NPC 的战术阶段或告警状态发生变化
- **THEN** 对应挂点在相同的固定步发射，装上同一射速改装时产生相同的发射间隔变化

#### Scenario: Target boost affects automatic fire through geometry

- **WHEN** 目标加力，且仍在挂点配置的射程和射界内
- **THEN** 挂点继续按当前装配的冷却和锁定规则自动发射。目标因加力飞出射程或射界时，挂点停止向其发射

#### Scenario: Preferred mission target leaves the firing arc

- **GIVEN** 敌机的任务指定一个优先攻击目标
- **WHEN** 该目标离开挂点射界或不再属于武器允许的目标层
- **THEN** 该挂点停止向该目标发射，挂点按同一自动开火规则处理射界内仍然合格的目标

### Requirement: Turret traverse and firing arc

玩家与空中 NPC 的自动炮塔 MUST 在挂点的回转范围 `turretArc` 内，按配置的 `turnRate` 从当前炮位方向逐步转向目标。开火时从炮塔的实际世界姿态和其炮口射界 `arc` 判断发射条件，炮塔模型和枪口使用同一炮位状态。

#### Scenario: Turret tracks an off-boresight target

- **WHEN** 目标位于固定炮口的当前射界外、炮塔可回转的范围内
- **THEN** 炮塔按配置的速率转入射界，在满足发射条件后自动开火。若目标超出回转范围，该炮塔无法转过去开火

### Requirement: Player aim assistance

玩家武器 MUST 从自身射界内选择最接近挂点朝向的合格敌对目标。玩家与空中 NPC 的自动武器 MUST 使用同一套挂点瞄准规则预估短时提前量，从当前姿态下的枪口位置发射，并将初始方向限制在该挂点的射击扇形内。目标预测可供 NPC 选择飞行路线，玩家航向由飞行输入决定。

#### Scenario: Aim within the mount's firing arc

- **WHEN** 自动武器对横穿射界的敌机开火
- **THEN** 弹体初始方向向预测位置偏转；如果提前量或散射使发射方向超出射击扇形，发射方向限制在扇形边界

#### Scenario: Weapon aim does not steer the aircraft

- **WHEN** 敌机进入或离开玩家武器的射界
- **THEN** 炮位独立响应，玩家的飞行轨迹由飞行控制决定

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

### Requirement: Shared projectile and area damage resolution

玩家与空中 NPC 发射的同种弹药 MUST 经同一套弹道和命中结算流程。命中后按弹药配置和目标状态处理装甲与穿甲、穿透次数、弹射、爆炸、燃烧、减速和破甲。直接命中、爆炸和持续伤害区域 MUST 使用来源阵营与配置的目标层筛选对象，并将有效伤害交给共享机体伤害规则。

#### Scenario: The same projectile has the same contact behavior for both factions

- **GIVEN** 双方使用相同穿透、弹射或状态效果配置的弹药，目标的几何、机况和适用伤害规则一致
- **WHEN** 两边的投射物以相同条件命中各自合法目标
- **THEN** 直接伤害、后续穿透或弹射、状态效果及其持续时间一致

#### Scenario: Area damage follows its source faction and target layers

- **WHEN** 任一方的弹药爆炸或形成持续伤害区域，范围内有多个层级和阵营的单位
- **THEN** 按同一来源阵营判定、目标层、半径、伤害和持续时间规则处理。只有符合条件的敌对目标承受效果

### Requirement: Bombing envelope

玩家指令和 NPC 决策分别提供主动投放请求。空中飞机的投放 MUST 校验已装配的有效挂点、武器允许的目标层、投放包线和装填冷却。玩家投弹还按轰炸模式执行稳定度门槛和前向准心规则。

#### Scenario: Invalid bomb aim

- **WHEN** 地面落点位于飞机后方或超出前向微调锥
- **THEN** 投弹按钮保持不可用且不会生成炸弹

#### Scenario: Stable bomb drop

- **WHEN** 玩家进入轰炸模式并达到稳定门槛、目标位于有效包线且冷却结束
- **THEN** 系统生成具有固定落点的炸弹并开始冷却

#### Scenario: NPC payload request uses an installed mount

- **WHEN** 战役或 NPC 决策要求飞机投放炸弹或鱼雷
- **THEN** 只有装配中的有效挂点及其武器满足投放条件时才释放，投放记录保留挂点、来源阵营和落点或初始轨迹

### Requirement: Terrain-aware bomb result

双方投放同种武器后，MUST 使用同一套下落或行进、落点、范围伤害和持续火区规则。炸弹飞向投放时确定的世界坐标并按实际地表高度结算。适用的水面武器按其弹药与目标层规则推进和命中。

#### Scenario: Fixed landing point

- **WHEN** 任一方投放炸弹后继续移动飞机
- **THEN** 炸弹仍然落向投放时锁定的地面位置
