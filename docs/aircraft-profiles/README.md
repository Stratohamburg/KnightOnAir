# 真实机型三视图档案

本目录保存每架参考真实历史原型的低模飞机三视图配准、左右对称校验、截面复核与实网格叠合验收记录。相关工程与审图规范见 [aircraft-reference-pipeline Skill](../../.agents/skills/aircraft-reference-pipeline/SKILL.md) 与 [程序化飞机规格](../../openspec/specs/rendering/procedural-aircraft/spec.md)。

## 变体数据归属

每个精确变体都在 `src/data/aircraft-references/<variant-id>/` 下拥有独立的 `profile.ts`、`sources.ts`、`sheet.ts`、`contours.ts`、`sections.ts`、`evidence.ts` 和 `acceptance.ts`。审图入口位于 `src/content/2d/<variantId>ReviewPlate.ts`，装配入口位于 `src/content/3d/<variantId>Model.ts`。复杂机型可以在自己的目录下增加 `parts/`、`anchors/`、`damage/`、`effects/` 和 `mesh-overlay/`。

`profile.ts` 保存四阶段台账和 preview / production 门。原图配准、专属测量、独立左右描线、校正轮廓、部件定位、证据矩阵、H5 revision、损伤归属、效果锚点和网格验收都归属于该变体。共享代码只提供类型、坐标配准、基础绘制和网格算法、资源租赁、锚点解析、效果注册、索引接口与校验器。共享算法必须接收完整的变体数据，不能按机型 ID 或 profile 名称选择几何内容。四阶段文档和模板位于 [aircraft-reference-pipeline references](../../.agents/skills/aircraft-reference-pipeline/references/)。

七个基础文件不是上限。遇到双尾梁、多发动机、浮筒、复杂张线、可动座舱、分段操纵面或其他无法由当前字段表达的结构时，在该机型目录下增加有明确含义的专属文件夹或文件，例如 `engines/`、`booms/`、`floats/`、`rigging/`、`cockpit/`、`control-surfaces/` 和 `stations/`。先回到阶段一登记新增 schema、文件归属和 artifact 路径，再继续资料收集。新增内容必须由该机型的 evidence、H5 或 acceptance 记录引用，不能为了复用字段而塞入无关字段，也不能上移到跨机型共享表。文件职责和 companion 入口的完整定义以 [aircraft-profile-template.md](../../.agents/skills/aircraft-reference-pipeline/references/aircraft-profile-template.md) 为准。

可跨机型复用的错误经验集中记录在 [LESSONS_LEARNED.md](../../.agents/skills/aircraft-reference-pipeline/LESSONS_LEARNED.md)。机型自己的事实、偏差和修正仍记录在该机型的 `evidence.ts`、`acceptance.ts` 和 `discrepancyLog`。每个 `profile.ts` 用 `lessonRefs` 记录本次审查适用的 `ARP-L###` 经验，阶段校验器会检查这些 ID 是否存在。

除了四个阶段文档，流程还使用三份配套规范。先用 [aircraft-profile-template.md](../../.agents/skills/aircraft-reference-pipeline/references/aircraft-profile-template.md) 建立文件归属和阶段台账，再在资料面板完成后用 [module-edge-record.md](../../.agents/skills/aircraft-reference-pipeline/references/module-edge-record.md) 记录部件边界、站位、截面和接缝，最后在 H5 审核和实网格验收时使用 [three-view-checklist.md](../../.agents/skills/aircraft-reference-pipeline/references/three-view-checklist.md)。三份规范提供记录和检查内容，是否进入下一阶段仍由 `profile.ts` 的阶段状态决定。

| 文件 | 职责 |
| --- | --- |
| `profile.ts` | 变体身份、四阶段台账、revision、artifact 路径和生成门 |
| `sources.ts` | 资料来源、资料用途和正视 / 侧视 / 俯视配准面板 |
| `sheet.ts` | 已确认坐标系、测量数据和本机型生成输入 |
| `contours.ts` | 左右独立原始描线、校正轮廓、容差和对称处理 |
| `sections.ts` | 截面、站位、部件边界、开口、间隙和结构接缝 |
| `evidence.ts` | 证据矩阵、部件清单、来源到决定的关系和差异记录 |
| `acceptance.ts` | H5 审核引用、网格叠合、锚点、损伤归属、效果点和阶段四验收 |

审图入口和装配入口分别由 `src/content/2d/<variantId>ReviewPlate.ts` 与 `src/content/3d/<variantId>Model.ts` 负责。新增专属文件必须登记在 `profile.ts`，并由对应证据、截面或验收记录引用。

在原型校验台打开已装配机型的 3D 模型，展开「特效挂点与可损蒙皮 · 三视图」。俯视、正视和侧视共用编号，下方列出部件挂点 ID、节点局部坐标、朝向、强度和配置近似点。线框来自本次装配登记的可损表面。

## 已建档机型索引

| 档案 | 目标原型 | 游戏槽位 / 阶段 | 附带叠合图 |
| --- | --- | --- | --- |
| [fokker-dr1-profile.md](fokker-dr1-profile.md) | Fokker Dr.I Dreidecker（1917） | `heron_09` / 首关正式机型，已验收 | — |
| [spitfire-vb-profile.md](spitfire-vb-profile.md) | Supermarine Spitfire Mk Vb | `falcon_13` / 实网格已验收 | [spitfire-vb-mesh-overlay.png](spitfire-vb-mesh-overlay.png) |
| [a6m2-21-profile.md](a6m2-21-profile.md) | Mitsubishi A6M2 Model 21 Zero | `dragonfly_06` / 实网格已验收 | [a6m2-21-mesh-overlay.png](a6m2-21-mesh-overlay.png) |
| [ho229-v2-profile.md](ho229-v2-profile.md) | Horten Ho 229 V2（Ho 9 V2） | `stingray_16` / 实网格与扩翼已验收 | — |
| [gloster-meteor-f3-profile.md](gloster-meteor-f3-profile.md) | Gloster Meteor F.3（G.41D） | 早期短舱校验模型 | [实网格叠合](gloster-meteor-f3-mesh-overlay.png) |
| [vampire-fb5-profile.md](vampire-fb5-profile.md) | de Havilland Vampire FB.5 | 单座收轮校验模型 | [实网格叠合](vampire-fb5-mesh-overlay.png) |

## 一战待审核参考

原型按档案所选构型首次出现的时间归类，优先采用有记录的首飞时间。原型校验台的「一战」目录有 12 架待审核原型。每份档案包含参考线稿、照片出处和需要核对的部件。运行开发服务后打开 `?reference=1`，也可追加 `&frame=原型 ID` 直达。

| 原型 | 校验台 ID | 待核对重点 |
| --- | --- | --- |
| 索普威思「骆驼」F.1 | `sopwith-camel-f1` | 圆罩下缘开口、驼峰及上下翼上反角 |
| SPAD XIII C.1 | `spad-xiii-c1` | 生产批次、翼尖和散热器 |
| 福克 E.III | `fokker-eiii` | 翼翘中立状态、机身框架与张线 |
| 纽波特 17 C.1 | `nieuport-17-c1` | 窄下翼的遮挡边缘及法军型安装 |
| 福克 D.VII | `fokker-dvii` | 厂别、发动机型式及机鼻整流板 |
| 布里斯托 F.2B | `bristol-f2b` | 发动机安装与机腹至下翼的净距 |
| 哥达 G.V | `gotha-gv` | 基本型短舱、机腹开口和尾部 |
| 汉德利·佩奇 O/400 | `handley-page-o400` | 以 1918 年服役型核对图源标注、展开翼及尾翼 |
| 卡普罗尼 Ca.3（Ca.33） | `caproni-ca33` | 用 450 hp 型照片核对轮廓和局部细节 |
| 费利克斯托 F.2A | `felixstowe-f2a` | 座舱状态、艇底台阶与辅助浮筒 |
| 西科尔斯基 S-16 | `sikorsky-s16` | 轮式构型的座舱、上下翼上反角与起落架 |
| 格里戈罗维奇 M-9 | `grigorovich-m9` | 艇底台阶、推进桨净距与辅助浮筒 |

福克 E.III 可用 210/16 馆藏记录核对保存状态。[Science Museum Group](https://collection.sciencemuseumgroup.org.uk/objects/co29138/german-fokker-e-iii-monoplane-c-1915)

Ca.3 另有高分辨率家族图，可用于寻找更清晰的截面与构型线索。图中子型须与 450 hp 型照片配对核查。[Airwar.ru 线稿](https://www.airwar.ru/image/idop/bww1/ca3/ca3-1.gif)

## 二战待审核参考

以下档案可从原型校验台「二战」目录打开，或用 `?reference=1&frame=原型 ID` 直达。年份取所选构型首次出现的时间，沿原型首飞年份归类的情况在档案里注明。每架附参考三视图、实拍出处及关键部件核对项。

| 原型 | 校验台 ID | 年份 | 类型 |
| --- | --- | --- | --- |
| 北美 P-51D-10-NA「野马」 | `p-51d-10-na` | 1944 | 单座远程护航战斗机 |
| 洛克希德 P-38J「闪电」 | `p-38j` | 1943 | 双发双尾梁战斗机 |
| 波音 B-17G「飞行堡垒」 | `b-17g` | 1943 | 四发重型轰炸机 |
| 联合飞机 PBY-5A「卡特琳娜」 | `pby-5a` | 1939 | 双发两栖巡逻飞行艇 |
| 阿芙罗「兰开斯特」B.I | `lancaster-b1` | 1941 | 四发重型轰炸机 |
| 梅塞施密特 Bf 109 G-6 | `bf-109g6` | 1943 | 单座战斗机 |
| 容克 Ju 87 D-5「斯图卡」 | `ju-87d5` | 1943 | 双座俯冲轰炸机 |
| 伊留申 Il-2 后掠翼双座型 | `il-2-type3` | 1943 | 双座对地攻击机 |
| 雅科夫列夫 Yak-3 | `yak-3` | 1944 | 单座轻型战斗机 |
| 波利卡尔波夫 伊-16 24 型 | `polikarpov-i16-type24` | 1939–1940 | 单座低翼战斗机 |
| 中岛 Ki-84-I 甲型「疾风」 | `ki-84-i-ko` | 1944 | 单座陆军战斗机 |

## 三视图还原流程

首次收集原型资料时，同步查找所选子型的动力、排气和原装武器外观。档案记录图纸或照片出处、对应子型、可确认的位置与待核对项。来源优先使用同子型技术图纸、馆藏记录和可辨认的历史照片。

| 查证项 | 档案记录 |
| --- | --- |
| 发动机与推进 | 发动机所在部位、数量、短舱或整流罩。每副螺旋桨记录桨盘中心、轴向、半径和旋向。喷气机另查进气口和喷口。 |
| 排气与冷却 | 可见排气出口的数量、所在部位、朝向与开口大小，并辨别散热器进出口和其他开口。多发机逐台核对。 |
| 原装武器外观 | 查可见枪口、炮塔、适用的外抛壳口及其出口朝向，并确认挂架、导轨或弹舱轮廓。游戏默认装备的枪口和释放点在模型配置中绑定对应的部件，活动炮塔按转动后的姿态复核。 |
| 翼尖、尾翼与机身轮廓 | 逐侧逐层标出主翼尖和实际存在的尾翼尖，记录翼面的前后缘和后缘范围，确认机鼻和机身尾端的轮廓极值。 |
| 外露突出点与活动件 | 核对短舱突角、支柱端、操纵面凸角、天线桅杆和皮托管等实际露在来流中的端点，记录所属部件。按所选构型核对外露的轮架、浮筒和舰载部件的位置与状态。 |
| 可损外表面与脱落 | 核对机身蒙皮、翼段、尾翼、发动机壳体及短舱的外表面、开口、材质和接缝。在模型中标出可承伤区域与朝外法线，给脱落件记录分离接缝和随件离开的表面与挂点。张线、细杆及其间的空隙排除在可损表面之外。 |

图板标明资料出处和待核对项，按部件记录效果点的位置、方向及随动关系。验收时在「特效挂点与可损蒙皮 · 三视图」核对装配结果，重点复核标成「配置近似点」的挂点。[渲染与视觉指南](../RENDERING_GUIDE.md#飞机-3d-low-poly-特效制作与验收)

原型飞机的还原顺序固定为：参考筛选 → 外轮廓 → 架构 → 模块边缘 → 中心线 → 翼根 → 发动机 → 尾翼 → 武器 → 爆改层。

1. 先用权威三视图确认机长、翼展、机身最大宽度和主翼前后缘，并用同变体实机照片补充体积和结构连接。
2. 确认飞机属于常规机身、双尾梁或飞翼架构，再确认座舱、发动机、翼根和尾翼在纵向中心线上的站位。
3. 对机身、每一层机翼、尾翼、发动机整流罩和起落架分别记录前缘、后缘、上下缘、根部接缝、翼尖和净距；从独立测量的左右轮廓检查对称性并记录容差。
4. 将主翼、尾翼、发动机和起落架转成局部锚点与模块 profile。多层翼不得用统一的层间公式掩盖各层不同的前后、上下和翼展位置。
5. 用生成式模型重建正面、侧面和俯视轮廓，在参考校验台用固定正视、侧视、俯视逐面切换（关闭自动滚转），并输出同尺度实网格与三视图叠合图。
6. 最后叠加武器、装甲、炸弹舱和非对称爆改。

## 历史三视图核对修正摘要

| 原型 | 三视图暴露的偏差 | 程序化修正 |
| --- | --- | --- |
| Fokker Dr.I | 旧模型用统一层级公式，翼面后掠、翼组偏后，缺少下方起落架 | 三层翼改为独立边缘 profile，全部设为平直翼并前置到螺旋桨盘附近，上中下翼分别落在机身上缘、中心线和下缘，补入双支柱起落架 |
| Spitfire Mk Vb | 椭圆翼翼尖过厚，发动机与翼根关系不清 | 审核板分别描读双侧椭圆翼，模型按双侧均值生成主翼，保留右翼冷却液散热器、左翼滑油冷却器与空速管 |
| A6M2 二一型 | 主翼弦长过深，细长机身被翼面比例遮盖 | 审核板配准展开翼尖、主翼前后缘和机身中线，模型在展开的折叠缝两侧共用边界翼肋，只在左外翼装空速管 |
| de Havilland Vampire | 双尾梁过短且尾翼偏前，进气道没有站在翼根前缘 | 延长并后移双尾梁，提高尾翼，补入两侧进气道 |
| Horten Ho 229 | 早期被误按飞行艇生成，中心舱过长，尾缘控制面漂浮 | 改为 `integratedWing` 飞翼承载槽，缩短中心舱，发动机移到翼根，尾缘控制面沿连续翼面布置 |

## 原型准入标准

一个机型进入正式内容目录前，需要满足以下条件：

- 正视图能认出主翼高度、翼展和发动机左右关系；侧视图能认出机鼻、座舱、机身厚度和尾段长度；俯视图能认出主翼前后缘、尾翼和挂点方向。
- 每个关键部件都有对应中心线和局部锚点；每个结构模块都有三视图边缘记录，层叠机翼和起落架的根部接缝可在正视图中读出。
- 武器从真实挂点发射，发动机尾焰从真实出口生成。
- 爆改件沿中心线插入，数量增加不会随机漂浮；左右不对称会反映到操控和受弹面积。
- 机型的最佳构筑方向可以通过视觉和数值同时读懂。
