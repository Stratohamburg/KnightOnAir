# battle/encounter-director Specification

## Purpose

定义局内敌人和战场目标如何按时代、阶段、预算、路线和空战行为进入战斗。导演控制波次规模和登场位置，空中敌人通过统一飞行模型形成可读的接近、攻击和脱离节奏。

## Requirements

### Requirement: Budgeted encounter spawning

导演生成敌人时 MUST 遵守普通空中单位、精英空中单位、地面与水面共享的预算，以及全场数量上限。

#### Scenario: Spawn cap

- **WHEN** 当前层级已经达到活动上限
- **THEN** 新的生成请求被延迟或丢弃，活动实体数量不会超过配置上限

#### Scenario: Existing opponents occupy the next stage budget

- **WHEN** 普通波次推进时，存活敌人已占满对应预算
- **THEN** 导演保留这些实例及其交战状态，新的普通增援仅在请求仍有效、预算和安全入口均允许时入场

#### Scenario: Era pool

- **WHEN** 世界处于某个时代的指定战斗阶段
- **THEN** 生成器只从该时代和阶段允许的敌人池中选择

### Requirement: Continuous pressure in regular combat sorties

正式副本每个常规编队 MUST 有 1–4 架成员并从实际入场开始计时。下批放行取本批截止与清场后 10 秒的较早时刻。暂停与购物冻结计时。清场只统计本批成员。

#### Scenario: Early and late clearance

- **WHEN** 限时 40 秒的一批分别在第 15 秒或第 38 秒清场
- **THEN** 下一常规批分别在第 25 秒或第 40 秒放行

#### Scenario: Overlapping batches

- **WHEN** 到时仍存活三架，新批四架且旧敌已在尾后
- **THEN** 新批照常放行，旧敌继续作战。约四架追猎机为正常进度的编排目标，第五架及以后的敌机仍可获得射界并攻击

#### Scenario: One sector for a formation

- **WHEN** 一个编队寻找安全入口
- **THEN** 成员从共同扇区错位入场，入口受阻时重试，任务与护航成员沿编队航线飞行

### Requirement: Optional scout reinforcements

正式副本 MUST 以单架可避开的巡逻侦察机开场。发现玩家后显示报点进度，持续接触直至完成才请求两架额外追猎机。该请求独立于常规批次计时、成员与清场。

#### Scenario: Avoid or interrupt contact

- **WHEN** 玩家避开巡逻机直到它离开，或在报点完成前飞出观察范围或击落它
- **THEN** 本次接触不产生援军。开场侦察机巡逻离开或被击落均可完成开场遭遇，避战不扣经验

#### Scenario: Accept one extra fight

- **WHEN** 玩家保持接触直到报点完成，随后击落侦察机
- **THEN** 提示“增援已呼叫 · 2 架”，两架追猎机从同侧接近并错时切入。每架侦察机最多成功一次，援机不再呼叫，且存活援机不会延迟下一常规批

### Requirement: Recognizable formations and build payoff

正式副本 MUST 在连续普通阶段中安排可识别的弱敌编组、改变来向或接近速度的威胁编组和精英高潮。首次可负担基础改装后 MUST 再次安排同机型同构型的普通对手，使火力或机动变化能由实际命中、击毁或取得射界的时间体现。终局以指定首领为主要威胁，随行单位按编队职责交战。

#### Scenario: Compare the same formation after a refit

- **WHEN** 固定种子回放分别使用基础构型和已安装火力改装的构型遭遇重复编组
- **THEN** 敌机的机型、构型与入场规则一致，可比较同一有效射击窗口内的命中与伤害；导演不按玩家刚增加的输出同步抬高该编组耐久

#### Scenario: A new formation changes the flight decision

- **WHEN** 基础编组后出现侧向横切或错时追猎
- **THEN** 玩家能从入场方向和接近轨迹判断应继续扫射、转向规避还是折返反追，上一阶段受损目标保留其身份和机况

### Requirement: Scheduled formation roles and approach warning

正式副本 MUST 按固定步模拟时间配置每批的时限、成员职责和接近方向。副本 MUST 安排连续截击横穿编队的阶段，以及集中对抗精英的阶段。编队中实际使用的角色与机型必须符合时代配置。入口和航线 MUST 给玩家从辨认来向到敌机首次取得有效射界之间留出可操作的提前量，按该副本座机和普通油门转向能力验收。

#### Scenario: Intercept a mixed flight

- **WHEN** 两架任务机、一架护航机和一架追猎机从安全入口加入战斗
- **THEN** 任务机沿各自航线前进，护航机掩护任务机，追猎机争取玩家尾后位置。玩家可依来向决定继续截击或转向规避

#### Scenario: React to an incoming formation

- **WHEN** 固定种子下，玩家从雷达或视野首次辨认正在接近的编队并立即以普通油门转向
- **THEN** 在敌机首次取得有效射界前，玩家有时间改变双方的接近角度。尚未生成或已取消的请求不会产生虚假接触

#### Scenario: Test clearing and sustained fire

- **WHEN** 玩家依次遭遇错位横穿的普通编队和带有限护航的精英
- **THEN** 第一段提供连续转移火力的机会，第二段提供对同一机动目标保持射界的机会；两段均执行相同的全场与追猎机名额规则

### Requirement: Off-screen and safe spawning

导演 MUST 在当前视野外寻找满足安全间隔的生成位置，并在生成请求有效期内重试失败的放置。

#### Scenario: Visible spawn rejected

- **WHEN** 候选生成点位于玩家当前视野
- **THEN** 该请求不会直接创建敌人，并在有效期限内尝试其他位置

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

- **WHEN** 导演生成包含普通追猎机的空中波次
- **THEN** 至少一个追猎机从玩家后方或侧后方的安全屏外位置进入，并保留可读的尾后接近路线
- **AND** 同一波的其他单位使用侧向、截击或支援职责，避免所有单位沿同一条正面航线接近

#### Scenario: Spawn remains safe for rear entry

- **WHEN** 后方或侧后方候选点位于当前视野、越过边界或与现存空中单位过近
- **THEN** 导演拒绝该点并在请求有效期内尝试其他安全入口

### Requirement: Shared flight simulation

空中单位的任务航点和 AI 决策 MUST 转成飞行控制意图。空中敌人的位置、速度、滚转和航向 MUST 由与玩家相同的飞行积分器推进，速度上限由机型、当前装配和机况解析。

#### Scenario: Enemy uses throttle control

- **WHEN** 敌人需要加速追击或脱离
- **THEN** NPC 改变油门或加力意图，由共享飞行模型产生速度变化

### Requirement: Director and pilot boundary

导演和战役遭遇 MUST 通过机型 ID、可选的已登记装配或改装预设引用，以及飞行员 profile 指定出场单位，并负责刷新时机、编组、入口位置和预算。单位生成后，NPC 飞行员 MUST 根据自身角色和实时相对几何持续控制接近、占位、规避、脱离和重新切入。任务可以提供优先目标，该目标仍须满足统一的武器规则。

#### Scenario: Spawned aircraft owns its behavior

- **WHEN** 导演完成一架空中单位的安全生成
- **THEN** 该单位使用所选机型和装配作为初始构型，由自身飞行员策略决定目标点、油门和加力。自动武器按各自挂点条件工作

#### Scenario: Director does not overwrite a maneuver

- **WHEN** 空中 NPC 正在执行尾追、交会、脱离或护航动作
- **THEN** 导演只更新遭遇生命周期和预算，不直接改写 NPC 的位置、速度、航向或当前动作

### Requirement: Separation and formation safety

空中敌人 MUST 在接近同层邻机时使用分离运动。路线车队 MUST 根据前车间隔限制前进。分离运动不得让攻击状态长期失效。

#### Scenario: Air separation

- **WHEN** 两架空中敌人接近到分离半径以内
- **THEN** 分离方向参与运动意图，实体保持可读间隔并继续完成各自攻击状态

### Requirement: Encounter pressure adaptation

导演 MUST 按战斗时间调整敌人组合和波次规模，并在玩家生命偏低时减少普通空中波次请求数。

#### Scenario: Low health pressure

- **WHEN** 玩家生命低于定义阈值
- **THEN** 普通空中波次减少到一个生成请求，并继续受同一预算约束

