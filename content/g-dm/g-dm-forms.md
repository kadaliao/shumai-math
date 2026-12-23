---
id: g-dm-forms
summary: 在流形上建立微分形式的外微分、定向与积分，证明 Stokes 定理，并用 Cartan 公式计算 Lie 导数。
---

# 直觉

在 $\R^n$ 里积分一个函数，换元时要乘 Jacobi 行列式的绝对值；所以“函数的积分”在流形上没有意义——换一张地图，数值就变了。能在流形上积分的对象必须自带一个恰好抵消 Jacobi 行列式的变换律。微分 $n$-形式 $f\,\dd x^1\wedge\cdots\wedge\dd x^n$ 正是如此：换坐标时它自动多出一个 $\det$。更一般地，$k$-形式是“可以在 $k$ 维子流形上积分的东西”：$1$-形式沿曲线积分（功），$2$-形式在曲面上积分（通量）。

还差一个符号问题：形式变换时乘的是 $\det$，积分换元乘的是 $|\det|$。两者一致需要所有转移映射的 $\det>0$，这就是**定向**。Möbius 带上无法做到，所以它上面不能积分 $2$-形式。

本科学过的 Green 公式、Gauss 公式、Stokes 公式和微积分基本定理，看上去是四个定理，其实是一句话：$\int_M\dd\omega=\int_{\partial M}\omega$——“区域内部的总变化等于边界上的总量”。外微分 $\dd$ 同时扮演梯度、旋度、散度的角色，而 $\dd^2=0$ 把“旋度的散度为零”“梯度的旋度为零”一并收入囊中。最后，形式沿向量场的流如何变化？Cartan 的“魔术公式” $\mathcal L_X=\dd\iota_X+\iota_X\dd$ 把这个导数化成了纯代数运算。

# 讲解

## 微分形式与楔积

**微分 $k$-形式**是丛 $\Lambda^kT^*M$ 的光滑截面，即全反对称的 $(0,k)$ 张量场；全体记作 $\Omega^k(M)$，$\Omega^0(M)=C^\infty(M)$，$k>n=\dim M$ 时 $\Omega^k(M)=0$。$\Lambda^kT^*_pM$ 的维数是 $\binom nk$，在坐标下

$$\omega=\sum_{i_1<\cdots<i_k}\omega_{i_1\cdots i_k}\,\dd x^{i_1}\wedge\cdots\wedge\dd x^{i_k}.$$

**楔积**（本文采用行列式约定）：对 $\alpha\in\Omega^k$，$\beta\in\Omega^l$，

$$(\alpha\wedge\beta)(v_1,\dots,v_{k+l})=\frac1{k!\,l!}\sum_{\sigma\in S_{k+l}}\operatorname{sgn}(\sigma)\,\alpha(v_{\sigma(1)},\dots,v_{\sigma(k)})\,\beta(v_{\sigma(k+1)},\dots,v_{\sigma(k+l)}).$$

在此约定下 $\dd x^1\wedge\cdots\wedge\dd x^k(v_1,\dots,v_k)=\det\big(\dd x^i(v_j)\big)$。楔积结合、双线性，并且**分次交换**：

$$\alpha\wedge\beta=(-1)^{kl}\beta\wedge\alpha.$$

特别地，奇数次形式满足 $\alpha\wedge\alpha=0$，偶数次形式则未必。光滑映射 $F:M\to N$ 诱导**拉回** $F^*:\Omega^k(N)\to\Omega^k(M)$，它与楔积相容：$F^*(\alpha\wedge\beta)=F^*\alpha\wedge F^*\beta$。对 $n$ 维流形间的映射，$F^*(u\,\dd y^1\wedge\cdots\wedge\dd y^n)=(u\circ F)\det(DF)\,\dd x^1\wedge\cdots\wedge\dd x^n$。

## 外微分

**定理** 存在唯一的一族 $\R$-线性映射 $\dd:\Omega^k(M)\to\Omega^{k+1}(M)$（$k\ge0$）满足

1. 对函数 $f$，$\dd f$ 是通常的微分：$\dd f(X)=Xf$；
2. $\dd\circ\dd=0$；
3. （反导子）$\dd(\alpha\wedge\beta)=\dd\alpha\wedge\beta+(-1)^k\alpha\wedge\dd\beta$，$\alpha\in\Omega^k$。

在坐标下 $\dd(\omega_I\,\dd x^I)=\dd\omega_I\wedge\dd x^I$。此外 $\dd$ 与拉回交换：$F^*\dd\omega=\dd F^*\omega$。

$\dd^2=0$ 的本质是混合偏导数对称：$\dd(\dd f)=\partial_i\partial_jf\,\dd x^i\wedge\dd x^j=0$。满足 $\dd\omega=0$ 的形式称为**闭**的，形如 $\dd\eta$ 的称为**恰当**的；恰当必闭，反过来不一定（例 1），其差别由 de Rham 上同调度量。

**不变公式。** 对 $1$-形式 $\omega$ 和向量场 $X,Y$：

$$\dd\omega(X,Y)=X(\omega(Y))-Y(\omega(X))-\omega([X,Y]).$$

## 定向与带边流形

$n$ 维流形 $M$ 称为**可定向**的，如果下列等价条件之一成立：

- 存在图册，所有转移映射的 Jacobi 行列式为正（定向图册）；
- 存在处处非零的 $n$-形式（体积形式）。

选定这样的图册（或体积形式的正倍数等价类）就是选定一个**定向**；连通的可定向流形恰有两个定向。

| 流形 | 是否可定向 |
| --- | --- |
| $S^n$、$T^n$、任何 Lie 群 | 是 |
| $\mathbb{RP}^n$ | 当且仅当 $n$ 为奇数 |
| $\mathbb{CP}^n$ 及任何复流形 | 是（全纯转移映射的实 Jacobi 行列式为 $\lvert\det_{\C}\rvert^2>0$） |
| Möbius 带、Klein 瓶 | 否 |

$\mathbb{RP}^n=S^n/\{\pm1\}$ 的结论来自对径映射 $x\mapsto-x$：它保持 $S^n$ 的定向当且仅当 $n$ 为奇数。

**带边流形**以半空间 $\mathbb{H}^n=\{x\in\R^n:x^n\ge0\}$ 的开集为模型。边界 $\partial M$ 是 $n-1$ 维无边流形。$M$ 的定向在 $\partial M$ 上诱导**边界定向**：$T_p\partial M$ 的基 $(v_1,\dots,v_{n-1})$ 为正，当且仅当 $(N,v_1,\dots,v_{n-1})$ 是 $T_pM$ 的正基，其中 $N$ 是指向外的向量（“外法向优先”）。

## 积分

设 $M$ 是定向 $n$ 维流形，$\omega$ 是紧支 $n$-形式。若 $\operatorname{supp}\omega$ 含于一张正定向图卡 $(U,\varphi)$，且 $(\varphi^{-1})^*\omega=f\,\dd x^1\wedge\cdots\wedge\dd x^n$，定义

$$\int_M\omega=\int_{\varphi(U)}f\,\dd x^1\cdots\dd x^n.$$

换另一张正定向图卡，被积函数多出因子 $\det(DG)>0$，恰好等于重积分换元公式里的 $|\det DG|$，所以定义合理。一般情形取从属于定向图册的单位分解 $\{\psi_\alpha\}$，令 $\int_M\omega=\sum_\alpha\int_M\psi_\alpha\omega$。若 $F:N\to M$ 是保定向的微分同胚，则 $\int_NF^*\omega=\int_M\omega$；反定向时差一个负号。

$k$-形式在定向 $k$ 维子流形 $S\overset{i}{\hookrightarrow}M$ 上的积分定义为 $\int_Si^*\omega$。

## Stokes 定理

**定理（Stokes）** 设 $M$ 是定向的 $n$ 维光滑带边流形，$\partial M$ 取边界定向，$\omega\in\Omega^{n-1}(M)$ 具有紧支集。则

$$\int_M\dd\omega=\int_{\partial M}\omega.$$

当 $\partial M=\varnothing$ 时右边理解为 $0$：**闭流形上恰当的最高次形式积分为零**。

**证明梗概** 由单位分解和线性性，可设 $\omega$ 支在一张图卡内，问题化到 $\R^n$ 或 $\mathbb{H}^n$。写 $\omega=\sum_i\omega_i\,\dd x^1\wedge\cdots\wedge\widehat{\dd x^i}\wedge\cdots\wedge\dd x^n$，则 $\dd\omega=\sum_i(-1)^{i-1}\partial_i\omega_i\,\dd x^1\wedge\cdots\wedge\dd x^n$。用 Fubini 定理先对 $x^i$ 积分：$i<n$ 时积分区间是整条直线，紧支性给出 $0$；$i=n$ 时 $\int_0^\infty\partial_n\omega_n\,\dd x^n=-\omega_n(x',0)$。于是 $\int_{\mathbb{H}^n}\dd\omega=(-1)^n\int_{\R^{n-1}}\omega_n(x',0)\,\dd x'$。另一方面，外法向是 $-\partial_n$，边界定向与 $\R^{n-1}$ 的标准定向相差符号 $(-1)^n$，故 $\int_{\partial\mathbb{H}^n}\omega$ 等于同一个数。整个证明只用到微积分基本定理。

| 维数与次数 | 经典名称 |
| --- | --- |
| $M=[a,b]$，$\omega=f$ | 微积分基本定理 |
| 平面区域，$\omega=P\,\dd x+Q\,\dd y$ | Green 公式 |
| $\R^3$ 中的曲面，$1$-形式 | 经典 Stokes（旋度）公式 |
| $\R^3$ 中的区域，$2$-形式 | Gauss 散度公式 |

## 内乘、Lie 导数与 Cartan 公式

**内乘** $\iota_X:\Omega^k\to\Omega^{k-1}$：$(\iota_X\omega)(Y_1,\dots,Y_{k-1})=\omega(X,Y_1,\dots,Y_{k-1})$。它是反导子，$\iota_X(\alpha\wedge\beta)=\iota_X\alpha\wedge\beta+(-1)^k\alpha\wedge\iota_X\beta$，且 $\iota_X^2=0$。

**Lie 导数** 设 $\theta_t$ 是 $X$ 的流，

$$\mathcal L_X\omega=\frac{\dd}{\dd t}\Big|_{t=0}\theta_t^*\omega.$$

它度量 $\omega$ 沿流的变化率：$\mathcal L_X\omega=0$ 当且仅当流保持 $\omega$。$\mathcal L_Xf=Xf$，$\mathcal L_X$ 是导子（$\mathcal L_X(\alpha\wedge\beta)=\mathcal L_X\alpha\wedge\beta+\alpha\wedge\mathcal L_X\beta$），并与 $\dd$ 交换。

**定理（Cartan 公式）**

$$\mathcal L_X\omega=\dd(\iota_X\omega)+\iota_X(\dd\omega).$$

**证明梗概** 令 $P_X=\dd\iota_X+\iota_X\dd$。两个奇次反导子的反交换子是导子，所以 $P_X$ 与 $\mathcal L_X$ 都是 $\Omega^*(M)$ 上保持次数的导子，且都与 $\dd$ 交换。在函数上 $P_Xf=\iota_X\dd f=Xf=\mathcal L_Xf$；在 $\dd f$ 上两者都等于 $\dd(Xf)$。而局部上任何形式都由函数与 $\dd x^i$ 通过楔积生成，故 $P_X=\mathcal L_X$。

常用的配套恒等式：$\mathcal L_{[X,Y]}=[\mathcal L_X,\mathcal L_Y]$，$\iota_{[X,Y]}=[\mathcal L_X,\iota_Y]$。应用举例：取体积形式 $\mu$，$\mathcal L_X\mu=\dd(\iota_X\mu)=(\operatorname{div}X)\mu$ 定义了散度；流保持体积当且仅当 $\operatorname{div}X=0$。

# 例题

## 例 1：闭而不恰当的形式

在 $M=\R^2\setminus\{0\}$ 上令 $\omega=\dfrac{x\,\dd y-y\,\dd x}{x^2+y^2}$。证明 $\omega$ 是闭的，但不是恰当的。

### 解

**闭。** 记 $r^2=x^2+y^2$，$\omega=P\,\dd x+Q\,\dd y$，$P=-y/r^2$，$Q=x/r^2$。则

$$\frac{\partial Q}{\partial x}=\frac{r^2-2x^2}{r^4}=\frac{y^2-x^2}{r^4},\qquad\frac{\partial P}{\partial y}=-\frac{r^2-2y^2}{r^4}=\frac{y^2-x^2}{r^4},$$

所以 $\dd\omega=\left(\partial_xQ-\partial_yP\right)\dd x\wedge\dd y=0$。

**不恰当。** 把单位圆参数化为 $(\cos t,\sin t)$，$t\in[0,2\pi]$，则 $i^*\omega=\cos t\cdot\cos t\,\dd t-\sin t\cdot(-\sin t)\,\dd t=\dd t$，所以 $\int_{S^1}\omega=2\pi$。假如 $\omega=\dd f$，由 Stokes 定理（$S^1$ 无边）应有 $\int_{S^1}\dd f=0$，矛盾。

在极坐标下 $\omega=\dd\theta$（上一节算过 $x\,\dd y-y\,\dd x=r^2\,\dd\theta$），它局部是角度函数的微分，但角度函数不能整体定义。“闭而不恰当”探测到了平面上的那个洞。

## 例 2：用 Cartan 公式算 Lie 导数

在 $\R^2$ 上取 $X=x\,\partial_x+y\,\partial_y$，$\omega=\dd x\wedge\dd y$。用 Cartan 公式求 $\mathcal L_X\omega$，并用流直接验证。

### 解

**Cartan 公式。** $\dd\omega=0$（平面上没有 $3$-形式）。内乘：

$$\iota_X(\dd x\wedge\dd y)=\dd x(X)\,\dd y-\dd y(X)\,\dd x=x\,\dd y-y\,\dd x.$$

所以 $\mathcal L_X\omega=\dd(x\,\dd y-y\,\dd x)=\dd x\wedge\dd y-\dd y\wedge\dd x=2\,\dd x\wedge\dd y=2\omega$。

**用流验证。** $X$ 的流是伸缩 $\theta_t(x,y)=(e^tx,e^ty)$，$\theta_t^*(\dd x\wedge\dd y)=e^{2t}\,\dd x\wedge\dd y$，对 $t$ 在 $0$ 处求导得 $2\omega$，一致。

这也说明 $\operatorname{div}X=2$：伸缩流使面积按 $e^{2t}$ 增长。

## 例 3：用 Stokes 定理求球面面积

在 $\R^3$ 上令 $\omega=x\,\dd y\wedge\dd z+y\,\dd z\wedge\dd x+z\,\dd x\wedge\dd y$。求 $\int_{S^2}\omega$，其中 $S^2$ 取作单位球 $B$ 的边界定向。

### 解

$\dd\omega=\dd x\wedge\dd y\wedge\dd z+\dd y\wedge\dd z\wedge\dd x+\dd z\wedge\dd x\wedge\dd y=3\,\dd x\wedge\dd y\wedge\dd z$（后两项是轮换，符号为正）。由 Stokes 定理

$$\int_{S^2}\omega=\int_B3\,\dd x\wedge\dd y\wedge\dd z=3\cdot\frac{4\pi}{3}=4\pi.$$

注意 $\omega=\iota_N(\dd x\wedge\dd y\wedge\dd z)$，其中 $N=x\,\partial_x+y\,\partial_y+z\,\partial_z$ 在球面上是单位外法向，所以 $\omega$ 限制在 $S^2$ 上就是面积形式，$4\pi$ 正是单位球面的面积。

# 易错点

- 认为 $\alpha\wedge\alpha=0$ 永远成立。这只对奇数次形式成立；$\alpha=\dd x^1\wedge\dd x^2+\dd x^3\wedge\dd x^4$ 满足 $\alpha\wedge\alpha=2\,\dd x^1\wedge\dd x^2\wedge\dd x^3\wedge\dd x^4\ne0$。
- Leibniz 法则漏掉符号 $(-1)^k$。$\dd(\alpha\wedge\beta)=\dd\alpha\wedge\beta+(-1)^{\deg\alpha}\alpha\wedge\dd\beta$，内乘 $\iota_X$ 也有同样的符号；Lie 导数 $\mathcal L_X$ 是偶次的，没有符号。
- 在不可定向流形上积分 $n$-形式，或用 Stokes 定理时不管边界定向。定向弄反，结果差一个负号；下半球面的“外法向”朝下，对应的 $\dd x\wedge\dd y$ 是负定向。
- 把“闭”当成“恰当”。$\R^2\setminus\{0\}$ 上的 $\dd\theta$ 闭而不恰当；Poincaré 引理只对可缩的区域保证（次数 $\ge1$ 的）闭形式恰当，其他区域要看上同调。
- 用 Cartan 公式时只算一项。$\dd\omega\ne0$ 时 $\iota_X\dd\omega$ 不能丢；$\omega$ 是函数时 $\iota_X\omega=0$，只剩 $\iota_X\dd f=Xf$。

# 题库

## [fill] 难度1
在 $6$ 维流形 $M$ 上，丛 $\Lambda^3T^*M$ 的秩（即一点处 $3$-形式空间的维数）是 ____。

= 20

### 解析
$\Lambda^kT_p^*M$ 以 $\dd x^{i_1}\wedge\dd x^{i_2}\wedge\dd x^{i_3}$（$i_1<i_2<i_3$）为基，个数是 $\binom nk=\binom63=20$。

## [tf] 难度2
实射影平面 $\mathbb{RP}^2$ 是可定向流形。

= 错

### 解析
$\mathbb{RP}^n=S^n/\{\pm1\}$ 可定向当且仅当对径映射保持 $S^n$ 的定向，即 $n$ 为奇数。$n=2$ 时对径映射反转定向，所以 $\mathbb{RP}^2$ 不可定向（它包含一条 Möbius 带）。$\mathbb{RP}^1\cong S^1$、$\mathbb{RP}^3$ 则是可定向的。

## [tf] 难度3
对流形上任意的微分形式 $\alpha$，都有 $\alpha\wedge\alpha=0$。

= 错

### 解析
由分次交换律 $\alpha\wedge\alpha=(-1)^{k^2}\alpha\wedge\alpha$，只有 $k$ 为奇数时才能推出 $\alpha\wedge\alpha=0$。反例：$\R^4$ 上的 $2$-形式 $\alpha=\dd x^1\wedge\dd x^2+\dd x^3\wedge\dd x^4$，$\alpha\wedge\alpha=2\,\dd x^1\wedge\dd x^2\wedge\dd x^3\wedge\dd x^4\ne0$。这正是辛形式的非退化性。

## [choice] 难度3
设 $S^2\subset\R^3$ 是单位球面，取作单位球的边界定向（外法向）。则 $\displaystyle\int_{S^2}z\,\dd x\wedge\dd y$ 等于

- (x) $\dfrac{4\pi}{3}$
- ( ) $4\pi$
- ( ) $0$
- ( ) $\dfrac{2\pi}{3}$

### 解析
由 Stokes 定理，$\int_{S^2}z\,\dd x\wedge\dd y=\int_B\dd z\wedge\dd x\wedge\dd y=\int_B\dd x\wedge\dd y\wedge\dd z=\frac{4\pi}3$（轮换三个因子符号不变）。直接算也可以：上半球面贡献 $\int_{r\le1}\sqrt{1-r^2}\,\dd A=\frac{2\pi}3$；下半球面上 $z<0$，同时外法向朝下使 $\dd x\wedge\dd y$ 为负定向，两个负号相消，又贡献 $\frac{2\pi}3$。忘记下半球面定向相反会得到 $0$；只算一个半球得到 $\frac{2\pi}3$。

## [choice] 难度3
在 $\R^2$ 上取 $X=x\,\partial_y-y\,\partial_x$，$\omega=x\,\dd y$。则 $\mathcal L_X\omega$ 等于

- (x) $x\,\dd x-y\,\dd y$
- ( ) $x\,\dd x+y\,\dd y$
- ( ) $2x\,\dd x$
- ( ) $-x\,\dd x-y\,\dd y$

### 解析
用 Cartan 公式。$\iota_X\omega=x\cdot\dd y(X)=x\cdot x=x^2$，$\dd(\iota_X\omega)=2x\,\dd x$。又 $\dd\omega=\dd x\wedge\dd y$，$\iota_X(\dd x\wedge\dd y)=\dd x(X)\,\dd y-\dd y(X)\,\dd x=-y\,\dd y-x\,\dd x$。相加得 $\mathcal L_X\omega=x\,\dd x-y\,\dd y$。漏掉 $\iota_X\dd\omega$、只算 $\dd(\iota_X\omega)$ 会得到 $2x\,\dd x$。也可直接验证：$\mathcal L_X(x\,\dd y)=(Xx)\,\dd y+x\,\dd(Xy)=-y\,\dd y+x\,\dd x$。

## [multi] 难度3
下列流形中可定向的有

- (x) $\mathbb{RP}^3$
- (x) $\mathbb{CP}^2$
- ( ) $\mathbb{RP}^4$
- ( ) Klein 瓶

### 解析
$\mathbb{RP}^n$ 可定向当且仅当 $n$ 为奇数，故 $\mathbb{RP}^3$ 可定向、$\mathbb{RP}^4$ 不可定向。复流形的全纯转移映射 $G$ 看作实映射时 Jacobi 行列式为 $|\det_\C DG|^2>0$，所以 $\mathbb{CP}^2$ 自带定向。Klein 瓶包含 Möbius 带作为开子集，而可定向流形的开子集可定向，故 Klein 瓶不可定向。

## [fill] 难度3
设 $F:S^1\to S^1$，$F(z)=z^3$（$S^1$ 视为单位复数，$\dd\theta$ 为标准的角度 $1$-形式，$S^1$ 取逆时针定向）。则 $\displaystyle\int_{S^1}F^*(\dd\theta)=$ ____ $\pi$。

= 6

### 解析
用角度坐标，$F(e^{i\theta})=e^{3i\theta}$，即 $\theta\mapsto3\theta$，所以 $F^*(\dd\theta)=3\,\dd\theta$，积分为 $3\times2\pi=6\pi$。数 $3$ 是 $F$ 的映射度：$\int F^*\omega=\deg F\cdot\int\omega$。

## [open] 难度3
对 $1$-形式 $\omega$ 与向量场 $X,Y$，证明不变公式

$$\dd\omega(X,Y)=X(\omega(Y))-Y(\omega(X))-\omega([X,Y]).$$

### 解析
等式两边对 $\omega$ 都是 $\R$-线性的，并且是局部的（在一点的值只依赖各量在该点附近的值）。在图卡内任何 $1$-形式都是 $\omega_i\,\dd x^i$，即形如 $f\,\dd g$ 的有限和，所以只需对 $\omega=f\,\dd g$ 验证。

左边：$\dd\omega=\dd f\wedge\dd g$，按行列式约定

$$\dd\omega(X,Y)=\dd f(X)\,\dd g(Y)-\dd f(Y)\,\dd g(X)=(Xf)(Yg)-(Yf)(Xg).$$

右边：$\omega(Y)=f\,Yg$，$\omega(X)=f\,Xg$，$\omega([X,Y])=f\,(XYg-YXg)$，于是

$$\begin{aligned}X(f\,Yg)-Y(f\,Xg)-f(XYg-YXg)&=(Xf)(Yg)+f\,XYg-(Yf)(Xg)-f\,YXg-f\,XYg+f\,YXg\\&=(Xf)(Yg)-(Yf)(Xg).\end{aligned}$$

两边相等。

## [open] 难度4
设 $M$ 是紧的定向 $n$ 维光滑带边流形，$\partial M\ne\varnothing$。用 Stokes 定理证明：不存在光滑映射 $r:M\to\partial M$ 使得 $r|_{\partial M}=\mathrm{id}$（即边界不是整体的光滑收缩核）。

### 解析
反设这样的 $r$ 存在，记 $i:\partial M\hookrightarrow M$ 为包含映射，则 $r\circ i=\mathrm{id}_{\partial M}$。

$\partial M$ 是紧的定向 $n-1$ 维流形（取边界定向），取它上面的一个正定向体积形式 $\omega\in\Omega^{n-1}(\partial M)$，则 $\int_{\partial M}\omega>0$。

一方面，$i^*r^*\omega=(r\circ i)^*\omega=\omega$，所以

$$\int_{\partial M}\omega=\int_{\partial M}i^*(r^*\omega)=\int_M\dd(r^*\omega),$$

最后一步是对 $M$ 上的 $(n-1)$-形式 $r^*\omega$ 用 Stokes 定理（$M$ 紧，支集条件自动满足）。

另一方面，$\dd(r^*\omega)=r^*(\dd\omega)$，而 $\dd\omega$ 是 $n-1$ 维流形 $\partial M$ 上的 $n$-形式，必为零。所以 $\int_M\dd(r^*\omega)=0$，与 $\int_{\partial M}\omega>0$ 矛盾。

取 $M$ 为闭球，这就是“球不能光滑地收缩到球面”，由它可推出 Brouwer 不动点定理。
