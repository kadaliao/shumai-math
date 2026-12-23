---
id: u-fa-weak
summary: 弱收敛用全体有界线性泛函来检验收敛；Banach–Alaoglu 定理说对偶空间的闭单位球在弱*拓扑下是紧的。
---

# 直觉

有限维空间里，有界点列总有收敛子列，许多存在性定理（最小值存在、方程有解）都靠它。无穷维空间里这条性质没有了：$\ell^2$ 中的 $e_n=(0,\dots,0,1,0,\dots)$ 两两相距 $\sqrt2$，没有任何子列收敛。既然按范数收敛的要求太高，那就把“收敛”的标准放低一些，看能不能把紧性换回来。

怎么放低？不直接量 $x_n$ 与 $x$ 的距离，而是用“探针”去测：对每一个有界线性泛函 $f$，只要求读数 $f(x_n)\to f(x)$。这叫**弱收敛**。对 $e_n$ 来说，任取 $y\in\ell^2$，读数 $\langle e_n,y\rangle=y_n\to0$，所以 $e_n$ 弱收敛于 $0$，尽管 $\|e_n\|=1$ 始终不变。

另一幅典型的图像是振荡。$\sin(nt)$ 的振幅不随 $n$ 减小，在平方平均的意义下它并不趋于零；但它与任何固定函数相乘再积分，正负部分几乎抵消，积分趋于零。它也是弱收敛于 $0$ 的。

```plot
y = sin(3x)
y = sin(24x)
x: 0, 3.1416
y: -1.3, 1.3
```

放低标准有代价也有回报。代价是弱极限可能“丢失范数”：$e_n$ 的长度都是 $1$，弱极限的长度却是 $0$。回报是紧性回来了：在 Hilbert 空间和 $L^p$（$1<p<\infty$）这样的空间里，**有界点列一定有弱收敛的子列**。这是变分法和偏微分方程里证明解存在的基本工具。

# 讲解

## 弱收敛

**定义** 设 $X$ 是赋范空间，$x_n,x\in X$。若对每个 $f\in X^*$ 都有 $f(x_n)\to f(x)$，称 $(x_n)$ **弱收敛**于 $x$，记作 $x_n\rightharpoonup x$。相应地，按范数收敛 $\|x_n-x\|\to0$ 称为**强收敛**。

> **定理 1** 设 $x_n\rightharpoonup x$。则
> 1. 弱极限唯一；
> 2. $(x_n)$ 有界：$\sup_n\|x_n\|<\infty$；
> 3. $\|x\|\le\liminf_{n\to\infty}\|x_n\|$；
> 4. 若 $T\in\mathcal B(X,Y)$，则 $Tx_n\rightharpoonup Tx$。
>
> 另外，强收敛蕴含弱收敛。

**证明** 强收敛蕴含弱收敛：$|f(x_n)-f(x)|\le\|f\|\,\|x_n-x\|$。

1. 若还有 $x_n\rightharpoonup y$，则 $f(x-y)=0$ 对一切 $f\in X^*$ 成立；由 Hahn–Banach 定理，$X^*$ 分离点，故 $x=y$。
2. 把 $x_n$ 看作 $X^*$ 上的泛函 $Jx_n$（典范嵌入）。对每个 $f$，$(Jx_n)(f)=f(x_n)$ 收敛，因而有界。$X^*$ 是 Banach 空间，由一致有界原理 $\sup_n\|Jx_n\|<\infty$，而 $\|Jx_n\|=\|x_n\|$。
3. 取 $f\in X^*$，$\|f\|=1$，$f(x)=\|x\|$。则 $\|x\|=\lim_n|f(x_n)|\le\liminf_n\|x_n\|$。
4. 对任意 $g\in Y^*$，$g\circ T\in X^*$，所以 $g(Tx_n)\to g(Tx)$。

第 3 条说范数关于弱收敛是**下半连续**的：取弱极限时范数只会掉，不会涨。不等号可以严格成立，$e_n\rightharpoonup0$ 就是例子。

在有限维空间里弱收敛与强收敛是一回事（坐标函数都是有界线性泛函，逐坐标收敛就是按范数收敛）。两者的差别是无穷维特有的。

**判别法。** 按定义验证弱收敛要检验所有的 $f\in X^*$，实际操作时可以省力：

> **命题** 设 $(x_n)$ **有界**，$D\subseteq X^*$ 的线性组合在 $X^*$ 中稠密。若 $f(x_n)\to f(x)$ 对一切 $f\in D$ 成立，则 $x_n\rightharpoonup x$。

证明是标准的三段估计：对任意 $g\in X^*$，取 $D$ 中元素的线性组合 $f$ 使 $\|g-f\|$ 很小，则 $|g(x_n-x)|\le\|g-f\|\,\|x_n-x\|+|f(x_n-x)|$，第一项由有界性控制，第二项趋于零。

把它用到具体空间上：

| 空间 | $x_n\rightharpoonup x$ 等价于 |
| --- | --- |
| Hilbert 空间 $H$ | 对一切 $y\in H$，$\langle x_n,y\rangle\to\langle x,y\rangle$ |
| $\ell^p$（$1<p<\infty$） | $(x_n)$ 有界，且每个坐标都收敛于 $x$ 的相应坐标 |
| $L^p[a,b]$（$1<p<\infty$） | $(x_n)$ 有界，且对每个 $t\in[a,b]$，$\int_a^tx_n\to\int_a^tx$ |

“有界”这个条件不能省，$p=1$ 时这类刻画也不成立（见题库）。$\ell^1$ 甚至有一个出人意料的性质（Schur）：其中点列弱收敛与强收敛等价。

**弱收敛而不强收敛的三种典型方式**，都以 $L^2$ 为例，每一列的范数都不趋于零，却都弱收敛于 $0$：

- **振荡**：$\sin(nt)$，在 $L^2[0,2\pi]$ 中；
- **集中**：$\sqrt n\,\mathbf 1_{[0,1/n]}$，在 $L^2[0,1]$ 中，质量挤向一点；
- **平移**：$\mathbf 1_{[n,n+1]}$，在 $L^2(\R)$ 中，质量跑向无穷远。

反过来，在 Hilbert 空间中只要范数不丢失，弱收敛就升级为强收敛：若 $x_n\rightharpoonup x$ 且 $\|x_n\|\to\|x\|$，则

$$\|x_n-x\|^2=\|x_n\|^2-2\operatorname{Re}\langle x_n,x\rangle+\|x\|^2\to\|x\|^2-2\|x\|^2+\|x\|^2=0.$$

## 弱收敛与凸性

> **定理 2（Mazur）** 设 $C$ 是赋范空间 $X$ 中按范数闭的凸集，$x_n\in C$，$x_n\rightharpoonup x$。则 $x\in C$。

**证明** 设 $x\notin C$。单点集 $\{x\}$ 是紧凸集，$C$ 是闭凸集，由 Hahn–Banach 定理的分离形式，存在 $f\in X^*$ 和实数 $c$ 使 $\operatorname{Re}f(x)<c\le\operatorname{Re}f(y)$ 对一切 $y\in C$ 成立。于是 $\operatorname{Re}f(x_n)\ge c>\operatorname{Re}f(x)$，与 $f(x_n)\to f(x)$ 矛盾。

推论：闭子空间、闭球对弱收敛封闭；若 $x_n\rightharpoonup x$，则存在 $x_n$ 的凸组合强收敛于 $x$。凸性不能去掉：单位球面 $\{\|x\|=1\}$ 是闭集，但 $e_n\rightharpoonup0$ 跑到了球面外面。

## 弱*收敛

对偶空间 $X^*$ 中的点列有一种更弱的收敛方式，只用 $X$ 中的点去检验。

**定义** 设 $f_n,f\in X^*$。若对每个 $x\in X$ 都有 $f_n(x)\to f(x)$，称 $(f_n)$ **弱\*收敛**于 $f$，记作 $f_n\overset{*}{\rightharpoonup}f$。

也就是泛函列的逐点收敛。于是 $X^*$ 上有三种收敛：

$$\text{按范数收敛}\ \Longrightarrow\ \text{弱收敛（用}\ X^{**}\ \text{检验）}\ \Longrightarrow\ \text{弱*收敛（用}\ X\ \text{检验）}.$$

第二个箭头是因为 $X$ 通过典范嵌入成为 $X^{**}$ 的一部分，检验的泛函变少了。当 $X$ 自反时，后两种收敛相同。弱\*极限唯一；当 $X$ 是 Banach 空间时，弱\*收敛的点列有界，且 $\|f\|\le\liminf\|f_n\|$（直接用一致有界原理）。

一个重要的例子：在 $C[-1,1]$ 上令 $\varphi_n(x)=\frac n2\int_{-1/n}^{1/n}x(t)\,\dd t$。由 $x$ 的连续性，$\varphi_n(x)\to x(0)$，即 $\varphi_n\overset{*}{\rightharpoonup}\delta_0$，其中 $\delta_0(x)=x(0)$。越来越高、越来越窄的方波 $\frac n2\mathbf 1_{[-1/n,1/n]}$ 作为函数没有极限，作为泛函却弱\*收敛到“在 $0$ 点取值”。这是给 $\delta$ 函数一个严格意义的出发点。

## 弱拓扑与弱*拓扑

上面的两种收敛各自对应一个拓扑。$X$ 上的**弱拓扑**是使所有 $f\in X^*$ 都连续的最粗的拓扑，$x_0$ 的基本邻域形如

$$\{x:\ |f_i(x)-f_i(x_0)|<\varepsilon,\ i=1,\dots,k\}\qquad(f_1,\dots,f_k\in X^*,\ \varepsilon>0).$$

$X^*$ 上的**弱\*拓扑**是使所有“取值映射” $f\mapsto f(x)$（$x\in X$）都连续的最粗的拓扑。无穷维时，弱拓扑严格地比范数拓扑粗：上面的基本邻域包含平移后的无穷维子空间 $x_0+\bigcap_i\ker f_i$，所以每个非空弱开集都无界，开球不是弱开集。

## Banach–Alaoglu 定理

> **定理 3（Banach–Alaoglu）** 设 $X$ 是赋范空间。则 $X^*$ 的闭单位球 $\{f\in X^*:\|f\|\le1\}$ 在弱\*拓扑下是紧集。

证明思路是把每个 $f$ 看成“函数值表” $(f(x))_{x\in X}$，它落在一族闭圆盘 $\{|z|\le\|x\|\}$ 的乘积空间里；乘积空间紧（Tychonoff 定理），而单位球对应其中的闭子集。对应用最方便的是下面的点列版本，它有初等的证明。

> **定理 4（可分情形）** 设 $X$ 是可分的赋范空间。则 $X^*$ 中每个有界点列都有弱\*收敛的子列。

**证明** 设 $\|f_n\|\le M$，$\{x_k\}$ 是 $X$ 的可数稠密子集。数列 $(f_n(x_1))_n$ 有界，有收敛子列；在这个子列中再取子列使在 $x_2$ 处的值也收敛；如此下去，再用对角线法，得到子列 $(g_j)$，使 $(g_j(x_k))_j$ 对每个 $k$ 都收敛。对任意 $x\in X$ 和 $\varepsilon>0$，取 $x_k$ 使 $\|x-x_k\|<\varepsilon$，则

$$|g_i(x)-g_j(x)|\le|g_i(x)-g_i(x_k)|+|g_i(x_k)-g_j(x_k)|+|g_j(x_k)-g_j(x)|\le2M\varepsilon+|g_i(x_k)-g_j(x_k)|,$$

所以 $(g_j(x))_j$ 是 Cauchy 数列，有极限 $f(x)$。$f$ 是线性的，且 $|f(x)|\le M\|x\|$，故 $f\in X^*$，$g_j\overset{*}{\rightharpoonup}f$。

> **定理 5（自反空间）** 自反空间中每个有界点列都有弱收敛的子列。特别地，Hilbert 空间以及 $\ell^p$、$L^p$（$1<p<\infty$）中的有界点列都有弱收敛的子列。

对可分的 Hilbert 空间，这由定理 4 和 Riesz 表示定理（$H^*$ 就是 $H$，弱\*收敛就是弱收敛）直接得到。反过来，“有界点列都有弱收敛子列”的 Banach 空间一定自反（Eberlein–Šmulian 定理），所以这条性质正好刻画了自反性。不自反的空间里它确实会失效：

- $\ell^1$ 中的 $(e_n)$ 没有弱收敛子列（例 1）；
- $c_0$ 中的 $s_n=e_1+\dots+e_n$ 有界，但任何子列的逐坐标极限都是 $(1,1,1,\dots)\notin c_0$，所以没有弱收敛子列；
- $L^1[0,1]$ 中的 $n\mathbf 1_{[0,1/n]}$ 没有弱收敛子列（例 3）。

**应用：最近点的存在性。** 设 $X$ 是自反空间，$C$ 是非空闭凸集，$x\in X$。取 $y_n\in C$ 使 $\|x-y_n\|\to d=\operatorname{dist}(x,C)$。$(y_n)$ 有界，由定理 5 有子列 $y_{n_k}\rightharpoonup y$；由定理 2，$y\in C$；由范数的弱下半连续性，$\|x-y\|\le\liminf\|x-y_{n_k}\|=d$。所以 $C$ 中存在离 $x$ 最近的点。这里没有用平行四边形公式，论证的三步“有界 $\Rightarrow$ 弱收敛子列 $\Rightarrow$ 下半连续”就是变分法中直接方法的原型。

# 例题

## 例 1：$e_n$ 在不同空间中的表现

讨论 $e_n=(0,\dots,0,1,0,\dots)$ 的收敛性：(a) 在 $\ell^p$（$1<p<\infty$）中；(b) 在 $\ell^1$ 中按弱收敛；(c) 把 $\ell^1$ 看作 $(c_0)^*$，按弱\*收敛。

### 解

**(a)** $(\ell^p)^*=\ell^q$，每个有界线性泛函形如 $f(x)=\sum_kx_ky_k$，$y\in\ell^q$。于是 $f(e_n)=y_n$。因为 $\sum_n|y_n|^q<\infty$，必有 $y_n\to0$。所以 $e_n\rightharpoonup0$。而 $\|e_n\|_p=1$，不强收敛。

**(b)** $(\ell^1)^*=\ell^\infty$。取 $y=(1,1,1,\dots)\in\ell^\infty$，对应的泛函 $f(x)=\sum_kx_k$ 满足 $f(e_n)=1$，不趋于 $0$，所以 $e_n$ 不弱收敛于 $0$。它也不弱收敛于别的点：若 $e_n\rightharpoonup x$，用坐标泛函 $x\mapsto x_k$ 检验，$n>k$ 时 $(e_n)_k=0$，故 $x_k=0$ 对所有 $k$ 成立，$x=0$，矛盾。同样的论证适用于任何子列，所以 $(e_n)$ 在 $\ell^1$ 中没有弱收敛的子列。

**(c)** 作为 $c_0$ 上的泛函，$e_n$ 的作用是 $x\mapsto x_n$。对每个 $x\in c_0$，$x_n\to0$，所以 $e_n\overset{*}{\rightharpoonup}0$。

(b) 与 (c) 的差别在于拿什么去检验：弱收敛要对所有 $y\in\ell^\infty$ 成立，弱\*收敛只要对 $y\in c_0$ 成立。$c_0$ 可分，定理 4 保证 $\ell^1$ 中的有界点列有弱\*收敛子列，(c) 与之相符。

## 例 2：振荡造成的弱收敛

证明在 $L^2[0,2\pi]$ 中 $x_n(t)=\sin(nt)$ 弱收敛于 $0$，但不强收敛。

### 解

**第一步，范数。** $\|x_n\|_2^2=\int_0^{2\pi}\sin^2(nt)\,\dd t=\pi$。所以 $(x_n)$ 有界，且 $\|x_n\|_2=\sqrt\pi$ 不趋于零。

**第二步，在一族简单的函数上检验。** 由 Riesz 表示定理，$L^2$ 上的有界线性泛函是 $x\mapsto\int_0^{2\pi}x\,\overline g$，$g\in L^2$。先取 $g=\mathbf 1_{[a,b]}$：

$$\int_a^b\sin(nt)\,\dd t=\frac{\cos(na)-\cos(nb)}{n},\qquad\Bigl|\int_a^b\sin(nt)\,\dd t\Bigr|\le\frac2n\to0.$$

**第三步，用稠密性推广到所有 $g$。** 区间示性函数的线性组合是阶梯函数，它们在 $L^2[0,2\pi]$ 中稠密。$(x_n)$ 有界，由判别法，$\int_0^{2\pi}x_n\overline g\to0$ 对一切 $g\in L^2$ 成立，即 $x_n\rightharpoonup0$。

**第四步，不强收敛。** 强极限如果存在，必定等于弱极限 $0$，但 $\|x_n-0\|_2=\sqrt\pi$。

## 例 3：$L^1$ 中的有界点列可以没有弱收敛子列

设 $f_n=n\mathbf 1_{[0,1/n]}\in L^1[0,1]$。证明 $\|f_n\|_1=1$，但 $(f_n)$ 没有弱收敛的子列。

### 解

$\|f_n\|_1=n\cdot\frac1n=1$。

反设子列 $f_{n_k}\rightharpoonup f\in L^1[0,1]$。$(L^1)^*=L^\infty$，用两类有界函数 $g$ 检验 $\int_0^1f_{n_k}g\to\int_0^1fg$。

- 取 $g\equiv1$：$\int_0^1f_{n_k}=1$，所以 $\int_0^1f=1$。
- 取 $g=\mathbf 1_{[a,1]}$（$0<a\le1$）：当 $\frac1{n_k}<a$ 时 $\int_a^1f_{n_k}=0$，所以 $\int_a^1f=0$。

令 $a\to0^+$。因为 $|f\mathbf 1_{[a,1]}|\le|f|$ 且 $f$ 可积，由控制收敛定理 $\int_a^1f\to\int_0^1f$，于是 $\int_0^1f=0$，与 $\int_0^1f=1$ 矛盾。

直观上，$f_n$ 的全部质量挤向 $0$ 点，“极限”应当是位于 $0$ 的单位点质量，它不是 $L^1$ 中的函数。$L^1[0,1]$ 不自反，定理 5 对它不适用。

# 易错点

- 把逐坐标（逐点）收敛当成弱收敛。还需要有界性：$\ell^2$ 中 $ne_n$ 逐坐标趋于 $0$，但无界，不可能弱收敛。在 $\ell^1$ 中即使有界也不够，$e_n$ 就是反例。
- 认为弱收敛保持范数。只有 $\|x\|\le\liminf\|x_n\|$，等号一般不成立。
- 混淆弱收敛与弱\*收敛。两者都是对 $X^*$ 中的点列说的时候，弱收敛用 $X^{**}$ 检验，弱\*收敛只用 $X$ 检验；仅当 $X$ 自反时二者相同。
- 把 Banach–Alaoglu 定理说成“有界点列有弱收敛子列”。定理说的是 $X^*$ 的闭单位球弱\*紧。一般 Banach 空间中的有界点列未必有弱收敛子列，需要自反性。
- 把紧和列紧等同。弱\*拓扑下的紧性不自动给出收敛的子**列**，定理 4 需要 $X$ 可分。在 $(\ell^\infty)^*$ 中，坐标泛函 $\delta_n(x)=x_n$ 有界，但没有弱\*收敛的子列：对任何子列 $(\delta_{n_k})$，取 $x\in\ell^\infty$ 使 $x_{n_k}=(-1)^k$ 即可。
- 以为闭集对弱收敛封闭。闭**凸**集才是（Mazur 定理），单位球面是闭集，却不对弱收敛封闭。

# 题库

## [tf] 难度1
在赋范空间中，若 $\|x_n-x\|\to0$，则 $x_n\rightharpoonup x$。

= 对

### 解析
对任意 $f\in X^*$，$|f(x_n)-f(x)|=|f(x_n-x)|\le\|f\|\,\|x_n-x\|\to0$。强收敛蕴含弱收敛，反过来在无穷维空间中一般不成立。

## [choice] 难度2
在 $\ell^2$ 中，点列 $e_n=(0,\dots,0,1,0,\dots)$（第 $n$ 项为 $1$）

- (x) 弱收敛于 $0$，但不强收敛
- ( ) 强收敛于 $0$
- ( ) 不弱收敛
- ( ) 弱收敛于 $(1,1,1,\dots)$

### 解析
对任意 $y\in\ell^2$，$\langle e_n,y\rangle=\overline{y_n}\to0$（因为 $\sum|y_n|^2<\infty$），所以 $e_n\rightharpoonup0$。$\|e_n\|=1$ 不趋于零，故不强收敛。$(1,1,1,\dots)$ 根本不在 $\ell^2$ 中。

## [tf] 难度2
若 $x_n\rightharpoonup x$，则 $\|x_n\|\to\|x\|$。

= 错

### 解析
$\ell^2$ 中 $e_n\rightharpoonup0$，但 $\|e_n\|=1$ 不趋于 $\|0\|=0$。一般只有 $\|x\|\le\liminf\|x_n\|$：弱极限的范数可以比点列的范数小。

## [fill] 难度2
在实空间 $\ell^2$ 中，$x_n=3e_1+4e_n$（$n\ge2$）弱收敛于 $x$，则 $\|x\|=$ ____

= 3

### 解析
对任意 $y\in\ell^2$，$\langle x_n,y\rangle=3y_1+4y_n\to3y_1=\langle3e_1,y\rangle$，所以弱极限是 $x=3e_1$，$\|x\|=3$。而每个 $\|x_n\|=\sqrt{9+16}=5$。范数从 $5$ 掉到 $3$：$4e_n$ 这一部分“弱收敛于零”，带走了一部分长度。

## [choice] 难度3
在下列哪个空间中，点列 $(e_n)$ **不**弱收敛于 $0$？

- (x) $\ell^1$
- ( ) $\ell^2$
- ( ) $\ell^3$
- ( ) $c_0$

### 解析
$(\ell^1)^*=\ell^\infty$，取 $y=(1,1,1,\dots)$ 对应的泛函 $f(x)=\sum_kx_k$，$f(e_n)=1$ 不趋于零。在 $\ell^p$（$1<p<\infty$）中泛函由 $y\in\ell^q$ 给出，$f(e_n)=y_n\to0$；在 $c_0$ 中泛函由 $y\in\ell^1$ 给出，同样 $y_n\to0$。

## [choice] 难度3
把 $\ell^1$ 看作 $c_0$ 的对偶空间。$\ell^1$ 中的点列 $(e_n)$

- (x) 弱\*收敛于 $0$，但不弱收敛于 $0$
- ( ) 既弱\*收敛于 $0$，也弱收敛于 $0$
- ( ) 弱收敛于 $0$，但不弱\*收敛于 $0$
- ( ) 弱收敛与弱\*收敛都不成立，也没有弱\*收敛的子列

### 解析
弱\*收敛用 $c_0$ 中的元素检验：对 $x\in c_0$，$e_n$ 作为泛函的值是 $x_n\to0$，所以弱\*收敛于 $0$。弱收敛用 $(\ell^1)^*=\ell^\infty$ 中的元素检验：取 $y=(1,1,\dots)$ 得值恒为 $1$，不弱收敛于 $0$。弱收敛蕴含弱\*收敛，所以“弱收敛而不弱\*收敛”的情形不可能发生。$c_0$ 可分，$\ell^1$ 中的有界点列总有弱\*收敛的子列。

## [multi] 难度3
设在赋范空间 $X$ 中 $x_n\rightharpoonup x$。下列结论中必然成立的有

- (x) 若同时有 $x_n\rightharpoonup y$，则 $x=y$
- (x) $\sup_n\|x_n\|<\infty$
- (x) $\|x\|\le\liminf_{n\to\infty}\|x_n\|$
- ( ) $\|x_n-x\|\to0$

### 解析
弱极限唯一、点列有界、$\|x\|\le\liminf\|x_n\|$ 都是定理 1 的内容：唯一性来自 Hahn–Banach 定理（$X^*$ 分离点），有界性来自一致有界原理，不等式是范数的弱下半连续性。$\|x_n-x\|\to0$ 是强收敛，不能由弱收敛推出，$\ell^2$ 中的 $e_n\rightharpoonup0$ 是反例。

## [choice] 难度3
Banach–Alaoglu 定理断言：对任意赋范空间 $X$，$X^*$ 的闭单位球在下列哪种拓扑下是紧集？

- ( ) 范数拓扑
- ( ) $X^*$ 的弱拓扑（由 $X^{**}$ 中的泛函决定）
- (x) 弱\*拓扑（由 $X$ 中的点决定）
- ( ) 离散拓扑

### 解析
定理说的是弱\*拓扑。范数拓扑下闭单位球紧当且仅当 $X^*$ 有限维。$X^*$ 的弱拓扑比弱\*拓扑细，闭单位球在其中紧当且仅当 $X^*$ 自反，一般不成立。离散拓扑下只有有限集是紧的。

## [tf] 难度3
设 $C$ 是赋范空间 $X$ 中按范数闭的凸集，$x_n\in C$ 且 $x_n\rightharpoonup x$，则 $x\in C$。

= 对

### 解析
这是 Mazur 定理。若 $x\notin C$，由凸集分离定理存在 $f\in X^*$ 和 $c$ 使 $\operatorname{Re}f(x)<c\le\operatorname{Re}f(y)$（$y\in C$），与 $f(x_n)\to f(x)$ 矛盾。凸性是必需的：单位球面是闭集，$e_n$ 在球面上而弱极限 $0$ 不在。

## [tf] 难度3
任何 Banach 空间中的有界点列都有弱收敛的子列。

= 错

### 解析
这条性质等价于空间自反。$\ell^1$ 不自反：$(e_n)$ 有界，但对它的任何子列 $(e_{n_k})$，用坐标泛函检验知弱极限只可能是 $0$，而 $f(x)=\sum_kx_k$ 在其上恒取 $1$，所以没有弱收敛的子列。在 Hilbert 空间、$L^p$（$1<p<\infty$）等自反空间中结论才成立。

## [choice] 难度4
下列 $L^2(\R)$ 中的函数列里，**不**弱收敛于 $0$ 的是

- ( ) $\mathbf 1_{[n,n+1]}$
- ( ) $\sqrt n\,\mathbf 1_{[0,1/n]}$
- (x) $n\,\mathbf 1_{[0,1/n]}$
- ( ) $\frac1n\mathbf 1_{[0,n]}$

### 解析
弱收敛的点列必须有界。$\|n\mathbf 1_{[0,1/n]}\|_2=\sqrt{n^2\cdot\frac1n}=\sqrt n\to\infty$，无界，所以它不弱收敛。其余三列：$\frac1n\mathbf 1_{[0,n]}$ 的范数是 $\frac1{\sqrt n}\to0$，强收敛于 $0$；另两列范数恒为 $1$，对任意 $h\in L^2$ 由 Cauchy–Schwarz 不等式，$\bigl|\int_n^{n+1}h\bigr|\le\bigl(\int_n^{n+1}|h|^2\bigr)^{1/2}\to0$，$\bigl|\sqrt n\int_0^{1/n}h\bigr|\le\bigl(\int_0^{1/n}|h|^2\bigr)^{1/2}\to0$，分别是“平移”和“集中”型的弱收敛。

## [open] 难度4
设 $H$ 是 Hilbert 空间，$x_n\rightharpoonup x$，且 $\|x_n\|\to\|x\|$。证明 $\|x_n-x\|\to0$。并举例说明条件 $\|x_n\|\to\|x\|$ 不能去掉。

### 解析
把 $\|x_n-x\|^2$ 用内积展开：

$$\|x_n-x\|^2=\|x_n\|^2-\langle x_n,x\rangle-\langle x,x_n\rangle+\|x\|^2=\|x_n\|^2-2\operatorname{Re}\langle x_n,x\rangle+\|x\|^2.$$

由弱收敛，取泛函 $y\mapsto\langle y,x\rangle$，得 $\langle x_n,x\rangle\to\langle x,x\rangle=\|x\|^2$。由假设 $\|x_n\|^2\to\|x\|^2$。所以

$$\|x_n-x\|^2\to\|x\|^2-2\|x\|^2+\|x\|^2=0.$$

**条件不能去掉。** 在 $\ell^2$ 中 $e_n\rightharpoonup0$，但 $\|e_n\|=1$ 不趋于 $0$，相应地 $\|e_n-0\|=1$ 不趋于零。

这个结论说明，在 Hilbert 空间里弱收敛与强收敛之间只差“范数是否丢失”这一件事。

## [open] 难度5
设 $1<p<\infty$，$x^{(n)},x\in\ell^p$。假设 $\sup_n\|x^{(n)}\|_p<\infty$，并且对每个 $k$ 有 $x^{(n)}_k\to x_k$（$n\to\infty$）。证明 $x^{(n)}\rightharpoonup x$。并说明 $p=1$ 时结论不成立。

### 解析
设 $\frac1p+\frac1q=1$，则 $1<q<\infty$，$(\ell^p)^*=\ell^q$。任取 $y\in\ell^q$，要证 $\sum_k(x^{(n)}_k-x_k)y_k\to0$。

记 $M=\sup_n\|x^{(n)}-x\|_p\le\sup_n\|x^{(n)}\|_p+\|x\|_p<\infty$。任给 $\varepsilon>0$。因为 $\sum_k|y_k|^q<\infty$，可取 $K$ 使 $\bigl(\sum_{k>K}|y_k|^q\bigr)^{1/q}<\varepsilon$。把和式分成两段：

$$\Bigl|\sum_k(x^{(n)}_k-x_k)y_k\Bigr|\le\sum_{k\le K}|x^{(n)}_k-x_k|\,|y_k|+\sum_{k>K}|x^{(n)}_k-x_k|\,|y_k|.$$

第二段用 Hölder 不等式：不超过 $\|x^{(n)}-x\|_p\bigl(\sum_{k>K}|y_k|^q\bigr)^{1/q}\le M\varepsilon$。第一段是有限项之和，每一项都随 $n\to\infty$ 趋于零，所以 $n$ 充分大时小于 $\varepsilon$。于是 $n$ 充分大时整个和式不超过 $(M+1)\varepsilon$。由 $\varepsilon$ 的任意性，$\sum_k(x^{(n)}_k-x_k)y_k\to0$，即 $x^{(n)}\rightharpoonup x$。

**$p=1$ 时不成立。** $\ell^1$ 中的 $e_n$ 有界，逐坐标趋于 $0$，但对 $y=(1,1,1,\dots)\in\ell^\infty=(\ell^1)^*$ 有 $\sum_k(e_n)_ky_k=1$，不趋于零。证明失效的地方是：$q=\infty$ 时，$y\in\ell^\infty$ 的“尾巴” $\sup_{k>K}|y_k|$ 不必趋于零。换个说法，有限支集的数列在 $\ell^q$（$q<\infty$）中稠密，在 $\ell^\infty$ 中不稠密。
