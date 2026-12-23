---
id: f-ana-lqg
summary: 用高斯自由场的指数构造随机二维几何：Gauss 乘性混沌、KPZ 关系、随机平面图的尺度极限与 DOZZ 公式。
---

# 直觉

把 $n$ 个正方形沿边随机地粘成一个球面，每一种粘法（只看组合结构）出现的概率相同。这样得到的是一个**随机平面图**：它没有坐标，只有“哪块挨着哪块”。$n$ 很大时它长什么样？两点之间的图距离典型地有多远？答案出人意料：距离按 $n^{1/4}$ 增长，而不是平坦曲面上的 $n^{1/2}$；极限对象是一个 Hausdorff 维数为 $4$、却与球面同胚的随机度量空间。

二十世纪八十年代，物理学家 Polyakov 从弦论出发提出了另一种看法：随机曲面应当写成“平坦度量乘以一个随机的共形因子” $e^{\gamma h(z)}\lvert\dd z\rvert^2$，其中 $h$ 是二维的**高斯自由场**——二维布朗运动的“多时间”版本。问题是 $h$ 不是函数，连逐点取值都没有意义，$e^{\gamma h}$ 更不知从何谈起。数学家花了三十多年才把这句话变成定理：先用正则化加重整化定义随机面积测度，再定义随机距离，最后证明它与随机平面图的极限是同一个对象。

这套理论叫 **Liouville 量子引力**（LQG）。它与 SLE（f-ana-sle）天然配对：随机平面图上的临界模型（渗流、Ising、生成树）的界面，在极限下是画在 LQG 曲面上的 SLE 曲线。两种随机性放在一起反而更好算，许多欧氏平面上难以下手的指数，借助一条代数关系（KPZ 关系）可以从“量子”一侧推出来。

# 讲解

## 随机平面图与 Brownian 地图

**平面图**是嵌入球面的连通图，只记它的组合结构（同胚意义下）。**四边形剖分**是每个面都是四边形的平面图。Tutte 在六十年代算出：带根（指定一条有向边）的、有 $n$ 个面的平面四边形剖分共有

$$Q_n=\frac{2\cdot3^n\,(2n)!}{n!\,(n+2)!}$$

个，$n=1,2,3$ 时依次是 $2,9,54$。在其中均匀随机地取一个，记为 $\mathcal Q_n$，用图距离 $d_{\mathrm{gr}}$ 使它成为度量空间。

- **尺度**：Chassaing–Schaeffer（2004）利用一个把四边形剖分编码为带标号树的双射证明，典型距离是 $n^{1/4}$ 量级。
- **极限**：Le Gall（2013）与 Miermont（2013）独立证明，$(\mathcal Q_n,\,c\,n^{-1/4}d_{\mathrm{gr}})$ 在 Gromov–Hausdorff 意义下依分布收敛到一个随机紧度量空间，称为 **Brownian 地图**。它几乎必然同胚于二维球面，Hausdorff 维数是 $4$。Le Gall 还证明了普适性：三角剖分、$2k$ 边形剖分等都收敛到同一个极限（只差一个常数伸缩）。

Brownian 地图是一个纯度量的对象，没有自带的共形结构：不知道“角度”或“哪条曲线是圆”。LQG 走的是相反的路：先有共形结构，再造度量。

## 高斯自由场

设 $D\subset\C$ 是有界单连通区域。在 $D$ 上取 Dirichlet 内积 $(f,g)_\nabla=\frac{1}{2\pi}\int_D\nabla f\cdot\nabla g\,\dd x$。（零边值）**高斯自由场** $h$ 是“以这个内积为协方差的标准高斯向量”：形式上 $h=\sum_k\xi_kf_k$，$\{f_k\}$ 是 $H_0^1(D)$ 的规范正交基，$\xi_k$ 独立标准正态。这个级数在 $H_0^1$ 中几乎必然发散，却在分布空间中收敛，所以 $h$ 是一个随机的**广义函数**。在这个归一化下

$$\mathbb E\big[h(x)h(y)\big]=G_D(x,y)=\log\frac{1}{\lvert x-y\rvert}+(\text{在 }D\times D\text{ 上连续的修正项}),$$

即 $h$ 是**对数相关**的：$x\to y$ 时协方差趋于无穷，$h(x)$ 本身方差无穷大。

能做的是取平均。记 $h_\varepsilon(z)$ 为 $h$ 在圆周 $\partial B(z,\varepsilon)$ 上的平均，它是一个真正的随机变量，且

$$\operatorname{Var}h_\varepsilon(z)=\log\frac1\varepsilon+\log\operatorname{CR}(z,D),$$

$\operatorname{CR}(z,D)$ 是 $z$ 关于 $D$ 的共形半径。固定 $z$，把 $t=\log\frac1\varepsilon$ 当时间，$h_{e^{-t}}(z)$ 是一个标准布朗运动（加常数）。

三条性质让自由场成为二维的基本对象：

- **共形不变**：$\varphi:D\to D'$ 共形，则 $h\circ\varphi^{-1}$ 是 $D'$ 上的自由场（Dirichlet 能量在二维是共形不变的）。
- **区域 Markov 性**：给定 $h$ 在 $D\setminus U$ 上的值，$h|_U$ 等于“边值的调和延拓”加上 $U$ 中独立的零边值自由场。
- **普适性**：许多离散“高度函数”的尺度极限是它，例如 Kenyon 证明的多米诺铺砌的高度函数（2000 年前后）。f-ana-sle 中提到，Schramm–Sheffield 证明离散自由场的零水平线收敛到 SLE$_4$。

## Gauss 乘性混沌：随机面积

形式表达式 $e^{\gamma h(z)}\dd z$ 用重整化来定义。取 $0<\gamma<2$，令

$$\mu_{h}=\lim_{\varepsilon\to0}\varepsilon^{\gamma^2/2}e^{\gamma h_\varepsilon(z)}\,\dd z.$$

因子 $\varepsilon^{\gamma^2/2}$ 恰好抵消期望的发散：$\mathbb E\,e^{\gamma h_\varepsilon(z)}=e^{\gamma^2\operatorname{Var}h_\varepsilon(z)/2}=\varepsilon^{-\gamma^2/2}\operatorname{CR}(z,D)^{\gamma^2/2}$。

**定理（Kahane 1985；Duplantier–Sheffield 2011 用圆周平均的版本）**：对 $0<\gamma<2$，上述极限几乎必然弱收敛到一个非零的随机测度 $\mu_h$，称为 $\gamma$-**LQG 面积测度**；它几乎必然没有原子，但与 Lebesgue 测度相互奇异。$\gamma\ge2$ 时同样的归一化给出零测度（$\gamma=2$ 需要另行修正）。

$\mu_h$ 的质量集中在 $h$ 特别大的点上。称 $z$ 为 $a$-**厚点**，如果 $h_\varepsilon(z)/\log\frac1\varepsilon\to a$。Hu–Miller–Peres（2010）证明 $a$-厚点集的 Hausdorff 维数是 $2-\frac{a^2}{2}$（$0\le a\le2$），而 $\mu_h$ 几乎必然由 $\gamma$-厚点承载。所以 $\gamma<2$ 正是“承载集的维数 $2-\frac{\gamma^2}{2}$ 为正”的条件，阈值 $2$ 由此而来。

**坐标变换规则。** 令 $Q=\frac2\gamma+\frac\gamma2$。若 $\varphi:\tilde D\to D$ 共形，$\tilde h=h\circ\varphi+Q\log\lvert\varphi'\rvert$，则 $\mu_{\tilde h}$ 被 $\varphi$ 推前后恰好是 $\mu_h$。因此一个“量子曲面”是一个等价类 $(D,h)$，其中两个代表相差这样一个共形坐标变换。$\frac2\gamma$ 来自面积按 $\lvert\varphi'\rvert^2$ 变化，$\frac\gamma2$ 来自重整化因子 $\varepsilon^{\gamma^2/2}$ 在伸缩下的变化。

## KPZ 关系

物理学家 Knizhnik、Polyakov、Zamolodchikov（1988）预言：同一个分形在欧氏度量与量子度量下的标度指数满足一条二次关系。Duplantier–Sheffield（2011）给出严格的版本。

设 $X\subset D$ 是与 $h$ 独立的随机分形。欧氏标度指数 $x$ 定义为：被 $X$ 碰到的、边长 $\varepsilon$ 的方格的个数约为 $\varepsilon^{2x-2}$（于是 $x=1-\frac{\dim X}{2}$）。量子标度指数 $\Delta$ 定义为：把区域分成 $\mu_h$-质量约为 $\delta$ 的小方格，被 $X$ 碰到的个数约为 $\delta^{\Delta-1}$。

**定理（KPZ 关系）**：在适当的期望意义下，

$$x=\frac{\gamma^2}{4}\Delta^2+\Big(1-\frac{\gamma^2}{4}\Big)\Delta.$$

$x$ 与 $\Delta$ 的取值都在 $[0,1]$ 中，两端 $0,1$ 是不动点（满空间与单点）。物理上的用法是倒过来的：在随机平面图上，许多指数可以用组合方法精确算出（量子一侧），再用 KPZ 关系换算成欧氏指数。Duplantier 正是这样预言了平面布朗运动的交叉指数。注意 KPZ 关系要求分形与场独立；SLE 与自由场耦合时的情形需要额外的论证。

## 与 SLE 和共形场论的对应

LQG 的参数 $\gamma$ 与画在其上的 SLE 的参数 $\kappa$ 配对：$\gamma=\sqrt\kappa$（$\kappa<4$）或 $\gamma=\frac{4}{\sqrt{\kappa}}$（$\kappa>4$）。配对的依据是**量子拉链**（Sheffield 2016）：把两块适当的 $\gamma$-LQG 曲面沿边界按量子长度粘起来，粘缝恰好是 SLE$_{\gamma^2}$。物理上它对应“物质中心荷” $c_{\mathrm m}=25-6Q^2$ 的统计模型与引力耦合，Liouville 理论自身的中心荷是 $c_{\mathrm L}=1+6Q^2$，两者之和为 $26$。

| 平面图上的模型 | $\kappa$ | $\gamma$ | $c_{\mathrm m}$ |
| --- | --- | --- | --- |
| 均匀平面图（无修饰）；渗流 | $\frac83$；$6$ | $\sqrt{8/3}$ | $0$ |
| 带生成树权重的平面图 | $2$；$8$ | $\sqrt2$ | $-2$ |
| 临界 Ising 平面图 | $3$；$\frac{16}{3}$ | $\sqrt3$ | $\frac12$ |
| 临界（$\gamma=2$） | $4$ | $2$ | $1$ |

**交配树**（Duplantier–Miller–Sheffield，2014 年公布，2021 年以专著形式发表）把这种耦合翻译成布朗运动：$\gamma$-LQG 曲面上画一条填满空间的 SLE$_{16/\gamma^2}$，沿着曲线记录左右两侧的量子边界长度，得到一个二维布朗运动，两分量的相关系数是 $-\cos\frac{\pi\gamma^2}{4}$。离散一侧，Mullin 与 Bernardi 等人的双射把带生成树的平面图编码成格点路径；Sheffield（2016）用“汉堡—奶酪汉堡”双射证明带 FK 权重的平面图在这种“peanosphere”意义下收敛到 LQG 加 CLE。

## 度量与“随机平面图收敛到 LQG”

- **$\gamma=\sqrt{8/3}$**：Miller–Sheffield（2015–2016 年的三篇系列预印本，此后陆续正式发表）用“量子 Loewner 演化”在 $\sqrt{8/3}$-LQG 球面上构造了度量，并证明它与 Brownian 地图同分布。于是均匀平面图的度量极限与 LQG 是同一个对象。
- **一般 $\gamma\in(0,2)$**：Ding–Dubédat–Dunlap–Falconet（2020）证明正则化度量的紧性，Gwynne–Miller（2021）证明极限唯一，并且满足一组刻画它的公理。度量的维数 $d_\gamma$ 只在 $\gamma=\sqrt{8/3}$ 时已知（等于 $4$）。
- **共形嵌入**：Holden–Sun（2019 年预印本，2023 年发表）证明均匀三角剖分在 **Cardy 嵌入**（用渗流的贯通概率把图放进三角形，正是 f-ana-sle 中 Smirnov 定理里的可观测量）下收敛到 $\sqrt{8/3}$-LQG。这是“离散随机曲面的共形结构收敛到 LQG”的第一个严格结果。

## Liouville 共形场论与 DOZZ 公式

把 LQG 放到球面上，加上若干插入点，就得到物理中的 **Liouville 共形场论**。形式上它的作用量是

$$S(\varphi)=\frac{1}{4\pi}\int\big(\lvert\nabla\varphi\rvert^2+QR\varphi+4\pi\mu e^{\gamma\varphi}\big)\dd v,$$

$R$ 是背景度量的数量曲率，$\mu>0$ 是“宇宙学常数”。最基本的量是**顶点算子**的关联函数 $\langle\prod_kV_{\alpha_k}(z_k)\rangle$，$V_\alpha=e^{\alpha\varphi}$。

- David–Kupiainen–Rhodes–Vargas（2016）用自由场加 Gauss 乘性混沌给出这些关联函数的概率定义，并证明它在球面上有限且非零当且仅当满足 **Seiberg 界**：$\alpha_k<Q$ 对每个 $k$，且 $\sum_k\alpha_k>2Q$。
- 三点函数由共形对称性归结为一个常数 $C_\gamma(\alpha_1,\alpha_2,\alpha_3)$，称为**结构常数**。物理学家 Dorn–Otto 与 Zamolodchikov 兄弟（1994–1996）猜出了它的精确公式（**DOZZ 公式**）：一个常数的 $\frac{2Q-\sum\alpha_k}{\gamma}$ 次幂，乘上 Barnes 型特殊函数 $\Upsilon_{\gamma/2}$ 在 $\alpha_k$ 与 $\frac{\sum\alpha_j}{2}-\alpha_k$ 等处取值的比。
- **定理（Kupiainen–Rhodes–Vargas，2020 年发表于 Annals of Mathematics）**：概率构造的结构常数等于 DOZZ 公式。证明的骨架是：插入一个“退化”的顶点算子，关联函数满足来自共形场论的二阶微分方程（BPZ 方程），由此得到结构常数在 $\alpha\mapsto\alpha+\gamma$ 与 $\alpha\mapsto\alpha+\frac4\gamma$ 下的两组移位方程；当 $\gamma^2$ 是无理数时，这两组方程连同解析性唯一确定了解。
- Guillarmou–Kupiainen–Rhodes–Vargas 随后证明了**共形自举**：四点函数可以写成 DOZZ 常数与共形块的积分（2024 年发表于 Acta Mathematica），并在一般亏格的曲面上验证了 Segal 公理。

这是“物理猜出的精确公式被概率论严格证明”的范例。DOZZ 公式本身不涉及随机平面图，它是共形场论的“代数”一侧；两侧在 LQG 中会合。

## 已知、未知与 2026 年的新声明

**经同行评议并被普遍接受的定理**：Brownian 地图的存在、唯一与普适性；Gauss 乘性混沌的构造与 KPZ 关系；$\gamma\in(0,2)$ 的 LQG 度量的存在唯一；$\sqrt{8/3}$-LQG 与 Brownian 地图等价；均匀三角剖分在 Cardy 嵌入下收敛；DOZZ 公式与共形自举。

**截至 2026 年的公开问题**（不考虑下面的新声明）：

1. 带统计模型权重的平面图（FK 加权、Ising 加权等）在**度量**意义下的尺度极限。Gwynne 与 Miller 猜想它们收敛到相应 $\gamma$ 的 LQG 度量空间。
2. 其他共形嵌入（圆填充、Tutte 嵌入）下均匀平面图的收敛。对一类“交配树平面图”的 Tutte 嵌入已有 Gwynne–Miller–Sheffield 发表的结果。2026 年下半年出现了几份预印本：Holden（10 月，arXiv 2610.10501）处理按生成树个数加权的平面图的 Tutte 嵌入，Holden 与 Yu（10 月，arXiv 2610.10505）处理同一类平面图的圆填充与 Riemann 单值化嵌入，极限都是 $\sqrt2$-LQG；Huang 等四人（12 月，arXiv 2612.01876）声称对均匀简单三角剖分的圆填充证明了 Le Gall 的度量收敛猜想。这些都还没有经过同行评议。
3. 度量维数 $d_\gamma$ 的精确值。物理上的 Watabiki 预言与严格证明的界在 $\gamma$ 较小时相矛盾（Ding–Goswami），正确的公式是什么，目前没有被广泛接受的猜想；2026 年 12 月还有预印本在改进它的上下界。
4. 物质中心荷 $c_{\mathrm m}\in(1,25)$ 的“超临界”情形（此时 $Q\in(0,2)$，$\gamma$ 不再是实数）：度量可以构造（Ding–Gwynne 等），但它与离散模型的关系仍不清楚。

**2026 年下半年的新声明。** 2026 年 10 月 6 日，OpenAI 在 GitHub 上公开了七百余篇由其内部模型生成的数学稿件。其中第 211 族（稿件署期 2026 年 9 月 24 日至 10 月 5 日）声称：

- 对每个 $0<q<4$，球面上的临界 FK 加权平面图在一种三角形一致化嵌入下，与相应的 CLE 一起收敛到单位面积的 LQG 球面；面积测度、重新标度的图距离都包含在内（即上面第 1 个问题，Gwynne–Miller 猜想的有限球面情形）；$q=4$ 收敛到临界 LQG 球面加 CLE$_4$；
- $q>4$ 时极限是 Brownian 连续统随机树（曲面退化成树）；
- 对 FK–Ising 与生成树加权的平面图，平稳随机游走收敛到 Liouville 布朗运动，并有谱的收敛。

确切范围要看清：发布方的 Lean 形式化**只覆盖 $q>4$ 时收敛到连续统随机树**这一条；收敛到 LQG 的各条以及随机游走、谱的结论没有形式化，有的稿件明确把若干已有的 LQG 结果当作输入。截至 2026 年 12 月，这些稿件都没有经过同行评议，就公开资料所见也没有第三方独立核对的报告，应归入“已公布、核对尚未完成”。同一批稿件中还有六顶点模型高度函数收敛到自由场（第 225 族）、双二聚体圈收敛到 CLE$_4$（第 226 族）等声明，状态相同。

读这类声明时要分清：形式化验证只保证“从写下的形式陈述出发，推导无误”，不保证形式陈述与原来的猜想逐字一致，也不等于证明的思想已被理解；没有形式化的部分只能靠专家逐行核对。此前的部分结果（例如 Sheffield 2016 年发表的 $q<4$ 的 peanosphere 收敛，Da Silva–Hu–Powell–Wong 2025 年关于 $q=4$ 的预印本）不受这些声明的影响。

## 与其他方向的联系

SLE 与共形不变性见 f-ana-sle；Liouville 理论是二维共形场论（f-mp-cft）中最重要的非有理理论；对数相关场与随机矩阵的特征多项式、Riemann $\zeta$ 函数在临界线上的取值有相同的极值统计，这是 Fyodorov–Keating 猜想的内容。

# 例题

## 例 1：重整化因子为什么是 $\varepsilon^{\gamma^2/2}$

设 $h$ 是 $D$ 上的零边值自由场，$z\in D$ 固定。（1）计算 $\mathbb E\big[\varepsilon^{\gamma^2/2}e^{\gamma h_\varepsilon(z)}\big]$；（2）说明为什么 $\gamma$-LQG 测度几乎必然与 Lebesgue 测度相互奇异；（3）估计 $\mu_h$ 给半径为 $\varepsilon$ 的小圆盘的质量的典型大小。

### 解

（1）$h_\varepsilon(z)$ 是均值为 $0$、方差 $\sigma^2=\log\frac1\varepsilon+\log\operatorname{CR}(z,D)$ 的正态变量，而正态变量满足 $\mathbb E\,e^{\gamma X}=e^{\gamma^2\sigma^2/2}$。所以

$$\mathbb E\big[\varepsilon^{\gamma^2/2}e^{\gamma h_\varepsilon(z)}\big]=\varepsilon^{\gamma^2/2}\cdot\varepsilon^{-\gamma^2/2}\operatorname{CR}(z,D)^{\gamma^2/2}=\operatorname{CR}(z,D)^{\gamma^2/2}.$$

与 $\varepsilon$ 无关，这正是选这个因子的理由：期望意义下 $\mathbb E\,\mu_h(A)=\int_A\operatorname{CR}(z,D)^{\gamma^2/2}\dd z$ 有限。

（2）“期望正常”不等于“典型值正常”。期望由罕见的大值主导：在 $h_\varepsilon(z)\approx a\log\frac1\varepsilon$ 的事件上被积函数约为 $\varepsilon^{\gamma^2/2-\gamma a}$，而这个事件的概率约为 $\varepsilon^{a^2/2}$（正态尾），两者相乘为 $\varepsilon^{(a-\gamma)^2/2}$，在 $a=\gamma$ 处最大。所以质量来自 $\gamma$-厚点。对 Lebesgue 几乎每个点，$h_\varepsilon(z)/\log\frac1\varepsilon\to0$（布朗运动的增长比时间慢），这些点是 $0$-厚点，不是 $\gamma$-厚点。$\mu_h$ 集中在一个 Lebesgue 零测集上，二者相互奇异。

（3）固定一个典型点（$0$-厚点），$e^{\gamma h_\varepsilon(z)}$ 的典型大小是 $e^{o(\log\frac1\varepsilon)}$，小圆盘内 $h$ 的涨落粗略看成常数 $h_\varepsilon(z)$，于是

$$\mu_h\big(B(z,\varepsilon)\big)\approx\varepsilon^{\gamma^2/2}e^{\gamma h_\varepsilon(z)}\cdot\pi\varepsilon^2=\varepsilon^{2+\gamma^2/2+o(1)}.$$

在 Lebesgue 典型点附近，LQG 面积比欧氏面积 $\varepsilon^2$ 小得多；反过来在 $\gamma$-厚点附近，$\mu_h(B(z,\varepsilon))\approx\varepsilon^{2+\gamma^2/2-\gamma^2}=\varepsilon^{2-\gamma^2/2}$，比欧氏面积大。$\gamma\to2$ 时这个指数趋于 $0$，测度趋于产生原子，这是 $\gamma<2$ 这个阈值的另一种看法。

## 例 2：用 KPZ 关系换算渗流界面的指数

在 $\gamma=\sqrt{8/3}$ 的 LQG 上，求以下两个分形的量子标度指数 $\Delta$：（1）临界渗流界面（SLE$_6$，Hausdorff 维数 $\frac74$）；（2）平面布朗运动轨道的外边界（维数 $\frac43$）。

### 解

$\gamma^2/4=\frac23$，KPZ 关系是 $x=\frac23\Delta^2+\frac13\Delta$，欧氏指数 $x=1-\frac{\dim X}{2}$。

（1）$x=1-\frac78=\frac18$。方程 $\frac23\Delta^2+\frac13\Delta=\frac18$ 两边乘 $24$：$16\Delta^2+8\Delta-3=0$，

$$\Delta=\frac{-8+\sqrt{64+192}}{32}=\frac{-8+16}{32}=\frac14.$$

取正根，因为 $\Delta\in[0,1]$。

（2）$x=1-\frac23=\frac13$。$\frac23\Delta^2+\frac13\Delta=\frac13$，即 $2\Delta^2+\Delta-1=0$，$(2\Delta-1)(\Delta+1)=0$，$\Delta=\frac12$。

$\Delta=\frac12$ 的含义：用质量为 $\delta$ 的小方格去盖，需要约 $\delta^{-1/2}$ 个。量子面积是“长度的平方”，所以这正是一条量子长度有限的曲线的行为。物理学家的推理方向正相反：在随机平面图上先算出量子指数，再用 KPZ 关系换算回 $x=\frac13$，从而得到维数 $\frac43$。Mandelbrot 最初是根据计算机模拟提出这个猜想的；Duplantier 用量子引力的这种推理从物理上导出了 $\frac43$；严格证明则由 Lawler–Schramm–Werner 用 SLE 完成。

## 例 3：对照表中的中心荷

用 $Q=\frac2\gamma+\frac\gamma2$ 与 $c_{\mathrm m}=25-6Q^2$，验证 $\gamma=\sqrt{8/3}$ 给出 $c_{\mathrm m}=0$，$\gamma=\sqrt3$ 给出 $c_{\mathrm m}=\frac12$，并说明它们分别对应哪类平面图。

### 解

$\gamma=\sqrt{8/3}$：$\frac2\gamma=\sqrt{\frac32}$，$\frac\gamma2=\sqrt{\frac23}$，

$$Q=\sqrt{\tfrac32}+\sqrt{\tfrac23}=\frac{3+2}{\sqrt6}=\frac{5}{\sqrt6},\qquad Q^2=\frac{25}{6},\qquad c_{\mathrm m}=25-25=0.$$

$c_{\mathrm m}=0$ 表示“没有物质”，对应不加任何权重的均匀平面图；渗流的中心荷也是 $0$，所以渗流放在均匀平面图上不改变图的分布，对应 $\kappa=6$，$\gamma=\frac{4}{\sqrt6}=\sqrt{8/3}$，与 $\kappa=\frac83$ 给出的 $\gamma$ 相同。

$\gamma=\sqrt3$：$Q=\frac{2}{\sqrt3}+\frac{\sqrt3}{2}=\frac{4+3}{2\sqrt3}=\frac{7}{2\sqrt3}$，$Q^2=\frac{49}{12}$，$c_{\mathrm m}=25-\frac{49}{2}=\frac12$。这是临界 Ising 模型的中心荷，对应按 Ising 配分函数加权的平面图，其上的自旋界面是 SLE$_3$，$\sqrt{\kappa}=\sqrt3=\gamma$。

# 易错点

- 把高斯自由场当成函数。它只是广义函数，$h(z)$ 没有意义，能取的是对检验函数或圆周的平均；$e^{\gamma h}$ 必须经过正则化与重整化才有定义，乘的因子 $\varepsilon^{\gamma^2/2}$ 不能省。
- 认为 $\gamma$ 可以取任意正数。面积测度的标准构造只对 $\gamma<2$ 给出非零测度；$\gamma=2$ 要换一种重整化；$\gamma>2$ 时这种构造给出零测度，需要完全不同的处理。注意物理文献中的“超临界 LQG”指物质中心荷在 $(1,25)$ 之间、$\gamma$ 取复数的情形，并不是 $\gamma>2$。
- 把这里的 KPZ（Knizhnik–Polyakov–Zamolodchikov 标度关系）与 f-ana-kpz 中的 KPZ 方程（Kardar–Parisi–Zhang 界面生长）混为一谈，二者毫无关系。
- 以为 Brownian 地图自带共形结构，或以为“随机平面图收敛到 LQG”在所有意义下都已证明。度量意义的收敛在 $\gamma=\sqrt{8/3}$ 是定理；共形嵌入下的收敛，已经发表的只有 Cardy 嵌入等少数情形；FK 加权平面图的度量收敛在 2026 年才出现未经核对的声明。
- 用 KPZ 关系处理与场不独立的集合。定理要求分形与 $h$ 独立；对 LQG 自身决定的对象（如量子测地线）直接套用会出错。

# 题库

## [fill] 难度1
带根的、有 $n$ 个面的平面四边形剖分的个数是 $Q_n=\frac{2\cdot3^n(2n)!}{n!(n+2)!}$。$Q_2=$ ____

= 9

### 解析
$Q_2=\frac{2\cdot9\cdot4!}{2!\cdot4!}=\frac{2\cdot9\cdot24}{2\cdot24}=9$。可以与 $Q_1=\frac{2\cdot3\cdot2}{1\cdot6}=2$ 对照：只有一个面的四边形剖分，按根的选取有两种。

## [choice] 难度2
均匀随机平面四边形剖分有 $n$ 个面时，两点之间的典型图距离的量级是

- ( ) $n^{1/2}$
- (x) $n^{1/4}$
- ( ) $\log n$
- ( ) $n^{1/3}$

### 解析
Chassaing–Schaeffer 证明典型距离是 $n^{1/4}$，与此相应 Brownian 地图的 Hausdorff 维数是 $4$（“面积”$n$ 等于“半径”的 $4$ 次方）。$n^{1/2}$ 是平坦曲面上的直觉；$\log n$ 是随机正则图这类扩张图的行为；$n^{1/3}$ 不对应这里的任何结论。

## [tf] 难度2
二维零边值高斯自由场 $h$ 在每个固定点 $z$ 处的取值 $h(z)$ 是一个方差有限的正态随机变量。

= 错

### 解析
自由场的协方差 $G_D(x,y)=\log\frac{1}{\lvert x-y\rvert}+O(1)$ 在对角线上是无穷大，$h$ 只是广义函数，不能逐点取值。有意义的是平均，例如圆周平均 $h_\varepsilon(z)$，其方差 $\log\frac1\varepsilon+\log\operatorname{CR}(z,D)$ 随 $\varepsilon\to0$ 发散。

## [choice] 难度2
$\gamma$-LQG 面积测度定义为 $\lim_{\varepsilon\to0}\varepsilon^{\gamma^2/2}e^{\gamma h_\varepsilon(z)}\dd z$。因子 $\varepsilon^{\gamma^2/2}$ 的作用是

- ( ) 使极限测度与 Lebesgue 测度等价
- ( ) 保证 $h_\varepsilon(z)$ 的方差有界
- (x) 抵消 $\mathbb E\,e^{\gamma h_\varepsilon(z)}$ 随 $\varepsilon\to0$ 的发散，使期望保持有限
- ( ) 让测度在共形映射下严格不变，不需要任何修正项

### 解析
$\operatorname{Var}h_\varepsilon(z)\approx\log\frac1\varepsilon$，所以 $\mathbb E\,e^{\gamma h_\varepsilon}\approx\varepsilon^{-\gamma^2/2}$，乘上 $\varepsilon^{\gamma^2/2}$ 正好抵消。极限测度与 Lebesgue 测度相互奇异，不是等价；方差本身仍然发散，因子并不改变它；共形变换下场要加上 $Q\log\lvert\varphi'\rvert$ 的修正，测度才对应起来。

## [fill] 难度2
高斯自由场的 $a$-厚点集的 Hausdorff 维数是 $2-\frac{a^2}{2}$。取 $\gamma=1$，承载 $1$-LQG 面积测度的 $\gamma$-厚点集的维数是 ____

= 3/2

### 解析
$\gamma$-LQG 测度由 $\gamma$-厚点承载，维数 $2-\frac{\gamma^2}{2}=2-\frac12=\frac32$。这个维数在 $\gamma\to2$ 时趋于 $0$，这正是构造只对 $\gamma<2$ 成立的原因。

## [choice] 难度3
在 $\gamma=\sqrt{8/3}$ 的 LQG 上，KPZ 关系为 $x=\frac23\Delta^2+\frac13\Delta$。临界渗流界面的 Hausdorff 维数是 $\frac74$，它的量子标度指数 $\Delta$ 是

- ( ) $\frac18$
- (x) $\frac14$
- ( ) $\frac12$
- ( ) $\frac34$

### 解析
欧氏指数 $x=1-\frac{7/4}{2}=\frac18$。解 $16\Delta^2+8\Delta-3=0$ 得 $\Delta=\frac14$（舍去负根）。$\frac18$ 是把欧氏指数直接当成量子指数；$\frac12$ 是布朗运动外边界（$x=\frac13$）的答案；$\frac34$ 是把维数 $\frac74$ 减 $1$ 当成指数。

## [fill] 难度3
令 $Q=\frac2\gamma+\frac\gamma2$。与 $\gamma=\sqrt2$ 的 LQG 耦合的统计模型的中心荷 $c_{\mathrm m}=25-6Q^2$ 等于 ____

= -2

### 解析
$Q=\frac{2}{\sqrt2}+\frac{\sqrt2}{2}=\sqrt2+\frac{\sqrt2}{2}=\frac{3\sqrt2}{2}$，$Q^2=\frac92$，$c_{\mathrm m}=25-27=-2$。这是均匀生成树（及环擦除随机游走）的中心荷，对应按生成树个数加权的平面图，界面是 SLE$_2$ 与 SLE$_8$，$\gamma=\sqrt2$。

## [multi] 难度3
截至 2026 年，下列哪些是已经正式发表并被普遍接受的定理？

- (x) 均匀随机四边形剖分按 $n^{-1/4}$ 标度的图度量收敛到 Brownian 地图
- (x) Liouville 共形场论概率构造的三点结构常数等于 DOZZ 公式
- (x) 均匀三角剖分在 Cardy 嵌入下收敛到 $\sqrt{8/3}$-LQG
- ( ) 对每个 $0<q<4$，临界 FK 加权平面图的图度量收敛到相应的 LQG 度量空间

### 解析
Brownian 地图的收敛、DOZZ 公式、Cardy 嵌入下的收敛分别是 Le Gall 与 Miermont（2013）、Kupiainen–Rhodes–Vargas（2020）、Holden–Sun（2023 年发表）的定理。FK 加权平面图的度量收敛是 Gwynne–Miller 的猜想，2026 年 10 月 OpenAI 公布的稿件声称证明了它，但这部分没有形式化，也没有经过同行评议，不能算作已接受的定理。无论这项声明最终是否成立，它在 2026 年都不属于“已发表并被普遍接受”。

## [tf] 难度3
2026 年 OpenAI 公布的随机平面图稿件附带了 Lean 形式化，因此“FK 加权平面图收敛到 LQG”这一结论已经过机器验证。

= 错

### 解析
据发布方自己的说明，Lean 形式化只覆盖 $q>4$ 时收敛到 Brownian 连续统随机树的那一条，收敛到 LQG 的部分没有形式化。评价这类声明首先要问“形式化的是哪一句话”。即便某句话被形式化了，也还要核对形式陈述是否就是原来的猜想。

## [choice] 难度4
设 $\varphi:\tilde D\to D$ 是共形映射。要使场 $\tilde h$ 在 $\tilde D$ 上定义的 $\gamma$-LQG 面积经 $\varphi$ 推前后等于 $h$ 在 $D$ 上定义的面积，应当取

- ( ) $\tilde h=h\circ\varphi$
- ( ) $\tilde h=h\circ\varphi+\frac2\gamma\log\lvert\varphi'\rvert$
- (x) $\tilde h=h\circ\varphi+\big(\frac2\gamma+\frac\gamma2\big)\log\lvert\varphi'\rvert$
- ( ) $\tilde h=h\circ\varphi+\gamma\log\lvert\varphi'\rvert$

### 解析
面积元按 $\lvert\varphi'\rvert^2$ 变化，若没有重整化，$e^{\gamma\tilde h}=e^{\gamma h\circ\varphi}\lvert\varphi'\rvert^2$ 要求加 $\frac2\gamma\log\lvert\varphi'\rvert$。但测度是用 $\varepsilon^{\gamma^2/2}e^{\gamma h_\varepsilon}$ 定义的：在 $\tilde D$ 中半径 $\varepsilon$ 的圆对应 $D$ 中半径约 $\lvert\varphi'\rvert\varepsilon$ 的圆，重整化因子差出 $\lvert\varphi'\rvert^{\gamma^2/2}$，需要再加 $\frac\gamma2\log\lvert\varphi'\rvert$。合起来就是 $Q\log\lvert\varphi'\rvert$。只写 $\frac2\gamma$ 漏掉了重整化的贡献；不加修正项则忽略了面积元本身的变化。

## [open] 难度4
设 $h_\varepsilon(z)$ 是自由场的圆周平均，已知对固定的 $z$，$t\mapsto h_{e^{-t}}(z)$ 是标准布朗运动（加常数）。用“期望中的主导事件”说明：（1）为什么 $\varepsilon^{\gamma^2/2}e^{\gamma h_\varepsilon(z)}$ 的质量来自 $\gamma$-厚点；（2）为什么 $\gamma$ 超过 $2$ 时这种构造给出零测度。可以使用 $a$-厚点集的维数公式 $2-\frac{a^2}{2}$。

### 解析
（1）记 $t=\log\frac1\varepsilon$，$B_t=h_{e^{-t}}(z)$。事件 $\{B_t\approx at\}$ 的概率约为 $e^{-a^2t/2}=\varepsilon^{a^2/2}$。在这个事件上 $\varepsilon^{\gamma^2/2}e^{\gamma B_t}\approx\varepsilon^{\gamma^2/2-\gamma a}$。二者乘积为 $\varepsilon^{(\gamma-a)^2/2}$，当 $a=\gamma$ 时指数为零，其他 $a$ 都使贡献趋于零。所以期望 $\mathbb E[\varepsilon^{\gamma^2/2}e^{\gamma h_\varepsilon(z)}]$（与 $\varepsilon$ 无关的常数）几乎全部来自 $h_\varepsilon(z)\approx\gamma\log\frac1\varepsilon$ 的情形，即 $\gamma$-厚点。

（2）从空间的角度看：边长 $\varepsilon$ 的小方格约有 $\varepsilon^{-2}$ 个，其中“看起来像 $a$-厚点”的约有 $\varepsilon^{-(2-a^2/2)}$ 个（这是维数公式的离散版本），每个贡献的质量约为 $\varepsilon^2\cdot\varepsilon^{\gamma^2/2-\gamma a}$。总质量约为

$$\varepsilon^{-(2-a^2/2)}\cdot\varepsilon^{2+\gamma^2/2-\gamma a}=\varepsilon^{(a-\gamma)^2/2},$$

在 $a=\gamma$ 时为 $\varepsilon^0$，与（1）一致。但厚点只存在于 $a\le2$（维数 $2-\frac{a^2}{2}\ge0$）。若 $\gamma>2$，最优的 $a=\gamma$ 不可达，只能取 $a\le2$，此时指数 $\frac{(a-\gamma)^2}{2}\ge\frac{(\gamma-2)^2}{2}>0$，总质量按 $\varepsilon$ 的正幂次趋于零，极限测度为零。$\gamma=2$ 是临界情形，需要额外的对数修正（乘以 $\sqrt{\log\frac1\varepsilon}$ 量级的因子）才能得到非零极限。
