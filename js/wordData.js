const WordRoots = [
  {
    id: 1,
    root: "氧化还原电势 (Redox Potential)",
    origin: "核心理论",
    meaning: "衡量物质失去或获得电子倾向的热力学参数",
    description: "氧化还原电势是电化学中最核心的参数之一，表示一个半反应在标准条件下相对于标准氢电极的电势。正值表示氧化剂，负值表示还原剂。该电势决定了电子转移的方向和驱动力，是理解腐蚀、电池、光合作用等众多现象的基础。Eh-pH图（Pourbaix图）被广泛用于预测金属在水环境中的稳定性和腐蚀产物。",
    examples: [
      { word: "Fe³⁺/Fe²⁺电对", meaning: "铁离子的氧化还原电势", breakdown: { root: "Redox Potential" }, explanation: "Fe³⁺ + e⁻ ⇌ Fe²⁺的标准电势为+0.77V，该电势决定了Fe²⁺在含氧水溶液中的稳定性。" },
      { word: "O₂/H₂O电对", meaning: "氧气还原为水的电势", breakdown: { root: "Redox Potential" }, explanation: "O₂ + 4H⁺ + 4e⁻ ⇌ 2H₂O的标准电势为+1.23V，是自然界中最强的氧化剂之一。" },
      { word: "Cr₂O₇²⁻/Cr³⁺电对", meaning: "重铬酸根还原为铬离子的电势", breakdown: { root: "Redox Potential" }, explanation: "Cr₂O₇²⁻ + 14H⁺ + 6e⁻ ⇌ 2Cr³⁺ + 7H₂O的电势为+1.33V，是常用的强氧化剂。" }
    ],
    quiz: { question: "以下哪种电对的氧化能力最强？", options: ["Fe³⁺/Fe²⁺ (+0.77V)", "O₂/H₂O (+1.23V)", "MnO₄⁻/Mn²⁺ (+1.51V)", "Cl₂/Cl⁻ (+1.36V)"], correctAnswer: 2 }
  },
  {
    id: 2,
    root: "点蚀电位 (Pitting Potential)",
    origin: "腐蚀类型",
    meaning: "金属从钝化态转变为点蚀态的临界电位",
    description: "点蚀电位（E_pit）是衡量金属抗点蚀能力的关键参数。当电位高于E_pit时，金属表面钝化膜被破坏，局部形成蚀孔。E_pit越正，金属抗点蚀能力越强。该参数通过动电位极化曲线测定。点蚀是最危险的腐蚀形式之一，隐蔽性强、扩展迅速，往往在造成严重损害前难以察觉。",
    examples: [
      { word: "304不锈钢点蚀", meaning: "Cl⁻诱导的304不锈钢点蚀行为", breakdown: { root: "Pitting Potential" }, explanation: "在含Cl⁻环境中，304不锈钢的E_pit约为+0.2V（SCE）。当电位超过此值，钝化膜破裂形成蚀孔。" },
      { word: "铝合金AA7075点蚀", meaning: "高强度铝合金的局部腐蚀敏感性", breakdown: { root: "Pitting Potential" }, explanation: "AA7075-T6的E_pit约为-0.15V（SCE），低于304不锈钢。其点蚀起源于MgZn₂沉淀相与铝基体的电偶效应。" },
      { word: "E_pit与E_protection", meaning: "点蚀电位与保护电位的区别", breakdown: { root: "Pitting Potential" }, explanation: "E_protection是将点蚀重新钝化的电位，必须比E_pit更负。阴极保护电位应控制在E_protection以下。" }
    ],
    quiz: { question: "点蚀电位E_pit越正，意味着什么？", options: ["金属更容易被腐蚀", "金属抗点蚀能力越强", "钝化膜越厚", "腐蚀速度越快"], correctAnswer: 1 }
  },
  {
    id: 3,
    root: "极化曲线 (Polarization Curve)",
    origin: "电化学测试",
    meaning: "描述电极电位与极化电流密度关系的曲线",
    description: "极化曲线是电化学腐蚀研究中最基本的工具。通过外加电流或电位，测量电极的响应，获得阳极极化曲线和阴极极化曲线。从极化曲线可以提取：腐蚀电流密度（i_corr）、腐蚀电位（E_corr）、塔菲尔斜率（β_a、β_c）、钝化区间、点蚀电位等关键参数。",
    examples: [
      { word: "阳极极化曲线", meaning: "金属阳极溶解过程的电位-电流关系", breakdown: { root: "Polarization Curve" }, explanation: "在活态溶解区，电流随电位增加呈指数上升（塔菲尔区）；达到钝化区后，电流基本恒定；过钝化区电流再次上升。" },
      { word: "阴极氧还原极化曲线", meaning: "溶解氧还原过程的动力学特征", breakdown: { root: "Polarization Curve" }, explanation: "氧还原受扩散控制时，极化曲线出现极限电流平台。平台电流大小与氧扩散系数、溶液流速相关。" },
      { word: "循环极化曲线", meaning: "用于评价点蚀萌生与再钝化", breakdown: { root: "Polarization Curve" }, explanation: "正向扫描记录点蚀电位E_pit，反向扫描记录再钝化电位E_repass。回滞环面积反映点蚀扩展程度。" }
    ],
    quiz: { question: "极化曲线中，腐蚀电位E_corr代表什么状态？", options: ["金属完全不腐蚀", "阴阳极反应速率相等", "电流为零", "钝化膜完全形成"], correctAnswer: 1 }
  },
  {
    id: 4,
    root: "钝化膜 (Passive Film)",
    origin: "腐蚀防护",
    meaning: "金属表面自发形成的薄而致密的氧化层，显著降低腐蚀速率",
    description: "钝化膜是某些金属（Cr、Al、Ti等）在特定环境下自发形成的保护性氧化层，厚度通常为1-10nm，却能将腐蚀速率降低数个数量级。钝化膜的保护机制包括：物理屏障效应（阻止离子扩散）、半导体特性（形成空间电荷层）、自修复能力（在损伤处再钝化）。",
    examples: [
      { word: "不锈钢的Cr₂O₃钝化膜", meaning: "铬在不锈钢表面形成的钝化层", breakdown: { root: "Passive Film" }, explanation: "Cr含量>12%时，不锈钢表面形成富Cr₂O₃钝化膜，P/B比约为2.0，致密且附着力强，提供优异耐蚀性。" },
      { word: "铝合金的Al₂O₃钝化膜", meaning: "铝表面天然氧化层的保护机制", breakdown: { root: "Passive Film" }, explanation: "Al在空气中自发形成5nm厚的非晶Al₂O₃膜，P/B比1.65，致密但薄。阳极氧化可将其厚度增至25-150μm。" },
      { word: "钛合金的TiO₂钝化膜", meaning: "钛表面氧化膜的优异生物相容性", breakdown: { root: "Passive Film" }, explanation: "Ti在空气中形成10nm以下的TiO₂钝化膜，化学稳定性极好，是植入材料的理想选择。" }
    ],
    quiz: { question: "钝化膜为什么能降低金属的腐蚀速率？", options: ["增加金属硬度", "形成物理屏障阻止离子扩散", "改变金属晶体结构", "提高金属导电性"], correctAnswer: 1 }
  },
  {
    id: 5,
    root: "电化学阻抗谱 (EIS)",
    origin: "电化学测试",
    meaning: "交流阻抗技术，通过频率响应分析电极界面结构与反应动力学",
    description: "电化学阻抗谱（EIS）是研究腐蚀机理和涂层保护的重要技术。通过在直流电位上叠加小幅交流扰动信号（通常5-10mV），测量阻抗的幅值和相位随频率的变化。EIS数据通常用Bode图和Nyquist图表示，可通过等效电路拟合获得溶液电阻、电荷转移电阻、物质传递阻抗等参数。",
    examples: [
      { word: "涂层EIS评价", meaning: "利用EIS评价有机涂层的防护性能", breakdown: { root: "EIS" }, explanation: "好涂层的低频阻抗|Z|可达10^9-10^10 Ω·cm²；涂层失效时，低频阻抗下降至10^6 Ω·cm²以下。" },
      { word: "R_ct与腐蚀速率", meaning: "电荷转移电阻与腐蚀动力学的关联", breakdown: { root: "EIS" }, explanation: "R_ct与腐蚀电流i_corr成反比：i_corr = B/R_ct。R_ct越大，腐蚀速率越低。" },
      { word: "Warburg阻抗", meaning: "物质传递控制过程的特征阻抗", breakdown: { root: "EIS" }, explanation: "当腐蚀由氧扩散控制时，EIS在低频区出现45°Warburg直线，反映浓差极化。" }
    ],
    quiz: { question: "EIS测试中，低频区高阻抗值通常表示什么？", options: ["腐蚀速率很高", "样品电容很大", "防护性能良好", "电极反应很快"], correctAnswer: 2 }
  },
  {
    id: 6,
    root: "腐蚀电流密度 (i_corr)",
    origin: "腐蚀评价",
    meaning: "单位面积上的腐蚀电流，反映腐蚀速率的标准化参数",
    description: "腐蚀电流密度（i_corr）是评价腐蚀速率最直接的电化学参数，单位通常为μA/cm²或mm/yr。通过极化电阻法或塔菲尔外推法从极化曲线获取。i_corr与腐蚀速率的转换基于法拉第定律。工程中常将i_corr转换为年腐蚀深度（mm/year）来评估设备寿命。通常i_corr<0.1μA/cm²表示优异耐蚀性，>10μA/cm²表示严重腐蚀。",
    examples: [
      { word: "不锈钢i_corr典型值", meaning: "304不锈钢在3.5%NaCl中的腐蚀电流", breakdown: { root: "i_corr" }, explanation: "304不锈钢在3.5%NaCl溶液中的i_corr约为0.05-0.5μA/cm²，对应腐蚀速率约0.005-0.05mm/年。" },
      { word: "i_corr与寿命预测", meaning: "利用腐蚀电流密度预测设备使用寿命", breakdown: { root: "i_corr" }, explanation: "某油套管钢i_corr测得2.3μA/cm²，对应腐蚀速率0.27mm/年。壁厚12mm的套管剩余寿命约20年。" },
      { word: "LPR连续监测", meaning: "线性极化电阻技术实时监测i_corr", breakdown: { root: "i_corr" }, explanation: "LPR技术通过在E_corr±10mV范围内扫描，根据R_p = ΔE/ΔI计算极化电阻R_p，再由Stern-Geary公式得到i_corr。" }
    ],
    quiz: { question: "腐蚀电流密度i_corr越大，意味着什么？", options: ["腐蚀速率越低", "腐蚀速率越高", "钝化膜越厚", "金属越难被氧化"], correctAnswer: 1 }
  },
  {
    id: 7,
    root: "缝隙腐蚀 (Crevice Corrosion)",
    origin: "腐蚀类型",
    meaning: "发生在金属与非金属狭窄缝隙内的集中腐蚀",
    description: "缝隙腐蚀是金属在缝隙内（如垫片、沉积物、涂层破损处）发生的局部腐蚀。当缝隙宽度<0.1mm时，缝隙内溶液流动性差，氧含量低，形成氧浓差电池。缝隙内金属作为阳极优先溶解，外部金属作为阴极。Cl⁻迁移进入缝隙维持电中性，形成自催化酸化循环。",
    examples: [
      { word: "法兰连接处缝隙腐蚀", meaning: "管道法兰密封面的缝隙腐蚀案例", breakdown: { root: "Crevice Corrosion" }, explanation: "法兰间隙约0.1mm，在海水中运行3年后，缝隙内腐蚀深度达2mm。缝隙内Cl⁻浓度是主体的10倍，pH降至2-3。" },
      { word: "涂层下缝隙腐蚀", meaning: "有机涂层剥离后的基体腐蚀", breakdown: { root: "Crevice Corrosion" }, explanation: "涂层剥离处形成宏观缝隙，剥开线位置最严重。涂层下的腐蚀产物积累产生渗透压，进一步加速涂层剥离。" },
      { word: "焊接接头缝隙腐蚀", meaning: "不锈钢焊接热影响区的缝隙腐蚀敏感性", breakdown: { root: "Crevice Corrosion" }, explanation: "焊缝的枝晶结构形成微缝隙。敏化处理后，晶界析出Cr₂₃C₆，晶界成为阳极。" }
    ],
    quiz: { question: "缝隙腐蚀的萌生电位通常与点蚀电位相比如何？", options: ["更高", "更低", "相等", "无法比较"], correctAnswer: 1 }
  },
  {
    id: 8,
    root: "应力腐蚀开裂 (SCC)",
    origin: "腐蚀类型",
    meaning: "在拉应力和特定腐蚀介质协同作用下发生的脆性断裂",
    description: "应力腐蚀开裂（SCC）是金属在特定介质中承受拉应力时发生的低应力脆断现象，需要三个条件同时满足：特定合金（如奥氏体不锈钢+Cl⁻）、特定介质、足够的拉应力。SCC分为阳极溶解型和氢致开裂型。裂纹扩展速率约0.1-10mm/小时。SCC危险性极高，往往在应力远低于屈服强度的情况下发生断裂。",
    examples: [
      { word: "不锈钢+Cl⁻的SCC", meaning: "304不锈钢在氯化物溶液中的应力腐蚀开裂", breakdown: { root: "SCC" }, explanation: "304不锈钢在>50°C、>100ppm Cl⁻环境中易发生SCC。裂纹沿晶界扩展（IGSCC），断口呈冰糖状。" },
      { word: "核电站高温水的SCC", meaning: "高温水环境中不锈钢的应力腐蚀", breakdown: { root: "SCC" }, explanation: "304/316不锈钢在290°C高温水中，即使低至1ppb的Cl⁻也会引发SCC。" },
      { word: "SCC裂纹扩展速率", meaning: "应力腐蚀裂纹的时间依赖性扩展", breakdown: { root: "SCC" }, explanation: "SCC裂纹扩展分为三个阶段：萌生期、扩展期（K_ISCC<K<K_IC）、失稳期（K>K_IC快速断裂）。" }
    ],
    quiz: { question: "应力腐蚀开裂（SCC）需要同时满足几个条件？", options: ["1个", "2个", "3个", "4个"], correctAnswer: 2 }
  },
  {
    id: 9,
    root: "晶间腐蚀 (Intergranular Corrosion)",
    origin: "腐蚀类型",
    meaning: "沿金属晶界优先腐蚀的局部腐蚀现象",
    description: "晶间腐蚀（IGC）是腐蚀沿晶界优先发展的现象，导致晶粒间结合力丧失，材料力学性能急剧下降。典型机制是晶界析出相（如Cr₂₃C₆碳化物）造成晶界附近Cr贫化（<12%），贫铬区成为阳极而优先溶解。敏化（450-850°C停留）与高碳含量（>0.03%）是奥氏体不锈钢晶间腐蚀的主要原因。",
    examples: [
      { word: "焊缝热影响区的IGC", meaning: "焊缝附近敏化区的晶间腐蚀", breakdown: { root: "IGC" }, explanation: "焊接时，热影响区在450-850°C停留，Cr₂₃C₆沿晶界析出。晶界附近Cr含量可降至5-8%。" },
      { word: "EPR法评价敏化度", meaning: "电化学动电位再活化技术定量表征", breakdown: { root: "IGC" }, explanation: "EPR试验记录再活化电流I_r与正向电流I_a之比。r=I_r/I_a>1%表示明显敏化，>5%表示严重敏化。" },
      { word: "低碳不锈钢的抗IGC", meaning: "304L/316L低碳牌号的晶间腐蚀改善", breakdown: { root: "IGC" }, explanation: "碳含量降至<0.03%后，Cr₂₃C₆析出量不足以形成连续贫铬区，适用于需焊接的厚板结构。" }
    ],
    quiz: { question: "不锈钢晶间腐蚀的根本原因是什么？", options: ["晶粒尺寸太大", "晶界附近铬含量降低", "碳含量过高直接腐蚀", "温度过高导致熔化"], correctAnswer: 1 }
  },
  {
    id: 10,
    root: "均匀腐蚀 (General Corrosion)",
    origin: "腐蚀类型",
    meaning: "在整个金属表面以近似相同速率进行的腐蚀",
    description: "均匀腐蚀（也称为全面腐蚀）是金属与环境反应在全部暴露表面均匀进行的腐蚀类型，腐蚀产物平铺在表面。均匀腐蚀虽然影响面积大，但可预测、可防护。均匀腐蚀速率通常以mm/year或mpy表示。工程上允许一定程度的均匀腐蚀（设计余量），但通过材料选择、表面处理和环境控制可显著降低腐蚀速率。",
    examples: [
      { word: "碳钢在大气中的均匀腐蚀", meaning: "碳钢在不同大气环境中的腐蚀速率差异", breakdown: { root: "General Corrosion" }, explanation: "碳钢在干燥农村大气中腐蚀速率约10-20μm/年，在潮湿工业大气中可达200μm/年，在海洋大气中可达300μm/年。" },
      { word: "均匀腐蚀的重量法评价", meaning: "通过失重法准确测量均匀腐蚀速率", breakdown: { root: "General Corrosion" }, explanation: "腐蚀速率CR=(K×W)/(A×T×ρ)，K=87600（单位转换常数），W为失重(g)，A为面积(cm²)，T为时间(h)，ρ为密度。" },
      { word: "均匀腐蚀与局部腐蚀对比", meaning: "两种腐蚀模式的风险评估差异", breakdown: { root: "General Corrosion" }, explanation: "均匀腐蚀：可预测、可检测、危害相对较低。局部腐蚀：难预测、难检测、危害极高。" }
    ],
    quiz: { question: "均匀腐蚀相比局部腐蚀，以下说法正确的是？", options: ["更难预测和检测", "危害性更大", "可以通过重量法准确评估", "导致材料突然断裂"], correctAnswer: 2 }
  },
  {
    id: 11,
    root: "腐蚀电位-pH图 (Pourbaix Diagram)",
    origin: "腐蚀理论",
    meaning: "表示金属在水溶液中的热力学稳定区域与腐蚀倾向的关系图",
    description: "Pourbaix图（E-pH图）是根据热力学数据绘制的电位-pH平衡图，将水溶液分为腐蚀区（金属热力学不稳定）、免蚀区（金属热力学稳定）和钝化区（形成稳定腐蚀产物膜）。该图仅考虑热力学，不涉及动力学因素。对于Fe-H₂O体系，E<0.0V时Fe稳定（免蚀区）；E>0.77V时Fe³⁺稳定（腐蚀区）；pH>~4时，Fe₂O₃/Fe₃O₄形成（钝化区）。",
    examples: [
      { word: "Fe-H₂O系统的Pourbaix图", meaning: "铁在水环境中的热力学稳定区域分析", breakdown: { root: "Pourbaix Diagram" }, explanation: "E<-0.62V：Fe免蚀（阴极保护区间）；-0.62V<E<0.77V：Fe₂⁺/Fe₃⁺溶解（腐蚀）；pH>~4：Fe₂O₃/Fe₃O₄钝化。" },
      { word: "Al-H₂O系统的Pourbaix图", meaning: "铝在水环境中的特殊热力学行为", breakdown: { root: "Pourbaix Diagram" }, explanation: "Al在E>-1.8V时Al³⁺或AlO₂⁻总是稳定，无免蚀区。但Al₂O₃在pH 4-9范围内热力学稳定，形成钝化膜。" },
      { word: "Pourbaix图的工程应用", meaning: "如何利用E-pH图指导防腐设计", breakdown: { root: "Pourbaix Diagram" }, explanation: "阴极保护设计：电位降至免蚀区即可完全防蚀（如Fe需E<-0.62V）；阳极保护设计：控制电位进入钝化区。" }
    ],
    quiz: { question: "Pourbaix图中的\"免蚀区\"表示什么含义？", options: ["金属完全不与水反应", "金属在热力学上稳定不腐蚀", "金属表面形成钝化膜", "腐蚀速率非常低"], correctAnswer: 1 }
  },
  {
    id: 12,
    root: "极化电阻 (Polarization Resistance)",
    origin: "电化学参数",
    meaning: "电极在腐蚀电位附近对电流的阻碍能力，与腐蚀速率成反比",
    description: "极化电阻（R_p）是极化曲线在E_corr处斜率的倒数，反映电极对腐蚀反应的阻力。R_p越大，腐蚀速率越低。根据Stern-Geary公式：i_corr = B/R_p。B=β_aβ_c/(2.303(β_a+β_c))为常数。R_p法（线性极化法）的优点是测量快速（几秒到几分钟）、不破坏样品、可连续在线监测。",
    examples: [
      { word: "LPR传感器在线监测", meaning: "线性极化电阻技术的工业腐蚀监测应用", breakdown: { root: "Polarization Resistance" }, explanation: "LPR探针插入管道，在E_corr±10mV扫描，测得R_p后换算为i_corr。R_p从500kΩ·cm²降至50kΩ·cm²预示腐蚀加剧。" },
      { word: "Stern-Geary常数的确定", meaning: "β_a和β_c的测定与B值计算", breakdown: { root: "Polarization Resistance" }, explanation: "通过强极化区塔菲尔外推确定β_a和β_c。对于均匀腐蚀体系，B值通常为20-30mV（酸性）或26mV（中性）。" },
      { word: "R_p的局限性", meaning: "极化电阻法不适用的情况分析", breakdown: { root: "Polarization Resistance" }, explanation: "氧扩散控制腐蚀：极化曲线在低电位区出现非线性，R_p增大但腐蚀速率实际不变。" }
    ],
    quiz: { question: "极化电阻R_p越大，意味着腐蚀速率如何？", options: ["越高", "越低", "不变", "先升后降"], correctAnswer: 1 }
  },
  {
    id: 13,
    root: "缓蚀剂 (Corrosion Inhibitor)",
    origin: "防腐方法",
    meaning: "少量添加即能有效降低金属腐蚀速率的化学物质",
    description: "缓蚀剂是通过吸附或成膜作用，在金属表面形成保护层，抑制腐蚀电化学反应。按作用机理分为：阳极缓蚀剂（形成钝化膜，如铬酸盐、硝酸盐）、阴极缓蚀剂（形成沉淀膜，如聚磷酸盐、锌盐）、混合型缓蚀剂（同时抑制阴阳极，如有机胺类）。缓蚀效率IE(%) = (i_corr - i_inh)/i_corr × 100%。",
    examples: [
      { word: "咪唑啉衍生物缓蚀剂", meaning: "高效有机缓蚀剂在油气田的应用", breakdown: { root: "Inhibitor" }, explanation: "咪唑啉类缓蚀剂吸附在钢表面形成疏水膜，缓蚀效率可达95%以上。" },
      { word: "钼酸盐缓蚀剂", meaning: "环保型阳极缓蚀剂替代铬酸盐", breakdown: { root: "Inhibitor" }, explanation: "钼酸盐在氧存在下在钢铁表面形成Fe₂(MoO₄)₃保护膜，缓蚀效率约80-90%。无毒环保。" },
      { word: "缓蚀剂的协同效应", meaning: "两种缓蚀剂联合使用时的增强作用", breakdown: { root: "Inhibitor" }, explanation: "Zn²⁺+聚磷酸盐联合使用，缓蚀效率>>各自单独使用之和。相互促进成膜。" }
    ],
    quiz: { question: "缓蚀剂的缓蚀效率IE达到多少可以认为高效？", options: ["IE > 30%", "IE > 50%", "IE > 80%", "IE > 95%"], correctAnswer: 2 }
  },
  {
    id: 14,
    root: "氢脆 (Hydrogen Embrittlement)",
    origin: "腐蚀失效",
    meaning: "氢原子渗入金属导致材料脆性增加和开裂风险升高的现象",
    description: "氢脆是氢致材料力学性能退化（强度、韧性下降）和开裂的总称。氢的来源包括：腐蚀反应析氢（酸性环境、阴极保护过保护）、焊接过程（焊缝吸氢）、电镀工艺（析氢夹带）。氢在金属中以原子态存在，扩散至应力集中处聚集形成H₂分子，产生巨大内压力。氢脆特点：延迟断裂、低应力破坏、无明显宏观变形。",
    examples: [
      { word: "高强度钢的氢脆", meaning: "高强度马氏体钢对氢脆高度敏感", breakdown: { root: "Hydrogen Embrittlement" }, explanation: "抗拉强度>1000MPa的高强度钢对氢脆极敏感。氢含量>2ppm时，断面收缩率可降至<10%。" },
      { word: "阴极保护过度引发的氢脆", meaning: "过负电位导致高强度套管钢氢脆失效", breakdown: { root: "Hydrogen Embrittlement" }, explanation: "某气田套管钢施加-1.1V（CSE）阴极保护，3个月后发生脆断。氢含量达3.2ppm。" },
      { word: "氢脆的预防措施", meaning: "工程中防止氢脆的设计要点", breakdown: { root: "Hydrogen Embrittlement" }, explanation: "控制阴极保护电位（避免<-0.9V CSE）；选用低强度钢或氢脆不敏感材料；焊接后进行去氢热处理（250°C×2h）。" }
    ],
    quiz: { question: "氢脆断裂的典型特征是什么？", options: ["大量宏观变形", "断裂需要很长时间", "延迟断裂和低应力破坏", "只在高温下发生"], correctAnswer: 2 }
  },
  {
    id: 15,
    root: "腐蚀疲劳 (Corrosion Fatigue)",
    origin: "腐蚀类型",
    meaning: "腐蚀介质与循环应力协同作用下引起的材料过早断裂",
    description: "腐蚀疲劳是金属在腐蚀环境和循环应力共同作用下产生的失效形式，表现为S-N曲线（应力-循环次数曲线）显著下降，且不存在疲劳极限（无水平渐近线）。腐蚀疲劳的机理包括：蚀孔应力集中（裂纹从蚀孔萌生）、氢脆（腐蚀反应产生的氢原子促进裂纹扩展）。腐蚀疲劳裂纹通常为穿晶型。",
    examples: [
      { word: "海水环境中的腐蚀疲劳", meaning: "海洋结构钢在浪溅区的腐蚀疲劳问题", breakdown: { root: "Corrosion Fatigue" }, explanation: "海洋平台钢在浪溅区同时承受循环载荷和海水腐蚀，腐蚀疲劳强度比大气中下降40-60%。" },
      { word: "腐蚀疲劳S-N曲线特征", meaning: "腐蚀疲劳与空气疲劳的S-N曲线差异", breakdown: { root: "Corrosion Fatigue" }, explanation: "空气疲劳存在疲劳极限（水平渐近线）；腐蚀疲劳无疲劳极限，应力振幅即使很低也会断裂。" },
      { word: "腐蚀疲劳裂纹扩展", meaning: "腐蚀疲劳裂纹的Paris区扩展行为", breakdown: { root: "Corrosion Fatigue" }, explanation: "腐蚀疲劳裂纹扩展可分为三个阶段：近门槛区（腐蚀加速裂纹萌生）、Paris区（da/dN大幅增加）、快速断裂区。" }
    ],
    quiz: { question: "腐蚀疲劳相比普通空气疲劳，典型特征是什么？", options: ["存在明显的疲劳极限", "S-N曲线无水平渐近线", "断裂需要更大应力", "裂纹扩展速率更低"], correctAnswer: 1 }
  },
  {
    id: 16,
    root: "脱合金腐蚀 (Dealloying)",
    origin: "腐蚀类型",
    meaning: "合金中活泼组元选择性溶解，只留下惰性组元形成多孔结构",
    description: "脱合金腐蚀（又称选择性浸出）是指二元或多组元合金中某一更活泼的组元被优先溶解，留下富集惰性组元的海绵状或多孔结构。最典型的例子是灰铸铁的石墨化（Fe被溶解留下石墨网络）和黄铜的脱锌（Zn被溶解留下Cu）。脱合金后材料强度大幅下降，但宏观形状不变，具有很大隐蔽性。",
    examples: [
      { word: "黄铜脱锌腐蚀", meaning: "黄铜中锌的选择性溶解现象", breakdown: { root: "Dealloying" }, explanation: "普通黄铜在含Cl⁻水中易发生脱锌，Zn被选择性溶解留下Cu的多孔结构。表面发红（铜的颜色）、强度急剧下降。添加As、P可有效抑制。" },
      { word: "灰铸铁石墨化", meaning: "灰铸铁中铁的选择性腐蚀留下石墨网络", breakdown: { root: "Dealloying" }, explanation: "灰铸铁在弱酸性或中性土壤中发生石墨化，Fe被腐蚀留下石墨网络。常见于埋地管道的50年以上老铸铁管。" },
      { word: "青铜的脱锡腐蚀", meaning: "铜锡合金中锡的选择性溶解", breakdown: { root: "Dealloying" }, explanation: "Cu-Sn合金在某些环境下Sn被优先溶解，留下多孔铜骨架。古代青铜器常见的表面粗糙、强度下降现象往往与脱锡腐蚀有关。" }
    ],
    quiz: { question: "脱合金腐蚀后材料的典型特征是什么？", options: ["表面变亮", "强度大幅下降但形状不变", "产生磁性", "硬度增加"], correctAnswer: 1 }
  }
];
