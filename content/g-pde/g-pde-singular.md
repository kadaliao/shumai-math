---
id: g-pde-singular
summary: 用 Calderón–Zygmund 分解证明 Hilbert 变换等奇异积分的 $L^p$ 有界性，并引入 BMO。
---

# 直觉

位势理论里处处出现这样的问题：已知 $\Delta u=f\in L^p$，能否断言 $u$ 的**每一个**二阶导数 $\partial_j\partial_ku$ 都属于 $L^p$？在频率一侧，$\widehat{\partial_j\partial_ku}=\frac{\xi_j\xi_k}{|\xi|^2}\widehat{\Delta u}$，乘子 $\frac{\xi_j\xi_k}{|\xi|^2}$ 有界，所以 $p=2$ 时由 Plancherel 定理答案是肯定的。可是 $p\ne2$ 时没有 Plancherel 定理可用。回到物理空间，这个乘子对应与核 $K(x)\sim\Omega(x/|x|)\,|x|^{-n}$ 的卷积（$j=k$ 时还要加上恒等算子的常数倍），而 $|x|^{-n}$ 在原点**恰好不可积**（在无穷远也不可积）：Young 不等式毫无用处，$\int K(x-y)f(y)\dd y$ 甚至不绝对收敛。

这类算子之所以有意义，靠的是**抵消**：核在球面上的平均为零，正负部分相消，积分在主值意义下收敛。一维的原型是 Hilbert 变换，核为 $\frac{1}{\pi x}$。Calderón 与 Zygmund 的发现是，只需要两样东西——一个来自抵消的 $L^2$ 估计，加上核在对角线之外的一点光滑性——就能推出全部 $1<p<\infty$ 的 $L^p$ 有界性。

证明的关键工具是 Calderón–Zygmund 分解：在高度 $\lambda$ 处把 $f$ 劈成有界的“好”部分 $g$（用 $L^2$ 理论处理）与支在一族小方体上、积分为零的“坏”部分 $b$（用核的光滑性处理：远离方体看，一个平均为零的小团块几乎不可见）。端点 $p=1,\infty$ 处有界性确实失败，替代品分别是弱 $L^1$ 与 BMO。

# 讲解

## Hilbert 变换与 Riesz 变换

沿用约定 $\hat f(\xi)=\int f(x)e^{-2\pi ix\cdot\xi}\dd x$。对 $f\in\mathcal S(\R)$，

$$Hf(x)=\frac1\pi\,\mathrm{p.v.}\int_\R\frac{f(y)}{x-y}\dd y=\lim_{\varepsilon\to0}\frac1\pi\int_{|x-y|>\varepsilon}\frac{f(y)}{x-y}\dd y.$$

由 $\widehat{\mathrm{p.v.}\frac1x}=-\pi i\operatorname{sgn}\xi$ 得 $\widehat{Hf}(\xi)=-i\operatorname{sgn}(\xi)\hat f(\xi)$。因此

- $\|Hf\|_2=\|f\|_2$，$H^2=-I$，$H^*=-H$；
- $H$ 与平移、正伸缩可交换（乘子是零次齐次的）；
- 若 $f$ 是实值的，$f+iHf$ 是上半平面内某个解析函数的边值：$H$ 把调和函数的边值变成共轭调和函数的边值。

高维的类比是 **Riesz 变换** $R_j$（$j=1,\dots,n$）：

$$\widehat{R_jf}(\xi)=-i\frac{\xi_j}{|\xi|}\hat f(\xi),\qquad R_jf(x)=c_n\,\mathrm{p.v.}\int\frac{x_j-y_j}{|x-y|^{n+1}}f(y)\dd y,\quad c_n=\frac{\Gamma(\frac{n+1}{2})}{\pi^{(n+1)/2}}.$$

它们满足 $\sum_jR_j^2=-I$ 与 $\partial_j\partial_ku=-R_jR_k\Delta u$（见例 3）。

## Calderón–Zygmund 分解

> **定理** 设 $f\in L^1(\R^n)$，$\lambda>0$。存在分解 $f=g+b$，$b=\sum_jb_j$，以及内部两两不交的二进方体 $Q_j$，使得
> 1. $|g|\le2^n\lambda$ 几乎处处，$\|g\|_1\le\|f\|_1$；
> 2. $\operatorname{supp}b_j\subset Q_j$，$\int b_j=0$，$\|b_j\|_1\le2\int_{Q_j}|f|$；
> 3. $\sum_j|Q_j|\le\dfrac{1}{\lambda}\|f\|_1$。

**构造（停时论证）** 把 $\R^n$ 分成边长足够大的二进方体，使每个方体上 $|f|$ 的平均值不超过 $\lambda$。把每个方体二等分各边得到 $2^n$ 个子方体；若子方体 $Q$ 上的平均值 $>\lambda$ 就选中它并停止，否则继续细分。被选中的 $Q_j$ 满足

$$\lambda<\frac{1}{|Q_j|}\int_{Q_j}|f|\le2^n\lambda$$

（右边因为它的父方体没被选中）。令 $g=f$ 于 $\R^n\setminus\bigcup Q_j$，$g=\frac{1}{|Q_j|}\int_{Q_j}f$ 于 $Q_j$；$b_j=(f-\frac{1}{|Q_j|}\int_{Q_j}f)\mathbf 1_{Q_j}$。在 $\bigcup Q_j$ 之外，每一点都落在一列收缩的、平均值不超过 $\lambda$ 的方体里，由 Lebesgue 微分定理 $|f|\le\lambda$ 几乎处处。

## Calderón–Zygmund 定理

设 $T$ 是 $L^2(\R^n)$ 上的有界线性算子，并存在定义于 $\{x\ne y\}$ 的核 $K$，使得对有紧支集的 $f\in L^2$ 及 $x\notin\operatorname{supp}f$ 有 $Tf(x)=\int K(x,y)f(y)\dd y$。称 $K$ 满足 **Hörmander 条件**，若

$$\int_{|x-y|\ge2|y-y'|}|K(x,y)-K(x,y')|\dd x\le A\qquad\text{对一切 }y\ne y'.$$

标准核条件 $|K(x,y)|\le A|x-y|^{-n}$、$|\nabla_yK(x,y)|\le A|x-y|^{-n-1}$ 蕴含 Hörmander 条件。

> **定理（Calderón–Zygmund）** 在上述假设下，$T$ 是弱 $(1,1)$ 型的；从而对 $1<p\le2$ 是 $L^p$ 有界的。若 $K$ 关于第一个变量也满足相应的 Hörmander 条件（例如卷积核 $K(x-y)$ 满足梯度条件），则由对偶，$T$ 对一切 $1<p<\infty$ 是 $L^p$ 有界的，$\|T\|_{p\to p}\le C_n(A+\|T\|_{2\to2})\max(p,\tfrac{1}{p-1})$。

**证明梗概** 对 $f$ 在高度 $\lambda$ 作分解 $f=g+b$。

- 好部分：$\|g\|_2^2\le2^n\lambda\|g\|_1\le2^n\lambda\|f\|_1$，由 Chebyshev 不等式与 $L^2$ 有界性，$|\{|Tg|>\lambda/2\}|\le\frac{C}{\lambda}\|f\|_1$。
- 坏部分：把每个 $Q_j$ 以其中心 $c_j$ 为中心放大 $2\sqrt n$ 倍得 $Q_j^*$，例外集 $\Omega^*=\bigcup Q_j^*$ 的测度 $\le\frac{C}{\lambda}\|f\|_1$。在 $\Omega^*$ 之外，利用 $\int b_j=0$ 写 $Tb_j(x)=\int[K(x,y)-K(x,c_j)]b_j(y)\dd y$，Hörmander 条件给出 $\int_{\R^n\setminus Q_j^*}|Tb_j|\le A\|b_j\|_1$，求和后再用 Chebyshev 不等式。

弱 $(1,1)$ 与 $L^2$ 有界性经 Marcinkiewicz 插值给出 $1<p\le2$；转置算子的核是 $K(y,x)$，对它重复论证并取对偶得到 $2\le p<\infty$。

**端点失效。** $H\mathbf 1_{[a,b]}(x)=\frac1\pi\ln\Big|\frac{x-a}{x-b}\Big|$（例 1）：它在 $a,b$ 处无界，在无穷远处像 $\frac{b-a}{\pi x}$，不可积。所以 $H$ 既不是 $L^\infty\to L^\infty$ 也不是 $L^1\to L^1$ 有界的。

## 有界平均振动空间 BMO

对 $f\in L^1_{\mathrm{loc}}(\R^n)$，记 $f_Q=\frac{1}{|Q|}\int_Qf$，

$$\|f\|_{BMO}=\sup_Q\frac{1}{|Q|}\int_Q|f-f_Q|\dd x,$$

上确界取遍所有方体。常数的 BMO 半范数为零，BMO 是模去常数后的 Banach 空间。实用判据：若对每个 $Q$ 存在常数 $a_Q$ 使 $\frac{1}{|Q|}\int_Q|f-a_Q|\le C$，则 $\|f\|_{BMO}\le2C$。

- $L^\infty\subsetneq BMO$：$\|f\|_{BMO}\le2\|f\|_\infty$，而 $\ln|x|\in BMO\setminus L^\infty$。
- **John–Nirenberg 不等式**：存在只依赖于 $n$ 的 $c_1,c_2$ 使 $|\{x\in Q:|f-f_Q|>\lambda\}|\le c_1|Q|\exp\!\big(-c_2\lambda/\|f\|_{BMO}\big)$。于是 BMO 函数局部属于一切 $L^p$（$p<\infty$），奇性至多是对数型的。
- 满足标准核条件的 Calderón–Zygmund 算子把 $L^\infty$ 有界地映入 BMO；这是 $L^\infty$ 端点的正确替代。
- BMO 是 Hardy 空间 $H^1$ 的对偶（C. Fefferman），并且在插值中可以代替 $L^\infty$：$L^2\to L^2$ 且 $L^\infty\to BMO$ 有界的线性算子对 $2<p<\infty$ 是 $L^p$ 有界的。

# 例题

## 例 1：区间特征函数的 Hilbert 变换

计算 $H\mathbf 1_{[a,b]}$，并说明 $H$ 在 $L^1$ 与 $L^\infty$ 上都无界。

### 解

对 $x\notin[a,b]$，积分没有奇性：

$$H\mathbf 1_{[a,b]}(x)=\frac1\pi\int_a^b\frac{\dd y}{x-y}=\frac1\pi\Big[-\ln|x-y|\Big]_{y=a}^{y=b}=\frac1\pi\ln\Big|\frac{x-a}{x-b}\Big|.$$

对 $a<x<b$，主值积分去掉对称区间 $(x-\varepsilon,x+\varepsilon)$，两侧的 $\ln\varepsilon$ 抵消，结果是同一个公式。

- $\mathbf 1_{[a,b]}\in L^\infty$，但 $H\mathbf 1_{[a,b]}$ 在 $x\to a$、$x\to b$ 时对数发散，所以 $H$ 不把 $L^\infty$ 映入 $L^\infty$。发散是对数型的，与 $H:L^\infty\to BMO$ 相符。
- $\mathbf 1_{[a,b]}\in L^1$，而 $|x|\to\infty$ 时 $\ln|\frac{x-a}{x-b}|=\ln|1+\frac{b-a}{x-b}|\approx\frac{b-a}{x}$，$H\mathbf 1_{[a,b]}\approx\frac{b-a}{\pi x}$ 不可积。原因很清楚：远处看，$f$ 像质量为 $\int f$ 的点质量，$Hf\approx\frac{\int f}{\pi x}$；只有 $\int f=0$ 时才有更快的衰减。这正是 CZ 分解要让坏部分积分为零的理由。

## 例 2：一个具体的 Calderón–Zygmund 分解

在 $\R$ 上对 $f=\mathbf 1_{[0,1)}$ 在高度 $\lambda=\frac14$ 作 Calderón–Zygmund 分解。

### 解

$f$ 在二进区间 $[0,2^k)$ 上的平均值是 $2^{-k}$（$k\ge0$），在不含于 $[0,\infty)$ 的二进区间上平均值为 $0$。

**找被选中的区间。** 从足够大的区间出发向下细分。$[0,4)$ 上的平均值是 $\frac14$，不大于 $\lambda$，继续细分；它的子区间 $[0,2)$ 上平均值 $\frac12>\frac14$，被选中并停止；另一个子区间 $[2,4)$ 上平均值为 $0$，其后代永远不会被选中。所以只有一个 $Q_1=[0,2)$。

**写出分解。** $g=\frac12\mathbf 1_{[0,2)}$，$b=f-g=\frac12\mathbf 1_{[0,1)}-\frac12\mathbf 1_{[1,2)}$。

**核对三条性质。** $|g|\le\frac12=2^1\lambda$，$\|g\|_1=1=\|f\|_1$；$\int b=0$，$\|b\|_1=1\le2\int_{Q_1}|f|=2$；$|Q_1|=2\le\frac{1}{\lambda}\|f\|_1=4$。

注意被选中的区间比 $f$ 的支集大：分解只关心“平均值超过 $\lambda$ 的最大二进区间”，不关心 $f$ 本身的形状。

## 例 3：二阶导数的 $L^p$ 估计

证明：对 $1<p<\infty$ 存在常数 $C=C(n,p)$，使一切 $u\in\mathcal S(\R^n)$ 满足 $\|\partial_j\partial_ku\|_p\le C\|\Delta u\|_p$。

### 解

**第一步：在频率一侧比较。** $\widehat{\partial_j\partial_ku}=(2\pi i\xi_j)(2\pi i\xi_k)\hat u=-4\pi^2\xi_j\xi_k\hat u$，$\widehat{\Delta u}=-4\pi^2|\xi|^2\hat u$，所以

$$\widehat{\partial_j\partial_ku}=\frac{\xi_j\xi_k}{|\xi|^2}\widehat{\Delta u}=-\Big(-i\frac{\xi_j}{|\xi|}\Big)\Big(-i\frac{\xi_k}{|\xi|}\Big)\widehat{\Delta u},$$

即 $\partial_j\partial_ku=-R_jR_k\Delta u$。

**第二步：用 Calderón–Zygmund 定理。** $R_j$ 在 $L^2$ 上有界（乘子的模不超过 $1$），其核 $c_n\frac{x_j}{|x|^{n+1}}$ 是 $-n$ 次齐次的、在原点之外光滑，满足标准核条件。于是 $R_j$ 对 $1<p<\infty$ 是 $L^p$ 有界的，$\|\partial_j\partial_ku\|_p\le\|R_j\|_{p\to p}\|R_k\|_{p\to p}\|\Delta u\|_p$。

$p=1$ 与 $p=\infty$ 时结论不成立：存在 $u$ 使 $\Delta u$ 有界（甚至连续）而 $\partial_1\partial_2u$ 无界。这是椭圆正则性理论里“$L^p$ 估计只对 $1<p<\infty$ 成立、Hölder 估计要求 $0<\alpha<1$”的根源。

# 易错点

- 把主值积分当作绝对收敛的积分处理。$\frac{1}{x}$ 在原点和无穷远都不可积，Young 不等式、Minkowski 不等式不能直接用；有界性来自抵消。
- 以为 $L^p$ 有界性对 $1\le p\le\infty$ 都成立。端点处只有 $L^1\to L^{1,\infty}$ 与 $L^\infty\to BMO$。
- 认为 Calderón–Zygmund 定理“证明”了 $L^2$ 有界性。$L^2$ 有界性是**假设**，需要另外的论证（卷积型用 Plancherel 定理；非卷积型要用 Cotlar 引理或 $T(1)$ 定理）。
- 认为 BMO 对“截断”封闭。$\ln|x|\in BMO(\R)$，但 $\mathbf 1_{(0,\infty)}(x)\ln|x|\notin BMO$；BMO 也不是代数。
- CZ 分解里漏掉 $\int b_j=0$。没有消失矩，坏部分在远处的贡献像 $|x|^{-n}$ 一样不可积，估计无法闭合。

# 题库

## [choice] 难度2
关于 $\R$ 上的 Hilbert 变换 $H$，下列说法中**错误**的是

- ( ) 对 $f\in L^2$ 有 $H(Hf)=-f$
- ( ) $\|Hf\|_2=\|f\|_2$
- ( ) $H$ 与平移算子可交换
- (x) $H$ 把 $L^1(\R)$ 有界地映入 $L^1(\R)$

### 解析
乘子 $-i\operatorname{sgn}\xi$ 的模为 $1$、平方为 $-1$，所以 $H$ 在 $L^2$ 上等距且 $H^2=-I$；Fourier 乘子算子都与平移交换。$H$ 在 $L^1$ 上无界：$H\mathbf 1_{[a,b]}(x)\approx\frac{b-a}{\pi x}$（$|x|\to\infty$）不可积。$L^1$ 端点只有弱型估计。

## [tf] 难度2
$L^\infty(\R^n)\subset BMO(\R^n)$，并且包含是严格的：$\ln|x|$ 属于 BMO 但无界。

= 对

### 解析
对有界函数，$\frac{1}{|Q|}\int_Q|f-f_Q|\le2\|f\|_\infty$。$\ln|x|$ 在每个方体上的平均振动一致有界（利用伸缩只改变一个加法常数），因此属于 BMO，但它在原点附近与无穷远处都无界。

## [fill] 难度2
在 $\R^3$ 中对 $f\in L^1$ 在高度 $\lambda$ 作 Calderón–Zygmund 分解，被选中的二进方体 $Q$ 满足 $\lambda<\frac{1}{|Q|}\int_Q|f|\le c\lambda$，其中 $c=$ ____

= 8

### 解析
$Q$ 的父方体 $\tilde Q$ 没有被选中，$\int_{\tilde Q}|f|\le\lambda|\tilde Q|=2^n\lambda|Q|$，所以 $\frac{1}{|Q|}\int_Q|f|\le2^n\lambda$。$n=3$ 时 $c=8$。

## [choice] 难度3
$H\mathbf 1_{[-1,1]}(3)$ 的值是

- (x) $\dfrac{\ln2}{\pi}$
- ( ) $-\dfrac{\ln2}{\pi}$
- ( ) $\dfrac{\ln2}{2\pi}$
- ( ) $\dfrac{2}{3\pi}$

### 解析
$x=3$ 在区间之外，$H\mathbf 1_{[-1,1]}(3)=\frac1\pi\int_{-1}^1\frac{\dd y}{3-y}=\frac1\pi\big[-\ln(3-y)\big]_{-1}^{1}=\frac1\pi(\ln4-\ln2)=\frac{\ln2}{\pi}$。被积函数为正，结果必为正；$\frac{2}{3\pi}$ 是把核近似成常数 $\frac{1}{3}$ 的结果。

## [multi] 难度3
设 $T$ 是满足标准核条件的卷积型 Calderón–Zygmund 算子（例如 Riesz 变换）。对下列哪些 $p$，$T$ 必为 $L^p(\R^n)\to L^p(\R^n)$ 有界？

- ( ) $p=1$
- (x) $p=\frac32$
- (x) $p=7$
- ( ) $p=\infty$

### 解析
Calderón–Zygmund 定理给出 $1<p<\infty$ 的全部范围。$p=1$ 时只有弱 $(1,1)$ 型，$p=\infty$ 时只有 $L^\infty\to BMO$；Hilbert 变换作用在区间特征函数上同时给出两个端点的反例。

## [tf] 难度4
若 $f\in BMO(\R)$，则 $\mathbf 1_{(0,\infty)}f\in BMO(\R)$。

= 错

### 解析
取 $f=\ln|x|\in BMO$，$F=\mathbf 1_{(0,\infty)}\ln|x|$。在区间 $I=(-\varepsilon,\varepsilon)$ 上，$F_I=\frac{1}{2\varepsilon}\int_0^\varepsilon\ln x\dd x=\frac12(\ln\varepsilon-1)$，而 $F$ 在左半区间为 $0$，所以 $\frac{1}{|I|}\int_I|F-F_I|\ge\frac{1}{2\varepsilon}\int_{-\varepsilon}^0|F_I|=\frac14|\ln\varepsilon-1|\to\infty$。$\ln|x|$ 之所以属于 BMO，靠的是原点两侧的对称；截掉一半就破坏了它。

## [open] 难度4
证明 $\ln|x|\in BMO(\R)$。

### 解析
先注意一个判据：若对区间 $I$ 存在常数 $a_I$ 使 $\frac{1}{|I|}\int_I|f-a_I|\le C$，则 $|f_I-a_I|\le C$，从而 $\frac{1}{|I|}\int_I|f-f_I|\le2C$。所以只需对每个区间找一个合适的常数。

设 $f(x)=\ln|x|$，$I$ 是以 $c$ 为中心、半径 $r>0$ 的区间。作变量替换 $x=ry$：

$$\frac{1}{|I|}\int_I\big|\ln|x|-a\big|\dd x=\frac12\int_{c/r-1}^{c/r+1}\big|\ln|y|-(a-\ln r)\big|\dd y.$$

伸缩只把 $f$ 改变一个常数，所以只需考虑 $r=1$ 的区间 $I=[c-1,c+1]$，且由偶性可设 $c\ge0$。

情形一：$0\le c\le2$。取 $a_I=0$，$\frac12\int_{c-1}^{c+1}|\ln|y||\dd y\le\frac12\int_{-3}^{3}|\ln|y||\dd y=:C_1<\infty$（对数奇性可积）。

情形二：$c>2$。取 $a_I=\ln c$。对 $y\in I$ 有 $\frac{y}{c}\in[1-\frac1c,1+\frac1c]\subset[\frac12,\frac32]$，故 $|\ln y-\ln c|\le\ln2$，平均振动不超过 $\ln2$。

综上 $\|\ln|x|\|_{BMO}\le2\max(C_1,\ln2)<\infty$。

## [open] 难度5
设 $T$ 在 $L^2(\R^n)$ 上有界，其核满足 Hörmander 条件（常数 $A$）。利用 Calderón–Zygmund 分解证明：对 $f\in L^1\cap L^2$ 与 $\lambda>0$，$|\{|Tf|>\lambda\}|\le\dfrac{C}{\lambda}\|f\|_1$，其中 $C$ 只依赖于 $n$、$A$、$\|T\|_{2\to2}$。

### 解析
在高度 $\lambda$ 作分解 $f=g+b$，$b=\sum_jb_j$。因为 $|Tf|\le|Tg|+|Tb|$，

$$|\{|Tf|>\lambda\}|\le|\{|Tg|>\lambda/2\}|+|\{|Tb|>\lambda/2\}|.$$

**好部分。** $|g|\le2^n\lambda$ 且 $\|g\|_1\le\|f\|_1$，故 $\|g\|_2^2\le2^n\lambda\|f\|_1$。由 Chebyshev 不等式，

$$|\{|Tg|>\lambda/2\}|\le\frac{4}{\lambda^2}\|Tg\|_2^2\le\frac{4\|T\|_{2\to2}^2}{\lambda^2}\cdot2^n\lambda\|f\|_1=\frac{2^{n+2}\|T\|_{2\to2}^2}{\lambda}\|f\|_1.$$

**坏部分：例外集。** 设 $Q_j$ 的中心为 $c_j$、边长为 $\ell_j$，$Q_j^*$ 是同心放大 $2\sqrt n$ 倍的方体，$\Omega^*=\bigcup_jQ_j^*$。则

$$|\Omega^*|\le(2\sqrt n)^n\sum_j|Q_j|\le\frac{(2\sqrt n)^n}{\lambda}\|f\|_1.$$

**坏部分：例外集之外。** 若 $x\notin Q_j^*$、$y\in Q_j$，则 $|x-c_j|\ge\sqrt n\,\ell_j\ge2|y-c_j|$。因为 $x\notin\operatorname{supp}b_j$ 且 $\int b_j=0$，

$$Tb_j(x)=\int_{Q_j}\big[K(x,y)-K(x,c_j)\big]b_j(y)\dd y.$$

对 $x$ 在 $\R^n\setminus Q_j^*$ 上积分并交换次序，用 Hörmander 条件：

$$\int_{\R^n\setminus Q_j^*}|Tb_j(x)|\dd x\le\int_{Q_j}|b_j(y)|\int_{|x-c_j|\ge2|y-c_j|}|K(x,y)-K(x,c_j)|\dd x\,\dd y\le A\|b_j\|_1.$$

对 $j$ 求和（$f\in L^2$ 保证 $\sum_jb_j$ 在 $L^2$ 中收敛，$Tb=\sum_jTb_j$），并用 $\|b_j\|_1\le2\int_{Q_j}|f|$：

$$\int_{\R^n\setminus\Omega^*}|Tb|\dd x\le A\sum_j\|b_j\|_1\le2A\|f\|_1.$$

再用一次 Chebyshev 不等式，$|\{x\notin\Omega^*:|Tb(x)|>\lambda/2\}|\le\frac{4A}{\lambda}\|f\|_1$。

**合并。** $|\{|Tf|>\lambda\}|\le\frac{1}{\lambda}\big(2^{n+2}\|T\|_{2\to2}^2+(2\sqrt n)^n+4A\big)\|f\|_1$。由稠密性，$T$ 延拓为 $L^1\to L^{1,\infty}$ 的有界算子。
