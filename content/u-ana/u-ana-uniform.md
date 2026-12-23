---
id: u-ana-uniform
summary: 区分逐点收敛与一致收敛，掌握一致收敛的判别法，以及它如何保证极限与连续、积分、求导交换次序。
---

# 直觉

很多函数是作为“一列简单函数的极限”出现的：幂级数、Fourier 级数、微分方程的近似解都是如此。自然的期望是：每个 $f_n$ 都连续，极限函数也连续；每个 $f_n$ 的积分趋于极限函数的积分。可惜这些期望对“逐点收敛”都会落空。

看 $f_n(x)=x^n$ 在 $[0,1]$ 上的图像。每个 $f_n$ 都连续，但 $n\to\infty$ 时，$0\le x<1$ 处的值都趋于 $0$，唯独 $x=1$ 处恒为 $1$：极限函数在 $x=1$ 处断开了。

```plot
y = x^2
y = x^5
y = x^20
y = x^80
x: 0, 1
y: 0, 1.05
```

问题出在各点收敛的“速度”不齐：越靠近 $1$ 的点，$x^n$ 趋于 $0$ 越慢，没有一个统一的 $N$ 能让所有点同时进入误差范围。如果要求**所有点一起、以同样的步调**收敛，即整条曲线 $y=f_n(x)$ 从某个 $n$ 起全部落入以 $y=f(x)$ 为中心、宽 $2\varepsilon$ 的带子里，这就是一致收敛。它正是让极限运算可以交换次序的关键条件。

# 讲解

## 逐点收敛与一致收敛

设 $f_n$、$f$ 都定义在集合 $D$ 上。

- **逐点收敛**：对每个 $x\in D$，$\lim\limits_{n\to\infty}f_n(x)=f(x)$。即 $\forall x\ \forall\varepsilon\ \exists N=N(\varepsilon,x)$。
- **一致收敛**（记作 $f_n\rightrightarrows f$）：对任意 $\varepsilon>0$ 存在 $N$，当 $n>N$ 时对**一切** $x\in D$ 都有 $|f_n(x)-f(x)|<\varepsilon$。即 $\forall\varepsilon\ \exists N=N(\varepsilon)\ \forall x$。

区别只在 $N$ 是否依赖于 $x$。一致收敛蕴含逐点收敛，反之不然。

> **上确界判别** $f_n\rightrightarrows f$（在 $D$ 上）当且仅当 $\lim\limits_{n\to\infty}\sup\limits_{x\in D}|f_n(x)-f(x)|=0$。

由此得到证明**不一致收敛**的常用办法：找一列点 $x_n\in D$ 使 $|f_n(x_n)-f(x_n)|\not\to0$。

> **Cauchy 准则** $\{f_n\}$ 在 $D$ 上一致收敛，当且仅当对任意 $\varepsilon>0$ 存在 $N$，当 $m,n>N$ 时对一切 $x\in D$ 有 $|f_m(x)-f_n(x)|<\varepsilon$。

一致收敛与所考虑的集合有关。若 $\{f_n\}$ 在区间 $I$ 的每个**有界**闭子区间 $[\alpha,\beta]\subseteq I$ 上一致收敛，称它在 $I$ 上**内闭一致收敛**；这比在 $I$ 上一致收敛弱，但对于连续性、可导性这类局部性质已经够用。

## 函数项级数的一致收敛

$\sum\limits_{n=1}^\infty u_n(x)$ 在 $D$ 上一致收敛，指部分和函数列 $S_n(x)$ 在 $D$ 上一致收敛。必要条件：$u_n\rightrightarrows0$。

> **Weierstrass 判别法（M 判别法）** 若 $|u_n(x)|\le M_n$ 对一切 $x\in D$ 成立，且数项级数 $\sum M_n$ 收敛，则 $\sum u_n(x)$ 在 $D$ 上一致收敛（且绝对收敛）。

> **Dirichlet 判别法** 若 $\sum a_n(x)$ 的部分和在 $D$ 上一致有界，$\{b_n(x)\}$ 对每个固定的 $x$ 关于 $n$ 单调，且 $b_n\rightrightarrows0$，则 $\sum a_n(x)b_n(x)$ 在 $D$ 上一致收敛。

> **Abel 判别法** 若 $\sum a_n(x)$ 在 $D$ 上一致收敛，$\{b_n(x)\}$ 对每个固定的 $x$ 关于 $n$ 单调，且在 $D$ 上一致有界，则 $\sum a_n(x)b_n(x)$ 在 $D$ 上一致收敛。

M 判别法最常用，但只是充分条件，而且它得到的一定是绝对收敛；一致收敛而不绝对收敛的级数要靠后两个判别法。

> **Dini 定理** 设 $f_n$ 在有界闭区间 $[a,b]$ 上连续，对每个 $x$，$\{f_n(x)\}$ 关于 $n$ 单调，且逐点收敛于**连续**函数 $f$。则 $f_n\rightrightarrows f$。

## 三个换序定理

> **定理 1（连续性）** 若 $f_n$ 在区间 $I$ 上连续，且 $f_n\rightrightarrows f$，则 $f$ 在 $I$ 上连续。即
> $$\lim_{x\to x_0}\lim_{n\to\infty}f_n(x)=\lim_{n\to\infty}\lim_{x\to x_0}f_n(x).$$

**证明（“$\frac\varepsilon3$ 论证”）** 取定 $n$ 使 $\sup|f_n-f|<\frac\varepsilon3$，再由 $f_n$ 在 $x_0$ 连续取 $\delta$ 使 $|x-x_0|<\delta$ 时 $|f_n(x)-f_n(x_0)|<\frac\varepsilon3$。于是

$$|f(x)-f(x_0)|\le|f(x)-f_n(x)|+|f_n(x)-f_n(x_0)|+|f_n(x_0)-f(x_0)|<\varepsilon.$$

逆否命题很有用：**连续函数列的极限函数不连续，则收敛一定不一致**。

> **定理 2（积分）** 若 $f_n$ 在 $[a,b]$ 上连续，且 $f_n\rightrightarrows f$，则
> $$\lim_{n\to\infty}\int_a^bf_n(x)\,\dd x=\int_a^bf(x)\,\dd x.$$

因为 $\left|\int_a^bf_n-\int_a^bf\right|\le(b-a)\sup\limits_{[a,b]}|f_n-f|$。

> **定理 3（求导）** 设 $f_n$ 在 $[a,b]$ 上有连续导数，$\{f_n(x_0)\}$ 在某一点 $x_0$ 收敛，且 $f_n'\rightrightarrows g$。则 $\{f_n\}$ 在 $[a,b]$ 上一致收敛于某个 $f$，$f$ 可导且 $f'=g$，即
> $$\left(\lim_{n\to\infty}f_n(x)\right)'=\lim_{n\to\infty}f_n'(x).$$

注意定理 3 的条件加在**导函数列**上。$f_n$ 本身一致收敛并不够：$f_n(x)=\dfrac{\sin nx}{\sqrt n}$ 在 $\R$ 上一致收敛于 $0$，但 $f_n'(x)=\sqrt n\cos nx$ 在 $x=0$ 处趋于 $+\infty$。

对级数的相应表述：若 $u_n$ 连续且 $\sum u_n$ 一致收敛，则和函数连续，并且可以**逐项积分**；若 $u_n$ 有连续导数，$\sum u_n$ 在一点收敛，$\sum u_n'$ 一致收敛，则可以**逐项求导**。

这三个定理中的一致收敛都是**充分条件**而非必要条件。

## 三个反例

| 想交换的运算 | 反例 | 现象 |
| --- | --- | --- |
| 极限与连续 | $f_n(x)=x^n$，$[0,1]$ | 极限函数在 $1$ 处间断 |
| 极限与积分 | $f_n(x)=2n^2xe^{-n^2x^2}$，$[0,1]$ | $f_n\to0$，但 $\int_0^1f_n=1-e^{-n^2}\to1$ |
| 极限与求导 | $f_n(x)=\dfrac{\sin nx}{\sqrt n}$，$\R$ | $f_n\rightrightarrows0$，但 $f_n'(0)=\sqrt n\to+\infty$ |

# 例题

## 例 1：同一个函数列，不同的区间

讨论 $f_n(x)=x^n$ 在（1）$[0,a]$（$0<a<1$）；（2）$[0,1)$ 上的一致收敛性。

### 解

在 $[0,1)$ 上，逐点极限是 $f(x)=0$。

**（1）** $\sup\limits_{x\in[0,a]}|x^n-0|=a^n\to0$，所以在 $[0,a]$ 上一致收敛。

**（2）** $\sup\limits_{x\in[0,1)}|x^n-0|=1$（$x\to1^-$ 时 $x^n\to1$），不趋于 $0$，所以在 $[0,1)$ 上不一致收敛。也可以取点列 $x_n=1-\dfrac1n$：$f_n(x_n)=\left(1-\dfrac1n\right)^n\to\dfrac1e\ne0$。

结论：$x^n$ 在 $[0,1)$ 上**内闭一致收敛**但不一致收敛。破坏一致性的是“靠近 $1$ 的那些点”，只要离开 $1$ 一段固定的距离，收敛就是一致的。

## 例 2：移动的“鼓包”

讨论 $f_n(x)=\dfrac{nx}{1+n^2x^2}$ 在 $[0,1]$ 上的一致收敛性，并考察 $\lim\limits_{n\to\infty}\int_0^1f_n(x)\,\dd x$。

### 解

**逐点极限。** $x=0$ 时 $f_n(0)=0$；$x>0$ 时 $f_n(x)\le\dfrac{nx}{n^2x^2}=\dfrac1{nx}\to0$。所以 $f_n\to0$。

**不一致。** 由均值不等式 $1+n^2x^2\ge2nx$，$f_n(x)\le\dfrac12$，等号在 $x=\dfrac1n$ 时成立。所以 $\sup\limits_{[0,1]}|f_n-0|=\dfrac12\not\to0$，不一致收敛。图像上，每个 $f_n$ 都有一个高 $\dfrac12$ 的鼓包，位置 $\dfrac1n$ 不断向 $0$ 移动。

```plot
y = x/(1+x^2)
y = 4x/(1+16x^2)
y = 16x/(1+256x^2)
x: 0, 1
y: 0, 0.6
```

**积分。** $\int_0^1\dfrac{nx}{1+n^2x^2}\,\dd x=\dfrac{\ln(1+n^2)}{2n}\to0=\int_0^10\,\dd x$。

这里极限与积分**可以**交换，尽管收敛不一致。一致收敛是换序的充分条件，不是必要条件。另外，这个例子也说明 Dini 定理中的单调性不能去掉：$f_n$ 连续、极限函数连续、区间是闭的，收敛却不一致。

## 例 3：用 M 判别法证明逐项求导

证明 $S(x)=\sum\limits_{n=1}^\infty\dfrac{\sin nx}{n^3}$ 在 $\R$ 上有连续的导数，且 $S'(x)=\sum\limits_{n=1}^\infty\dfrac{\cos nx}{n^2}$。

### 解

记 $u_n(x)=\dfrac{\sin nx}{n^3}$，它有连续导数 $u_n'(x)=\dfrac{\cos nx}{n^2}$。逐一验证逐项求导定理的条件（在任意有界闭区间 $[a,b]$ 上）。

**原级数收敛。** $|u_n(x)|\le\dfrac1{n^3}$，$\sum\dfrac1{n^3}$ 收敛，由 M 判别法 $\sum u_n$ 在 $\R$ 上一致收敛，当然在每一点收敛。

**导数级数一致收敛。** $|u_n'(x)|\le\dfrac1{n^2}$，$\sum\dfrac1{n^2}$ 收敛，由 M 判别法 $\sum u_n'$ 在 $\R$ 上一致收敛。

**结论。** 由逐项求导定理，$S$ 在 $[a,b]$ 上可导且 $S'(x)=\sum\dfrac{\cos nx}{n^2}$；$[a,b]$ 任意，所以在 $\R$ 上成立。又 $\sum\dfrac{\cos nx}{n^2}$ 是连续函数的一致收敛级数，和函数连续，即 $S'$ 连续。

如果想再求一次导，形式上得到 $-\sum\dfrac{\sin nx}{n}$，M 判别法就不能用了（$\sum\frac1n$ 发散），需要更细致的讨论。

# 易错点

- 把“对每个 $x$ 都收敛”当成一致收敛。一致收敛要求同一个 $N$ 对所有 $x$ 有效。
- 不指明集合就谈一致收敛。同一个函数列在 $[0,a]$ 上一致收敛，在 $[0,1)$ 上可以不一致收敛。
- 认为 M 判别法失效就说明不一致收敛。M 判别法只是充分条件。
- 逐项求导时只验证了 $\sum u_n$ 一致收敛。需要的是**导数级数** $\sum u_n'$ 一致收敛。
- 认为“不一致收敛，所以不能换序”。换序定理是充分条件，不一致时换序可能成立也可能不成立，需要另行验证。

# 题库

## [tf] 难度1
若函数列 $\{f_n\}$ 在 $D$ 上一致收敛于 $f$，则它在 $D$ 上逐点收敛于 $f$。

= 对

### 解析
一致收敛要求存在对所有 $x\in D$ 都有效的 $N$；对任意固定的 $x$，这个 $N$ 自然也有效，所以 $f_n(x)\to f(x)$。反过来不成立，$x^n$ 在 $[0,1)$ 上逐点收敛于 $0$ 但不一致。

## [choice] 难度2
函数列 $f_n(x)=x^n$ 在下列哪个集合上一致收敛？

- (x) $\left[0,\dfrac12\right]$
- ( ) $[0,1]$
- ( ) $[0,1)$
- ( ) $\left(\dfrac12,1\right)$

### 解析
在 $\left[0,\frac12\right]$ 上极限函数为 $0$，$\sup|x^n|=\frac1{2^n}\to0$，一致收敛。在 $[0,1]$ 上极限函数在 $x=1$ 处间断，而 $x^n$ 连续，由连续性定理的逆否命题，不一致收敛。在 $[0,1)$ 和 $\left(\frac12,1\right)$ 上，$\sup|x^n-0|=1$，不趋于 $0$。

## [fill] 难度3
设 $f_n(x)=x^n-x^{2n}$，$x\in[0,1]$。它逐点收敛于 $0$，而对每个 $n$，$\sup\limits_{x\in[0,1]}|f_n(x)|=$ ____

= 1/4

### 解析
令 $t=x^n\in[0,1]$，则 $f_n=t-t^2=\frac14-\left(t-\frac12\right)^2$，当 $t=\frac12$（即 $x=2^{-1/n}$）时取最大值 $\frac14$，且 $f_n\ge0$。上确界恒为 $\frac14$，不趋于 $0$，所以 $\{f_n\}$ 在 $[0,1]$ 上不一致收敛，尽管极限函数 $0$ 是连续的。

## [choice] 难度3
设 $f_n(x)=nx(1-x^2)^n$，$x\in[0,1]$。已知 $\{f_n\}$ 在 $[0,1]$ 上逐点收敛于 $0$。则 $\lim\limits_{n\to\infty}\int_0^1f_n(x)\,\dd x$ 等于

- (x) $\dfrac12$
- ( ) $0$
- ( ) $1$
- ( ) $+\infty$

### 解析
直接计算：令 $u=1-x^2$，$\dd u=-2x\,\dd x$，

$$\int_0^1nx(1-x^2)^n\,\dd x=\frac n2\int_0^1u^n\,\dd u=\frac{n}{2(n+1)}\to\frac12.$$

而极限函数的积分是 $0$。两者不等，说明极限与积分不能交换，从而 $\{f_n\}$ 在 $[0,1]$ 上一定不一致收敛。选 $0$ 是不加验证地把极限号移进了积分号。

## [multi] 难度3
下列函数项级数中，在 $\R$ 上一致收敛的有

- (x) $\sum\limits_{n=1}^\infty\dfrac{\sin nx}{n^2}$
- (x) $\sum\limits_{n=1}^\infty\dfrac{(-1)^n}{n+x^2}$
- ( ) $\sum\limits_{n=0}^\infty\dfrac{x^2}{(1+x^2)^n}$
- ( ) $\sum\limits_{n=1}^\infty\sin\dfrac{x}{n^2}$

### 解析
$\sum\frac{\sin nx}{n^2}$：$\left|\frac{\sin nx}{n^2}\right|\le\frac1{n^2}$，由 M 判别法一致收敛。$\sum\frac{(-1)^n}{n+x^2}$：对每个 $x$，$\frac1{n+x^2}$ 关于 $n$ 单调递减趋于 $0$，是 Leibniz 型级数，余项满足 $|R_n(x)|\le\frac1{n+1+x^2}\le\frac1{n+1}$，与 $x$ 无关地趋于 $0$，一致收敛（但它不绝对收敛，M 判别法用不上）。$\sum\frac{x^2}{(1+x^2)^n}$：$x\ne0$ 时是公比 $\frac1{1+x^2}$ 的几何级数，和为 $1+x^2$；$x=0$ 时和为 $0$。和函数在 $0$ 处间断而各项连续，所以不一致收敛。$\sum\sin\frac x{n^2}$：对每个 $x$ 收敛（$\left|\sin\frac x{n^2}\right|\le\frac{|x|}{n^2}$），但 $\sup\limits_{x\in\R}\left|\sin\frac x{n^2}\right|=1$，通项不一致趋于 $0$，不满足一致收敛的必要条件。

## [tf] 难度3
若连续函数列 $\{f_n\}$ 在 $[a,b]$ 上逐点收敛于一个连续函数 $f$，则 $\{f_n\}$ 在 $[a,b]$ 上一致收敛于 $f$。

= 错

### 解析
反例：$f_n(x)=\dfrac{nx}{1+n^2x^2}$ 在 $[0,1]$ 上连续，逐点收敛于连续函数 $0$，但 $f_n\left(\frac1n\right)=\frac12$，$\sup|f_n|=\frac12\not\to0$。“极限函数连续”只是一致收敛的必要条件。要得到一致收敛，还需要附加条件，例如 Dini 定理中的“关于 $n$ 单调”。

## [choice] 难度4
设 $u_n$ 在 $[a,b]$ 上都有连续的导数。下列哪一组条件足以保证 $\sum u_n$ 在 $[a,b]$ 上可以逐项求导，即 $\left(\sum u_n(x)\right)'=\sum u_n'(x)$？

- (x) $\sum u_n$ 在 $[a,b]$ 中某一点收敛，且 $\sum u_n'$ 在 $[a,b]$ 上一致收敛
- ( ) $\sum u_n$ 在 $[a,b]$ 上一致收敛
- ( ) $\sum u_n$ 与 $\sum u_n'$ 都在 $[a,b]$ 上逐点收敛
- ( ) $\sum u_n$ 在 $[a,b]$ 上一致收敛，且和函数可导

### 解析
“$\sum u_n$ 在某一点收敛，且 $\sum u_n'$ 一致收敛”正是逐项求导定理的条件。其余三组条件都不够，用函数列的语言举反例（令 $u_1=f_1$，$u_n=f_n-f_{n-1}$，则部分和为 $f_n$）。取 $f_n(x)=\frac{\sin nx}{\sqrt n}$：它一致收敛于 $0$，和函数 $0$ 当然可导，但 $f_n'(0)=\sqrt n$ 发散，可见“$\sum u_n$ 一致收敛”不够，再加上“和函数可导”也不够。取 $[0,1]$ 上的 $f_n(x)=\frac{x^n}n$：$f_n\to0$，$f_n'(x)=x^{n-1}$ 逐点收敛（$x<1$ 时极限为 $0$，$x=1$ 时极限为 $1$），但在 $x=1$ 处极限函数的导数是 $0$，导数的极限是 $1$，两者不等，可见“$\sum u_n$ 与 $\sum u_n'$ 都逐点收敛”也不够。

## [open] 难度4
证明：

（1）$\sum\limits_{n=1}^\infty x^n(1-x)$ 在 $[0,1]$ 上逐点收敛，但不一致收敛；

（2）$\sum\limits_{n=1}^\infty(-1)^nx^n(1-x)$ 在 $[0,1]$ 上一致收敛。

### 解析
**（1）** 部分和 $S_n(x)=(1-x)(x+x^2+\cdots+x^n)=x-x^{n+1}$。当 $0\le x<1$ 时 $S_n(x)\to x$；当 $x=1$ 时每一项都是 $0$，$S_n(1)=0\to0$。所以和函数

$$S(x)=\begin{cases}x,&0\le x<1,\\0,&x=1\end{cases}$$

在 $x=1$ 处间断。各项 $x^n(1-x)$ 都连续，若级数一致收敛，和函数必连续，矛盾。故不一致收敛。（直接看：$\sup\limits_{[0,1]}|S_n-S|=\sup\limits_{[0,1)}x^{n+1}=1$。）

**（2）** 对固定的 $x\in[0,1]$，$b_n(x)=x^n(1-x)\ge0$ 关于 $n$ 单调递减且趋于 $0$，所以这是 Leibniz 型交错级数，收敛，且余项满足

$$|R_n(x)|\le b_{n+1}(x)=x^{n+1}(1-x).$$

求右端在 $[0,1]$ 上的最大值：导数 $(n+1)x^n-(n+2)x^{n+1}=0$ 得 $x=\dfrac{n+1}{n+2}$，此时

$$x^{n+1}(1-x)=\left(\frac{n+1}{n+2}\right)^{n+1}\cdot\frac1{n+2}<\frac1{n+2}.$$

所以 $\sup\limits_{[0,1]}|R_n(x)|<\dfrac1{n+2}\to0$，级数一致收敛。

两个级数只差符号因子 $(-1)^n$：一致收敛性并不只由各项的大小决定，正负抵消也能带来一致性。这个级数的绝对值级数就是（1），可见一致收敛的级数取绝对值后未必一致收敛。

## [open] 难度5
证明 Dini 定理：设 $f_n$（$n=1,2,\dots$）与 $f$ 都在 $[a,b]$ 上连续，对每个 $x\in[a,b]$ 有 $f_1(x)\le f_2(x)\le\cdots$，且 $\lim\limits_{n\to\infty}f_n(x)=f(x)$。则 $\{f_n\}$ 在 $[a,b]$ 上一致收敛于 $f$。

### 解析
令 $g_n=f-f_n$。则 $g_n$ 连续，$g_n\ge0$，对每个 $x$ 有 $g_1(x)\ge g_2(x)\ge\cdots$ 且 $g_n(x)\to0$。要证 $\sup\limits_{[a,b]}g_n\to0$。

**反证。** 设不然。因为 $\sup g_n$ 关于 $n$ 单调递减，它不趋于 $0$ 意味着存在 $\varepsilon_0>0$ 使 $\sup\limits_{[a,b]}g_n\ge2\varepsilon_0$ 对一切 $n$ 成立。于是对每个 $n$ 可取 $x_n\in[a,b]$ 使

$$g_n(x_n)>\varepsilon_0.$$

**取收敛子列。** $\{x_n\}$ 有界，由致密性定理存在子列 $x_{n_k}\to x^*\in[a,b]$。

**利用单调性固定下标。** 任意固定正整数 $m$。当 $n_k\ge m$ 时，由 $g_m\ge g_{n_k}$，

$$g_m(x_{n_k})\ge g_{n_k}(x_{n_k})>\varepsilon_0.$$

**利用连续性取极限。** 令 $k\to\infty$，由 $g_m$ 连续，$g_m(x^*)=\lim\limits_{k\to\infty}g_m(x_{n_k})\ge\varepsilon_0$。

**矛盾。** 上式对每个 $m$ 成立，即 $g_m(x^*)\ge\varepsilon_0$ 对一切 $m$ 成立，这与 $g_m(x^*)\to0$ 矛盾。

所以 $\sup g_n\to0$，即 $f_n\rightrightarrows f$。

证明中三个条件各有用处：闭区间保证子列的极限点仍在区间内；单调性使我们能把变动的下标 $n_k$ 换成固定的 $m$；$f$ 与 $f_n$ 的连续性使不等式能够取极限。
