---
id: g-dm-hodge
summary: 用度量在每个 de Rham 上同调类中选出唯一的调和代表，得到 Hodge 分解与 Poincaré 对偶。
---

# 直觉

一个 de Rham 上同调类不是一个形式，而是一大族形式：$\omega,\ \omega+\dd\eta_1,\ \omega+\dd\eta_2,\dots$ 都代表同一个类。有没有办法从中挑出一个“最好的”代表？线性代数里，商空间 $V/W$ 的元素可以用 $W$ 的正交补里的向量来代表——只要 $V$ 上有内积。流形上的内积来自黎曼度量：它让我们能量一个形式的“总能量” $\|\omega\|^2=\int_M|\omega|^2\,\dd V$。于是自然的候选就是同类中**能量最小**的那个。

做变分可以发现，能量最小的代表满足一个微分方程：它既闭（$\dd\omega=0$）又“余闭”（$\delta\omega=0$），等价于 $\Delta\omega=0$，称为调和形式。这像极了静电学：给定边界条件（这里是给定上同调类），能量最小的场满足 Laplace 方程。平坦环面上，调和形式就是常系数的 $\dd x^{i_1}\wedge\cdots\wedge\dd x^{i_k}$；其余的闭形式都是它们加上“涨落” $\dd\eta$。

Hodge 定理断言：紧流形上每个上同调类里**恰好有一个**调和形式。这句话把拓扑（Betti 数）变成了分析（椭圆方程解空间的维数），是二十世纪几何最有成效的想法之一。它立刻给出 Poincaré 对偶；配合曲率，它还能证明“正 Ricci 曲率的流形上没有调和 $1$-形式”这类消没定理；在复几何中它发展成 Kähler 流形的 Hodge 分解。

# 讲解

全节设 $(M,g)$ 是 $n$ 维**定向**黎曼流形；涉及积分与分解定理时设 $M$ **紧致无边**。

## 形式的内积与 Hodge 星算子

度量 $g$ 在 $T_p^*M$ 上诱导内积，进而在 $\Lambda^kT_p^*M$ 上诱导内积：若 $e^1,\dots,e^n$ 是正定向的标准正交余标架，则 $\{e^{i_1}\wedge\cdots\wedge e^{i_k}\}_{i_1<\cdots<i_k}$ 是标准正交基。体积形式为 $\mathrm{vol}=e^1\wedge\cdots\wedge e^n$。

**定义** **Hodge 星算子** $*:\Lambda^kT_p^*M\to\Lambda^{n-k}T_p^*M$ 是由下式唯一确定的线性映射：

$$\alpha\wedge*\beta=\langle\alpha,\beta\rangle\,\mathrm{vol}\qquad(\alpha,\beta\in\Lambda^k).$$

在标准正交基上，$*(e^{i_1}\wedge\cdots\wedge e^{i_k})=\varepsilon\,e^{j_1}\wedge\cdots\wedge e^{j_{n-k}}$，其中 $\{j\}$ 是 $\{i\}$ 的补集，$\varepsilon$ 是排列 $(i_1,\dots,i_k,j_1,\dots,j_{n-k})$ 的符号。性质：

- $*1=\mathrm{vol}$，$*\mathrm{vol}=1$；
- $*$ 是等距：$\langle*\alpha,*\beta\rangle=\langle\alpha,\beta\rangle$；
- $**=(-1)^{k(n-k)}$（作用在 $k$-形式上）。

| $\R^3$（标准定向） | |
| --- | --- |
| $*\dd x=\dd y\wedge\dd z$ | $*(\dd y\wedge\dd z)=\dd x$ |
| $*\dd y=\dd z\wedge\dd x$ | $*(\dd z\wedge\dd x)=\dd y$ |
| $*\dd z=\dd x\wedge\dd y$ | $*(\dd x\wedge\dd y)=\dd z$ |

$*$ 依赖度量和定向：定向反过来，$*$ 变号。

## $L^2$ 内积与余微分

在 $\Omega^k(M)$ 上定义 $L^2$ 内积

$$(\alpha,\beta)=\int_M\langle\alpha,\beta\rangle\,\mathrm{vol}=\int_M\alpha\wedge*\beta.$$

**定义** **余微分** $\delta:\Omega^k(M)\to\Omega^{k-1}(M)$，

$$\delta=(-1)^{n(k+1)+1}*\dd*.$$

**命题** $\delta$ 是 $\dd$ 的形式伴随：对 $\alpha\in\Omega^{k-1}$，$\beta\in\Omega^k$，

$$(\dd\alpha,\beta)=(\alpha,\delta\beta).$$

证明：$\dd(\alpha\wedge*\beta)=\dd\alpha\wedge*\beta+(-1)^{k-1}\alpha\wedge\dd*\beta$，在闭流形上积分，左边由 Stokes 定理为零；再用 $**=\pm1$ 把 $\dd*\beta$ 改写成 $*(*\dd*\beta)$，符号凑起来正是定义中的 $(-1)^{n(k+1)+1}$。

显然 $\delta^2=0$。$n$ 为偶数时 $\delta=-*\dd*$。对 $1$-形式 $\omega=\omega_i\,\dd x^i$，$\delta\omega=-\nabla^i\omega_i$ 是对应向量场散度的相反数。满足 $\delta\omega=0$ 的形式称为**余闭**的。

## Hodge Laplace 算子与调和形式

**定义** $\Delta=\dd\delta+\delta\dd:\Omega^k(M)\to\Omega^k(M)$，称为 **Hodge Laplace 算子**（Laplace–de Rham 算子）。

- 在函数上 $\Delta f=\delta\dd f=-\operatorname{div}\operatorname{grad}f$，是“黎曼度量与 Levi-Civita 联络”中定义的 Laplace–Beltrami 算子（Hessian 的迹）的**相反数**（几何学家的符号约定，使 $\Delta$ 非负）。在 $\R^n$ 上 $\Delta(f\,\dd x^I)=-\big(\sum_i\partial_i^2f\big)\dd x^I$。
- $\Delta$ 与 $\dd$、$\delta$、$*$ 都交换。
- 自伴且非负：$(\Delta\alpha,\beta)=(\alpha,\Delta\beta)$，

$$(\Delta\omega,\omega)=\|\dd\omega\|^2+\|\delta\omega\|^2\ge0.$$

满足 $\Delta\omega=0$ 的形式称为**调和形式**，全体记作 $\mathcal H^k(M)$。由上式立刻得到：

**命题** 在紧定向黎曼流形上，$\omega$ 调和当且仅当 $\dd\omega=0$ 且 $\delta\omega=0$。

（非紧时不成立：$\R$ 上的函数 $x$ 满足 $\Delta x=0$ 但 $\dd x\ne0$。）

## Hodge 分解定理

**定理（Hodge）** 设 $M$ 是紧致定向的黎曼流形（无边）。则

1. $\mathcal H^k(M)$ 是有限维的；
2. 有 $L^2$-正交直和分解

$$\Omega^k(M)=\mathcal H^k(M)\oplus\dd\,\Omega^{k-1}(M)\oplus\delta\,\Omega^{k+1}(M);$$

3. 每个 de Rham 上同调类中有唯一的调和代表，即自然映射 $\mathcal H^k(M)\to H^k_{\mathrm{dR}}(M)$ 是同构；
4. 调和代表是该类中 $L^2$ 范数最小的唯一元素。

**证明梗概** 三个子空间两两正交是形式计算：$(\dd\alpha,\delta\beta)=(\dd\dd\alpha,\beta)=0$；调和形式既闭又余闭，故与 $\dd\alpha$、$\delta\beta$ 都正交。难点是它们**张成**整个 $\Omega^k$，等价于：对每个与 $\mathcal H^k$ 正交的 $\eta$，方程 $\Delta\omega=\eta$ 有光滑解。这是椭圆理论的结论：$\Delta$ 是二阶椭圆算子（主符号为 $|\xi|^2\,\mathrm{id}$），在紧流形上

- 有椭圆估计 $\|\omega\|_{H^{s+2}}\le C(\|\Delta\omega\|_{H^s}+\|\omega\|_{L^2})$ 与正则性（弱解光滑）；
- 结合 Rellich 紧嵌入，$\Delta$ 是 Fredholm 的自伴算子：核有限维，值域闭，$L^2=\ker\Delta\oplus\operatorname{im}\Delta$。

于是存在 Green 算子 $G$（$\Delta$ 在 $(\mathcal H^k)^\perp$ 上的逆），任意 $\omega$ 可写成

$$\omega=H\omega+\Delta G\omega=H\omega+\dd(\delta G\omega)+\delta(\dd G\omega),$$

$H$ 是到 $\mathcal H^k$ 的正交投影。由分解推 (3)(4) 是纯代数的（见题库）。

## 拓扑推论

- **有限性**：紧流形的 Betti 数 $b_k=\dim\mathcal H^k$ 有限。
- **Poincaré 对偶**：因 $*\Delta=\Delta*$，$*:\mathcal H^k\to\mathcal H^{n-k}$ 是同构，故 $b_k=b_{n-k}$。并且配对 $H^k\times H^{n-k}\to\R$，$([\alpha],[\beta])\mapsto\int_M\alpha\wedge\beta$ 非退化：对非零类取调和代表 $\omega$，则 $*\omega$ 闭且 $\int\omega\wedge*\omega=\|\omega\|^2>0$。
- 奇数维紧定向流形的 Euler 示性数为零（例 3）。
- 调和形式的空间依赖度量，但其维数是拓扑不变量。调和形式的楔积一般**不**调和。

## Bochner 技巧

把 Hodge Laplace 算子与联络的“粗 Laplace 算子” $\nabla^*\nabla$ 比较，差是一个由曲率给出的零阶项（Weitzenböck 公式）。对 $1$-形式：

$$\Delta\omega=\nabla^*\nabla\omega+Ric(\omega^\sharp,\cdot).$$

对调和 $1$-形式 $\omega$ 与自己配对并积分：

$$0=(\Delta\omega,\omega)=\|\nabla\omega\|^2+\int_MRic(\omega^\sharp,\omega^\sharp)\,\dd V.$$

**定理（Bochner）** 设 $M$ 是连通的紧定向黎曼流形。

- 若 $Ric\ge0$，则每个调和 $1$-形式都平行（$\nabla\omega=0$），因此 $b_1(M)\le n$；
- 若 $Ric\ge0$ 且在某一点 $Ric>0$，则 $b_1(M)=0$。

平坦环面 $T^n$ 取到 $b_1=n$。$b_1=0$ 这一结论与 Bonnet–Myers 定理（$\pi_1$ 有限）相容，但证明方法完全不同：这是“曲率 $\Rightarrow$ 消没”的原型，同样的手法在复几何中给出 Kodaira 消没定理。

# 例题

## 例 1：$\R^3$ 中的星算子与向量分析

在 $\R^3$ 中把向量场 $F=(F_1,F_2,F_3)$ 与 $1$-形式 $\omega_F=F_1\,\dd x+F_2\,\dd y+F_3\,\dd z$ 等同。用 $\dd$ 和 $*$ 表示旋度与散度，并验证函数上 $\Delta f=-(f_{xx}+f_{yy}+f_{zz})$。

### 解

**旋度。** $\dd\omega_F=(\partial_yF_3-\partial_zF_2)\,\dd y\wedge\dd z+(\partial_zF_1-\partial_xF_3)\,\dd z\wedge\dd x+(\partial_xF_2-\partial_yF_1)\,\dd x\wedge\dd y$。对它取 $*$（按上表逐项替换）得 $*\dd\omega_F=\omega_{\operatorname{curl}F}$。

**散度。** $*\omega_F=F_1\,\dd y\wedge\dd z+F_2\,\dd z\wedge\dd x+F_3\,\dd x\wedge\dd y$，$\dd(*\omega_F)=(\partial_xF_1+\partial_yF_2+\partial_zF_3)\,\dd x\wedge\dd y\wedge\dd z$，所以 $*\dd*\omega_F=\operatorname{div}F$。

**余微分的符号。** $n=3$，$k=1$：$(-1)^{n(k+1)+1}=(-1)^{7}=-1$，故 $\delta\omega_F=-*\dd*\omega_F=-\operatorname{div}F$。

**Laplace 算子。** 对函数 $f$，$\delta f=0$（没有 $-1$ 次形式），所以

$$\Delta f=\delta\dd f=-\operatorname{div}(\operatorname{grad}f)=-(f_{xx}+f_{yy}+f_{zz}).$$

顺带看到 $\dd^2=0$ 同时编码了 $\operatorname{curl}\operatorname{grad}=0$ 与 $\operatorname{div}\operatorname{curl}=0$。

## 例 2：平坦环面上的 Hodge 分解

在 $T^2=\R^2/(2\pi\Z)^2$ 上取平坦度量 $\dd x^2+\dd y^2$ 和定向 $\dd x\wedge\dd y$。求 $\mathcal H^1(T^2)$，并写出 $\omega=(1+\cos x+\cos y)\,\dd x+2\,\dd y$ 的 Hodge 分解。

### 解

**调和形式。** 平坦度量下 $\Delta(a\,\dd x+b\,\dd y)=(\Delta a)\,\dd x+(\Delta b)\,\dd y$，其中 $\Delta a=-(a_{xx}+a_{yy})$。紧流形上的调和函数是常数（$0=(\Delta a,a)=\|\dd a\|^2$），所以

$$\mathcal H^1(T^2)=\{a\,\dd x+b\,\dd y:a,b\in\R\},\qquad\dim=2=b_1(T^2).$$

**分解 $\omega$。** 把系数按“平均值 + 涨落”拆开：

$$\omega=\underbrace{(\dd x+2\,\dd y)}_{\text{调和}}+\underbrace{\cos x\,\dd x}_{\text{恰当}}+\underbrace{\cos y\,\dd x}_{\text{余恰当}}.$$

- $\cos x\,\dd x=\dd(\sin x)$，$\sin x$ 是 $T^2$ 上的光滑函数。
- $\cos y\,\dd x$ 不闭（$\dd(\cos y\,\dd x)=\sin y\,\dd x\wedge\dd y$）。验证它是余恰当的：取 $\beta=\sin y\,\dd x\wedge\dd y$。$n=2,k=2$ 时 $\delta=-*\dd*$；$*\beta=\sin y$，$\dd(\sin y)=\cos y\,\dd y$，$*\dd y=-\dd x$（因为 $\dd y\wedge*\dd y$ 应等于 $\dd x\wedge\dd y$），所以 $\delta\beta=-(-\cos y\,\dd x)=\cos y\,\dd x$。

于是 $\omega=(\dd x+2\,\dd y)+\dd(\sin x)+\delta(\sin y\,\dd x\wedge\dd y)$。三部分两两 $L^2$-正交（例如 $\int_{T^2}\cos x\cdot1\,\dd x\,\dd y=0$）。

## 例 3：奇数维流形的 Euler 示性数

证明：紧致、定向、奇数维的流形 $M$ 满足 $\chi(M)=0$。

### 解

设 $n=\dim M=2m+1$。任取一个黎曼度量，由 Hodge 定理和 $*:\mathcal H^k\cong\mathcal H^{n-k}$ 得 $b_k=b_{n-k}$。在

$$\chi(M)=\sum_{k=0}^n(-1)^kb_k$$

中把 $k$ 与 $n-k$ 配对：因 $n$ 是奇数，$k$ 与 $n-k$ 奇偶性相反，$(-1)^kb_k+(-1)^{n-k}b_{n-k}=(-1)^k(b_k-b_{n-k})=0$。$k=0,\dots,m$ 与 $k=m+1,\dots,n$ 恰好两两配对，没有落单的中间项。所以 $\chi(M)=0$。

例如 $S^3$：$1-0+0-1=0$；$T^3$：$1-3+3-1=0$。度量只是工具，结论与度量无关。

# 易错点

- 忘记 $*$、$\delta$、$\Delta$ 都依赖度量（$*$ 还依赖定向）。上同调类是拓扑的，调和代表是几何的；换一个度量，调和形式空间作为 $\Omega^k$ 的子空间一般会变，只有维数不变。
- 把“调和 $\Leftrightarrow$ 闭且余闭”用到非紧流形上。证明用到分部积分没有边界项；$\R$ 上的 $f(x)=x$ 调和而不闭。
- 余微分的符号记错。$\delta=(-1)^{n(k+1)+1}*\dd*$；偶数维时恒为 $-*\dd*$，奇数维时符号随 $k$ 变化。
- 混淆两种 Laplace 算子的符号。Hodge Laplace 算子在函数上是 $-\operatorname{div}\operatorname{grad}$，谱非负；分析里常用的 $\sum\partial_i^2$ 与它差一个负号。
- 认为两个调和形式的楔积仍然调和。一般不对（高亏格曲面上就有反例）；在平坦环面、紧对称空间等特殊情形才成立。

# 题库

## [choice] 难度2
在 $\R^3$（欧氏度量，标准定向 $\dd x\wedge\dd y\wedge\dd z$）中，$*(\dd x\wedge\dd z)$ 等于

- ( ) $\dd y$
- (x) $-\dd y$
- ( ) $\dd x$
- ( ) $-\dd z$

### 解析
$(z,x,y)$ 是 $(x,y,z)$ 的偶排列，所以 $*(\dd z\wedge\dd x)=\dd y$；而 $\dd x\wedge\dd z=-\dd z\wedge\dd x$，故 $*(\dd x\wedge\dd z)=-\dd y$。也可按定义验证：$(\dd x\wedge\dd z)\wedge(-\dd y)=-\dd x\wedge\dd z\wedge\dd y=\dd x\wedge\dd y\wedge\dd z$，恰为 $|\dd x\wedge\dd z|^2\,\mathrm{vol}$。漏掉负号是最常见的错误。

## [fill] 难度2
在 $4$ 维定向黎曼流形上，对 $1$-形式 $\alpha$ 有 $**\alpha=c\,\alpha$，其中常数 $c=$ ____。

= -1

### 解析
$**=(-1)^{k(n-k)}$。$n=4$，$k=1$：$(-1)^{1\times3}=-1$。对比：$4$ 维时 $2$-形式上 $**=(-1)^{4}=+1$，这使得 $2$-形式可以分解为自对偶与反自对偶两部分。

## [tf] 难度2
在紧致定向的黎曼流形（无边）上，每个调和形式都是闭形式。

= 对

### 解析
$0=(\Delta\omega,\omega)=(\dd\delta\omega,\omega)+(\delta\dd\omega,\omega)=\|\delta\omega\|^2+\|\dd\omega\|^2$，两个非负项之和为零，故 $\dd\omega=0$ 且 $\delta\omega=0$。这里用到紧性（分部积分没有边界项）。

## [tf] 难度3
在紧致定向的黎曼流形上，两个调和形式的楔积一定是调和形式。

= 错

### 解析
反例：取亏格 $g\ge2$ 的闭曲面及任一度量，$\alpha$ 是非零调和 $1$-形式，则 $*\alpha$ 也调和。$\alpha\wedge*\alpha=|\alpha|^2\,\mathrm{vol}$。$2$-形式 $f\,\mathrm{vol}$ 调和当且仅当 $f$ 是常数；但 $\chi=2-2g\ne0$ 时任何 $1$-形式都有零点，所以 $|\alpha|^2$ 有零点而不恒为零，不是常数。楔积保持“闭”，却不保持“余闭”。

## [fill] 难度3
设 $M$ 是紧致、连通、定向的 $4$ 维流形，$b_1(M)=2$，Euler 示性数 $\chi(M)=6$。则 $b_2(M)=$ ____。

= 8

### 解析
连通给出 $b_0=1$；Poincaré 对偶给出 $b_4=b_0=1$，$b_3=b_1=2$。于是 $\chi=1-2+b_2-2+1=b_2-2=6$，$b_2=8$。

## [multi] 难度3
设 $M$ 是紧致定向的黎曼流形（无边），$\Delta=\dd\delta+\delta\dd$。下列说法正确的有

- (x) $\Delta$ 关于 $L^2$ 内积自伴，且 $(\Delta\omega,\omega)\ge0$
- (x) $*\Delta=\Delta*$
- (x) $\Delta\omega=0$ 当且仅当 $\dd\omega=0$ 且 $\delta\omega=0$
- ( ) 调和 $k$-形式空间的维数依赖于黎曼度量的选取
- ( ) 每个闭形式都是调和形式

### 解析
$\delta$ 是 $\dd$ 的伴随，所以 $\Delta$ 自伴且 $(\Delta\omega,\omega)=\|\dd\omega\|^2+\|\delta\omega\|^2\ge0$，由此也得：$\Delta\omega=0$ 当且仅当 $\dd\omega=0$ 且 $\delta\omega=0$。$*$ 把 $\dd$ 与 $\delta$ 互换（差符号），故与 $\Delta$ 交换。调和形式空间的维数等于 Betti 数 $b_k$，是拓扑不变量，与度量无关（空间本身才依赖度量）。闭形式未必余闭：非零的恰当形式 $\dd\eta$ 闭但与 $\mathcal H^k$ 正交，不是调和的。

## [choice] 难度3
设 $M$ 是紧致连通定向的黎曼流形，Ricci 曲率处处为正。Bochner 技巧直接给出的结论是

- (x) $b_1(M)=0$
- ( ) $b_2(M)=0$
- ( ) $\chi(M)>0$
- ( ) 所有 $0<k<\dim M$ 的 $b_k(M)$ 都为零

### 解析
对调和 $1$-形式，$0=\|\nabla\omega\|^2+\int Ric(\omega^\sharp,\omega^\sharp)$，$Ric>0$ 迫使 $\omega=0$，故 $b_1=0$。其余选项都有反例：$S^2\times S^2$ 的乘积度量 $Ric=g>0$，而 $b_2=2$；$S^3$ 的 $Ric>0$，而 $\chi=0$。

## [open] 难度4
设 $M$ 是紧致定向黎曼流形。假定 Hodge 分解 $\Omega^k=\mathcal H^k\oplus\dd\Omega^{k-1}\oplus\delta\Omega^{k+1}$（$L^2$-正交）成立。证明：(1) 每个闭形式 $\omega$ 可写成 $\omega=h+\dd\alpha$，$h$ 调和；(2) 每个 de Rham 上同调类中的调和形式唯一；(3) 调和代表 $h$ 是该类中 $L^2$ 范数最小的唯一元素。

### 解析
**(1)** 设 $\dd\omega=0$，分解 $\omega=h+\dd\alpha+\delta\beta$。两边取 $\dd$：$0=\dd\omega=\dd h+\dd\dd\alpha+\dd\delta\beta=\dd\delta\beta$（调和形式是闭的）。于是

$$0=(\dd\delta\beta,\beta)=(\delta\beta,\delta\beta)=\|\delta\beta\|^2,$$

故 $\delta\beta=0$，$\omega=h+\dd\alpha$，$[\omega]=[h]$。所以每个类都有调和代表。

**(2)** 若 $h_1,h_2$ 调和且同类，则 $h=h_1-h_2$ 调和且恰当，$h=\dd\gamma$。于是

$$\|h\|^2=(\dd\gamma,h)=(\gamma,\delta h)=0,$$

因为调和形式余闭。故 $h_1=h_2$。

**(3)** 类中任一元素形如 $h+\dd\eta$。因 $(h,\dd\eta)=(\delta h,\eta)=0$，

$$\|h+\dd\eta\|^2=\|h\|^2+\|\dd\eta\|^2\ge\|h\|^2,$$

等号当且仅当 $\dd\eta=0$，即该元素就是 $h$。所以调和代表是唯一的范数最小元。

## [open] 难度4
设 $M$ 是紧致定向的 $n$ 维流形，$n=4m+2$。证明中间维数的 Betti 数 $b_{2m+1}(M)$ 是偶数。（例如闭定向曲面的 $b_1=2g$。）

### 解析
记 $k=2m+1$，则 $n-k=k$。考虑 $H^k(M)$ 上的双线性型

$$Q([\alpha],[\beta])=\int_M\alpha\wedge\beta.$$

**良定义。** 若把 $\alpha$ 换成 $\alpha+\dd\eta$，则 $\dd\eta\wedge\beta=\dd(\eta\wedge\beta)$（$\beta$ 闭），由 Stokes 定理积分不变；对 $\beta$ 同理。

**反对称。** $k$ 是奇数，$\alpha\wedge\beta=(-1)^{k^2}\beta\wedge\alpha=-\beta\wedge\alpha$，所以 $Q(a,b)=-Q(b,a)$。

**非退化。** 任取黎曼度量。设 $a\ne0$，取它的调和代表 $\omega\ne0$。$*\omega$ 是 $n-k=k$ 次调和形式，特别地闭，代表某个类 $b\in H^k$。则

$$Q(a,b)=\int_M\omega\wedge*\omega=\|\omega\|^2>0.$$

所以没有非零的 $a$ 与所有类配对为零。

**结论。** 有限维实向量空间上非退化的反对称双线性型只在偶数维存在：它在任一组基下的矩阵 $A$ 满足 $A^{\mathsf T}=-A$，$\det A=\det A^{\mathsf T}=(-1)^{d}\det A$，$d$ 为维数；$\det A\ne0$ 迫使 $d$ 为偶数。所以 $b_{2m+1}=\dim H^{2m+1}(M)$ 是偶数。
