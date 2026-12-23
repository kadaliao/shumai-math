---
id: g-ag-cohomology
summary: 拟凝聚层是概形上的“模”；层上同调度量局部截面粘成整体截面的障碍，射影空间上可以算得一清二楚。
---

# 直觉

射影空间上处处正则的函数只有常数，函数太少，没法用函数来研究射影簇。出路是放宽“函数”的概念：$d$ 次齐次多项式 $F$ 不是 $\mathbb P^n$ 上的函数（$F(\lambda x)=\lambda^dF(x)$），但它是某个“扭过的函数层” $\mathcal O(d)$ 的整体截面。层 $\mathcal O(d)$ 局部上看都和函数层一样，只是粘合的方式不同。这类对象——局部上像模的层——就是拟凝聚层，它们之于概形，正如模之于环。

有了层，就要数截面。可是“取整体截面”不是正合的：层的满射 $\mathcal F\to\mathcal G$ 局部上每个截面都能提升，整体上却未必。上同调群 $H^1$ 正是装这种障碍的容器，$H^2,H^3,\dots$ 再装更高阶的障碍。它们的作用是把“求 $H^0$ 的维数”这种难题变成可以用正合列一步步推算的线性代数。

这个理论有三根支柱：仿射概形上一切高阶上同调为零（局部没有障碍）；射影空间上 $\mathcal O(d)$ 的上同调可以完全算出来；光滑射影簇上有 Serre 对偶，把 $H^i$ 与 $H^{n-i}$ 配对。曲线上的 Riemann–Roch 定理，就是这三件事合起来的结果。

# 讲解

## 拟凝聚层与凝聚层

设 $X=\operatorname{Spec}A$，$M$ 是 $A$-模。存在唯一的 $\mathcal O_X$-模层 $\widetilde M$ 使得

$$\widetilde M(D(f))=M_f,\qquad\widetilde M_{\mathfrak p}=M_{\mathfrak p},\qquad\Gamma(X,\widetilde M)=M.$$

**定义.** 概形 $X$ 上的 $\mathcal O_X$-模层 $\mathcal F$ 称为**拟凝聚**的，如果 $X$ 可被仿射开集 $U_i=\operatorname{Spec}A_i$ 覆盖，使 $\mathcal F|_{U_i}\cong\widetilde{M_i}$。若 $X$ 局部 Noether 且各 $M_i$ 都是有限生成模，称 $\mathcal F$ **凝聚**。

**定理.** $M\mapsto\widetilde M$ 是从 $A$-模范畴到 $\operatorname{Spec}A$ 上拟凝聚层范畴的等价，且是正合的；逆函子是 $\Gamma$。$A$ 为 Noether 环时，有限生成模对应凝聚层。

所以在仿射概形上，拟凝聚层只是模的另一种写法；到了非仿射的概形上，它才成为真正的新对象。常见的例子：

- 结构层 $\mathcal O_X$；闭子概形 $Z$ 的理想层 $\mathcal I_Z$ 与 $i_*\mathcal O_Z$，它们构成正合列 $0\to\mathcal I_Z\to\mathcal O_X\to i_*\mathcal O_Z\to0$；
- **局部自由层**（局部同构于 $\mathcal O^{\oplus r}$），即秩 $r$ 的向量丛；$r=1$ 时称为**可逆层**或线丛；
- 闭点 $P$ 处的摩天大楼层 $\kappa(P)$；
- 拟凝聚层的核、余核、直和、张量积仍然拟凝聚。

## 射影空间上的 $\mathcal O(d)$

设 $n\ge1$，$S=k[x_0,\dots,x_n]$，$\mathbb P^n=\mathbb P^n_k$，$U_i=\{x_i\ne0\}$。对分次 $S$-模 $M$ 可定义拟凝聚层 $\widetilde M$：$\widetilde M(U_i)$ 是局部化 $M_{x_i}$ 的 $0$ 次部分。令 $S(d)$ 为把分次平移 $d$ 的模（$S(d)_e=S_{d+e}$），

$$\mathcal O(d):=\widetilde{S(d)}.$$

具体地：$\mathcal O(d)$ 在 $U_i$ 上的截面是“$d$ 次齐次分式” $\frac{F}{x_i^m}$（$\deg F=m+d$）。乘以 $x_i^{-d}$ 给出 $\mathcal O(d)|_{U_i}\cong\mathcal O_{U_i}$，所以 $\mathcal O(d)$ 是可逆层，转移函数是 $\left(\frac{x_i}{x_j}\right)^d$。并且 $\mathcal O(d)\otimes\mathcal O(e)\cong\mathcal O(d+e)$，$\mathcal O(d)^\vee\cong\mathcal O(-d)$。对层 $\mathcal F$ 记 $\mathcal F(d)=\mathcal F\otimes\mathcal O(d)$。

**命题.** $\Gamma(\mathbb P^n,\mathcal O(d))=S_d$。于是

$$h^0(\mathbb P^n,\mathcal O(d))=\binom{n+d}{n}\ (d\ge0),\qquad h^0(\mathbb P^n,\mathcal O(d))=0\ (d<0).$$

$d$ 次超曲面 $X=Z_+(F)$ 给出正合列 $0\to\mathcal O(-d)\xrightarrow{\ \cdot F\ }\mathcal O\to\mathcal O_X\to0$，这是计算的基本工具。**Serre 定理**：$\mathbb P^n$ 上每个凝聚层都形如 $\widetilde M$（$M$ 是有限生成分次模），并且 $d$ 充分大时 $\mathcal F(d)$ 由整体截面生成。

## 层上同调

$\Gamma(X,-)$ 是左正合函子，它的右导出函子就是**层上同调** $H^i(X,-)$：$H^0=\Gamma$，短正合列 $0\to\mathcal F'\to\mathcal F\to\mathcal F''\to0$ 诱导长正合列

$$0\to H^0(\mathcal F')\to H^0(\mathcal F)\to H^0(\mathcal F'')\to H^1(\mathcal F')\to H^1(\mathcal F)\to\cdots.$$

实际计算用 **Čech 上同调**：若 $X$ 分离，$\mathfrak U=\{U_i\}$ 是仿射开覆盖，$\mathcal F$ 拟凝聚，则 $H^i(X,\mathcal F)$ 等于 Čech 复形 $C^p=\prod_{i_0<\dots<i_p}\mathcal F(U_{i_0}\cap\dots\cap U_{i_p})$ 的上同调。

**基本定理.**

1. **（仿射消失，Serre）** 若 $X$ 仿射，$\mathcal F$ 拟凝聚，则 $H^i(X,\mathcal F)=0$（$i>0$）。对 Noether 概形，这条性质反过来刻画了仿射性。
2. **（Grothendieck 消失）** 若 $X$ 是 $n$ 维 Noether 概形，则对任意层 $\mathcal F$，$H^i(X,\mathcal F)=0$（$i>n$）。
3. **（有限性）** 若 $X$ 是域 $k$ 上的射影概形，$\mathcal F$ 凝聚，则 $H^i(X,\mathcal F)$ 是有限维 $k$-空间。记 $h^i=\dim_kH^i$，**Euler 示性数** $\chi(\mathcal F)=\sum_i(-1)^ih^i(\mathcal F)$ 对短正合列可加：$\chi(\mathcal F)=\chi(\mathcal F')+\chi(\mathcal F'')$。
4. **（Serre 消失）** 若 $X\subseteq\mathbb P^N$ 是射影概形，$\mathcal F$ 凝聚，则 $d$ 充分大时 $H^i(X,\mathcal F(d))=0$（$i>0$）。于是 $d\gg0$ 时 $h^0(\mathcal F(d))=\chi(\mathcal F(d))$，后者是 $d$ 的多项式，称为 **Hilbert 多项式**。

## 射影空间的上同调

**定理.** 对 $\mathbb P^n=\mathbb P^n_k$ 与任意整数 $d$：

1. $H^0(\mathbb P^n,\mathcal O(d))=S_d$；
2. $H^i(\mathbb P^n,\mathcal O(d))=0$，$0<i<n$；
3. $H^n(\mathbb P^n,\mathcal O(d))$ 以单项式 $x_0^{a_0}\cdots x_n^{a_n}$（所有 $a_i<0$，$\sum a_i=d$）为基。特别地

$$h^n(\mathbb P^n,\mathcal O(d))=\binom{-d-1}{n}\ (d\le-n-1),\qquad h^n(\mathbb P^n,\mathcal O(d))=0\ (d>-n-1);$$

4. 乘法给出完美配对 $H^0(\mathcal O(d))\times H^n(\mathcal O(-d-n-1))\to H^n(\mathcal O(-n-1))\cong k$。

证明是对标准覆盖 $\{U_0,\dots,U_n\}$ 直接计算 Čech 复形：各项是 $S$ 关于若干变元的局部化，最高阶上同调是 $S_{x_0\cdots x_n}$ 模掉“至少有一个指数非负”的单项式。

| | $h^0$ | $h^1$ | $h^2$ |
| --- | --- | --- | --- |
| $\mathbb P^1$，$\mathcal O(d)$ | $d+1$（$d\ge0$） | $-d-1$（$d\le-2$） | — |
| $\mathbb P^2$，$\mathcal O(d)$ | $\binom{d+2}{2}$（$d\ge0$） | $0$ | $\binom{-d-1}{2}$（$d\le-3$） |

未列出的情形均为 $0$。

## Serre 对偶

**定理（Serre 对偶）.** 设 $X$ 是代数闭域 $k$ 上的 $n$ 维光滑射影簇，$\omega_X=\bigwedge^n\Omega_X$ 是**典范层**（可逆层）。对有限秩局部自由层 $\mathcal F$ 有自然同构

$$H^i(X,\mathcal F)\cong H^{n-i}(X,\mathcal F^\vee\otimes\omega_X)^\vee.$$

对射影空间 $\omega_{\mathbb P^n}\cong\mathcal O(-n-1)$，上面定理的第 4 条正是 Serre 对偶的原型。

**曲线的情形.** 设 $C$ 是光滑射影曲线，$D$ 是除子。可逆层 $\mathcal O(D)$ 的整体截面是 $H^0(C,\mathcal O(D))=L(D)$，$\omega_C=\mathcal O(K)$。Serre 对偶给出

$$H^1(C,\mathcal O(D))\cong H^0(C,\mathcal O(K-D))^\vee,\qquad g=h^0(\omega_C)=h^1(\mathcal O_C).$$

于是 Riemann–Roch 定理等价于 $\chi(\mathcal O(D))=\deg D+1-g$：公式左边的 $\ell(D)-\ell(K-D)$ 原来是一个 Euler 示性数。

# 例题

## 例 1：用 Čech 复形计算 $\mathbb P^1$ 上的上同调

对 $\mathbb P^1$ 的标准覆盖 $U_0=\{x_0\ne0\}$，$U_1=\{x_1\ne0\}$，计算 $H^0$ 与 $H^1(\mathbb P^1,\mathcal O(d))$，并对 $d=-3$ 写出 $H^1$ 的一组基。

### 解

令 $t=\frac{x_1}{x_0}$。$\mathcal O(d)$ 的截面：

- 在 $U_0$ 上：$f(t)\,x_0^d$，$f\in k[t]$；
- 在 $U_1$ 上：$g(t^{-1})\,x_1^d$，$g\in k[t^{-1}]$；
- 在 $U_0\cap U_1$ 上：$h(t)\,x_0^d$，$h\in k[t,t^{-1}]$，且 $x_1^d=t^dx_0^d$。

Čech 复形只有两项：

$$\delta\colon k[t]\oplus k[t^{-1}]\to k[t,t^{-1}],\qquad(f,g)\mapsto f(t)-t^d\,g(t^{-1}).$$

**$H^0=\ker\delta$.** 要 $f(t)=t^dg(t^{-1})$。右边是次数 $\le d$ 的 Laurent 多项式，左边是多项式，所以 $f$ 是次数 $\le d$ 的多项式（$d<0$ 时只有 $0$）。$h^0=d+1$（$d\ge0$），对应 $x_0^{d-j}x_1^j$。

**$H^1=\operatorname{coker}\delta$.** 像由 $t^j$（$j\ge0$）与 $t^j$（$j\le d$）张成。没有被打到的单项式是 $t^j$，$d<j<0$。所以

$$h^1(\mathbb P^1,\mathcal O(d))=\begin{cases}-d-1,&d\le-2,\\0,&d\ge-1.\end{cases}$$

**$d=-3$.** 缺的单项式是 $t^{-2},t^{-1}$，$H^1(\mathbb P^1,\mathcal O(-3))$ 是二维的，以它们的类为基。与对偶一致：$h^1(\mathcal O(-3))=h^0(\mathcal O(3-2))=h^0(\mathcal O(1))=2$。

## 例 2：平面曲线的亏格公式

设 $C\subset\mathbb P^2$ 是 $d$ 次曲线（$d\ge1$）。用正合列 $0\to\mathcal O(-d)\to\mathcal O\to\mathcal O_C\to0$ 计算 $h^0(\mathcal O_C)$ 与 $h^1(\mathcal O_C)$。

### 解

$H^i(C,\mathcal O_C)=H^i(\mathbb P^2,i_*\mathcal O_C)$。写出长正合列，并代入 $\mathbb P^2$ 的上同调（$d\ge1$ 时 $h^0(\mathcal O(-d))=0$；$h^1$ 恒为零；$h^2(\mathcal O)=0$）：

$$\begin{aligned}0&\to\underbrace{H^0(\mathcal O(-d))}_{0}\to\underbrace{H^0(\mathcal O)}_{k}\to H^0(\mathcal O_C)\to\underbrace{H^1(\mathcal O(-d))}_{0}\\ &\to\underbrace{H^1(\mathcal O)}_{0}\to H^1(\mathcal O_C)\to H^2(\mathcal O(-d))\to\underbrace{H^2(\mathcal O)}_{0}.\end{aligned}$$

读出：

- $H^0(\mathcal O_C)\cong k$，$h^0(\mathcal O_C)=1$：$C$ 上整体正则函数只有常数（特别地平面曲线是连通的）。
- $H^1(\mathcal O_C)\cong H^2(\mathbb P^2,\mathcal O(-d))$，所以

$$h^1(\mathcal O_C)=\binom{d-1}{2}=\frac{(d-1)(d-2)}{2}.$$

当 $C$ 光滑时 $h^1(\mathcal O_C)=g$，这就证明了光滑平面曲线的亏格公式。对有奇点的曲线，这个数称为**算术亏格**，它只依赖于次数。

## 例 3：Hilbert 多项式区分两种三次曲线

求扭三次曲线 $C\subset\mathbb P^3$ 与平面三次曲线 $E\subset\mathbb P^2$ 的 Hilbert 多项式 $\chi(\mathcal O(m))$。

### 解

**扭三次曲线.** $C$ 是 $\nu\colon\mathbb P^1\to\mathbb P^3$，$[s:t]\mapsto[s^3:s^2t:st^2:t^3]$ 的像，$\nu$ 是到 $C$ 的同构，线性型拉回为三次型，所以 $\mathcal O_C(m)$ 对应 $\mathcal O_{\mathbb P^1}(3m)$。$\mathbb P^1$ 上 $\chi(\mathcal O(e))=e+1$ 对所有整数 $e$ 成立（由上面的表格逐段验证），所以

$$\chi(\mathcal O_C(m))=3m+1.$$

**平面三次曲线.** 由 $0\to\mathcal O_{\mathbb P^2}(m-3)\to\mathcal O_{\mathbb P^2}(m)\to\mathcal O_E(m)\to0$ 与 $\chi(\mathbb P^2,\mathcal O(e))=\binom{e+2}{2}$：

$$\chi(\mathcal O_E(m))=\binom{m+2}{2}-\binom{m-1}{2}=\frac{(m^2+3m+2)-(m^2-3m+2)}{2}=3m.$$

**比较.** 曲线的 Hilbert 多项式形如 $(\deg)\cdot m+(1-p_a)$。两条曲线次数都是 $3$，但常数项不同：扭三次曲线的算术亏格是 $0$，平面三次曲线的算术亏格是 $1$。Hilbert 多项式 $3m+1$ 与 $3m$ 把它们分开了。

# 易错点

- 把 $\mathcal O(d)$ 的截面当成函数。齐次多项式是 $\mathcal O(d)$ 的截面而不是 $\mathcal O$ 的截面；$d\ne0$ 时 $\mathcal O(d)\not\cong\mathcal O$。
- 认为“层的满射诱导整体截面的满射”。障碍在核 $\mathcal F'$ 的 $H^1$ 中；$H^1(X,\mathcal F')=0$ 时（例如仿射概形上的拟凝聚层）才有保证。
- 记错 $H^n(\mathbb P^n,\mathcal O(d))$ 非零的范围。它在 $d\le-n-1$ 时非零，例如 $H^1(\mathbb P^1,\mathcal O(-1))=0$，$H^1(\mathbb P^1,\mathcal O(-2))=k$。
- Serre 对偶中漏掉对偶层：是 $H^i(\mathcal F)$ 与 $H^{n-i}(\mathcal F^\vee\otimes\omega)$ 对偶，不是与 $H^{n-i}(\mathcal F\otimes\omega)$。
- 把 Čech 上同调对任意开覆盖都当成层上同调。需要覆盖由仿射开集组成（且概形分离、层拟凝聚），使各交集上没有高阶上同调。

# 题库

## [fill] 难度1
$h^0(\mathbb P^2,\mathcal O(3))=$ ____。

= 10

### 解析
$H^0(\mathbb P^2,\mathcal O(3))$ 是三个变元的三次齐次多项式空间，维数 $\binom{2+3}{2}=10$。这就是“平面三次曲线构成 $9$ 维射影空间”的来源。

## [tf] 难度2
对任意整数 $d$，都有 $H^1(\mathbb P^2,\mathcal O(d))=0$。

= 对

### 解析
$\mathbb P^n$ 上 $\mathcal O(d)$ 的“中间”上同调 $H^i$（$0<i<n$）全部为零。对 $n=2$ 就是 $H^1=0$。非零的只可能是 $H^0$（$d\ge0$）与 $H^2$（$d\le-3$）。注意 $\mathbb P^1$ 上 $H^1$ 是最高阶的，可以非零。

## [fill] 难度3
$h^1(\mathbb P^1,\mathcal O(-5))=$ ____。

= 4

### 解析
$h^1(\mathbb P^1,\mathcal O(d))=-d-1$（$d\le-2$），$d=-5$ 时为 $4$。Čech 计算中对应未被打到的单项式 $t^{-4},t^{-3},t^{-2},t^{-1}$。用 Serre 对偶检验：$h^1(\mathcal O(-5))=h^0(\mathcal O(5)\otimes\mathcal O(-2))=h^0(\mathcal O(3))=4$。答 $6$ 是算成了 $h^0(\mathcal O(5))$。

## [choice] 难度3
$h^2(\mathbb P^2,\mathcal O(-5))$ 等于

- ( ) $0$
- ( ) $3$
- (x) $6$
- ( ) $21$

### 解析
由 Serre 对偶，$\omega_{\mathbb P^2}=\mathcal O(-3)$，$h^2(\mathcal O(-5))=h^0(\mathcal O(5)\otimes\mathcal O(-3))=h^0(\mathcal O(2))=\binom42=6$。或用公式 $\binom{-d-1}{n}=\binom42$。$21=h^0(\mathcal O(5))$ 是忘了乘上典范层；$3=h^0(\mathcal O(1))$ 是把典范层当成了 $\mathcal O(-4)$。

## [multi] 难度3
下列说法正确的有

- (x) 若 $X$ 是仿射概形，$\mathcal F$ 是拟凝聚层，则 $H^i(X,\mathcal F)=0$（$i>0$）
- (x) $\mathbb P^n$（$n\ge1$）上的 $\mathcal O(d)$ 有非零整体截面当且仅当 $d\ge0$
- (x) 在 $n$ 维 Noether 概形上，任意层的 $H^i$ 在 $i>n$ 时为零
- ( ) $\mathbb P^n$ 上的任意凝聚层 $\mathcal F$ 都满足 $H^i(\mathbb P^n,\mathcal F)=0$（$i>0$）

### 解析
仿射概形上拟凝聚层的消失是 Serre 的仿射消失定理；$\mathcal O(d)$ 的截面由 $\Gamma(\mathbb P^n,\mathcal O(d))=S_d$ 得到；$i>n$ 时的消失是 Grothendieck 消失定理。“$\mathbb P^n$ 上任意凝聚层的高阶上同调为零”不对：$H^n(\mathbb P^n,\mathcal O(-n-1))\cong k\ne0$。正确的是 Serre 消失定理：把 $\mathcal F$ 扭上足够大的 $d$ 之后高阶上同调才消失。

## [tf] 难度3
设 $X$ 是 $n$ 维光滑射影簇，$\mathcal F$ 是有限秩局部自由层。Serre 对偶断言：$H^i(X,\mathcal F)$ 与 $H^{n-i}(X,\mathcal F\otimes\omega_X)$ 互为对偶空间。

= 错

### 解析
正确的陈述是 $H^i(X,\mathcal F)\cong H^{n-i}(X,\mathcal F^\vee\otimes\omega_X)^\vee$，要取对偶层 $\mathcal F^\vee$。反例：$X=\mathbb P^1$，$\mathcal F=\mathcal O(1)$，$i=0$。$h^0(\mathcal O(1))=2$，而 $h^1(\mathcal O(1)\otimes\mathcal O(-2))=h^1(\mathcal O(-1))=0$。按正确的公式：$h^1(\mathcal O(-1)\otimes\mathcal O(-2))=h^1(\mathcal O(-3))=2$。

## [choice] 难度4
设 $C\subset\mathbb P^2$ 是五次曲线。Euler 示性数 $\chi(\mathcal O_C)$ 等于

- (x) $-5$
- ( ) $6$
- ( ) $5$
- ( ) $-6$

### 解析
由 $0\to\mathcal O(-5)\to\mathcal O\to\mathcal O_C\to0$ 与可加性，$\chi(\mathcal O_C)=\chi(\mathcal O)-\chi(\mathcal O(-5))=1-h^2(\mathcal O(-5))=1-6=-5$。等价地 $h^0(\mathcal O_C)=1$，$h^1(\mathcal O_C)=\frac{4\cdot3}{2}=6$，$\chi=1-6$。选 $6$ 是把算术亏格当成了 $\chi$；选 $-6$ 是漏掉了 $h^0=1$。

## [open] 难度4
设 $C$ 是代数闭域上的光滑射影曲线。对除子 $D$ 和点 $P$，有层的短正合列 $0\to\mathcal O(D-P)\to\mathcal O(D)\to\kappa(P)\to0$，其中 $\kappa(P)$ 是 $P$ 处的摩天大楼层（茎为 $k$）。

(1) 证明对任意除子 $D$ 有 $\chi(\mathcal O(D))=\deg D+\chi(\mathcal O_C)$。

(2) 承认 Serre 对偶 $H^1(C,\mathcal O(D))\cong H^0(C,\mathcal O(K-D))^\vee$，由 (1) 推出 Riemann–Roch 定理。

### 解析
**(1)** 摩天大楼层 $\kappa(P)$ 的整体截面是 $k$；它的支集是一个点，取含 $P$ 的仿射开集 $U$ 与 $C\setminus\{P\}$ 作 Čech 覆盖（或直接由它是松层）可知 $H^1(C,\kappa(P))=0$。所以 $\chi(\kappa(P))=1$。由 $\chi$ 对短正合列的可加性，

$$\chi(\mathcal O(D))=\chi(\mathcal O(D-P))+1.$$

令 $\Phi(D)=\chi(\mathcal O(D))-\deg D$。因为 $\deg D=\deg(D-P)+1$，上式说明 $\Phi(D)=\Phi(D-P)$，即 $\Phi$ 在加上或减去一个点时不变。任何除子 $D=\sum n_PP$ 都可以从 $0$ 出发经有限次加、减点得到，所以 $\Phi(D)=\Phi(0)=\chi(\mathcal O_C)$，即

$$\chi(\mathcal O(D))=\deg D+\chi(\mathcal O_C).$$

**(2)** 曲线是一维的，$\chi(\mathcal O(D))=h^0(\mathcal O(D))-h^1(\mathcal O(D))$。$h^0(\mathcal O(D))=\ell(D)$。由 Serre 对偶，$h^1(\mathcal O(D))=h^0(\mathcal O(K-D))=\ell(K-D)$。取 $D=0$：$h^0(\mathcal O_C)=1$，$h^1(\mathcal O_C)=\ell(K)=g$，所以 $\chi(\mathcal O_C)=1-g$。代入 (1)：

$$\ell(D)-\ell(K-D)=\deg D+1-g.$$

这就是 Riemann–Roch 定理。可以看到，定理的“容易部分”是 Euler 示性数的可加性，“困难部分”全在 Serre 对偶里。
