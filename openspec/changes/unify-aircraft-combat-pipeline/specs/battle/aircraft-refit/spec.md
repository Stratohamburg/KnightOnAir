# Spec Delta

## MODIFIED Requirements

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

#### Scenario: Rejected preset does not leave a partial build

- **WHEN** 一套出场预设的前几项合法，但后续一项无法按当前构型安装
- **THEN** 不生成部分改装的飞机，机型默认装配和同场其他实例保持各自的构型
