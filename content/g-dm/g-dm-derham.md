---
id: g-dm-derham
summary: 用闭形式模恰当形式定义 de Rham 上同调，并用 Poincaré 引理和 MV 序列计算它。
---

# 直觉

在 $\R^2$ 上，$\dd\omega=0$ 的 $1$-形式一定是某个函数的微分——这是“无旋场必有势”。可是在挖掉原点的平面上，$\dd\theta$ 满足 $\dd(\dd\theta)=0$，却不是任何整体函数的微分：绕原点一圈，角度增加了 $2\pi$。方程 $\dd f=\omega$ 局部总有解，整体是否有解，取决于空间有没有“洞”。

于是可以反过来，把“闭而不恰当的形式有多少”当作一把量洞的尺子：

$$H^k(M)=\frac{\{\text{闭的 }k\text{-形式}\}}{\{\text{恰当的 }k\text{-形式}\}}.$$

这是一个向量空间，它的维数 $b_k$（Betti 数）数的是“$k$ 维的洞”：$b_0$ 是连通分支数，圆周有 $b_1=1$，环面有 $b_1=2$（两个方向的圈）和 $b_2=1$（中间包着的空腔）。

令人惊讶的是，这个用微分方程定义出来的量根本不依赖光滑结构的细节，只依赖空间的形状（同伦型）：把流形连续地压扁、拉伸，$H^k$ 不变。de Rham 定理更进一步，说它恰好等于拓扑学家用三角剖分或奇异单形算出来的上同调。分析与拓扑在这里握手：一个微分形式能否写成 $\dd\eta$，由它在各个闭链上的积分完全决定。

# 讲解

## 定义与基本性质

外微分给出上链复形（de Rham 复形）

$$0\to\Omega^0(M)\xrightarrow{\ \dd\ }\Omega^1(M)\xrightarrow{\ \dd\ }\cdots\xrightarrow{\ \dd\ }\Omega^n(M)\to0,\qquad\dd\circ\dd=0.$$

记 $Z^k(M)=\ker\dd$（闭形式），$B^k(M)=\operatorname{im}\dd$（恰当形式）。**de Rham 上同调**是这个复形的上同调

$$H^k_{\mathrm{dR}}(M)=Z^k(M)/B^k(M).$$

- **$H^0$**：闭的 $0$-形式是局部常值函数，所以 $H^0(M)\cong\R^{c}$，$c$ 是连通分支数。
- **函子性**：光滑映射 $F:M\to N$ 的拉回与 $\dd$ 交换，诱导 $F^*:H^k(N)\to H^k(M)$，且 $(G\circ F)^*=F^*\circ G^*$。微分同胚的流形有同构的上同调。
- **环结构**：若 $\alpha,\beta$ 闭，则 $\alpha\wedge\beta$ 闭；若其中一个还恰当，则 $\alpha\wedge\beta$ 恰当（$\dd\eta\wedge\beta=\dd(\eta\wedge\beta)$）。所以楔积下降为 $H^*(M)=\bigoplus_kH^k(M)$ 上的分次交换乘法，$F^*$ 是环同态。
- $k>\dim M$ 时 $H^k(M)=0$。

$b_k(M)=\dim H^k(M)$ 称为 **Betti 数**，$\chi(M)=\sum_k(-1)^kb_k$ 是 Euler 示性数。

## 同伦不变性与 Poincaré 引理

**定理（同伦不变性）** 若 $F,G:M\to N$ 光滑同伦，则 $F^*=G^*:H^k(N)\to H^k(M)$。因此同伦等价的流形有同构的 de Rham 上同调。

**证明梗概** 记 $i_t:M\to M\times[0,1]$，$i_t(p)=(p,t)$。定义“沿纤维积分”

$$h:\Omega^k(M\times[0,1])\to\Omega^{k-1}(M),\qquad h\omega=\int_0^1i_t^*\big(\iota_{\partial_t}\omega\big)\,\dd t.$$

用 Cartan 公式 $\mathcal L_{\partial_t}=\dd\iota_{\partial_t}+\iota_{\partial_t}\dd$ 及 $\frac{\dd}{\dd t}i_t^*\omega=i_t^*\mathcal L_{\partial_t}\omega$，可验证 $\dd h+h\dd=i_1^*-i_0^*$，即 $h$ 是链同伦。若 $H:M\times[0,1]\to N$ 是从 $F$ 到 $G$ 的同伦，则 $G^*-F^*=(i_1^*-i_0^*)H^*=\dd(hH^*)+(hH^*)\dd$，在闭形式上右边是恰当形式。

**推论（Poincaré 引理）** 若 $U\subset\R^n$ 是星形开集（更一般地，$M$ 可缩），则

$$H^k(U)=\begin{cases}\R,&k=0,\\0,&k\ge1.\end{cases}$$

即可缩区域上的闭形式（$k\ge1$）都恰当。对 $1$-形式，原函数可显式写出：以原点为星形中心时 $f(x)=\int_0^1\omega_i(tx)\,x^i\,\dd t$。

同伦不变性把计算大大简化：$\R^n\setminus\{0\}\simeq S^{n-1}$，开 Möbius 带 $\simeq S^1$，$M\times\R\simeq M$。

## Mayer–Vietoris 序列

设 $M=U\cup V$，$U,V$ 是开集。限制映射给出复形的短正合列

$$0\to\Omega^k(M)\xrightarrow{\ \omega\mapsto(\omega|_U,\,\omega|_V)\ }\Omega^k(U)\oplus\Omega^k(V)\xrightarrow{\ (\alpha,\beta)\mapsto\alpha|_{U\cap V}-\beta|_{U\cap V}\ }\Omega^k(U\cap V)\to0.$$

唯一不显然的是右端的满射性，它来自单位分解：取从属于 $\{U,V\}$ 的 $\{\rho_U,\rho_V\}$，对 $\omega\in\Omega^k(U\cap V)$，$\rho_V\omega$ 可零延拓到 $U$，$\rho_U\omega$ 可零延拓到 $V$，而 $(\rho_V\omega)-(-\rho_U\omega)=\omega$。由同调代数的基本定理（蛇引理）得到长正合列：

$$\cdots\to H^k(M)\to H^k(U)\oplus H^k(V)\to H^k(U\cap V)\xrightarrow{\ \delta\ }H^{k+1}(M)\to\cdots$$

连接同态可具体写成 $\delta[\omega]=[\dd\rho_V\wedge\omega]$（零延拓到 $M$）。

## 常用结果

| 流形 | Betti 数 | 备注 |
| --- | --- | --- |
| $\R^n$ | $b_0=1$，其余为 $0$ | Poincaré 引理 |
| $S^n$（$n\ge1$） | $b_0=b_n=1$，其余为 $0$ | 例 1 |
| $T^n$ | $b_k=\binom nk$ | $H^*(T^n)$ 由 $\dd x^1,\dots,\dd x^n$ 生成的外代数 |
| 亏格 $g$ 的闭定向曲面 | $1,\ 2g,\ 1$ | $\chi=2-2g$ |
| $\mathbb{CP}^n$ | $b_0=b_2=\cdots=b_{2n}=1$，奇数阶为 $0$ | 环结构 $\R[a]/(a^{n+1})$，$\deg a=2$ |
| $\mathbb{RP}^n$ | $b_0=1$；$b_n=1$ 当且仅当 $n$ 为奇数；其余为 $0$ | 实系数看不到挠 |
| $\R^n$ 挖去 $m$ 个点（$n\ge2$） | $b_0=1$，$b_{n-1}=m$ | |

**最高次上同调。** 设 $M$ 是连通的 $n$ 维流形（无边）。

- 若 $M$ 紧且可定向，则积分 $[\omega]\mapsto\int_M\omega$ 给出同构 $H^n(M)\cong\R$（由 Stokes 定理它良定义）；
- 若 $M$ 非紧或不可定向，则 $H^n(M)=0$。

**Künneth 公式**（上同调有限维时）：$H^k(M\times N)\cong\bigoplus_{i+j=k}H^i(M)\otimes H^j(N)$，由 $\alpha\otimes\beta\mapsto\pi_M^*\alpha\wedge\pi_N^*\beta$ 给出。例如 $b_k(T^n)=\binom nk$。

**Poincaré 对偶**（紧、定向、无边）：配对 $H^k(M)\times H^{n-k}(M)\to\R$，$([\alpha],[\beta])\mapsto\int_M\alpha\wedge\beta$ 非退化，因此 $b_k=b_{n-k}$。

## de Rham 定理

每个闭 $k$-形式 $\omega$ 可以在光滑的 $k$ 维闭链 $c$（例如闭的定向 $k$ 维子流形）上积分，由 Stokes 定理，$\int_c\omega$ 只依赖于 $[\omega]\in H^k_{\mathrm{dR}}(M)$ 和 $c$ 的同调类。这给出**积分映射**（周期映射）

$$I:H^k_{\mathrm{dR}}(M)\to\operatorname{Hom}(H_k(M;\R),\R)=H^k_{\mathrm{sing}}(M;\R).$$

**定理（de Rham）** 对任何光滑流形 $M$，$I$ 是同构，并且把楔积对应到杯积。

通俗地说：**闭形式是恰当的，当且仅当它在所有闭链上的积分（周期）都为零**；在 $H_k(M;\R)$ 的一组基上任意指定周期，都能由某个闭形式实现。

**证明梗概** 称 $M$ 是“de Rham 的”如果 $I$ 对它是同构。(1) 凸开集是 de Rham 的：两边都由 Poincaré 引理算得（只有 $H^0=\R$）。(2) 若 $U,V,U\cap V$ 是 de Rham 的，则 $U\cup V$ 也是：两种上同调各有 Mayer–Vietoris 长正合列，$I$ 与之交换，用五引理。(3) 任何流形有“好覆盖”（任意有限交为空或可缩，例如由测地凸球组成）；对有有限好覆盖的流形按开集个数归纳。(4) 一般情形再用一次不交并与穷竭论证。

推论：de Rham 上同调是同伦不变量，甚至只依赖于 $M$ 的拓扑；紧流形的 Betti 数有限。

# 例题

## 例 1：用 Mayer–Vietoris 计算球面的上同调

证明：对 $n\ge1$，$H^k(S^n)=\R$（$k=0,n$），其余为 $0$。

### 解

取 $U=S^n\setminus\{\text{北极}\}$，$V=S^n\setminus\{\text{南极}\}$。球极投影说明 $U\cong V\cong\R^n$（可缩），$U\cap V\cong\R^n\setminus\{0\}\simeq S^{n-1}$。

**$n=1$。** $U\cap V$ 是两段不相交的开弧，$H^0(U\cap V)=\R^2$，高阶为零。序列

$$0\to H^0(S^1)\to H^0(U)\oplus H^0(V)\to H^0(U\cap V)\to H^1(S^1)\to H^1(U)\oplus H^1(V)=0$$

的维数是 $1,2,2,b_1$。正合列的维数交错和为零：$1-2+2-b_1=0$，得 $b_1=1$。

**$n\ge2$，归纳。** 此时 $U\cap V$ 连通。序列的开头是 $0\to\R\to\R^2\to\R\to H^1(S^n)\to0$，交错和 $1-2+1-b_1=0$ 给出 $H^1(S^n)=0$。对 $k\ge2$，

$$0=H^{k-1}(U)\oplus H^{k-1}(V)\to H^{k-1}(U\cap V)\xrightarrow{\ \delta\ }H^k(S^n)\to H^k(U)\oplus H^k(V)=0,$$

所以 $H^k(S^n)\cong H^{k-1}(S^{n-1})$。由归纳假设，右边仅当 $k-1=n-1$ 时为 $\R$（注意 $k-1\ge1$），其余为零。归纳完成。

## 例 2：判断一个闭形式是否恰当

在 $M=\R^2\setminus\{0\}$ 上令 $\omega=\dfrac{(x-y)\,\dd x+(x+y)\,\dd y}{x^2+y^2}$。它是闭的吗？是恰当的吗？求它在 $H^1(M)$ 中的类。

### 解

**拆开。** 分子重排：

$$\omega=\frac{x\,\dd x+y\,\dd y}{x^2+y^2}+\frac{x\,\dd y-y\,\dd x}{x^2+y^2}=\dd\Big(\tfrac12\ln(x^2+y^2)\Big)+\dd\theta.$$

第一项是整体定义的光滑函数的微分，恰当；第二项是闭的角度形式。所以 $\omega$ 闭。

**用周期判断。** $M\simeq S^1$，$H^1(M)=\R$，一个闭 $1$-形式恰当当且仅当它沿单位圆的积分为零。$\int_{S^1}\omega=0+2\pi=2\pi\ne0$，所以 $\omega$ 不恰当，且 $[\omega]=[\dd\theta]$ 是 $H^1(M)$ 的生成元。

一般地，$M$ 上每个闭 $1$-形式都可唯一写成 $c\,\dd\theta+\dd f$，其中 $c=\frac1{2\pi}\int_{S^1}\omega$。

## 例 3：环面的上同调类

在 $T^2=\R^2/\Z^2$ 上，$\dd x$、$\dd y$、$\dd x\wedge\dd y$ 是整体定义的闭形式。证明 $[\dd x],[\dd y]$ 在 $H^1(T^2)$ 中线性无关，且 $[\dd x\wedge\dd y]\ne0$。

### 解

坐标 $x,y$ 不是 $T^2$ 上的整体函数（只定义到整数），但它们的微分在平移 $\Z^2$ 下不变，是整体形式；显然闭。

**$H^1$。** 设 $a\,\dd x+b\,\dd y=\dd f$，$f\in C^\infty(T^2)$。在圆周 $C_1=\{y=0\}$ 上积分：左边为 $a$，右边由 Stokes 定理为 $0$，故 $a=0$；在 $C_2=\{x=0\}$ 上积分得 $b=0$。所以两个类线性无关，$b_1\ge2$。

**$H^2$。** $\int_{T^2}\dd x\wedge\dd y=1\ne0$，而恰当 $2$-形式在闭曲面上积分为零，所以 $[\dd x\wedge\dd y]\ne0$。

结合 Künneth 公式 $b_k(T^2)=\binom2k$ 知这些类恰好构成基：$H^*(T^2)$ 是两个一次生成元上的外代数，并且 $[\dd x]\wedge[\dd y]\ne0$。

# 易错点

- 把 Poincaré 引理当成整体结论。它只对可缩区域保证“闭 $\Rightarrow$ 恰当”，一般区域上是否成立取决于 $H^k_{\mathrm{dR}}$；在 $\R^2\setminus\{0\}$、环面上都有闭而不恰当的形式。
- 认为 $\dd\theta$ 是恰当的，因为它“写成了 $\dd$ 某个东西”。$\theta$ 不是整体定义的光滑函数，$\dd\theta$ 只是一个记号。
- 用 Mayer–Vietoris 时忘记检查 $U\cap V$ 的连通分支数。算 $S^1$ 时 $U\cap V$ 有两个分支，$H^0(U\cap V)=\R^2$，这正是 $H^1(S^1)$ 的来源。
- 以为 Betti 数相同的流形上同调环也相同。$S^2\times S^4$ 与 $\mathbb{CP}^3$ 的 Betti 数都是 $1,0,1,0,1,0,1$，但前者二次类的平方为零，后者不为零。
- 认为实系数上同调能区分一切。$\mathbb{RP}^2$ 的 de Rham 上同调与一个点相同，它的拓扑信息（$\pi_1=\Z/2$）是挠的，实系数看不到。

# 题库

## [fill] 难度2
$4$ 维环面 $T^4$ 的第二 Betti 数 $b_2(T^4)=$ ____。

= 6

### 解析
$H^*(T^n)$ 是由 $[\dd x^1],\dots,[\dd x^n]$ 生成的外代数，$b_k=\binom nk$。所以 $b_2(T^4)=\binom42=6$，基为 $[\dd x^i\wedge\dd x^j]$（$i<j$）。

## [choice] 难度2
下列流形中，$H^1_{\mathrm{dR}}$ 不为零的是

- ( ) $S^2$
- ( ) $\mathbb{RP}^2$
- (x) $T^2$
- ( ) $\R^3\setminus\{0\}$

### 解析
$T^2$ 上 $[\dd x],[\dd y]$ 线性无关，$b_1=2$。$S^2$ 的 $b_1=0$；$\R^3\setminus\{0\}$ 同伦等价于 $S^2$，$b_1$ 也是 $0$；$\mathbb{RP}^2$ 的实系数上同调只有 $H^0=\R$（它的一维“洞”是 $2$-挠的，在实系数下消失）。

## [tf] 难度2
在 $\R^2\setminus\{0\}$ 上，每个闭的 $1$-形式都是恰当的。

= 错

### 解析
$\dd\theta=\frac{x\,\dd y-y\,\dd x}{x^2+y^2}$ 是闭的，但 $\int_{S^1}\dd\theta=2\pi\ne0$，而恰当形式沿闭曲线的积分为零。$H^1(\R^2\setminus\{0\})=\R\ne0$。Poincaré 引理要求区域可缩。

## [fill] 难度3
设 $M$ 是 $\R^2$ 挖去 $3$ 个不同的点。则 $\dim H^1_{\mathrm{dR}}(M)=$ ____。

= 3

### 解析
$M$ 同伦等价于 $3$ 个圆周的一点并（花束）。绕每个洞的角度形式 $\dd\theta_i$ 给出 $3$ 个线性无关的类（分别在绕第 $j$ 个洞的小圆上积分得 $2\pi\delta_{ij}$），并且它们张成 $H^1$。也可以用 Mayer–Vietoris 对洞的个数归纳：每多挖一个点，$b_1$ 增加 $1$。

## [tf] 难度3
设 $M$ 是紧、连通、不可定向的 $n$ 维光滑流形（无边），则 $H^n_{\mathrm{dR}}(M)=0$。

= 对

### 解析
连通 $n$ 维流形的最高次上同调当且仅当紧且可定向时为 $\R$，否则为零。例如 $\mathbb{RP}^2$、Klein 瓶的 $H^2=0$。直观上，$H^n$ 的生成元应由体积形式给出，而不可定向流形上没有处处非零的 $n$-形式；严格证明可通过定向二重覆叠：$M$ 上的 $n$-形式拉回到覆叠上后在反定向的覆叠变换下不变，故积分为零、从而恰当，再平均化下降回 $M$。

## [fill] 难度4
设流形 $M=U\cup V$，其中 $U$、$V$ 是可缩的开集，$U\cap V$ 恰有 $3$ 个连通分支且每个分支都可缩。则 $\dim H^1_{\mathrm{dR}}(M)=$ ____。

= 2

### 解析
$U,V$ 连通且相交，故 $M$ 连通，$H^0(M)=\R$。Mayer–Vietoris 序列的开头是

$$0\to H^0(M)\to H^0(U)\oplus H^0(V)\to H^0(U\cap V)\to H^1(M)\to H^1(U)\oplus H^1(V)=0,$$

各项维数为 $1,\ 2,\ 3,\ b_1$。正合列维数的交错和为零：$1-2+3-b_1=0$，所以 $b_1=2$。（对比 $S^1$：交集有 $2$ 个分支，$b_1=1$。）

## [multi] 难度4
下列各对流形中，各阶 Betti 数全部相同（即 de Rham 上同调作为分次向量空间同构）的有

- (x) $\R^3\setminus\{0\}$ 与 $S^2$
- (x) 开 Möbius 带与 $S^1$
- (x) $S^2\times S^4$ 与 $\mathbb{CP}^3$
- ( ) $S^2$ 与 $T^2$
- ( ) $\mathbb{RP}^2$ 与 $S^2$

### 解析
$\R^3\setminus\{0\}$ 形变收缩到 $S^2$，开 Möbius 带形变收缩到中心圆，由同伦不变性上同调相同。$S^2\times S^4$ 由 Künneth 公式得 Betti 数 $1,0,1,0,1,0,1$，与 $\mathbb{CP}^3$ 相同（但环结构不同）。$S^2$ 的 $b_1=0$ 而 $T^2$ 的 $b_1=2$。$\mathbb{RP}^2$ 不可定向，$b_2=0$，而 $b_2(S^2)=1$。

## [open] 难度4
设 $M$ 是紧的可定向 $n$ 维光滑流形（无边，非空，$n\ge1$）。证明 $H^n_{\mathrm{dR}}(M)\ne0$，并由此推出 $M$ 不可缩。

### 解析
取定向，并取一个正定向的体积形式 $\mu\in\Omega^n(M)$（可定向流形上存在处处非零的 $n$-形式）。$\mu$ 是最高次形式，自动闭。在每张正定向图卡里 $\mu=f\,\dd x^1\wedge\cdots\wedge\dd x^n$，$f>0$，故由积分的定义（单位分解）$\int_M\mu>0$。

若 $\mu=\dd\eta$ 恰当，由 Stokes 定理（$M$ 紧且 $\partial M=\varnothing$）得 $\int_M\mu=\int_{\partial M}\eta=0$，矛盾。所以 $[\mu]\ne0$，$H^n(M)\ne0$。

若 $M$ 可缩，由同伦不变性 $H^k(M)\cong H^k(\text{点})=0$ 对一切 $k\ge1$ 成立，与 $H^n(M)\ne0$（$n\ge1$）矛盾。所以 $M$ 不可缩。特别地，球面、环面等闭流形都不可缩。

## [open] 难度5
已知 $H^*_{\mathrm{dR}}(\mathbb{CP}^3)\cong\R[a]/(a^4)$，其中 $a\in H^2$。证明：$S^2\times S^4$ 与 $\mathbb{CP}^3$ 的各阶 Betti 数相同，但它们的 de Rham 上同调环不同构，因此两个流形不同伦等价。

### 解析
**Betti 数。** $\mathbb{CP}^3$ 的上同调以 $1,a,a^2,a^3$ 为基，Betti 数为 $1,0,1,0,1,0,1$。由 Künneth 公式，$H^*(S^2\times S^4)=H^*(S^2)\otimes H^*(S^4)$，$S^2$ 贡献次数 $0,2$，$S^4$ 贡献次数 $0,4$，乘积在次数 $0,2,4,6$ 各有一维，Betti 数同样是 $1,0,1,0,1,0,1$。

**环结构。** 记 $\pi_1:S^2\times S^4\to S^2$ 为投影，$\sigma$ 为 $S^2$ 的面积形式，$x=\pi_1^*[\sigma]\in H^2(S^2\times S^4)$。由 Künneth 公式 $H^2(S^2\times S^4)$ 是一维的，由 $x$ 张成。而

$$x\wedge x=\pi_1^*[\sigma\wedge\sigma]=0,$$

因为 $\sigma\wedge\sigma$ 是 $2$ 维流形 $S^2$ 上的 $4$-形式，恒为零。于是 $H^2(S^2\times S^4)$ 中每个元素 $cx$ 的平方都是零。

在 $\mathbb{CP}^3$ 中，$H^2$ 由 $a$ 张成，且 $a^2\ne0$（它是 $H^4$ 的生成元）。

若存在分次环同构 $\phi:H^*(\mathbb{CP}^3)\to H^*(S^2\times S^4)$，则 $\phi(a)\in H^2$ 非零，$\phi(a)^2=\phi(a^2)\ne0$，与上面“二次类的平方全为零”矛盾。所以两个上同调环不同构。

**结论。** 同伦等价诱导上同调环的同构（拉回是环同态，且互逆的同伦等价诱导互逆的映射），所以 $S^2\times S^4$ 与 $\mathbb{CP}^3$ 不同伦等价。可见环结构是比 Betti 数更精细的不变量。
