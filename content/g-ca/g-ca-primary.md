---
id: g-ca-primary
summary: Noether 环中每个理想都是有限个准素理想的交；相伴素理想唯一，嵌入分支则不唯一。
---

# 直觉

整数的素因子分解 $360=2^3\cdot3^2\cdot5$ 用理想写出来是

$$(360)=(8)\cap(9)\cap(5).$$

每一块 $(p^e)$“只和一个素数有关”。在一般的环里，元素的唯一分解早就失效了（$\Z[\sqrt{-5}]$ 中 $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$），但**理想**仍然可以拆成“只和一个素理想有关”的块的交——这就是准素分解。它由国际象棋世界冠军 Lasker 对多项式环证明，Emmy Noether 在 1921 年看出只需要升链条件。

几何上，分解理想就是分解图形。$k[x,y]$ 中 $(xy)=(x)\cap(y)$ 对应“两条坐标轴的并”。但理想比点集记得更多：$I=(x^2,xy)$ 的零点集只是直线 $x=0$，可 $I\ne(x)$。多项式 $f\in I$ 当且仅当 $f$ 在这条直线上为零，**并且**在原点处没有一次项。原点处多出来的这个无穷小条件，就是所谓“嵌入点”。准素分解 $I=(x)\cap(x,y)^2$ 把直线和藏在它上面的嵌入点同时显示出来。本节的环都是含幺交换环，主要结论需要 Noether 条件。

# 讲解

## 准素理想

真理想 $\mathfrak q\subsetneq A$ 称为**准素理想**，如果

$$xy\in\mathfrak q\ \Longrightarrow\ x\in\mathfrak q\ \text{或存在}\ n\ge1\ \text{使}\ y^n\in\mathfrak q.$$

等价地：$A/\mathfrak q\neq0$，并且 $A/\mathfrak q$ 中的零因子都幂零。素理想是准素理想。

**命题.** 若 $\mathfrak q$ 准素，则 $\mathfrak p=\sqrt{\mathfrak q}$ 是素理想，并且是包含 $\mathfrak q$ 的最小素理想。此时称 $\mathfrak q$ 是 **$\mathfrak p$-准素**的。

（若 $xy\in\sqrt{\mathfrak q}$，则 $x^my^m\in\mathfrak q$，于是 $x^m\in\mathfrak q$ 或 $y^{mn}\in\mathfrak q$。）

例子与反例：

- $\Z$ 中的准素理想恰为 $(0)$ 与 $(p^n)$。
- $k[x,y]$ 中 $\mathfrak q=(x^2,y)$ 是 $(x,y)$-准素的：$k[x,y]/\mathfrak q\cong k[x]/(x^2)$ 的零因子都是 $x$ 的倍数，幂零。但 $(x,y)^2\subsetneq\mathfrak q\subsetneq(x,y)$，所以**准素理想不一定是素理想的幂**。
- **命题.** 若 $\sqrt{\mathfrak q}=\mathfrak m$ 是**极大**理想，则 $\mathfrak q$ 是 $\mathfrak m$-准素的。特别地，极大理想的幂都是准素理想。
- **素理想的幂不一定准素**（见例 2）；**根是素理想的理想也不一定准素**：$I=(x^2,xy)$ 的根是 $(x)$，但 $xy\in I$，$x\notin I$，$y^n\notin I$。
- 有限个 $\mathfrak p$-准素理想的交仍是 $\mathfrak p$-准素的。

## 准素分解的存在性

理想 $I$ 的一个**准素分解**是表达式 $I=\mathfrak q_1\cap\dots\cap\mathfrak q_n$，各 $\mathfrak q_i$ 准素。称它是**极小**的（或既约的），如果

1. 各个 $\mathfrak p_i=\sqrt{\mathfrak q_i}$ 互不相同；
2. 没有多余的项：对每个 $i$，$\mathfrak q_i\nsupseteq\bigcap_{j\ne i}\mathfrak q_j$。

把同一个素理想对应的块合并、再删去多余项，任何准素分解都能化成极小的。

**定理（Lasker–Noether）.** 在 Noether 环中，每个真理想都有准素分解。

证明分两步。称理想 $I$ **不可约**，如果 $I=J\cap K$ 蕴含 $I=J$ 或 $I=K$。

- **每个理想都是有限个不可约理想的交。** 否则取反例集合中的极大元 $I$（Noether 归纳）；$I$ 自己不是不可约的，于是 $I=J\cap K$，$J,K\supsetneq I$；由极大性 $J,K$ 都是有限个不可约理想的交，从而 $I$ 也是，矛盾。
- **Noether 环中不可约理想是准素的。**（用零化子升链 $\operatorname{Ann}(x)\subseteq\operatorname{Ann}(x^2)\subseteq\cdots$ 稳定，完整证明见题库。）

## 相伴素理想：第一唯一性定理

对理想 $I$ 和元素 $x$，记 $(I:x)=\{a\in A:\ ax\in I\}$。对 $\mathfrak p$-准素理想 $\mathfrak q$ 有基本计算：

$$(\mathfrak q:x)=A\ (x\in\mathfrak q),\qquad (\mathfrak q:x)\ \text{是}\ \mathfrak p\text{-准素理想}\ (x\notin\mathfrak q).$$

**定理（第一唯一性定理）.** 设 $I=\bigcap_{i=1}^n\mathfrak q_i$ 是极小准素分解，$\mathfrak p_i=\sqrt{\mathfrak q_i}$。则 $\{\mathfrak p_1,\dots,\mathfrak p_n\}$ 恰好是形如 $\sqrt{(I:x)}$（$x\in A$）的理想中的素理想全体。特别地，它**不依赖于分解的选取**。在 Noether 环中可以去掉根号：$\mathfrak p_i$ 恰为形如 $(I:x)$ 的素理想。

证明要点：$(I:x)=\bigcap_i(\mathfrak q_i:x)$，取根得 $\sqrt{(I:x)}=\bigcap_{x\notin\mathfrak q_i}\mathfrak p_i$。若它是素理想，就必等于某个 $\mathfrak p_i$；反之由极小性可取 $x\in\bigcap_{j\ne i}\mathfrak q_j\setminus\mathfrak q_i$，得 $\sqrt{(I:x)}=\mathfrak p_i$。

这些 $\mathfrak p_i$ 称为 $I$ 的**相伴素理想**（或 $A/I$ 的相伴素理想，记作 $\operatorname{Ass}(A/I)$）。其中按包含关系极小的称为**孤立**（极小）素理想，其余称为**嵌入**素理想。

| 结论 | 说明 |
| --- | --- |
| 包含 $I$ 的极小素理想 $=$ 孤立相伴素理想 | 只有有限个 |
| $\sqrt I=\bigcap_{\mathfrak p_i\ \text{孤立}}\mathfrak p_i$ | $V(I)=\bigcup V(\mathfrak p_i)$ 是不可约分支分解 |
| $A/I$ 的零因子全体 $=\bigcup_i\mathfrak p_i$ 的像 | 嵌入素理想也贡献零因子 |

## 第二唯一性定理与不唯一性

**定理（第二唯一性定理）.** 极小准素分解中，对应**孤立**素理想 $\mathfrak p_i$ 的准素分支 $\mathfrak q_i$ 由 $I$ 唯一确定。

（用局部化的语言说，$\mathfrak q_i$ 是 $IA_{\mathfrak p_i}$ 在 $A$ 中的原像。）对应嵌入素理想的分支则**不唯一**：

$$(x^2,xy)=(x)\cap(x,y)^2=(x)\cap(x^2,y)=(x)\cap(x^2,\ y+cx)\quad(c\in k).$$

孤立分支 $(x)$ 每次都一样，嵌入分支可以有无穷多种选法，但它们的根都是 $(x,y)$。

对素理想 $\mathfrak p$，$\mathfrak p^n$ 的唯一的孤立素理想是 $\mathfrak p$，对应的 $\mathfrak p$-准素分支称为**符号幂** $\mathfrak p^{(n)}$。$\mathfrak p^n$ 准素当且仅当 $\mathfrak p^n=\mathfrak p^{(n)}$。

# 例题

## 例 1：带嵌入点的直线

在 $k[x,y]$ 中设 $I=(x^2,xy)$。验证 $I=(x)\cap(x,y)^2$ 是极小准素分解，并用 $(I:f)$ 求出相伴素理想。

### 解

**验证等式.** $I=x\cdot(x,y)$。设 $f\in(x)\cap(x,y)^2$，写 $f=xg$。$(x,y)^2$ 由所有不含常数项和一次项的多项式组成；$xg$ 的一次项是 $g(0,0)\,x$，所以 $f\in(x,y)^2$ 当且仅当 $g(0,0)=0$，即 $g\in(x,y)$。于是 $(x)\cap(x,y)^2=x\,(x,y)=I$。

**两块都准素.** $(x)$ 是素理想；$(x,y)^2$ 的根是极大理想 $(x,y)$，故是 $(x,y)$-准素的。两个根不同；$(x)\nsupseteq(x,y)^2$（$y^2$ 不在 $(x)$ 中），$(x,y)^2\nsupseteq(x)$，没有多余项。所以分解是极小的。

**相伴素理想.** 计算两个商理想：

- $(I:y)=\{a:\ ay\in x(x,y)\}$。$ay\in(x)$ 推出 $x\mid a$；反之 $x\cdot y\in I$。所以 $(I:y)=(x)$，是素理想。
- $(I:x)=\{a:\ ax\in x(x,y)\}=(x,y)$，是素理想。

因此 $\operatorname{Ass}(k[x,y]/I)=\{(x),\ (x,y)\}$。$(x)\subsetneq(x,y)$，所以 $(x)$ 是孤立的，$(x,y)$ 是嵌入的。零点集 $V(I)=V(x)$ 只有一个不可约分支（直线），原点是嵌入点。$k[x,y]/I$ 的零因子全体是 $(x,y)$ 的像：连 $y$ 这种在直线上不恒为零的函数也是零因子（$y\cdot x=0$）。

## 例 2：素理想的平方不准素

设 $A=k[x,y,z]/(xy-z^2)$，$\mathfrak p=(x,z)$。证明 $\mathfrak p$ 是素理想而 $\mathfrak p^2$ 不是准素理想，并给出 $\mathfrak p^2$ 的准素分解。

### 解

**$\mathfrak p$ 是素理想.** $A/\mathfrak p=k[x,y,z]/(x,z,xy-z^2)=k[y]$ 是整环。几何上 $\mathfrak p$ 是二次锥面 $xy=z^2$ 上的一条直母线。

**$\mathfrak p^2$ 不准素.** $\mathfrak p^2=(x^2,xz,z^2)=(x^2,xz,xy)$（因为 $z^2=xy$）。于是 $xy\in\mathfrak p^2$。但是：

- $x\notin\mathfrak p^2$：$A$ 是分次环（$x,y,z$ 都是 $1$ 次，关系 $xy-z^2$ 齐次），$\mathfrak p^2$ 由 $2$ 次元素生成，不含非零的 $1$ 次元素；
- $y^n\notin\mathfrak p^2$：$y^n$ 在 $A/\mathfrak p=k[y]$ 中非零，连 $\mathfrak p$ 都不属于。

所以 $\mathfrak p^2$ 不是准素理想，尽管 $\sqrt{\mathfrak p^2}=\mathfrak p$ 是素理想。

**分解.** 令 $\mathfrak m=(x,y,z)$。断言 $\mathfrak p^2=(x)\cap\mathfrak m^2$。

- $(x)$ 是 $\mathfrak p$-准素的：$A/(x)=k[y,z]/(z^2)$，其中元素 $a(y)+b(y)z$ 是零因子当且仅当 $a=0$，此时它是 $z$ 的倍数，幂零。并且 $\sqrt{(x)}=(x,z)=\mathfrak p$（$z^2=xy\in(x)$）。
- $\mathfrak m^2$ 的根 $\mathfrak m$ 是极大理想，故 $\mathfrak m^2$ 是 $\mathfrak m$-准素的。
- 等式：$\mathfrak p^2=x\cdot\mathfrak m\subseteq(x)\cap\mathfrak m^2$。反之若 $xf\in\mathfrak m^2$，比较 $1$ 次分量得 $f$ 的常数项为零，即 $f\in\mathfrak m$，$xf\in x\mathfrak m=\mathfrak p^2$。

所以 $\mathfrak p^2$ 有嵌入素理想 $\mathfrak m$（锥的顶点），符号幂 $\mathfrak p^{(2)}=(x)\supsetneq\mathfrak p^2$。

## 例 3：整数环中的商理想

在 $\Z$ 中取 $I=(360)$。分别计算 $(I:40)$ 与 $(I:120)$，并说明它们与相伴素理想的关系。

### 解

$(I:m)=\{a:\ 360\mid am\}=\left(\frac{360}{\gcd(360,m)}\right)$。

- $m=40$：$\gcd(360,40)=40$，$(I:40)=(9)$。它不是素理想，但 $\sqrt{(9)}=(3)$ 是素理想。
- $m=120$：$\gcd(360,120)=120$，$(I:120)=(3)$，本身就是素理想。

两者都检测出相伴素理想 $(3)$：第一种对应定理中带根号的形式，第二种对应 Noether 环中“不带根号”的形式。类似地 $(I:180)=(2)$，$(I:72)=(5)$。所以 $\operatorname{Ass}(\Z/360)=\{(2),(3),(5)\}$，都是孤立的；准素分支 $(8),(9),(5)$ 唯一确定，这正是算术基本定理。

# 易错点

- 认为“根是素理想”就准素。$(x^2,xy)$ 的根是 $(x)$，但它不准素。只有当根是**极大**理想时才能直接下结论。
- 认为素理想的幂准素。$k[x,y,z]/(xy-z^2)$ 中 $(x,z)^2$ 是反例；一般只有极大理想的幂保证准素。
- 以为准素分解唯一。唯一的是相伴素理想的集合与孤立分支；嵌入分支有无穷多种选择。
- 把准素分解的“交”写成“积”。$(x)\cap(x,y)^2$ 恰好等于 $(x)(x,y)$，但一般只有 $\mathfrak q_1\mathfrak q_2\subseteq\mathfrak q_1\cap\mathfrak q_2$，例如 $(x)(x,y)^2\subsetneq(x)\cap(x,y)^2$。两两互素（$\mathfrak q_i+\mathfrak q_j=A$）可以保证交等于积；这个条件是充分的，并不必要，如 $(x)\cap(y)=(xy)=(x)(y)$。
- 忽略嵌入素理想对零因子的贡献。$A/I$ 的零因子集是**全部**相伴素理想的并，不只是极小素理想的并。

# 题库

## [tf] 难度1
在任意交换环中，素理想的幂都是准素理想。

= 错

### 解析
反例：$A=k[x,y,z]/(xy-z^2)$，$\mathfrak p=(x,z)$。$xy=z^2\in\mathfrak p^2$，但 $x\notin\mathfrak p^2$，且 $y$ 的任何幂都不在 $\mathfrak p$ 中。成立的是：**极大**理想的幂是准素理想。

## [choice] 难度2
$\Z$ 中理想 $(1400)$ 的相伴素理想全体是

- (x) $(2)$、$(5)$、$(7)$
- ( ) $(8)$、$(25)$、$(7)$
- ( ) $(2)$、$(5)$
- ( ) $(1400)$

### 解析
$1400=2^3\cdot5^2\cdot7$，极小准素分解为 $(1400)=(8)\cap(25)\cap(7)$，相伴素理想是各准素分支的根 $(2),(5),(7)$。$(8),(25),(7)$ 是准素分支本身，不都是素理想。

## [fill] 难度3
在 $k[x,y]$ 中，理想 $I=(x^2y,\ xy^2)$ 的相伴素理想共有 ____ 个。

= 3

### 解析
$I=xy\cdot(x,y)$。计算商理想：$(I:y^2)=(x)$（$ay^2\in I$ 迫使 $x\mid a$，而 $x\cdot y^2\in I$）；同理 $(I:x^2)=(y)$；$(I:xy)=(x,y)$。三者都是素理想，所以 $(x),(y),(x,y)$ 都是相伴素理想。对应的分解是 $I=(x)\cap(y)\cap(x^2,y^2)$：$(x)\cap(y)=(xy)$，再与 $(x^2,y^2)$ 相交，得到被 $xy$ 整除且被 $x^2$ 或 $y^2$ 整除的单项式所生成的理想，即 $(x^2y,xy^2)$。只有三项，故恰有 $3$ 个相伴素理想，其中 $(x,y)$ 是嵌入的。答 $2$ 是只数了零点集的两个不可约分支。

## [choice] 难度3
下列 $k[x,y]$ 的理想中，是准素理想的是

- (x) $(x^2,\ y)$
- ( ) $(x^2,\ xy)$
- ( ) $(xy)$
- ( ) $(x^2-x,\ y)$

### 解析
$(x^2,y)$ 的根是极大理想 $(x,y)$，所以它准素。$(x^2,xy)$：$xy$ 在其中而 $x$ 不在、$y^n$ 不在。$(xy)$：$x,y^n$ 都不在其中（它的根 $(xy)=(x)\cap(y)$ 也不是素理想）。$(x^2-x,y)$ 的零点是 $(0,0)$ 和 $(1,0)$ 两个点，根 $(x,y)\cap(x-1,y)$ 不是素理想，而准素理想的根必须是素理想。

## [multi] 难度3
在 $k[x,y]$ 中设 $I=(x^2,\ xy)$。下列说法正确的有

- (x) $\sqrt I=(x)$
- ( ) $I$ 是准素理想
- (x) $(x,y)$ 是 $I$ 的嵌入素理想
- (x) $I=(x)\cap(x^2,\ y)$
- ( ) $I$ 的极小准素分解是唯一的

### 解析
$x^2\in I\subseteq(x)$，所以 $\sqrt I=(x)$。$xy\in I$ 而 $x\notin I$、$y^n\notin I$，$I$ 不准素。$(I:x)=(x,y)$ 是素理想且严格包含孤立素理想 $(x)$，是嵌入的。再验证 $I=(x)\cap(x^2,y)$：$xg\in(x^2,y)$ 当且仅当在 $k[x,y]/(x^2,y)\cong k[x]/(x^2)$ 中 $x\,g(x,0)=0$，即 $g(0,0)=0$，于是交等于 $x(x,y)=I$。分解不唯一：$(x)\cap(x,y)^2$ 是另一个极小准素分解。

## [tf] 难度3
设 $A$ 是 Noether 环，$I$ 是真理想。则每个包含 $I$ 的极小素理想都是 $I$ 的相伴素理想。

= 对

### 解析
取极小准素分解 $I=\bigcap\mathfrak q_i$，$\mathfrak p_i=\sqrt{\mathfrak q_i}$。若素理想 $\mathfrak p\supseteq I$，则 $\mathfrak p\supseteq\prod\mathfrak q_i$，于是 $\mathfrak p\supseteq$ 某个 $\mathfrak q_i$，取根得 $\mathfrak p\supseteq\mathfrak p_i\supseteq I$。若 $\mathfrak p$ 在包含 $I$ 的素理想中极小，则 $\mathfrak p=\mathfrak p_i$。所以极小素理想恰是相伴素理想中的极小者，特别地只有有限个。

## [open] 难度4
设 $\mathfrak q$ 是交换环 $A$ 的理想，且 $\sqrt{\mathfrak q}=\mathfrak m$ 是极大理想。证明 $\mathfrak q$ 是 $\mathfrak m$-准素理想。

### 解析
$\mathfrak q\subseteq\mathfrak m\ne A$，所以 $\mathfrak q$ 是真理想，$\bar A=A/\mathfrak q\ne0$。只需证明 $\bar A$ 的零因子都幂零。

$\bar A$ 的幂零根是 $\sqrt{\mathfrak q}/\mathfrak q=\mathfrak m/\mathfrak q$。幂零根是全体素理想的交，所以 $\bar A$ 的每个素理想都包含 $\mathfrak m/\mathfrak q$；而 $\mathfrak m/\mathfrak q$ 是极大理想，故 $\bar A$ 只有一个素理想 $\bar{\mathfrak m}=\mathfrak m/\mathfrak q$，它也是唯一的极大理想。

于是 $\bar A$ 的每个元素非此即彼：

- 不在 $\bar{\mathfrak m}$ 中：不属于任何极大理想，是单位，不是零因子；
- 在 $\bar{\mathfrak m}$ 中：属于幂零根，是幂零元。

所以零因子（必是非单位）都幂零，$\mathfrak q$ 准素，其根为 $\mathfrak m$。

## [open] 难度5
设 $A$ 是 Noether 环。证明 $A$ 的每个不可约真理想都是准素理想。（理想 $I$ 不可约指：$I=J\cap K$ 蕴含 $I=J$ 或 $I=K$。）

### 解析
设 $I$ 不可约。过渡到 $A/I$（仍是 Noether 环，其中零理想不可约，且 $I$ 准素当且仅当 $A/I$ 的零理想准素），可设 $I=(0)$ 不可约，$A\neq0$。

设 $xy=0$ 且 $y\ne0$，要证 $x$ 幂零。考虑零化子的升链

$$\operatorname{Ann}(x)\subseteq\operatorname{Ann}(x^2)\subseteq\operatorname{Ann}(x^3)\subseteq\cdots.$$

由升链条件，存在 $n$ 使 $\operatorname{Ann}(x^n)=\operatorname{Ann}(x^{n+1})$。

**断言：$(x^n)\cap(y)=0$.** 设 $a\in(x^n)\cap(y)$。由 $a\in(y)$ 和 $xy=0$ 得 $ax=0$。由 $a\in(x^n)$ 写 $a=bx^n$，于是 $bx^{n+1}=ax=0$，即 $b\in\operatorname{Ann}(x^{n+1})=\operatorname{Ann}(x^n)$，所以 $a=bx^n=0$。

零理想不可约，而 $(y)\ne0$，所以只能 $(x^n)=0$，即 $x^n=0$。因此零因子都幂零，$(0)$ 是准素理想。

注：逆命题不成立，准素理想未必不可约。例如 $k[x,y]$ 中 $(x,y)^2=(x^2,y)\cap(x,y^2)$ 是准素的，却是两个更大理想的交。
