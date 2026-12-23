---
id: g-nt-zeta
summary: $\zeta(s)$ 的解析延拓与函数方程；它在 $\operatorname{Re}s=1$ 上无零点等价于素数定理。
---

# 直觉

素数的出现看起来毫无规律，但数一数个数，规律就浮现了。记 $\pi(x)$ 为不超过 $x$ 的素数个数。Gauss 从素数表中猜测：$x$ 附近素数的“密度”大约是 $\frac1{\log x}$，于是 $\pi(x)\approx\operatorname{Li}(x)=\int_2^x\frac{\dd t}{\log t}\approx\frac{x}{\log x}$。

| $x$ | $\pi(x)$ | $x/\log x$ | $\operatorname{Li}(x)$ |
| --- | --- | --- | --- |
| $10^3$ | $168$ | $145$ | $177$ |
| $10^6$ | $78498$ | $72382$ | $78627$ |
| $10^9$ | $50847534$ | $48254942$ | $50849234$ |

$\operatorname{Li}(x)$ 的精确程度令人吃惊：在 $10^9$ 处相对误差只有十万分之三。为什么？

Riemann 在 1859 年给出了解释的框架。Euler 乘积 $\zeta(s)=\prod_p(1-p^{-s})^{-1}$ 把素数的全部信息打包进了一个函数；Riemann 把 $s$ 看作复变量，证明 $\zeta$ 可以延拓到整个复平面，并指出：素数计数函数可以用 $\zeta$ 的**零点**精确地表示出来。主项 $x$ 来自 $s=1$ 处的极点；每个零点 $\rho$ 贡献一个振幅约为 $x^{\operatorname{Re}\rho}$ 的波动。于是“素数分布得多规则”这个问题，变成了“零点离直线 $\operatorname{Re}s=1$ 多远”。零点不碰这条直线，就是素数定理；零点全在 $\operatorname{Re}s=\frac12$ 上，就是 Riemann 猜想，对应最好的误差 $\sqrt x$ 量级。

# 讲解

## 解析延拓与函数方程

$\zeta(s)=\sum_{n\ge1}n^{-s}$ 在 $\operatorname{Re}s>1$ 绝对收敛、全纯。

**第一步：延拓到 $\operatorname{Re}s>0$。** 分部求和给出（见例 1）
$$\zeta(s)=\frac{s}{s-1}-s\int_1^\infty\frac{\{x\}}{x^{s+1}}\,\dd x,$$
右边的积分在 $\operatorname{Re}s>0$ 全纯。所以 $\zeta$ 在 $s=1$ 有单极点，留数为 $1$。

**第二步：整个平面。** 令 $\theta(t)=\sum_{n\in\Z}e^{-\pi n^2t}$。Poisson 求和公式给出 $\theta(1/t)=\sqrt t\,\theta(t)$。由 $\Gamma$ 函数的积分表示，对 $\operatorname{Re}s>1$：
$$\xi(s):=\pi^{-s/2}\Gamma\left(\frac s2\right)\zeta(s)=\int_0^\infty\omega(t)\,t^{s/2}\frac{\dd t}{t},\qquad\omega(t)=\frac{\theta(t)-1}{2}.$$
把积分在 $t=1$ 处拆开，对 $(0,1)$ 上的部分用 $\theta$ 的变换公式换元 $t\mapsto1/t$，得到
$$\xi(s)=-\frac1s-\frac1{1-s}+\int_1^\infty\omega(t)\left(t^{s/2}+t^{(1-s)/2}\right)\frac{\dd t}{t}.$$
$\omega(t)$ 指数衰减，所以右边对所有 $s\ne0,1$ 有意义，而且在 $s\leftrightarrow1-s$ 下明显不变。

**定理（Riemann）** $\zeta(s)$ 延拓为 $\C$ 上的亚纯函数，唯一的极点是 $s=1$ 处的单极点，留数为 $1$；并满足**函数方程**
$$\xi(s)=\xi(1-s),\qquad\text{等价地}\qquad\zeta(s)=2^s\pi^{s-1}\sin\frac{\pi s}{2}\,\Gamma(1-s)\,\zeta(1-s).$$

推论：

- **平凡零点**：$s=-2,-4,-6,\dots$（$\xi$ 在这些点全纯非零，而 $\Gamma(\frac s2)$ 有极点，必须被 $\zeta$ 的零点抵消）。
- **特殊值**：$\zeta(0)=-\frac12$，$\zeta(-1)=-\frac1{12}$，一般地 $\zeta(1-2k)=-\frac{B_{2k}}{2k}$；$\zeta(2)=\frac{\pi^2}{6}$，$\zeta(4)=\frac{\pi^4}{90}$。
- **非平凡零点**都落在**临界带** $0\le\operatorname{Re}s\le1$ 内，关于实轴和**临界线** $\operatorname{Re}s=\frac12$ 对称。虚部在 $(0,T]$ 中的零点个数 $N(T)\sim\frac{T}{2\pi}\log\frac{T}{2\pi}$；第一个零点约为 $\frac12+14.13i$。

## 素数与零点：显式公式

定义 von Mangoldt 函数 $\Lambda(n)$：$n=p^k$（$k\ge1$）时 $\Lambda(n)=\log p$，否则为 $0$；Chebyshev 函数
$$\psi(x)=\sum_{n\le x}\Lambda(n),\qquad\theta(x)=\sum_{p\le x}\log p.$$
对 Euler 乘积取对数导数：$-\dfrac{\zeta'(s)}{\zeta(s)}=\sum_{n\ge1}\dfrac{\Lambda(n)}{n^s}$。用 $\psi$ 而不用 $\pi$ 是因为它与 $\zeta$ 的关系最干净；初等的分部求和表明
$$\pi(x)\sim\frac{x}{\log x}\iff\theta(x)\sim x\iff\psi(x)\sim x.$$

**显式公式（von Mangoldt）** 对 $x>1$ 且 $x$ 不是素数幂，
$$\psi(x)=x-\sum_\rho\frac{x^\rho}{\rho}-\log2\pi-\frac12\log\left(1-x^{-2}\right),$$
其中 $\rho$ 遍历非平凡零点，按 $|\operatorname{Im}\rho|<T$、$T\to\infty$ 对称求和。

*来源*：Perron 公式 $\psi(x)=\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}\left(-\frac{\zeta'}{\zeta}(s)\right)\frac{x^s}{s}\,\dd s$（$c>1$），把积分路径向左推，收集留数：$s=1$ 的极点给出 $x$；每个零点 $\rho$ 给出 $-\frac{x^\rho}{\rho}$；$s=0$ 给出 $-\frac{\zeta'(0)}{\zeta(0)}=-\log2\pi$；平凡零点合起来给出最后一项。

因为 $|x^\rho|=x^{\operatorname{Re}\rho}$，误差 $\psi(x)-x$ 的大小由零点实部的上确界决定。

## 无零区域与素数定理

**定理（Hadamard，de la Vallée-Poussin，1896）** 对一切实数 $t\ne0$，$\zeta(1+it)\ne0$。

*证明的核心*是不等式 $3+4\cos\theta+\cos2\theta=2(1+\cos\theta)^2\ge0$。它给出：对 $\sigma>1$，
$$\zeta(\sigma)^3\,|\zeta(\sigma+it)|^4\,|\zeta(\sigma+2it)|\ge1.$$
若 $\zeta(1+it)=0$，令 $\sigma\to1^+$：$\zeta(\sigma)^3$ 以 $(\sigma-1)^{-3}$ 的速度增大，$|\zeta(\sigma+it)|^4$ 以 $(\sigma-1)^4$ 的速度减小，第三个因子有界，左边趋于 $0$，矛盾。（完整推导见题库。）

**素数定理** $\pi(x)\sim\dfrac{x}{\log x}$，等价地 $\psi(x)\sim x$。

从“$\operatorname{Re}s=1$ 上无零点”到 $\psi(x)\sim x$ 需要一个 Tauber 型定理（Wiener–Ikehara 定理，或 Newman 的简化论证）：$-\frac{\zeta'}{\zeta}(s)-\frac1{s-1}$ 可以全纯地延拓到闭半平面 $\operatorname{Re}s\ge1$，这就足以推出 $\psi(x)\sim x$。反过来，素数定理也蕴含 $\zeta(1+it)\ne0$。

**定量形式。** 经典的无零区域 $\sigma>1-\dfrac{c}{\log(|t|+2)}$ 给出
$$\psi(x)=x+O\left(x\exp\left(-c'\sqrt{\log x}\right)\right).$$

**Riemann 猜想（RH）** 所有非平凡零点的实部都等于 $\frac12$。它等价于
$$\psi(x)=x+O\left(\sqrt x\log^2x\right),\qquad\text{也等价于}\qquad\pi(x)=\operatorname{Li}(x)+O\left(\sqrt x\log x\right).$$
已经确立的事实包括：临界线上有无穷多个零点（Hardy），占全部非平凡零点的正比例（Selberg），到 2020 年这个比例已被推进到略高于 $\frac5{12}$；数值上已验证了极大量的零点都在临界线上。但在经同行评议的文献中，RH 还没有证明，甚至没有任何 $\varepsilon>0$ 使得“非平凡零点的实部都 $\le1-\varepsilon$”被证明。

2026 年 10 月以来出现了几份借助 AI 得到的声明。其中 Levent Alpöge 与 Claude 在 11 月 20 日公布的 RH（连同 Dirichlet $L$ 函数的情形）的 Lean 形式化证明，已由第三方独立编译，所证的陈述也经过核对；但截至 2026 年 12 月，它还没有经过同行评议，也没有被充分理解的人类可读证明。所以既不能说 RH 毫无进展，也不能把它当作已被数学界接受的定理来引用。本节的定理都不依赖这些声明，详细情况见前沿部分的“黎曼猜想”。

# 例题

## 例 1：把 $\zeta$ 延拓到 $\operatorname{Re}s>0$

证明对 $\operatorname{Re}s>1$ 有 $\zeta(s)=\dfrac{s}{s-1}-s\displaystyle\int_1^\infty\frac{\{x\}}{x^{s+1}}\dd x$，并说明右边给出 $\zeta$ 到 $\operatorname{Re}s>0$ 的延拓。

### 解

**分部求和。** 对整数 $N\ge1$，由 Abel 求和（或直接逐段积分验证）
$$\sum_{n\le N}\frac1{n^s}=\frac{N}{N^s}+s\int_1^N\frac{\lfloor x\rfloor}{x^{s+1}}\dd x.$$
验证：在区间 $[n,n+1)$ 上 $\lfloor x\rfloor=n$，$s\int_n^{n+1}nx^{-s-1}\dd x=n\left(n^{-s}-(n+1)^{-s}\right)$，对 $n=1,\dots,N-1$ 求和并裂项得 $\sum_{n\le N}n^{-s}-N\cdot N^{-s}$。

**取极限。** $\operatorname{Re}s>1$ 时 $N^{1-s}\to0$，所以 $\zeta(s)=s\int_1^\infty\lfloor x\rfloor x^{-s-1}\dd x$。代入 $\lfloor x\rfloor=x-\{x\}$：
$$\zeta(s)=s\int_1^\infty x^{-s}\dd x-s\int_1^\infty\frac{\{x\}}{x^{s+1}}\dd x=\frac{s}{s-1}-s\int_1^\infty\frac{\{x\}}{x^{s+1}}\dd x.$$

**延拓。** 因为 $0\le\{x\}<1$，最后的积分在 $\operatorname{Re}s>0$ 的任一紧子集上一致绝对收敛，定义一个全纯函数。所以右边是 $\operatorname{Re}s>0$ 上的亚纯函数，只在 $s=1$ 有单极点，留数为 $1$。由延拓的唯一性，这就是 $\zeta$。

顺带得到：$\lim_{s\to1}\left(\zeta(s)-\frac1{s-1}\right)=1-\int_1^\infty\frac{\{x\}}{x^2}\dd x=\gamma$（Euler 常数）。

## 例 2：用函数方程求 $\zeta(-1)$ 与平凡零点

用 $\zeta(s)=2^s\pi^{s-1}\sin\frac{\pi s}{2}\,\Gamma(1-s)\,\zeta(1-s)$ 求 $\zeta(-1)$，并说明负偶数是零点。

### 解

**$\zeta(-1)$。** 取 $s=-1$：
$$\zeta(-1)=2^{-1}\pi^{-2}\sin\left(-\frac\pi2\right)\Gamma(2)\zeta(2)=\frac12\cdot\frac1{\pi^2}\cdot(-1)\cdot1\cdot\frac{\pi^2}{6}=-\frac1{12}.$$
这就是流传甚广的“$1+2+3+\cdots=-\frac1{12}$”的确切含义：发散级数 $\sum n$ 本身没有和，$-\frac1{12}$ 是解析延拓后的函数在 $s=-1$ 的值。

**平凡零点。** 取 $s=-2k$（$k\ge1$）：$\sin(-k\pi)=0$，而 $\Gamma(1+2k)$ 与 $\zeta(1+2k)$ 都是有限的非零数，所以 $\zeta(-2k)=0$。

为什么正偶数 $s=2k$ 不是零点？此时 $\sin(k\pi)=0$，但 $\Gamma(1-2k)$ 有极点，零点与极点相抵，得到有限的非零值 $\zeta(2k)$。

## 例 3：$\psi(x)$ 与最小公倍数

计算 $\psi(10)$ 与 $\theta(10)$，并说明 $\psi(n)=\log\operatorname{lcm}(1,2,\dots,n)$。

### 解

不超过 $10$ 的素数幂：$2,4,8$（各贡献 $\log2$）；$3,9$（各贡献 $\log3$）；$5$；$7$。所以
$$\psi(10)=3\log2+2\log3+\log5+\log7=\log2520\approx7.83,\qquad\theta(10)=\log(2\cdot3\cdot5\cdot7)=\log210\approx5.35.$$

一般地，素数 $p$ 在 $\psi(n)$ 中出现的次数是满足 $p^k\le n$ 的最大 $k$，这正是 $p$ 在 $\operatorname{lcm}(1,\dots,n)$ 中的指数。所以 $e^{\psi(n)}=\operatorname{lcm}(1,\dots,n)$，例如 $\operatorname{lcm}(1,\dots,10)=2520$。

素数定理 $\psi(n)\sim n$ 于是有一个不提“素数”二字的等价说法：$\operatorname{lcm}(1,2,\dots,n)=e^{n(1+o(1))}$。这里 $\psi(10)\approx7.83$ 与 $10$ 的差距，就是显式公式中零点项与常数项在 $x=10$ 处的贡献。

# 易错点

- 在 $\operatorname{Re}s\le1$ 还用级数 $\sum n^{-s}$ 或 Euler 乘积来理解 $\zeta$。级数只在 $\operatorname{Re}s>1$ 收敛，Euler 乘积也只在这个半平面绝对收敛；$\zeta(-1)=-\frac1{12}$ 是延拓后的函数值，不是级数的和。
- 把平凡零点算进 Riemann 猜想。RH 只涉及临界带内的非平凡零点；$s=-2,-4,\dots$ 是零点，实部当然不是 $\frac12$。
- 认为素数定理需要 Riemann 猜想。素数定理只需要直线 $\operatorname{Re}s=1$ 上无零点，这是 1896 年就证明了的；RH 给出的是最优的误差项。
- 混淆 $\frac{x}{\log x}$ 与 $\operatorname{Li}(x)$ 作为逼近的质量。两者都渐近于 $\pi(x)$，但 $\pi(x)-\frac{x}{\log x}$ 的量级是 $\frac{x}{\log^2x}$，远大于 $\pi(x)-\operatorname{Li}(x)$。RH 的等价形式必须用 $\operatorname{Li}(x)$。
- 把 $3+4\cos\theta+\cos2\theta\ge0$ 的论证用于临界带内部。它依赖于 $s=1$ 处的极点去“对抗”假想的零点，只能排除 $\operatorname{Re}s=1$ 上（及其附近很窄的区域内）的零点。

# 题库

## [fill] 难度1
$\zeta(s)$ 在 $s=1$ 处的留数是 ____

= 1

### 解析
由 $\zeta(s)=\frac{s}{s-1}-s\int_1^\infty\{x\}x^{-s-1}\dd x$，积分项在 $s=1$ 全纯，$\frac{s}{s-1}=1+\frac1{s-1}$，所以 $s=1$ 是单极点，留数为 $1$。

## [choice] 难度2
$\zeta(-1)$ 的值是

- (x) $-\dfrac1{12}$
- ( ) $\dfrac1{12}$
- ( ) $-\dfrac12$
- ( ) $0$

### 解析
由函数方程，$\zeta(-1)=2^{-1}\pi^{-2}\sin(-\frac\pi2)\Gamma(2)\zeta(2)=-\frac{1}{2\pi^2}\cdot\frac{\pi^2}{6}=-\frac1{12}$。$-\frac12$ 是 $\zeta(0)$；$0$ 是 $\zeta$ 在负偶数处的值，$-1$ 不是偶数。

## [tf] 难度2
$\zeta(s)$ 的所有零点都位于临界带 $0\le\operatorname{Re}s\le1$ 内。

= 错

### 解析
$\zeta$ 在 $s=-2,-4,-6,\dots$ 处有平凡零点，它们在临界带之外。正确的说法是：所有**非平凡**零点位于临界带内（事实上在开带 $0<\operatorname{Re}s<1$ 内，因为 $\operatorname{Re}s=1$ 上无零点，再由函数方程 $\operatorname{Re}s=0$ 上也无零点）。

## [fill] 难度3
$\psi(10)=\log N$，其中正整数 $N=$ ____

= 2520

### 解析
$\psi(10)=\sum_{n\le10}\Lambda(n)$。素数幂 $2,4,8$ 各贡献 $\log2$；$3,9$ 各贡献 $\log3$；$5,7$ 各贡献自身的对数。所以 $N=2^3\cdot3^2\cdot5\cdot7=2520=\operatorname{lcm}(1,\dots,10)$。漏掉素数幂会得到 $\theta(10)$ 对应的 $210$。

## [multi] 难度3
下列命题中，哪些是早已无条件证明的定理（不依赖 Riemann 猜想，也不依赖 2026 年的新声明）？

- (x) $\psi(x)\sim x$（$x\to\infty$）
- (x) 对一切实数 $t\ne0$，$\zeta(1+it)\ne0$
- ( ) $\pi(x)=\operatorname{Li}(x)+O(\sqrt x\log x)$
- (x) $\zeta$ 在临界线 $\operatorname{Re}s=\frac12$ 上有无穷多个零点

### 解析
$\psi(x)\sim x$ 是素数定理，$\zeta(1+it)\ne0$ 是它的解析核心，都在 1896 年由 Hadamard 和 de la Vallée-Poussin 证明。临界线上有无穷多个零点是 Hardy 的定理（1914）。误差项为 $O(\sqrt x\log x)$ 的命题等价于 Riemann 猜想，不属于早已证明的定理：2026 年 11 月公布的 Lean 形式化证明尚未经过同行评议，而此前文献中无条件的误差项只有 $O(x\exp(-c\sqrt{\log x}))$ 型（及其改进），远弱于 $\sqrt x$ 量级。

## [choice] 难度3
在显式公式 $\psi(x)=x-\sum_\rho\frac{x^\rho}{\rho}-\cdots$ 中，一个实部为 $\beta$ 的非平凡零点 $\rho=\beta+i\gamma$ 对应的项，其绝对值随 $x$ 增长的量级是

- (x) $x^{\beta}$
- ( ) $x^{1-\beta}$
- ( ) $x^{1/2}$，与 $\beta$ 无关
- ( ) $x^{\gamma}$

### 解析
$|x^\rho|=|e^{(\beta+i\gamma)\log x}|=x^\beta$，虚部 $\gamma$ 只决定振荡的频率（关于 $\log x$ 的频率为 $\gamma$）。所以零点越靠右，对误差的贡献越大；由函数方程，零点关于临界线对称成对出现，$\beta$ 与 $1-\beta$ 同时出现，因此误差的量级由 $\sup\operatorname{Re}\rho\ge\frac12$ 决定，RH 对应最小的可能值 $\frac12$。

## [open] 难度4
证明：对实数 $t\ne0$，$\zeta(1+it)\ne0$。

### 解析
**第一步：三角不等式。** $3+4\cos\theta+\cos2\theta=3+4\cos\theta+2\cos^2\theta-1=2(1+\cos\theta)^2\ge0$。

**第二步：取对数。** 对 $\sigma>1$，由 Euler 乘积
$$\log\zeta(\sigma+it)=\sum_p\sum_{m\ge1}\frac{1}{m}p^{-m(\sigma+it)},\qquad\log|\zeta(\sigma+it)|=\sum_p\sum_{m\ge1}\frac{\cos(mt\log p)}{m\,p^{m\sigma}}.$$
于是
$$3\log\zeta(\sigma)+4\log|\zeta(\sigma+it)|+\log|\zeta(\sigma+2it)|=\sum_p\sum_{m\ge1}\frac{3+4\cos\theta_{p,m}+\cos2\theta_{p,m}}{m\,p^{m\sigma}}\ge0,$$
其中 $\theta_{p,m}=mt\log p$。取指数：
$$\zeta(\sigma)^3\,|\zeta(\sigma+it)|^4\,|\zeta(\sigma+2it)|\ge1\qquad(\sigma>1).$$

**第三步：导出矛盾。** 假设 $\zeta(1+it)=0$，$t\ne0$。当 $\sigma\to1^+$：

- $\zeta$ 在 $s=1$ 有单极点，$\zeta(\sigma)\le\frac{C_1}{\sigma-1}$；
- $\zeta$ 在 $1+it$ 全纯且为零，$|\zeta(\sigma+it)|\le C_2(\sigma-1)$；
- $1+2it\ne1$，$\zeta$ 在该点全纯，$|\zeta(\sigma+2it)|\le C_3$。

所以左边 $\le C_1^3C_2^4C_3\,(\sigma-1)^{-3}(\sigma-1)^{4}=C(\sigma-1)\to0$，与 $\ge1$ 矛盾。

系数 $3,4,1$ 的作用正在于此：$4>3$ 使得一个零点（四次方）压过极点（三次方）。

## [open] 难度4
假设 $\psi(x)\sim x$。证明 $\pi(x)\sim\dfrac{x}{\log x}$。

### 解析
**第一步：$\theta(x)\sim x$。** $\psi(x)=\sum_{k\ge1}\theta(x^{1/k})$，其中 $x^{1/k}<2$ 时项为零，所以只有 $k\le\log_2x$ 的项。利用 $\theta(y)\le y\log y$：
$$0\le\psi(x)-\theta(x)=\sum_{2\le k\le\log_2x}\theta(x^{1/k})\le\log_2x\cdot\theta(\sqrt x)\le\frac{\log x}{\log2}\cdot\sqrt x\log x=o(x).$$
故 $\theta(x)\sim x$。

**第二步：下界。** $\theta(x)=\sum_{p\le x}\log p\le\pi(x)\log x$，所以 $\dfrac{\pi(x)\log x}{x}\ge\dfrac{\theta(x)}{x}\to1$。

**第三步：上界。** 对 $1<y<x$，
$$\pi(x)-\pi(y)=\sum_{y<p\le x}1\le\sum_{y<p\le x}\frac{\log p}{\log y}\le\frac{\theta(x)}{\log y},$$
所以 $\pi(x)\le y+\dfrac{\theta(x)}{\log y}$。取 $y=\dfrac{x}{\log^2x}$，则 $\log y=\log x-2\log\log x\sim\log x$，
$$\frac{\pi(x)\log x}{x}\le\frac{1}{\log x}+\frac{\theta(x)}{x}\cdot\frac{\log x}{\log y}\to0+1\cdot1=1.$$

两个方向合起来，$\dfrac{\pi(x)\log x}{x}\to1$，即 $\pi(x)\sim\dfrac{x}{\log x}$。
