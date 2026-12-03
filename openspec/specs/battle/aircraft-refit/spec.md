# battle/aircraft-refit Specification

## Purpose

定义改装如何改变机体的部件、武器、统计值、碰撞区域和视觉构型，并约定玩家的局内构筑和敌机的出场改装预设。

## Requirements

### Requirement: Legal shop refit choices

使用波次经济时，玩家主动打开局内改装商店后，系统 MUST 提供三个互不重复且符合当前机体、已完成波次对应的商店层级、前置条件、互斥关系和当前构型的改装候选。候选 MUST 显示价格，并且只有确认购买时才扣除金币。

#### Scenario: Unique legal shop choices

- **WHEN** 玩家在首波或后续波次中主动打开改装商店
- **THEN** 界面显示三个合法候选，已安装且达到上限的升级不会继续出现，尚未达到波次层级的升级不会出现

#### Scenario: Fallback shop choices

- **WHEN** 可用的唯一升级已经耗尽
- **THEN** 系统从当前波次层级内合法的可重复升级中补足候选数量

#### Scenario: Gold-gated purchase

- **WHEN** 玩家选择一张价格高于当前金币余额的候选
- **THEN** 系统显示不足差额并保留预览，不扣除金币，不改变构型，也不消费其他购买资格

#### Scenario: Wave-gated purchase pool

- **WHEN** 玩家在第 2、4 或 8 波结束后打开商店
- **THEN** 候选池分别允许 T2、T3 或 T4，并继续允许此前已经开放的层级

#### Scenario: Reroll and lock

- **WHEN** 玩家在主动改装商店刷新或锁定候选
- **THEN** 刷新按当前波次和本波刷新次数扣除金币，锁定候选按商店规则保留到下一波，所有新候选仍通过当前层级和构型合法性检查

#### Scenario: First Fokker Dr.I refit

- **WHEN** 玩家首次打开福克 Dr.I 的局内强化
- **THEN** 提供快速供弹、额外散热器和一张由当前出击随机种子决定侧别的延长机枪段

#### Scenario: Fokker Dr.I battle and showroom pool

- **WHEN** 玩家查看福克 Dr.I 的后续局内强化或在展厅试装
- **THEN** 使用同一个机型卡池，提供供弹、左右下翼延长段、左右辅助螺旋桨发动机、散热器、冷却回路、弹药箱、重型装甲、快拆装甲带和机腹炸弹舱。卡面以三翼示意图标出受影响的部位

### Requirement: Refit changes the aircraft build

确认升级后，系统 MUST 按升级效果更新对应的部件、武器挂点、质量、尺寸、操控统计、碰撞区域或可用能力。

#### Scenario: Structural upgrade

- **WHEN** 玩家安装发动机、机翼或装甲类升级
- **THEN** 机体构型和对应操控统计发生一致变化

#### Scenario: Weapon upgrade

- **WHEN** 玩家安装武器或挂点类升级
- **THEN** 新武器挂点与所属部件建立关联，并参与后续开火和损伤规则

### Requirement: Run-scoped aircraft build

改装 MUST 作用于当前出击的机体构型。

#### Scenario: Start another sortie after refitting

- **WHEN** 玩家结束已改装的战斗，并用同一基础机型再次出击
- **THEN** 新一局使用该机型的基础部件、挂点与统计

### Requirement: Enemy aircraft refit presets

战役和自由巡航的敌机 MUST 支持可选的出场改装预设。预设引用已登记的改装 ID，按安装顺序使用玩家相同的机型适用范围、时代兼容性、挂点容量、前置条件、冲突和叠装限制，以及同一套装配逻辑。改装产生的部件、挂点、飞行性能和武器能力 MUST 在敌机出场时生效，作为该实例独立的初始构型。

#### Scenario: Spawn with a valid refit preset

- **GIVEN** 福克 Dr.I 的出场预设引用该机型已有的快速供弹改装
- **WHEN** 该敌机出场
- **THEN** 该实例的武器表现与同机型装上相同改装后的玩家机一致，同场原装实例仍采用基础装配

#### Scenario: Spawn with the stock build

- **WHEN** 敌机出场配置只引用机型 ID
- **THEN** 该敌机使用该机型的默认装配

#### Scenario: Invalid enemy refit preset

- **WHEN** 预设引用不存在的改装，或安装顺序违反机型、时代、挂点容量、前置、冲突或叠装限制
- **THEN** 配置校验报告机型和出错的改装引用，并在创建飞机实例前拒绝该出场配置

### Requirement: Refit preserves damage state

普通构型升级 MUST 保留现有部件损伤状态，并且不能通过重新计算统计值意外恢复已损坏的部件。

#### Scenario: Install upgrade on damaged aircraft

- **WHEN** 玩家在部件受损后安装不包含维修语义的升级
- **THEN** 原有部件生命和禁用状态保持，只应用升级带来的结构和统计变化

### Requirement: Build and presentation stay aligned

升级后的模拟构型 MUST 能被渲染层和局内 UI 读取并表达，玩家看到的机体轮廓和属性摘要必须对应当前构型。

#### Scenario: Asymmetric build

- **WHEN** 玩家只在一侧安装发动机或机翼
- **THEN** 机体外观、左右操控差异和部件信息保持一致

#### Scenario: Armed extension on the Fokker Dr.I

- **WHEN** 玩家装上单侧延长机枪段
- **THEN** 新翼段插在对应下翼翼尖之前，新机枪随该翼段显示并从同一挂点开火。更高两层机翼和另一侧下翼保持原有位置

### Requirement: One structural wing bay per added wing-mounted gun or engine

所有可玩机型通过改装新增翼载枪位或翼载发动机时，每个新增枪位、每台新增发动机 MUST 独占本次改装插入的一段实体机翼。按侧别和承载翼层分别累计，设备与承载段一一对应。翼段宽度及插入位置取自机型和改装配置。改装预览与确认安装 MUST 使用同一套翼段布局、挂点和翼展。

#### Scenario: Repeated engines on one side

- **WHEN** 在同侧连续新增 10 台翼载发动机
- **THEN** 该侧恰好新增 10 个发动机翼段，每台发动机的安装点和推进效果锚点随其所属翼段定位，对侧保持原构型

#### Scenario: Mixed equipment in either installation order

- **WHEN** 在左侧或右侧以任意顺序新增 5 个翼载枪位和 6 台翼载发动机
- **THEN** 该侧恰好新增 11 个翼段，5 个枪位和 6 台发动机各有独立承载段。每个枪口对应其所属段上的实际枪位，同侧翼尖按各插入段的展向位移累计外移

#### Scenario: Paired installation

- **WHEN** 一次改装在左右翼各新增一台发动机
- **THEN** 左右翼各新增一段，各自承载同侧新增的发动机
