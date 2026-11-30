# Spec Delta

## MODIFIED Requirements

### Requirement: Director and pilot boundary

导演和战役遭遇 MUST 通过机型 ID、可选的已登记装配或改装预设引用，以及飞行员 profile 指定出场单位，并负责刷新时机、编组、入口位置和预算。单位生成后，NPC 飞行员 MUST 根据自身角色和实时相对几何持续控制接近、占位、规避、脱离和重新切入。任务可以提供优先目标，该目标仍须满足统一的武器规则。

#### Scenario: Spawned aircraft owns its behavior

- **WHEN** 导演完成一架空中单位的安全生成
- **THEN** 该单位使用所选机型和装配作为初始构型，由自身飞行员策略决定目标点、油门和加力。自动武器按各自挂点条件工作

#### Scenario: Director does not overwrite a maneuver

- **WHEN** 空中 NPC 正在执行尾追、交会、脱离或护航动作
- **THEN** 导演只更新遭遇生命周期和预算，不直接改写 NPC 的位置、速度、航向或当前动作

### Requirement: Configured air-combat behavior

空中敌人 profile MUST 定义攻击窗口、脱离距离、重新切入距离、目标提前量和受损逃逸阈值等飞行员决策参数。导演 MUST 按已解析的机型和装配能力选择适合追击、拦截、护航、俯冲、横穿或区域攻击的角色和入口。

#### Scenario: Air enemy attack cycle

- **WHEN** 空中敌人进入攻击距离和攻击角
- **THEN** 敌人按照 profile 进入 attacking，完成攻击窗口后进入 breaking，拉开距离后重新进入巡航或攻击

#### Scenario: High-speed interceptor

- **WHEN** 截击机或俯冲机进入攻击阶段
- **THEN** 其攻击速度高于巡航速度，并在攻击结束后保持脱离航向，不直接黏在玩家尾部

#### Scenario: Low-speed bomber

- **WHEN** 轰炸机执行路线攻击
- **THEN** 轰炸机沿横穿或 standoff 目标点移动，不使用普通追猎机的直接尾随逻辑

#### Scenario: Tail hunter wave

- **WHEN** 导演生成普通空中波次，且候选追猎机构型能从后方或侧后方的安全入口建立有效闭合
- **THEN** 至少一个追猎机从该方向进入，保留可读的尾后接近路线
- **AND** 同波其他单位采用侧向、截击或支援航线，保留不同的威胁来向

#### Scenario: Spawn remains safe for rear entry

- **WHEN** 后方或侧后方候选点位于当前视野、越过边界或与现存空中单位过近
- **THEN** 导演拒绝该点并在请求有效期内尝试其他安全入口

#### Scenario: Aircraft cannot close from a rear entry

- **WHEN** 候选飞机的实际飞行包线和候选入口无法让它从后方接近正常巡航的目标
- **THEN** 导演采用可行的侧向交会入口或改用时代池内适合该入口的角色和机型，继续遵守安全间隔和生成预算
