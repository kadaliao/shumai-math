---
id: g-nt-cft
summary: 类域论用数域自身的算术分类它的全部阿贝尔扩张：Artin 互反律、存在定理、Kronecker–Weber 定理。
---

# 直觉

二次互反律有一个容易被忽略的含义：素数 $p$ 在 $\Q(\sqrt q)$ 中是否分裂，只取决于 $p$ 模 $4q$ 的余数。分圆域更明显：$p$ 在 $\Q(\zeta_m)$ 中的分解方式完全由 $p\bmod m$ 决定。可是对 $\Q(\sqrt[3]{2})$，哪些素数使 $x^3-2$ 模 $p$ 完全分裂（$31,43,109,\dots$），就找不到任何“$p$ 模某个数”的规律。

区别在于 Galois 群：前两个例子是阿贝尔扩张，第三个的 Galois 闭包是 $S_3$ 扩张。**类域论**的内容可以概括成两句话。第一，在阿贝尔扩张 $L/K$ 中，素理想的分解方式由“广义同余条件”决定，这里“模 $m$ 的同余类”要推广为带模数的理想类（Artin 互反律）。第二，反过来，每一组这样的同余条件都恰好来自一个阿贝尔扩张（存在定理）。于是 $K$ 的全部阿贝尔扩张可以用 $K$ 内部的数据（理想类群的推广，或伊代尔类群）列举出来，根本不用走出 $K$。

一个具体的回报：哪些素数能写成 $x^2+5y^2$？答案是 $p\equiv1,9\pmod{20}$。这个结论初等地看很神秘，在类域论里只是“$p$ 在 $\Q(\sqrt{-5})$ 的 Hilbert 类域中完全分裂”的翻译。

# 讲解

## Artin 映射与射线类群

设 $L/K$ 是数域的有限**阿贝尔**扩张，$G=\operatorname{Gal}(L/K)$。对在 $L$ 中不分歧的素理想 $\mathfrak p$，Frobenius 元 $\operatorname{Frob}_{\mathfrak p}\in G$ 是完全确定的元素（因为 $G$ 交换）。把它乘性地延拓到与分歧素理想互素的分式理想上，得到 **Artin 映射**
$$\left(\frac{L/K}{\cdot}\right):\ I_K^{\mathfrak m}\to G,\qquad\mathfrak a=\prod\mathfrak p^{n_{\mathfrak p}}\mapsto\prod\operatorname{Frob}_{\mathfrak p}^{\,n_{\mathfrak p}}.$$

要描述它的核，需要“带模数的同余”。**模数** $\mathfrak m=\mathfrak m_0\mathfrak m_\infty$ 是一个整理想 $\mathfrak m_0$ 与若干实位的形式乘积。记

- $I_K^{\mathfrak m}$：与 $\mathfrak m_0$ 互素的分式理想群；
- $P_{K,1}(\mathfrak m)$：由满足 $\alpha\equiv1\pmod{\mathfrak m_0}$（乘法意义下）且在 $\mathfrak m_\infty$ 的每个实嵌入下为正的 $\alpha\in K^\times$ 生成的主理想 $(\alpha)$ 构成的子群。

**射线类群** $\operatorname{Cl}_{\mathfrak m}(K)=I_K^{\mathfrak m}/P_{K,1}(\mathfrak m)$ 是有限群。例子：

| $K$ | 模数 | 射线类群 |
| --- | --- | --- |
| 任意 | $\mathfrak m=1$ | 理想类群 $\operatorname{Cl}(K)$ |
| $\Q$ | $(m)\infty$ | $(\Z/m)^\times$ |
| $\Q$ | $(m)$ | $(\Z/m)^\times/\{\pm1\}$ |

## Artin 互反律

**定理（Artin 互反律）** 设 $L/K$ 是有限阿贝尔扩张。存在模数 $\mathfrak m$（被所有分歧的素理想整除，并含有所有在 $L$ 中变成复位的实位），使 Artin 映射 $I_K^{\mathfrak m}\to\operatorname{Gal}(L/K)$ 是满射，且核为 $P_{K,1}(\mathfrak m)\cdot N_{L/K}(I_L^{\mathfrak m})$。因此
$$I_K^{\mathfrak m}\big/P_{K,1}(\mathfrak m)N_{L/K}(I_L^{\mathfrak m})\ \cong\ \operatorname{Gal}(L/K).$$

满足条件的最小模数称为**导子** $\mathfrak f(L/K)$；一个素理想在 $L$ 中分歧当且仅当它整除导子。

定理的要害是“核包含 $P_{K,1}(\mathfrak m)$”：$\operatorname{Frob}_{\mathfrak p}$ 只依赖于 $\mathfrak p$ 在射线类群 $\operatorname{Cl}_{\mathfrak m}(K)$ 中的类。特别地，$\mathfrak p$ 完全分裂当且仅当它的类落在核里。这就是“分解方式由同余条件决定”的精确含义，二次互反律是它最简单的特例。

## 存在定理

**定理（存在定理）** 对任意模数 $\mathfrak m$ 和任意满足 $P_{K,1}(\mathfrak m)\subseteq H\subseteq I_K^{\mathfrak m}$ 的子群 $H$，存在唯一的有限阿贝尔扩张 $L/K$，使 $H=P_{K,1}(\mathfrak m)N_{L/K}(I_L^{\mathfrak m})$，从而 $\operatorname{Gal}(L/K)\cong I_K^{\mathfrak m}/H$。$L$ 只可能在整除 $\mathfrak m$ 的素理想和 $\mathfrak m_\infty$ 中的实位处分歧。

取 $H=P_{K,1}(\mathfrak m)$ 得到**射线类域** $K_{\mathfrak m}$，$\operatorname{Gal}(K_{\mathfrak m}/K)\cong\operatorname{Cl}_{\mathfrak m}(K)$。每个有限阿贝尔扩张都包含在某个射线类域里；对应关系是反序的：子群越小，扩张越大。

## 两个最重要的特例

**（一）$K=\Q$：Kronecker–Weber 定理。** $\Q$ 的模数 $(m)\infty$ 的射线类域是 $\Q(\zeta_m)$，Artin 映射就是 $(a)\mapsto(\zeta_m\mapsto\zeta_m^a)$（$a>0$，$\gcd(a,m)=1$），给出熟悉的同构 $(\Z/m)^\times\cong\operatorname{Gal}(\Q(\zeta_m)/\Q)$。于是：

> **Kronecker–Weber 定理** $\Q$ 的每个有限阿贝尔扩张都包含在某个分圆域 $\Q(\zeta_m)$ 中。

使 $L\subseteq\Q(\zeta_m)$ 成立的最小 $m$ 就是导子（的有限部分）。二次域 $\Q(\sqrt d)$ 的导子是 $|d_K|$。

**（二）$\mathfrak m=1$：Hilbert 类域。** 模数 $1$ 的射线类域 $H_K$ 称为 **Hilbert 类域**。它是 $K$ 的极大的处处不分歧（包括实位不变成复位）的阿贝尔扩张，并且

- $\operatorname{Gal}(H_K/K)\cong\operatorname{Cl}(K)$，$[H_K:K]=h_K$；
- $K$ 的素理想 $\mathfrak p$ 在 $H_K$ 中完全分裂当且仅当 $\mathfrak p$ 是主理想；
- （主理想定理）$K$ 的每个理想扩到 $H_K$ 中都成为主理想。

例如 $\Q(\sqrt{-5})$ 的 Hilbert 类域是 $\Q(\sqrt{-5},i)=\Q(i,\sqrt5)$；$\Q(\sqrt{-23})$ 的 Hilbert 类域由添加 $x^3-x-1$ 的一个根得到。

一个常用的辅助事实：素理想在复合域 $L_1L_2$ 中完全分裂，当且仅当它在 $L_1$ 和 $L_2$ 中都完全分裂。

## 伊代尔的表述

用伊代尔类群 $C_K=\mathbb{I}_K/K^\times$，所有模数被一次性处理：

- **互反律**：存在连续满同态（整体 Artin 映射）$\psi_K:C_K\to\operatorname{Gal}(K^{\mathrm{ab}}/K)$，核是 $C_K$ 的单位元连通分支。对每个有限阿贝尔扩张 $L/K$，它诱导同构
$$C_K/N_{L/K}(C_L)\cong\operatorname{Gal}(L/K).$$
- **存在定理**：$L\mapsto N_{L/K}(C_L)$ 是 $K$ 的有限阿贝尔扩张与 $C_K$ 的有限指数开子群之间的反序一一对应。
- **局部–整体相容**：在每个位 $v$ 上，$\psi_K$ 限制为局部互反映射 $K_v^\times\to\operatorname{Gal}(L_w/K_v)$；在不分歧的位上，它把素元送到 Frobenius 元。

对 $K=\Q$：$C_\Q\cong\R_{>0}\times\widehat\Z^\times$，连通分支是 $\R_{>0}$，商 $\widehat\Z^\times=\varprojlim(\Z/m)^\times$ 正是 $\operatorname{Gal}(\Q(\zeta_\infty)/\Q)$，又一次得到 Kronecker–Weber 定理。要留意符号：按上面“素元送到 Frobenius 元”的约定，$u\in\widehat\Z^\times$ 的作用是 $\zeta\mapsto\zeta^{u^{-1}}$，多出一个逆。原因是 $p$ 处分量为 $p$、其余分量为 $1$ 的伊代尔除以有理数 $p$ 之后，在 $q\ne p$ 处的分量是 $p^{-1}$；这与理想语言中的 $(p)\mapsto(\zeta\mapsto\zeta^p)$ 是相容的。

证明的现代框架是群上同调：对 Galois 扩张 $L/K$（群 $G$，次数 $n$），关键事实是 $H^1(G,C_L)=0$ 与 $H^2(G,C_L)$ 是 $n$ 阶循环群。取后者的典范生成元（基本类）做杯积，Tate 定理给出同构 $\widehat H^{-2}(G,\Z)=G^{\mathrm{ab}}\cong\widehat H^0(G,C_L)=C_K/N_{L/K}C_L$，这就是互反同构。

## 范围与局限

类域论只管阿贝尔扩张。它告诉我们阿贝尔扩张“有哪些”以及素理想如何分解，但不直接告诉我们如何写出生成元：对 $\Q$ 用单位根（指数函数在有理点的值），对虚二次域用椭圆曲线的复乘（$j$ 不变量与挠点），对一般数域的显式构造（Hilbert 第 12 问题）至今没有完整答案。非阿贝尔扩张中 Frobenius 类的规律，是 Langlands 纲领要回答的问题。

# 例题

## 例 1：哪些素数形如 $x^2+5y^2$

承认 $K=\Q(\sqrt{-5})$ 的 Hilbert 类域是 $H=\Q(i,\sqrt5)$。证明：对素数 $p\ne2,5$，$p=x^2+5y^2$ 有整数解当且仅当 $p\equiv1,9\pmod{20}$。

### 解

**第一步：翻译成理想的语言。** 若 $p=x^2+5y^2$，则 $(p)=(x+y\sqrt{-5})(x-y\sqrt{-5})$，两个因子范数都是 $p$，是素理想，且是主理想。反之，若 $(p)=\mathfrak p\mathfrak p'$ 且 $\mathfrak p=(x+y\sqrt{-5})$ 是主理想，取范数得 $p=x^2+5y^2$。所以
$$p=x^2+5y^2\iff p\text{ 在 }K\text{ 中分裂为主素理想之积}.$$

**第二步：用 Hilbert 类域。** $\mathfrak p$ 是主理想当且仅当 $\mathfrak p$ 在 $H$ 中完全分裂。于是上面的条件等价于 $p$ 在 $H$ 中完全分裂（$\Q\subset K\subset H$ 两层都完全分裂）。

**第三步：化为同余条件。** $H=\Q(i)\cdot\Q(\sqrt5)$，$p$ 在 $H$ 中完全分裂当且仅当它在 $\Q(i)$ 和 $\Q(\sqrt5)$ 中都分裂，即
$$\left(\frac{-1}{p}\right)=1\ \text{且}\ \left(\frac5p\right)=\left(\frac p5\right)=1\iff p\equiv1\pmod4\ \text{且}\ p\equiv\pm1\pmod5.$$
由中国剩余定理，这等价于 $p\equiv1$ 或 $9\pmod{20}$。

验证：$29=3^2+5\cdot2^2$，$41=6^2+5\cdot1^2$，$61=4^2+5\cdot3^2$，$89=3^2+5\cdot4^2$。另一半 $p\equiv3,7\pmod{20}$ 的素数在 $K$ 中分裂为非主理想，它们由类群中另一个类对应的二次型 $2x^2+2xy+3y^2$ 表示：$3=2-2+3$，$7=2\cdot4-4+3$。

## 例 2：二次域嵌入分圆域

对 $K=\Q(\sqrt5),\Q(\sqrt2),\Q(\sqrt3)$，找出包含 $K$ 的最小分圆域，并把生成元用单位根写出。

### 解

Kronecker–Weber 定理保证这样的分圆域存在，最小的 $m$ 是 $|d_K|$。

- $\Q(\sqrt5)$：$d_K=5$。$\Q(\zeta_5)$ 的 Galois 群 $(\Z/5)^\times$ 是 $4$ 阶循环群，有唯一的二次子域，只在 $5$ 处分歧，只能是 $\Q(\sqrt5)$。显式地，Gauss 和 $\zeta_5-\zeta_5^2-\zeta_5^3+\zeta_5^4=2\cos72^\circ-2\cos144^\circ=\sqrt5$。
- $\Q(\sqrt2)$：$d_K=8$。$\zeta_8+\zeta_8^{-1}=2\cos45^\circ=\sqrt2$，所以 $\Q(\sqrt2)\subset\Q(\zeta_8)$。
- $\Q(\sqrt3)$：$d_K=12$。$\zeta_{12}+\zeta_{12}^{-1}=2\cos30^\circ=\sqrt3$，所以 $\Q(\sqrt3)\subset\Q(\zeta_{12})$。注意 $\Q(\zeta_3)=\Q(\sqrt{-3})$ 不含 $\sqrt3$。

对应的同余条件：$\Q(\sqrt5)$ 对应 $(\Z/5)^\times$ 的指数 $2$ 子群 $\{1,4\}$，所以 $p$ 在 $\Q(\sqrt5)$ 中分裂当且仅当 $p\equiv\pm1\pmod5$。这正是互反律 $\left(\frac5p\right)=\left(\frac p5\right)$。

## 例 3：$\Q(\sqrt{-23})$ 的 Hilbert 类域

设 $K=\Q(\sqrt{-23})$（$h_K=3$），$H$ 是 $x^3-x-1$ 在 $\Q$ 上的分裂域。说明 $p=59$ 能写成 $x^2+xy+6y^2$，并与 $x^3-x-1$ 模 $59$ 的分解对照。

### 解

$x^3-x-1$ 的判别式是 $-23$，分裂域 $H$ 是 $\Q$ 上的 $S_3$ 扩张，含二次子域 $\Q(\sqrt{-23})=K$；$H/K$ 是 $3$ 次循环扩张且处处不分歧，$[H:K]=3=h_K$，所以 $H$ 就是 $K$ 的 Hilbert 类域。

$\mathcal{O}_K$ 的范数型是 $N\left(x+y\frac{1+\sqrt{-23}}{2}\right)=x^2+xy+6y^2$。与例 1 同理，对 $p\ne23$：
$$p=x^2+xy+6y^2\iff p\text{ 在 }H\text{ 中完全分裂}\iff x^3-x-1\text{ 模 }p\text{ 分解为三个不同的一次因子}.$$

对 $p=59$：取 $(x,y)=(5,2)$，$25+10+24=59$。另一边，$x=4,13,42$ 都是 $x^3-x-1\equiv0\pmod{59}$ 的根（例如 $4^3-4-1=59$），多项式完全分裂，两边吻合。

对比 $p=13$：$-23\equiv3\equiv4^2\pmod{13}$，所以 $13$ 在 $K$ 中分裂；但 $x^3-x-1$ 模 $13$ 没有根，$13$ 上方的素理想不是主理想，相应地 $x^2+xy+6y^2=13$ 无解。注意 $H/\Q$ 不是阿贝尔扩张，所以“$p$ 在 $H$ 中完全分裂”不能用 $p$ 的同余条件刻画；类域论描述的是 $H/K$ 这一层。

# 易错点

- 把 Kronecker–Weber 定理说成“每个 Galois 扩张都在分圆域里”。它只对 $\Q$ 的**阿贝尔**扩张成立；而且基域必须是 $\Q$，一般数域的阿贝尔扩张不一定由单位根生成。
- 认为 Hilbert 类域 $H_K$ 在 $\Q$ 上是阿贝尔的。$H_K/K$ 是阿贝尔的，$H_K/\Q$ 一般不是（$\Q(\sqrt{-23})$ 的类域是 $S_3$ 扩张）。
- 混淆“$p$ 在 $K$ 中分裂”与“$p$ 被范数型表示”。后者还要求分裂出的素理想是主理想；差别正是类群，由 Hilbert 类域度量。
- 忽略模数中的无穷部分。$\Q$ 的模数 $(m)$ 与 $(m)\infty$ 给出不同的射线类域：前者是极大实子域 $\Q(\zeta_m+\zeta_m^{-1})$，后者才是 $\Q(\zeta_m)$。
- 以为类域论给出了类域的显式生成元。互反律与存在定理是分类定理；显式构造只在 $\Q$ 和虚二次域等情形有完整理论。

# 题库

## [tf] 难度2
$\Q$ 的每个有限 Galois 扩张都包含在某个分圆域中。

= 错

### 解析
分圆域的 Galois 群 $(\Z/m)^\times$ 是阿贝尔群，它的子域在 $\Q$ 上的 Galois 群是商群，也是阿贝尔的。所以非阿贝尔的 Galois 扩张（如 $x^3-2$ 的分裂域，群为 $S_3$）不可能含于分圆域。Kronecker–Weber 定理的正确陈述是：每个有限**阿贝尔**扩张都含于某个分圆域。

## [fill] 难度3
使 $\Q(\sqrt3)\subseteq\Q(\zeta_m)$ 成立的最小正整数 $m$ 是 ____

= 12

### 解析
二次域的导子是 $|d_K|$；$3\equiv3\pmod4$，$d_K=12$。直接验证：$\sqrt3=\zeta_{12}+\zeta_{12}^{-1}$。典型错误是填 $3$：$\Q(\zeta_3)=\Q(\sqrt{-3})$ 含 $\sqrt{-3}$ 而不含 $\sqrt3$；要得到 $\sqrt3=\sqrt{-3}/i$ 还需要 $i$，即需要 $4\mid m$。

## [fill] 难度3
$K=\Q(\sqrt{-23})$ 的类数为 $3$。它的 Hilbert 类域 $H$ 在 $\Q$ 上的次数 $[H:\Q]=$ ____

= 6

### 解析
$[H:K]=h_K=3$，$[K:\Q]=2$，所以 $[H:\Q]=6$。事实上 $H$ 是 $x^3-x-1$ 的分裂域，$\operatorname{Gal}(H/\Q)\cong S_3$。

## [choice] 难度3
设 $p\ne2,5$ 是素数。$p$ 能写成 $x^2+5y^2$（$x,y\in\Z$）当且仅当

- (x) $p\equiv1$ 或 $9\pmod{20}$
- ( ) $p\equiv1,3,7$ 或 $9\pmod{20}$
- ( ) $p\equiv1\pmod4$
- ( ) $p\equiv\pm1\pmod5$

### 解析
$p\equiv1,3,7,9\pmod{20}$ 只是 $p$ 在 $\Q(\sqrt{-5})$ 中分裂的条件；其中只有分裂成**主**理想的那一半（在 Hilbert 类域 $\Q(i,\sqrt5)$ 中完全分裂）才被 $x^2+5y^2$ 表示，条件是 $p\equiv1\pmod4$ 且 $p\equiv\pm1\pmod5$，合起来是 $p\equiv1,9\pmod{20}$。单独一个条件不够：$13\equiv1\pmod4$、$11\equiv1\pmod5$ 都不能表示。

## [multi] 难度3
设 $H$ 是数域 $K$ 的 Hilbert 类域。下列说法正确的有

- (x) $H/K$ 是阿贝尔扩张，且 $\operatorname{Gal}(H/K)\cong\operatorname{Cl}(K)$
- (x) $K$ 的每个素理想在 $H$ 中都不分歧
- (x) $K$ 的素理想 $\mathfrak p$ 在 $H$ 中完全分裂当且仅当 $\mathfrak p$ 是主理想
- ( ) $H/\Q$ 一定是阿贝尔扩张

### 解析
$\operatorname{Gal}(H/K)\cong\operatorname{Cl}(K)$、处处不分歧、“完全分裂当且仅当是主理想”都是 Hilbert 类域的定义性质（模数 $1$ 的射线类域，Artin 映射 $\operatorname{Cl}(K)\to\operatorname{Gal}(H/K)$ 是同构，$\mathfrak p$ 完全分裂当且仅当 $\operatorname{Frob}_{\mathfrak p}=1$，即 $[\mathfrak p]=1$）。“$H/\Q$ 一定是阿贝尔扩张”是错的：$\Q(\sqrt{-23})$ 的 Hilbert 类域是 $x^3-x-1$ 的分裂域，在 $\Q$ 上的群是 $S_3$。

## [choice] 难度4
$\Q$ 关于模数 $(m)\infty$（$m\ge3$）的射线类群与射线类域分别是

- (x) $(\Z/m)^\times$ 与 $\Q(\zeta_m)$
- ( ) $(\Z/m)^\times/\{\pm1\}$ 与 $\Q(\zeta_m)$
- ( ) $(\Z/m)^\times$ 与 $\Q(\zeta_m+\zeta_m^{-1})$
- ( ) $\Z/m$ 与 $\Q(\zeta_m)$

### 解析
与 $m$ 互素的分式理想由正有理数 $a$ 唯一生成，$P_{\Q,1}((m)\infty)$ 是由满足 $a\equiv1\pmod m$ 的正有理数生成的主理想，所以射线类群是 $(\Z/m)^\times$；Artin 映射 $a\mapsto(\zeta_m\mapsto\zeta_m^a)$ 把它同构地映到 $\operatorname{Gal}(\Q(\zeta_m)/\Q)$。去掉 $\infty$ 时生成元的符号不受限制，$a$ 与 $-a$ 等同，得到 $(\Z/m)^\times/\{\pm1\}$ 与极大实子域 $\Q(\zeta_m+\zeta_m^{-1})$；两者不能交叉搭配。

## [open] 难度4
设 $L\subseteq\Q(\zeta_m)$，$H=\operatorname{Gal}(\Q(\zeta_m)/L)$ 看作 $(\Z/m)^\times$ 的子群。证明：素数 $p\nmid m$ 在 $L$ 中完全分裂当且仅当 $p\bmod m\in H$。并对 $L=\Q(\sqrt5)\subset\Q(\zeta_5)$ 写出结论。

### 解析
$p\nmid m$ 时 $p$ 在 $\Q(\zeta_m)$ 中不分歧，Frobenius 元是 $\sigma_p:\zeta_m\mapsto\zeta_m^p$，在同构 $\operatorname{Gal}(\Q(\zeta_m)/\Q)\cong(\Z/m)^\times$ 下对应 $p\bmod m$。

$L/\Q$ 是阿贝尔扩张（阿贝尔群的商），$p$ 在 $L$ 中也不分歧，且 $p$ 在 $L/\Q$ 中的 Frobenius 元是 $\sigma_p|_L$：它满足 $\sigma_p(x)\equiv x^p$ 模 $L$ 中相应的素理想，而这个性质刻画了 Frobenius 元。

$p$ 在 $L$ 中完全分裂当且仅当剩余次数 $f=1$，即 Frobenius 元平凡：
$$\sigma_p|_L=\mathrm{id}\iff\sigma_p\in\operatorname{Gal}(\Q(\zeta_m)/L)=H\iff p\bmod m\in H.$$

对 $L=\Q(\sqrt5)$：$(\Z/5)^\times=\{1,2,3,4\}$ 是 $4$ 阶循环群，$L$ 是唯一的二次子域，$H$ 是唯一的 $2$ 阶子群 $\{1,4\}$（平方元）。所以奇素数 $p\ne5$ 在 $\Q(\sqrt5)$ 中分裂当且仅当 $p\equiv\pm1\pmod5$。与二次域的分解律 $\left(\frac5p\right)=1$ 比较，就得到互反律的特例 $\left(\frac5p\right)=\left(\frac p5\right)$。

## [open] 难度4
承认 $\Q(\sqrt{-5})$ 的 Hilbert 类域是 $H=\Q(i,\sqrt5)$。证明：素数 $p\equiv3$ 或 $7\pmod{20}$ 不能写成 $x^2+5y^2$，但 $2p$ 可以。

### 解析
设 $K=\Q(\sqrt{-5})$，$\mathcal{O}_K=\Z[\sqrt{-5}]$，$h_K=2$，$\mathfrak p_2=(2,1+\sqrt{-5})$ 是 $2$ 上方唯一的素理想，非主，$\mathfrak p_2^2=(2)$。

**$p$ 在 $K$ 中分裂。** $p\equiv3,7\pmod{20}$ 时 $p\equiv3\pmod4$，$\left(\frac{-1}{p}\right)=-1$；且 $p\equiv\pm2\pmod5$，$\left(\frac5p\right)=\left(\frac p5\right)=-1$。所以 $\left(\frac{-5}{p}\right)=(-1)(-1)=1$，$(p)=\mathfrak p\mathfrak p'$。

**$\mathfrak p$ 不是主理想。** $p\equiv3\pmod4$ 在 $\Q(i)$ 中惯性，所以 $p$ 在 $H\supset\Q(i)$ 中不完全分裂。若 $\mathfrak p$ 是主理想，它会在 $H/K$ 中完全分裂，与 $p$ 在 $K$ 中分裂合起来得到 $p$ 在 $H$ 中完全分裂，矛盾。因此 $\mathfrak p$ 非主，不存在范数为 $p$ 的元素，$p\ne x^2+5y^2$。

**$2p$ 可表示。** 类群只有两个元素，$[\mathfrak p]$ 与 $[\mathfrak p_2]$ 都是那个非平凡类，所以 $[\mathfrak p_2\mathfrak p]=1$，$\mathfrak p_2\mathfrak p=(x+y\sqrt{-5})$ 是主理想。取范数：$x^2+5y^2=N(\mathfrak p_2)N(\mathfrak p)=2p$。

例如 $p=3$：$6=1^2+5\cdot1^2$；$p=7$：$14=3^2+5\cdot1^2$；$p=23$：$46=1^2+5\cdot3^2$。
