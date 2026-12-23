---
id: f-mp-integrable
summary: 孤子为何碰撞后毫发无损：KdV 方程、Lax 对、逆散射变换与 Riemann–Hilbert 方法。
---

# 直觉

1834 年，工程师 John Scott Russell 在爱丁堡附近的运河边看到一幕怪事：一条船突然停下，船头推起的一个水包却没有停，它保持着光滑的形状沿运河滚滚向前。Russell 骑马追了一两英里，水包的形状和速度几乎不变。这违反直觉：线性的水波会因为色散而摊开，非线性的波会越来越陡直至破碎。一个孤立的波峰凭什么稳定存在？1895 年 Korteweg 与 de Vries 写下的方程回答了这个问题：色散与非线性恰好互相抵消。

真正令人震惊的事发生在 1965 年。Zabusky 与 Kruskal 在计算机上让两个这样的波相撞：高的追上矮的，纠缠一阵之后，两个波各自恢复原来的形状和速度继续前进，仿佛穿过了对方。非线性方程没有叠加原理，这里却出现了像粒子一样的行为，他们因此造了一个词——**孤子**（soliton）。

解释来自一个隐藏的结构：KdV 方程是一个**无穷维的完全可积哈密顿系统**，有无穷多个守恒量；存在一个巧妙的变量替换（散射变换），在新变量下演化是线性的。可积系统在全体动力系统中是极其稀有的例外，但它们偏偏出现在许多重要结构的核心：随机矩阵、曲线模空间的相交数、二维统计模型、规范理论。“可积”意味着背后有隐藏的线性结构与对称性。

# 讲解

## 有限维的回顾

$2n$ 维辛流形上的哈密顿系统若有 $n$ 个函数独立、两两 Poisson 对易的首次积分，就称为 Liouville 可积。Liouville–Arnold 定理说：紧致连通的公共水平集是环面 $T^n$，其附近有作用–角变量 $(I,\varphi)$，运动成为 $\dot I=0$、$\dot\varphi=\omega(I)$ 的匀速直线运动。对偏微分方程，相空间是无穷维的，需要无穷多个守恒量，并且要说明它们“够用”。

## KdV 方程与孤子

采用归一化

$$u_t+6uu_x+u_{xxx}=0.$$

非线性项 $6uu_x$ 使波峰变陡，色散项 $u_{xxx}$ 使波摊开。它有一族行波解（见例 1）：

$$u(x,t)=\frac c2\operatorname{sech}^2\!\Big(\frac{\sqrt c}{2}(x-ct-x_0)\Big),\qquad c>0.$$

速度 $c$、振幅 $\frac c2$、宽度约 $\frac{1}{\sqrt c}$ 由一个参数决定：**越高的孤子越窄、跑得越快**。

```plot
y = 2/(cosh(x))^2
y = 0.5/(cosh(x/2))^2
x: -8, 8
y: -0.5, 2.5
```

上图是 $c=4$（高而窄）与 $c=1$（矮而宽）的两个孤子的波形。KdV 还有精确的 $N$ 孤子解：$t\to\pm\infty$ 时它分解成 $N$ 个速度各异的单孤子，碰撞前后每个孤子的形状与速度完全相同，唯一的痕迹是位置的平移（相移）。

KdV 有无穷多个守恒量，头几个是

$$I_1=\int u\,\dd x,\qquad I_2=\int u^2\,\dd x,\qquad I_3=\int\big(2u^3-u_x^2\big)\dd x,\ \dots$$

它是哈密顿系统：$u_t=\partial_x\frac{\delta H}{\delta u}$，其中 $H=\int\big(\frac12u_x^2-u^3\big)\dd x=-\frac12I_3$。

## Lax 对

Lax（1968）发现了守恒量的来源。令

$$L=-\partial_x^2-u,\qquad P=-4\partial_x^3-6u\,\partial_x-3u_x,$$

其中 $L$ 是以 $-u(\cdot,t)$ 为势的 Schrödinger 算子。直接计算表明对易子 $[P,L]$ 不含任何导数算子，只是乘以函数 $6uu_x+u_{xxx}$。所以

$$\frac{\dd L}{\dd t}=[P,L]\iff u_t+6uu_x+u_{xxx}=0.$$

**Lax 方程** $L_t=[P,L]$ 意味着 $L(t)=U(t)L(0)U(t)^{-1}$，其中 $U_t=PU$；因为 $P$ 反自伴，$U$ 是酉算子。于是 $L(t)$ 的**谱不随时间变化**：$u$ 按 KdV 演化时，Schrödinger 算子 $-\partial_x^2-u$ 的每个本征值都是守恒量。这种“等谱形变”是可积性最常见的标志；非线性 Schrödinger 方程、sine-Gordon 方程、Toda 晶格都有各自的 Lax 对。

## 逆散射变换

Gardner、Greene、Kruskal 与 Miura（1967）由此解出了 KdV 的初值问题。设初值 $u(x,0)$ 在无穷远处衰减。

1. **正散射**：求 $L=-\partial_x^2-u(\cdot,0)$ 的散射数据——有限个负本征值 $-\kappa_1^2,\dots,-\kappa_N^2$ 及相应的归一化常数 $c_n$，以及反射系数 $r(k)$（$k\in\R$）。
2. **演化**：散射数据随时间的变化是线性而显式的：

$$\kappa_n(t)=\kappa_n(0),\qquad c_n(t)=c_n(0)\,e^{4\kappa_n^3t},\qquad r(k,t)=r(k,0)\,e^{8ik^3t}.$$

3. **逆散射**：由 $t$ 时刻的散射数据重构势 $u(x,t)$，这归结为解一个线性积分方程（Gelfand–Levitan–Marchenko 方程）。

这与用 Fourier 变换解线性方程的三步完全平行，所以逆散射变换常被称为**非线性 Fourier 变换**：

| | 线性方程 $u_t+u_{xxx}=0$ | KdV 方程 |
| --- | --- | --- |
| 变换 | Fourier 变换 $\hat u(k)$ | 散射数据 $\{\kappa_n,c_n,r(k)\}$ |
| 演化 | $\hat u(k,t)=\hat u(k,0)e^{ik^3t}$ | 上面的显式公式 |
| 反演 | Fourier 逆变换 | 解 GLM 积分方程 |

散射数据有清晰的物理含义：每个束缚态 $-\kappa_n^2$ 对应一个振幅为 $2\kappa_n^2$、速度为 $4\kappa_n^2$ 的孤子；反射系数对应向左色散并衰减的“辐射”。$r\equiv0$ 的势（无反射势）给出纯 $N$ 孤子解。由此得到 KdV 的**孤子分解**：衰减的初值在长时间后分解为有限个向右运动的孤子加上向左散开的辐射。Zakharov 与 Faddeev（1971）进一步证明散射数据本质上就是作用–角变量，KdV 是名副其实的完全可积哈密顿系统。

## Riemann–Hilbert 方法

逆散射的那一步可以改写成复分析问题：求一个 $2\times2$ 矩阵函数 $M(k)$，在实轴之外全纯，$k\to\infty$ 时趋于单位阵，且在实轴上下的边值满足跳跃条件

$$M_+(k)=M_-(k)\,V(k;x,t),$$

其中跳跃矩阵 $V$ 由 $r(k)$ 以及振荡因子 $e^{\pm2i(kx+4k^3t)}$ 构成（具体形式依约定而异）。$x$ 与 $t$ 只通过这个显式的相位进入问题。这类问题称为 **Riemann–Hilbert 问题**。

Deift 与 Zhou（1993）创立了**非线性最速下降法**：像经典的最速下降法对待振荡积分那样，把跳跃围道形变到相位的驻点附近，从而严格地求出解在 $t\to\infty$ 时的渐近行为——在不同的时空区域，解分别由孤子、衰减的振荡波和 Painlevé 超越函数描述。这个方法的威力远超可积方程本身：正交多项式的渐近、随机矩阵的普适性、随机排列最长递增子列的涨落服从 Tracy–Widom 分布（Baik–Deift–Johansson，1999），都是用它证明的；Tracy–Widom 分布本身就由 Painlevé II 方程的一个特解表示。

## 更大的图景

- **周期问题与代数几何**：周期边界条件下，KdV 的“有限带隙”解由超椭圆曲线上的 theta 函数给出（Novikov、Dubrovin、Its–Matveev、Krichever，1970 年代）；反过来，KP 方程刻画了哪些阿贝尔簇是曲线的雅可比簇（Novikov 猜想，Shiota 1986 年证明）。
- **枚举几何**：Witten 猜想、Kontsevich 证明（1992），稳定曲线模空间上相交数的生成函数是 KdV 方程簇的 $\tau$ 函数。
- **量子可积系统**：Bethe 拟设、Yang–Baxter 方程与量子逆散射方法通向量子群。
- **规范理论与表示论**：Hitchin 系统是几何朗兰兹纲领的经典背景。

## 已知与未知

- **已证明**：KdV 在适当衰减的函数类中的逆散射理论及长时间渐近；圆周上 KdV 的整体作用–角（Birkhoff）坐标；KdV 在 Sobolev 空间 $H^{-1}$ 中整体适定（Killip–Vişan，2019），证明利用了可积结构，在 Sobolev 尺度上已是最优；Kontsevich 定理。
- **仍未解决或正在发展**：没有判定一个给定方程是否可积的一般算法，可积方程的分类只在特定类型中完成；可积方程受到小扰动后，一般解在无限长时间内的行为（无穷维 KAM 理论只保证一部分拟周期解存留）；不可积色散方程的孤子分解在什么范围内成立（见“临界色散方程与孤子分解”）；大量孤子构成的“孤子气体”及可积系统流体力学的严格基础。

# 例题

## 例 1：KdV 的单孤子解

求 KdV 方程 $u_t+6uu_x+u_{xxx}=0$ 形如 $u=f(x-ct)$、在无穷远处连同各阶导数趋于零的行波解。

### 解

**第一步，化为常微分方程。** 令 $\xi=x-ct$，则 $u_t=-cf'$，方程成为 $-cf'+6ff'+f'''=0$。

**第二步，积分一次。** 左边是 $(-cf+3f^2+f'')'$，积分并利用无穷远处的衰减条件（积分常数为零）：

$$f''=cf-3f^2.$$

**第三步，再积分一次。** 两边乘 $f'$，得 $\big(\tfrac12f'^2\big)'=\big(\tfrac c2f^2-f^3\big)'$，再用衰减条件：

$$f'^2=f^2(c-2f).$$

右边非负，所以必须 $c>0$ 且 $0<f\le\frac c2$：波峰高度恰为 $\frac c2$。

**第四步，求解。** 试 $f=\frac c2\operatorname{sech}^2\theta$，$\theta=\frac{\sqrt c}{2}(\xi-x_0)$。则 $f'=-\frac{c^{3/2}}{2}\operatorname{sech}^2\theta\tanh\theta$，

$$f'^2=\frac{c^3}{4}\operatorname{sech}^4\theta\tanh^2\theta,\qquad f^2(c-2f)=\frac{c^2}{4}\operatorname{sech}^4\theta\cdot c\,(1-\operatorname{sech}^2\theta)=\frac{c^3}{4}\operatorname{sech}^4\theta\tanh^2\theta,$$

两者相等。所以

$$u(x,t)=\frac c2\operatorname{sech}^2\!\Big(\frac{\sqrt c}{2}(x-ct-x_0)\Big).$$

**解读。** 解只含一个形状参数 $c$：振幅 $\frac c2$ 与速度 $c$ 成正比，宽度与 $\sqrt c$ 成反比。写成 $c=4\kappa^2$ 就是 $u=2\kappa^2\operatorname{sech}^2\big(\kappa(x-4\kappa^2t-x_0)\big)$。只有向右（$c>0$）运动的孤子；这与线性化方程 $u_t+u_{xxx}=0$ 的波全都向左传播形成对照。

## 例 2：孤子就是一个束缚态

设 $u(x)=2\kappa^2\operatorname{sech}^2(\kappa x)$（$\kappa>0$）。(1) 证明 $\psi=\operatorname{sech}(\kappa x)$ 是 $L=-\partial_x^2-u$ 的本征函数并求本征值；(2) 设 $u(x,t)$ 按 KdV 演化，$\lambda(t)$ 是 $L(t)$ 的一个孤立本征值，$\psi(t)$ 是相应的归一化本征函数。由 Lax 方程形式地推出 $\dot\lambda=0$。

### 解

**(1)** 记 $s=\operatorname{sech}(\kappa x)$，$\tau=\tanh(\kappa x)$，则 $s'=-\kappa s\tau$，$\tau'=\kappa s^2$，

$$\psi''=(-\kappa s\tau)'=\kappa^2s\tau^2-\kappa^2s^3=\kappa^2s(1-s^2)-\kappa^2s^3=\kappa^2s-2\kappa^2s^3.$$

所以

$$L\psi=-\psi''-2\kappa^2s^2\cdot s=-\kappa^2s+2\kappa^2s^3-2\kappa^2s^3=-\kappa^2\psi.$$

本征值为 $-\kappa^2$。可以证明这个势是无反射的，且只有这一个束缚态：单孤子的散射数据就是“一个本征值 $-\kappa^2$，反射系数恒为零”。

**(2)** 对 $L\psi=\lambda\psi$ 求导：$L_t\psi+L\psi_t=\dot\lambda\psi+\lambda\psi_t$。与 $\psi$ 作内积，利用 $\|\psi\|=1$ 与 $L$ 自伴（$\langle\psi,L\psi_t\rangle=\langle L\psi,\psi_t\rangle=\lambda\langle\psi,\psi_t\rangle$）：

$$\dot\lambda=\langle\psi,L_t\psi\rangle=\langle\psi,[P,L]\psi\rangle=\langle\psi,PL\psi\rangle-\langle L\psi,P\psi\rangle=\lambda\langle\psi,P\psi\rangle-\lambda\langle\psi,P\psi\rangle=0.$$

**解读。** 孤子的速度 $4\kappa^2$ 和振幅 $2\kappa^2$ 都由本征值 $-\kappa^2$ 决定，而本征值守恒。这就是孤子碰撞后“毫发无损”的原因：两个孤子对应两个不同的本征值 $-\kappa_1^2$、$-\kappa_2^2$，无论中间的相互作用多么复杂，$t\to+\infty$ 时分离出来的孤子仍然只能带着这两个本征值，也就是原来的速度和形状。

# 易错点

- 把“孤立波”与“孤子”等同。很多不可积方程也有形状不变的行波解，但两个这样的波碰撞后一般会损失能量、产生辐射；孤子特指碰撞后形状与速度完全恢复的情形，这是可积性的表现。
- 认为孤子碰撞时是线性叠加、互不影响。碰撞过程是真正的非线性相互作用，解不是两个孤子之和；相互作用留下的痕迹是相移——快的被向前推，慢的被向后推。
- 记错孤子参数之间的关系。在 $u_t+6uu_x+u_{xxx}=0$ 的归一化下，速度为 $c$ 的孤子振幅是 $\frac c2$；振幅、速度、宽度不是三个独立参数。换一种归一化（如系数不是 $6$），具体数值会变。
- 以为“有无穷多个守恒量”就等于可积。严格的可积性需要这些守恒量在适当意义下完备（例如存在作用–角变量或能够用逆散射求解）；对 KdV 这是 Zakharov–Faddeev 等人证明的定理。
- 以为逆散射变换适用于一般的非线性方程。它只适用于有 Lax 对的可积方程，这样的方程是例外；它们之所以重要，是因为常常作为普适的极限模型出现（KdV 描述弱非线性长波，非线性 Schrödinger 方程描述波包的包络）。

# 题库

## [choice] 难度2
在归一化 $u_t+6uu_x+u_{xxx}=0$ 下，以速度 $c>0$ 运动的 KdV 孤子的振幅（波峰高度）是

- ( ) $c$
- (x) $\dfrac c2$
- ( ) $2c$
- ( ) $\sqrt c$

### 解析
单孤子解为 $u=\frac c2\operatorname{sech}^2\big(\frac{\sqrt c}{2}(x-ct)\big)$，$\operatorname{sech}^2$ 的最大值为 $1$，所以振幅是 $\frac c2$。$\sqrt c$ 出现在宽度里（宽度约为 $1/\sqrt c$），不是振幅。

## [tf] 难度2
两个 KdV 孤子发生追赶碰撞之后，会合并成一个更高的孤子。

= 错

### 解析
碰撞之后两个孤子各自恢复原来的形状和速度，只是位置相对于“没有碰撞”的情形发生了平移（相移）。这是因为 Lax 算子的本征值守恒，孤子的个数、速度与振幅都不会改变。

## [fill] 难度3
在归一化 $u_t+6uu_x+u_{xxx}=0$ 下，一个 KdV 孤子的振幅为 $8$，它的速度是 ____

= 16

### 解析
振幅 $\frac c2=8$，所以 $c=16$。用束缚态的语言：振幅 $2\kappa^2=8$ 得 $\kappa=2$，速度 $4\kappa^2=16$，对应 Lax 算子的本征值 $-\kappa^2=-4$。

## [choice] 难度3
Lax 方程 $\frac{\dd L}{\dd t}=[P,L]$（$L$ 自伴，$P$ 反自伴）最直接的推论是

- ( ) $L$ 与 $P$ 对易
- ( ) $L$ 不随时间变化
- (x) $L(t)$ 的谱不随时间变化
- ( ) $L(t)$ 的本征函数不随时间变化

### 解析
Lax 方程给出 $L(t)=U(t)L(0)U(t)^{-1}$，$U$ 为酉算子，所以 $L(t)$ 彼此酉等价，谱相同。$L$ 本身在变（势 $u$ 在变），$[P,L]$ 一般也不为零——若 $[P,L]=0$，则 $u_t=0$，只得到定常解。本征函数也在变：它们按 $\psi(t)=U(t)\psi(0)$ 演化，例如单孤子的束缚态 $\operatorname{sech}\big(\kappa(x-4\kappa^2t)\big)$ 随孤子一起平移；不变的只是本征值。

## [multi] 难度3
设 $u(x,t)$ 是 KdV 方程 $u_t+6uu_x+u_{xxx}=0$ 的光滑、在无穷远处速降的解。下列各量中不随时间变化的有

- (x) $\int u\,\dd x$
- (x) $\int u^2\,\dd x$
- (x) 算子 $-\partial_x^2-u$ 的每一个负本征值
- ( ) $\int u_x^2\,\dd x$
- ( ) $\max_xu(x,t)$

### 解析
$\int u\,\dd x$ 与 $\int u^2\,\dd x$ 是最简单的两个守恒律；算子 $-\partial_x^2-u$ 的负本征值不变，来自 Lax 对的等谱性。$\int u_x^2\,\dd x$ 单独并不守恒，守恒的是组合 $\int(2u^3-u_x^2)\,\dd x$。最大值也不守恒：两个孤子碰撞的过程中波形在变化，波峰高度随之改变，碰撞结束后才恢复。

## [tf] 难度3
逆散射变换把 KdV 的非线性演化转化为散射数据的显式线性演化，因此常被称为“非线性 Fourier 变换”。

= 对

### 解析
散射数据的演化是 $\kappa_n$ 不变、$c_n(t)=c_n(0)e^{4\kappa_n^3t}$、$r(k,t)=r(k,0)e^{8ik^3t}$，与线性方程中 $\hat u(k,t)=\hat u(k,0)e^{ik^3t}$ 完全类似；“变换—简单演化—逆变换”三步也一一对应。在小振幅极限下，反射系数本质上就是初值的 Fourier 变换（只差一个显式的简单因子）。

## [open] 难度4
设 $u(x,t)$ 是 KdV 方程 $u_t+6uu_x+u_{xxx}=0$ 的光滑速降解。证明 $I_1=\int u\,\dd x$、$I_2=\int u^2\,\dd x$、$I_3=\int(2u^3-u_x^2)\,\dd x$ 都不随时间变化。

### 解析
思路都是把被积函数的时间导数写成关于 $x$ 的全导数，再利用无穷远处的衰减。

**$I_1$。** 方程本身是守恒律形式：$u_t=-(3u^2+u_{xx})_x$，所以 $\frac{\dd I_1}{\dd t}=-\big[3u^2+u_{xx}\big]_{-\infty}^{\infty}=0$。

**$I_2$。** $\frac{\dd I_2}{\dd t}=2\int uu_t\,\dd x=-2\int\big(6u^2u_x+uu_{xxx}\big)\dd x$。其中 $6u^2u_x=(2u^3)_x$；$uu_{xxx}=(uu_{xx})_x-u_xu_{xx}=\big(uu_{xx}-\tfrac12u_x^2\big)_x$。两项都是全导数，积分为零。

**$I_3$。** 先分部积分一次：$\int u_xu_{xt}\,\dd x=-\int u_{xx}u_t\,\dd x$，所以

$$\frac{\dd I_3}{\dd t}=\int\big(6u^2u_t-2u_xu_{xt}\big)\dd x=\int\big(6u^2+2u_{xx}\big)u_t\,\dd x=-\int\big(6u^2+2u_{xx}\big)\big(6uu_x+u_{xxx}\big)\dd x.$$

展开被积函数，共四项：

$$36u^3u_x+6u^2u_{xxx}+12uu_xu_{xx}+2u_{xx}u_{xxx}.$$

其中 $36u^3u_x=(9u^4)_x$，$2u_{xx}u_{xxx}=(u_{xx}^2)_x$，而中间两项合起来恰是 $(6u^2u_{xx})_x=12uu_xu_{xx}+6u^2u_{xxx}$。全部是全导数，所以 $\frac{\dd I_3}{\dd t}=0$。

**评注。** $I_1,I_2,I_3$ 分别对应“质量”、“动量”和“能量”（$H=-\frac12I_3$）。$I_3$ 的守恒依赖于系数的精确配合——把方程里的 $6$ 换掉而不相应调整 $I_3$ 的系数就不成立。KdV 的特别之处在于这个序列可以无限继续下去，每一个新的守恒量都需要这样的“巧合”，而 Lax 对解释了这些巧合的来源。

## [open] 难度5
令 $L=-\partial^2-u$，$P=-4\partial^3-6u\,\partial-3u_x$，其中 $\partial=\partial_x$，$u=u(x,t)$。验证对易子 $[P,L]=PL-LP$ 是乘以函数 $6uu_x+u_{xxx}$ 的算子，从而 $L_t=[P,L]$ 等价于 KdV 方程。

### 解析
作用在检验函数上时反复使用莱布尼茨法则，写成算子恒等式就是

$$[\partial,f]=f_x,\qquad[\partial^2,f]=2f_x\partial+f_{xx},\qquad[\partial^3,f]=3f_x\partial^2+3f_{xx}\partial+f_{xxx}.$$

为减少符号错误，令 $v=-u$，则 $L=-\partial^2+v$，$P=-4\partial^3+6v\,\partial+3v_x$。把 $[P,L]$ 按双线性展开成六个对易子：

1. $[-4\partial^3,-\partial^2]=0$。
2. $[-4\partial^3,v]=-12v_x\partial^2-12v_{xx}\partial-4v_{xxx}$。
3. $[6v\partial,-\partial^2]=6[\partial^2,v]\,\partial=12v_x\partial^2+6v_{xx}\partial$。（因为 $[v\partial,\partial^2]=v\partial^3-\partial^2v\,\partial=-[\partial^2,v]\partial$。）
4. $[6v\partial,v]=6v\,[\partial,v]=6vv_x$。
5. $[3v_x,-\partial^2]=3[\partial^2,v_x]=6v_{xx}\partial+3v_{xxx}$。
6. $[3v_x,v]=0$。

逐阶相加：

- $\partial^2$ 的系数：$-12v_x+12v_x=0$；
- $\partial$ 的系数：$-12v_{xx}+6v_{xx}+6v_{xx}=0$；
- 零阶项：$-4v_{xxx}+6vv_x+3v_{xxx}=6vv_x-v_{xxx}$。

所以 $[P,L]=6vv_x-v_{xxx}$ 是一个乘法算子。$P$ 中的系数 $6$ 与 $3$ 正是为了消去所有导数项而选定的。代回 $v=-u$：$6vv_x=6uu_x$，$-v_{xxx}=u_{xxx}$，即

$$[P,L]=6uu_x+u_{xxx}.$$

另一方面 $L_t=-u_t$（$\partial^2$ 不依赖于 $t$）。所以 $L_t=[P,L]$ 即 $-u_t=6uu_x+u_{xxx}$，正是 KdV 方程 $u_t+6uu_x+u_{xxx}=0$。

**补充。** 一般地，可以找到一列阶数为 $3,5,7,\dots$ 的反自伴微分算子 $P_3,P_5,P_7,\dots$，使 $[P_{2j+1},L]$ 都是乘法算子；方程 $L_t=[P_{2j+1},L]$ 构成 **KdV 方程簇**，它们的流两两交换，各自的哈密顿量就是那一列守恒量 $I_j$。这就是“无穷多个对易守恒量”的代数来源。
