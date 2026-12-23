---
id: g-pde-lp
summary: 把函数按频率的二进尺度分解，用平方函数刻画 $L^p$ 范数，并由此得到 Mikhlin–Hörmander 乘子定理。
---

# 直觉

在 $L^2$ 里，把函数按频率切成互不重叠的几块，各块两两正交，$\|f\|_2^2$ 就是各块范数的平方和。这种正交性是 Hilbert 空间的特权：对 $p\ne2$，按频率锐利地切开甚至不是有界的操作（高维球乘子只在 $p=2$ 时有界）。Littlewood–Paley 理论回答的问题是：**$L^p$ 里还剩下多少“频率正交性”？**

答案是：只要按**二进**尺度切——第 $j$ 块 $P_jf$ 的频率集中在环 $|\xi|\sim2^j$ 上——并且用光滑的截断，那么各块之间表现得像相互独立的随机变量。独立随机变量之和的大小由平方和的平方根决定，相应地

$$\|f\|_p\approx\Big\|\Big(\sum_j|P_jf|^2\Big)^{1/2}\Big\|_p,\qquad1<p<\infty.$$

右边的平方函数只看各块的**大小**，不看它们之间的相位关系。于是任何“在每个二进块上表现良好”的操作都可以逐块分析再拼起来：求导在第 $j$ 块上大致就是乘以 $2^j$；一个在每个二进环上都光滑的乘子在第 $j$ 块上是无害的。这正是 Mikhlin 乘子定理的内容，也是现代非线性偏微分方程里“高低频分解”“仿积”等技术的出发点。

# 讲解

## 二进分解

沿用约定 $\hat f(\xi)=\int f(x)e^{-2\pi ix\cdot\xi}\dd x$。取径向函数 $\phi\in C_c^\infty(\R^n)$，$0\le\phi\le1$，在 $|\xi|\le1$ 上为 $1$，支于 $|\xi|\le2$，且关于 $|\xi|$ 不增。令 $\psi(\xi)=\phi(\xi)-\phi(2\xi)$，则 $\psi\ge0$ 支在环 $\{\frac12\le|\xi|\le2\}$ 上，并且

$$\sum_{j\in\Z}\psi(2^{-j}\xi)=1\quad(\xi\ne0),\qquad\phi(\xi)+\sum_{j\ge1}\psi(2^{-j}\xi)=1.$$

定义 Littlewood–Paley 投影

$$\widehat{P_jf}(\xi)=\psi(2^{-j}\xi)\hat f(\xi),\qquad\widehat{P_{\le j}f}(\xi)=\phi(2^{-j}\xi)\hat f(\xi).$$

$P_j$ 是与 $2^{jn}\check\psi(2^jx)$ 作卷积，这个核的 $L^1$ 范数与 $j$ 无关，所以 $P_j$、$P_{\le j}$ 在一切 $L^p$（$1\le p\le\infty$）上一致有界。注意 $P_j$ 不是真正的投影（$P_j^2\ne P_j$），但 $P_j=P_j\tilde P_j$，其中 $\tilde P_j=P_{j-1}+P_j+P_{j+1}$。

**$L^2$ 上的几乎正交性。** 每个 $\xi\ne0$ 至多落在两个相邻的 $\psi(2^{-j}\cdot)$ 的非零集中，这两个值非负且和为 $1$，所以 $\frac12\le\sum_j\psi(2^{-j}\xi)^2\le1$。由 Plancherel 定理

$$\frac12\|f\|_2^2\le\sum_j\|P_jf\|_2^2\le\|f\|_2^2.$$

## Bernstein 不等式

频率局部化的函数在尺度 $2^{-j}$ 以下“近似为常数”，因此求导与提高可积性都有明确的代价。

> **命题** 设 $1\le p\le q\le\infty$。
> 1. 若 $\operatorname{supp}\hat f\subset\{|\xi|\le R\}$，则 $\|f\|_q\le CR^{n(\frac1p-\frac1q)}\|f\|_p$，$\|\nabla f\|_p\le CR\|f\|_p$。
> 2. 若 $\operatorname{supp}\hat f\subset\{\frac R2\le|\xi|\le2R\}$，则还有反向不等式 $\|f\|_p\le CR^{-1}\|\nabla f\|_p$。

特别地 $\|\nabla P_jf\|_p\approx2^j\|P_jf\|_p$：在第 $j$ 块上，求导就是乘以 $2^j$。提高可积性指标的不等式只能用于频率有上界的函数，方向不能反（低频函数可以很平坦，其 $L^p$ 范数不受 $L^q$ 范数控制）。

## 平方函数与 Littlewood–Paley 定理

$$Sf(x)=\Big(\sum_{j\in\Z}|P_jf(x)|^2\Big)^{1/2}.$$

> **定理（Littlewood–Paley）** 设 $1<p<\infty$。存在常数 $c_p,C_p>0$ 使对一切 $f\in L^p(\R^n)$
> $$c_p\|f\|_p\le\|Sf\|_p\le C_p\|f\|_p.$$
> $p=1$ 时右边的不等式不成立（左边的仍然成立，因为 $\|Sf\|_1\approx\|f\|_{H^1}\ge c\|f\|_1$，$H^1$ 是 Hardy 空间）；$p=\infty$ 时两个不等式都不成立。

**证明梗概** 上界：对任意符号列 $\varepsilon=(\varepsilon_j)$，$\varepsilon_j=\pm1$，乘子 $m_\varepsilon(\xi)=\sum_j\varepsilon_j\psi(2^{-j}\xi)$ 关于 $\varepsilon$ 一致地满足 Mikhlin 条件（见下），故 $\|\sum_j\varepsilon_jP_jf\|_p\le C\|f\|_p$。把 $\varepsilon_j$ 取成独立的随机符号并取期望，Khintchine 不等式 $\mathbb E|\sum_j\varepsilon_ja_j|^p\approx(\sum_j|a_j|^2)^{p/2}$ 把左边变成 $\|Sf\|_p^p$。下界由对偶得到：$\int f\bar g=\sum_j\int P_jf\,\overline{\tilde P_jg}$，用 Cauchy–Schwarz 与 Hölder 不等式，再对 $g$ 用 $L^{p'}$ 的上界。

## 乘子定理

对有界函数 $m$，定义 $\widehat{T_mf}=m\hat f$；$T_m$ 在 $L^2$ 上有界，范数为 $\|m\|_\infty$。若 $T_m$ 延拓为 $L^p$ 上的有界算子，称 $m$ 是 $L^p$ 乘子。

> **定理（Mikhlin–Hörmander）** 设 $m\in C^k(\R^n\setminus\{0\})$，$k=\lfloor n/2\rfloor+1$，并且
> $$|\partial^\alpha m(\xi)|\le A|\xi|^{-|\alpha|},\qquad|\alpha|\le k,\ \xi\ne0.$$
> 则 $T_m$ 对 $1<p<\infty$ 是 $L^p$ 有界的，并且是弱 $(1,1)$ 型的。Hörmander 的形式只要求 $\sup_{R>0}R^{2|\alpha|-n}\int_{R<|\xi|<2R}|\partial^\alpha m|^2\dd\xi\le A^2$。

**证明想法** 把 $m$ 切成 $m_j=m\,\psi(2^{-j}\cdot)$，每块的核 $K_j=\check m_j$ 经伸缩后一致地光滑且衰减（恰好需要多于 $\frac n2$ 阶导数，通过 Plancherel 定理与 Cauchy–Schwarz 不等式把 $L^2$ 的导数估计换成核的加权 $L^1$ 估计）；求和后 $K=\sum_jK_j$ 满足 Hörmander 核条件，再用 Calderón–Zygmund 定理。

| 乘子 | 是否为 $L^p$ 乘子（$1<p<\infty$） | 说明 |
| --- | --- | --- |
| $-i\xi_j/|\xi|$、$\xi_j\xi_k/|\xi|^2$ | 是 | 零次齐次且在原点外光滑 |
| $|\xi|^{it}$（$t\in\R$） | 是 | 范数随 $|t|$ 多项式增长 |
| $\frac{|\xi|^2}{1+|\xi|^2}$、$\frac{\xi_j}{(1+|\xi|^2)^{1/2}}$ | 是 | 零阶象征 |
| $\mathbf 1_{\{\xi_1>0\}}$ | 是 | 沿 $x_1$ 方向的 Hilbert 变换 |
| $\mathbf 1_{\{|\xi|\le1\}}$，$n\ge2$ | 否（仅 $p=2$） | C. Fefferman 的球乘子定理 |
| $e^{i|\xi|}$，$n\ge2$ | 否（仅 $p=2$） | 导数不衰减，波传播子损失导数 |

## 应用举例

- **Sobolev 范数的刻画**：对 $s\in\R$、$1<p<\infty$，$\|(1-\Delta)^{s/2}f\|_p\approx\|P_{\le0}f\|_p+\big\|\big(\sum_{j\ge1}2^{2js}|P_jf|^2\big)^{1/2}\big\|_p$。把平方和与 $L^p$ 范数换成别的组合就得到 Besov 空间与 Triebel–Lizorkin 空间。
- **乘积估计**：把 $fg=\sum_{j,k}P_jf\,P_kg$ 按 $j\ll k$、$j\approx k$、$j\gg k$ 分成三部分（仿积分解），可以证明 $\|fg\|_{H^s}\le C(\|f\|_{H^s}\|g\|_\infty+\|f\|_\infty\|g\|_{H^s})$（$s>0$），这是拟线性方程能量估计的基本工具。

# 例题

## 例 1：Bernstein 不等式的证明

设 $\operatorname{supp}\hat f\subset\{|\xi|\le R\}$，$1\le p\le q\le\infty$。证明 $\|f\|_q\le CR^{n(\frac1p-\frac1q)}\|f\|_p$ 与 $\|\nabla f\|_p\le CR\|f\|_p$。

### 解

**第一步：把频率局部化写成卷积恒等式。** 取 $\chi\in C_c^\infty$ 在 $|\xi|\le1$ 上为 $1$。则 $\hat f(\xi)=\chi(\xi/R)\hat f(\xi)$，即 $f=f*\chi_R$，其中 $\chi_R(x)=R^n\check\chi(Rx)$。

**第二步：Young 不等式。** 取 $r$ 使 $1+\frac1q=\frac1p+\frac1r$（因为 $p\le q$，有 $1\le r\le\infty$）。则 $\|f\|_q\le\|f\|_p\|\chi_R\|_r$，而

$$\|\chi_R\|_r=R^{n}\cdot R^{-n/r}\|\check\chi\|_r=R^{n(1-\frac1r)}\|\check\chi\|_r=R^{n(\frac1p-\frac1q)}\|\check\chi\|_r.$$

**第三步：导数。** $\partial_kf=f*\partial_k\chi_R$，$\partial_k\chi_R(x)=R^{n+1}(\partial_k\check\chi)(Rx)$ 的 $L^1$ 范数是 $R\|\partial_k\check\chi\|_1$，故 $\|\nabla f\|_p\le CR\|f\|_p$。

常数只依赖于 $n$ 与 $\chi$。指数 $n(\frac1p-\frac1q)$ 也可以由量纲看出：频率 $\lesssim R$ 的函数最多集中到体积 $R^{-n}$ 的球上，此时 $\|f\|_q/\|f\|_p\approx R^{n(\frac1p-\frac1q)}$。

## 例 2：用二进分解证明 Sobolev 嵌入 $H^s\subset L^\infty$

设 $s>\frac n2$。证明 $\|f\|_\infty\le C\|f\|_{H^s(\R^n)}$，其中 $\|f\|_{H^s}=\|(1+|\xi|^2)^{s/2}\hat f\|_2$。

### 解

**第一步：分解。** $f=P_{\le0}f+\sum_{j\ge1}P_jf$。

**第二步：逐块用 Bernstein 不等式（$p=2$，$q=\infty$）。** $\|P_{\le0}f\|_\infty\le C\|f\|_2$，$\|P_jf\|_\infty\le C2^{jn/2}\|P_jf\|_2$。

**第三步：把 $H^s$ 范数塞进去再用 Cauchy–Schwarz 不等式。**

$$\sum_{j\ge1}2^{jn/2}\|P_jf\|_2=\sum_{j\ge1}2^{-j(s-\frac n2)}\cdot2^{js}\|P_jf\|_2\le\Big(\sum_{j\ge1}2^{-2j(s-\frac n2)}\Big)^{1/2}\Big(\sum_{j\ge1}2^{2js}\|P_jf\|_2^2\Big)^{1/2}.$$

第一个因子因 $s>\frac n2$ 而有限。第二个因子：在 $\psi(2^{-j}\cdot)$ 的支集上 $2^{js}\le C(1+|\xi|^2)^{s/2}$，再用几乎正交性，它不超过 $C\|f\|_{H^s}$。

$s=\frac n2$ 时几何级数恰好发散，嵌入也确实失败（$H^{n/2}\not\subset L^\infty$）：二进分解把“临界情形差一个对数”这件事表现得一目了然——每个二进块贡献同样大小，而块数无穷。

# 易错点

- 认为平方函数估计对 $p=1$、$p=\infty$ 也成立。端点处要换成 Hardy 空间 $H^1$ 与 BMO。
- 用锐利的特征函数 $\mathbf 1_{\{2^j\le|\xi|<2^{j+1}\}}$ 代替光滑截断。$n\ge2$ 时这样的环形截断不是 $L^p$ 有界的（$p\ne2$），整个理论会崩溃；一维时锐利截断可行，但需要 Hilbert 变换的 $L^p$ 有界性。
- 把 Bernstein 不等式的方向弄反。频率 $\lesssim R$ 的函数满足 $\|f\|_q\lesssim R^{n(\frac1p-\frac1q)}\|f\|_p$（$p\le q$），反方向没有这样的估计；反向的导数估计 $\|f\|_p\lesssim R^{-1}\|\nabla f\|_p$ 要求频率支在**环**上，对球不成立（常数函数是反例的极限情形）。
- 以为“乘子有界”就是 $L^p$ 乘子。有界只保证 $L^2$ 有界；Mikhlin 条件要求导数按 $|\xi|^{-|\alpha|}$ 衰减。$e^{i|\xi|}$ 模长为 $1$，却不是 $L^p$ 乘子（$n\ge2$，$p\ne2$）。
- 把 $P_j$ 当作正交投影。$P_j^2\ne P_j$，相邻的块在频率上有重叠，只有“几乎正交”。

# 题库

## [fill] 难度2
设 $f\in L^2(\R^3)$ 的 Fourier 变换支在球 $\{|\xi|\le R\}$ 内。Bernstein 不等式给出 $\|f\|_\infty\le CR^{a}\|f\|_2$，其中 $a=$ ____

= 3/2

### 解析
指数为 $n(\frac1p-\frac1q)=3(\frac12-0)=\frac32$。可以用伸缩检验：$f(x)\to f(Rx)$ 使 $\|f\|_\infty$ 不变，$\|f\|_2$ 乘以 $R^{-3/2}$。

## [tf] 难度2
Littlewood–Paley 平方函数估计 $c_p\|f\|_p\le\|Sf\|_p\le C_p\|f\|_p$ 对一切 $1\le p\le\infty$ 成立。

= 错

### 解析
只对 $1<p<\infty$ 成立。证明依赖 Calderón–Zygmund 理论（乘子 $\sum\varepsilon_j\psi(2^{-j}\xi)$ 的 $L^p$ 有界性），在 $p=1$ 与 $p=\infty$ 处失效；端点的替代是 $\|Sf\|_1\approx\|f\|_{H^1}$（Hardy 空间）。

## [fill] 难度2
在 $\R^5$ 上，Mikhlin 乘子定理要求对一切 $|\alpha|\le k$ 成立 $|\partial^\alpha m(\xi)|\le A|\xi|^{-|\alpha|}$，其中 $k=\lfloor n/2\rfloor+1=$ ____

= 3

### 解析
$\lfloor5/2\rfloor+1=2+1=3$。需要的导数阶数是“严格大于 $\frac n2$ 的最小整数”：证明里要把乘子的 $L^2$ 导数估计换成核的 $L^1$ 估计，Cauchy–Schwarz 不等式中 $\int(1+|x|)^{-2k}\dd x$ 收敛恰好要求 $k>\frac n2$。

## [choice] 难度3
在 $\R^2$ 上，下列哪一个函数**不是**对一切 $1<p<\infty$ 都成立的 $L^p$ Fourier 乘子？

- ( ) $\dfrac{\xi_1\xi_2}{|\xi|^2}$
- ( ) $|\xi|^{i}$
- ( ) $\mathbf 1_{\{\xi_1>0\}}$
- (x) $\mathbf 1_{\{|\xi|\le1\}}$

### 解析
$\frac{\xi_1\xi_2}{|\xi|^2}$ 与 $|\xi|^i$ 满足 Mikhlin 条件。半平面的特征函数等于 $\frac12(I+iH_1)$ 的乘子，其中 $H_1$ 是沿 $x_1$ 方向的 Hilbert 变换（乘子 $-i\operatorname{sgn}\xi_1$），在 $L^p$ 上有界。圆盘的特征函数是 Fefferman 球乘子定理的主角：在维数 $n\ge2$ 时它只在 $p=2$ 时有界，原因是圆周是弯的，可以用 Besicovitch 集构造反例。

## [multi] 难度3
下列函数中，在 $\R^n\setminus\{0\}$ 上满足 Mikhlin 条件 $|\partial^\alpha m(\xi)|\le A_\alpha|\xi|^{-|\alpha|}$（对一切 $\alpha$）的有

- (x) $\dfrac{\xi_1}{|\xi|}$
- (x) $|\xi|^{2i}$
- ( ) $e^{i|\xi|}$
- (x) $\dfrac{|\xi|^2}{1+|\xi|^2}$

### 解析
零次齐次且在原点外光滑的函数，其 $\alpha$ 阶导数是 $-|\alpha|$ 次齐次的，自动满足条件，所以 $\frac{\xi_1}{|\xi|}$ 成立；$|\xi|^{2i}=e^{2i\ln|\xi|}$ 的模为 $1$，每求一次导数多出一个 $|\xi|^{-1}$，成立。$\frac{|\xi|^2}{1+|\xi|^2}=1-\frac{1}{1+|\xi|^2}$：$|\xi|\le1$ 时各阶导数有界而 $|\xi|^{-|\alpha|}\ge1$；$|\xi|\ge1$ 时 $\partial^\alpha(1+|\xi|^2)^{-1}=O(|\xi|^{-2-|\alpha|})$，成立。$e^{i|\xi|}$ 不满足：$\partial_1e^{i|\xi|}=i\frac{\xi_1}{|\xi|}e^{i|\xi|}$ 的模可以等于 $1$，$|\xi|\to\infty$ 时不被 $A|\xi|^{-1}$ 控制。

## [tf] 难度3
设 $\psi\ge0$ 如讲解中构造，$\sum_j\psi(2^{-j}\xi)=1$（$\xi\ne0$）。则对一切 $f\in L^2(\R^n)$ 有 $\frac12\|f\|_2^2\le\sum_j\|P_jf\|_2^2\le\|f\|_2^2$。

= 对

### 解析
由 Plancherel 定理，$\sum_j\|P_jf\|_2^2=\int\big(\sum_j\psi(2^{-j}\xi)^2\big)|\hat f(\xi)|^2\dd\xi$。对固定的 $\xi\ne0$，至多两个相邻的项非零，设为 $a,b\ge0$，$a+b=1$。则 $a^2+b^2\le(a+b)^2=1$，且 $a^2+b^2\ge\frac12(a+b)^2=\frac12$。

## [open] 难度4
设 $1\le p\le\infty$，$\operatorname{supp}\hat f\subset\{\frac R2\le|\xi|\le2R\}$。证明反向 Bernstein 不等式 $\|f\|_p\le CR^{-1}\|\nabla f\|_p$，其中 $C$ 只依赖于维数。并说明为什么只假设 $\operatorname{supp}\hat f\subset\{|\xi|\le2R\}$ 时结论不成立。

### 解析
取 $\tilde\psi\in C_c^\infty(\R^n\setminus\{0\})$ 在环 $\{\frac12\le|\xi|\le2\}$ 上为 $1$。在 $\hat f$ 的支集上 $\tilde\psi(\xi/R)=1$。利用 $\widehat{\partial_kf}=2\pi i\xi_k\hat f$ 与恒等式 $\sum_k\frac{\xi_k}{2\pi i|\xi|^2}\cdot2\pi i\xi_k=1$，

$$\hat f(\xi)=\sum_{k=1}^n\eta_k(\xi/R)\,R^{-1}\,\widehat{\partial_kf}(\xi),\qquad\eta_k(\xi)=\frac{\xi_k}{2\pi i|\xi|^2}\tilde\psi(\xi).$$

这里用到 $\frac{\xi_k}{|\xi|^2}=R^{-1}\frac{(\xi/R)_k}{|\xi/R|^2}$。因为 $\tilde\psi$ 的支集避开原点，$\eta_k\in C_c^\infty$，故 $\check\eta_k\in\mathcal S\subset L^1$。于是

$$f=R^{-1}\sum_k\partial_kf*\big(R^n\check\eta_k(R\cdot)\big),$$

由 Young 不等式，$\|f\|_p\le R^{-1}\sum_k\|\check\eta_k\|_1\|\partial_kf\|_p\le CR^{-1}\|\nabla f\|_p$。

若只假设频率支在球内，结论不成立：取 $g\in\mathcal S$，$\operatorname{supp}\hat g\subset\{|\xi|\le1\}$，令 $f_\lambda(x)=g(\lambda x)$（$0<\lambda<1$）。则 $\operatorname{supp}\hat f_\lambda\subset\{|\xi|\le\lambda\}\subset\{|\xi|\le2R\}$（取 $R=1$），而 $\|\nabla f_\lambda\|_p/\|f_\lambda\|_p=\lambda\|\nabla g\|_p/\|g\|_p\to0$。证明失效之处在于 $\frac{\xi_k}{|\xi|^2}$ 在原点有奇性，无法用光滑紧支函数截出。

## [open] 难度5
承认 Mikhlin 乘子定理与 Khintchine 不等式：对独立的随机符号 $\varepsilon_j$（各以概率 $\frac12$ 取 $\pm1$）与复数列 $(a_j)$，$A_p\big(\sum_j|a_j|^2\big)^{p/2}\le\mathbb E\big|\sum_j\varepsilon_ja_j\big|^p\le B_p\big(\sum_j|a_j|^2\big)^{p/2}$。证明 $\|Sf\|_p\le C_p\|f\|_p$（$1<p<\infty$）。

### 解析
**第一步：一致的乘子估计。** 对任意有限符号列 $\varepsilon=(\varepsilon_j)_{|j|\le N}$，令 $m_\varepsilon(\xi)=\sum_{|j|\le N}\varepsilon_j\psi(2^{-j}\xi)$。对固定的 $\xi$，和式中至多两项非零（$2^j\approx|\xi|$），而

$$\big|\partial^\alpha[\psi(2^{-j}\xi)]\big|=2^{-j|\alpha|}|(\partial^\alpha\psi)(2^{-j}\xi)|\le C_\alpha|\xi|^{-|\alpha|},$$

因为在支集上 $2^{-j}\le2|\xi|^{-1}$。所以 $|\partial^\alpha m_\varepsilon(\xi)|\le2C_\alpha|\xi|^{-|\alpha|}$，常数与 $\varepsilon$、$N$ 无关。由 Mikhlin 定理，

$$\Big\|\sum_{|j|\le N}\varepsilon_jP_jf\Big\|_p\le C_p\|f\|_p,\qquad C_p\text{ 与 }\varepsilon,N\text{ 无关}.$$

**第二步：随机化。** 把上式两边取 $p$ 次方，对独立随机符号取期望，并用 Fubini 定理交换期望与对 $x$ 的积分：

$$\int_{\R^n}\mathbb E\Big|\sum_{|j|\le N}\varepsilon_jP_jf(x)\Big|^p\dd x\le C_p^p\|f\|_p^p.$$

**第三步：Khintchine 不等式。** 对每个固定的 $x$，取 $a_j=P_jf(x)$，下界给出

$$A_p\Big(\sum_{|j|\le N}|P_jf(x)|^2\Big)^{p/2}\le\mathbb E\Big|\sum_{|j|\le N}\varepsilon_jP_jf(x)\Big|^p.$$

积分得 $\big\|\big(\sum_{|j|\le N}|P_jf|^2\big)^{1/2}\big\|_p\le A_p^{-1/p}C_p\|f\|_p$。令 $N\to\infty$，由单调收敛定理即得 $\|Sf\|_p\le C_p'\|f\|_p$。

这个论证的精神是：既然任意符号组合 $\sum\pm P_jf$ 都一致有界，各块之间就不存在可被利用的相位相消，$f$ 的大小只能由平方和决定。
