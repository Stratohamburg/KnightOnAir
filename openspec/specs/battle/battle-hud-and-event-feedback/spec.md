# battle/battle-hud-and-event-feedback Specification

## Purpose

定义局内 HUD、战斗事件、威胁状态和命中反馈如何把模拟状态转换为可读信息。视觉反馈以局部命中特效、烟雾、火花、碎屑、音效和状态提示为主，不依赖显眼的机体受击闪白。

## Requirements

### Requirement: Player status HUD

HUD MUST 展示生命、加力储备、本局金币、当前波次、波次剩余时间、商店层级、精英宝箱状态、分数和战斗阶段，并与世界状态同步。第一版不要求显示 XP、等级或升级次数。

#### Scenario: Health changes

- **WHEN** 玩家受到伤害或获得修理
- **THEN** 生命数值和进度条在下一次 HUD 更新中反映新的状态

#### Scenario: Gold balance

- **WHEN** 玩家拾取、回收或消费金币
- **THEN** HUD 的本局金币余额和待拾取或待回收提示同步变化

#### Scenario: Wave and shop tier

- **WHEN** 波次开始、波次结束或商店层级解锁
- **THEN** HUD 同步显示当前波次、剩余时间和已开放的商店层级

#### Scenario: Elite chest state

- **WHEN** 精英敌人掉落或玩家领取精英宝箱
- **THEN** HUD 显示待领取、领取中或已领取状态，并同步奖励反馈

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

### Requirement: Per-mount firing guides

玩家射界指引 MUST 从有效挂点的实际位置、朝向、射程与角度生成，全程使用无文字、无数字图形。固定武器的两侧实线表示射角，顶弧表示最大射程。该图形反映当前装配与固定步模拟状态。普通发射间隔不能作为弹匣或过热的依据。

#### Scenario: Parallel wing guns overlap

- **WHEN** 左右翼各装一挺朝正前方的固定机枪，两个射界部分重叠
- **THEN** 从各自炮口绘制两个同色、同为实线且中轴平行的完整扇形。交叠区域自然叠加，各挂点独立显示自己的状态，不能为分开图形而偏转、裁窄或改用虚线

#### Scenario: Mount guides in the battle scene

- **WHEN** 玩家与敌方单位带有有效的定向武器或炮塔
- **THEN** 各挂点的射界在武器所在的世界高度参与深度遮挡和云层合成。轮廓使用低饱和细线，射程顶弧比侧边略清晰。玩家尚未进入敌方射界时也能观察其边界；进入后另行显示来敌方位提示。失效挂点的射界消失

#### Scenario: Unguided target enters range

- **WHEN** 合格敌机进入非制导自动武器的射程和当前射界，且挂点就绪
- **THEN** 武器按现有挂点规则自动开火。目标框仅用于制导武器的锁定反馈

#### Scenario: Turret traverses before firing

- **WHEN** 目标进入炮塔射程与机械回转范围，但炮口尚未转到可开火角度
- **THEN** 以挂点为中心显示射程边界，全向炮塔画圆，有限回转炮塔画出允许回转的扇形。单条径向虚线跟随实际炮口转动，范围边界相对机体保持原位。炮口转入可开火角度且挂点就绪后，才按实际发射事件呈现开火

### Requirement: Optional magazine and heat indicators

HUD MUST 按当前挂点实际启用的弹匣和过热机制独立决定是否绘制各自的指示。弹量、装填进度、热量、过热停火及恢复阈值 MUST 取自对应武器的模拟状态。每个图形区域只表达一种信息。

#### Scenario: Magazine only

- **WHEN** 武器只有弹匣机制，依次经历满弹、逐发消耗、打空、装填和装满
- **THEN** 固定武器以完整顶弧为底线。顶弧上居中的默认青色粗段按余弹比例从两端对称向中点收短。打空后整弧变为灰色细线，装填时灰色粗段按进度从中央向两端展开，装满才恢复默认色。全程无热量填充、红色过热态或冷却白线

#### Scenario: Turret magazine at the bearing tip

- **WHEN** 带弹匣的炮塔转动并经历消耗和装填
- **THEN** 在朝向虚线末端单独绘制一小段与射程圆同心的横向弧，弧中点对齐炮口朝向，与范围边界留有间隙。小弧随炮口转动，仅表达弹量与装填，沿用固定武器顶弧的粗段收缩、变灰、展开和复色规则。朝向虚线仅表示炮口方向

#### Scenario: Heat only

- **WHEN** 固定武器只有过热机制，持续开火至过热并冷却
- **THEN** 默认青色半透明填充随热量从炮口向外增长。仅在填满且模拟触发过热停火时全片变红。恢复阈值前保持整片红色半透明填充，仅一条白线随冷却向炮口移动。达到该武器的恢复条件时，白线前方区域渐隐，白线带着恢复默认色的余热扇区随剩余热量向后收缩。顶弧仅为射程边界，全程无弹量粗段和灰色装填动画

#### Scenario: Magazine and heat coexist

- **WHEN** 同一武器同时启用弹匣与过热，最后一发恰好触发过热
- **THEN** 同时显示弹尽装填与过热冷却，任一状态恢复时另一项继续按其自身进度呈现。炮塔的热量指示须独立于末端弹药弧、朝向虚线及回转边界。只有所有开火条件均满足时才能恢复射击

#### Scenario: Neither mechanism is present

- **WHEN** 固定武器或炮塔同时缺少弹匣与过热机制，包括只有常规发射间隔的武器
- **THEN** 仅绘制该武器的射界几何和适用的炮塔朝向。省略弹匣指示（含炮塔末端小弧）及全部热量与装填图形。任一机制单独缺失时也省略它的全部指示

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

### Requirement: Impact feedback readability

战斗反馈 MUST 让玩家在移动端视口中分辨开火来源、命中位置、伤害强度和部件损坏阶段。命中烟雾 MUST 在命中位置停留一小段时间并逐渐消失。

#### Scenario: Repeated machine-gun hits

- **WHEN** 同一目标连续受到机枪命中
- **THEN** 命中火花和短烟按节奏出现，音效使用合并或节流处理，不遮挡目标轮廓

#### Scenario: Heavy impact

- **WHEN** 目标受到机炮、火箭或导弹的高伤害命中
- **THEN** 命中特效增加碎屑、冲击环、火焰或更长的烟雾持续时间

### Requirement: Action availability feedback

HUD MUST 显示金币购买、刷新、锁定、精英宝箱领取，以及投弹的准备、装填和可投放状态。金币不足时 MUST 显示价格差额。

#### Scenario: Bomb reload indicator

- **WHEN** 玩家在轰炸模式中等待炸弹装填
- **THEN** 投弹按钮显示装填剩余时间和进度

### Requirement: Combat cues through cloud cover

战斗 HUD MUST 保留雷达和符合条件的屏幕边缘提示。世界名牌的可见度随云遮挡变化，命中和命中烟雾的世界位置继续由模拟事件提供。

#### Scenario: Cloud covers an enemy

- **WHEN** 云遮挡敌机与相机之间的视线
- **THEN** 敌机名牌淡出，雷达仍报告该接触目标，命中事件仍在世界坐标生成反馈

