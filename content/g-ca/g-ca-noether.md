---
id: g-ca-noether
summary: 用升链条件刻画 Noether 环与模，证明 Hilbert 基定理，并与降链条件下的 Artin 环对比。
---

# 直觉

一个多项式方程组可能有无穷多个方程，但我们从不担心这一点：$k[x_1,\dots,x_n]$ 中任何一族多项式生成的理想，都能由其中**有限个**生成，无穷方程组总等价于有限方程组。这就是 Hilbert 基定理。十九世纪末 Hilbert 用它一举解决了不变量理论中“有限生成性”的大问题，方法是纯存在性的，据说被评价为“这不是数学，是神学”。

Emmy Noether 后来看出，定理背后真正起作用的是一个极其朴素的条件：**理想的严格上升链不能无限延伸**。$\Z$ 中 $(a_1)\subsetneq(a_2)\subsetneq\cdots$ 意味着 $a_2$ 是 $a_1$ 的真因子、$a_3$ 是 $a_2$ 的真因子……这当然会停下来，因为非零整数 $a_1$ 只有有限个因子（若 $a_1=0$，就从 $a_2$ 数起）。满足这种有限性的环称为 Noether 环，它是交换代数与代数几何里几乎所有定理的默认舞台：有了它，才能做归纳、取极大元、数生成元。

把“升链”换成“降链”，得到的 Artin 环看起来只是对偶，实际上要小得多：$\Z$ 中 $(2)\supsetneq(4)\supsetneq(8)\supsetneq\cdots$ 永不停止。Artin 环恰好是“零维的 Noether 环”，几何上是有限个带有无穷小结构的点。本节约定环都是含幺交换环。

# 讲解

## Noether 模的三个等价定义

设 $M$ 是 $A$-模。下列条件等价，满足时称 $M$ 是 **Noether 模**：

1. **升链条件（ACC）**：子模的任一升链 $M_1\subseteq M_2\subseteq\cdots$ 最终稳定；
2. **极大条件**：子模的任一非空集合都有（按包含关系的）极大元；
3. $M$ 的**每个子模**都是有限生成的。

$(1)\Rightarrow(2)$：否则可逐步选出一条严格上升的无穷链。$(2)\Rightarrow(3)$：对子模 $N$，取其全体有限生成子模中的极大元 $N_0$；若 $N_0\ne N$，加入一个 $x\in N\setminus N_0$ 得到更大的有限生成子模，矛盾。$(3)\Rightarrow(1)$：升链的并 $\bigcup M_i$ 是子模，由有限个元素生成，这些元素都落在某个 $M_n$ 中，链从 $M_n$ 起稳定。

$A$ 作为自身上的模是 Noether 模时，称 $A$ 为 **Noether 环**，即 $A$ 的每个理想有限生成。

## 遗传性质

**命题.** 设 $0\to M'\to M\to M''\to 0$ 正合。则 $M$ 是 Noether 模当且仅当 $M'$ 与 $M''$ 都是。

由此得到一串推论：

- Noether 模的有限直和是 Noether 模；**Noether 环上的有限生成模是 Noether 模**（它是 $A^n$ 的商），因而其子模仍有限生成。
- Noether 环的商环 $A/I$ 与分式环 $S^{-1}A$ 仍是 Noether 环。
- 但 Noether 环的**子环**未必是 Noether 环（见例 1）。

## Hilbert 基定理

**定理（Hilbert 基定理）.** 若 $A$ 是 Noether 环，则 $A[x]$ 也是 Noether 环。

证明梗概：设 $I\subseteq A[x]$ 是理想。令 $L_d\subseteq A$ 为 $I$ 中次数 $\le d$ 的多项式的 $x^d$ 系数全体（连同 $0$），它是 $A$ 的理想，且 $L_0\subseteq L_1\subseteq\cdots$（乘以 $x$）。由 ACC，存在 $N$ 使 $L_d=L_N$（$d\ge N$）。对每个 $d\le N$，取有限个 $f_{d,j}\in I$，次数恰为 $d$，首项系数生成 $L_d$。断言这有限个 $f_{d,j}$ 生成 $I$：对 $g\in I$ 按次数归纳，用适当的 $f_{d,j}$（必要时乘以 $x$ 的幂）的组合消去 $g$ 的首项，次数下降。

**推论.** 域 $k$ 或 $\Z$ 上的有限生成代数 $A[x_1,\dots,x_n]/I$ 都是 Noether 环。形式幂级数环 $A[[x]]$ 也是 Noether 环（证明类似，改用最低次项）。

所以“自然出现”的环几乎都是 Noether 的。非 Noether 环的典型例子：无穷多个变元的多项式环 $k[x_1,x_2,\dots]$（链 $(x_1)\subsetneq(x_1,x_2)\subsetneq\cdots$）；$[0,1]$ 上全体连续实函数的环；$\Z+x\Q[x]$（常数项为整数的有理系数多项式）。

## Noether 性带来了什么

在 Noether 环中可以做 **Noether 归纳**：要证所有理想具有性质 P，只需证“若所有严格包含 $I$ 的理想都具有 P，则 $I$ 也具有 P”——否则取反例集合中的极大元即得矛盾。用它可以证明：

- 每个真理想 $I$ 都包含有限个素理想的乘积 $\mathfrak p_1\cdots\mathfrak p_r$，其中 $\mathfrak p_i\supseteq I$；
- 包含 $I$ 的极小素理想只有有限个（几何上：闭集只有有限个不可约分支）；
- 幂零根是幂零理想：存在 $n$ 使 $\mathfrak N(A)^n=0$。

## Artin 环与长度

把升链换成降链：子模的任一降链 $M_1\supseteq M_2\supseteq\cdots$ 最终稳定，称 $M$ 为 **Artin 模**；$A$ 作为自身的模如此，则称 **Artin 环**。正合列的命题对 Artin 模同样成立。

| | Noether | Artin |
| --- | --- | --- |
| $\Z$ | 是 | 否：$(2)\supsetneq(4)\supsetneq\cdots$ |
| $k[x]/(x^n)$、$\Z/n\Z$ | 是 | 是 |
| $k[x_1,x_2,\dots]$ | 否 | 否 |
| $\Z$-模 $\Z[\frac1p]/\Z$ | 否 | 是 |

最后一行说明对**模**而言两个条件互不蕴含。但对**环**有如下深刻的不对称：

**定理（Akizuki–Hopkins）.** 环 $A$ 是 Artin 环，当且仅当 $A$ 是 Noether 环并且每个素理想都是极大理想。

证明的关键步骤：Artin 整环必是域（对 $x\ne0$，链 $(x)\supseteq(x^2)\supseteq\cdots$ 稳定给出 $x^n=x^{n+1}y$，消去得 $xy=1$），所以素理想都极大；极大理想只有有限个；幂零根幂零；再用长度论证得到 Noether 性。进一步，**Artin 环唯一地分解为有限个 Artin 局部环的直积**，例如 $\Z/12\cong\Z/4\times\Z/3$。

模 $M$ 的一条**合成列**是链 $0=M_0\subsetneq M_1\subsetneq\cdots\subsetneq M_n=M$，其中每个商 $M_i/M_{i-1}$ 是单模。合成列存在当且仅当 $M$ 既是 Noether 模又是 Artin 模，此时所有合成列等长（Jordan–Hölder），这个公共长度记作 $\ell(M)$，称为 $M$ 的**长度**。长度对短正合列可加。对含于 $A$ 中的域 $k$，若 $A$ 是以 $k$ 为剩余域的局部 Artin $k$-代数，则 $\ell(A)=\dim_kA$。

# 例题

## 例 1：Noether 环的非 Noether 子环

设 $k$ 是域，$R=k+x\,k[x,y]\subseteq k[x,y]$，即 $R=k[x,xy,xy^2,\dots]$。证明 $R$ 不是 Noether 环。

### 解

令 $I=x\,k[x,y]$。它是 $R$ 的理想（事实上 $R/I\cong k$，$I$ 是极大理想）。我们证明 $I$ 不是有限生成的 $R$-理想。

考察 $I/I^2$。$I^2=x^2k[x,y]$，所以

$$I/I^2=x\,k[x,y]/x^2k[x,y],$$

它作为 $k$-线性空间以 $x,xy,xy^2,\dots$ 的像为基（一个多项式属于 $x^2k[x,y]$ 当且仅当它被 $x^2$ 整除），是无穷维的。

另一方面，$I/I^2$ 是 $R/I\cong k$ 上的模。若 $I$ 由 $n$ 个元素生成，则 $I/I^2$ 作为 $k$-线性空间由这 $n$ 个元素的像张成，维数 $\le n$。矛盾。

所以 $R$ 不是 Noether 环，尽管它夹在 Noether 环 $k$ 与 $k[x,y]$ 之间。等价地，链 $(x)\subsetneq(x,xy)\subsetneq(x,xy,xy^2)\subsetneq\cdots$ 在 $R$ 中严格上升。

## 例 2：一个 Artin 局部环的长度

设 $A=k[x,y]/(x^2,xy,y^3)$。证明 $A$ 是 Artin 局部环，并求它的长度。

### 解

**基.** $k[x,y]$ 中不属于理想 $(x^2,xy,y^3)$ 的单项式是 $1,x,y,y^2$（其余单项式都被 $x^2$、$xy$ 或 $y^3$ 整除），它们的像构成 $A$ 的 $k$-基，$\dim_kA=4$。

**局部.** 令 $\mathfrak m=(x,y)$，$A/\mathfrak m=k$，所以 $\mathfrak m$ 极大。$x^2=0$，$y^3=0$，所以 $x,y$ 幂零，$\mathfrak m\subseteq\mathfrak N(A)$ 含于每个素理想；而 $\mathfrak m$ 极大，故 $\mathfrak m$ 是唯一的素理想。

**Artin.** $A$ 的理想都是 $k$-子空间，维数有限，降链（升链也一样）必然稳定。

**长度.** 写出一条合成列：

$$0\subsetneq(y^2)\subsetneq(x,y^2)\subsetneq(x,y)\subsetneq A.$$

各项的 $k$-维数为 $0,1,2,3,4$，相邻商都是 $1$ 维，同构于 $A/\mathfrak m=k$，是单模。所以 $\ell(A)=4=\dim_kA$。几何上，$\operatorname{Spec}A$ 只有一个点，但这个点“重 $4$ 次”。

## 例 3：$\Z$-模的长度

求 $\Z/360\Z$ 作为 $\Z$-模的长度。

### 解

单 $\Z$-模恰是 $\Z/p\Z$（$p$ 素数）。$360=2^3\cdot3^2\cdot5$。链

$$\Z/360\supsetneq 2\Z/360\supsetneq 4\Z/360\supsetneq 8\Z/360\supsetneq 24\Z/360\supsetneq 72\Z/360\supsetneq 360\Z/360=0$$

每一步的商是 $\Z/2,\Z/2,\Z/2,\Z/3,\Z/3,\Z/5$，都是单模。所以长度是 $3+2+1=6$，即 $360$ 的素因子个数（计重数）。

# 易错点

- 认为 Noether 环的子环是 Noether 环。商环与分式环保持 Noether 性，子环不保持：$k+x\,k[x,y]\subset k[x,y]$。
- 把“$A$ 是 Noether 环”理解成“$A$ 作为某个子环上的模有限生成”。Noether 性说的是 $A$ 的**理想**（$A$ 的 $A$-子模）有限生成；$k[x]$ 是 Noether 环，却不是有限维 $k$-线性空间。
- 以为升链条件与降链条件对称。对模互不蕴含；对环，Artin 严格强于 Noether（Artin $\Rightarrow$ Noether，反之不然）。
- 以为 Noether 环上的模都是 Noether 模。只有**有限生成**模才是；$\Q$ 作为 $\Z$-模不是 Noether 模。
- 把长度与生成元个数混淆。$\Z/8$ 由一个元素生成，长度却是 $3$。

# 题库

## [tf] 难度1
$\Z$ 是 Noether 环，但不是 Artin 环。

= 对

### 解析
$\Z$ 是主理想整环，每个理想由一个元素生成，是 Noether 环。降链 $(2)\supsetneq(4)\supsetneq(8)\supsetneq\cdots$ 不稳定，所以不是 Artin 环。也可以用 Akizuki–Hopkins 定理：素理想 $(0)$ 不是极大理想。

## [multi] 难度2
设 $k$ 是域。下列环中是 Noether 环的有

- (x) $\Z[x,y]$
- (x) $\Q[x]/(x^2)$
- ( ) $k[x_1,x_2,x_3,\dots]$（可数无穷个变元）
- (x) $\C[[x]]$
- ( ) $[0,1]$ 上全体连续实值函数构成的环

### 解析
$\Z$ 是 Noether 环，用两次 Hilbert 基定理得 $\Z[x,y]$ 是。Noether 环的商仍是，所以 $\Q[x]/(x^2)$ 是。$\C[[x]]$ 的理想只有 $(0)$ 和 $(x^n)$，都是主理想。无穷变元多项式环中 $(x_1)\subsetneq(x_1,x_2)\subsetneq\cdots$ 严格上升。连续函数环中，令 $I_n$ 为在 $[0,\frac1n]$ 上恒为零的函数全体，则 $I_1\subsetneq I_2\subsetneq\cdots$ 严格上升。

## [fill] 难度2
$\Z/72\Z$ 作为 $\Z$-模的长度是 ____。

= 5

### 解析
$72=2^3\cdot3^2$。合成列的相邻商都是 $\Z/p$，商的阶乘起来等于 $72$，所以长度等于素因子的个数（计重数）：$3+2=5$。答 $2$ 是只数了不同的素因子（那是 $\operatorname{Spec}(\Z/72)$ 的点数）。

## [choice] 难度3
设 $k$ 是域。下列环中是 Artin 环的是

- ( ) $\Z$
- ( ) $k[x]$
- (x) $k[x]/(x^3)$
- ( ) $k[[x]]$

### 解析
$k[x]/(x^3)$ 是 $3$ 维 $k$-线性空间，理想都是子空间，降链必稳定。其余三个都是整环而不是域，有非极大的素理想 $(0)$，由 Akizuki–Hopkins 定理不是 Artin 环；直接地，$(x)\supsetneq(x^2)\supsetneq\cdots$（或 $(2)\supsetneq(4)\supsetneq\cdots$）是不稳定的降链。

## [tf] 难度3
设 $A$ 是交换环。若 $A$-模 $M$ 是 Artin 模，则 $M$ 一定是 Noether 模。

= 错

### 解析
对环成立的 Akizuki–Hopkins 定理对模不成立。反例：$\Z$-模 $M=\Z[\frac1p]/\Z$（Prüfer 群）。它的真子群恰为 $\frac{1}{p^n}\Z/\Z$（$p^n$ 阶循环群），按包含关系排成一条升链 $0\subsetneq\frac1p\Z/\Z\subsetneq\frac1{p^2}\Z/\Z\subsetneq\cdots$。任何降链要么恒等于 $M$，要么从某一项起由这些有限群组成，必然稳定，所以 $M$ 是 Artin 模；而这条升链不稳定，$M$ 不是 Noether 模。

## [fill] 难度3
设 $k$ 是域，$A=k[x,y]/(x^2,y^2)$。$A$ 作为 $k$-线性空间的维数（也就是 $A$ 的长度）是 ____。

= 4

### 解析
不被 $x^2$ 或 $y^2$ 整除的单项式是 $1,x,y,xy$，它们的像构成 $A$ 的基，所以维数是 $4$。$A$ 是以 $(x,y)$ 为唯一素理想的 Artin 局部环，剩余域为 $k$，长度等于 $k$-维数。答 $3$ 是漏了 $xy$：$xy$ 不在 $(x^2,y^2)$ 中。

## [choice] 难度3
设 $A$ 是 Noether 环。下列环中，**不一定**是 Noether 环的是

- ( ) 多项式环 $A[x_1,\dots,x_n]$
- ( ) 商环 $A/I$
- ( ) 分式环 $S^{-1}A$
- (x) $A$ 的一个子环

### 解析
多项式环由 Hilbert 基定理（归纳）保持 Noether 性；商环的理想对应 $A$ 中包含 $I$ 的理想，仍有限生成；分式环的理想都形如 $S^{-1}J$，由 $J$ 的生成元生成。子环则不行：$k[x,y]$ 的子环 $k+x\,k[x,y]$ 不是 Noether 环。

## [open] 难度4
设 $A$ 是 Noether 环，$f\colon A\to A$ 是满的环同态。证明 $f$ 是单射（从而是同构）。并举例说明单的环自同态不一定是满的。

### 解析
记 $f^n$ 为 $f$ 的 $n$ 次复合。$\ker f\subseteq\ker f^2\subseteq\ker f^3\subseteq\cdots$ 是 $A$ 的理想升链（若 $f^n(a)=0$ 则 $f^{n+1}(a)=0$）。$A$ 是 Noether 环，存在 $n$ 使 $\ker f^n=\ker f^{n+1}$。

设 $a\in\ker f$。因为 $f$ 满，$f^n$ 也满，存在 $b$ 使 $a=f^n(b)$。于是 $f^{n+1}(b)=f(a)=0$，即 $b\in\ker f^{n+1}=\ker f^n$，所以 $a=f^n(b)=0$。故 $\ker f=0$，$f$ 是单射。

反方向不成立：$A=k[x]$ 是 Noether 环，$k$-代数同态 $f\colon x\mapsto x^2$ 是单射（它把次数乘以 $2$，非零多项式的像非零），但 $x$ 不在像 $k[x^2]$ 中，$f$ 不满。

注：Noether 条件不可去掉。在 $k[x_1,x_2,\dots]$ 上令 $x_1\mapsto0$，$x_{i}\mapsto x_{i-1}$（$i\ge2$），这是满同态但不是单射。
