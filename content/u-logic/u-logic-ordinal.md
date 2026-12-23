---
id: u-logic-ordinal
summary: 序数是良序集的“长度”：把自然数的排序延伸到无穷之后，并在其上做超限归纳、超限递归和序数算术。
---

# 直觉

自然数有两种用途：回答“有多少个”，和回答“排在第几个”。对有限集合，两种用途完全一致，五个东西无论怎么排，最后一个总是第五个。到了无限，它们分开了。上一节的基数回答“多少”；这一节的序数回答“第几”，也就是把“排队”这件事延伸到无穷之后。

设想一场没完没了的排队：$0,1,2,3,\dots$ 所有自然数都排完了，又来了一个，只能站在所有自然数的后面。它的位置需要一个新的号码，记作 $\omega$。再来一个是 $\omega+1$，然后 $\omega+2$，……又排完一整列之后是 $\omega+\omega$。从“多少”的角度看，$\{0,1,2,\dots\}$ 和 $\{0,1,2,\dots,\omega\}$ 一样多，都是可数集；从“怎么排”的角度看，它们不同：后者有最后一个元素，前者没有。

这样的队伍有一个共同点：任何一群排队的人里，总有站在最前面的那个。这就是良序。良序保证了“一个接一个地做下去”有意义，哪怕要做的步数超过任何自然数。数学归纳法因此可以推广为超限归纳法，递归定义可以推广为超限递归，它们是集合论中构造和证明的基本手段。

# 讲解

## 良序集的比较

回忆：全序集若每个非空子集都有最小元，称为良序集。两个全序集之间保持次序的双射叫**序同构**，记作 $\cong$。对良序集 $W$ 和 $a\in W$，$W_a=\{x\in W:x<a\}$ 叫 $W$ 的一个**（真）前段**。

> **定理** 设 $W_1,W_2$ 是良序集，则下面三种情形恰有一种成立：$W_1\cong W_2$；$W_1$ 同构于 $W_2$ 的某个真前段；$W_2$ 同构于 $W_1$ 的某个真前段。并且相应的同构是唯一的。

这说明良序集可以按“长短”排成一条线：任何两个良序集，要么一样长，要么一个是另一个的开头一段。良序集也不会与自己的真前段同构。序数就是为每一种“长度”选出的标准代表。

## 序数的定义

沿用 von Neumann 构造自然数的想法：每个数是所有比它小的数的集合。

> **定义** 集合 $\alpha$ 称为**序数**，如果它是传递集（$\alpha$ 的每个元素都是 $\alpha$ 的子集），并且关系 $\in$ 在 $\alpha$ 上是一个（严格的）良序。

自然数 $0=\varnothing,\ 1=\{0\},\ 2=\{0,1\},\dots$ 都是序数；全体自然数的集合 $\omega=\{0,1,2,\dots\}$ 是序数；$\omega+1=\omega\cup\{\omega\}=\{0,1,2,\dots,\omega\}$ 也是。

序数的基本性质（都可以从定义出发逐条证明，这里只列结论）：

1. 序数的元素还是序数；每个序数 $\alpha$ 恰好是所有比它小的序数的集合，$\alpha=\{\beta:\beta<\alpha\}$。
2. 对任意两个序数 $\alpha,\beta$，$\alpha\in\beta$、$\alpha=\beta$、$\beta\in\alpha$ 恰有一个成立。规定 $\alpha<\beta$ 即 $\alpha\in\beta$；这时 $\alpha\le\beta$ 等价于 $\alpha\subseteq\beta$。
3. 任何非空的序数集合都有最小元；一个序数集合 $X$ 的并 $\bigcup X$ 是序数，它就是 $X$ 的上确界 $\sup X$。
4. 每个良序集恰好同构于一个序数，称为它的**序型**。
5. 全体序数不构成集合（Burali-Forti）：否则它自己就是一个序数，并且属于自己。

## 三类序数

- **零**：$0=\varnothing$。
- **后继序数**：形如 $\alpha+1=\alpha\cup\{\alpha\}$，它是大于 $\alpha$ 的最小序数。
- **极限序数**：不是 $0$ 也不是后继的序数。若 $\lambda$ 是极限序数，则 $\lambda=\sup\{\beta:\beta<\lambda\}$，并且 $\beta<\lambda$ 时 $\beta+1<\lambda$。

$\omega$ 是最小的极限序数。极限序数没有“前一个”，这是超限世界里出现的新现象：$\omega$ 前面紧挨着的那个数不存在。

序数从小到大的开头一段是

$$0,1,2,\dots,\ \omega,\omega+1,\dots,\ \omega\cdot2,\dots,\ \omega\cdot3,\dots,\ \omega^2,\dots,\ \omega^3,\dots,\ \omega^\omega,\dots$$

## 超限归纳与超限递归

> **定理（超限归纳法）** 设 $P$ 是关于序数的性质。如果对每个序数 $\alpha$，由“所有 $\beta<\alpha$ 都满足 $P$”能推出“$\alpha$ 满足 $P$”，那么所有序数都满足 $P$。

**证明** 否则取一个不满足 $P$ 的序数 $\gamma$。集合 $\{\beta\le\gamma:\beta\text{ 不满足 }P\}$ 非空，有最小元 $\alpha$。比 $\alpha$ 小的序数都满足 $P$，由条件 $\alpha$ 也满足，矛盾。

实际使用时通常分三种情形验证：

1. $P(0)$ 成立；
2. 若 $P(\alpha)$ 成立，则 $P(\alpha+1)$ 成立；
3. 若 $\lambda$ 是极限序数，且所有 $\beta<\lambda$ 都满足 $P$，则 $P(\lambda)$ 成立。

与普通归纳法相比，多出来的是第 3 步；只做前两步只能到达 $\omega$ 之前。

> **定理（超限递归）** 可以这样定义一个以全体序数为定义域的运算 $F$：规定 $F(\alpha)$ 如何由 $F$ 在所有 $\beta<\alpha$ 处的值确定。这样的 $F$ 存在且唯一。

同样常分三种情形给出：$F(0)$ 的值；$F(\alpha+1)$ 如何由 $F(\alpha)$ 得到；极限处 $F(\lambda)$ 如何由 $\{F(\beta):\beta<\lambda\}$ 得到。

## 序数算术

用超限递归对第二个变元定义加法、乘法、乘方（$\lambda$ 表示极限序数）：

| | 零 | 后继 | 极限 |
| --- | --- | --- | --- |
| 加法 | $\alpha+0=\alpha$ | $\alpha+(\beta+1)=(\alpha+\beta)+1$ | $\alpha+\lambda=\sup\limits_{\beta<\lambda}(\alpha+\beta)$ |
| 乘法 | $\alpha\cdot0=0$ | $\alpha\cdot(\beta+1)=\alpha\cdot\beta+\alpha$ | $\alpha\cdot\lambda=\sup\limits_{\beta<\lambda}\alpha\cdot\beta$ |
| 乘方 | $\alpha^0=1$ | $\alpha^{\beta+1}=\alpha^\beta\cdot\alpha$ | $\alpha^\lambda=\sup\limits_{\beta<\lambda}\alpha^\beta$（$\alpha>0$）|

**直观含义。** $\alpha+\beta$ 是“先排一个 $\alpha$，后面接一个 $\beta$”的序型。$\alpha\cdot\beta$ 是“把 $\alpha$ 重复 $\beta$ 次、依次排开”的序型。在自然数上它们就是普通的加法和乘法。

**不满足交换律。** 这是与自然数算术最大的不同：

- $1+\omega=\sup\{1+n:n<\omega\}=\omega$：在一列自然数前面插一个元素，队伍还是 $\omega$ 那么长。而 $\omega+1$ 是在后面加一个，有了最后一个元素，$\omega+1>\omega$。
- $2\cdot\omega=\sup\{2n:n<\omega\}=\omega$：把“一对”重复 $\omega$ 次。而 $\omega\cdot2=\omega+\omega$ 是两列自然数前后相接，$\omega\cdot2>\omega$。

**成立与不成立的运算律。**

| 成立 | 不成立 |
| --- | --- |
| 结合律：$(\alpha+\beta)+\gamma=\alpha+(\beta+\gamma)$，$(\alpha\beta)\gamma=\alpha(\beta\gamma)$ | 交换律 |
| 左分配律：$\alpha(\beta+\gamma)=\alpha\beta+\alpha\gamma$ | 右分配律：$(1+1)\cdot\omega=\omega\ne\omega+\omega$ |
| 左消去律：$\alpha+\beta=\alpha+\gamma\Rightarrow\beta=\gamma$ | 右消去律：$1+\omega=2+\omega$ 但 $1\ne2$ |
| $\beta<\gamma\Rightarrow\alpha+\beta<\alpha+\gamma$ | $\beta<\gamma\Rightarrow\beta+\alpha<\gamma+\alpha$（只有 $\le$）|

计算时的实用规则是“$\omega$ 的次数较低的，加在次数较高的前面会被吸收”：对自然数 $n$ 有 $n+\omega=\omega$；同理 $\omega+\omega^2=\omega^2$。只是“较小”还不够：$\omega<\omega\cdot2$，次数却相同，$\omega+\omega\cdot2=\omega\cdot3$，没有被吸收。所以 $(\omega+1)+\omega=\omega+(1+\omega)=\omega+\omega=\omega\cdot2$。

**Cantor 范式。** 每个序数 $\alpha>0$ 可以唯一地写成

$$\alpha=\omega^{\beta_1}c_1+\omega^{\beta_2}c_2+\cdots+\omega^{\beta_k}c_k,\qquad\beta_1>\beta_2>\cdots>\beta_k,$$

其中 $c_i$ 是正的自然数。这相当于序数的“$\omega$ 进制”表示。

**不要与基数运算混淆。** 序数乘方 $2^\omega=\sup\{2^n:n<\omega\}=\omega$ 是可数序数；基数乘方 $2^{\aleph_0}$ 是 $\mathcal P(\N)$ 的基数，不可数。上面那一长串序数 $\omega,\omega^2,\omega^\omega,\dots$，乃至 $\varepsilon_0=\sup\{\omega,\omega^\omega,\omega^{\omega^\omega},\dots\}$，作为集合全都是可数的。

## 序数与基数

全体可数序数（包括有限序数）组成的集合也是一个序数，记作 $\omega_1$。它不可数，是最小的不可数序数。

序数为“基数”提供了严格定义：若集合 $A$ 能被良序，就把与 $A$ 等势的**最小**序数定义为 $|A|$。这样的序数（不与任何更小的序数等势）叫**初始序数**，即基数。$\aleph_0=\omega$，$\aleph_1=\omega_1$，依次有 $\aleph_2,\aleph_3,\dots$。在这套记号下，连续统假设就是 $2^{\aleph_0}=\aleph_1$。每个集合是否都能被良序，正是下一节选择公理要回答的问题。

# 例题

## 例 1：序数算术的计算

计算：(1) $(\omega+1)\cdot2$；(2) $2\cdot(\omega+1)$；(3) $(\omega+1)\cdot\omega$。

### 解

**(1)** 按乘法的后继规则，$\alpha\cdot2=\alpha\cdot1+\alpha=\alpha+\alpha$：

$$(\omega+1)\cdot2=(\omega+1)+(\omega+1)=\omega+(1+\omega)+1=\omega+\omega+1=\omega\cdot2+1.$$

中间用了结合律和 $1+\omega=\omega$。直观上，两段“$\omega$ 加一个”相接，第一段末尾的那一个被第二段的 $\omega$ 吸收，只有最后的 $1$ 留下来。

**(2)** 用左分配律：

$$2\cdot(\omega+1)=2\cdot\omega+2\cdot1=\omega+2.$$

与 (1) 的结果 $\omega\cdot2+1$ 不同，再次看到乘法不交换。

**(3)** $\omega$ 是极限序数，按极限规则 $(\omega+1)\cdot\omega=\sup\limits_{n<\omega}(\omega+1)\cdot n$。先求 $(\omega+1)\cdot n$。仿照 (1) 归纳可得，对 $n\ge1$，

$$(\omega+1)\cdot n=\omega\cdot n+1.$$

（归纳步：$(\omega+1)\cdot(n+1)=(\omega\cdot n+1)+(\omega+1)=\omega\cdot n+(1+\omega)+1=\omega\cdot(n+1)+1$。）因为 $\omega\cdot n<\omega\cdot n+1<\omega\cdot(n+1)$，这列序数与 $\omega\cdot n$ 有相同的上确界：

$$(\omega+1)\cdot\omega=\sup_{n<\omega}(\omega\cdot n+1)=\sup_{n<\omega}\omega\cdot n=\omega\cdot\omega=\omega^2.$$

如果错用右分配律，会得到 $\omega\cdot\omega+1\cdot\omega=\omega^2+\omega$，这是不对的。

## 例 2：实数子集的序型

设 $A=\left\{1-\frac1n:n\in\Z^+\right\}\cup\left\{2-\frac1n:n\in\Z^+\right\}\cup\{2\}$，按实数的大小排序。求 $A$ 的序型，并指出 $A$ 中哪些元素对应极限序数。

### 解

把 $A$ 的元素从小到大写出来：

$$\underbrace{0,\ \tfrac12,\ \tfrac23,\ \tfrac34,\ \dots}_{\text{趋于 }1},\quad\underbrace{1,\ \tfrac32,\ \tfrac53,\ \tfrac74,\ \dots}_{\text{趋于 }2},\quad 2.$$

第一段按 $n=1,2,3,\dots$ 递增，序型是 $\omega$；第二段同样是 $\omega$，并且整段排在第一段之后；最后还有一个元素 $2$。所以 $A$ 是良序集，序型为

$$\omega+\omega+1=\omega\cdot2+1.$$

同构映射把第一段的 $1-\frac1n$ 对应到 $n-1$，把第二段的 $2-\frac1n$ 对应到 $\omega+(n-1)$，把 $2$ 对应到 $\omega\cdot2$。

对应极限序数的元素是那些“前面有元素、但没有紧挨着的前一个”的元素：$1$（对应 $\omega$）和 $2$（对应 $\omega\cdot2$）。元素 $0$ 对应序数 $0$，其余元素都有紧挨着的前一个，对应后继序数。

## 例 3：一次完整的超限归纳

证明：对每个序数 $\alpha$，$0+\alpha=\alpha$。

### 解

加法的定义里已经有 $\alpha+0=\alpha$，但加法不交换，$0+\alpha=\alpha$ 需要另证。对 $\alpha$ 用超限归纳法，分三种情形。

**零。** $0+0=0$，这是加法定义的第一条（取 $\alpha=0$）。

**后继。** 设 $0+\alpha=\alpha$。由后继规则，

$$0+(\alpha+1)=(0+\alpha)+1=\alpha+1.$$

**极限。** 设 $\lambda$ 是极限序数，且对所有 $\beta<\lambda$ 有 $0+\beta=\beta$。由极限规则，

$$0+\lambda=\sup_{\beta<\lambda}(0+\beta)=\sup_{\beta<\lambda}\beta=\lambda,$$

最后一步用到极限序数等于比它小的序数的上确界。

三种情形都成立，由超限归纳法，结论对所有序数成立。第三种情形是普通归纳法里没有的，它恰好对应加法定义中的第三条。

# 易错点

- 想当然地使用交换律。$1+\omega=\omega\ne\omega+1$，$2\cdot\omega=\omega\ne\omega\cdot2$；写序数的和与积时次序不能动。
- 用右分配律展开 $(\alpha+\beta)\cdot\gamma$。只有左分配律 $\alpha(\beta+\gamma)=\alpha\beta+\alpha\gamma$ 成立。
- 混淆序数运算与基数运算。$\omega+1$ 与 $\omega$ 是不同的序数，但作为集合等势；序数幂 $2^\omega=\omega$，基数幂 $2^{\aleph_0}$ 不可数。
- 做超限归纳时漏掉极限情形。只验证零和后继，结论只能保证对有限序数成立。
- 以为极限序数“有前驱，只是在无穷远处”。极限序数 $\lambda$ 没有前驱：任何 $\beta<\lambda$ 都满足 $\beta+1<\lambda$。

# 题库

## [tf] 难度1
序数 $1+\omega$ 与 $\omega+1$ 相等。

= 错

### 解析
$1+\omega=\sup\{1+n:n<\omega\}=\omega$，而 $\omega+1=\omega\cup\{\omega\}$ 是 $\omega$ 的后继，严格大于 $\omega$。从序型看，$\omega+1$ 有最大元，$1+\omega$ 没有。

## [choice] 难度1
下列序数中，是极限序数的是

- ( ) $5$
- ( ) $\omega+1$
- (x) $\omega\cdot2$
- ( ) $\omega^2+3$

### 解析
$5=4+1$、$\omega+1$、$\omega^2+3=(\omega^2+2)+1$ 都是后继序数。$\omega\cdot2=\omega+\omega=\sup\{\omega+n:n<\omega\}$ 没有前驱，是极限序数。看一个序数是不是后继，就看它的写法是否以“加一个正的有限数”结尾。

## [fill] 难度2
把 $(\omega+2)\cdot3$ 写成 $\omega\cdot3+b$ 的形式，其中 $b$ 是自然数，则 $b=$ ____

= 2

### 解析
$(\omega+2)\cdot3=(\omega+2)+(\omega+2)+(\omega+2)=\omega+(2+\omega)+(2+\omega)+2$。因为 $2+\omega=\omega$，结果是 $\omega+\omega+\omega+2=\omega\cdot3+2$。前两个“$+2$”被后面的 $\omega$ 吸收，只有最后一个留下。若错用右分配律会得到 $\omega\cdot3+6$。

## [tf] 难度2
任何非空的序数集合都有最小元。

= 对

### 解析
这是序数的基本性质，也是超限归纳法的依据：序数之间的 $<$（即 $\in$）是良序。它还推出不存在序数的无穷严格递减序列。

## [choice] 难度2
按序数乘方的定义，$2^\omega$ 等于

- (x) $\omega$
- ( ) $\omega\cdot2$
- ( ) $\omega^2$
- ( ) 一个不可数序数

### 解析
$\omega$ 是极限序数，$2^\omega=\sup\{2^n:n<\omega\}=\sup\{1,2,4,8,\dots\}=\omega$。不可数的是基数乘方 $2^{\aleph_0}$（$\mathcal P(\N)$ 的基数），两种运算用了同样的记号，含义完全不同。

## [choice] 难度3
序数 $\omega\cdot(\omega+1)$ 等于

- ( ) $\omega^2$
- ( ) $\omega^2+1$
- (x) $\omega^2+\omega$
- ( ) $\omega\cdot2$

### 解析
用左分配律：$\omega\cdot(\omega+1)=\omega\cdot\omega+\omega\cdot1=\omega^2+\omega$。也可以直接用后继规则 $\alpha\cdot(\beta+1)=\alpha\cdot\beta+\alpha$。注意与 $(\omega+1)\cdot\omega=\omega^2$ 对比：因子的次序不同，结果不同。

## [multi] 难度3
下列序数等式中，成立的有

- (x) $\omega+\omega^2=\omega^2$
- ( ) $\omega^2+\omega=\omega^2$
- (x) $3+\omega\cdot2=\omega\cdot2$
- ( ) $\omega\cdot2=2\cdot\omega$

### 解析
$\omega+\omega^2=\omega\cdot1+\omega\cdot\omega=\omega\cdot(1+\omega)=\omega\cdot\omega=\omega^2$。$3+\omega\cdot2=(3+\omega)+\omega=\omega+\omega=\omega\cdot2$。$\omega^2+\omega$ 是在 $\omega^2$ 之后再接一列 $\omega$，严格大于 $\omega^2$（由 $0<\omega$ 得 $\omega^2+0<\omega^2+\omega$）。$\omega\cdot2=\omega+\omega>\omega=2\cdot\omega$。$\omega$ 的次数较低的加在次数较高的**前面**才会被吸收，加在后面不会。

## [fill] 难度3
小于 $\omega\cdot3+5$ 的极限序数共有 ____ 个（按本节约定，$0$ 不算极限序数）。

= 3

### 解析
小于 $\omega\cdot3+5$ 的序数形如 $\omega\cdot k+n$，其中 $k\le3$，$n$ 是自然数（$k=3$ 时 $n<5$）。其中 $n\ge1$ 的是后继序数，$n=0$ 的是 $0,\omega,\omega\cdot2,\omega\cdot3$。去掉 $0$，极限序数是 $\omega$、$\omega\cdot2$、$\omega\cdot3$，共 $3$ 个。

## [tf] 难度3
序数 $\omega^\omega$（序数乘方）作为集合是不可数的。

= 错

### 解析
$\omega^\omega=\sup\{\omega^n:n<\omega\}=\bigcup_n\omega^n$。每个 $\omega^n$ 是可数集（例如 $\omega^2=\omega\cdot\omega$ 的元素形如 $\omega\cdot k+m$，与 $\N\times\N$ 对应），可数个可数集的并仍可数。最小的不可数序数是 $\omega_1$，它比 $\omega^\omega$、$\varepsilon_0$ 都大得多。

## [choice] 难度4
集合 $A=\left\{m-\frac1n:m,n\in\Z^+\right\}$ 按实数的大小是良序集，它的序型是

- ( ) $\omega$
- ( ) $\omega\cdot2$
- (x) $\omega^2$
- ( ) $\omega^\omega$

### 解析
固定 $m$，$\left\{m-\frac1n:n\ge1\right\}$ 落在区间 $[m-1,m)$ 中，从 $m-1$ 开始递增趋于 $m$，序型是 $\omega$。$m=1,2,3,\dots$ 给出一段接一段共 $\omega$ 段，所以序型是 $\omega$ 重复 $\omega$ 次，即 $\omega\cdot\omega=\omega^2$。$A$ 是可数集，但可数集的序型不一定是 $\omega$；$\omega\cdot2$ 只有两段。

## [open] 难度4
(1) 证明：不存在序数的无穷严格递减序列 $\alpha_0>\alpha_1>\alpha_2>\cdots$。

(2) 证明全体序数不构成集合。（可以使用讲解中列出的序数性质 1～3。）

### 解析
**(1)** 假设有这样的序列。集合 $X=\{\alpha_n:n\in\N\}$ 是非空的序数集合，由性质 3 它有最小元，设为 $\alpha_k$。但 $\alpha_{k+1}<\alpha_k$ 且 $\alpha_{k+1}\in X$，与 $\alpha_k$ 最小矛盾。

**(2)** 假设全体序数构成集合 $\Omega$。验证 $\Omega$ 是序数：

- **传递。** 若 $\alpha\in\Omega$，由性质 1，$\alpha$ 的元素都是序数，即 $\alpha\subseteq\Omega$。
- **被 $\in$ 良序。** 由性质 2，$\Omega$ 中任意两个元素可以用 $\in$ 比较，且 $\in$ 在序数上是严格的全序；由性质 3，$\Omega$ 的每个非空子集有最小元。

所以 $\Omega$ 是序数，于是 $\Omega\in\Omega$，即 $\Omega<\Omega$。这与 $<$ 是严格序矛盾（也可以说 $\Omega>\Omega>\Omega>\cdots$ 是无穷递减序列，与 (1) 矛盾）。因此全体序数不是集合。

这个论证历史上称为 Burali-Forti 悖论；与 Russell 悖论一样，在 ZFC 中它只是一个定理：序数“太多”，构成真类。

## [open] 难度5
设 $\gamma$ 是序数。

(1) 证明：若 $\alpha<\beta$，则 $\gamma+\alpha<\gamma+\beta$。

(2) 由此证明左消去律：若 $\gamma+\alpha=\gamma+\beta$，则 $\alpha=\beta$。

(3) 举例说明“若 $\alpha<\beta$，则 $\alpha+\gamma<\beta+\gamma$”不成立。

### 解析
**(1)** 对 $\beta$ 用超限归纳法，证明命题 $P(\beta)$：“对所有 $\alpha<\beta$ 都有 $\gamma+\alpha<\gamma+\beta$”。

- **$\beta=0$。** 没有 $\alpha<0$，命题空真。
- **$\beta=\delta+1$。** 设 $P(\delta)$ 成立，$\alpha<\delta+1$，即 $\alpha\le\delta$。若 $\alpha=\delta$，则 $\gamma+\alpha=\gamma+\delta<(\gamma+\delta)+1=\gamma+(\delta+1)$。若 $\alpha<\delta$，由 $P(\delta)$ 得 $\gamma+\alpha<\gamma+\delta<\gamma+(\delta+1)$。
- **$\beta$ 是极限序数。** 设 $\alpha<\beta$，则 $\alpha+1<\beta$。由加法的极限规则，$\gamma+\beta=\sup\limits_{\xi<\beta}(\gamma+\xi)\ge\gamma+(\alpha+1)=(\gamma+\alpha)+1>\gamma+\alpha$。

由超限归纳法，$P(\beta)$ 对所有 $\beta$ 成立。

**(2)** 设 $\gamma+\alpha=\gamma+\beta$。若 $\alpha\ne\beta$，由序数的可比较性，$\alpha<\beta$ 或 $\beta<\alpha$。由 (1)，前者给出 $\gamma+\alpha<\gamma+\beta$，后者给出 $\gamma+\beta<\gamma+\alpha$，都与等式矛盾。所以 $\alpha=\beta$。

**(3)** 取 $\alpha=1$，$\beta=2$，$\gamma=\omega$。$1<2$，但 $1+\omega=\omega=2+\omega$。右边加同一个序数只能保持 $\le$，不能保持 $<$；相应地右消去律也不成立。

**说明** (1) 说的是：$\gamma+\alpha$ 是 $\gamma+\beta$ 的真前段。从序型看这很自然，在 $\gamma$ 后面接一段较短的队伍，得到的是接较长队伍时的开头一段。
