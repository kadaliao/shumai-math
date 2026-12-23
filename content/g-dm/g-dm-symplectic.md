---
id: g-dm-symplectic
summary: 用闭的非退化 2-形式描述相空间：Darboux 定理、Hamilton 向量场、Poisson 括号与矩映射。
---

# 直觉

经典力学里，一个系统的状态由位置 $q$ 和动量 $p$ 共同描述，全体状态构成相空间。Hamilton 方程 $\dot q=\partial H/\partial p$，$\dot p=-\partial H/\partial q$ 看上去只是一组方程，背后却藏着一个几何结构：把能量函数 $H$ 的微分 $\dd H$（一个余向量）变成运动方向（一个向量）的那台“机器”。在黎曼几何里，度量也能把余向量变成向量，得到的是梯度，沿梯度走函数值变化最快；辛形式 $\omega=\dd q\wedge\dd p$ 是**反对称**的，它给出的向量场沿等能面“横着走”，所以能量守恒。

反对称还带来第二个后果：$\omega$ 量的不是长度，而是 $(q,p)$ 平面上的**有向面积**。Hamilton 流保持 $\omega$，所以保持相空间的体积（Liouville 定理）。辛几何就是研究“保持 $\omega$ 的变换”的几何。

它与黎曼几何的气质截然不同。黎曼流形有曲率这个局部不变量，球面和平面在任何小邻域里都能区分。辛流形没有：Darboux 定理说，任何辛形式在局部都能写成标准的 $\sum\dd q^i\wedge\dd p_i$。所有有意思的辛现象都是整体的。另一方面，对称性在辛几何里格外有力：系统的每个连续对称性都对应一个守恒量（Noether 定理），把这些守恒量收集起来就是**矩映射**——平移对应动量，旋转对应角动量。

# 讲解

## 辛向量空间与辛流形

实向量空间 $V$ 上的反对称双线性型 $\Omega$ 称为**非退化**的，如果 $\Omega(v,\cdot)=0$ 推出 $v=0$。此时 $\dim V=2n$ 必为偶数，并存在**辛基** $e_1,\dots,e_n,f_1,\dots,f_n$ 使 $\Omega(e_i,f_j)=\delta_{ij}$，$\Omega(e_i,e_j)=\Omega(f_i,f_j)=0$。非退化等价于 $\Omega^n=\Omega\wedge\cdots\wedge\Omega\ne0$。

**定义** **辛流形**是一对 $(M,\omega)$，其中 $\omega\in\Omega^2(M)$ 满足

1. 闭：$\dd\omega=0$；
2. 非退化：每点处 $\omega_p$ 是 $T_pM$ 上的非退化反对称型。

保持辛形式的微分同胚（$\varphi^*\omega'=\omega$）称为**辛同胚**。

| 例子 | 辛形式 |
| --- | --- |
| $\R^{2n}$ | $\omega_0=\sum_i\dd q^i\wedge\dd p_i$ |
| 定向曲面 | 任何面积形式 |
| 余切丛 $T^*Q$ | $\omega=-\dd\lambda$，$\lambda=p_i\,\dd q^i$ 是重言 $1$-形式 |
| 环面 $T^{2n}=\R^{2n}/\Z^{2n}$ | 由 $\omega_0$ 下降 |
| $\mathbb{CP}^n$ | Fubini–Study 形式 |
| 乘积 $M_1\times M_2$ | $\pi_1^*\omega_1+\pi_2^*\omega_2$ |

余切丛是力学的舞台：$Q$ 是位形空间，$T^*Q$ 是相空间。重言形式的内蕴定义是 $\lambda_{(q,p)}(v)=p(\dd\pi\,v)$，它有“再生性质”：把 $1$-形式 $\alpha$ 看作截面 $s_\alpha:Q\to T^*Q$，则 $s_\alpha^*\lambda=\alpha$。

**存在性的拓扑障碍。** 若 $(M^{2n},\omega)$ 是辛流形，则

- $\omega^n$ 是处处非零的最高次形式，故 $M$ 可定向；$\frac{\omega^n}{n!}$ 称为 Liouville 体积形式；
- 若 $M$ 还是**紧致无边**的，则 $[\omega]^k\ne0\in H^{2k}_{\mathrm{dR}}(M)$（$1\le k\le n$）。

所以 $S^{2n}$（$n\ge2$）、$S^1\times S^3$ 上没有辛结构（$H^2=0$）；$S^2$ 有（面积形式）。

## Darboux 定理

**定理（Darboux）** 设 $(M^{2n},\omega)$ 是辛流形。每点 $p$ 附近存在坐标 $(q^1,\dots,q^n,p_1,\dots,p_n)$ 使

$$\omega=\sum_{i=1}^n\dd q^i\wedge\dd p_i.$$

因此**维数相同的辛流形局部都辛同胚**，辛几何没有局部不变量。

**证明梗概（Moser 技巧）** 取 $p$ 附近的坐标，令 $\omega_0$ 是与 $\omega_p$ 在 $p$ 点相等的常系数形式，$\omega_t=(1-t)\omega_0+t\omega$。在 $p$ 点 $\omega_t=\omega_p$ 非退化，故在一个邻域内对所有 $t\in[0,1]$ 非退化。由 Poincaré 引理，$\omega-\omega_0=\dd\sigma$，可取 $\sigma(p)=0$。用非退化性解出向量场 $X_t$：$\iota_{X_t}\omega_t=-\sigma$。设 $\phi_t$ 是它的（含时）流，$X_t(p)=0$ 保证流在 $p$ 附近定义到 $t=1$。则

$$\frac{\dd}{\dd t}\phi_t^*\omega_t=\phi_t^*\Big(\mathcal L_{X_t}\omega_t+\frac{\dd\omega_t}{\dd t}\Big)=\phi_t^*\big(\dd\iota_{X_t}\omega_t+\dd\sigma\big)=0,$$

故 $\phi_1^*\omega=\omega_0$。再对常系数形式 $\omega_0$ 取辛基即可。

整体不变量是存在的，但很微妙。Gromov 的**非挤压定理**：$\R^{2n}$（$n\ge2$）中半径 $r$ 的球能辛嵌入圆柱 $B^2(R)\times\R^{2n-2}$（$B^2(R)$ 是一对共轭坐标 $(q^1,p_1)$ 的平面中的圆盘），仅当 $r\le R$——尽管保体积的嵌入没有任何障碍。辛同胚远比保体积映射刚硬。

## Hamilton 向量场

$\omega$ 非退化，故 $X\mapsto\iota_X\omega$ 是 $TM\to T^*M$ 的丛同构。

**定义（本文的符号约定）** 函数 $H\in C^\infty(M)$ 的 **Hamilton 向量场** $X_H$ 由

$$\iota_{X_H}\omega=\dd H$$

唯一确定。在 Darboux 坐标（$\omega=\dd q^i\wedge\dd p_i$）下，$\iota_X\omega=X^{q^i}\dd p_i-X^{p_i}\dd q^i$，与 $\dd H$ 比较得

$$X_H=\frac{\partial H}{\partial p_i}\frac{\partial}{\partial q^i}-\frac{\partial H}{\partial q^i}\frac{\partial}{\partial p_i},$$

积分曲线正是 Hamilton 方程 $\dot q^i=\partial H/\partial p_i$，$\dot p_i=-\partial H/\partial q^i$。（有的文献取 $\iota_{X_H}\omega=-\dd H$ 或 $\omega=\dd p\wedge\dd q$，符号需自行对照。）

**命题** 设 $\phi_t$ 是 $X_H$ 的流。

1. **能量守恒**：$X_HH=\dd H(X_H)=\omega(X_H,X_H)=0$；
2. **保辛**：$\mathcal L_{X_H}\omega=\dd\iota_{X_H}\omega+\iota_{X_H}\dd\omega=\dd\dd H+0=0$，故 $\phi_t^*\omega=\omega$；
3. **Liouville 定理**：$\phi_t$ 保持体积 $\omega^n/n!$。

满足 $\mathcal L_X\omega=0$（等价于 $\iota_X\omega$ 闭）的向量场称为**辛向量场**；$\iota_X\omega$ 恰当时才是 Hamilton 向量场。两者之差由 $H^1_{\mathrm{dR}}(M)$ 度量：环面 $T^2$（$\omega=\dd\theta_1\wedge\dd\theta_2$）上 $\partial_{\theta_1}$ 是辛的但不是 Hamilton 的，因为 $\iota_{\partial_{\theta_1}}\omega=\dd\theta_2$ 闭而不恰当。

## Poisson 括号

$$\{f,g\}=\omega(X_f,X_g)=X_gf=\sum_i\Big(\frac{\partial f}{\partial q^i}\frac{\partial g}{\partial p_i}-\frac{\partial f}{\partial p_i}\frac{\partial g}{\partial q^i}\Big).$$

- 反对称；对每个变元满足 Leibniz 法则；$\{q^i,p_j\}=\delta^i_j$；
- **Jacobi 恒等式**成立，且它等价于 $\dd\omega=0$。于是 $(C^\infty(M),\{\cdot,\cdot\})$ 是 Lie 代数；
- $[X_f,X_g]=-X_{\{f,g\}}$：Hamilton 向量场全体对 Lie 括号封闭；
- **运动方程**：沿 $X_H$ 的流，$\dfrac{\dd}{\dd t}f=X_Hf=\{f,H\}$。所以 $f$ 是守恒量当且仅当 $\{f,H\}=0$。

## Lagrange 子流形

$(M^{2n},\omega)$ 的子流形 $L$ 称为 **Lagrange 子流形**，如果 $\dim L=n$ 且 $\omega|_L=0$（即 $i^*\omega=0$）。$n$ 是使 $\omega$ 限制为零的子流形的最大可能维数。

- $T^*Q$ 的零截面和每根纤维 $T_q^*Q$；
- $1$-形式 $\alpha$ 的图像 $s_\alpha(Q)\subset T^*Q$ 是 Lagrange 的当且仅当 $\dd\alpha=0$（因 $s_\alpha^*\omega=-\dd s_\alpha^*\lambda=-\dd\alpha$）；特别地 $\dd S$ 的图像总是，$S$ 称为生成函数；
- 辛曲面中的任何曲线；$\R^n\subset\C^n$；
- 微分同胚 $\varphi$ 是辛同胚，当且仅当它的图像是 $(M\times M,\ \pi_1^*\omega-\pi_2^*\omega)$ 的 Lagrange 子流形。

## 对称性与矩映射

设 Lie 群 $G$（典型情形：圆周 $S^1$、环面 $T^k$、旋转群 $SO(3)$）以辛同胚作用在 $(M,\omega)$ 上，$\mathfrak g$ 为其 Lie 代数。每个 $\xi\in\mathfrak g$ 生成 $M$ 上的向量场 $\xi_M$（无穷小作用）。

**定义** 作用称为 **Hamilton 作用**，如果存在**矩映射** $\mu:M\to\mathfrak g^*$ 满足

1. 对每个 $\xi\in\mathfrak g$，函数 $\mu^\xi=\langle\mu,\xi\rangle$ 是 $\xi_M$ 的 Hamilton 函数：$\dd\mu^\xi=\iota_{\xi_M}\omega$；
2. $\mu$ 是 $G$-等变的（$G$ 在 $\mathfrak g^*$ 上取余伴随作用；$G$ 交换时即 $\mu$ 是 $G$-不变的）。

对 $G=S^1$，$\mathfrak g^*=\R$，矩映射就是一个函数 $\mu$，它的 Hamilton 流恰是给定的圆周作用（差一个常数唯一）。

| 作用 | 矩映射 | 物理名称 |
| --- | --- | --- |
| $\R^n$ 平移作用于 $T^*\R^n$：$q\mapsto q+a$ | $\mu(q,p)=p$ | 动量 |
| $SO(3)$ 旋转作用于 $T^*\R^3$ | $\mu(q,p)=q\times p$ | 角动量 |
| $S^1$ 作用于 $\R^2$：$q+ip\mapsto e^{-it}(q+ip)$ | $\mu=\frac12(q^2+p^2)$ | 谐振子能量 |
| $S^1$ 绕 $z$ 轴旋转 $S^2$ | $\mu=z$ | 高度 |

**定理（Noether）** 若 $H$ 在 $G$ 的作用下不变，则矩映射 $\mu$ 沿 $X_H$ 的流守恒。

**辛约化（Marsden–Weinstein）** 若 $0$ 是 $\mu$ 的正则值，且 $G$ 在 $\mu^{-1}(0)$ 上自由、逆紧地作用，则商空间 $\mu^{-1}(0)/G$ 自然带有辛结构，维数为 $\dim M-2\dim G$：固定守恒量的值降一次维，再商掉对称性又降一次。例：$S^1$ 作用于 $\C^{n+1}$，在等值面 $S^{2n+1}$ 上取商得到 $\mathbb{CP}^n$。

**凸性定理（Atiyah，Guillemin–Sternberg）** 紧连通辛流形上环面 $T^k$ 的 Hamilton 作用，其矩映射的像是 $\R^k$ 中的凸多面体，等于不动点的像的凸包。例：$S^2$ 的像是区间 $[-1,1]$，端点对应南北两极。

# 例题

## 例 1：谐振子

在 $(\R^2,\omega=\dd q\wedge\dd p)$ 上取 $H=\frac12(q^2+p^2)$。求 $X_H$ 及其流，并验证流保持 $\omega$ 与 $H$。

### 解

**Hamilton 向量场。** $X_H=\dfrac{\partial H}{\partial p}\partial_q-\dfrac{\partial H}{\partial q}\partial_p=p\,\partial_q-q\,\partial_p$。验证：$\iota_{X_H}(\dd q\wedge\dd p)=p\,\dd p-(-q)\,\dd q=q\,\dd q+p\,\dd p=\dd H$。

**流。** 解 $\dot q=p$，$\dot p=-q$：

$$\phi_t(q,p)=(q\cos t+p\sin t,\ -q\sin t+p\cos t).$$

这是 $(q,p)$ 平面上的**顺时针**匀速旋转，周期 $2\pi$；写成复数就是 $q+ip\mapsto e^{-it}(q+ip)$。

**验证。** 旋转保持 $q^2+p^2$，即保持 $H$；旋转矩阵行列式为 $1$，故 $\phi_t^*(\dd q\wedge\dd p)=\det(\phi_t)\,\dd q\wedge\dd p=\dd q\wedge\dd p$。

这也说明 $\mu=\frac12(q^2+p^2)$ 是圆周作用 $e^{-it}$ 的矩映射。

## 例 2：球面上的高度函数

在单位球面 $S^2$ 上取面积形式 $\omega$（外法向定向）。证明在柱坐标 $(\theta,z)$ 下 $\omega=\dd\theta\wedge\dd z$，求 $H=z$ 的 Hamilton 向量场，并求球带 $\{a\le z\le b\}$ 的面积。

### 解

**面积形式。** 用球坐标（余纬 $\varphi$、经度 $\theta$），面积形式是 $\sin\varphi\,\dd\varphi\wedge\dd\theta$。令 $z=\cos\varphi$，$\dd z=-\sin\varphi\,\dd\varphi$，于是

$$\omega=\sin\varphi\,\dd\varphi\wedge\dd\theta=-\dd z\wedge\dd\theta=\dd\theta\wedge\dd z.$$

所以 $(\theta,z)$ 是（去掉两极后的）Darboux 坐标，$\theta$ 扮演 $q$，$z$ 扮演 $p$。

**Hamilton 向量场。** 由 $\iota_{\partial_\theta}(\dd\theta\wedge\dd z)=\dd z=\dd H$ 得 $X_H=\partial_\theta$：高度函数生成绕 $z$ 轴的匀速旋转。换言之，$\mu=z$ 是这个圆周作用的矩映射，像为 $[-1,1]$，两个端点是不动点（南北极）的像——凸性定理的最简单情形。

**球带面积。**

$$\operatorname{Area}\{a\le z\le b\}=\int_0^{2\pi}\!\!\int_a^b\dd z\,\dd\theta=2\pi(b-a).$$

面积只与高度差有关（Archimedes 的定理）：矩映射把球面的面积测度推前为 $[-1,1]$ 上 $2\pi$ 倍的 Lebesgue 测度。

## 例 3：角动量的 Poisson 括号

在 $T^*\R^3$ 上令 $L_1=q_2p_3-q_3p_2$，$L_2=q_3p_1-q_1p_3$，$L_3=q_1p_2-q_2p_1$。计算 $\{L_1,L_2\}$。

### 解

用 $\{f,g\}=\sum_i\big(\partial_{q_i}f\,\partial_{p_i}g-\partial_{p_i}f\,\partial_{q_i}g\big)$，逐个 $i$ 计算。

- $i=1$：$L_1$ 不含 $q_1,p_1$，两项都为零。
- $i=2$：$\partial_{q_2}L_1=p_3$，$\partial_{p_2}L_1=-q_3$；但 $L_2$ 不含 $q_2,p_2$，两项都为零。
- $i=3$：$\partial_{q_3}L_1=-p_2$，$\partial_{p_3}L_2=-q_1$，乘积为 $q_1p_2$；$\partial_{p_3}L_1=q_2$，$\partial_{q_3}L_2=p_1$，乘积为 $q_2p_1$。

所以 $\{L_1,L_2\}=q_1p_2-q_2p_1=L_3$。轮换可得 $\{L_2,L_3\}=L_1$，$\{L_3,L_1\}=L_2$：角动量分量在 Poisson 括号下构成与 $\mathfrak{so}(3)$ 同构的 Lie 代数，这正是矩映射等变性的无穷小形式。

# 易错点

- 把非退化理解成“$\omega(v,v)\ne0$”。反对称型总有 $\omega(v,v)=0$；非退化指的是没有非零向量与所有向量配对为零。
- 忘记“闭”这个条件。只非退化不闭的 $2$-形式不满足 Darboux 定理，对应的括号也不满足 Jacobi 恒等式。
- 以为偶数维可定向流形都有辛结构。紧流形还需要 $H^2$ 中有一个类的 $n$ 次幂非零（这也只是必要条件）；$S^4$、$S^1\times S^3$ 都被排除。
- 符号约定混用。$\iota_{X_H}\omega=\dd H$ 与 $\omega=\dd q\wedge\dd p$ 配套才给出标准的 Hamilton 方程；改动其中任何一个，$X_H$、Poisson 括号、矩映射都会变号。
- 把辛向量场都当成 Hamilton 向量场。$\mathcal L_X\omega=0$ 只说明 $\iota_X\omega$ 闭；环面上的 $\partial_{\theta_1}$ 没有整体的 Hamilton 函数。
- 认为“保体积”就是“保辛”。二维时两者相同，高维时辛同胚要刚硬得多（非挤压定理）。

# 题库

## [tf] 难度2
$4$ 维球面 $S^4$ 上存在辛形式。

= 错

### 解析
紧辛流形 $(M^{2n},\omega)$ 必有 $[\omega]^n\ne0$，特别地 $[\omega]\ne0\in H^2_{\mathrm{dR}}(M)$。而 $H^2(S^4)=0$，所以任何闭 $2$-形式都恰当，$\omega=\dd\alpha$，$\omega^2=\dd(\alpha\wedge\omega)$ 的积分为零，不可能处处非退化。球面中只有 $S^2$ 是辛流形。

## [choice] 难度2
在 $(\R^2,\omega=\dd q\wedge\dd p)$ 上，按约定 $\iota_{X_H}\omega=\dd H$，函数 $H=\dfrac{p^2}2+V(q)$ 的 Hamilton 向量场是

- (x) $p\,\partial_q-V'(q)\,\partial_p$
- ( ) $V'(q)\,\partial_q-p\,\partial_p$
- ( ) $p\,\partial_q+V'(q)\,\partial_p$
- ( ) $V'(q)\,\partial_q+p\,\partial_p$

### 解析
$X_H=\frac{\partial H}{\partial p}\partial_q-\frac{\partial H}{\partial q}\partial_p=p\,\partial_q-V'(q)\,\partial_p$，对应 Newton 方程 $\dot q=p$，$\dot p=-V'(q)$。$V'\partial_q+p\,\partial_p$ 是梯度向量场（对称的度量给出的），不是 Hamilton 向量场；符号写成 $+V'\partial_p$ 则力的方向反了。

## [fill] 难度2
在 $(\R^2,\dd q\wedge\dd p)$ 上，Poisson 括号 $\{q^2,p^2\}$ 在点 $(q,p)=(1,2)$ 处的值是 ____。

= 8

### 解析
$\{f,g\}=\frac{\partial f}{\partial q}\frac{\partial g}{\partial p}-\frac{\partial f}{\partial p}\frac{\partial g}{\partial q}$。取 $f=q^2$，$g=p^2$：$2q\cdot2p-0=4qp$。在 $(1,2)$ 处为 $8$。

## [tf] 难度3
设 $(M_1,\omega_1)$、$(M_2,\omega_2)$ 是两个维数相同的辛流形，$x_1\in M_1$，$x_2\in M_2$。则存在 $x_1$ 的邻域到 $x_2$ 的邻域的微分同胚 $\varphi$，满足 $\varphi(x_1)=x_2$ 且 $\varphi^*\omega_2=\omega_1$。

= 对

### 解析
由 Darboux 定理，两个点附近都有坐标把辛形式写成标准形式 $\sum\dd q^i\wedge\dd p_i$，并可使 $x_1,x_2$ 都对应原点；把两组 Darboux 坐标对接就得到所需的局部辛同胚。这说明辛流形没有（类似曲率的）局部不变量。

## [multi] 难度3
下列流形中，容许辛结构的有

- (x) $T^4$
- (x) $\mathbb{CP}^2$
- (x) 余切丛 $T^*S^2$
- ( ) $S^4$
- ( ) $S^1\times S^3$

### 解析
$T^4$ 上有 $\dd x^1\wedge\dd x^2+\dd x^3\wedge\dd x^4$；$\mathbb{CP}^2$ 上有 Fubini–Study 形式；任何余切丛都有典范辛形式 $-\dd\lambda$（它非紧，不受上同调障碍限制）。$S^4$ 与 $S^1\times S^3$ 是紧的且 $H^2=0$（后者由 Künneth 公式），不可能有 $[\omega]^2\ne0$。

## [choice] 难度3
设 $Q$ 是任意光滑流形，$\alpha$ 是 $Q$ 上的 $1$-形式，把它看作截面 $s_\alpha:Q\to T^*Q$。$s_\alpha$ 的像是 $T^*Q$（典范辛形式）的 Lagrange 子流形，当且仅当

- (x) $\dd\alpha=0$
- ( ) $\alpha$ 是恰当形式
- ( ) $\alpha$ 处处非零
- ( ) 对任何 $\alpha$ 都成立

### 解析
像的维数是 $\dim Q=n$，只需 $\omega$ 限制为零。由重言形式的再生性质 $s_\alpha^*\lambda=\alpha$，$s_\alpha^*\omega=-\dd(s_\alpha^*\lambda)=-\dd\alpha$，所以条件恰为 $\alpha$ 闭。恰当是充分而非必要的：当 $H^1(Q)\ne0$ 时存在闭而不恰当的 $\alpha$，其图像同样是 Lagrange 的。

## [choice] 难度3
平移群 $\R$ 作用在 $T^*\R=\{(q,p)\}$（$\omega=\dd q\wedge\dd p$）上：$t\cdot(q,p)=(q+t,p)$。按约定 $\dd\mu=\iota_{\xi_M}\omega$，这个作用的矩映射（差一个常数）是

- (x) $\mu=p$
- ( ) $\mu=q$
- ( ) $\mu=\frac12p^2$
- ( ) $\mu=qp$

### 解析
无穷小生成元是 $\xi_M=\partial_q$，$\iota_{\partial_q}(\dd q\wedge\dd p)=\dd p$，所以 $\mu=p$：空间平移对称性对应的守恒量是动量。$\frac12p^2$ 的 Hamilton 向量场是 $p\,\partial_q$（自由粒子的运动），不是匀速平移；$qp$ 生成的是伸缩 $(q,p)\mapsto(e^tq,e^{-t}p)$。

## [fill] 难度3
单位球面 $S^2$ 上，高度满足 $0\le z\le\dfrac12$ 的球带的面积是 ____ $\pi$。

= 1

### 解析
在柱坐标下面积形式为 $\dd\theta\wedge\dd z$，所以球带 $\{a\le z\le b\}$ 的面积是 $2\pi(b-a)$。这里 $b-a=\frac12$，面积为 $\pi$。面积只依赖高度差，与球带在球面上的位置无关。

## [open] 难度3
在辛流形 $(M,\omega)$ 上采用约定 $\iota_{X_f}\omega=\dd f$，$\{f,g\}=\omega(X_f,X_g)$。(1) 证明沿 $X_H$ 的流有 $\frac{\dd}{\dd t}(f\circ\phi_t)=\{f,H\}\circ\phi_t$。(2) 设圆周 $S^1$ 的作用由函数 $\mu$ 的 Hamilton 流给出，且 $H$ 在该作用下不变。证明 $\mu$ 沿 $X_H$ 的流守恒（Noether 定理）。

### 解析
**(1)** 流的定义给出 $\frac{\dd}{\dd t}(f\circ\phi_t)=(X_Hf)\circ\phi_t$。而

$$\{f,H\}=\omega(X_f,X_H)=(\iota_{X_f}\omega)(X_H)=\dd f(X_H)=X_Hf.$$

所以 $\frac{\dd}{\dd t}(f\circ\phi_t)=\{f,H\}\circ\phi_t$。特别地，$f$ 沿流为常数当且仅当 $\{f,H\}=0$。

**(2)** 圆周作用是 $X_\mu$ 的流 $\psi_s$。$H$ 在作用下不变即 $H\circ\psi_s=H$，对 $s$ 求导得 $X_\mu H=0$。由 (1) 中的计算（交换两个函数的角色），$X_\mu H=\{H,\mu\}$，故 $\{H,\mu\}=0$。Poisson 括号反对称（因为 $\omega$ 反对称），所以 $\{\mu,H\}=0$，再由 (1)，$\mu$ 沿 $X_H$ 的流守恒。

对称性与守恒量的对应是完全对称的：$\mu$ 的流保持 $H$，当且仅当 $H$ 的流保持 $\mu$。

## [open] 难度4
设 $(M,\omega)$ 是紧致无边的 $2n$ 维辛流形。证明对 $1\le k\le n$，$[\omega]^k\ne0\in H^{2k}_{\mathrm{dR}}(M)$。并由此说明 $S^{2n}$（$n\ge2$）上没有辛结构。

### 解析
**$\omega^n$ 是体积形式。** 在每点取辛基 $e_1,f_1,\dots,e_n,f_n$，对偶基下 $\omega=\sum_ie^i\wedge f^i$，于是 $\omega^n=n!\,e^1\wedge f^1\wedge\cdots\wedge e^n\wedge f^n\ne0$。所以 $\omega^n$ 处处非零，给出 $M$ 的一个定向，在此定向下 $\int_M\omega^n>0$。

**$[\omega]^n\ne0$。** 反设 $\omega^n=\dd\eta$。$M$ 紧致无边，由 Stokes 定理 $\int_M\omega^n=\int_M\dd\eta=0$，矛盾。所以 $[\omega^n]=[\omega]^n\ne0$。

**$[\omega]^k\ne0$。** 若某个 $1\le k\le n$ 使 $[\omega]^k=0$，即 $\omega^k=\dd\beta$，则

$$\omega^n=\omega^k\wedge\omega^{n-k}=\dd\beta\wedge\omega^{n-k}=\dd\big(\beta\wedge\omega^{n-k}\big),$$

其中用到 $\dd(\omega^{n-k})=0$。于是 $[\omega]^n=0$，与上一步矛盾。

**球面。** $n\ge2$ 时 $H^2_{\mathrm{dR}}(S^{2n})=0$，故任何闭 $2$-形式的类 $[\omega]=0$，与 $k=1$ 的结论矛盾。所以 $S^{2n}$（$n\ge2$）上不存在辛形式。$n=1$ 时 $H^2(S^2)=\R$，面积形式就是辛形式。
