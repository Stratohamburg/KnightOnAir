# rendering/procedural-aircraft Specification

## Purpose

定义玩家和敌人的程序化飞机、载具构型、局部锚点、姿态同步、部件损伤表现和碎屑效果，保证渲染结果持续反映当前战斗构型与损伤状态。

## Requirements

### Requirement: Runtime content library integration

玩家和敌人的程序化飞机 MUST 通过运行时 3D 内容库的机体工厂、几何目录、材质目录和局部锚点创建。机体工厂 MUST 复用共享几何与静态材质，同时为每个实体保留独立姿态、部件状态和动态效果锚点。

#### Scenario: Reuse aircraft content

- **WHEN** 场景中创建多个相同类型的飞机
- **THEN** 实例共享可复用几何和静态材质，部件损伤、挂点姿态和特效状态保持独立

#### Scenario: Dispose aircraft instance

- **WHEN** 飞机从战斗场景移除
- **THEN** 机体工厂释放实体节点和动态资源，不销毁仍被其他实例使用的共享内容

### Requirement: Dedicated aircraft model registry

每个可玩载具 MUST 在统一的飞机模型注册表中绑定自己的模型装配器。注册表只负责模型选择和共享的内容库接口，模型的机身截面、翼面边缘、发动机、座舱、尾翼、支柱、起落架和专属挂点 MUST 由对应机型装配器定义。缺少机型装配器或机型几何资料时 MUST 阻止模型生成，并报告缺失项。

#### Scenario: Build the Fokker Dr.I model

- **WHEN** 参考校验台或战斗场景创建 `fokkerDr1`
- **THEN** 工厂从飞机模型注册表取得 Fokker Dr.I 专属装配器，生成三层圆角翼、开放式座舱、九缸旋转发动机、双叶螺旋桨、层间支柱、尾翼和双轮起落架，基础模型只使用该机型已审核的几何资料

#### Scenario: Inspect the Meteor F.3 reference model

- **WHEN** 用户依据已审核的流星 F.3 三视图打开原型校验台的三维预览
- **THEN** 站位、截面和接缝证据核对通过后，工厂使用该机型的专属装配器绘制双圆形进气口、短舱、主翼和高置平尾。校验台以固定正视、侧视和俯视核对实网格与已审核图板

#### Scenario: Keep refits on the dedicated model

- **WHEN** 已注册机型安装翼尖、侧舱或武器扩建件
- **THEN** 基础模型继续由专属装配器提供，扩建件通过现有部件锚点和中心线挂点附着，内容租约仍由机体实例统一释放

#### Scenario: Block incomplete aircraft generation

- **WHEN** 新机型缺少专属装配器、已审核的 H5 生成数据，或任一必需的几何字段仍为估算或未解决
- **THEN** 校验台预览与正式工厂均阻止生成并报告待核对项。生成字段须来自该机型证据或明确审核约束

#### Scenario: Reuse an existing operational inspection model

- **WHEN** 机型已在校验台提供有明确近似记录的早期飞机模型，且已录入可玩名录
- **THEN** 游戏沿用该校验模型的基础网格与部件归属，校验台保留原有近似和待核对记录

### Requirement: Configuration-driven aircraft shape

飞机和主要空中载具 MUST 根据该机型已审核的机体配置生成可辨识的机身、机翼、发动机、尾翼、炮塔、浮筒或飞艇结构。玩家和敌人的轮廓 MUST 表达时代与机体大小差异。共用机型的战斗角色通过其行为和涂装表现。机体配置 MUST 为影响轮廓、拓扑、锚点和部件归属的字段提供机型专属值。

#### Scenario: Era-specific shape

- **WHEN** 玩家装备不同时代或不同形状的机体
- **THEN** 展示和战斗场景使用对应构型，缺少专属字段时保持未生成状态并报告配置缺口

#### Scenario: Era-specific enemy aircraft

- **WHEN** 同一空战角色出现在不同时代，或同一时代生成不同的空中角色
- **THEN** 每架敌机通过明确登记的机型 ID，和玩家共用同一飞机工厂与模型注册表，加载原型校验台已有可用的同时代 3D 模型。多个角色可以引用同一机型
- **AND** 同一型号的不同实例共用静态几何，模型、命中轮廓和效果挂点使用相同的部件归属
- **AND** 缺少对应机型时暂停启用该敌机，禁止新增替代机模或使用通用构型回退

### Requirement: Bilateral symmetry review before model generation

每款新机型的基础构型 MUST 在三视图阶段校验左右对称性。以独立于受检部件的机身中心面或图纸基准配准正视和俯视，分别描读两侧的对应轮廓与定位点，核对横向距离、垂向高度和纵向站位。机型记录 MUST 保留两侧原始读数、差值，以及由分辨率、笔划厚度和配准误差确定的容差。

#### Scenario: Review component locations and paired measurements

- **WHEN** 用户在原型校验台审核新机型的 H5 三视图
- **THEN** 图板显示中心线、部件可见范围和定位点，并提供左右测点比对及待确认项

#### Scenario: Reconcile readings within drawing tolerance

- **WHEN** 同构型的双侧证据支持对称，且观测差异判定为图纸误差
- **THEN** 用已核实的测点拟合轮廓并按中心面镜像。H5 默认显示校正后的轮廓并保留原始描线供对照，缺少证据的字段继续待核对

#### Scenario: Resolve a possible or confirmed asymmetry

- **WHEN** 左右差值超出图纸容差或资料直接显示不对称
- **THEN** 用同变体、同构型的独立资料复核并记录结果，未解释的差异保持待核对。证据确认真实不对称时，向用户展示部位、差值和来源，由用户确认表达方式后才可定稿和建模

### Requirement: Shared local anchors

每个可见部件、武器挂点、发动机出口和损伤效果锚点 MUST 保存局部三维位置和必要的局部旋转。玩家和敌人的世界变换 MUST 由同一个根节点姿态计算，包含位置、航向、bank 和局部高度。

#### Scenario: Install structural upgrade

- **WHEN** 局内安装机翼、发动机或炮塔升级
- **THEN** 对应部件和其武器挂点出现在正确的局部位置和比例上

#### Scenario: Aircraft banks

- **WHEN** 飞机在转向中产生 bank
- **THEN** 武器挂点和发动机烟雾发射器跟随同一个根节点姿态。命中爆点和碎屑使用事件发生时的接触点或部件姿态

### Requirement: Independent surface damage sites

每个新增破损位置 MUST 在所属部件的可见表面留下独立的小块黑色低多边形破洞，并且每个破洞对应一个独立烟源。各洞口 MUST 使用各自的局部位置与表面朝向持续发出对应档位的烟或火，烟的强度随该洞损伤量、所属部件剩余生命和可燃属性变化，同一部件支持同时存在多个洞口。飞机残血且机身、机翼或发动机存在多处重伤时，各真实烟源自然形成可读烟带。发动机或燃油等可燃部件重伤时 MUST 叠加明显火焰。

#### Scenario: Two holes on one banking wing

- **WHEN** 同一翼段在相隔可辨的两处受损且能将接触位置映射到翼面，随后飞机滚转
- **THEN** 两个洞口 MUST 分别使用各自的表面命中点，洞痕与各自烟火的根部随翼面滚转，已离开的烟团沿世界轨迹消散

#### Scenario: Damage without a usable surface contact

- **WHEN** 损伤缺少可定位到部件表面的接触点
- **THEN** 创建破洞时 MUST 在已知受损部件的可损表面随机取点一次。若无部件归因则从本次承伤且仍附着的部件表面随机选点，洞痕与持续烟火共用选定的部件局部位置

#### Scenario: Damaged tip separates

- **WHEN** 带有破洞和气流挂点的翼尖脱落
- **THEN** 翼尖气流停止续发，脱落件携带自己的洞口并可拖淡烟，母机其余部件的洞口继续独立表现

### Requirement: Aircraft airflow landmarks

机型装配 MUST 标注主翼尖、实际安装的尾翼尖、翼面气流区域及机体各处向来流突出的轮廓顶点。每个挂点 MUST 登记所属部件、局部位置、流向及相对强度，随实际构型和姿态变换。

#### Scenario: Visible secondary streams during flight

- **WHEN** 带有短舱、支柱或外挂突出端点的机型巡航、加速并进入急转
- **THEN** 在战斗视角可辨认每处已标注突出点的短气流及其起点，强度低于主翼尖涡，加速与急转时两者均增强并保持主次

### Requirement: Damage presentation without hit flash

玩家和敌人 MUST 根据部件损伤显示局部受损材质、外发光火花、烟雾、火焰或结构碎裂。开火和命中爆点 MUST 使用外发光核心与柔和光晕形成局部亮度对比。开火和命中 MUST 将发光限制在爆点及粒子范围内，受击时整架飞机的材质不得闪白。

#### Scenario: Damaged engine

- **WHEN** 发动机部件进入严重损伤
- **THEN** 损伤烟火由该发动机表面的相应破洞发出，火焰接续浓烟并受风场影响。正常推进效果仍由发动机出口状态控制

#### Scenario: Damaged wing

- **WHEN** 机翼部件受到连续命中或进入禁用状态
- **THEN** 机翼显示局部外发光火花、裂纹、烟雾或小型碎片，效果不会改变模拟状态

#### Scenario: Impact debris

- **WHEN** 投射物命中并造成足够的部件伤害
- **THEN** 命中点生成外发光粒子和沿命中方向及部件局部法线散开的碎屑，碎屑短时间后回收或消失

### Requirement: Persistent impact smoke

命中烟雾 MUST 绑定到命中世界坐标，短时间保留在原地后逐渐漂移、变淡并消失。持续损伤的烟雾发射源 MUST 随机体移动。烟粒离开发射源后按自己的世界轨迹更新。

#### Scenario: Hit smoke remains in world space

- **WHEN** 敌机高速飞过后在原位置被命中
- **THEN** 命中烟雾短时间留在原位置，不跟随敌机整体移动

#### Scenario: Engine smoke follows aircraft

- **WHEN** 发动机持续损伤并且飞机改变航向或 bank
- **THEN** 发动机烟雾从发动机局部锚点持续生成，发射源跟随飞机姿态和移动，已发出的烟粒形成尾迹

### Requirement: Part debris and detachment

可脱落部件 MUST 在整机进入毁坏或死亡流程时从主机体视觉树分离，继承命中时的世界位置、姿态和速度，并播放短时旋转、下坠、黑灰烟雾或火花效果。部件进入 destroyed 状态但整机仍存活时 MUST 保留在机体上，持续显示局部黑烟或火焰并参与原有轮廓。不可脱落部件 MUST 保留在机体上并使用禁用状态表现。

#### Scenario: Wing tip detaches

- **WHEN** 可脱落翼尖已经进入 destroyed，且所属飞机随后进入整机毁坏流程
- **THEN** 翼尖从机体分离并沿命中方向飞散，主机体继续使用剩余部件构型

#### Scenario: Non-detachable engine disabled

- **WHEN** 不可脱落发动机生命归零
- **THEN** 发动机保留在机体上，停止对应推进力并持续显示损伤烟雾

### Requirement: Aircraft destruction presentation

玩家飞机进入坠毁阶段或敌机整机生命归零时 MUST 使用匹配实体层级的坠落、爆炸、持续烟雾和碎屑表现。击毁表现 MUST 强于普通命中和部件禁用表现。

#### Scenario: Aircraft death

- **WHEN** 整机生命归零
- **THEN** 模型显示下坠或失控滚转，场景生成爆炸、持续烟雾和多方向碎屑

### Requirement: Readable low-poly presentation

飞机模型 MUST 在目标移动端视口保持轮廓、机头方向、主要挂点、烟雾位置和损伤层次可读。

#### Scenario: Narrow viewport

- **WHEN** 场景显示在 360×640 视口
- **THEN** 当前机体轮廓、主要部件和命中特效仍然可辨识

### Requirement: Continuous extension of the receiving wing

每种可玩机型的延翼改装 MUST 在该机型指定侧别、翼层和结构接缝接长现有翼面。相邻翼段 MUST 共用接缝截面，前缘、后缘和上下翼面在接缝处相接，新增翼段沿承载翼面在该处的展向、后掠及上反或下反方向延伸。接缝外侧的原翼段、翼尖及其附属件和锚点随布局整体移位。实际渲染网格、受击轮廓和设备挂点 MUST 使用同一组截面与位移。保留原翼尖后外挂独立方板、复制一片完整机翼或仅增加翼展数值，均属于验收失败。

#### Scenario: Straight lower wing on the Fokker Dr.I

- **WHEN** 在 Dr.I 的同侧下翼混装机枪段和发动机段
- **THEN** 每段在原下翼翼尖内侧沿横轴接长，前后缘分别保持共线，各段高度一致。原下翼翼尖只向外移，中上翼及对侧机翼保持原位

#### Scenario: Terminal geometry on the Zero Model 21

- **WHEN** 零式二一型在单侧连续延翼
- **THEN** 从翼根向外依次为原主翼、新增翼段和原折叠翼尖。最外侧新增段与折叠翼尖共用接缝，折叠线随翼尖外移，该侧仅保留一个原型圆翼尖

#### Scenario: Variant-specific insertion on the Ho 229 V2

- **WHEN** Ho 229 V2 在同侧混装翼根发动机段和外翼机炮段
- **THEN** 发动机段接在中央翼与主翼之间，机炮段接在主翼与翼尖之间，两处分别延续对应翼面的后掠方向，承载设备和外侧翼面随各自插入位置更新

#### Scenario: Geometry acceptance for each playable variant

每个机型 MUST 单独指定承载翼层、插入接缝、翼段宽度及延伸所沿的结构线，使用本机型原有翼肋求取该处的翼型、平面轮廓和高度趋势。模型可共享截面插值和网格生成算法；机型配置缺失时 MUST 报告缺失的机型翼段，禁止以默认角度、默认翼型或通用挂件补画。

- **WHEN** 通过实际升级卡在任一可玩机型上分别进行单侧单段、连续同类及枪与发动机混装验收
- **THEN** 对照改装前后的装配网格，在俯视和正视投影逐段核对两侧接缝、前后缘、翼尖、承载层和设备挂点，并核对相同位置的受击轮廓。左右侧分别验证，以该机型接缝截面及其记录的测量容差判定连续性

