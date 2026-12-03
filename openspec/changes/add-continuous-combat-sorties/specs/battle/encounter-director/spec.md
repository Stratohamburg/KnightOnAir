## MODIFIED Requirements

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

正式副本 MUST 为每个普通阶段配置可重复的基础敌群、补敌检查间隔与可接敌目标下限、特殊编组的入场时机和并发攻击预算。可接敌目标按其航线、相对速度和该阶段配置的接敌时间窗判定。导演 MUST 在模拟固定步内检查，仅在配置的批次入场窗口内、预算与安全入口均允许时补入可接敌目标。正式副本 MUST 允许每批 1 至 4 架的空中编队。每个副本 MUST 配置独立的敌机在场上限，允许多批编队共存且总数超过 4 架，所有存活普通机、精英、首领、屏外接近或脱离中的敌机合计占用该上限，同时遵守时代容量。已获准但尚未放置的飞机预留名额，取消或过期时释放。接敌时间窗内已有目标或已安排的来机满足需求时，本次检查跳过增援。快速清敌、压尾交战和短暂回落均须可重放验收。

#### Scenario: Early clearance preserves the interval

- **WHEN** 玩家提前清除当前编队，下一批的模拟时间窗口尚未开始
- **THEN** 导演保留原定时刻，允许玩家折返拾金、恢复能量或前出迎敌。已经在途的飞机继续飞行

#### Scenario: Due batch with surviving enemies

- **WHEN** 到达下一批入场窗口，上一批仍有敌机存活
- **THEN** 导演按现有目标、预留名额和安全入口决定是否放行。未能放置的普通请求在本窗口截止时作废，后续窗口不累积补发

#### Scenario: Reinforcements respect the sortie aircraft limit

- **WHEN** 同一固定步发生普通补敌、阶段切换和精英入场，且仅剩一个空位
- **THEN** 所有请求合计至多获准一架，首领阶段优先预留首领名额，下一次检查计入已预留飞机；已有敌机继续原交锋

#### Scenario: Hunter limit across formations

- **WHEN** 不同批次的存活敌机与已预留敌机中，共有 4 架承担针对玩家的追猎职责
- **THEN** 导演 MUST 延后新的追猎名额请求；暂时脱离射界或飞出屏幕的追猎机仍占名额。担任追猎职责的精英和首领同样计数。只要总预算允许，其他职责的敌机仍可入场

#### Scenario: Four-aircraft mixed formation

- **WHEN** 已有 2 架追猎机在场，阶段配置请求 2 架追猎机和 2 架护航机，且有足够容量和安全入口
- **THEN** 该四机编队可入场，全场共 6 架敌机，其中 4 架追猎机；同一固定步的其他生成请求计入本批预留名额

#### Scenario: Attackers leave room for a reversal

- **WHEN** 追猎机已进入有效攻击窗口，同时有横切编组准备入场
- **THEN** 导演将现有威胁计入攻击预算，错开会同时封住可行规避航线的增援；既有飞行员继续按真实机况自主飞行，过期请求作废

#### Scenario: Relief after a pressure peak

- **WHEN** 强压编组脱离或被击破
- **THEN** 导演降低下一批主攻机的切入频率，仍提供可追击的弱编组或已经在接近的基础敌群；玩家可继续射击、折返拾取或主动购物

### Requirement: Recognizable formations and build payoff

正式副本 MUST 在连续普通阶段中安排可识别的弱敌编组、改变来向或接近速度的威胁编组和精英高潮。首次可负担基础改装后 MUST 再次安排同机型同构型的普通对手，使火力或机动变化能由实际命中、击毁或取得射界的时间体现。终局以指定首领为主要威胁，随行单位沿用攻击预算。

#### Scenario: Compare the same formation after a refit

- **WHEN** 固定种子回放分别使用基础构型和已安装火力改装的构型遭遇重复编组
- **THEN** 敌机的机型、构型与入场规则一致，可比较同一有效射击窗口内的命中与伤害；导演不按玩家刚增加的输出同步抬高该编组耐久

#### Scenario: A new formation changes the flight decision

- **WHEN** 基础编组后出现侧向横切或错时追猎
- **THEN** 玩家能从入场方向和接近轨迹判断应继续扫射、转向规避还是折返反追，上一阶段受损目标保留其身份和机况

### Requirement: Scheduled formation roles and approach warning

正式副本 MUST 按固定步模拟时间配置每批的入场窗口、成员职责和接近方向。副本 MUST 安排连续截击横穿编队的阶段，以及集中对抗精英的阶段。编队中实际使用的角色与机型必须符合时代配置。入口和航线 MUST 给玩家从辨认来向到敌机首次取得有效射界之间留出可操作的提前量，按该副本座机和普通油门转向能力验收。

#### Scenario: Intercept a mixed flight

- **WHEN** 两架任务机、一架护航机和一架追猎机从安全入口加入战斗
- **THEN** 任务机沿各自航线前进，护航机掩护任务机，追猎机争取玩家尾后位置。玩家可依来向决定继续截击或转向规避

#### Scenario: React to an incoming formation

- **WHEN** 固定种子下，玩家从雷达或视野首次辨认正在接近的编队并立即以普通油门转向
- **THEN** 在敌机首次取得有效射界前，玩家有时间改变双方的接近角度。尚未生成或已取消的请求不会产生虚假接触

#### Scenario: Test clearing and sustained fire

- **WHEN** 玩家依次遭遇错位横穿的普通编队和带有限护航的精英
- **THEN** 第一段提供连续转移火力的机会，第二段提供对同一机动目标保持射界的机会；两段均执行相同的全场与追猎机名额规则
