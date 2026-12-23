---
id: g-pde-parabolic
summary: 用 Galerkin 逼近与能量估计构造抛物方程的弱解，掌握抛物型极值原理与解算子半群的观点。
---

# 直觉

热方程 $u_t=\Delta u$ 描述扩散：温度高的地方向低的地方流，尖峰被抹平，能量 $\int u^2$ 随时间耗散。抛物方程 $u_t+Lu=f$（$L$ 是椭圆算子）是它的一般形式。直觉上应当把解看成一条**在函数空间里随时间演化的曲线** $t\mapsto u(\cdot,t)$，方程是这条曲线满足的“常微分方程” $\frac{\dd u}{\dd t}=-Lu+f$——只不过右端的“矩阵” $-L$ 是无界算子。

这个观点直接给出构造解的办法。把无穷维空间截断到有限维：取 $L^2$ 的一组基 $w_1,w_2,\dots$，在前 $m$ 个基向量张成的子空间里求近似解 $u_m$，这是一个真正的线性常微分方程组（Galerkin 方法）。然后需要与 $m$ 无关的估计来取极限，它来自最朴素的计算：方程两边乘以 $u$ 再积分，

$$\frac12\frac{\dd}{\dd t}\int u^2\dd x+\int|\nabla u|^2\dd x=\int fu\dd x.$$

左边第二项是耗散，它使解立刻获得一阶导数的可积性。能量估计、弱收敛、取极限——这三步是所有发展方程存在性证明的模板。

与椭圆方程一样，抛物方程还有第二套工具：极值原理。区别在于时间有方向：解在某一时刻的值只受**之前**的数据影响，所以最大值在“抛物边界”（底面与侧面，不含顶面）上取到。时间的方向性也体现在解算子 $S(t)$ 只构成半群而不是群：向前演化是光滑化的、稳定的，向后求解则是不适定的。

# 讲解

## 问题的提法与函数空间

设 $\Omega\subset\R^n$ 是有界开集，$T>0$，$\Omega_T=\Omega\times(0,T]$。考虑初边值问题

$$u_t+Lu=f\ \text{于}\ \Omega_T,\qquad u=0\ \text{于}\ \partial\Omega\times[0,T],\qquad u=g\ \text{于}\ \Omega\times\{t=0\},$$

其中 $Lu=-\partial_j(a^{ij}(x,t)\partial_iu)+b^i(x,t)\partial_iu+c(x,t)u$，系数有界可测，并且**一致抛物**：$a^{ij}\xi_i\xi_j\ge\theta|\xi|^2$（$\theta>0$ 与 $(x,t)$ 无关）。记相应的双线性型为 $B[u,v;t]$。

把 $u$ 看成取值于函数空间的映射 $\mathbf u(t)=u(\cdot,t)$。对 Banach 空间 $X$，$L^2(0,T;X)$ 是使 $\int_0^T\|\mathbf u(t)\|_X^2\dd t<\infty$ 的强可测映射全体。弱解的自然空间是 $\mathbf u\in L^2(0,T;H_0^1(\Omega))$，$\mathbf u'\in L^2(0,T;H^{-1}(\Omega))$：方程 $\mathbf u'=-L\mathbf u+f$ 的右端在对 $x$ 求了两次导数之后恰好落在 $H^{-1}$ 里。

> **引理（时间连续性）** 设 $\mathbf u\in L^2(0,T;H_0^1)$，$\mathbf u'\in L^2(0,T;H^{-1})$。则（在零测集上修改后）$\mathbf u\in C([0,T];L^2(\Omega))$，$t\mapsto\|\mathbf u(t)\|_2^2$ 绝对连续，且对几乎所有 $t$
> $$\frac{\dd}{\dd t}\|\mathbf u(t)\|_2^2=2\langle\mathbf u'(t),\mathbf u(t)\rangle.$$

这条引理有两个作用：初值条件 $\mathbf u(0)=g$ 有了意义；“乘以 $u$ 再积分”这一形式计算对弱解是严格的。

> **定义** 设 $f\in L^2(0,T;L^2(\Omega))$，$g\in L^2(\Omega)$。称 $\mathbf u$ 是**弱解**，若 $\mathbf u\in L^2(0,T;H_0^1)$，$\mathbf u'\in L^2(0,T;H^{-1})$，并且
> 1. $\langle\mathbf u'(t),v\rangle+B[\mathbf u(t),v;t]=(f(t),v)$ 对每个 $v\in H_0^1(\Omega)$ 与几乎所有 $t$ 成立；
> 2. $\mathbf u(0)=g$。

## Galerkin 方法

取 $\{w_k\}$ 为 $-\Delta$ 的 Dirichlet 特征函数：它们是 $L^2(\Omega)$ 的标准正交基，同时是 $H_0^1(\Omega)$ 的正交基。

**第一步：有限维逼近。** 求 $\mathbf u_m(t)=\sum_{k=1}^md_m^k(t)w_k$ 满足

$$(\mathbf u_m',w_k)+B[\mathbf u_m,w_k;t]=(f,w_k),\qquad d_m^k(0)=(g,w_k),\qquad k=1,\dots,m.$$

这是关于 $(d_m^1,\dots,d_m^m)$ 的线性常微分方程组，有唯一的绝对连续解。

**第二步：能量估计。** 把第 $k$ 个方程乘以 $d_m^k$ 再求和，得 $(\mathbf u_m',\mathbf u_m)+B[\mathbf u_m,\mathbf u_m;t]=(f,\mathbf u_m)$。用 Gårding 不等式 $\beta\|v\|_{H_0^1}^2\le B[v,v;t]+\gamma\|v\|_2^2$：

$$\frac{\dd}{\dd t}\|\mathbf u_m\|_2^2+2\beta\|\mathbf u_m\|_{H_0^1}^2\le C_1\|\mathbf u_m\|_2^2+C_2\|f\|_2^2.$$

Gronwall 不等式给出与 $m$ 无关的估计

$$\max_{0\le t\le T}\|\mathbf u_m(t)\|_2^2+\|\mathbf u_m\|_{L^2(0,T;H_0^1)}^2+\|\mathbf u_m'\|_{L^2(0,T;H^{-1})}^2\le C\big(\|g\|_2^2+\|f\|_{L^2(0,T;L^2)}^2\big).$$

**第三步：取极限。** Hilbert 空间中有界列有弱收敛子列：$\mathbf u_{m_l}\rightharpoonup\mathbf u$（在 $L^2(0,T;H_0^1)$ 中），$\mathbf u_{m_l}'\rightharpoonup\mathbf u'$（在 $L^2(0,T;H^{-1})$ 中）。方程是线性的，弱收敛足以对固定的试验函数取极限；再验证初值。

**第四步：唯一性。** 两个弱解之差 $\mathbf w$ 满足齐次方程与零初值。取 $v=\mathbf w(t)$，由引理 $\frac{\dd}{\dd t}\|\mathbf w\|_2^2\le2\gamma\|\mathbf w\|_2^2$，Gronwall 不等式给出 $\mathbf w\equiv0$。

> **定理** 上述初边值问题存在唯一的弱解，且满足第二步中的估计。

## 正则性与光滑化

设系数光滑且与 $t$ 无关，$\partial\Omega$ 光滑。

- 若 $g\in H_0^1(\Omega)$、$f\in L^2(0,T;L^2)$，则 $\mathbf u\in L^2(0,T;H^2)\cap L^\infty(0,T;H_0^1)$，$\mathbf u'\in L^2(0,T;L^2)$。证明是在 Galerkin 方程中改乘 $\mathbf u_m'$。
- 更高阶的正则性需要 $f$、$g$ 更光滑，**并且在 $t=0$ 的角点 $\partial\Omega\times\{0\}$ 处满足相容性条件**（例如 $g\in H_0^1$；下一阶要求 $f(0)-Lg\in H_0^1$）。
- **光滑化效应**：对热方程（$f=0$），哪怕 $g$ 只属于 $L^2$，解在 $t>0$ 时也是 $C^\infty$ 的，并有定量估计 $\|\nabla\mathbf u(t)\|_2\le(2et)^{-1/2}\|g\|_2$。奇性只可能出现在 $t=0$。

## 极值原理

对非散度型算子 $L=-a^{ij}\partial_{ij}+b^i\partial_i+c$（系数连续有界、一致抛物），定义**抛物边界**

$$\Gamma_T=\overline{\Omega_T}\setminus\Omega_T=\big(\overline\Omega\times\{0\}\big)\cup\big(\partial\Omega\times[0,T]\big),$$

即底面与侧面，不含顶面 $\Omega\times\{T\}$。设 $u$ 关于 $x$ 二阶、关于 $t$ 一阶连续可微于 $\Omega_T$，并连续到 $\overline{\Omega_T}$。

> **定理（弱极值原理）** 若 $c\equiv0$ 且 $u_t+Lu\le0$ 于 $\Omega_T$，则 $\max_{\overline{\Omega_T}}u=\max_{\Gamma_T}u$。若 $c\ge0$，则 $\max_{\overline{\Omega_T}}u\le\max_{\Gamma_T}u^+$。

> **定理（强极值原理）** 设 $\Omega$ 连通，$c\equiv0$，$u_t+Lu\le0$。若 $u$ 在点 $(x_0,t_0)\in\Omega_T$ 取到 $\max_{\overline{\Omega_T}}u$，则 $u$ 在 $\overline{\Omega_{t_0}}$ 上为常数。

强极值原理只对 $t\le t_0$ 给出结论：未来的数据不影响过去，$t_0$ 之后解可以变化。推论：

- 比较原理与古典解的唯一性；先验估计 $\sup|u|\le\sup_{\Gamma_T}|u|+T\sup|f|$（例 2）。
- **无限传播速度**：若 $g\ge0$ 不恒为零（$\Omega$ 连通），热方程的解在任意 $t>0$ 时于 $\Omega$ 内处处为正。
- 在全空间 $\R^n$ 上，唯一性需要增长条件 $|u(x,t)|\le Ae^{a|x|^2}$；没有增长限制时存在 Tychonoff 的非零解，其初值恒为零。

## 解算子半群

设 $L$ 与 $t$ 无关且对称（例如 $L=-\Delta$），$0<\lambda_1\le\lambda_2\le\cdots$ 是 Dirichlet 特征值。$f=0$ 时弱解可以显式写出：

$$S(t)g=\sum_{k=1}^\infty e^{-\lambda_kt}(g,w_k)\,w_k.$$

算子族 $\{S(t)\}_{t\ge0}$ 满足

- $S(0)=I$，$S(t+s)=S(t)S(s)$（半群性质）；
- $\|S(t)g\|_2\le e^{-\lambda_1t}\|g\|_2$（压缩，并且指数衰减）；
- $S(t)g\to g$（$t\to0^+$，在 $L^2$ 中），但 $\|S(t)-I\|$ 不趋于零；
- $\frac{\dd}{\dd t}S(t)g=-LS(t)g$，“生成元”是 $-L$，定义域 $H^2\cap H_0^1$。

形式上 $S(t)=e^{-tL}$。非齐次问题的解由 **Duhamel 公式**给出：

$$\mathbf u(t)=S(t)g+\int_0^tS(t-s)f(s)\dd s.$$

这个公式是处理半线性方程 $u_t+Lu=F(u)$ 的出发点：把它看成关于 $\mathbf u$ 的不动点方程，用光滑化估计（如 $\|S(t)g\|_{H^1}\le Ct^{-1/2}\|g\|_2$，奇性 $t^{-1/2}$ 可积）弥补非线性项损失的导数。

$S(t)$ 只对 $t\ge0$ 有定义：$e^{+\lambda_kt}$ 无界，**倒向热方程不适定**（例 3）。哪些无界算子能生成这样的半群，由 Hille–Yosida 定理回答，属于算子半群理论。

# 例题

## 例 1：能量衰减

设 $\mathbf u$ 是 $u_t-\Delta u=0$ 在 $\Omega_T$ 上带零 Dirichlet 边值、初值 $g\in L^2$ 的弱解。证明 $\|\mathbf u(t)\|_2\le e^{-\lambda_1t}\|g\|_2$，并在 $\Omega=(0,\pi)$、$g=\sin x+3\sin2x$ 时验证。

### 解

**第一步：能量恒等式。** 在弱形式中取 $v=\mathbf u(t)$，用时间连续性引理：

$$\frac12\frac{\dd}{\dd t}\|\mathbf u(t)\|_2^2=\langle\mathbf u',\mathbf u\rangle=-\|\nabla\mathbf u(t)\|_2^2.$$

**第二步：Poincaré 不等式。** 最佳常数形式是 $\|\nabla v\|_2^2\ge\lambda_1\|v\|_2^2$（$v\in H_0^1$）。于是 $y(t)=\|\mathbf u(t)\|_2^2$ 满足 $y'\le-2\lambda_1y$，$y(t)\le e^{-2\lambda_1t}y(0)$，开方即得。

**第三步：验证。** 在 $(0,\pi)$ 上 $w_k\propto\sin kx$，$\lambda_k=k^2$，所以 $u=e^{-t}\sin x+3e^{-4t}\sin2x$。由正交性，

$$\|\mathbf u(t)\|_2^2=\frac\pi2\big(e^{-2t}+9e^{-8t}\big)\le\frac\pi2\cdot10\,e^{-2t}=e^{-2t}\|g\|_2^2,$$

与 $\lambda_1=1$ 相符。高频分量 $\sin2x$ 以更快的速率 $e^{-4t}$ 衰减：长时间之后解的形状趋于第一特征函数。

## 例 2：由极值原理得到的先验估计

设 $u$ 是 $u_t-\Delta u=f$ 于 $\Omega_T$ 的古典解，侧面上 $u=0$，初值为 $g$，$f$、$g$ 有界。证明 $|u(x,t)|\le\sup|g|+t\sup|f|$。

### 解

记 $M=\sup|g|$，$F=\sup|f|$。

**构造比较函数。** 令 $v=u-M-tF$。则 $v_t-\Delta v=f-F\le0$，$v$ 是下解。

**检查抛物边界。** 底面 $t=0$ 上 $v=g-M\le0$；侧面上 $v=-M-tF\le0$。

**应用弱极值原理。** $\max_{\overline{\Omega_T}}v=\max_{\Gamma_T}v\le0$，即 $u\le M+tF$。对 $-u$ 重复（它满足右端为 $-f$ 的方程），得 $-u\le M+tF$。

注意估计关于 $t$ 线性增长：没有零阶耗散项时，源项的贡献可以累积。若用能量方法（例 1）与 Poincaré 不等式，则可以得到关于时间一致的 $L^2$ 估计；两种方法给出的信息互补。

## 例 3：倒向热方程不适定

在 $\Omega=(0,\pi)$ 上考虑终值问题：$u_t=u_{xx}$，$u(0,t)=u(\pi,t)=0$，$u(x,T)=h(x)$，求 $u(x,0)$。说明解不连续依赖于数据。

### 解

取 $h_k(x)=\frac1k\sin kx$。对应的解是 $u_k(x,t)=\frac1ke^{k^2(T-t)}\sin kx$（直接验证：$\partial_tu_k=-k^2u_k=\partial_{xx}u_k$）。

- 终值：$\|h_k\|_\infty=\frac1k\to0$，$\|h_k\|_2\to0$；若把系数 $\frac1k$ 换成 $e^{-k}$，则 $h_k$ 的任意固定阶导数的范数也都趋于 $0$，而下面的结论不变。
- 初值：$\|u_k(\cdot,0)\|_2=\frac1k e^{k^2T}\sqrt{\pi/2}\to\infty$。

任意小的终值扰动导致任意大的初值变化，Hadamard 意义下的适定性（存在、唯一、连续依赖）中第三条失败。存在性同样失败：$h$ 是某个解的终值，当且仅当其 Fourier 系数满足 $\sum_ke^{2k^2T}|h_k|^2<\infty$，这迫使 $h$ 解析。这就是“$S(t)$ 是半群而非群”的具体含义。

# 易错点

- 把顶面 $\Omega\times\{T\}$ 算进抛物边界。顶面上的值由方程决定，不能预先指定；极值原理说的是，下解在顶面上的值也不超过底面与侧面上的最大值。有正的源项时（例如 $u_t-\Delta u=1$、零初边值）最大值确实在顶面取到，但那时 $u$ 不是下解，与定理不矛盾。
- 把强极值原理说成“内部取到最大值则在整个 $\Omega_T$ 上为常数”。结论只对 $t\le t_0$ 成立。
- 对仅属于 $L^2(0,T;H_0^1)$ 的函数谈初值。没有关于 $\mathbf u'$ 的信息，$\mathbf u$ 只是对 $t$ 几乎处处有定义，$\mathbf u(0)$ 没有意义。
- 以为初值光滑解就光滑到 $t=0$。还需要角点处的相容性条件；例如 $g\equiv1$ 配零边值，解在 $\partial\Omega\times\{0\}$ 附近不连续。
- 把椭圆正则性的“提高两阶”照搬到时间方向。抛物方程中一次时间导数相当于两次空间导数：$\mathbf u\in L^2(0,T;H^2)$ 对应 $\mathbf u'\in L^2(0,T;L^2)$。

# 题库

## [choice] 难度2
设 $\Omega_T=\Omega\times(0,T]$。它的抛物边界 $\Gamma_T$ 是

- (x) $\big(\overline\Omega\times\{0\}\big)\cup\big(\partial\Omega\times[0,T]\big)$
- ( ) $\big(\overline\Omega\times\{0\}\big)\cup\big(\partial\Omega\times[0,T]\big)\cup\big(\overline\Omega\times\{T\}\big)$
- ( ) $\partial\Omega\times[0,T]$
- ( ) $\big(\overline\Omega\times\{0\}\big)\cup\big(\overline\Omega\times\{T\}\big)$

### 解析
抛物边界由底面（初始时刻）与侧面组成，不含顶面：$\Omega_T$ 的定义里 $t$ 取到 $T$，顶面的内部属于 $\Omega_T$ 本身。这反映了因果性——解在时刻 $T$ 的值由更早的数据决定，不能事先指定。

## [choice] 难度2
设 $u$ 是 $u_t-\Delta u=0$ 的光滑解，在 $\partial\Omega$ 上为零。则 $\dfrac{\dd}{\dd t}\Big(\dfrac12\|u(t)\|_2^2\Big)$ 等于

- (x) $-\|\nabla u(t)\|_2^2$
- ( ) $\|\nabla u(t)\|_2^2$
- ( ) $-\|\Delta u(t)\|_2^2$
- ( ) $0$

### 解析
$\frac12\frac{\dd}{\dd t}\int u^2=\int uu_t=\int u\Delta u=-\int|\nabla u|^2$（分部积分，边界项因 $u=0$ 消失）。$-\|\Delta u\|_2^2$ 是 $\frac12\|\nabla u\|_2^2$ 的时间导数。能量守恒（导数为零）是波方程的性质，不是热方程的。

## [fill] 难度2
在 $\Omega=(0,\pi)^2$ 上，热方程 $u_t=\Delta u$ 带零 Dirichlet 边值的解满足 $\|u(t)\|_2\le e^{-\lambda_1t}\|g\|_2$，其中 $\lambda_1=$ ____

= 2

### 解析
Dirichlet 特征函数是 $\sin jx\sin ky$，特征值 $j^2+k^2$（$j,k\ge1$）。最小的是 $\lambda_1=1+1=2$。

## [tf] 难度3
设 $\Omega$ 是有界连通区域，$g\ge0$ 连续且不恒为零。则热方程零 Dirichlet 边值问题的解满足：对任意 $t>0$ 与任意 $x\in\Omega$，$u(x,t)>0$。

= 对

### 解析
由弱极值原理（用于 $-u$），$u\ge0$。若在某个内点 $(x_0,t_0)$，$t_0>0$，有 $u=0$，则 $-u$ 在该点取到最大值 $0$，由强极值原理 $u\equiv0$ 于 $\overline{\Omega_{t_0}}$，与 $g\not\equiv0$ 矛盾。这就是无限传播速度：初始时刻局部的热量瞬间影响到整个区域。

## [multi] 难度3
关于抛物方程弱解的函数空间框架，下列说法正确的有

- (x) 若 $\mathbf u\in L^2(0,T;H_0^1)$ 且 $\mathbf u'\in L^2(0,T;H^{-1})$，则（修改零测集后）$\mathbf u\in C([0,T];L^2)$
- (x) 若 $\mathbf u\in L^2(0,T;H_0^1)$ 且 $\mathbf u'\in L^2(0,T;H^{-1})$，则 $\frac{\dd}{\dd t}\|\mathbf u(t)\|_2^2=2\langle\mathbf u'(t),\mathbf u(t)\rangle$ 对几乎所有 $t$ 成立
- ( ) 仅由 $\mathbf u\in L^2(0,T;H_0^1)$ 就能赋予初值 $\mathbf u(0)$ 以意义
- ( ) 对任意 $g\in L^2(\Omega)$，热方程（$f=0$）的弱解满足 $\mathbf u'\in L^2(0,T;L^2(\Omega))$

### 解析
在 $C([0,T];L^2)$ 中的连续性与 $\|\mathbf u(t)\|_2^2$ 的求导公式就是时间连续性引理。仅由 $\mathbf u\in L^2(0,T;H_0^1)$ 谈初值错：$L^2(0,T;X)$ 中的元素只对几乎所有 $t$ 有定义。$\mathbf u'\in L^2(0,T;L^2)$ 对任意 $g\in L^2$ 成立也是错的：按特征函数展开，$\int_0^T\|\mathbf u'\|_2^2\dd t=\sum_k\lambda_k^2g_k^2\int_0^Te^{-2\lambda_kt}\dd t=\sum_k\frac{\lambda_k}{2}(1-e^{-2\lambda_kT})g_k^2$，有限当且仅当 $\sum\lambda_kg_k^2<\infty$，即 $g\in H_0^1$。

## [tf] 难度3
设 $\Omega$ 连通，$u$ 是 $u_t-\Delta u=0$ 在 $\Omega_T$ 上的古典解。若 $u$ 在某个内点 $(x_0,t_0)$（$x_0\in\Omega$，$0<t_0<T$）取到 $\overline{\Omega_T}$ 上的最大值，则 $u$ 在整个 $\overline{\Omega_T}$ 上为常数。

= 错

### 解析
强极值原理只给出 $u$ 在 $\overline{\Omega_{t_0}}$（即 $t\le t_0$）上为常数。$t_0$ 之后边值可以改变，解随之变化。例如侧面边值在 $t\le t_0$ 时恒为 $1$、之后递减，初值为 $1$：解在 $t\le t_0$ 时恒为 $1$（全局最大值，在内点取到），之后小于 $1$。

## [open] 难度4
设 $c\in L^\infty(\Omega_T)$（符号任意），$\mathbf u$ 是 $u_t-\Delta u+cu=f$ 带零 Dirichlet 边值、初值 $g$ 的弱解。证明
$$\|\mathbf u(t)\|_2^2\le e^{Kt}\Big(\|g\|_2^2+\int_0^t\|f(s)\|_2^2\dd s\Big),\qquad K=2\|c\|_\infty+1,$$
并由此推出弱解的唯一性。

### 解析
在弱形式中取 $v=\mathbf u(t)$，由时间连续性引理，对几乎所有 $t$

$$\frac12\frac{\dd}{\dd t}\|\mathbf u\|_2^2+\|\nabla\mathbf u\|_2^2+\int_\Omega c\,u^2\dd x=\int_\Omega fu\dd x.$$

丢掉非负的梯度项，并用 $|\int cu^2|\le\|c\|_\infty\|\mathbf u\|_2^2$、$\int fu\le\frac12\|f\|_2^2+\frac12\|\mathbf u\|_2^2$：

$$\frac{\dd}{\dd t}\|\mathbf u\|_2^2\le(2\|c\|_\infty+1)\|\mathbf u\|_2^2+\|f\|_2^2.$$

记 $y(t)=\|\mathbf u(t)\|_2^2$（绝对连续），则 $y'\le Ky+\|f\|_2^2$，即 $\big(e^{-Kt}y\big)'\le e^{-Kt}\|f(t)\|_2^2\le\|f(t)\|_2^2$。从 $0$ 到 $t$ 积分：

$$y(t)\le e^{Kt}\Big(y(0)+\int_0^t\|f(s)\|_2^2\dd s\Big),$$

而 $y(0)=\|g\|_2^2$。

唯一性：两个弱解之差满足 $f=0$、$g=0$ 的同一问题，估计给出 $\|\mathbf u(t)\|_2=0$。注意 $c$ 的符号不影响有限时间内的适定性，只影响增长率；这与椭圆情形（$c<0$ 可能破坏唯一性）形成对照。

## [open] 难度4
设 $u$ 在 $\overline{\Omega_T}$ 上连续，在 $\Omega_T$ 内关于 $x$ 二阶、关于 $t$ 一阶连续可微，并满足 $u_t-\Delta u\le0$。证明 $\max_{\overline{\Omega_T}}u=\max_{\Gamma_T}u$。

### 解析
**第一步：严格下解。** 设 $v$ 满足 $v_t-\Delta v<0$ 于 $\Omega_T$。$\overline{\Omega_T}$ 紧，$v$ 在某点 $(x_0,t_0)$ 取到最大值。若 $(x_0,t_0)\in\Omega_T$，即 $x_0\in\Omega$、$0<t_0\le T$，则：

- 关于 $x$：$x_0$ 是 $v(\cdot,t_0)$ 的内部最大点，$\Delta v(x_0,t_0)\le0$；
- 关于 $t$：若 $t_0<T$，则 $v_t(x_0,t_0)=0$；若 $t_0=T$，则对 $t<T$ 有 $v(x_0,t)\le v(x_0,T)$，故 $v_t(x_0,T)\ge0$。

两种情形都有 $v_t-\Delta v\ge0$ 于 $(x_0,t_0)$，矛盾。所以最大值点在 $\Gamma_T$ 上。

**第二步：扰动。** 对 $\varepsilon>0$ 令 $v=u-\varepsilon t$，则 $v_t-\Delta v=u_t-\Delta u-\varepsilon<0$。由第一步，

$$\max_{\overline{\Omega_T}}v=\max_{\Gamma_T}v\le\max_{\Gamma_T}u.$$

**第三步：取极限。** $u=v+\varepsilon t\le v+\varepsilon T$，故 $\max_{\overline{\Omega_T}}u\le\max_{\Gamma_T}u+\varepsilon T$。令 $\varepsilon\to0$ 得 $\max_{\overline{\Omega_T}}u\le\max_{\Gamma_T}u$，反向不等式因 $\Gamma_T\subset\overline{\Omega_T}$ 显然成立。

证明中顶面的处理体现了时间的方向性：在 $t_0=T$ 处只有单侧信息 $v_t\ge0$，而这个符号恰好对我们有利。若方程是倒向的（$-u_t-\Delta u\le0$），论证在顶面失效，最大值原理要改成“底面不算、顶面算”。
