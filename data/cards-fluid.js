// 【化工英语复习卡】fluid 章卡片数据 — 自动生成文件
// 本文件由 tools/merge_cards.py 从 data/cards-fluid-*.json 与公式库合并生成。
// 日常改卡请直接编辑本文件数组(模板见 data/_template-chapter.js 头部注释), 或用 data/cards-fluid-*.json 重跑合并。
// 公式卡的 formula.index 指向 data/formulas-fluid.js 中的公式编号, 不在此处存公式本体。
(function () {
  window.CHEMCARDS_CARDS = window.CHEMCARDS_CARDS || {};
  window.CHEMCARDS_CARDS["fluid"] = [
 {
  "id": "flo-concept-001",
  "chapter": "fluid",
  "category": "concept",
  "en": "Master this calculation chain first: volumetric flow rate Q → mean velocity ū → Reynolds number Re → friction factor λ → distributed and local losses → extended Bernoulli equation. For flowmeter problems, first determine whether the meter measures local velocity, pressure difference, or float position.",
  "zh": "先掌握这条计算链：流量 Q → 平均流速 ū → Reynolds 数 Re → 摩擦因数 λ → 沿程与局部损失 → 工程伯努利方程。流量计题则先判断测的是点速度、压差还是浮子高度。",
  "note": "",
  "formula": null,
  "source": "流体阻力与流量计"
 },
 {
  "id": "flo-concept-002",
  "chapter": "fluid",
  "category": "concept",
  "en": "Symbols and units: distinguish the three ways of expressing loss, J/kg, m, and Pa.",
  "zh": "统一符号与单位：分清 J/kg、m、Pa 三种损失表示方法",
  "note": "所在页 02",
  "formula": null,
  "source": "流体阻力与流量计"
 },
 {
  "id": "flo-concept-003",
  "chapter": "fluid",
  "category": "concept",
  "en": "The 100 key terms: check the English, recognize the concepts, and distinguish near-synonyms.",
  "zh": "100 个重点词条：查英文、认概念、辨近义词",
  "note": "所在页 03—07",
  "formula": null,
  "source": "流体阻力与流量计"
 },
 {
  "id": "flo-concept-004",
  "chapter": "fluid",
  "category": "concept",
  "en": "The 12 core concepts: explain the \"why\" in both Chinese and English.",
  "zh": "12 个核心概念：用中英文解释“为什么”",
  "note": "所在页 08—09",
  "formula": null,
  "source": "流体阻力与流量计"
 },
 {
  "id": "flo-concept-005",
  "chapter": "fluid",
  "category": "concept",
  "en": "The 56 formula groups: choose the formula by problem type, and check the conditions and the reference cross sections.",
  "zh": "56 组公式：按题型选式，检查条件与参考截面",
  "note": "所在页 10—18",
  "formula": null,
  "source": "流体阻力与流量计"
 },
 {
  "id": "flo-concept-006",
  "chapter": "fluid",
  "category": "concept",
  "en": "Meter comparison and pressure recovery: distinguish the metering pressure difference, the permanent pressure loss, and variable-area measurement.",
  "zh": "仪表比较与压力恢复：辨别差压、永久压损和变面积测量",
  "note": "所在页 19",
  "formula": null,
  "source": "流体阻力与流量计"
 },
 {
  "id": "flo-concept-007",
  "chapter": "fluid",
  "category": "concept",
  "en": "Calculation problems and pitfalls: establish a solution order to avoid missing terms and mixing up coefficients.",
  "zh": "计算题与易错点：建立解题顺序，避免漏项和系数混用",
  "note": "所在页 20—21",
  "formula": null,
  "source": "流体阻力与流量计"
 },
 {
  "id": "flo-concept-008",
  "chapter": "fluid",
  "category": "concept",
  "en": "Sources and formula index: refer back to the original courseware and the common supplementary formulas.",
  "zh": "来源与公式索引：回查原课件及常用补充公式",
  "note": "所在页 22",
  "formula": null,
  "source": "流体阻力与流量计"
 },
 {
  "id": "flo-concept-009",
  "chapter": "fluid",
  "category": "concept",
  "en": "Review priorities: master the source, measurement, and calculation of resistance; the principle of each flowmeter; and the classification of variable-pressure-drop and variable-area meters. For calculations, focus on the Bernoulli equation, the Darcy resistance formula, Re and λ, local loss coefficients, the differential-pressure flow formula, and the rotameter density correction.",
  "zh": "优先掌握：阻力的来源、测量与计算；各类流量计的原理；变压差与变面积仪表的分类。计算题重点是伯努利方程、Darcy 阻力式、Re 与 λ、局部阻力系数、差压流量公式及转子流量计密度修正。",
  "note": "按课件思考题确定复习优先级",
  "formula": null,
  "source": "流体阻力与流量计"
 },
 {
  "id": "flo-concept-010",
  "chapter": "fluid",
  "category": "concept",
  "en": "The \"common supplements\" complete the solution chain, including Blasius, Colebrook, the hydraulic diameter for noncircular ducts, sudden expansion and contraction, and gas-state conversion; do not treat them as part of the announced exam scope.",
  "zh": "“常用补充”用于补全解题链条，包括 Blasius、Colebrook、非圆管水力直径、突然扩缩管和气体状态换算；不把这些补充内容视为老师已公布的命题范围。",
  "note": "按课件思考题确定复习优先级",
  "formula": null,
  "source": "流体阻力与流量计"
 },
 {
  "id": "flo-concept-011",
  "chapter": "fluid",
  "category": "concept",
  "en": "Convention: the friction factor λ always follows the Darcy definition, and ū is the cross-sectional mean velocity. Subscript 0 denotes the orifice or throat in differential-pressure flowmeters; in density corrections, ref denotes the calibration conditions.",
  "zh": "摩擦因数 λ 一律按 Darcy 定义；速度 ū 为截面平均流速。下标 0 在差压流量计中表示孔口或喉部，在密度修正中改用 ref 表示标定条件，以避免混淆。",
  "note": "本资料的两项约定",
  "formula": null,
  "source": "流体阻力与流量计"
 },
 {
  "id": "flo-concept-012",
  "chapter": "fluid",
  "category": "concept",
  "en": "In the courseware, hf sometimes denotes the energy loss per unit mass in J/kg. This material writes it as wL, and HL denotes the head loss in m. Standard English terms are kept, with the correspondence to the courseware noted where necessary.",
  "zh": "课件中的 hf 有时表示 J/kg 的单位质量能量损失。本资料统一写为 wL；以 HL 表示单位为 m 的损失水头。术语保留常见标准英文，必要处说明与课件译法的对应。",
  "note": "本资料的两项约定",
  "formula": null,
  "source": "流体阻力与流量计"
 },
 {
  "id": "flo-concept-013",
  "chapter": "fluid",
  "category": "concept",
  "en": "In the table, Rm is used for manometer readings and R for the pipe radius; Pabs is the absolute pressure. The \"standard state\" of a standard volumetric flow rate must be specified in the problem statement or the instrument description.",
  "zh": "表中的 Rm 用于差压计读数，R 用于圆管半径；Pabs 为绝对压力。标准体积流量的“标准状态”必须在题目或仪表说明中明确。",
  "note": "",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-001",
  "chapter": "fluid",
  "category": "term",
  "en": "volumetric flow rate: Q, qV",
  "zh": "体积流量",
  "note": "m³/s；L/h、m³/h 先换成与公式匹配的单位",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-002",
  "chapter": "fluid",
  "category": "term",
  "en": "mass flow rate: qm",
  "zh": "质量流量",
  "note": "kg/s；qm=ρQ",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-003",
  "chapter": "fluid",
  "category": "term",
  "en": "mean / local / maximum velocity: ū, u(r), umax",
  "zh": "平均、点、最大流速",
  "note": "m/s；管阻用 ū，皮托管直接测点速度",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-004",
  "chapter": "fluid",
  "category": "term",
  "en": "diameter / radius / area: d, R, A",
  "zh": "管内径、半径、流通面积",
  "note": "m，m，m²；R=d/2",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-005",
  "chapter": "fluid",
  "category": "term",
  "en": "pipe / equivalent length: L, Le",
  "zh": "直管长度、当量长度",
  "note": "m；Le 与相同管径和摩擦因数配套",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-006",
  "chapter": "fluid",
  "category": "term",
  "en": "hydraulic diameter / wetted perimeter: dh, Pw",
  "zh": "水力直径、湿周",
  "note": "m；dh=4A/Pw；Pw 不是压强",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-007",
  "chapter": "fluid",
  "category": "term",
  "en": "density / viscosities: ρ, μ, ν",
  "zh": "密度、动力黏度、运动黏度",
  "note": "kg/m³，Pa·s，m²/s；ν=μ/ρ",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-008",
  "chapter": "fluid",
  "category": "term",
  "en": "pressure / elevation / gravity: p, z, g",
  "zh": "静压、高程、重力加速度",
  "note": "Pa，m，m/s²；压力基准前后一致",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-009",
  "chapter": "fluid",
  "category": "term",
  "en": "energy loss per unit mass, head loss, frictional pressure loss: wL, HL, ΔpL",
  "zh": "单位质量损失、水头损失、阻力压降",
  "note": "J/kg，m，Pa；ΔpL=ρwL=ρgHL",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-010",
  "chapter": "fluid",
  "category": "term",
  "en": "friction factors: λ, fD, fF",
  "zh": "Darcy 与 Fanning 摩擦因数",
  "note": "无量纲；λ=fD=4fF",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-011",
  "chapter": "fluid",
  "category": "term",
  "en": "local loss coefficient, relative roughness, Reynolds number: ζ, ε/d, Re",
  "zh": "局部系数、相对粗糙度、Reynolds 数",
  "note": "均无量纲；ζ 需注明参考流速",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-012",
  "chapter": "fluid",
  "category": "term",
  "en": "kinetic energy correction factor, pump head, pump efficiency: α, Hp, ηp",
  "zh": "动能修正系数、泵扬程、泵效率",
  "note": "无量纲，m，无量纲；工程近似常取 α≈1",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-013",
  "chapter": "fluid",
  "category": "term",
  "en": "orifice / throat diameter and area, diameter ratio: d0, A0, β",
  "zh": "孔口／喉部直径、面积、直径比",
  "note": "β=d0/d1，A0/A1=β²",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-014",
  "chapter": "fluid",
  "category": "term",
  "en": "discharge coefficient, combined coefficient, Pitot-tube correction coefficient: Cd, C, Cp",
  "zh": "流出系数、合并系数、皮托管校正系数",
  "note": "不能只凭符号相同就互换；C 可含面积比修正",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-015",
  "chapter": "fluid",
  "category": "term",
  "en": "metering / permanent pressure difference: Δpm, Δpperm",
  "zh": "计量压差、永久压损",
  "note": "取压位置不同，通常数值不同",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-016",
  "chapter": "fluid",
  "category": "term",
  "en": "manometric fluid density, gas density, manometer level difference: ρm, ρair, Rm",
  "zh": "指示液密度、气体密度、差压计液面高差",
  "note": "kg/m³，kg/m³，m；Rm 为竖直高差",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-017",
  "chapter": "fluid",
  "category": "term",
  "en": "float density, float volume, reference area, annular flow area: ρf, Vf, Af, Agap",
  "zh": "浮子密度、体积、参考面积、环隙面积",
  "note": "kg/m³，m³，m²，m²；普通转子流量计 ρf>ρ",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-018",
  "chapter": "fluid",
  "category": "term",
  "en": "pulse frequency, meter factor, number of pulses, gas compressibility factor: f, KV, N, Z",
  "zh": "脉冲频率、仪表系数、脉冲数、气体压缩因子",
  "note": "Hz，pulse/m³，pulse，无量纲；气体 T 用 K",
  "formula": null,
  "source": "02 统一符号与单位"
 },
 {
  "id": "flo-term-019",
  "chapter": "fluid",
  "category": "term",
  "en": "fluid",
  "zh": "流体",
  "note": "能够持续变形并流动的物质，包括液体与气体。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-020",
  "chapter": "fluid",
  "category": "term",
  "en": "Newtonian fluid",
  "zh": "牛顿流体",
  "note": "剪切应力与速度梯度成正比；本章圆管层流公式的常用对象。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-021",
  "chapter": "fluid",
  "category": "term",
  "en": "incompressible fluid",
  "zh": "不可压缩流体",
  "note": "在所分析过程中密度可近似视为常量。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-022",
  "chapter": "fluid",
  "category": "term",
  "en": "ideal fluid",
  "zh": "理想流体",
  "note": "忽略黏性的理论模型；不能用于计算实际阻力损失。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-023",
  "chapter": "fluid",
  "category": "term",
  "en": "density",
  "zh": "密度",
  "note": "ρ，单位 kg/m³；连接体积流量与质量流量。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-024",
  "chapter": "fluid",
  "category": "term",
  "en": "dynamic viscosity",
  "zh": "动力黏度",
  "note": "μ，单位 Pa·s；表征流体抵抗剪切变形的性质。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-025",
  "chapter": "fluid",
  "category": "term",
  "en": "kinematic viscosity",
  "zh": "运动黏度",
  "note": "ν=μ/ρ，单位 m²/s。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-026",
  "chapter": "fluid",
  "category": "term",
  "en": "shear stress",
  "zh": "剪切应力",
  "note": "单位面积上的切向作用力；单位 Pa。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-027",
  "chapter": "fluid",
  "category": "term",
  "en": "wall shear stress",
  "zh": "壁面剪切应力",
  "note": "τw，壁面对流体产生的剪切应力的大小。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-028",
  "chapter": "fluid",
  "category": "term",
  "en": "velocity gradient",
  "zh": "速度梯度",
  "note": "速度沿空间方向的变化率，典型形式为 du/dr。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-029",
  "chapter": "fluid",
  "category": "term",
  "en": "no-slip condition",
  "zh": "无滑移条件",
  "note": "黏性流体在静止固体壁面处速度为零。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-030",
  "chapter": "fluid",
  "category": "term",
  "en": "steady flow",
  "zh": "稳态流动",
  "note": "固定位置的流动变量不随时间变化。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-031",
  "chapter": "fluid",
  "category": "term",
  "en": "laminar flow",
  "zh": "层流",
  "note": "流体主要呈层状运动，横向掺混较弱。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-032",
  "chapter": "fluid",
  "category": "term",
  "en": "turbulent flow",
  "zh": "湍流",
  "note": "存在不规则速度脉动和显著的动量交换。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-033",
  "chapter": "fluid",
  "category": "term",
  "en": "transitional flow",
  "zh": "过渡流动",
  "note": "层流与湍流之间对扰动敏感的流动状态。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-034",
  "chapter": "fluid",
  "category": "term",
  "en": "fully developed flow",
  "zh": "充分发展流动",
  "note": "速度剖面的形状沿直管轴向不再变化。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-035",
  "chapter": "fluid",
  "category": "term",
  "en": "entrance region",
  "zh": "入口段",
  "note": "流体进入管道后，速度剖面逐步发展的区域。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-036",
  "chapter": "fluid",
  "category": "term",
  "en": "boundary-layer separation",
  "zh": "边界层分离",
  "note": "近壁流体脱离壁面，常伴随回流与额外损失。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-037",
  "chapter": "fluid",
  "category": "term",
  "en": "eddy / vortex",
  "zh": "涡流",
  "note": "旋转、回流或湍动结构；可加强动量交换与耗散。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-038",
  "chapter": "fluid",
  "category": "term",
  "en": "mechanical energy dissipation",
  "zh": "机械能耗散",
  "note": "机械能不可逆地转化为内能，而非总能量消失。",
  "formula": null,
  "source": "03 基础物性与流动词汇"
 },
 {
  "id": "flo-term-039",
  "chapter": "fluid",
  "category": "term",
  "en": "control volume",
  "zh": "控制体",
  "note": "为进行质量、动量或能量衡算而选取的空间。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-040",
  "chapter": "fluid",
  "category": "term",
  "en": "control surface",
  "zh": "控制面",
  "note": "控制体的边界，包括进口、出口与壁面。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-041",
  "chapter": "fluid",
  "category": "term",
  "en": "datum plane",
  "zh": "基准面",
  "note": "计算位能或位头时选取的零高度平面。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-042",
  "chapter": "fluid",
  "category": "term",
  "en": "continuity equation",
  "zh": "连续性方程",
  "note": "质量守恒在流动过程中的表达式。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-043",
  "chapter": "fluid",
  "category": "term",
  "en": "volumetric flow rate",
  "zh": "体积流量",
  "note": "Q 或 qV，单位 m³/s；不能与流速混用。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-044",
  "chapter": "fluid",
  "category": "term",
  "en": "mass flow rate",
  "zh": "质量流量",
  "note": "qm，单位 kg/s；qm=ρQ。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-045",
  "chapter": "fluid",
  "category": "term",
  "en": "cross-sectional mean velocity",
  "zh": "平均流速",
  "note": "ū=Q/A，是管道阻力公式使用的常见速度。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-046",
  "chapter": "fluid",
  "category": "term",
  "en": "local / point velocity",
  "zh": "局部点速度",
  "note": "u(r)，某个空间点的速度；皮托管测得此量。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-047",
  "chapter": "fluid",
  "category": "term",
  "en": "maximum velocity",
  "zh": "最大流速",
  "note": "umax；充分发展圆管层流中等于平均流速的两倍。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-048",
  "chapter": "fluid",
  "category": "term",
  "en": "flow cross-sectional area",
  "zh": "流通截面积",
  "note": "A；圆管应按内径计算，不按公称直径直接代入。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-049",
  "chapter": "fluid",
  "category": "term",
  "en": "internal energy",
  "zh": "内能",
  "note": "单位质量内能 U，属于总能量而非机械能。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-050",
  "chapter": "fluid",
  "category": "term",
  "en": "enthalpy",
  "zh": "焓",
  "note": "h=U+p/ρ；总能量衡算中含内能与流动功。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-051",
  "chapter": "fluid",
  "category": "term",
  "en": "flow work",
  "zh": "流动功",
  "note": "用于推动流体进出控制体的压力功。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-052",
  "chapter": "fluid",
  "category": "term",
  "en": "mechanical energy balance",
  "zh": "机械能衡算",
  "note": "比较位能、动能、压力能、轴功及机械能损失。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-053",
  "chapter": "fluid",
  "category": "term",
  "en": "extended Bernoulli equation",
  "zh": "工程伯努利方程",
  "note": "包含泵功及损失项的实际流体机械能衡算式。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-054",
  "chapter": "fluid",
  "category": "term",
  "en": "pressure head",
  "zh": "压力头",
  "note": "p/(ρg)，单位 m；与压力 Pa 不同。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-055",
  "chapter": "fluid",
  "category": "term",
  "en": "velocity head",
  "zh": "速度头",
  "note": "ū²/(2g)；严格的截面平均能量式还需动能修正系数。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-056",
  "chapter": "fluid",
  "category": "term",
  "en": "elevation head",
  "zh": "位头",
  "note": "z，相对于同一基准面的几何高度。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-057",
  "chapter": "fluid",
  "category": "term",
  "en": "head loss",
  "zh": "损失水头",
  "note": "HL，单位 m；本资料用它区别于 J/kg 表示的损失。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-058",
  "chapter": "fluid",
  "category": "term",
  "en": "pump head",
  "zh": "泵扬程",
  "note": "Hp，泵传给单位重量流体的机械能，单位 m。",
  "formula": null,
  "source": "04 衡算与能量词汇"
 },
 {
  "id": "flo-term-059",
  "chapter": "fluid",
  "category": "term",
  "en": "distributed / major loss",
  "zh": "沿程阻力",
  "note": "流体在直管内沿程产生的阻力损失。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-060",
  "chapter": "fluid",
  "category": "term",
  "en": "local / minor loss",
  "zh": "局部阻力",
  "note": "阀门、弯头、扩缩管等造成的损失；minor 不代表数值必小。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-061",
  "chapter": "fluid",
  "category": "term",
  "en": "pressure difference",
  "zh": "压力差",
  "note": "两个指定位置的压力之差，可包含高差与动能变化。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-062",
  "chapter": "fluid",
  "category": "term",
  "en": "frictional pressure loss",
  "zh": "阻力压降",
  "note": "机械能损失折算为单位体积能量，ΔpL=ρwL。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-063",
  "chapter": "fluid",
  "category": "term",
  "en": "Darcy friction factor",
  "zh": "Darcy 摩擦因数",
  "note": "λ 或 fD；本资料按 λ=64/Re 的定义使用。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-064",
  "chapter": "fluid",
  "category": "term",
  "en": "Fanning friction factor",
  "zh": "Fanning 摩擦因数",
  "note": "fF；fD=4fF，不能直接互换数值。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-065",
  "chapter": "fluid",
  "category": "term",
  "en": "Reynolds number",
  "zh": "Reynolds 数",
  "note": "Re=ρūd/μ，惯性效应与黏性效应的相对量度。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-066",
  "chapter": "fluid",
  "category": "term",
  "en": "Euler number",
  "zh": "Euler 数",
  "note": "本资料取 Eu=Δp/(ρū²)；注意不同定义的 2 倍差别。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-067",
  "chapter": "fluid",
  "category": "term",
  "en": "absolute roughness",
  "zh": "绝对粗糙度",
  "note": "ε，管壁等效粗糙高度，单位 m。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-068",
  "chapter": "fluid",
  "category": "term",
  "en": "relative roughness",
  "zh": "相对粗糙度",
  "note": "ε/d；分母是管内径而非半径。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-069",
  "chapter": "fluid",
  "category": "term",
  "en": "hydraulically smooth pipe",
  "zh": "水力光滑管",
  "note": "粗糙突起对阻力的影响可忽略的流动情形。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-070",
  "chapter": "fluid",
  "category": "term",
  "en": "hydraulically rough pipe",
  "zh": "水力粗糙管",
  "note": "粗糙突起对流动阻力产生明显影响的情形。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-071",
  "chapter": "fluid",
  "category": "term",
  "en": "fully rough turbulent flow",
  "zh": "完全粗糙湍流",
  "note": "摩擦因数主要由相对粗糙度决定，近似与 Re 无关。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-072",
  "chapter": "fluid",
  "category": "term",
  "en": "quadratic resistance region",
  "zh": "阻力平方区",
  "note": "其他条件固定且摩擦因数近似不变时，压损与流速平方成正比。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-073",
  "chapter": "fluid",
  "category": "term",
  "en": "Moody diagram",
  "zh": "Moody 图",
  "note": "根据 Re 和相对粗糙度读取 Darcy 摩擦因数的图表。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-074",
  "chapter": "fluid",
  "category": "term",
  "en": "hydraulic diameter",
  "zh": "水力直径",
  "note": "dh=4A/Pw；用于许多非圆形流道的湍流近似。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-075",
  "chapter": "fluid",
  "category": "term",
  "en": "wetted perimeter",
  "zh": "湿周",
  "note": "流体与固壁实际接触的截面边界长度。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-076",
  "chapter": "fluid",
  "category": "term",
  "en": "local loss coefficient",
  "zh": "局部阻力系数",
  "note": "ζ，必须与指定截面的参考流速配套。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-077",
  "chapter": "fluid",
  "category": "term",
  "en": "equivalent length",
  "zh": "当量长度",
  "note": "把局部损失折算成同管径、同工况直管的长度。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-078",
  "chapter": "fluid",
  "category": "term",
  "en": "sudden expansion and contraction",
  "zh": "突然扩大与缩小",
  "note": "截面突变导致速度变化、分离及不可逆损失。",
  "formula": null,
  "source": "05 流体阻力词汇"
 },
 {
  "id": "flo-term-079",
  "chapter": "fluid",
  "category": "term",
  "en": "flowmeter",
  "zh": "流量计",
  "note": "测量体积或质量流量的仪表。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-080",
  "chapter": "fluid",
  "category": "term",
  "en": "differential-pressure flowmeter",
  "zh": "差压流量计",
  "note": "以节流或速度变化所产生的压差推算流量。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-081",
  "chapter": "fluid",
  "category": "term",
  "en": "variable-area flowmeter",
  "zh": "变面积流量计",
  "note": "以有效流通面积的变化反映流量，如转子流量计。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-082",
  "chapter": "fluid",
  "category": "term",
  "en": "Pitot tube",
  "zh": "测速管／皮托管",
  "note": "根据驻点压力与静压之差测量局部点速度。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-083",
  "chapter": "fluid",
  "category": "term",
  "en": "Pitot-static tube",
  "zh": "皮托静压管",
  "note": "组合测量总压与静压的探针。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-084",
  "chapter": "fluid",
  "category": "term",
  "en": "static pressure",
  "zh": "静压",
  "note": "流体局部的热力学压力，壁面静压孔用于测量。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-085",
  "chapter": "fluid",
  "category": "term",
  "en": "stagnation / total pressure",
  "zh": "驻点压力／总压",
  "note": "流体局部等高、无损减速至零时的压力。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-086",
  "chapter": "fluid",
  "category": "term",
  "en": "dynamic pressure",
  "zh": "动压",
  "note": "不可压缩近似下为 ρu²/2，不能误写为压力头。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-087",
  "chapter": "fluid",
  "category": "term",
  "en": "orifice-plate flowmeter",
  "zh": "孔板流量计",
  "note": "在管内设置锐缘孔板，以规定取压点压差计量。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-088",
  "chapter": "fluid",
  "category": "term",
  "en": "throttling action",
  "zh": "节流作用",
  "note": "缩小流道使速度增大、静压降低的过程。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-089",
  "chapter": "fluid",
  "category": "term",
  "en": "orifice area",
  "zh": "孔口面积",
  "note": "A0，孔板开孔的几何面积；不等于缩脉面积。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-090",
  "chapter": "fluid",
  "category": "term",
  "en": "vena contracta",
  "zh": "缩脉",
  "note": "孔板下游流束继续收缩形成的最小流束截面。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-091",
  "chapter": "fluid",
  "category": "term",
  "en": "Venturi flowmeter",
  "zh": "文丘里流量计",
  "note": "由收缩段、喉部、扩散段组成的差压流量计。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-092",
  "chapter": "fluid",
  "category": "term",
  "en": "converging section",
  "zh": "收缩段",
  "note": "使流通截面逐渐减小、流速逐渐增大的部分。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-093",
  "chapter": "fluid",
  "category": "term",
  "en": "throat",
  "zh": "喉部",
  "note": "文丘里最小固定截面，常设置一个取压口。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-094",
  "chapter": "fluid",
  "category": "term",
  "en": "diffuser / diverging section",
  "zh": "扩散段",
  "note": "使速度逐渐降低并恢复部分静压的部分。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-095",
  "chapter": "fluid",
  "category": "term",
  "en": "rotameter / float-type flowmeter",
  "zh": "转子流量计",
  "note": "以浮子高度反映流量的变面积仪表；不等于涡轮流量计。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-096",
  "chapter": "fluid",
  "category": "term",
  "en": "float",
  "zh": "浮子",
  "note": "在流体向上作用力、浮力与重力平衡下定位。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-097",
  "chapter": "fluid",
  "category": "term",
  "en": "tapered tube",
  "zh": "锥形管",
  "note": "普通转子流量计上粗下细，使高处环隙更大。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-098",
  "chapter": "fluid",
  "category": "term",
  "en": "annular flow area",
  "zh": "环隙面积",
  "note": "浮子与锥形管之间的有效流通面积。",
  "formula": null,
  "source": "06 流量计结构与原理词汇"
 },
 {
  "id": "flo-term-099",
  "chapter": "fluid",
  "category": "term",
  "en": "U-tube differential manometer",
  "zh": "U 形差压计",
  "note": "以指示液液面高度差反映两取压点压差。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-100",
  "chapter": "fluid",
  "category": "term",
  "en": "inverted U-tube manometer",
  "zh": "倒 U 形差压计",
  "note": "常用轻质气体与被测液体测量较小压差。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-101",
  "chapter": "fluid",
  "category": "term",
  "en": "manometric fluid",
  "zh": "指示液",
  "note": "差压计中已知密度的工作液体。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-102",
  "chapter": "fluid",
  "category": "term",
  "en": "manometer level difference",
  "zh": "液面高差",
  "note": "R，必须用竖直高度差；不是管内斜长。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-103",
  "chapter": "fluid",
  "category": "term",
  "en": "pressure tap",
  "zh": "取压孔",
  "note": "提取某位置静压信号的开孔。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-104",
  "chapter": "fluid",
  "category": "term",
  "en": "pressure-tapping arrangement",
  "zh": "取压方式",
  "note": "取压位置规定了测量压差，也影响孔板系数。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-105",
  "chapter": "fluid",
  "category": "term",
  "en": "straight-run requirement",
  "zh": "直管段要求",
  "note": "仪表前后为获得合适速度分布所需的直管长度。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-106",
  "chapter": "fluid",
  "category": "term",
  "en": "discharge coefficient",
  "zh": "流出系数",
  "note": "Cd，修正理想流量；须确认是否已包含面积比修正。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-107",
  "chapter": "fluid",
  "category": "term",
  "en": "diameter ratio",
  "zh": "直径比",
  "note": "β=d0/d1；面积比为 β²，不是 β。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-108",
  "chapter": "fluid",
  "category": "term",
  "en": "coefficient of contraction",
  "zh": "收缩系数",
  "note": "Cc，缩脉面积与孔口几何面积之比。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-109",
  "chapter": "fluid",
  "category": "term",
  "en": "pressure recovery",
  "zh": "压力恢复",
  "note": "流体减速后静压部分回升，并不表示损失被消除。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-110",
  "chapter": "fluid",
  "category": "term",
  "en": "permanent pressure loss",
  "zh": "永久压力损失",
  "note": "经过完整装置并恢复到可比较截面后的不可逆压损。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-111",
  "chapter": "fluid",
  "category": "term",
  "en": "calibration",
  "zh": "标定／校准",
  "note": "用参考流量建立读数、压差或脉冲与真实流量的关系。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-112",
  "chapter": "fluid",
  "category": "term",
  "en": "turbine flowmeter",
  "zh": "涡轮流量计",
  "note": "通过叶轮转速或脉冲频率计量流量。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-113",
  "chapter": "fluid",
  "category": "term",
  "en": "meter factor / K-factor",
  "zh": "仪表系数",
  "note": "如每单位体积对应的脉冲数，必须保留其单位。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-114",
  "chapter": "fluid",
  "category": "term",
  "en": "pulse frequency",
  "zh": "脉冲频率",
  "note": "f，单位 Hz，即每秒的脉冲数。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-115",
  "chapter": "fluid",
  "category": "term",
  "en": "actual volumetric flow rate",
  "zh": "工况体积流量",
  "note": "介质在仪表实际压力、温度下的体积流量。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-116",
  "chapter": "fluid",
  "category": "term",
  "en": "standard volumetric flow rate",
  "zh": "标准状态体积流量",
  "note": "换算到明确约定标准压力、温度后的体积流量。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-117",
  "chapter": "fluid",
  "category": "term",
  "en": "pipes in series",
  "zh": "串联管路",
  "note": "无分流的不可压缩稳态管段中流量相等，损失相加。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-term-118",
  "chapter": "fluid",
  "category": "term",
  "en": "pipes in parallel",
  "zh": "并联管路",
  "note": "流量分配到共同节点之间的各支路；按节点能量条件联立。",
  "formula": null,
  "source": "07 测量、标定与系统词汇"
 },
 {
  "id": "flo-concept-014",
  "chapter": "fluid",
  "category": "concept",
  "en": "Mechanical energy loss: Viscosity and turbulent dissipation convert mechanical energy into internal energy. Total energy is conserved even when mechanical energy is lost.",
  "zh": "机械能损失的含义：实际流体的黏性及湍动耗散使机械能转化为内能。沿程阻力沿直管累积；局部阻力常来自流道突变、分离和涡流。总能量仍然守恒。",
  "note": "",
  "formula": null,
  "source": "08 核心概念中英对照：流体阻力"
 },
 {
  "id": "flo-concept-015",
  "chapter": "fluid",
  "category": "concept",
  "en": "Pressure difference versus loss: A pressure difference may reflect elevation and velocity changes as well as friction. It equals the frictional pressure loss only when the other energy terms cancel.",
  "zh": "压力差不一定等于阻力压降：两点压力差还可能用于克服高差或改变流速。只有在无泵、等高、等径且两截面的动能项相同等条件下，压力差才直接等于该段阻力压降。",
  "note": "",
  "formula": null,
  "source": "08 核心概念中英对照：流体阻力"
 },
 {
  "id": "flo-concept-016",
  "chapter": "fluid",
  "category": "concept",
  "en": "Steady flow versus laminar flow: Steadiness concerns time dependence, whereas laminar or turbulent flow concerns the flow structure. A statistically steady turbulent flow is possible.",
  "zh": "稳态与层流属于不同判断：稳态描述固定位置随时间的变化；层流描述流体的运动状态。工程上可把具有稳定统计平均值的湍流按稳态平均流处理，不能据“稳态”判断一定层流。",
  "note": "",
  "formula": null,
  "source": "08 核心概念中英对照：流体阻力"
 },
 {
  "id": "flo-concept-017",
  "chapter": "fluid",
  "category": "concept",
  "en": "Fully developed versus fully rough: Fully developed flow has an axially unchanged velocity profile. Fully rough turbulent flow has a friction factor governed mainly by relative roughness.",
  "zh": "充分发展与完全粗糙不同：充分发展指速度剖面沿轴向不再改变；完全粗糙指湍流摩擦因数对 Re 的影响可忽略，主要受 ε/d 控制。二者不能混为同一流动分区。",
  "note": "",
  "formula": null,
  "source": "08 核心概念中英对照：流体阻力"
 },
 {
  "id": "flo-concept-018",
  "chapter": "fluid",
  "category": "concept",
  "en": "Darcy versus Fanning factors: The Darcy friction factor is four times the Fanning friction factor. A coefficient must be used with the equation and chart that define it.",
  "zh": "两种摩擦因数相差四倍：本资料 λ=64/Re，因此 λ 为 Darcy 因数。Fanning 因数在圆管层流时为 16/Re。查图、代式与题给系数必须先核对同一套定义。",
  "note": "",
  "formula": null,
  "source": "08 核心概念中英对照：流体阻力"
 },
 {
  "id": "flo-concept-019",
  "chapter": "fluid",
  "category": "concept",
  "en": "Roughness and flow regime: Roughness is absent from the classical laminar circular-pipe formula. In turbulent flow, its influence depends on relative roughness and flow conditions.",
  "zh": "粗糙度是否影响阻力取决于流动：理想化充分发展圆管层流的 λ=64/Re，不含粗糙度；湍流则通常需考虑 ε/d。水力光滑是相对于流动条件的描述，不意味着实际管壁绝对没有粗糙。",
  "note": "",
  "formula": null,
  "source": "08 核心概念中英对照：流体阻力"
 },
 {
  "id": "flo-concept-020",
  "chapter": "fluid",
  "category": "concept",
  "en": "Point versus mean velocity: A Pitot tube measures local velocity. The cross-sectional mean velocity requires a velocity profile or a justified conversion; it is half the centerline velocity in fully developed laminar pipe flow.",
  "zh": "点速度与平均速度不同：皮托管直接测探头位置的点速度。计算体积流量需截面速度分布或适用的换算关系；充分发展圆管层流中，中心速度是平均速度的两倍。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照：流量测量"
 },
 {
  "id": "flo-concept-021",
  "chapter": "fluid",
  "category": "concept",
  "en": "Fixed-area differential-pressure measurement: For a fixed geometry, density and discharge coefficient, flow through an orifice or Venturi meter is proportional to the square root of the metering pressure difference.",
  "zh": "固定截面差压测量：孔板与文丘里通过固定节流几何产生与流量有关的压差。在几何、流体密度及系数不变的条件下，流量与计量压差的平方根成正比。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照：流量测量"
 },
 {
  "id": "flo-concept-022",
  "chapter": "fluid",
  "category": "concept",
  "en": "Orifice versus vena contracta: The vena contracta is downstream of a sharp-edged orifice. Its flow area is smaller than the geometric orifice area, and the discharge coefficient accounts for real-flow effects.",
  "zh": "孔口与缩脉不是同一截面：流体离开锐缘孔板后会继续收缩，缩脉位于孔板下游；孔口几何面积不能直接当缩脉面积。实际流出系数对收缩、损失和取压方式进行综合修正。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照：流量测量"
 },
 {
  "id": "flo-concept-023",
  "chapter": "fluid",
  "category": "concept",
  "en": "Pressure recovery versus dissipation: The diffuser converts part of the kinetic energy back into pressure. Pressure recovery is incomplete, and the metering pressure difference is distinct from the permanent pressure loss.",
  "zh": "压力恢复不消除耗散：文丘里扩散段把部分动能转回压力能，所以静压回升。但经过整个装置后仍有永久压损。上游到喉部的计量压差不能直接用作整个仪表的永久压损。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照：流量测量"
 },
 {
  "id": "flo-concept-024",
  "chapter": "fluid",
  "category": "concept",
  "en": "Variable-area operation: As flow increases, the float rises and enlarges the annular flow area. The effective pressure difference across the float is approximately constant for the same fluid and float.",
  "zh": "转子流量计改变的是环隙：普通重力式转子流量计竖直安装、下进上出。流量增大时浮子上升，环隙面积增大并建立新平衡；同一流体与浮子下，浮子处有效压差近似不变，但不等于零。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照：流量测量"
 },
 {
  "id": "flo-concept-025",
  "chapter": "fluid",
  "category": "concept",
  "en": "Calibration conditions matter: Meter readings depend on calibration conditions. Changes in fluid properties or operating pressure and temperature may require correction or recalibration.",
  "zh": "仪表读数依赖标定条件：流出系数和仪表系数必须与几何、取压方式和工作范围一致。转子流量计换用其他液体或气体工况变化时，还要核对密度、黏度、压力、温度及流量基准。",
  "note": "",
  "formula": null,
  "source": "09 核心概念中英对照：流量测量"
 },
 {
  "id": "flo-formula-001",
  "chapter": "fluid",
  "category": "formula",
  "en": "F01 Flow rate and continuity equation",
  "zh": "流量与连续性方程",
  "note": "单进单出稳态质量守恒；不可压缩、无分流时 Q1=Q2。气体密度变化时体积流量未必相等。",
  "formula": {
   "index": 1,
   "plain": "q_m=ρQ=ρu̅A,  ρ_1u̅_1A_1=ρ_2u̅_2A_2"
  },
  "source": "10 基础衡算与能量公式"
 },
 {
  "id": "flo-formula-002",
  "chapter": "fluid",
  "category": "formula",
  "en": "F02 Pipe flow rate and mean velocity",
  "zh": "圆管流量与平均流速",
  "note": "d 为管内径；阻力式中的 ū 一般是截面平均值。",
  "formula": {
   "index": 2,
   "plain": "Q=(πd^2)/(4)u̅,  u̅=(4Q)/(πd^2)"
  },
  "source": "10 基础衡算与能量公式"
 },
 {
  "id": "flo-formula-003",
  "chapter": "fluid",
  "category": "formula",
  "en": "F03 Total energy balance and enthalpy",
  "zh": "总能量衡算与焓",
  "note": "稳态单进单出、截面能量近似取 α=1；热量与传给流体的轴功取输入为正。总能量式不另加“能量消失”项。",
  "formula": {
   "index": 3,
   "plain": "Δh+Δ((u̅^2)/(2))+gΔz=q_in+w_(s,in),  h=U+(p)/(ρ)"
  },
  "source": "10 基础衡算与能量公式"
 },
 {
  "id": "flo-formula-004",
  "chapter": "fluid",
  "category": "formula",
  "en": "F04 Engineering Bernoulli equation (per unit mass)",
  "zh": "工程伯努利方程：单位质量",
  "note": "稳态、不可压缩；各项 J/kg。wp 为泵功，无泵取零。充分发展圆管层流 α=2；湍流常近似 α≈1，课件默认采用该近似。",
  "formula": {
   "index": 4,
   "plain": "(p_1)/(ρ)+α_1(u̅_1^2)/(2)+gz_1+w_p=(p_2)/(ρ)+α_2(u̅_2^2)/(2)+gz_2+w_L"
  },
  "source": "10 基础衡算与能量公式"
 },
 {
  "id": "flo-formula-005",
  "chapter": "fluid",
  "category": "formula",
  "en": "F05 Head form of the Bernoulli equation",
  "zh": "水头形式",
  "note": "各项单位 m；wp=gHp。理想、无泵、无损失时退化为相应的理想伯努利式。",
  "formula": {
   "index": 5,
   "plain": "(p_1)/(ρg)+α_1(u̅_1^2)/(2g)+z_1+H_p=(p_2)/(ρg)+α_2(u̅_2^2)/(2g)+z_2+H_L"
  },
  "source": "10 基础衡算与能量公式"
 },
 {
  "id": "flo-formula-006",
  "chapter": "fluid",
  "category": "formula",
  "en": "F06 Three expressions of the loss",
  "zh": "三种损失表示方法",
  "note": "ΔpL 为 Pa，wL 为 J/kg，HL 为 m。课件 hf 可能对应 wL，不能仅凭字母判断单位。",
  "formula": {
   "index": 6,
   "plain": "Δp_L=ρw_L=ρgH_L,  w_L=gH_L"
  },
  "source": "10 基础衡算与能量公式"
 },
 {
  "id": "flo-formula-007",
  "chapter": "fluid",
  "category": "formula",
  "en": "F07 Pressure difference between two taps and the loss",
  "zh": "两取压点压力差与损失",
  "note": "两截面之间无泵、密度恒定。等高、等径且动能项相同，才有 p1−p2=ΔpL。",
  "formula": {
   "index": 7,
   "plain": "p_1−p_2=Δp_L+ρg(z_2−z_1)+(ρ)/(2)(α_2u̅_2^2−α_1u̅_1^2)"
  },
  "source": "10 基础衡算与能量公式"
 },
 {
  "id": "flo-formula-008",
  "chapter": "fluid",
  "category": "formula",
  "en": "F08 Delivered power and loss power",
  "zh": "输送功率与损失功率",
  "note": "Q 用 m³/s 时功率为 W。ηp 是泵效率；电机输入功率还需考虑传动与电机效率。",
  "formula": {
   "index": 8,
   "plain": "P_(fluid)=ρgQH_p,  P_(shaft)=(ρgQH_p)/(η_p),  P_(loss)=QΔp_L"
  },
  "source": "10 基础衡算与能量公式"
 },
 {
  "id": "flo-formula-009",
  "chapter": "fluid",
  "category": "formula",
  "en": "F09 Reynolds number and viscosity relation",
  "zh": "Reynolds 数与黏度关系",
  "note": "本课件划分：Re≤2000 为层流区，2000—4000 为过渡区，Re≥4000 为湍流区。临界值受扰动等条件影响。",
  "formula": {
   "index": 9,
   "plain": "Re=(ρu̅d)/(μ)=(u̅d)/(ν),  ν=(μ)/(ρ)"
  },
  "source": "11 直管阻力与圆管层流公式"
 },
 {
  "id": "flo-formula-010",
  "chapter": "fluid",
  "category": "formula",
  "en": "F10 Darcy–Weisbach friction loss equation",
  "zh": "Darcy–Weisbach 沿程阻力式",
  "note": "对稳定、充分发展的单相直管流采用适用摩擦因数；λ 的求法随流态变化，不能一律当常数。",
  "formula": {
   "index": 10,
   "plain": "w_(L,s)=λ(L)/(d)(u̅^2)/(2),  Δp_(L,s)=λ(L)/(d)(ρu̅^2)/(2)"
  },
  "source": "11 直管阻力与圆管层流公式"
 },
 {
  "id": "flo-formula-011",
  "chapter": "fluid",
  "category": "formula",
  "en": "F11 Correspondence between Darcy and Fanning definitions",
  "zh": "Darcy 与 Fanning 定义的对应",
  "note": "课件第 24 页虽并称 Fanning / Darcy，所写 λ 实际符合 Darcy 定义；Fanning 式应相应多出系数 4。",
  "formula": {
   "index": 11,
   "plain": "λ=f_D=4f_F=(8τ_w)/(ρu̅^2),  f_F=(2τ_w)/(ρu̅^2)"
  },
  "source": "11 直管阻力与圆管层流公式"
 },
 {
  "id": "flo-formula-012",
  "chapter": "fluid",
  "category": "formula",
  "en": "F12 Wall shear stress",
  "zh": "壁面剪切应力",
  "note": "以水平充分发展直管的力平衡理解；τw 与压降均写大小。垂直管须先排除重力造成的静压变化。",
  "formula": {
   "index": 12,
   "plain": "τ_w=(Δp_(L,s)d)/(4L)=λ(ρu̅^2)/(8)"
  },
  "source": "11 直管阻力与圆管层流公式"
 },
 {
  "id": "flo-formula-013",
  "chapter": "fluid",
  "category": "formula",
  "en": "F13 Laminar velocity profile in a round pipe",
  "zh": "圆管层流速度分布",
  "note": "速度剖面为抛物线；壁面 u(R)=0，中心速度最大。ΔpL,s 为正的阻力压降。",
  "formula": {
   "index": 13,
   "plain": "u(r)=(Δp_(L,s))/(4μL)(R^2−r^2),  u̅=(u_max)/(2),  R=(d)/(2)"
  },
  "source": "11 直管阻力与圆管层流公式"
 },
 {
  "id": "flo-formula-014",
  "chapter": "fluid",
  "category": "formula",
  "en": "F14 Hagen–Poiseuille equation and laminar friction factors",
  "zh": "Hagen–Poiseuille 方程及层流因数",
  "note": "层流固定物性、管径与长度时，压损与 Q 成正比。非圆管不能只换成水力直径就通用 64/Re。",
  "formula": {
   "index": 14,
   "plain": "Δp_(L,s)=(32μLu̅)/(d^2)=(128μLQ)/(πd^4); λ=(64)/(Re),  f_F=(16)/(Re)"
  },
  "source": "11 直管阻力与圆管层流公式"
 },
 {
  "id": "flo-formula-015",
  "chapter": "fluid",
  "category": "formula",
  "en": "F15 Relative roughness and turbulent friction factor dependence",
  "zh": "相对粗糙度与湍流影响因素",
  "note": "分母是管内径 d。查图前必须使 ε 与 d 采用相同长度单位。",
  "formula": {
   "index": 16,
   "plain": "ε_r=(ε)/(d),  λ=φ(Re,(ε)/(d))"
  },
  "source": "12 湍流摩擦因数与 Moody 图"
 },
 {
  "id": "flo-formula-016",
  "chapter": "fluid",
  "category": "formula",
  "en": "F16 Blasius smooth-pipe approximation",
  "zh": "Blasius 光滑圆管近似",
  "note": "用于水力光滑圆管湍流，常取约 4×10³≤Re≤10⁵；不是通用粗糙管公式。",
  "formula": {
   "index": 17,
   "plain": "λ=0.3164Re^(−0.25)"
  },
  "source": "12 湍流摩擦因数与 Moody 图"
 },
 {
  "id": "flo-formula-017",
  "chapter": "fluid",
  "category": "formula",
  "en": "F17 Colebrook–White relation",
  "zh": "Colebrook–White 关系",
  "note": "商用圆管湍流的常用隐式关联；log10 为常用对数。λ 在等式两侧，通常迭代或查 Moody 图。",
  "formula": {
   "index": 18,
   "plain": "(1)/(√(λ))=−2log_10((ε/d)/(3.7)+(2.51)/(Re√(λ)))"
  },
  "source": "12 湍流摩擦因数与 Moody 图"
 },
 {
  "id": "flo-formula-018",
  "chapter": "fluid",
  "category": "formula",
  "en": "F18 Fully rough turbulent limit",
  "zh": "完全粗糙湍流极限",
  "note": "只有当黏性项相对粗糙度项足够小时，λ 才近似与 Re 无关。",
  "formula": {
   "index": 19,
   "plain": "(1)/(√(λ))=−2log_10((ε)/(3.7d))"
  },
  "source": "12 湍流摩擦因数与 Moody 图"
 },
 {
  "id": "flo-formula-019",
  "chapter": "fluid",
  "category": "formula",
  "en": "F19 Euler number and friction factor",
  "zh": "Euler 数与沿程摩擦因数",
  "note": "本定义的分母没有 1/2；若另用 Δp/(ρu²/2)，相应结果为 λL/d。",
  "formula": {
   "index": 20,
   "plain": "Eu=(Δp_(L,s))/(ρu̅^2)=λ(L)/(2d)"
  },
  "source": "12 湍流摩擦因数与 Moody 图"
 },
 {
  "id": "flo-formula-020",
  "chapter": "fluid",
  "category": "formula",
  "en": "F20 Pressure loss versus flow rate in a fixed pipe",
  "zh": "固定管道内压损随流量的变化",
  "note": "依次为经典层流、Blasius 适用范围的光滑湍流、λ 近似不变的阻力平方区；物性、L、d 固定。",
  "formula": {
   "index": 21,
   "plain": "Δp_(L,s)∝Q^n,  n=1, 1.75, 2"
  },
  "source": "12 湍流摩擦因数与 Moody 图"
 },
 {
  "id": "flo-concept-026",
  "chapter": "fluid",
  "category": "concept",
  "en": "Figure 1 is a schematic curve drawn from the classical laminar relation and the Colebrook equation; the transition region is left blank. Chart-reading order: Re → the corresponding ε/d curve → λ. Do not mechanically extrapolate across the transition region.",
  "zh": "图 1 根据经典层流式和 Colebrook 式绘制的示意曲线；过渡区留空。查图顺序：Re → 对应 ε/d 曲线 → λ。不能跨过渡区机械外推。",
  "note": "",
  "formula": null,
  "source": "12 湍流摩擦因数与 Moody 图"
 },
 {
  "id": "flo-formula-021",
  "chapter": "fluid",
  "category": "formula",
  "en": "F21 Hydraulic diameter and common cross sections",
  "zh": "水力直径及常见截面",
  "note": "矩形 a、b 为边长，环隙 Do、Di 为外管内径与内管外径。许多湍流计算可用 dh；非圆管层流另需形状系数。",
  "formula": {
   "index": 22,
   "plain": "d_h=(4A)/(P_w),  d_(h,rect)=(2ab)/(a+b),  d_(h,ann)=D_o−D_i"
  },
  "source": "13 非圆流道与局部阻力公式"
 },
 {
  "id": "flo-formula-022",
  "chapter": "fluid",
  "category": "formula",
  "en": "F22 Local loss coefficient method",
  "zh": "局部阻力系数法",
  "note": "参考流速可能取上游、小管或其他指定截面。ζ 虽为无量纲，仍不能脱离参考流速使用。",
  "formula": {
   "index": 23,
   "plain": "w_(L,loc)=ζ(u̅_ref^2)/(2),  Δp_(L,loc)=ζ(ρu̅_ref^2)/(2)"
  },
  "source": "13 非圆流道与局部阻力公式"
 },
 {
  "id": "flo-formula-023",
  "chapter": "fluid",
  "category": "formula",
  "en": "F23 Converting one local loss to another reference section",
  "zh": "同一局部损失换参考截面",
  "note": "两处密度相同、流量相同；来自 ζa ūa²=ζb ūb²。截面变了，数值系数也会变。",
  "formula": {
   "index": 24,
   "plain": "ζ_b=ζ_a((u̅_a)/(u̅_b))^2=ζ_a((A_b)/(A_a))^2"
  },
  "source": "13 非圆流道与局部阻力公式"
 },
 {
  "id": "flo-formula-024",
  "chapter": "fluid",
  "category": "formula",
  "en": "F24 Equivalent length and local coefficient",
  "zh": "当量长度与局部系数",
  "note": "把局部损失折算到相同 d、相同平均速度的直管；λ 和 ζ 应对应所用工况，Le 不是纯粹几何常数。",
  "formula": {
   "index": 25,
   "plain": "(L_e)/(d)=(ζ)/(λ),  L_e=(ζd)/(λ)"
  },
  "source": "13 非圆流道与局部阻力公式"
 },
 {
  "id": "flo-formula-025",
  "chapter": "fluid",
  "category": "formula",
  "en": "F25 Sudden expansion: Borda–Carnot relation",
  "zh": "突然扩大：Borda–Carnot 关系",
  "note": "A2>A1；ζ1 以上游小管速度为基准。适用常见高 Re 突扩模型，需正确选取充分发展比较截面。",
  "formula": {
   "index": 26,
   "plain": "w_(L,exp)=((u̅_1−u̅_2)^2)/(2),  ζ_1=(1−(A_1)/(A_2))^2"
  },
  "source": "13 非圆流道与局部阻力公式"
 },
 {
  "id": "flo-formula-026",
  "chapter": "fluid",
  "category": "formula",
  "en": "F26 Common contraction model for a sudden contraction",
  "zh": "突然缩小的常见收缩模型",
  "note": "以下游小管速度 ū2 为基准；Cc 是缩脉面积与小管面积之比。Cc 随几何与工况变化，优先用题给系数。",
  "formula": {
   "index": 27,
   "plain": "w_(L,con)=ζ_2(u̅_2^2)/(2),  ζ_2≈((1)/(C_c)−1)^2"
  },
  "source": "13 非圆流道与局部阻力公式"
 },
 {
  "id": "flo-formula-027",
  "chapter": "fluid",
  "category": "formula",
  "en": "F27 Pipe entrance and discharge into a large vessel",
  "zh": "管入口与排入大容器",
  "note": "典型锐缘入口的湍流系数常近似 0.5；圆滑入口更小。出口式按管内 α≈1、大容器内速度可忽略的常用模型。",
  "formula": {
   "index": 28,
   "plain": "w_(L,en)=ζ_en(u̅^2)/(2),  w_(L,exit)≈(u̅^2)/(2)"
  },
  "source": "13 非圆流道与局部阻力公式"
 },
 {
  "id": "flo-formula-028",
  "chapter": "fluid",
  "category": "formula",
  "en": "F28 Total loss for pipe segments of different diameters",
  "zh": "不同管径分段求总损失",
  "note": "每段使用本段流速与摩擦因数。不同管径不能未经换算就把全部 ζ 与 λL/d 合并后乘同一个速度头。",
  "formula": {
   "index": 29,
   "plain": "w_L=∑_iλ_i(L_i)/(d_i)(u̅_i^2)/(2)+∑_jζ_j(u̅_(ref,j)^2)/(2)"
  },
  "source": "14 管路总损失、串并联与反算"
 },
 {
  "id": "flo-formula-029",
  "chapter": "fluid",
  "category": "formula",
  "en": "F29 Combined form for a single diameter",
  "zh": "同一直径下的合并形式",
  "note": "两式为替代方法；已经加入某管件 ζ 后，不能再加入该管件的当量长度而重复计算。",
  "formula": {
   "index": 30,
   "plain": "w_L=(λ(L)/(d)+∑_jζ_j)(u̅^2)/(2); w_L=λ(L+∑_jL_(e,j))/(d)(u̅^2)/(2)"
  },
  "source": "14 管路总损失、串并联与反算"
 },
 {
  "id": "flo-formula-030",
  "chapter": "fluid",
  "category": "formula",
  "en": "F30 Basic relations for series and parallel pipes",
  "zh": "串联与并联的基本关系",
  "note": "第一行为无分流、不可压缩稳态串联。第二行为连接同两节点的无泵并联支路，端部动能按相同节点基准处理；各支路通常不等流量。",
  "formula": {
   "index": 32,
   "plain": "Q_1=Q_2=Q,  H_(L,total)=∑_iH_(L,i); Q_(total)=∑_iQ_i,  H_A−H_B=H_(L,i)"
  },
  "source": "14 管路总损失、串并联与反算"
 },
 {
  "id": "flo-formula-031",
  "chapter": "fluid",
  "category": "formula",
  "en": "F31 Back-calculating the pump head from system requirements",
  "zh": "由系统要求反算泵扬程",
  "note": "把容器自由液面作为截面时，大容器表面速度常可忽略；管出口截面的速度一般不能忽略。",
  "formula": {
   "index": 34,
   "plain": "H_p=(p_2−p_1)/(ρg)+(z_2−z_1)+(α_2u̅_2^2−α_1u̅_1^2)/(2g)+H_L"
  },
  "source": "14 管路总损失、串并联与反算"
 },
 {
  "id": "flo-formula-032",
  "chapter": "fluid",
  "category": "formula",
  "en": "F32 Back-calculating λ and ζ from experimental pressure differences",
  "zh": "由实验压差反算 λ 与 ζ",
  "note": "被测件前后压差若含连接直管损失，须先扣除。高差与速度变化也须先用 F07 或 F44 校正；剩余部分才是局部损失。",
  "formula": {
   "index": 35,
   "plain": "λ=(2dΔp_(L,s))/(ρLu̅^2); ζ=(2)/(u̅_ref^2)(w_(L,meas)−w_(L,straight))"
  },
  "source": "14 管路总损失、串并联与反算"
 },
 {
  "id": "flo-concept-027",
  "chapter": "fluid",
  "category": "concept",
  "en": "Why can increasing the pipe diameter markedly reduce the loss at fixed flow rate? From F02, ū is inversely proportional to d². At fixed Q, L and properties, the laminar pressure loss is inversely proportional to d⁴; if λ stays approximately constant, the straight-pipe pressure loss is about inversely proportional to d⁵. Changing the diameter also changes Re, ε/d and λ, so the result should be recalculated in the end.",
  "zh": "固定流量时，增大管径为何能显著减小损失：由 F02 可知 ū 与 d² 成反比。在固定 Q、L、物性下，层流压损与 d⁴ 成反比；若 λ 近似不变，直管压损约与 d⁵ 成反比。实际改管径还会改变 Re、ε/d 与 λ，最终应重新核算。",
  "note": "",
  "formula": null,
  "source": "14 管路总损失、串并联与反算"
 },
 {
  "id": "flo-formula-033",
  "chapter": "fluid",
  "category": "formula",
  "en": "F33 Static connected fluid and piezometric head",
  "zh": "静止连通流体与测压水头",
  "note": "静水式用于同一种静止、等密度流体。Δpp 表示两取压点的测压管水头差乘 ρg，便于排除高程项。",
  "formula": {
   "index": 37,
   "plain": "(p)/(ρg)+z=constant,  Δp_p=p_1−p_2+ρg(z_1−z_2)"
  },
  "source": "15 差压计与皮托管公式"
 },
 {
  "id": "flo-formula-034",
  "chapter": "fluid",
  "category": "formula",
  "en": "F34 U-tube manometer with a heavy indicating liquid",
  "zh": "重指示液 U 形差压计",
  "note": "ρm>ρ，Rm 为两界面竖直高差的大小；正负方向按静压递推判断。两取压点等高时 Δpp=p1−p2。",
  "formula": {
   "index": 38,
   "plain": "|Δp_p|=(ρ_m−ρ)gR_m"
  },
  "source": "15 差压计与皮托管公式"
 },
 {
  "id": "flo-formula-035",
  "chapter": "fluid",
  "category": "formula",
  "en": "F35 Inverted U-tube for gas–water",
  "zh": "气水倒 U 管",
  "note": "仅在气体密度远小于液体时使用右侧近似。取压点不等高时不能直接把 ρgRm 当两点静压力差。",
  "formula": {
   "index": 39,
   "plain": "|Δp_p|=(ρ−ρ_air)gR_m≈ρgR_m"
  },
  "source": "15 差压计与皮托管公式"
 },
 {
  "id": "flo-formula-036",
  "chapter": "fluid",
  "category": "formula",
  "en": "F36 Relation between stagnation pressure and static pressure",
  "zh": "驻点压与静压的关系",
  "note": "局部等高、不可压缩且流体减速至驻点过程中损失可忽略。这里的 p0 是驻点压，不是孔口压。",
  "formula": {
   "index": 40,
   "plain": "p_0−p_s=(ρu(r)^2)/(2)"
  },
  "source": "15 差压计与皮托管公式"
 },
 {
  "id": "flo-formula-037",
  "chapter": "fluid",
  "category": "formula",
  "en": "F37 Pitot-tube velocity and correction coefficient",
  "zh": "皮托管速度与校正系数",
  "note": "探头应对准流向。后式对应等高取压、重指示液 U 管。Cp 按题给或校准值使用，不能直接代入孔板 Cd。",
  "formula": {
   "index": 41,
   "plain": "u(r)=C_p√((2Δp)/(ρ))=C_p√((2gR_m(ρ_m−ρ))/(ρ))"
  },
  "source": "15 差压计与皮托管公式"
 },
 {
  "id": "flo-formula-038",
  "chapter": "fluid",
  "category": "formula",
  "en": "F38 Flow rate from the velocity profile",
  "zh": "由速度分布计算流量",
  "note": "第二行用于轴对称圆管。单测中心速度时，必须另有适用剖面；只有经典充分发展层流才可直接用 ū=umax/2。",
  "formula": {
   "index": 42,
   "plain": "Q=∫_Au dA,  u̅=(Q)/(A); Q=2π∫_0^Ru(r)r dr"
  },
  "source": "15 差压计与皮托管公式"
 },
 {
  "id": "flo-formula-039",
  "chapter": "fluid",
  "category": "formula",
  "en": "F39 Diameter ratio, area ratio and velocity ratio",
  "zh": "直径比、面积比与速度比",
  "note": "0 表示孔口或喉部，1 表示上游管道。孔板孔口不等于缩脉；实测公式用系数修正收缩效应。",
  "formula": {
   "index": 44,
   "plain": "β=(d_0)/(d_1),  (A_0)/(A_1)=β^2,  u̅_1=β^2u̅_0"
  },
  "source": "16 孔板与文丘里流量公式"
 },
 {
  "id": "flo-formula-040",
  "chapter": "fluid",
  "category": "formula",
  "en": "F40 Differential pressure relation of an ideal contraction",
  "zh": "理想缩流的差压关系",
  "note": "由连续性和理想伯努利推得。分母中的 1−β⁴ 来自速度平方，而不是 1−β²。",
  "formula": {
   "index": 45,
   "plain": "Δp_m=(ρ)/(2)(u̅_0^2−u̅_1^2)=(ρ)/(2)((Q)/(A_0))^2(1−β^4)"
  },
  "source": "16 孔板与文丘里流量公式"
 },
 {
  "id": "flo-formula-041",
  "chapter": "fluid",
  "category": "formula",
  "en": "F41 Discharge-coefficient form retaining the area-ratio correction",
  "zh": "保留面积比修正的流出系数形式",
  "note": "Cd 由仪表几何、Re 和取压方式等确定。孔板和文丘里不能随意共用同一系数；气体压缩明显时需适用的可压缩修正。",
  "formula": {
   "index": 46,
   "plain": "Q=(C_dA_0)/(√(1−β^4))√((2Δp_m)/(ρ)),  q_m=(C_dA_0)/(√(1−β^4))√(2ρΔp_m)"
  },
  "source": "16 孔板与文丘里流量公式"
 },
 {
  "id": "flo-formula-042",
  "chapter": "fluid",
  "category": "formula",
  "en": "F42 Textbook form with the area ratio absorbed into the coefficient",
  "zh": "教材中把面积比合并进系数的形式",
  "note": "先检查题给 C、C0 或 Cv 的定义。若已合并速度接近修正，就不能再除一次 √(1−β⁴)。",
  "formula": {
   "index": 47,
   "plain": "Q=CA_0√((2Δp_m)/(ρ)),  C=(C_d)/(√(1−β^4))"
  },
  "source": "16 孔板与文丘里流量公式"
 },
 {
  "id": "flo-formula-043",
  "chapter": "fluid",
  "category": "formula",
  "en": "F43 Flow rate ratio of a fixed meter",
  "zh": "固定仪表的流量比",
  "note": "要求几何与系数近似不变。相同密度时 Q∝√Δpm；流量变为 2 倍，计量压差变为 4 倍。",
  "formula": {
   "index": 48,
   "plain": "(Q_2)/(Q_1)=√((Δp_(m,2)ρ_1)/(Δp_(m,1)ρ_2))"
  },
  "source": "16 孔板与文丘里流量公式"
 },
 {
  "id": "flo-formula-044",
  "chapter": "fluid",
  "category": "formula",
  "en": "F44 Distinguishing metered pressure difference and permanent pressure loss",
  "zh": "计量压差与永久压损的区分",
  "note": "第一行是水平上游—喉部、α≈1 的损失，必须扣除加速项。第二行要求比较截面等高、同密度、同动能基准且无泵；永久压损用整个装置的损失。",
  "formula": {
   "index": 49,
   "plain": "w_(L,1t)=(p_1−p_t)/(ρ)+(u̅_1^2−u̅_t^2)/(2); Δp_(perm)=ρw_(L,device)  (u̅_up=u̅_(down))"
  },
  "source": "16 孔板与文丘里流量公式"
 },
 {
  "id": "flo-formula-045",
  "chapter": "fluid",
  "category": "formula",
  "en": "F45 Float force balance",
  "zh": "浮子受力平衡",
  "note": "FD 表示流体相对浮子运动所产生的合向上作用力，FB 为浮力，W 为重力。流量增大后的稳态位置仍满足此平衡。",
  "formula": {
   "index": 51,
   "plain": "F_D+F_B=W,  F_D=(ρ_f−ρ)V_fg"
  },
  "source": "17 转子流量计与密度修正公式"
 },
 {
  "id": "flo-formula-046",
  "chapter": "fluid",
  "category": "formula",
  "en": "F46 Equivalent pressure difference at the float",
  "zh": "浮子处的等效差压",
  "note": "同一浮子与同一流体下近似不随浮子高度改变。该简化有效压差不等于整个带接管或阀门仪表的精确总压损。",
  "formula": {
   "index": 52,
   "plain": "Δp_(float)≈((ρ_f−ρ)V_fg)/(A_f)"
  },
  "source": "17 转子流量计与密度修正公式"
 },
 {
  "id": "flo-formula-047",
  "chapter": "fluid",
  "category": "formula",
  "en": "F47 Annulus area and float height",
  "zh": "环隙面积与浮子高度",
  "note": "圆锥管半锥角 θ，以选定参考高度的内径 Db 建模；浮子以最大投影直径 df 近似，实际异形浮子按仪表标定。",
  "formula": {
   "index": 53,
   "plain": "A_gap(h)=A_t(h)−A_f=(π)/(4)[(D_b+2htanθ)^2−d_f^2]"
  },
  "source": "17 转子流量计与密度修正公式"
 },
 {
  "id": "flo-formula-048",
  "chapter": "fluid",
  "category": "formula",
  "en": "F48 Common working relation of the rotameter",
  "zh": "转子流量计的常见工作关系",
  "note": "CR 合并形状、流动与速度修正。相同流体下流量主要通过环隙改变；CR 未必在全范围严格不变，不能断言刻度必为完全线性。",
  "formula": {
   "index": 54,
   "plain": "Q≈C_RA_gap√((2gV_f(ρ_f−ρ))/(A_fρ))"
  },
  "source": "17 转子流量计与密度修正公式"
 },
 {
  "id": "flo-formula-049",
  "chapter": "fluid",
  "category": "formula",
  "en": "F49 Liquid density correction",
  "zh": "液体密度修正",
  "note": "Qread 为标定液体刻度的读数，ρref 为标定液体密度，ρ 为实际液体密度。相同浮子、高度及近似相同流量系数；黏度改变明显时需额外修正或重新标定。",
  "formula": {
   "index": 55,
   "plain": "Q=Q_(read)√((ρ_ref(ρ_f−ρ))/(ρ(ρ_f−ρ_ref)))"
  },
  "source": "17 转子流量计与密度修正公式"
 },
 {
  "id": "flo-formula-050",
  "chapter": "fluid",
  "category": "formula",
  "en": "F50 Gas with density far smaller than the float density",
  "zh": "气体密度远小于浮子密度时",
  "note": "结果为仪表实际工况下的体积流量。若换温压，以绝对压力、绝对温度和适用状态方程求 ρop；这一步不等于换算标准体积流量。",
  "formula": {
   "index": 56,
   "plain": "Q_op≈Q_(read)√((ρ_ref)/(ρ_op))"
  },
  "source": "17 转子流量计与密度修正公式"
 },
 {
  "id": "flo-formula-051",
  "chapter": "fluid",
  "category": "formula",
  "en": "F51 Converting operating flow rate to standard flow rate for gases",
  "zh": "气体工况流量换算为标准流量",
  "note": "相同气体组成与质量流量，P 用绝对压力，T 用 K；理想气体可取 Z=1。先完成仪表读数修正，再做状态换算。",
  "formula": {
   "index": 57,
   "plain": "Q_std=Q_op(P_op)/(P_std)(T_std)/(T_op)(Z_std)/(Z_op)"
  },
  "source": "18 标定、状态换算与单位公式"
 },
 {
  "id": "flo-formula-052",
  "chapter": "fluid",
  "category": "formula",
  "en": "F52 Turbine meter pulse counting",
  "zh": "涡轮流量计脉冲计量",
  "note": "KV 为 pulse/m³ 时第一行 Q 为 m³/s、V 为 m³。若 KV 单位换为 pulse/L，换算到 m³/h 的系数应为 3.6。",
  "formula": {
   "index": 58,
   "plain": "Q=(f)/(K_V),  V=(N)/(K_V); Q(m^3/h)=(3600f)/(K_V)"
  },
  "source": "18 标定、状态换算与单位公式"
 },
 {
  "id": "flo-formula-053",
  "chapter": "fluid",
  "category": "formula",
  "en": "F53 Reference flow rate by volume and weighing methods",
  "zh": "容积法与称重法参考流量",
  "note": "应使用稳定流动期间的净收集量与对应时间；称重法将净质量流量除以实际流体密度。",
  "formula": {
   "index": 60,
   "plain": "Q_ref=(ΔV)/(Δt)=(Δm)/(ρΔt)"
  },
  "source": "18 标定、状态换算与单位公式"
 },
 {
  "id": "flo-formula-054",
  "chapter": "fluid",
  "category": "formula",
  "en": "F54 Common calibration forms of differential pressure meters",
  "zh": "差压仪表的常见标定形式",
  "note": "第二式的 k 是理想过原点、系数和密度固定时的斜率。拟合出现 b 时须检查零点及模型，不能用过原点公式强行消除真实误差。",
  "formula": {
   "index": 61,
   "plain": "Q=a√(Δp_m)+b,  Q^2=kΔp_m; k=(2C_d^2A_0^2)/(ρ(1−β^4))"
  },
  "source": "18 标定、状态换算与单位公式"
 },
 {
  "id": "flo-formula-055",
  "chapter": "fluid",
  "category": "formula",
  "en": "F55 Small relative error for fixed geometry",
  "zh": "固定几何时的微小相对误差",
  "note": "这是微分近似的有符号误差传播；若 Δpm 增加 2% 且其他量不变，Q 约增加 1%。独立标准不确定度合成时应平方和开根号。",
  "formula": {
   "index": 63,
   "plain": "(dQ)/(Q)≈(dC)/(C)+(1)/(2)(d(Δp_m))/(Δp_m)−(1)/(2)(dρ)/(ρ)"
  },
  "source": "18 标定、状态换算与单位公式"
 },
 {
  "id": "flo-formula-056",
  "chapter": "fluid",
  "category": "formula",
  "en": "F56 Unit conversions that must be mastered",
  "zh": "必须熟练的单位换算",
  "note": "mmH₂O 为约定水柱压力单位；若由实际液柱高度计算压力，应使用题给密度与 g。另有 1 cP=1 mPa·s=10⁻³ Pa·s。",
  "formula": {
   "index": 64,
   "plain": "1L/h=(1)/(3.6×10^6)m^3/s,  1m^3/h=(1)/(3600)m^3/s; 1kPa=10^3Pa,  1mmH_2O≈9.80665Pa"
  },
  "source": "18 标定、状态换算与单位公式"
 },
 {
  "id": "flo-term-119",
  "chapter": "fluid",
  "category": "term",
  "en": "Pitot tube",
  "zh": "皮托管",
  "note": "直接测量量与原理：总压与静压之差 → 点速度；流通几何固定。优点与限制：探针本身损失较小；需对准流向；求总流量还需速度剖面。对应公式 F36—F38。",
  "formula": null,
  "source": "19 五类仪表对照与压力恢复"
 },
 {
  "id": "flo-term-120",
  "chapter": "fluid",
  "category": "term",
  "en": "Orifice meter",
  "zh": "孔板",
  "note": "直接测量量与原理：固定孔口、变压差；节流与缩脉共同作用。优点与限制：结构简单，便于安装；永久压损通常较大，取压方式影响系数。对应公式 F39—F44。",
  "formula": null,
  "source": "19 五类仪表对照与压力恢复"
 },
 {
  "id": "flo-term-121",
  "chapter": "fluid",
  "category": "term",
  "en": "Venturi meter",
  "zh": "文丘里",
  "note": "直接测量量与原理：上游—喉部计量压差 → 流量；扩散段恢复静压。优点与限制：永久压损通常较孔板小；体积、加工与布置要求较高。对应公式 F39—F44。",
  "formula": null,
  "source": "19 五类仪表对照与压力恢复"
 },
 {
  "id": "flo-term-122",
  "chapter": "fluid",
  "category": "term",
  "en": "Rotameter",
  "zh": "转子流量计",
  "note": "直接测量量与原理：环隙面积随浮子高度改变；浮子有效差压近似恒定。优点与限制：可直接读刻度；普通重力式竖直安装，下进上出，换介质需核对标定。对应公式 F45—F50。",
  "formula": null,
  "source": "19 五类仪表对照与压力恢复"
 },
 {
  "id": "flo-term-123",
  "chapter": "fluid",
  "category": "term",
  "en": "Turbine meter",
  "zh": "涡轮流量计",
  "note": "直接测量量与原理：叶轮转速或脉冲频率 → 体积流量。优点与限制：能输出瞬时流量与累积体积；依赖校准系数及合适介质和工作范围。对应公式 F52。",
  "formula": null,
  "source": "19 五类仪表对照与压力恢复"
 },
 {
  "id": "flo-concept-028",
  "chapter": "fluid",
  "category": "concept",
  "en": "In the course classification, the Pitot tube, orifice meter and Venturi meter belong to fixed-flow-geometry, variable-pressure-difference measuring methods; the rotameter is a variable-area, approximately constant-pressure-difference method. The turbine meter is a velocity-type instrument supplemented from the experiment.",
  "zh": "两类分类记忆：课件分类中，皮托管、孔板和文丘里归入固定流通几何、变压差的测量方法；转子属于变面积、近似恒差压方法。涡轮是实验补充的速度式仪表。",
  "note": "",
  "formula": null,
  "source": "19 五类仪表对照与压力恢复"
 },
 {
  "id": "flo-concept-029",
  "chapter": "fluid",
  "category": "concept",
  "en": "Orifice meter: fixed area, variable pressure difference, vena contracta. Venturi meter: converging section, throat, diffuser, pressure recovery. Rotameter: variable area, float equilibrium, approximately constant differential pressure.",
  "zh": "英文简答可直接抓住的关键词：孔板：fixed area, variable pressure difference, vena contracta。文丘里：converging section, throat, diffuser, pressure recovery。转子：variable area, float equilibrium, approximately constant differential pressure。",
  "note": "",
  "formula": null,
  "source": "19 五类仪表对照与压力恢复"
 },
 {
  "id": "flo-qa-001",
  "chapter": "fluid",
  "category": "qanda",
  "en": "Straight-pipe pressure loss (pressure loss / friction factor): convert Q to units → calculate ū → take ρ and μ at the actual temperature → calculate Re → select λ → apply F10. In the answer state clearly: the definition of λ; the reason for using 64/Re, a chart or an empirical correlation; and the units of the pressure-loss result.",
  "zh": "题型：直管压损 pressure loss / friction factor。建议的计算顺序：Q 换单位 → 算 ū → 按实际温度取 ρ、μ → 算 Re → 选 λ → 用 F10。作答时必须写清：λ 的定义；采用 64/Re、查图或经验式的理由；压损结果的单位。",
  "note": "",
  "formula": null,
  "source": "20 考试常见计算题的解题顺序"
 },
 {
  "id": "flo-qa-002",
  "chapter": "fluid",
  "category": "qanda",
  "en": "Pipes with valves and diameter changes (local losses / equivalent length): list d, L, Q, ū segment by segment → calculate λ for each segment → calculate each ζ term at the specified velocity → find the total loss. State clearly: the velocity in each different diameter; whether the equivalent-length method and the coefficient method double-count; whether the reference section matches.",
  "zh": "题型：含阀门与变径管 local losses / equivalent length。建议的计算顺序：分段列 d、L、Q、ū → 分别算 λ → 按规定流速计算各 ζ 项 → 求总损失。作答时必须写清：不同管径的速度；当量长度法与系数法是否重复；参考截面是否匹配。",
  "note": "",
  "formula": null,
  "source": "20 考试常见计算题的解题顺序"
 },
 {
  "id": "flo-qa-003",
  "chapter": "fluid",
  "category": "qanda",
  "en": "Transfer between vessels (pump head / power required): choose the two free surfaces or specified sections → write F05 → add friction and local losses → find Hp → find the input power from the efficiency. State clearly: the same pressure basis; whether the kinetic energy at a section can really be neglected; which stage the given efficiency belongs to.",
  "zh": "题型：容器间输送 pump head / power required。建议的计算顺序：选两个自由液面或指定截面 → 列 F05 → 加沿程与局部损失 → 求 Hp → 根据效率求输入功率。作答时必须写清：压强用同一基准；截面动能是否确可忽略；题给效率是哪一环节。",
  "note": "",
  "formula": null,
  "source": "20 考试常见计算题的解题顺序"
 },
 {
  "id": "flo-qa-004",
  "chapter": "fluid",
  "category": "qanda",
  "en": "Differential pressure flow meter (discharge / differential pressure): identify the tap positions → convert the liquid-column reading to Pa → find A0 and β → check the definition of the coefficient → apply F41 or F42. State clearly: d and d0 cannot be interchanged; 1−β⁴ must not be missed or repeated; whether the gas needs a compressibility correction.",
  "zh": "题型：差压流量计 discharge / differential pressure。建议的计算顺序：识别取压位置 → 液柱读数换 Pa → 求 A0、β → 检查系数定义 → 用 F41 或 F42。作答时必须写清：d 与 d0 不能互换；1−β⁴ 不能漏、也不能重复；气体是否需压缩修正。",
  "note": "",
  "formula": null,
  "source": "20 考试常见计算题的解题顺序"
 },
 {
  "id": "flo-qa-005",
  "chapter": "fluid",
  "category": "qanda",
  "en": "Pitot tube flow measurement (Pitot / centerline velocity): convert the pressure difference → use F37 to find the point velocity → obtain ū from the given velocity profile → Q = ūA. State clearly: a single point reading cannot unconditionally be treated as the mean velocity; for laminar flow the centerline and mean velocities differ by a factor of 2.",
  "zh": "题型：皮托管测流量 Pitot / centerline velocity。建议的计算顺序：压差换算 → 用 F37 算点速度 → 由题给剖面求 ū → Q=ūA。作答时必须写清：单个点读数不能无条件视为平均速度；层流中心与平均有 2 倍关系。",
  "note": "",
  "formula": null,
  "source": "20 考试常见计算题的解题顺序"
 },
 {
  "id": "flo-qa-006",
  "chapter": "fluid",
  "category": "qanda",
  "en": "Rotameter reading correction: distinguish the calibration density and the actual density → use F49 or F50 → if needed, convert further to the standard state or mass flow rate. State clearly: the meanings of Qread, Qop and Qstd; the conditions for float density and viscosity corrections.",
  "zh": "题型：转子读数修正 rotameter correction。建议的计算顺序：区分标定和实际密度 → 用 F49 或 F50 → 如需要再换标准状态或质量流量。作答时必须写清：Qread、Qop、Qstd 的含义；浮子密度与黏度修正条件。",
  "note": "",
  "formula": null,
  "source": "20 考试常见计算题的解题顺序"
 },
 {
  "id": "flo-qa-007",
  "chapter": "fluid",
  "category": "qanda",
  "en": "Experimental determination of λ and ζ: correct the reference flow rate → velocity and Re → find the true loss from the elevation difference and velocity change between the taps → subtract the straight-pipe loss → back-calculate the coefficients. State clearly: the total measured loss is not necessarily all the tested component's loss; the Venturi throat metered pressure difference cannot be used directly as the permanent pressure loss.",
  "zh": "题型：实验反算 λ、ζ experimental determination。建议的计算顺序：参考流量修正 → 流速与 Re → 由测压点高差及速度变化求真实损失 → 扣直管损失 → 反算系数。作答时必须写清：测量段总损失不一定全是被测件损失；文丘里喉部计量压差不可直接当永久压损。",
  "note": "",
  "formula": null,
  "source": "20 考试常见计算题的解题顺序"
 },
 {
  "id": "flo-concept-030",
  "chapter": "fluid",
  "category": "concept",
  "en": "Same pipe, same properties, flow rate doubled: the laminar friction pressure loss doubles; in the Blasius range for smooth turbulent flow it increases by about 2^1.75 = 3.36 times; with λ constant it increases by 4 times. First confirm that the flow regime has not crossed into another region.",
  "zh": "同一根管道、相同物性，流量加倍：层流沿程压损变 2 倍；Blasius 范围光滑湍流约变 2^1.75=3.36 倍；λ 不变时变 4 倍。必须先确认流态没有跨区。",
  "note": "",
  "formula": null,
  "source": "20 考试常见计算题的解题顺序"
 },
 {
  "id": "flo-concept-031",
  "chapter": "fluid",
  "category": "concept",
  "en": "Same differential pressure meter, same density, coefficients approximately unchanged: if the metered pressure difference becomes 4 times, the flow rate becomes 2 times, not 4 times.",
  "zh": "同一差压仪表、同一密度、系数近似不变，计量压差变 4 倍：流量变 2 倍，而不是 4 倍。",
  "note": "",
  "formula": null,
  "source": "20 考试常见计算题的解题顺序"
 },
 {
  "id": "flo-concept-032",
  "chapter": "fluid",
  "category": "concept",
  "en": "Equal pressure at two points at the same elevation in the same pipe does not automatically mean \"no flow\". Check the velocity, pump work and other boundary conditions; one isolated pressure condition cannot replace the complete energy balance.",
  "zh": "同一管道等高两点压力相同，并不自动说明“没有流动”。还需检查速度、泵功和其他边界条件；孤立一个压力条件不能替代完整能量衡算。",
  "note": "",
  "formula": null,
  "source": "20 考试常见计算题的解题顺序"
 },
 {
  "id": "flo-pitfall-001",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Writing the hf of the course notes always in m is wrong: check the definition first. If hf = Δp/ρ, the unit is J/kg; only after dividing by g is it in m.",
  "zh": "容易出错的写法：把课件 hf 一律写成 m。正确理解：先看定义。hf 若=Δp/ρ，单位为 J/kg；除以 g 后才是 m。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-002",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Substituting the Fanning factor into the Darcy equation is wrong: first check whether λ=64/Re or fF=16/Re; the two differ by a factor of 4.",
  "zh": "容易出错的写法：用 Fanning 因数代入 Darcy 式。正确理解：先核对 λ=64/Re 还是 fF=16/Re；两者数值相差 4 倍。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-003",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Writing the relative roughness as ε/R is wrong: this material and the Moody chart use ε/d; \"radius\" in the text on page 31 should be understood as diameter.",
  "zh": "容易出错的写法：相对粗糙度写成 ε/R。正确理解：本资料和 Moody 图用 ε/d；课件第 31 页文字 radius 应按 diameter 理解。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-004",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Assuming λ is constant whenever Re > 4000 is wrong: in general turbulent flow λ still depends on Re and ε/d; only the fully rough limit depends approximately on ε/d alone.",
  "zh": "容易出错的写法：Re 大于 4000 就认为 λ 不变。正确理解：一般湍流 λ 仍与 Re 及 ε/d 有关；完全粗糙极限才近似只看 ε/d。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-005",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Translating \"fully developed\" as \"fully rough\" is wrong: fully developed describes the profile; fully rough describes the roughness effect and the friction factor.",
  "zh": "容易出错的写法：把“充分发展”译成“完全粗糙”。正确理解：fully developed 描述剖面；fully rough 描述粗糙影响和摩擦因数。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-006",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Using 64/Re for every non-circular pipe in laminar flow is wrong: the laminar coefficient for non-circular sections also depends on the shape; dh does not make the circular-pipe laminar formula generally valid.",
  "zh": "容易出错的写法：所有非圆管层流都用 64/Re。正确理解：非圆截面的层流系数还与形状有关；dh 并不能使圆管层流公式普遍成立。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-007",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Assuming a local loss is always smaller than the friction loss is wrong: \"minor loss\" is a category name; the local loss of a throttle valve or a strong diameter change may dominate.",
  "zh": "容易出错的写法：局部损失一定比沿程损失小。正确理解：minor loss 是分类名；节流阀或强变径的局部损失可能占主要部分。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-008",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Adding ζ values and multiplying by an arbitrary velocity head is wrong: all ζ must first be converted to the same reference velocity before combining.",
  "zh": "容易出错的写法：ζ 相加后直接乘任意一个速度头。正确理解：只有所有 ζ 都换到同一参考流速后才能这样合并。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-009",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Treating the whole pressure difference at the taps as the fitting loss is wrong: first correct the elevation difference and the velocity change, and subtract the straight-pipe loss in the measuring section that does not belong to the tested component.",
  "zh": "容易出错的写法：取压点压差全部当作管件损失。正确理解：先校正高差、速度变化，扣除测量段中不属于被测件的直管损失。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-010",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Treating the orifice as the vena contracta, or β as the area ratio, is wrong: the orifice is a geometric section and the vena contracta lies downstream; β=d0/d1 and the area ratio is β².",
  "zh": "容易出错的写法：孔口就是缩脉，β 是面积比。正确理解：孔口是几何截面，缩脉在下游；β=d0/d1，面积比为 β²。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-011",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Dividing again by √(1−β⁴) when C already contains the area correction is wrong: choose F41 or F42 according to the definition of the given coefficient; repeating the correction systematically overestimates the flow rate.",
  "zh": "容易出错的写法：C 已含面积修正却再除 √(1−β⁴)。正确理解：按题给系数的具体定义选 F41 或 F42。重复修正会系统性高估流量。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-012",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Concluding that the loss is large because the Venturi pressure difference is large is wrong: a large part of the upstream-to-throat pressure difference accelerates the fluid; the permanent loss must be compared between comparable upstream and downstream sections.",
  "zh": "容易出错的写法：文丘里压差大，就认为损失也大。正确理解：上游到喉部压差很大一部分用于加速；永久损失应比较可比的上、下游截面。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-013",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Multiplying the Pitot centerline reading directly by the full cross-sectional area is wrong: that is a point velocity; first find the mean velocity from the velocity profile or other evidence.",
  "zh": "容易出错的写法：皮托管中心读数直接乘全截面积。正确理解：那是点速度；应先用速度剖面或其他依据求平均速度。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-014",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Translating \"rotameter\" as \"turbine meter\" is wrong: the former is a float variable-area instrument; the latter relies on an impeller and pulse counting.",
  "zh": "容易出错的写法：Rotameter 译成 turbine meter。正确理解：前者是浮子变面积仪表；后者依靠叶轮与脉冲计量。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-015",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Assuming the higher the float, the larger the float pressure difference is wrong: in the ordinary ideal model the effective pressure difference at the float is approximately constant; what mainly changes is the annulus area.",
  "zh": "容易出错的写法：转子浮子越高，浮子差压必越大。正确理解：普通理想模型中浮子有效差压近似恒定，主要改变的是环隙面积。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-pitfall-016",
  "chapter": "fluid",
  "category": "pitfall",
  "en": "Substituting gauge pressure and degrees Celsius into the gas density calculation is wrong: the equation of state requires absolute pressure and K; the operating volume and the standard volume are two different bases.",
  "zh": "容易出错的写法：气体密度计算代入表压和摄氏度。正确理解：状态方程需要绝对压力与 K；工况体积和标准体积是两个不同基准。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 },
 {
  "id": "flo-concept-033",
  "chapter": "fluid",
  "category": "concept",
  "en": "Before-marking self-check: units consistent, velocity section clearly identified, coefficient definitions consistent, losses not double-counted, the result is a point velocity or a flow rate, and the state at which the gas volume is given.",
  "zh": "阅卷前自查：单位是否统一、速度截面是否明确、系数定义是否一致、损失是否重复、结果是点速度还是流量、气体体积处于哪个状态。",
  "note": "",
  "formula": null,
  "source": "21 高频易错点与正确表述"
 }
];
})();
