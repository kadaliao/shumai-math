---
id: u-fa-hilbert
summary: Hilbert 空间是完备的内积空间：闭子空间有正交投影，连续线性泛函由内积表示，向量可按标准正交基展开。
---

# 直觉

在 $\R^3$ 里，从一点到一个平面的最近点怎么找？作垂线，垂足就是。“最近”和“垂直”是一回事，这是欧氏几何里最好用的事实之一：求最佳逼近不用做优化，解几个正交条件就行。

```geo
点: O(0,0) a(7,0) q(5,3) p(5,0)
线段: O-a
箭头: O-q
箭头: O-p
虚线: q-p
直角: O-p-q
文字: (5.2,3.35) x
文字: (5,-0.55) Px
文字: (7.35,0) M
文字: (5.9,1.5) x-Px
```

我们希望在函数空间里也能这样做。例如用三角多项式在“平均平方误差最小”的意义下逼近一个函数，答案正是 Fourier 级数的部分和，它就是函数在一个有限维子空间上的“垂足”。要让这套几何在无穷维空间里成立，需要两样东西：

- **内积**，用来谈垂直和角度。一般的范数只有长度，没有角度，$C[0,1]$ 的最大值范数下最近点可以不唯一。
- **完备性**，保证垂足确实存在。逼近最近距离的点列是 Cauchy 列，空间里要是缺了点，它就没有地方落脚。

两样都有的空间叫 **Hilbert 空间**。它是 Banach 空间里最像欧氏空间的一类：勾股定理、正交分解、坐标展开全部成立，只是求和变成了无穷级数。

# 讲解

## 内积与 Hilbert 空间

设 $H$ 是 $\mathbb K$（$\R$ 或 $\C$）上的向量空间。**内积**是映射 $\langle\cdot,\cdot\rangle:H\times H\to\mathbb K$，满足

1. 对第一个变量线性：$\langle\alpha x+\beta y,z\rangle=\alpha\langle x,z\rangle+\beta\langle y,z\rangle$；
2. 共轭对称：$\langle y,x\rangle=\overline{\langle x,y\rangle}$；
3. 正定：$\langle x,x\rangle\ge0$，等号当且仅当 $x=0$。

由 1、2，内积对第二个变量是**共轭线性**的：$\langle x,\alpha y\rangle=\bar\alpha\langle x,y\rangle$。（物理文献常用相反的约定，对第二个变量线性。）

令 $\|x\|=\sqrt{\langle x,x\rangle}$。由 Cauchy–Schwarz 不等式 $|\langle x,y\rangle|\le\|x\|\,\|y\|$ 可知它是范数，并且内积关于两个变量连续。

**定义** 在这个范数下完备的内积空间称为 **Hilbert 空间**。

| 空间 | 内积 | 是否完备 |
| --- | --- | --- |
| $\mathbb K^n$ | $\sum_{k=1}^nx_k\overline{y_k}$ | 是 |
| $\ell^2$ | $\sum_{k=1}^\infty x_k\overline{y_k}$ | 是 |
| $L^2(E)$ | $\int_Ef\,\overline g$ | 是 |
| $C[0,1]$ | $\int_0^1f\,\overline g$ | 否，完备化是 $L^2[0,1]$ |

内积范数满足**平行四边形公式**

$$\|x+y\|^2+\|x-y\|^2=2\|x\|^2+2\|y\|^2,$$

把左边两项按内积展开即得。反过来（Jordan–von Neumann 定理），满足平行四边形公式的范数一定来自某个内积。所以它可以用来检验一个范数“是不是 Hilbert 的”，见例 3。

$\langle x,y\rangle=0$ 时称 $x$ 与 $y$ **正交**，记作 $x\perp y$，此时有勾股定理 $\|x+y\|^2=\|x\|^2+\|y\|^2$。

## 最近点与正交投影

> **定理 1（最近点）** 设 $C$ 是 Hilbert 空间 $H$ 的非空闭凸子集。则对每个 $x\in H$，存在唯一的 $y\in C$ 使 $\|x-y\|=\inf_{z\in C}\|x-z\|$。

**证明** 记 $d=\inf_{z\in C}\|x-z\|$，取 $y_n\in C$ 使 $\|x-y_n\|\to d$。对 $x-y_n$ 与 $x-y_m$ 用平行四边形公式：

$$\|y_n-y_m\|^2=2\|x-y_n\|^2+2\|x-y_m\|^2-4\Bigl\|x-\frac{y_n+y_m}{2}\Bigr\|^2.$$

$C$ 是凸集，$\frac{y_n+y_m}2\in C$，所以最后一项不小于 $4d^2$，于是 $\|y_n-y_m\|^2\le2\|x-y_n\|^2+2\|x-y_m\|^2-4d^2\to0$。$(y_n)$ 是 Cauchy 列，由 $H$ 完备、$C$ 闭，它收敛于某个 $y\in C$，且 $\|x-y\|=d$。若 $y,y'$ 都是最近点，把上式中的 $y_n,y_m$ 换成 $y,y'$，得 $\|y-y'\|^2\le2d^2+2d^2-4d^2=0$。

证明里三个条件各有用处：凸性保证中点还在 $C$ 里，平行四边形公式把“中点不能更近”翻译成“两点靠得很近”，完备性给出极限。

对子集 $A\subseteq H$，记 $A^\perp=\{x\in H:\langle x,a\rangle=0\ \text{对一切}\ a\in A\}$，称为 $A$ 的**正交补**。由内积的连续性，$A^\perp$ 总是闭子空间。

> **定理 2（投影定理）** 设 $M$ 是 Hilbert 空间 $H$ 的闭子空间。则每个 $x\in H$ 可以唯一地写成
> $$x=y+z,\qquad y\in M,\ z\in M^\perp,$$
> 并且 $y$ 就是 $M$ 中离 $x$ 最近的点。即 $H=M\oplus M^\perp$。

**证明** 取 $y$ 为 $M$ 中离 $x$ 最近的点（闭子空间是闭凸集），记 $u=x-y$。任取 $m\in M$，$m\ne0$，对任意数 $t$ 有 $y+tm\in M$，所以

$$\|u\|^2\le\|u-tm\|^2=\|u\|^2-2\operatorname{Re}\bigl(\bar t\langle u,m\rangle\bigr)+|t|^2\|m\|^2.$$

取 $t=\langle u,m\rangle/\|m\|^2$，右边等于 $\|u\|^2-|\langle u,m\rangle|^2/\|m\|^2$，故 $\langle u,m\rangle=0$，即 $u\in M^\perp$。唯一性：若 $y+z=y'+z'$，则 $y-y'=z'-z\in M\cap M^\perp=\{0\}$。

映射 $P:x\mapsto y$ 称为到 $M$ 上的**正交投影**。它有如下性质：

- $P$ 是线性的，$P^2=P$，$\ker P=M^\perp$，$I-P$ 是到 $M^\perp$ 上的正交投影；
- $\|x\|^2=\|Px\|^2+\|x-Px\|^2$，所以 $\|Px\|\le\|x\|$；当 $M\ne\{0\}$ 时 $\|P\|=1$；
- 若 $M$ 是有限维的，$e_1,\dots,e_n$ 是它的标准正交基，则 $Px=\sum_{k=1}^n\langle x,e_k\rangle e_k$。

两个推论：对闭子空间 $M$ 有 $(M^\perp)^\perp=M$；对一般的子空间 $M$ 有 $(M^\perp)^\perp=\overline M$。因此**子空间 $M$ 在 $H$ 中稠密当且仅当 $M^\perp=\{0\}$**，这是验证稠密性的常用办法。

“闭”不能去掉。$c_{00}$ 是 $\ell^2$ 的稠密子空间，$c_{00}^\perp=\{0\}$（与每个 $e_n$ 正交的向量各坐标为零），于是 $c_{00}\oplus c_{00}^\perp=c_{00}\ne\ell^2$。

## Riesz 表示定理

对固定的 $y\in H$，$f_y(x)=\langle x,y\rangle$ 是 $H$ 上的有界线性泛函。Hilbert 空间上没有别的有界线性泛函了。

> **定理 3（Riesz 表示定理）** 设 $H$ 是 Hilbert 空间，$f\in H^*$。则存在唯一的 $y\in H$，使得对一切 $x\in H$
> $$f(x)=\langle x,y\rangle,$$
> 并且 $\|f\|=\|y\|$。

**证明** 若 $f=0$ 取 $y=0$。否则 $M=\ker f$ 是闭子空间且 $M\ne H$，由投影定理 $M^\perp\ne\{0\}$，取 $z\in M^\perp$，$\|z\|=1$。对任意 $x$，向量 $u=f(x)z-f(z)x$ 满足 $f(u)=0$，即 $u\in M$，所以 $\langle u,z\rangle=0$：

$$f(x)\langle z,z\rangle-f(z)\langle x,z\rangle=0\quad\Longrightarrow\quad f(x)=f(z)\langle x,z\rangle=\bigl\langle x,\overline{f(z)}\,z\bigr\rangle.$$

取 $y=\overline{f(z)}\,z$ 即可。范数：由 Cauchy–Schwarz，$|f(x)|\le\|x\|\,\|y\|$；又 $f(y)=\|y\|^2$，故 $\|f\|=\|y\|$。唯一性：若 $\langle x,y-y'\rangle=0$ 对一切 $x$ 成立，取 $x=y-y'$ 得 $y=y'$。

于是 $y\mapsto f_y$ 是 $H$ 到 $H^*$ 上的保范双射（复空间时是共轭线性的），通常说“Hilbert 空间的对偶就是它自己”。完备性在这里不可少：在 $c_{00}$（配 $\ell^2$ 内积）上，$f(x)=\sum_k\frac{x_k}{k}$ 是有界线性泛函，但唯一可能的代表元 $\bigl(\frac1k\bigr)$ 不在 $c_{00}$ 中。

**伴随算子。** 设 $T\in\mathcal B(H)$。对固定的 $y$，$x\mapsto\langle Tx,y\rangle$ 是有界线性泛函，由 Riesz 定理存在唯一的向量，记作 $T^*y$，使得

$$\langle Tx,y\rangle=\langle x,T^*y\rangle\qquad(x,y\in H).$$

$T^*$ 称为 $T$ 的**伴随算子**。它是有界线性算子，$\|T^*\|=\|T\|$，$(T^*)^*=T$，$(ST)^*=T^*S^*$，并且 $\ker T^*=(\operatorname{ran}T)^\perp$。在 $\mathbb K^n$ 上 $T^*$ 就是共轭转置矩阵；在 $\ell^2$ 上，右移算子的伴随是左移算子。满足 $T=T^*$ 的算子称为**自伴算子**，它是实对称矩阵、Hermite 矩阵的推广；正交投影都是自伴的。

## 标准正交基

向量列 $(e_n)$ 称为**标准正交列**，如果 $\langle e_m,e_n\rangle$ 在 $m=n$ 时为 $1$，$m\ne n$ 时为 $0$。数 $\langle x,e_n\rangle$ 称为 $x$ 关于 $(e_n)$ 的 **Fourier 系数**。

**Bessel 不等式。** 对任意 $x\in H$，$\sum_n|\langle x,e_n\rangle|^2\le\|x\|^2$。这是因为

$$0\le\Bigl\|x-\sum_{k=1}^N\langle x,e_k\rangle e_k\Bigr\|^2=\|x\|^2-\sum_{k=1}^N|\langle x,e_k\rangle|^2.$$

**级数的收敛。** 由勾股定理，$\bigl\|\sum_{k=n+1}^mc_ke_k\bigr\|^2=\sum_{k=n+1}^m|c_k|^2$。所以在 Hilbert 空间中，$\sum_nc_ne_n$ 收敛当且仅当 $\sum_n|c_n|^2<\infty$，此时 $\bigl\|\sum_nc_ne_n\bigr\|^2=\sum_n|c_n|^2$。结合 Bessel 不等式，$\sum_n\langle x,e_n\rangle e_n$ 对任何 $x$ 都收敛，它的和是 $x$ 在闭子空间 $\overline{\operatorname{span}}\{e_n\}$ 上的正交投影。

> **定理 4** 设 $(e_n)$ 是 Hilbert 空间 $H$ 中的标准正交列。以下条件等价：
> 1. $\operatorname{span}\{e_n\}$ 在 $H$ 中稠密；
> 2. 对一切 $x\in H$，$x=\sum_n\langle x,e_n\rangle e_n$；
> 3. （Parseval 等式）对一切 $x\in H$，$\|x\|^2=\sum_n|\langle x,e_n\rangle|^2$；
> 4. 若 $\langle x,e_n\rangle=0$ 对一切 $n$ 成立，则 $x=0$。
>
> 满足这些条件的 $(e_n)$ 称为 $H$ 的**标准正交基**。

**证明思路** 记 $M=\overline{\operatorname{span}}\{e_n\}$，$P$ 是到 $M$ 上的正交投影，则 $Px=\sum_n\langle x,e_n\rangle e_n$。$1\Rightarrow2$：$M=H$ 时 $P=I$。$2\Rightarrow3$：对级数用勾股定理。$3\Rightarrow4$ 显然。$4\Rightarrow1$：条件 4 说 $M^\perp=\{0\}$，故 $M=H$。

例子：

- $\ell^2$ 中 $e_n=(0,\dots,0,1,0,\dots)$ 是标准正交基，展开式就是 $x=\sum_nx_ne_n$。
- $L^2[-\pi,\pi]$ 中，$\frac1{\sqrt{2\pi}},\ \frac{\cos nt}{\sqrt\pi},\ \frac{\sin nt}{\sqrt\pi}$（$n\ge1$）是标准正交基。按它展开就是 Fourier 级数，在 $L^2$ 范数下总是收敛的，Parseval 等式就是 Fourier 级数的 Parseval 等式。
- 对 $1,t,t^2,\dots$ 在 $L^2[-1,1]$ 中做 Gram–Schmidt 正交化，得到 Legendre 多项式（相差常数倍）。

> **定理 5** 无穷维 Hilbert 空间 $H$ 有可数的标准正交基，当且仅当 $H$ 可分（有可数稠密子集）。此时映射 $x\mapsto(\langle x,e_n\rangle)_{n\ge1}$ 是 $H$ 到 $\ell^2$ 上的保持内积的线性同构。

也就是说，可分的无穷维 Hilbert 空间在同构意义下只有一个，就是 $\ell^2$。$L^2[0,1]$ 与 $\ell^2$ 看上去完全不同，结构上却是同一个空间；取定标准正交基相当于给函数配上了“坐标”。

# 例题

## 例 1：最佳平方逼近

在实空间 $L^2[-1,1]$ 中，求次数不超过 $2$ 的多项式 $p$，使 $\int_{-1}^1\bigl(t^3-p(t)\bigr)^2\,\dd t$ 最小，并求这个最小值。

### 解

记 $f(t)=t^3$，$M=\operatorname{span}\{1,t,t^2\}$。$M$ 是有限维子空间，因而闭。所求的 $p$ 是 $f$ 在 $M$ 上的正交投影，特征是 $f-p\perp M$。

**第一步，列正交条件。** 设 $p=a+bt+ct^2$。奇函数在 $[-1,1]$ 上积分为零，所以

$$\begin{aligned}\langle f-p,1\rangle&=-2a-\tfrac23c=0,\\ \langle f-p,t\rangle&=\tfrac25-\tfrac23b=0,\\ \langle f-p,t^2\rangle&=-\tfrac23a-\tfrac25c=0.\end{aligned}$$

**第二步，解方程。** 第二式给出 $b=\frac35$。第一式给出 $a=-\frac c3$，代入第三式得 $\frac29c-\frac25c=0$，故 $c=0$，$a=0$。所以 $p(t)=\frac35t$。

**第三步，用勾股定理求最小值。** $f=p+(f-p)$ 且两部分正交，所以

$$\|f-p\|^2=\|f\|^2-\|p\|^2=\int_{-1}^1t^6\,\dd t-\frac9{25}\int_{-1}^1t^2\,\dd t=\frac27-\frac6{25}=\frac8{175}.$$

最小值是 $\frac8{175}$。余项 $t^3-\frac35t$ 与 $1,t,t^2$ 都正交，它正是三次 Legendre 多项式的常数倍。

## 例 2：求泛函的代表元

在 $\ell^2$ 上定义 $f(x)=\sum_{n=1}^\infty\dfrac{x_n}{2^n}$。求 Riesz 表示定理中的 $y$ 和 $\|f\|$。

### 解

把 $f$ 写成内积的形状：$f(x)=\sum_nx_n\overline{y_n}$，其中 $y_n=2^{-n}$（实数，共轭不起作用）。需要确认 $y\in\ell^2$：

$$\|y\|^2=\sum_{n=1}^\infty4^{-n}=\frac{1/4}{1-1/4}=\frac13.$$

所以 $y=\bigl(\frac12,\frac14,\frac18,\dots\bigr)$，$\|f\|=\|y\|=\frac1{\sqrt3}$，在 $x=y/\|y\|$ 处取到。

同一个公式放在别的空间上，范数会不同：作为 $\ell^1$ 上的泛函，$\|f\|=\sup_n2^{-n}=\frac12$；作为 $c_0$ 上的泛函，$\|f\|=\sum_n2^{-n}=1$。泛函的范数是相对于定义域的范数而言的。

## 例 3：用平行四边形公式判断范数是否来自内积

证明：(1) $C[0,1]$ 的最大值范数不来自任何内积；(2) $\ell^p$（$1\le p<\infty$）的范数来自内积当且仅当 $p=2$。

### 解

来自内积的范数必须满足平行四边形公式，找一对向量让它失效即可。

**(1)** 取 $f(t)=1$，$g(t)=t$。则 $\|f\|_\infty=\|g\|_\infty=1$，$\|f+g\|_\infty=2$，$\|f-g\|_\infty=1$。左边 $2^2+1^2=5$，右边 $2\times1+2\times1=4$，不相等。

**(2)** 取 $x=e_1$，$y=e_2$。$\|x\|_p=\|y\|_p=1$，$\|x+y\|_p=\|x-y\|_p=2^{1/p}$。平行四边形公式要求 $2\cdot2^{2/p}=4$，即 $2^{2/p}=2$，$p=2$。所以 $p\ne2$ 时范数不来自内积；$p=2$ 时范数由内积 $\sum_kx_k\overline{y_k}$ 给出。

# 易错点

- 记错共轭的位置。按本文约定，内积对第一个变量线性、对第二个变量共轭线性，$\langle x,\alpha y\rangle=\bar\alpha\langle x,y\rangle$；泛函 $f(x)=\sum_na_nx_n$ 的代表元是 $y=(\overline{a_n})$ 而不是 $(a_n)$。
- 对不闭的子空间用投影定理。$H=M\oplus M^\perp$ 要求 $M$ 是闭子空间；$c_{00}\subset\ell^2$ 的正交补是 $\{0\}$。同理 $(M^\perp)^\perp=M$ 只对闭子空间成立，一般只有 $(M^\perp)^\perp=\overline M$。
- 把标准正交基当成线性代数里的基。无穷维时，向量一般是无穷级数 $\sum_n\langle x,e_n\rangle e_n$ 的和，而不是有限线性组合。
- 混淆 Bessel 不等式与 Parseval 等式。前者对任何标准正交列都成立；后者成立恰好说明这个标准正交列是完备的（是基）。
- 认为 $\sum_nc_ne_n$ 收敛需要 $\sum_n|c_n|<\infty$。正确的条件是 $\sum_n|c_n|^2<\infty$：$c_n=\frac1n$ 时级数在 $H$ 中收敛，尽管 $\sum_n\frac1n$ 发散。

# 题库

## [tf] 难度1
每个 Hilbert 空间都是 Banach 空间。

= 对

### 解析
Hilbert 空间是完备的内积空间，内积诱导出范数 $\|x\|=\sqrt{\langle x,x\rangle}$，完备性正是相对于这个范数说的，所以它是完备的赋范空间。反过来不成立：$\ell^1$、$C[0,1]$ 是 Banach 空间，但它们的范数不满足平行四边形公式，不来自内积。

## [fill] 难度2
在实空间 $\ell^2$ 中，设 $x=\bigl(1,\frac12,\frac14,\dots\bigr)$（第 $k$ 项为 $2^{-(k-1)}$），$y=\bigl(1,\frac13,\frac19,\dots\bigr)$（第 $k$ 项为 $3^{-(k-1)}$）。则 $\langle x,y\rangle=$ ____

= 6/5

### 解析
$\langle x,y\rangle=\sum_{k=1}^\infty2^{-(k-1)}\cdot3^{-(k-1)}=\sum_{j=0}^\infty6^{-j}=\dfrac1{1-\frac16}=\dfrac65$。

## [choice] 难度2
下列赋范空间中，范数满足平行四边形公式（因而来自内积）的是

- ( ) $(\R^2,\|\cdot\|_1)$
- ( ) $(\R^2,\|\cdot\|_\infty)$
- (x) $\ell^2$
- ( ) $(C[0,1],\|\cdot\|_\infty)$

### 解析
$\ell^2$ 的范数由内积 $\sum_kx_k\overline{y_k}$ 给出。其余三个都可以用一对向量否定：在 $\R^2$ 中取 $x=(1,0)$，$y=(0,1)$，$\|\cdot\|_1$ 下左边是 $2^2+2^2=8$、右边是 $4$；$\|\cdot\|_\infty$ 下左边是 $1+1=2$、右边是 $4$。$C[0,1]$ 中取 $f=1$，$g=t$，左边是 $5$、右边是 $4$。

## [choice] 难度2
$\ell^2$ 上右移算子 $S(x_1,x_2,\dots)=(0,x_1,x_2,\dots)$ 的伴随算子 $S^*$ 是

- (x) 左移算子 $L(x_1,x_2,\dots)=(x_2,x_3,\dots)$
- ( ) $S$ 本身
- ( ) 恒等算子
- ( ) 零算子

### 解析
按定义验证：$\langle Sx,y\rangle=\sum_{k\ge1}x_k\overline{y_{k+1}}=\langle x,Ly\rangle$，所以 $S^*=L$。$S$ 不是自伴的。这与矩阵的情形一致：$S$ 的“无穷矩阵”在主对角线下方一条线上是 $1$，转置后 $1$ 跑到上方，正是左移。

## [fill] 难度3
在实空间 $L^2[0,1]$ 中，$f(t)=t$ 到常值函数全体构成的子空间的距离的**平方**等于 ____

= 1/12

### 解析
常值函数构成一维闭子空间 $M=\operatorname{span}\{1\}$，$\|1\|=1$，所以 $f$ 的投影是 $\langle f,1\rangle\cdot1=\int_0^1t\,\dd t=\frac12$。距离的平方是 $\int_0^1\bigl(t-\frac12\bigr)^2\dd t=\frac1{12}$。也可以用勾股定理：$\|f\|^2-\|Pf\|^2=\frac13-\frac14=\frac1{12}$。

## [choice] 难度3
在实空间 $\ell^2$ 中，$M=\{x:x_1=x_2\}$ 是闭子空间。$x=(3,1,5,0,0,\dots)$ 在 $M$ 上的正交投影是

- (x) $(2,2,5,0,0,\dots)$
- ( ) $(3,3,5,0,0,\dots)$
- ( ) $(1,-1,0,0,0,\dots)$
- ( ) $(2,2,0,0,0,\dots)$

### 解析
$M=\{x:\langle x,v\rangle=0\}$，其中 $v=(1,-1,0,\dots)$，所以 $M^\perp=\operatorname{span}\{v\}$。$x$ 在 $M^\perp$ 上的分量是 $\frac{\langle x,v\rangle}{\|v\|^2}v=\frac{3-1}{2}v=(1,-1,0,\dots)$，于是 $Px=x-(1,-1,0,\dots)=(2,2,5,0,\dots)$。验证：$Px\in M$，$x-Px\perp M$。选 $(1,-1,0,\dots)$ 是把到 $M^\perp$ 的投影当成了答案；$(2,2,0,\dots)$ 把不受约束的坐标 $x_3$ 也改掉了。

## [choice] 难度3
在 $L^2[0,1]$ 上定义 $f(x)=\int_0^1t\,x(t)\,\dd t$，则 $\|f\|$ 等于

- ( ) $\frac12$
- (x) $\frac{1}{\sqrt3}$
- ( ) $\frac13$
- ( ) $1$

### 解析
$f(x)=\langle x,y\rangle$，$y(t)=t$。由 Riesz 表示定理，$\|f\|=\|y\|_2=\bigl(\int_0^1t^2\,\dd t\bigr)^{1/2}=\frac1{\sqrt3}$。$\frac13$ 是忘了开方。$\frac12=\int_0^1t\,\dd t$ 是同一个公式在 $C[0,1]$（最大值范数）上的范数，空间换了，范数也跟着变。

## [tf] 难度2
若 $(e_n)$ 是无穷维 Hilbert 空间 $H$ 的标准正交基，则 $H$ 中每个向量都能写成有限个 $e_n$ 的线性组合。

= 错

### 解析
标准正交基的含义是每个 $x$ 等于**无穷级数** $\sum_n\langle x,e_n\rangle e_n$ 的和，或者说有限线性组合全体在 $H$ 中稠密，而不是等于 $H$。例如 $x=\sum_n\frac1ne_n$（因 $\sum\frac1{n^2}<\infty$ 而收敛）的每个 Fourier 系数都非零，不可能是有限线性组合。

## [multi] 难度3
设 $(e_n)$ 是 Hilbert 空间 $H$ 中的标准正交列。下列条件中，与“$(e_n)$ 是 $H$ 的标准正交基”等价的有

- (x) 对一切 $x\in H$，$\|x\|^2=\sum_n|\langle x,e_n\rangle|^2$
- (x) 与所有 $e_n$ 都正交的向量只有零向量
- (x) $\operatorname{span}\{e_n\}$ 在 $H$ 中稠密
- ( ) 对一切 $x\in H$，$\sum_n|\langle x,e_n\rangle|^2\le\|x\|^2$

### 解析
Parseval 等式、“只有零向量与所有 $e_n$ 正交”、线性组合稠密，都是定理 4 中的等价条件。带“$\le$”的那条是 Bessel 不等式，它对**任何**标准正交列都成立，不能说明这个列是基。例如在 $\ell^2$ 中去掉 $e_1$，剩下的 $e_2,e_3,\dots$ 仍满足 Bessel 不等式，但 $e_1$ 与它们都正交。

## [tf] 难度3
设 $M$ 是 Hilbert 空间 $H$ 的子空间（不要求闭），则 $(M^\perp)^\perp=M$。

= 错

### 解析
$(M^\perp)^\perp$ 总是闭子空间，它等于 $M$ 的闭包 $\overline M$。取 $H=\ell^2$，$M=c_{00}$：与每个 $e_n$ 正交的向量只有零向量，$M^\perp=\{0\}$，于是 $(M^\perp)^\perp=\ell^2\ne c_{00}$。只有当 $M$ 是闭子空间时才有 $(M^\perp)^\perp=M$。

## [choice] 难度4
设 $(e_n)_{n\ge1}$ 是 Hilbert 空间 $H$ 中的标准正交列。对下列哪个系数列 $(c_n)$，级数 $\sum_{n=1}^\infty c_ne_n$ 在 $H$ 中收敛？

- ( ) $c_n=1$
- ( ) $c_n=\frac{1}{\sqrt n}$
- ( ) $c_n=\frac{(-1)^n}{\sqrt n}$
- (x) $c_n=\frac1n$

### 解析
$\sum c_ne_n$ 在 $H$ 中收敛当且仅当 $\sum|c_n|^2<\infty$。$c_n=\frac1n$ 时 $\sum\frac1{n^2}<\infty$，收敛。$c_n=\frac1{\sqrt n}$ 与 $c_n=\frac{(-1)^n}{\sqrt n}$ 都有 $\sum|c_n|^2=\sum\frac1n=\infty$，不收敛；交错的符号在这里帮不上忙，因为各项互相正交，不会抵消，$\bigl\|\sum_{k=n+1}^mc_ke_k\bigr\|^2=\sum_{k=n+1}^m|c_k|^2$。

## [open] 难度4
设 $M$ 是 Hilbert 空间 $H$ 的闭子空间。证明 $(M^\perp)^\perp=M$。

### 解析
**$M\subseteq(M^\perp)^\perp$。** 设 $m\in M$。对任意 $z\in M^\perp$，按正交补的定义 $\langle z,m\rangle=0$，于是 $\langle m,z\rangle=\overline{\langle z,m\rangle}=0$，所以 $m\in(M^\perp)^\perp$。这一步不需要 $M$ 闭。

**$(M^\perp)^\perp\subseteq M$。** 设 $x\in(M^\perp)^\perp$。$M$ 是闭子空间，由投影定理 $x=y+z$，$y\in M$，$z\in M^\perp$。由上一步 $y\in(M^\perp)^\perp$，而 $(M^\perp)^\perp$ 是子空间，所以 $z=x-y\in(M^\perp)^\perp$。于是 $z$ 同时属于 $M^\perp$ 和 $(M^\perp)^\perp$，与自己正交：$\langle z,z\rangle=0$，$z=0$。故 $x=y\in M$。

第二步用到了投影定理，因而用到了 $M$ 闭和 $H$ 完备。对不闭的子空间，同样的论证应用于 $\overline M$（注意 $\overline M^{\,\perp}=M^\perp$）给出 $(M^\perp)^\perp=\overline M$。

## [open] 难度5
设 $H$ 是实 Hilbert 空间，$C$ 是 $H$ 的非空闭凸子集，$x\in H$，$y\in C$。证明：$y$ 是 $C$ 中离 $x$ 最近的点，当且仅当对一切 $z\in C$ 有

$$\langle x-y,\,z-y\rangle\le0.$$

### 解析
**必要性。** 设 $y$ 是最近点，任取 $z\in C$ 和 $t\in(0,1]$。$C$ 是凸集，所以 $y+t(z-y)=(1-t)y+tz\in C$，于是

$$\|x-y\|^2\le\|x-y-t(z-y)\|^2=\|x-y\|^2-2t\langle x-y,z-y\rangle+t^2\|z-y\|^2.$$

消去 $\|x-y\|^2$ 并除以 $t>0$，得 $2\langle x-y,z-y\rangle\le t\|z-y\|^2$。令 $t\to0^+$，得 $\langle x-y,z-y\rangle\le0$。

**充分性。** 设不等式对一切 $z\in C$ 成立。把 $x-z$ 写成 $(x-y)-(z-y)$ 并展开：

$$\|x-z\|^2=\|x-y\|^2-2\langle x-y,z-y\rangle+\|z-y\|^2\ge\|x-y\|^2,$$

因为右边后两项都非负。所以 $y$ 是最近点。

**几何意义。** 条件是说从 $y$ 指向 $x$ 的向量与从 $y$ 指向 $C$ 中任一点的向量夹角不小于直角。当 $C$ 是闭子空间时，$z-y$ 可以取遍 $C$ 中所有向量 $m$ 及其相反向量 $-m$，不等式就变成 $\langle x-y,m\rangle=0$，回到投影定理中的正交条件。
