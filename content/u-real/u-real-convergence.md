---
id: u-real-convergence
summary: 单调收敛定理、Fatou 引理与控制收敛定理：极限号与 Lebesgue 积分号何时可以交换。
---

# 直觉

“先取极限再积分”和“先积分再取极限”是不是一回事？数学分析里的答案很苛刻：在有界区间上需要一致收敛。而且 Riemann 积分还有更尴尬的地方：把 $[0,1]$ 中的有理数排成 $r_1,r_2,\dots$，令 $f_n$ 为 $\{r_1,\dots,r_n\}$ 的特征函数，每个 $f_n$ 都 Riemann 可积（积分为 $0$），它们单调递增地收敛到 Dirichlet 函数，极限函数却连积分都没有了。

即使极限函数可积，交换也可能出错。看 $f_n(x)=n^2xe^{-nx}$：

```plot
y = x*exp(-x)
y = 9*x*exp(-3*x)
y = 64*x*exp(-8*x)
x: 0, 4
y: 0, 3.2
```

每条曲线下的面积都是 $\int_0^{+\infty}n^2xe^{-nx}\,\dd x=1$，但对每个固定的 $x$ 都有 $f_n(x)\to0$。面积为 $1$ 的“鼓包”越来越高、越来越窄，最后从 $x=0$ 处“漏掉”了：$\lim\int f_n=1\ne0=\int\lim f_n$。

质量逃逸的方式无非三种：向上逃（鼓包变尖）、向远处逃（鼓包平移到无穷远）、摊薄（鼓包越来越宽越来越矮）。Lebesgue 积分的三大收敛定理说的是：只要用**单调性**或者一个**可积的控制函数**把质量关住，逐点收敛（甚至只是几乎处处收敛）就足以交换极限与积分；什么条件都没有时，质量只会丢、不会凭空多出来（Fatou 引理）。

# 讲解

下面 $E$ 是可测集，函数都在 $E$ 上可测，积分均指 Lebesgue 积分。

## 单调收敛定理

> **定理（Levi 单调收敛定理，MCT）** 设 $0\le f_1\le f_2\le\cdots$ 是 $E$ 上的非负可测函数列，$f=\lim_nf_n$。则
> $$\lim_{n\to\infty}\int_Ef_n\,\dd m=\int_Ef\,\dd m,$$
> 两边可以同为 $+\infty$。

**证明思路** $\int f_n$ 单调递增，极限 $\alpha\le\int f$ 是显然的。反过来，任取简单函数 $0\le\varphi\le f$ 和 $0<c<1$，令 $E_n=\{f_n\ge c\varphi\}$。因为 $f_n\uparrow f$，所以 $E_n$ 递增且并集为 $E$。于是

$$\int_Ef_n\ge\int_{E_n}f_n\ge c\int_{E_n}\varphi\ \longrightarrow\ c\int_E\varphi\quad(n\to\infty),$$

最后一步是测度的下连续性。所以 $\alpha\ge c\int_E\varphi$；令 $c\to1$，再对 $\varphi$ 取上确界，得 $\alpha\ge\int_Ef$。

两个直接推论：

- **非负项级数逐项积分**：$f_n\ge0$ 可测，则 $\displaystyle\int_E\sum_{n=1}^\infty f_n\,\dd m=\sum_{n=1}^\infty\int_Ef_n\,\dd m$。
- **积分对区域的可数可加性**：$E=\bigcup_kE_k$ 不交，$f\ge0$，则 $\int_Ef=\sum_k\int_{E_k}f$（对 $f\chi_{E_k}$ 用上一条）。

“非负”与“递增”都不能丢。对**递减**列，结论可以失败：$f_n=\chi_{[n,+\infty)}$ 递减到 $0$，而 $\int f_n=+\infty$。（若再假设 $f_1$ 可积，则递减列的结论成立，这已是控制收敛定理的特例。）

## Fatou 引理

> **定理（Fatou 引理）** 设 $\{f_n\}$ 是 $E$ 上的**非负**可测函数列，则
> $$\int_E\liminf_{n\to\infty}f_n\,\dd m\le\liminf_{n\to\infty}\int_Ef_n\,\dd m.$$

**证明** 令 $g_n=\inf_{k\ge n}f_k$，则 $0\le g_n\uparrow\liminf f_n$，且 $g_n\le f_n$。由 MCT，$\int\liminf f_n=\lim\int g_n\le\liminf\int f_n$。

Fatou 引理不要求收敛，也不要求可积，只要求非负。它说的是“极限函数的积分不会超过积分的下极限”：质量可以在取极限的过程中丢失（严格不等号），但不会凭空增加。常见用法：若 $f_n\ge0$，$f_n\to f$ a.e.，且 $\int f_n\le M$，则 $\int f\le M$，特别地 $f$ 可积。非负性去不掉：$f_n=-\chi_{[n,n+1]}$ 逐点趋于 $0$，但 $\int f_n=-1$，不等式 $0\le-1$ 不成立。

## 控制收敛定理

> **定理（Lebesgue 控制收敛定理，DCT）** 设 $f_n\to f$ a.e. 于 $E$，并且存在 $g\in L(E)$ 使得
> $$|f_n(x)|\le g(x)\quad\text{a.e. 于 }E,\ n=1,2,\dots$$
> 则 $f\in L(E)$，并且
> $$\lim_{n\to\infty}\int_E|f_n-f|\,\dd m=0,\qquad\text{特别地}\quad\lim_{n\to\infty}\int_Ef_n\,\dd m=\int_Ef\,\dd m.$$

**证明** 由 $|f|\le g$ a.e. 知 $f$ 可积。函数 $2g-|f_n-f|\ge0$ 且 a.e. 收敛于 $2g$，对它用 Fatou 引理：

$$\int_E2g\le\liminf_{n}\int_E\bigl(2g-|f_n-f|\bigr)=\int_E2g-\limsup_n\int_E|f_n-f|.$$

$\int_E2g$ 有限，消去后得 $\limsup_n\int_E|f_n-f|\le0$。

控制函数 $g$ 必须**与 $n$ 无关且可积**。把“a.e. 收敛”换成“依测度收敛”，定理仍然成立。

## 常用推论

- **有界收敛定理**：$m(E)<\infty$，$|f_n|\le M$，$f_n\to f$ a.e.，则 $\int_Ef_n\to\int_Ef$（控制函数取常数 $M$）。$m(E)=\infty$ 时常数不可积，结论可以失败。
- **一般级数逐项积分**：若 $\sum_n\int_E|f_n|<\infty$，则 $\sum_nf_n$ a.e. 绝对收敛，和函数可积，且 $\int_E\sum_nf_n=\sum_n\int_Ef_n$。
- **积分号下求导**：设对每个 $t\in(a,b)$，$f(\cdot,t)\in L(E)$；对 a.e. 的 $x$，$f(x,t)$ 关于 $t$ 在 $(a,b)$ 上可导，且存在 $g\in L(E)$ 使 $\left|\dfrac{\partial f}{\partial t}(x,t)\right|\le g(x)$。则 $F(t)=\int_Ef(x,t)\,\dd x$ 可导，且 $F'(t)=\int_E\dfrac{\partial f}{\partial t}(x,t)\,\dd x$。（对差商用中值定理得到控制函数 $g$，再用 DCT。）

## 三个定理的关系

| 定理 | 关住质量的条件 | 结论 |
| --- | --- | --- |
| 单调收敛 | 非负、递增 | $\lim\int f_n=\int\lim f_n$（可为 $+\infty$） |
| Fatou | 只要非负 | $\int\liminf f_n\le\liminf\int f_n$ |
| 控制收敛 | $\lvert f_n\rvert\le g$，$g$ 可积 | $\int\lvert f_n-f\rvert\to0$ |

逻辑顺序是 MCT $\Rightarrow$ Fatou $\Rightarrow$ DCT：后一个都是用前一个证明的。与 Riemann 积分下的“一致收敛才能交换”相比，这里只需要逐点（a.e.）收敛加一个关住质量的条件，这是 Lebesgue 积分在分析中取代 Riemann 积分的主要原因。

# 例题

## 例 1：三种逃逸方式

考察 $\R$ 上的三列函数：$f_n=n\chi_{(0,1/n)}$，$g_n=\chi_{[n,n+1]}$，$h_n=\dfrac1n\chi_{[0,n]}$。验证它们都逐点收敛于 $0$ 而积分恒为 $1$，并说明控制收敛定理为何不适用。

### 解

**逐点极限与积分。** 对固定的 $x$：当 $n>1/x$（$x>0$）时 $f_n(x)=0$，$x\le0$ 时 $f_n(x)$ 恒为 $0$；当 $n>x$ 时 $g_n(x)=0$；$0\le h_n(x)\le\frac1n$。所以三者都逐点趋于 $0$（$h_n$ 甚至一致收敛）。积分都是“高 $\times$ 宽”：$n\cdot\frac1n=1$，$1\cdot1=1$，$\frac1n\cdot n=1$。因此 $\lim\int=1\ne0=\int\lim$。

| 函数列 | 质量的去向 | Fatou 引理 |
| --- | --- | --- |
| $n\chi_{(0,1/n)}$ | 向上逃：挤到 $x=0$ 处 | $0<1$ |
| $\chi_{[n,n+1]}$ | 向远处逃：平移到无穷远 | $0<1$ |
| $\frac1n\chi_{[0,n]}$ | 摊薄：越来越宽越来越矮 | $0<1$ |

**为什么没有控制函数。** 控制函数至少要盖住上包络 $\sup_n$。对 $f_n$：当 $0<x<1$ 时 $f_n(x)=n$ 当且仅当 $n<\frac1x$，所以 $\sup_nf_n(x)$ 是小于 $\frac1x$ 的最大整数，不小于 $\frac1x-1$，而 $\int_0^1\left(\frac1x-1\right)\dd x=+\infty$。对 $g_n$：$\sup_ng_n=\chi_{[1,+\infty)}$，积分为 $+\infty$。对 $h_n$：当 $k-1<x\le k$ 时 $\sup_nh_n(x)=\frac1k$（在 $n=k$ 处取到），积分是 $\sum_k\frac1k=+\infty$。三种情形的上包络都不可积，所以不存在可积的控制函数。

第三个例子还说明：在无穷测度的集合上，**一致收敛也不足以**交换极限与积分。

## 例 2：用控制收敛定理求极限

求 $\displaystyle\lim_{n\to\infty}\int_0^n\left(1-\frac xn\right)^ne^{x/2}\,\dd x$。

### 解

**第一步：统一积分区域。** 令 $f_n(x)=\left(1-\dfrac xn\right)^ne^{x/2}\chi_{[0,n]}(x)$，$x\in[0,+\infty)$，所求即 $\lim_n\int_{[0,+\infty)}f_n$。

**第二步：逐点极限。** 对固定的 $x\ge0$，当 $n>x$ 时 $f_n(x)=\left(1-\dfrac xn\right)^ne^{x/2}\to e^{-x}e^{x/2}=e^{-x/2}$。

**第三步：找控制函数。** 由 $1-t\le e^{-t}$，当 $0\le x\le n$ 时 $0\le\left(1-\dfrac xn\right)^n\le e^{-x}$，所以

$$0\le f_n(x)\le e^{-x}e^{x/2}=e^{-x/2}=:g(x),$$

而 $\int_0^{+\infty}e^{-x/2}\,\dd x=2<\infty$，$g$ 可积且与 $n$ 无关。

**第四步：交换。** 由控制收敛定理，

$$\lim_{n\to\infty}\int_0^n\left(1-\frac xn\right)^ne^{x/2}\,\dd x=\int_0^{+\infty}e^{-x/2}\,\dd x=2.$$

## 例 3：逐项积分

求 $\displaystyle\int_0^1\frac{\ln x}{1-x}\,\dd x$。

### 解

在 $(0,1)$ 上 $-\ln x>0$，且 $\dfrac{1}{1-x}=\sum_{n=0}^\infty x^n$，所以

$$\frac{-\ln x}{1-x}=\sum_{n=0}^\infty x^n(-\ln x),$$

每一项都是非负可测函数。由单调收敛定理的级数形式，可以逐项积分（不需要一致收敛，事实上这个级数在 $x=1$ 附近并不一致收敛）：

$$\int_0^1\frac{-\ln x}{1-x}\,\dd x=\sum_{n=0}^\infty\int_0^1x^n(-\ln x)\,\dd x.$$

分部积分：$\int_0^1x^n(-\ln x)\,\dd x=\left[-\dfrac{x^{n+1}}{n+1}\ln x\right]_0^1+\dfrac{1}{n+1}\int_0^1x^n\,\dd x=\dfrac{1}{(n+1)^2}$。所以

$$\int_0^1\frac{\ln x}{1-x}\,\dd x=-\sum_{n=0}^\infty\frac{1}{(n+1)^2}=-\frac{\pi^2}{6}.$$

右边有限，这同时证明了被积函数在 $(0,1)$ 上 Lebesgue 可积。

# 易错点

- **控制函数依赖于 $n$。** “$|f_n|\le g_n$ 且每个 $g_n$ 可积”毫无用处（取 $g_n=|f_n|$ 即可）；必须有一个对所有 $n$ 通用的可积函数 $g$。
- **在无穷测度的集合上用“有界”当控制。** 常数在 $\R$ 上不可积；$\chi_{[n,n+1]}$ 一致有界却不能交换。
- **把单调收敛定理用于递减列。** 递减列需要额外假设某个 $f_{n_0}$ 可积。
- **Fatou 引理的不等号方向记反，或忘记非负条件。** 正确方向是 $\int\liminf\le\liminf\int$：极限过程中质量只会丢失。
- **以为 $\sup_n\int|f_n|<\infty$ 就能交换。** 积分有界只能（通过 Fatou）保证极限函数可积，不能保证积分收敛到极限函数的积分。

# 题库

## [tf] 难度1
设 $\{f_n\}$ 是 $E$ 上的非负可测函数列，且 $f_n\to f$ a.e. 于 $E$，则 $\displaystyle\int_Ef\,\dd m\le\liminf_{n\to\infty}\int_Ef_n\,\dd m$。

= 对

### 解析
这正是 Fatou 引理：a.e. 收敛时 $\liminf f_n=f$ a.e.，而在零测集上改动函数值不影响积分。结论不需要 $f_n$ 可积，也不需要右边有限。

## [tf] 难度2
设 $\{f_n\}$ 是 $\R$ 上的非负可测函数列，$f_1\ge f_2\ge\cdots$，且 $f_n$ 逐点收敛于 $f$，则 $\displaystyle\lim_{n\to\infty}\int_{\R}f_n\,\dd m=\int_{\R}f\,\dd m$。

= 错

### 解析
反例：$f_n=\chi_{[n,+\infty)}$ 递减地收敛到 $0$，但 $\int f_n=+\infty$ 对每个 $n$ 成立。单调收敛定理是对**递增**列说的。对递减列，需要补充“某个 $f_{n_0}$ 可积”，这时可用 $f_{n_0}$ 作控制函数。

## [fill] 难度2
$\displaystyle\lim_{n\to\infty}\int_0^1nx^{n-1}\,\dd x=$ ____

= 1

### 解析
直接计算：$\int_0^1nx^{n-1}\,\dd x=\left[x^n\right]_0^1=1$ 对每个 $n$ 成立，所以极限是 $1$。陷阱在于：对每个 $x\in[0,1)$ 都有 $nx^{n-1}\to0$，若擅自交换极限与积分会得到 $0$。这里质量集中到 $x=1$ 附近，没有可积的控制函数，不能交换。

## [choice] 难度3
在 $(0,1)$ 上令 $f_n=n\chi_{(0,1/n)}$（$n=1,2,\dots$）。下列说法正确的是

- ( ) $\displaystyle\lim_{n\to\infty}\int_{(0,1)}f_n\,\dd m=\int_{(0,1)}\lim_{n\to\infty}f_n\,\dd m$
- ( ) $\{f_n\}$ 在 $(0,1)$ 上一致收敛于 $0$
- (x) 不存在 $(0,1)$ 上的可积函数 $g$，使 $|f_n|\le g$ a.e. 对所有 $n$ 成立
- ( ) Fatou 引理的结论对 $\{f_n\}$ 不成立

### 解析
$f_n$ 逐点趋于 $0$，而 $\int f_n=1$，所以极限与积分不能交换。$\sup_{(0,1)}|f_n|=n$ 不趋于 $0$，不一致收敛。假如存在可积的控制函数，控制收敛定理会给出 $\int f_n\to0$，与 $\int f_n=1$ 矛盾，所以可积的控制函数不存在。Fatou 引理对一切非负可测函数列成立，这里是严格不等式 $0<1$，并不矛盾。

## [choice] 难度3
$\displaystyle\lim_{n\to\infty}\int_0^{+\infty}\frac{n\sin(x/n)}{x(1+x^2)}\,\dd x$ 等于

- ( ) $0$
- ( ) $1$
- (x) $\dfrac\pi2$
- ( ) $\pi$

### 解析
对固定的 $x>0$，$\dfrac{n\sin(x/n)}{x}=\dfrac{\sin(x/n)}{x/n}\to1$，所以被积函数逐点趋于 $\dfrac{1}{1+x^2}$。又 $|\sin t|\le|t|$ 给出 $\left|\dfrac{n\sin(x/n)}{x}\right|\le1$，所以被积函数被可积函数 $\dfrac{1}{1+x^2}$ 控制。由控制收敛定理，极限为 $\int_0^{+\infty}\dfrac{\dd x}{1+x^2}=\dfrac\pi2$。选 $0$ 的人把 $\sin(x/n)\to0$ 当成了整个被积函数趋于 $0$，忽略了前面的因子 $n$。

## [fill] 难度3
$\displaystyle\lim_{n\to\infty}\int_0^n\left(1+\frac xn\right)^ne^{-2x}\,\dd x=$ ____

= 1

### 解析
令 $f_n(x)=\left(1+\dfrac xn\right)^ne^{-2x}\chi_{[0,n]}(x)$。对固定的 $x\ge0$，$\left(1+\dfrac xn\right)^n$ 关于 $n$ 递增并趋于 $e^x$，$\chi_{[0,n]}(x)$ 也关于 $n$ 递增，所以 $0\le f_n\uparrow e^xe^{-2x}=e^{-x}$。由单调收敛定理（或以 $e^{-x}$ 为控制函数用控制收敛定理），极限为 $\int_0^{+\infty}e^{-x}\,\dd x=1$。

## [multi] 难度4
设 $f_n$、$f$ 是可测集 $E$ 上的可测函数，$f_n\to f$ a.e. 于 $E$。下列哪些条件能保证 $\displaystyle\lim_{n\to\infty}\int_Ef_n\,\dd m=\int_Ef\,\dd m$？

- (x) $0\le f_1\le f_2\le\cdots$ 在 $E$ 上成立
- (x) $m(E)<\infty$，且 $|f_n|\le5$ 对所有 $n$ 成立
- ( ) $E=\R$，且 $|f_n|\le5$ 对所有 $n$ 成立
- (x) $E=\R$，且 $|f_n(x)|\le\dfrac{1}{1+x^2}$ 对所有 $n$ 和 $x$ 成立
- ( ) $\displaystyle\sup_n\int_E|f_n|\,\dd m<\infty$

### 解析
“非负且递增”是单调收敛定理（等式两边允许同为 $+\infty$）。“$m(E)<\infty$ 且 $|f_n|\le5$”是有界收敛定理：有限测度集上常数 $5$ 可积。“$|f_n(x)|\le\frac{1}{1+x^2}$”：$\frac{1}{1+x^2}$ 在 $\R$ 上可积，用控制收敛定理。“$E=\R$ 且 $|f_n|\le5$”不够，反例是 $\chi_{[n,n+1]}$：一致有界、逐点趋于 $0$，积分恒为 $1$。“$\sup_n\int_E|f_n|<\infty$”也不够，反例是 $(0,1)$ 上的 $n\chi_{(0,1/n)}$：积分恒为 $1$，极限函数积分为 $0$。

## [open] 难度4
设 $\{f_n\}$ 是可测集 $E$ 上的可测函数列，满足 $\displaystyle\sum_{n=1}^\infty\int_E|f_n|\,\dd m<\infty$。证明：级数 $\sum_nf_n(x)$ 在 $E$ 上几乎处处绝对收敛，其和函数可积，并且

$$\int_E\sum_{n=1}^\infty f_n\,\dd m=\sum_{n=1}^\infty\int_Ef_n\,\dd m.$$

### 解析
**第一步：构造控制函数。** 令 $g(x)=\sum_{n=1}^\infty|f_n(x)|\in[0,+\infty]$，它是非负可测函数。由单调收敛定理的级数形式，

$$\int_Eg\,\dd m=\sum_{n=1}^\infty\int_E|f_n|\,\dd m<\infty.$$

所以 $g$ 可积，从而 $g$ 几乎处处有限。在 $g(x)<\infty$ 的点，级数 $\sum_nf_n(x)$ 绝对收敛；记和为 $S(x)$（在零测的例外集上规定 $S=0$）。

**第二步：用控制收敛定理。** 部分和 $S_N=\sum_{n=1}^Nf_n$ 满足 $S_N\to S$ a.e.，且 $|S_N|\le\sum_{n=1}^N|f_n|\le g$。$g$ 是与 $N$ 无关的可积函数，由控制收敛定理，$S$ 可积且

$$\int_ES\,\dd m=\lim_{N\to\infty}\int_ES_N\,\dd m=\lim_{N\to\infty}\sum_{n=1}^N\int_Ef_n\,\dd m=\sum_{n=1}^\infty\int_Ef_n\,\dd m.$$

中间一步是有限和的线性性；最后的级数收敛是因为 $\left|\int_Ef_n\right|\le\int_E|f_n|$ 且后者可和。

这个结论的典型用法：先对 $|f_n|$ 逐项积分检验可和性（MCT 不需要任何条件），再对 $f_n$ 本身逐项积分（DCT）。

## [open] 难度5
设 $f_n,f\in L(E)$，$f_n\to f$ a.e. 于 $E$，并且 $\displaystyle\lim_{n\to\infty}\int_E|f_n|\,\dd m=\int_E|f|\,\dd m$。证明 $\displaystyle\lim_{n\to\infty}\int_E|f_n-f|\,\dd m=0$。并举例说明去掉条件“$\int_E|f_n|\to\int_E|f|$”后结论不成立。

### 解析
**证明。** 这里没有现成的控制函数，改用 Fatou 引理。令

$$h_n=|f_n|+|f|-|f_n-f|.$$

由三角不等式 $|f_n-f|\le|f_n|+|f|$，所以 $h_n\ge0$；又 $f_n\to f$ a.e. 给出 $h_n\to2|f|$ a.e.。由 Fatou 引理，

$$\int_E2|f|\,\dd m\le\liminf_{n\to\infty}\int_Eh_n\,\dd m=\liminf_{n\to\infty}\left(\int_E|f_n|+\int_E|f|-\int_E|f_n-f|\right).$$

由假设，$\int_E|f_n|\to\int_E|f|$，所以右边等于

$$2\int_E|f|\,\dd m-\limsup_{n\to\infty}\int_E|f_n-f|\,\dd m.$$

$\int_E|f|$ 有限，两边消去 $2\int_E|f|$，得 $\limsup_n\int_E|f_n-f|\le0$。积分非负，所以极限存在且为 $0$。

**反例。** $E=(0,1)$，$f_n=n\chi_{(0,1/n)}$，$f=0$。则 $f_n\to f$ 处处成立，但 $\int_E|f_n-f|=1$ 不趋于 $0$。这里 $\int_E|f_n|=1\not\to0=\int_E|f|$，正是被去掉的条件不成立。

**评注。** 这个结论说明：在 a.e. 收敛的前提下，“总质量不丢失”恰好等价于“在积分意义下收敛”。证明手法与控制收敛定理的证明完全平行，只是把固定的控制函数 $2g$ 换成了随 $n$ 变化但积分收敛的 $|f_n|+|f|$。
