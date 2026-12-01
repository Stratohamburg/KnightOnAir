# Spec Delta

## MODIFIED Requirements

### Requirement: Encounter damage policy and shared damage application

机体接触产生的伤害对象、数值和玩家受击保护 MUST 由明确的遭遇或会话规则决定。玩家与空中 NPC 的有效伤害 MUST 经同一套整机生命和部件伤害分配；计分、掉落、连击中断、坠毁结算和任务推进从结算结果触发。

常规战役和自由巡航 MUST 对每次有效命中独立结算。玩家受击后不会自动获得受击保护，同一固定步命中的多枚投射物分别结算。

#### Scenario: Contact damage uses the encounter policy

- **WHEN** 两架飞机接触且遭遇启用了接触伤害
- **THEN** 系统按该规则确定受伤对象和伤害量，并把应结算的伤害交给统一部件伤害流程

#### Scenario: Player protection filters incoming damage

- **WHEN** 特殊会话显式启用了受击保护，处于保护期的玩家受到该规则保护的伤害
- **THEN** 伤害在分配给部件前被拦截，保护结束后的有效伤害沿用共享分配规则

#### Scenario: Simultaneous impacts in ordinary air combat

- **WHEN** 两枚相同弹药在同一固定步命中双方各自机况相同的合法目标
- **THEN** 双方都结算两枚弹药的有效伤害与状态效果

#### Scenario: Damage results drive owner-specific consequences

- **WHEN** 共享伤害结算导致一架飞机受损或击毁
- **THEN** 生命、部件和能力状态按结算结果更新一次，玩家连击、敌机奖励和任务状态分别消费该结果
