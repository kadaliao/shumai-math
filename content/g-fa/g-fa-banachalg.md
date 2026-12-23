---
id: g-fa-banachalg
summary: 在抽象 Banach 代数里研究谱：谱非空、谱半径公式，以及把交换代数变成函数代数的 Gelfand 变换。
---

# 直觉

在算子的谱理论里，判断 $\lambda$ 是否属于有界算子 $T$ 的谱，只问了一件事：$\lambda-T$ 在 $B(H)$ 里有没有逆。这个问题用到的只有三样东西：加法、乘法，以及一个完备的、满足 $\|ST\|\le\|S\|\|T\|$ 的范数。空间 $H$ 本身、算子作用在哪个向量上，都没有出场。把这三样东西单独抽出来，就是 Banach 代数。这样做的回报是同一套定理同时管住矩阵、算子、连续函数和绝对收敛的 Fourier 级数。

抽象之后有两个事先看不出来的结论。第一，谱是纯代数的对象（哪些 $\lambda$ 使 $\lambda-a$ 不可逆），范数是纯度量的对象，两者却被一个等式拴在一起：

$$\max\{|\lambda|:\lambda\in\sigma(a)\}=\lim_{n\to\infty}\|a^n\|^{1/n}.$$

它的证明要借道复分析：预解式 $(\lambda-a)^{-1}$ 是 $\lambda$ 的解析函数，谱非空靠的是 Liouville 定理。

第二，乘法可交换时，代数里的每个元素都可以当作函数来看。Gelfand 的想法是把所有保持乘法的线性泛函 $\varphi:A\to\C$ 收集起来，当作一个空间的“点”，元素 $a$ 在“点” $\varphi$ 处的取值就是 $\varphi(a)$。于是 $a$ 可逆当且仅当它对应的函数处处不为零。这个观点的分量可以用 Wiener 的一个定理来掂量：若 $f(\theta)=\sum_n a_ne^{in\theta}$ 的系数绝对可和，且 $f$ 处处不为零，则 $1/f$ 的 Fourier 系数也绝对可和。Wiener 的原证是一段硬分析，Gelfand 的证明只有几行（见例 2）。

# 讲解

## 定义与基本例子

本篇的代数都在复数域上。**Banach 代数**是一个复 Banach 空间 $A$，带有结合的双线性乘法，并满足

$$\|ab\|\le\|a\|\,\|b\|.$$

若有乘法单位元 $1$ 且 $\|1\|=1$，称 $A$ **含幺**。下文默认含幺，并把 $\lambda\cdot1$ 简写成 $\lambda$。（不含幺的代数可以添上单位元：在 $A\oplus\C$ 上令 $(a,\lambda)(b,\mu)=(ab+\lambda b+\mu a,\lambda\mu)$，范数取 $\|a\|+|\lambda|$。）

| 代数 | 乘法 | 范数 | 是否交换 |
| --- | --- | --- | --- |
| $C(X)$，$X$ 是紧 Hausdorff 空间 | 逐点相乘 | $\|f\|_\infty$ | 是 |
| $B(E)$，$E$ 是 Banach 空间 | 算子复合 | 算子范数 | $\dim E\ge2$ 时否 |
| $\ell^1(\Z)$ | 卷积 $(a*b)_n=\sum_k a_kb_{n-k}$ | $\sum_n\lvert a_n\rvert$ | 是 |
| 圆盘代数 $A(\mathbb D)$：在闭圆盘 $\overline{\mathbb D}$ 上连续、在 $\mathbb D$ 内解析的函数 | 逐点相乘 | $\|f\|_\infty$ | 是 |

$\ell^1(\Z)$ 的单位元是 $\delta_0$（在 $0$ 处取 $1$、其余为 $0$ 的序列），并且 $\delta_m*\delta_n=\delta_{m+n}$。

## 可逆元与 Neumann 级数

**引理（Neumann 级数）** 若 $\|a\|<1$，则 $1-a$ 可逆，且

$$(1-a)^{-1}=\sum_{n=0}^{\infty}a^n,\qquad \|(1-a)^{-1}\|\le\frac{1}{1-\|a\|}.$$

证明：$\sum_n\|a^n\|\le\sum_n\|a\|^n<\infty$，由完备性级数收敛；再用 $(1-a)\sum_{n=0}^{N}a^n=1-a^{N+1}\to1$。

两个直接推论：

- 可逆元全体 $G(A)$ 是开集。若 $a$ 可逆且 $\|b-a\|<\|a^{-1}\|^{-1}$，则 $b=a\,(1-a^{-1}(a-b))$ 是两个可逆元的乘积。
- 取逆 $a\mapsto a^{-1}$ 在 $G(A)$ 上连续。

## 谱非空

元素 $a$ 的**谱**是 $\sigma(a)=\{\lambda\in\C:\lambda-a\text{ 不可逆}\}$，补集 $\rho(a)$ 叫预解集，$R_\lambda=(\lambda-a)^{-1}$ 叫预解式，**谱半径**是 $r(a)=\sup\{|\lambda|:\lambda\in\sigma(a)\}$。

**定理 1** 对含幺复 Banach 代数的任一元素 $a$，$\sigma(a)$ 是 $\C$ 的非空紧子集，并且包含在闭圆盘 $\{|\lambda|\le\|a\|\}$ 里。

证明梗概：

1. 有界。$|\lambda|>\|a\|$ 时 $\lambda-a=\lambda(1-a/\lambda)$，由 Neumann 级数可逆，且 $\|R_\lambda\|\le\frac{1}{|\lambda|-\|a\|}$。
2. 闭。$\rho(a)$ 是开集 $G(A)$ 在连续映射 $\lambda\mapsto\lambda-a$ 下的原像。
3. 非空。预解恒等式 $R_\lambda-R_\mu=(\mu-\lambda)R_\lambda R_\mu$ 加上取逆的连续性，说明 $\lambda\mapsto R_\lambda$ 在 $\rho(a)$ 上复可导，导数为 $-R_\lambda^2$。假如 $\sigma(a)=\emptyset$，则对任意 $\varphi\in A^*$，$\lambda\mapsto\varphi(R_\lambda)$ 是整函数，并且由第 1 步在无穷远处趋于 $0$，于是有界。Liouville 定理说它是常数，只能恒为 $0$。$\varphi$ 任意，由 Hahn–Banach 定理 $R_\lambda=0$，这与 $R_\lambda$ 可逆矛盾。

**推论（Gelfand–Mazur）** 若含幺复 Banach 代数 $A$ 中每个非零元都可逆，则 $A=\C\cdot1$。因为任取 $a\in A$ 和 $\lambda\in\sigma(a)$，$\lambda-a$ 不可逆，只能是 $0$。

复数域不能换成实数域：在实代数 $M_2(\R)$ 里，旋转矩阵 $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ 减去任何实数倍的单位阵都可逆。

## 谱半径公式

先记一个代数事实（**多项式谱映射**）：对多项式 $p$，$\sigma(p(a))=p(\sigma(a))$。$p$ 为常数时显然；否则对 $\mu\in\C$ 分解 $p(z)-\mu=c\prod_i(z-\lambda_i)$，$c\ne0$，则 $p(a)-\mu=c\prod_i(a-\lambda_i)$。这些因子两两可交换，所以乘积可逆当且仅当每个因子可逆。于是 $\mu\in\sigma(p(a))$ 当且仅当某个根 $\lambda_i$ 落在 $\sigma(a)$ 里，即 $\mu\in p(\sigma(a))$。

**定理 2（谱半径公式）** 对含幺复 Banach 代数的任一元素 $a$，极限 $\lim_n\|a^n\|^{1/n}$ 存在，且

$$r(a)=\lim_{n\to\infty}\|a^n\|^{1/n}=\inf_{n\ge1}\|a^n\|^{1/n}.$$

证明梗概：

- $r(a)\le\inf_n\|a^n\|^{1/n}$。若 $\lambda\in\sigma(a)$，由谱映射 $\lambda^n\in\sigma(a^n)$，再由定理 1，$|\lambda|^n\le\|a^n\|$。
- $\limsup_n\|a^n\|^{1/n}\le r(a)$。固定 $\varphi\in A^*$，考虑 $f(z)=\varphi\left((1-za)^{-1}\right)$。当 $z\ne0$ 时 $1-za=z(z^{-1}-a)$，所以 $f$ 在圆盘 $|z|<1/r(a)$ 内有定义且解析（$r(a)=0$ 时是整个复平面）。在 $0$ 附近由 Neumann 级数 $f(z)=\sum_n\varphi(a^n)z^n$。解析函数的 Taylor 级数在它解析的最大圆盘内都收敛，所以对每个 $|z|<1/r(a)$，数列 $\varphi(z^na^n)$ 趋于 $0$，特别地有界。$\varphi$ 任意，由一致有界原理 $\sup_n\|z^na^n\|=C<\infty$，从而 $\|a^n\|^{1/n}\le C^{1/n}/|z|$，$\limsup_n\|a^n\|^{1/n}\le1/|z|$。令 $|z|\to1/r(a)$ 即得。

两个不等式合起来，极限存在并等于下确界。

公式值得反复看的地方：

- $r(a)\le\|a\|$，等号一般不成立。$r(a)=0$ 的元素叫**拟幂零元**，它不一定是 $0$，甚至不一定幂零（例 1）。
- Neumann 级数 $\sum_n\lambda^{-n-1}a^n$ 的收敛范围恰好由 $r(a)$ 决定：$|\lambda|>r(a)$ 时按根值判别法绝对收敛，不需要 $|\lambda|>\|a\|$。
- 谱依赖于所在的代数，谱半径不依赖。设 $B\subset A$ 是含同一个单位元的闭子代数，$a\in B$。在 $B$ 里可逆必在 $A$ 里可逆，所以 $\sigma_A(a)\subset\sigma_B(a)$，而且包含关系可以是严格的（题库里圆盘代数的例子）。但公式右边只用到范数，所以 $r_A(a)=r_B(a)$。

## 特征标与极大理想

从这里起设 $A$ 是**交换**的含幺 Banach 代数。**特征标**是非零的线性泛函 $\varphi:A\to\C$，满足 $\varphi(ab)=\varphi(a)\varphi(b)$。全体特征标记作 $\Delta(A)$。

**命题** 设 $\varphi\in\Delta(A)$，$a\in A$。

1. $\varphi(1)=1$，$\varphi(a)\in\sigma(a)$，因而 $|\varphi(a)|\le r(a)\le\|a\|$。特征标自动连续，且 $\|\varphi\|=1$。
2. $\varphi\mapsto\ker\varphi$ 是 $\Delta(A)$ 到 $A$ 的极大理想全体的双射。
3. $a$ 可逆当且仅当对一切 $\varphi\in\Delta(A)$ 有 $\varphi(a)\ne0$。等价地，

$$\sigma(a)=\{\varphi(a):\varphi\in\Delta(A)\}.$$

证明梗概：(1) 由 $\varphi(1)^2=\varphi(1)$ 和 $\varphi\ne0$ 得 $\varphi(1)=1$。可逆元 $b$ 满足 $\varphi(b)\varphi(b^{-1})=1$，故 $\varphi(b)\ne0$；而 $\varphi(a-\varphi(a))=0$，所以 $a-\varphi(a)$ 不可逆。(2) 真理想不含可逆元，因而与开球 $\{b:\|1-b\|<1\}$ 不相交，它的闭包仍是真理想，所以极大理想 $M$ 是闭的。商 $A/M$ 是 Banach 代数又是域，由 Gelfand–Mazur 定理 $A/M\cong\C$，商映射就是以 $M$ 为核的特征标。(3) 若 $a$ 不可逆，$aA$ 是真理想，由 Zorn 引理含于某个极大理想 $\ker\varphi$，于是 $\varphi(a)=0$。把这个结论用到 $\lambda-a$ 上就得到谱的刻画。

交换性不能去掉：$n\ge2$ 时 $M_n(\C)$ 没有任何特征标。

## Gelfand 变换

把 $\Delta(A)$ 看成对偶空间 $A^*$ 的单位球面的子集，赋予弱\* 拓扑（即逐点收敛拓扑），称为 $A$ 的**极大理想空间**或 Gelfand 谱。对 $a\in A$ 定义函数

$$\hat a:\Delta(A)\to\C,\qquad \hat a(\varphi)=\varphi(a).$$

**定理 3（Gelfand）** 设 $A$ 是交换的含幺 Banach 代数。

1. $\Delta(A)$ 是非空的紧 Hausdorff 空间。
2. **Gelfand 变换** $\Gamma:A\to C(\Delta(A))$，$a\mapsto\hat a$，是保持单位元的代数同态。
3. $\hat a$ 的值域等于 $\sigma(a)$，因而 $\|\hat a\|_\infty=r(a)\le\|a\|$。
4. $\ker\Gamma=\{a:r(a)=0\}$，它等于所有极大理想的交。

证明梗概：$\Delta(A)$ 落在 $A^*$ 的闭单位球里，后者由 Banach–Alaoglu 定理是弱\* 紧的；条件 $\varphi(ab)=\varphi(a)\varphi(b)$ 与 $\varphi(1)=1$ 在逐点极限下保持，所以 $\Delta(A)$ 是弱\* 闭集，从而紧。非空是因为 $A$ 至少有一个极大理想。$\hat a$ 的连续性正是弱\* 拓扑的定义。第 3、4 条是上一个命题的改写。

要注意 $\Gamma$ 一般既不是单射、也不是满射、也不保范数：

| $A$ | $\Delta(A)$ | $\hat a$ | $\Gamma$ 的性质 |
| --- | --- | --- | --- |
| $C(X)$ | $X$（在点 $x$ 处取值） | $f$ 本身 | 等距同构 |
| $\ell^1(\Z)$ | 单位圆周 $\mathbb T$ | $\hat a(z)=\sum_{n\in\Z}a_nz^n$ | 单射；不等距；不满 |
| $\ell^1(\Z_{\ge0})$ | 闭圆盘 $\overline{\mathbb D}$ | $\hat a(z)=\sum_{n\ge0}a_nz^n$ | 单射；不等距；不满 |
| $A(\mathbb D)$ | 闭圆盘 $\overline{\mathbb D}$ | $f$ 本身 | 等距；不满 |
| $\left\{\begin{pmatrix}\alpha&\beta\\0&\alpha\end{pmatrix}\right\}\subset M_2(\C)$ | 一个点 | $\hat a=\alpha$ | 不是单射 |

第二行里，Gelfand 变换就是“把系数序列变成 Fourier 级数”，像集是 Fourier 系数绝对可和的连续函数全体（Wiener 代数），它真包含于 $C(\mathbb T)$。最后一行里 $n=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 满足 $n^2=0$，任何特征标都必须把它送到 $0$。

Gelfand 变换什么时候是等距同构？下一个知识点会给出回答：恰好当 $A$ 是交换 C\*-代数的时候。

# 例题

## 例 1：Volterra 算子的谱

在 Banach 代数 $B(C[0,1])$ 中考虑 $(Vf)(x)=\int_0^x f(t)\,\dd t$。求 $\|V^n\|$、$r(V)$ 和 $\sigma(V)$。

### 解

**第一步，算出 $V^n$。** 对 $n$ 归纳（交换积分次序）可得

$$(V^nf)(x)=\int_0^x\frac{(x-t)^{n-1}}{(n-1)!}f(t)\,\dd t.$$

**第二步，估计范数。** $|(V^nf)(x)|\le\|f\|_\infty\int_0^x\frac{(x-t)^{n-1}}{(n-1)!}\dd t=\|f\|_\infty\frac{x^n}{n!}\le\frac{\|f\|_\infty}{n!}$，取 $f\equiv1$、$x=1$ 时等号成立，所以 $\|V^n\|=\frac{1}{n!}$。

**第三步，用谱半径公式。** 由 $n!\ge(n/e)^n$，

$$r(V)=\lim_{n\to\infty}(n!)^{-1/n}\le\lim_{n\to\infty}\frac{e}{n}=0.$$

谱非空且落在 $\{|\lambda|\le r(V)\}=\{0\}$ 中，所以 $\sigma(V)=\{0\}$。

这个例子里 $\|V\|=1$ 而 $r(V)=0$；$V$ 的任何次幂都不是 $0$，所以它拟幂零而不幂零；$0$ 也不是特征值（$Vf=0$ 两边求导得 $f=0$），$0\in\sigma(V)$ 是因为 $V$ 不满射（$Vf$ 总满足 $(Vf)(0)=0$）。另外，对任意 $\lambda\ne0$ 和 $g\in C[0,1]$，方程 $\lambda f-Vf=g$ 有唯一解 $f=\sum_{n\ge0}\lambda^{-n-1}V^ng$，哪怕 $|\lambda|$ 远小于 $\|V\|$，级数照样收敛。

## 例 2：$\ell^1(\Z)$ 的特征标与 Wiener 引理

(1) 证明 $\ell^1(\Z)$ 的特征标恰为 $\varphi_z(a)=\sum_{n\in\Z}a_nz^n$，其中 $|z|=1$。

(2) 设连续函数 $f(e^{i\theta})=\sum_n a_ne^{in\theta}$ 满足 $\sum_n|a_n|<\infty$，且 $f$ 在圆周上处处不为零。证明 $1/f$ 的 Fourier 系数也绝对可和。

### 解

**(1)** 设 $\varphi$ 是特征标，记 $u=\delta_1$，$z=\varphi(u)$。$u$ 可逆，$u^{-1}=\delta_{-1}$，并且 $\|u\|=\|u^{-1}\|=1$。特征标的范数为 $1$，所以 $|z|\le1$ 且 $|z^{-1}|=|\varphi(u^{-1})|\le1$，于是 $|z|=1$。任取 $a=\sum_n a_n\delta_n$（级数在 $\ell^1$ 范数下收敛），由 $\delta_n=u^n$ 以及 $\varphi$ 的线性、乘性和连续性，

$$\varphi(a)=\sum_n a_n\varphi(u)^n=\sum_n a_nz^n.$$

反过来，对每个 $|z|=1$，级数 $\sum_n a_nz^n$ 绝对收敛，直接验证 $\varphi_z(a*b)=\varphi_z(a)\varphi_z(b)$（绝对收敛的二重级数可以换序），所以 $\varphi_z$ 是特征标。

**(2)** 令 $a=(a_n)\in\ell^1(\Z)$，则 $f=\hat a$。条件“$f$ 处处不为零”就是“对一切特征标 $\varphi_z(a)\ne0$”，由命题第 3 条，$a$ 在 $\ell^1(\Z)$ 中可逆。设 $b=a^{-1}\in\ell^1(\Z)$，则 $\hat a\,\hat b=\widehat{\delta_0}=1$，即 $1/f=\hat b=\sum_n b_ne^{in\theta}$，其中 $\sum_n|b_n|<\infty$。

整个证明没有做任何估计，用到的只是“不可逆元必落在某个极大理想里”。

## 例 3：$C(X)$ 的极大理想

设 $X$ 是紧 Hausdorff 空间。证明 $C(X)$ 的每个极大理想都形如 $M_x=\{f:f(x)=0\}$。

### 解

$M_x$ 是特征标 $f\mapsto f(x)$ 的核，所以是极大理想。只需证明：任何真理想 $I$ 都含于某个 $M_x$。

反设 $I$ 不含于任何 $M_x$。那么对每个 $x\in X$ 有 $f_x\in I$ 使 $f_x(x)\ne0$，由连续性 $f_x$ 在 $x$ 的某个开邻域 $U_x$ 上不为零。$X$ 紧，取有限个 $U_{x_1},\dots,U_{x_k}$ 覆盖 $X$，令

$$g=\sum_{i=1}^{k}\overline{f_{x_i}}\,f_{x_i}=\sum_{i=1}^{k}|f_{x_i}|^2.$$

$I$ 是理想，所以 $g\in I$；而 $g$ 处处为正，$1/g\in C(X)$，于是 $1=g\cdot\frac1g\in I$，$I=C(X)$，与 $I$ 是真理想矛盾。

因此极大理想恰是各个 $M_x$，$x\mapsto M_x$ 给出 $X$ 与 $\Delta(C(X))$ 的双射。它是从紧空间到 Hausdorff 空间的连续双射，所以是同胚：空间 $X$ 可以从代数 $C(X)$ 里原样读回来。

# 易错点

- 把谱半径当成范数。$r(a)\le\|a\|$ 总成立，但 $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 的谱半径是 $0$、范数是 $1$。$r(a)=0$ 推不出 $a=0$。
- 认为谱只和元素有关。同一个函数 $z$ 在 $C(\mathbb T)$ 里的谱是圆周，在圆盘代数里的谱是整个闭圆盘。说谱必须说清在哪个代数里；不变的只有谱半径。
- 以为 Gelfand 变换总是单射或等距。它的核是全体拟幂零元，$\|\hat a\|_\infty$ 等于 $r(a)$ 而不是 $\|a\|$。只有对 C\*-代数才有等距同构。
- 在非交换代数里套用“$\sigma(a)=\{\varphi(a)\}$”。$M_n(\C)$（$n\ge2$）根本没有特征标，这套理论只对交换代数有效。
- 忘记“谱非空”依赖复数域。证明用了 Liouville 定理，在实 Banach 代数里结论不成立。

# 题库

## [choice] 难度1
设 $a$ 是含幺复 Banach 代数的元素，下列哪个式子是谱半径公式？

- ( ) $r(a)=\lim_{n\to\infty}\|a^n\|$
- (x) $r(a)=\lim_{n\to\infty}\|a^n\|^{1/n}$
- ( ) $r(a)=\|a\|$
- ( ) $r(a)=\sup_{n\ge1}\|a^n\|^{1/n}$

### 解析
谱半径公式是 $r(a)=\lim_n\|a^n\|^{1/n}$，这个极限还等于 $\inf_n\|a^n\|^{1/n}$。它不是上确界：由 $\|a^n\|\le\|a\|^n$，上确界就是 $\|a\|$（$n=1$ 时取到），而 $r(a)$ 可以严格小于 $\|a\|$。$\lim_n\|a^n\|$ 则可能是 $0$、可能是无穷，与谱半径无关。

## [tf] 难度1
在含幺 Banach 代数中，若 $\|a\|<1$，则 $1-a$ 可逆。

= 对

### 解析
这是 Neumann 级数引理：$\sum_{n\ge0}a^n$ 绝对收敛，其和就是 $(1-a)^{-1}$。它是“可逆元集是开集”“谱是有界闭集”的共同来源。

## [fill] 难度2
某含幺复 Banach 代数中的元素 $a$ 对所有 $n\ge1$ 满足 $\|a^n\|=(n+1)\,2^n$，则谱半径 $r(a)=$ ____

= 2

### 解析
$\|a^n\|^{1/n}=2\,(n+1)^{1/n}\to2$。注意 $\|a\|=4$，谱半径严格小于范数。这样的元素确实存在：取 $a=\begin{pmatrix}2&2\\0&2\end{pmatrix}$，范数取最大行和范数，则 $a^n=\begin{pmatrix}2^n&n2^n\\0&2^n\end{pmatrix}$。

## [tf] 难度2
$M_2(\C)$ 上存在非零的线性泛函 $\varphi$，对所有矩阵 $a,b$ 满足 $\varphi(ab)=\varphi(a)\varphi(b)$。

= 错

### 解析
记 $e_{ij}$ 为矩阵单位。$e_{12}^2=0$ 给出 $\varphi(e_{12})^2=0$，即 $\varphi(e_{12})=0$；同理 $\varphi(e_{21})=0$。于是 $\varphi(e_{11})=\varphi(e_{12}e_{21})=0$，$\varphi(e_{22})=\varphi(e_{21}e_{12})=0$，$\varphi(1)=\varphi(e_{11})+\varphi(e_{22})=0$，从而 $\varphi(a)=\varphi(a)\varphi(1)=0$。非交换代数可以完全没有特征标。

## [choice] 难度2
在 $M_2(\C)$（取作用在 $\C^2$ 上的算子范数）中，令 $a=\begin{pmatrix}0&1\\0&0\end{pmatrix}$。下列哪一项正确？

- (x) $r(a)=0$ 且 $\|a\|=1$
- ( ) $r(a)=1$ 且 $\|a\|=1$
- ( ) $r(a)=0$ 且 $\|a\|=0$
- ( ) $r(a)=1$ 且 $\|a\|=2$

### 解析
$a^2=0$，所以 $n\ge2$ 时 $\|a^n\|^{1/n}=0$，$r(a)=0$（也可以直接看出特征值只有 $0$）。$a$ 把 $(x,y)$ 映到 $(y,0)$，算子范数是 $1$。范数为 $0$ 只对零元成立；谱半径为 $0$ 却不要求元素为零。

## [choice] 难度3
圆盘代数 $A(\mathbb D)$ 由闭单位圆盘 $\overline{\mathbb D}$ 上连续、在开圆盘内解析的函数组成。坐标函数 $f(z)=z$ 在 $A(\mathbb D)$ 中的谱是

- ( ) 单位圆周 $\mathbb T$
- (x) 闭单位圆盘 $\overline{\mathbb D}$
- ( ) $\{0\}$
- ( ) 区间 $[-1,1]$

### 解析
$\lambda-z$ 在 $A(\mathbb D)$ 中可逆，当且仅当 $\frac{1}{\lambda-z}$ 仍在 $\overline{\mathbb D}$ 上连续、在内部解析，即 $\lambda\notin\overline{\mathbb D}$。所以谱是整个闭圆盘。由最大模原理，$A(\mathbb D)$ 可以等距地看成 $C(\mathbb T)$ 的闭子代数，而在 $C(\mathbb T)$ 里同一个函数的谱只是值域 $\mathbb T$：当 $|\lambda|<1$ 时 $\frac{1}{\lambda-z}$ 在圆周上连续，却不能解析地延拓到圆盘内。子代数越小，谱越大。

## [multi] 难度3
设 $A$ 是交换的含幺复 Banach 代数，$\Gamma:a\mapsto\hat a$ 是 Gelfand 变换。下列结论中对所有这样的 $A$ 都成立的有

- (x) $\Delta(A)$ 在弱\* 拓扑下是紧 Hausdorff 空间
- (x) $\hat a$ 的值域恰好是 $\sigma(a)$
- (x) $\|\hat a\|_\infty=r(a)$
- ( ) $\Gamma$ 是单射
- ( ) $\|\hat a\|_\infty=\|a\|$

### 解析
$\Delta(A)$ 的紧性、$\hat a$ 的值域等于 $\sigma(a)$、$\|\hat a\|_\infty=r(a)$，都是 Gelfand 定理的内容。$\Gamma$ 的核是全体谱半径为 $0$ 的元素：在代数 $\left\{\begin{pmatrix}\alpha&\beta\\0&\alpha\end{pmatrix}\right\}$ 里，$\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 非零却被送到 $0$，所以 $\Gamma$ 不必是单射，更不必等距。即使 $\Gamma$ 是单射（如 $\ell^1(\Z)$），也常有 $\|\hat a\|_\infty<\|a\|$。

## [fill] 难度3
在卷积代数 $\ell^1(\Z)$ 中，令 $a=3\delta_0+2\delta_1-2\delta_{-1}$。它的谱半径 $r(a)=$ ____

= 5

### 解析
$\ell^1(\Z)$ 的特征标是 $\varphi_z$（$|z|=1$），所以 $\hat a(e^{i\theta})=3+2e^{i\theta}-2e^{-i\theta}=3+4i\sin\theta$，$|\hat a(e^{i\theta})|=\sqrt{9+16\sin^2\theta}$ 的最大值是 $5$。由 $r(a)=\|\hat a\|_\infty$ 得 $r(a)=5$。把 $\|a\|_1=3+2+2=7$ 当作答案，就是混淆了范数与谱半径。

## [choice] 难度4
记 $\ell^1(\Z_{\ge0})$ 为 $\ell^1(\Z)$ 中支撑在非负整数上的序列构成的闭子代数。令 $a=\delta_0+2\delta_1$。下列哪一项正确？

- (x) $a$ 在 $\ell^1(\Z)$ 中可逆，在 $\ell^1(\Z_{\ge0})$ 中不可逆
- ( ) $a$ 在两个代数中都可逆
- ( ) $a$ 在两个代数中都不可逆
- ( ) $a$ 在 $\ell^1(\Z_{\ge0})$ 中可逆，在 $\ell^1(\Z)$ 中不可逆

### 解析
$\hat a(z)=1+2z$，唯一的零点是 $z=-\frac12$。$\ell^1(\Z)$ 的特征标对应 $|z|=1$，零点不在圆周上，所以 $a$ 可逆；事实上在 $|z|=1$ 上 $\frac{1}{1+2z}=\sum_{k\ge0}(-1)^k(2z)^{-k-1}$，逆元支撑在负整数上。$\ell^1(\Z_{\ge0})$ 的特征标对应 $|z|\le1$，$\varphi_{-1/2}(a)=0$，所以 $a$ 在子代数里不可逆。“在子代数里可逆、在大代数里不可逆”不可能出现：子代数里的逆元也是大代数里的逆元。

## [open] 难度4
设 $A$ 是含幺复 Banach 代数（不必交换），$\varphi:A\to\C$ 是非零的线性泛函，且 $\varphi(ab)=\varphi(a)\varphi(b)$。不预设 $\varphi$ 连续，证明 $|\varphi(a)|\le\|a\|$ 对所有 $a$ 成立，并且 $\|\varphi\|=1$。

### 解析
先证 $\varphi(1)=1$：取 $b$ 使 $\varphi(b)\ne0$，由 $\varphi(b)=\varphi(b\cdot1)=\varphi(b)\varphi(1)$ 得 $\varphi(1)=1$。于是可逆元 $c$ 满足 $\varphi(c)\varphi(c^{-1})=1$，$\varphi(c)\ne0$。

反设存在 $a$ 使 $|\varphi(a)|>\|a\|$。令 $\lambda=\varphi(a)\ne0$，则 $\|a/\lambda\|<1$，由 Neumann 级数 $1-a/\lambda$ 可逆，所以 $\varphi(1-a/\lambda)\ne0$。但直接计算 $\varphi(1-a/\lambda)=1-\varphi(a)/\lambda=0$，矛盾。

因此 $|\varphi(a)|\le\|a\|$，即 $\varphi$ 连续且 $\|\varphi\|\le1$；又 $\varphi(1)=1=\|1\|$，所以 $\|\varphi\|=1$。证明中只用了乘性、线性和 Neumann 级数，没有用到交换性。

## [open] 难度5
设 $A$ 是含幺复 Banach 代数，$a,b\in A$。

(1) 证明：对 $\lambda\ne0$，$\lambda-ab$ 可逆当且仅当 $\lambda-ba$ 可逆。于是 $\sigma(ab)\cup\{0\}=\sigma(ba)\cup\{0\}$。

(2) 证明不存在 $a,b\in A$ 使 $ab-ba=1$。

### 解析
**(1)** 把 $a$ 换成 $a/\lambda$，只需讨论 $\lambda=1$。设 $c=(1-ab)^{-1}$，令 $d=1+bca$。则

$$(1-ba)d=1-ba+bca-babca=1-ba+b(1-ab)ca=1-ba+ba=1,$$

$$d(1-ba)=1-ba+bca-bcaba=1-ba+bc(1-ab)a=1-ba+ba=1.$$

所以 $1-ba$ 可逆。交换 $a,b$ 的角色得到另一个方向。

**(2)** 反设 $ab-ba=1$。记 $S=\sigma(ba)$，它是非空紧集。由 $ab=1+ba$ 得 $\sigma(ab)=1+S$。由 (1)，$1+S$ 与 $S$ 至多相差 $0$ 这一个点。

取 $\lambda_0\in S$ 使实部最大。$\lambda_0+1\in1+S$；若 $\lambda_0+1\ne0$，它就属于 $S$，实部比 $\lambda_0$ 大，矛盾。所以 $\lambda_0=-1$，$S$ 中所有点的实部都不超过 $-1$，特别地 $0\notin S$。

再取 $\mu_0\in S$ 使实部最小。$\mu_0\ne0$，由 (1) $\mu_0\in\sigma(ab)=1+S$，即 $\mu_0-1\in S$，实部比 $\mu_0$ 小，矛盾。

所以 $ab-ba=1$ 在任何含幺 Banach 代数里都无解。特别地，量子力学的对易关系 $QP-PQ=i\hbar$ 不可能由两个有界算子实现，位置与动量算子中至少有一个无界。
