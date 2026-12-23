---
id: g-pde-maximum
summary: 极值原理给出逐点比较，Schauder 与 De Giorgi–Nash–Moser 理论给出 Hölder 正则性。
---

# 直觉

一元函数在内部极大点处 $u'=0$、$u''\le0$。多元情形同样：内部极大点处梯度为零，Hesse 矩阵半负定，于是 $\Delta u\le0$，更一般地 $a^{ij}\partial_{ij}u\le0$（$a^{ij}$ 正定）。所以若方程强迫 $a^{ij}\partial_{ij}u>0$，解就**不可能有内部极大点**，最大值只能在边界上取到。这就是极值原理：一条完全初等、却只属于二阶椭圆（与抛物）方程的性质。它不需要任何积分，直接给出逐点的信息——解被边值控制、解的唯一性、两个解可以比较大小、可以用显式的“闸函数”夹住未知的解。

能量方法（上一个知识点）给出的是 $L^2$ 型的 Sobolev 正则性。极值原理这条线上的正则性理论以 Hölder 空间为舞台。Schauder 估计说：若系数与右端是 $C^\alpha$ 的，解就是 $C^{2,\alpha}$ 的，$0<\alpha<1$。其思想是“冻结系数”——在小球上把变系数算子看成常系数算子的小扰动，而 Hölder 连续性恰好量化了这个扰动有多小。端点 $\alpha=0$ 不行：$\Delta u$ 连续推不出 $u\in C^2$。

真正令人惊讶的是 De Giorgi、Nash、Moser 的定理：对散度型方程，即使系数只是有界可测的（没有任何连续性可供冻结），弱解仍然 Hölder 连续。这个结果解决了 Hilbert 第 19 问题，因为拟线性方程线性化之后的系数依赖于解本身的导数，事先只知道有界。

# 讲解

## 设定

设 $\Omega\subset\R^n$ 是有界开集，考虑非散度型算子

$$Lu=-a^{ij}(x)\partial_{ij}u+b^i(x)\partial_iu+c(x)u,$$

系数在 $\Omega$ 上连续有界，$a^{ij}=a^{ji}$，一致椭圆：$a^{ij}\xi_i\xi_j\ge\theta|\xi|^2$。若 $Lu\le0$ 称 $u$ 为**下解**，$Lu\ge0$ 称为**上解**。对 $L=-\Delta$，下解就是下调和函数（$\Delta u\ge0$）。

## 弱极值原理

> **定理** 设 $u\in C^2(\Omega)\cap C(\overline\Omega)$。
> 1. 若 $c\equiv0$ 且 $Lu\le0$，则 $\max_{\overline\Omega}u=\max_{\partial\Omega}u$。
> 2. 若 $c\ge0$ 且 $Lu\le0$，则 $\max_{\overline\Omega}u\le\max_{\partial\Omega}u^+$，其中 $u^+=\max(u,0)$。
>
> 对上解有相应的最小值结论（把 $u$ 换成 $-u$）。

**证明梗概（$c\equiv0$）** 先设严格不等式 $Lu<0$。若 $u$ 在内点 $x_0$ 取最大值，则 $\nabla u(x_0)=0$，$D^2u(x_0)\le0$。正定矩阵 $A=(a^{ij})$ 与半负定矩阵 $D^2u$ 的乘积的迹非正，故 $Lu(x_0)=-\operatorname{tr}(AD^2u)\ge0$，矛盾。一般情形用扰动 $u_\varepsilon=u+\varepsilon e^{\lambda x_1}$：$L(e^{\lambda x_1})=e^{\lambda x_1}(-\lambda^2a^{11}+\lambda b^1)\le\lambda e^{\lambda x_1}(-\lambda\theta+\|b\|_\infty)<0$（$\lambda$ 足够大），于是 $Lu_\varepsilon<0$，对 $u_\varepsilon$ 用已证的情形再令 $\varepsilon\to0$。

**$c$ 的符号是本质的。** $u=\sin x\sin y$ 在 $(0,\pi)^2$ 上满足 $-\Delta u-2u=0$，边界上为零而内部为正。$c<0$ 时上述结论一般不成立；只有较弱的“保号”形式（例 2 末尾）在 $-c$ 小于第一特征值时仍然成立。

直接推论：

- **比较原理**（$c\ge0$）：若 $Lu\le Lv$ 于 $\Omega$ 且 $u\le v$ 于 $\partial\Omega$，则 $u\le v$ 于 $\Omega$。
- **唯一性**（$c\ge0$）：Dirichlet 问题 $Lu=f$、$u|_{\partial\Omega}=g$ 在 $C^2(\Omega)\cap C(\overline\Omega)$ 中至多一个解。
- **先验估计**（$c\ge0$）：$\max_{\overline\Omega}|u|\le\max_{\partial\Omega}|u|+C\sup_\Omega|Lu|$，$C$ 依赖于 $\operatorname{diam}\Omega$、$\theta$、$\|b\|_\infty$；证明是与显式闸函数比较（例 1）。

## Hopf 引理与强极值原理

> **Hopf 引理** 设 $c\equiv0$，$Lu\le0$ 于 $\Omega$，$x_0\in\partial\Omega$ 满足 $u(x_0)>u(x)$（$\forall x\in\Omega$），且 $\Omega$ 在 $x_0$ 处满足内球条件（存在球 $B\subset\Omega$ 使 $x_0\in\partial B$），$u\in C^2(\Omega)\cap C^1(\overline\Omega)$。则外法向导数 $\dfrac{\partial u}{\partial\nu}(x_0)>0$。

平凡的结论是 $\frac{\partial u}{\partial\nu}\ge0$；引理的内容是**严格**不等号。证明用闸函数 $v=e^{-\lambda|x-y|^2}-e^{-\lambda r^2}$（$y$、$r$ 是内球的球心与半径）在环形区域上与 $u$ 比较。

> **强极值原理** 设 $\Omega$ **连通**，$c\equiv0$，$Lu\le0$。若 $u$ 在 $\Omega$ 的内点取到 $\max_{\overline\Omega}u$，则 $u$ 在 $\Omega$ 中恒为常数。（$c\ge0$ 时结论对**非负**的内部最大值成立。）

连通性不可少：强极值原理只在取到最大值的那个连通分支上给出常数。

## Hölder 空间与 Schauder 估计

对 $0<\alpha\le1$，$[u]_{\alpha;\Omega}=\sup_{x\ne y}\frac{|u(x)-u(y)|}{|x-y|^\alpha}$，$\|u\|_{C^{k,\alpha}}=\sum_{|\beta|\le k}\sup|\partial^\beta u|+\sum_{|\beta|=k}[\partial^\beta u]_\alpha$。

> **定理（Schauder 内估计）** 设 $0<\alpha<1$，$a^{ij},b^i,c\in C^\alpha(\Omega)$，$f\in C^\alpha(\Omega)$，$u\in C^{2,\alpha}(\Omega)$ 满足 $Lu=f$。则对 $\Omega'\Subset\Omega$，
> $$\|u\|_{C^{2,\alpha}(\Omega')}\le C\big(\|f\|_{C^\alpha(\Omega)}+\|u\|_{C^0(\Omega)}\big),$$
> $C$ 依赖于 $n,\alpha,\theta$、系数的 $C^\alpha$ 范数与 $\operatorname{dist}(\Omega',\partial\Omega)$。

> **定理（整体估计与可解性）** 若系数与 $f$ 属于 $C^\alpha(\overline\Omega)$，$\partial\Omega\in C^{2,\alpha}$，$g\in C^{2,\alpha}(\overline\Omega)$，$c\ge0$，则 Dirichlet 问题 $Lu=f$、$u|_{\partial\Omega}=g$ 有唯一解 $u\in C^{2,\alpha}(\overline\Omega)$，且 $\|u\|_{C^{2,\alpha}(\overline\Omega)}\le C(\|f\|_{C^\alpha}+\|g\|_{C^{2,\alpha}})$。

证明分三层：（一）对 $\Delta$ 用 Newton 位势的显式核直接估计二阶导数的 Hölder 半范数（核 $\partial_{ij}\Gamma$ 是 Calderón–Zygmund 核，在 $C^\alpha$ 上有界恰好要求 $0<\alpha<1$）；（二）**冻结系数**：在小球 $B_r(x_0)$ 上把方程写成 $-a^{ij}(x_0)\partial_{ij}u=f+(a^{ij}(x)-a^{ij}(x_0))\partial_{ij}u-\cdots$，$|a^{ij}(x)-a^{ij}(x_0)|\le Cr^\alpha$ 使扰动项可被左边吸收；（三）**连续性方法**：沿 $L_t=(1-t)(-\Delta)+tL$ 把 $-\Delta$ 的可解性传递给 $L$，所需的正是关于 $t$ 一致的先验估计（极值原理提供 $C^0$ 估计，Schauder 理论提供 $C^{2,\alpha}$ 估计）。

**端点失效。** $\alpha=0$：存在连续的 $f$ 使 $\Delta u=f$ 的解不属于 $C^2$，例如 $u=(x_1^2-x_2^2)\big(-\ln|x|\big)^{1/2}$ 在原点附近 $\Delta u$ 连续而 $\partial_{11}u$ 无界。$\alpha=1$ 同样失败。这与奇异积分在 $L^\infty$ 上无界是同一件事；相应的 $L^p$ 理论是 $\|D^2u\|_p\le C\|\Delta u\|_p$，$1<p<\infty$。

## De Giorgi–Nash–Moser 理论

现在考虑**散度型**方程 $-\partial_j(a^{ij}\partial_iu)=0$，系数只假设有界可测、一致椭圆：$\theta|\xi|^2\le a^{ij}\xi_i\xi_j\le\Lambda|\xi|^2$。

> **定理（De Giorgi 1957，Nash 1958，Moser 1960）** 设 $u\in H^1(B_1)$ 是弱解。则 $u$ 在 $B_{1/2}$ 中 Hölder 连续：
> $$\|u\|_{C^{\alpha}(B_{1/2})}\le C\|u\|_{L^2(B_1)},$$
> 其中 $\alpha\in(0,1)$ 与 $C$ **只依赖于 $n$ 与 $\Lambda/\theta$**，不依赖于系数的任何连续模。

证明的两步：

1. **局部有界性（$L^2\to L^\infty$）**：$\sup_{B_{1/2}}|u|\le C\|u\|_{L^2(B_1)}$。把 Caccioppoli 不等式用于 $(u-k)^+$ 或 $|u|^{p/2}$，与 Sobolev 不等式交替使用，在一列收缩的球上迭代，可积性指标按几何级数提高（Moser 迭代）。
2. **振幅衰减**：存在 $\gamma<1$ 使 $\operatorname{osc}_{B_{r/2}}u\le\gamma\operatorname{osc}_{B_r}u$，迭代即得 Hölder 连续性，$\alpha=\log_2\frac1\gamma$。Moser 的途径是 **Harnack 不等式**：非负弱解满足 $\sup_{B_{1/2}}u\le C_H\inf_{B_{1/2}}u$；由它推出 $\gamma=\dfrac{C_H-1}{C_H+1}$。

**为什么重要。** 设 $u$ 是 $\int F(\nabla u)\dd x$ 的极小点，$F$ 光滑且一致凸。对 Euler–Lagrange 方程 $\partial_j(F_{p_j}(\nabla u))=0$ 求导，$w=\partial_ku$ 满足 $\partial_j\big(F_{p_ip_j}(\nabla u)\partial_iw\big)=0$，系数 $a^{ij}=F_{p_ip_j}(\nabla u)$ 一致椭圆，但对 Lipschitz 的 $u$ 只知道有界可测。De Giorgi–Nash–Moser 定理给出 $w\in C^\alpha$，即 $u\in C^{1,\alpha}$；此时系数成为 $C^\alpha$ 的，Schauder 估计接手并逐次提升到 $C^\infty$。这就是 Hilbert 第 19 问题的解答。

两点限制：对方程**组**定理不成立（De Giorgi 的反例，$n\ge3$）；对非散度型方程 $a^{ij}\partial_{ij}u=0$，相应的结果是 Krylov–Safonov 定理，证明基于 Aleksandrov–Bakelman–Pucci 极值原理而不是能量估计。

# 例题

## 例 1：用闸函数作先验估计

设 $u\in C^2(B_R)\cap C(\overline{B_R})$ 满足 $-\Delta u=f$ 于 $B_R\subset\R^n$，$u=0$ 于 $\partial B_R$，$f$ 有界。证明 $|u(x)|\le\dfrac{R^2-|x|^2}{2n}\sup|f|$。

### 解

**第一步：选闸函数。** 记 $M=\sup|f|$，$w(x)=\frac{R^2-|x|^2}{2n}M$。因为 $\Delta|x|^2=2n$，有 $-\Delta w=M$，且 $w=0$ 于 $\partial B_R$。

**第二步：比较。** $-\Delta(w-u)=M-f\ge0$，$-\Delta(w+u)=M+f\ge0$。所以 $w\pm u$ 都是上解，由弱极值原理（最小值形式），它们的最小值在边界取到，而边界上 $w\pm u=0$。故 $w\pm u\ge0$ 于 $B_R$，即 $|u|\le w$。

**第三步：读出结论。** 特别地 $\sup|u|\le\frac{R^2}{2n}\sup|f|$，这就是先验估计 $\max|u|\le C\sup|Lu|$ 的具体形式，$C$ 与区域直径的平方成正比。当 $f\equiv1$ 时 $u=w$ 取等号。

闸函数方法的要点：不必解方程，只需找到一个显式的上解并在边界上压住 $u$。

## 例 2：零阶项符号错误时极值原理失效

对 $\Omega=(0,\pi)^2$ 与 $u=\sin x\sin y$，验证 $-\Delta u+cu=0$ 对某个常数 $c<0$ 成立，并说明这与极值原理、唯一性的关系。

### 解

$\Delta u=-2\sin x\sin y=-2u$，所以 $-\Delta u-2u=0$，即 $c=-2<0$。$u$ 在 $\partial\Omega$ 上为零，在内部为正，最大值 $u(\frac\pi2,\frac\pi2)=1$ 在内点取到。

- 若极值原理对 $L=-\Delta-2$ 成立，则 $\max u\le\max_{\partial\Omega}u^+=0$，矛盾。可见定理中 $c\ge0$ 的假设不能去掉。
- 检查证明何处失效：在内部正的最大值点，$-\Delta u\ge0$，而 $cu<0$，两项符号相反，得不出矛盾。$c\ge0$ 时 $cu\ge0$，与 $-\Delta u\ge0$ 同号，才有 $Lu\ge0$。
- 唯一性同时失败：$u$ 与 $0$ 都是 $-\Delta v-2v=0$、$v|_{\partial\Omega}=0$ 的解。$2$ 恰是 $-\Delta$ 在 $(0,\pi)^2$ 上的第一 Dirichlet 特征值 $\lambda_1$。

对 $L=-\Delta+c$（$c$ 为常数）可以说得更精确：“保号”形式的极值原理——$Lu\le0$ 于 $\Omega$、$u\le0$ 于 $\partial\Omega$ 蕴含 $u\le0$ 于 $\Omega$——成立当且仅当 $c>-\lambda_1(\Omega)$。而定理中的形式 $\max u\le\max_{\partial\Omega}u^+$ 对任何 $c<0$ 都可能失败：$-\lambda_1<c<0$ 时，$-\Delta u+cu=0$、$u|_{\partial\Omega}=1$ 的解是正的严格上调和函数，在内部严格大于 $1$。

# 易错点

- 忽略零阶项的符号。$c\ge0$（在本节的符号约定 $L=-a^{ij}\partial_{ij}+\cdots+c$ 下）是关键；有的教材把算子写成 $a^{ij}\partial_{ij}+\cdots+c$，条件相应变成 $c\le0$，使用前先核对约定。
- $c\ge0$ 但 $c\not\equiv0$ 时写 $\max_{\overline\Omega}u=\max_{\partial\Omega}u$。此时只有 $\max u\le\max_{\partial\Omega}u^+$，负的内部最大值是可能的：在单位球上 $u=-1-|x|^2$ 满足 $-\Delta u+2nu=-2n|x|^2\le0$，最大值 $-1$ 在球心取到，而边界上 $u=-2$。
- 把下解的结论用到最小值上。$-\Delta u\le0$ 只控制最大值；$u=|x|^2$ 是下调和的，最小值在内部。
- 以为 Schauder 估计在 $\alpha=0$ 时成立，即“$\Delta u$ 连续则 $u\in C^2$”。正确的陈述必须有 $0<\alpha<1$。
- 把 De Giorgi–Nash–Moser 定理的结论说成“解属于 $C^1$”或用于方程组。系数仅有界可测时，解一般只是某个小指数的 $C^\alpha$；方程组有不连续的弱解。

# 题库

## [tf] 难度2
设 $c$ 是任意有界连续函数，$u\in C^2(\Omega)\cap C(\overline\Omega)$ 满足 $-\Delta u+cu\le0$。则 $\max_{\overline\Omega}u\le\max_{\partial\Omega}u^+$。

= 错

### 解析
需要 $c\ge0$。反例：$\Omega=(0,\pi)^2$，$u=\sin x\sin y$ 满足 $-\Delta u-2u=0$，边界上 $u=0$，内部最大值为 $1$。

## [fill] 难度2
设 $u$ 满足 $-\Delta u=1$ 于 $\R^3$ 的单位球内，$u=0$ 于球面上。则 $u(0)=$ ____

= 1/6

### 解析
径向解 $u=\frac{1-|x|^2}{2n}$：$\Delta|x|^2=2n$，故 $-\Delta u=1$，边界上为零；由唯一性这就是解。$n=3$ 时 $u(0)=\frac16$。

## [multi] 难度3
设 $\Omega$ 是有界区域，$u\in C^2(\Omega)\cap C(\overline\Omega)$。下列结论中正确的有

- (x) 若 $-\Delta u\le0$，则 $\max_{\overline\Omega}u=\max_{\partial\Omega}u$
- ( ) 若 $-\Delta u\le0$，则 $\min_{\overline\Omega}u=\min_{\partial\Omega}u$
- (x) 若 $-\Delta u+u\le0$，则 $\max_{\overline\Omega}u\le\max_{\partial\Omega}u^+$
- ( ) 若 $-\Delta u-u\le0$，则 $\max_{\overline\Omega}u\le\max_{\partial\Omega}u^+$（对任意有界区域 $\Omega$）

### 解析
关于 $-\Delta u\le0$ 的最大值结论与关于 $-\Delta u+u\le0$ 的结论是弱极值原理（$c\equiv0$ 与 $c=1\ge0$）。最小值的结论错：下调和函数不控制最小值，$u=|x|^2$ 在球上满足 $-\Delta u=-2n\le0$，最小值在球心。关于 $-\Delta u-u\le0$ 的结论错（$c=-1<0$）：在 $\Omega=(0,\sqrt2\pi)^2$ 上取 $u=\sin\frac{x}{\sqrt2}\sin\frac{y}{\sqrt2}$，则 $-\Delta u=u$，即 $-\Delta u-u=0$，而 $u$ 在边界为零、内部为正。

## [tf] 难度3
若 $u$ 是 $\Delta u=f$ 在 $B_1$ 中的分布解，$f\in C^0(B_1)$，则必有 $u\in C^2(B_{1/2})$。

= 错

### 解析
这是 Schauder 估计在 $\alpha=0$ 处的失效。$u=(x_1^2-x_2^2)(-\ln|x|)^{1/2}$ 在原点附近给出反例：直接计算得

$$\Delta u=-\frac{x_1^2-x_2^2}{|x|^2}\Big(\frac{n+2}{2}(-\ln|x|)^{-1/2}+\frac14(-\ln|x|)^{-3/2}\Big).$$

它在 $x\to0$ 时趋于 $0$，可连续延拓到原点，但 $\partial_{11}u$ 像 $(-\ln|x|)^{1/2}$ 一样无界。正确的结论是：$f\in C^\alpha$（$0<\alpha<1$）则 $u\in C^{2,\alpha}$；$f$ 仅连续时 $u\in W^{2,p}_{\mathrm{loc}}$（一切 $p<\infty$），从而 $u\in C^{1,\beta}$（一切 $\beta<1$）。

## [choice] 难度3
De Giorgi–Nash–Moser 定理的结论是：

- (x) 系数有界可测、一致椭圆的散度型标量方程的弱解局部 Hölder 连续，指数只依赖于维数与椭圆常数之比
- ( ) 系数有界可测、一致椭圆的散度型标量方程的弱解局部属于 $C^1$
- ( ) 系数连续的散度型标量方程的弱解局部 Lipschitz 连续
- ( ) 系数有界可测的一致椭圆方程组的弱解局部 Hölder 连续

### 解析
定理的要点是不需要系数的任何连续性，并且 Hölder 指数与常数只依赖于 $n$ 和 $\Lambda/\theta$。结论不能加强到 $C^1$：一维时 $-(au')'=0$ 的解满足 $u'=\frac{C}{a}$，$a$ 不连续则 $u'$ 不连续。系数仅连续时也只能得到 $C^{\alpha}$（一切 $\alpha<1$）而非 Lipschitz。对方程组，De Giorgi 构造了不连续（甚至无界）的弱解。

## [fill] 难度3
设 Harnack 不等式 $\sup_{B_{r/2}}v\le C_H\inf_{B_{r/2}}v$ 对 $B_r$ 中的非负解成立，由此得到振幅衰减 $\operatorname{osc}_{B_{r/2}}u\le\gamma\operatorname{osc}_{B_r}u$，$\gamma=\frac{C_H-1}{C_H+1}$。当 $C_H=9$ 时 $\gamma=$ ____

= 4/5

### 解析
$\gamma=\frac{9-1}{9+1}=\frac45$。相应的 Hölder 指数是 $\alpha=\log_2\frac{1}{\gamma}=\log_2\frac54\approx0.32$。Harnack 常数越大，$\gamma$ 越接近 $1$，得到的指数越小。

## [open] 难度4
设 $\Omega$ 有界，$L=-a^{ij}\partial_{ij}+b^i\partial_i$ 一致椭圆、系数有界（$c\equiv0$）。证明弱极值原理：若 $u\in C^2(\Omega)\cap C(\overline\Omega)$ 满足 $Lu\le0$，则 $\max_{\overline\Omega}u=\max_{\partial\Omega}u$。

### 解析
**第一步：严格下解。** 设 $Lv<0$ 于 $\Omega$，并假设 $v$ 在内点 $x_0$ 取到 $\max_{\overline\Omega}v$。则 $\nabla v(x_0)=0$，$D^2v(x_0)$ 半负定。记 $A=(a^{ij}(x_0))$，它对称正定，可写成 $A=O^T\operatorname{diag}(d_1,\dots,d_n)O$，$O$ 正交，$d_k>0$。于是

$$a^{ij}\partial_{ij}v(x_0)=\operatorname{tr}(AD^2v)=\sum_kd_k\,\big(OD^2v\,O^T\big)_{kk}\le0,$$

因为半负定矩阵 $OD^2vO^T$ 的对角元非正。所以 $Lv(x_0)=-a^{ij}\partial_{ij}v(x_0)+b^i\partial_iv(x_0)\ge0$，与 $Lv<0$ 矛盾。故 $v$ 的最大值只能在 $\partial\Omega$ 上取到。

**第二步：扰动。** 令 $u_\varepsilon=u+\varepsilon e^{\lambda x_1}$。计算

$$L(e^{\lambda x_1})=e^{\lambda x_1}\big(-\lambda^2a^{11}+\lambda b^1\big)\le\lambda e^{\lambda x_1}\big(-\lambda\theta+\|b\|_\infty\big),$$

这里用到 $a^{11}\ge\theta$（在椭圆性条件中取 $\xi=e_1$）。取 $\lambda>\|b\|_\infty/\theta$，则 $L(e^{\lambda x_1})<0$，从而 $Lu_\varepsilon<0$。由第一步，

$$\max_{\overline\Omega}u_\varepsilon=\max_{\partial\Omega}u_\varepsilon.$$

**第三步：取极限。** $u\le u_\varepsilon$，故 $\max_{\overline\Omega}u\le\max_{\partial\Omega}u_\varepsilon\le\max_{\partial\Omega}u+\varepsilon\max_{\overline\Omega}e^{\lambda x_1}$。$\Omega$ 有界，令 $\varepsilon\to0$ 得 $\max_{\overline\Omega}u\le\max_{\partial\Omega}u$；反向不等式显然。

## [open] 难度4
设对任意球 $B_r$ 与其中的任意非负解 $v$ 成立 Harnack 不等式 $\sup_{B_{r/2}}v\le C_H\inf_{B_{r/2}}v$（$C_H>1$ 与 $r$ 无关），且常数是解、解的线性组合仍是解。证明：对 $B_1$ 中的有界解 $u$，$\operatorname{osc}_{B_{r/2}}u\le\gamma\operatorname{osc}_{B_r}u$，$\gamma=\frac{C_H-1}{C_H+1}$；并推出 $u$ 在原点处 Hölder 连续。

### 解析
记 $M=\sup_{B_r}u$，$m=\inf_{B_r}u$，$M'=\sup_{B_{r/2}}u$，$m'=\inf_{B_{r/2}}u$。函数 $M-u$ 与 $u-m$ 都是 $B_r$ 中的非负解。分别用 Harnack 不等式：

$$M-m'=\sup_{B_{r/2}}(M-u)\le C_H\inf_{B_{r/2}}(M-u)=C_H(M-M'),$$

$$M'-m=\sup_{B_{r/2}}(u-m)\le C_H\inf_{B_{r/2}}(u-m)=C_H(m'-m).$$

两式相加：

$$(M-m)+(M'-m')\le C_H\big[(M-m)-(M'-m')\big].$$

整理得 $(C_H+1)(M'-m')\le(C_H-1)(M-m)$，即 $\operatorname{osc}_{B_{r/2}}u\le\gamma\operatorname{osc}_{B_r}u$。

**Hölder 连续性。** 迭代：$\operatorname{osc}_{B_{2^{-k}}}u\le\gamma^k\operatorname{osc}_{B_1}u$。对 $0<|x|<1$，取整数 $k\ge0$ 使 $2^{-k-1}\le|x|<2^{-k}$，则

$$|u(x)-u(0)|\le\operatorname{osc}_{B_{2^{-k}}}u\le\gamma^k\operatorname{osc}_{B_1}u.$$

令 $\alpha=\log_2\frac1\gamma>0$，则 $\gamma^k=2^{-k\alpha}=2^\alpha\,2^{-(k+1)\alpha}\le2^\alpha|x|^\alpha$。所以 $|u(x)-u(0)|\le2^{\alpha+1}\|u\|_\infty|x|^\alpha$。对以其他点为中心的球重复论证，即得内部的 $C^\alpha$ 估计。
