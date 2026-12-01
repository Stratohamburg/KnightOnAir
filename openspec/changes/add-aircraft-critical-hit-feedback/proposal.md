# 空战命中、受击与击毁反馈

## Why

竖屏追击和反追时，玩家需要在观察航迹的同时读出哪架飞机掉血、损失多少，以及哪次命中改变了部件状态。

## What Changes

双方飞机按实际掉血显示分色数字。要害命中与武器概率暴击各有独立加成和图形，两者可以在一击内叠加。部件失效用带裂纹的飞机剪影表达，飘字只使用数字、符号和装饰。

## Capabilities

### New Capabilities

无。

### Modified Capabilities

- `battle/aircraft-damage` 增加可重放的双暴击结算与单次命中结果。
- `battle/battle-hud-and-event-feedback` 统一定义从开火、命中到击毁的反馈，包括局部特效、数字与图形、命中音色、镜头响应及多事件优先级。
- `battle/camera-and-view-feedback` 区分开火后坐、操纵滞后、阵风游移与受击冲击，规定同屏叠加时的优先级、三轴位移、三轴旋转和可选 FOV 的叠加上限与恢复方式。

## Impact

涉及武器与部件配置、固定步伤害结算、公开战斗事件、战斗 HUD、命中特效、战斗镜头和 GameAudio。
