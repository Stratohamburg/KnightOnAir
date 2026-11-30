# Spec Delta

## MODIFIED Requirements

### Requirement: Shared combat aircraft configuration

敌方作战飞机 MUST 按机型 ID 直接引用正式机型配置。玩家与敌机 MUST 经同一机型配置器解析基础装配，并由同一套构型装配逻辑生成实例的飞行参数、部件、耐久、挂点和武器。装配差异通过已登记的机型装配或兼容的改装预设产生。普通敌机、精英、王牌和战役遭遇 MUST NOT 在其配置中复制或直接覆盖机型字段。

#### Scenario: Same aircraft and build on both sides

- **WHEN** 玩家和敌机使用同一机型 ID 及相同装配，且机况一致
- **THEN** 两者经同一机型配置和装配入口得到相同的飞行与加力参数、部件耐久、命中轮廓及武器挂点，各自持有独立的运行时状态

#### Scenario: Enemy aircraft requires a complete model configuration

- **WHEN** 空中敌人引用的机型仅有校验台模型，或缺少可用模型、完整战斗配置或时代兼容性
- **THEN** 配置校验报告缺失或不兼容的引用，并阻止该条目进入战役或自由巡航的生成池

#### Scenario: Campaign and free flight resolve the same aircraft

- **WHEN** 战役和自由巡航以同一机型 ID 和装配请求生成敌机
- **THEN** 两处取得相同的初始构型和武器能力。遭遇分别提供阵营、任务、入口和飞行员角色
