---
id: g-dm-comparison
summary: 与常曲率模型空间作比较，从曲率的符号推出直径、基本群、体积增长等整体结论。
---

# 直觉

曲率是在一点附近量出来的局部量，而“空间是否有限”“有没有洞”是整体的拓扑性质。比较定理是连接两者的桥：它们说，曲率的**符号**足以对整体形状下判决。

想象从一点向四面八方发出光线（测地线）。在球面上，正曲率让光线互相靠拢，走过 $\pi$ 的距离就全部重新汇聚；如果一个空间处处比球面“更弯”，光线只会汇聚得更早，于是没有任何一条最短线能长过 $\pi$——空间被迫是有限大的。这就是 Bonnet–Myers 定理：曲率有正的下界，流形必紧，直径有上界，连基本群都只能是有限群。

反过来，在非正曲率的空间里，光线一旦分开就再不相遇。于是从一点发出的光线不重不漏地铺满整个空间（至多差一层覆叠），空间看起来就是 $\R^n$：这是 Cartan–Hadamard 定理。环面可以是平的，高亏格曲面可以是双曲的，但球面 $S^n$（$n\ge2$）永远戴不上非正曲率的度量。

第三类结论关于体积。球面上半径 $r$ 的圆盘面积 $2\pi(1-\cos r)$ 小于 $\pi r^2$，双曲面上的 $2\pi(\cosh r-1)$ 大于 $\pi r^2$。Bishop–Gromov 定理说这是普遍规律：Ricci 曲率越大，球的体积越小。所有这些定理的方法论相同——把未知空间与常曲率的**模型空间**作比较。

# 讲解

全节沿用约定 $R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z$，$Rm(X,Y,Z,W)=\langle R(X,Y)Z,W\rangle$，$n=\dim M$。记 $s_\kappa$ 为方程 $f''+\kappa f=0$，$f(0)=0$，$f'(0)=1$ 的解（$\sin$、$t$、$\sinh$ 三种情形）。

## 第二变分公式与指标形式

设 $\gamma:[0,L]\to M$ 是单位速测地线，$V$ 是沿 $\gamma$ 的法向量场，$V(0)=V(L)=0$。取端点固定的变分 $\gamma_s$ 使变分场为 $V$，则长度的一阶导数为零（测地线是长度的临界点），二阶导数为

$$\frac{\dd^2}{\dd s^2}\Big|_{s=0}L(\gamma_s)=I(V,V):=\int_0^L\Big(|D_tV|^2-Rm(V,\dot\gamma,\dot\gamma,V)\Big)\dd t.$$

$I$ 称为**指标形式**。被积函数第二项是 $|V|^2$ 乘以平面 $\operatorname{span}(V,\dot\gamma)$ 的截面曲率：**正曲率使 $I$ 变小，容易找到缩短曲线的变分；负曲率使 $I$ 为正**。若 $\gamma$ 是最短的，则对所有这样的 $V$ 必有 $I(V,V)\ge0$。

## Bonnet–Myers 定理

**定理（Bonnet–Myers）** 设 $(M,g)$ 是完备连通的 $n$ 维黎曼流形，存在常数 $k>0$ 使 $Ric\ge(n-1)k\,g$（即 $Ric(v,v)\ge(n-1)k|v|^2$）。则

1. $\operatorname{diam}M\le\pi/\sqrt k$；
2. $M$ 是紧的；
3. 基本群 $\pi_1(M)$ 是有限群。

**证明** 反设有 $p,q$ 使 $L=d(p,q)>\pi/\sqrt k$。由 Hopf–Rinow 定理取单位速最短测地线 $\gamma:[0,L]\to M$。取沿 $\gamma$ 平行的标准正交法向量场 $E_1,\dots,E_{n-1}$，令 $V_i=\sin\!\big(\tfrac{\pi t}{L}\big)E_i$。则

$$\sum_{i=1}^{n-1}I(V_i,V_i)=\int_0^L\Big((n-1)\frac{\pi^2}{L^2}\cos^2\frac{\pi t}L-\sin^2\frac{\pi t}L\,Ric(\dot\gamma,\dot\gamma)\Big)\dd t\le(n-1)\frac L2\Big(\frac{\pi^2}{L^2}-k\Big)<0.$$

于是某个 $I(V_i,V_i)<0$，沿 $V_i$ 变分可缩短 $\gamma$，与最短性矛盾。所以直径 $\le\pi/\sqrt k$；$M$ 是有界闭集，由 Hopf–Rinow 定理紧。最后，万有覆叠 $\tilde M$ 带拉回度量仍完备且满足同样的曲率条件，故 $\tilde M$ 也紧，覆叠的层数有限，即 $\pi_1(M)$ 有限。

说明：

- 证明只对 $n-1$ 个方向的截面曲率**求和**，所以只需要 Ricci 曲率的下界。
- 球面 $S^n(1/\sqrt k)$ 说明直径估计是最优的；等号成立时 $M$ 必等距于该球面（Cheng 最大直径定理）。
- 条件“$k>0$”不能减弱为“$Ric>0$”：旋转抛物面 $z=x^2+y^2$ 完备且 $K>0$，但非紧，因为 $K$ 在无穷远处趋于 $0$。对**紧**流形，$Ric>0$ 自动有正下界。

## Cartan–Hadamard 定理

**定理（Cartan–Hadamard）** 设 $(M,g)$ 是完备连通的 $n$ 维黎曼流形，截面曲率处处 $K\le0$。则对任意 $p\in M$，$\exp_p:T_pM\to M$ 是覆叠映射。特别地，$M$ 的万有覆叠微分同胚于 $\R^n$；若 $M$ 单连通，则 $\exp_p$ 是微分同胚，$M\cong\R^n$。

**证明梗概** (1) $K\le0$ 时沿任何测地线没有共轭点（见题库），故 $\exp_p$ 处处是局部微分同胚。(2) 在 $T_pM$ 上取拉回度量 $\tilde g=\exp_p^*g$。过原点的直线是 $\tilde g$ 的测地线且对一切时间有定义，由 Hopf–Rinow 定理 $(T_pM,\tilde g)$ 完备。(3) 从完备流形出发的局部等距是覆叠映射。(4) 单连通空间的连通覆叠只能是同胚。

单连通、完备、$K\le0$ 的流形称为 **Hadamard 流形**（如 $\R^n$、$\mathbb{H}^n$）。其中任意两点由唯一的测地线连接，测地三角形内角和 $\le\pi$。

推论：若紧流形 $M$ 容许 $K\le0$ 的度量，则

- $M$ 的万有覆叠可缩，高阶同伦群 $\pi_k(M)=0$（$k\ge2$）；
- $\pi_1(M)$ 是无限群且无挠（有限群等距作用在 Hadamard 流形上必有不动点）。

所以 $S^n$（$n\ge2$）、$\mathbb{RP}^n$（$n\ge2$）、$S^2\times S^1$ 都不容许非正曲率的度量。

## Rauch 比较与体积比较

**定理（Rauch 比较，常曲率模型的形式）** 设 $\gamma$ 是单位速测地线，$J$ 是沿 $\gamma$ 的法 Jacobi 场，$J(0)=0$。

- 若沿 $\gamma$ 的截面曲率 $K\le\kappa$，则 $|J(t)|\ge s_\kappa(t)\,|D_tJ(0)|$，对 $s_\kappa$ 的第一个正零点之前的 $t$ 成立；
- 若 $K\ge\kappa$，则 $|J(t)|\le s_\kappa(t)\,|D_tJ(0)|$，对 $\gamma$ 的第一个共轭点之前的 $t$ 成立。

口诀：**曲率越大，Jacobi 场越短，测地线聚得越快。**

**定理（Bishop–Gromov 体积比较）** 设 $(M^n,g)$ 完备，$Ric\ge(n-1)k\,g$（$k$ 为任意实数）。记 $V_k(r)$ 为曲率 $k$ 的 $n$ 维单连通常曲率空间中半径 $r$ 的球的体积。则对任意 $p\in M$，函数

$$r\longmapsto\frac{\operatorname{Vol}B(p,r)}{V_k(r)}$$

单调不增，且当 $r\to0$ 时趋于 $1$。因此 $\operatorname{Vol}B(p,r)\le V_k(r)$；若对某个 $r$ 取等号，则 $B(p,r)$ 等距于模型空间中的球。

**证明梗概** 在测地极坐标下写体积元 $\mathcal A(r,\theta)\,\dd r\,\dd\theta$。$\partial_r\ln\mathcal A=H$ 是测地球面的平均曲率，它满足 Riccati 型不等式 $\partial_rH+\frac{H^2}{n-1}\le-Ric(\partial_r,\partial_r)\le-(n-1)k$。模型空间中等号成立，$H_k=(n-1)s_k'/s_k$。常微分不等式的比较给出 $H\le H_k$，即 $\mathcal A/\mathcal A_k$ 对 $r$ 不增；对方向积分（割迹之外体积元取为零只会更有利）即得结论。

二维模型的面积（由周长 $2\pi s_\kappa$ 积分）：

| 曲率 | 半径 $r$ 的圆周长 | 圆盘面积 |
| --- | --- | --- |
| $+1$ | $2\pi\sin r$ | $2\pi(1-\cos r)$ |
| $0$ | $2\pi r$ | $\pi r^2$ |
| $-1$ | $2\pi\sinh r$ | $2\pi(\cosh r-1)$ |

推论：

- $Ric\ge0$ 时 $\operatorname{Vol}B(p,r)\le\omega_nr^n$（$\omega_n$ 为欧氏单位球体积），体积至多多项式增长；并有**倍增性质** $\operatorname{Vol}B(p,2r)\le2^n\operatorname{Vol}B(p,r)$。
- $Ric\ge(n-1)g$ 时 $\operatorname{Vol}(M)\le\operatorname{Vol}(S^n)$，等号仅对标准球面成立。
- 反方向（Günther）：若 $K\le\kappa$，则在单射半径以内 $\operatorname{Vol}B(p,r)\ge V_\kappa(r)$。

## 曲率与拓扑：一览

| 假设（$M$ 完备连通） | 结论 | 定理 |
| --- | --- | --- |
| $Ric\ge(n-1)k>0$ | 紧，$\operatorname{diam}\le\pi/\sqrt k$，$\pi_1$ 有限 | Bonnet–Myers |
| $K\le0$ | 万有覆叠微分同胚于 $\R^n$ | Cartan–Hadamard |
| 紧，$K<0$ | $\pi_1$ 的非平凡交换子群都同构于 $\Z$ | Preissmann |
| 紧，偶数维，可定向，$K>0$ | 单连通 | Synge |
| 单连通，$\frac14<K\le1$ | 同胚（且微分同胚）于 $S^n$ | 球面定理 |

球面定理的同胚结论属于 Berger 与 Klingenberg（二十世纪六十年代），微分同胚结论由 Brendle 与 Schoen 在 2007 年用 Ricci 流证明。常数 $\frac14$ 最优：$\mathbb{CP}^n$（$n\ge2$）的 Fubini–Study 度量适当归一化后截面曲率恰好取遍 $[\frac14,1]$，而它不同胚于球面。

# 例题

## 例 1：哪些流形戴不上正 Ricci 曲率的度量

证明环面 $T^n$（$n\ge2$）和 $S^1\times S^2$ 上都不存在 Ricci 曲率处处为正的黎曼度量。

### 解

**化为一致正下界。** 设紧流形 $M$ 上有度量 $g$ 使 $Ric>0$。单位切丛紧，连续函数 $v\mapsto Ric(v,v)$ 在其上取到正的最小值，记为 $(n-1)k$，$k>0$。于是 $Ric\ge(n-1)k\,g$。

**用 Bonnet–Myers。** 紧流形完备，由定理，$\pi_1(M)$ 有限。

**与拓扑矛盾。** $\pi_1(T^n)=\Z^n$，$\pi_1(S^1\times S^2)=\Z$，都是无限群。矛盾。

等价的说法：万有覆叠 $\R^n$、$\R\times S^2$ 带上拉回度量后完备且 $Ric\ge(n-1)k>0$，应当紧，而它们非紧。

注意 $T^n$ 上有 $Ric\equiv0$ 的平坦度量，$S^1\times S^2$ 的乘积度量满足 $Ric\ge0$；定理排除的只是**严格正**。

## 例 2：哪些流形戴不上非正曲率的度量

判断下列紧流形是否容许截面曲率处处 $\le0$ 的度量：(a) $S^2\times S^1$；(b) 亏格 $2$ 的闭曲面 $\Sigma_2$；(c) $\Sigma_2\times S^1$；(d) $\mathbb{RP}^3$。

### 解

用 Cartan–Hadamard 定理的推论：容许 $K\le0$ 度量的紧流形，其万有覆叠必微分同胚于 $\R^n$。

**(a)** $S^2\times S^1$ 的万有覆叠是 $S^2\times\R$，它不可缩（$\pi_2\ne0$，或者说 $H^2\ne0$），不同胚于 $\R^3$。不容许。

**(b)** $\Sigma_2$ 容许常曲率 $-1$ 的双曲度量（由单值化定理，或把双曲正八边形的边配对粘合）。容许。它的万有覆叠是 $\mathbb{H}^2\cong\R^2$。

**(c)** 取 $\Sigma_2$ 的双曲度量与 $S^1$ 的标准度量的乘积。乘积度量的截面曲率为 $K(u,v)=K_{\Sigma}\cdot|u_1\wedge v_1|^2$（$S^1$ 因子是一维的，没有贡献），取值在 $[-1,0]$ 中。容许 $K\le0$（但不是 $K<0$：含 $S^1$ 方向的平面曲率为零）。

**(d)** $\mathbb{RP}^3$ 的万有覆叠是 $S^3$，是紧的，不同胚于 $\R^3$。不容许。也可以说 $\pi_1=\Z/2$ 有挠。

## 例 3：比较三种几何中圆盘的面积

求曲率 $\kappa=1,0,-1$ 的模型曲面上半径 $r$ 的测地圆盘面积，并在 $r=\ln3$ 处比较双曲与欧氏的数值。

### 解

半径 $\rho$ 的测地圆周长为 $2\pi s_\kappa(\rho)$。由 Gauss 引理度量为 $\dd\rho^2+s_\kappa(\rho)^2\,\dd\theta^2$，面积

$$A_\kappa(r)=\int_0^r2\pi s_\kappa(\rho)\,\dd\rho.$$

- $\kappa=1$：$A=2\pi\int_0^r\sin\rho\,\dd\rho=2\pi(1-\cos r)$；
- $\kappa=0$：$A=\pi r^2$；
- $\kappa=-1$：$A=2\pi\int_0^r\sinh\rho\,\dd\rho=2\pi(\cosh r-1)$。

由 $1-\cos r\le\frac{r^2}2\le\cosh r-1$ 知 $A_1\le A_0\le A_{-1}$，与体积比较定理一致。

取 $r=\ln3$：$\cosh(\ln3)=\frac12\big(3+\frac13\big)=\frac53$，所以 $A_{-1}=2\pi\cdot\frac23=\frac{4\pi}3\approx4.19$；而 $A_0=\pi(\ln3)^2\approx3.79$。当 $r\to\infty$ 时 $A_{-1}\sim\pi e^r$，指数增长——这正是负曲率空间“比欧氏空间宽敞得多”的含义。

# 易错点

- 把 Bonnet–Myers 的条件弱化成“曲率处处为正”。需要的是**一致的正下界**；抛物面 $z=x^2+y^2$ 完备、$K>0$ 却非紧。紧流形上两者等价，非紧时不等价。
- 把 $Ric\ge(n-1)k$ 中的系数弄错。常曲率 $k$ 的空间 $Ric=(n-1)k\,g$，所以与“$K\ge k$”对应的是 $Ric\ge(n-1)k$，直径界是 $\pi/\sqrt k$ 而不是 $\pi/\sqrt{(n-1)k}$。
- 认为 Cartan–Hadamard 说“非正曲率流形同胚于 $\R^n$”。结论是**万有覆叠**微分同胚于 $\R^n$；平坦环面、双曲曲面都是紧的非正曲率流形。
- 把体积比较的方向记反。Ricci 曲率下界给出体积**上界**（Bishop–Gromov），截面曲率上界给出体积**下界**（Günther，且只在单射半径内）。
- 忽略完备性假设。挖去一点的单位球面曲率为 $1$ 却非紧；这些定理对不完备的流形都不成立。

# 题库

## [fill] 难度2
设 $(M,g)$ 是完备连通的 $3$ 维黎曼流形，满足 $Ric\ge8g$。由 Bonnet–Myers 定理，$\operatorname{diam}M\le\pi/$____。

= 2

### 解析
把条件写成 $Ric\ge(n-1)k\,g$：$n=3$，$(n-1)k=2k=8$，故 $k=4$。直径上界是 $\pi/\sqrt k=\pi/2$。检验：半径 $\frac12$ 的球面 $S^3(\frac12)$ 截面曲率为 $4$，$Ric=8g$，直径恰为 $\frac\pi2$。若错把 $8$ 直接当作 $k$，会得到 $\pi/\sqrt8$。

## [choice] 难度3
下列紧流形中，容许 Ricci 曲率处处为正的黎曼度量的是

- (x) $S^3$
- ( ) $T^3$
- ( ) $S^2\times S^1$
- ( ) $\Sigma_2\times S^1$（$\Sigma_2$ 为亏格 $2$ 的闭曲面）

### 解析
紧流形上 $Ric>0$ 自动有正下界，由 Bonnet–Myers 定理基本群必须有限。$T^3$、$S^2\times S^1$、$\Sigma_2\times S^1$ 的基本群都含有无限循环子群，故不容许。$S^3$ 的标准度量 $Ric=2g>0$。

## [tf] 难度3
完备且截面曲率处处为正的黎曼流形一定是紧的。

= 错

### 解析
反例：$\R^3$ 中的旋转抛物面 $z=x^2+y^2$。它是闭子集，诱导度量完备；Gauss 曲率 $K=\frac4{(1+4r^2)^2}>0$，但非紧。Bonnet–Myers 定理需要曲率有一致的正下界，这里 $K\to0$。

## [tf] 难度3
完备、单连通、截面曲率处处 $\le0$ 的 $n$ 维黎曼流形微分同胚于 $\R^n$。

= 对

### 解析
这是 Cartan–Hadamard 定理：$K\le0$ 保证没有共轭点，$\exp_p:T_pM\to M$ 是覆叠映射；$M$ 单连通，所以它是微分同胚。

## [multi] 难度4
下列紧流形中，**不**容许截面曲率处处 $\le0$ 的黎曼度量的有

- (x) $S^3$
- (x) $S^2\times T^2$
- (x) $\mathbb{RP}^3$
- ( ) $T^3$
- ( ) $\Sigma_2\times S^1$（$\Sigma_2$ 为亏格 $2$ 的闭曲面）

### 解析
由 Cartan–Hadamard 定理，容许 $K\le0$ 的紧流形的万有覆叠必须微分同胚于 $\R^n$。$S^3$ 自身单连通且紧；$S^2\times T^2$ 的万有覆叠 $S^2\times\R^2$ 有非平凡的 $\pi_2$；$\mathbb{RP}^3$ 的万有覆叠是 $S^3$。它们都不容许。$T^3$ 有平坦度量；$\Sigma_2\times S^1$ 取双曲度量与圆周的乘积，截面曲率在 $[-1,0]$ 中。

## [choice] 难度3
在曲率为 $-1$ 的双曲平面上，半径为 $r$ 的测地圆盘的面积是

- (x) $2\pi(\cosh r-1)$
- ( ) $2\pi\sinh r$
- ( ) $\pi\sinh^2r$
- ( ) $2\pi(1-\cos r)$

### 解析
半径 $\rho$ 的测地圆周长为 $2\pi\sinh\rho$，面积是 $\int_0^r2\pi\sinh\rho\,\dd\rho=2\pi(\cosh r-1)$。$2\pi\sinh r$ 是周长而不是面积；$2\pi(1-\cos r)$ 是单位球面上的结果；$\pi\sinh^2r$ 是把欧氏公式 $\pi r^2$ 中的 $r$ 机械地换成 $\sinh r$，不对（正确结果可写成 $4\pi\sinh^2\frac r2$）。

## [fill] 难度3
设 $(M,g)$ 是完备的 $3$ 维黎曼流形，$Ric\ge0$。Bishop–Gromov 定理给出：对任意 $p$ 和 $r>0$，$\operatorname{Vol}B(p,2r)\le$ ____ $\cdot\operatorname{Vol}B(p,r)$（填最优的普适常数）。

= 8

### 解析
取 $k=0$，模型是欧氏空间，$V_0(r)=\omega_3r^3$。比值 $\operatorname{Vol}B(p,r)/V_0(r)$ 单调不增，所以 $\frac{\operatorname{Vol}B(p,2r)}{V_0(2r)}\le\frac{\operatorname{Vol}B(p,r)}{V_0(r)}$，即 $\operatorname{Vol}B(p,2r)\le\frac{V_0(2r)}{V_0(r)}\operatorname{Vol}B(p,r)=2^3\operatorname{Vol}B(p,r)$。欧氏空间取到等号，所以 $8$ 最优。

## [open] 难度4
设 $M$ 是紧的连通黎曼流形，Ricci 曲率处处为正。利用 Bonnet–Myers 定理中关于直径与紧性的结论，证明 $\pi_1(M)$ 是有限群。

### 解析
**一致下界。** $M$ 紧，故单位切丛 $SM=\{v\in TM:|v|=1\}$ 紧。$v\mapsto Ric(v,v)$ 是 $SM$ 上的正连续函数，有正的最小值 $c$。令 $k=c/(n-1)>0$，则 $Ric\ge(n-1)k\,g$。

**提升到万有覆叠。** 设 $\pi:\tilde M\to M$ 是万有覆叠，取 $\tilde g=\pi^*g$。$\pi$ 是局部等距，所以 $\tilde g$ 的 Ricci 曲率同样满足 $\widetilde{Ric}\ge(n-1)k\,\tilde g$。$\tilde g$ 完备：$\tilde M$ 中的任一测地线投影为 $M$ 的测地线，后者（$M$ 紧故完备）可无限延伸，再由覆叠的道路提升性质提升回 $\tilde M$，所以 $\tilde M$ 的测地线可无限延伸。

**应用定理。** 由 Bonnet–Myers 定理，$(\tilde M,\tilde g)$ 直径有界，从而是有界闭集；完备流形的有界闭集紧，故 $\tilde M$ 紧。

**数纤维。** 对 $x\in M$，纤维 $\pi^{-1}(x)$ 是紧空间 $\tilde M$ 的离散闭子集，故有限。而万有覆叠的纤维与 $\pi_1(M)$ 一一对应，所以 $\pi_1(M)$ 有限。

## [open] 难度4
设 $(M,g)$ 的截面曲率处处 $\le0$，$\gamma$ 是测地线，$J$ 是沿 $\gamma$ 的 Jacobi 场，$J(0)=0$ 且 $J\not\equiv0$。证明对所有 $t\ne0$ 有 $J(t)\ne0$。（即非正曲率流形上没有共轭点。）

### 解析
令 $f(t)=|J(t)|^2=\langle J,J\rangle$。求导：

$$f'=2\langle D_tJ,J\rangle,\qquad f''=2|D_tJ|^2+2\langle D_t^2J,J\rangle.$$

由 Jacobi 方程 $D_t^2J=-R(J,\dot\gamma)\dot\gamma$，

$$f''=2|D_tJ|^2-2\,Rm(J,\dot\gamma,\dot\gamma,J).$$

而 $Rm(J,\dot\gamma,\dot\gamma,J)=K(J,\dot\gamma)\big(|J|^2|\dot\gamma|^2-\langle J,\dot\gamma\rangle^2\big)\le0$（当 $J$ 与 $\dot\gamma$ 线性相关时该项为零；否则截面曲率 $\le0$ 而括号为正）。所以 $f''\ge2|D_tJ|^2\ge0$，$f$ 是凸函数，且 $f\ge0$，$f(0)=0$。

反设存在 $t_0\ne0$ 使 $J(t_0)=0$，不妨 $t_0>0$。凸函数 $f$ 在 $[0,t_0]$ 上不超过端点值的线性插值，即 $f\le0$；又 $f\ge0$，故 $f\equiv0$ 于 $[0,t_0]$，即 $J$ 在一个区间上恒为零。于是在该区间内某点 $J=0$ 且 $D_tJ=0$，由二阶线性常微分方程解的唯一性 $J\equiv0$，与假设矛盾。

所以 $J$ 除 $t=0$ 外没有零点，沿 $\gamma$ 没有与 $\gamma(0)$ 共轭的点。这意味着 $\exp_p$ 的微分处处非退化，是 Cartan–Hadamard 定理证明的第一步。
