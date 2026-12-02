// 【化工英语复习卡】absorption 章卡片数据 — 自动生成文件
// 本文件由 tools/merge_cards.py 从 data/cards-absorption-*.json 与公式库合并生成。
// 日常改卡请直接编辑本文件数组(模板见 data/_template-chapter.js 头部注释), 或用 data/cards-absorption-*.json 重跑合并。
// 公式卡的 formula.index 指向 data/formulas-absorption.js 中的公式编号, 不在此处存公式本体。
(function () {
  window.CHEMCARDS_CARDS = window.CHEMCARDS_CARDS || {};
  window.CHEMCARDS_CARDS["absorption"] = [
 {
  "id": "abs-pitfall-001",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not confuse mole fractions (x, y) with the solute-free mole ratios (X, Y).",
  "zh": "第一，摩尔分数 x,y 与无溶质基准摩尔比 X,Y 不相同。",
  "note": "",
  "formula": null,
  "source": "01 复习范围与阅读顺序"
 },
 {
  "id": "abs-pitfall-002",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "The Henry coefficient E, the solubility coefficient H, and the equilibrium coefficient m have different definitions.",
  "zh": "第二，亨利常数 E、溶解度系数 H 和平衡系数 m 的定义不同。",
  "note": "",
  "formula": null,
  "source": "01 复习范围与阅读顺序"
 },
 {
  "id": "abs-pitfall-003",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "The local transfer rate is not equal to the absorption amount of the whole column; a whole-column calculation must combine the material balance with the driving force that varies along the column height.",
  "zh": "第三，局部传质速率不等于整塔吸收量；整塔计算必须结合物料衡算和沿塔高变化的推动力。",
  "note": "",
  "formula": null,
  "source": "01 复习范围与阅读顺序"
 },
 {
  "id": "abs-term-001",
  "chapter": "absorption",
  "category": "term",
  "en": "mole fractions: x, y",
  "zh": "液相、气相溶质摩尔分数",
  "note": "分母含全体组分；取值 0 至 1",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-002",
  "chapter": "absorption",
  "category": "term",
  "en": "mole ratios: X, Y",
  "zh": "溶质对纯溶剂、惰性气体的摩尔比",
  "note": "X＝x/(1－x)，Y＝y/(1－y)",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-003",
  "chapter": "absorption",
  "category": "term",
  "en": "solute-free molar rates: G, L",
  "zh": "惰性载气、纯溶剂摩尔流量",
  "note": "本资料用 kmol/s；不是含溶质总流量",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-004",
  "chapter": "absorption",
  "category": "term",
  "en": "bottom and top: subscripts 1 and 2",
  "zh": "塔底与塔顶",
  "note": "Y1 为进气，Y2 为出气；X2 为进液",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-005",
  "chapter": "absorption",
  "category": "term",
  "en": "partial / total pressure: p, P",
  "zh": "溶质分压、气相总压",
  "note": "常用 kPa；p＝Py",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-006",
  "chapter": "absorption",
  "category": "term",
  "en": "molar concentrations: c, C_L",
  "zh": "液相溶质浓度、液相总摩尔浓度",
  "note": "kmol/m³；稀溶液 c≈CLx",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-007",
  "chapter": "absorption",
  "category": "term",
  "en": "equilibrium parameters: E, H, m",
  "zh": "亨利常数、溶解度系数、平衡系数",
  "note": "p*＝Ex；c*＝Hp；y*＝mx",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-008",
  "chapter": "absorption",
  "category": "term",
  "en": "equilibrium / interface: asterisk and subscript i",
  "zh": "平衡值与界面值",
  "note": "星号为与另一主体相组成平衡的值",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-009",
  "chapter": "absorption",
  "category": "term",
  "en": "diffusive / total flux: J_A, N_A",
  "zh": "分子扩散通量、固定坐标总通量",
  "note": "kmol/(m²·s)；参考系必须一致",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-010",
  "chapter": "absorption",
  "category": "term",
  "en": "diffusivities: D_G, D_L",
  "zh": "气相、液相分子扩散系数",
  "note": "m²/s；不要与塔径 Dc 混淆",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-011",
  "chapter": "absorption",
  "category": "term",
  "en": "gas-film coefficient on a pressure basis, liquid-film coefficient on a concentration basis: k_G, k_L",
  "zh": "分压基准气膜系数、浓度基准液膜系数",
  "note": "kG：kmol/(m²·s·kPa)；kL：m/s",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-012",
  "chapter": "absorption",
  "category": "term",
  "en": "mole-fraction film coefficients: k_y, k_x",
  "zh": "摩尔分数基准膜系数",
  "note": "均可用 kmol/(m²·s) 表示",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-013",
  "chapter": "absorption",
  "category": "term",
  "en": "overall coefficients: K_G, K_L",
  "zh": "分压基准、浓度基准总系数",
  "note": "量纲分别与 kG、kL 一致",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-014",
  "chapter": "absorption",
  "category": "term",
  "en": "mole-ratio overall coefficients: K_Y, K_X",
  "zh": "摩尔比基准总系数",
  "note": "低组成时与 Ky、Kx 分别近似相等",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-015",
  "chapter": "absorption",
  "category": "term",
  "en": "effective interfacial area, packing geometric area, wetted area: a, a_t, a_w",
  "zh": "有效界面积、填料几何面积、润湿面积",
  "note": "均按单位填料层体积计，m²/m³",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-016",
  "chapter": "absorption",
  "category": "term",
  "en": "column cross-sectional area, effective packing height, column inside diameter: Ω, Z, D_c",
  "zh": "塔截面积、有效填料高度、塔内径",
  "note": "m²、m、m；Z 不等于总塔高",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-017",
  "chapter": "absorption",
  "category": "term",
  "en": "overall gas HTU / NTU: H_OG, N_OG",
  "zh": "气相总传质单元高度、单元数",
  "note": "高度为 m；单元数无量纲",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-018",
  "chapter": "absorption",
  "category": "term",
  "en": "absorption factor, stripping factor, number of theoretical stages: A, S, N_T",
  "zh": "吸收因子、解吸因子、理论级数",
  "note": "A＝L/(mG)，S＝1/A；NT 可估算后取整",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-019",
  "chapter": "absorption",
  "category": "term",
  "en": "renewal rate / contact time: s_r, θ_c",
  "zh": "表面更新速率、接触时间",
  "note": "s⁻¹ 与 s；sr 避免与解吸因子 S 混淆",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-020",
  "chapter": "absorption",
  "category": "term",
  "en": "density / viscosity / velocity: ρ, μ, u",
  "zh": "密度、动力黏度、空塔气速",
  "note": "kg/m³、Pa·s、m/s",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-concept-001",
  "chapter": "absorption",
  "category": "concept",
  "en": "In this material, G and L are on the solute-free carrier gas and pure solvent basis; the total molar flow rate used in dilute-composition calculations is approximately equal to them. If a problem gives the total flow rate directly, first judge whether the dilute-composition approximation can be made.",
  "zh": "基准约定：本资料的 G、L 对应无溶质载气与纯溶剂基准；课件低组成计算中使用的总摩尔流量可与之近似相等。若原题直接给总流量，须先判断能否作低组成近似。",
  "note": "",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-concept-002",
  "chapter": "absorption",
  "category": "concept",
  "en": "When using kmol/h, divide by 3600 before combining with mass-transfer coefficients based on seconds. In the gas equation of state, use K for temperature; Rg = 8.314 kPa·m³/(kmol·K).",
  "zh": "时间单位：采用 kmol/h 时，与以秒为基准的传质系数联用前先除以 3600。气体状态方程温度取 K；Rg＝8.314 kPa·m³/(kmol·K)。",
  "note": "",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "abs-term-021",
  "chapter": "absorption",
  "category": "term",
  "en": "gas absorption",
  "zh": "气体吸收",
  "note": "利用气体各组分在液体中的溶解倾向差异，分离气体混合物。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-022",
  "chapter": "absorption",
  "category": "term",
  "en": "absorbate / solute",
  "zh": "吸收质 溶质",
  "note": "由气相转入液相的目标组分，通常记为 A。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-023",
  "chapter": "absorption",
  "category": "term",
  "en": "absorbent / solvent",
  "zh": "吸收剂 溶剂",
  "note": "引入的液体介质，通常记为 S。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-024",
  "chapter": "absorption",
  "category": "term",
  "en": "inert gas / carrier gas",
  "zh": "惰性气体 载气",
  "note": "本章中近似不溶于溶剂的气体组分 B。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-025",
  "chapter": "absorption",
  "category": "term",
  "en": "tail gas / treated gas",
  "zh": "尾气",
  "note": "离开吸收塔的气体，溶质含量通常低于进塔气。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-026",
  "chapter": "absorption",
  "category": "term",
  "en": "rich solution / lean solution",
  "zh": "富液与贫液",
  "note": "分别指溶质负载较高与较低的液体。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-027",
  "chapter": "absorption",
  "category": "term",
  "en": "desorption / stripping",
  "zh": "解吸 气提",
  "note": "使已溶于液体中的溶质转移到气相；气提是一类解吸方法。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-028",
  "chapter": "absorption",
  "category": "term",
  "en": "solvent regeneration",
  "zh": "溶剂再生",
  "note": "脱除富液中的溶质，使溶剂可循环使用。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-029",
  "chapter": "absorption",
  "category": "term",
  "en": "physical absorption",
  "zh": "物理吸收",
  "note": "主要依靠溶解与物理传质，不伴随所研究的化学反应。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-030",
  "chapter": "absorption",
  "category": "term",
  "en": "chemical absorption",
  "zh": "化学吸收",
  "note": "溶解的同时伴随化学反应；本章基本式主要针对物理吸收。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-031",
  "chapter": "absorption",
  "category": "term",
  "en": "dilute-gas absorption",
  "zh": "低组成气体吸收",
  "note": "溶质含量较低，可在满足条件时简化流量与相平衡关系。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-032",
  "chapter": "absorption",
  "category": "term",
  "en": "isothermal / non-isothermal absorption",
  "zh": "等温与非等温吸收",
  "note": "分别指温度近似不变与温升等热效应不可忽略的情况。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-033",
  "chapter": "absorption",
  "category": "term",
  "en": "solubility",
  "zh": "溶解度",
  "note": "在给定温度与气相溶质分压下的平衡溶解量。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-034",
  "chapter": "absorption",
  "category": "term",
  "en": "selectivity",
  "zh": "选择性",
  "note": "溶剂对目标组分与其他组分溶解能力差异的体现。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-035",
  "chapter": "absorption",
  "category": "term",
  "en": "Henry's law",
  "zh": "亨利定律",
  "note": "一定条件下，稀溶液中的平衡溶质分压与液相组成成正比。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-036",
  "chapter": "absorption",
  "category": "term",
  "en": "Henry coefficient E",
  "zh": "亨利常数",
  "note": "课件采用 p*＝Ex；E 越大，同分压下的溶解度越小。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-037",
  "chapter": "absorption",
  "category": "term",
  "en": "solubility coefficient H",
  "zh": "溶解度系数",
  "note": "课件采用 c*＝Hp；H 越大，同分压下的平衡浓度越大。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-038",
  "chapter": "absorption",
  "category": "term",
  "en": "equilibrium coefficient m",
  "zh": "相平衡系数",
  "note": "课件采用 y*＝mx；m 与 E、总压相关。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-039",
  "chapter": "absorption",
  "category": "term",
  "en": "equilibrium composition",
  "zh": "平衡组成",
  "note": "与另一相指定组成相平衡的组成，用星号表示。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-040",
  "chapter": "absorption",
  "category": "term",
  "en": "absorption / adsorption",
  "zh": "吸收与吸附",
  "note": "吸收指进入另一相的体相；吸附强调在表面或孔表面富集。",
  "formula": null,
  "source": "03 吸收原理与平衡词汇"
 },
 {
  "id": "abs-term-041",
  "chapter": "absorption",
  "category": "term",
  "en": "molecular diffusion",
  "zh": "分子扩散",
  "note": "分子热运动造成的物质迁移；可发生于气、液、固相。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-042",
  "chapter": "absorption",
  "category": "term",
  "en": "Fick's first law",
  "zh": "费克第一定律",
  "note": "扩散通量与浓度梯度成正比，方向指向浓度降低的一侧。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-043",
  "chapter": "absorption",
  "category": "term",
  "en": "diffusive molar flux",
  "zh": "扩散通量",
  "note": "相对于所选平均运动参考系的组分摩尔通量，记为 J。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-044",
  "chapter": "absorption",
  "category": "term",
  "en": "total molar flux",
  "zh": "总摩尔通量",
  "note": "相对于固定坐标的组分通量，记为 N；含扩散和总体流动。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-045",
  "chapter": "absorption",
  "category": "term",
  "en": "bulk flow / Stefan flow",
  "zh": "总体流动",
  "note": "混合物整体运动带来的物料传递，不同于相对扩散。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-046",
  "chapter": "absorption",
  "category": "term",
  "en": "equimolar counterdiffusion",
  "zh": "等摩尔反向扩散",
  "note": "两组分总通量大小相等、方向相反，总摩尔通量为零。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-047",
  "chapter": "absorption",
  "category": "term",
  "en": "diffusion through a stagnant component",
  "zh": "停滞组分扩散",
  "note": "某组分总通量为零；不意味着其分子扩散通量为零。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-048",
  "chapter": "absorption",
  "category": "term",
  "en": "drift factor / Stefan-flow correction",
  "zh": "漂流因子",
  "note": "反映总体流动对停滞组分扩散速率的修正。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-049",
  "chapter": "absorption",
  "category": "term",
  "en": "diffusivity / diffusion coefficient",
  "zh": "扩散系数 扩散率",
  "note": "表征分子扩散能力，通常以 m²/s 表示。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-050",
  "chapter": "absorption",
  "category": "term",
  "en": "steady / unsteady diffusion",
  "zh": "稳态与非稳态扩散",
  "note": "分别指浓度场不随时间变，或随时间变化的扩散。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-051",
  "chapter": "absorption",
  "category": "term",
  "en": "concentration gradient",
  "zh": "浓度梯度",
  "note": "浓度沿空间方向的变化率，不等同于两端浓度差。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-052",
  "chapter": "absorption",
  "category": "term",
  "en": "eddy / turbulent diffusion",
  "zh": "涡流扩散",
  "note": "湍流涡团运动引起的混合与物质传递。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-053",
  "chapter": "absorption",
  "category": "term",
  "en": "convective mass transfer",
  "zh": "对流传质",
  "note": "流体运动与扩散共同造成的界面附近传质。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-054",
  "chapter": "absorption",
  "category": "term",
  "en": "laminar / viscous sublayer",
  "zh": "层流底层",
  "note": "靠近界面、分子扩散占重要地位的薄层。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-055",
  "chapter": "absorption",
  "category": "term",
  "en": "bulk fluid",
  "zh": "主体流体",
  "note": "远离传质界面的主体区域；模型中常近似充分混合。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-056",
  "chapter": "absorption",
  "category": "term",
  "en": "two-film / two-resistance model",
  "zh": "两膜模型 双阻力模型",
  "note": "将主要阻力归于两侧薄膜，界面近似平衡。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-057",
  "chapter": "absorption",
  "category": "term",
  "en": "stagnant film thickness",
  "zh": "停滞膜厚度",
  "note": "膜模型参数；膜越薄，分子扩散阻力通常越小。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-058",
  "chapter": "absorption",
  "category": "term",
  "en": "penetration theory / Higbie model",
  "zh": "渗透模型",
  "note": "用表面液体微元接触期间的非稳态扩散描述传质。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-059",
  "chapter": "absorption",
  "category": "term",
  "en": "surface renewal / Danckwerts model",
  "zh": "表面更新模型",
  "note": "表面微元年龄不同，用更新速率描述其更替。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-060",
  "chapter": "absorption",
  "category": "term",
  "en": "contact time / surface renewal rate",
  "zh": "接触时间与更新速率",
  "note": "分别是渗透模型与表面更新模型的重要参数。",
  "formula": null,
  "source": "04 分子扩散与传质模型词汇"
 },
 {
  "id": "abs-term-061",
  "chapter": "absorption",
  "category": "term",
  "en": "phase interface",
  "zh": "相界面",
  "note": "气液接触边界；两膜模型中界面两侧近似相平衡。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-062",
  "chapter": "absorption",
  "category": "term",
  "en": "interfacial composition",
  "zh": "界面组成",
  "note": "实际界面位置的组成，用下标 i 表示。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-063",
  "chapter": "absorption",
  "category": "term",
  "en": "mass-transfer driving force",
  "zh": "传质推动力",
  "note": "实际组成与适当平衡组成或界面组成之间的差。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-064",
  "chapter": "absorption",
  "category": "term",
  "en": "gas-film driving force",
  "zh": "气膜推动力",
  "note": "气相主体与气侧界面之间的差，如 p－pi 或 y－yi。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-065",
  "chapter": "absorption",
  "category": "term",
  "en": "liquid-film driving force",
  "zh": "液膜推动力",
  "note": "液侧界面与液相主体之间的差，如 ci－c 或 xi－x。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-066",
  "chapter": "absorption",
  "category": "term",
  "en": "overall gas-phase driving force",
  "zh": "气相总推动力",
  "note": "以气相表示的主体偏离平衡程度，如 y－y*。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-067",
  "chapter": "absorption",
  "category": "term",
  "en": "overall liquid-phase driving force",
  "zh": "液相总推动力",
  "note": "以液相表示的主体偏离平衡程度，如 x*－x。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-068",
  "chapter": "absorption",
  "category": "term",
  "en": "gas-film mass-transfer coefficient",
  "zh": "气膜传质系数",
  "note": "与气膜推动力配套，如 kG、ky；两者的量纲不同。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-069",
  "chapter": "absorption",
  "category": "term",
  "en": "liquid-film mass-transfer coefficient",
  "zh": "液膜传质系数",
  "note": "与液膜推动力配套，如 kL、kx。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-070",
  "chapter": "absorption",
  "category": "term",
  "en": "overall gas-side coefficient",
  "zh": "气相总传质系数",
  "note": "与气相总推动力配套，如 KG、Ky、KY。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-071",
  "chapter": "absorption",
  "category": "term",
  "en": "overall liquid-side coefficient",
  "zh": "液相总传质系数",
  "note": "与液相总推动力配套，如 KL、Kx、KX。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-072",
  "chapter": "absorption",
  "category": "term",
  "en": "volumetric mass-transfer coefficient",
  "zh": "体积传质系数",
  "note": "传质系数乘有效界面积 a，例如 KYa。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-073",
  "chapter": "absorption",
  "category": "term",
  "en": "mass-transfer resistance",
  "zh": "传质阻力",
  "note": "推动力除以速率；需先统一推动力基准再比较。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-074",
  "chapter": "absorption",
  "category": "term",
  "en": "resistances in series",
  "zh": "串联阻力",
  "note": "同一组分依次通过气膜和液膜，两侧阻力折算后相加。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-075",
  "chapter": "absorption",
  "category": "term",
  "en": "gas-film control",
  "zh": "气膜控制",
  "note": "气膜折算阻力占主导，总系数近似对应气膜系数。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-076",
  "chapter": "absorption",
  "category": "term",
  "en": "liquid-film control",
  "zh": "液膜控制",
  "note": "液膜折算阻力占主导，总系数近似对应液膜系数。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-077",
  "chapter": "absorption",
  "category": "term",
  "en": "interfacial equilibrium",
  "zh": "界面平衡",
  "note": "界面两相处于局部平衡，不要求整塔主体气液平衡。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-078",
  "chapter": "absorption",
  "category": "term",
  "en": "local transfer rate",
  "zh": "局部速率",
  "note": "塔内某位置的传质速率，通常沿塔高变化。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-079",
  "chapter": "absorption",
  "category": "term",
  "en": "log-mean driving force",
  "zh": "对数平均推动力",
  "note": "在适用的线性关系下，由两端推动力求得的平均值。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-080",
  "chapter": "absorption",
  "category": "term",
  "en": "effective interfacial area",
  "zh": "有效界面积",
  "note": "实际参与气液传质的接触面积，不能一律用填料几何面积替代。",
  "formula": null,
  "source": "05 传质速率与阻力词汇"
 },
 {
  "id": "abs-term-081",
  "chapter": "absorption",
  "category": "term",
  "en": "countercurrent / cocurrent flow",
  "zh": "逆流与并流",
  "note": "两相运动方向相反或相同；操作线和传质极限不同。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-082",
  "chapter": "absorption",
  "category": "term",
  "en": "solute-free basis",
  "zh": "无溶质基准",
  "note": "气相按惰性气体、液相按纯溶剂计量，便于保持基准流量恒定。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-083",
  "chapter": "absorption",
  "category": "term",
  "en": "mole fraction / mole ratio",
  "zh": "摩尔分数与摩尔比",
  "note": "前者分母含全部组分，后者按载气或溶剂为基准。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-084",
  "chapter": "absorption",
  "category": "term",
  "en": "material balance",
  "zh": "物料衡算",
  "note": "依据组分守恒联系进出口流量与组成。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-085",
  "chapter": "absorption",
  "category": "term",
  "en": "operating line",
  "zh": "操作线",
  "note": "由物料衡算确定同一截面或相邻级的汽液组成关系。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-086",
  "chapter": "absorption",
  "category": "term",
  "en": "liquid-to-gas ratio",
  "zh": "液气比",
  "note": "液相与气相流量之比；必须说明摩尔、质量或体积基准。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-087",
  "chapter": "absorption",
  "category": "term",
  "en": "minimum liquid-to-gas ratio",
  "zh": "最小液气比",
  "note": "给定分离要求下，出现挟紧时的理论极限液气比。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-088",
  "chapter": "absorption",
  "category": "term",
  "en": "minimum solvent rate",
  "zh": "最小溶剂用量",
  "note": "载气流量固定时，与最小液气比对应的溶剂流量。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-089",
  "chapter": "absorption",
  "category": "term",
  "en": "pinch point",
  "zh": "挟紧点",
  "note": "局部操作线与平衡线相接，传质推动力趋于零的位置。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-090",
  "chapter": "absorption",
  "category": "term",
  "en": "absorption efficiency / removal fraction",
  "zh": "吸收率 去除率",
  "note": "被吸收溶质量占进塔溶质量的比例。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-091",
  "chapter": "absorption",
  "category": "term",
  "en": "absorption factor",
  "zh": "吸收因子",
  "note": "本章 A＝L/(mG)，比较操作线与平衡线的斜率。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-092",
  "chapter": "absorption",
  "category": "term",
  "en": "stripping factor",
  "zh": "解吸因子",
  "note": "本章 S＝mG/L，是吸收因子的倒数。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-093",
  "chapter": "absorption",
  "category": "term",
  "en": "height of a transfer unit HTU",
  "zh": "传质单元高度",
  "note": "代表一定传质能力下的高度尺度，与系数及负荷有关。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-094",
  "chapter": "absorption",
  "category": "term",
  "en": "number of transfer units NTU",
  "zh": "传质单元数",
  "note": "以推动力积分表示所需分离程度，不是实际塔板数。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-095",
  "chapter": "absorption",
  "category": "term",
  "en": "overall gas-phase transfer unit",
  "zh": "气相总传质单元",
  "note": "采用气相总推动力定义，对应 HOG 和 NOG。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-096",
  "chapter": "absorption",
  "category": "term",
  "en": "overall liquid-phase transfer unit",
  "zh": "液相总传质单元",
  "note": "采用液相总推动力定义，对应 HOL 和 NOL。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-097",
  "chapter": "absorption",
  "category": "term",
  "en": "theoretical / equilibrium stage",
  "zh": "理论级",
  "note": "离开该级的两相达到平衡的理想接触级。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-098",
  "chapter": "absorption",
  "category": "term",
  "en": "height equivalent to a theoretical plate HETP",
  "zh": "等板高度",
  "note": "分离效果相当于一个理论级的填料层高度。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-099",
  "chapter": "absorption",
  "category": "term",
  "en": "Kremser method",
  "zh": "克列姆塞尔法",
  "note": "恒定基准流量与线性平衡等条件下估算理论级数。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-100",
  "chapter": "absorption",
  "category": "term",
  "en": "stage-to-stage calculation / graphical stepping",
  "zh": "逐级计算与图解法",
  "note": "交替使用平衡关系与操作关系计算理论级。",
  "formula": null,
  "source": "06 吸收设计与计算词汇"
 },
 {
  "id": "abs-term-101",
  "chapter": "absorption",
  "category": "term",
  "en": "packed column / packed tower",
  "zh": "填料塔",
  "note": "使气液在填料表面附近连续接触的传质设备。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-102",
  "chapter": "absorption",
  "category": "term",
  "en": "tray / plate column",
  "zh": "板式塔",
  "note": "通过多层塔板形成级式汽液接触。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-103",
  "chapter": "absorption",
  "category": "term",
  "en": "differential-contact equipment",
  "zh": "微分接触设备",
  "note": "组成沿接触高度连续变化，填料塔是典型例子。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-104",
  "chapter": "absorption",
  "category": "term",
  "en": "stagewise-contact equipment",
  "zh": "级式接触设备",
  "note": "以若干接触级描述分离，板式塔是典型例子。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-105",
  "chapter": "absorption",
  "category": "term",
  "en": "random / dumped packing",
  "zh": "散装填料",
  "note": "以随机堆积方式装填的填料。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-106",
  "chapter": "absorption",
  "category": "term",
  "en": "structured packing",
  "zh": "规整填料",
  "note": "按一定几何结构规则排列的填料。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-107",
  "chapter": "absorption",
  "category": "term",
  "en": "Raschig ring",
  "zh": "拉西环",
  "note": "典型环形散装填料。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-108",
  "chapter": "absorption",
  "category": "term",
  "en": "Pall ring",
  "zh": "鲍尔环",
  "note": "在环壁开孔并改善内部接触与流通的环形填料。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-109",
  "chapter": "absorption",
  "category": "term",
  "en": "cascade mini ring / mini ring",
  "zh": "阶梯环与扁环",
  "note": "课件列举的改进环形散装填料。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-110",
  "chapter": "absorption",
  "category": "term",
  "en": "Berl saddle / Intalox saddle",
  "zh": "弧鞍与矩鞍填料",
  "note": "两类典型鞍形散装填料。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-111",
  "chapter": "absorption",
  "category": "term",
  "en": "ring-saddle packing",
  "zh": "环矩鞍填料",
  "note": "结合环形与鞍形结构特点的填料。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-112",
  "chapter": "absorption",
  "category": "term",
  "en": "grid packing",
  "zh": "格栅填料",
  "note": "由规则条带或格栅形成，通常通道较大、压降较低。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-113",
  "chapter": "absorption",
  "category": "term",
  "en": "corrugated packing",
  "zh": "波纹填料",
  "note": "由波纹片按规则组合而成，属于典型规整填料。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-114",
  "chapter": "absorption",
  "category": "term",
  "en": "wire-gauze / sheet-metal packing",
  "zh": "金属丝网与孔板波纹填料",
  "note": "按波纹片材料与结构区分的规整填料。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-115",
  "chapter": "absorption",
  "category": "term",
  "en": "specific packing surface area",
  "zh": "填料比表面积",
  "note": "单位填料层体积的几何表面积，记为 at。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-116",
  "chapter": "absorption",
  "category": "term",
  "en": "void fraction / voidage",
  "zh": "空隙率",
  "note": "填料层空隙体积占填料层总体积的比例。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-117",
  "chapter": "absorption",
  "category": "term",
  "en": "packing factor",
  "zh": "填料因子",
  "note": "课件几何形式为 at/ε³；与经验湿填料因子须区分。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-118",
  "chapter": "absorption",
  "category": "term",
  "en": "packing support / hold-down device",
  "zh": "填料支承与压紧装置",
  "note": "分别支承填料、限制填料在操作中松动。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-119",
  "chapter": "absorption",
  "category": "term",
  "en": "liquid distributor",
  "zh": "液体分布器",
  "note": "使液体在塔截面上较均匀地进入填料层。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-120",
  "chapter": "absorption",
  "category": "term",
  "en": "liquid collector / redistributor",
  "zh": "液体收集与再分布器",
  "note": "收集壁流等液体并重新分配，改善接触均匀性。",
  "formula": null,
  "source": "07 填料与塔内件词汇"
 },
 {
  "id": "abs-term-121",
  "chapter": "absorption",
  "category": "term",
  "en": "liquid holdup",
  "zh": "持液量",
  "note": "单位填料层体积中保留的液体体积。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-122",
  "chapter": "absorption",
  "category": "term",
  "en": "dynamic / static liquid holdup",
  "zh": "动持液量与静持液量",
  "note": "随流动排出的部分与停止供液后仍残留的部分。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-123",
  "chapter": "absorption",
  "category": "term",
  "en": "packed-bed pressure drop",
  "zh": "填料层压降",
  "note": "气体通过干、湿填料层所需克服的压力损失。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-124",
  "chapter": "absorption",
  "category": "term",
  "en": "loading point / loading",
  "zh": "载点 载液",
  "note": "汽体作用明显阻碍液体下流，持液量和压降开始较快增加。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-125",
  "chapter": "absorption",
  "category": "term",
  "en": "flooding point / flooding",
  "zh": "泛点与液泛",
  "note": "气液逆流能力达到限制，液体积聚并使操作失稳。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-126",
  "chapter": "absorption",
  "category": "term",
  "en": "flooding velocity",
  "zh": "泛点气速",
  "note": "发生液泛时的空塔气速。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-127",
  "chapter": "absorption",
  "category": "term",
  "en": "fraction / percentage of flooding",
  "zh": "泛点率",
  "note": "操作空塔气速与泛点气速之比，常以百分数表示。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-128",
  "chapter": "absorption",
  "category": "term",
  "en": "liquid irrigation / spray density",
  "zh": "液体喷淋密度",
  "note": "单位塔截面积上每单位时间的液体体积流量。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-129",
  "chapter": "absorption",
  "category": "term",
  "en": "minimum wetting rate",
  "zh": "最小润湿速率",
  "note": "保证适当润湿所需的单位润湿周长液体流量。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-130",
  "chapter": "absorption",
  "category": "term",
  "en": "minimum irrigation density",
  "zh": "最小喷淋密度",
  "note": "满足填料润湿要求的最低液体喷淋密度。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-131",
  "chapter": "absorption",
  "category": "term",
  "en": "wall flow / channeling",
  "zh": "壁流与沟流",
  "note": "液体沿塔壁集中，或气液优先通过部分通道的分布不均。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-132",
  "chapter": "absorption",
  "category": "term",
  "en": "backmixing / axial mixing",
  "zh": "返混",
  "note": "物料偏离理想活塞流的混合，会影响有效分离推动力。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-133",
  "chapter": "absorption",
  "category": "term",
  "en": "superficial / interstitial gas velocity",
  "zh": "空塔气速与实际气速",
  "note": "前者按整个塔截面，后者按有效气体通道面积计算。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-134",
  "chapter": "absorption",
  "category": "term",
  "en": "equivalent / hydraulic diameter",
  "zh": "当量直径",
  "note": "按流通面积与润湿周长定义的特征尺寸。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-135",
  "chapter": "absorption",
  "category": "term",
  "en": "Sherwood number Sh",
  "zh": "舍伍德数",
  "note": "将传质系数无量纲化；系数基准必须一致。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-136",
  "chapter": "absorption",
  "category": "term",
  "en": "Schmidt number Sc",
  "zh": "施密特数",
  "note": "动量扩散率与分子扩散率的比值。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-137",
  "chapter": "absorption",
  "category": "term",
  "en": "Reynolds number Re",
  "zh": "雷诺数",
  "note": "反映惯性与黏性作用的相对大小。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-138",
  "chapter": "absorption",
  "category": "term",
  "en": "Galileo number Ga",
  "zh": "伽利略数",
  "note": "在指定长度与物性基准下表征重力与黏性作用。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-139",
  "chapter": "absorption",
  "category": "term",
  "en": "Péclet number Pe",
  "zh": "佩克莱数",
  "note": "表征对流与指定扩散或弥散作用的相对强弱。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-term-140",
  "chapter": "absorption",
  "category": "term",
  "en": "flooding correlation / Eckert chart",
  "zh": "泛点关联式与算图",
  "note": "估算液泛气速的经验工具；参数、单位与适用填料须配套。",
  "formula": null,
  "source": "08 流体力学与无量纲数词汇"
 },
 {
  "id": "abs-concept-003",
  "chapter": "absorption",
  "category": "concept",
  "en": "Absorption separates a gas mixture through differences in solubility.",
  "zh": "吸收的分离依据：吸收剂应对目标组分有较大溶解能力，同时具有选择性、较低挥发性和适宜黏度；还要考虑再生、稳定性、腐蚀性与成本。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照 平衡与设计"
 },
 {
  "id": "abs-concept-004",
  "chapter": "absorption",
  "category": "concept",
  "en": "Equilibrium does not require equal concentrations in the gas and liquid.",
  "zh": "平衡不等于组成相同：两相平衡时以平衡关系联系组成，并不要求 y＝x。由于两相组成基准与溶解倾向不同，应先通过亨利定律换算，再比较传质方向。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照 平衡与设计"
 },
 {
  "id": "abs-concept-005",
  "chapter": "absorption",
  "category": "concept",
  "en": "An equilibrium value refers to the other bulk phase; an interfacial value refers to the actual interface.",
  "zh": "星号与界面下标：y* 是与液相主体 x 平衡的气相组成；x* 是与气相主体 y 平衡的液相组成。yi、xi 则是真实界面的值；两膜模型下 yi 与 xi 相互平衡。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照 平衡与设计"
 },
 {
  "id": "abs-concept-006",
  "chapter": "absorption",
  "category": "concept",
  "en": "The operating line follows material balances; the equilibrium line follows phase equilibrium.",
  "zh": "操作线与平衡线：逆流吸收操作线在有效吸收区通常位于平衡线上方；两线竖向差反映气相总推动力。不能把操作线上的同截面两主体组成当作已经平衡。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照 平衡与设计"
 },
 {
  "id": "abs-concept-007",
  "chapter": "absorption",
  "category": "concept",
  "en": "The minimum solvent rate is a limiting rate with a zero driving force at a pinch.",
  "zh": "最小液气比：达到最小液气比时局部推动力趋于零；若要求完成指定非平凡任务，理想计算所需传质面积或填料高度趋于无穷。常规实际设计需高于该极限。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照 平衡与设计"
 },
 {
  "id": "abs-concept-008",
  "chapter": "absorption",
  "category": "concept",
  "en": "The absorption factor compares the operating-line slope with the equilibrium-line slope.",
  "zh": "吸收因子：A＝L/(mG)。其他条件相同，A 增大通常有利于溶质吸收，但也可能增加液体处理与再生负担；A 不是吸收率，不能作为百分数解释。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照 平衡与设计"
 },
 {
  "id": "abs-concept-009",
  "chapter": "absorption",
  "category": "concept",
  "en": "State the basis for temperature and pressure effects: in common physical absorption, cooling at the same solute partial pressure is usually favorable; at a fixed gas composition, raising the total pressure raises the solute partial pressure. If the solute partial pressure is already fixed, raising the total pressure alone cannot repeatedly increase the equilibrium amount dissolved under Henry's law.",
  "zh": "温压影响应说清基准：常见物理吸收在同一溶质分压下降温通常有利；在同一气相组成下提高总压，会提高溶质分压。若溶质分压已固定，不能仅凭总压提高就重复增加亨利平衡溶解量。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照 平衡与设计"
 },
 {
  "id": "abs-concept-010",
  "chapter": "absorption",
  "category": "concept",
  "en": "The total molar flux includes diffusion and bulk-flow contributions.",
  "zh": "扩散通量与总通量：JA 描述相对平均运动的分子扩散，NA 描述固定坐标下的总迁移。NB＝0 只说明 B 没有净穿过固定截面，仍可有扩散运动与总体流动相互抵消。",
  "note": "",
  "formula": null,
  "source": "10 核心概念中英对照 通量阻力与级数"
 },
 {
  "id": "abs-concept-011",
  "chapter": "absorption",
  "category": "concept",
  "en": "Equimolar counterdiffusion has zero net molar flow; stagnant-component diffusion usually has Stefan flow.",
  "zh": "等摩尔扩散与停滞组分扩散：前者 NA＋NB＝0，特定恒定物性条件下浓度分布呈直线。后者 NB＝0，但 NA 通常非零，总体流动修正使分布一般不是直线。",
  "note": "",
  "formula": null,
  "source": "10 核心概念中英对照 通量阻力与级数"
 },
 {
  "id": "abs-concept-012",
  "chapter": "absorption",
  "category": "concept",
  "en": "Local equilibrium at the interface is compatible with mass transfer through both films.",
  "zh": "界面平衡仍可有传质：界面不承担明显阻力，而主体到界面的两侧薄膜存在组成梯度；稳定传质时通过两膜的溶质通量相等。因此“界面平衡”不意味着“整塔不传质”。",
  "note": "",
  "formula": null,
  "source": "10 核心概念中英对照 通量阻力与级数"
 },
 {
  "id": "abs-concept-013",
  "chapter": "absorption",
  "category": "concept",
  "en": "The controlling phase contributes most of the overall resistance on a common driving-force basis.",
  "zh": "控制相：应比较折算到同一基准的阻力。易溶气体常呈气膜控制，难溶气体常呈液膜控制；最终仍以系数与平衡参数共同判断，不能只比较 kG 和 kL 的数值。",
  "note": "",
  "formula": null,
  "source": "10 核心概念中英对照 通量阻力与级数"
 },
 {
  "id": "abs-concept-014",
  "chapter": "absorption",
  "category": "concept",
  "en": "Film theory uses steady diffusion; penetration and surface-renewal theories use unsteady diffusion.",
  "zh": "三个模型：膜模型的关键参数为膜厚，系数随 D 一次方变化；渗透模型以接触时间表征更新，表面更新模型以更新速率表征；后二者的系数随 D 的平方根变化。",
  "note": "",
  "formula": null,
  "source": "10 核心概念中英对照 通量阻力与级数"
 },
 {
  "id": "abs-concept-015",
  "chapter": "absorption",
  "category": "concept",
  "en": "A transfer unit is a rate-based measure; a theoretical stage is an equilibrium-based model.",
  "zh": "NTU 与理论级数：HOG 表示传质能力对应的高度尺度，NOG 表示分离难度的积分度量；NT 则是理想平衡接触级数。一般 NOG 不等于 NT，HOG 也不等于 HETP。",
  "note": "",
  "formula": null,
  "source": "10 核心概念中英对照 通量阻力与级数"
 },
 {
  "id": "abs-concept-016",
  "chapter": "absorption",
  "category": "concept",
  "en": "A packed column is a continuous-contact device; its height can be estimated by the HTU-NTU method or by equivalent theoretical stages with HETP. Whichever method is chosen, the column still has no actual physical theoretical trays.",
  "zh": "填料塔是连续接触设备，可以用 HTU–NTU 法，也可以用等效理论级与 HETP 法估算高度；选择哪一种方法，不改变该塔实际没有实体理论塔板这一事实。",
  "note": "",
  "formula": null,
  "source": "10 核心概念中英对照 通量阻力与级数"
 },
 {
  "id": "abs-formula-001",
  "chapter": "absorption",
  "category": "formula",
  "en": "A01 Mole fraction and solute-free mole ratio",
  "zh": "A01 摩尔分数与无溶质摩尔比",
  "note": "低组成时可近似 Y≈y、X≈x，但使用同一公式前应统一组成基准。",
  "formula": {
   "index": 44,
   "plain": "Y=(y)/(1−y),   y=(Y)/(1+Y);     X=(x)/(1−x),   x=(X)/(1+X)"
  },
  "source": "11 组成换算与吸收平衡公式"
 },
 {
  "id": "abs-formula-002",
  "chapter": "absorption",
  "category": "formula",
  "en": "A02 Partial pressure and molar concentration",
  "zh": "A02 分压与摩尔浓度",
  "note": "cG 在此指气相溶质摩尔浓度，采用理想气体近似；液相式使用相应总摩尔浓度。",
  "formula": {
   "index": 45,
   "plain": "p=Py,   c_G=(p)/(R_gT),   c=C_Lx"
  },
  "source": "11 组成换算与吸收平衡公式"
 },
 {
  "id": "abs-formula-003",
  "chapter": "absorption",
  "category": "formula",
  "en": "A03 Three forms of Henry's law",
  "zh": "A03 亨利定律的三种形式",
  "note": "适用一定温度下相应稀溶液范围；p* 与 c* 是与另一主体相组成对应的平衡值。",
  "formula": {
   "index": 46,
   "plain": "p^(∗)=Ex,   c^(∗)=Hp,   y^(∗)=mx"
  },
  "source": "11 组成换算与吸收平衡公式"
 },
 {
  "id": "abs-formula-004",
  "chapter": "absorption",
  "category": "formula",
  "en": "A04 Conversion among E, H and m",
  "zh": "A04 E H m 的换算",
  "note": "E 用 kPa，H 用 kmol/(m³·kPa)，m 无量纲。密度、溶剂摩尔质量之比近似为液相总摩尔浓度。",
  "formula": {
   "index": 47,
   "plain": "m=(E)/(P),   H=(C_L)/(E)≈(ρ_L)/(M_SE),   H=(C_L)/(mP)"
  },
  "source": "11 组成换算与吸收平衡公式"
 },
 {
  "id": "abs-formula-005",
  "chapter": "absorption",
  "category": "formula",
  "en": "A05 Exact transformation and approximation of the mole-ratio equilibrium",
  "zh": "A05 摩尔比平衡的精确变换与近似",
  "note": "左式由 y*＝mx 与摩尔比定义变换得出；右式还要求分母偏离 1 足够小，不能仅看气相稀就直接采用。",
  "formula": {
   "index": 48,
   "plain": "Y^(∗)=(mX)/(1+(1−m)X)≈ mX"
  },
  "source": "11 组成换算与吸收平衡公式"
 },
 {
  "id": "abs-formula-006",
  "chapter": "absorption",
  "category": "formula",
  "en": "A06 Overall driving force and direction judgment",
  "zh": "A06 总推动力与方向判断",
  "note": "在线性平衡 y*＝mx 下，吸收时两者为正；反向为解吸。两相浓度不能未经换算直接相减。",
  "formula": {
   "index": 49,
   "plain": "Δ y=y−y^(∗),   Δ x=x^(∗)−x,   Δ y=mΔ x"
  },
  "source": "11 组成换算与吸收平衡公式"
 },
 {
  "id": "abs-formula-007",
  "chapter": "absorption",
  "category": "formula",
  "en": "A07 Equilibrium limits at the two ends of countercurrent flow",
  "zh": "A07 逆流两端的平衡极限",
  "note": "适用于线性平衡、相应塔端挟紧的理论极限；一般有限填料层有 Y2＞mX2，X1＜Y1/m。",
  "formula": {
   "index": 50,
   "plain": "Y_(2,lim)=mX_2,   X_(1,lim)=(Y_1)/(m)"
  },
  "source": "11 组成换算与吸收平衡公式"
 },
 {
  "id": "abs-concept-017",
  "chapter": "absorption",
  "category": "concept",
  "en": "At fixed temperature and definitions, a more soluble gas has a smaller E and a larger H; at the same temperature and total pressure, m is smaller. Changing the total pressure changes m, so m should not be treated as a constant depending only on temperature.",
  "zh": "记忆关系：在固定温度和定义下，易溶对应 E 较小、H 较大；同温同总压下 m 较小。改变总压会改变 m，不应把 m 当作只依温度的常数。",
  "note": "",
  "formula": null,
  "source": "11 组成换算与吸收平衡公式"
 },
 {
  "id": "abs-formula-009",
  "chapter": "absorption",
  "category": "formula",
  "en": "A08 Fick's first law",
  "zh": "A08 Fick 第一定律",
  "note": "JA 的正方向与 z 坐标一致；负号表示分子扩散指向浓度减小方向。DAB 的单位为 m²/s。",
  "formula": {
   "index": 51,
   "plain": "J_A=−D_AB(dc_A)/(dz)"
  },
  "source": "12 分子扩散与总体流动公式"
 },
 {
  "id": "abs-formula-010",
  "chapter": "absorption",
  "category": "formula",
  "en": "A09 Decomposition of the total flux in fixed coordinates",
  "zh": "A09 固定坐标总通量的分解",
  "note": "这里采用摩尔平均速度参考系。总通量与扩散通量不可混用；二元同基准恒总浓度模型采用 DAB＝DBA。",
  "formula": {
   "index": 52,
   "plain": "N_A=J_A+y_A(N_A+N_B),   J_A+J_B=0"
  },
  "source": "12 分子扩散与总体流动公式"
 },
 {
  "id": "abs-formula-011",
  "chapter": "absorption",
  "category": "formula",
  "en": "A10 Equimolar counterdiffusion",
  "zh": "A10 等摩尔反向扩散",
  "note": "稳态、一维、恒 T、恒 P 与恒 D，δ＝z2－z1。总摩尔流量为零，此时 NA＝JA。",
  "formula": {
   "index": 53,
   "plain": "N_A=−N_B,   N_A=(D_AB)/(δ)(c_A1−c_A2)=(D_AB)/(R_gTδ)(p_A1−p_A2)"
  },
  "source": "12 分子扩散与总体流动公式"
 },
 {
  "id": "abs-formula-012",
  "chapter": "absorption",
  "category": "formula",
  "en": "A11 Flux of A through stagnant B",
  "zh": "A11 A 通过停滞 B 的通量",
  "note": "同样采用稳态一维、恒温恒压及理想气体近似；如果 pA1＞pA2，按该坐标方向通量为正。",
  "formula": {
   "index": 54,
   "plain": "N_B=0,   N_A=(D_ABP)/(R_gTδ)ln(P−p_A2)/(P−p_A1)"
  },
  "source": "12 分子扩散与总体流动公式"
 },
 {
  "id": "abs-formula-013",
  "chapter": "absorption",
  "category": "formula",
  "en": "A12 Log-mean partial pressure and drift factor",
  "zh": "A12 对数平均分压与漂流因子",
  "note": "P/pBm 为漂流因子；低溶质含量时接近 1。两端分压相等时，按连续极限取该公共值。",
  "formula": {
   "index": 55,
   "plain": "p_(B,m)=(p_B2−p_B1)/(ln(p_B2/p_B1)),   N_A=(D_AB)/(R_gTδ)(P)/(p_(B,m))(p_A1−p_A2)"
  },
  "source": "12 分子扩散与总体流动公式"
 },
 {
  "id": "abs-formula-014",
  "chapter": "absorption",
  "category": "formula",
  "en": "A13 Nonlinear profile with a stagnant component",
  "zh": "A13 停滞组分下的非线性分布",
  "note": "NB＝0 不代表 JB＝0；在这种模型中 B 的分压为指数分布，A 的分压也通常不是直线。",
  "formula": {
   "index": 56,
   "plain": "p_B(z)=p_B1((p_B2)/(p_B1))^((z−z_1)/δ),   J_B=−y_BN_A"
  },
  "source": "12 分子扩散与总体流动公式"
 },
 {
  "id": "abs-formula-015",
  "chapter": "absorption",
  "category": "formula",
  "en": "A14 Liquid-phase counterpart for diffusion through a stagnant component",
  "zh": "A14 液相中通过停滞组分的对应式",
  "note": "采用液相总摩尔浓度近似恒定等条件。稀溶液的 xBm≈1，可简化为普通浓度差形式。",
  "formula": {
   "index": 57,
   "plain": "N_A=(D_LC_L)/(δ x_(B,m))(x_A1−x_A2),   x_(B,m)=(x_B2−x_B1)/(ln(x_B2/x_B1))"
  },
  "source": "12 分子扩散与总体流动公式"
 },
 {
  "id": "abs-formula-016",
  "chapter": "absorption",
  "category": "formula",
  "en": "A15 Combination of eddy diffusion and molecular diffusion",
  "zh": "A15 涡流扩散和分子扩散的组合",
  "note": "这是采用相同梯度与涡扩散系数的模型表达；近界面分子扩散重要，湍流主体中涡扩散常占主导。",
  "formula": {
   "index": 58,
   "plain": "J_A^e=−ε_M(dc_A)/(dz),   J_A^mix=−(D_AB+ε_M)(dc_A)/(dz)"
  },
  "source": "13 对流传质与三个传质模型"
 },
 {
  "id": "abs-formula-017",
  "chapter": "absorption",
  "category": "formula",
  "en": "A16 Film-thickness relations in the two-film model",
  "zh": "A16 两膜模型中的膜厚关系",
  "note": "适用于相应停滞载气或溶剂膜模型。低组成时修正因子接近 1，膜厚减小通常使系数增大。",
  "formula": {
   "index": 59,
   "plain": "k_G=(D_G)/(R_gTδ_G)(P)/(p_(B,m)),   k_L=(D_L)/(δ_Lx_(S,m))"
  },
  "source": "13 对流传质与三个传质模型"
 },
 {
  "id": "abs-formula-018",
  "chapter": "absorption",
  "category": "formula",
  "en": "A17 Instantaneous flux of the penetration model",
  "zh": "A17 渗透模型瞬时通量",
  "note": "接触瞬间界面浓度改变、液体微元初始均匀并近似半无限扩散；t 是该微元接触年龄。",
  "formula": {
   "index": 60,
   "plain": "N_A(t)=√((D_L)/(π t))(c_i−c_b)"
  },
  "source": "13 对流传质与三个传质模型"
 },
 {
  "id": "abs-formula-019",
  "chapter": "absorption",
  "category": "formula",
  "en": "A18 Average coefficient of the Higbie penetration model",
  "zh": "A18 Higbie 渗透模型的平均系数",
  "note": "所有微元具有相同接触时间 θc；这是平均系数，不能漏掉前面的 2。",
  "formula": {
   "index": 61,
   "plain": "k̅_L=2√((D_L)/(πθ_c))"
  },
  "source": "13 对流传质与三个传质模型"
 },
 {
  "id": "abs-formula-020",
  "chapter": "absorption",
  "category": "formula",
  "en": "A19 Danckwerts surface-renewal model",
  "zh": "A19 Danckwerts 表面更新模型",
  "note": "sr 为表面更新速率，单位 s⁻¹。它不是吸收计算中的解吸因子 S。",
  "formula": {
   "index": 62,
   "plain": "k_L=√(D_Ls_r)"
  },
  "source": "13 对流传质与三个传质模型"
 },
 {
  "id": "abs-concept-021",
  "chapter": "absorption",
  "category": "concept",
  "en": "Film theory: core parameter film thickness δ; at fixed film thickness k is proportional to D.",
  "zh": "膜模型：核心参数膜厚 δ；固定膜厚时 k 与 D 成正比。",
  "note": "",
  "formula": null,
  "source": "13 对流传质与三个传质模型"
 },
 {
  "id": "abs-concept-022",
  "chapter": "absorption",
  "category": "concept",
  "en": "Penetration model: core parameter contact time θc; the average k is proportional to the square root of D.",
  "zh": "渗透模型：核心参数接触时间 θc；平均 k 与 D 的平方根成正比。",
  "note": "",
  "formula": null,
  "source": "13 对流传质与三个传质模型"
 },
 {
  "id": "abs-concept-023",
  "chapter": "absorption",
  "category": "concept",
  "en": "Surface renewal model: core parameter renewal rate sr; k is proportional to the square root of D.",
  "zh": "表面更新模型：核心参数更新速率 sr；k 与 D 的平方根成正比。",
  "note": "",
  "formula": null,
  "source": "13 对流传质与三个传质模型"
 },
 {
  "id": "abs-concept-024",
  "chapter": "absorption",
  "category": "concept",
  "en": "The three models are used to explain the mechanism and the influence of parameters. Coefficients of actual packed columns usually still require experiments or suitable empirical correlations; a universally applicable equipment coefficient cannot be obtained from one model alone.",
  "zh": "三个模型用于解释机理与参数影响。实际填料塔的系数通常仍需实验或合适的经验关联式，不能仅凭一种模型就获得普遍适用的设备系数。",
  "note": "",
  "formula": null,
  "source": "13 对流传质与三个传质模型"
 },
 {
  "id": "abs-formula-025",
  "chapter": "absorption",
  "category": "formula",
  "en": "A20 Equal local rates of the two films",
  "zh": "A20 两膜局部速率相等",
  "note": "稳态界面无积累。吸收时推动力按气相主体至液相主体的方向取正。",
  "formula": {
   "index": 63,
   "plain": "N_A=k_G(p−p_i)=k_L(c_i−c)=k_y(y−y_i)=k_x(x_i−x)"
  },
  "source": "14 膜速率 总速率与阻力换算"
 },
 {
  "id": "abs-formula-026",
  "chapter": "absorption",
  "category": "formula",
  "en": "A21 Basis conversion of the film coefficients",
  "zh": "A21 膜系数的基准换算",
  "note": "压力、浓度的单位与对应系数匹配，不能仅按下标相似来替换系数。",
  "formula": {
   "index": 64,
   "plain": "k_y=Pk_G,   k_x=C_Lk_L"
  },
  "source": "14 膜速率 总速率与阻力换算"
 },
 {
  "id": "abs-formula-027",
  "chapter": "absorption",
  "category": "formula",
  "en": "A22 Interfacial composition under linear equilibrium",
  "zh": "A22 线性平衡下的界面组成",
  "note": "适用 yi＝mxi；与膜速率联立求实际界面组成，不要直接令 yi＝y*。",
  "formula": {
   "index": 65,
   "plain": "x_i=(k_yy+k_xx)/(mk_y+k_x),   y_i=mx_i"
  },
  "source": "14 膜速率 总速率与阻力换算"
 },
 {
  "id": "abs-formula-028",
  "chapter": "absorption",
  "category": "formula",
  "en": "A23 Four expressions of the overall rate",
  "zh": "A23 四种总速率表达",
  "note": "",
  "formula": {
   "index": 66,
   "plain": "N_A=K_G(p−p^(∗))=K_L(c^(∗)−c)=K_y(y−y^(∗))=K_x(x^(∗)−x)"
  },
  "source": "14 膜速率 总速率与阻力换算"
 },
 {
  "id": "abs-formula-029",
  "chapter": "absorption",
  "category": "formula",
  "en": "A24 Overall resistances on the partial-pressure and concentration bases",
  "zh": "A24 分压与浓度基准的总阻力",
  "note": "线性平衡 p*＝c/H；两侧阻力应先折算到同一基准再相加。",
  "formula": {
   "index": 67,
   "plain": "(1)/(K_G)=(1)/(k_G)+(1)/(Hk_L),   (1)/(K_L)=(1)/(k_L)+(H)/(k_G)"
  },
  "source": "14 膜速率 总速率与阻力换算"
 },
 {
  "id": "abs-formula-030",
  "chapter": "absorption",
  "category": "formula",
  "en": "A25 Overall resistances on the mole-fraction basis",
  "zh": "A25 摩尔分数基准的总阻力",
  "note": "线性平衡 y*＝mx。气膜控制要求 1/ky 远大于 m/kx；液膜控制则相反。",
  "formula": {
   "index": 68,
   "plain": "(1)/(K_y)=(1)/(k_y)+(m)/(k_x),   (1)/(K_x)=(1)/(k_x)+(1)/(mk_y)"
  },
  "source": "14 膜速率 总速率与阻力换算"
 },
 {
  "id": "abs-formula-031",
  "chapter": "absorption",
  "category": "formula",
  "en": "A26 Basis conversion among the overall coefficients",
  "zh": "A26 总系数和气液基准换算",
  "note": "以上基准换算在相应同一点、线性平衡与一致定义下使用。",
  "formula": {
   "index": 69,
   "plain": "K_y=PK_G,   K_x=C_LK_L,   K_x=mK_y"
  },
  "source": "14 膜速率 总速率与阻力换算"
 },
 {
  "id": "abs-formula-032",
  "chapter": "absorption",
  "category": "formula",
  "en": "A27 Mole-ratio basis and resistance fractions",
  "zh": "A27 摩尔比基准与阻力占比",
  "note": "前两个近似限于低组成；后两式为气相总阻力中的两膜占比，fG＋fL＝1。",
  "formula": {
   "index": 70,
   "plain": "K_Y≈ K_y,   K_X≈ K_x,   f_G=(K_y)/(k_y),   f_L=(mK_y)/(k_x)"
  },
  "source": "14 膜速率 总速率与阻力换算"
 },
 {
  "id": "abs-concept-033",
  "chapter": "absorption",
  "category": "concept",
  "en": "Under gas-film control, KG ≈ kG and Ky ≈ ky, and the interfacial liquid composition approaches the bulk liquid; under liquid-film control, KL ≈ kL and Kx ≈ kx, and the interfacial gas composition approaches the bulk gas. The common course examples are ammonia dissolving in water and oxygen dissolving in water, respectively.",
  "zh": "气膜控制时 KG≈kG、Ky≈ky，界面液体组成接近液相主体；液膜控制时 KL≈kL、Kx≈kx，气侧界面组成接近气相主体。课件常见例子分别为氨溶于水、氧溶于水。",
  "note": "",
  "formula": null,
  "source": "14 膜速率 总速率与阻力换算"
 },
 {
  "id": "abs-formula-034",
  "chapter": "absorption",
  "category": "formula",
  "en": "A28 Overall solute balance of the absorption column",
  "zh": "A28 吸收塔全塔溶质衡算",
  "note": "G 为惰性气体流量，L 为纯溶剂流量；假定载气不溶、溶剂挥发可忽略。该基准关系不必先令 Y≈y。",
  "formula": {
   "index": 71,
   "plain": "G(Y_1−Y_2)=L(X_1−X_2)"
  },
  "source": "15 物料衡算与最小溶剂用量"
 },
 {
  "id": "abs-formula-035",
  "chapter": "absorption",
  "category": "formula",
  "en": "A29 Total gas flow rate and carrier-gas flow rate",
  "zh": "A29 气相总流量与载气流量",
  "note": "j 表示任一截面。低组成下总流量变化较小，才可用近似恒定总流量替代基准流量。",
  "formula": {
   "index": 72,
   "plain": "ṅ_(G,j)=G(1+Y_j)=(G)/(1−y_j),   G=ṅ_(G,j)(1−y_j)"
  },
  "source": "15 物料衡算与最小溶剂用量"
 },
 {
  "id": "abs-formula-036",
  "chapter": "absorption",
  "category": "formula",
  "en": "A30 Absorption efficiency and actual absorbed amount",
  "zh": "A30 吸收率与实际吸收量",
  "note": "吸收率报告百分数时乘 100%。若按总气量与 y 计算，必须保留进出口总气量的实际变化。",
  "formula": {
   "index": 73,
   "plain": "η_A=(Y_1−Y_2)/(Y_1),   ṅ_(A,abs)=G(Y_1−Y_2)"
  },
  "source": "15 物料衡算与最小溶剂用量"
 },
 {
  "id": "abs-formula-037",
  "chapter": "absorption",
  "category": "formula",
  "en": "A31 Operating line of countercurrent absorption",
  "zh": "A31 逆流吸收操作线",
  "note": "斜率 L/G；通过塔顶点 (X2,Y2) 与塔底点 (X1,Y1)。低组成时可改用相应 x、y 近似。",
  "formula": {
   "index": 74,
   "plain": "Y=Y_2+(L)/(G)(X−X_2)=Y_1+(L)/(G)(X−X_1)"
  },
  "source": "15 物料衡算与最小溶剂用量"
 },
 {
  "id": "abs-formula-038",
  "chapter": "absorption",
  "category": "formula",
  "en": "A32 Minimum liquid-to-gas ratio controlled by the bottom pinch",
  "zh": "A32 塔底挟紧控制的最小液气比",
  "note": "适用线性平衡、塔底挟紧控制；非线性平衡可能出现中部切线挟紧，应作图核查。",
  "formula": {
   "index": 75,
   "plain": "((L)/(G))_min=(Y_1−Y_2)/(X_(1,lim)−X_2),   X_(1,lim)=(Y_1)/(m)"
  },
  "source": "15 物料衡算与最小溶剂用量"
 },
 {
  "id": "abs-formula-039",
  "chapter": "absorption",
  "category": "formula",
  "en": "A33 Pure solvent and operating amount",
  "zh": "A33 纯溶剂与操作用量",
  "note": "课件给经验系数 λ＝1.1 至 2.0；考试若指定倍数应按题给。实际用量还须满足润湿与液泛等约束。",
  "formula": {
   "index": 76,
   "plain": "X_2=0:   ((L)/(G))_min=mη_A,   L=λ L_min"
  },
  "source": "15 物料衡算与最小溶剂用量"
 },
 {
  "id": "abs-concept-040",
  "chapter": "absorption",
  "category": "concept",
  "en": "Quick check of the material balance: in normal absorption Y1 > Y2 and X1 > X2; the absorbed amounts computed from the gas side and the liquid side must agree. Raising L/G while the gas throughput and the target outlet composition are fixed lowers the outlet rich liquid X1, but this does not mean the absorbed amount decreases.",
  "zh": "物料衡算的快速自查：正常吸收应有 Y1>Y2、X1>X2；左右两侧算得的吸收量应一致。提高 L/G、且气体处理量与目标出口组成固定时，出口富液 X1 会下降，但这不意味着吸收量减少。",
  "note": "",
  "formula": null,
  "source": "15 物料衡算与最小溶剂用量"
 },
 {
  "id": "abs-formula-041",
  "chapter": "absorption",
  "category": "formula",
  "en": "A34 Packing height by integrating the gas-phase overall rate",
  "zh": "A34 气相总速率的微元积分",
  "note": "适用于 G 与 KYa 可取常数的相应低组成等温模型。若系数明显变化，应把相应变化放入积分。",
  "formula": {
   "index": 79,
   "plain": "Z=(G)/(K_YaΩ)∫_Y_2^Y_1(dY)/(Y−Y^(∗))"
  },
  "source": "16 填料层高度与传质单元"
 },
 {
  "id": "abs-formula-042",
  "chapter": "absorption",
  "category": "formula",
  "en": "A35 Gas-phase overall HTU and NTU",
  "zh": "A35 气相总 HTU 与 NTU",
  "note": "",
  "formula": {
   "index": 80,
   "plain": "H_OG=(G)/(K_YaΩ),   N_OG=∫_Y_2^Y_1(dY)/(Y−Y^(∗)),   Z=H_OGN_OG"
  },
  "source": "16 填料层高度与传质单元"
 },
 {
  "id": "abs-formula-043",
  "chapter": "absorption",
  "category": "formula",
  "en": "A36 Liquid-phase overall HTU and NTU",
  "zh": "A36 液相总 HTU 与 NTU",
  "note": "",
  "formula": {
   "index": 81,
   "plain": "H_OL=(L)/(K_XaΩ),   N_OL=∫_X_2^X_1(dX)/(X^(∗)−X),   Z=H_OLN_OL"
  },
  "source": "16 填料层高度与传质单元"
 },
 {
  "id": "abs-formula-044",
  "chapter": "absorption",
  "category": "formula",
  "en": "A37 Absorption factor and stripping factor",
  "zh": "A37 吸收因子与解吸因子",
  "note": "m 表示线性平衡斜率；当平衡写作 Y*＝mX＋b 时，仍以斜率 m 定义因子。",
  "formula": {
   "index": 82,
   "plain": "A=(L)/(mG),   S=(mG)/(L)=(1)/(A)"
  },
  "source": "16 填料层高度与传质单元"
 },
 {
  "id": "abs-formula-045",
  "chapter": "absorption",
  "category": "formula",
  "en": "A38 Check between the two overall bases",
  "zh": "A38 两种总体基准之间的校验",
  "note": "适用同一线性平衡、恒定流量与一致系数基准。气液两种方法应给出相同的填料高度。",
  "formula": {
   "index": 83,
   "plain": "N_OG=A N_OL,   H_OL=A H_OG"
  },
  "source": "16 填料层高度与传质单元"
 },
 {
  "id": "abs-formula-046",
  "chapter": "absorption",
  "category": "formula",
  "en": "A39 Film HTU and overall HTU",
  "zh": "A39 膜单元高度与总单元高度",
  "note": "低组成时 HG＝G/(kyaΩ)，HL＝L/(kxaΩ)；由总阻力分解得到。",
  "formula": {
   "index": 84,
   "plain": "H_OG=H_G+S H_L,   H_OL=H_L+A H_G"
  },
  "source": "16 填料层高度与传质单元"
 },
 {
  "id": "abs-concept-047",
  "chapter": "absorption",
  "category": "concept",
  "en": "A smaller HOG means stronger mass-transfer capability at the corresponding load; a larger NOG means a larger driving-force integral required to accomplish the specified task. 'Larger coefficient' and 'fewer transfer units' cannot be regarded unconditionally as the same thing.",
  "zh": "物理意义：HOG 越小，表示在相应负荷下传质能力越强；NOG 越大，表示完成指定任务所需的推动力积分越大。不能把“系数增大”和“单元数减少”无条件看成同一件事。",
  "note": "",
  "formula": null,
  "source": "16 填料层高度与传质单元"
 },
 {
  "id": "abs-concept-048",
  "chapter": "absorption",
  "category": "concept",
  "en": "KYa is the gas-phase overall volumetric mass-transfer coefficient, with the unit kmol/(m³·s). Z is the effective packing height, excluding the top and bottom spaces of the column and the heights of other internals.",
  "zh": "KYa 为气相总体积传质系数，单位 kmol/(m³·s)。Z 是有效填料层高度，不含塔顶、塔底空间及其他塔内件高度。",
  "note": "",
  "formula": null,
  "source": "16 填料层高度与传质单元"
 },
 {
  "id": "abs-formula-049",
  "chapter": "absorption",
  "category": "formula",
  "en": "A40 Overall gas-phase driving forces at the two ends",
  "zh": "A40 两端气相总推动力",
  "note": "星号值取与同一截面液相主体相平衡的气相组成；不能用另一个塔端的液相组成替换。",
  "formula": {
   "index": 85,
   "plain": "Δ Y_1=Y_1−(mX_1+b),   Δ Y_2=Y_2−(mX_2+b)"
  },
  "source": "17 传质单元数与操作线图解"
 },
 {
  "id": "abs-formula-050",
  "chapter": "absorption",
  "category": "formula",
  "en": "A41 Log-mean driving force and number of transfer units",
  "zh": "A41 对数平均推动力与单元数",
  "note": "适用沿程推动力为 Y 的线性函数等条件；两端推动力相等时取该公共值。液相对应形式如下，ΔXj＝Xj*－Xj。",
  "formula": {
   "index": 86,
   "plain": "Δ Y_m=(Δ Y_1−Δ Y_2)/(ln(Δ Y_1/Δ Y_2)),   N_OG=(Y_1−Y_2)/(Δ Y_m); Δ X_m=(Δ X_1−Δ X_2)/(ln(Δ X_1/Δ X_2)),   N_OL=(X_1−X_2)/(Δ X_m)"
  },
  "source": "17 传质单元数与操作线图解"
 },
 {
  "id": "abs-formula-051",
  "chapter": "absorption",
  "category": "formula",
  "en": "A42 Stripping-factor method and the equal-slope limit",
  "zh": "A42 解吸因子法与等斜率极限",
  "note": "Y2*＝mX2＋b；平衡与操作关系线性。S＝1 时应改用下式，不能直接除以 0。",
  "formula": {
   "index": 88,
   "plain": "N_OG=(1)/(1−S)ln[(1−S)(Y_1−Y_2^(∗))/(Y_2−Y_2^(∗))+S]; S=1:   N_OG=(Y_1−Y_2)/(Y_2−Y_2^(∗))"
  },
  "source": "17 传质单元数与操作线图解"
 },
 {
  "id": "abs-concept-052",
  "chapter": "absorption",
  "category": "concept",
  "en": "Diagram conditions: m = 1.5, Y1 = 0.12, Y2 = 0.012, X2 = 0.002, L/G = 2.5. The solid line is the operating line, the dashed line corresponds to the bottom pinch limit, and the vertical difference is the overall gas-phase driving force. The illustrative values serve to explain the graphical relations.",
  "zh": "示意条件：m＝1.5，Y1＝0.12，Y2＝0.012，X2＝0.002，L/G＝2.5。实线为操作线，虚线对应塔底挟紧极限；竖向差为气相总推动力。示意值用于说明图形关系。",
  "note": "图见原文图片",
  "formula": null,
  "source": "17 传质单元数与操作线图解"
 },
 {
  "id": "abs-concept-053",
  "chapter": "absorption",
  "category": "concept",
  "en": "For nonlinear equilibrium, coefficients varying along the column and similar cases, suitable numerical integration should be used. A positive driving force is the basic condition for checking design feasibility; the mean driving-force formula cannot be applied directly across regions where the driving force changes sign.",
  "zh": "非线性平衡、系数沿程变化等情况应采用合适的数值积分。推动力为正是检查设计可行性的基本条件；平均推动力公式不能跨越正负变化区域直接套用。",
  "note": "",
  "formula": null,
  "source": "17 传质单元数与操作线图解"
 },
 {
  "id": "abs-formula-054",
  "chapter": "absorption",
  "category": "formula",
  "en": "A43 Composite Simpson numerical integration",
  "zh": "A43 复合 Simpson 数值积分",
  "note": "n 为偶数，h＝(Y1－Y2)/n；fj＝1/[Yj－Y*(Yj)]，积分网格从 Y2 至 Y1。星号值沿操作线确定。",
  "formula": {
   "index": 90,
   "plain": "N_OG≈(h)/(3)[f_0+f_n+4∑_(j=1)^(n/2)f_(2j−1)+2∑_(j=1)^(n/2−1)f_2j]"
  },
  "source": "17 传质单元数与操作线图解"
 },
 {
  "id": "abs-formula-055",
  "chapter": "absorption",
  "category": "formula",
  "en": "A44 Equilibrium on a stage and operation between adjacent stages",
  "zh": "A44 同级平衡与相邻级操作",
  "note": "方括号上标表示从塔顶向下的级序，与塔端下标区分。第一理论级出气 Y[1]＝Y2；交替使用平衡与操作关系。",
  "formula": {
   "index": 91,
   "plain": "Y^([n])=mX^([n])+b,   Y^([n+1])=Y_2+(L)/(G)(X^([n])−X_2)"
  },
  "source": "18 理论级 HETP 与 Kremser 法"
 },
 {
  "id": "abs-formula-056",
  "chapter": "absorption",
  "category": "formula",
  "en": "A45 Kremser residual solute ratio",
  "zh": "A45 Kremser 的剩余溶质比",
  "note": "适用恒定无溶质基准流量、线性平衡、理想接触级；A＝1 需取极限。",
  "formula": {
   "index": 92,
   "plain": "(Y_2−Y_2^(∗))/(Y_1−Y_2^(∗))=(A−1)/(A^(N_T+1)−1),   Y_2^(∗)=mX_2+b"
  },
  "source": "18 理论级 HETP 与 Kremser 法"
 },
 {
  "id": "abs-formula-057",
  "chapter": "absorption",
  "category": "formula",
  "en": "A46 Number of stages from the relative absorption efficiency",
  "zh": "A46 由相对吸收效率求级数",
  "note": "φ 是相对于平衡极限的吸收效率，不一定等于普通吸收率 ηA。",
  "formula": {
   "index": 93,
   "plain": "φ=(Y_1−Y_2)/(Y_1−Y_2^(∗)),   N_T=(ln[(A−φ)/(1−φ)])/(ln A)−1"
  },
  "source": "18 理论级 HETP 与 Kremser 法"
 },
 {
  "id": "abs-formula-058",
  "chapter": "absorption",
  "category": "formula",
  "en": "A47 Limit A = 1 and rounding up",
  "zh": "A47 A 等于 1 的极限与取整",
  "note": "阶段数估计后按设计要求向上取整；吸收塔这里没有蒸馏 Fenske 中那种再沸器减一口径。",
  "formula": {
   "index": 94,
   "plain": "A=1:   N_T=(Y_1−Y_2)/(Y_2−Y_2^(∗)),   N_(T,design)=⌈ N_T⌉"
  },
  "source": "18 理论级 HETP 与 Kremser 法"
 },
 {
  "id": "abs-formula-059",
  "chapter": "absorption",
  "category": "formula",
  "en": "A48 Relation between the number of transfer units and the number of theoretical stages",
  "zh": "A48 传质单元数与理论级数的联系",
  "note": "仅用于这一组线性、恒流等模型条件。A＝S＝1 时两个比值都趋于 1；一般不等于 1。",
  "formula": {
   "index": 95,
   "plain": "(N_OG)/(N_T)=(ln S)/(S−1),   (N_OL)/(N_T)=(ln A)/(A−1)"
  },
  "source": "18 理论级 HETP 与 Kremser 法"
 },
 {
  "id": "abs-formula-060",
  "chapter": "absorption",
  "category": "formula",
  "en": "A49 Packing height by the HETP method",
  "zh": "A49 HETP 法求填料高度",
  "note": "HETP 是一个等效理论级对应的填料高度；这里不采用板式塔实体板间距公式 Z＝(NP－1)HT。",
  "formula": {
   "index": 96,
   "plain": "Z=N_T HETP,   HETP=(Z)/(N_T)"
  },
  "source": "18 理论级 HETP 与 Kremser 法"
 },
 {
  "id": "abs-concept-061",
  "chapter": "absorption",
  "category": "concept",
  "en": "On an X–Y diagram, step alternately between the equilibrium line and the operating line until the separation requirement corresponding to the inlet gas composition is reached. Each equilibrium contact step represents one theoretical stage; it differs from the NTU defined by integration along the height.",
  "zh": "图解法的含义：在 X–Y 图上交替到平衡线与操作线，直到达到进塔气组成对应的分离要求。每个平衡接触阶梯表示一个理论级；它与沿高度积分定义的 NTU 不同。",
  "note": "",
  "formula": null,
  "source": "18 理论级 HETP 与 Kremser 法"
 },
 {
  "id": "abs-formula-062",
  "chapter": "absorption",
  "category": "formula",
  "en": "A50 Overall volumetric coefficient from the absorbed amount",
  "zh": "A50 由吸收量反算体积总系数",
  "note": "使用已知填料体积、实测进出口组成及适用平均推动力。该式求 KYa，不能据此单独分离出 KY 与 a。",
  "formula": {
   "index": 97,
   "plain": "K_Ya=(G(Y_1−Y_2))/(ZΩΔ Y_m)=(ṅ_(A,abs))/(ZΩΔ Y_m)"
  },
  "source": "19 系数测定与常用无量纲数"
 },
 {
  "id": "abs-formula-063",
  "chapter": "absorption",
  "category": "formula",
  "en": "A51 Common definitions of the Sherwood number",
  "zh": "A51 Sherwood 数的常见定义",
  "note": "kc 是浓度差基准的传质速度系数；后两式是对应低组成近似，特征长度须与关联式一致。",
  "formula": {
   "index": 98,
   "plain": "Sh=(k_c l)/(D),   Sh_G≈(k_GR_gTl)/(D_G),   Sh_L≈(k_Ll)/(D_L)"
  },
  "source": "19 系数测定与常用无量纲数"
 },
 {
  "id": "abs-formula-064",
  "chapter": "absorption",
  "category": "formula",
  "en": "A52 Sherwood numbers with the stagnant-component correction",
  "zh": "A52 课件停滞组分修正下的 Sherwood 写法",
  "note": "修正形式与两膜中停滞载体的定义配套；不要和使用另一种系数定义的关联式任意混用。",
  "formula": {
   "index": 99,
   "plain": "Sh_G=(k_GR_gTl)/(D_G)(p_(B,m))/(P),   Sh_L=(k_Ll)/(D_L)x_(S,m)"
  },
  "source": "19 系数测定与常用无量纲数"
 },
 {
  "id": "abs-formula-065",
  "chapter": "absorption",
  "category": "formula",
  "en": "A53 Schmidt number and Reynolds number",
  "zh": "A53 Schmidt 与 Reynolds 数",
  "note": "Sc 为物性比，Re 表征流动。l 和 u 是该关联式指定的长度与速度基准。",
  "formula": {
   "index": 100,
   "plain": "Sc=(μ)/(ρ D),   Re=(ρ u l)/(μ)"
  },
  "source": "19 系数测定与常用无量纲数"
 },
 {
  "id": "abs-formula-066",
  "chapter": "absorption",
  "category": "formula",
  "en": "A54 Galileo number and molecular-diffusion Péclet number",
  "zh": "A54 Galileo 数与分子扩散 Péclet 数",
  "note": "这里 Pe 使用分子扩散系数 D；轴向返混模型则常采用轴向弥散系数，二者不能混为同一量。",
  "formula": {
   "index": 101,
   "plain": "Ga=(gl^3ρ_L^2)/(μ_L^2),   Pe=Re Sc=(ul)/(D)"
  },
  "source": "19 系数测定与常用无量纲数"
 },
 {
  "id": "abs-formula-067",
  "chapter": "absorption",
  "category": "formula",
  "en": "A55 Equivalent packing size and Reynolds number",
  "zh": "A55 填料层当量尺寸与 Reynolds 数",
  "note": "Gm 是气相空塔质量速度 kg/(m²·s)，不是本资料的惰性气体摩尔流量 G。液相有对应式。",
  "formula": {
   "index": 102,
   "plain": "d_e=(4ε)/(a_t),   u_int≈(u_0)/(ε),   Re_G=(4G_m)/(a_tμ_G)"
  },
  "source": "19 系数测定与常用无量纲数"
 },
 {
  "id": "abs-formula-068",
  "chapter": "absorption",
  "category": "formula",
  "en": "A56 Approximate variations of common physical properties",
  "zh": "A56 常用物性变化近似",
  "note": "气体扩散系数变化式属于相应低压经验近似；经验常数与指数应按物系、填料、范围和单位选取。",
  "formula": {
   "index": 103,
   "plain": "D_G∝(T^(1.75))/(P),   Sh=C Re^αSc^β⋯"
  },
  "source": "19 系数测定与常用无量纲数"
 },
 {
  "id": "abs-formula-069",
  "chapter": "absorption",
  "category": "formula",
  "en": "A57 Packing geometry and the distinction among areas",
  "zh": "A57 填料几何量与面积区别",
  "note": "面积不等式对应本章常规润湿膜接触模型；a 为有效气液界面积，不能无条件等于填料几何比表面积。",
  "formula": {
   "index": 104,
   "plain": "a_t=(A_(packing))/(V_bed),   ε=(V_(void))/(V_bed),   a≤ a_w≤ a_t"
  },
  "source": "20 填料几何 塔径与润湿公式"
 },
 {
  "id": "abs-formula-070",
  "chapter": "absorption",
  "category": "formula",
  "en": "A58 Geometric packing factor and liquid holdup",
  "zh": "A58 几何填料因子与持液量",
  "note": "Φd 单位 m⁻¹；ht 为总持液量，ho 为动持液量，hs 为静持液量。湿填料经验因子须按其定义另取。",
  "formula": {
   "index": 105,
   "plain": "Φ_d=(a_t)/(ε^3),   h_t=h_o+h_s"
  },
  "source": "20 填料几何 塔径与润湿公式"
 },
 {
  "id": "abs-formula-071",
  "chapter": "absorption",
  "category": "formula",
  "en": "A59 Cross-sectional area and column diameter",
  "zh": "A59 截面积与塔径",
  "note": "QG 用操作条件下体积流量 m³/s，u0 为空塔气速 m/s。吸收塔通常先按底部较大的气体负荷校核。",
  "formula": {
   "index": 106,
   "plain": "Ω=(π D_c^2)/(4),   D_c=√((4Q_G)/(π u_0))"
  },
  "source": "20 填料几何 塔径与润湿公式"
 },
 {
  "id": "abs-formula-072",
  "chapter": "absorption",
  "category": "formula",
  "en": "A60 Inlet gas volume from the carrier-gas flow rate",
  "zh": "A60 由载气流量换算进塔气体体积",
  "note": "摩尔流量用 kmol/s，P1 为绝对压力。不能把标准状态体积流量直接代入操作气速公式。",
  "formula": {
   "index": 107,
   "plain": "ṅ_(G,1)=G(1+Y_1),   Q_G=(ṅ_(G,1)R_gT_1)/(P_1)"
  },
  "source": "20 填料几何 塔径与润湿公式"
 },
 {
  "id": "abs-formula-073",
  "chapter": "absorption",
  "category": "formula",
  "en": "A61 Liquid spray density",
  "zh": "A61 液体喷淋密度",
  "note": "QL 用 m³/s，则 U 用 m³/(m²·h)。若 QL 已用 m³/h，去掉 3600。",
  "formula": {
   "index": 108,
   "plain": "U=(3600Q_L)/(Ω)"
  },
  "source": "20 填料几何 塔径与润湿公式"
 },
 {
  "id": "abs-formula-074",
  "chapter": "absorption",
  "category": "formula",
  "en": "A62 Minimum spray density and wetting rate",
  "zh": "A62 最小喷淋密度与润湿速率",
  "note": "最小润湿速率用 m³/(m·h)，乘 at 后得到喷淋密度。满足物料衡算不保证已经充分润湿。",
  "formula": {
   "index": 109,
   "plain": "U_min=(L_w)_mina_t,   U≥ U_min"
  },
  "source": "20 填料几何 塔径与润湿公式"
 },
 {
  "id": "abs-formula-075",
  "chapter": "absorption",
  "category": "formula",
  "en": "A63 Course rule of thumb for packing size",
  "zh": "A63 填料尺寸的课件经验校核",
  "note": "用于课件散装填料尺寸选择的经验参考，减少塔径相对填料尺寸过小的影响；不是所有填料的普适定律。",
  "formula": {
   "index": 110,
   "plain": "(D_c)/(d_p)≥8"
  },
  "source": "20 填料几何 塔径与润湿公式"
 },
 {
  "id": "abs-formula-076",
  "chapter": "absorption",
  "category": "formula",
  "en": "A64 Flooding fraction and operating gas velocity",
  "zh": "A64 泛点率与操作气速",
  "note": "泛点率以百分数给出时先除以 100。课件参考范围：散装约 50% 至 85%，规整约 60% 至 95%；实际按题给和设备条件。",
  "formula": {
   "index": 111,
   "plain": "f_F=(u_0)/(u_F),   u_0=f_Fu_F"
  },
  "source": "21 载液 液泛与操作边界"
 },
 {
  "id": "abs-formula-077",
  "chapter": "absorption",
  "category": "formula",
  "en": "A65 Form of the Bain–Hogan flooding correlation",
  "zh": "A65 Bain Hogan 泛点经验关联的形式",
  "note": "此处 C0、C1 对应课件经验常数，避免与吸收因子 A 混淆。黏度的指定单位、常数及适用填料必须配套。",
  "formula": {
   "index": 112,
   "plain": "lg[(u_F^2)/(g)(a_t)/(ε^3)(ρ_G)/(ρ_L)μ_L^0.2]=C_0−C_1((ṁ_L)/(ṁ_G))^(1/4)((ρ_G)/(ρ_L))^(1/8)"
  },
  "source": "21 载液 液泛与操作边界"
 },
 {
  "id": "abs-formula-078",
  "chapter": "absorption",
  "category": "formula",
  "en": "A66 Eckert flooding-chart coordinates in the course form",
  "zh": "A66 Eckert 泛点算图坐标的课件形式",
  "note": "ψ＝ρ水/ρL，ΦF 为泛点填料因子。该经验坐标使用指定单位；不能把它当作任意 SI 单位下都不变的定义式。",
  "formula": {
   "index": 113,
   "plain": "X_E=(ṁ_L)/(ṁ_G)√((ρ_G)/(ρ_L)),   Y_E=(u_F^2Φ_Fψ)/(g)(ρ_G)/(ρ_L)μ_L^0.2"
  },
  "source": "21 载液 液泛与操作边界"
 },
 {
  "id": "abs-concept-079",
  "chapter": "absorption",
  "category": "concept",
  "en": "Three operating regions: the constant-holdup region — at low gas velocity, the holdup changes little under fixed irrigation; the loading region — increasing gas velocity hinders liquid downflow, and holdup and pressure drop rise faster; near the flooding point — liquid accumulates markedly and the gas-liquid distribution becomes unstable, so the column cannot operate steadily by the original rules.",
  "zh": "三个操作区域：恒持液量区：气速较低时，固定喷淋条件下持液量变化较小。载液区：气速增加阻碍液体下流，持液量和压降上升加快。接近泛点时：液体明显积聚、气液分布失稳，塔不能按原有规律稳定操作。",
  "note": "",
  "formula": null,
  "source": "21 载液 液泛与操作边界"
 },
 {
  "id": "abs-concept-080",
  "chapter": "absorption",
  "category": "concept",
  "en": "Wetting and flooding must be satisfied at the same time: increasing the liquid rate usually increases the wetted area, but raises the gas-liquid flow resistance and lowers the allowable gas velocity. Increasing the gas velocity may improve some mass-transfer conditions, yet at the same time increases the pressure drop and may cause flooding; one cannot only pursue a larger mass-transfer coefficient.",
  "zh": "润湿与液泛要同时满足：提高液量通常可增加润湿面积，但会抬高汽液通过阻力并降低可允许气速。增加气速可改善某些传质条件，却同时增加压降并可能造成液泛；不能只追求传质系数较大。",
  "note": "",
  "formula": null,
  "source": "21 载液 液泛与操作边界"
 },
 {
  "id": "abs-concept-081",
  "chapter": "absorption",
  "category": "concept",
  "en": "Roles of the tower internals: the support plate carries the weight, the hold-down plate restricts packing looseness, the distributor improves the initial liquid distribution, and the collector-redistributor suppresses wall-flow accumulation. Poor distribution, channeling and backmixing may prevent the nominal packing area from being fully effective.",
  "zh": "塔内件的作用：支承装置承重，压紧装置限制填料松动，分布器改善初始液体分布，收集再分布器抑制壁流积累。分布不良、沟流与返混可能使名义填料面积不能充分发挥作用。",
  "note": "",
  "formula": null,
  "source": "21 载液 液泛与操作边界"
 },
 {
  "id": "abs-formula-082",
  "chapter": "absorption",
  "category": "formula",
  "en": "A67 Composition and material balance of gas-stripping desorption",
  "zh": "A67 气提解吸的组成与物料衡算",
  "note": "为避免沿用吸收塔端编号造成误解，本页直接用进、出口标记。解吸使液体失去溶质，气体得到溶质。",
  "formula": {
   "index": 114,
   "plain": "Y_(G,out)>Y_(G,in),   X_(L,out)<X_(L,in); G(Y_(G,out)−Y_(G,in))=L(X_(L,in)−X_(L,out))"
  },
  "source": "22 解吸联系与操作分析"
 },
 {
  "id": "abs-formula-083",
  "chapter": "absorption",
  "category": "formula",
  "en": "A68 Positive driving force of stripping",
  "zh": "A68 解吸的正推动力",
  "note": "这里将液体向气体规定为正。若仍使用吸收方向为正的速率定义，同一过程的通量应为负。",
  "formula": {
   "index": 116,
   "plain": "Y^(∗)−Y>0,   N_(A,L→ G)=K_Y(Y^(∗)−Y)"
  },
  "source": "22 解吸联系与操作分析"
 },
 {
  "id": "abs-formula-084",
  "chapter": "absorption",
  "category": "formula",
  "en": "A69 Gas-phase number of transfer units for stripping",
  "zh": "A69 气相基准解吸单元数的对应形式",
  "note": "须使用沿实际解吸操作线确定的平衡值；恒定系数时可与对应 HOG 相乘求有效高度。",
  "formula": {
   "index": 117,
   "plain": "N_(OG,strip)=∫_(Y_(G,in))^(Y_(G,out))(dY)/(Y^(∗)−Y)"
  },
  "source": "22 解吸联系与操作分析"
 },
 {
  "id": "abs-concept-085",
  "chapter": "absorption",
  "category": "concept",
  "en": "Lowering the temperature or raising the solute partial pressure: usually favorable for common physical absorption; for stripping, the usual direction is the opposite.",
  "zh": "降低温度或提高溶质分压：对常见物理吸收通常有利；解吸的常用方向相反。",
  "note": "",
  "formula": null,
  "source": "22 解吸联系与操作分析"
 },
 {
  "id": "abs-concept-086",
  "chapter": "absorption",
  "category": "concept",
  "en": "Increasing the solvent flow rate: with fixed gas throughput and required outlet gas composition, it usually increases the driving force and lowers the required height, but increases the liquid load.",
  "zh": "增加溶剂流量：固定气体处理量和要求出气组成时，通常增大推动力、降低所需高度，但增加液体负荷。",
  "note": "",
  "formula": null,
  "source": "22 解吸联系与操作分析"
 },
 {
  "id": "abs-concept-087",
  "chapter": "absorption",
  "category": "concept",
  "en": "Increasing the gas throughput: the liquid-to-gas ratio, the height of a transfer unit, the gas velocity and flooding must be rechecked; the old outlet composition cannot simply be kept.",
  "zh": "增加气体处理量：要重新检查液气比、传质单元高度、气速与液泛；不能只保持旧的出口组成。",
  "note": "",
  "formula": null,
  "source": "22 解吸联系与操作分析"
 },
 {
  "id": "abs-concept-088",
  "chapter": "absorption",
  "category": "concept",
  "en": "Intensifying turbulence in the controlling phase: usually more effective than intensifying only the non-controlling phase; wetting, pressure drop and flow-rate changes must still be considered together.",
  "zh": "强化主控相湍动：通常比仅强化非主控相更有效；仍需结合润湿、压降和流量变化。",
  "note": "",
  "formula": null,
  "source": "22 解吸联系与操作分析"
 },
 {
  "id": "abs-concept-089",
  "chapter": "absorption",
  "category": "concept",
  "en": "Increasing the packing height: it can raise the degree of separation, but is affected by the equilibrium limit, coefficients, distribution and backmixing; an arbitrarily low outlet composition cannot be guaranteed.",
  "zh": "提高填料层高度：可提高分离程度，但受平衡极限、系数、分布和返混影响，不能保证任意低的出口组成。",
  "note": "",
  "formula": null,
  "source": "22 解吸联系与操作分析"
 },
 {
  "id": "abs-concept-090",
  "chapter": "absorption",
  "category": "concept",
  "en": "In operation analysis, list the fixed conditions first: gas rate, solvent rate, feed composition, temperature, pressure, packing and column diameter. If several quantities are changed at once, no conclusion can be drawn from a single trend.",
  "zh": "操作分析先列固定条件：气量、溶剂量、进料组成、温度、压力、填料与塔径。若同时改变多个量，不能用单一趋势直接下结论。",
  "note": "",
  "formula": null,
  "source": "22 解吸联系与操作分析"
 },
 {
  "id": "abs-pitfall-091",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not write 'adsorption' for 'absorption'; their mechanisms and meanings are different.",
  "zh": "把 absorption 写成 adsorption；两者的机理与中文含义不同。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-pitfall-092",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not treat E, H and m as the same constant, or reverse their relation to solubility.",
  "zh": "把 E、H、m 当成同一个常数，或颠倒它们与溶解能力的关系。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-pitfall-093",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not treat the mole ratios X and Y as mole fractions that must be smaller than 1, or set Y = y directly at high concentration.",
  "zh": "把摩尔比 X、Y 当成必小于 1 的摩尔分数；或在高组成时直接令 Y＝y。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-pitfall-094",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not mix the total gas flow rate with the inert carrier-gas flow rate while still assuming equal inlet and outlet total flow rates.",
  "zh": "气相总流量与惰性载气流量混用，却仍假定进出口总流量相等。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-pitfall-095",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not interpret NB = 0 as JB = 0; do not omit the bulk flow and the drift factor.",
  "zh": "把 NB＝0 理解成 JB＝0；遗漏总体流动与漂流因子。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-pitfall-096",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not always draw the concentration profile of diffusion through a stagnant component as a straight line.",
  "zh": "把停滞组分扩散的浓度分布一律画成直线。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-pitfall-097",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not interpret interfacial equilibrium as equilibrium between the gas and liquid bulks and wrongly conclude that there is no mass transfer.",
  "zh": "把界面平衡理解成气液主体已经平衡，误判没有传质。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-pitfall-098",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not use the driving force y − yi while multiplying by an overall coefficient that matches y − y*.",
  "zh": "用 y－yi 的推动力，却乘以与 y－y* 配套的总系数。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-pitfall-099",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not judge the controlling phase by directly comparing the numerical values of kG and kL without converting the driving-force basis.",
  "zh": "不折算推动力基准，直接比较 kG 与 kL 的数值来判控制相。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-pitfall-100",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not apply the low-concentration coefficient approximations, linear equilibrium and constant-coefficient integration to all absorptions without conditions.",
  "zh": "低组成系数近似、线性平衡和恒定系数积分不加条件地用于所有吸收。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-pitfall-101",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not substitute directly into expressions that become 0/0 when A = 1, S = 1, or the driving forces at the two ends are equal.",
  "zh": "在 A＝1、S＝1 或两端推动力相等时，直接代入出现 0/0 的表达式。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-pitfall-102",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not take KYa as KY, or take the geometric specific surface area of the packing directly as the effective interfacial area.",
  "zh": "把 KYa 当成 KY；或把填料几何比表面积直接当作有效界面积。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-pitfall-103",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not take NTU as the number of theoretical stages, or HTU as HETP, or transfer the distillation reboiler counting to absorption.",
  "zh": "把 NTU 当成理论级数；把 HTU 当成 HETP；把蒸馏再沸器计数搬到吸收。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-pitfall-104",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not use the gas volumetric flow rate at standard conditions to compute the operating superficial gas velocity, or miss the hour-to-second conversion.",
  "zh": "用标准状态气体体积流量算操作空塔气速，或遗漏小时与秒的换算。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-pitfall-105",
  "chapter": "absorption",
  "category": "pitfall",
  "en": "Do not satisfy only the minimum solvent rate without checking the minimum wetting rate, loading and flooding limits.",
  "zh": "只满足最小溶剂用量，却没有校核最低润湿量、载液与液泛限制。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-qa-106",
  "chapter": "absorption",
  "category": "qanda",
  "en": "Recommended order for a comprehensive problem: unify the flow-rate and composition bases; judge the equilibrium relation and direction; make the overall column balance; find the minimum solvent rate and choose the operating rate; establish the operating line; find the driving force and the number of transfer units; select or compute the coefficients; find the height and the column diameter; check wetting, the flooding fraction and the units.",
  "zh": "综合题的推荐顺序：统一流量与组成基准 → 判定平衡关系和方向 → 全塔衡算 → 求最小溶剂量并选操作量 → 建立操作线 → 求推动力与单元数 → 选取或计算系数 → 求高度与塔径 → 核对润湿、泛点率与单位。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-qa-107",
  "chapter": "absorption",
  "category": "qanda",
  "en": "Self-check of the key results: the absorbed amount computed from the gas-phase loss and from the liquid-phase gain should be equal; the driving force in the absorption region should be positive; the operating amount should be above the applicable minimum; HTU, HETP and the column height should be length quantities, while NTU and the factors should be dimensionless.",
  "zh": "关键结果的自查：吸收量从气相损失量和液相增加量计算应相等；吸收区推动力应为正；操作用量应高于适用的最小值；HTU、HETP 和塔高应为长度量，NTU 和因子应无量纲。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与解题顺序"
 },
 {
  "id": "abs-qa-108",
  "chapter": "absorption",
  "category": "qanda",
  "en": "Absorption separates components through differences in solubility.",
  "zh": "吸收基于溶解倾向差异。",
  "note": "",
  "formula": null,
  "source": "24 英文简答速记与资料索引"
 },
 {
  "id": "abs-qa-109",
  "chapter": "absorption",
  "category": "qanda",
  "en": "Interfacial equilibrium is compatible with mass transfer through the films.",
  "zh": "界面平衡与跨膜传质可同时存在。",
  "note": "",
  "formula": null,
  "source": "24 英文简答速记与资料索引"
 },
 {
  "id": "abs-qa-110",
  "chapter": "absorption",
  "category": "qanda",
  "en": "Film resistances must be compared on the same driving-force basis.",
  "zh": "应在相同基准下比较阻力。",
  "note": "",
  "formula": null,
  "source": "24 英文简答速记与资料索引"
 },
 {
  "id": "abs-qa-111",
  "chapter": "absorption",
  "category": "qanda",
  "en": "The minimum solvent rate gives a zero driving force at a limiting pinch.",
  "zh": "最小溶剂量对应局部零推动力。",
  "note": "",
  "formula": null,
  "source": "24 英文简答速记与资料索引"
 },
 {
  "id": "abs-qa-112",
  "chapter": "absorption",
  "category": "qanda",
  "en": "The effective packing height is the product of HTU and NTU.",
  "zh": "HTU 与 NTU 的乘积给出有效填料高度。",
  "note": "",
  "formula": null,
  "source": "24 英文简答速记与资料索引"
 },
 {
  "id": "abs-qa-113",
  "chapter": "absorption",
  "category": "qanda",
  "en": "Beyond loading, liquid holdup and pressure drop rise more rapidly.",
  "zh": "载液后，持液量和压降上升更快。",
  "note": "",
  "formula": null,
  "source": "24 英文简答速记与资料索引"
 }
];
})();
