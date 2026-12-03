## MODIFIED Requirements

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
