---
id: g-comb-probmethod
summary: 一阶矩不够用时的三件工具：二阶矩方法、Lovász 局部引理和熵方法，以及它们各自适用的场合。
---

# 直觉

概率方法的入门版本只用期望：若“坏结构”个数的期望小于 $1$，就存在一个没有坏结构的对象。但有三类问题是一阶矩无能为力的。

**第一类：想证明某种结构“几乎必然出现”。** 期望很大并不说明什么——一个随机变量可以以 $\frac1n$ 的概率取 $n^2$、其余时候取 $0$，期望是 $n$，却几乎总是 $0$。要排除这种“期望被小概率的巨大值撑起来”的情况，需要控制方差，这就是二阶矩方法。

**第二类：坏事件很多，但彼此几乎独立。** 如果有 $n$ 个坏事件，每个概率为 $p$，并集上界要求 $np<1$；如果它们完全独立，只要 $p<1$ 就能同时避开。现实常在两者之间：每个坏事件只和少数几个别的坏事件有关。Lovász 局部引理说，这种“局部依赖”几乎和独立一样好，事件总数可以任意大。

**第三类：计数问题。** 要估计一个集合族的大小，可以从中均匀取一个元素，它的熵恰好是 $\log_2$ 族的大小；熵满足次可加性等不等式，于是“估计个数”变成“分坐标估计信息量”。

# 讲解

## 二阶矩方法

**引理** 设 $X$ 是非负随机变量，$\mathbb E X>0$。则

$$\mathbb P(X=0)\le\frac{\operatorname{Var}X}{(\mathbb E X)^2},\qquad \mathbb P(X>0)\ge\frac{(\mathbb E X)^2}{\mathbb E[X^2]} .$$

第一式是 Chebyshev 不等式取偏差 $t=\mathbb E X$；第二式来自 Cauchy–Schwarz 不等式，略强一些。

**推论** 若一列非负随机变量满足 $\operatorname{Var}X_n=o\bigl((\mathbb E X_n)^2\bigr)$，则 $\mathbb P(X_n>0)\to1$，并且 $X_n/\mathbb E X_n$ 依概率收敛到 $1$。

**指示变量之和。** 组合应用中通常 $X=\sum_i\mathbf 1_{A_i}$。记 $i\sim j$ 表示 $i\ne j$ 且 $A_i$、$A_j$ 不独立，令

$$\Delta=\sum_{i\sim j}\mathbb P(A_i\cap A_j)\quad(\text{对有序对求和}).$$

因为独立的一对协方差为零，而 $\operatorname{Cov}(\mathbf 1_{A_i},\mathbf 1_{A_j})\le\mathbb P(A_i\cap A_j)$、$\operatorname{Var}\mathbf 1_{A_i}\le\mathbb P(A_i)$，所以

$$\operatorname{Var}X\le\mathbb E X+\Delta .$$

于是只要 $\mathbb E X\to\infty$ 且 $\Delta=o\bigl((\mathbb E X)^2\bigr)$，就有 $X>0$ 以趋于 $1$ 的概率成立。一阶矩（Markov 不等式）给出“$\mathbb E X\to0$ 则 $X=0$”，二阶矩给出另一个方向，两者合起来确定阈值。

二阶矩只是最弱的一种集中不等式。当 $X$ 是许多独立选择的 Lipschitz 函数时，Azuma–McDiarmid 型不等式给出指数级的集中，这是更精细的结果（如随机图色数的集中性）的工具。

## Lovász 局部引理

设 $A_1,\dots,A_n$ 是同一概率空间中的事件。顶点集为 $\{1,\dots,n\}$ 的图 $D$ 称为它们的**依赖图**，如果每个 $A_i$ 都与事件族 $\{A_j: j\ne i,\ j\text{ 不与 }i\text{ 相邻}\}$ **相互独立**（即与这族事件的任意布尔组合独立）。

**定理（局部引理，对称形式）** 设每个 $\mathbb P(A_i)\le p$，依赖图的最大度不超过 $d$。若

$$e\,p\,(d+1)\le1,$$

则 $\mathbb P\bigl(\bigcap_i\overline{A_i}\bigr)>0$。

**定理（局部引理，一般形式）** 若存在实数 $x_1,\dots,x_n\in[0,1)$ 使得对每个 $i$，

$$\mathbb P(A_i)\le x_i\prod_{j\sim i}(1-x_j)$$

（乘积取遍依赖图中 $i$ 的邻点），则 $\mathbb P\bigl(\bigcap_i\overline{A_i}\bigr)\ge\prod_i(1-x_i)>0$。

**证明梗概。** 对 $|S|$ 归纳证明：对任意 $S\subseteq\{1,\dots,n\}$ 和 $i\notin S$，

$$\mathbb P\Bigl(A_i\ \Big|\ \bigcap_{j\in S}\overline{A_j}\Bigr)\le x_i .$$

把 $S$ 分成 $i$ 的邻点 $S_1$ 与非邻点 $S_2$。条件概率写成分式：分子 $\mathbb P\bigl(A_i\cap\bigcap_{S_1}\overline{A_j}\mid\bigcap_{S_2}\overline{A_j}\bigr)\le\mathbb P\bigl(A_i\mid\bigcap_{S_2}\overline{A_j}\bigr)=\mathbb P(A_i)$（用到相互独立性）；分母 $\mathbb P\bigl(\bigcap_{S_1}\overline{A_j}\mid\bigcap_{S_2}\overline{A_j}\bigr)$ 用归纳假设逐个展开，不小于 $\prod_{j\in S_1}(1-x_j)$。两者相除不超过 $x_i$。最后用乘法公式 $\mathbb P\bigl(\bigcap\overline{A_i}\bigr)=\prod_i\mathbb P\bigl(\overline{A_i}\mid\overline{A_1}\cap\dots\cap\overline{A_{i-1}}\bigr)\ge\prod_i(1-x_i)$。

与并集上界对比：并集上界要求**全局**条件 $\sum_i\mathbb P(A_i)<1$；局部引理只要求**局部**条件，对事件总数 $n$ 没有任何限制。代价是结论中的概率可能指数地小，所以它证明的是“存在”，而不是“随机取一个多半就行”。Moser 与 Tardos（2010）证明了在“事件由独立变量决定”的常见框架下，反复重抽被违反事件所涉及的变量，就能在期望多项式时间内找到所需的对象。

## 熵方法

取值于有限集的随机变量 $X$ 的 **Shannon 熵**为

$$H(X)=-\sum_x\mathbb P(X=x)\log_2\mathbb P(X=x).$$

需要的性质只有几条：

- $H(X)\le\log_2|\operatorname{supp}X|$，等号当且仅当 $X$ 在其支撑上均匀分布；
- 链式法则 $H(X,Y)=H(X)+H(Y\mid X)$，条件不增加熵：$H(Y\mid X)\le H(Y)$；
- 因而有次可加性 $H(X_1,\dots,X_n)\le\sum_iH(X_i)$。

**计数原理。** 要估计有限集 $\mathcal F$ 的大小，取 $X$ 在 $\mathcal F$ 上均匀分布，则 $\log_2|\mathcal F|=H(X)$，再用熵不等式从上方估计 $H(X)$。

**定理（Shearer 引理）** 设 $X=(X_1,\dots,X_n)$，$\mathcal S$ 是 $\{1,\dots,n\}$ 的一族子集（可重复），每个 $i$ 至少属于其中 $k$ 个。记 $X_S=(X_i)_{i\in S}$，则

$$k\,H(X)\le\sum_{S\in\mathcal S}H(X_S).$$

取 $\mathcal S$ 为全体单点集（$k=1$）就回到次可加性。取 $n=3$、$\mathcal S=\{\{1,2\},\{2,3\},\{1,3\}\}$（$k=2$），对有限集 $S\subseteq\Z^3$ 上的均匀分布应用，得到离散 **Loomis–Whitney 不等式**：

$$|S|^2\le|S_{xy}|\cdot|S_{yz}|\cdot|S_{xz}|,$$

其中 $S_{xy}$ 等是 $S$ 到三个坐标平面的投影。

# 例题

## 例 1：随机图中三角形的出现

设 $G(n,p)$ 表示 $n$ 个顶点、每对顶点独立地以概率 $p=p(n)$ 连边的随机图，$X$ 是其中三角形的个数。证明：若 $pn\to0$ 则 $\mathbb P(X>0)\to0$；若 $pn\to\infty$ 则 $\mathbb P(X>0)\to1$。

### 解

对每个三元顶点集 $S$，令 $A_S$ 为“$S$ 构成三角形”，$\mathbb P(A_S)=p^3$，所以

$$\mathbb E X=\binom n3p^3\sim\frac{(pn)^3}{6}.$$

**一阶矩。** 若 $pn\to0$，由 Markov 不等式 $\mathbb P(X>0)=\mathbb P(X\ge1)\le\mathbb E X\to0$。

**二阶矩。** 设 $pn\to\infty$，则 $\mathbb E X\to\infty$。两个不同的三元集 $S,T$：若 $|S\cap T|\le1$，它们没有公共边，$A_S$ 与 $A_T$ 独立；若 $|S\cap T|=2$，它们共用一条边，$A_S\cap A_T$ 要求 $5$ 条边都出现，概率为 $p^5$。这样的有序对 $(S,T)$ 有 $\binom n3\cdot3\cdot(n-3)$ 个（先选 $S$，再选公共边，再选 $T$ 的第三个顶点），所以

$$\Delta=3(n-3)\binom n3p^5\le\frac{n^4p^5}{2}.$$

于是

$$\frac{\operatorname{Var}X}{(\mathbb E X)^2}\le\frac{1}{\mathbb E X}+\frac{\Delta}{(\mathbb E X)^2}\le\frac1{\mathbb E X}+(1+o(1))\frac{n^4p^5/2}{n^6p^6/36}=\frac1{\mathbb E X}+(1+o(1))\frac{18}{n^2p}.$$

因为 $n^2p\ge np\to\infty$，右边趋于 $0$，由二阶矩引理 $\mathbb P(X=0)\to0$。

结论：$p=\frac1n$ 是三角形出现的阈值。

## 例 2：用局部引理证明 $k$-CNF 可满足

设 $\varphi$ 是一个 $k$-CNF 公式：每个子句恰含 $k$ 个不同变量的文字。如果每个子句至多与 $\dfrac{2^k}{e}-1$ 个其他子句有公共变量，证明 $\varphi$ 可满足。

### 解

**随机试验。** 给每个变量独立地以概率 $\frac12$ 赋真或假。令 $A_i$ 为“第 $i$ 个子句不被满足”。一个子句不被满足当且仅当它的 $k$ 个文字全为假，所以 $\mathbb P(A_i)=2^{-k}=:p$。

**依赖图。** 在两个子句有公共变量时连边。$A_i$ 只由第 $i$ 个子句的变量决定；与它无公共变量的那些子句对应的事件由另外的变量决定，因此 $A_i$ 与这族事件相互独立。这确实是一个依赖图，最大度 $d\le\frac{2^k}{e}-1$。

**验证条件。** $e\,p\,(d+1)\le e\cdot2^{-k}\cdot\frac{2^k}{e}=1$。由对称局部引理，$\mathbb P\bigl(\bigcap_i\overline{A_i}\bigr)>0$，即存在使所有子句都满足的赋值。

注意子句总数可以任意多。并集上界只能处理子句数少于 $2^k$ 的公式；局部引理把“总数少”换成了“每个子句的邻居少”。

## 例 3：边数与三角形个数

证明：有 $m$ 条边的图至多有 $\dfrac{(2m)^{3/2}}{6}$ 个三角形。

### 解

设图 $G$ 有 $T\ge1$ 个三角形。令 $(X,Y,Z)$ 在全体“有序三角形”（$x,y,z$ 两两相邻的有序三元组）上均匀分布，这样的三元组有 $6T$ 个，所以

$$H(X,Y,Z)=\log_2(6T).$$

对子集族 $\{\{X,Y\},\{Y,Z\},\{X,Z\}\}$ 用 Shearer 引理（每个坐标恰被覆盖 $2$ 次）：

$$2H(X,Y,Z)\le H(X,Y)+H(Y,Z)+H(X,Z).$$

$(X,Y)$ 总是一条“有序边”，共有 $2m$ 种可能，所以 $H(X,Y)\le\log_2(2m)$，其余两项同理。于是

$$2\log_2(6T)\le3\log_2(2m)\quad\Longrightarrow\quad 6T\le(2m)^{3/2}.$$

对 $K_n$：$6T=n(n-1)(n-2)$，$(2m)^{3/2}=\bigl(n(n-1)\bigr)^{3/2}$，两者之比趋于 $1$，所以常数 $\frac16$ 与指数 $\frac32$ 都是最优的。

# 易错点

- 认为 $\mathbb E X\to\infty$ 就能推出 $X>0$ 几乎必然成立。必须再验证方差条件；经典反例是含有“稠密子结构”的图（见随机图一节），其个数的期望趋于无穷，但几乎必然一个也没有。
- 计算 $\Delta$ 时把独立的事件对也算进去，或者漏掉“有序对”带来的因子。只有真正相关的对才计入，且约定按有序对求和。
- 把依赖图的条件理解成“$A_i$ 与每个非邻居**两两**独立”。局部引理需要的是 $A_i$ 与非邻居事件**整族**相互独立；两两独立不够。
- 认为局部引理给出了高概率。它只保证 $\mathbb P\bigl(\bigcap\overline{A_i}\bigr)>0$，这个概率可以随 $n$ 指数衰减。
- 用熵方法计数时忘了“均匀分布”这一步：$H(X)=\log_2|\mathcal F|$ 只对 $\mathcal F$ 上的均匀分布成立；对其边缘分布（一般不均匀）只有不等式 $H\le\log_2|\text{支撑}|$。

# 题库

## [choice] 难度1
设 $X$ 是取非负整数值的随机变量，$\mathbb E X>0$。下列不等式中对所有这样的 $X$ 都成立的是

- (x) $\mathbb P(X=0)\le\dfrac{\operatorname{Var}X}{(\mathbb E X)^2}$
- ( ) $\mathbb P(X=0)\le\dfrac{1}{\mathbb E X}$
- ( ) $\mathbb P(X=0)\le\mathbb E X$
- ( ) $\mathbb P(X=0)\le\dfrac{(\mathbb E X)^2}{\mathbb E[X^2]}$

### 解析
以 $\frac{\operatorname{Var}X}{(\mathbb EX)^2}$ 为上界的不等式是二阶矩引理：$\{X=0\}\subseteq\{|X-\mathbb EX|\ge\mathbb EX\}$，再用 Chebyshev 不等式。其余三个不等式都被简单的例子否定：取 $X$ 以概率 $0.1$ 为 $1$、以概率 $0.9$ 为 $0$，则 $\mathbb P(X=0)=0.9$，而 $\mathbb EX=0.1$，$\frac{(\mathbb EX)^2}{\mathbb E[X^2]}=0.1$；取 $X$ 以概率 $\frac1n$ 为 $n^2$、否则为 $0$，则 $\frac1{\mathbb EX}=\frac1n$ 而 $\mathbb P(X=0)=1-\frac1n$。注意 $\frac{(\mathbb EX)^2}{\mathbb E[X^2]}$ 是 $\mathbb P(X>0)$ 的**下界**，不是 $\mathbb P(X=0)$ 的上界。

## [tf] 难度2
设非负整数值随机变量 $X_n$ 满足 $\mathbb E X_n\to\infty$，则必有 $\mathbb P(X_n>0)\to1$。

= 错

### 解析
反例：$X_n$ 以概率 $\frac1n$ 取 $n^2$，以概率 $1-\frac1n$ 取 $0$。则 $\mathbb EX_n=n\to\infty$，但 $\mathbb P(X_n>0)=\frac1n\to0$。期望可以被小概率的巨大值撑起来，这正是需要二阶矩方法的原因。

## [fill] 难度2
在随机图 $G(10,\tfrac12)$（$10$ 个顶点，每条边独立地以概率 $\frac12$ 出现）中，三角形个数的期望是 ____

= 15

### 解析
由期望的线性性，$\mathbb EX=\binom{10}{3}\cdot\bigl(\tfrac12\bigr)^3=\frac{120}{8}=15$。这里不需要任何独立性：不同三角形的指示变量并不独立，但期望照样相加。

## [fill] 难度3
设 $\mathcal H$ 是 $5$-一致超图（每条边恰含 $5$ 个顶点），每条边至多与 $d$ 条其他边相交。把每个顶点独立均匀地染成红或蓝，坏事件为“某条边单色”，其概率为 $p=2\cdot2^{-5}=\frac1{16}$。对称局部引理的条件 $e\,p\,(d+1)\le1$ 能够保证 $\mathcal H$ 存在无单色边的 $2$-染色的最大整数 $d$ 是 ____

= 4

### 解析
条件化为 $d+1\le\frac{16}{e}\approx5.886$，即 $d\le4$。验证：$d=4$ 时 $e\cdot\frac1{16}\cdot5\approx0.849\le1$；$d=5$ 时 $e\cdot\frac1{16}\cdot6\approx1.019>1$。依赖图的合法性：边 $f$ 是否单色只取决于 $f$ 中顶点的颜色，与所有同 $f$ 不相交的边对应的事件相互独立。

## [choice] 难度3
局部引理中“$D$ 是事件 $A_1,\dots,A_n$ 的依赖图”的确切含义是

- (x) 每个 $A_i$ 与它的全体非邻居事件组成的事件族相互独立
- ( ) 每个 $A_i$ 与它的每一个非邻居事件分别独立即可
- ( ) $D$ 中相邻的两个事件一定不独立
- ( ) $D$ 中不相邻的事件一定互不相容

### 解析
依赖图要求的是“相互独立”：$A_i$ 与非邻居事件的任意布尔组合独立。仅有两两独立是不够的（三个事件可以两两独立而整体相关）。依赖图不要求相邻的事件真的相关——多连边不影响它是依赖图，只是使 $d$ 变大；“互不相容”更与此无关。

## [fill] 难度3
设有限集 $S\subseteq\Z^3$ 到三个坐标平面的投影分别含有 $6$、$8$、$12$ 个点。由 Loomis–Whitney 不等式，$|S|$ 至多是 ____

= 24

### 解析
$|S|^2\le6\times8\times12=576$，所以 $|S|\le24$。这个界可以达到：取 $2\times3\times4$ 的长方体格点 $S=\{1,2\}\times\{1,2,3\}\times\{1,2,3,4\}$，三个投影的大小恰为 $6,12,8$，而 $|S|=24$。

## [multi] 难度4
下列说法正确的有

- (x) 局部引理的结论对事件的总数 $n$ 没有限制
- ( ) 在对称局部引理的条件下，$\mathbb P\bigl(\bigcap_i\overline{A_i}\bigr)\ge\frac12$
- (x) 若 $\operatorname{Var}X_n=o\bigl((\mathbb EX_n)^2\bigr)$，则 $X_n/\mathbb EX_n$ 依概率收敛到 $1$
- ( ) 次可加性 $H(X,Y)\le H(X)+H(Y)$ 只有在 $X$ 与 $Y$ 独立时才成立
- (x) 并集上界需要 $\sum_i\mathbb P(A_i)<1$，而局部引理适用的情形中这个和可以任意大

### 解析
“对事件总数 $n$ 没有限制”与“$\sum_i\mathbb P(A_i)$ 可以任意大”都对：局部引理的条件是局部的（$p$ 与最大度 $d$），$n$ 可以任意大，$\sum_i\mathbb P(A_i)\approx np$ 也就可以任意大。“$\mathbb P\bigl(\bigcap_i\overline{A_i}\bigr)\ge\frac12$”错：一般形式给出的下界是 $\prod_i(1-x_i)$，它可以随 $n$ 指数衰减（想想 $n$ 个独立事件，每个概率 $p$，同时避开的概率是 $(1-p)^n$）。“$X_n/\mathbb EX_n$ 依概率收敛到 $1$”来自 Chebyshev 不等式：$\mathbb P(|X_n-\mathbb EX_n|\ge\varepsilon\mathbb EX_n)\le\frac{\operatorname{Var}X_n}{\varepsilon^2(\mathbb EX_n)^2}\to0$。“次可加性只有在独立时才成立”错：次可加性总成立，独立性是**等号**成立的条件。

## [open] 难度3
设 $X$ 是非负随机变量，$0<\mathbb E[X^2]<\infty$。证明 $\mathbb P(X>0)\ge\dfrac{(\mathbb EX)^2}{\mathbb E[X^2]}$，并由此推出 $\mathbb P(X=0)\le\dfrac{\operatorname{Var}X}{(\mathbb EX)^2}$（当 $\mathbb EX>0$ 时）。

### 解析
因为 $X\ge0$，有 $X=X\cdot\mathbf 1_{\{X>0\}}$。由 Cauchy–Schwarz 不等式，

$$\mathbb EX=\mathbb E\bigl[X\cdot\mathbf 1_{\{X>0\}}\bigr]\le\sqrt{\mathbb E[X^2]}\cdot\sqrt{\mathbb E\bigl[\mathbf 1_{\{X>0\}}^2\bigr]}=\sqrt{\mathbb E[X^2]\cdot\mathbb P(X>0)} .$$

两边平方并除以 $\mathbb E[X^2]>0$，得 $\mathbb P(X>0)\ge\frac{(\mathbb EX)^2}{\mathbb E[X^2]}$。

于是

$$\mathbb P(X=0)=1-\mathbb P(X>0)\le1-\frac{(\mathbb EX)^2}{\mathbb E[X^2]}=\frac{\mathbb E[X^2]-(\mathbb EX)^2}{\mathbb E[X^2]}=\frac{\operatorname{Var}X}{\mathbb E[X^2]}\le\frac{\operatorname{Var}X}{(\mathbb EX)^2},$$

最后一步用到 $\mathbb E[X^2]\ge(\mathbb EX)^2$。

## [open] 难度4
由局部引理的一般形式推出对称形式：若每个 $\mathbb P(A_i)\le p$，依赖图最大度不超过 $d$，且 $e\,p\,(d+1)\le1$，则 $\mathbb P\bigl(\bigcap_i\overline{A_i}\bigr)>0$。

### 解析
$d=0$ 时所有事件相互独立，且 $p\le\frac1e<1$，所以 $\mathbb P\bigl(\bigcap\overline{A_i}\bigr)=\prod(1-\mathbb P(A_i))>0$。下设 $d\ge1$，对所有 $i$ 取 $x_i=\frac{1}{d+1}\in[0,1)$。需要验证

$$\mathbb P(A_i)\le x_i\prod_{j\sim i}(1-x_j).$$

$i$ 在依赖图中至多有 $d$ 个邻点，每个因子 $1-\frac1{d+1}\in(0,1)$，所以

$$x_i\prod_{j\sim i}(1-x_j)\ge\frac{1}{d+1}\Bigl(1-\frac1{d+1}\Bigr)^d=\frac{1}{d+1}\cdot\frac{1}{\bigl(1+\frac1d\bigr)^d}>\frac{1}{e(d+1)},$$

这里用到 $\bigl(1+\frac1d\bigr)^d<e$。而假设给出 $\mathbb P(A_i)\le p\le\frac{1}{e(d+1)}$，所以一般形式的条件成立，从而

$$\mathbb P\Bigl(\bigcap_i\overline{A_i}\Bigr)\ge\prod_i(1-x_i)=\Bigl(1-\frac1{d+1}\Bigr)^n>0 .$$

顺便看到：这个下界随 $n$ 指数衰减，局部引理保证的只是“正概率”。
