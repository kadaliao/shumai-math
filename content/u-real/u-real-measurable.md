---
id: u-real-measurable
summary: 可测函数是“水平集都量得出长度”的函数；它可被简单函数逼近，并且几乎连续、几乎一致收敛。
---

# 直觉

Lebesgue 积分的出发点是把**值域**切成小段：先问“函数值落在 $[y_{k},y_{k+1})$ 里的那些 $x$ 占了多大地方”，再把 $y_k\times$（这块地方的测度）加起来。要让这个办法行得通，集合 $\{x:y_k\le f(x)<y_{k+1}\}$ 必须是可测集。满足这个要求的函数就叫**可测函数**。它是 Lebesgue 积分的“入场券”，地位相当于连续函数之于 Riemann 积分。

可测函数类大得惊人：连续函数、单调函数、分段函数都在其中，而且对加减乘除、取上下确界、**取逐点极限**全部封闭。后一条尤其重要：连续函数列的逐点极限可以不连续，Riemann 可积函数列的逐点极限可以不 Riemann 可积，但可测函数怎么取极限都跑不出去。不借助选择公理，根本写不出一个不可测的函数。

类这么大，会不会太野、没法研究？Littlewood 用三句话概括了实变函数论的精神：可测集**差不多**是有限个区间的并；可测函数**差不多**是连续函数（Lusin 定理）；逐点收敛的可测函数列**差不多**是一致收敛的（Egorov 定理）。这里的“差不多”都是同一个意思：扔掉一个测度任意小的集合之后就成立。

# 讲解

## 定义与等价刻画

设 $E\subseteq\R$ 可测，$f:E\to[-\infty,+\infty]$。

> **定义** 若对每个实数 $a$，集合 $\{x\in E:f(x)>a\}$ 都可测，则称 $f$ 是 $E$ 上的 **（Lebesgue）可测函数**。

把 $\{f>a\}$ 换成 $\{f\ge a\}$、$\{f<a\}$ 或 $\{f\le a\}$，得到的定义是等价的，例如

$$\{f\ge a\}=\bigcap_{n=1}^\infty\left\{f>a-\frac1n\right\},\qquad\{f>a\}=\bigcup_{n=1}^\infty\left\{f\ge a+\frac1n\right\}.$$

也只需对一个稠密集（如全体有理数）中的 $a$ 验证。由此，$\{f=a\}$、$\{a<f\le b\}$、$\{f=+\infty\}$ 都可测；对实值的 $f$，任何开集、进而任何 Borel 集的原像都可测。但要注意两点：

- 只知道每个 $\{f=a\}$ 可测，**推不出** $f$ 可测（见题库）；
- Lebesgue 可测集（非 Borel）在可测函数下的原像可以不可测。

基本例子：可测集上的连续函数可测（$\{f>a\}$ 是 $E$ 的相对开集）；区间上的单调函数可测（$\{f>a\}$ 是区间）；特征函数 $\chi_A$ 可测当且仅当 $A$ 可测。

## 对运算与极限封闭

> **定理** 设 $f,g,f_n$ 都是 $E$ 上的可测函数，则下列函数（在有定义处）都可测：$cf$、$f+g$、$fg$、$|f|$、$\max\{f,g\}$、$\min\{f,g\}$，以及
> $$\sup_nf_n,\quad\inf_nf_n,\quad\limsup_{n\to\infty}f_n,\quad\liminf_{n\to\infty}f_n.$$
> 特别地，若 $f_n$ 逐点收敛，则极限函数可测。

证明都是把目标集合写成可数次集合运算，例如

$$\{f+g>a\}=\bigcup_{r\in\Q}\bigl(\{f>r\}\cap\{g>a-r\}\bigr),\qquad\left\{\sup_nf_n>a\right\}=\bigcup_n\{f_n>a\},$$

而 $\limsup_nf_n=\inf_n\sup_{k\ge n}f_k$。关于复合：若 $\varphi$ 在 $\R$ 上连续、$f$ 实值可测，则 $\varphi\circ f$ 可测；但顺序反过来，“可测函数 $\circ$ 连续函数”可以不可测。

**几乎处处。** 若一个性质在 $E$ 上除去一个零测集外处处成立，就说它在 $E$ 上**几乎处处**成立，记作 a.e.。因为零测集的子集都可测，所以：若 $f$ 可测且 $g=f$ a.e.，则 $g$ 也可测。在零测集上任意改动函数值，不影响可测性（以后也不影响积分）。例如 Dirichlet 函数 a.e. 等于 $0$。

## 简单函数逼近

只取有限多个实数值的可测函数叫**简单函数**，它可以写成 $\varphi=\sum_{i=1}^{N}a_i\chi_{E_i}$，其中 $E_i$ 是两两不交的可测集。

> **定理** 设 $f$ 是 $E$ 上的非负可测函数，则存在非负简单函数列 $0\le\varphi_1\le\varphi_2\le\cdots$ 逐点递增收敛于 $f$；在 $f$ 有界的集合上收敛是一致的。

构造完全体现了“切值域”的思想：把 $[0,n)$ 分成长为 $2^{-n}$ 的小段，

$$\varphi_n(x)=\begin{cases}\dfrac{k}{2^n},&\dfrac{k}{2^n}\le f(x)<\dfrac{k+1}{2^n},\ k=0,1,\dots,n2^n-1,\\ n,&f(x)\ge n.\end{cases}$$

当 $f(x)<n$ 时 $0\le f(x)-\varphi_n(x)<2^{-n}$；从 $n$ 到 $n+1$ 每个小段被对半分，所以 $\varphi_n\le\varphi_{n+1}$。对一般的可测函数，分别逼近正部 $f^+=\max\{f,0\}$ 与负部 $f^-=\max\{-f,0\}$，得到简单函数列 $\varphi_n\to f$ 且 $|\varphi_n|\le|f|$。

## 三种收敛及其关系

设 $f_n,f$ 是 $E$ 上 a.e. 有限的可测函数。

| 名称 | 含义 |
| --- | --- |
| 几乎处处收敛 | 除一个零测集外 $f_n(x)\to f(x)$ |
| 近一致收敛 | 对任意 $\delta>0$，存在可测集 $E_\delta\subseteq E$，$m(E\setminus E_\delta)<\delta$，在 $E_\delta$ 上 $f_n$ 一致收敛于 $f$ |
| 依测度收敛 | 对任意 $\sigma>0$，$m\{x\in E:\lvert f_n(x)-f(x)\rvert\ge\sigma\}\to0$ |

它们之间的关系：

- 近一致收敛 $\Rightarrow$ 几乎处处收敛，近一致收敛 $\Rightarrow$ 依测度收敛（无需附加条件）；
- **Egorov 定理**：$m(E)<\infty$ 时，几乎处处收敛 $\Rightarrow$ 近一致收敛；
- 于是 $m(E)<\infty$ 时，几乎处处收敛 $\Rightarrow$ 依测度收敛（Lebesgue 定理）；
- **Riesz 定理**：依测度收敛 $\Rightarrow$ 存在**子列**几乎处处收敛；
- 依测度收敛推不出几乎处处收敛（例 2）。

## Egorov 定理

> **定理（Egorov）** 设 $m(E)<\infty$，$f_n,f$ 是 $E$ 上 a.e. 有限的可测函数，且 $f_n\to f$ a.e.。则对任意 $\delta>0$，存在可测集 $E_\delta\subseteq E$，使 $m(E\setminus E_\delta)<\delta$，且在 $E_\delta$ 上 $f_n$ 一致收敛于 $f$。

**证明思路** 令

$$A(n,k)=\bigcap_{j\ge n}\left\{x\in E:|f_j(x)-f(x)|<\frac1k\right\}.$$

固定 $k$，$A(n,k)$ 关于 $n$ 递增，其并集包含所有收敛点，所以 $E\setminus A(n,k)$ 递减到一个零测集。因为 $m(E)<\infty$，由测度的连续性可取 $n_k$ 使 $m\bigl(E\setminus A(n_k,k)\bigr)<\delta/2^k$。令 $E_\delta=\bigcap_kA(n_k,k)$，则 $m(E\setminus E_\delta)<\delta$，而在 $E_\delta$ 上只要 $j\ge n_k$ 就有 $|f_j-f|<\frac1k$，这正是一致收敛。

证明中唯一用到 $m(E)<\infty$ 的地方是递减集列的连续性，这个条件确实去不掉：在 $\R$ 上 $f_n=\chi_{[n,n+1]}$ 处处收敛于 $0$，但去掉任何测度小于 $1$ 的集合后，$\sup|f_n|$ 仍等于 $1$。结论也不能加强为“去掉一个零测集后一致收敛”（例 1）。

## Lusin 定理

> **定理（Lusin）** 设 $f$ 是可测集 $E$ 上 a.e. 有限的可测函数。则对任意 $\delta>0$，存在闭集 $F\subseteq E$，使 $m(E\setminus F)<\delta$，且 $f$ **限制在 $F$ 上**是连续函数。

**证明思路** 先看简单函数 $\varphi=\sum a_i\chi_{E_i}$：在每个 $E_i$ 里取闭集 $F_i$ 使 $m(E_i\setminus F_i)$ 很小，有限个互不相交的闭集的并 $F=\bigcup F_i$ 上 $\varphi$ 分片为常数，自然连续（$E$ 无界时先截到有界区间上再处理）。对一般的 $f$，取简单函数列 $\varphi_n\to f$，对每个 $\varphi_n$ 扔掉测度小于 $\delta/2^{n+1}$ 的集合使其连续，再用 Egorov 定理扔掉一个小集合使收敛一致；连续函数的一致极限连续。

务必读准结论：是“$f|_F$ 连续”，即只在 $F$ 内部比较函数值；**不是**“$f$ 在 $F$ 的点处连续”。Dirichlet 函数处处不连续，但把有理数用小开区间挖掉以后，它在剩下的闭集上恒为 $0$。Lusin 定理还有一个等价说法：存在 $\R$ 上的连续函数 $g$，使 $m\{x\in E:f(x)\ne g(x)\}<\delta$。

# 例题

## 例 1：Egorov 定理在 $x^n$ 上的样子

设 $f_n(x)=x^n$，$x\in[0,1]$。（1）对给定的 $\delta\in(0,1)$，写出一个满足 Egorov 定理结论的集合 $E_\delta$。（2）证明：不存在零测集 $Z$ 使 $f_n$ 在 $[0,1]\setminus Z$ 上一致收敛。

### 解

逐点极限是 $f(x)=0$（$0\le x<1$），$f(1)=1$。所以 $f_n\to0$ a.e.。

（1）取 $E_\delta=\left[0,1-\dfrac\delta2\right]$。则 $m([0,1]\setminus E_\delta)=\dfrac\delta2<\delta$，且

$$\sup_{x\in E_\delta}|x^n-0|=\left(1-\frac\delta2\right)^n\to0\quad(n\to\infty),$$

即在 $E_\delta$ 上一致收敛。坏点都挤在 $x=1$ 附近，切掉一小段就好了。

（2）设 $Z$ 是任意零测集。对任意 $\eta>0$，区间 $(1-\eta,1)$ 有正测度，不可能含于 $Z$，所以 $[0,1)\setminus Z$ 中有任意接近 $1$ 的点。固定 $n$，让这样的点 $x\to1^-$，得

$$\sup_{x\in[0,1)\setminus Z}|x^n-0|=1.$$

上确界不趋于 $0$，所以在 $[0,1]\setminus Z$ 上不一致收敛。这说明 Egorov 定理中“测度任意小”不能换成“测度为零”。

## 例 2：依测度收敛但处处不收敛

把正整数 $n$ 唯一地写成 $n=2^k+j$（$k\ge0$，$0\le j<2^k$），令

$$f_n=\chi_{\left[\frac{j}{2^k},\frac{j+1}{2^k}\right]},\qquad x\in[0,1].$$

即 $f_1=\chi_{[0,1]}$，$f_2=\chi_{[0,\frac12]}$，$f_3=\chi_{[\frac12,1]}$，$f_4=\chi_{[0,\frac14]}$，……。讨论 $\{f_n\}$ 的收敛性。

### 解

**依测度收敛于 $0$。** 对 $0<\sigma\le1$，$\{|f_n|\ge\sigma\}$ 就是区间 $\left[\frac{j}{2^k},\frac{j+1}{2^k}\right]$，测度为 $2^{-k}$。$n\to\infty$ 时 $k\to\infty$，所以 $m\{|f_n|\ge\sigma\}\to0$。

**处处不收敛。** 固定 $x\in[0,1]$。对每个 $k$，第 $k$ 组的 $2^k$ 个小区间盖住 $[0,1]$，总有一个含 $x$，所以这一组里有某个 $f_n(x)=1$；当 $k\ge2$ 时，$x$ 至多属于其中两个相邻的小区间，所以这一组里也有某个 $f_n(x)=0$。于是数列 $\{f_n(x)\}$ 中 $0$ 和 $1$ 都出现无穷多次，不收敛。

**有 a.e. 收敛的子列。** 取 $n_k=2^k$，则 $f_{n_k}=\chi_{[0,2^{-k}]}$，对每个 $x\ne0$ 都有 $f_{n_k}(x)\to0$。这与 Riesz 定理一致。

这个“来回扫描的小方块”说明：依测度收敛只要求“坏集合”越来越小，并不限制坏集合待在哪里；它可以反复扫过每一个点。

## 例 3：给 Dirichlet 函数找 Lusin 定理中的闭集

设 $D$ 是 $[0,1]$ 上的 Dirichlet 函数（有理点取 $1$，无理点取 $0$）。对给定的 $\delta\in(0,1)$，构造闭集 $F\subseteq[0,1]$ 使 $m([0,1]\setminus F)<\delta$ 且 $D|_F$ 连续。

### 解

把 $[0,1]$ 中的有理数排成 $r_1,r_2,\dots$，令

$$G=\bigcup_{k=1}^\infty\left(r_k-\frac{\delta}{2^{k+2}},\ r_k+\frac{\delta}{2^{k+2}}\right),\qquad F=[0,1]\setminus G.$$

$G$ 是开集，所以 $F$ 是闭集；$m([0,1]\setminus F)\le m(G)\le\sum_k\dfrac{\delta}{2^{k+1}}=\dfrac\delta2<\delta$。$F$ 中没有有理数，所以 $D|_F\equiv0$，当然连续。

但是作为 $[0,1]$ 上的函数，$D$ 在 $F$ 的每一点处都不连续：任何无理点附近都有有理点。Lusin 定理说的是限制函数的连续性。还可以注意到 $F$ 是一个不含任何区间的正测度闭集。

# 易错点

- **把 Lusin 定理读成“$f$ 在一个大集合的每一点处连续”。** 正确的结论是 $f$ 限制在闭集 $F$ 上连续；Dirichlet 函数处处不连续，却满足 Lusin 定理。
- **Egorov 定理漏掉 $m(E)<\infty$。** 在 $\R$ 上，$\chi_{[n,n+1]}$ 处处收敛于 $0$ 却不近一致收敛。
- **认为依测度收敛能推出几乎处处收敛。** 只能推出有子列几乎处处收敛；例 2 的函数列依测度收敛而处处发散。
- **由 $|f|$ 可测断言 $f$ 可测，或由每个 $\{f=a\}$ 可测断言 $f$ 可测。** 取不可测集 $V$，$f=\chi_V-\chi_{V^c}$ 的绝对值恒为 $1$，但 $f$ 不可测。每个 $\{f=a\}$ 可测而 $f$ 不可测的例子要取单射（见题库）。
- **“几乎处处相等”不保留连续性。** $f=g$ a.e. 且 $f$ 连续，$g$ 可以处处不连续（Dirichlet 函数与 $0$）；它保留的是可测性和积分。

# 题库

## [tf] 难度1
设 $\{f_n\}$ 是可测集 $E$ 上的一列可测函数，且对每个 $x\in E$ 极限 $f(x)=\lim_{n\to\infty}f_n(x)$ 存在，则 $f$ 也是 $E$ 上的可测函数。

= 对

### 解析
$f=\limsup_nf_n=\inf_n\sup_{k\ge n}f_k$。而 $\{\sup_kg_k>a\}=\bigcup_k\{g_k>a\}$、$\{\inf_kg_k<a\}=\bigcup_k\{g_k<a\}$ 都是可测集的可数并，所以上确界、下确界、上极限都可测。可测函数类对逐点极限封闭，这是它优于连续函数类、Riemann 可积函数类的地方。

## [tf] 难度2
若 $|f|$ 是可测集 $E$ 上的可测函数，则 $f$ 也是 $E$ 上的可测函数。

= 错

### 解析
取 $E=[0,1]$，$V\subseteq[0,1]$ 为 Vitali 不可测集，令 $f(x)=1$（$x\in V$），$f(x)=-1$（$x\notin V$）。则 $|f|\equiv1$ 可测，但 $\{f>0\}=V$ 不可测。反方向是对的：$f$ 可测则 $|f|$ 可测。

## [choice] 难度2
设 $f$ 是可测集 $E$ 上的实值函数。下列条件中，哪一个**不能**推出 $f$ 可测？

- ( ) 对任意实数 $a$，$\{x\in E:f(x)\ge a\}$ 可测
- ( ) 对任意有理数 $a$，$\{x\in E:f(x)>a\}$ 可测
- (x) 对任意实数 $a$，$\{x\in E:f(x)=a\}$ 可测
- ( ) 对任意实数 $a<b$，$\{x\in E:a<f(x)<b\}$ 可测

### 解析
“每个 $\{f\ge a\}$ 可测”与“对有理数 $a$，$\{f>a\}$ 可测”都是定义的等价形式：$\{f>a\}=\bigcup_n\{f\ge a+\frac1n\}$；对实数 $a$，$\{f>a\}=\bigcup_{r\in\Q,\,r>a}\{f>r\}$。“每个 $\{a<f<b\}$ 可测”也够：$\{f>a\}=\bigcup_n\{a<f<a+n\}$。而“每个水平集可测”不够：取 $E=[0,1]$，$V$ 为 Vitali 集，令 $f(x)=x$（$x\in V$），$f(x)=-x-1$（$x\notin V$）。$f$ 是单射，每个 $\{f=a\}$ 至多一个点，可测；但 $\{f\ge0\}=V$ 不可测。

## [fill] 难度2
对非负可测函数 $f$，标准的简单函数逼近是：当 $\dfrac{k}{2^n}\le f(x)<\dfrac{k+1}{2^n}$（$k=0,1,\dots,n2^n-1$）时 $\varphi_n(x)=\dfrac{k}{2^n}$；当 $f(x)\ge n$ 时 $\varphi_n(x)=n$。取 $f(x)=x^2$，则 $\varphi_2(1.5)=$ ____

= 2

### 解析
$f(1.5)=2.25\ge2$，落在“截顶”的那一档，所以 $\varphi_2(1.5)=2$。容易错填成 $2.25$：那要等到 $n=3$，此时 $2.25<3$，$2.25=\dfrac{18}{8}$ 恰是分点，$\varphi_3(1.5)=2.25$。$\varphi_n$ 既把值域的分段加密（步长 $2^{-n}$），又把截顶的高度逐步放开（截到 $n$），两者都不能少。

## [multi] 难度3
设 $m(E)<\infty$，$f_n$、$f$ 都是 $E$ 上几乎处处有限的可测函数。下列蕴含关系中成立的有

- (x) $f_n\to f$ a.e. $\Rightarrow$ $f_n$ 依测度收敛于 $f$
- ( ) $f_n$ 依测度收敛于 $f$ $\Rightarrow$ $f_n\to f$ a.e.
- (x) $f_n$ 依测度收敛于 $f$ $\Rightarrow$ 存在子列 $f_{n_k}\to f$ a.e.
- (x) $f_n\to f$ a.e. $\Rightarrow$ 对任意 $\delta>0$，去掉一个测度小于 $\delta$ 的集合后，$f_n$ 在剩下的集合上一致收敛于 $f$
- ( ) $f_n\to f$ a.e. $\Rightarrow$ 去掉某个零测集后，$f_n$ 在剩下的集合上一致收敛于 $f$

### 解析
“去掉测度小于 $\delta$ 的集合后一致收敛”是 Egorov 定理；由它推出“a.e. 收敛 $\Rightarrow$ 依测度收敛”（Lebesgue 定理）：在 $E_\delta$ 上一致收敛，所以 $n$ 充分大时 $\{|f_n-f|\ge\sigma\}\subseteq E\setminus E_\delta$，测度小于 $\delta$。“依测度收敛 $\Rightarrow$ 存在子列 a.e. 收敛”是 Riesz 定理。“依测度收敛 $\Rightarrow$ a.e. 收敛”的反例是“来回扫描的小方块”：依测度收敛于 $0$ 而处处不收敛。“去掉某个零测集后一致收敛”的反例是 $[0,1]$ 上的 $x^n$：去掉任何零测集后上确界仍为 $1$。

## [choice] 难度3
下列定义在 $\R$ 上的函数列都几乎处处收敛于 $0$。其中哪一个**不**近一致收敛于 $0$，从而说明 Egorov 定理中的条件 $m(E)<\infty$ 不能去掉？

- ( ) $f_n=\chi_{[0,1/n]}$
- (x) $f_n=\chi_{[n,n+1]}$
- ( ) $f_n(x)=x^n\chi_{[0,1]}(x)$
- ( ) $f_n=\dfrac1n\chi_{[0,n]}$

### 解析
$\chi_{[n,n+1]}$：任取测度小于 $1$ 的集合 $A$，$[n,n+1]\setminus A$ 非空，所以在 $\R\setminus A$ 上 $\sup|f_n|=1$ 对所有 $n$ 成立，不近一致收敛。其余三个都近一致收敛：$\chi_{[0,1/n]}$ 去掉 $[0,\delta)$ 后，当 $n>1/\delta$ 时恒为 $0$；$x^n\chi_{[0,1]}$ 去掉 $(1-\delta,1]$ 后上确界为 $(1-\delta)^n\to0$；$\frac1n\chi_{[0,n]}$ 在整个 $\R$ 上一致收敛（上确界 $\frac1n$）。“质量跑到无穷远”是无穷测度空间特有的现象。

## [tf] 难度3
设 $f$ 是 $[0,1]$ 上的可测函数。由 Lusin 定理可知：存在闭集 $F\subseteq[0,1]$，$m(F)>\dfrac12$，使得 $f$ 作为 $[0,1]$ 上的函数在 $F$ 的每一点处都连续。

= 错

### 解析
Lusin 定理的结论是限制函数 $f|_F$ 连续，而不是 $f$ 在 $F$ 的点处连续。反例：Dirichlet 函数在 $[0,1]$ 的每一点都不连续，所以不存在题中所说的 $F$（连非空的都没有）；但它限制在“挖掉有理数的小邻域后剩下的闭集”上恒为 $0$，是连续的。

## [open] 难度4
设 $\{f_n\}$ 是可测集 $E$ 上的一列实值可测函数。证明：集合

$$A=\left\{x\in E:\lim_{n\to\infty}f_n(x)\text{ 存在且有限}\right\}$$

是可测集。

### 解析
由 Cauchy 收敛准则，$x\in A$ 当且仅当：对每个正整数 $k$，存在 $N$，使得对一切 $m,n\ge N$ 都有 $|f_m(x)-f_n(x)|<\dfrac1k$。把“对每个”翻译成交、“存在”翻译成并：

$$A=\bigcap_{k=1}^\infty\ \bigcup_{N=1}^\infty\ \bigcap_{m,n\ge N}\left\{x\in E:|f_m(x)-f_n(x)|<\frac1k\right\}.$$

$f_m-f_n$ 是可测函数，$|f_m-f_n|$ 也可测，所以花括号里的集合可测。$A$ 由它们经过可数交、可数并得到，而可测集全体是 $\sigma$-代数，故 $A$ 可测。

另一种写法：$g=\limsup f_n$、$h=\liminf f_n$ 都是（广义实值）可测函数，$A=\{g=h\}\cap\{|g|<\infty\}$。但要小心 $g-h$ 在 $\pm\infty$ 处可能没有定义，所以用 Cauchy 准则的写法更干净。

## [open] 难度5
（Riesz 定理）设 $f_n$、$f$ 是可测集 $E$ 上 a.e. 有限的可测函数，$f_n$ 依测度收敛于 $f$。证明：存在子列 $\{f_{n_k}\}$ 在 $E$ 上几乎处处收敛于 $f$。

### 解析
**选子列。** 依测度收敛意味着对每个 $k$，$m\left\{|f_n-f|\ge\frac1k\right\}\to0$（$n\to\infty$）。于是可以归纳地取 $n_1<n_2<\cdots$，使

$$m(A_k)<\frac1{2^k},\qquad A_k=\left\{x\in E:|f_{n_k}(x)-f(x)|\ge\frac1k\right\}.$$

**坏点集是零测集。** 令 $B=\bigcap_{K=1}^\infty\bigcup_{k\ge K}A_k$，即属于无穷多个 $A_k$ 的点的全体。对每个 $K$，

$$m(B)\le m\left(\bigcup_{k\ge K}A_k\right)\le\sum_{k\ge K}\frac1{2^k}=\frac1{2^{K-1}}.$$

令 $K\to\infty$ 得 $m(B)=0$。

**在 $B$ 之外收敛。** 若 $x\in E\setminus B$，则 $x$ 只属于有限多个 $A_k$，即存在 $K$ 使得对一切 $k\ge K$ 都有 $|f_{n_k}(x)-f(x)|<\dfrac1k$。于是 $f_{n_k}(x)\to f(x)$。

所以 $f_{n_k}\to f$ 在 $E\setminus B$ 上处处成立，即 a.e. 于 $E$。证明的关键是让坏集合的测度**可和**（$\sum2^{-k}<\infty$），这个手法就是概率论中的 Borel–Cantelli 引理。注意这里没有用到 $m(E)<\infty$。
