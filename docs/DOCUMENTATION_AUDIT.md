# 文档状态审计

更新时间：2026-12-01

本文只记录当前仓库中的文档状态，不替代 OpenSpec 主规格。行为规则以 `openspec/specs/` 为准，本文用于指出未完成验收、活跃变更状态和文档维护问题。

## 当前明确未完成的内容

### 战役和任务 HUD

`openspec/changes/add-sortie-campaign-and-environment/tasks.md` 仍有三项未完成。

- `1.6` 尚未完成第 01、02 关的任务 HUD 实机顺序验收，包括顶栏计数、目标屏内外切换、首次对准提示和固定靶到移动靶。
- `2.5` 尚未完成第 07、14 关任务对象与遭遇样板的实机验收，包括列车限时击毁、列车驶离失败、运输船抵达和运输船被毁。
- `4.4` 尚未完成战役、自由巡航、存档和战斗 HUD 的 01–20 竖屏整体验收，也没有完成夜间可见度、耐久与时限校准的完整记录。

这些项目在代码中已有相应任务、路线和目标配置，缺口属于交付级验收与记录，不能在文档中写成已完成。

### 连续摇杆真机验收

`openspec/changes/preserve-continuous-joystick-turn-direction/tasks.md` 的 `3.3` 仍未完成真实手机验收。现有记录只覆盖 Chrome 触控模拟，尚未连接手机验证 360×640 和 390×844 尺寸下的连续顺逆时针、反向拨动、模式切换和松手复位。

### 发布验收

`docs/TASKS.md` 中的移动设备性能矩阵、跨地块和多次出击资源验收、真实单手触控、可访问性专项验收以及浏览器关键流程回归仍是未完成任务。桌面浏览器基准不能替代这些项目。

## 已完成但仍留在 active 目录的变更

以下变更的 `tasks.md` 没有未勾选任务，但仍位于 `openspec/changes/`，因此不能被 `docs/README.md` 中的“活跃变更”一律理解为待开发内容。

`add-aircraft-critical-hit-feedback`、`add-aircraft-showroom-and-builds`、`add-effects-debug-workbench`、`add-low-poly-aircraft-effects`、`add-tail-pursuit-combat`、`add-wave-based-in-run-economy`、`improve-aircraft-livery-and-lighting`、`improve-in-run-upgrade-experience`、`improve-viewport-terrain-richness`、`redesign-mobile-aviation-ui`、`refactor-air-combat-and-runtime-content`、`reorganize-aircraft-reference-lab`、`unify-aircraft-combat-pipeline` 和 `upgrade-billowing-cloudscape-and-vista`。

这些变更应在完成最终验证后按 OpenSpec 流程归档。归档前可以保留在 active 目录作为待归档记录，但索引必须说明其状态。

## 已确认的过时或容易误读内容

- `preserve-continuous-joystick-turn-direction/tasks.md` 的验收记录写的是 `openspec validate --change "preserve-continuous-joystick-turn-direction" --strict`，当前仓库实际使用的入口是 `openspec validate preserve-continuous-joystick-turn-direction --strict`。真机部分仍未完成，不能只保留“严格规格校验通过”的表述。
- 早期 `docs/archive/` 和 `openspec/changes/archive/` 中的数值、机型表、敌人表和迁移阶段属于历史记录，不得用于判断当前 roster、敌人池、性能预算或行为状态。
- `docs/CONTENT_CATALOG.md` 已将候选机型和历史提案区分开，但引用历史提案的段落仍容易被误读为当前完整名录。当前可玩机体、NPC 模型和二期候选应继续以代码配置、主规格和该文档的现行表格为准。
- `docs/VERIFICATION.md` 中的桌面浏览器结果、固定种子结果和历史测试统计只代表记录当时的环境。没有新的设备、浏览器、版本和复现命令时，不应把它们当作当前移动端发布结论。

## 文档维护规则

- 行为契约先改 `openspec/specs/`，再同步 `docs/` 的设计、架构和验收文字。
- 未完成的实机、性能、可访问性或整合验收保持未完成状态，并记录缺少的设备、场景和复现步骤。
- 已完成的 OpenSpec 变更在最终验证和文档同步后归档。active 目录中的任务数量不能单独代表当前待办数量。
- 发现表现缺失时先核对设计链路和代码入口，再修正文档与实现。不要用额外内容掩盖未完成的实现。
