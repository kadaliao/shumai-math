---
id: f-nt-langlands
summary: 朗兰兹纲领：Galois 表示与自守表示之间的互反律、对偶群与函子性，以及已知情形和里程碑。
---

# 直觉

有两种看似毫不相干的办法，可以给每个素数 $p$ 配上一个数。

第一种来自算术。取一个整系数多项式，问它模 $p$ 有几个根。对 $x^2+1$，答案很整齐：当 $p\equiv1\pmod4$ 时有两个根，当 $p\equiv3\pmod4$ 时没有根。答案只依赖于 $p$ 模 $4$ 的余数，这是二次互反律的一个特例。类域论把这个现象推广到所有 Galois 群交换的多项式：分解规律总是由 $p$ 模某个整数 $N$ 的余数决定。

但是对 $x^3-x-1$（Galois 群是非交换的 $S_3$），根的个数随 $p=2,3,5,7,11,13,\dots$ 依次是 $0,0,1,1,1,0,\dots$，不存在任何“模 $N$ 的余数”能决定它。规律在哪里？

第二种办法来自分析：取一个对称性极强的函数——模形式——的 Fourier 系数。考虑 $g=q\prod_{n\ge1}(1-q^n)(1-q^{23n})=\sum a_nq^n$。惊人的事实是：对所有 $p\ne23$，

$$x^3-x-1\ \text{模}\ p\ \text{的根的个数}=a_p+1.$$

同余条件的位置被一个模形式取代了。1967 年，Langlands 在给 Weil 的一封信里提出：这不是巧合，而是普遍规律——每一个 $n$ 维的 Galois 表示都应当对应 $\operatorname{GL}_n$ 的一个自守表示。这就是“非交换类域论”的蓝图，连同它的孪生猜想“函子性”，构成了**朗兰兹纲领**。半个多世纪以来，它是数论、表示论和代数几何交汇处最宏大的研究计划。

# 讲解

## 两个世界

| | Galois 一侧（算术） | 自守一侧（分析） |
| --- | --- | --- |
| 对象 | $n$ 维 Galois 表示 $\rho:G_F\to\operatorname{GL}_n$ | $\operatorname{GL}_n(\mathbb A_F)$ 的尖点自守表示 $\pi$ |
| 来源 | 数域的扩张、代数簇的上同调 | $\operatorname{GL}_n(F)\backslash\operatorname{GL}_n(\mathbb A_F)$ 上的调和分析 |
| 素数 $p$ 处的数据 | $\rho(\mathrm{Frob}_p)$ 的特征多项式 | $\pi_p$ 的 Satake 参数 |
| $L$ 函数 | $L(s,\rho)$：定义容易，解析性质难 | $L(s,\pi)$：解析延拓与函数方程已知 |

## 互反律猜想

**猜想（整体朗兰兹对应，粗略陈述）**：设 $F$ 是数域。$G_F$ 的不可约 $n$ 维“几何的” $\ell$ 进表示 $\rho$，与 $\operatorname{GL}_n(\mathbb A_F)$ 的“代数的”尖点自守表示 $\pi$ 一一对应，使得在几乎所有素位 $v$ 处，$\rho(\mathrm{Frob}_v)$ 的特征值就是 $\pi_v$ 的 Satake 参数（适当归一化）。等价地，$L(s,\rho)=L(s,\pi)$。

几个特例说明它的分量：

- **$n=1$**：这就是类域论（Artin 互反律）：$G_F$ 的特征对应 Hecke 特征。
- **有限像的表示**：$\operatorname{Gal}(K/F)$ 的不可约复表示应当对应自守表示。由此立刻推出 **Artin 猜想**：非平凡不可约表示的 Artin $L$ 函数是整函数。
- **$n=2$，$F=\Q$，$\rho$ 来自椭圆曲线**：这就是模性定理。

两个方向的难度不同。**从自守到 Galois**（给模形式构造 Galois 表示）靠的是几何：在模曲线、志村簇的 étale 上同调里把表示“找出来”，这是 Eichler、志村、Deligne 开创的路线。**从 Galois 到自守**（证明给定的表示是模的）没有直接的构造，靠的是 Wiles 开创的模性提升方法。

## 局部朗兰兹对应

把数域换成局部域 $K$（如 $\Q_p$），有相应的局部猜想：$\operatorname{GL}_n(K)$ 的不可约光滑表示与 Weil 群 $W_K$ 的 $n$ 维表示（准确地说是 Weil–Deligne 表示）一一对应，并且保持 $L$ 因子和 $\varepsilon$ 因子。

- $n=1$ 是局部类域论 $K^\times\cong W_K^{\mathrm{ab}}$；非分歧的部分就是 Satake 参数化。
- **$\operatorname{GL}_n$ 的情形是定理**：正特征由 Laumon–Rapoport–Stuhler（1993）证明；$p$ 进域由 Harris–Taylor（2001）与 Henniart（2000）证明，Scholze（2013）给出新证明。
- 对一般的约化群，对应不再是一一的：有限个表示构成一个“$L$ 包”，共享同一个参数。典型群的情形由 Arthur 等人建立；Fargues 与 Scholze（2021）用几何方法为任意约化群的每个不可约表示构造了（半单的）参数。

## 对偶群与函子性

对每个约化群 $G$，把根与余根互换，得到复数域上的**对偶群** $\widehat G$：

| $G$ | $\operatorname{GL}_n$ | $\operatorname{SL}_n$ | $\operatorname{PGL}_n$ | $\operatorname{Sp}_{2n}$ | $\operatorname{SO}_{2n+1}$ | $\operatorname{SO}_{2n}$ |
| --- | --- | --- | --- | --- | --- | --- |
| $\widehat G$ | $\operatorname{GL}_n(\C)$ | $\operatorname{PGL}_n(\C)$ | $\operatorname{SL}_n(\C)$ | $\operatorname{SO}_{2n+1}(\C)$ | $\operatorname{Sp}_{2n}(\C)$ | $\operatorname{SO}_{2n}(\C)$ |

（完整的定义还要把 Galois 群的作用加进来，得到 $L$ 群 ${}^LG$。）对偶群出现的原因是 Satake 同构：$G(\Q_p)$ 的非分歧表示由 $\widehat G$ 中的半单共轭类参数化。所以 $G$ 的一个自守表示 $\pi$ 给出 $\widehat G$ 中的一族共轭类 $\{t_{\pi_p}\}$。

**函子性猜想**：设 $G$ 是拟分裂的（例如 $\operatorname{GL}_n$），$r:{}^LH\to{}^LG$ 是 $L$ 群之间的同态，$\pi$ 是 $H$ 的自守表示。则存在 $G$ 的自守表示 $\Pi$，使得在几乎所有 $p$ 处 $t_{\Pi_p}=r(t_{\pi_p})$。

也就是说，对偶群之间的每一个同态，都应该“转移”自守表示。它的威力可以从一个例子看出：取 $H=\operatorname{GL}_2$，$r=\operatorname{Sym}^k:\operatorname{GL}_2(\C)\to\operatorname{GL}_{k+1}(\C)$。Langlands 注意到，如果对称幂函子性对所有 $k$ 成立，就能推出 $\operatorname{GL}_2$ 的 Ramanujan 猜想；Serre 指出它还推出 Sato–Tate 猜想。互反律本身也可以看成函子性的特例。

已知的函子性：

| 情形 | 证明者 |
| --- | --- |
| $\operatorname{GL}_2$ 与四元数代数的乘法群之间 | Jacquet–Langlands（1970） |
| 循环扩张的基变换 | Langlands（$\operatorname{GL}_2$，1980）；Arthur–Clozel（$\operatorname{GL}_n$，1989） |
| $\operatorname{Sym}^2$、$\operatorname{Sym}^3$、$\operatorname{Sym}^4$ | Gelbart–Jacquet（1978）；Kim–Shahidi（2002）；Kim（2003） |
| 权不小于 $2$ 的全纯模形式的所有 $\operatorname{Sym}^k$ | Newton–Thorne（2021） |
| 典型群到 $\operatorname{GL}_N$ | Arthur（2013），依赖迹公式与基本引理 |

主要工具是 Arthur–Selberg **迹公式**：比较两个群的迹公式来转移表示。比较时需要一族关于轨道积分的恒等式，即**基本引理**，由吴宝珠在 2008 年证明。

## 函数域与几何朗兰兹

把数域换成有限域上曲线的函数域，纲领的进展大得多：Drinfeld 证明了 $\operatorname{GL}_2$ 的整体对应，L. Lafforgue 证明了 $\operatorname{GL}_n$ 的情形（约 2000 年），V. Lafforgue（2018）对任意约化群构造了从自守到 Galois 的方向。关键是函数域有几何：可以研究“shtuka”的模空间。

再进一步，把函数换成曲线上 $G$ 丛的模空间上的层，就得到**几何朗兰兹纲领**。它的（非分歧、范畴化的）主猜想在 2024 年由 Gaitsgory、Raskin 等九位数学家证明（特征零的情形，论文共五篇，以预印本形式公布）。这是纲领的一个平行版本，并不直接给出数域上的结论，但两边的思想一直在相互输送。

## 里程碑

| 年份 | 事件 |
| --- | --- |
| 1967 | Langlands 致 Weil 的信 |
| 1970 | Jacquet–Langlands 关于 $\operatorname{GL}_2$ 的专著 |
| 1980 前后 | 基变换；Langlands–Tunnell 定理（可解情形的二维 Artin 猜想） |
| 1995 | Wiles、Taylor–Wiles：模性提升 |
| 2000 前后 | $\operatorname{GL}_n$ 的局部对应；L. Lafforgue 的函数域整体对应 |
| 2008–2011 | 基本引理（吴宝珠）；Serre 猜想（Khare–Wintenberger）；Sato–Tate 猜想 |
| 2013 | Arthur 的典型群分类 |
| 2018 | Langlands 获 Abel 奖；V. Lafforgue 的定理发表 |
| 2021 | Newton–Thorne 的对称幂函子性；Fargues–Scholze 的几何化 |
| 2024 | 几何朗兰兹猜想的证明 |

## 仍未解决的问题（截至 2026 年）

- **数域上的互反律**在 $n\ge2$ 时远未解决。即使对 $\operatorname{GL}_2$ 和 $F=\Q$：来自椭圆曲线的表示、所有“奇”的二维 Artin 表示都已知是模的，但“偶”的、像为二十面体型的二维 Artin 表示应当对应 Maass 形式，这一点仍未证明；反过来，Maass 形式一般也没有已知的 Galois 表示与之对应。
- **一般的函子性**：例如 Maass 形式的高次对称幂、$\operatorname{GL}_m\times\operatorname{GL}_n$ 的张量积，一般情形都未知。Langlands 提出的“超越内窥”等新思路仍在探索。
- **Artin 猜想**的一般情形在经同行评议的文献中未解决。2026 年 12 月 7 日 Alpöge、一位匿名合作者与 Claude 公布的一批 Lean 形式化陈述里，有一条是“非平凡不可约 Artin $L$ 函数都是整函数”；证明已由第三方独立编译通过，陈述是否忠实还在核对，没有经过同行评议（详见“黎曼猜想”一篇）。注意它只涉及 $L$ 函数的整性，并没有给出与 Artin 表示对应的自守表示，所以互反律本身不在其中。

# 例题

## 例 1：二次互反律是 $n=1$ 的朗兰兹对应

用 $x^2+1$ 说明 $n=1$ 时“Galois 一侧”与“自守一侧”各是什么，并在 $p=3,5,7,13$ 处验证它们相等。

### 解

**Galois 一侧。** $x^2+1$ 的分裂域是 $\Q(i)$，$\operatorname{Gal}(\Q(i)/\Q)=\{1,c\}$，$c$ 是复共轭。它有唯一的非平凡一维表示 $\rho:1\mapsto1,\ c\mapsto-1$。对奇素数 $p$，$\mathrm{Frob}_p$ 是恒等当且仅当 $x^2+1$ 模 $p$ 分裂（有两个根），所以

$$\rho(\mathrm{Frob}_p)=\begin{cases}1,&x^2+1\text{ 模 }p\text{ 有根},\\-1,&\text{没有根}.\end{cases}$$

**自守一侧。** $\operatorname{GL}_1$ 的自守表示是 Hecke 特征，这里是模 $4$ 的 Dirichlet 特征 $\chi$：$\chi(p)=1$（$p\equiv1\bmod4$），$\chi(p)=-1$（$p\equiv3\bmod4$）。

**验证。**

| $p$ | $x^2+1$ 模 $p$ 的根 | $\rho(\mathrm{Frob}_p)$ | $p\bmod4$ | $\chi(p)$ |
| --- | --- | --- | --- | --- |
| $3$ | 无（$x^2$ 取 $0,1$） | $-1$ | $3$ | $-1$ |
| $5$ | $x=2,3$ | $1$ | $1$ | $1$ |
| $7$ | 无（$x^2$ 取 $0,1,2,4$） | $-1$ | $3$ | $-1$ |
| $13$ | $x=5,8$ | $1$ | $1$ | $1$ |

两边处处相等：$\rho(\mathrm{Frob}_p)=\chi(p)$。用 $L$ 函数写就是 $L(s,\rho)=L(s,\chi)$，以及 $\zeta_{\Q(i)}(s)=\zeta(s)L(s,\chi)$。

左边的定义涉及“解方程”，右边只涉及“$p$ 除以 $4$ 的余数”。互反律的全部内容就是这两种来历不同的数据相等。

## 例 2：一个非交换的例子

设 $f(x)=x^3-x-1$（判别式 $-23$，Galois 群 $S_3$），$g=q\prod_{n\ge1}(1-q^n)(1-q^{23n})=\sum a_nq^n$。把 $g$ 展开到 $q^{13}$，并对 $p=2,3,5,7,13$ 验证“$f$ 模 $p$ 的根的个数 $=a_p+1$”。再用 $S_3$ 的二维表示解释这个公式。

### 解

**第一步，展开 $g$。** 算到 $q^{13}$ 时因子 $(1-q^{23n})$ 不起作用。由 Euler 五边形数定理 $\prod(1-q^n)=1-q-q^2+q^5+q^7-q^{12}-q^{15}+\cdots$，所以

$$g=q-q^2-q^3+q^6+q^8-q^{13}-\cdots.$$

于是 $a_2=-1$，$a_3=-1$，$a_5=0$，$a_7=0$，$a_{13}=-1$。

**第二步，数根。**

| $p$ | $f$ 模 $p$ 的根 | 根的个数 | $a_p+1$ |
| --- | --- | --- | --- |
| $2$ | 无（$f(0)\equiv f(1)\equiv1$） | $0$ | $0$ |
| $3$ | 无（$f(0),f(1),f(2)\equiv2,2,2$） | $0$ | $0$ |
| $5$ | $x=2$（$f(2)=5$） | $1$ | $1$ |
| $7$ | $x=5$（$f(5)=119=7\times17$） | $1$ | $1$ |
| $13$ | 无 | $0$ | $0$ |

全部吻合。（$p=13$：$f(0),\dots,f(12)$ 模 $13$ 都不为零，可以逐个检验。）

**第三步，表示论的解释。** $S_3$ 有一个二维不可约表示 $\rho$（作用在和为零的三维向量上）。它的特征标是：恒等元为 $2$，对换为 $0$，三轮换为 $-1$。$S_3$ 在三个根上的置换表示是 $\rho\oplus\mathbf 1$，置换的迹等于不动点个数，所以

$$\operatorname{tr}\rho(\mathrm{Frob}_p)=\left(f\text{ 模 }p\text{ 的根的个数}\right)-1.$$

$\mathrm{Frob}_p$ 的轮换型由 $f$ 模 $p$ 的分解方式决定：三个根对应恒等，一个根对应对换，没有根对应三轮换。

所以待验证的公式其实是 $\operatorname{tr}\rho(\mathrm{Frob}_p)=a_p$：二维 Galois 表示 $\rho$ 对应权 $1$ 的模形式 $g$。这是朗兰兹互反律在 $n=2$ 时的一个实例。

**说明。** 这个例子属于“二面体型”，$\rho$ 是由 $\Q(\sqrt{-23})$ 的类群特征诱导出来的，所以它其实可以用类域论证明，Hecke 早已知道。真正超出类域论的情形（四面体、八面体型）要等到 Langlands–Tunnell 定理；二十面体型奇表示的一般情形更要等到二十一世纪，作为 Serre 猜想的推论才得到解决。

# 易错点

- **把朗兰兹纲领当成“一个”猜想。** 它是一张由许多相互关联的猜想组成的网（局部与整体、互反律与函子性、数域与函数域、几何版本），其中一部分已是定理，大部分仍未解决。
- **以为模性定理“证明了 $\operatorname{GL}_2$ 的朗兰兹对应”。** 模性定理处理的是来自椭圆曲线的表示。$\operatorname{GL}_2$ 的完整对应还包括 Maass 形式一侧，至今未解决。
- **以为对偶群就是原来的群。** $\operatorname{GL}_n$ 自对偶是特例；$\operatorname{Sp}_{2n}$ 的对偶群是 $\operatorname{SO}_{2n+1}(\C)$，$\operatorname{SL}_n$ 的对偶群是 $\operatorname{PGL}_n(\C)$。
- **混淆局部与整体。** $\operatorname{GL}_n$ 的**局部**对应已经完全证明；**整体**对应在数域上只知道零散的情形。
- **以为几何朗兰兹的证明解决了数论里的朗兰兹纲领。** 2024 年证明的是复曲线上层的范畴之间的等价，它是类比和灵感来源，不能推出数域上的互反律。

# 题库

## [choice] 难度1
朗兰兹互反律猜想在 $n=1$ 时就是

- ( ) 素数定理
- (x) 类域论（Artin 互反律）
- ( ) Mordell–Weil 定理
- ( ) Riemann–Roch 定理

### 解析
一维 Galois 表示就是 $G_F$ 的特征，它们通过交换化 $G_F^{\mathrm{ab}}$ 分解；$\operatorname{GL}_1$ 的自守表示就是 Hecke 特征。两者的对应正是类域论。朗兰兹纲领因此被称为“非交换类域论”。

## [fill] 难度2
多项式 $x^3-x-1$ 在 $\F_5$ 中的根的个数是 ____

= 1

### 解析
逐个代入：$f(0)=-1\equiv4$，$f(1)=-1\equiv4$，$f(2)=5\equiv0$，$f(3)=23\equiv3$，$f(4)=59\equiv4$。只有 $x=2$ 是根。这与模形式 $q\prod(1-q^n)(1-q^{23n})$ 的系数 $a_5=0$ 相符（根的个数 $=a_5+1$）。

## [choice] 难度2
辛群 $\operatorname{Sp}_{2n}$ 的朗兰兹对偶群是

- ( ) $\operatorname{Sp}_{2n}(\C)$
- (x) $\operatorname{SO}_{2n+1}(\C)$
- ( ) $\operatorname{SO}_{2n}(\C)$
- ( ) $\operatorname{GL}_{2n}(\C)$

### 解析
对偶群由互换根与余根得到。$C_n$ 型（$\operatorname{Sp}_{2n}$）与 $B_n$ 型（$\operatorname{SO}_{2n+1}$）的根系互为对偶，所以两者互为对偶群。$\operatorname{SO}_{2n}$（$D_n$ 型）是自对偶的。

## [fill] 难度3
设 $\rho$ 是 $x^3-x-1$ 的分裂域的 Galois 群 $S_3$ 的二维不可约表示。已知 $x^3-x-1$ 模 $59$ 分裂成三个不同的一次因子，则 $\operatorname{tr}\rho(\mathrm{Frob}_{59})=$ ____

= 2

### 解析
三个根都在 $\F_{59}$ 中，说明 $\mathrm{Frob}_{59}$ 固定每个根，是 $S_3$ 的恒等元，二维表示在恒等元处的迹是维数 $2$。也可以用公式：迹 $=$ 根的个数 $-1=3-1=2$。相应地，模形式 $q\prod(1-q^n)(1-q^{23n})$ 的系数 $a_{59}=2$。

## [multi] 难度3
下列哪些是已经证明的定理？

- (x) $p$ 进域上 $\operatorname{GL}_n$ 的局部朗兰兹对应
- (x) 函数域上 $\operatorname{GL}_n$ 的整体朗兰兹对应
- (x) 基本引理
- ( ) 数域上任意约化群之间的函子性猜想

### 解析
局部对应由 Harris–Taylor 与 Henniart 证明；函数域上 $\operatorname{GL}_n$ 的整体对应由 L. Lafforgue 证明（$\operatorname{GL}_2$ 更早由 Drinfeld 完成）；基本引理由吴宝珠证明。数域上的函子性只知道若干特殊情形（基变换、低次对称幂、典型群到 $\operatorname{GL}_N$ 等），一般情形是纲领的核心未解决问题。

## [choice] 难度3
如果 $\operatorname{GL}_2$ 的一个尖点自守表示的所有对称幂 $\operatorname{Sym}^k$ 函子性提升都存在，就可以推出它满足

- ( ) BSD 猜想
- (x) Ramanujan 猜想（并进一步得到 Sato–Tate 型的等分布）
- ( ) 相应 $L$ 函数的黎曼猜想
- ( ) 孪生素数猜想

### 解析
这是 Langlands 的经典观察：每个 $\operatorname{Sym}^k\pi$ 是自守的，其 Satake 参数 $\alpha_p^k,\alpha_p^{k-2},\dots,\alpha_p^{-k}$ 就都满足自守表示的一般性界；让 $k\to\infty$ 迫使 $\lvert\alpha_p\rvert=1$。对称幂 $L$ 函数在 $\operatorname{Re}s\ge1$ 上全纯且不为零则给出 Sato–Tate 等分布。它不涉及 $L$ 函数在临界线上的零点，也与有理点的秩无关。

## [tf] 难度3
2024 年几何朗兰兹猜想被证明，这意味着数域上的朗兰兹互反律猜想也随之被证明。

= 错

### 解析
几何朗兰兹讨论的是复数域上代数曲线的 $G$ 丛模空间上的层范畴，是数论版本的几何类比。它的证明是重大成就，但不蕴含数域上的结论；数域上 $n\ge2$ 的互反律仍然只在特殊情形已知。

## [choice] 难度4
关于 $F=\Q$、$n=2$ 时互反律的现状（依据经同行评议的文献），下列说法哪一项准确？

- ( ) 所有二维 Galois 表示与所有 $\operatorname{GL}_2$ 尖点自守表示之间的对应已完全建立
- ( ) 除了类域论能处理的情形，没有任何已知结果
- (x) 来自椭圆曲线的表示和所有奇的二维 Artin 表示已知对应模形式；偶的二十面体型 Artin 表示是否对应 Maass 形式仍未证明
- ( ) 每个 Maass 形式都已被证明带有一个 $\ell$ 进 Galois 表示

### 解析
模性定理处理了椭圆曲线；Serre 猜想的证明（Khare–Wintenberger）推出 $\Q$ 上所有奇的二维 Artin 表示都来自权 $1$ 的模形式；可解像的情形由 Langlands–Tunnell 覆盖。剩下的是偶的、像不可解（二十面体型）的表示，它们应当对应 Laplace 特征值为 $\frac14$ 的 Maass 形式，这仍是猜想。一般的 Maass 形式不是“代数的”，没有已知的 Galois 表示与之对应。

## [open] 难度4
用 $x^2+1$ 与 $x^3-x-1$ 这两个例子解释：为什么说朗兰兹互反律是“非交换的类域论”？在非交换的情形，“模 $N$ 的同余条件”被什么取代了？

### 解析
参考回答：对 $x^2+1$，分裂域 $\Q(i)$ 的 Galois 群是交换群 $\Z/2$。它模 $p$ 是否有根，等于一维表示在 $\mathrm{Frob}_p$ 处的值，而这个值等于模 $4$ 的 Dirichlet 特征 $\chi(p)$——只依赖 $p$ 模 $4$ 的余数。类域论说所有交换扩张都如此：素数的分解规律由 $p$ 模某个 $N$ 的同余类决定。背后的原因是，交换 Galois 群的不可约表示都是一维的，而一维的自守对象就是 Dirichlet 特征（Hecke 特征），它们本质上就是同余条件。

对 $x^3-x-1$，Galois 群是非交换的 $S_3$，它有一个二维不可约表示 $\rho$，$\operatorname{tr}\rho(\mathrm{Frob}_p)$ 等于根的个数减一。假如存在 $N$ 使得根的个数只依赖 $p\bmod N$，分裂域就会包含在分圆域 $\Q(\zeta_N)$ 里，Galois 群就得是交换的，矛盾。所以不存在同余条件。

取而代之的是 $\operatorname{GL}_2$ 的自守形式：权 $1$ 的模形式 $g=q\prod(1-q^n)(1-q^{23n})$ 的第 $p$ 个系数 $a_p$ 恰好等于 $\operatorname{tr}\rho(\mathrm{Frob}_p)$。一般地，朗兰兹互反律断言：$n$ 维 Galois 表示的 Frobenius 数据，由 $\operatorname{GL}_n$ 的一个自守表示的 Hecke 特征值（Satake 参数）给出。Dirichlet 特征是 $\operatorname{GL}_1$ 的自守表示；维数升到 $n$，同余条件就升级成 $\operatorname{GL}_n$ 上的自守形式。从这个角度看，类域论只是整个图景中 $n=1$ 的那一层。
