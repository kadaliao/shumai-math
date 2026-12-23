---
id: u-ana-riemann
summary: 用分割、Riemann 和与 Darboux 上下和严格定义定积分，掌握可积的判别条件与积分中值定理。
---

# 直觉

高中把定积分理解为“曲边梯形的面积”，算法是找原函数。但两个更基本的问题还没有回答：面积本身是怎么定义的？是不是每个函数都有“曲线下的面积”？

Riemann 的想法是：把区间切成许多小段，每一小段上用一个矩形代替曲边梯形，把矩形面积加起来；如果切得越来越细时，这些和总是趋于同一个数，**而且与怎么切、每段上取哪一点的高度都无关**，这个数就是定积分。

Darboux 给了一个更容易操作的看法：每一小段上分别取函数的上确界和下确界作高，得到一个“外接”的阶梯图形和一个“内接”的阶梯图形。下图是 $y=x^2$ 在 $[0,1]$ 上五等分时的情形：真正的面积被夹在上下两个阶梯之间。

```plot
y = x^2
y = (floor(5x)/5)^2
y = ((floor(5x)+1)/5)^2
x: 0, 0.999
y: 0, 1.1
```

函数可积，就是上下阶梯的面积之差可以任意小。对 Dirichlet 函数，任何小段上的上确界都是 $1$、下确界都是 $0$，上下阶梯永远相差 $1$，所以它没有 Riemann 意义下的积分。

# 讲解

## 定积分的定义

设 $f$ 定义在 $[a,b]$ 上。

- **分割** $P$：$a=x_0<x_1<\cdots<x_n=b$，记 $\Delta x_i=x_i-x_{i-1}$，**模** $\|P\|=\max\limits_i\Delta x_i$。
- 在每个 $[x_{i-1},x_i]$ 上任取**介点** $\xi_i$，作 **Riemann 和** $\sum\limits_{i=1}^nf(\xi_i)\Delta x_i$。

若存在实数 $I$，对任意 $\varepsilon>0$ 存在 $\delta>0$，使得对**任意**满足 $\|P\|<\delta$ 的分割和**任意**介点取法都有

$$\left|\sum_{i=1}^nf(\xi_i)\Delta x_i-I\right|<\varepsilon,$$

称 $f$ 在 $[a,b]$ 上 **Riemann 可积**，$I$ 称为定积分，记作 $\int_a^bf(x)\,\dd x$。

> **必要条件** 可积函数必有界。

若 $f$ 在某小段上无界，可以通过选取介点让 Riemann 和任意大。逆命题不成立（Dirichlet 函数）。

## Darboux 上和与下和

设 $f$ 有界。对分割 $P$，令

$$M_i=\sup_{[x_{i-1},x_i]}f,\quad m_i=\inf_{[x_{i-1},x_i]}f,\quad\omega_i=M_i-m_i,$$

$$S(P)=\sum_{i=1}^nM_i\Delta x_i,\qquad s(P)=\sum_{i=1}^nm_i\Delta x_i.$$

$\omega_i$ 称为 $f$ 在第 $i$ 个小区间上的**振幅**。基本性质：

1. 同一分割下，任何 Riemann 和都介于 $s(P)$ 与 $S(P)$ 之间；
2. 分割加细（添加分点）时，上和不增，下和不减；
3. 任意两个分割 $P_1,P_2$ 都有 $s(P_1)\le S(P_2)$（比较它们的公共加细）。

于是可以定义**上积分** $\overline I=\inf\limits_PS(P)$ 与**下积分** $\underline I=\sup\limits_Ps(P)$，恒有 $\underline I\le\overline I$。Darboux 定理进一步指出 $\lim\limits_{\|P\|\to0}S(P)=\overline I$，$\lim\limits_{\|P\|\to0}s(P)=\underline I$。

## 可积准则

> **定理** 设 $f$ 在 $[a,b]$ 上有界，下列条件等价：
> 1. $f$ 在 $[a,b]$ 上可积；
> 2. $\overline I=\underline I$；
> 3. 对任意 $\varepsilon>0$，存在分割 $P$ 使 $S(P)-s(P)=\sum\limits_{i=1}^n\omega_i\Delta x_i<\varepsilon$。

第 3 条最实用：只需要找到**一个**分割，让“振幅乘以区间长度”的总和很小。实现它有两种途径：让每个 $\omega_i$ 都小；或者允许某些 $\omega_i$ 不小，但这些小区间的总长度很小。

## 三类可积函数

> **定理** 下列函数在 $[a,b]$ 上可积：
> 1. 连续函数；
> 2. 只有有限个间断点的有界函数；
> 3. 单调函数。

**证明思路**

- 连续函数：由 Cantor 定理 $f$ 一致连续，对 $\varepsilon>0$ 有 $\delta>0$，当 $\|P\|<\delta$ 时每个 $\omega_i<\dfrac\varepsilon{b-a}$，于是 $\sum\omega_i\Delta x_i<\varepsilon$。
- 有限个间断点：用总长度很小的小区间把间断点包起来（这部分振幅不超过 $2\sup|f|$，但长度小），其余部分上 $f$ 连续。
- 单调函数（设递增）：$\omega_i=f(x_i)-f(x_{i-1})$，所以 $\sum\omega_i\Delta x_i\le\|P\|\sum\bigl(f(x_i)-f(x_{i-1})\bigr)=\|P\|\bigl(f(b)-f(a)\bigr)$，取 $\|P\|$ 足够小即可。注意单调函数可以有无穷多个间断点。

完整的刻画是 **Lebesgue 定理**：有界函数 Riemann 可积，当且仅当它的间断点集是“零测集”（能被总长度任意小的可数个区间覆盖）。有限集、可数集都是零测集。因此 Riemann 函数（间断点是全体有理数）可积，而 Dirichlet 函数（处处间断）不可积。

## 定积分的性质

设 $f,g$ 在 $[a,b]$ 上可积。

- **线性**：$\int_a^b(\alpha f+\beta g)=\alpha\int_a^bf+\beta\int_a^bg$。
- **区间可加性**：$\int_a^bf=\int_a^cf+\int_c^bf$。
- **保序性**：若 $f\le g$，则 $\int_a^bf\le\int_a^bg$。
- **绝对值**：$|f|$ 可积，且 $\left|\int_a^bf\right|\le\int_a^b|f|$。逆命题不成立：$|f|$ 可积不能推出 $f$ 可积。
- **乘积**：$fg$ 可积。
- 改变 $f$ 在有限个点上的值，不影响可积性和积分值。

## 积分中值定理

> **积分第一中值定理** 设 $f$ 在 $[a,b]$ 上连续，$g$ 在 $[a,b]$ 上可积且不变号。则存在 $\xi\in[a,b]$ 使
> $$\int_a^bf(x)g(x)\,\dd x=f(\xi)\int_a^bg(x)\,\dd x.$$
> 特别地（$g\equiv1$），$\int_a^bf(x)\,\dd x=f(\xi)(b-a)$。

**证明** 设 $g\ge0$，$m,M$ 是 $f$ 的最小值与最大值。由 $mg\le fg\le Mg$ 积分得 $m\int g\le\int fg\le M\int g$。若 $\int g=0$ 则 $\int fg=0$，任取 $\xi$ 即可；否则 $\dfrac{\int fg}{\int g}\in[m,M]$，由介值定理存在 $\xi$ 使 $f(\xi)$ 等于它。

$\dfrac1{b-a}\int_a^bf$ 称为 $f$ 在 $[a,b]$ 上的**平均值**，定理说连续函数一定在某点取到自己的平均值。$f$ 的连续性与 $g$ 不变号这两个条件都不能去掉。

> **积分第二中值定理** 设 $f$ 在 $[a,b]$ 上可积，$g$ 在 $[a,b]$ 上单调。则存在 $\xi\in[a,b]$ 使
> $$\int_a^bf(x)g(x)\,\dd x=g(a)\int_a^\xi f(x)\,\dd x+g(b)\int_\xi^bf(x)\,\dd x.$$

它是研究条件收敛的反常积分时的主要工具。

# 例题

## 例 1：按定义计算定积分

按定义计算 $\int_0^1x^2\,\dd x$。

### 解

$f(x)=x^2$ 在 $[0,1]$ 上连续，所以可积。**既然已经知道可积**，极限值与分割、介点的取法无关，可以选最方便的一种：把 $[0,1]$ 作 $n$ 等分，$\Delta x_i=\dfrac1n$，取右端点 $\xi_i=\dfrac in$。

$$\sum_{i=1}^n\left(\frac in\right)^2\cdot\frac1n=\frac1{n^3}\sum_{i=1}^ni^2=\frac{n(n+1)(2n+1)}{6n^3}=\frac16\left(1+\frac1n\right)\left(2+\frac1n\right).$$

令 $n\to\infty$（此时 $\|P\|=\frac1n\to0$）得 $\int_0^1x^2\,\dd x=\dfrac13$。

逻辑顺序很重要：如果没有先确认可积，只算一种特殊分割的极限并不能说明积分存在。

## 例 2：Dirichlet 函数与 Riemann 函数

证明：在 $[0,1]$ 上，Dirichlet 函数 $D(x)$ 不可积；Riemann 函数 $R(x)$（$x=\frac pq$ 既约时 $R=\frac1q$，$x$ 无理时 $R=0$，并规定 $R(0)=1$）可积且 $\int_0^1R(x)\,\dd x=0$。

### 解

**Dirichlet 函数。** 任何小区间内都既有有理数又有无理数，所以对任意分割 $M_i=1$，$m_i=0$，$S(P)=1$，$s(P)=0$。于是 $\overline I=1\ne0=\underline I$，不可积。

**Riemann 函数。** 任何小区间内都有无理数，所以 $m_i=0$，$s(P)=0$。只需证明上和可以任意小。

任给 $\varepsilon>0$。$[0,1]$ 中满足 $R(x)\ge\dfrac\varepsilon2$ 的点必是分母 $q\le\dfrac2\varepsilon$ 的既约分数，只有有限个，设为 $k$ 个。取一个分割，使包含这 $k$ 个点的小区间（至多 $2k$ 个）总长度小于 $\dfrac\varepsilon2$。

- 在这些小区间上：$M_i\le1$，对上和的贡献小于 $1\cdot\dfrac\varepsilon2$；
- 在其余小区间上：$M_i<\dfrac\varepsilon2$，总长度不超过 $1$，贡献小于 $\dfrac\varepsilon2$。

所以 $S(P)-s(P)=S(P)<\varepsilon$，由可积准则 $R$ 可积；又 $\underline I=0$，故积分值为 $0$。

这个例子说明：有无穷多个（甚至稠密的）间断点的函数也可能可积。

## 例 3：把和式的极限化成定积分

求 $\lim\limits_{n\to\infty}\sum\limits_{k=1}^n\dfrac{n}{n^2+k^2}$。

### 解

**凑出 $\dfrac1n$ 和 $\dfrac kn$。**

$$\sum_{k=1}^n\frac{n}{n^2+k^2}=\sum_{k=1}^n\frac{1}{1+\left(\frac kn\right)^2}\cdot\frac1n.$$

这正是 $f(x)=\dfrac1{1+x^2}$ 在 $[0,1]$ 上 $n$ 等分、取右端点的 Riemann 和。$f$ 连续故可积，所以

$$\lim_{n\to\infty}\sum_{k=1}^n\frac{n}{n^2+k^2}=\int_0^1\frac{\dd x}{1+x^2}=\arctan x\Big|_0^1=\frac\pi4.$$

# 易错点

- 认为有界函数都可积。Dirichlet 函数有界但不可积；有界只是必要条件。
- 认为可积函数只能有有限个间断点。单调函数、Riemann 函数都可以有无穷多个间断点。
- 由 $|f|$ 可积推出 $f$ 可积。在有理点取 $1$、无理点取 $-1$ 的函数，绝对值恒为 $1$，自身却不可积。
- 对不连续的 $f$ 使用积分中值定理，或者忽略 $g$ 不变号的条件。
- 把中值点当成常数。例如写出 $\int_0^1\frac{x^n}{1+x}\dd x=\frac{\xi_n^n}{1+\xi_n}$ 后，以“$0<\xi_n<1$，所以 $\xi_n^n\to0$”为理由求极限，推理不成立：$\xi_n$ 随 $n$ 变化，可能趋于 $1$，这时单凭 $0<\xi_n<1$ 推不出 $\xi_n^n\to0$（例如 $\left(1-\frac1n\right)^n\to\frac1e$）。

# 题库

## [fill] 难度1
设 $f(x)=x$，$P$ 是把 $[0,1]$ 四等分的分割。则 Darboux 上和与下和之差 $S(P)-s(P)=$ ____

= 1/4

### 解析
$f$ 递增，在第 $i$ 个小区间 $\left[\frac{i-1}4,\frac i4\right]$ 上 $M_i=\frac i4$，$m_i=\frac{i-1}4$，振幅 $\omega_i=\frac14$。所以 $S(P)-s(P)=\sum\limits_{i=1}^4\omega_i\Delta x_i=4\times\frac14\times\frac14=\frac14$。（具体地 $S(P)=\frac58$，$s(P)=\frac38$，真值 $\frac12$ 夹在中间。）

## [tf] 难度2
$[a,b]$ 上的单调函数一定 Riemann 可积，即使它有无穷多个间断点。

= 对

### 解析
设 $f$ 递增，则 $\omega_i=f(x_i)-f(x_{i-1})$，$\sum\omega_i\Delta x_i\le\|P\|\sum\bigl(f(x_i)-f(x_{i-1})\bigr)=\|P\|\,(f(b)-f(a))$，可以任意小。证明完全不涉及间断点的个数。例如 $f(x)=\frac1n$（$\frac1{n+1}<x\le\frac1n$），$f(0)=0$ 在 $[0,1]$ 上递增，在每个 $\frac1n$（$n\ge2$）处间断，仍然可积。

## [fill] 难度2
$\lim\limits_{n\to\infty}\dfrac1n\sum\limits_{k=1}^n\sqrt{\dfrac kn}=$ ____

= 2/3

### 解析
这是 $f(x)=\sqrt x$ 在 $[0,1]$ 上 $n$ 等分、取右端点的 Riemann 和。$\sqrt x$ 连续故可积，极限等于 $\int_0^1\sqrt x\,\dd x=\dfrac23x^{3/2}\Big|_0^1=\dfrac23$。

## [multi] 难度3
下列函数中，在 $[0,1]$ 上 Riemann 可积的有

- (x) $f(x)=\sin\dfrac1x$（$x\ne0$），$f(0)=0$
- (x) Riemann 函数
- ( ) Dirichlet 函数
- ( ) $f(x)=\dfrac1x$（$x\ne0$），$f(0)=0$

### 解析
$\sin\frac1x$（$f(0)=0$）有界，且只在 $x=0$ 一点间断，属于“有限个间断点的有界函数”，可积。Riemann 函数的间断点是有理点（可数集，零测），上和可以任意小，可积。Dirichlet 函数的上积分为 $1$、下积分为 $0$，不可积。$\frac1x$ 在 $[0,1]$ 上无界，不满足可积的必要条件。

## [choice] 难度3
设 $f$ 在 $[a,b]$ 上 Riemann 可积。下列结论中**不一定成立**的是

- (x) 存在 $\xi\in[a,b]$ 使 $\int_a^bf(x)\,\dd x=f(\xi)(b-a)$
- ( ) $f$ 在 $[a,b]$ 上有界
- ( ) $|f|$ 在 $[a,b]$ 上可积
- ( ) $f^2$ 在 $[a,b]$ 上可积

### 解析
积分中值定理需要 $f$ **连续**。反例：$[0,1]$ 上 $f(x)=0$（$x<\frac12$），$f(x)=1$（$x\ge\frac12$），可积且 $\int_0^1f=\frac12$，但 $f$ 只取 $0$ 和 $1$，没有 $\xi$ 使 $f(\xi)=\frac12$。其余三项对所有可积函数都成立：有界是必要条件；$|f|$ 的振幅不超过 $f$ 的振幅；$f^2=f\cdot f$ 是可积函数的乘积。

## [tf] 难度3
若 $|f|$ 在 $[a,b]$ 上 Riemann 可积，则 $f$ 在 $[a,b]$ 上 Riemann 可积。

= 错

### 解析
反例：$f(x)=1$（$x$ 为有理数），$f(x)=-1$（$x$ 为无理数）。$|f|\equiv1$ 可积；而 $f=2D(x)-1$，其中 $D$ 是 Dirichlet 函数，若 $f$ 可积则 $D=\frac{f+1}2$ 也可积，矛盾。正确的方向是“$f$ 可积 $\Rightarrow|f|$ 可积”。

## [choice] 难度3
$\lim\limits_{n\to\infty}\int_0^1\dfrac{x^n}{1+x}\,\dd x$ 等于

- (x) $0$
- ( ) $\dfrac12$
- ( ) $\ln2$
- ( ) $1$

### 解析
在 $[0,1]$ 上 $0\le\dfrac{x^n}{1+x}\le x^n$，由保序性

$$0\le\int_0^1\frac{x^n}{1+x}\,\dd x\le\int_0^1x^n\,\dd x=\frac1{n+1}\to0,$$

由夹逼定理极限为 $0$。选 $\frac12$ 是只看了被积函数在 $x=1$ 处的值 $\frac1{1+1}$；但一个点的值对积分没有贡献。也可用第一中值定理，取 $g(x)=x^n\ge0$：积分等于 $\frac1{1+\xi_n}\cdot\frac1{n+1}$，其中 $\frac1{1+\xi_n}\le1$。

## [open] 难度4
设 $f$ 在 $[a,b]$ 上连续，$f(x)\ge0$，且 $\int_a^bf(x)\,\dd x=0$。证明 $f\equiv0$。并举例说明“连续”这个条件不能去掉。

### 解析
**反证。** 设存在 $x_0\in[a,b]$ 使 $f(x_0)>0$。由连续性（保号性），存在包含 $x_0$ 的闭区间 $[c,d]\subseteq[a,b]$（$c<d$），使得在 $[c,d]$ 上 $f(x)\ge\dfrac{f(x_0)}2$。（若 $x_0$ 是端点，取单侧的小区间。）

**估计积分。** 由区间可加性和 $f\ge0$，

$$\int_a^bf=\int_a^cf+\int_c^df+\int_d^bf\ge0+\frac{f(x_0)}2(d-c)+0>0,$$

与 $\int_a^bf=0$ 矛盾。所以 $f\equiv0$。

**反例。** 取 $[0,1]$ 上的函数 $f(x)=0$（$x\ne\frac12$），$f\left(\frac12\right)=1$。它非负、可积（只有一个间断点），改变一点的值不影响积分，故 $\int_0^1f=0$，但 $f$ 不恒为零。Riemann 函数是更极端的例子：它在所有有理点处为正，积分仍是 $0$。

## [open] 难度5
设 $f$ 在 $[a,b]$ 上连续，$M=\max\limits_{[a,b]}|f|$。证明

$$\lim_{n\to\infty}\left(\int_a^b|f(x)|^n\,\dd x\right)^{1/n}=M.$$

### 解析
若 $M=0$，则 $f\equiv0$，结论显然。设 $M>0$，记 $I_n=\left(\int_a^b|f|^n\right)^{1/n}$。

**上界。** 由 $|f|\le M$，$\int_a^b|f|^n\le M^n(b-a)$，所以

$$I_n\le M(b-a)^{1/n}\to M\quad(n\to\infty).$$

**下界。** 任给 $\varepsilon\in(0,M)$。$|f|$ 连续，在某点 $x_0$ 取到最大值 $M$；由连续性，存在长度为 $\delta>0$ 的闭区间 $J\subseteq[a,b]$，在 $J$ 上 $|f(x)|\ge M-\varepsilon$。于是

$$\int_a^b|f|^n\ge\int_J|f|^n\ge(M-\varepsilon)^n\delta,\qquad I_n\ge(M-\varepsilon)\,\delta^{1/n}\to M-\varepsilon.$$

**合并。** 由于 $(b-a)^{1/n}\to1$、$\delta^{1/n}\to1$，存在 $N$，当 $n>N$ 时

$$M-2\varepsilon<I_n<M+\varepsilon.$$

$\varepsilon$ 是任意的，所以 $\lim\limits_{n\to\infty}I_n=M$。

这个结论的含义是：$n$ 很大时，$|f|^n$ 的积分几乎完全由 $|f|$ 最大的那一小块区域贡献。
