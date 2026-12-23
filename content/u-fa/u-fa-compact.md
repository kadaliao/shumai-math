---
id: u-fa-compact
summary: 紧算子把有界集映成相对紧集，是“几乎有限维”的算子；对 $I-K$ 成立 Fredholm 择一，可用来解积分方程。
---

# 直觉

线性代数里，$n$ 个未知数 $n$ 个方程的方程组 $Ax=b$ 有一条漂亮的性质：要么对每个 $b$ 都恰有一个解，要么齐次方程 $Ax=0$ 有非零解。“解唯一”和“解存在”是绑在一起的。

到了无穷维，这条性质一般不成立。$\ell^2$ 上的右移算子 $S(x_1,x_2,\dots)=(0,x_1,x_2,\dots)$ 是单射，方程 $Sx=y$ 的解至多一个，可是只要 $y_1\ne0$ 就无解。

然而 1900 年前后 Fredholm 发现，积分方程

$$x(t)-\int_a^bk(t,s)\,x(s)\,\dd s=y(t)$$

的行为和有限的线性方程组一模一样：要么对每个 $y$ 唯一可解，要么齐次方程有非零解。原因在于积分算子 $K:x\mapsto\int k(\cdot,s)x(s)\,\dd s$ 虽然作用在无穷维空间上，却“几乎是有限维的”。可以拿 $\ell^2$ 上的对角算子 $x\mapsto\bigl(x_1,\frac{x_2}2,\frac{x_3}3,\dots\bigr)$ 来想象：它把单位球压成一个各方向半轴长为 $1,\frac12,\frac13,\dots$ 的“椭球”，越靠后的方向越扁，只有有限个方向上还留有看得见的厚度。这种把有界集压成（相对）紧集的算子叫**紧算子**。对“恒等算子减去紧算子”，有限维线性代数的结论几乎原封不动地成立。

# 讲解

## 定义与例子

设 $X,Y$ 是 Banach 空间。

**定义** 线性算子 $T:X\to Y$ 称为**紧算子**，如果它把 $X$ 中的有界集映成 $Y$ 中的相对紧集（闭包是紧集的集合）。等价地：对 $X$ 中任意有界点列 $(x_n)$，$(Tx_n)$ 都有收敛的子列。全体紧算子记作 $\mathcal K(X,Y)$，$X=Y$ 时记作 $\mathcal K(X)$。

相对紧集是有界的，所以紧算子一定有界。在完备空间里，“相对紧”等价于“全有界”：对任意 $\varepsilon>0$，可以用有限个半径为 $\varepsilon$ 的球盖住。

| 算子 | 是否紧 | 理由 |
| --- | --- | --- |
| 有限秩的有界算子（值域有限维） | 是 | 有界集的像是有限维空间中的有界集 |
| 无穷维空间上的恒等算子 | 否 | 单位球不紧（Riesz 定理） |
| $\ell^2$ 上的移位算子 | 否 | $Se_n=e_{n+1}$ 两两相距 $\sqrt2$ |
| $\ell^2$ 上的对角算子 $x\mapsto(\lambda_nx_n)$ | 当且仅当 $\lambda_n\to0$ | 见例 1 |
| $L^2[a,b]$ 上的积分算子，核 $k\in L^2([a,b]^2)$ | 是 | 可用有限秩算子逼近 |

最后一行是这个理论最重要的例子。对 $k\in L^2([a,b]^2)$ 令

$$(Kx)(t)=\int_a^bk(t,s)\,x(s)\,\dd s.$$

由 Cauchy–Schwarz 不等式，$|(Kx)(t)|^2\le\int_a^b|k(t,s)|^2\dd s\cdot\|x\|_2^2$，再对 $t$ 积分得 $\|Kx\|_2\le\|k\|_{L^2}\|x\|_2$，所以 $K$ 有界且 $\|K\|\le\|k\|_{L^2}$。这类算子称为 Hilbert–Schmidt 积分算子。它的伴随也是积分算子，核为 $k^*(t,s)=\overline{k(s,t)}$：把两个变量对调再取共轭，与矩阵的共轭转置完全类似。

## 基本性质

> **定理 1** 设 $X,Y,Z$ 是 Banach 空间。
>
> (a) $\mathcal K(X,Y)$ 是 $\mathcal B(X,Y)$ 的**闭**子空间：紧算子的和与数乘仍是紧算子；若 $T_n$ 都是紧算子且 $\|T_n-T\|\to0$，则 $T$ 是紧算子。
>
> (b) 紧算子与有界算子的乘积（不论左乘还是右乘）是紧算子。
>
> (c) 若 $X$ 是无穷维的，则 $X$ 上的紧算子没有有界的逆。
>
> (d) 若 $X,Y$ 是 Hilbert 空间，则 $T$ 是紧算子当且仅当 $T^*$ 是紧算子，也当且仅当 $T$ 是一列有限秩算子按算子范数的极限。

**(a) 的证明** 只证关于极限的部分。记 $B$ 为 $X$ 的闭单位球，要证 $T(B)$ 全有界。任给 $\varepsilon>0$，取 $n$ 使 $\|T-T_n\|<\frac\varepsilon3$。$T_n(B)$ 全有界，故存在 $x_1,\dots,x_m\in B$，使每个 $T_nx$（$x\in B$）都与某个 $T_nx_i$ 相距小于 $\frac\varepsilon3$。于是

$$\|Tx-Tx_i\|\le\|Tx-T_nx\|+\|T_nx-T_nx_i\|+\|T_nx_i-Tx_i\|<\frac\varepsilon3+\frac\varepsilon3+\frac\varepsilon3=\varepsilon,$$

即有限个点 $Tx_1,\dots,Tx_m$ 的 $\varepsilon$ 球盖住了 $T(B)$。

**(b)、(c) 的证明** (b)：设 $T$ 紧，$A,B$ 有界。对有界点列 $(x_n)$，$(Bx_n)$ 有界，故 $(TBx_n)$ 有收敛子列，再作用连续的 $A$ 仍然收敛。(c)：若 $T^{-1}$ 有界，则 $I=T^{-1}T$ 是紧算子，与 Riesz 定理矛盾。

性质 (a) 给出了证明紧性最实用的办法：**用有限秩算子按范数去逼近**。对积分算子，把核 $k$ 在 $L^2([a,b]^2)$ 中用有限和 $k_N(t,s)=\sum_{i\le N}a_i(t)b_i(s)$ 逼近，相应的算子 $K_N$ 是有限秩的，且 $\|K-K_N\|\le\|k-k_N\|_{L^2}\to0$。

注意必须是按**算子范数**逼近。$\ell^2$ 上的截断投影 $P_n(x_1,x_2,\dots)=(x_1,\dots,x_n,0,\dots)$ 都是有限秩的，对每个 $x$ 都有 $P_nx\to x$，但极限算子 $I$ 不紧。

紧算子还有一个直观的特征：它把“散开”的点列压到一起。若 $T$ 是 Hilbert 空间上的紧算子，$(e_n)$ 是标准正交列，则 $\|Te_n\|\to0$（证明见题库）。

## Fredholm 择一

设 $K\in\mathcal K(X)$。我们关心的不是 $K$ 本身，而是 $I-K$，对应的方程

$$x-Kx=y$$

称为**第二类方程**。

> **定理 2（Riesz–Schauder）** 设 $X$ 是 Banach 空间，$K\in\mathcal K(X)$。则
> 1. $\ker(I-K)$ 是有限维的；
> 2. $\operatorname{ran}(I-K)$ 是闭子空间；
> 3. $I-K$ 是单射当且仅当它是满射，这时 $(I-K)^{-1}$ 有界；
> 4. 若 $X$ 是 Hilbert 空间，则 $\dim\ker(I-K)=\dim\ker(I-K^*)$，并且 $\operatorname{ran}(I-K)=\ker(I-K^*)^\perp$。

把它翻译成方程的语言，就是 **Fredholm 择一定理**（涉及伴随的部分在 Hilbert 空间中叙述）：下面两种情形恰有一种发生。

- **(A)** 齐次方程 $x-Kx=0$ 只有零解。这时对每个 $y$，方程 $x-Kx=y$ 有唯一解，并且解连续地依赖于 $y$。
- **(B)** 齐次方程 $x-Kx=0$ 有非零解，解空间是有限维的，设维数为 $n\ge1$。这时伴随齐次方程 $z-K^*z=0$ 的解空间也恰好是 $n$ 维的；方程 $x-Kx=y$ 有解当且仅当 $y$ 与伴随齐次方程的所有解正交，有解时通解是一个特解加上齐次方程的通解。

这与有限维的结论逐条对应：方阵 $A$ 是单射当且仅当是满射；$Ax=b$ 有解当且仅当 $b\perp\ker A^*$；$\dim\ker A=\dim\ker A^*$。

**第 1 条的证明** 记 $N=\ker(I-K)$，它是闭子空间。在 $N$ 上 $Kx=x$，所以 $K$ 把 $N$ 的闭单位球映成它自己。$K$ 是紧算子，于是 $N$ 的闭单位球是紧集，由 Riesz 定理 $N$ 是有限维的。

第 2、3 条的一般证明要反复使用 Riesz 引理，这里不展开；当 $K$ 是有限秩算子时，方程可以直接化成有限的线性方程组（例 2），择一性质就是线性代数的结论，一般情形可以看作它的极限。

两点说明：

- 带参数的方程 $\mu x-Kx=y$（$\mu\ne0$）可以写成 $x-\frac1\mu Kx=\frac1\mu y$，$\frac1\mu K$ 仍是紧算子，所以择一定理对每个 $\mu\ne0$ 都适用。这是下一步研究紧算子的谱的出发点。
- “紧”不能去掉。取 $K=I-S$（$S$ 是 $\ell^2$ 上的右移），则 $I-K=S$ 是单射而不是满射；这里 $K$ 不是紧算子。

## 积分方程

**第二类 Fredholm 方程**是

$$x(t)-\lambda\int_a^bk(t,s)\,x(s)\,\dd s=y(t).$$

当 $k\in L^2([a,b]^2)$ 时 $K$ 是 $L^2[a,b]$ 上的紧算子，择一定理适用。几种常见情形：

- **退化核** $k(t,s)=\sum_{i=1}^na_i(t)b_i(s)$。这时 $Kx=\sum_ic_ia_i$，其中 $c_i=\int_a^bb_i(s)x(s)\,\dd s$ 是待定常数。把 $x=y+\lambda\sum_ic_ia_i$ 代回 $c_i$ 的定义，得到关于 $c_1,\dots,c_n$ 的 $n$ 元线性方程组。
- **小参数**。若 $|\lambda|\,\|K\|<1$，由 Neumann 级数 $x=\sum_{n\ge0}\lambda^nK^ny$，属于情形 (A)。
- **Volterra 方程** $x(t)-\lambda\int_a^tk(t,s)x(s)\,\dd s=y(t)$（积分上限是 $t$）。对有界的核，$\|K^n\|$ 像 $\frac1{n!}$ 那样衰减，Neumann 级数对一切 $\lambda$ 收敛，所以永远是情形 (A)。

与之相对，**第一类方程** $Kx=y$ 没有这么好的性质。无穷维空间上的紧算子没有有界逆，所以即使解存在唯一，它也不连续依赖于 $y$，数据的微小误差可以造成解的巨大偏差（例 3）。这类问题称为不适定问题。

# 例题

## 例 1：对角算子何时是紧算子

设 $(\lambda_n)$ 是有界数列，在 $\ell^2$ 上定义 $Tx=(\lambda_1x_1,\lambda_2x_2,\dots)$。证明 $T$ 是紧算子当且仅当 $\lambda_n\to0$。

### 解

**充分性：用有限秩算子逼近。** 设 $\lambda_n\to0$。令 $T_Nx=(\lambda_1x_1,\dots,\lambda_Nx_N,0,0,\dots)$，它的值域含于 $\operatorname{span}\{e_1,\dots,e_N\}$，是有限秩算子。而

$$\|(T-T_N)x\|^2=\sum_{n>N}|\lambda_n|^2|x_n|^2\le\Bigl(\sup_{n>N}|\lambda_n|\Bigr)^2\|x\|^2,$$

所以 $\|T-T_N\|\le\sup_{n>N}|\lambda_n|\to0$。由定理 1(a)，$T$ 是紧算子。

**必要性：找一个像没有收敛子列的有界点列。** 设 $\lambda_n\not\to0$，则存在 $\varepsilon>0$ 和子列使 $|\lambda_{n_k}|\ge\varepsilon$。点列 $(e_{n_k})$ 有界，而 $Te_{n_k}=\lambda_{n_k}e_{n_k}$，当 $j\ne k$ 时

$$\|Te_{n_j}-Te_{n_k}\|^2=|\lambda_{n_j}|^2+|\lambda_{n_k}|^2\ge2\varepsilon^2.$$

$(Te_{n_k})$ 的任何子列都不是 Cauchy 列，所以 $T$ 不是紧算子。

## 例 2：退化核的积分方程

在实空间 $L^2[0,1]$ 中讨论方程

$$x(t)-\lambda\int_0^1ts\,x(s)\,\dd s=y(t)$$

的可解性，并在有解时求解。

### 解

核 $k(t,s)=ts$ 是退化的，$(Kx)(t)=t\int_0^1s\,x(s)\,\dd s$。

**第一步，引入未知常数。** 记 $c=\int_0^1s\,x(s)\,\dd s$，方程变为 $x(t)=y(t)+\lambda ct$。只要定出 $c$，解就定了。

**第二步，列出 $c$ 的方程。** 把 $x=y+\lambda ct$ 代入 $c$ 的定义：

$$c=\int_0^1s\,y(s)\,\dd s+\lambda c\int_0^1s^2\,\dd s=\int_0^1s\,y(s)\,\dd s+\frac\lambda3c,\qquad\text{即}\qquad\Bigl(1-\frac\lambda3\Bigr)c=\int_0^1s\,y(s)\,\dd s.$$

**第三步，分情形讨论。**

- $\lambda\ne3$：$c=\dfrac{3}{3-\lambda}\int_0^1s\,y(s)\,\dd s$，方程对每个 $y$ 有唯一解

$$x(t)=y(t)+\frac{3\lambda}{3-\lambda}\,t\int_0^1s\,y(s)\,\dd s.$$

- $\lambda=3$：$c$ 的方程变成 $0\cdot c=\int_0^1s\,y(s)\,\dd s$。当 $\int_0^1s\,y(s)\,\dd s\ne0$ 时无解；当 $\int_0^1s\,y(s)\,\dd s=0$ 时 $c$ 任意，解为 $x(t)=y(t)+Ct$（$C$ 为任意常数）。

**对照择一定理。** $\lambda\ne3$ 是情形 (A)。$\lambda=3$ 是情形 (B)：齐次方程的解空间是 $\operatorname{span}\{t\}$，一维；核是实对称的，$K^*=K$，伴随齐次方程的解也是 $t$ 的倍数；可解条件 $\int_0^1t\,y(t)\,\dd t=0$ 正是 $y\perp t$。

**验算。** 取 $\lambda=1$，$y\equiv1$：$\int_0^1s\,\dd s=\frac12$，$x(t)=1+\frac32\cdot\frac12t=1+\frac34t$。代回：$\int_0^1s\bigl(1+\frac34s\bigr)\dd s=\frac12+\frac14=\frac34$，$x(t)-t\cdot\frac34=1$，正确。

## 例 3：第一类方程的不适定性

在 $\ell^2$ 上令 $Kx=\bigl(x_1,\frac{x_2}2,\frac{x_3}3,\dots\bigr)$，它是紧算子。比较第一类方程 $Kx=y$ 与第二类方程 $x-Kx=y$。

### 解

**第一类方程 $Kx=y$。** 形式上 $x_n=ny_n$。

- 解未必存在：$y=\bigl(\frac1n\bigr)\in\ell^2$，但 $x=(1,1,1,\dots)\notin\ell^2$，无解。
- 解不稳定：$y=\bigl(\frac1{n^2}\bigr)$ 的解是 $x=\bigl(\frac1n\bigr)$。把数据扰动成 $y^{(N)}=y+\frac1{\sqrt N}e_N$，扰动的大小 $\frac1{\sqrt N}\to0$；相应的解是 $x^{(N)}=x+\sqrt Ne_N$，偏差 $\|x^{(N)}-x\|=\sqrt N\to\infty$。

**第二类方程 $x-Kx=y$。** 逐坐标写出来是 $\bigl(1-\frac1n\bigr)x_n=y_n$。

- $n=1$ 时是 $0\cdot x_1=y_1$。齐次方程的解空间是 $\operatorname{span}\{e_1\}$，属于情形 (B)；$K$ 自伴，可解条件是 $y\perp e_1$，即 $y_1=0$。
- 当 $y_1=0$ 时，$x_n=\frac{n}{n-1}y_n$（$n\ge2$），$x_1$ 任意。因为 $\frac n{n-1}\le2$，有 $\sum_{n\ge2}|x_n|^2\le4\|y\|^2$，解确实在 $\ell^2$ 中，并且稳定地依赖于 $y$。

同一个紧算子 $K$，放在 $Kx=y$ 里是不适定的，放在 $x-Kx=y$ 里则服从 Fredholm 择一。恒等算子那一项起了决定作用。

# 易错点

- 把紧算子理解成“把紧集映成紧集”。任何连续映射都把紧集映成紧集；紧算子的要求强得多，是把**有界集**映成相对紧集。
- 以为有限秩算子的逐点极限是紧算子。必须按算子范数收敛：$P_n\to I$ 逐点成立，$I$ 却不紧。
- 对第一类方程 $Kx=y$ 使用 Fredholm 择一。定理是关于 $I-K$ 的；$K$ 本身在无穷维空间上既不可能有有界逆，值域一般也不闭。
- 写可解条件时忘了伴随。条件是 $y\perp\ker(I-K^*)$，不是 $y\perp\ker(I-K)$；只有 $K$ 自伴（例如实对称核）时两者才一样。
- 认为紧算子可逆。无穷维空间上的紧算子不可能有有界逆，否则恒等算子就成了紧算子。
- 忽视“紧”这个条件。对一般的有界算子 $A$，$I-A$ 是单射推不出它是满射，右移算子就是例子。

# 题库

## [tf] 难度1
Banach 空间之间的紧算子一定是有界算子。

= 对

### 解析
紧算子把单位球映成相对紧集，相对紧集是有界的，所以 $\sup_{\|x\|\le1}\|Tx\|<\infty$。反过来不对：无穷维空间上的恒等算子有界但不紧。

## [choice] 难度2
下列 $\ell^2$ 上的算子中，是紧算子的是

- (x) $Tx=\bigl(x_1,\frac{x_2}2,\frac{x_3}3,\dots\bigr)$
- ( ) 恒等算子 $I$
- ( ) 右移算子 $S(x_1,x_2,\dots)=(0,x_1,x_2,\dots)$
- ( ) $Tx=\bigl(2x_1,\frac32x_2,\frac43x_3,\dots\bigr)$

### 解析
对角算子 $x\mapsto(\lambda_nx_n)$ 紧当且仅当 $\lambda_n\to0$。$\lambda_n=\frac1n\to0$，紧；$\lambda_n=\frac{n+1}n\to1$，不紧。恒等算子（$\lambda_n=1$）不紧。右移算子保持范数，$Se_n=e_{n+1}$ 两两相距 $\sqrt2$，没有收敛子列，也不紧。

## [tf] 难度2
无穷维 Banach 空间上的紧算子可以有有界的逆算子。

= 错

### 解析
若紧算子 $T$ 有有界逆 $T^{-1}$，则 $I=T^{-1}T$ 是有界算子与紧算子的乘积，仍是紧算子。但无穷维空间上的恒等算子不紧（单位球不紧），矛盾。

## [fill] 难度3
在 $L^2[0,1]$ 中，齐次方程 $x(t)-\lambda\int_0^1x(s)\,\dd s=0$ 有非零解，当且仅当 $\lambda=$ ____

= 1

### 解析
记 $c=\int_0^1x(s)\,\dd s$，方程说 $x(t)=\lambda c$ 是常值函数。代回 $c$ 的定义：$c=\int_0^1\lambda c\,\dd s=\lambda c$，即 $(1-\lambda)c=0$。$\lambda\ne1$ 时 $c=0$，$x=0$；$\lambda=1$ 时 $c$ 任意，非零常值函数都是解。

## [fill] 难度3
在 $L^2[0,1]$ 中，方程 $x(t)-\dfrac12\int_0^1x(s)\,\dd s=t$ 的解 $x$ 满足 $x(0)=$ ____

= 1/2

### 解析
记 $c=\int_0^1x(s)\,\dd s$，则 $x(t)=t+\frac c2$。代回：$c=\int_0^1\bigl(s+\frac c2\bigr)\dd s=\frac12+\frac c2$，解得 $c=1$。所以 $x(t)=t+\frac12$，$x(0)=\frac12$。验算：$\int_0^1\bigl(s+\frac12\bigr)\dd s=1$，$x(t)-\frac12\cdot1=t$。

## [choice] 难度3
在实空间 $L^2[0,1]$ 中，方程 $x(t)-\int_0^1x(s)\,\dd s=y(t)$ 有解的充分必要条件是

- (x) $\int_0^1y(t)\,\dd t=0$
- ( ) $y(0)=0$
- ( ) $y$ 是常值函数
- ( ) 无需条件，对任意 $y\in L^2[0,1]$ 都有解

### 解析
两边在 $[0,1]$ 上积分：$\int x-\int x=\int y$，所以 $\int_0^1y=0$ 是必要的。反过来若 $\int_0^1y=0$，取 $x=y+C$（$C$ 为任意常数），则 $\int_0^1x=C$，$x-C=y$，确是解。这是 Fredholm 择一的情形 (B)：齐次方程的解是常值函数，核 $k\equiv1$ 对称，可解条件就是 $y$ 与常值函数正交。$y$ 为非零常数时反而无解。

## [choice] 难度3
设 $K$ 是 $L^2[0,1]$ 上以 $k(t,s)=t^2s$ 为核的积分算子，即 $(Kx)(t)=\int_0^1t^2s\,x(s)\,\dd s$。则伴随算子 $K^*$ 的核 $k^*(t,s)$ 是

- (x) $ts^2$
- ( ) $t^2s$
- ( ) $t^2s^2$
- ( ) $ts$

### 解析
积分算子的伴随的核是 $k^*(t,s)=\overline{k(s,t)}$：两个变量对调，再取共轭。这里 $k(s,t)=s^2t$ 是实的，所以 $k^*(t,s)=ts^2$。直接验证：$\langle Kx,z\rangle=\int_0^1\!\int_0^1t^2s\,x(s)z(t)\,\dd s\,\dd t=\int_0^1x(s)\Bigl(\int_0^1st^2z(t)\,\dd t\Bigr)\dd s$，括号里正是以 $st^2$ 为核作用在 $z$ 上。核不对称，所以 $K\ne K^*$。

## [multi] 难度3
设 $X$ 是 Banach 空间。下列关于 $X$ 上算子的说法中，正确的有

- (x) 两个紧算子的和是紧算子
- (x) 紧算子与有界算子的乘积是紧算子
- (x) 若紧算子列 $K_n$ 按算子范数收敛于 $K$，则 $K$ 是紧算子
- ( ) 若紧算子列 $K_n$ 对每个 $x\in X$ 都满足 $K_nx\to Kx$，则 $K$ 是紧算子

### 解析
紧算子全体是 $\mathcal B(X)$ 中按算子范数闭的子空间，并且与有界算子相乘仍然紧。逐点收敛则不够：$\ell^2$ 上的截断投影 $P_n$ 是有限秩的（因而紧），对每个 $x$ 有 $P_nx\to x$，极限算子是恒等算子，不紧。

## [tf] 难度3
设 $K$ 是 Banach 空间 $X$ 上的紧算子，则对每个 $y\in X$，方程 $x-Kx=y$ 都有解。

= 错

### 解析
Fredholm 择一说的是两种情形之一：若齐次方程 $x-Kx=0$ 只有零解，则对每个 $y$ 有唯一解；否则只对满足正交条件的 $y$ 有解。例如在 $\ell^2$ 上取 $Kx=(x_1,0,0,\dots)$（秩为 $1$，紧），方程 $x-Kx=y$ 的第一个坐标是 $0=y_1$，$y_1\ne0$ 时无解。

## [choice] 难度3
设 $X$ 是无穷维 Banach 空间，$K\in\mathcal K(X)$，$T=I-K$。下列结论中必然成立的是

- (x) $T$ 是单射当且仅当 $T$ 是满射
- ( ) $T$ 是紧算子
- ( ) $T$ 是单射
- ( ) $T$ 的值域不是闭集

### 解析
“单射当且仅当满射”是 Riesz–Schauder 定理的核心结论。$T$ 不可能紧：否则 $I=T+K$ 是紧算子，与 $X$ 无穷维矛盾。$T$ 未必是单射：取 $K$ 为到某个一维子空间上的有限秩投影，则该子空间含于 $\ker T$。$I-K$ 的值域总是闭的。

## [choice] 难度4
在实空间 $L^2[0,1]$ 中，$(Kx)(t)=t^2\int_0^1s\,x(s)\,\dd s$。方程 $x-4Kx=y$ 有解的充分必要条件是

- (x) $\int_0^1t\,y(t)\,\dd t=0$
- ( ) $\int_0^1t^2\,y(t)\,\dd t=0$
- ( ) $\int_0^1y(t)\,\dd t=0$
- ( ) 无需条件，对任意 $y\in L^2[0,1]$ 都有解

### 解析
记 $c=\int_0^1s\,x(s)\,\dd s$，方程为 $x=y+4ct^2$。代回：$c=\int_0^1s\,y(s)\,\dd s+4c\int_0^1s^3\,\dd s=\int_0^1s\,y(s)\,\dd s+c$，所以必须 $\int_0^1s\,y(s)\,\dd s=0$；满足时 $c$ 任意，$x=y+4ct^2$ 都是解。从择一定理看：齐次方程 $x-4Kx=0$ 的解是 $t^2$ 的倍数，但可解条件要用**伴随**齐次方程的解。$K^*$ 的核是 $ts^2$，$z-4K^*z=0$ 的解是 $t$ 的倍数，所以条件是 $y\perp t$，而不是 $y\perp t^2$。

## [open] 难度4
设 $T$ 是 Hilbert 空间 $H$ 上的紧算子，$(e_n)$ 是 $H$ 中的标准正交列。证明 $\|Te_n\|\to0$。

### 解析
反证。设 $\|Te_n\|\not\to0$，则存在 $\varepsilon>0$ 和子列 $(e_{n_k})$ 使 $\|Te_{n_k}\|\ge\varepsilon$。

**用紧性取收敛子列。** $(e_{n_k})$ 有界，$T$ 是紧算子，所以可以再取子列（仍记作 $e_{n_k}$）使 $Te_{n_k}\to y$。由范数的连续性 $\|y\|\ge\varepsilon$。

**一方面。** 内积连续，所以 $\langle Te_{n_k},y\rangle\to\langle y,y\rangle=\|y\|^2\ge\varepsilon^2>0$。

**另一方面。** 用伴随算子把 $T$ 移到另一边：$\langle Te_{n_k},y\rangle=\langle e_{n_k},T^*y\rangle$。对向量 $T^*y$ 用 Bessel 不等式，$\sum_n|\langle T^*y,e_n\rangle|^2\le\|T^*y\|^2<\infty$，级数收敛，通项趋于零，所以 $\langle e_{n_k},T^*y\rangle\to0$。

两方面矛盾，故 $\|Te_n\|\to0$。

这个结论说明紧算子不能“一直保持长度”：保持范数的算子（如移位算子）在无穷维空间上不可能是紧的。对角算子 $x\mapsto(\lambda_nx_n)$ 紧时 $|\lambda_n|=\|Te_n\|\to0$，就是它的特例。

## [open] 难度5
在实空间 $L^2[-1,1]$ 中，对一切实数 $\lambda$ 讨论方程

$$x(t)-\lambda\int_{-1}^1(1+ts)\,x(s)\,\dd s=y(t)$$

的可解性，并在有解时求出全部解。

### 解析
核 $1+ts$ 是退化的。记

$$c_0=\int_{-1}^1x(s)\,\dd s,\qquad c_1=\int_{-1}^1s\,x(s)\,\dd s,$$

则方程为 $x(t)=y(t)+\lambda(c_0+c_1t)$。把它代回 $c_0,c_1$ 的定义，用 $\int_{-1}^11\,\dd s=2$，$\int_{-1}^1s\,\dd s=0$，$\int_{-1}^1s^2\,\dd s=\frac23$：

$$c_0=\int_{-1}^1y+2\lambda c_0,\qquad c_1=\int_{-1}^1s\,y(s)\,\dd s+\frac23\lambda c_1.$$

即

$$(1-2\lambda)c_0=\int_{-1}^1y,\qquad\Bigl(1-\frac23\lambda\Bigr)c_1=\int_{-1}^1s\,y(s)\,\dd s.$$

两个方程互不耦合，这是因为 $1$ 与 $t$ 在 $L^2[-1,1]$ 中正交。

**情形一：$\lambda\ne\frac12$ 且 $\lambda\ne\frac32$。** $c_0,c_1$ 唯一确定，对每个 $y$ 有唯一解

$$x(t)=y(t)+\frac{\lambda}{1-2\lambda}\int_{-1}^1y(s)\,\dd s+\frac{3\lambda}{3-2\lambda}\,t\int_{-1}^1s\,y(s)\,\dd s.$$

**情形二：$\lambda=\frac12$。** 第一个方程成为 $0\cdot c_0=\int_{-1}^1y$。有解当且仅当 $\int_{-1}^1y=0$；此时 $c_0$ 任意，$c_1=\frac32\int_{-1}^1s\,y(s)\,\dd s$，全部解为

$$x(t)=y(t)+\frac34\,t\int_{-1}^1s\,y(s)\,\dd s+C\qquad(C\ \text{为任意常数}).$$

**情形三：$\lambda=\frac32$。** 第二个方程成为 $0\cdot c_1=\int_{-1}^1s\,y(s)\,\dd s$。有解当且仅当 $\int_{-1}^1s\,y(s)\,\dd s=0$；此时 $c_1$ 任意，$c_0=-\frac12\int_{-1}^1y$，全部解为

$$x(t)=y(t)-\frac34\int_{-1}^1y(s)\,\dd s+Ct\qquad(C\ \text{为任意常数}).$$

**与 Fredholm 择一对照。** 核是实对称的，$K=K^*$。$\lambda=\frac12$ 时齐次方程的解空间是常值函数（一维），可解条件 $\int y=0$ 就是 $y\perp1$；$\lambda=\frac32$ 时齐次方程的解空间是 $\operatorname{span}\{t\}$，可解条件 $\int ty=0$ 就是 $y\perp t$。其余的 $\lambda$ 属于情形 (A)。
