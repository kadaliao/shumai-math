---
id: g-pde-fourier
summary: 在 Schwartz 空间与缓增分布上建立 Fourier 变换，掌握 Plancherel 定理与不确定性原理。
---

# 直觉

Fourier 变换的威力来自一句话：它把求导变成乘以多项式，把卷积变成乘积。于是常系数线性偏微分方程 $P(\partial)u=f$ 在频率一侧变成代数方程 $P(2\pi i\xi)\hat u=\hat f$。但要让这句话真正能用，得先回答“对谁做 Fourier 变换”。积分 $\int f(x)e^{-2\pi ix\cdot\xi}\dd x$ 只对 $f\in L^1$ 有意义，而我们最想变换的对象——常数 $1$、$\delta$、多项式、平面波 $e^{2\pi ix\cdot\eta}$、一般的 $L^2$ 函数——大多不可积。

Schwartz 的办法分两步。先找一个“什么操作都允许”的试验函数空间 $\mathcal S$：光滑，并且连同各阶导数都比任何多项式的倒数衰减得快。求导与乘多项式都不会跑出 $\mathcal S$，而 Fourier 变换恰好把这两种操作互换，所以 $\mathcal F$ 是 $\mathcal S$ 到自身的同构。再取对偶：$\mathcal S$ 上的连续线性泛函称为缓增分布，Fourier 变换通过 $\langle\hat u,\varphi\rangle=\langle u,\hat\varphi\rangle$ 搬到 $\mathcal S'$ 上，$1$、$\delta$、多项式统统有了 Fourier 变换。

第二个主题是不确定性原理：$f$ 与 $\hat f$ 不可能同时高度集中。把函数压窄成 $f(\lambda x)$（$\lambda>1$），频谱就被拉宽成 $\lambda^{-n}\hat f(\xi/\lambda)$。Heisenberg 不等式给出这种此消彼长的定量下界；它是量子力学的基石，也是调和分析里“空间尺度 $R^{-1}$ 对应频率尺度 $R$”这条经验法则的精确形式。

# 讲解

## 约定

本专题统一采用

$$\hat f(\xi)=\mathcal Ff(\xi)=\int_{\R^n}f(x)e^{-2\pi ix\cdot\xi}\dd x,\qquad \check g(x)=\mathcal F^{-1}g(x)=\int_{\R^n}g(\xi)e^{2\pi ix\cdot\xi}\dd\xi.$$

这样 Plancherel 等式与反演公式里都不出现 $2\pi$ 的幂。换用别的约定时，下面公式里的常数要相应调整。

## Schwartz 空间

$$\mathcal S(\R^n)=\Big\{f\in C^\infty(\R^n):\ p_{\alpha,\beta}(f)=\sup_{x}|x^\alpha\partial^\beta f(x)|<\infty\ \text{对一切多重指标}\ \alpha,\beta\Big\}.$$

可数个半范数 $p_{\alpha,\beta}$ 使 $\mathcal S$ 成为 Fréchet 空间。$C_c^\infty\subset\mathcal S\subset L^p$（$1\le p\le\infty$），且 $\mathcal S$ 在 $L^p$（$1\le p<\infty$）中稠密。高斯函数 $e^{-\pi|x|^2}\in\mathcal S$，而 $(1+|x|^2)^{-N}\notin\mathcal S$（只有多项式衰减）。

对 $f,g\in\mathcal S$，直接计算得下表（$\lambda>0$，$h,\eta\in\R^n$）：

| 物理空间 | 频率空间 |
| --- | --- |
| $f(x-h)$ | $e^{-2\pi ih\cdot\xi}\hat f(\xi)$ |
| $e^{2\pi ix\cdot\eta}f(x)$ | $\hat f(\xi-\eta)$ |
| $f(\lambda x)$ | $\lambda^{-n}\hat f(\xi/\lambda)$ |
| $\partial^\alpha f$ | $(2\pi i\xi)^\alpha\hat f(\xi)$ |
| $(-2\pi ix)^\alpha f$ | $\partial^\alpha\hat f(\xi)$ |
| $f*g$ | $\hat f\,\hat g$ |
| $fg$ | $\hat f*\hat g$ |

第四、五行说明 $\xi^\alpha\partial^\beta\hat f$ 是 $\partial^\alpha(x^\beta f)$ 的 Fourier 变换（差一个常数），因而有界；这就证明了 $\mathcal F:\mathcal S\to\mathcal S$ 连续。

> **定理（反演）** $\mathcal F:\mathcal S\to\mathcal S$ 是线性同胚，逆为 $\mathcal F^{-1}$，即 $f(x)=\int\hat f(\xi)e^{2\pi ix\cdot\xi}\dd\xi$。特别地 $\mathcal F^2f(x)=f(-x)$，$\mathcal F^4=I$。

**证明梗概** 由 Fubini 定理得乘法公式 $\int\hat f\,g=\int f\,\hat g$。取 $g(\xi)=e^{2\pi ix\cdot\xi}e^{-\pi\varepsilon^2|\xi|^2}$，其 Fourier 变换是以 $x$ 为中心、宽度 $\varepsilon$ 的归一化高斯核（见例 1），于是右边是 $f$ 与一个恒等逼近的卷积；令 $\varepsilon\to0$，右边趋于 $f(x)$，左边由控制收敛趋于 $\int\hat f(\xi)e^{2\pi ix\cdot\xi}\dd\xi$。

## $L^1$、$L^2$ 与 Plancherel 定理

- **$L^1$ 理论**：$f\in L^1$ 时 $\hat f$ 一致连续，$\|\hat f\|_\infty\le\|f\|_1$，并且 $\hat f(\xi)\to0$（$|\xi|\to\infty$，Riemann–Lebesgue 引理）。即 $\mathcal F:L^1\to C_0$ 有界且单，但**不是满射**。若还有 $\hat f\in L^1$，则反演公式几乎处处成立，$f$ 几乎处处等于一个连续函数。
- **Plancherel 定理**：对 $f,g\in\mathcal S$ 有 $\int f\bar g=\int\hat f\,\overline{\hat g}$，特别地 $\|\hat f\|_2=\|f\|_2$。由稠密性，$\mathcal F$ 唯一地延拓为 $L^2(\R^n)$ 上的酉算子。对一般的 $f\in L^2$，$\hat f$ 不再由绝对收敛的积分给出，而是 $\hat f=\lim_{R\to\infty}\int_{|x|\le R}f(x)e^{-2\pi ix\cdot\xi}\dd x$（$L^2$ 意义下的极限）。
- 在 $L^1$ 与 $L^2$ 之间插值（下一个知识点）得到 Hausdorff–Young 不等式 $\|\hat f\|_{p'}\le\|f\|_p$（$1\le p\le2$）。当 $p>2$ 时，$L^p$ 函数的 Fourier 变换一般只是分布，不是函数。

## 缓增分布

$\mathcal S'(\R^n)$ 是 $\mathcal S$ 上连续线性泛函的全体：线性泛函 $u$ 属于 $\mathcal S'$ 当且仅当存在 $N$ 与 $C$ 使

$$|\langle u,\varphi\rangle|\le C\sum_{|\alpha|,|\beta|\le N}p_{\alpha,\beta}(\varphi),\qquad\varphi\in\mathcal S.$$

因为 $C_c^\infty$ 在 $\mathcal S$ 中稠密且嵌入连续，$\mathcal S'\subset\mathcal D'$。属于 $\mathcal S'$ 的典型对象：$L^p$ 函数、至多多项式增长的局部可积函数、$\delta$ 及其导数、主值分布 $\mathrm{p.v.}\frac1x$、有紧支集的分布。$e^{x}$ 与 $e^{x^2}$ 属于 $\mathcal D'(\R)$ 却不是缓增分布。注意“缓增”说的是泛函的连续性而不是逐点增长：$e^x\cos(e^x)=\big(\sin(e^x)\big)'$ 是有界函数的导数，因而属于 $\mathcal S'$。

在 $\mathcal S'$ 上按对偶定义

$$\langle\hat u,\varphi\rangle=\langle u,\hat\varphi\rangle,\qquad\langle\partial^\alpha u,\varphi\rangle=(-1)^{|\alpha|}\langle u,\partial^\alpha\varphi\rangle.$$

乘法公式保证它与函数情形相容。$\mathcal F:\mathcal S'\to\mathcal S'$ 是（弱*连续的）线性同构，上表中关于平移、求导、乘多项式的公式照样成立。基本例子：

$$\hat\delta=1,\qquad\hat 1=\delta,\qquad\widehat{\partial^\alpha\delta}=(2\pi i\xi)^\alpha,\qquad\widehat{x^\alpha}=\Big(\frac{i}{2\pi}\Big)^{|\alpha|}\partial^\alpha\delta.$$

即“多项式”与“支在原点的分布”互为 Fourier 变换。配合结构定理“支集含于 $\{0\}$ 的分布必是 $\delta$ 的有限阶导数的有限线性组合”，得到：

> **命题** 设 $u\in\mathcal S'$。$\operatorname{supp}\hat u\subset\{0\}$ 当且仅当 $u$ 是多项式。

## 不确定性原理

> **定理（Heisenberg 不等式）** 对 $f\in\mathcal S(\R^n)$（更一般地，对使右边两个范数有限的 $f\in L^2$），
> $$\big\||x|f\big\|_2\,\big\||\xi|\hat f\big\|_2\ge\frac{n}{4\pi}\|f\|_2^2,$$
> 等号成立当且仅当 $f(x)=Ce^{-a|x|^2}$（$a>0$）。把 $x$、$\xi$ 换成 $x-x_0$、$\xi-\xi_0$ 后不等式仍成立。

**证明思路** 由 $\operatorname{div}x=n$ 分部积分：$n\|f\|_2^2=-2\operatorname{Re}\int\bar f\,x\cdot\nabla f\le2\||x|f\|_2\|\nabla f\|_2$，再用 Plancherel 定理把 $\|\nabla f\|_2$ 写成 $2\pi\||\xi|\hat f\|_2$。

定性的版本同样重要：若 $f\in L^2$ 有紧支集，则 $\hat f(\zeta)=\int f(x)e^{-2\pi ix\cdot\zeta}\dd x$ 对 $\zeta\in\C^n$ 都有定义且是整函数（Paley–Wiener），整函数不能在一个开集上为零而不恒为零。所以**非零函数不可能与其 Fourier 变换同时具有紧支集**。

# 例题

## 例 1：高斯函数的 Fourier 变换

设 $a>0$。求 $f_a(x)=e^{-\pi a|x|^2}$（$x\in\R^n$）的 Fourier 变换。

### 解

**第一步：$n=1$，$a=1$。** $f(x)=e^{-\pi x^2}$ 满足常微分方程 $f'=-2\pi xf$。两边取 Fourier 变换：左边是 $2\pi i\xi\hat f$；右边用 $\widehat{(-2\pi ix)f}=\hat f{}'$，得 $\widehat{-2\pi xf}=\frac1i\hat f{}'$。于是 $\hat f{}'=-2\pi\xi\hat f$，与 $f$ 满足同一个方程，故 $\hat f(\xi)=\hat f(0)e^{-\pi\xi^2}$。而 $\hat f(0)=\int e^{-\pi x^2}\dd x=1$，所以 $\hat f=f$：$e^{-\pi x^2}$ 是 Fourier 变换的不动点。

**第二步：高维。** $e^{-\pi|x|^2}=\prod_je^{-\pi x_j^2}$，积分按坐标分离，$\widehat{e^{-\pi|x|^2}}=e^{-\pi|\xi|^2}$。

**第三步：伸缩。** $f_a(x)=f(\sqrt a\,x)$，由伸缩公式（$\lambda=\sqrt a$）

$$\hat f_a(\xi)=a^{-n/2}e^{-\pi|\xi|^2/a}.$$

$a$ 越大，$f_a$ 越窄，$\hat f_a$ 越宽：这就是不确定性原理最干净的例子。反演定理证明里用到的恒等逼近 $\varepsilon^{-n}e^{-\pi|x|^2/\varepsilon^2}$ 正是 $e^{-\pi\varepsilon^2|\xi|^2}$ 的变换。

## 例 2：主值分布的 Fourier 变换

设 $u=\mathrm{p.v.}\frac1x\in\mathcal S'(\R)$，即 $\langle u,\varphi\rangle=\lim_{\varepsilon\to0}\int_{|x|>\varepsilon}\frac{\varphi(x)}{x}\dd x$。求 $\hat u$。

### 解

直接算积分行不通，改用“乘 $x$ 对应求导”。

**第一步：** $x\cdot u=1$。事实上 $\langle xu,\varphi\rangle=\lim_{\varepsilon\to0}\int_{|x|>\varepsilon}\varphi=\int\varphi$。

**第二步：** 两边取 Fourier 变换。由 $\partial_\xi\hat u=\widehat{(-2\pi ix)u}$ 得 $\partial_\xi\hat u=-2\pi i\,\hat1=-2\pi i\,\delta$。导数为 $-2\pi i\delta$ 的分布是 $-2\pi iH(\xi)+c$，其中 $H$ 是 Heaviside 函数，$c$ 是常数。

**第三步：定常数。** $u$ 是奇分布，Fourier 变换保持奇偶性，所以 $\hat u$ 是奇的。$-2\pi iH+c$ 为奇函数当且仅当 $c=\pi i$。因此

$$\widehat{\mathrm{p.v.}\tfrac1x}(\xi)=-\pi i\operatorname{sgn}(\xi).$$

这是一个有界函数：与 $\frac1\pi\mathrm{p.v.}\frac1x$ 作卷积（Hilbert 变换）相当于在频率一侧乘以 $-i\operatorname{sgn}(\xi)$，从而在 $L^2$ 上是等距。奇异积分理论就从这里开始。

# 易错点

- 把积分公式当作 $L^2$ 上 Fourier 变换的定义。$f\in L^2\setminus L^1$ 时积分不绝对收敛，$\hat f$ 是由稠密性延拓得到的，只在几乎处处意义下确定，一般不连续。
- 以为 $\mathcal F:L^1\to C_0$ 是满射。它是单的有界算子；若是满射，由开映射定理会有 $\|f\|_1\le C\|\hat f\|_\infty$，而这可以用具体的函数列否定。
- 用逐点增长速度判断是否缓增。$e^x$ 不是缓增分布，但 $e^x\cos(e^x)$ 是；反过来局部可积且多项式增长是充分条件，不是必要条件。
- 换约定不换常数。若用 $\int f(x)e^{-ix\cdot\xi}\dd x$ 作定义，则 $\widehat{\partial_jf}=i\xi_j\hat f$，Plancherel 等式要添因子 $(2\pi)^{-n}$，Heisenberg 不等式的常数由 $\frac{n}{4\pi}$ 变成 $\frac n2$（按相应的归一化）。
- 认为可以找到非零的 $f\in C_c^\infty$ 使 $\hat f$ 也有紧支集。紧支集函数的 Fourier 变换是整函数的限制，不可能在开集上恒为零。

# 题库

## [tf] 难度2
Fourier 变换把 $L^1(\R^n)$ 映**满** $C_0(\R^n)$（在无穷远处趋于零的连续函数全体）。

= 错

### 解析
$\mathcal F:L^1\to C_0$ 有界且单，但不是满射。若是满射，由开映射定理存在常数 $C$ 使 $\|f\|_1\le C\|\hat f\|_\infty$。在 $\R$ 上取 $\hat f_N=\mathbf 1_{[-N,N]}*\mathbf 1_{[-1,1]}$，则 $\|\hat f_N\|_\infty\le2$，而 $f_N(x)=\frac{\sin(2\pi Nx)}{\pi x}\cdot\frac{\sin(2\pi x)}{\pi x}$ 的 $L^1$ 范数像 $\ln N$ 一样趋于无穷，矛盾。

## [choice] 难度2
下列 $\R$ 上的局部可积函数中，哪一个**不**定义缓增分布？

- ( ) $x^3$
- ( ) $\ln|x|$
- ( ) $e^{x}\cos(e^{x})$
- (x) $e^{x}$

### 解析
$x^3$、$\ln|x|$ 局部可积且至多多项式增长，属于 $\mathcal S'$。$e^x\cos(e^x)$ 是有界函数 $\sin(e^x)$ 的导数，而 $\mathcal S'$ 对求导封闭，所以它也是缓增分布（尽管逐点看增长很快）。$e^x$ 不是：取 $\psi\in C_c^\infty$，$\psi\ge0$ 不恒为零，令 $\varphi_k(x)=e^{-k/2}\psi(x-k)$，则 $\varphi_k\to0$（在 $\mathcal S$ 中），但 $\int e^x\varphi_k\dd x=e^{k/2}\int e^y\psi(y)\dd y\to\infty$，泛函不连续。

## [fill] 难度2
按本节的约定，设 $f\in\mathcal S(\R^3)$，$g(x)=f(2x)$，则 $\hat g(\xi)=c\,\hat f(\xi/2)$，其中常数 $c=$ ____

= 1/8

### 解析
伸缩公式：$\widehat{f(\lambda\cdot)}(\xi)=\lambda^{-n}\hat f(\xi/\lambda)$。这里 $n=3$，$\lambda=2$，所以 $c=2^{-3}=\frac18$。忘记 Jacobi 行列式会得到 $1$，把维数当成 $1$ 会得到 $\frac12$。

## [choice] 难度3
按本节的约定，$g(x)=xe^{-\pi x^2}$（$x\in\R$）的 Fourier 变换是

- (x) $-i\xi e^{-\pi\xi^2}$
- ( ) $i\xi e^{-\pi\xi^2}$
- ( ) $\xi e^{-\pi\xi^2}$
- ( ) $-2\pi i\xi e^{-\pi\xi^2}$

### 解析
记 $f=e^{-\pi x^2}$，$\hat f=e^{-\pi\xi^2}$。因为 $g=-\frac{1}{2\pi}f'$，而 $\widehat{f'}=2\pi i\xi\hat f$，所以 $\hat g=-\frac{1}{2\pi}\cdot2\pi i\xi e^{-\pi\xi^2}=-i\xi e^{-\pi\xi^2}$。也可以用 $\widehat{(-2\pi ix)f}=\hat f{}'$ 验证：$\hat g=\frac{1}{-2\pi i}\cdot(-2\pi\xi)e^{-\pi\xi^2}=-i\xi e^{-\pi\xi^2}$。符号写反或漏掉 $\frac{1}{2\pi}$ 对应另外几个选项。

## [multi] 难度3
下列命题中正确的有

- (x) $\mathcal F:\mathcal S(\R^n)\to\mathcal S(\R^n)$ 是线性同胚，并且 $\mathcal F^4=I$
- ( ) 若 $f\in L^2(\R^n)$，则 $\hat f$ 是连续函数
- (x) 若 $u\in\mathcal S'(\R^n)$ 且 $\operatorname{supp}\hat u\subset\{0\}$，则 $u$ 是多项式
- ( ) 存在不恒为零的 $f\in C_c^\infty(\R)$，使得 $\hat f$ 也有紧支集

### 解析
$\mathcal F^4=I$ 来自反演定理：$\mathcal F^2f(x)=f(-x)$。“$f\in L^2$ 则 $\hat f$ 连续”错：$\mathcal F$ 是 $L^2$ 上的酉算子，任何 $L^2$ 函数（包括不连续的）都是某个 $L^2$ 函数的 Fourier 变换；连续性是 $L^1$ 理论的结论。“$\operatorname{supp}\hat u\subset\{0\}$ 则 $u$ 是多项式”对：支在原点的分布是 $\delta$ 的导数的有限线性组合，其逆变换是多项式。“$f$ 与 $\hat f$ 都有紧支集”不可能：紧支集函数的 Fourier 变换延拓为整函数，不可能在一个区间上恒为零。

## [fill] 难度3
设 $f\in\mathcal S(\R)$，$\|f\|_2=1$。按本节的约定，Heisenberg 不等式给出 $\|xf\|_2\,\|\xi\hat f\|_2\ge\dfrac{1}{c\,\pi}$，其中最佳常数 $c=$ ____

= 4

### 解析
一维情形 $\|xf\|_2\|\xi\hat f\|_2\ge\frac{1}{4\pi}\|f\|_2^2$。用高斯函数 $f=2^{1/4}e^{-\pi x^2}$ 检验：$\int x^2|f|^2=\sqrt2\int x^2e^{-2\pi x^2}\dd x=\frac{1}{4\pi}$，$\hat f=f$，所以 $\|xf\|_2\|\xi\hat f\|_2=\frac{1}{4\pi}$，等号取到，$c=4$ 不能再小。

## [open] 难度4
设 $f\in\mathcal S(\R)$。证明 $\|xf\|_2\,\|\xi\hat f\|_2\ge\frac{1}{4\pi}\|f\|_2^2$，并说明等号成立时 $f$ 必为高斯函数 $Ce^{-ax^2}$（$a>0$）。

### 解析
因为 $f\in\mathcal S$，$x|f|^2$ 在无穷远处为零，分部积分得

$$\|f\|_2^2=\int|f|^2\dd x=-\int x\frac{\dd}{\dd x}|f|^2\dd x=-2\operatorname{Re}\int xf'(x)\overline{f(x)}\dd x.$$

由 Cauchy–Schwarz 不等式，$\|f\|_2^2\le2\|xf\|_2\|f'\|_2$。而 $\widehat{f'}=2\pi i\xi\hat f$，由 Plancherel 定理 $\|f'\|_2=2\pi\|\xi\hat f\|_2$。代入即得 $\|f\|_2^2\le4\pi\|xf\|_2\|\xi\hat f\|_2$。

等号成立需要两处都取等。Cauchy–Schwarz 取等要求 $f'=\lambda xf$（$\lambda\in\C$；$xf=0$ 只有 $f=0$）；此时 $\int xf'\bar f=\lambda\|xf\|_2^2$，而 $\operatorname{Re}$ 那一步取等（$|\operatorname{Re}z|=|z|$）要求 $\lambda$ 为实数。解常微分方程得 $f=Ce^{\lambda x^2/2}$，$f\in L^2$ 迫使 $\lambda<0$。记 $a=-\lambda/2>0$，即 $f=Ce^{-ax^2}$。反过来直接验算可知高斯函数确实取等。

## [open] 难度5
（1）设 $u\in\mathcal S'(\R^n)$ 满足 $\Delta u=0$（分布意义）。证明 $u$ 是多项式。
（2）由此推出 Liouville 定理：$\R^n$ 上有界的调和函数是常数。并说明为什么条件“$u\in\mathcal S'$”不能去掉。

### 解析
（1）取 Fourier 变换，$\widehat{\Delta u}=-4\pi^2|\xi|^2\hat u=0$。设 $\varphi\in C_c^\infty(\R^n\setminus\{0\})$，则 $\psi=\varphi/(-4\pi^2|\xi|^2)$ 也属于 $C_c^\infty(\R^n\setminus\{0\})\subset\mathcal S$，于是 $\langle\hat u,\varphi\rangle=\langle-4\pi^2|\xi|^2\hat u,\psi\rangle=0$。这说明 $\operatorname{supp}\hat u\subset\{0\}$。由结构定理，$\hat u=\sum_{|\alpha|\le N}c_\alpha\partial^\alpha\delta$，取逆变换，$u=\sum_{|\alpha|\le N}c_\alpha(-2\pi ix)^\alpha$ 是多项式。

（2）有界可测函数定义缓增分布，所以有界调和函数 $u$ 是多项式；有界的多项式只能是常数。更一般地，满足 $|u(x)|\le C(1+|x|)^m$ 的调和函数是次数不超过 $m$ 的调和多项式。

条件 $u\in\mathcal S'$ 不能去掉：$u(x,y)=e^x\cos y$ 在 $\R^2$ 上调和却不是多项式。它不是缓增分布，对它不能取 Fourier 变换，上面的论证在第一步就失效。
