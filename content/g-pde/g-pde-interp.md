---
id: g-pde-interp
summary: 用 Riesz–Thorin 与 Marcinkiewicz 插值由端点估计推出 $L^p$ 有界性，并掌握极大函数。
---

# 直觉

调和分析里的算子（Fourier 变换、卷积、奇异积分、极大算子）很少能对所有 $p$ 直接算出 $L^p$ 范数。通常只有两个“端点”好算：$L^2$ 上有 Plancherel 定理，$L^1$ 或 $L^\infty$ 上有绝对值不等式。插值定理说的是：**两个端点的估计自动给出中间所有指标的估计**。例如 $\|\hat f\|_\infty\le\|f\|_1$ 与 $\|\hat f\|_2=\|f\|_2$ 都是一行的事，插值立刻得到 Hausdorff–Young 不等式。

可惜许多重要算子在端点 $L^1$ 上并不有界。最典型的是 Hardy–Littlewood 极大函数 $Mf$：它取 $|f|$ 在以 $x$ 为中心的所有球上的平均值的上确界，是“平均”这一操作的最坏情形控制。对任何非零的 $f\in L^1$，$Mf$ 在无穷远处像 $|x|^{-n}$ 一样衰减，恰好不可积。但 $Mf$ 满足一个弱一点的估计：水平集 $\{Mf>\lambda\}$ 的测度不超过 $C\|f\|_1/\lambda$。这就是**弱 $(1,1)$ 型**，它正是 Chebyshev 不等式对 $L^1$ 函数给出的结论，所以是“假装 $Mf\in L^1$ 时能得到的最好的东西”。

Marcinkiewicz 插值定理说明弱型端点已经够用：弱 $(1,1)$ 加上平凡的 $L^\infty$ 有界性，就推出 $1<p\le\infty$ 时的 $L^p$ 有界性，而且对次线性算子也成立。“$L^2$ 有界 + 弱 $(1,1)$ + 插值 + 对偶”是整个 Calderón–Zygmund 理论的标准流程。

# 讲解

## Riesz–Thorin 插值定理（复方法）

> **定理** 设 $1\le p_0,p_1,q_0,q_1\le\infty$，$T$ 是定义在简单函数上的线性算子（复值函数空间），满足
> $$\|Tf\|_{q_0}\le M_0\|f\|_{p_0},\qquad\|Tf\|_{q_1}\le M_1\|f\|_{p_1}.$$
> 则对 $0<\theta<1$ 及
> $$\frac1p=\frac{1-\theta}{p_0}+\frac{\theta}{p_1},\qquad\frac1q=\frac{1-\theta}{q_0}+\frac{\theta}{q_1}$$
> 有 $\|Tf\|_q\le M_0^{1-\theta}M_1^{\theta}\|f\|_p$。

几何上，在以 $(\frac1p,\frac1q)$ 为坐标的单位正方形里，使 $T$ 为 $L^p\to L^q$ 有界的点构成凸集，并且 $\ln\|T\|_{p\to q}$ 是凸函数。

**证明梗概** 由对偶，$\|Tf\|_q=\sup\{|\int(Tf)g|:\|g\|_{q'}=1\}$。对简单函数 $f=\sum a_k\mathbf 1_{A_k}$、$g=\sum b_j\mathbf 1_{B_j}$，把指数解析地形变：令 $f_z=|f|^{p(\frac{1-z}{p_0}+\frac{z}{p_1})}\frac{f}{|f|}$，$g_z$ 类似，则 $F(z)=\int(Tf_z)g_z$ 是带形 $0\le\operatorname{Re}z\le1$ 上有界的整函数，$F(\theta)=\int(Tf)g$。在 $\operatorname{Re}z=0$ 上用第一个估计得 $|F|\le M_0$，在 $\operatorname{Re}z=1$ 上得 $|F|\le M_1$。Hadamard 三线引理给出 $|F(\theta)|\le M_0^{1-\theta}M_1^\theta$。

两个经典推论：

- **Hausdorff–Young**：$\mathcal F$ 是 $L^1\to L^\infty$ 与 $L^2\to L^2$ 有界的，范数都不超过 $1$，故 $\|\hat f\|_{p'}\le\|f\|_p$，$1\le p\le2$，$\frac1p+\frac1{p'}=1$。
- **Young 卷积不等式**：$\|f*g\|_r\le\|f\|_p\|g\|_q$，其中 $1\le p,q,r\le\infty$，$1+\frac1r=\frac1p+\frac1q$。

## 分布函数与弱 $L^p$

对可测函数 $f$，分布函数 $d_f(\lambda)=|\{x:|f(x)|>\lambda\}|$。由 Fubini 定理（“分层蛋糕”公式），对 $0<p<\infty$

$$\|f\|_p^p=p\int_0^\infty\lambda^{p-1}d_f(\lambda)\dd\lambda.$$

Chebyshev 不等式 $d_f(\lambda)\le\lambda^{-p}\|f\|_p^p$ 启发了弱 $L^p$ 空间

$$L^{p,\infty}=\Big\{f:\ \|f\|_{p,\infty}=\sup_{\lambda>0}\lambda\,d_f(\lambda)^{1/p}<\infty\Big\}.$$

$L^p\subsetneq L^{p,\infty}$：$|x|^{-n/p}$ 的分布函数恰为 $v_n\lambda^{-p}$（$v_n$ 是单位球体积），它属于 $L^{p,\infty}(\R^n)$ 却不属于 $L^p$。$\|\cdot\|_{p,\infty}$ 只是拟范数。

称算子 $T$ 是**强 $(p,q)$ 型**的，若 $\|Tf\|_q\le C\|f\|_p$；是**弱 $(p,q)$ 型**的（$q<\infty$），若 $\|Tf\|_{q,\infty}\le C\|f\|_p$，即 $|\{|Tf|>\lambda\}|\le(C\|f\|_p/\lambda)^q$。约定弱 $(p,\infty)$ 型就是强 $(p,\infty)$ 型。$T$ 称为**次线性**的，若 $|T(f+g)|\le|Tf|+|Tg|$，$|T(cf)|=|c||Tf|$。

## Marcinkiewicz 插值定理（实方法）

> **定理** 设 $1\le p_0<p_1\le\infty$，$T$ 是定义在 $L^{p_0}+L^{p_1}$ 上的次线性算子，同时是弱 $(p_0,p_0)$ 型（常数 $A_0$）与弱 $(p_1,p_1)$ 型（常数 $A_1$）。则对每个 $p_0<p<p_1$，$T$ 是强 $(p,p)$ 型的：
> $$\|Tf\|_p\le2\Big(\frac{p}{p-p_0}+\frac{p}{p_1-p}\Big)^{1/p}A_0^{1-\theta}A_1^{\theta}\|f\|_p,\qquad\frac1p=\frac{1-\theta}{p_0}+\frac{\theta}{p_1}$$
> （$p_1=\infty$ 时第二项理解为 $0$）。

**证明想法** 对每个高度 $\lambda$，把 $f$ 在高度 $c\lambda$ 处截断：$f=f\mathbf 1_{\{|f|>c\lambda\}}+f\mathbf 1_{\{|f|\le c\lambda\}}$。大的部分属于 $L^{p_0}$，小的部分属于 $L^{p_1}$，分别用两个弱型估计控制 $d_{Tf}(\lambda)$，再代入分层蛋糕公式，交换积分次序即可。例 2 完整写出 $p_0=1$、$p_1=\infty$ 的情形。

与 Riesz–Thorin 相比：假设更弱（只要弱型，允许次线性），结论只在开区间 $(p_0,p_1)$ 内成立；常数在 $p\to p_0$ 或 $p\to p_1$（$p_1<\infty$）时爆破，在只假设弱型的前提下这是本质的。端点处一般**得不到**强型。

## Hardy–Littlewood 极大函数

对 $f\in L^1_{\mathrm{loc}}(\R^n)$，

$$Mf(x)=\sup_{r>0}\frac{1}{|B(x,r)|}\int_{B(x,r)}|f(y)|\dd y.$$

$M$ 是次线性的，$Mf$ 下半连续（因而可测）。

> **定理（Hardy–Littlewood 极大定理）**
> 1. $M$ 是弱 $(1,1)$ 型的：$|\{Mf>\lambda\}|\le\dfrac{3^n}{\lambda}\|f\|_1$；
> 2. 对 $1<p\le\infty$，$\|Mf\|_p\le C_{n,p}\|f\|_p$；
> 3. $M$ 在 $L^1$ 上无界：若 $f\in L^1$ 不恒为零，则 $Mf\notin L^1$。

第 1 条的核心是 **Vitali 覆盖引理**：从有限个球 $B_1,\dots,B_N$ 中可选出两两不交的子族 $B_{j_1},\dots,B_{j_k}$，使 $|\bigcup_iB_i|\le3^n\sum_l|B_{j_l}|$（每次挑剩下的球里半径最大的，丢掉与它相交的球；被丢掉的球都含于它的 3 倍放大）。第 2 条由第 1 条、平凡的 $\|Mf\|_\infty\le\|f\|_\infty$ 与 Marcinkiewicz 定理推出。

极大函数的两个基本用途：

- **Lebesgue 微分定理**：对 $f\in L^1_{\mathrm{loc}}$，几乎处处有 $\lim_{r\to0}\frac{1}{|B(x,r)|}\int_{B(x,r)}f=f(x)$。证明模式是“稠密子类（连续函数）上显然成立 + 弱型极大估计 ⇒ 对全体成立”。特别地 $|f|\le Mf$ 几乎处处成立。
- **控制恒等逼近**：若 $\phi$ 是径向、关于 $|x|$ 递减的可积函数，$\phi_t=t^{-n}\phi(\cdot/t)$，则 $\sup_{t>0}|f*\phi_t(x)|\le\|\phi\|_1Mf(x)$。于是热核、Poisson 核给出的解都几乎处处收敛到边值。

# 例题

## 例 1：区间特征函数的极大函数

在 $\R$ 上设 $f=\mathbf 1_{[0,1]}$。求 $Mf$，并验证弱 $(1,1)$ 估计与 $Mf\notin L^1$。

### 解

$Mf(x)=\sup_{r>0}\frac{1}{2r}|[x-r,x+r]\cap[0,1]|$。

**$0<x<1$：** 取 $r$ 很小，平均值为 $1$；平均值永远不超过 $1$，故 $Mf(x)=1$。

**$x\ge1$：** $r\le x-1$ 时区间与 $[0,1]$ 至多交于一点，平均值为 $0$；$x-1<r\le x$ 时交集长 $1-x+r$，平均值 $\frac{1-x+r}{2r}=\frac12-\frac{x-1}{2r}$ 关于 $r$ 递增；$r\ge x$ 时交集长恒为 $1$，平均值 $\frac{1}{2r}$ 递减。所以最大值在 $r=x$ 处取到，$Mf(x)=\frac{1}{2x}$。

**$x\le0$：** 由关于 $x=\frac12$ 的对称性，$Mf(x)=\frac{1}{2(1-x)}$。

于是 $Mf(x)\sim\frac{1}{2|x|}$（$|x|\to\infty$），不可积。对 $0<\lambda<\frac12$，

$$\{Mf>\lambda\}=\Big(1-\frac{1}{2\lambda},\ \frac{1}{2\lambda}\Big),\qquad|\{Mf>\lambda\}|=\frac1\lambda-1\le\frac{3}{\lambda}\|f\|_1.$$

水平集的测度确实像 $\frac1\lambda$ 一样增长：弱 $(1,1)$ 估计关于 $\lambda$ 的阶是最佳的。

## 例 2：Marcinkiewicz 定理的端点情形

设次线性算子 $T$ 满足 $\|Tf\|_\infty\le A_\infty\|f\|_\infty$ 与 $|\{|Tf|>\lambda\}|\le\frac{A_1}{\lambda}\|f\|_1$。证明对 $1<p<\infty$，

$$\|Tf\|_p\le2\Big(\frac{p}{p-1}\Big)^{1/p}A_1^{1/p}A_\infty^{1-1/p}\|f\|_p.$$

### 解

**第一步：依赖于高度的分解。** 固定 $\lambda>0$，令 $f_1=f\mathbf 1_{\{|f|>\lambda/(2A_\infty)\}}$，$f_2=f-f_1$。则 $\|f_2\|_\infty\le\frac{\lambda}{2A_\infty}$，故 $|Tf_2|\le\frac\lambda2$ 几乎处处。由次线性，$|Tf|\le|Tf_1|+|Tf_2|$，所以

$$\{|Tf|>\lambda\}\subset\{|Tf_1|>\lambda/2\}.$$

**第二步：对 $f_1$ 用弱 $(1,1)$ 估计。**

$$d_{Tf}(\lambda)\le\frac{2A_1}{\lambda}\int_{\{|f|>\lambda/(2A_\infty)\}}|f(x)|\dd x.$$

**第三步：代入分层蛋糕公式并交换积分次序。** 条件 $|f(x)|>\frac{\lambda}{2A_\infty}$ 等价于 $\lambda<2A_\infty|f(x)|$，于是

$$\|Tf\|_p^p=p\int_0^\infty\lambda^{p-1}d_{Tf}(\lambda)\dd\lambda\le2A_1p\int|f(x)|\int_0^{2A_\infty|f(x)|}\lambda^{p-2}\dd\lambda\,\dd x=\frac{2A_1p}{p-1}(2A_\infty)^{p-1}\int|f|^p.$$

这里用到 $p>1$，否则 $\lambda^{p-2}$ 在 $0$ 附近不可积。开 $p$ 次方，$\big(2\cdot2^{p-1}\big)^{1/p}=2$，即得所证。常数在 $p\to1^+$ 时像 $\frac{1}{p-1}$ 一样爆破。

# 易错点

- 把弱型估计当成强型。$M$ 是弱 $(1,1)$ 型的，但不是 $L^1$ 有界的：非零的 $f\in L^1$ 的极大函数永远不可积。
- 以为 Marcinkiewicz 定理也给出端点 $p_0$、$p_1$ 处的强型估计。它只在开区间内有效，而且常数在端点爆破。
- 对次线性算子（如 $M$）使用 Riesz–Thorin 定理。Riesz–Thorin 的证明依赖于线性与复解析性；次线性算子应当用 Marcinkiewicz 定理。
- 插值时对 $p$ 而不是 $\frac1p$ 取凸组合。正确的关系是 $\frac1p=\frac{1-\theta}{p_0}+\frac{\theta}{p_1}$：$L^1$ 与 $L^\infty$ 的“中点”是 $L^2$，$L^1$ 与 $L^2$ 的“中点”是 $L^{4/3}$ 而不是 $L^{3/2}$。
- 把 $\|\cdot\|_{p,\infty}$ 当范数使用。它不满足三角不等式（只满足带常数的拟三角不等式）。

# 题库

## [fill] 难度2
设线性算子 $T$ 同时是 $L^1\to L^\infty$ 与 $L^2\to L^2$ 有界的。由 Riesz–Thorin 定理，$T$ 是 $L^{4/3}\to L^q$ 有界的，其中 $q=$ ____

= 4

### 解析
$\frac1p=(1-\theta)\cdot1+\theta\cdot\frac12=\frac34$ 给出 $\theta=\frac12$；于是 $\frac1q=(1-\theta)\cdot0+\theta\cdot\frac12=\frac14$，$q=4$。也可以直接看出：两个端点都满足 $q=p'$，中间的点也满足，$(4/3)'=4$。

## [tf] 难度2
Hardy–Littlewood 极大算子 $M$ 在 $L^1(\R^n)$ 上有界，即存在常数 $C$ 使 $\|Mf\|_1\le C\|f\|_1$。

= 错

### 解析
$M$ 只是弱 $(1,1)$ 型的。若 $f\in L^1$ 不恒为零，取 $R$ 使 $\delta=\int_{B(0,R)}|f|>0$，则对 $|x|\ge R$ 有 $B(x,2|x|)\supset B(0,R)$，故 $Mf(x)\ge\frac{\delta}{v_n(2|x|)^n}$，在无穷远处不可积。

## [choice] 难度3
下列函数中，属于弱 $L^2$ 空间 $L^{2,\infty}(\R^3)$ 但不属于 $L^2(\R^3)$ 的是

- (x) $|x|^{-3/2}$
- ( ) $|x|^{-1}$
- ( ) $|x|^{-3}$
- ( ) $(1+|x|)^{-2}$

### 解析
$|x|^{-n/p}$ 的分布函数是 $v_n\lambda^{-p}$，所以它恰好属于 $L^{p,\infty}(\R^n)$ 而不属于 $L^p$。$n=3$、$p=2$ 给出 $|x|^{-3/2}$。$|x|^{-1}$ 属于 $L^{3,\infty}$，其分布函数 $v_3\lambda^{-3}$ 乘以 $\lambda^2$ 后在 $\lambda\to0$ 时无界；$|x|^{-3}$ 属于 $L^{1,\infty}$，同理在 $\lambda\to\infty$ 时无界；$(1+|x|)^{-2}$ 本身就属于 $L^2(\R^3)$（$\int_0^\infty\frac{r^2}{(1+r)^4}\dd r<\infty$）。

## [multi] 难度3
关于 $\R^n$ 上的 Hardy–Littlewood 极大函数，下列说法正确的有

- (x) $|\{x:Mf(x)>\lambda\}|\le\dfrac{C_n}{\lambda}\|f\|_1$ 对一切 $f\in L^1$、$\lambda>0$ 成立
- (x) 对 $1<p\le\infty$ 有 $\|Mf\|_p\le C_{n,p}\|f\|_p$
- ( ) 若 $f\in L^1$ 且 $f\ne0$，则 $Mf\in L^1$
- (x) 对 $f\in L^1_{\mathrm{loc}}$，$|f(x)|\le Mf(x)$ 几乎处处成立

### 解析
弱 $(1,1)$ 估计与 $1<p\le\infty$ 时的强 $(p,p)$ 估计就是极大定理。“$f\in L^1$ 且 $f\ne0$ 则 $Mf\in L^1$”恰好说反了：非零可积函数的极大函数在无穷远处不小于 $c|x|^{-n}$，必不可积。$|f|\le Mf$ 几乎处处成立来自 Lebesgue 微分定理：在 $|f|$ 的 Lebesgue 点处，小球上的平均值趋于 $|f(x)|$，而 $Mf(x)$ 是这些平均值的上确界。

## [choice] 难度3
设 $f,g\in L^{3/2}(\R^n)$。Young 卷积不等式保证 $f*g\in L^r(\R^n)$，其中 $r$ 等于

- ( ) $\frac32$
- (x) $3$
- ( ) $\frac34$
- ( ) $6$

### 解析
$1+\frac1r=\frac1p+\frac1q=\frac23+\frac23=\frac43$，故 $\frac1r=\frac13$，$r=3$。写成 $\frac1r=\frac1p+\frac1q$（那是 Hölder 不等式的指标关系）会得到 $\frac34$；Young 不等式中卷积**提高**可积性指标。

## [tf] 难度4
设线性算子 $T$ 同时是弱 $(1,1)$ 型与弱 $(2,2)$ 型的，则 $T$ 一定在 $L^2$ 上有界。

= 错

### 解析
Marcinkiewicz 定理只给出 $1<p<2$ 时的强型，端点 $p=2$ 不在结论里，而且确实可以失败。在 $\R^n$ 上取 $g(x)=|x|^{-n/2}\mathbf 1_{\{|x|<1\}}$，$h=\mathbf 1_{\{|x|<1\}}$，令 $Tf=g\cdot\int fh$。因为 $h\in L^2\cap L^\infty$，$|\int fh|$ 被 $\|f\|_1$ 与 $C\|f\|_2$ 控制；$g$ 的分布函数是 $v_n\min(1,\lambda^{-2})$，故 $g\in L^{1,\infty}\cap L^{2,\infty}$。于是 $T$ 是弱 $(1,1)$ 与弱 $(2,2)$ 型的。但 $g\notin L^2$，只要 $\int fh\ne0$ 就有 $Tf\notin L^2$。

## [open] 难度4
承认 Vitali 覆盖引理（从有限个球中可选出两两不交的子族，其体积之和不小于全体之并的体积的 $3^{-n}$ 倍）。证明：对 $f\in L^1(\R^n)$ 与 $\lambda>0$，$|\{Mf>\lambda\}|\le\dfrac{3^n}{\lambda}\|f\|_1$。

### 解析
记 $E_\lambda=\{Mf>\lambda\}$。由 Lebesgue 测度的内正则性，只需对任意紧集 $K\subset E_\lambda$ 证明 $|K|\le\frac{3^n}{\lambda}\|f\|_1$。

对每个 $x\in K$，由 $Mf(x)>\lambda$ 存在以 $x$ 为中心的开球 $B_x$ 使

$$\int_{B_x}|f|>\lambda|B_x|.$$

$\{B_x\}_{x\in K}$ 是 $K$ 的开覆盖，取有限子覆盖 $B_1,\dots,B_N$。由 Vitali 引理选出两两不交的 $B_{j_1},\dots,B_{j_k}$ 使 $|\bigcup_iB_i|\le3^n\sum_l|B_{j_l}|$。于是

$$|K|\le\Big|\bigcup_iB_i\Big|\le3^n\sum_l|B_{j_l}|<\frac{3^n}{\lambda}\sum_l\int_{B_{j_l}}|f|\le\frac{3^n}{\lambda}\|f\|_1,$$

最后一步用到这些球两两不交。对 $K$ 取上确界即得结论。注意证明的关键是“不交”：直接对有限子覆盖求和会把 $|f|$ 的积分重复计算任意多次。

## [open] 难度4
用 Riesz–Thorin 定理证明 Young 卷积不等式：若 $1\le p,q,r\le\infty$ 且 $1+\frac1r=\frac1p+\frac1q$，则 $\|f*g\|_r\le\|f\|_p\|g\|_q$。

### 解析
固定 $g\in L^q$，考虑线性算子 $Tf=f*g$。有两个端点估计：

- $L^1\to L^q$：由 Minkowski 积分不等式，$\|f*g\|_q\le\int|f(y)|\|g(\cdot-y)\|_q\dd y=\|f\|_1\|g\|_q$；
- $L^{q'}\to L^\infty$：由 Hölder 不等式，$|f*g(x)|\le\|f\|_{q'}\|g\|_q$。

两个端点的算子范数都不超过 $\|g\|_q$。对 $0\le\theta\le1$ 作插值：

$$\frac1p=(1-\theta)+\frac{\theta}{q'}=1-\frac\theta q,\qquad\frac1r=\frac{1-\theta}{q}+0=\frac1q-\frac\theta q.$$

消去 $\theta$：$\frac1p+\frac1q=1+\frac1q-\frac\theta q=1+\frac1r$，正是题设的指标关系；并且当 $\theta$ 跑遍 $[0,1]$ 时，$p$ 跑遍 $[1,q']$，这正是使 $r\in[q,\infty]$ 有意义的全部范围。Riesz–Thorin 定理给出 $\|T\|_{p\to r}\le\|g\|_q^{1-\theta}\|g\|_q^{\theta}=\|g\|_q$，即 $\|f*g\|_r\le\|f\|_p\|g\|_q$。
