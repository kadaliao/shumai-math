---
id: f-nt-galoisrep
summary: 用矩阵研究绝对 Galois 群：分圆特征、椭圆曲线的 Tate 模、ℓ 进表示与 Frobenius 的迹。
---

# 直觉

所有代数数组成的域 $\overline{\Q}$ 的对称群 $G_\Q=\operatorname{Gal}(\overline{\Q}/\Q)$，同时记录了全部有理系数多项式方程的对称性。它是数论的中心对象，却极难直接把握：除了恒等和复共轭，我们几乎写不出它的任何一个具体元素。

研究一个看不清的群，标准办法是看它如何作用在向量空间上，也就是研究它的**表示**。一维表示（特征）对应 $\Q$ 的交换扩张，这部分已经被类域论完全弄清楚了。要理解非交换的部分，就得研究二维以及更高维的表示。

这样的表示从哪里来？最自然的来源是几何。取一条有理系数的椭圆曲线 $E$，它的 $N$ 阶挠点共有 $N^2$ 个，构成群 $(\Z/N)^2$，坐标都是代数数。$G_\Q$ 的元素把挠点变成挠点，并且保持加法，于是每个 Galois 元素给出一个系数在 $\Z/N$ 中的 $2\times2$ 矩阵。让 $N=\ell,\ell^2,\ell^3,\dots$ 一起变化，就得到系数在 $\ell$ 进整数环 $\Z_\ell$ 中的二维表示。

妙处在于这个表示“记住”了 $E$ 的算术：对素数 $p$，有一个特殊的 Galois 元素 $\mathrm{Frob}_p$，它对应矩阵的迹恰好是 $a_p=p+1-\#E(\F_p)$。一条曲线在所有素数下的点数，被打包进了一个表示里。费马大定理的证明、朗兰兹纲领，说的都是这种表示。

# 讲解

## 绝对 Galois 群与 Frobenius

$G_\Q=\varprojlim_K\operatorname{Gal}(K/\Q)$（$K$ 取遍 $\Q$ 的有限 Galois 扩张）是一个射有限群：紧致、完全不连通。我们只考虑连续表示。

对每个素数 $p$，选定 $\overline{\Q}\hookrightarrow\overline{\Q}_p$ 就得到分解群 $G_{\Q_p}\hookrightarrow G_\Q$，它有正规子群惯性群 $I_p$，商 $G_{\Q_p}/I_p\cong\operatorname{Gal}(\overline{\F}_p/\F_p)$ 由 Frobenius $x\mapsto x^p$ 拓扑生成。

- 表示 $\rho$ 在 $p$ 处**非分歧**，是指 $\rho(I_p)$ 平凡。
- 这时 $\rho(\mathrm{Frob}_p)$ 有意义，但因为嵌入的选取不唯一，它只确定到共轭。所以谈论的总是共轭不变量：**迹**、行列式、特征多项式。

## 一维的例子：分圆特征

$G_\Q$ 作用在全体 $\ell$ 的幂次单位根上：对 $\sigma\in G_\Q$ 和 $\ell^n$ 次单位根 $\zeta$，有 $\sigma(\zeta)=\zeta^{c_n}$，其中 $c_n\in(\Z/\ell^n)^\times$。这些 $c_n$ 相容，合成一个 $\ell$ 进单位，得到**分圆特征**

$$\chi_\ell:G_\Q\to\Z_\ell^\times.$$

它在所有 $p\ne\ell$ 处非分歧，并且 $\chi_\ell(\mathrm{Frob}_p)=p$（Frobenius 把单位根 $\zeta$ 变成 $\zeta^p$）。它的像是无限群。

## 椭圆曲线的 Tate 模

设 $E$ 是 $\Q$ 上的椭圆曲线。$E[\ell^n]\cong(\Z/\ell^n)^2$，乘以 $\ell$ 给出映射 $E[\ell^{n+1}]\to E[\ell^n]$。**Tate 模**是

$$T_\ell E=\varprojlim_nE[\ell^n]\cong\Z_\ell^2,\qquad V_\ell E=T_\ell E\otimes_{\Z_\ell}\Q_\ell.$$

$G_\Q$ 的作用给出

$$\rho_{E,\ell}:G_\Q\to\operatorname{GL}_2(\Z_\ell),\qquad\bar\rho_{E,\ell}:G_\Q\to\operatorname{GL}_2(\F_\ell)\ (\text{模 }\ell\text{ 约化，即在 }E[\ell]\text{ 上的作用}).$$

设 $N$ 是 $E$ 的导子（坏约化素数的乘积，带适当的指数）。基本性质：

| 性质 | 内容 | 来源 |
| --- | --- | --- |
| 非分歧 | $\rho_{E,\ell}$ 在所有 $p\nmid\ell N$ 处非分歧 | 好约化时挠点的约化是单射（Néron–Ogg–Shafarevich 判别法还给出逆命题） |
| Frobenius 的迹 | $\operatorname{tr}\rho_{E,\ell}(\mathrm{Frob}_p)=a_p=p+1-\#E(\F_p)$ | 见下 |
| 行列式 | $\det\rho_{E,\ell}=\chi_\ell$，特别地 $\det\rho_{E,\ell}(\mathrm{Frob}_p)=p$ | Weil 配对 |
| 特征值 | $X^2-a_pX+p$ 的两个根绝对值都是 $\sqrt p$ | Hasse 定理 |

**为什么迹是 $a_p$。** 在 $\F_p$ 上，Frobenius 自同态 $\varphi:(x,y)\mapsto(x^p,y^p)$ 的不动点恰好是 $E(\F_p)$，所以 $\#E(\F_p)=\deg(1-\varphi)$。而自同态的次数等于它在 Tate 模上的行列式：

$$\#E(\F_p)=\det\left(1-\varphi\mid T_\ell E\right)=1-\operatorname{tr}\varphi+\det\varphi=1-\operatorname{tr}\varphi+p.$$

于是 $\operatorname{tr}\varphi=p+1-\#E(\F_p)=a_p$。

注意特征多项式 $X^2-a_pX+p$ 的系数是与 $\ell$ 无关的整数。不同的 $\ell$ 给出不同的表示（值域 $\operatorname{GL}_2(\Z_\ell)$ 都不一样），但它们的 Frobenius 数据相同。这样一族表示称为**相容系**。

## 一般的 ℓ 进表示

**定义**：$\ell$ 进 Galois 表示是连续同态 $\rho:G_\Q\to\operatorname{GL}_n(\overline{\Q}_\ell)$，通常还要求它在有限个素数之外非分歧。

为什么系数用 $\ell$ 进数而不用复数？因为 $G_\Q$ 是射有限群，它到 $\operatorname{GL}_n(\C)$ 的连续同态的像必为有限群（这样的表示称为 Artin 表示），太少了。$\ell$ 进拓扑与射有限拓扑相容，允许像是无限群，$\chi_\ell$ 和 $\rho_{E,\ell}$ 就是例子。

三类主要来源：

- **数域**：有限 Galois 扩张 $K/\Q$ 的表示给出 Artin 表示。
- **几何**：对 $\Q$ 上任何代数簇 $X$，étale 上同调 $H^i_{\text{ét}}(X_{\overline{\Q}},\Q_\ell)$ 带有 $G_\Q$ 的作用。$V_\ell E$ 是 $H^1_{\text{ét}}(E_{\overline{\Q}},\Q_\ell)$ 的对偶。
- **模形式**：对权 $k$、级 $N$、特征为 $\varepsilon$ 的 Hecke 特征形式 $f=\sum a_nq^n$，存在二维表示 $\rho_f$，在 $p\nmid\ell N$ 处非分歧，且 $\operatorname{tr}\rho_f(\mathrm{Frob}_p)=a_p$，$\det\rho_f(\mathrm{Frob}_p)=\varepsilon(p)p^{k-1}$。权 $2$ 的情形来自 Eichler 与志村五郎，$k\ge2$ 的一般情形是 Deligne（1971），权 $1$ 是 Deligne–Serre（1974）。

**Frobenius 的迹是指纹。** Chebotarev 密度定理说 Frobenius 共轭类在像里稠密，再加上表示论的基本事实（半单表示由特征标决定），就得到：半单的 $\ell$ 进表示被几乎所有 $p$ 处的 $\operatorname{tr}\rho(\mathrm{Frob}_p)$ 唯一决定。所以“$E$ 是模的”可以表述为 $\rho_{E,\ell}\cong\rho_f$，也就是两串数 $a_p(E)$ 与 $a_p(f)$ 相同。

## 几个里程碑定理

- **Serre 的开像定理（1972）**：若 $E$ 没有复乘，则 $G_\Q$ 在 $\prod_\ell\operatorname{GL}_2(\Z_\ell)$ 中的像是开子群；特别地，除有限个 $\ell$ 外 $\bar\rho_{E,\ell}$ 都是满射。Galois 群的作用“能有多大就有多大”。有复乘时像小得多（基本上是交换的）。
- **Faltings 的同源定理（1983）**：$V_\ell E$ 是半单的，并且 $E$ 与 $E'$ 同源当且仅当 $V_\ell E\cong V_\ell E'$，当且仅当对几乎所有 $p$ 有 $a_p(E)=a_p(E')$。表示完全记住了曲线的同源类。
- **Mazur 的定理（1977–1978）**：分类了 $\Q$ 上椭圆曲线可能的有理挠子群和素数次有理同源，它限制了 $\bar\rho_{E,\ell}$ 何时可约。
- **Serre 模性猜想**（Khare–Wintenberger 定理，2009）：每个奇的、不可约的 $\bar\rho:G_\Q\to\operatorname{GL}_2(\overline{\F}_\ell)$ 都来自模形式。

## 仍未解决的问题（截至 2026 年）

- **哪些表示来自几何？** Fontaine–Mazur 猜想给出了判别条件（在有限个素数外非分歧，且在 $\ell$ 处满足 $p$ 进 Hodge 理论中的“de Rham”条件）。$\Q$ 上二维、奇、两个 Hodge–Tate 权互异的情形，$\ell\ge5$ 时已由 Kisin、Emerton、Pan 等人证明，$\ell=3$ 的剩余情形有预印本；$\ell=2$ 的情形在 2026 年 10 月出现了尚未核实的声明（见“$p$ 进 Hodge 理论”一篇）。高维基本未知。
- **Serre 的一致性问题**：是否存在与 $E$ 无关的常数 $C$，使得对所有无复乘的 $E/\Q$ 和所有 $\ell>C$，$\bar\rho_{E,\ell}$ 都是满射？人们猜测 $C=37$ 可行。在经同行评议的文献中这仍未解决。2026 年 12 月 7 日，Alpöge、一位匿名合作者与 Claude 公布的 41 条形式化陈述中有一条声称存在这样的 $C$（给出的数值极其巨大，并没有证明 $C=37$ 可行）；Lean 证明已由第三方独立编译通过，但陈述是否忠实仍待数学界核对，也没有经过同行评议。
- **逆 Galois 问题**：是否每个有限群都是 $G_\Q$ 的商群？这说明我们对 $G_\Q$ 的整体结构了解得多么少。

# 例题

## 例 1：导子为 11 的椭圆曲线

设 $E:y^2+y=x^3-x^2$（导子 $N=11$）。对 $p=2,3$ 数出 $\#E(\F_p)$，求 $\rho_{E,\ell}(\mathrm{Frob}_p)$ 的特征多项式。再结合已知的 $\#E(\F_5)=5$、$\#E(\F_7)=10$，观察这些点数的规律并解释。

### 解

**$p=2$。** 逐个代入：$x=0$ 时 $y^2+y=0$，$y=0,1$；$x=1$ 时右边 $1-1=0$，$y=0,1$。仿射点 $4$ 个，加上无穷远点，$\#E(\F_2)=5$，$a_2=2+1-5=-2$。特征多项式 $X^2+2X+2$。

**$p=3$。** $x=0$：$y^2+y=0$，$y=0,2$；$x=1$：右边为 $0$，$y=0,2$；$x=2$：右边 $8-4=4\equiv1$，而 $y^2+y$ 在 $y=0,1,2$ 时取 $0,2,0$，无解。$\#E(\F_3)=5$，$a_3=3+1-5=-1$。特征多项式 $X^2+X+3$。

两个多项式的判别式 $4-8=-4$ 与 $1-12=-11$ 都是负的，根的绝对值分别是 $\sqrt2$、$\sqrt3$，符合 Hasse 定理。

**规律。** 点数 $5,5,5,10$ 全是 $5$ 的倍数。原因是 $E$ 有一个 $5$ 阶有理点：$(0,0)$ 生成的子群是 $\{O,(0,0),(1,0),(1,-1),(0,-1)\}$。这五个有理点模 $p$ 约化后仍互不相同，构成 $E(\F_p)$ 的 $5$ 阶子群，所以 $5\mid\#E(\F_p)$，即

$$a_p\equiv p+1\pmod 5\qquad(p\ne11).$$

**用表示的语言说。** 有理点 $P=(0,0)$ 被 $G_\Q$ 固定，所以它在 $E[5]\cong\F_5^2$ 中张成一条 Galois 不变的直线。取以 $P$ 为第一个向量的基，

$$\bar\rho_{E,5}\sim\begin{pmatrix}1&*\\0&\chi_5\end{pmatrix},$$

右下角由 $\det=\chi_5$ 决定。它的迹是 $1+\chi_5(\mathrm{Frob}_p)=1+p$，正是上面的同余式。这条曲线的模 $5$ 表示是可约的，是 Serre 开像定理中“有限个例外 $\ell$”的一个实例。

## 例 2：模 2 表示与三次多项式的根

设 $E:y^2=f(x)$，$f(x)=x^3+x+1$。说明 $\bar\rho_{E,2}$ 就是 $G_\Q$ 在 $f$ 的三个根上的置换作用，并由此判断 $a_5$ 与 $a_{11}$ 的奇偶性。

### 解

**第一步，认出 $E[2]$。** $2$ 阶点是满足 $P=-P$ 的点，即 $y=0$ 的点：$E[2]=\{O,(e_1,0),(e_2,0),(e_3,0)\}$，其中 $e_1,e_2,e_3$ 是 $f$ 的根。Galois 群作用在 $E[2]\cong\F_2^2$ 上，就是置换这三个非零元素。而 $\operatorname{GL}_2(\F_2)\cong S_3$ 也正是三个非零向量的置换群。所以 $\bar\rho_{E,2}$ 的像就是 $f$ 的 Galois 群。

**第二步，把迹翻译成根的个数。** 设 $p$ 是奇素数且 $E$ 在 $p$ 处有好约化，$r$ 是 $f$ 在 $\F_p$ 中根的个数。$E(\F_p)$ 中 $y\ne0$ 的点成对出现（$(x,y)$ 与 $(x,-y)$），所以 $\#E(\F_p)\equiv1+r\pmod2$，于是

$$a_p=p+1-\#E(\F_p)\equiv p-r\equiv1+r\pmod 2.$$

$r=0$（$\mathrm{Frob}_p$ 是三轮换）时 $a_p$ 为奇数；$r=1$ 或 $3$ 时 $a_p$ 为偶数。这与 $S_3\cong\operatorname{GL}_2(\F_2)$ 中三阶元的迹为 $1$、对换和恒等的迹为 $0$ 一致。

**第三步，代入。** 模 $5$：$f(0),\dots,f(4)$ 依次为 $1,3,1,1,4$，没有根，所以 $a_5$ 是奇数。模 $11$：$f(2)=11\equiv0$，有根，所以 $a_{11}$ 是偶数。直接数点得到 $a_5=-3$，$a_{11}=-2$，与预言吻合。

# 易错点

- **把 $\mathrm{Frob}_p$ 当成一个确定的元素。** 它只在 $\rho$ 非分歧的素数处有定义，而且只确定到共轭。有意义的是迹、行列式和特征多项式。
- **以为 $\det\rho_{E,\ell}=1$。** 行列式是分圆特征 $\chi_\ell$，在 $\mathrm{Frob}_p$ 处取值 $p$，不是 $1$。
- **混淆“$a_p$ 与 $\ell$ 无关”和“表示与 $\ell$ 无关”。** 不同的 $\ell$ 给出不同的表示，值域都不一样；与 $\ell$ 无关的只是 Frobenius 的特征多项式。
- **以为迹相同的两条曲线同构。** Faltings 定理给出的是**同源**。同源而不同构的曲线有相同的 $a_p$。
- **用复系数来定义 Galois 表示。** 连续复表示的像一定有限，装不下 Tate 模这样的对象。

# 题库

## [choice] 难度1
设 $p\ne\ell$。分圆特征 $\chi_\ell$ 在 $\mathrm{Frob}_p$ 处的值是

- (x) $p$
- ( ) $\ell$
- ( ) $1$
- ( ) $p+1$

### 解析
Frobenius 把每个与 $p$ 互素阶的单位根 $\zeta$ 变成 $\zeta^p$，而 $\chi_\ell(\sigma)$ 的定义正是 $\sigma(\zeta)=\zeta^{\chi_\ell(\sigma)}$，所以 $\chi_\ell(\mathrm{Frob}_p)=p$。

## [fill] 难度2
椭圆曲线 $E:y^2+y=x^3-x^2$ 在 $\F_7$ 上共有 $10$ 个点（含无穷远点）。那么 $\operatorname{tr}\rho_{E,\ell}(\mathrm{Frob}_7)=$ ____

= -2

### 解析
$\operatorname{tr}\rho_{E,\ell}(\mathrm{Frob}_p)=a_p=p+1-\#E(\F_p)=7+1-10=-2$。这个值与 $\ell$ 的选取无关（只要 $\ell\ne7$）。

## [choice] 难度2
设 $E/\Q$ 在 $p$ 处有好约化，$p\ne\ell$。$\det\rho_{E,\ell}(\mathrm{Frob}_p)$ 等于

- ( ) $1$
- ( ) $a_p$
- (x) $p$
- ( ) $p^2$

### 解析
由 Weil 配对，$\det\rho_{E,\ell}=\chi_\ell$，而 $\chi_\ell(\mathrm{Frob}_p)=p$。这也是特征多项式 $X^2-a_pX+p$ 的常数项。选 $1$ 是把它误当成了 $\operatorname{SL}_2$ 值的表示。

## [tf] 难度2
$G_\Q$ 到 $\operatorname{GL}_n(\C)$ 的连续同态，其像一定是有限群。

= 对

### 解析
$G_\Q$ 是射有限群，单位元附近有任意小的开子群；而 $\operatorname{GL}_n(\C)$ 的单位元有一个不含任何非平凡子群的邻域。连续性迫使某个开子群（有限指数）被映到单位元，所以像有限。这正是要用 $\ell$ 进系数的原因。

## [choice] 难度3
设 $E,E'$ 是 $\Q$ 上的两条椭圆曲线，对几乎所有素数 $p$ 都有 $a_p(E)=a_p(E')$。由 Faltings 定理可以断定

- ( ) $E$ 与 $E'$ 在 $\Q$ 上同构
- (x) $E$ 与 $E'$ 在 $\Q$ 上同源
- ( ) $E$ 与 $E'$ 的 Mordell–Weil 群同构
- ( ) $E$ 与 $E'$ 有相同的 $j$ 不变量

### 解析
迹相同推出 $V_\ell E\cong V_\ell E'$（Chebotarev 密度定理加上半单性），Faltings 定理再推出两条曲线同源。同源不等于同构：同源的曲线可以有不同的 $j$ 不变量和不同的挠子群（秩相同，但 Mordell–Weil 群未必同构）。

## [multi] 难度3
设 $E/\Q$ 是导子为 $N$ 的椭圆曲线。关于 $\rho_{E,\ell}:G_\Q\to\operatorname{GL}_2(\Z_\ell)$，下列说法哪些正确？

- (x) 它在所有不整除 $\ell N$ 的素数处非分歧
- (x) $\rho_{E,\ell}(\mathrm{Frob}_p)$ 的特征多项式 $X^2-a_pX+p$ 与 $\ell$ 的选取无关
- ( ) 它的像一定是有限群
- (x) 若 $E$ 没有复乘，则除有限个 $\ell$ 外，模 $\ell$ 表示 $\bar\rho_{E,\ell}$ 都是满射

### 解析
“在不整除 $\ell N$ 的素数处非分歧”和“Frobenius 的特征多项式与 $\ell$ 无关”是 Tate 模的基本性质；“除有限个 $\ell$ 外 $\bar\rho_{E,\ell}$ 都是满射”是 Serre 的开像定理。“像是有限群”错：$\det\rho_{E,\ell}=\chi_\ell$ 的像已经是无限群（$\Z_\ell^\times$ 的开子群），所以 $\rho_{E,\ell}$ 的像是无限的。

## [tf] 难度3
设 $E:y^2=f(x)$（$f$ 是首一三次整系数多项式），$p$ 是 $E$ 有好约化的奇素数。如果 $f$ 在 $\F_p$ 中没有根，那么 $a_p$ 是奇数。

= 对

### 解析
$y\ne0$ 的仿射点成对出现，$y=0$ 的点与 $f$ 在 $\F_p$ 中的根一一对应，所以 $\#E(\F_p)\equiv1+r\pmod2$，$r$ 是根的个数。$r=0$ 时 $\#E(\F_p)$ 是奇数，而 $p+1$ 是偶数，于是 $a_p=p+1-\#E(\F_p)$ 是奇数。用表示的语言：此时 $\mathrm{Frob}_p$ 在 $E[2]$ 上是三阶元，它在 $\operatorname{GL}_2(\F_2)$ 中的迹为 $1$。

## [choice] 难度4
椭圆曲线 $E:y^2+y=x^3-x^2$ 有一个 $5$ 阶有理点。对 $E$ 有好约化的素数 $p$（即 $p\ne11$），下列同余式哪一个一定成立？

- ( ) $a_p\equiv0\pmod5$
- ( ) $a_p\equiv p-1\pmod5$
- (x) $a_p\equiv p+1\pmod5$
- ( ) $a_p\equiv2\pmod5$

### 解析
$5$ 阶有理点生成的子群约化后嵌入 $E(\F_p)$，所以 $5\mid\#E(\F_p)$，即 $a_p=p+1-\#E(\F_p)\equiv p+1\pmod5$。等价地，$\bar\rho_{E,5}$ 是可约的，形如 $\begin{pmatrix}1&*\\0&\chi_5\end{pmatrix}$，迹为 $1+p$。可以用 $a_2=-2\equiv3$、$a_3=-1\equiv4$、$a_7=-2\equiv8$ 检验。

## [open] 难度4
解释为什么对好约化的素数 $p\ne\ell$，有 $\operatorname{tr}\rho_{E,\ell}(\mathrm{Frob}_p)=p+1-\#E(\F_p)$。再说明：为什么只知道这些迹，就足以在同构意义下确定半单表示 $V_\ell E$？

### 解析
参考回答：因为 $E$ 在 $p$ 处有好约化且 $p\ne\ell$，约化映射把 $E[\ell^n]$ 同构地映到约化曲线 $\tilde E$ 的 $\ell^n$ 挠点上，并且把分解群中 Frobenius 元的作用变成 $\tilde E$ 的 Frobenius 自同态 $\varphi:(x,y)\mapsto(x^p,y^p)$ 的作用。所以只需计算 $\varphi$ 在 $T_\ell\tilde E$ 上的迹。

$\overline{\F}_p$ 上的点 $P$ 属于 $E(\F_p)$ 当且仅当 $\varphi(P)=P$，即 $P\in\ker(1-\varphi)$。$1-\varphi$ 是可分同源，所以 $\#E(\F_p)=\deg(1-\varphi)$。对椭圆曲线的任何自同态 $\psi$，有 $\deg\psi=\det(\psi\mid T_\ell)$。于是 $\#E(\F_p)=\det(1-\varphi)=1-\operatorname{tr}\varphi+\det\varphi$，而 $\det\varphi=\deg\varphi=p$，得到 $\operatorname{tr}\varphi=p+1-\#E(\F_p)$。

第二问：表示在 $p\nmid\ell N$ 处非分歧，所以它通过某个在有限个素数外非分歧的扩张的 Galois 群分解。Chebotarev 密度定理说，这些素数的 Frobenius 共轭类在该 Galois 群中稠密。迹函数 $\sigma\mapsto\operatorname{tr}\rho(\sigma)$ 连续且在共轭类上取常值，所以它在 Frobenius 处的值决定了它在整个群上的值。最后，特征为零的域上，半单表示由它的迹函数（特征标）唯一决定。Faltings 证明了 $V_\ell E$ 是半单的，所以它被 $\{a_p\}$ 完全决定。
