---
id: g-pde-elliptic
summary: 用 Lax–Milgram 定理与能量估计建立椭圆方程弱解的存在唯一性，再用差商法证明正则性。
---

# 直觉

对 Poisson 方程 $-\Delta u=f$ 要求 $u\in C^2$ 往往是奢望：$f$ 只是 $L^2$ 函数时，方程在逐点意义下都说不清。弱解的想法是把方程两边乘以试验函数 $v$ 再分部积分一次，把一半的导数“转移”到 $v$ 上：

$$\int_\Omega\nabla u\cdot\nabla v\dd x=\int_\Omega fv\dd x\qquad\text{对一切 }v\in H_0^1(\Omega).$$

这个式子只需要 $u$ 有一阶弱导数。更妙的是，左边是 $H_0^1$ 上的内积：方程变成“在 Hilbert 空间里找一个向量 $u$，它与每个 $v$ 的内积等于给定泛函 $v\mapsto\int fv$ 的值”——这正是 Riesz 表示定理。存在唯一性于是成为泛函分析的一行推论，Lax–Milgram 定理把它推广到不对称的情形。

这样得到的 $u$ 只知道属于 $H^1$。第二步是**正则性**：证明弱解的光滑程度恰好比右端高两阶——$f\in L^2$ 则 $u\in H^2$，$f\in H^m$ 则 $u\in H^{m+2}$。这是椭圆方程的特征性质（波方程就没有）。证明的思路是形式上对方程求导再做能量估计；由于事先不知道 $u$ 可以求两次导，用差商代替导数。内部正则性只依赖系数的光滑性；到边界的正则性还需要边界本身光滑，带凹角的区域上会真的失败。

# 讲解

## 弱形式

设 $\Omega\subset\R^n$ 是有界开集，考虑散度型算子（重复指标求和）

$$Lu=-\partial_j\big(a^{ij}(x)\partial_iu\big)+b^i(x)\partial_iu+c(x)u,$$

其中 $a^{ij},b^i,c\in L^\infty(\Omega)$，$a^{ij}=a^{ji}$，并满足**一致椭圆性**：存在 $\theta>0$ 使

$$a^{ij}(x)\xi_i\xi_j\ge\theta|\xi|^2\qquad\text{对几乎所有 }x\in\Omega\text{ 与一切 }\xi\in\R^n.$$

相应的双线性型是

$$B[u,v]=\int_\Omega\big(a^{ij}\partial_iu\,\partial_jv+b^i\partial_iu\,v+cuv\big)\dd x,\qquad u,v\in H_0^1(\Omega).$$

设 $f\in H^{-1}(\Omega)$（例如 $f\in L^2$，或 $f=f^0-\partial_if^i$，$f^0,f^i\in L^2$）。称 $u\in H_0^1(\Omega)$ 是 Dirichlet 问题 $Lu=f$、$u|_{\partial\Omega}=0$ 的**弱解**，若 $B[u,v]=\langle f,v\rangle$ 对一切 $v\in H_0^1(\Omega)$ 成立。边界条件被编码在空间 $H_0^1$ 里。

## Lax–Milgram 定理

> **定理** 设 $H$ 是实 Hilbert 空间，$B:H\times H\to\R$ 是双线性型，并且存在 $\alpha,\beta>0$ 使
> $$|B[u,v]|\le\alpha\|u\|\|v\|\ \text{（有界）},\qquad B[u,u]\ge\beta\|u\|^2\ \text{（强制）}.$$
> 则对每个 $f\in H^*$ 存在唯一的 $u\in H$ 使 $B[u,v]=\langle f,v\rangle$ 对一切 $v\in H$ 成立，并且 $\|u\|\le\beta^{-1}\|f\|_{H^*}$。

注意**不要求 $B$ 对称**。对称时 $B$ 本身是等价内积，定理就是 Riesz 表示定理，并且 $u$ 是泛函 $\frac12B[v,v]-\langle f,v\rangle$ 的极小点（Dirichlet 原理）。

**证明梗概** 固定 $u$，$v\mapsto B[u,v]$ 是有界线性泛函，由 Riesz 定理存在唯一的 $Au\in H$ 使 $B[u,v]=(Au,v)$。$A$ 线性且 $\|Au\|\le\alpha\|u\|$。强制性给出 $\beta\|u\|^2\le(Au,u)\le\|Au\|\|u\|$，即 $\|Au\|\ge\beta\|u\|$：$A$ 是单射且值域闭。若 $w\perp R(A)$，则 $\beta\|w\|^2\le(Aw,w)=0$，故 $R(A)=H$。把 $f$ 用 Riesz 定理表示为 $w_f$，$u=A^{-1}w_f$ 即为所求。

## 能量估计与存在性

> **命题（能量估计，Gårding 不等式）** 存在 $\alpha,\beta>0$、$\gamma\ge0$（依赖于 $\theta$ 与系数的 $L^\infty$ 范数）使
> $$|B[u,v]|\le\alpha\|u\|_{H_0^1}\|v\|_{H_0^1},\qquad\beta\|u\|_{H_0^1}^2\le B[u,u]+\gamma\|u\|_{L^2}^2.$$

第二式来自椭圆性 $\int a^{ij}\partial_iu\partial_ju\ge\theta\|\nabla u\|_2^2$，低阶项用 $ab\le\varepsilon a^2+\frac{1}{4\varepsilon}b^2$ 吸收（例 1）。于是：

- **第一存在定理**：对每个 $\mu\ge\gamma$ 与 $f\in H^{-1}$，$Lu+\mu u=f$ 在 $H_0^1(\Omega)$ 中有唯一弱解。若 $b^i\equiv0$、$c\ge0$，可取 $\gamma=0$（用 Poincaré 不等式），即 $Lu=f$ 本身唯一可解。
- **Fredholm 择一**：$(L+\gamma)^{-1}:L^2\to H_0^1\subset L^2$ 是紧算子（Rellich 定理）。因此对一般的 $L$，恰有两种情形之一成立：要么 $Lu=f$ 对每个 $f\in L^2$ 唯一可解；要么齐次问题 $Lu=0$ 有非零弱解，此时解空间 $N$ 与伴随问题的解空间 $N^*$ 维数有限且相等，而 $Lu=f$ 可解当且仅当 $f\perp N^*$。简言之：**唯一性蕴含存在性**。
- **谱**：若 $L$ 对称（$b^i\equiv0$），其 Dirichlet 特征值为 $\lambda_1\le\lambda_2\le\cdots\to+\infty$，特征函数构成 $L^2(\Omega)$ 的标准正交基，$\lambda_1=\min\{B[u,u]:u\in H_0^1,\ \|u\|_2=1\}$（Rayleigh 商）。

## 正则性

> **定理（内部 $H^2$ 正则性）** 设 $a^{ij}\in C^1(\Omega)$，$b^i,c\in L^\infty(\Omega)$，$f\in L^2(\Omega)$，$u\in H^1(\Omega)$ 是 $Lu=f$ 的弱解。则 $u\in H^2_{\mathrm{loc}}(\Omega)$，且对每个 $V\Subset\Omega$
> $$\|u\|_{H^2(V)}\le C\big(\|f\|_{L^2(\Omega)}+\|u\|_{L^2(\Omega)}\big).$$

> **定理（边界 $H^2$ 正则性）** 若还有 $a^{ij}\in C^1(\overline\Omega)$、$\partial\Omega\in C^2$、$u\in H_0^1(\Omega)$，则 $u\in H^2(\Omega)$ 且 $\|u\|_{H^2(\Omega)}\le C(\|f\|_{L^2(\Omega)}+\|u\|_{L^2(\Omega)})$；若弱解唯一，右边的 $\|u\|_{L^2}$ 可以去掉。

**证明想法（差商法）** 记 $D_k^hu(x)=\frac{u(x+he_k)-u(x)}{h}$。基本事实：若 $\|D_k^hw\|_{L^2(V)}\le C$ 对一切小的 $h$ 成立，则 $\partial_kw\in L^2(V)$。取截断函数 $\zeta$（在 $V$ 上为 $1$，支在 $\Omega$ 内），在弱形式中取试验函数

$$v=-D_k^{-h}\big(\zeta^2D_k^hu\big).$$

差商的“分部积分”把 $D_k^{-h}$ 转移到 $u$ 上，椭圆性给出 $\theta\int\zeta^2|D_k^h\nabla u|^2$，其余项用 Cauchy 不等式吸收，$a^{ij}\in C^1$ 用于控制 $D_k^ha^{ij}$。最后得到 $\int_V|D_k^h\nabla u|^2\le C(\|f\|_2^2+\|u\|_{H^1}^2)$，与 $h$ 无关。边界情形先把边界局部拉直；切向差商照旧，法向的二阶导数 $\partial_{nn}u$ 由方程本身解出。

迭代得**高阶正则性**：若 $a^{ij},b^i,c\in C^{m+1}$、$f\in H^m$，则 $u\in H^{m+2}_{\mathrm{loc}}$；系数与 $f$ 光滑时 $u\in C^\infty(\Omega)$。若边界与系数也光滑到边界，则 $u\in C^\infty(\overline\Omega)$。

**边界不光滑时正则性失败。** 在角域 $S_\omega=\{(r,\theta):0<r<1,\ 0<\theta<\omega\}$ 中，

$$u=r^{\pi/\omega}\sin\Big(\frac{\pi\theta}{\omega}\Big)$$

调和且在两条边上为零。$\omega\ne\pi$ 时 $|D^2u|\approx r^{\pi/\omega-2}$（$\omega=\pi$ 时 $u=r\sin\theta$ 是线性函数，没有奇性），$\int_0^1r^{2\pi/\omega-4}\,r\dd r<\infty$ 当且仅当 $\omega<\pi$。所以对凹角（$\omega>\pi$），$u\in H^1$ 而 $u\notin H^2$；乘以截断函数后就得到右端光滑、解却不属于 $H^2$ 的 Dirichlet 问题。凸区域上 $H^2$ 正则性仍然成立，但更高阶的正则性一般也会在角点处失败。

# 例题

## 例 1：带对流项的方程的强制性

设 $\Omega$ 有界，$b\in L^\infty(\Omega;\R^n)$，$\mu\in\R$。考虑 $-\Delta u+b\cdot\nabla u+\mu u=f$，$u\in H_0^1(\Omega)$，$f\in L^2(\Omega)$。证明当 $\mu\ge\frac12\|b\|_\infty^2$ 时存在唯一弱解。

### 解

**第一步：双线性型。** $B[u,v]=\int_\Omega(\nabla u\cdot\nabla v+(b\cdot\nabla u)v+\mu uv)\dd x$。有界性：$|B[u,v]|\le(1+\|b\|_\infty+|\mu|)\|u\|_{H^1}\|v\|_{H^1}$。

**第二步：强制性。** 用 $ab\le\frac12a^2+\frac12b^2$ 吸收对流项：

$$\Big|\int(b\cdot\nabla u)u\Big|\le\|b\|_\infty\|\nabla u\|_2\|u\|_2\le\frac12\|\nabla u\|_2^2+\frac12\|b\|_\infty^2\|u\|_2^2.$$

所以

$$B[u,u]\ge\frac12\|\nabla u\|_2^2+\Big(\mu-\frac12\|b\|_\infty^2\Big)\|u\|_2^2\ge\frac12\|\nabla u\|_2^2.$$

由 Poincaré 不等式，$\|\nabla u\|_2^2\ge c\|u\|_{H^1}^2$，故 $B$ 在 $H_0^1$ 上强制。

**第三步：** $v\mapsto\int fv$ 是 $H_0^1$ 上的有界泛函，Lax–Milgram 定理给出唯一弱解，且 $\|\nabla u\|_2\le C\|f\|_2$。

这里 $B$ 不对称（对流项），Riesz 定理不能直接用，这正是需要 Lax–Milgram 的场合。若 $\operatorname{div}b=0$，则 $\int(b\cdot\nabla u)u=\frac12\int b\cdot\nabla(u^2)=0$，对一切 $\mu\ge0$ 都有强制性。

## 例 2：右端只属于 $H^{-1}$ 时解只有 $H^1$ 正则性

在 $\Omega=(0,1)$ 上求 $-u''=\delta_{1/2}$、$u(0)=u(1)=0$ 的弱解，并讨论其正则性。

### 解

**右端属于 $H^{-1}$。** 一维时 $H_0^1(0,1)\subset C[0,1]$，$|v(\frac12)|\le\|v'\|_2$，所以 $\langle\delta_{1/2},v\rangle=v(\frac12)$ 是 $H_0^1$ 上的有界泛函。弱形式：$\int_0^1u'v'\dd x=v(\frac12)$。

**求解。** 在 $(0,\frac12)$ 与 $(\frac12,1)$ 上 $u''=0$，$u$ 分段线性、连续、两端为零。设 $u=\alpha x$（$x\le\frac12$），$u=\alpha(1-x)$（$x\ge\frac12$）。代入弱形式：

$$\int_0^{1/2}\alpha v'\dd x-\int_{1/2}^1\alpha v'\dd x=\alpha v(\tfrac12)+\alpha v(\tfrac12)=2\alpha v(\tfrac12),$$

所以 $\alpha=\frac12$，$u(x)=\frac12\min(x,1-x)$。

**正则性。** $u'=\pm\frac12$ 有界，$u\in H_0^1$；但 $u'$ 在 $x=\frac12$ 处跳跃，$u''=-\delta_{1/2}$ 不是函数，$u\notin H^2$。这与正则性定理一致：“提高两阶”指 $f\in H^{-1}\Rightarrow u\in H^1$、$f\in L^2\Rightarrow u\in H^2$，不能越级。高维时 $\delta\notin H^{-1}$（$n\ge2$），基本解甚至不属于 $H^1$。

# 易错点

- 认为 Lax–Milgram 定理需要 $B$ 对称。对称时它退化为 Riesz 表示定理；定理的价值恰在不对称情形。
- 忽略强制性的验证。$B[u,v]=\int(\nabla u\cdot\nabla v-\lambda uv)$ 当 $\lambda\ge\lambda_1$ 时不强制，$\lambda$ 为特征值时解甚至不唯一、不总存在，要用 Fredholm 择一来讨论。
- 把内部正则性当成全局正则性。$u\in H^2_{\mathrm{loc}}(\Omega)$ 不要求任何边界条件或边界光滑性；$u\in H^2(\Omega)$ 则需要 $\partial\Omega\in C^2$（或凸性）与边界条件相容。
- 以为 $\Delta u\in L^2$ 加上 $u\in H_0^1$ 总能推出 $u\in H^2$。在 L 形区域（凹角 $\frac{3\pi}{2}$）上，$r^{2/3}\sin\frac{2\theta}{3}$ 型的奇性是反例。
- 弱解定义里忘记试验函数空间。Dirichlet 问题的试验函数取自 $H_0^1$；若取自 $H^1$，得到的是 Neumann 问题（自然边界条件），此时还需要相容性条件 $\int_\Omega f=0$。

# 题库

## [tf] 难度2
Lax–Milgram 定理要求双线性型 $B$ 是对称的，即 $B[u,v]=B[v,u]$。

= 错

### 解析
定理只要求有界与强制。带一阶项 $b^i\partial_iu$ 的椭圆算子对应不对称的双线性型，仍可用 Lax–Milgram 定理求解。对称时定理归结为 Riesz 表示定理，并有变分刻画。

## [choice] 难度3
下列 $H_0^1(0,1)$ 上的双线性型中，**不**满足强制性条件的是

- ( ) $B[u,v]=\int_0^1u'v'\dd x$
- ( ) $B[u,v]=\int_0^1(u'v'+u'v)\dd x$
- ( ) $B[u,v]=\int_0^1(u'v'-5uv)\dd x$
- (x) $B[u,v]=\int_0^1(u'v'-\pi^2uv)\dd x$

### 解析
$(0,1)$ 上的最佳 Poincaré 不等式是 $\int u^2\le\frac{1}{\pi^2}\int u'^2$。$\int u'v'$ 由 Poincaré 不等式强制。带 $u'v$ 的一个：$\int_0^1u'u=\frac12[u^2]_0^1=0$，故 $B[u,u]=\int u'^2$。带 $-5uv$ 的一个：$B[u,u]\ge(1-\frac{5}{\pi^2})\int u'^2$，$5<\pi^2$，强制。带 $-\pi^2uv$ 的一个：取 $u=\sin\pi x$ 得 $B[u,u]=\frac{\pi^2}{2}-\frac{\pi^2}{2}=0$，不强制；$\pi^2$ 恰是第一特征值。

## [fill] 难度3
考虑 $(0,\pi)$ 上的问题 $-u''-\lambda u=f$，$u(0)=u(\pi)=0$。使“对每个 $f\in L^2$ 存在唯一弱解”这一结论失效的最小实数 $\lambda=$ ____

= 1

### 解析
由 Fredholm 择一，唯一可解性失效当且仅当齐次问题 $-u''=\lambda u$ 有非零解，即 $\lambda$ 是 Dirichlet 特征值 $k^2$（$k=1,2,\dots$，特征函数 $\sin kx$）。最小的是 $\lambda=1$。此时 $-u''-u=f$ 可解当且仅当 $\int_0^\pi f\sin x\dd x=0$。

## [multi] 难度3
设 $L=-\partial_j(a^{ij}\partial_i\,\cdot)$ 一致椭圆，$u$ 是 $Lu=f$ 的弱解。下列正则性结论中正确的有

- (x) 若 $a^{ij}\in C^1(\Omega)$、$f\in L^2(\Omega)$、$u\in H^1(\Omega)$，则 $u\in H^2_{\mathrm{loc}}(\Omega)$
- ( ) 若 $a^{ij}\in C^1(\Omega)$、$f\in H^{-1}(\Omega)$、$u\in H^1(\Omega)$，则 $u\in H^2_{\mathrm{loc}}(\Omega)$
- (x) 若 $\Omega$ 有界、$\partial\Omega\in C^2$、$a^{ij}\in C^1(\overline\Omega)$、$f\in L^2(\Omega)$、$u\in H_0^1(\Omega)$，则 $u\in H^2(\Omega)$
- ( ) 若 $\Omega$ 是任意有界 Lipschitz 区域（不要求 $\partial\Omega\in C^2$）、$a^{ij}\in C^1(\overline\Omega)$、$f\in L^2(\Omega)$、$u\in H_0^1(\Omega)$，则 $u\in H^2(\Omega)$

### 解析
$f\in L^2$ 时的 $H^2_{\mathrm{loc}}$ 结论与 $\partial\Omega\in C^2$ 时的 $H^2(\Omega)$ 结论，分别是内部与边界 $H^2$ 正则性定理。只假设 $f\in H^{-1}$ 的一条错：正则性只提高两阶，$f\in H^{-1}$ 只给出 $u\in H^1$（一维的 $-u''=\delta_{1/2}$ 是反例）。只假设边界 Lipschitz 的一条错：带凹角的多边形是 Lipschitz 区域，其上存在 $r^{\pi/\omega}\sin(\pi\theta/\omega)$ 型的解，不属于 $H^2$。

## [choice] 难度4
在 L 形区域的凹角处（内角 $\omega=\frac{3\pi}{2}$，极坐标以角点为原点），函数 $u=r^{2/3}\sin\frac{2\theta}{3}$ 调和且在两条边上为零。它在角点附近

- (x) 属于 $H^1$ 但不属于 $H^2$
- ( ) 属于 $H^2$ 但不属于 $H^3$
- ( ) 不属于 $H^1$
- ( ) 属于 $C^1$（直到角点）

### 解析
$u$ 是 $\frac23$ 次齐次的：$|\nabla u|\approx r^{-1/3}$，$|D^2u|\approx r^{-4/3}$（$u=\operatorname{Im}z^{2/3}$，$|D^2u|$ 与 $|z^{-4/3}|$ 成正比，不会消失）。$\int_0^1r^{-2/3}\,r\dd r<\infty$，故 $u\in H^1$；$\int_0^1r^{-8/3}\,r\dd r=\int_0^1r^{-5/3}\dd r=\infty$，故 $u\notin H^2$。梯度在角点无界，更谈不上 $C^1$。

## [tf] 难度3
设 $\Omega$ 有界，$C_P$ 是 Poincaré 常数（$\|v\|_2\le C_P\|\nabla v\|_2$，$v\in H_0^1$）。若 $u\in H_0^1(\Omega)$ 是 $-\Delta u=f$（$f\in L^2$）的弱解，则 $\|\nabla u\|_2\le C_P\|f\|_2$。

= 对

### 解析
在弱形式中取 $v=u$：$\|\nabla u\|_2^2=\int fu\le\|f\|_2\|u\|_2\le C_P\|f\|_2\|\nabla u\|_2$，两边除以 $\|\nabla u\|_2$ 即得。这是最简单的能量估计，也顺带证明了唯一性（$f=0$ 时 $u=0$）。

## [open] 难度4
证明 Lax–Milgram 定理：设 $H$ 是实 Hilbert 空间，双线性型 $B$ 满足 $|B[u,v]|\le\alpha\|u\|\|v\|$ 与 $B[u,u]\ge\beta\|u\|^2$（$\alpha,\beta>0$）。则对每个 $f\in H^*$ 存在唯一的 $u\in H$ 使 $B[u,v]=\langle f,v\rangle$（$\forall v\in H$）。

### 解析
**构造算子 $A$。** 固定 $u$，$v\mapsto B[u,v]$ 是有界线性泛函，由 Riesz 表示定理存在唯一的 $Au\in H$ 使 $B[u,v]=(Au,v)$ 对一切 $v$ 成立。$B$ 关于 $u$ 线性，故 $A$ 线性；取 $v=Au$ 得 $\|Au\|^2=B[u,Au]\le\alpha\|u\|\|Au\|$，即 $\|Au\|\le\alpha\|u\|$。

**$A$ 下方有界。** $\beta\|u\|^2\le B[u,u]=(Au,u)\le\|Au\|\|u\|$，故 $\|Au\|\ge\beta\|u\|$。于是 $A$ 是单射；且值域 $R(A)$ 闭：若 $Au_k\to w$，则 $\|u_k-u_l\|\le\beta^{-1}\|Au_k-Au_l\|$，$\{u_k\}$ 是 Cauchy 列，$u_k\to u$，由连续性 $Au=w$。

**$A$ 是满射。** 若 $R(A)\ne H$，因 $R(A)$ 闭，存在非零的 $w\perp R(A)$。但 $\beta\|w\|^2\le B[w,w]=(Aw,w)=0$，矛盾。

**结论。** 由 Riesz 定理，存在 $w_f\in H$ 使 $\langle f,v\rangle=(w_f,v)$。取 $u=A^{-1}w_f$，则 $B[u,v]=(Au,v)=(w_f,v)=\langle f,v\rangle$。唯一性：若 $u_1,u_2$ 都是解，则 $B[u_1-u_2,v]=0$ 对一切 $v$，取 $v=u_1-u_2$ 得 $\beta\|u_1-u_2\|^2\le0$。此外 $\beta\|u\|^2\le B[u,u]=\langle f,u\rangle\le\|f\|_{H^*}\|u\|$ 给出 $\|u\|\le\beta^{-1}\|f\|_{H^*}$。

## [open] 难度4
（Caccioppoli 不等式）设 $u\in H^1(B_R)$ 是 $-\Delta u=0$ 在球 $B_R\subset\R^n$ 中的弱解，$0<r<R$。证明
$$\int_{B_r}|\nabla u|^2\dd x\le\frac{16}{(R-r)^2}\int_{B_R}u^2\dd x.$$

### 解析
取截断函数 $\zeta\in C_c^\infty(B_R)$，$0\le\zeta\le1$，在 $B_r$ 上 $\zeta=1$，$|\nabla\zeta|\le\frac{2}{R-r}$。试验函数 $v=\zeta^2u\in H_0^1(B_R)$ 是允许的。弱形式 $\int\nabla u\cdot\nabla v=0$ 给出

$$\int\zeta^2|\nabla u|^2\dd x=-2\int\zeta u\,\nabla u\cdot\nabla\zeta\dd x.$$

对右边用 Cauchy 不等式 $2ab\le\frac12a^2+2b^2$（$a=\zeta|\nabla u|$，$b=|u||\nabla\zeta|$）：

$$\int\zeta^2|\nabla u|^2\le\frac12\int\zeta^2|\nabla u|^2+2\int u^2|\nabla\zeta|^2.$$

把右边第一项移到左边吸收：$\int\zeta^2|\nabla u|^2\le4\int u^2|\nabla\zeta|^2\le\frac{16}{(R-r)^2}\int_{B_R}u^2$。左边不小于 $\int_{B_r}|\nabla u|^2$，证毕。

这个不等式是“反向的 Poincaré 不等式”：对方程的解，导数可以被函数本身在稍大的球上控制。取 $\zeta^2u$ 作试验函数并吸收梯度项的手法是全部椭圆正则性理论（差商法、De Giorgi–Nash–Moser 迭代）的基本动作。
