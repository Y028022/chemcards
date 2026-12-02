// 【化工英语复习卡】drying 章卡片数据 — 自动生成文件
// 本文件由 tools/merge_cards.py 从 data/cards-drying-*.json 与公式库合并生成。
// 日常改卡请直接编辑本文件数组(模板见 data/_template-chapter.js 头部注释), 或用 data/cards-drying-*.json 重跑合并。
// 公式卡的 formula.index 指向 data/formulas-drying.js 中的公式编号, 不在此处存公式本体。
(function () {
  window.CHEMCARDS_CARDS = window.CHEMCARDS_CARDS || {};
  window.CHEMCARDS_CARDS["drying"] = [
 {
  "id": "dry-concept-001",
  "chapter": "drying",
  "category": "concept",
  "en": "Review priority: first, humidity ratio H, relative humidity φ, enthalpy I, humid volume vH, dry- and wet-bulb temperatures, dew point and the humidity chart; second, wet/dry basis conversion, evaporated water W, dry-air flow L, and heat balances over the preheater and dryer; third, equilibrium moisture Xe, critical moisture Xc, constant-rate / falling-rate mechanisms and piecewise time integration; for equipment, recognize tray, flash, fluidized-bed and spray dryers.",
  "zh": "按课件小结确定优先级：第一层：H、φ、I、vH、干湿球温度、露点与湿度图。第二层：湿基／干基换算、蒸发水量 W、绝干空气用量 L、预热器与干燥器热衡算。第三层：Xe、Xc、恒速／降速机理与分段时间积分。设备部分重点辨认厢式、气流、流化床与喷雾干燥器。",
  "note": "",
  "formula": null,
  "source": "干燥部分"
 },
 {
  "id": "dry-concept-002",
  "chapter": "drying",
  "category": "concept",
  "en": "Establish two bone-dry bases first. On the air side, take bone-dry air as the basis: H in kg water vapor per kg bone-dry air and I in kJ per kg bone-dry air. On the material side, take bone-dry solid as the basis: X in kg water per kg bone-dry solid. L is the dry-air flow rate and Gs the bone-dry-solid flow rate; batch-time problems use Ms for the mass of bone-dry solid.",
  "zh": "先建立两个绝干基准：空气一侧：以绝干空气为基准，H 为 kg 水蒸气/kg 绝干空气，I 为 kJ/kg 绝干空气。物料一侧：以绝干固体为基准，X 为 kg 水/kg 绝干固体。L 是绝干空气流量，Gs 是绝干料流量；批次时间题另用 Ms 表示绝干料质量。",
  "note": "",
  "formula": null,
  "source": "干燥部分"
 },
 {
  "id": "dry-concept-003",
  "chapter": "drying",
  "category": "concept",
  "en": "The course notes use cg=1.01, cv=1.88 and cw=4.187, with r0=2490 (kJ/kg) in the air-enthalpy equation. This material states these in-class constants while retaining the symbolic form of r0. Note that r0=2490 is not the exact latent heat of vaporization at 0 °C; see page 24 for property checks and usage notes.",
  "zh": "公式常数与课件简化的处理：课件采用 cg=1.01、cv=1.88、cw=4.187，并在空气焓式中采用 r0=2490（kJ/kg）。本资料标明这套课内常数，同时保留 r0 的符号形式。r0=2490 不是 0 ℃ 精确汽化潜热；物性核对与使用说明见第 24 页。",
  "note": "",
  "formula": null,
  "source": "干燥部分"
 },
 {
  "id": "dry-concept-004",
  "chapter": "drying",
  "category": "concept",
  "en": "When the wet material enters and leaves with different moisture contents, calculate its enthalpy separately at each side; \"adiabatic\" alone cannot give constant air enthalpy. Unknown equilibrium moisture must not automatically be set to Xe=0. Supplementary derivations and the course notes' simplifications are indicated separately.",
  "zh": "湿物料进出口含水量不同时，分别计算其焓；“绝热”不能单独推出空气等焓。未知平衡水分也不能自动令 Xe=0。补充推导与原课件近似会分别注明。",
  "note": "",
  "formula": null,
  "source": "干燥部分"
 },
 {
  "id": "dry-term-001",
  "chapter": "drying",
  "category": "term",
  "en": "humidity ratios: H, Hs",
  "zh": "湿度、饱和湿度",
  "note": "kg 水蒸气/kg 绝干空气",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-002",
  "chapter": "drying",
  "category": "term",
  "en": "relative humidity, water-vapor partial pressure, saturation pressure, total pressure: φ, pv, ps, P",
  "zh": "相对湿度、水蒸气分压、饱和压、总压",
  "note": "φ 用 0—1；所有压力采用同一单位",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-003",
  "chapter": "drying",
  "category": "term",
  "en": "dry-bulb, wet-bulb, dew-point and adiabatic saturation temperatures: t, tw, td, tas",
  "zh": "干球、湿球、露点、绝热饱和温度",
  "note": "℃；气体状态方程用 T=t+273.15 K",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-004",
  "chapter": "drying",
  "category": "term",
  "en": "humid specific volume, humid-air density: vH, ρha",
  "zh": "湿比容、湿空气密度",
  "note": "m³/kg 绝干空气；kg 湿空气/m³",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-005",
  "chapter": "drying",
  "category": "term",
  "en": "air enthalpy, dry-air / vapor / humid-air heat capacities: I, cg, cv, cH",
  "zh": "空气焓、干空气／蒸气／湿空气热容",
  "note": "I：kJ/kg 绝干空气；热容须注明各自基准",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-006",
  "chapter": "drying",
  "category": "term",
  "en": "air-enthalpy constant, latent heat of vaporization at temperature θ, specific heat capacity of water: r0, rθ, cw",
  "zh": "焓关联常数、同温汽化潜热、水的比热容",
  "note": "kJ/kg，kJ/kg，kJ/(kg·K)",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-007",
  "chapter": "drying",
  "category": "term",
  "en": "wet / dry basis moisture contents: w, X",
  "zh": "湿基、干基含水量",
  "note": "w 为湿料质量分数；X 以绝干固体为分母",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-008",
  "chapter": "drying",
  "category": "term",
  "en": "equilibrium / critical moisture contents: Xe, Xc",
  "zh": "平衡、临界含水量",
  "note": "课件平衡水分写 X*；二者物理意义不同",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-009",
  "chapter": "drying",
  "category": "term",
  "en": "material temperature, solid / moist-material heat capacities, moist-material enthalpy: θ, cs, cm, Is",
  "zh": "物料温度、固体／湿料热容、湿料焓",
  "note": "Is：kJ/kg 绝干料；课件记 I′",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-010",
  "chapter": "drying",
  "category": "term",
  "en": "wet-material, product and bone-dry-solid mass flow rates: G1, G2, Gs",
  "zh": "湿料、产品、绝干料质量流量",
  "note": "kg/s；G2 通常仍含水分",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-011",
  "chapter": "drying",
  "category": "term",
  "en": "total dry-air, fresh-air and recirculated-air flow rates on the dry basis: L, L0, Lr",
  "zh": "总绝干空气、新风、循环气干基流量",
  "note": "kg 绝干空气/s；循环风量不等于新风量",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-012",
  "chapter": "drying",
  "category": "term",
  "en": "evaporated-water flow rate, batch mass of bone-dry solid, mass of evaporated water: W, Ms, Δmw",
  "zh": "蒸发水流量、批次绝干料质量、蒸发水质量",
  "note": "kg/s，kg，kg；流量与批量不能混用",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-013",
  "chapter": "drying",
  "category": "term",
  "en": "preheating, supplementary-heat, heat-loss and total input heat flow rates: QP, QD, QL, Q",
  "zh": "预热、补热、散热、总输入热流率",
  "note": "kW；若流量用 kg/h，结果常为 kJ/h",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-014",
  "chapter": "drying",
  "category": "term",
  "en": "specific heat consumption, thermal efficiency, specific dry-air consumption: q, η, l",
  "zh": "单位耗热、热效率、单位干空气消耗",
  "note": "kJ/kg 水，无量纲，kg 绝干空气/kg 水",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-015",
  "chapter": "drying",
  "category": "term",
  "en": "drying rate, constant drying rate, effective area, time: U, Uc, S, τ",
  "zh": "干燥速率、恒速速率、有效面积、时间",
  "note": "kg/(m²·s)，m²，s；小时制须整套统一",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-016",
  "chapter": "drying",
  "category": "term",
  "en": "heat-transfer coefficient, humidity-difference mass-transfer coefficient, gas thermal conductivity, particle diameter: α, kH, kg, dp",
  "zh": "传热、湿度差传质系数、气体导热率、粒径",
  "note": "α 与 r 同用 kJ 或 J；kg 这里不是质量单位",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-017",
  "chapter": "drying",
  "category": "term",
  "en": "fresh air, after preheating / dryer inlet, dryer outlet: 0, 1, 2",
  "zh": "新鲜空气、预热后／干燥器入口、出口",
  "note": "H0=H1 仅在预热器不增减水分时成立",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-018",
  "chapter": "drying",
  "category": "term",
  "en": "recirculated-dry-air ratio, mixing point, integration limits: r, m, a, b",
  "zh": "循环干空气比例、混合点、积分起止点",
  "note": "r=Lr/L；积分时 Xa>Xb，且不能低于平衡要求",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-concept-005",
  "chapter": "drying",
  "category": "concept",
  "en": "Sign convention for heat: QP and QD are input to the system; QL is lost to the surroundings. The flow through the equipment may be co-current or counter-current, but subscripts 1 and 2 of the material always denote its inlet and outlet, and cannot be assigned from left/right positions on a diagram.",
  "zh": "热量正号：QP、QD 为向系统输入，QL 为向环境散出。设备流向可能并流或逆流，物料的 1、2 始终按其入口、出口定义，不能仅凭图上左右位置套下标。",
  "note": "",
  "formula": null,
  "source": "02 统一符号、单位与流股编号"
 },
 {
  "id": "dry-term-019",
  "chapter": "drying",
  "category": "term",
  "en": "drying",
  "zh": "干燥",
  "note": "使物料中的湿分汽化，并由气流等带走的分离过程。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-020",
  "chapter": "drying",
  "category": "term",
  "en": "moisture",
  "zh": "湿分",
  "note": "待除去的液体组分，本资料主要讨论水。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-021",
  "chapter": "drying",
  "category": "term",
  "en": "wet material / wet solid",
  "zh": "湿物料",
  "note": "含有绝干固体和水分的物料。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-022",
  "chapter": "drying",
  "category": "term",
  "en": "bone-dry solid",
  "zh": "绝干物料",
  "note": "作为干基含水量和物料衡算基准的不含水固体。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-023",
  "chapter": "drying",
  "category": "term",
  "en": "drying medium",
  "zh": "干燥介质",
  "note": "向物料供热或带走水蒸气的介质，常为热空气。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-024",
  "chapter": "drying",
  "category": "term",
  "en": "dewatering",
  "zh": "脱水",
  "note": "除水的广义过程；机械脱水与热干燥的机理不同。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-025",
  "chapter": "drying",
  "category": "term",
  "en": "mechanical dewatering",
  "zh": "机械脱水",
  "note": "通过过滤、离心等先除去易分离液体。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-026",
  "chapter": "drying",
  "category": "term",
  "en": "dehumidification",
  "zh": "除湿",
  "note": "降低气体中水蒸气含量；不能与固体干燥完全混用。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-027",
  "chapter": "drying",
  "category": "term",
  "en": "vaporization / evaporation",
  "zh": "汽化／蒸发",
  "note": "液态水变为水蒸气；普通湿表面干燥不是固体升华。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-028",
  "chapter": "drying",
  "category": "term",
  "en": "sensible heat",
  "zh": "显热",
  "note": "与温度变化有关的热量。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-029",
  "chapter": "drying",
  "category": "term",
  "en": "latent heat of vaporization",
  "zh": "汽化潜热",
  "note": "同温度下液体汽化所需的焓差，随温度变化。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-030",
  "chapter": "drying",
  "category": "term",
  "en": "convective drying",
  "zh": "对流干燥",
  "note": "热气体接触物料，提供热量并带走湿分。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-031",
  "chapter": "drying",
  "category": "term",
  "en": "conductive / contact drying",
  "zh": "传导干燥",
  "note": "热量主要经受热壁面传给物料。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-032",
  "chapter": "drying",
  "category": "term",
  "en": "radiation drying",
  "zh": "辐射干燥",
  "note": "主要通过热辐射向物料供热。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-033",
  "chapter": "drying",
  "category": "term",
  "en": "dielectric drying",
  "zh": "介电干燥",
  "note": "通过交变电场使物料内部发热。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-034",
  "chapter": "drying",
  "category": "term",
  "en": "batch drying",
  "zh": "间歇干燥",
  "note": "一批物料装入后，经历一定时间再卸出。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-035",
  "chapter": "drying",
  "category": "term",
  "en": "continuous drying",
  "zh": "连续干燥",
  "note": "持续加入湿物料，并连续排出干燥产品。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-036",
  "chapter": "drying",
  "category": "term",
  "en": "atmospheric-pressure drying",
  "zh": "常压干燥",
  "note": "在接近大气压力下操作。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-037",
  "chapter": "drying",
  "category": "term",
  "en": "vacuum drying",
  "zh": "真空干燥",
  "note": "在减压条件下操作，可降低水分汽化温度。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-038",
  "chapter": "drying",
  "category": "term",
  "en": "heat-sensitive material",
  "zh": "热敏性物料",
  "note": "高温或长时间受热会降低质量的物料。",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-concept-006",
  "chapter": "drying",
  "category": "concept",
  "en": "First identify the mass basis, state conditions and process type, then select the appropriate equation. The same English term may have slightly different Chinese translations in different textbooks.",
  "zh": "先辨明质量基准、状态条件和过程类型，再选择相应公式；同一个英文词在不同教材中的中文译名可能略有差别。",
  "note": "",
  "formula": null,
  "source": "03 干燥基础与操作词汇"
 },
 {
  "id": "dry-term-039",
  "chapter": "drying",
  "category": "term",
  "en": "humid / moist air",
  "zh": "湿空气",
  "note": "绝干空气与水蒸气组成的混合物。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-040",
  "chapter": "drying",
  "category": "term",
  "en": "dry / vapor-free air",
  "zh": "绝干空气",
  "note": "湿空气中扣除水蒸气后的气体部分。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-041",
  "chapter": "drying",
  "category": "term",
  "en": "humidity ratio / absolute humidity",
  "zh": "湿度／含湿量",
  "note": "H，kg 水蒸气/kg 绝干空气；本课不是以体积为基准。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-042",
  "chapter": "drying",
  "category": "term",
  "en": "relative humidity",
  "zh": "相对湿度",
  "note": "φ=pv/ps(t)；用小数代公式，百分数须除以 100。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-043",
  "chapter": "drying",
  "category": "term",
  "en": "water-vapor partial pressure",
  "zh": "水蒸气分压",
  "note": "pv，混合气中水蒸气所占的分压力。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-044",
  "chapter": "drying",
  "category": "term",
  "en": "saturation vapor pressure",
  "zh": "饱和蒸气压",
  "note": "ps(t)，给定温度下纯水的饱和蒸气压。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-045",
  "chapter": "drying",
  "category": "term",
  "en": "saturation humidity ratio",
  "zh": "饱和湿度",
  "note": "Hs，给定温度和总压下达到饱和的干空气基湿度。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-046",
  "chapter": "drying",
  "category": "term",
  "en": "percentage / degree of saturation",
  "zh": "饱和度",
  "note": "H/Hs，与相对湿度不是严格相同的量。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-047",
  "chapter": "drying",
  "category": "term",
  "en": "water-vapor mass fraction",
  "zh": "水蒸气质量分数",
  "note": "以湿空气总质量为分母，为 H/(1+H)。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-048",
  "chapter": "drying",
  "category": "term",
  "en": "humid specific volume",
  "zh": "湿比容",
  "note": "vH，湿空气体积/绝干空气质量，不是体积/湿空气总质量。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-049",
  "chapter": "drying",
  "category": "term",
  "en": "humid heat",
  "zh": "湿比热",
  "note": "cH，1 kg 绝干空气及所含水蒸气的热容。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-050",
  "chapter": "drying",
  "category": "term",
  "en": "moist-air enthalpy",
  "zh": "湿空气焓",
  "note": "I，以 1 kg 绝干空气为基准，包含伴随水蒸气的焓。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-051",
  "chapter": "drying",
  "category": "term",
  "en": "dry-bulb temperature",
  "zh": "干球温度",
  "note": "t，普通温度计测得的气体温度。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-052",
  "chapter": "drying",
  "category": "term",
  "en": "wet-bulb temperature",
  "zh": "湿球温度",
  "note": "tw，湿纱布表面蒸发与换热达到稳态后的温度。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-053",
  "chapter": "drying",
  "category": "term",
  "en": "dew-point temperature",
  "zh": "露点",
  "note": "td，定压且水蒸气含量不变冷却至开始结露的温度。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-054",
  "chapter": "drying",
  "category": "term",
  "en": "adiabatic saturation temperature",
  "zh": "绝热饱和温度",
  "note": "tas，气体经绝热接触足量水并达饱和时的温度。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-055",
  "chapter": "drying",
  "category": "term",
  "en": "dry- and wet-bulb psychrometer",
  "zh": "干湿球温度计",
  "note": "用干、湿球读数推求空气湿度的仪器。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-056",
  "chapter": "drying",
  "category": "term",
  "en": "Lewis relation",
  "zh": "Lewis 关系",
  "note": "空气—水体系中联系传热、传质系数的近似关系。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-057",
  "chapter": "drying",
  "category": "term",
  "en": "unsaturated air",
  "zh": "未饱和空气",
  "note": "常见条件下 φ<1，仍具有进一步吸收水蒸气的能力。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-058",
  "chapter": "drying",
  "category": "term",
  "en": "saturated air",
  "zh": "饱和空气",
  "note": "与同温纯水达到平衡，φ=1；与湿度数值大并非同义。",
  "formula": null,
  "source": "04 湿空气性质与温度词汇"
 },
 {
  "id": "dry-term-059",
  "chapter": "drying",
  "category": "term",
  "en": "psychrometric / humidity chart",
  "zh": "湿度图",
  "note": "在指定总压下关联湿空气多个状态参数的图。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-060",
  "chapter": "drying",
  "category": "term",
  "en": "temperature–humidity chart",
  "zh": "温度—湿度图",
  "note": "常记 t–H 图；先核对坐标与总压，再找状态点。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-061",
  "chapter": "drying",
  "category": "term",
  "en": "humidity–enthalpy / Mollier chart",
  "zh": "湿度—焓图",
  "note": "常记 H–I 图；原图可能采用斜交坐标。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-062",
  "chapter": "drying",
  "category": "term",
  "en": "isotherm / constant-temperature line",
  "zh": "等温线",
  "note": "同一干球温度的状态轨迹。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-063",
  "chapter": "drying",
  "category": "term",
  "en": "constant-humidity-ratio line",
  "zh": "等湿线",
  "note": "H 恒定；单纯显热加热或未结露冷却时沿此线变化。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-064",
  "chapter": "drying",
  "category": "term",
  "en": "isenthalpic / constant-enthalpy line",
  "zh": "等焓线",
  "note": "I 恒定；不等于任何绝热过程都必然沿此线。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-065",
  "chapter": "drying",
  "category": "term",
  "en": "constant-relative-humidity line",
  "zh": "等相对湿度线",
  "note": "φ 恒定的状态轨迹，一般不是等 H 线。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-066",
  "chapter": "drying",
  "category": "term",
  "en": "saturation curve",
  "zh": "饱和曲线",
  "note": "φ=1 的边界；露点和饱和状态常由此定位。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-067",
  "chapter": "drying",
  "category": "term",
  "en": "sensible heating",
  "zh": "显热加热",
  "note": "不加水且无泄漏时，H 不变而 t、I 增加。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-068",
  "chapter": "drying",
  "category": "term",
  "en": "sensible cooling",
  "zh": "显热冷却",
  "note": "未到露点前 H 不变，温度和焓降低。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-069",
  "chapter": "drying",
  "category": "term",
  "en": "cooling and dehumidification",
  "zh": "冷却除湿",
  "note": "降温至露点以下并排出冷凝水，H 随之降低。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-070",
  "chapter": "drying",
  "category": "term",
  "en": "adiabatic humidification / cooling",
  "zh": "绝热增湿冷却",
  "note": "水分蒸发使空气增湿，同时消耗空气显热。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-071",
  "chapter": "drying",
  "category": "term",
  "en": "mixing of air streams",
  "zh": "空气混合",
  "note": "按绝干空气质量流量对 H、I 进行加权衡算。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-072",
  "chapter": "drying",
  "category": "term",
  "en": "recirculated exhaust air",
  "zh": "循环废气",
  "note": "回用于系统的部分出口空气。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-073",
  "chapter": "drying",
  "category": "term",
  "en": "fresh / make-up air",
  "zh": "新鲜空气",
  "note": "从系统外引入的空气；应与干燥器总循环风量区分。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-074",
  "chapter": "drying",
  "category": "term",
  "en": "exhaust / discharge air",
  "zh": "排出废气",
  "note": "离开系统、携出净蒸发水分的空气。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-075",
  "chapter": "drying",
  "category": "term",
  "en": "intermediate reheating",
  "zh": "中间再热",
  "note": "多级干燥之间对空气再加热。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-076",
  "chapter": "drying",
  "category": "term",
  "en": "multistage drying",
  "zh": "多级干燥",
  "note": "将干燥与补热分段组织，以调节驱动力和温度。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-077",
  "chapter": "drying",
  "category": "term",
  "en": "supplementary heating",
  "zh": "补充加热",
  "note": "向干燥器直接补入热量 QD。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-078",
  "chapter": "drying",
  "category": "term",
  "en": "heat loss",
  "zh": "热损失",
  "note": "由设备向环境散失的热量 QL。",
  "formula": null,
  "source": "05 湿度图与空气过程词汇"
 },
 {
  "id": "dry-term-079",
  "chapter": "drying",
  "category": "term",
  "en": "wet-basis moisture content",
  "zh": "湿基含水量",
  "note": "w，水分质量/湿物料总质量；0≤w<1。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-080",
  "chapter": "drying",
  "category": "term",
  "en": "dry-basis moisture content",
  "zh": "干基含水量",
  "note": "X，水分质量/绝干物料质量；可以大于 1。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-081",
  "chapter": "drying",
  "category": "term",
  "en": "equilibrium moisture content",
  "zh": "平衡水分",
  "note": "Xe 或课件 X*，与指定环境达到平衡时的含水量。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-082",
  "chapter": "drying",
  "category": "term",
  "en": "free moisture",
  "zh": "自由水分",
  "note": "X−Xe，在该给定条件下能够继续除去的水分。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-083",
  "chapter": "drying",
  "category": "term",
  "en": "bound moisture",
  "zh": "结合水分",
  "note": "其平衡蒸气压低于同温纯水饱和蒸气压的水分。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-084",
  "chapter": "drying",
  "category": "term",
  "en": "unbound moisture",
  "zh": "非结合水分",
  "note": "其平衡蒸气压等于同温纯水饱和蒸气压的水分。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-085",
  "chapter": "drying",
  "category": "term",
  "en": "critical moisture content",
  "zh": "临界含水量",
  "note": "Xc，恒速阶段转入降速阶段时的含水量。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-086",
  "chapter": "drying",
  "category": "term",
  "en": "moisture equilibrium curve",
  "zh": "水分平衡曲线",
  "note": "给定温度下，物料 Xe 与空气相对湿度的关系。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-087",
  "chapter": "drying",
  "category": "term",
  "en": "sorption isotherm",
  "zh": "吸附等温线",
  "note": "定温下平衡水分与相对湿度或水活度的关系。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-088",
  "chapter": "drying",
  "category": "term",
  "en": "adsorption",
  "zh": "吸附",
  "note": "水分在物料表面或孔壁富集；应与体相吸收 absorption 区分。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-089",
  "chapter": "drying",
  "category": "term",
  "en": "desorption hysteresis",
  "zh": "解吸滞后",
  "note": "干燥和吸湿路径的平衡含水量可能不同。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-090",
  "chapter": "drying",
  "category": "term",
  "en": "porous solid",
  "zh": "多孔性物料",
  "note": "内部具有孔隙网络，水分可经毛细等方式迁移。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-091",
  "chapter": "drying",
  "category": "term",
  "en": "nonporous solid",
  "zh": "非多孔性物料",
  "note": "内部水分迁移常需考虑扩散等机制。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-092",
  "chapter": "drying",
  "category": "term",
  "en": "capillary action",
  "zh": "毛细作用",
  "note": "液体在孔隙网络中受毛细压力等驱动而移动。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-093",
  "chapter": "drying",
  "category": "term",
  "en": "liquid diffusion",
  "zh": "液体扩散",
  "note": "水分因内部含水量或化学势差异而迁移。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-094",
  "chapter": "drying",
  "category": "term",
  "en": "internal moisture migration",
  "zh": "内部水分迁移",
  "note": "内部水分向表面或汽化界面输送。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-095",
  "chapter": "drying",
  "category": "term",
  "en": "external mass transfer",
  "zh": "外部传质",
  "note": "水蒸气由物料表面穿过气膜进入气流主体。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-096",
  "chapter": "drying",
  "category": "term",
  "en": "effective diffusivity",
  "zh": "有效扩散系数",
  "note": "用于概括多孔结构和迁移机制的等效参数。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-097",
  "chapter": "drying",
  "category": "term",
  "en": "heat capacity of moist solid",
  "zh": "湿物料热容",
  "note": "常以 1 kg 绝干料及其所含水分为基准。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-098",
  "chapter": "drying",
  "category": "term",
  "en": "water activity",
  "zh": "水活度",
  "note": "aw=peq/ps；用于理解结合水分与平衡，属理解性补充。",
  "formula": null,
  "source": "06 物料水分与迁移词汇"
 },
 {
  "id": "dry-term-099",
  "chapter": "drying",
  "category": "term",
  "en": "moisture evaporation rate",
  "zh": "水分蒸发量",
  "note": "W，连续系统中单位时间蒸发的水量。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-100",
  "chapter": "drying",
  "category": "term",
  "en": "dry-air flow requirement",
  "zh": "绝干空气用量",
  "note": "L，以绝干空气质量计，通常不等于湿空气总流量。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-101",
  "chapter": "drying",
  "category": "term",
  "en": "bone-dry-solid flow rate",
  "zh": "绝干料流量",
  "note": "Gs，无固体损失时保持不变。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-102",
  "chapter": "drying",
  "category": "term",
  "en": "dried-product flow rate",
  "zh": "干燥产品流量",
  "note": "G2，包含产品仍保留的水分。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-103",
  "chapter": "drying",
  "category": "term",
  "en": "specific dry-air consumption",
  "zh": "单位空气消耗量",
  "note": "l=L/W，kg 绝干空气/kg 蒸发水。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-104",
  "chapter": "drying",
  "category": "term",
  "en": "heat input / heat consumption",
  "zh": "干燥耗热量",
  "note": "Q，热量或热流率须根据题目单位区分。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-105",
  "chapter": "drying",
  "category": "term",
  "en": "specific heat consumption",
  "zh": "单位耗热量",
  "note": "q=Q/W；同一时间基准下单位为 kJ/kg 水。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-106",
  "chapter": "drying",
  "category": "term",
  "en": "thermal efficiency of drying",
  "zh": "干燥热效率",
  "note": "按明确热量边界与有效热量定义计算。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-107",
  "chapter": "drying",
  "category": "term",
  "en": "heat / energy balance",
  "zh": "热量衡算",
  "note": "以一致焓基准核算进出空气、物料及加热与散热。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-108",
  "chapter": "drying",
  "category": "term",
  "en": "material / mass balance",
  "zh": "物料衡算",
  "note": "分别对绝干固体、绝干空气与水分列守恒式。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-109",
  "chapter": "drying",
  "category": "term",
  "en": "air preheater",
  "zh": "预热器",
  "note": "提高空气温度，通常不改变空气 H。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-110",
  "chapter": "drying",
  "category": "term",
  "en": "initial warm-up period",
  "zh": "预热阶段",
  "note": "物料温度调整阶段，速率一般尚未达到稳定平台。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-111",
  "chapter": "drying",
  "category": "term",
  "en": "constant-rate drying period",
  "zh": "恒速干燥阶段",
  "note": "表面维持润湿，速率受外部传热传质控制。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-112",
  "chapter": "drying",
  "category": "term",
  "en": "falling-rate drying period",
  "zh": "降速干燥阶段",
  "note": "表面逐渐干燥或内部输水受限，速率随含水量降低。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-113",
  "chapter": "drying",
  "category": "term",
  "en": "drying curve",
  "zh": "干燥曲线",
  "note": "如 X–τ 或物料温度 θ–τ 曲线。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-114",
  "chapter": "drying",
  "category": "term",
  "en": "drying-rate curve",
  "zh": "干燥速率曲线",
  "note": "U–X 曲线；由干燥曲线斜率等计算获得。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-115",
  "chapter": "drying",
  "category": "term",
  "en": "constant drying conditions",
  "zh": "恒定干燥条件",
  "note": "气流温度、湿度、速度及接触方式近似保持不变。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-116",
  "chapter": "drying",
  "category": "term",
  "en": "constant drying rate",
  "zh": "恒速干燥速率",
  "note": "Uc，单位干燥面积、单位时间蒸发的水量。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-117",
  "chapter": "drying",
  "category": "term",
  "en": "dry-solid loading per unit area",
  "zh": "单位面积绝干料负荷",
  "note": "Ms/S，联系批量、干燥面积和所需时间。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-118",
  "chapter": "drying",
  "category": "term",
  "en": "drying time",
  "zh": "干燥时间",
  "note": "τ；题目可能计入或忽略预热阶段，需明确。",
  "formula": null,
  "source": "07 衡算与干燥速率词汇"
 },
 {
  "id": "dry-term-119",
  "chapter": "drying",
  "category": "term",
  "en": "tray / cabinet dryer",
  "zh": "厢式／盘架式干燥器",
  "note": "热空气流经托盘物料，常用于批次和小规模生产。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-120",
  "chapter": "drying",
  "category": "term",
  "en": "flash / pneumatic dryer",
  "zh": "气流干燥器",
  "note": "高速气流携带分散颗粒，接触时间短。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-121",
  "chapter": "drying",
  "category": "term",
  "en": "fluidized-bed dryer",
  "zh": "流化床干燥器",
  "note": "气流使颗粒床层流化，强化混合与传热传质。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-122",
  "chapter": "drying",
  "category": "term",
  "en": "rotary dryer",
  "zh": "转筒干燥器",
  "note": "物料在转动筒体内翻动，与热介质接触。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-123",
  "chapter": "drying",
  "category": "term",
  "en": "drum dryer",
  "zh": "滚筒干燥器",
  "note": "利用受热滚筒表面向薄层物料传导供热。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-124",
  "chapter": "drying",
  "category": "term",
  "en": "spray dryer",
  "zh": "喷雾干燥器",
  "note": "将液体料液雾化成液滴并快速干燥成粉体。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-125",
  "chapter": "drying",
  "category": "term",
  "en": "atomizer",
  "zh": "雾化器",
  "note": "形成细小液滴的关键部件。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-126",
  "chapter": "drying",
  "category": "term",
  "en": "nozzle",
  "zh": "喷嘴",
  "note": "形成喷射或雾化液流的部件。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-127",
  "chapter": "drying",
  "category": "term",
  "en": "slurry",
  "zh": "浆料",
  "note": "含固体颗粒且具有一定流动性的料液。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-128",
  "chapter": "drying",
  "category": "term",
  "en": "suspension",
  "zh": "悬浮液",
  "note": "固体微粒分散在液体中的体系。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-129",
  "chapter": "drying",
  "category": "term",
  "en": "solution",
  "zh": "溶液",
  "note": "溶质以分子或离子尺度分散在溶剂中的均相体系。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-130",
  "chapter": "drying",
  "category": "term",
  "en": "co-current contact",
  "zh": "并流接触",
  "note": "气体与物料总体流动方向相同。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-131",
  "chapter": "drying",
  "category": "term",
  "en": "counter-current contact",
  "zh": "逆流接触",
  "note": "气体与物料总体流动方向相反。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-132",
  "chapter": "drying",
  "category": "term",
  "en": "cyclone separator",
  "zh": "旋风分离器",
  "note": "利用旋转气流惯性分离夹带颗粒。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-133",
  "chapter": "drying",
  "category": "term",
  "en": "dust collector",
  "zh": "除尘器",
  "note": "回收细粉并减少颗粒排出。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-134",
  "chapter": "drying",
  "category": "term",
  "en": "gas distributor plate",
  "zh": "气体分布板",
  "note": "使进入床层的气流分布较均匀。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-135",
  "chapter": "drying",
  "category": "term",
  "en": "residence time",
  "zh": "停留时间",
  "note": "物料或气体在设备内停留的时间。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-136",
  "chapter": "drying",
  "category": "term",
  "en": "entrainment",
  "zh": "夹带",
  "note": "气流将颗粒或液滴带出设备。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-137",
  "chapter": "drying",
  "category": "term",
  "en": "agglomeration",
  "zh": "团聚",
  "note": "颗粒相互黏结形成较大团块，可能改变传质和流化。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-term-138",
  "chapter": "drying",
  "category": "term",
  "en": "thermal degradation",
  "zh": "热降解",
  "note": "过高温度或过长受热导致物料性质劣化。",
  "formula": null,
  "source": "08 干燥设备与操作词汇"
 },
 {
  "id": "dry-concept-007",
  "chapter": "drying",
  "category": "concept",
  "en": "Dry-air basis",
  "zh": "湿度的分母是绝干空气：H 不按湿空气总质量定义。因此 1 kg 绝干空气对应 H kg 水蒸气、共 1+H kg 湿空气；I、cH、vH 也都沿用绝干空气基准。",
  "note": "Humidity ratio is water-vapor mass per unit mass of dry air. Humid-air enthalpy, humid heat and humid volume use the same dry-air basis.",
  "formula": null,
  "source": "09 核心概念中英对照：湿空气"
 },
 {
  "id": "dry-concept-008",
  "chapter": "drying",
  "category": "concept",
  "en": "Heating and humidity",
  "zh": "加热降低相对湿度，不必降低 H：空气在不增减水分、总压不变的预热器中，H 和 pv 不变；升温使 ps(t) 上升，所以 φ 下降，干燥能力通常增强。",
  "note": "Sensible heating at constant pressure leaves humidity ratio and vapor partial pressure unchanged, but reduces relative humidity as saturation pressure rises.",
  "formula": null,
  "source": "09 核心概念中英对照：湿空气"
 },
 {
  "id": "dry-concept-009",
  "chapter": "drying",
  "category": "concept",
  "en": "Four temperatures",
  "zh": "四种温度回答不同问题：干球是实际气温；湿球来自蒸发与传热的稳态平衡；露点来自定压等 H 冷却至初凝；绝热饱和温度由空气与足量水绝热接触后的饱和终态确定。",
  "note": "Dry-bulb temperature measures the gas temperature. Wet-bulb temperature reflects steady evaporation; dew point marks condensation onset; adiabatic saturation temperature describes a saturated terminal state.",
  "formula": null,
  "source": "09 核心概念中英对照：湿空气"
 },
 {
  "id": "dry-concept-010",
  "chapter": "drying",
  "category": "concept",
  "en": "Wet bulb versus saturation",
  "zh": "湿球不等于普遍的绝热饱和温度：空气—水体系在通常传热传质条件下 tw≈tas；这是 Lewis 关系等条件下的近似。湿球过程周围主体空气近似不变，绝热饱和过程气体本身温湿度改变。",
  "note": "Wet-bulb and adiabatic saturation temperatures are approximately equal for the air–water system under suitable conditions. They arise from different physical processes and are not universally identical.",
  "formula": null,
  "source": "09 核心概念中英对照：湿空气"
 },
 {
  "id": "dry-concept-011",
  "chapter": "drying",
  "category": "concept",
  "en": "Adiabatic versus isenthalpic",
  "zh": "绝热不自动等焓：空气还与湿物料交换焓。只有补热和散热可忽略，且湿物料进出口总焓流变化可忽略等条件满足时，空气才能按 I1≈I2 处理。",
  "note": "Adiabatic operation alone does not ensure constant air enthalpy. Changes in the enthalpy carried by the moist solid must also be considered.",
  "formula": null,
  "source": "09 核心概念中英对照：湿空气"
 },
 {
  "id": "dry-concept-012",
  "chapter": "drying",
  "category": "concept",
  "en": "Independent state properties",
  "zh": "两个独立参数才能定状态：在总压已知、空气—水组成固定的模型中，可用 t 与 H、t 与 φ、t 与 tw 等定状态。H 与露点互相关联，不能把它们当作两个独立条件。",
  "note": "At a specified pressure, two independent psychrometric properties determine the state. Humidity ratio and dew point are dependent and do not provide two independent constraints.",
  "formula": null,
  "source": "09 核心概念中英对照：湿空气"
 },
 {
  "id": "dry-concept-013",
  "chapter": "drying",
  "category": "concept",
  "en": "Wet basis versus dry basis",
  "zh": "湿基与干基必须先换算：w 的分母随水分减少而改变，X 的分母是守恒的绝干固体。质量衡算和时间积分多用 X；“含水量 20%”若不说明基准，不能直接代入。",
  "note": "Wet-basis moisture uses total wet-material mass; dry-basis moisture uses bone-dry-solid mass. Convert the basis before applying a balance or drying-time equation.",
  "formula": null,
  "source": "10 核心概念中英对照：水分与速率"
 },
 {
  "id": "dry-concept-014",
  "chapter": "drying",
  "category": "concept",
  "en": "Free versus unbound moisture",
  "zh": "自由水分与非结合水分不等同：自由／平衡水分按指定环境下能否继续除去划分；结合／非结合水分按平衡蒸气压与同温纯水的差异划分。部分结合水在较干环境下也可属于自由水分。",
  "note": "Free moisture is defined relative to equilibrium with the surrounding gas. Bound and unbound moisture are classified by equilibrium vapor pressure; these classifications are different.",
  "formula": null,
  "source": "10 核心概念中英对照：水分与速率"
 },
 {
  "id": "dry-concept-015",
  "chapter": "drying",
  "category": "concept",
  "en": "Equilibrium versus critical moisture",
  "zh": "平衡水分不是临界含水量：Xe 是特定环境下净干燥驱动力消失的终点；Xc 是恒速转降速的分界。Xc 受结构、厚度和操作影响，不是所有工况固定不变的材料常数。",
  "note": "Equilibrium moisture marks zero net drying under specified conditions. Critical moisture marks the transition from constant-rate to falling-rate drying and depends on operating conditions.",
  "formula": null,
  "source": "10 核心概念中英对照：水分与速率"
 },
 {
  "id": "dry-concept-016",
  "chapter": "drying",
  "category": "concept",
  "en": "Changing rate control",
  "zh": "控制步骤发生变化：恒速段表面维持润湿，外部供热、汽化与气膜传质控制明显。降速段表面逐渐干燥，内部迁移或有效汽化面积减少成为重要限制，速率一般下降。",
  "note": "A wet surface is maintained during constant-rate drying. During falling-rate drying, internal moisture transport or loss of wetted area increasingly limits the evaporation rate.",
  "formula": null,
  "source": "10 核心概念中英对照：水分与速率"
 },
 {
  "id": "dry-concept-017",
  "chapter": "drying",
  "category": "concept",
  "en": "Material versus air temperature",
  "zh": "物料温度不等于热风温度：常见纯对流恒速段，湿表面温度接近湿球温度；降速后物料温度会上升。热敏物料能否用高温热风，还取决于实际物料温度、停留时间与干燥阶段。",
  "note": "A continuously wet surface often remains near the wet-bulb temperature. Material temperature rises during falling-rate drying; product exposure and residence time govern heat damage.",
  "formula": null,
  "source": "10 核心概念中英对照：水分与速率"
 },
 {
  "id": "dry-concept-018",
  "chapter": "drying",
  "category": "concept",
  "en": "Time depends on the rate curve",
  "zh": "干燥时间由完整速率曲线决定：τ 要积分 1/U，而不是把干燥前后速率简单平均后通用。先判断是否跨越 Xc；Xe 未知时不能自动置零，接近平衡时尤其不能忽略。",
  "note": "Drying time depends on the integral of the reciprocal drying rate. Identify the applicable periods and retain equilibrium moisture unless it is demonstrably negligible.",
  "formula": null,
  "source": "10 核心概念中英对照：水分与速率"
 },
 {
  "id": "dry-formula-001",
  "chapter": "drying",
  "category": "formula",
  "en": "D01 Humidity definition and mass of humid air",
  "zh": "湿度定义与湿空气质量",
  "note": "来源：第 19—20 学时第 10—20 页。理想气体混合物模型；总压与分压保持同一单位。H 基于绝干空气；如果给的是水蒸气质量分数 ωv，应先用 H=ωv/(1−ωv)。",
  "formula": {
   "index": 1,
   "plain": "H=(m_v)/(m_da),  m_ha=m_da(1+H)"
  },
  "source": "11 湿空气基本性质公式"
 },
 {
  "id": "dry-formula-002",
  "chapter": "drying",
  "category": "formula",
  "en": "D02 Humidity from the water-vapor partial pressure",
  "zh": "由水蒸气分压求湿度",
  "note": "0.622 是水与干空气摩尔质量的近似比。水蒸气摩尔分数 yv=pv/P，不等于 H。",
  "formula": {
   "index": 2,
   "plain": "H=0.622(p_v)/(P−p_v),  p_v=(PH)/(0.622+H)"
  },
  "source": "11 湿空气基本性质公式"
 },
 {
  "id": "dry-formula-003",
  "chapter": "drying",
  "category": "formula",
  "en": "D03 Relative humidity",
  "zh": "相对湿度",
  "note": "代入其余公式前，80% 应写为 0.80。ps(t) 查水的饱和蒸气压表。",
  "formula": {
   "index": 3,
   "plain": "φ=(p_v)/(p_s(t)),  RH(%)=100φ"
  },
  "source": "11 湿空气基本性质公式"
 },
 {
  "id": "dry-formula-004",
  "chapter": "drying",
  "category": "formula",
  "en": "D04 Saturation humidity",
  "zh": "饱和湿度",
  "note": "该有限饱和湿度形式要求 ps(t)<P；高温时不能把超出适用状态的负分母当作可用湿度。",
  "formula": {
   "index": 4,
   "plain": "H_s(t,P)=0.622(p_s(t))/(P−p_s(t))"
  },
  "source": "11 湿空气基本性质公式"
 },
 {
  "id": "dry-formula-005",
  "chapter": "drying",
  "category": "formula",
  "en": "D05 Conversion between humidity and relative humidity",
  "zh": "湿度与相对湿度的换算",
  "note": "饱和度 H/Hs 与 φ 一般不相等；只有适当低分压近似下才接近。",
  "formula": {
   "index": 5,
   "plain": "H=0.622(φp_s(t))/(P−φp_s(t))"
  },
  "source": "11 湿空气基本性质公式"
 },
 {
  "id": "dry-formula-006",
  "chapter": "drying",
  "category": "formula",
  "en": "D06 Humid volume",
  "zh": "湿比容",
  "note": "Rg=8.314 kPa·m³/(kmol·K)，Mda≈29、Mw≈18 kg/kmol，T 用 K，结果 m³/kg 绝干空气。",
  "formula": {
   "index": 6,
   "plain": "v_H=(R_gT)/(P)((1)/(M_da)+(H)/(M_w))"
  },
  "source": "11 湿空气基本性质公式"
 },
 {
  "id": "dry-formula-007",
  "chapter": "drying",
  "category": "formula",
  "en": "D07 Humid heat",
  "zh": "湿比热",
  "note": "单位 kJ/(kg 绝干空气·K)，不是按 kg 湿空气计的比热容。",
  "formula": {
   "index": 7,
   "plain": "c_H=c_g+Hc_v≈1.01+1.88H"
  },
  "source": "11 湿空气基本性质公式"
 },
 {
  "id": "dry-formula-008",
  "chapter": "drying",
  "category": "formula",
  "en": "D08 Enthalpy of humid air",
  "zh": "湿空气焓",
  "note": "I 为 kJ/kg 绝干空气；课件取 r0=2490，常见其他关联取约 2500—2501，整题必须统一选值。",
  "formula": {
   "index": 8,
   "plain": "I=c_gt+H(r_0+c_vt)=(1.01+1.88H)t+r_0H"
  },
  "source": "11 湿空气基本性质公式"
 },
 {
  "id": "dry-formula-009",
  "chapter": "drying",
  "category": "formula",
  "en": "D09 Humid-air density and volumetric flow rate",
  "zh": "湿空气密度与体积流量",
  "note": "来源：第 19—20 学时第 21—32 页。由绝干基准直接换算。L 为 kg 绝干空气/s 时 qV 为 m³/s。把 1/vH 当湿空气总密度会漏掉因子 1+H。",
  "formula": {
   "index": 9,
   "plain": "ρ_ha=(1+H)/(v_H),  q_V=Lv_H"
  },
  "source": "12 湿空气密度与四种温度公式"
 },
 {
  "id": "dry-formula-010",
  "chapter": "drying",
  "category": "formula",
  "en": "D10 Dew-point condition",
  "zh": "露点条件",
  "note": "定压且未凝结的冷却过程中 H、pv 不变；查 ps 对应温度即 td。",
  "formula": {
   "index": 10,
   "plain": "p_s(t_d)=p_v=(PH)/(0.622+H)"
  },
  "source": "12 湿空气密度与四种温度公式"
 },
 {
  "id": "dry-formula-011",
  "chapter": "drying",
  "category": "formula",
  "en": "D11 Heat and mass transfer balance at the wet-bulb surface",
  "zh": "湿球表面的传热传质平衡",
  "note": "通常忽略辐射和其他供热，湿球纱布充分润湿，表面水可近似饱和。α 与 r 的 J/kJ 单位必须匹配。",
  "formula": {
   "index": 11,
   "plain": "α(t−t_w)=k_Hr_t_w[H_s(t_w)−H]"
  },
  "source": "12 湿空气密度与四种温度公式"
 },
 {
  "id": "dry-formula-012",
  "chapter": "drying",
  "category": "formula",
  "en": "D12 Humidity H from dry-bulb and wet-bulb temperatures",
  "zh": "由干、湿球温度反算 H",
  "note": "α/kH 按适用 Lewis 关系或题给值；不能只知道 tw 就在任意体系中唯一确定 H。",
  "formula": {
   "index": 12,
   "plain": "H=H_s(t_w)−(α)/(k_Hr_t_w)(t−t_w)"
  },
  "source": "12 湿空气密度与四种温度公式"
 },
 {
  "id": "dry-formula-013",
  "chapter": "drying",
  "category": "formula",
  "en": "D13 Liquid-water enthalpy term of the adiabatic saturator",
  "zh": "绝热饱和器的液水焓项",
  "note": "D13 为保留补入液水焓的能量衡算，用于说明课件等焓近似。补入液水取 tas、零度液水焓为零；Ias 为 tas 下的饱和空气焓。保留液水焓后，空气 I 通常不是严格恒定。",
  "formula": {
   "index": 13,
   "plain": "I+[H_s(t_as)−H]c_wt_as=I_as"
  },
  "source": "12 湿空气密度与四种温度公式"
 },
 {
  "id": "dry-formula-014",
  "chapter": "drying",
  "category": "formula",
  "en": "D14 Lewis approximation and the adiabatic-saturation temperature difference",
  "zh": "Lewis 近似与绝热饱和温差关系",
  "note": "最后一式由 D13 的定比热模型得到；若忽略液水焓，可另用 I≈Ias。tw≈tas 依赖合适的空气—水传热传质条件，不能作为任意体系的恒等式。",
  "formula": {
   "index": 14,
   "plain": "(α)/(k_H)≈c_H,  t_w≈t_as; t−t_as=(r_(t_as))/(c_H(H))[H_s(t_as)−H]"
  },
  "source": "12 湿空气密度与四种温度公式"
 },
 {
  "id": "dry-formula-015",
  "chapter": "drying",
  "category": "formula",
  "en": "D15 Common temperature relations",
  "zh": "常见温度关系",
  "note": "常见空气—水、湿球正常工作时成立；饱和时 t=tw=tas=td。低温结冰等情况需按相应相态处理。",
  "formula": {
   "index": 16,
   "plain": "t>t_w≈t_as>t_d  (φ<1)"
  },
  "source": "12 湿空气密度与四种温度公式"
 },
 {
  "id": "dry-formula-016",
  "chapter": "drying",
  "category": "formula",
  "en": "D16 Constant-humidity heating or cooling without condensation",
  "zh": "等湿加热或未结露冷却",
  "note": "来源：第 21—22 学时第 2—17、39—47 页。无水分加入、凝结、泄漏和气体组成变化；定压时 pv 与露点也不变，但相对湿度改变。",
  "formula": {
   "index": 17,
   "plain": "H_1=H_0,  I_1−I_0=c_H(H_0)(t_1−t_0)"
  },
  "source": "13 湿度图上的空气状态变化"
 },
 {
  "id": "dry-formula-017",
  "chapter": "drying",
  "category": "formula",
  "en": "D17 Temperature-humidity relation in a constant-enthalpy process",
  "zh": "等焓过程的温湿度关系",
  "note": "理想等焓干燥时，空气降温增湿；等焓线不等于等温线或等湿线。",
  "formula": {
   "index": 18,
   "plain": "H=(I−c_gt)/(r_0+c_vt),  I=constant"
  },
  "source": "13 湿度图上的空气状态变化"
 },
 {
  "id": "dry-formula-018",
  "chapter": "drying",
  "category": "formula",
  "en": "D18 Adiabatic mixing of two air streams",
  "zh": "两股空气的绝热混合",
  "note": "混合衡算的权重是绝干空气流量。无冷凝、无额外热损失；若混合状态导致凝结，需把液水相加入质量与能量衡算。",
  "formula": {
   "index": 19,
   "plain": "L_m=L_a+L_b,  H_m=(L_aH_a+L_bH_b)/(L_a+L_b); I_m=(L_aI_a+L_bI_b)/(L_a+L_b)"
  },
  "source": "13 湿度图上的空气状态变化"
 },
 {
  "id": "dry-formula-019",
  "chapter": "drying",
  "category": "formula",
  "en": "D19 Mixing lever rule",
  "zh": "混合杠杆关系",
  "note": "对应差值非零且混合点介于两端时使用。温度不能无条件直接按相同质量权重平均，宜先由 Hm、Im 反算。",
  "formula": {
   "index": 21,
   "plain": "(L_a)/(L_b)=(H_b−H_m)/(H_m−H_a)=(I_b−I_m)/(I_m−I_a)"
  },
  "source": "13 湿度图上的空气状态变化"
 },
 {
  "id": "dry-formula-020",
  "chapter": "drying",
  "category": "formula",
  "en": "D20 Condensate removal in cooling dehumidification",
  "zh": "冷却除湿时的冷凝水量",
  "note": "若出口与液水达到平衡，Hout=Hs(tout)。未达到露点时不能用降低温度来假设 H 已减少。",
  "formula": {
   "index": 22,
   "plain": "W_(cond)=L(H_in−H_out)"
  },
  "source": "13 湿度图上的空气状态变化"
 },
 {
  "id": "dry-formula-021",
  "chapter": "drying",
  "category": "formula",
  "en": "D21 Conversion between wet-basis and dry-basis moisture content",
  "zh": "湿基与干基换算",
  "note": "来源：第 21—22 学时第 19—24 页，第 23—24 学时第 10—15 页。w=20% 对应 X=0.20/0.80=0.25；X=20% 则对应 w=0.20/1.20，二者不可混用。",
  "formula": {
   "index": 23,
   "plain": "w=(m_w)/(m_s+m_w),  X=(m_w)/(m_s)=(w)/(1−w),  w=(X)/(1+X)"
  },
  "source": "14 物料含水量、水分性质与焓"
 },
 {
  "id": "dry-formula-022",
  "chapter": "drying",
  "category": "formula",
  "en": "D22 Bone-dry solid mass of a batch of material",
  "zh": "批次物料的绝干固体质量",
  "note": "没有固体损失时 Ms 守恒；产品质量不守恒，因为已蒸发一部分水。",
  "formula": {
   "index": 24,
   "plain": "M_s=m_wet(1−w)=(m_wet)/(1+X)"
  },
  "source": "14 物料含水量、水分性质与焓"
 },
 {
  "id": "dry-formula-023",
  "chapter": "drying",
  "category": "formula",
  "en": "D23 Free moisture and normalized moisture content",
  "zh": "自由水分与归一化含水量",
  "note": "MR 为常用理解性补充。Xe 随材料、温度和环境水蒸气状态变化；这里的可除去量只针对指定条件。",
  "formula": {
   "index": 25,
   "plain": "X_f=X−X_e,  MR=(X−X_e)/(X_0−X_e)"
  },
  "source": "14 物料含水量、水分性质与焓"
 },
 {
  "id": "dry-formula-024",
  "chapter": "drying",
  "category": "formula",
  "en": "D24 Bound water, unbound water and equilibrium water activity",
  "zh": "结合、非结合与平衡水活度",
  "note": "D24 的水活度写法为理解性补充。同温平衡下成立；非结合水 aw≈1，结合水 aw<1。自由水分与非结合水分不是同一划分。",
  "formula": {
   "index": 26,
   "plain": "a_w=(p_eq)/(p_s(θ)),  a_w=φ  (equilibrium)"
  },
  "source": "14 物料含水量、水分性质与焓"
 },
 {
  "id": "dry-formula-025",
  "chapter": "drying",
  "category": "formula",
  "en": "D25 Heat capacity of moist solid on the bone-dry basis",
  "zh": "湿物料热容：按绝干料基准",
  "note": "单位 kJ/(kg 绝干料·K)；热容取常量时仍要注意进出口 X 不同。",
  "formula": {
   "index": 27,
   "plain": "c_m(X)=c_s+Xc_w≈c_s+4.187X"
  },
  "source": "14 物料含水量、水分性质与焓"
 },
 {
  "id": "dry-formula-026",
  "chapter": "drying",
  "category": "formula",
  "en": "D26 Enthalpy of moist solid and the inlet-outlet enthalpy difference",
  "zh": "湿物料焓与进出口焓差",
  "note": "零度液水与干固体作为基准，忽略混合、结合等附加焓。X1≠X2 时不能普遍改成同一个 cm 乘温差；θ1=θ2 也未必等焓。",
  "formula": {
   "index": 28,
   "plain": "I_s(θ,X)=(c_s+Xc_w)θ; I_(s,2)−I_(s,1)=(c_s+X_2c_w)θ_2−(c_s+X_1c_w)θ_1"
  },
  "source": "14 物料含水量、水分性质与焓"
 },
 {
  "id": "dry-formula-027",
  "chapter": "drying",
  "category": "formula",
  "en": "D27 Bone-dry solid balance and product flow rate",
  "zh": "绝干固体守恒与产品量",
  "note": "来源：第 21—22 学时第 26—31 页。连续稳态、无固体损失、无干空气泄漏；除水之外无其他挥发组分。G1、G2 都是含水物料流量；Gs 才是绝干固体流量。",
  "formula": {
   "index": 30,
   "plain": "G_s=G_1(1−w_1)=G_2(1−w_2); G_2=G_1(1−w_1)/(1−w_2),  G_1=G_s(1+X_1)"
  },
  "source": "15 干燥系统物料衡算公式"
 },
 {
  "id": "dry-formula-028",
  "chapter": "drying",
  "category": "formula",
  "en": "D28 Water evaporation rate per unit time",
  "zh": "单位时间水分蒸发量",
  "note": "W 不是 G1(w1−w2)，因为产品总流量已经减少。",
  "formula": {
   "index": 32,
   "plain": "W=G_s(X_1−X_2)=G_1w_1−G_2w_2=G_1(w_1−w_2)/(1−w_2)"
  },
  "source": "15 干燥系统物料衡算公式"
 },
 {
  "id": "dry-formula-029",
  "chapter": "drying",
  "category": "formula",
  "en": "D29 Water balance on the air side",
  "zh": "空气侧水分守恒",
  "note": "干燥时 H2>H1；必须用入口、出口空气实际状态求 H，不能用相对湿度差直接代替。",
  "formula": {
   "index": 33,
   "plain": "W=L(H_2−H_1),  L=(W)/(H_2−H_1)"
  },
  "source": "15 干燥系统物料衡算公式"
 },
 {
  "id": "dry-formula-030",
  "chapter": "drying",
  "category": "formula",
  "en": "D30 Specific bone-dry air consumption",
  "zh": "单位绝干空气消耗量",
  "note": "kg 绝干空气/kg 蒸发水；在其他限制允许时，出口吸湿增量越大，单位空气消耗越小。",
  "formula": {
   "index": 34,
   "plain": "l=(L)/(W)=(1)/(H_2−H_1)"
  },
  "source": "15 干燥系统物料衡算公式"
 },
 {
  "id": "dry-formula-031",
  "chapter": "drying",
  "category": "formula",
  "en": "D31 Humid-air mass and volumetric flow rates",
  "zh": "湿空气质量与体积流量",
  "note": "入口和出口湿空气总质量流量及体积流量一般不相等；只有干空气流量 L 在本模型下守恒。",
  "formula": {
   "index": 35,
   "plain": "L_(ha,i)=L(1+H_i),  q_(V,i)=Lv_(H,i)"
  },
  "source": "15 干燥系统物料衡算公式"
 },
 {
  "id": "dry-formula-032",
  "chapter": "drying",
  "category": "formula",
  "en": "D32 Evaporated water mass in batch drying",
  "zh": "批次干燥的蒸发水质量",
  "note": "Δmw 为 kg，不是 kg/s。若以时间平均计算蒸发速率，Wavg=Δmw/τ；不能据此假定全过程 U 恒定。",
  "formula": {
   "index": 36,
   "plain": "Δm_w=M_s(X_1−X_2)"
  },
  "source": "15 干燥系统物料衡算公式"
 },
 {
  "id": "dry-formula-033",
  "chapter": "drying",
  "category": "formula",
  "en": "D33 Air preheater heat duty",
  "zh": "空气预热器热负荷",
  "note": "来源：第 21—22 学时第 32—47 页。优先使用完整焓衡算，再按题给条件简化；以下 Q 为热流率。预热无增减水分、热损失忽略；循环气先混合时，入口焓改用 Im，见 D43。有预热器散热时另加。",
  "formula": {
   "index": 37,
   "plain": "Q_P=L(I_1−I_0)=Lc_H(H_0)(t_1−t_0)"
  },
  "source": "16 预热器与干燥器热量衡算"
 },
 {
  "id": "dry-formula-034",
  "chapter": "drying",
  "category": "formula",
  "en": "D34 Complete heat balance of the dryer",
  "zh": "干燥器完整热衡算",
  "note": "空气焓以 kg 绝干空气计，物料焓以 kg 绝干固体计，二者基准不同但分别乘对应流量后可相加。",
  "formula": {
   "index": 38,
   "plain": "LI_1+G_sI_(s,1)+Q_D=LI_2+G_sI_(s,2)+Q_L"
  },
  "source": "16 预热器与干燥器热量衡算"
 },
 {
  "id": "dry-formula-035",
  "chapter": "drying",
  "category": "formula",
  "en": "D35 Overall preheating-drying system",
  "zh": "整个预热—干燥系统",
  "note": "用于无回流单程边界；QL 为干燥器散热，预热器散热另加。循环流程须按实际混合／整体边界列式并区分 L0 与 L。",
  "formula": {
   "index": 39,
   "plain": "Q=Q_P+Q_D=L(I_2−I_0)+G_s(I_(s,2)−I_(s,1))+Q_L"
  },
  "source": "16 预热器与干燥器热量衡算"
 },
 {
  "id": "dry-formula-036",
  "chapter": "drying",
  "category": "formula",
  "en": "D36 Full algebraic expansion of the air enthalpy difference",
  "zh": "空气焓差的完整代数展开",
  "note": "常比将 cg 单独乘温差更完整；若忽略 H0 cv(t2−t0)，必须明确是入口湿度较小等条件下的近似。",
  "formula": {
   "index": 40,
   "plain": "I_2−I_0=(c_g+H_0c_v)(t_2−t_0)+(H_2−H_0)(r_0+c_vt_2)"
  },
  "source": "16 预热器与干燥器热量衡算"
 },
 {
  "id": "dry-formula-037",
  "chapter": "drying",
  "category": "formula",
  "en": "D37 Conditions for ideal constant-enthalpy drying",
  "zh": "理想等焓干燥条件",
  "note": "无补热、无散热还不够；物料焓流变化也须可忽略。物料仅温度相等并不必然满足第三个条件。",
  "formula": {
   "index": 41,
   "plain": "Q_D=0,  Q_L≈0,  G_s(I_(s,2)−I_(s,1))≈0  ⇒  I_2≈I_1"
  },
  "source": "16 预热器与干燥器热量衡算"
 },
 {
  "id": "dry-formula-038",
  "chapter": "drying",
  "category": "formula",
  "en": "D38 Deciding whether the air enthalpy rises or falls",
  "zh": "判断空气升焓或降焓",
  "note": "右侧正为升焓，负为降焓，零为等焓。等温干燥 t1=t2 仍可因空气增湿而升焓。",
  "formula": {
   "index": 42,
   "plain": "I_2−I_1=(Q_D−Q_L−G_s(I_(s,2)−I_(s,1)))/(L)"
  },
  "source": "16 预热器与干燥器热量衡算"
 },
 {
  "id": "dry-formula-039",
  "chapter": "drying",
  "category": "formula",
  "en": "D39 Heat term for water evaporation adopted in the lecture",
  "zh": "课件所取的水分蒸发耗热项",
  "note": "来源：第 23—24 学时第 2—8 页。该项比较入口水与出口蒸气的焓，可能包含蒸气温度影响；不同于无条件只取同温汽化潜热。",
  "formula": {
   "index": 43,
   "plain": "Q_v=W[r_0+c_vt_2−c_wθ_1]"
  },
  "source": "17 热效率、耗热与废气循环"
 },
 {
  "id": "dry-formula-040",
  "chapter": "drying",
  "category": "formula",
  "en": "D40 Thermal efficiency of the drying system",
  "zh": "干燥系统热效率",
  "note": "先明确有效热量与总输入边界。若题目定义有效热为 W rθ，应按题目定义，不能混用效率口径。",
  "formula": {
   "index": 44,
   "plain": "η=(Q_v)/(Q_P+Q_D)×100%"
  },
  "source": "17 热效率、耗热与废气循环"
 },
 {
  "id": "dry-formula-041",
  "chapter": "drying",
  "category": "formula",
  "en": "D41 Ideal temperature-difference efficiency approximation",
  "zh": "理想情况下的温差效率近似",
  "note": "对应课件理想等焓过程，并忽略入料液水焓等规定项；不直接用于有显著补热、散热或物料焓变化的系统。",
  "formula": {
   "index": 45,
   "plain": "η≈(t_1−t_2)/(t_1−t_0)×100%"
  },
  "source": "17 热效率、耗热与废气循环"
 },
 {
  "id": "dry-formula-042",
  "chapter": "drying",
  "category": "formula",
  "en": "D42 Specific heat consumption and steam requirement",
  "zh": "单位耗热与蒸汽用量",
  "note": "Q 用 kJ/s、W 用 kg/s，则 q 为 kJ/kg 水，D 为 kg 蒸汽/s；分母按蒸汽入口与凝液出口实际状态求焓差。",
  "formula": {
   "index": 46,
   "plain": "q=(Q)/(W),  D=(Q)/(h_(steam)−h_(cond))"
  },
  "source": "17 热效率、耗热与废气循环"
 },
 {
  "id": "dry-formula-043",
  "chapter": "drying",
  "category": "formula",
  "en": "D43 Recirculated-air mixing and reheating",
  "zh": "回流空气混合与再预热",
  "note": "D43—D44 是循环流程的干空气与水分衡算补充。r=Lr/L 为干基循环比例；混合后预热 H1=Hm。忽略凝结、混合及预热散热；加热器负荷按总干空气流量 L 计算。",
  "formula": {
   "index": 47,
   "plain": "H_m=(1−r)H_0+rH_2,  I_m=(1−r)I_0+rI_2; Q_P=L(I_1−I_m)"
  },
  "source": "17 热效率、耗热与废气循环"
 },
 {
  "id": "dry-formula-044",
  "chapter": "drying",
  "category": "formula",
  "en": "D44 Fresh-air requirement of a steady recirculation system",
  "zh": "稳定循环系统的新风量",
  "note": "仅水分由新风进、排气出且无额外水流时成立；L0 为净新风，不是干燥器内部总风量。循环比例增大可能降低有效湿度推动力。",
  "formula": {
   "index": 49,
   "plain": "L_0=(W)/(H_2−H_0),  L=(L_0)/(1−r)"
  },
  "source": "17 热效率、耗热与废气循环"
 },
 {
  "id": "dry-formula-045",
  "chapter": "drying",
  "category": "formula",
  "en": "D45 Correlation approximation for the latent heat of vaporization at temperature θ",
  "zh": "同温汽化潜热的关联近似",
  "note": "由相同焓参考与定比热模型得到。结合水可能需要额外解吸能；更精确的纯水潜热应查物性表，不能随意拼接不同 r0 常数。",
  "formula": {
   "index": 50,
   "plain": "r_θ≈r_0+(c_v−c_w)θ"
  },
  "source": "17 热效率、耗热与废气循环"
 },
 {
  "id": "dry-formula-046",
  "chapter": "drying",
  "category": "formula",
  "en": "D46 Definition of the drying rate",
  "zh": "干燥速率定义",
  "note": "来源：第 23—24 学时第 24—36 页。速率 U 按有效接触面积 S 计，正值表示水分被除去。Ms 为批次绝干料质量，X 随时间下降，故前面有负号。S 和 Ms 近似不变时直接使用。",
  "formula": {
   "index": 51,
   "plain": "U=(1)/(S)(dm_(evap))/(dτ)=−(M_s)/(S)(dX)/(dτ)"
  },
  "source": "18 干燥速率及传热传质公式"
 },
 {
  "id": "dry-formula-047",
  "chapter": "drying",
  "category": "formula",
  "en": "D47 Constant-rate period: heat-transfer-controlled expression",
  "zh": "恒速段：传热控制表达式",
  "note": "湿表面温度近似 tw，忽略物料升温、辐射及传导补热等；r 为 kJ/kg 时 α 应为 kW/(m²·K)。",
  "formula": {
   "index": 52,
   "plain": "U_c≈(α(t−t_w))/(r_t_w)"
  },
  "source": "18 干燥速率及传热传质公式"
 },
 {
  "id": "dry-formula-048",
  "chapter": "drying",
  "category": "formula",
  "en": "D48 Constant-rate period: humidity-difference mass-transfer expression",
  "zh": "恒速段：湿度差传质表达式",
  "note": "表面充分润湿并按表面温度求饱和湿度；不要误用干球 t 下的 Hs(t) 作为湿表面的平衡湿度。",
  "formula": {
   "index": 53,
   "plain": "U_c=k_H[H_s(t_w)−H]"
  },
  "source": "18 干燥速率及传热传质公式"
 },
 {
  "id": "dry-formula-049",
  "chapter": "drying",
  "category": "formula",
  "en": "D49 Form of empirical heat-transfer correlations for a stationary wet surface",
  "zh": "静止湿表面传热经验式的形式",
  "note": "课件第 31 页平行与垂直流动的数值系数分别为 0.0204 和 1.17。原页未完整标明单位与适用范围；系数必须与质量速度单位及装置条件配套，题目未给时不自行套数。",
  "formula": {
   "index": 54,
   "plain": "α=C_(parallel)(G_a^(′′))^0.8,  α=C_(normal)(G_a^(′′))^(0.37)"
  },
  "source": "18 干燥速率及传热传质公式"
 },
 {
  "id": "dry-formula-050",
  "chapter": "drying",
  "category": "formula",
  "en": "D50 Lecture correlation for air and moving particles",
  "zh": "空气与运动颗粒的课件关联",
  "note": "课件第 32 页用气体导热率 λg，这里改写 kg；urel 按关联指定相对速度，课件采用沉降速度。粒径、运动黏度与速度单位一致，kg 与 α 的热量单位也须一致。",
  "formula": {
   "index": 55,
   "plain": "α=(k_g)/(d_p)[2+0.54((d_pu_rel)/(ν_g))^0.5]"
  },
  "source": "18 干燥速率及传热传质公式"
 },
 {
  "id": "dry-formula-051",
  "chapter": "drying",
  "category": "formula",
  "en": "D51 Interval drying rate from weighing / moisture-content data",
  "zh": "由称重／含水量数据求区间速率",
  "note": "可用于绘制 U–X 曲线，横坐标常取该段平均 X。求导会放大噪声，不能把不合理的负干燥速率直接当作稳定趋势。",
  "formula": {
   "index": 56,
   "plain": "U_i≈(M_s)/(S)(X_i−X_(i+1))/(τ_(i+1)−τ_i)"
  },
  "source": "18 干燥速率及传热传质公式"
 },
 {
  "id": "dry-formula-052",
  "chapter": "drying",
  "category": "formula",
  "en": "D52 Time integral over an arbitrary drying-rate curve",
  "zh": "任意速率曲线的时间积分",
  "note": "来源：第 23—24 学时第 34—41 页。以下先忽略预热时间，采用恒定干燥条件、近似不变有效面积。Ms/S 乘 1/U 对干基含水量积分；U 为 kg/(m²·s) 时 τ 为 s。",
  "formula": {
   "index": 57,
   "plain": "τ=(M_s)/(S)∫_X_b^X_a(dX)/(U(X)),  X_a>X_b"
  },
  "source": "19 恒速与降速干燥时间公式"
 },
 {
  "id": "dry-formula-053",
  "chapter": "drying",
  "category": "formula",
  "en": "D53 Constant-rate time from the initial moisture content to the critical point",
  "zh": "恒速段从初始含水量到临界点",
  "note": "要求 X1>Xc，且从 X1 到 Xc 都在恒速段；若终点尚高于 Xc，应改用实际终点。",
  "formula": {
   "index": 58,
   "plain": "τ_c=(M_s)/(SU_c)(X_1−X_c)"
  },
  "source": "19 恒速与降速干燥时间公式"
 },
 {
  "id": "dry-formula-054",
  "chapter": "drying",
  "category": "formula",
  "en": "D54 Linear falling-rate model",
  "zh": "线性降速模型",
  "note": "仅在线性 U–X 近似适用的降速段使用；不是“所有降速过程都线性”的定律。",
  "formula": {
   "index": 59,
   "plain": "U=k_X(X−X_e)=U_c(X−X_e)/(X_c−X_e),  k_X=(U_c)/(X_c−X_e)"
  },
  "source": "19 恒速与降速干燥时间公式"
 },
 {
  "id": "dry-formula-055",
  "chapter": "drying",
  "category": "formula",
  "en": "D55 Linear falling-rate period between arbitrary start and end points",
  "zh": "线性降速段任意起止点",
  "note": "要求 Xe<Xb<Xa≤Xc；若从 Xc 开始，Xa=Xc、Xb=X2。ln 为自然对数。",
  "formula": {
   "index": 60,
   "plain": "τ_f=(M_s)/(Sk_X)ln(X_a−X_e)/(X_b−X_e)"
  },
  "source": "19 恒速与降速干燥时间公式"
 },
 {
  "id": "dry-formula-056",
  "chapter": "drying",
  "category": "formula",
  "en": "D56 Total drying time across the constant-rate and falling-rate periods",
  "zh": "跨恒速、降速两段的总干燥时间",
  "note": "要求 X1>Xc>X2>Xe；全过程时间 τtotal=τpre+τdry，只有明确忽略预热时才省去 τpre。",
  "formula": {
   "index": 61,
   "plain": "τ_dry=(M_s)/(SU_c)[(X_1−X_c)+(X_c−X_e)ln(X_c−X_e)/(X_2−X_e)]"
  },
  "source": "19 恒速与降速干燥时间公式"
 },
 {
  "id": "dry-formula-057",
  "chapter": "drying",
  "category": "formula",
  "en": "D57 Lecture approximation when the equilibrium moisture is negligible",
  "zh": "平衡水分可忽略时的课件近似",
  "note": "Xe 相对于计算范围特别是最终 X2 足够小时才可用。课件“未知 Xe”不能作为令 Xe=0 的充分理由。",
  "formula": {
   "index": 62,
   "plain": "τ_dry≈(M_s)/(SU_c)[(X_1−X_c)+X_cln(X_c)/(X_2)]"
  },
  "source": "19 恒速与降速干燥时间公式"
 },
 {
  "id": "dry-formula-058",
  "chapter": "drying",
  "category": "formula",
  "en": "D58 End point still in the constant-rate period",
  "zh": "终点仍处于恒速段",
  "note": "无降速段，不能再添加对数项；预热时间若需要则另加。",
  "formula": {
   "index": 63,
   "plain": "τ=(M_s)/(SU_c)(X_1−X_2),  X_1>X_2≥X_c"
  },
  "source": "20 时间题的分段、数值积分与曲线"
 },
 {
  "id": "dry-formula-059",
  "chapter": "drying",
  "category": "formula",
  "en": "D59 Initial state already in the falling-rate period",
  "zh": "初始即在降速段",
  "note": "Xe<X2<X1≤Xc，且沿用 D54 的同一线性降速模型；不要虚构一个负的恒速时间。",
  "formula": {
   "index": 64,
   "plain": "τ=(M_s(X_c−X_e))/(SU_c)ln(X_1−X_e)/(X_2−X_e)"
  },
  "source": "20 时间题的分段、数值积分与曲线"
 },
 {
  "id": "dry-formula-060",
  "chapter": "drying",
  "category": "formula",
  "en": "D60 Linear segment built from the end-point rates",
  "zh": "由区间端点速率构成的线性段",
  "note": "Ua、Ub 为相应含水量的速率，且区间 U 对 X 线性、Ua>Ub>0。若两者相等，取恒速极限。",
  "formula": {
   "index": 65,
   "plain": "τ=(M_s)/(S)(X_a−X_b)/(U_a−U_b)ln(U_a)/(U_b)"
  },
  "source": "20 时间题的分段、数值积分与曲线"
 },
 {
  "id": "dry-formula-061",
  "chapter": "drying",
  "category": "formula",
  "en": "D61 Trapezoidal integration of tabulated rates",
  "zh": "表格速率的梯形积分",
  "note": "按含水量递减排序，积分的是 1/U；不能把 U 的算术平均值当作任意曲线的准确平均速率。",
  "formula": {
   "index": 66,
   "plain": "τ≈(M_s)/(S)∑_i(X_i−X_(i+1))/(2)((1)/(U_i)+(1)/(U_(i+1)))"
  },
  "source": "20 时间题的分段、数值积分与曲线"
 },
 {
  "id": "dry-formula-062",
  "chapter": "drying",
  "category": "formula",
  "en": "D62 Loading-to-area proportionality under the same rate curve",
  "zh": "同一速率曲线下的装料与面积比例",
  "note": "只在 U(X)、含水量范围与其他条件一致时成立。改变料层厚度还会改变内部迁移和速率曲线，不能把任何减薄操作都简单视为时间同比缩短。",
  "formula": {
   "index": 67,
   "plain": "τ∝(M_s)/(S)"
  },
  "source": "20 时间题的分段、数值积分与曲线"
 },
 {
  "id": "dry-term-139",
  "chapter": "drying",
  "category": "term",
  "en": "Tray / cabinet dryer",
  "zh": "厢式／盘架式",
  "note": "物料置于托盘，热风流过表面；适合多品种、小批次。结构简单、适用面广；干燥时间较长，操作劳动量较大，均匀性和热效率受限。",
  "formula": null,
  "source": "21 干燥设备的中英比较与选型"
 },
 {
  "id": "dry-term-140",
  "chapter": "drying",
  "category": "term",
  "en": "Flash dryer",
  "zh": "气流式",
  "note": "高速气流带动分散小颗粒；常用于易去除的非结合水。接触时间短、传递快；需分散进料与高效除尘，流动阻力和动力消耗需考虑。",
  "formula": null,
  "source": "21 干燥设备的中英比较与选型"
 },
 {
  "id": "dry-term-141",
  "chapter": "drying",
  "category": "term",
  "en": "Fluidized-bed dryer",
  "zh": "流化床",
  "note": "热气经分布板使颗粒流化、混合。传热传质强、床温较均匀；需能稳定流化的颗粒，黏结、夹带等会影响操作。",
  "formula": null,
  "source": "21 干燥设备的中英比较与选型"
 },
 {
  "id": "dry-term-142",
  "chapter": "drying",
  "category": "term",
  "en": "Spray dryer",
  "zh": "喷雾式",
  "note": "溶液、悬浮液、浆料先雾化为液滴，再与热气接触。快速得到粉状产品；雾化器关键，设备体积及粉体回收成本较高。",
  "formula": null,
  "source": "21 干燥设备的中英比较与选型"
 },
 {
  "id": "dry-term-143",
  "chapter": "drying",
  "category": "term",
  "en": "Rotary dryer",
  "zh": "转筒式",
  "note": "筒体旋转使物料翻动，通常与气流直接接触。适合一定范围的散粒物料；不能只因中文相近而与导热滚筒混为同类。转筒与滚筒按课件分类补充区分。",
  "formula": null,
  "source": "21 干燥设备的中英比较与选型"
 },
 {
  "id": "dry-term-144",
  "chapter": "drying",
  "category": "term",
  "en": "Drum dryer",
  "zh": "滚筒式",
  "note": "物料在受热滚筒表面形成薄层，主要由接触面传导供热。与转筒的主要供热和接触方式不同；按产品受热敏感性及成膜条件选择。",
  "formula": null,
  "source": "21 干燥设备的中英比较与选型"
 },
 {
  "id": "dry-concept-019",
  "chapter": "drying",
  "category": "concept",
  "en": "Reading sequence on the humidity chart: confirm the total pressure and the coordinates; fix the state with two independent parameters; read H and I; follow constant H to the saturation curve to find the dew point; find tas along the applicable adiabatic-saturation line.",
  "zh": "读图顺序：确认总压与坐标 → 用两个独立参数定点 → 读 H、I → 沿等 H 到饱和曲线求露点 → 按适用绝热饱和线求 tas。",
  "note": "",
  "formula": null,
  "source": "12 湿空气密度与四种温度公式"
 },
 {
  "id": "dry-concept-020",
  "chapter": "drying",
  "category": "concept",
  "en": "Figure 1, t–H state-path sketch: A→B is constant-humidity preheating; B→C is ideal constant-enthalpy cooling with humidification. The sketch assumes P=101.325 kPa; the saturation curve is interpolated from NIST table values and serves only to illustrate the graph, so calculations should follow the chart given in the problem. The lecture H–I chart uses oblique coordinates; when reading the chart, follow the original coordinates.",
  "zh": "图 1 t–H 状态路径示意：A→B 为等湿预热，B→C 为理想等焓降温增湿。示意选定 P=101.325 kPa；饱和曲线由 NIST 表值插值，仅用于理解图形，计算应按题给图表。原课件 H–I 图为斜交坐标，读图须认准原坐标。",
  "note": "",
  "formula": null,
  "source": "13 湿度图上的空气状态变化"
 },
 {
  "id": "dry-concept-021",
  "chapter": "drying",
  "category": "concept",
  "en": "Direction check for humidity and air requirement: when W and the outlet H2 are fixed, a larger inlet H1 makes L larger. Raising the inlet hot-air temperature can change the attainable outlet state, but heating alone does not change the inlet H1.",
  "zh": "湿度与空气用量的方向判断：当 W 和出口 H2 固定时，入口 H1 增大使 L 增大。入口热风温度升高可改变可达的出口状态，但不会仅凭“加热”直接改变入口 H1。",
  "note": "",
  "formula": null,
  "source": "15 干燥系统物料衡算公式"
 },
 {
  "id": "dry-concept-022",
  "chapter": "drying",
  "category": "concept",
  "en": "Check before applying the lecture's simplified form: first compute Is at both ends. Writing the solid enthalpy difference as cm(θ2−θ1) requires the same effective heat capacity or a simplification that already neglects the relevant moisture enthalpy terms. If X changes appreciably, use D26 and D34—D35 directly.",
  "zh": "套用课件简化式前的核对：先计算两端 Is。课件将物料焓差写成 cm(θ2−θ1) 时，需有相同有效热容或已忽略相关水分焓项的简化前提。若 X 明显改变，直接采用 D26 与 D34—D35。",
  "note": "",
  "formula": null,
  "source": "16 预热器与干燥器热量衡算"
 },
 {
  "id": "dry-concept-023",
  "chapter": "drying",
  "category": "concept",
  "en": "Figure 2, sketch for the model with no preheating period, a constant-rate segment plus a linear falling-rate segment. X–τ is linear in the constant-rate period and gradually flattens in the falling-rate period. The U–X curve must be read from right to left as drying proceeds. The parameters in the figure illustrate the model, not experimental data.",
  "zh": "图 2 无预热段、恒速加线性降速模型的配套示意。X–τ 在恒速段为直线；降速段逐渐变平。U–X 需按右向左理解干燥进程。图中参数为讲解模型，不是实验数据。",
  "note": "",
  "formula": null,
  "source": "20 时间题的分段、数值积分与曲线"
 },
 {
  "id": "dry-concept-024",
  "chapter": "drying",
  "category": "concept",
  "en": "Reachability check: a positive net drying driving force requires X2>Xe; in the D54 model the calculated time tends to infinity as X2→Xe. Xc is the break point, not the equilibrium end point.",
  "zh": "可达性检查：X2>Xe 才有正的净干燥驱动力；在 D54 模型中，X2→Xe 时计算时间趋于无穷。Xc 是分段点，不是平衡终点。",
  "note": "",
  "formula": null,
  "source": "20 时间题的分段、数值积分与曲线"
 },
 {
  "id": "dry-concept-025",
  "chapter": "drying",
  "category": "concept",
  "en": "A spray dryer converts a liquid feed into fine droplets using an atomizer. The large interfacial area and short residence time enable rapid drying, while powder recovery and product temperature remain important design considerations.",
  "zh": "英文概念题答题示例（喷雾式 Spray dryer）：喷雾干燥器用雾化器将液体进料转化为细小液滴。巨大的相界面积和短停留时间实现快速干燥，同时粉体回收和产品温度仍是重要的设计考虑。",
  "note": "",
  "formula": null,
  "source": "21 干燥设备的中英比较与选型"
 },
 {
  "id": "dry-concept-026",
  "chapter": "drying",
  "category": "concept",
  "en": "A fluidized-bed dryer promotes contact and mixing between particles and hot gas. Stable fluidization and suitable particle properties are necessary for uniform operation.",
  "zh": "英文概念题答题示例（流化床 Fluidized-bed dryer）：流化床干燥器促进颗粒与热气之间的接触与混合。稳定流化和适宜的颗粒性质是均匀操作的必要条件。",
  "note": "",
  "formula": null,
  "source": "21 干燥设备的中英比较与选型"
 },
 {
  "id": "dry-concept-027",
  "chapter": "drying",
  "category": "concept",
  "en": "Variables to consider simultaneously in dryer selection: feed form and particle size, proportion of bound water, allowable material temperature, drying rate, product quality, residence time, dust recovery, and continuous/batch operation. A high hot-air inlet temperature does not mean the material reaches the same temperature throughout, nor does it guarantee that any heat-sensitive material is suitable.",
  "zh": "选型时同时考虑的变量：进料形态与粒度、结合水比例、允许物料温度、干燥速率、产品质量、停留时间、粉尘回收及连续／间歇生产。热风入口温度高，并不代表物料全程达到同样温度，也不保证任何热敏物料都适用。",
  "note": "",
  "formula": null,
  "source": "21 干燥设备的中英比较与选型"
 },
 {
  "id": "dry-concept-028",
  "chapter": "drying",
  "category": "concept",
  "en": "After simply heating air: H is unchanged, I and t increase, φ decreases, and at constant pressure the dew point is unchanged. This checks the wrong statement that heating removes the water from the air.",
  "zh": "空气单纯加热后：H 不变，I、t 增大，φ 减小，定压时露点不变。由此可检查“加热把空气中的水除掉了”这一错误说法。",
  "note": "",
  "formula": null,
  "source": "22 考试常见题型的计算顺序"
 },
 {
  "id": "dry-concept-029",
  "chapter": "drying",
  "category": "concept",
  "en": "For the same material reaching the same final moisture, keeping the full U(X) curve unchanged and doubling Ms/S doubles the drying time; if the bed is in fact thickened at the same time, U(X) may also change, and this proportionality cannot be applied directly.",
  "zh": "同一物料达到相同终点，若保持完整 U(X) 曲线不变而把 Ms/S 加倍，时间加倍；如果实际上同时加厚料层，则 U(X) 也可能改变，不能直接套这个比例。",
  "note": "",
  "formula": null,
  "source": "22 考试常见题型的计算顺序"
 },
 {
  "id": "dry-concept-030",
  "chapter": "drying",
  "category": "concept",
  "en": "Final checks: mass basis, heat basis, time units, area definition, state numbering, equilibrium conditions, and the segmented ranges.",
  "zh": "终检查：质量基准、热量基准、时间单位、面积定义、状态编号、平衡条件与分段区间。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-qa-001",
  "chapter": "drying",
  "category": "qanda",
  "en": "Psychrometric properties: confirm the total pressure; find pv and H from t, φ or other independent parameters; calculate I and vH; then look up td, tw and tas.",
  "zh": "空气性质 psychrometric properties：确认总压 → 由 t、φ 或其他独立参数求 pv、H → 求 I、vH → 查 td、tw、tas。",
  "note": "关键检查：φ 的小数／百分数；P 与 pv 同单位；不是任意两项都是独立条件。",
  "formula": null,
  "source": "22 考试常见题型的计算顺序"
 },
 {
  "id": "dry-qa-002",
  "chapter": "drying",
  "category": "qanda",
  "en": "Air-state change: first decide whether the path is constant-H, constant-I, mixing or cooling with condensation; locate the end state on the chart; then read the state properties.",
  "zh": "湿度图状态路径 air-state change：先判断等 H、等 I、混合或冷却凝结 → 在图上确定终点 → 读状态性质。",
  "note": "关键检查：图的总压、斜交坐标与线型；绝热不自动等 I。",
  "formula": null,
  "source": "22 考试常见题型的计算顺序"
 },
 {
  "id": "dry-qa-003",
  "chapter": "drying",
  "category": "qanda",
  "en": "Product and evaporation: identify the moisture basis; convert between w and X; find Gs; then find G2 and W.",
  "zh": "产品与蒸发量 product and evaporation：判断含水基准 → w、X 换算 → 求 Gs → 求 G2 与 W。",
  "note": "关键检查：不能把 G1(w1−w2) 当通用蒸发量；产品仍可能含水。",
  "formula": null,
  "source": "22 考试常见题型的计算顺序"
 },
 {
  "id": "dry-qa-004",
  "chapter": "drying",
  "category": "qanda",
  "en": "Air requirement: obtain H1 and H2, given or by solving simultaneously; compute L=W/(H2−H1); convert to humid-air mass and volume when needed.",
  "zh": "空气用量 air requirement：已知或联立求 H1、H2 → L=W/(H2−H1) → 需要时算湿风质量和体积。",
  "note": "关键检查：L 为干空气；qV 取对应状态 vH；不可用相对湿度差。",
  "formula": null,
  "source": "22 考试常见题型的计算顺序"
 },
 {
  "id": "dry-qa-005",
  "chapter": "drying",
  "category": "qanda",
  "en": "Heat and steam requirement: first fix the air states; compute the solid enthalpies Is at both ends; write the preheater, dryer or overall-boundary balances separately; then find Q and D.",
  "zh": "系统耗热与蒸汽 heat and steam requirement：先定空气各状态 → 各端 Is → 分别列预热器、干燥器或总边界 → 求 Q 与 D。",
  "note": "关键检查：相同 r0 与焓基准；湿物料含水变化；热损失是否已计算。",
  "formula": null,
  "source": "22 考试常见题型的计算顺序"
 },
 {
  "id": "dry-qa-006",
  "chapter": "drying",
  "category": "qanda",
  "en": "Exhaust recirculation: first specify the dry-basis recycle ratio; find Hm and Im by mixing; preheat; then make the net water balance inside the dryer and over the whole system.",
  "zh": "废气循环 exhaust recirculation：先明确干基循环比例 → 混合求 Hm、Im → 预热 → 干燥器内与整体净水衡算。",
  "note": "关键检查：总循环风量、新鲜风量与排出量不能混为一个 L。",
  "formula": null,
  "source": "22 考试常见题型的计算顺序"
 },
 {
  "id": "dry-qa-007",
  "chapter": "drying",
  "category": "qanda",
  "en": "Drying time: unify all moisture contents on the dry basis X; find the batch bone-dry mass Ms and area S; locate X1 and X2 relative to Xc and Xe; then integrate by segments.",
  "zh": "干燥时间 drying time：统一干基 X → 求批量 Ms 与面积 S → 判断 X1、X2 相对 Xc、Xe 的位置 → 分段积分。",
  "note": "关键检查：kg/s 与 kg；速率的秒／小时；预热时间；线性降速假设。",
  "formula": null,
  "source": "22 考试常见题型的计算顺序"
 },
 {
  "id": "dry-qa-008",
  "chapter": "drying",
  "category": "qanda",
  "en": "Drying-rate curve: obtain X(τ) by weighing; get U from the interval slopes; find the plateau and Xc; estimate the time by integrating 1/U.",
  "zh": "实验速率曲线 drying-rate curve：称重得 X(τ) → 区间斜率得 U → 找平台与 Xc → 由 1/U 积分估计时间。",
  "note": "关键检查：导数放大噪声；两侧受热时有效面积；不能无说明伪造平台或平衡点。",
  "formula": null,
  "source": "22 考试常见题型的计算顺序"
 },
 {
  "id": "dry-pitfall-001",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: H is the mass percentage of water in the humid air. In fact H is based on bone-dry air, and the water-vapor mass fraction is H/(1+H).",
  "zh": "容易混淆的说法：H 是水占湿空气的质量百分比。正确理解或适用条件：H 以绝干空气为分母；水蒸气质量分数为 H/(1+H)。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-002",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: φ=H/Hs, so φ does not change on heating. They are generally unequal; when air is heated at constant P and constant H, ps rises and φ falls.",
  "zh": "容易混淆的说法：φ=H/Hs，所以 φ 不随加热改变。正确理解或适用条件：一般不等；定压等 H 加热时 ps 上升，φ 下降。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-003",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: the reciprocal of the humid volume is the humid-air density. In fact ρha=(1+H)/vH; the difference in basis gives an extra factor.",
  "zh": "容易混淆的说法：湿比容的倒数就是湿空气密度。正确理解或适用条件：ρha=(1+H)/vH；基准不同导致多一个因子。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-004",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: the wet-bulb temperature is the adiabatic-saturation temperature of any system. They are approximately equal under common air–water conditions; the thermodynamic process differs from the steady-state rate process.",
  "zh": "容易混淆的说法：湿球就是任意体系的绝热饱和温度。正确理解或适用条件：空气—水常见条件下近似相等；热力学过程和稳态速率过程不同。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-005",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: H and the dew point are two independent parameters that fix the state. At given P the two are related to each other, so one more independent parameter is needed.",
  "zh": "容易混淆的说法：用 H 与露点作为两个独立参数定状态。正确理解或适用条件：给定 P 后两者互相关联，还需要另一个独立参数。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-006",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: the word 'adiabatic' alone makes I1=I2. The material enthalpy change, heat supply and heat loss terms must also be handled.",
  "zh": "容易混淆的说法：“绝热”一词足以令 I1=I2。正确理解或适用条件：还须处理物料焓变化、补热与热损失等项。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-007",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: θ1=θ2 makes the moist-solid enthalpies equal. If X1≠X2, the water term of Is changes, so the enthalpies may still differ.",
  "zh": "容易混淆的说法：θ1=θ2 就能令湿料焓相等。正确理解或适用条件：如果 X1≠X2，Is 的含水项改变，焓仍可能不同。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-008",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: every moist-solid enthalpy difference uses the same cm times the temperature difference. Compute (cs+Xcw)θ at each end separately; a fixed cm is used only in an explicitly simplified model.",
  "zh": "容易混淆的说法：所有湿料焓差都用同一个 cm 乘温差。正确理解或适用条件：应分别算 (cs+Xcw)θ；固定 cm 只在明确简化模型下使用。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-009",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: the 2490 in the air enthalpy formula is the exact latent heat at 0 °C. It is the numerical convention used in the lecture; accurate pure-water properties must be looked up in tables, and one consistent enthalpy-correlation constant must be used throughout the problem.",
  "zh": "容易混淆的说法：空气焓式的 2490 是精确的零度潜热。正确理解或适用条件：这是课件所用数值口径；精确纯水物性需查表，整题统一焓关联常数。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-010",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: water removal W=G1(w1−w2). The wet-material total flow changes; use the D28 form with the 1−w2 denominator.",
  "zh": "容易混淆的说法：水量 W=G1(w1−w2)。正确理解或适用条件：湿料总量改变；应使用 D28 中带 1−w2 分母的式子。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-011",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: free moisture is unbound moisture. The former is classified by removability in a specified environment; the latter by the equilibrium vapor pressure.",
  "zh": "容易混淆的说法：自由水分就是非结合水分。正确理解或适用条件：前者由指定环境可除去性划分，后者按平衡蒸气压划分。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-012",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: Xc and Xe are the same 'end point of drying'. Xc is the rate turning point; Xe is the equilibrium moisture content for the corresponding environment.",
  "zh": "容易混淆的说法：Xc 与 Xe 是同一个“干燥终点”。正确理解或适用条件：Xc 是速率转折点；Xe 是相应环境的平衡含水量。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-013",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: in the constant-rate period the material temperature equals the hot-air dry-bulb temperature. For a common wet surface under pure-convection constant-rate drying it is closer to the wet-bulb temperature.",
  "zh": "容易混淆的说法：恒速段物料温度等于热风干球温度。正确理解或适用条件：常见湿表面纯对流恒速段更接近湿球温度。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-014",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: the falling-rate period evaporates only bound water and air conditions have no effect at all. Other transport processes may still exist; air conditions can affect the rate indirectly through equilibrium and boundary transfer.",
  "zh": "容易混淆的说法：降速段只蒸发结合水，空气条件完全无影响。正确理解或适用条件：可能仍有其他迁移过程；空气条件能通过平衡和边界传递间接影响速率。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-015",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: Xe is not given, so set it to zero. Unknown does not mean negligible; Xe should be kept, especially when the final moisture content is close to it.",
  "zh": "容易混淆的说法：Xe 没给就直接令它为零。正确理解或适用条件：未知不等于可忽略；接近最终含水量时尤其需保留 Xe。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-016",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: any falling-rate curve uses one logarithmic time formula. Only the linear U–X model has that form; other curves need the corresponding model or integration.",
  "zh": "容易混淆的说法：任意降速曲线都用一个对数时间式。正确理解或适用条件：仅线性 U–X 模型有该形式；其他曲线用相应模型或积分。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-017",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: directly applying the empirical coefficients 0.0204 or 1.17. Dimensional coefficients depend on the units, the mass-velocity definition and the geometry; do not substitute them blindly when the original page gives insufficient information.",
  "zh": "容易混淆的说法：直接套经验式的 0.0204 或 1.17。正确理解或适用条件：有量纲系数依赖单位、质量速度定义与几何；原页信息不足时不能盲目代入。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 },
 {
  "id": "dry-pitfall-018",
  "chapter": "drying",
  "category": "pitfall",
  "en": "Wrong claim: mixing up the rotary dryer and the drum dryer as the same equipment. Their main contact and heating modes differ; also, the standard English for the spray dryer is spray, not spay.",
  "zh": "容易混淆的说法：把转筒 rotary 和滚筒 drum 混为同物。正确理解或适用条件：两者主要接触、供热方式不同；喷雾标准英文为 spray，不是 spay。",
  "note": "",
  "formula": null,
  "source": "23 高频易错点与课件近似核对"
 }
];
})();
