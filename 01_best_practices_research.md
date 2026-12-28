# 分子轨道互动教学实践调研

2026-12-28 · 公开网页与仓库检索 · 配套 [离线实验室](index.html)｜[学习手册](02_study_guide.md)

**建议以一次可以验证的预测组织每次学习。** 先猜 O₂ 的两枚电子如何排布，再看点云与能级，最后用磁性或光谱反驳错误解释。对毕业多年、想重新建立物理直觉的化学学习者，第一屏最值得保留的是相位开关和排布选择。等学习者能预判结果，再展开公式与测量边界。

## 一、八个值得复用的项目与资源

检索覆盖 GitHub 仓库与示例、课程网页、光谱工具说明和社区讨论。按“能否让人操作一个变量、观察结果、检验解释”筛选。星标仅记录本次 GitHub 页显示的约数，不能代表教学效果。以下“采用方式”均是本实验室的设计判断，未移植第三方代码，也未安装测试这些项目。

|资源与可核查事实|采用方式|使用边界|
|---|---|---|
|[ChemTube3D · Oxygen](https://www.chemtube3d.com/molecular-orbitals-in-oxygen/) 用氧的 π* 半占、洪特规则与三重态串起顺磁性。另有[氟分子对照](https://www.chemtube3d.com/orbitalsfluorine/)。|先排最后两个电子，再将 O₂ 换成 F₂，检查磁性与键级是否同时改变。|能级次序须随元素调整，不能把氧的图平移到氮。|
|[PhET · Molecules and Light](https://phet.colorado.edu/en/simulations/molecules-and-light) 让学习者探索光子与分子的相互作用。|沿用单变量探索。先固定取代基，只增长 π 链，再单独改变给体。|该模拟聚焦光与分子。本站的共轭链经验式为独立设计。|
|[3Dmol.js](https://github.com/3dmol/3Dmol.js) · 约 1.0k stars。WebGL 分子显示库支持 cube 格式。|本地版用两色绘制带符号振幅的概率采样点。向真实计算过渡时，用同一绝对等值对比正负两面。|检查文件装的是单轨道振幅还是总密度，后者无法恢复相位。|
|[Mol*](https://github.com/molstar/molstar) · 约 1.1k stars。[项目页](https://molstar.org/)展示大结构、叠合与轨迹可视化。|借鉴对照观察方式。切换相位时保留视角，切换分子时固定能量轴方向。|适合作为复杂结构查看器的参照。这里不推断它能直接计算 MO。|
|[IR Vibrational Spectroscopy Widget](https://github.com/mskblackbelt/ir_visuals_widget) 在笔记本中展示频率表、展宽谱、三维振动模式与轨道等值面。|连续滑动反馈强度，观察波数和力常数同步下降。第 2 案要求从叠加峰认出最软的 C–O。|实际归属要看简正模式。单个峰的宽度或强度不能代替频率。|
|[NMRium](https://github.com/cheminfo/nmrium) 提供核磁谱显示与处理组件。|把“观测到什么”和“据此指认什么”分列，保留参照与单位。|本站只做判据学习，不解析原始核磁文件。|
|[Psi4Education](https://github.com/psi4education/psi4education) 公开实验材料中有[微波光谱学生笔记本](https://github.com/Psi4Education/psi4education/blob/master/labs/Microwave_Spectroscopy/Microwave_Spectroscopy_student.ipynb)。|采用实验记录顺序，依次写预测、模拟数据、解释与反例。|选择公开学生材料即可。转动光谱约束结构，无法单独指认 5σ 的相位。|
|[MOPlots](https://github.com/Anselmoo/moplots) 调用 orca_plot 批量处理 ORCA 的 α、β 自旋轨道。|进阶练习中检查开壳层的两个自旋通道，避免只看一张最高占据轨道图。|脚本与计算程序分开获取，须自行确认计算程序的使用许可和版本兼容性。|

**另一条轻量计算路径。** [xTB 仓库](https://github.com/grimme-lab/xtb)提供半经验紧束缚程序。[命令手册](https://github.com/grimme-lab/xtb/blob/main/man/xtb.1.adoc)可供核对输出选项。适合对同系列构型做初筛。比较时记录方法、几何、电荷与未成对电子数，避免用单点轨道差预测实验吸收峰。

## 二、X 与公开化学社区的证据范围

尝试了站内域名检索并直接访问 [X · ChemTwitter](https://x.com/hashtag/ChemTwitter)，页面无法读取，搜索也未得到可核验的热门 MO 帖文。[Asynt 对 #RealTimeChem 的公开介绍](https://www.asynt.com/blog/realtimechem/)记录了化学工作者在 Twitter 分享实际工作的做法。它支持“展示过程、邀请同行讨论”的社区背景，无法证明某类轨道动画更受欢迎。因此不报告账号排名、点赞量或传播效果。

可复用的练习是截取同视角的 π 与 π* 两幅图，遮住标签，请同伴标出新增的节面，再提出一种能区分电子排布的实验。评分依据是能否说明可观测量和替代解释。这是本报告提出的教学活动，尚未做学习效果对照试验。

## 三、从项目经验到可复查的实验

1. **先做预测。** 在 O₂ 题中故意配对。键级没有改变，磁性却判断错了，由此区分占据总数和自旋排布。
2. **再找模型失效处。** 在双原子模型中把 S 降到零，保留非零 Δχ。两条能级仍有间隔，耦合稳定化却消失。转向 CO 时加入多轨道 σ 混合。
3. **最后打通证据。** 在 CV 面板换一次真空参照，再做第 5 案。能级绝对值跟着移动，间隔不变。若要估计激子束缚能，还需同膜的空态证据。

## 四、科学核查入口

- **能级与键长**　[LibreTexts 的 Li₂ 至 F₂ 轨道图](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Chemical_Bonding/Molecular_Orbital_Theory/Molecular_Orbitals_of_Li_to_F)用于核对次序。[Texas A&M 金属羰基讲义](https://www.chem.tamu.edu/rgroup/marcetta/chem462/lectures/2017%20Lecture%203%20Metal%20Carbonyls.pdf#page=9)讨论 5σ。[NIST CCCBDB](https://cccbdb.nist.gov/bondlengthmodel2x.asp?basis=36&method=90)对照 CO 和 CO⁺ 时取实验列，勿混入邻近的计算列。
- **光谱解释**　[光电子谱与 Koopmans 近似](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_%28LibreTexts%29/10%3A_Bonding_in_Polyatomic_Molecules/10.04%3A_Photoelectron_Spectroscopy)、[溶剂效应](https://chem.libretexts.org/Courses/University_of_California_Davis/Chem_205%3A_Symmetry_Spectroscopy_and_Structure/02%3A_Electronic_Spectroscopy/2.13%3A_Assignment_of_Bands_Based_on_Solvent_Effects)、[EPR 基础](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Spectroscopy/Magnetic_Resonance_Spectroscopies/Electron_Paramagnetic_Resonance/EPR%3A_Introduction)和[核磁位移](https://chem.libretexts.org/Courses/University_of_California_Davis/Chem_205%3A_Symmetry_Spectroscopy_and_Structure/05%3A_Magnetic_Resonance_Spectroscopies/5.09%3A_Chemical_Shifts)。
- **电荷与成像**　[二茂铁真空标定](https://pubs.acs.org/doi/abs/10.1021/acselectrochem.5c00382)、[光学、电化学与传输间隔的区分](https://onlinelibrary.wiley.com/doi/10.1002/pola.70428)、IBM 的 [STM 针尖效应](https://research.ibm.com/publications/high-resolution-molecular-orbital-imaging-using-a-p-wave-stm-tip)与[并五苯 AFM 成像](https://research.ibm.com/publications/the-chemical-structure-of-a-molecule-resolved-by-atomic-force-microscopy)。
- **应用案例**　[2CzPN 类 TADF 供体设计](https://pubs.acs.org/jpcbfk/article/126/2/552/922549/Enhancing-Thermally-Activated-Delayed-Fluorescence)、[羰基的协同给受作用](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Advanced_Inorganic_Chemistry_%28Wikibook%29/01%3A_Chapters/1.20%3A_Dative_ligands_-_CO_and_phosphines)、[β-胡萝卜素激发态弛豫](https://pubmed.ncbi.nlm.nih.gov/24844607/)、[PM6/Y6 电荷生成](https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/adma.201906763)。案例中的实验建议与模拟关卡均独立设计，图谱未复刻论文数据。
