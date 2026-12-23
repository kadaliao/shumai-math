---
id: g-fa-semigroup
summary: 把 $u'=Au$ 的解写成 $T(t)u_0$：$C_0$ 半群、生成元与 Hille–Yosida 定理。
---

# 直觉

常系数线性方程组 $u'=Au$，$u(0)=u_0$ 的解是 $u(t)=e^{tA}u_0$。热方程 $u_t=u_{xx}$、输运方程 $u_t=u_x$、Schrödinger 方程在形式上也是 $u'=Au$，只不过 $u(t)$ 取值于函数空间，$A$ 是无界的微分算子。能不能照样写 $e^{tA}$？

直接套用级数 $\sum_n\frac{t^nA^n}{n!}$ 行不通：对无界的 $A$，绝大多数初值 $u_0$ 连 $A^2u_0$ 都没有定义，级数也没有理由收敛。更本质的障碍是热方程不能倒着解，粗糙的函数不可能是某个更早时刻的温度分布，所以 $e^{tA}$ 至多对 $t\ge0$ 存在。于是把逻辑倒过来：不从 $A$ 出发，而从“解算子” $T(t):u_0\mapsto u(t)$ 出发。演化规律不随时间改变，所以 $T(t+s)=T(t)T(s)$；初值 $T(0)=I$；再加上对 $t$ 的连续性。满足这三条的一族有界算子叫 $C_0$ 半群，$A$ 是它在 $t=0$ 处的导数。

核心问题是：哪些算子 $A$ 能生成半群，即哪些方程 $u'=Au$ 是适定的？Hille–Yosida 定理用预解式 $(\lambda-A)^{-1}$ 给出了完整的回答。线索有两条。一是数量情形的 Laplace 变换 $\int_0^\infty e^{-\lambda t}e^{at}\,\dd t=\frac{1}{\lambda-a}$：预解式就是半群的 Laplace 变换。二是指数函数的另一个极限式。$e^{ta}=\lim_n\left(1+\frac{ta}{n}\right)^n$ 对无界算子没有用，但

$$e^{ta}=\lim_{n\to\infty}\left(1-\frac{ta}{n}\right)^{-n}$$

只涉及预解式，是有界算子的乘幂。这正是数值分析里的隐式 Euler 格式。

```plot
y = exp(-x)
y = 1/(1+x)
y = 1/(1+x/4)^4
y = 1/(1+x/16)^16
x: 0, 4
y: 0, 1.05
```

上图是 $a=-1$ 的情形：$\left(1+\frac tn\right)^{-n}$（$n=1,4,16$）从上方逼近 $e^{-t}$，而且每一条都落在 $[0,1]$ 里，对应着“压缩”。

# 讲解

本篇中 $X$ 是复 Banach 空间，$H$ 是 Hilbert 空间（内积对第一个变量线性）。

## $C_0$ 半群

**定义** 一族有界算子 $\{T(t)\}_{t\ge0}\subset B(X)$ 称为 **$C_0$ 半群**（强连续半群），如果

1. $T(0)=I$；
2. $T(t+s)=T(t)T(s)$，$t,s\ge0$；
3. 对每个 $x\in X$，$\lim_{t\to0^+}T(t)x=x$。

由一致有界原理，$\|T(t)\|$ 在 $0$ 附近有界，再用半群性质就得到指数型估计：存在 $M\ge1$、$\omega\in\R$ 使

$$\|T(t)\|\le Me^{\omega t}\qquad(t\ge0),$$

并且 $t\mapsto T(t)x$ 在 $[0,\infty)$ 上连续。若可取 $M=1$、$\omega=0$，称为**压缩半群**。**增长界**是 $\omega_0=\lim_{t\to\infty}\frac{\ln\|T(t)\|}{t}$，即所有可用的 $\omega$ 的下确界。

| 例子 | 空间 | $T(t)$ | 备注 |
| --- | --- | --- | --- |
| 矩阵或有界算子的指数 | 任意 $X$ | $e^{tA}=\sum_n\frac{t^nA^n}{n!}$ | 按范数连续，可延拓成群 |
| 平移 | $L^p(\R)$，$1\le p<\infty$ | $(T(t)f)(x)=f(x+t)$ | 等距群；在 $L^\infty(\R)$ 上不强连续 |
| 乘法半群 | $L^2(\Omega,\mu)$ | $T(t)f=e^{tq}f$，$\mathrm{Re}\,q\le\omega$ | 生成元是 $M_q$ |
| 热半群 | $L^2(\R^n)$ | $T(t)f=G_t*f$，$G_t(x)=(4\pi t)^{-n/2}e^{-\lvert x\rvert^2/4t}$ | 在 Fourier 一侧是乘以 $e^{-t\lvert k\rvert^2}$ |

条件 3 不能加强成按范数连续：$\|T(t)-I\|\to0$ 当且仅当 $T(t)=e^{tA}$，$A$ 有界。

## 生成元

半群的**生成元**是

$$Ax=\lim_{t\to0^+}\frac{T(t)x-x}{t},\qquad D(A)=\{x\in X:\text{这个极限存在}\}.$$

**定理 1** 设 $A$ 是 $C_0$ 半群 $T(t)$ 的生成元。

1. 对任意 $x\in X$ 和 $t\ge0$，$\int_0^tT(s)x\,\dd s\in D(A)$，且 $A\int_0^tT(s)x\,\dd s=T(t)x-x$。
2. $D(A)$ 稠密，$A$ 是闭算子。
3. 若 $x\in D(A)$，则 $T(t)x\in D(A)$，$t\mapsto T(t)x$ 连续可导，且 $\frac{\dd}{\dd t}T(t)x=AT(t)x=T(t)Ax$。
4. 生成元唯一决定半群。

证明梗概：(1) 直接计算

$$\frac{T(h)-I}{h}\int_0^tT(s)x\,\dd s=\frac1h\int_t^{t+h}T(s)x\,\dd s-\frac1h\int_0^hT(s)x\,\dd s\longrightarrow T(t)x-x.$$

(2) 由 (1)，$\frac1t\int_0^tT(s)x\,\dd s\in D(A)$，而它在 $t\to0^+$ 时趋于 $x$，所以 $D(A)$ 稠密。设 $x_n\in D(A)$，$x_n\to x$，$Ax_n\to y$；对 $T(t)x_n-x_n=\int_0^tT(s)Ax_n\,\dd s$ 取极限得 $T(t)x-x=\int_0^tT(s)y\,\dd s$，除以 $t$ 令 $t\to0^+$，得 $x\in D(A)$ 且 $Ax=y$。(3) $T(t)$ 与差商 $\frac{T(h)-I}{h}$ 交换。(4) 若 $S(t)$ 有相同的生成元，对 $x\in D(A)$，$s\mapsto T(t-s)S(s)x$ 的导数为零，所以 $T(t)x=S(t)x$，再由稠密性延拓。

第 3 条说：对 $x\in D(A)$，$u(t)=T(t)x$ 是抽象 Cauchy 问题

$$u'(t)=Au(t),\qquad u(0)=x$$

的古典解，而且是唯一的。对一般的 $x\in X$，$T(t)x$ 不一定可导，称为**温和解**。非齐次问题 $u'=Au+f$ 的温和解由常数变易公式给出：$u(t)=T(t)x+\int_0^tT(t-s)f(s)\,\dd s$，与常微分方程组的公式一模一样。

## 预解式是 Laplace 变换

**定理 2** 设 $\|T(t)\|\le Me^{\omega t}$，$A$ 是生成元。则 $\{\lambda:\mathrm{Re}\,\lambda>\omega\}\subset\rho(A)$，并且对这样的 $\lambda$，

$$R(\lambda,A)x=(\lambda-A)^{-1}x=\int_0^\infty e^{-\lambda t}T(t)x\,\dd t,$$

$$\|R(\lambda,A)^n\|\le\frac{M}{(\mathrm{Re}\,\lambda-\omega)^n}\qquad(n=1,2,\dots).$$

第一个公式的验证见题库。高次幂的估计来自对 $\lambda$ 求导：$R(\lambda,A)^nx=\frac{1}{(n-1)!}\int_0^\infty t^{n-1}e^{-\lambda t}T(t)x\,\dd t$，再用 $\int_0^\infty t^{n-1}e^{-ct}\,\dd t=\frac{(n-1)!}{c^n}$。

所以生成元的谱总落在某个左半平面 $\{\mathrm{Re}\,\lambda\le\omega\}$ 里。这是必要条件；Hille–Yosida 定理说，加上对预解式范数的控制，它就是充分的。

## Hille–Yosida 定理

**定理 3（Hille–Yosida）** Banach 空间 $X$ 上的线性算子 $A$ 生成压缩 $C_0$ 半群，当且仅当

1. $A$ 是稠定的闭算子；
2. $(0,\infty)\subset\rho(A)$，且对一切 $\lambda>0$，$\|(\lambda-A)^{-1}\|\le\frac1\lambda$。

**一般情形（Feller–Miyadera–Phillips）** $A$ 生成满足 $\|T(t)\|\le Me^{\omega t}$ 的 $C_0$ 半群，当且仅当 $A$ 稠定、闭，$(\omega,\infty)\subset\rho(A)$，并且

$$\|R(\lambda,A)^n\|\le\frac{M}{(\lambda-\omega)^n}\qquad(\lambda>\omega,\ n=1,2,\dots).$$

$M>1$ 时必须对**所有** $n$ 验证，只有 $n=1$ 的估计是不够的。

必要性就是定理 1 和定理 2。充分性的证明（压缩情形）用 **Yosida 逼近**，思路是用有界算子逼近 $A$：

- 令 $A_\lambda=\lambda AR(\lambda,A)=\lambda^2R(\lambda,A)-\lambda$，这是有界算子。
- 对 $x\in D(A)$，$\lambda R(\lambda,A)x-x=R(\lambda,A)Ax$ 的范数不超过 $\|Ax\|/\lambda$；结合 $\|\lambda R(\lambda,A)\|\le1$ 和 $D(A)$ 稠密，得 $\lambda R(\lambda,A)x\to x$ 对一切 $x$ 成立。于是 $A_\lambda x\to Ax$（$x\in D(A)$，$\lambda\to\infty$）。
- $e^{tA_\lambda}=e^{-\lambda t}e^{t\lambda^2R(\lambda,A)}$，所以 $\|e^{tA_\lambda}\|\le e^{-\lambda t}e^{t\lambda^2\cdot\frac1\lambda}=1$。
- $A_\lambda$ 与 $A_\mu$ 交换，可得 $\|e^{tA_\lambda}x-e^{tA_\mu}x\|\le t\|A_\lambda x-A_\mu x\|$。所以对 $x\in D(A)$，$e^{tA_\lambda}x$ 在 $\lambda\to\infty$ 时收敛，且在有界的 $t$ 区间上一致；由一致有界性延拓到所有 $x$。令 $T(t)x=\lim_\lambda e^{tA_\lambda}x$。
- 验证 $T(t)$ 是压缩 $C_0$ 半群，其生成元 $B$ 是 $A$ 的扩张；而 $1-A$ 与 $1-B$ 都是到 $X$ 上的双射，所以 $B=A$。

与直觉部分呼应的**指数公式**：对任意 $C_0$ 半群和 $x\in X$，

$$T(t)x=\lim_{n\to\infty}\left(I-\frac tnA\right)^{-n}x=\lim_{n\to\infty}\left[\frac nt\,R\!\left(\frac nt,A\right)\right]^nx.$$

## Lumer–Phillips 定理

Hille–Yosida 的条件要估计预解式的范数，实际验证时常用下面的形式。Hilbert 空间上的算子 $A$ 称为**耗散**的，如果

$$\mathrm{Re}\,\langle Ax,x\rangle\le0\qquad(x\in D(A)).$$

这时对 $\lambda>0$ 有 $\|(\lambda-A)x\|\,\|x\|\ge\mathrm{Re}\,\langle(\lambda-A)x,x\rangle\ge\lambda\|x\|^2$，即 $\|(\lambda-A)x\|\ge\lambda\|x\|$：$\lambda-A$ 是单射，逆的范数不超过 $\frac1\lambda$。缺的只是满射。

**定理 4（Lumer–Phillips，Hilbert 空间情形）** 稠定算子 $A$ 生成压缩 $C_0$ 半群，当且仅当 $A$ 耗散，并且存在某个 $\lambda_0>0$ 使 $\mathrm{Ran}(\lambda_0-A)=H$。

耗散性通常是一个“能量估计”（分部积分），值域条件是解一个定态方程 $\lambda_0u-Au=f$。两个重要的特例把这个定理与上一个知识点连起来：

- 若 $A$ 自伴且 $\langle Ax,x\rangle\le0$，则 $A$ 生成由自伴压缩算子组成的半群，它就是谱定理给出的 $e^{tA}=\int e^{t\lambda}\,\dd E(\lambda)$。热半群属于这一类。
- 若 $H_0$ 自伴，则 $\mathrm{Re}\,\langle\pm iH_0x,x\rangle=0$，且 $\mathrm{Ran}(\lambda\mp iH_0)=H$，所以 $iH_0$ 与 $-iH_0$ 都生成压缩半群，拼起来是酉群 $e^{itH_0}$。Stone 定理是半群理论的特例。

一般地，$A$ 生成 $C_0$ **群**当且仅当 $A$ 与 $-A$ 都生成 $C_0$ 半群。

最后提醒一点无穷维特有的现象。记谱界 $s(A)=\sup\{\mathrm{Re}\,\lambda:\lambda\in\sigma(A)\}$。由定理 2 总有 $s(A)\le\omega_0$，有限维时相等；但在无穷维空间里可以有 $s(A)<\omega_0$，仅凭生成元的谱不足以判断半群的长时间行为。对自伴（更一般地，正规）的生成元两者相等。

# 例题

## 例 1：半直线上的平移半群

在 $X=L^2[0,\infty)$ 上令 $(T(t)f)(x)=f(x+t)$。已知这是压缩 $C_0$ 半群，生成元是 $Af=f'$，$D(A)=H^1[0,\infty)$。用 Laplace 变换公式求预解式，并求 $\sigma(A)$。

### 解

**预解式。** 对 $\mathrm{Re}\,\lambda>0$，

$$(R(\lambda,A)f)(x)=\int_0^\infty e^{-\lambda t}f(x+t)\,\dd t=\int_x^\infty e^{-\lambda(s-x)}f(s)\,\dd s.$$

验算：记右边为 $u(x)$，求导得 $u'(x)=-f(x)+\lambda u(x)$，即 $\lambda u-u'=f$，确实是 $(\lambda-A)u=f$。

**谱。** 由定理 2，$\{\mathrm{Re}\,\lambda>0\}\subset\rho(A)$。对 $\mathrm{Re}\,\lambda<0$，函数 $e^{\lambda x}$ 属于 $H^1[0,\infty)$ 且 $Ae^{\lambda x}=\lambda e^{\lambda x}$，所以整个开左半平面都是特征值。谱是闭集，因此

$$\sigma(A)=\{\lambda\in\C:\mathrm{Re}\,\lambda\le0\}.$$

**读出的信息。** $T(t)$ 是压缩但不是等距：$[0,t]$ 上的那部分函数被“推出”了半直线。$-A$ 的谱是闭右半平面，不包含在任何左半平面里，所以 $-A$ 不生成半群，$T(t)$ 不能延拓成群。这与上一个知识点的结论相符：半直线上的 $-i\frac{\dd}{\dd x}$ 没有自伴扩张。

## 例 2：对角算子与热方程

在 $\ell^2$（下标 $n\ge1$）上令 $Ae_n=-n^2e_n$，$D(A)=\{x:\sum_nn^4|x_n|^2<\infty\}$。验证 Hille–Yosida 条件，写出半群，并用它解

$$u_t=u_{xx}\ (0<x<\pi),\qquad u(0,t)=u(\pi,t)=0,\qquad u(x,0)=\sin x+\tfrac12\sin3x.$$

### 解

**验证条件。** $D(A)$ 包含有限支撑的序列，稠密；$A$ 是乘法算子，闭。对 $\lambda>0$，$(\lambda-A)^{-1}e_n=\frac{1}{\lambda+n^2}e_n$，所以 $(0,\infty)\subset\rho(A)$ 且

$$\|(\lambda-A)^{-1}\|=\sup_{n\ge1}\frac{1}{\lambda+n^2}=\frac{1}{\lambda+1}\le\frac1\lambda.$$

由 Hille–Yosida 定理，$A$ 生成压缩半群。

**半群。** $T(t)e_n=e^{-n^2t}e_n$，$\|T(t)\|=e^{-t}$。可以用指数公式验证：$\left(I-\frac tmA\right)^{-m}e_n=\left(1+\frac{tn^2}{m}\right)^{-m}e_n\to e^{-n^2t}e_n$（$m\to\infty$）。

**解方程。** 把函数按正弦级数 $\sum_nx_n\sin nx$ 展开，$\frac{\dd^2}{\dd x^2}$（带 Dirichlet 边界条件）对应 $A$。初值的系数是 $x_1=1$，$x_3=\frac12$，其余为 $0$，所以

$$u(x,t)=e^{-t}\sin x+\tfrac12e^{-9t}\sin3x.$$

**两个定性结论。** 其一，光滑化：对任意 $x\in\ell^2$ 和 $t>0$，$T(t)x\in D(A^k)$ 对所有 $k$ 成立，因为 $n^{2k}e^{-n^2t}$ 关于 $n$ 有界。其二，不可逆：$T(t)$ 的“逆”要乘以 $e^{n^2t}$，无界。热方程只能向前解。

## 例 3：用 Lumer–Phillips 定理处理带边界的输运方程

在 $H=L^2[0,1]$ 上令 $Au=-u'$，$D(A)=\{u\in H^1[0,1]:u(0)=0\}$。证明 $A$ 生成压缩半群，求出这个半群和 $\sigma(A)$。

### 解

**耗散性。** 对 $u\in D(A)$，

$$\mathrm{Re}\,\langle Au,u\rangle=-\mathrm{Re}\int_0^1u'\bar u\,\dd x=-\frac12\int_0^1\left(|u|^2\right)'\dd x=-\frac12\left(|u(1)|^2-|u(0)|^2\right)=-\frac12|u(1)|^2\le0.$$

**值域条件。** 对 $f\in L^2[0,1]$ 和任意 $\lambda\in\C$，方程 $\lambda u+u'=f$，$u(0)=0$ 有唯一解

$$u(x)=\int_0^xe^{-\lambda(x-s)}f(s)\,\dd s\in D(A).$$

特别地 $\mathrm{Ran}(1-A)=H$。$D(A)\supset C_c^\infty(0,1)$ 稠密。由 Lumer–Phillips 定理，$A$ 生成压缩半群。

**半群。** 方程 $u_t=-u_x$ 把初值向右平移，左端流入的是 $0$：

$$(T(t)f)(x)=\begin{cases}f(x-t),&x\ge t,\\0,&x<t.\end{cases}$$

当 $t\ge1$ 时 $T(t)=0$，这是**幂零半群**。

**谱。** 上面的求解对每个 $\lambda\in\C$ 都有效，且解算子有界，所以 $\rho(A)=\C$，$\sigma(A)=\emptyset$。无界闭算子的谱可以是空集；这与“$T(t)$ 在有限时间内归零，比任何指数都衰减得快，增长界是 $-\infty$”相吻合。

# 易错点

- 用幂级数 $\sum_n\frac{t^nA^n}{n!}$ 定义无界算子的 $e^{tA}$。它只对有界的 $A$ 有意义；一般的半群要通过预解式（Yosida 逼近、指数公式）构造。
- 把强连续当成按范数连续。$\|T(t)-I\|\to0$ 等价于生成元有界；平移半群对任意 $t>0$ 都有 $\|T(t)-I\|=2$。
- 默认半群可以反向。热半群没有逆。$A$ 生成群需要 $A$ 和 $-A$ 都生成半群。
- 只验证耗散性。耗散只保证 $\lambda-A$ 是单射且逆压缩，还必须验证值域条件 $\mathrm{Ran}(\lambda_0-A)=H$；带边界条件 $u(0)=u(1)=0$ 的 $\frac{\dd}{\dd x}$ 耗散，却不生成半群。
- 在一般的 Hille–Yosida 定理中只验证 $\|R(\lambda,A)\|\le\frac{M}{\lambda-\omega}$。$M>1$ 时这不充分，需要所有幂次的估计。

# 题库

## [choice] 难度1
$C_0$ 半群 $\{T(t)\}_{t\ge0}$ 的生成元 $A$ 定义为

- (x) $Ax=\lim_{t\to0^+}\frac{T(t)x-x}{t}$，定义域是使极限存在的 $x$ 全体
- ( ) $Ax=\lim_{t\to\infty}\frac{T(t)x}{t}$
- ( ) $Ax=\lim_{t\to0^+}\left(T(t)x-x\right)$
- ( ) $Ax=\int_0^\infty T(t)x\,\dd t$

### 解析
生成元是半群在 $t=0$ 处的（右）导数。$\lim_{t\to0^+}(T(t)x-x)$ 由强连续性恒为 $0$；$\int_0^\infty T(t)x\,\dd t$（收敛时）给出的是 $-A^{-1}x$，是预解式在 $\lambda=0$ 处的值，不是 $A$。

## [tf] 难度1
每个 $C_0$ 半群都满足指数型估计：存在 $M\ge1$ 和 $\omega\in\R$，使 $\|T(t)\|\le Me^{\omega t}$ 对一切 $t\ge0$ 成立。

= 对

### 解析
由强连续性和一致有界原理，$\|T(t)\|$ 在某个 $[0,\delta]$ 上以 $M$ 为界；把 $t$ 写成 $n\delta+r$，$\|T(t)\|\le M^{n+1}\le Me^{\omega t}$，$\omega=\frac{\ln M}{\delta}$。

## [choice] 难度2
下列哪一个**不是** $C_0$ 半群？

- ( ) $L^2(\R)$ 上的平移 $(T(t)f)(x)=f(x+t)$
- (x) $L^\infty(\R)$ 上的平移 $(T(t)f)(x)=f(x+t)$
- ( ) $\C^n$ 上的 $T(t)=e^{tA}$，$A$ 是任意 $n\times n$ 矩阵
- ( ) $L^2(\R)$ 上的热半群

### 解析
在 $L^\infty(\R)$ 上取 $f=\chi_{[0,1]}$，对任意 $0<t<1$ 有 $\|T(t)f-f\|_\infty=1$，不满足强连续性。其余三个都是标准的 $C_0$ 半群；$L^p$ 上的平移强连续需要 $p<\infty$（连续紧支函数稠密）。

## [tf] 难度2
若 $A$ 生成一个 $C_0$ 半群，则 $-A$ 也生成一个 $C_0$ 半群。

= 错

### 解析
$\ell^2$ 上 $Ae_n=-n^2e_n$ 生成热半群，而 $-A$ 的谱 $\{n^2\}$ 向右无界，不含于任何左半平面，由定理 2 它不可能是生成元。$A$ 与 $-A$ 同时是生成元等价于半群能延拓成群。

## [fill] 难度2
在 $\ell^2$（下标 $n\ge1$）上，$Ae_n=-n^2e_n$。则 $\|(3-A)^{-1}\|=$ ____

= 1/4

### 解析
$(3-A)^{-1}e_n=\frac{1}{3+n^2}e_n$，对角算子的范数是对角元模的上确界，在 $n=1$ 处取到 $\frac14$。Hille–Yosida 定理给出的上界是 $\frac13$，实际值更小，因为谱离 $0$ 还有距离 $1$。

## [choice] 难度2
设 $A=\begin{pmatrix}-1&5\\0&-2\end{pmatrix}$，$T(t)=e^{tA}$。半群的增长界 $\omega_0=\lim_{t\to\infty}\frac{\ln\|T(t)\|}{t}$ 等于

- (x) $-1$
- ( ) $-2$
- ( ) $5$
- ( ) $0$

### 解析
有限维时增长界等于特征值实部的最大值。$A$ 是上三角阵，特征值为 $-1$ 和 $-2$，所以 $\omega_0=-1$。非对角元 $5$ 只影响常数 $M$（以及短时间内的范数），不影响指数增长率。

## [fill] 难度3
设 $A$ 生成 $C_0$ 半群 $T(t)$，向量 $x_0\ne0$ 满足 $T(t)x_0=e^{-2t}x_0$（$t\ge0$）。则 $R(1,A)x_0=c\,x_0$，其中 $c=$ ____

= 1/3

### 解析
用 Laplace 变换公式：$R(1,A)x_0=\int_0^\infty e^{-t}T(t)x_0\,\dd t=\int_0^\infty e^{-3t}\,\dd t\cdot x_0=\frac13x_0$。也可以先求导得 $Ax_0=-2x_0$，于是 $(1-A)x_0=3x_0$。

## [multi] 难度3
设 $A$ 是 Banach 空间 $X$ 上某个 $C_0$ 半群 $T(t)$ 的生成元。下列结论中总成立的有

- (x) $D(A)$ 在 $X$ 中稠密
- (x) $A$ 是闭算子
- ( ) $D(A)=X$
- (x) 若 $x\in D(A)$，则 $T(t)x\in D(A)$ 且 $AT(t)x=T(t)Ax$
- ( ) 每个 $T(t)$ 都可逆

### 解析
稠定、闭、与半群交换都是定理 1 的内容。$D(A)=X$ 时由闭图像定理 $A$ 有界，只对按范数连续的半群成立。$T(t)$ 不必可逆：幂零的平移半群在 $t\ge1$ 时就是 $0$。

## [choice] 难度4
在 $L^2[0,1]$ 上考虑 $Au=u'$，定义域取下列四种之一。哪一种使 $A$ 生成压缩 $C_0$ 半群？

- (x) $\{u\in H^1[0,1]:u(1)=0\}$
- ( ) $\{u\in H^1[0,1]:u(0)=0\}$
- ( ) $H^1[0,1]$（不加边界条件）
- ( ) $\{u\in H^1[0,1]:u(0)=u(1)=0\}$

### 解析
$\mathrm{Re}\,\langle u',u\rangle=\frac12\left(|u(1)|^2-|u(0)|^2\right)$。条件 $u(1)=0$ 使它等于 $-\frac12|u(0)|^2\le0$，并且 $\lambda u-u'=f$，$u(1)=0$ 对每个 $f$ 有解 $u(x)=\int_x^1e^{\lambda(x-s)}f(s)\,\dd s$，由 Lumer–Phillips 定理生成压缩半群（向左平移，右端补零）。条件 $u(0)=0$ 时上式为 $\frac12|u(1)|^2\ge0$，不耗散。不加边界条件时每个 $\lambda\in\C$ 都是特征值（$e^{\lambda x}$），谱是整个 $\C$。两端都为零时算子耗散，但 $\lambda u-u'=f$ 加两个边界条件一般无解，值域条件不成立。

## [open] 难度4
设 $A$ 是 $C_0$ 半群 $T(t)$ 的生成元，$\|T(t)\|\le Me^{\omega t}$，$\mathrm{Re}\,\lambda>\omega$。令 $R_\lambda x=\int_0^\infty e^{-\lambda t}T(t)x\,\dd t$。证明：

(1) $\|R_\lambda\|\le\frac{M}{\mathrm{Re}\,\lambda-\omega}$；

(2) 对任意 $x\in X$，$R_\lambda x\in D(A)$ 且 $(\lambda-A)R_\lambda x=x$。

### 解析
**(1)** 被积函数的范数不超过 $Me^{-(\mathrm{Re}\,\lambda-\omega)t}\|x\|$，积分绝对收敛，且

$$\|R_\lambda x\|\le M\|x\|\int_0^\infty e^{-(\mathrm{Re}\,\lambda-\omega)t}\,\dd t=\frac{M\|x\|}{\mathrm{Re}\,\lambda-\omega}.$$

**(2)** 对 $h>0$，利用 $T(h)T(t)=T(t+h)$ 并换元 $s=t+h$：

$$T(h)R_\lambda x=\int_0^\infty e^{-\lambda t}T(t+h)x\,\dd t=e^{\lambda h}\int_h^\infty e^{-\lambda s}T(s)x\,\dd s.$$

于是

$$\frac{T(h)-I}{h}R_\lambda x=\frac{e^{\lambda h}-1}{h}\int_h^\infty e^{-\lambda s}T(s)x\,\dd s-\frac1h\int_0^he^{-\lambda s}T(s)x\,\dd s.$$

令 $h\to0^+$：第一项趋于 $\lambda R_\lambda x$；第二项是连续函数 $s\mapsto e^{-\lambda s}T(s)x$ 在 $[0,h]$ 上的平均，趋于它在 $0$ 处的值 $x$。所以极限存在，$R_\lambda x\in D(A)$，且 $AR_\lambda x=\lambda R_\lambda x-x$，即 $(\lambda-A)R_\lambda x=x$。

（再由 $A$ 闭且与 $T(t)$ 交换，可得 $R_\lambda(\lambda-A)x=x$ 对 $x\in D(A)$ 成立，从而 $R_\lambda=(\lambda-A)^{-1}$。）

## [open] 难度5
设 $A$ 是 Hilbert 空间 $H$ 上的耗散算子，即 $\mathrm{Re}\,\langle Ax,x\rangle\le0$（$x\in D(A)$），并且 $\mathrm{Ran}(1-A)=H$。证明：

(1) 对 $\lambda>0$ 和 $x\in D(A)$，$\|(\lambda-A)x\|\ge\lambda\|x\|$；

(2) $A$ 是闭算子；

(3) 对一切 $\lambda>0$，$\mathrm{Ran}(\lambda-A)=H$。

### 解析
**(1)** 由 Cauchy–Schwarz 不等式和耗散性，

$$\|(\lambda-A)x\|\,\|x\|\ge\mathrm{Re}\,\langle(\lambda-A)x,x\rangle=\lambda\|x\|^2-\mathrm{Re}\,\langle Ax,x\rangle\ge\lambda\|x\|^2.$$

**(2)** 由 (1)，$1-A$ 是单射；又它是满射，所以 $R=(1-A)^{-1}$ 定义在整个 $H$ 上，且 $\|R\|\le1$。有界算子的图是闭的，$1-A$ 的图是 $R$ 的图交换两个坐标的结果，也是闭的。所以 $1-A$ 闭，$A$ 闭。

**(3)** 设 $\lambda_0>0$ 满足 $\mathrm{Ran}(\lambda_0-A)=H$（已知 $\lambda_0=1$ 可以）。由 (1)，$R_0=(\lambda_0-A)^{-1}$ 是有界算子，$\|R_0\|\le\frac{1}{\lambda_0}$。对 $|\lambda-\lambda_0|<\lambda_0$，

$$\lambda-A=(\lambda_0-A)+(\lambda-\lambda_0)=\left(I+(\lambda-\lambda_0)R_0\right)(\lambda_0-A),$$

其中 $\|(\lambda-\lambda_0)R_0\|<1$，由 Neumann 级数 $I+(\lambda-\lambda_0)R_0$ 可逆，所以 $\lambda-A$ 是到 $H$ 上的满射。于是值域条件从 $\lambda_0$ 传到区间 $(0,2\lambda_0)$ 中的每个 $\lambda$。

从 $\lambda_0=1$ 出发得到 $(0,2)$；取其中的 $\lambda_0=\frac32$ 得到 $(0,3)$；如此反复，每次把区间右端点扩大到原来的 $\frac32$ 倍，覆盖整个 $(0,\infty)$。

这正是 Lumer–Phillips 定理证明的主要步骤：(1)–(3) 合起来说明 $A$ 满足 Hille–Yosida 条件中关于闭性和预解式的部分。
