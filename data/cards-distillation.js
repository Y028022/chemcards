// 【化工英语复习卡】distillation 章卡片数据 — 自动生成文件
// 本文件由 tools/merge_cards.py 从 data/cards-distillation-*.json 与公式库合并生成。
// 日常改卡请直接编辑本文件数组(模板见 data/_template-chapter.js 头部注释), 或用 data/cards-distillation-*.json 重跑合并。
// 公式卡的 formula.index 指向 data/formulas-distillation.js 中的公式编号, 不在此处存公式本体。
(function () {
  window.CHEMCARDS_CARDS = window.CHEMCARDS_CARDS || {};
  window.CHEMCARDS_CARDS["distillation"] = [
 {
  "id": "dis-pitfall-001",
  "chapter": "distillation",
  "category": "pitfall",
  "en": "N counts the theoretical trays in the column excluding the equilibrium reboiler; S counts the theoretical stages including the reboiler, so S = N + 1. A total condenser is not counted as a stage. This distinction directly affects the minus-one term in the Fenske equation and the ordinate of the Gilliland chart.",
  "zh": "课程中需要统一的计数口径：正文用 N 表示塔内理论板数，不含平衡再沸器；用 S 表示包含该再沸器的理论级数。因此 S=N+1。全凝器不计理论级。这个区别直接影响 Fenske 方程的减一项及 Gilliland 图的纵坐标。",
  "note": "",
  "formula": null,
  "source": "01 复习范围与阅读顺序"
 },
 {
  "id": "dis-pitfall-002",
  "chapter": "distillation",
  "category": "pitfall",
  "en": "Batch-distillation operating strategies, azeotropic and special distillations are only for supplementary recognition; do not mix them with the core calculations of continuous distillation.",
  "zh": "以下“重点”按本章学习指导和作业类型归纳。间歇精馏操作策略、共沸及特殊蒸馏只作补充识别，不与连续精馏核心计算混用。",
  "note": "",
  "formula": null,
  "source": "01 复习范围与阅读顺序"
 },
 {
  "id": "dis-term-001",
  "chapter": "distillation",
  "category": "term",
  "en": "liquid / vapor mole fractions: x, y",
  "zh": "轻组分液相与汽相摩尔分数",
  "note": "无量纲；默认均指 A",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-002",
  "chapter": "distillation",
  "category": "term",
  "en": "feed / distillate / bottoms composition: x_F, x_D, x_W",
  "zh": "进料、馏出液、釜残液组成",
  "note": "总体进料组成不等于挟紧点组成",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-003",
  "chapter": "distillation",
  "category": "term",
  "en": "molar flow rates: F, D, W",
  "zh": "进料、塔顶、塔底摩尔流量",
  "note": "常用 kmol/h；连续过程",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-004",
  "chapter": "distillation",
  "category": "term",
  "en": "rectifying liquid / vapor flow: L, V",
  "zh": "精馏段液流量、汽流量",
  "note": "kmol/h；不是质量流量",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-005",
  "chapter": "distillation",
  "category": "term",
  "en": "stripping liquid / vapor flow: L', V'",
  "zh": "提馏段液流量、汽流量",
  "note": "撇号区分塔段，不表示微分",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-006",
  "chapter": "distillation",
  "category": "term",
  "en": "reflux ratios: R, R_min",
  "zh": "操作回流比、最小回流比",
  "note": "无量纲；R＝L/D",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-007",
  "chapter": "distillation",
  "category": "term",
  "en": "feed thermal parameter: q",
  "zh": "进料热状况参数",
  "note": "无量纲；冷液可大于 1",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-008",
  "chapter": "distillation",
  "category": "term",
  "en": "K-value / relative volatility: K_i, α",
  "zh": "相平衡比、相对挥发度",
  "note": "无量纲；不能混为一个量",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-009",
  "chapter": "distillation",
  "category": "term",
  "en": "saturation / total pressure: p_i^sat, P",
  "zh": "纯组分饱和蒸气压、混合汽总压",
  "note": "Pa 或 kPa；同式统一单位",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-010",
  "chapter": "distillation",
  "category": "term",
  "en": "theoretical trays: N, N_min",
  "zh": "不含再沸器的理论板数、最少理论板数",
  "note": "本课程正文计数口径",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-011",
  "chapter": "distillation",
  "category": "term",
  "en": "stages: S, S_min",
  "zh": "含平衡再沸器的理论级数、最少理论级数",
  "note": "S＝N＋1",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-012",
  "chapter": "distillation",
  "category": "term",
  "en": "actual trays / overall efficiency: N_P, E_T",
  "zh": "实际塔板数、总板效率",
  "note": "计算时效率通常用小数",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-013",
  "chapter": "distillation",
  "category": "term",
  "en": "Murphree efficiencies: E_MV, E_ML",
  "zh": "汽相、液相默弗里单板效率",
  "note": "使用同一块板进出口组成",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-014",
  "chapter": "distillation",
  "category": "term",
  "en": "molar enthalpy: H_V, H_L, H_F",
  "zh": "汽相、液相、进料摩尔焓",
  "note": "常用 kJ/kmol",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-015",
  "chapter": "distillation",
  "category": "term",
  "en": "molar latent heat: r_D, r_W",
  "zh": "塔顶、塔底摩尔汽化潜热",
  "note": "kJ/kmol；与摩尔流量配用",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-016",
  "chapter": "distillation",
  "category": "term",
  "en": "heat duties / loss: Q_C, Q_B, Q_(loss)",
  "zh": "冷凝器、再沸器热负荷、热损失",
  "note": "常用 kJ/h 或 kW",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-017",
  "chapter": "distillation",
  "category": "term",
  "en": "height / spacing / diameter: Z, H_T, D_c",
  "zh": "塔板区有效高度、板间距、塔内径",
  "note": "m；D_c 避免与馏出量 D 混淆",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-018",
  "chapter": "distillation",
  "category": "term",
  "en": "vapor volumetric flow: Q_V",
  "zh": "汽相体积流量",
  "note": "单位 m³/s；不同于摩尔汽流量 V",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-019",
  "chapter": "distillation",
  "category": "term",
  "en": "superficial / flooding velocity: u, u_f",
  "zh": "空塔气速、液泛限制气速",
  "note": "m/s；按塔截面积计算",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-020",
  "chapter": "distillation",
  "category": "term",
  "en": "batch amounts: n_F, n_W, n_D",
  "zh": "简单蒸馏初始量、釜残量、累积馏出量",
  "note": "kmol；不同于连续流量",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-concept-001",
  "chapter": "distillation",
  "category": "concept",
  "en": "Unit check: 1 kW = 1 kJ/s = 3600 kJ/h. If a latent heat is given in kJ/kg, it must first be used with a mass flow rate. Temperatures substituted into equations of state must be in K; the Antoine equation uses the temperature scale specified by its constants.",
  "zh": "单位检查：1 kW＝1 kJ/s＝3600 kJ/h。潜热若以 kJ/kg 给出，应先配用质量流量。温度代入状态方程必须用 K；安托尼方程则用常数指定的温标。",
  "note": "",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "dis-term-021",
  "chapter": "distillation",
  "category": "term",
  "en": "distillation",
  "zh": "蒸馏",
  "note": "利用组分挥发性差异，通过汽化与冷凝分离液体混合物。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-022",
  "chapter": "distillation",
  "category": "term",
  "en": "rectification / fractional distillation",
  "zh": "精馏",
  "note": "通过回流和多级逆流汽液接触，提高轻重组分的分离程度。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-023",
  "chapter": "distillation",
  "category": "term",
  "en": "simple / differential distillation",
  "zh": "简单蒸馏",
  "note": "釜液逐渐汽化，蒸气及时移走；釜液量与组成随时间变化。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-024",
  "chapter": "distillation",
  "category": "term",
  "en": "equilibrium / flash distillation",
  "zh": "平衡蒸馏 闪蒸",
  "note": "原料部分汽化后，汽液两相在分离条件下达到平衡。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-025",
  "chapter": "distillation",
  "category": "term",
  "en": "continuous distillation",
  "zh": "连续精馏",
  "note": "连续进料并连续采出塔顶、塔底产品；通常按稳态计算。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-026",
  "chapter": "distillation",
  "category": "term",
  "en": "batch distillation with reflux",
  "zh": "间歇精馏",
  "note": "一次装料，带回流分批操作；组成与回流策略可随时间变化。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-027",
  "chapter": "distillation",
  "category": "term",
  "en": "single-stage distillation",
  "zh": "单级蒸馏",
  "note": "只具有一个理想汽液平衡接触级，分离程度有限。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-028",
  "chapter": "distillation",
  "category": "term",
  "en": "multistage distillation",
  "zh": "多级蒸馏",
  "note": "串联多个汽液接触级，逐级实现组分富集。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-029",
  "chapter": "distillation",
  "category": "term",
  "en": "atmospheric distillation",
  "zh": "常压蒸馏",
  "note": "在接近大气压的条件下进行蒸馏。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-030",
  "chapter": "distillation",
  "category": "term",
  "en": "pressurized distillation",
  "zh": "加压蒸馏",
  "note": "提高操作压力；需同时考虑相平衡及冷凝条件。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-031",
  "chapter": "distillation",
  "category": "term",
  "en": "vacuum distillation",
  "zh": "减压蒸馏",
  "note": "降低操作压力以降低沸腾温度，常用于热敏物料。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-032",
  "chapter": "distillation",
  "category": "term",
  "en": "binary mixture",
  "zh": "二元混合物",
  "note": "由两种组分构成；本章主要计算对象。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-033",
  "chapter": "distillation",
  "category": "term",
  "en": "multicomponent mixture",
  "zh": "多组分混合物",
  "note": "含三种及以上组分；二元图解关系不能直接通用。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-034",
  "chapter": "distillation",
  "category": "term",
  "en": "more volatile / light component",
  "zh": "易挥发组分 轻组分",
  "note": "在所考察条件下更易进入汽相的组分，通常记为 A。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-035",
  "chapter": "distillation",
  "category": "term",
  "en": "less volatile / heavy component",
  "zh": "难挥发组分 重组分",
  "note": "相对更易留在液相的组分，通常记为 B。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-036",
  "chapter": "distillation",
  "category": "term",
  "en": "vaporization and condensation",
  "zh": "汽化与冷凝",
  "note": "分别指液相变为汽相、汽相变为液相。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-037",
  "chapter": "distillation",
  "category": "term",
  "en": "partial vaporization / condensation",
  "zh": "部分汽化与部分冷凝",
  "note": "仅一部分物料发生相变，使两相组成出现差别。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-038",
  "chapter": "distillation",
  "category": "term",
  "en": "countercurrent contact",
  "zh": "逆流接触",
  "note": "上升蒸气与下降液体方向相反，维持逐级分离。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-039",
  "chapter": "distillation",
  "category": "term",
  "en": "ideal solution",
  "zh": "理想溶液",
  "note": "液相活度系数取 1；低压理想汽相条件下可用拉乌尔定律。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-040",
  "chapter": "distillation",
  "category": "term",
  "en": "non-ideal solution",
  "zh": "非理想溶液",
  "note": "偏离理想溶液规律；可能存在共沸等现象，不能一律取恒定相对挥发度。",
  "formula": null,
  "source": "03 蒸馏原理与物系词汇"
 },
 {
  "id": "dis-term-041",
  "chapter": "distillation",
  "category": "term",
  "en": "vapor–liquid equilibrium VLE",
  "zh": "汽液平衡",
  "note": "两相温度、压力相同，并在组分化学势意义上达到平衡。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-042",
  "chapter": "distillation",
  "category": "term",
  "en": "equilibrium composition",
  "zh": "平衡组成",
  "note": "给定温度与压力下，相互平衡的液相组成与汽相组成。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-043",
  "chapter": "distillation",
  "category": "term",
  "en": "mole fraction",
  "zh": "摩尔分数",
  "note": "某组分物质的量除以混合物总物质的量；取值 0 至 1。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-044",
  "chapter": "distillation",
  "category": "term",
  "en": "mass fraction",
  "zh": "质量分数",
  "note": "某组分质量占总质量的比例；不能直接代入摩尔基准方程。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-045",
  "chapter": "distillation",
  "category": "term",
  "en": "volatility",
  "zh": "挥发度",
  "note": "课件定义为组分平衡分压与其液相摩尔分数之比。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-046",
  "chapter": "distillation",
  "category": "term",
  "en": "relative volatility",
  "zh": "相对挥发度",
  "note": "两组分挥发度之比；反映汽液组成差异和分离难易。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-047",
  "chapter": "distillation",
  "category": "term",
  "en": "equilibrium ratio / K-value",
  "zh": "平衡常数 相平衡比",
  "note": "平衡时某组分汽相摩尔分数与液相摩尔分数之比。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-048",
  "chapter": "distillation",
  "category": "term",
  "en": "saturation vapor pressure",
  "zh": "饱和蒸气压",
  "note": "纯组分在指定温度下与其液体平衡的蒸气压力。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-049",
  "chapter": "distillation",
  "category": "term",
  "en": "total pressure and partial pressure",
  "zh": "总压与分压",
  "note": "混合汽体总压为各组分分压之和。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-050",
  "chapter": "distillation",
  "category": "term",
  "en": "Raoult's law",
  "zh": "拉乌尔定律",
  "note": "理想液相中，组分平衡分压等于纯组分饱和蒸气压乘液相摩尔分数。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-051",
  "chapter": "distillation",
  "category": "term",
  "en": "Dalton's law",
  "zh": "道尔顿分压定律",
  "note": "理想汽体混合物中，组分分压等于总压乘汽相摩尔分数。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-052",
  "chapter": "distillation",
  "category": "term",
  "en": "Antoine equation",
  "zh": "安托尼方程",
  "note": "以经验常数关联纯组分饱和蒸气压与温度。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-053",
  "chapter": "distillation",
  "category": "term",
  "en": "bubble point",
  "zh": "泡点",
  "note": "定压加热液体时，第一小泡蒸气出现的温度或状态。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-054",
  "chapter": "distillation",
  "category": "term",
  "en": "dew point",
  "zh": "露点",
  "note": "定压冷却蒸气时，第一小滴液体出现的温度或状态。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-055",
  "chapter": "distillation",
  "category": "term",
  "en": "bubble-point / liquid curve",
  "zh": "泡点线 液相线",
  "note": "温度组成图中饱和液体的状态轨迹。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-056",
  "chapter": "distillation",
  "category": "term",
  "en": "dew-point / vapor curve",
  "zh": "露点线 汽相线",
  "note": "温度组成图中饱和蒸气的状态轨迹。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-057",
  "chapter": "distillation",
  "category": "term",
  "en": "two-phase region",
  "zh": "两相区",
  "note": "温度组成图中泡点线与露点线之间的汽液共存区。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-058",
  "chapter": "distillation",
  "category": "term",
  "en": "temperature–composition diagram",
  "zh": "温度组成图",
  "note": "定压下表示温度与汽液组成关系的 T–x–y 图。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-059",
  "chapter": "distillation",
  "category": "term",
  "en": "equilibrium curve",
  "zh": "汽液平衡曲线",
  "note": "x–y 图中相互平衡的液相与汽相组成的轨迹。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-060",
  "chapter": "distillation",
  "category": "term",
  "en": "diagonal line",
  "zh": "对角线",
  "note": "x–y 图中 y＝x；全回流时操作线与其重合。",
  "formula": null,
  "source": "04 汽液平衡与相图词汇"
 },
 {
  "id": "dis-term-061",
  "chapter": "distillation",
  "category": "term",
  "en": "distillation column",
  "zh": "精馏塔",
  "note": "进行多级汽液接触与分离的设备。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-062",
  "chapter": "distillation",
  "category": "term",
  "en": "tray column / plate column",
  "zh": "板式塔",
  "note": "以多层塔板组织汽液接触，属于级式接触设备。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-063",
  "chapter": "distillation",
  "category": "term",
  "en": "packed column",
  "zh": "填料塔",
  "note": "利用填料表面组织连续汽液接触。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-064",
  "chapter": "distillation",
  "category": "term",
  "en": "feed",
  "zh": "进料 原料",
  "note": "进入塔内的原料物流；组成一般指总体组成。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-065",
  "chapter": "distillation",
  "category": "term",
  "en": "feed tray / feed stage",
  "zh": "进料板",
  "note": "接收进料的塔板；位置影响上下两段分离负担。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-066",
  "chapter": "distillation",
  "category": "term",
  "en": "rectifying / enriching section",
  "zh": "精馏段",
  "note": "进料位置以上的塔段，主要使上升蒸气富集轻组分。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-067",
  "chapter": "distillation",
  "category": "term",
  "en": "stripping section",
  "zh": "提馏段",
  "note": "进料位置以下的塔段，主要从液体中脱除轻组分。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-068",
  "chapter": "distillation",
  "category": "term",
  "en": "distillate / overhead product",
  "zh": "塔顶馏出液",
  "note": "塔顶采出的产品；全凝器下与顶部蒸气组成相同。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-069",
  "chapter": "distillation",
  "category": "term",
  "en": "bottoms / bottom product",
  "zh": "塔底釜残液",
  "note": "从塔釜采出的产品；通常富集重组分。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-070",
  "chapter": "distillation",
  "category": "term",
  "en": "condenser",
  "zh": "冷凝器",
  "note": "移走顶部蒸气热量并形成回流与产品的设备。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-071",
  "chapter": "distillation",
  "category": "term",
  "en": "total condenser",
  "zh": "全凝器",
  "note": "将进入蒸气全部冷凝，通常不计作一个理论平衡级。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-072",
  "chapter": "distillation",
  "category": "term",
  "en": "partial condenser",
  "zh": "分凝器",
  "note": "只冷凝部分蒸气；若两股出口达到平衡，可计一个理论级。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-073",
  "chapter": "distillation",
  "category": "term",
  "en": "reboiler",
  "zh": "再沸器",
  "note": "向底部液体供热并产生返回塔内的蒸气。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-074",
  "chapter": "distillation",
  "category": "term",
  "en": "partial / equilibrium reboiler",
  "zh": "部分再沸器 平衡再沸器",
  "note": "流出汽液近似平衡时可计一个理论级，但不是实体塔板。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-075",
  "chapter": "distillation",
  "category": "term",
  "en": "reflux",
  "zh": "回流液",
  "note": "由塔顶返回塔内的液体，提供精馏段下降液流。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-076",
  "chapter": "distillation",
  "category": "term",
  "en": "boilup / rising vapor",
  "zh": "汽相回流 上升蒸气",
  "note": "由再沸器产生并返回塔内的蒸气，支撑提馏段分离。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-077",
  "chapter": "distillation",
  "category": "term",
  "en": "liquid load",
  "zh": "液相负荷",
  "note": "相应塔段内下降液体的摩尔流量或体积流量，须辨基准。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-078",
  "chapter": "distillation",
  "category": "term",
  "en": "vapor load",
  "zh": "汽相负荷",
  "note": "相应塔段内上升蒸气的摩尔流量或体积流量，须辨基准。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-079",
  "chapter": "distillation",
  "category": "term",
  "en": "distillate-to-feed ratio",
  "zh": "采出率",
  "note": "塔顶产品流量与进料流量之比，不等于轻组分回收率。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-080",
  "chapter": "distillation",
  "category": "term",
  "en": "component recovery",
  "zh": "组分回收率",
  "note": "指定产品中该组分的量占进料中该组分量的比例。",
  "formula": null,
  "source": "05 精馏流程与塔内物流词汇"
 },
 {
  "id": "dis-term-081",
  "chapter": "distillation",
  "category": "term",
  "en": "feed thermal condition parameter q",
  "zh": "进料热状况参数",
  "note": "反映进料焓状态及其对塔内液汽流量的影响。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-082",
  "chapter": "distillation",
  "category": "term",
  "en": "subcooled liquid / cold liquid",
  "zh": "冷液 过冷液体",
  "note": "低于泡点温度的液体进料；q 大于 1。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-083",
  "chapter": "distillation",
  "category": "term",
  "en": "saturated-liquid / bubble-point feed",
  "zh": "饱和液体 泡点进料",
  "note": "进料恰处于泡点；q 等于 1。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-084",
  "chapter": "distillation",
  "category": "term",
  "en": "partially vaporized / two-phase feed",
  "zh": "汽液混合进料",
  "note": "处于有效两相状态；0＜q＜1。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-085",
  "chapter": "distillation",
  "category": "term",
  "en": "saturated-vapor / dew-point feed",
  "zh": "饱和蒸气 露点进料",
  "note": "进料恰处于露点；q 等于 0。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-086",
  "chapter": "distillation",
  "category": "term",
  "en": "superheated vapor",
  "zh": "过热蒸气",
  "note": "高于露点温度的蒸气进料；q 小于 0。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-087",
  "chapter": "distillation",
  "category": "term",
  "en": "q-line / feed line",
  "zh": "进料线",
  "note": "同一进料条件下，两段操作线交点的轨迹。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-088",
  "chapter": "distillation",
  "category": "term",
  "en": "theoretical tray / equilibrium stage",
  "zh": "理论板 理论级",
  "note": "离开该级的汽液两相达到平衡的理想接触级。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-089",
  "chapter": "distillation",
  "category": "term",
  "en": "actual tray",
  "zh": "实际塔板",
  "note": "真实设备中的塔板；出板汽液通常未完全达到平衡。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-090",
  "chapter": "distillation",
  "category": "term",
  "en": "constant molar overflow CMO",
  "zh": "恒摩尔流假定",
  "note": "同一塔段各板汽相摩尔流量近似恒定，液相摩尔流量也近似恒定。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-091",
  "chapter": "distillation",
  "category": "term",
  "en": "operating line",
  "zh": "操作线",
  "note": "由物料衡算得到相邻级汽液组成之间的关系。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-092",
  "chapter": "distillation",
  "category": "term",
  "en": "plate-to-plate calculation",
  "zh": "逐板计算法",
  "note": "交替使用平衡方程与操作线，逐级求组成和理论板数。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-093",
  "chapter": "distillation",
  "category": "term",
  "en": "McCabe–Thiele method",
  "zh": "麦凯布蒂勒图解法",
  "note": "在 x–y 图上交替作平衡与操作阶梯，确定理论级数。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-094",
  "chapter": "distillation",
  "category": "term",
  "en": "reflux ratio",
  "zh": "回流比",
  "note": "塔顶液体回流量与馏出液采出量之比。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-095",
  "chapter": "distillation",
  "category": "term",
  "en": "total reflux",
  "zh": "全回流",
  "note": "顶部冷凝液全部回塔；理想稳态比较下无进料、无产品采出。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-096",
  "chapter": "distillation",
  "category": "term",
  "en": "minimum theoretical trays",
  "zh": "最少理论板数",
  "note": "给定分离任务在全回流极限下所需的最少理论板数。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-097",
  "chapter": "distillation",
  "category": "term",
  "en": "minimum reflux ratio",
  "zh": "最小回流比",
  "note": "给定分离任务所允许的回流比极限，理论级数趋于无穷。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-098",
  "chapter": "distillation",
  "category": "term",
  "en": "pinch point",
  "zh": "挟紧点",
  "note": "操作线与平衡线接触，局部分离推动力趋近零的位置。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-099",
  "chapter": "distillation",
  "category": "term",
  "en": "optimum feed location",
  "zh": "适宜进料位置",
  "note": "使两段分离负担匹配、完成任务所需级数较少的进料位置。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-100",
  "chapter": "distillation",
  "category": "term",
  "en": "Fenske equation / Gilliland correlation",
  "zh": "芬斯克方程与吉利兰关联",
  "note": "分别用于全回流最少级数及有限回流级数的简捷估算。",
  "formula": null,
  "source": "06 进料热状况与理论级词汇"
 },
 {
  "id": "dis-term-101",
  "chapter": "distillation",
  "category": "term",
  "en": "molar enthalpy",
  "zh": "摩尔焓",
  "note": "单位物质的量物料的焓；与流量基准保持一致。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-102",
  "chapter": "distillation",
  "category": "term",
  "en": "latent heat of vaporization",
  "zh": "汽化潜热",
  "note": "饱和液体转化为饱和蒸气所需的单位质量或摩尔热量。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-103",
  "chapter": "distillation",
  "category": "term",
  "en": "heat duty",
  "zh": "热负荷",
  "note": "单位时间传入或移出的热量，如冷凝器或再沸器热负荷。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-104",
  "chapter": "distillation",
  "category": "term",
  "en": "heat loss",
  "zh": "热损失",
  "note": "向周围环境散失的热量；不直接等于设备的有效汽化热。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-105",
  "chapter": "distillation",
  "category": "term",
  "en": "cooling-medium flow rate",
  "zh": "冷却介质用量",
  "note": "依据冷凝器热负荷及冷却介质焓升计算。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-106",
  "chapter": "distillation",
  "category": "term",
  "en": "heating-steam consumption",
  "zh": "加热蒸汽用量",
  "note": "依据再沸器热负荷及加热蒸汽焓降计算。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-107",
  "chapter": "distillation",
  "category": "term",
  "en": "heat-pump distillation",
  "zh": "热泵精馏",
  "note": "压缩塔顶蒸气提高温位，用于塔底再沸供热。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-108",
  "chapter": "distillation",
  "category": "term",
  "en": "multi-effect distillation",
  "zh": "多效精馏",
  "note": "利用不同压力下的温位差，使前效蒸气为后效供热。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-109",
  "chapter": "distillation",
  "category": "term",
  "en": "feed preheating",
  "zh": "进料预热",
  "note": "利用适宜热源提高进料焓，改变外部公用工程需求。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-110",
  "chapter": "distillation",
  "category": "term",
  "en": "heat integration",
  "zh": "热集成",
  "note": "将过程放热与需热物流匹配，回收可利用热量。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-111",
  "chapter": "distillation",
  "category": "term",
  "en": "design calculation",
  "zh": "设计计算",
  "note": "已知分离任务，确定回流比、理论板数与设备尺寸。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-112",
  "chapter": "distillation",
  "category": "term",
  "en": "rating / operation calculation",
  "zh": "操作计算",
  "note": "设备结构已定时，判断工况改变后的分离效果。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-113",
  "chapter": "distillation",
  "category": "term",
  "en": "azeotrope / azeotropic point",
  "zh": "共沸物 共沸点",
  "note": "在一定压力下汽液组成相同；普通精馏可能受分离极限约束。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-114",
  "chapter": "distillation",
  "category": "term",
  "en": "extractive distillation",
  "zh": "萃取精馏",
  "note": "补充识别词：加入适宜溶剂改变相对挥发度。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-115",
  "chapter": "distillation",
  "category": "term",
  "en": "azeotropic distillation",
  "zh": "共沸精馏",
  "note": "补充识别词：利用共沸行为及辅助分离流程完成分离。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-116",
  "chapter": "distillation",
  "category": "term",
  "en": "constant reflux ratio / constant distillate composition",
  "zh": "恒回流比与恒馏出液组成",
  "note": "补充识别词：间歇精馏的两类操作策略，随时间变化的变量不同。",
  "formula": null,
  "source": "07 热量衡算操作与补充词汇"
 },
 {
  "id": "dis-term-117",
  "chapter": "distillation",
  "category": "term",
  "en": "bubble-cap tray",
  "zh": "泡罩塔板",
  "note": "由升气管和泡罩引导汽体进入液层；结构较复杂，压降较高。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-118",
  "chapter": "distillation",
  "category": "term",
  "en": "sieve tray",
  "zh": "筛孔塔板",
  "note": "汽体经筛孔穿过液层；结构简单，但低负荷时较易漏液。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-119",
  "chapter": "distillation",
  "category": "term",
  "en": "valve tray",
  "zh": "浮阀塔板",
  "note": "阀片开度随汽量改变；通常有较宽操作弹性。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-120",
  "chapter": "distillation",
  "category": "term",
  "en": "cross-flow / countercurrent tray",
  "zh": "错流式与逆流式塔板",
  "note": "分别指有降液管横向流液，以及无降液管汽液逆向过孔等结构。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-121",
  "chapter": "distillation",
  "category": "term",
  "en": "downcomer",
  "zh": "降液管",
  "note": "将上层液体输送至下层，同时提供汽液分离空间。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-122",
  "chapter": "distillation",
  "category": "term",
  "en": "outlet weir / overflow weir",
  "zh": "溢流堰",
  "note": "维持板上液层并使液体有组织地流入降液管。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-123",
  "chapter": "distillation",
  "category": "term",
  "en": "seal pan and liquid seal",
  "zh": "受液盘与液封",
  "note": "接收上层来液并形成液封，抑制蒸气从降液管短路。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-124",
  "chapter": "distillation",
  "category": "term",
  "en": "tray spacing",
  "zh": "塔板间距",
  "note": "相邻实体塔板之间的垂直距离。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-125",
  "chapter": "distillation",
  "category": "term",
  "en": "bubbling / honeycomb regime",
  "zh": "鼓泡与蜂窝接触状态",
  "note": "汽速较低至逐渐增大时出现的两种接触形态。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-126",
  "chapter": "distillation",
  "category": "term",
  "en": "froth / spray regime",
  "zh": "泡沫与喷射接触状态",
  "note": "较大汽速下的接触形态；汽速过高可能导致过量夹带。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-127",
  "chapter": "distillation",
  "category": "term",
  "en": "tray pressure drop",
  "zh": "塔板压降",
  "note": "汽体通过塔板与液层等所需克服的压力损失。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-128",
  "chapter": "distillation",
  "category": "term",
  "en": "hydraulic gradient",
  "zh": "液面落差",
  "note": "液体横向流过塔板时为克服阻力而形成的液面高度差。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-129",
  "chapter": "distillation",
  "category": "term",
  "en": "weeping",
  "zh": "漏液",
  "note": "汽速过低，液体从汽孔不正常下漏，降低有效接触。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-130",
  "chapter": "distillation",
  "category": "term",
  "en": "entrainment / froth entrainment",
  "zh": "雾沫夹带",
  "note": "上升汽体将液滴带向上层，造成液体返混。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-131",
  "chapter": "distillation",
  "category": "term",
  "en": "flooding",
  "zh": "液泛",
  "note": "汽液负荷过高等导致液体积聚、正常逆流操作被破坏。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-132",
  "chapter": "distillation",
  "category": "term",
  "en": "downcomer flooding",
  "zh": "降液管液泛",
  "note": "降液管排液受阻或液层过高，引起液体向上积聚。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-133",
  "chapter": "distillation",
  "category": "term",
  "en": "tray capacity / performance diagram",
  "zh": "负荷性能图",
  "note": "用汽液负荷边界表示塔板可正常运行的区域。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-134",
  "chapter": "distillation",
  "category": "term",
  "en": "superficial vapor velocity",
  "zh": "空塔气速",
  "note": "以整个塔截面积计算的表观汽速，不等于孔内汽速。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-135",
  "chapter": "distillation",
  "category": "term",
  "en": "turndown ratio / operating flexibility",
  "zh": "操作弹性",
  "note": "沿指定操作线，允许的最大负荷与最小负荷之比。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-term-136",
  "chapter": "distillation",
  "category": "term",
  "en": "overall tray / Murphree efficiency",
  "zh": "总板效率与默弗里效率",
  "note": "前者对应整塔理论板与实际板之比；后者评价单板增浓效果。",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-concept-002",
  "chapter": "distillation",
  "category": "concept",
  "en": "Terminology note: vapor refers to condensable vapor; this chapter uses vapor–liquid equilibrium to emphasize the phase equilibrium between vapor and liquid.",
  "zh": "术语提醒：vapor 指可凝结的蒸气；本章用“汽液平衡”强调蒸气与液体之间的相平衡。",
  "note": "",
  "formula": null,
  "source": "08 塔板结构与流体力学词汇"
 },
 {
  "id": "dis-concept-003",
  "chapter": "distillation",
  "category": "concept",
  "en": "Distillation separates a mixture by differences in volatility.",
  "zh": "蒸馏的分离依据：通过部分汽化形成与液体组成不同的蒸气，再经冷凝取出产品。对常规轻组分 A，平衡汽相通常比液相更富 A；沸点差可用于理解，但本质应落在汽液平衡关系。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照 原理与相平衡"
 },
 {
  "id": "dis-concept-004",
  "chapter": "distillation",
  "category": "concept",
  "en": "Rectification uses reflux and repeated countercurrent vapor–liquid contact.",
  "zh": "精馏的作用机制：回流液向下、蒸气向上，每级接触兼有传热与传质。轻组分逐渐向塔顶富集，重组分向塔底富集；一次简单汽化不能替代这种多级分离。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照 原理与相平衡"
 },
 {
  "id": "dis-concept-005",
  "chapter": "distillation",
  "category": "concept",
  "en": "Equilibrium does not require equal compositions in the two phases.",
  "zh": "汽液平衡与组成差：平衡要求两相间无净组分迁移趋势，而不要求轻组分摩尔分数相等。一般 y^(∗)≠ x；对于恒相对挥发度模型，若 α>1 且 0<x<1，则 y^(∗)>x。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照 原理与相平衡"
 },
 {
  "id": "dis-concept-006",
  "chapter": "distillation",
  "category": "concept",
  "en": "The bubble point marks the first vapor bubble; the dew point marks the first liquid drop.",
  "zh": "泡点与露点：定压下液体升温到第一泡蒸气出现时为泡点；蒸气降温到第一滴液体出现时为露点。在 T–x–y 图的两相区，用同一温度水平线读取两端平衡组成。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照 原理与相平衡"
 },
 {
  "id": "dis-concept-007",
  "chapter": "distillation",
  "category": "concept",
  "en": "Relative volatility compares the vaporizing tendencies of two components.",
  "zh": "相对挥发度：相对挥发度是比值，不能由某个组分蒸气压增大便断定它也增大。在其他条件相近时，α 越偏离 1，汽液组成差通常越大，分离越容易。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照 原理与相平衡"
 },
 {
  "id": "dis-concept-008",
  "chapter": "distillation",
  "category": "concept",
  "en": "Flash distillation is a single equilibrium split; simple distillation removes vapor continuously from a batch.",
  "zh": "闪蒸与简单蒸馏：闪蒸的最终汽、液出口在同一分离条件下平衡；简单蒸馏的瞬时蒸气与当时釜液平衡，但整批累积馏出液不与最终釜液处于同一平衡状态。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照 原理与相平衡"
 },
 {
  "id": "dis-concept-009",
  "chapter": "distillation",
  "category": "concept",
  "en": "Supplementary boundary: at the azeotropic point, x = y. Ordinary distillation may be limited by the azeotropic composition; adding more trays alone cannot guarantee arbitrary purity.",
  "zh": "补充边界：在共沸点有 x=y。普通精馏可能受到共沸组成限制，不能仅凭“增加板数”保证得到任意纯度。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照 原理与相平衡"
 },
 {
  "id": "dis-concept-010",
  "chapter": "distillation",
  "category": "concept",
  "en": "A theoretical stage brings its leaving vapor and liquid streams to equilibrium.",
  "zh": "理论板：同级出板汽液由平衡方程联系，例如 y_n=y^(∗)(x_n)；进入与离开同一块板的汽体组成不是同一个量。理论板的定义不要求液量等于汽量。",
  "note": "",
  "formula": null,
  "source": "10 核心概念中英对照 模型与极限"
 },
 {
  "id": "dis-concept-011",
  "chapter": "distillation",
  "category": "concept",
  "en": "Constant molar overflow assumes constant vapor and liquid molar rates within each section.",
  "zh": "恒摩尔流：分别要求同一塔段内汽流量恒定、液流量恒定。跨越进料位置后可发生变化；也不要求 L=V。近似条件包括摩尔汽化潜热相近、混合热和显热变化较小、散热可忽略。",
  "note": "",
  "formula": null,
  "source": "10 核心概念中英对照 模型与极限"
 },
 {
  "id": "dis-concept-012",
  "chapter": "distillation",
  "category": "concept",
  "en": "An operating line follows material balances; an equilibrium curve follows phase equilibrium.",
  "zh": "操作线与平衡线：操作线常联系 x_n 与 y_(n+1)，即相邻板之间的物流；平衡线联系 x_n 与 y_n，即同一理论板出口。两者不能互相替代。",
  "note": "",
  "formula": null,
  "source": "10 核心概念中英对照 模型与极限"
 },
 {
  "id": "dis-concept-013",
  "chapter": "distillation",
  "category": "concept",
  "en": "The q-line locates the intersection of the two operating lines for a given feed condition.",
  "zh": "进料热状况与 q 线：q 由焓状态定义；在有效汽液两相近似下可理解成液体摩尔分率。q 线本身不是平衡线，普通操作时两操作线交点也不一定在平衡线上。",
  "note": "",
  "formula": null,
  "source": "10 核心概念中英对照 模型与极限"
 },
 {
  "id": "dis-concept-014",
  "chapter": "distillation",
  "category": "concept",
  "en": "Total reflux gives minimum stages; minimum reflux requires infinitely many stages.",
  "zh": "全回流与最小回流比：全回流时没有正常连续产品采出，两段操作线退化为对角线。达到最小回流比时出现挟紧区，完成指定非平凡分离任务所需理论级数趋于无穷。",
  "note": "",
  "formula": null,
  "source": "10 核心概念中英对照 模型与极限"
 },
 {
  "id": "dis-concept-015",
  "chapter": "distillation",
  "category": "concept",
  "en": "Tray efficiency connects ideal separation stages to actual column hardware.",
  "zh": "效率与实际设备：先明确理论级是否含再沸器，再换算实体塔板数。总板效率、单板效率和点效率定义不同；默弗里效率不能简单当成每块板的汽化率。",
  "note": "",
  "formula": null,
  "source": "10 核心概念中英对照 模型与极限"
 },
 {
  "id": "dis-concept-016",
  "chapter": "distillation",
  "category": "concept",
  "en": "When comparing changes in variables, first state the fixed conditions. Design problems usually fix the separation task; operation problems usually fix the column structure. The same statement 'higher reflux, fewer trays' cannot be applied directly to both.",
  "zh": "比较变量变化时先列出固定条件。设计问题通常固定分离任务；操作问题通常固定塔结构。两者不能直接套用同一句“回流增大、板数减少”。",
  "note": "",
  "formula": null,
  "source": "10 核心概念中英对照 模型与极限"
 },
 {
  "id": "dis-formula-001",
  "chapter": "distillation",
  "category": "formula",
  "en": "F01 Raoult's law and Dalton's law",
  "zh": "拉乌尔定律与道尔顿定律",
  "note": "适用：理想液相及理想汽相近似。饱和蒸气压取该平衡温度下的数值。",
  "formula": {
   "index": 60,
   "plain": "p_i=x_i p_i^sat,   p_i=y_i P,   P=∑_(i=1)^cp_i"
  },
  "source": "11 汽液平衡核心公式"
 },
 {
  "id": "dis-formula-002",
  "chapter": "distillation",
  "category": "formula",
  "en": "F02 Phase equilibrium ratio (K value)",
  "zh": "相平衡比",
  "note": "适用于理想体系；一般相平衡比定义仍为汽液摩尔分数之比。",
  "formula": {
   "index": 61,
   "plain": "K_i=(y_i)/(x_i)=(p_i^sat)/(P),   y_i=K_i x_i; K_i=p_i^sat/P"
  },
  "source": "11 汽液平衡核心公式"
 },
 {
  "id": "dis-formula-003",
  "chapter": "distillation",
  "category": "formula",
  "en": "F03 Relative volatility",
  "zh": "相对挥发度",
  "note": "饱和蒸气压之比只适用于相应理想体系；通常把 A 选为易挥发组分。",
  "formula": {
   "index": 63,
   "plain": "α_AB=(K_A)/(K_B)=(y_A/x_A)/(y_B/x_B),   α_AB=(p_A^sat)/(p_B^sat)"
  },
  "source": "11 汽液平衡核心公式"
 },
 {
  "id": "dis-formula-004",
  "chapter": "distillation",
  "category": "formula",
  "en": "F04 Binary equilibrium relation and its inverse form",
  "zh": "二元平衡关系及反解",
  "note": "二元组成，恒定或采用局部有效相对挥发度。逐板计算常用反解式由汽相求液相。",
  "formula": {
   "index": 64,
   "plain": "y^(∗)=(α x)/(1+(α−1)x),   x=(y^(∗))/(α−(α−1)y^(∗))"
  },
  "source": "11 汽液平衡核心公式"
 },
 {
  "id": "dis-formula-005",
  "chapter": "distillation",
  "category": "formula",
  "en": "F05 Bubble-point and dew-point calculation conditions",
  "zh": "泡点与露点计算条件",
  "note": "已知 P 与 x 求泡点温度；已知 P 与 y 求露点温度。随试算温度更新饱和蒸气压和 K。",
  "formula": {
   "index": 65,
   "plain": "∑_(i=1)^cK_i x_i=1,   ∑_(i=1)^c(y_i)/(K_i)=1"
  },
  "source": "11 汽液平衡核心公式"
 },
 {
  "id": "dis-formula-006",
  "chapter": "distillation",
  "category": "formula",
  "en": "F06 Compositions of a binary ideal system at given temperature and pressure",
  "zh": "二元理想体系在已知温度压力下的组成",
  "note": "前提是该温度压力处于可成立的汽液两相平衡状态，计算结果须在 0 至 1 内。",
  "formula": {
   "index": 66,
   "plain": "x_A=(P−p_B^sat)/(p_A^sat−p_B^sat),   y_A=(x_Ap_A^sat)/(P)"
  },
  "source": "11 汽液平衡核心公式"
 },
 {
  "id": "dis-formula-007",
  "chapter": "distillation",
  "category": "formula",
  "en": "F07 Antoine equation",
  "zh": "安托尼方程",
  "note": "常数与蒸气压单位、温标及适用温度范围成套使用。lg 为常用对数，不可擅自改为 ln。",
  "formula": {
   "index": 67,
   "plain": "lg p_i^sat=A_i−(B_i)/(t+C_i)"
  },
  "source": "11 汽液平衡核心公式"
 },
 {
  "id": "dis-formula-008",
  "chapter": "distillation",
  "category": "formula",
  "en": "F08 Conversion between mass fraction and mole fraction",
  "zh": "质量分数与摩尔分数转换",
  "note": "混合物组成以质量分数给出时，先转为摩尔分数再使用本章摩尔衡算和相平衡式。",
  "formula": {
   "index": 68,
   "plain": "x_i=(w_i/M_i)/(∑_(j=1)^cw_j/M_j)"
  },
  "source": "11 汽液平衡核心公式"
 },
 {
  "id": "dis-formula-009",
  "chapter": "distillation",
  "category": "formula",
  "en": "F09 Overall balance and light-component balance of flash vaporization",
  "zh": "闪蒸总量与轻组分衡算",
  "note": "此页 V_f、L_f 是闪蒸汽液出口流量，z_F 为原料总体组成，避免与精馏塔符号混淆。",
  "formula": {
   "index": 69,
   "plain": "F=V_f+L_f,   Fz_F=V_fy+L_fx"
  },
  "source": "12 闪蒸与简单蒸馏核心公式"
 },
 {
  "id": "dis-formula-010",
  "chapter": "distillation",
  "category": "formula",
  "en": "F10 Vaporized fraction and material-balance line of flash",
  "zh": "闪蒸汽化率与物料衡算线",
  "note": "联立平衡关系求 x、y 与汽化率。此处液化率 q_f=1−β 是实际流量分率。",
  "formula": {
   "index": 73,
   "plain": "β=(V_f)/(F)=(z_F−x)/(y−x),   z_F=(1−β)x+β y"
  },
  "source": "12 闪蒸与简单蒸馏核心公式"
 },
 {
  "id": "dis-formula-011",
  "chapter": "distillation",
  "category": "formula",
  "en": "F11 Flash energy balance",
  "zh": "闪蒸能量衡算",
  "note": "Q 为流入计算边界的净热量；若阀门与分离器作为绝热边界，取 Q＝0，并使用加热后的进料焓。",
  "formula": {
   "index": 75,
   "plain": "FH_F+Q=V_fH_V+L_fH_L"
  },
  "source": "12 闪蒸与简单蒸馏核心公式"
 },
 {
  "id": "dis-formula-012",
  "chapter": "distillation",
  "category": "formula",
  "en": "F12 Rayleigh equation for simple distillation",
  "zh": "简单蒸馏的瑞利方程",
  "note": "适用：间歇单级、釜液充分混合、瞬时蒸气与釜液平衡、蒸气及时移走，忽略相关持液与损失。",
  "formula": {
   "index": 76,
   "plain": "ln(n_F)/(n_W)=∫_x_W^x_F(dx)/(y^(∗)(x)−x)"
  },
  "source": "12 闪蒸与简单蒸馏核心公式"
 },
 {
  "id": "dis-formula-013",
  "chapter": "distillation",
  "category": "formula",
  "en": "F13 Integrated result at constant relative volatility",
  "zh": "恒相对挥发度下的积分结果",
  "note": "适用 α>1，x 均为轻组分摩尔分数。本式使用自然对数 ln。",
  "formula": {
   "index": 77,
   "plain": "ln(n_F)/(n_W)=(1)/(α−1)[ln(x_F)/(x_W)+αln(1−x_W)/(1−x_F)]"
  },
  "source": "12 闪蒸与简单蒸馏核心公式"
 },
 {
  "id": "dis-formula-014",
  "chapter": "distillation",
  "category": "formula",
  "en": "F14 Total distillate amount and average composition",
  "zh": "累积馏出量与平均组成",
  "note": "平均馏出液组成必须用整批物料衡算；不能拿最终瞬时汽相组成直接替代。",
  "formula": {
   "index": 79,
   "plain": "n_D=n_F−n_W,   y̅_D=(n_Fx_F−n_Wx_W)/(n_F−n_W)"
  },
  "source": "12 闪蒸与简单蒸馏核心公式"
 },
 {
  "id": "dis-concept-017",
  "chapter": "distillation",
  "category": "concept",
  "en": "Under comparable feed, pressure and total vaporized fraction, the average distillate composition of simple distillation is usually richer in the light component than that of flash (equilibrium) distillation. The comparison conditions must be stated, and the instantaneous vapor composition must be distinguished from the cumulative average composition.",
  "zh": "常见比较题：在相同原料、压力及总汽化率等可比条件下，简单蒸馏的平均馏出液通常比平衡蒸馏更富轻组分。答题必须说明比较条件，并区分瞬时组成与累积平均组成。",
  "note": "",
  "formula": null,
  "source": "12 闪蒸与简单蒸馏核心公式"
 },
 {
  "id": "dis-formula-015",
  "chapter": "distillation",
  "category": "formula",
  "en": "F15 Overall material balance and light-component balance of the column",
  "zh": "全塔总物料与轻组分衡算",
  "note": "适用：稳态、单一进料、塔顶塔底两股产品，无侧线及其他物料源。",
  "formula": {
   "index": 80,
   "plain": "F=D+W,   Fx_F=Dx_D+Wx_W"
  },
  "source": "13 连续精馏物料衡算与操作线"
 },
 {
  "id": "dis-formula-016",
  "chapter": "distillation",
  "category": "formula",
  "en": "F16 Product rates and draw-off ratio",
  "zh": "产品量与采出率",
  "note": "",
  "formula": {
   "index": 81,
   "plain": "D=F(x_F−x_W)/(x_D−x_W),   W=F(x_D−x_F)/(x_D−x_W),   (D)/(F)=(x_F−x_W)/(x_D−x_W)"
  },
  "source": "13 连续精馏物料衡算与操作线"
 },
 {
  "id": "dis-formula-017",
  "chapter": "distillation",
  "category": "formula",
  "en": "F17 Recovery of the light and heavy components",
  "zh": "轻重组分回收率",
  "note": "上式是比例；以百分数报告时乘 100%。重组分回收率应使用 1 减轻组分组成。",
  "formula": {
   "index": 82,
   "plain": "η_A=(Dx_D)/(Fx_F),   η_B=(W(1−x_W))/(F(1−x_F))"
  },
  "source": "13 连续精馏物料衡算与操作线"
 },
 {
  "id": "dis-formula-018",
  "chapter": "distillation",
  "category": "formula",
  "en": "F18 Total-condenser flow rates and reflux ratio",
  "zh": "全凝器流量与回流比",
  "note": "用于常规全凝器及相应回流边界。精馏段 CMO 计算还通常采用泡点回流近似。",
  "formula": {
   "index": 83,
   "plain": "R=(L)/(D),   V=L+D=(R+1)D,   L=RD"
  },
  "source": "13 连续精馏物料衡算与操作线"
 },
 {
  "id": "dis-formula-019",
  "chapter": "distillation",
  "category": "formula",
  "en": "F19 Rectifying-section operating line",
  "zh": "精馏段操作线",
  "note": "斜率 L/V=R/(R+1) 小于 1；通过 (x_D,x_D)。所联系的两相不是同一理论板的出板汽液。",
  "formula": {
   "index": 84,
   "plain": "Vy_(n+1)=Lx_n+Dx_D,   y_(n+1)=(R)/(R+1)x_n+(x_D)/(R+1)"
  },
  "source": "13 连续精馏物料衡算与操作线"
 },
 {
  "id": "dis-formula-020",
  "chapter": "distillation",
  "category": "formula",
  "en": "F20 Stripping-section operating line",
  "zh": "提馏段操作线",
  "note": "常规间接加热再沸器有 L'=V'+W；斜率大于 1，操作线通过 (x_W,x_W)。",
  "formula": {
   "index": 87,
   "plain": "L'x_m=V'y_(m+1)+Wx_W,   y_(m+1)=(L')/(V')x_m−(W)/(V')x_W"
  },
  "source": "13 连续精馏物料衡算与操作线"
 },
 {
  "id": "dis-formula-021",
  "chapter": "distillation",
  "category": "formula",
  "en": "F21 Recovering parameters from a given operating line",
  "zh": "由给定操作线反求参数",
  "note": "该反求仅对应精馏段标准操作线。核对 0<m<1 以及 0≤ x_D≤1。",
  "formula": {
   "index": 90,
   "plain": "y=mx+b:   R=(m)/(1−m),   x_D=(b)/(1−m)"
  },
  "source": "13 连续精馏物料衡算与操作线"
 },
 {
  "id": "dis-formula-022",
  "chapter": "distillation",
  "category": "formula",
  "en": "F22 Enthalpy definition of the feed thermal-condition parameter q",
  "zh": "进料热状况参数的焓定义",
  "note": "在本章焓近似下，表示将单位摩尔进料变成饱和蒸气所需热量与相应汽化潜热之比。",
  "formula": {
   "index": 93,
   "plain": "q=(H_V−H_F)/(H_V−H_L)"
  },
  "source": "14 进料热状况与 q 线"
 },
 {
  "id": "dis-formula-023",
  "chapter": "distillation",
  "category": "formula",
  "en": "F23 Subcooled-liquid feed approximation",
  "zh": "冷液进料近似",
  "note": "仅适用于相应冷液显热近似；比热与汽化潜热必须采用相同的质量或摩尔基准。",
  "formula": {
   "index": 94,
   "plain": "q≈1+(c_(p,L)(t_b−t_F))/(r)"
  },
  "source": "14 进料热状况与 q 线"
 },
 {
  "id": "dis-formula-024",
  "chapter": "distillation",
  "category": "formula",
  "en": "F24 Flow changes across the feed plate",
  "zh": "跨进料板的流量变化",
  "note": "在 CMO 及相应进料焓近似下成立。注意汽相式是 q 减 1。",
  "formula": {
   "index": 95,
   "plain": "L'=L+qF,   V'=V+(q−1)F"
  },
  "source": "14 进料热状况与 q 线"
 },
 {
  "id": "dis-formula-025",
  "chapter": "distillation",
  "category": "formula",
  "en": "F25 General form of the q-line",
  "zh": "q 线的通用形式",
  "note": "对所有 q 都可使用这一形式；当 q 不等于 1 时可解为斜截式。q 线始终通过 (x_F,x_F)。",
  "formula": {
   "index": 96,
   "plain": "(q−1)y=qx−x_F,   x_F=qx+(1−q)y"
  },
  "source": "14 进料热状况与 q 线"
 },
 {
  "id": "dis-concept-018",
  "chapter": "distillation",
  "category": "concept",
  "en": "Subcooled liquid feed: q>1, the q-line slope is greater than 1; L'>L+F and V'>V.",
  "zh": "进料状态：冷液 subcooled liquid。q 与 q 线：q>1；斜率大于 1。塔段流量关系：L'>L+F；V'>V。",
  "note": "",
  "formula": null,
  "source": "14 进料热状况与 q 线"
 },
 {
  "id": "dis-concept-019",
  "chapter": "distillation",
  "category": "concept",
  "en": "Saturated liquid feed: q=1, x=x_F; L'=L+F and V'=V.",
  "zh": "进料状态：泡点液体 saturated liquid。q 与 q 线：q=1；x=x_F。塔段流量关系：L'=L+F；V'=V。",
  "note": "",
  "formula": null,
  "source": "14 进料热状况与 q 线"
 },
 {
  "id": "dis-concept-020",
  "chapter": "distillation",
  "category": "concept",
  "en": "Two-phase feed: 0<q<1, the q-line slope is negative; L<L'<L+F and V'<V.",
  "zh": "进料状态：汽液混合物 two-phase feed。q 与 q 线：0<q<1；斜率为负。塔段流量关系：L<L'<L+F；V'<V。",
  "note": "",
  "formula": null,
  "source": "14 进料热状况与 q 线"
 },
 {
  "id": "dis-concept-021",
  "chapter": "distillation",
  "category": "concept",
  "en": "Saturated vapor feed: q=0, y=x_F; L'=L and V'=V−F.",
  "zh": "进料状态：露点蒸气 saturated vapor。q 与 q 线：q=0；y=x_F。塔段流量关系：L'=L；V'=V−F。",
  "note": "",
  "formula": null,
  "source": "14 进料热状况与 q 线"
 },
 {
  "id": "dis-concept-022",
  "chapter": "distillation",
  "category": "concept",
  "en": "Superheated vapor feed: q<0, the q-line slope lies between 0 and 1; L'<L and V'<V−F.",
  "zh": "进料状态：过热蒸气 superheated vapor。q 与 q 线：q<0；斜率在 0 与 1 之间。塔段流量关系：L'<L；V'<V−F。",
  "note": "",
  "formula": null,
  "source": "14 进料热状况与 q 线"
 },
 {
  "id": "dis-formula-026",
  "chapter": "distillation",
  "category": "formula",
  "en": "F26 Recovering q and xF from the q-line slope and intercept",
  "zh": "由 q 线斜率与截距反求",
  "note": "适用非竖直 q 线。更快求进料组成的方法：直接令 y＝x，取与对角线交点。",
  "formula": {
   "index": 115,
   "plain": "y=mx+b:   q=(m)/(m−1),   x_F=−(b)/(m−1)"
  },
  "source": "14 进料热状况与 q 线"
 },
 {
  "id": "dis-concept-023",
  "chapter": "distillation",
  "category": "concept",
  "en": "Only under the corresponding saturated vapor-liquid two-phase approximation can q be interpreted as the liquid mole fraction; neither q>1 nor q<0 allows this interpretation. The vapor flow rates in the table must still be positive under actual operating conditions.",
  "zh": "q 只有在相应饱和汽液两相近似中才可视作液相摩尔分率；q＞1 与 q＜0 时均不能这样解释。表内汽相流量还需满足实际工况流量为正。",
  "note": "",
  "formula": null,
  "source": "14 进料热状况与 q 线"
 },
 {
  "id": "dis-qa-001",
  "chapter": "distillation",
  "category": "qanda",
  "en": "The four steps of stage-by-stage calculation: (1) from the total condenser take y1=xD; (2) solve the equilibrium relation backwards for x1; (3) substitute x1 into the rectifying operating line to obtain y2; (4) repeat. At the feed stage switch to the stripping operating line and continue until the bottoms composition requirement is met.",
  "zh": "逐板计算的四步：第一步由全凝器取 y_1=x_D；第二步由平衡式反求 x_1；第三步把 x_1 代入精馏段操作线得到 y_2；第四步重复。到进料位置切换提馏段操作线，直到釜残组成要求满足。",
  "note": "",
  "formula": null,
  "source": "15 理论板数与图解法"
 },
 {
  "id": "dis-formula-027",
  "chapter": "distillation",
  "category": "formula",
  "en": "F27 Alternating equilibrium steps and operating steps",
  "zh": "平衡步骤与操作步骤交替",
  "note": "平衡步骤用同级出口；操作步骤用相邻级物流。在提馏段使用 F20 替换第二式。图示条件仅用于说明画法：二元恒相对挥发度 2.5，泡点进料，R＝2，xD＝0.95，xF＝0.40，xW＝0.05。水平到平衡线，竖直到操作线；跨进料区域后改用提馏段线。",
  "formula": {
   "index": 120,
   "plain": "x_n=(y_n)/(α−(α−1)y_n),   y_(n+1)=(R)/(R+1)x_n+(x_D)/(R+1)"
  },
  "source": "15 理论板数与图解法"
 },
 {
  "id": "dis-concept-024",
  "chapter": "distillation",
  "category": "concept",
  "en": "Counting stages: each complete equilibrium step corresponds to one theoretical contact stage. If the last stage is an equilibrium reboiler, the total number of stages including it is S, and the number of theoretical trays in the column is N=S−1. The total condenser is not counted as a stage; by the course convention the feed plate belongs to the stripping section and must not be counted twice.",
  "zh": "计数与进料位置：每个完整的平衡阶梯对应一个理论接触级。若末级为平衡再沸器，包含它的总级数为 S，塔内理论板数为 N=S−1。全凝器不计级；进料板归属按课程口径计入提馏段，不重复计数。",
  "note": "",
  "formula": null,
  "source": "15 理论板数与图解法"
 },
 {
  "id": "dis-concept-025",
  "chapter": "distillation",
  "category": "concept",
  "en": "The optimum feed stage should be switched near the intersection of the two operating lines so that the separation duties of the upper and lower sections match. The feed-stage location should be determined by stepping or stage-by-stage results, not by mechanically taking the feed composition as the switching liquid composition in all cases.",
  "zh": "适宜进料位置应在两段操作线交点附近切换，使上下塔段分离负担匹配。进料板位置应由阶梯或逐板结果确定，不能把进料组成机械地当成所有状态下的切换液相组成。",
  "note": "",
  "formula": null,
  "source": "15 理论板数与图解法"
 },
 {
  "id": "dis-formula-028",
  "chapter": "distillation",
  "category": "formula",
  "en": "F28 Total-reflux limit",
  "zh": "全回流极限",
  "note": "理想稳态全回流通常取无进料、无产品采出。汽液在塔内循环，不表示无需供热或冷却。",
  "formula": {
   "index": 123,
   "plain": "R→∞,   y_(n+1)=x_n,   N→ N_min"
  },
  "source": "16 回流比极限与最小回流比"
 },
 {
  "id": "dis-formula-029",
  "chapter": "distillation",
  "category": "formula",
  "en": "F29 Minimum-reflux-ratio limit",
  "zh": "最小回流比极限",
  "note": "给定分离任务出现挟紧区；有限板数正常设计通常要求 R 大于 Rmin。",
  "formula": {
   "index": 124,
   "plain": "R→ R_min^(+),   N→∞"
  },
  "source": "16 回流比极限与最小回流比"
 },
 {
  "id": "dis-formula-030",
  "chapter": "distillation",
  "category": "formula",
  "en": "F30 Determining the feed pinch point",
  "zh": "进料挟紧点确定",
  "note": "联立 q 线与平衡线，取与实际分离区间相容的点；一般 x_q≠ x_F。",
  "formula": {
   "index": 125,
   "plain": "y_q=(α x_q)/(1+(α−1)x_q),   x_F=qx_q+(1−q)y_q"
  },
  "source": "16 回流比极限与最小回流比"
 },
 {
  "id": "dis-formula-031",
  "chapter": "distillation",
  "category": "formula",
  "en": "F31 Minimum reflux ratio controlled by the feed pinch",
  "zh": "由进料挟紧控制的最小回流比",
  "note": "适用常规进料挟紧控制。若平衡曲线形状特殊，其他切线挟紧可能先限制操作，需作图核查。",
  "formula": {
   "index": 127,
   "plain": "R_min=(x_D−y_q)/(y_q−x_q)"
  },
  "source": "16 回流比极限与最小回流比"
 },
 {
  "id": "dis-formula-032",
  "chapter": "distillation",
  "category": "formula",
  "en": "F32 Simplifications for saturated-liquid and saturated-vapor feeds",
  "zh": "泡点与露点进料的简化",
  "note": "代入 F30、F31 即可。对于露点进料，可先由平衡式反求挟紧点液相组成。两条显式关系同样要求二元恒相对挥发度、进料挟紧控制；此处 xF 始终表示进料总体轻组分摩尔分数。",
  "formula": {
   "index": 128,
   "plain": "q=1: x_q=x_F;     q=0: y_q=x_F; q=1:   R_min=(1)/(α−1)[(x_D)/(x_F)−(α(1−x_D))/(1−x_F)]; q=0:   R_min=(1)/(α−1)[(α x_D)/(x_F)−(1−x_D)/(1−x_F)]−1"
  },
  "source": "16 回流比极限与最小回流比"
 },
 {
  "id": "dis-formula-033",
  "chapter": "distillation",
  "category": "formula",
  "en": "F33 Empirical economic reflux-ratio range in the courseware",
  "zh": "课件中的经济回流比经验范围",
  "note": "经验估算，不是恒等式；本课件另给常用参考范围 1.6 至 1.9 倍。考试有指定倍数时严格按题给值。",
  "formula": {
   "index": 131,
   "plain": "R=(1.1∼2.0)R_min"
  },
  "source": "16 回流比极限与最小回流比"
 },
 {
  "id": "dis-concept-026",
  "chapter": "distillation",
  "category": "concept",
  "en": "How to answer when R changes: with a fixed separation task, increasing R usually reduces the required number of theoretical trays but raises the vapor-liquid loads and energy consumption. With the tray number and the feed stage fixed, and with F and the product draw-off fixed, increasing R usually makes xD larger and xW smaller; this describes the operating result, not an actual change in the tray number.",
  "zh": "R 改变时应怎样作答：分离任务固定时，R 增大通常减少所需理论板数，但提高汽液负荷与能耗。塔的板数和进料位置固定、F 与产品采出量固定时，提高 R 通常使 xD 增大、xW 减小；它描述的是操作结果，不是板数真的改变。",
  "note": "",
  "formula": null,
  "source": "16 回流比极限与最小回流比"
 },
 {
  "id": "dis-formula-034",
  "chapter": "distillation",
  "category": "formula",
  "en": "F34 Fenske equation including the reboiler",
  "zh": "Fenske 方程的含再沸器写法",
  "note": "适用全回流、二元体系及有效平均相对挥发度近似。Smin 包含一个平衡再沸器，全凝器不计。",
  "formula": {
   "index": 132,
   "plain": "S_min=(ln[(x_D)/(1−x_D)(1−x_W)/(x_W)])/(lnα_m)"
  },
  "source": "17 Fenske 与 Gilliland 简捷法"
 },
 {
  "id": "dis-formula-035",
  "chapter": "distillation",
  "category": "formula",
  "en": "F35 Fenske equation excluding the reboiler (theoretical trays)",
  "zh": "本课程不含再沸器的理论板写法",
  "note": "ln 或 lg 可用同底对数；两式的差别来自计数。平均相对挥发度可按课件近似取 α_m≈√(α_Dα_W)。",
  "formula": {
   "index": 133,
   "plain": "N_min=S_min−1=(lg[(x_D)/(1−x_D)(1−x_W)/(x_W)])/(lgα_m)−1"
  },
  "source": "17 Fenske 与 Gilliland 简捷法"
 },
 {
  "id": "dis-formula-036",
  "chapter": "distillation",
  "category": "formula",
  "en": "F36 Abscissa of the Gilliland chart",
  "zh": "Gilliland 图的横坐标",
  "note": "",
  "formula": {
   "index": 135,
   "plain": "X_G=(R−R_min)/(R+1)"
  },
  "source": "17 Fenske 与 Gilliland 简捷法"
 },
 {
  "id": "dis-formula-037",
  "chapter": "distillation",
  "category": "formula",
  "en": "F37 Two consistent ordinates of the Gilliland chart",
  "zh": "Gilliland 图的两种一致纵坐标",
  "note": "本课件第 25 页图轴明确采用右式 N＋2。不能把“不含再沸器的 Nmin”直接配上 N＋1 分母。",
  "formula": {
   "index": 136,
   "plain": "Y_G=(S−S_min)/(S+1)=(N−N_min)/(N+2)"
  },
  "source": "17 Fenske 与 Gilliland 简捷法"
 },
 {
  "id": "dis-formula-038",
  "chapter": "distillation",
  "category": "formula",
  "en": "F38 Solving for total stages or theoretical trays after reading the chart",
  "zh": "查图后反求理论级数或理论板数",
  "note": "R、Rmin 求 XG；从指定 Gilliland 图读取 YG；再代入与计数一致的反解式。",
  "formula": {
   "index": 137,
   "plain": "S=(S_min+Y_G)/(1−Y_G),   N=(N_min+2Y_G)/(1−Y_G)"
  },
  "source": "17 Fenske 与 Gilliland 简捷法"
 },
 {
  "id": "dis-qa-002",
  "chapter": "distillation",
  "category": "qanda",
  "en": "Complete shortcut calculation sequence: determine the product rates by the overall column balance; find the minimum reflux ratio from the feed conditions; choose the operating reflux ratio; find the minimum number of stages by the Fenske equation; read the Gilliland chart for the stages at finite reflux; state explicitly whether the reboiler has been included; finally convert to actual trays with the efficiency and round up.",
  "zh": "完整计算顺序：全塔衡算确定产品量；由进料条件求最小回流比；选操作回流比；Fenske 求最少板数；Gilliland 查图求有限回流板数；明确再沸器是否已计入；最后用效率换算实际板数并向上取整。",
  "note": "",
  "formula": null,
  "source": "17 Fenske 与 Gilliland 简捷法"
 },
 {
  "id": "dis-concept-027",
  "chapter": "distillation",
  "category": "concept",
  "en": "The results should satisfy R>R_min and N>N_min. Total reflux is the minimum-stage limit; fewer stages at finite reflux usually means an error in counting or in reading the chart. The Gilliland correlation is empirical and cannot replace a rigorous stage-by-stage calculation.",
  "zh": "结果核对：应有 R>R_min、N>N_min。全回流是最少级数极限；有限回流得到更少级数通常意味着计数或查图出错。Gilliland 是经验关联，不能当成逐板严格计算。",
  "note": "",
  "formula": null,
  "source": "17 Fenske 与 Gilliland 简捷法"
 },
 {
  "id": "dis-formula-039",
  "chapter": "distillation",
  "category": "formula",
  "en": "F39 Energy balance over the whole unit",
  "zh": "全装置能量衡算",
  "note": "以包含塔、冷凝器、再沸器的边界为例；QC 与 Qloss 均取向外为正。避免重复计入已含在设备负荷中的热损失。",
  "formula": {
   "index": 140,
   "plain": "FH_F+Q_B=DH_D+WH_W+Q_C+Q_(loss)"
  },
  "source": "18 热量衡算与公用工程公式"
 },
 {
  "id": "dis-formula-040",
  "chapter": "distillation",
  "category": "formula",
  "en": "F40 General heat duty of the total condenser",
  "zh": "全凝器的一般热负荷",
  "note": "回流与产品温度不同时应保留各自焓；不能无条件只用潜热。",
  "formula": {
   "index": 141,
   "plain": "Q_C=VH_VD−LH_LR−DH_D"
  },
  "source": "18 热量衡算与公用工程公式"
 },
 {
  "id": "dis-formula-041",
  "chapter": "distillation",
  "category": "formula",
  "en": "F41 Simplified condenser duty for saturated reflux and saturated distillate",
  "zh": "饱和回流与饱和馏出液的简化",
  "note": "适用全凝、忽略相应显热与散热，r_D=H_VD−H_LD 为塔顶汽化潜热。",
  "formula": {
   "index": 142,
   "plain": "Q_C=V(H_VD−H_LD)=(R+1)Dr_D"
  },
  "source": "18 热量衡算与公用工程公式"
 },
 {
  "id": "dis-formula-042",
  "chapter": "distillation",
  "category": "formula",
  "en": "F42 Cooling-medium flow rate",
  "zh": "冷却介质用量",
  "note": "若 QC 用 kJ/h、比热用 kJ/(kg·K)，得到 kg/h；冷却介质温升须为正。",
  "formula": {
   "index": 144,
   "plain": "ṁ_c=(Q_C)/(c_(p,c)(t_out−t_in))"
  },
  "source": "18 热量衡算与公用工程公式"
 },
 {
  "id": "dis-formula-043",
  "chapter": "distillation",
  "category": "formula",
  "en": "F43 General heat balance of the reboiler",
  "zh": "再沸器一般热量衡算",
  "note": "",
  "formula": {
   "index": 145,
   "plain": "Q_B=V'H_VW+WH_LW−L'H_in+Q_(loss,B)"
  },
  "source": "18 热量衡算与公用工程公式"
 },
 {
  "id": "dis-formula-044",
  "chapter": "distillation",
  "category": "formula",
  "en": "F44 Latent-heat approximation for the reboiler",
  "zh": "再沸器潜热近似",
  "note": "需 H_in≈ H_LW 且 L'=V'+W。r_W=H_VW−H_LW，不要误用塔顶潜热。",
  "formula": {
   "index": 146,
   "plain": "Q_B≈ V'r_W+Q_(loss,B)"
  },
  "source": "18 热量衡算与公用工程公式"
 },
 {
  "id": "dis-formula-045",
  "chapter": "distillation",
  "category": "formula",
  "en": "F45 Heat loss given as a fraction of the heat supply",
  "zh": "热损失按供热量比例给出时",
  "note": "只在题目规定热损失为 QB 的 f 倍时使用；若按有效汽化热比例给出，列式不同。",
  "formula": {
   "index": 150,
   "plain": "Q_(loss,B)=fQ_B,   Q_B=(V'r_W)/(1−f)"
  },
  "source": "18 热量衡算与公用工程公式"
 },
 {
  "id": "dis-formula-046",
  "chapter": "distillation",
  "category": "formula",
  "en": "F46 Heating-medium flow rate",
  "zh": "加热介质用量",
  "note": "潜热简式对应加热蒸汽以相应饱和状态冷凝。热泵、多效与余热预热的节能机制见第 07 页术语。",
  "formula": {
   "index": 151,
   "plain": "ṁ_s=(Q_B)/(h_(s,in)−h_(s,out))≈(Q_B)/(r_s)"
  },
  "source": "18 热量衡算与公用工程公式"
 },
 {
  "id": "dis-formula-047",
  "chapter": "distillation",
  "category": "formula",
  "en": "F47 Overall tray efficiency and actual tray number",
  "zh": "总板效率与实际板数",
  "note": "N 为塔内理论板，不含平衡再沸器；若先得含再沸器总级数 S，应以 S－1 换算。效率用小数。",
  "formula": {
   "index": 152,
   "plain": "E_T=(N)/(N_P),   N_P=⌈(N)/(E_T)⌉"
  },
  "source": "19 塔板效率与设备尺寸公式"
 },
 {
  "id": "dis-formula-048",
  "chapter": "distillation",
  "category": "formula",
  "en": "F48 Vapor-phase Murphree tray efficiency",
  "zh": "汽相默弗里单板效率",
  "note": "yn 为出板汽相，yn＋1 为进板汽相；yn* 为与出板液相 xn 平衡的汽相组成。分母不是 yn*－yn。",
  "formula": {
   "index": 153,
   "plain": "E_(MV,n)=(y_n−y_(n+1))/(y_n^(∗)−y_(n+1))"
  },
  "source": "19 塔板效率与设备尺寸公式"
 },
 {
  "id": "dis-formula-049",
  "chapter": "distillation",
  "category": "formula",
  "en": "F49 Liquid-phase Murphree tray efficiency and point efficiency",
  "zh": "液相默弗里单板效率",
  "note": "xn－1 为进板液相；xn 为出板液相；xn* 为与该板出板汽相 yn 平衡的液相组成。点效率的补充表达：用局部位置的汽相变化与该处液相对应的平衡变化相比，不等同于整块板的平均效率。",
  "formula": {
   "index": 154,
   "plain": "E_(ML,n)=(x_(n−1)−x_n)/(x_(n−1)−x_n^(∗)); E_OV=(y−y_in)/(y_(local)^(∗)−y_in)"
  },
  "source": "19 塔板效率与设备尺寸公式"
 },
 {
  "id": "dis-formula-050",
  "chapter": "distillation",
  "category": "formula",
  "en": "F50 Effective height of the tray zone",
  "zh": "塔板区有效高度",
  "note": "NP 块实体板之间有 NP－1 个间距；本式不是包括封头、塔顶分离空间和塔釜空间的总塔高。",
  "formula": {
   "index": 156,
   "plain": "Z=(N_P−1)H_T"
  },
  "source": "19 塔板效率与设备尺寸公式"
 },
 {
  "id": "dis-formula-051",
  "chapter": "distillation",
  "category": "formula",
  "en": "F51 Column diameter and superficial vapor velocity",
  "zh": "塔内径与空塔气速",
  "note": "V 用 kmol/h、平均摩尔质量 Mm 用 kg/kmol、密度用 kg/m³，得到 QV 为 m³/s。",
  "formula": {
   "index": 157,
   "plain": "D_c=√((4Q_V)/(π u)),   Q_V=(VM_m)/(3600ρ_V),   M_m=∑_(i=1)^cy_iM_i"
  },
  "source": "19 塔板效率与设备尺寸公式"
 },
 {
  "id": "dis-formula-052",
  "chapter": "distillation",
  "category": "formula",
  "en": "F52 Volumetric flow rate under the ideal-gas approximation",
  "zh": "理想汽体近似下的体积流量",
  "note": "P 用绝对压力 kPa，T 用 K。精馏段与提馏段分别按各自流量、温度、压力计算。",
  "formula": {
   "index": 158,
   "plain": "Q_V=(VR_gT)/(3600P),   R_g=8.314 kPa m^3/(kmol K)"
  },
  "source": "19 塔板效率与设备尺寸公式"
 },
 {
  "id": "dis-formula-053",
  "chapter": "distillation",
  "category": "formula",
  "en": "F53 Height equivalent to a theoretical plate (HETP) of a packed bed",
  "zh": "填料层的等板高度",
  "note": "补充联系实验：Zp 为有效填料高度，Neq 为填料层所代表的等效理论级数；不应把外置再沸器计入填料级数。",
  "formula": {
   "index": 159,
   "plain": "HETP=(Z_p)/(N_eq)"
  },
  "source": "19 塔板效率与设备尺寸公式"
 },
 {
  "id": "dis-term-137",
  "chapter": "distillation",
  "category": "term",
  "en": "bubble cap",
  "zh": "泡罩",
  "note": "主要优点：操作弹性适中，较不易堵塞。主要局限：结构复杂、成本高、压降较高。",
  "formula": null,
  "source": "20 板式塔性能与操作边界"
 },
 {
  "id": "dis-term-138",
  "chapter": "distillation",
  "category": "term",
  "en": "sieve",
  "zh": "筛孔",
  "note": "主要优点：结构简单、造价低、压降低、能力较大。主要局限：操作弹性较窄，低负荷漏液；孔易堵。",
  "formula": null,
  "source": "20 板式塔性能与操作边界"
 },
 {
  "id": "dis-term-139",
  "chapter": "distillation",
  "category": "term",
  "en": "valve",
  "zh": "浮阀",
  "note": "主要优点：处理量较大、效率较高、操作弹性较宽。主要局限：阀片可能卡住或脱落；黏性易结焦物料需注意。",
  "formula": null,
  "source": "20 板式塔性能与操作边界"
 },
 {
  "id": "dis-term-140",
  "chapter": "distillation",
  "category": "term",
  "en": "weeping",
  "zh": "漏液",
  "note": "汽速过低，液体由汽孔下漏，通常限制汽相负荷下限。",
  "formula": null,
  "source": "20 板式塔性能与操作边界"
 },
 {
  "id": "dis-term-141",
  "chapter": "distillation",
  "category": "term",
  "en": "entrainment",
  "zh": "雾沫夹带",
  "note": "汽速过高把液滴带到上层，增加返混。",
  "formula": null,
  "source": "20 板式塔性能与操作边界"
 },
 {
  "id": "dis-term-142",
  "chapter": "distillation",
  "category": "term",
  "en": "flooding",
  "zh": "液泛",
  "note": "液体排出能力不足或夹带等导致液体积聚，破坏正常逆流接触。",
  "formula": null,
  "source": "20 板式塔性能与操作边界"
 },
 {
  "id": "dis-term-143",
  "chapter": "distillation",
  "category": "term",
  "en": "weeping line",
  "zh": "漏液线",
  "note": "负荷性能图边界，对应限制：汽相负荷下限。",
  "formula": null,
  "source": "20 板式塔性能与操作边界"
 },
 {
  "id": "dis-term-144",
  "chapter": "distillation",
  "category": "term",
  "en": "entrainment line",
  "zh": "雾沫夹带线",
  "note": "负荷性能图边界，对应限制：汽相负荷上限之一。",
  "formula": null,
  "source": "20 板式塔性能与操作边界"
 },
 {
  "id": "dis-term-145",
  "chapter": "distillation",
  "category": "term",
  "en": "lower liquid-load limit",
  "zh": "液相负荷下限线",
  "note": "负荷性能图边界，对应限制：液量过低导致分布与液层不足。",
  "formula": null,
  "source": "20 板式塔性能与操作边界"
 },
 {
  "id": "dis-term-146",
  "chapter": "distillation",
  "category": "term",
  "en": "upper liquid-load limit",
  "zh": "液相负荷上限线",
  "note": "负荷性能图边界，对应限制：降液管停留时间等条件限制。",
  "formula": null,
  "source": "20 板式塔性能与操作边界"
 },
 {
  "id": "dis-term-147",
  "chapter": "distillation",
  "category": "term",
  "en": "flooding line",
  "zh": "液泛线",
  "note": "负荷性能图边界，对应限制：降液管液位或整体汽液通过能力限制。",
  "formula": null,
  "source": "20 板式塔性能与操作边界"
 },
 {
  "id": "dis-formula-054",
  "chapter": "distillation",
  "category": "formula",
  "en": "F54 Tray pressure-drop components",
  "zh": "塔板压降的构成",
  "note": "分别为干板阻力、充气液层阻力、表面张力等贡献。增大压降会抬高塔底压力及相应沸腾温度。",
  "formula": {
   "index": 160,
   "plain": "Δ P_(tray)=Δ P_dry+Δ P_(liquid)+Δ P_σ"
  },
  "source": "20 板式塔性能与操作边界"
 },
 {
  "id": "dis-formula-055",
  "chapter": "distillation",
  "category": "formula",
  "en": "F55 Operating vapor velocity and turndown ratio",
  "zh": "操作气速与操作弹性",
  "note": "弹性须沿指定操作线与正常工作区确定。课件给操作气速经验估算如下；umax 为由夹带、液泛等限制确定的最大空塔气速。设计时比较两段所需塔径，差别小时通常采用较大值并圆整；差别较大时可考虑变径塔。不能仅用气体摩尔流量大小判断塔径。",
  "formula": {
   "index": 161,
   "plain": "u_min<u<u_max,   T=(Q_(V,max))/(Q_(V,min)); u≈(0.6∼0.8)u_max"
  },
  "source": "20 板式塔性能与操作边界"
 },
 {
  "id": "dis-concept-028",
  "chapter": "distillation",
  "category": "concept",
  "en": "First state the fixed conditions, then judge the direction of change.",
  "zh": "先写固定条件 再判断变化方向",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-concept-029",
  "chapter": "distillation",
  "category": "concept",
  "en": "For a fixed separation task, increasing R: the required number of theoretical trays usually decreases; the internal vapor-liquid loads and energy consumption increase.",
  "zh": "给定比较条件：分离任务固定，R 增大。常规趋势与原因：所需理论板数通常减少；内部汽液负荷与能耗增加。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-concept-030",
  "chapter": "distillation",
  "category": "concept",
  "en": "In the same column with F, xF, q and D fixed, increasing R: the top light-component composition usually rises and the bottom light-component composition usually falls.",
  "zh": "给定比较条件：同一塔，F、xF、q、D 固定，R 增大。常规趋势与原因：塔顶轻组分组成通常升高，塔底轻组分组成通常降低。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-concept-031",
  "chapter": "distillation",
  "category": "concept",
  "en": "In the same column with F, xF, q and V fixed, increasing D: L=V−D decreases and L/V falls; under normal operation both xD and xW usually decrease.",
  "zh": "给定比较条件：同一塔，F、xF、q、V 固定，D 增大。常规趋势与原因：L＝V－D 减少，L/V 降低；正常常规操作下 xD 与 xW 通常均下降。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-concept-032",
  "chapter": "distillation",
  "category": "concept",
  "en": "With the separation task and R fixed, as q decreases from subcooled-liquid feed to saturated-liquid feed: the rectifying operating line is unchanged; the stripping-section driving force usually decreases and the required stages may increase.",
  "zh": "给定比较条件：分离任务、R 固定，q 由冷液减至泡点。常规趋势与原因：精馏段操作线不直接改变；提馏段驱动力通常减小，所需级数可能增加。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-concept-033",
  "chapter": "distillation",
  "category": "concept",
  "en": "In the same column, when the feed stage deviates from the optimum location: the duties of the upper and lower sections are mismatched, usually lowering the separation performance.",
  "zh": "给定比较条件：同一塔，进料位置偏离适宜位置。常规趋势与原因：上下两段负担失配；通常降低分离效果。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-concept-034",
  "chapter": "distillation",
  "category": "concept",
  "en": "The above trends hold under the conventional model of this chapter and do not replace a complete operating solution. If the reboiler heat supply, the vapor rate or other variables are fixed, the conclusions must be re-analyzed.",
  "zh": "以上是本章常规模型下的趋势，不替代完整操作求解。若固定的是再沸器供热、汽量或其他变量，结论须重新分析。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-pitfall-003",
  "chapter": "distillation",
  "category": "pitfall",
  "en": "Do not take equilibrium to mean equal vapor and liquid compositions, nor treat the operating line as the equilibrium line.",
  "zh": "把平衡理解成汽液组成相等，或把操作线当作平衡线。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-pitfall-004",
  "chapter": "distillation",
  "category": "pitfall",
  "en": "Constant vapor flow and constant liquid flow within the same section do not mean the vapor flow equals the liquid flow.",
  "zh": "把同一塔段汽量恒定、液量恒定误读成汽量等于液量。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-pitfall-005",
  "chapter": "distillation",
  "category": "pitfall",
  "en": "Do not always treat q as the actual liquid fraction, and do not use expressions with a q−1 denominator when q=1.",
  "zh": "把 q 一律当作液相实际分率，或在 q＝1 时使用含 q－1 分母的式子。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-pitfall-006",
  "chapter": "distillation",
  "category": "pitfall",
  "en": "Do not set the pinch-point liquid composition equal to the feed composition without analyzing the feed thermal condition.",
  "zh": "未经进料状态分析就令挟紧点液相组成等于原料组成。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-pitfall-007",
  "chapter": "distillation",
  "category": "pitfall",
  "en": "Do not mistake the draw-off ratio D/F for the recovery of the light component; for the heavy component, do not omit the 1−x terms in the material balance.",
  "zh": "把采出率 D/F 当成轻组分回收率；重组分衡算漏写 1－x。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-pitfall-008",
  "chapter": "distillation",
  "category": "pitfall",
  "en": "Do not take y1=xD as the vapor composition entering the first tray; the vapor actually entering tray 1 is y2.",
  "zh": "把 y1＝xD 当成进入第一板的汽相组成，实际进入第一板的是 y2。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-pitfall-009",
  "chapter": "distillation",
  "category": "pitfall",
  "en": "Do not count the reboiler as an actual tray, nor the total condenser as an equilibrium stage.",
  "zh": "把再沸器当作实体塔板，或把全凝器计成平衡级。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-pitfall-010",
  "chapter": "distillation",
  "category": "pitfall",
  "en": "Do not use the reboiler-excluded Nmin in the Fenske equation while pairing Gilliland with an N+1 denominator.",
  "zh": "Fenske 用不含再沸器的 Nmin，Gilliland 却配 N＋1 分母。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-pitfall-011",
  "chapter": "distillation",
  "category": "pitfall",
  "en": "Do not apply the latent-heat equation directly while ignoring subcooled reflux at the condenser or the sensible heat of the reboiler feed liquid.",
  "zh": "忽略冷凝器回流过冷、再沸器进液显热等条件，直接套潜热式。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-pitfall-012",
  "chapter": "distillation",
  "category": "pitfall",
  "en": "Do not multiply a molar flow rate by a mass latent heat, and do not treat kJ/h directly as kW.",
  "zh": "摩尔流量乘质量潜热，或把 kJ/h 直接当作 kW。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-pitfall-013",
  "chapter": "distillation",
  "category": "pitfall",
  "en": "Do not take the instantaneous vapor composition of simple distillation as the average composition of the whole distillate batch.",
  "zh": "把简单蒸馏瞬时汽相组成当成整批馏出液平均组成。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-pitfall-014",
  "chapter": "distillation",
  "category": "pitfall",
  "en": "Do not treat a Murphree efficiency always below 100% as an absolute rule; Murphree efficiency differs in definition from point efficiency and overall efficiency.",
  "zh": "把默弗里效率恒小于 100% 当作绝对规律；它与点效率、总效率的定义不同。",
  "note": "",
  "formula": null,
  "source": "21 操作趋势与高频易错点"
 },
 {
  "id": "dis-qa-003",
  "chapter": "distillation",
  "category": "qanda",
  "en": "Rectification separates components through differences in volatility.",
  "zh": "精馏依据挥发性差异。",
  "note": "",
  "formula": null,
  "source": "22 考试表达速记与资料索引"
 },
 {
  "id": "dis-qa-004",
  "chapter": "distillation",
  "category": "qanda",
  "en": "The vapor and liquid leaving a theoretical stage are in equilibrium.",
  "zh": "同一理论级的出板汽液达到平衡。",
  "note": "",
  "formula": null,
  "source": "22 考试表达速记与资料索引"
 },
 {
  "id": "dis-qa-005",
  "chapter": "distillation",
  "category": "qanda",
  "en": "The operating line is obtained from material balances.",
  "zh": "操作线由物料衡算得到。",
  "note": "",
  "formula": null,
  "source": "22 考试表达速记与资料索引"
 },
 {
  "id": "dis-qa-006",
  "chapter": "distillation",
  "category": "qanda",
  "en": "The value of q depends on the thermal condition of the feed.",
  "zh": "q 取决于进料的热状况。",
  "note": "",
  "formula": null,
  "source": "22 考试表达速记与资料索引"
 },
 {
  "id": "dis-qa-007",
  "chapter": "distillation",
  "category": "qanda",
  "en": "Increasing reflux generally reduces the stages required for a specified separation.",
  "zh": "回流比增大通常减少给定任务所需级数。",
  "note": "",
  "formula": null,
  "source": "22 考试表达速记与资料索引"
 },
 {
  "id": "dis-qa-008",
  "chapter": "distillation",
  "category": "qanda",
  "en": "Total reflux gives the minimum number of equilibrium stages.",
  "zh": "全回流对应最少级数。",
  "note": "",
  "formula": null,
  "source": "22 考试表达速记与资料索引"
 },
 {
  "id": "dis-qa-009",
  "chapter": "distillation",
  "category": "qanda",
  "en": "The minimum reflux ratio requires infinitely many stages.",
  "zh": "最小回流比对应无穷级数。",
  "note": "",
  "formula": null,
  "source": "22 考试表达速记与资料索引"
 },
 {
  "id": "dis-qa-010",
  "chapter": "distillation",
  "category": "qanda",
  "en": "Low vapor velocity causes weeping; high velocity can cause entrainment and flooding.",
  "zh": "低汽速导致漏液，高汽速可能造成夹带和液泛。",
  "note": "",
  "formula": null,
  "source": "22 考试表达速记与资料索引"
 },
 {
  "id": "dis-qa-011",
  "chapter": "distillation",
  "category": "qanda",
  "en": "Check sequence for comprehensive calculations: compositions and units → overall column balance → feed q → two-section flow rates → operating lines and equilibrium line → reflux ratio and theoretical stages → reboiler counting → efficiency and sizing → heat balance. After finishing, check at least the composition ranges, overall conservation, positive flow rates in both sections, and the tray-number and reflux-ratio limits.",
  "zh": "综合计算的检查顺序：组成与单位 → 全塔衡算 → 进料 q → 两段流量 → 操作线与平衡线 → 回流比与理论级 → 再沸器计数 → 效率与尺寸 → 热量衡算。算完至少检查组成范围、总量守恒、两段流量为正、板数及回流比极限。",
  "note": "",
  "formula": null,
  "source": "22 考试表达速记与资料索引"
 }
];
})();
