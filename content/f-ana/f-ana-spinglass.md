---
id: f-ana-spinglass
summary: 随机相互作用的统计力学：SK 模型、复本对称、Parisi 公式及其证明，与优化和学习的联系。
---

# 直觉

普通磁铁里，相邻的原子自旋都“想”朝同一个方向，基态一目了然：全部向上或全部向下。自旋玻璃是一类稀释合金（例如金里掺少量铁），磁性原子之间的相互作用随距离正负交替，近似地像是随机的。于是出现**阻挫**：三个自旋两两“想”取相反方向，无论怎么摆都至少有一对不满意（$8$ 种状态里有 $6$ 种恰好只有一对不满意，它们同为基态）。成千上万个这样的冲突叠在一起，能量地形就布满了大大小小的山谷，低温下系统被困在其中一个谷里，彼此相似程度不同的谷组成一棵层次分明的树。

1975 年 Sherrington 与 Kirkpatrick 提出了一个“每对自旋都有随机相互作用”的平均场模型，并用物理学家的**复本技巧**求解，结果在低温下给出负的熵：显然错了。1979 至 1980 年，Parisi 提出“复本对称破缺”的方案，得到一个奇特的变分公式。它在物理上被广泛接受，2021 年 Parisi 因此获得 Nobel 物理学奖；但它的数学证明要等到 2006 年，由 Talagrand 在 Guerra 的工作基础上完成。

自旋玻璃的语言后来渗入许多看似无关的领域：求一个随机二次型在超立方体顶点上的最大值，是一个典型的组合优化问题；随机 $k$-SAT 的可满足性阈值、感知机能记住多少模式、高维推断的信息论极限，都用同一套“复本—空腔”方法来预言，然后一个个地严格化。

# 讲解

## Sherrington–Kirkpatrick 模型

取 $N$ 个 Ising 自旋 $\sigma=(\sigma_1,\dots,\sigma_N)\in\{-1,1\}^N$，相互作用 $g_{ij}$（$i<j$）是独立的标准正态变量。本文采用 Talagrand 的符号约定（与物理文献差一个负号）：

$$H_N(\sigma)=\frac{1}{\sqrt N}\sum_{i<j}g_{ij}\sigma_i\sigma_j,\qquad Z_N(\beta,h)=\sum_{\sigma}\exp\Big(\beta H_N(\sigma)+h\sum_i\sigma_i\Big),\qquad F_N=\frac1N\,\mathbb E\log Z_N.$$

$\beta\ge0$ 是逆温度，$h$ 是外场。$H_N$ 是一个以 $\{-1,1\}^N$ 为指标集的高斯过程，协方差由**重叠** $R(\sigma,\tau)=\frac1N\sum_i\sigma_i\tau_i$ 决定：

$$\mathbb E\big[H_N(\sigma)H_N(\tau)\big]=\frac1N\sum_{i<j}\sigma_i\sigma_j\tau_i\tau_j=\frac{N R(\sigma,\tau)^2-1}{2}.$$

特别地 $\operatorname{Var}H_N(\sigma)=\frac{N-1}{2}$。$\frac{1}{\sqrt N}$ 的归一化使 $H_N$ 的最大值是 $N$ 的量级，与熵 $N\log2$ 同阶，二者竞争才有非平凡的相变。

**自平均性。** $\frac1N\log Z_N$ 作为 $(g_{ij})$ 的函数，梯度分量是 $\frac{\beta}{N^{3/2}}\langle\sigma_i\sigma_j\rangle$（$\langle\cdot\rangle$ 是 Gibbs 平均），所以 Lipschitz 常数的平方不超过 $\frac{\beta^2}{N^3}\cdot\frac{N(N-1)}{2}\le\frac{\beta^2}{2N}$。由高斯集中不等式，

$$\mathbb P\Big(\Big\lvert\tfrac1N\log Z_N-F_N\Big\rvert\ge t\Big)\le2e^{-Nt^2/\beta^2}.$$

随机的自由能以指数小的概率偏离期望，只需研究 $F_N$。

## 退火近似与高温相

由 Jensen 不等式，$F_N\le\frac1N\log\mathbb EZ_N$（**退火**自由能）。$h=0$ 时 $\mathbb E\,e^{\beta H_N(\sigma)}=e^{\beta^2(N-1)/4}$，所以

$$F_N\le\log2+\frac{\beta^2(N-1)}{4N}\ \longrightarrow\ \log2+\frac{\beta^2}{4}.$$

**定理（Aizenman–Lebowitz–Ruelle，1987）**：$h=0$ 时，$\lim F_N=\log2+\frac{\beta^2}{4}$ 当且仅当 $\beta\le1$。证明的核心是二阶矩方法（例 1）。$\beta>1$ 时真实的自由能严格小于退火值：期望 $\mathbb EZ_N$ 被罕见的无序样本主导。$\beta_c=1$ 是自旋玻璃相变点。

## 复本对称解与 de Almeida–Thouless 线

物理学家用 $\mathbb E\log Z=\lim_{n\to0}\frac{\mathbb EZ^n-1}{n}$，对正整数 $n$ 算出 $\mathbb EZ^n$（$n$ 个“复本”），化成对 $n\times n$ 重叠矩阵 $(q_{ab})$ 的鞍点问题，再把结果“解析延拓”到 $n\to0$。假设鞍点处所有 $q_{ab}$（$a\ne b$）相等（**复本对称**，RS），得到

$$\mathrm{RS}(q)=\log2+\mathbb E\log\cosh\big(\beta\sqrt q\,z+h\big)+\frac{\beta^2}{4}(1-q)^2,\qquad z\sim N(0,1),$$

$q$ 取驻点，即满足自洽方程 $q=\mathbb E\tanh^2(\beta\sqrt q\,z+h)$。$q$ 的含义是两个独立复本的典型重叠。

这条公式在高温（以及 $h$ 足够大）时正确，在低温下错误：SK 自己就发现它在 $\beta\to\infty$ 时给出负熵。de Almeida 与 Thouless（1978）算出 RS 鞍点稳定的条件

$$\beta^2\,\mathbb E\,\mathrm{sech}^4\big(\beta\sqrt q\,z+h\big)\le1,$$

在 $(\beta,h)$ 平面上的边界称为 **AT 线**。$h=0$ 时 $q=0$，条件化为 $\beta\le1$，与上面的定理一致。

## Parisi 公式

Parisi 的方案是让重叠矩阵分层：复本分成若干组，组内重叠 $q_1$，组间 $q_0<q_1$，再在组内继续分……层数趋于无穷时，阶梯变成一个分布函数。用现代语言写：**序参量**是 $[0,1]$ 上的一个概率测度 $\mu$（两个独立复本的重叠的极限分布），记它的分布函数为 $\zeta(t)=\mu([0,t])$。令 $\Phi_\zeta(t,y)$ 解 **Parisi 方程**

$$\partial_t\Phi=-\frac{\beta^2}{2}\Big(\partial_y^2\Phi+\zeta(t)\big(\partial_y\Phi\big)^2\Big),\qquad\Phi(1,y)=\log\cosh y,$$

（终值问题，从 $t=1$ 向 $t=0$ 解），定义 **Parisi 泛函**

$$\mathcal P(\zeta)=\log2+\Phi_\zeta(0,h)-\frac{\beta^2}{2}\int_0^1t\,\zeta(t)\,\dd t.$$

**定理（Parisi 公式；Guerra 2003，Talagrand 2006）**：对一切 $\beta\ge0$、$h\in\R$，

$$\lim_{N\to\infty}F_N=\inf_{\zeta}\mathcal P(\zeta),$$

下确界取遍 $[0,1]$ 上的概率分布函数。Auffinger–Chen（2015）证明 $\mathcal P$ 严格凸，极小元（**Parisi 测度**）唯一。

取 $\zeta=\mathbf 1_{[q,1]}$（重叠恒为 $q$），$\mathcal P(\zeta)$ 恰好是 $\mathrm{RS}(q)$（例 2）。所以 RS 公式是 Parisi 公式在“只有一个原子”的测度上的特例；AT 线以外，极小元不再是单点测度。

**证明的两半。**

- **上界：Guerra 插值（2003）。** 对任意 $\zeta$，把 $H_N$ 与一个“由 $\zeta$ 决定的、层次化的独立场”线性插值，沿插值路径求导。导数可以写成一个关于重叠的完全平方的负数，再加上一个可控的项，于是对每个 $\zeta$，$F_N\le\mathcal P(\zeta)+O(\frac1N)$（$O(\frac1N)$ 来自 $i<j$ 的求和约定，与 $\zeta$ 无关），从而 $\limsup_NF_N\le\mathcal P(\zeta)$。插值法本身是 Slepian 比较不等式的一种精细化，用到的只是高斯分部积分 $\mathbb E[gf(g)]=\mathbb E[f'(g)]$。
- **下界：Talagrand（2006，Annals of Mathematics）。** Talagrand 证明 Guerra 舍去的那个平方项在 $\zeta$ 取得当的时候确实趋于零，用的是两套复本的耦合与一系列精巧的先验估计。
- **另一条路：Panchenko（2013，Annals of Mathematics）。** Aizenman–Sims–Starr（2003）的“空腔”方法把 $F_N$ 写成对所有可能的重叠结构取下确界；Panchenko 证明，在扰动后的模型中重叠满足 Ghirlanda–Guerra 恒等式，进而必然是**超度量**的：任三个复本的重叠 $R_{12},R_{13},R_{23}$ 中最小的两个相等。超度量结构正是 Parisi 层次的数学内容，由此得到下界的一个更概念化的证明。

Talagrand 因这一系列工作（以及他在测度集中与随机过程上的工作）获 2024 年 Abel 奖。

## 零温度：基态能量与优化

$\beta\to\infty$ 时 $\frac{1}{\beta}F_N\to\frac1N\mathbb E\max_\sigma H_N(\sigma)$，Parisi 公式给出它的极限

$$\mathsf P_*=\lim_{N\to\infty}\frac1N\mathbb E\max_{\sigma}H_N(\sigma)\approx0.7632,$$

而 RS 公式给出 $\sqrt{2/\pi}\approx0.7979$，偏大。Auffinger–Chen–Zeng（2020）证明零温度的 Parisi 测度的支集含无穷多个点，即 SK 模型在零温度是“无穷步”复本对称破缺的。

这个常数有组合意义。$\max_\sigma H_N(\sigma)$ 是在超立方体上最大化一个随机二次型，等价于加权完全图上的最大割。Dembo–Montanari–Sen（2017）证明，平均度为 $d$ 的稀疏随机图 $G(n,\frac dn)$ 的最大割满足

$$\frac{\mathrm{MaxCut}}{n}=\frac d4+\mathsf P_*\sqrt{\frac d4}+o\big(\sqrt d\big)\qquad(n\to\infty\text{ 后 }d\to\infty).$$

**算法与“重叠间隙”。** 最优值已知，能否在多项式时间内**找到**接近最优的 $\sigma$？Montanari（2019）给出一个基于近似消息传递的算法，在“零温度 Parisi 测度的支集是整个 $[0,1)$”（无重叠间隙）这个当时未证明的假设下（2026 年已有预印本声称证明了它，见下），以高概率找到能量至少 $(1-\varepsilon)N\mathsf P_*$ 的构型。反过来，Gamarnik 等人发展的**重叠间隙性质**说明：如果近似最优解之间的重叠不能取某个区间内的值，一大类“稳定”的算法都会失败；对 Ising 自旋的纯 $p$-自旋模型（$p\ge4$ 为偶数），“存在重叠间隙”已经被证明（Chen–Gamarnik–Panchenko–Rahman，2019），由此推出局部算法、近似消息传递等算法达不到最优值。于是 Parisi 测度的支集形状直接决定了优化问题的计算难度。

## 与学习、推断的联系

- **感知机**：$N$ 维中能用一个线性分类器正确分开多少个随机模式？Gardner（1988）用复本方法算出球面感知机的容量是每维 $2$ 个模式，Krauth–Mézard（1989）预言 Ising 感知机（权重取 $\pm1$）的容量约为 $0.833$。后者的严格证明有了很大进展（Ding–Sun 等），部分结果依赖经数值验证的假设。
- **随机约束满足问题**：Ding–Sly–Sun（2015 年公布，2022 年发表于 Annals of Mathematics）对充分大的 $k$ 证明了随机 $k$-SAT 的可满足性阈值等于“一步复本对称破缺”给出的物理预言。对较小的 $k$（包括 $k=3$），2026 年下半年才有预印本，见下。
- **高维推断**：低秩矩阵估计、稀疏 PCA 等问题的信息论极限由形如 RS 公式的变分式给出，不少已被严格证明；“信息上可行而计算上困难”的区间往往与上面的重叠间隙相对应。

## 已知、未知与 2026 年的新声明

**经同行评议并被普遍接受的定理**：高温相的退火公式；Parisi 公式（SK 与混合 $p$-自旋模型）；Parisi 测度唯一；扰动后的超度量性；零温度无穷步破缺；$h=0$ 时，$\beta$ 略大于 $1$ 的 Parisi 测度支在一个从原点开始的区间上，只在右端点有原子（Zhou，2026 年发表于 Communications on Pure and Applied Mathematics）；$\beta$ 小或 $h$ 大时的 RS 区域；AT 线在外场为中心化高斯随机变量时就是真正的相变线（W.-K. Chen，2021）。

**截至 2026 年，已发表的文献没有解决的问题**（其中多数在 2026 年有了预印本，见下）：

1. 确定外场 $h\ne0$ 时 AT 线是否恰好是 RS 失效的边界（已发表的结果是：AT 线以外 RS 失效，由 Toninelli 证明；线内只证明了部分区域）。
2. 有限维的 Edwards–Anderson 模型（只有格点近邻相互作用）：低温下是否有复本对称破缺？Parisi 图景与 Fisher–Huse 的“液滴”图景之争仍无定论，严格结果很少（Chatterjee 2023 年的预印本证明了零温度下基态对无序扰动敏感等性质）。
3. 低温下 $\log Z_N$ 的涨落量级。一种常见的物理预言是标准差为 $N^{1/6}$；高温时涨落只是 $O(1)$ 量级并且渐近正态（Aizenman–Lebowitz–Ruelle）。
4. 对一切 $\beta>1$，SK 模型的 Parisi 测度的支集是否是一个区间；零温度时它是否是整个 $[0,1)$（Montanari 算法所需的“无重叠间隙”假设）。
5. 稀疏（稀释）模型的 Parisi 型公式（Mézard–Parisi 的空腔公式），以及 $k$ 较小时随机 $k$-SAT 的阈值。

**2026 年的预印本。** 截至 2026 年 12 月都还没有经过同行评议：

- **AT 线**：Lopatto（4 月，arXiv 2604.11921）证明 $h>0$ 的 SK 模型在 de Almeida–Thouless 预言的整个区域内复本对称公式都成立；Kusuoka–Nakajima（8 月，arXiv 2608.23413）用不依赖 Parisi 公式的方法给出另一个证明，并附 Lean 形式化。两份独立的证明都指向第 1 个问题的肯定回答。注意对一般的混合 $p$-自旋模型，推广的 AT 条件并不刻画 RS 区域。
- **完全复本对称破缺**：Lopatto（7 月，arXiv 2607.11756）证明 $h=0$ 时对每个 $\beta>1$，Parisi 测度支在区间 $[0,q_\beta]$ 上，内部有光滑密度，只在 $q_\beta$ 处有原子；H.-B. Chen（7 月，arXiv 2607.18032，注明由模型生成证明）处理零温度，得到支集为 $[0,1)$。这正是第 4 个问题。
- **稀释模型**：Panchenko（10 月，arXiv 2610.39545）对随机 $K$-SAT 与偶数 $p$ 的稀释 $p$-自旋模型证明了 Mézard–Parisi 公式，与下表第 221 族的方法不同。
- **随机 $k$-SAT 的阈值**：Carenini（10 月，ECCC TR26-229）证明对每个 $k\ge3$ 极限阈值存在；Achlioptas–Vorobyev（12 月，arXiv 2612.21251）声称对每个 $k\ge3$ 阈值都等于物理预言，$k=3$ 时约为 $4.2668$，并附 Lean 形式化。

**2026 年下半年的新声明。** 2026 年 10 月 6 日 OpenAI 公开的七百余篇模型生成稿件中，有几族也直接针对上面的问题（稿件署期均为 2026 年 9 月下旬）：

| 族 | 声称的结果（确切范围） | 形式化 |
| --- | --- | --- |
| 217 | 零外场、$\beta>1$ 的 SK 模型，$\operatorname{Var}\log Z_N\sim c_\beta N^{1/3}$，标准化后收敛到一个非退化的极限分布（上面第 3 个问题） | 发布方的形式化目录中没有这一族 |
| 221 | 满足 Panchenko–Talagrand 假设的、偶数元相互作用的稀释 Ising 模型，自由能等于 Mézard–Parisi 层次空腔泛函的下确界（第 5 个问题的一部分） | 发布方给出了主定理的 Lean 形式化 |
| 281 | 零外场 SK 模型零温度 Parisi 泛函的每个极小元的支集是整个 $[0,1)$（第 4 个问题的一部分）；并由此推出量子近似优化算法（QAOA）在“先 $N\to\infty$ 再加深线路”的意义下达到基态能量 | Lean 只覆盖“支集无间隙”与若干变分恒等式（以“极小元存在”为前提），不覆盖 QAOA 的收敛 |
| 222、234 | 感知机的自由能、正交不变耦合矩阵的 Ising 自旋玻璃的自由能变分公式 | 234 有 Lean；222 部分有 Lean（如球面感知机的变分公式），Ising 感知机只形式化了变分值有限 |

截至 2026 年 12 月，这些稿件都没有经过同行评议，就公开资料所见也没有对稿件本身的第三方核对报告，应归入“已公布、核对尚未完成”；其中第 221 族的公式和第 281 族的“支集无间隙”另有上面列出的、人署名的预印本。“支集无间隙”正是 Montanari 算法所需的假设；如果它成立，那个算法的结论就变成无条件的。形式化验证只保证从写下的形式陈述出发推导无误，不保证形式陈述与原问题逐字一致，也不等于证明思想已被理解；Parisi 公式等已发表的定理不受这些声明影响。

## 与其他方向的联系

自平均性来自高斯集中（g-prob-concentration）；退火计算与二阶矩是大偏差（g-prob-ldp）的直接应用；正交不变耦合与随机矩阵（f-ana-rmt）、自由概率（f-ana-free）相连；有向聚合物与 KPZ（f-ana-kpz）是“带无序的统计力学”的另一支。

# 例题

## 例 1：高温相的二阶矩计算

设 $h=0$。（1）求 $\mathbb EZ_N$；（2）证明 $\frac{\mathbb EZ_N^2}{(\mathbb EZ_N)^2}\to\frac{e^{-\beta^2/2}}{\sqrt{1-\beta^2}}$（$\beta<1$），而 $\beta>1$ 时这个比值指数增长；（3）说明为什么（2）推出 $\beta<1$ 时 $\lim F_N=\log2+\frac{\beta^2}{4}$。

### 解

（1）$H_N(\sigma)$ 是方差 $\frac{N-1}{2}$ 的正态变量，$\mathbb E\,e^{\beta H_N(\sigma)}=e^{\beta^2(N-1)/4}$，对 $2^N$ 个 $\sigma$ 求和：$\mathbb EZ_N=2^Ne^{\beta^2(N-1)/4}$。

（2）$\mathbb EZ_N^2=\sum_{\sigma,\tau}\mathbb E\,e^{\beta(H_N(\sigma)+H_N(\tau))}=\sum_{\sigma,\tau}e^{\beta^2\operatorname{Var}(H_N(\sigma)+H_N(\tau))/2}$。由协方差公式，

$$\operatorname{Var}\big(H_N(\sigma)+H_N(\tau)\big)=2\cdot\frac{N-1}{2}+2\cdot\frac{NR^2-1}{2}=(N-1)+(NR^2-1),$$

$R=R(\sigma,\tau)$。除以 $(\mathbb EZ_N)^2=4^Ne^{\beta^2(N-1)/2}$：

$$\frac{\mathbb EZ_N^2}{(\mathbb EZ_N)^2}=e^{-\beta^2/2}\,\mathbb E\,e^{\beta^2NR^2/2},$$

其中 $\sigma,\tau$ 独立均匀，$R=\frac1N\sum_i\varepsilon_i$，$\varepsilon_i=\sigma_i\tau_i$ 是独立的等概率 $\pm1$。

- $\beta<1$：由中心极限定理 $\sqrt NR\to N(0,1)$；由 Hoeffding 不等式 $\mathbb P(\lvert\sqrt NR\rvert\ge s)\le2e^{-s^2/2}$，$e^{\beta^2NR^2/2}$ 一致可积。所以极限是 $\mathbb E\,e^{\beta^2X^2/2}=\frac{1}{\sqrt{1-\beta^2}}$（$X$ 标准正态）。
- $\beta>1$：由 Cramér 定理，$R$ 满足以 $I(r)=\frac{1+r}{2}\log(1+r)+\frac{1-r}{2}\log(1-r)$ 为速率函数的大偏差原理，由 Varadhan 引理 $\frac1N\log\mathbb E\,e^{N\beta^2R^2/2}\to\sup_r\big(\frac{\beta^2r^2}{2}-I(r)\big)$。$I(r)=\frac{r^2}{2}+\frac{r^4}{12}+\cdots$，所以当 $\beta>1$ 时小的 $r$ 已使括号为正，上确界大于零，比值指数增长。（数值上 $\beta=1.2$ 时上确界约为 $0.094$。）

（3）由 Paley–Zygmund 不等式，$\mathbb P\big(Z_N\ge\frac12\mathbb EZ_N\big)\ge\frac14\frac{(\mathbb EZ_N)^2}{\mathbb EZ_N^2}\ge c>0$ 对大 $N$ 成立。在这个事件上 $\frac1N\log Z_N\ge\frac1N\log\mathbb EZ_N-\frac{\log2}{N}$。如果 $F_N$ 比退火值小一个固定的 $\delta>0$，那么 $\frac1N\log Z_N$ 要超出自己的期望至少约 $\delta$，由自平均性这个概率不超过 $2e^{-N\delta^2/\beta^2}$，与“概率至少为 $c$”矛盾。于是 $F_N$ 与退火值之差趋于零。$\beta>1$ 时二阶矩爆炸，这个论证失效，而真实的自由能也确实小于退火值。

## 例 2：从 Parisi 泛函推出复本对称公式

取 $\zeta=\mathbf 1_{[q,1]}$（序参量是 $q$ 处的单点测度），求 $\mathcal P(\zeta)$；再求 $\mathrm{RS}(q)$ 的驻点方程，并讨论 $h=0$ 时 $q=0$ 何时是极小点。

### 解

**在 $[q,1]$ 上**，$\zeta=1$，方程是 $\partial_t\Phi+\frac{\beta^2}{2}\big(\partial_y^2\Phi+(\partial_y\Phi)^2\big)=0$。令 $u=e^\Phi$，则 $\partial_tu+\frac{\beta^2}{2}\partial_y^2u=0$，这是倒向热方程，终值 $u(1,y)=\cosh y$。由高斯积分

$$u(t,y)=\mathbb E\cosh\big(y+\beta\sqrt{1-t}\,z\big)=\cosh(y)\,e^{\beta^2(1-t)/2},$$

所以 $\Phi(q,y)=\log\cosh y+\frac{\beta^2(1-q)}{2}$。

**在 $[0,q)$ 上**，$\zeta=0$，方程是倒向热方程 $\partial_t\Phi+\frac{\beta^2}{2}\partial_y^2\Phi=0$，于是

$$\Phi(0,h)=\mathbb E\,\Phi\big(q,h+\beta\sqrt q\,z\big)=\mathbb E\log\cosh\big(\beta\sqrt q\,z+h\big)+\frac{\beta^2(1-q)}{2}.$$

**惩罚项**：$\frac{\beta^2}{2}\int_q^1t\,\dd t=\frac{\beta^2(1-q^2)}{4}$。合起来

$$\mathcal P(\zeta)=\log2+\mathbb E\log\cosh(\beta\sqrt q\,z+h)+\frac{\beta^2}{4}\big(2-2q-1+q^2\big)=\mathrm{RS}(q).$$

**驻点方程。** 用高斯分部积分 $\mathbb E[zf(z)]=\mathbb E[f'(z)]$：

$$\frac{\dd}{\dd q}\mathbb E\log\cosh(\beta\sqrt q\,z+h)=\frac{\beta}{2\sqrt q}\mathbb E\big[z\tanh(\cdot)\big]=\frac{\beta^2}{2}\mathbb E\,\mathrm{sech}^2(\cdot)=\frac{\beta^2}{2}\big(1-\mathbb E\tanh^2(\cdot)\big),$$

而 $\frac{\dd}{\dd q}\frac{\beta^2(1-q)^2}{4}=-\frac{\beta^2(1-q)}{2}$。相加得

$$\mathrm{RS}'(q)=\frac{\beta^2}{2}\Big(q-\mathbb E\tanh^2(\beta\sqrt q\,z+h)\Big),$$

驻点正是自洽方程 $q=\mathbb E\tanh^2(\beta\sqrt q\,z+h)$。

**$h=0$ 时。** $q=0$ 总是驻点，$\mathrm{RS}(0)=\log2+\frac{\beta^2}{4}$ 就是退火值。$q$ 很小时 $\tanh^2(\beta\sqrt qz)\approx\beta^2qz^2$，所以 $\mathrm{RS}'(q)\approx\frac{\beta^2}{2}(1-\beta^2)q$。$\beta<1$ 时它为正，$q=0$ 是局部极小，与例 1 一致；$\beta>1$ 时它为负，$\mathrm{RS}$ 从 $q=0$ 开始下降，在某个 $q_*>0$ 处取极小。例如 $\beta=1.5$ 时数值解得 $q_*\approx0.353$，$\mathrm{RS}(q_*)\approx1.2388$，小于退火值 $1.2556$。由 Guerra 的上界，二者都是 $\limsup F_N$ 的上界；但此时 $\beta^2\mathbb E\,\mathrm{sech}^4(\beta\sqrt{q_*}z)\approx1.14>1$，AT 条件不成立，RS 解不稳定，真正的下确界在非单点测度处取得，严格更小。

# 易错点

- 把“退火”当成“淬火”。$\frac1N\log\mathbb EZ_N$ 只是上界（Jensen 不等式），它由极罕见的无序样本主导；$\beta>1$ 时两者不相等。物理量是 $\mathbb E\log Z_N$，不是 $\log\mathbb EZ_N$。
- 记反 Parisi 公式中的 inf 与 sup。按本文的约定，自由能等于 Parisi 泛函的**下确界**：Guerra 插值对每个 $\zeta$ 给出上界。复本计算里“$n\to0$ 时极大变极小”的怪现象正是这个方向的来源。
- 以为复本对称公式在 AT 线内处处已被证明，或以为它在 $\beta>1$、$h=0$ 时仍正确。$h=0$ 时它只在 $\beta\le1$ 正确；$h\ne0$ 时 AT 线恰为边界，2026 年才有预印本给出证明，还没有经过同行评议。
- 把 SK 模型的结论直接搬到有限维。Parisi 公式是平均场模型的定理；三维 Edwards–Anderson 模型是否有复本对称破缺仍是公开问题。
- 以为知道最优值就能高效地找到最优解。$\mathsf P_*$ 已知，而近似最优解能否在多项式时间内找到取决于 Parisi 测度的支集形状（重叠间隙），这是另一个问题。

# 题库

## [fill] 难度1
SK 模型中 $H_N(\sigma)=\frac{1}{\sqrt N}\sum_{i<j}g_{ij}\sigma_i\sigma_j$。$N=11$ 时 $\operatorname{Var}H_N(\sigma)=$ ____

= 5

### 解析
$\operatorname{Var}H_N(\sigma)=\frac1N\sum_{i<j}(\sigma_i\sigma_j)^2=\frac1N\binom N2=\frac{N-1}{2}=5$。它与 $\sigma$ 无关，因为 $\sigma_i^2=1$。

## [fill] 难度1
取 $N=5$，$\sigma=(1,1,1,1,-1)$，$\tau=(1,1,-1,1,1)$。重叠 $R(\sigma,\tau)=\frac1N\sum_i\sigma_i\tau_i=$ ____

= 1/5

### 解析
逐项相乘得 $1,1,-1,1,-1$，和为 $1$，除以 $5$ 得 $\frac15$。重叠是两个构型的“相似度”，$R=1$ 表示相同，$R=-1$ 表示全部相反。

## [choice] 难度2
$h=0$ 时 SK 模型的退火自由能 $\lim\frac1N\log\mathbb EZ_N$ 等于

- ( ) $\log2$
- (x) $\log2+\frac{\beta^2}{4}$
- ( ) $\log2+\frac{\beta^2}{2}$
- ( ) $\frac{\beta^2}{4}$

### 解析
$\mathbb EZ_N=2^Ne^{\beta^2(N-1)/4}$，取对数除以 $N$ 得 $\log2+\frac{\beta^2(N-1)}{4N}\to\log2+\frac{\beta^2}{4}$。误用 $\operatorname{Var}H_N=N$（忘了只对 $i<j$ 求和）会得到 $\frac{\beta^2}{2}$；漏掉 $2^N$ 个构型的熵会丢掉 $\log2$。

## [tf] 难度2
对每个 $N$ 和每个 $\beta$，都有 $\frac1N\mathbb E\log Z_N\le\frac1N\log\mathbb EZ_N$。

= 对

### 解析
$\log$ 是凹函数，由 Jensen 不等式 $\mathbb E\log Z\le\log\mathbb EZ$。这就是“退火自由能是上界”。等号在极限意义下当且仅当 $\beta\le1$（$h=0$）时成立。

## [choice] 难度2
用高斯集中不等式控制 $\frac1N\log Z_N$ 的涨落时，关键的一步是它作为 $(g_{ij})$ 的函数的 Lipschitz 常数。这个常数的量级是

- ( ) $\beta$
- (x) $\beta/\sqrt N$
- ( ) $\beta/N$
- ( ) $\beta\sqrt N$

### 解析
梯度分量 $\frac{\beta}{N^{3/2}}\langle\sigma_i\sigma_j\rangle$ 共有 $\binom N2$ 个，平方和不超过 $\frac{\beta^2}{2N}$，Lipschitz 常数约为 $\frac{\beta}{\sqrt{2N}}$。于是涨落是 $N^{-1/2}$ 量级，偏离 $t$ 的概率不超过 $2e^{-Nt^2/\beta^2}$。$\beta/N$ 是只数了一个分量；$\beta$ 或 $\beta\sqrt N$ 忘了 $\frac1N$ 与 $\frac{1}{\sqrt N}$ 两个归一化。

## [fill] 难度2
$h=0$ 时复本对称解 $q=0$ 的 de Almeida–Thouless 稳定性条件 $\beta^2\,\mathbb E\,\mathrm{sech}^4(\beta\sqrt q\,z)\le1$ 化为 $\beta\le\beta_c$，其中 $\beta_c=$ ____

= 1

### 解析
$q=0$ 时 $\mathrm{sech}^4(0)=1$，条件是 $\beta^2\le1$，即 $\beta\le1$。这与“$h=0$ 时退火公式恰在 $\beta\le1$ 成立”的定理吻合：$\beta_c=1$ 是 SK 模型的自旋玻璃相变点。

## [choice] 难度3
按本文的符号约定，Parisi 公式说的是

- (x) $\lim F_N=\inf_\zeta\mathcal P(\zeta)$，并且对每个 $\zeta$ 都有 $\limsup_NF_N\le\mathcal P(\zeta)$
- ( ) $\lim F_N=\sup_\zeta\mathcal P(\zeta)$，并且对每个 $\zeta$ 都有 $\liminf_NF_N\ge\mathcal P(\zeta)$
- ( ) $\lim F_N=\mathcal P(\zeta)$ 对每个 $\zeta$ 都成立
- ( ) $\lim F_N$ 等于复本对称公式 $\mathrm{RS}(q)$ 在自洽方程的解处的值

### 解析
Guerra 插值对每个 $\zeta$ 给出上界 $\limsup_NF_N\le\mathcal P(\zeta)$，Talagrand 证明下确界可以达到，所以是 inf。不同的 $\zeta$ 给出不同的 $\mathcal P(\zeta)$，不可能对每个都相等。复本对称公式只是单点测度的特例，低温下不正确。

## [multi] 难度3
截至 2026 年，下列哪些是已经正式发表并被普遍接受的定理？

- (x) SK 模型（以及混合偶 $p$-自旋模型）的极限自由能由 Parisi 公式给出
- (x) 在适当扰动的模型中，三个复本的重叠满足超度量性
- ( ) 对一切 $h\ne0$，复本对称解在 AT 线以内都给出正确的自由能
- ( ) 三维 Edwards–Anderson 模型在低温下存在复本对称破缺

### 解析
Parisi 公式由 Talagrand（2006）证明，Panchenko 对奇数 $p$ 推广；超度量性是 Panchenko（2013）的定理。AT 线以内 RS 是否处处正确，已发表的只有部分区域以及中心化高斯外场的情形，确定外场的全区域在 2026 年还只有预印本；有限维 Edwards–Anderson 模型的低温结构是公开问题。

## [choice] 难度3
SK 模型的基态能量密度 $\lim\frac1N\mathbb E\max_\sigma H_N(\sigma)$ 的正确值约为

- ( ) $\sqrt{2/\pi}\approx0.798$
- (x) $0.763$
- ( ) $\sqrt{\log2}\approx0.833$
- ( ) $\frac12$

### 解析
Parisi 公式在零温度的极限给出 $\mathsf P_*\approx0.7632$。$\sqrt{2/\pi}$ 是复本对称解的预言，偏大，这正是 SK 最初的解出问题的地方之一。$\sqrt{\log2}$ 是一阶矩（并的界）给出的上界：把 $2^N$ 个方差约 $\frac N2$ 的高斯变量当成独立的，最大值约为 $\sqrt{2\log2^N\cdot\frac N2}=N\sqrt{\log2}$；它忽略了 $H_N(\sigma)$ 之间的正相关，所以只是上界，不是正确值。$\frac12$ 没有依据。

## [tf] 难度3
2026 年 OpenAI 公布的稿件声称零温度 SK 模型的 Parisi 测度支集是整个 $[0,1)$，并附有 Lean 形式化；因此 QAOA 在 SK 模型上达到基态能量这一结论也已经通过了机器验证。

= 错

### 解析
据发布方的说明，Lean 形式化覆盖的是“极小元支集无间隙”和若干变分恒等式，并明确不包括 QAOA 线路能量的收敛。而且整组结果截至 2026 年 12 月没有经过同行评议。判断一条声明要先问“形式化的是哪一句”，再问形式陈述是否忠实于原问题。

## [open] 难度4
设 $h=0$。证明：对每个 $q\in[0,1]$，$\mathrm{RS}(q)\le\mathrm{RS}(0)$ 当 $\beta>1$ 且 $q$ 充分小时成立且不等号严格；并解释这与“$\beta>1$ 时真实自由能严格小于退火值”的关系。（可以使用 Guerra 的上界：对每个 $q$，$\limsup_NF_N\le\mathrm{RS}(q)$。）

### 解析
由例 2，$\mathrm{RS}'(q)=\frac{\beta^2}{2}\big(q-\mathbb E\tanh^2(\beta\sqrt q\,z)\big)$。对小的 $q$，用 $\tanh^2x=x^2-\frac23x^4+O(x^6)$：

$$\mathbb E\tanh^2(\beta\sqrt qz)=\beta^2q\,\mathbb Ez^2-\frac23\beta^4q^2\,\mathbb Ez^4+O(q^3)=\beta^2q-2\beta^4q^2+O(q^3).$$

所以 $\mathrm{RS}'(q)=\frac{\beta^2}{2}\big((1-\beta^2)q+2\beta^4q^2+O(q^3)\big)$。$\beta>1$ 时第一项为负并在小 $q$ 处占主导，$\mathrm{RS}$ 在 $(0,q_0)$ 上严格递减，于是 $\mathrm{RS}(q)<\mathrm{RS}(0)=\log2+\frac{\beta^2}{4}$ 对 $0<q<q_0$ 成立。

关系：Guerra 的插值给出 $\limsup_NF_N\le\mathrm{RS}(q)$ 对每个 $q$ 成立，取 $q\in(0,q_0)$ 得

$$\limsup_{N\to\infty}F_N\le\mathrm{RS}(q)<\log2+\frac{\beta^2}{4}.$$

所以 $\beta>1$ 时真实自由能严格小于退火值，这给出了 Aizenman–Lebowitz–Ruelle 定理中“当且仅当”的一个方向的简单证明。注意这个论证只说明复本对称的 $q=0$ 不是答案，并没有说明 $\min_q\mathrm{RS}(q)$ 是答案：AT 条件在 $q_*$ 处也不成立，真正的值还要更小。
