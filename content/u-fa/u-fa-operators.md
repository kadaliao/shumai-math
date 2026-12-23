---
id: u-fa-operators
summary: 线性算子连续当且仅当有界；算子范数度量最大拉伸倍数，全体有界算子又构成一个赋范空间。
---

# 直觉

线性代数里，$\R^n$ 到 $\R^m$ 的线性映射就是矩阵，它自动连续：输入变一点，输出只变一点。到了无穷维，这件事不再理所当然。

看求导运算 $D:x\mapsto x'$，它是线性的。取 $x_n(t)=\frac1n\sin(n^2t)$，这列函数的最大值是 $\frac1n$，一致地趋于零；可是导数 $x_n'(t)=n\cos(n^2t)$ 的最大值是 $n$，趋于无穷。输入任意小，输出可以任意大，$D$ 在最大值范数下不连续。下图画的是 $n=3$ 的情形：振幅只有 $\frac13$ 的那条曲线是 $x_3$，另一条是它的导数，振幅是 $3$。

```plot
y = sin(9x)/3
y = 3cos(9x)
x: 0, 3.2
y: -3.5, 3.5
```

对线性映射来说，连续与否只取决于一件事：它会不会把单位球“撑破”。如果存在常数 $M$ 使 $\|Tx\|\le M\|x\|$ 对所有 $x$ 成立，算子就是连续的；这样的 $M$ 中最小的那个叫**算子范数**，它是 $T$ 的最大拉伸倍数。有了它，算子本身也成了可以度量远近的“向量”，于是能谈算子列的收敛、算子的级数，方程 $(I-T)x=y$ 也就能像等比级数那样求解。

# 讲解

## 有界线性算子

设 $X,Y$ 是同一数域 $\mathbb K$ 上的赋范空间。映射 $T:X\to Y$ 称为**线性算子**，如果 $T(\alpha x+\beta y)=\alpha Tx+\beta Ty$。$Y=\mathbb K$ 时称为**线性泛函**。

**定义** 线性算子 $T$ 称为**有界**的，如果存在常数 $M\ge0$，使得对一切 $x\in X$

$$\|Tx\|\le M\|x\|.$$

注意这里的“有界”不是说值域有界。非零线性算子的值域是一个非零子空间，一定无界。“有界”说的是 $T$ 把有界集映成有界集，等价地说，把单位球映成有界集。

> **定理 1** 对赋范空间之间的线性算子 $T:X\to Y$，以下条件等价：
> 1. $T$ 在某一点连续；
> 2. $T$ 在 $X$ 上处处连续；
> 3. $T$ 是 Lipschitz 的：存在 $M$ 使 $\|Tx-Ty\|\le M\|x-y\|$；
> 4. $T$ 有界。

**证明** $4\Rightarrow3$：$\|Tx-Ty\|=\|T(x-y)\|\le M\|x-y\|$。$3\Rightarrow2\Rightarrow1$ 显然。$1\Rightarrow4$：设 $T$ 在 $x_0$ 连续，则存在 $\delta>0$，当 $\|u\|\le\delta$ 时 $\|T(x_0+u)-Tx_0\|\le1$，即 $\|Tu\|\le1$。对任意 $x\ne0$，令 $u=\delta x/\|x\|$，得 $\|Tx\|=\frac{\|x\|}{\delta}\|Tu\|\le\frac1\delta\|x\|$。

线性把“一点处的局部性质”放大成了整体性质，这是线性算子理论里反复出现的现象。

## 算子范数

有界线性算子 $T$ 的**范数**定义为

$$\|T\|=\sup_{\|x\|\le1}\|Tx\|.$$

当 $X\ne\{0\}$ 时它还等于

$$\sup_{\|x\|=1}\|Tx\|=\sup_{x\ne0}\frac{\|Tx\|}{\|x\|}=\min\{M\ge0:\ \|Tx\|\le M\|x\|\ \text{对一切}\ x\ \text{成立}\}.$$

最常用的是由此得到的基本不等式

$$\|Tx\|\le\|T\|\,\|x\|.$$

**计算算子范数的两步法**：

1. **上界**：对任意 $x$ 证明 $\|Tx\|\le M\|x\|$，得 $\|T\|\le M$；
2. **下界**：找一个具体的 $x$ 使 $\|Tx\|=M\|x\|$，或者找一列 $x_n$ 使 $\|Tx_n\|/\|x_n\|\to M$，得 $\|T\|\ge M$。

上确界不一定能取到（见例 2），所以第二步有时只能用点列逼近。

## 例子

| 算子 | 空间 | 范数 |
| --- | --- | --- |
| 矩阵 $A=(a_{ij})$ | $(\mathbb K^n,\lVert\cdot\rVert_\infty)\to(\mathbb K^m,\lVert\cdot\rVert_\infty)$ | $\max_i\sum_j\lvert a_{ij}\rvert$（最大行和） |
| 矩阵 $A=(a_{ij})$ | $(\mathbb K^n,\lVert\cdot\rVert_1)\to(\mathbb K^m,\lVert\cdot\rVert_1)$ | $\max_j\sum_i\lvert a_{ij}\rvert$（最大列和） |
| 乘法算子 $(M_\varphi x)(t)=\varphi(t)x(t)$，$\varphi$ 连续 | $C[a,b]$ | $\lVert\varphi\rVert_\infty$ |
| 右移 $S(x_1,x_2,\dots)=(0,x_1,x_2,\dots)$ | $\ell^p$ | $1$（保持范数） |
| 左移 $L(x_1,x_2,\dots)=(x_2,x_3,\dots)$ | $\ell^p$ | $1$ |
| 积分算子 $(Vx)(t)=\int_0^tx(s)\,\dd s$ | $C[0,1]$ | $1$ |
| 取值泛函 $\delta_{t_0}(x)=x(t_0)$ | $C[a,b]$ | $1$ |
| 求导 $Dx=x'$ | $(C^1[0,1],\lVert\cdot\rVert_\infty)\to C[0,1]$ | 无界 |

以最大行和为例走一遍两步法。上界：$|(Ax)_i|\le\sum_j|a_{ij}||x_j|\le\bigl(\sum_j|a_{ij}|\bigr)\|x\|_\infty$。下界：设第 $i_0$ 行的行和最大，取 $x_j$ 为模 $1$ 的数使 $a_{i_0j}x_j=|a_{i_0j}|$（实数情形就是 $a_{i_0j}$ 的符号），则 $\|x\|_\infty=1$ 且 $(Ax)_{i_0}=\sum_j|a_{i_0j}|$。

移位算子展示了无穷维的新现象：$LS=I$，但 $SL\ne I$（$SL$ 把第一个坐标抹成 $0$）。$S$ 是单射而不是满射，$L$ 是满射而不是单射。有限维空间到自身的线性映射不可能这样。

> **定理 2** 若 $X$ 是有限维赋范空间，则 $X$ 到任意赋范空间 $Y$ 的线性算子都有界。

**证明** 取 $X$ 的基 $e_1,\dots,e_n$。对 $x=\sum_k\alpha_ke_k$，$\|Tx\|\le\sum_k|\alpha_k|\,\|Te_k\|\le\bigl(\max_k\|Te_k\|\bigr)\sum_k|\alpha_k|$。而 $x\mapsto\sum_k|\alpha_k|$ 是 $X$ 上的一个范数，有限维空间上范数都等价，所以 $\sum_k|\alpha_k|\le C\|x\|$。

无界线性算子因此只可能出现在无穷维定义域上，而且同一个算子是否有界与范数的选取有关：$D$ 在 $\|\cdot\|_\infty$ 下无界，但如果给 $C^1[0,1]$ 配上范数 $\|x\|_{C^1}=\|x\|_\infty+\|x'\|_\infty$，就有 $\|Dx\|_\infty\le\|x\|_{C^1}$，$D$ 变成有界算子。

## 算子空间 $\mathcal B(X,Y)$

全体从 $X$ 到 $Y$ 的有界线性算子记作 $\mathcal B(X,Y)$，$\mathcal B(X,X)$ 简记为 $\mathcal B(X)$。按 $(S+T)x=Sx+Tx$、$(\alpha T)x=\alpha Tx$ 定义运算，它是向量空间，算子范数是它上面的范数（三条公理都可以逐条验证）。按算子范数的收敛 $\|T_n-T\|\to0$ 称为**一致收敛**，它比对每个 $x$ 都有 $T_nx\to Tx$（**强收敛**，也叫逐点收敛）要强。

> **定理 3** 若 $Y$ 是 Banach 空间，则 $\mathcal B(X,Y)$ 是 Banach 空间。

**证明** 设 $(T_n)$ 是 $\mathcal B(X,Y)$ 中的 Cauchy 列。对每个 $x$，$\|T_nx-T_mx\|\le\|T_n-T_m\|\,\|x\|$，所以 $(T_nx)$ 是 $Y$ 中的 Cauchy 列，由 $Y$ 完备它有极限，记作 $Tx$。$T$ 显然是线性的。任给 $\varepsilon>0$，取 $N$ 使 $m,n\ge N$ 时 $\|T_n-T_m\|\le\varepsilon$，则 $\|T_nx-T_mx\|\le\varepsilon\|x\|$；令 $m\to\infty$ 得 $\|T_nx-Tx\|\le\varepsilon\|x\|$。这说明 $T_n-T$ 有界，从而 $T=T_n-(T_n-T)$ 有界，并且 $\|T_n-T\|\le\varepsilon$，即 $T_n\to T$。

特别地，$X^*=\mathcal B(X,\mathbb K)$ 称为 $X$ 的**对偶空间**。因为 $\mathbb K$ 完备，不论 $X$ 是否完备，$X^*$ 总是 Banach 空间。

算子可以复合。若 $T\in\mathcal B(X,Y)$，$S\in\mathcal B(Y,Z)$，则 $\|STx\|\le\|S\|\,\|Tx\|\le\|S\|\,\|T\|\,\|x\|$，所以

$$\|ST\|\le\|S\|\,\|T\|,\qquad\|T^n\|\le\|T\|^n.$$

另外两条常用事实：

- 有界算子的**核** $\ker T=\{x:Tx=0\}$ 是闭子空间（它是闭集 $\{0\}$ 在连续映射下的原像）。值域则不一定闭。
- **稠密延拓**：设 $X_0$ 是 $X$ 的稠密子空间，$Y$ 是 Banach 空间，$T_0\in\mathcal B(X_0,Y)$。则 $T_0$ 可以唯一地延拓成 $T\in\mathcal B(X,Y)$，并且 $\|T\|=\|T_0\|$。做法是对 $x_n\to x$（$x_n\in X_0$）令 $Tx=\lim T_0x_n$；$(T_0x_n)$ 是 Cauchy 列，$Y$ 完备保证极限存在。许多算子（例如 $L^2$ 上的 Fourier 变换）正是先在好的稠密子空间上定义，再这样延拓出来的。

## 逆算子与 Neumann 级数

$T\in\mathcal B(X,Y)$ 称为**可逆**的，如果它是双射并且逆映射 $T^{-1}$ 也有界。双射的线性算子，其逆自动是线性的，但是否有界需要另外验证；$T^{-1}$ 有界等价于存在 $c>0$ 使 $\|Tx\|\ge c\|x\|$ 对一切 $x$ 成立。

数的等比级数 $\frac1{1-q}=\sum_nq^n$（$|q|<1$）在算子层面同样成立，前提是空间完备。

> **定理 4（Neumann 级数）** 设 $X$ 是 Banach 空间，$T\in\mathcal B(X)$，$\|T\|<1$。则 $I-T$ 可逆，
> $$(I-T)^{-1}=\sum_{n=0}^\infty T^n,\qquad\|(I-T)^{-1}\|\le\frac{1}{1-\|T\|}.$$

**证明** $\sum_n\|T^n\|\le\sum_n\|T\|^n=\frac1{1-\|T\|}<\infty$。$\mathcal B(X)$ 是 Banach 空间，绝对收敛的级数收敛，记 $S=\sum_{n=0}^\infty T^n$，$S_N$ 为前 $N+1$ 项的部分和。直接相乘得 $(I-T)S_N=S_N(I-T)=I-T^{N+1}$，而 $\|T^{N+1}\|\le\|T\|^{N+1}\to0$。令 $N\to\infty$，得 $(I-T)S=S(I-T)=I$。

方程 $x-Tx=y$ 的解因此可以写成 $x=y+Ty+T^2y+\cdots$，这正是逐次逼近法。一个推论是：对可逆算子作足够小的扰动，仍然可逆，即可逆算子全体是 $\mathcal B(X)$ 中的开集。

# 例题

## 例 1：求一个泛函的范数

在实空间 $C[0,1]$（最大值范数）上定义 $\varphi(x)=\int_0^1t\,x(t)\,\dd t$。求 $\|\varphi\|$。

### 解

**上界。** 对任意 $x\in C[0,1]$，

$$|\varphi(x)|\le\int_0^1t\,|x(t)|\,\dd t\le\|x\|_\infty\int_0^1t\,\dd t=\frac12\|x\|_\infty,$$

所以 $\|\varphi\|\le\frac12$。

**下界。** 取 $x\equiv1$，$\|x\|_\infty=1$，$\varphi(x)=\int_0^1t\,\dd t=\frac12$，所以 $\|\varphi\|\ge\frac12$。

综上 $\|\varphi\|=\frac12$，并且上确界在 $x\equiv1$ 处取到。

## 例 2：范数取不到的泛函

在实空间 $C[0,1]$ 上定义 $\varphi(x)=\int_0^{1/2}x(t)\,\dd t-\int_{1/2}^1x(t)\,\dd t$。证明 $\|\varphi\|=1$，但不存在 $\|x\|_\infty\le1$ 的 $x$ 使 $|\varphi(x)|=1$。

### 解

**上界。** $|\varphi(x)|\le\int_0^1|x(t)|\,\dd t\le\|x\|_\infty$，故 $\|\varphi\|\le1$。

**下界。** 想让 $\varphi(x)$ 尽量大，$x$ 应当在左半段取 $1$、右半段取 $-1$，但这样的函数不连续，只能用连续函数去逼近。对 $n\ge3$，令 $x_n$ 在 $\bigl[0,\frac12-\frac1n\bigr]$ 上为 $1$，在 $\bigl[\frac12+\frac1n,1\bigr]$ 上为 $-1$，中间用线段连接（经过点 $\bigl(\frac12,0\bigr)$）。则 $\|x_n\|_\infty=1$，且

$$\int_0^{1/2}x_n=\Bigl(\frac12-\frac1n\Bigr)+\frac1{2n}=\frac12-\frac1{2n},$$

其中 $\frac1{2n}$ 是从 $1$ 线性降到 $0$ 的那一段下方的三角形面积。由对称性 $\int_{1/2}^1x_n=-\bigl(\frac12-\frac1{2n}\bigr)$，于是 $\varphi(x_n)=1-\frac1n\to1$。所以 $\|\varphi\|\ge1$，从而 $\|\varphi\|=1$。

**取不到。** 设 $\|x\|_\infty\le1$ 且 $\varphi(x)=1$。则

$$\int_0^{1/2}\bigl(1-x(t)\bigr)\,\dd t+\int_{1/2}^1\bigl(1+x(t)\bigr)\,\dd t=1-\varphi(x)=0.$$

两个被积函数连续且非负，积分为零迫使它们恒为零：$x=1$ 于 $\bigl[0,\frac12\bigr]$，$x=-1$ 于 $\bigl[\frac12,1\bigr]$，在 $t=\frac12$ 处矛盾。若 $\varphi(x)=-1$，对 $-x$ 用同样的论证。

这个例子说明：算子范数定义里的 $\sup$ 一般不能换成 $\max$。无穷维空间的单位球不紧，连续函数在其上未必取到上确界。

## 例 3：求导算子无界

设 $X=C^1[0,1]$ 配最大值范数 $\|\cdot\|_\infty$，$D:X\to C[0,1]$，$Dx=x'$。证明 $D$ 无界。

### 解

要否定“存在 $M$ 使 $\|Dx\|_\infty\le M\|x\|_\infty$ 对一切 $x$ 成立”，只需找一列 $x_n$ 使比值 $\|Dx_n\|_\infty/\|x_n\|_\infty$ 无界。

取 $x_n(t)=t^n$。则 $\|x_n\|_\infty=1$，而 $Dx_n=nt^{n-1}$，$\|Dx_n\|_\infty=n$。比值等于 $n$，无界，所以 $D$ 不是有界算子。

由定理 1，这等价于 $D$ 不连续。直接看也很清楚：$y_n=\frac1nx_n$ 满足 $\|y_n\|_\infty=\frac1n\to0$，但 $\|Dy_n\|_\infty=1$ 不趋于零。

# 易错点

- 把“有界算子”理解成值域有界。有界指的是 $\|Tx\|\le M\|x\|$，即单位球的像有界；非零线性算子的值域总是无界的。
- 只做一半就下结论。由 $\|Tx\|\le M\|x\|$ 只能得到 $\|T\|\le M$；还必须说明 $M$ 不能再小（找到取等的 $x$ 或逼近的点列），才能断言 $\|T\|=M$。
- 默认上确界能取到。例 2 中 $\|\varphi\|=1$，却没有任何单位球中的 $x$ 使 $|\varphi(x)|=1$。
- 认为线性映射自动连续。这只在定义域有限维时成立；求导算子在最大值范数下就是无界的。
- 混淆两种收敛。$\|T_n-T\|\to0$（一致收敛）蕴含对每个 $x$ 有 $T_nx\to Tx$（强收敛），反之不然：$\ell^2$ 上 $L^n$（左移 $n$ 次）对每个 $x$ 满足 $L^nx\to0$，但 $\|L^n\|=1$。
- 以为 $\|ST\|=\|S\|\,\|T\|$。一般只有不等号，两个非零算子的乘积甚至可以是零。

# 题库

## [tf] 难度1
线性算子 $T:X\to Y$“有界”，指的是它的值域 $T(X)$ 是 $Y$ 中的有界集。

= 错

### 解析
有界的定义是存在 $M$ 使 $\|Tx\|\le M\|x\|$ 对一切 $x$ 成立，即 $T$ 把单位球映成有界集。值域有界的线性算子只有零算子：若 $Tx_0\ne0$，则 $\|T(nx_0)\|=n\|Tx_0\|\to\infty$。

## [fill] 难度2
把矩阵 $A=\begin{pmatrix}1&-2\\3&4\end{pmatrix}$ 看作 $(\R^2,\|\cdot\|_\infty)$ 到自身的算子，则 $\|A\|=$ ____

= 7

### 解析
在 $\|\cdot\|_\infty$ 下，矩阵的算子范数是最大行和：第一行 $|1|+|-2|=3$，第二行 $|3|+|4|=7$，所以 $\|A\|=7$。取 $x=(1,1)$ 可以验证：$Ax=(-1,7)$，$\|Ax\|_\infty=7=7\|x\|_\infty$。若按列求和得到的 $6$ 是 $\|\cdot\|_1$ 下的算子范数。

## [choice] 难度2
在 $C[0,1]$（最大值范数）上定义乘法算子 $(Mx)(t)=(2-3t)\,x(t)$，则 $\|M\|$ 等于

- (x) $2$
- ( ) $1$
- ( ) $3$
- ( ) $\frac56$

### 解析
乘法算子的范数等于乘子的最大模：$\|Mx\|_\infty\le\max_t|2-3t|\cdot\|x\|_\infty$，取 $x\equiv1$ 时取等。$|2-3t|$ 在 $[0,1]$ 上的最大值在端点处比较：$t=0$ 时为 $2$，$t=1$ 时为 $1$，所以 $\|M\|=2$。$\frac56$ 是 $\int_0^1|2-3t|\,\dd t$，把最大值误当成了积分；$1$ 是只看了 $t=1$ 处的值。

## [choice] 难度2
下列线性算子中，**无界**的是

- (x) $D:(C^1[0,1],\|\cdot\|_\infty)\to(C[0,1],\|\cdot\|_\infty)$，$Dx=x'$
- ( ) $V:C[0,1]\to C[0,1]$，$(Vx)(t)=\int_0^tx(s)\,\dd s$（最大值范数）
- ( ) $L:\ell^2\to\ell^2$，$L(x_1,x_2,\dots)=(x_2,x_3,\dots)$
- ( ) $M:C[0,1]\to C[0,1]$，$(Mx)(t)=t\,x(t)$（最大值范数）

### 解析
对 $x_n(t)=t^n$ 有 $\|x_n\|_\infty=1$，$\|Dx_n\|_\infty=n$，所以求导算子无界。其余三个都有界：$|(Vx)(t)|\le t\|x\|_\infty\le\|x\|_\infty$；左移只是丢掉数列的首项，$\|Lx\|_2\le\|x\|_2$；$|t\,x(t)|\le\|x\|_\infty$。

## [multi] 难度3
设 $T:X\to Y$ 是赋范空间之间的线性算子。下列条件中，与“$T$ 有界”**等价**的有

- (x) $T$ 在原点连续
- (x) $T$ 把 $X$ 中的有界集映成 $Y$ 中的有界集
- (x) 存在常数 $M$，使 $\|Tx-Ty\|\le M\|x-y\|$ 对一切 $x,y\in X$ 成立
- ( ) $\ker T$ 是 $X$ 的闭子空间

### 解析
在原点连续、Lipschitz 条件都与有界等价（定理 1）；把有界集映成有界集，取单位球即得 $\sup_{\|x\|\le1}\|Tx\|<\infty$，反过来由 $\|Tx\|\le\|T\|\|x\|$ 立得。核是闭的只是必要条件：求导算子 $D:(C^1[0,1],\|\cdot\|_\infty)\to C[0,1]$ 的核是常值函数全体，是一维子空间因而闭，但 $D$ 无界。

## [fill] 难度3
在 $\ell^1$ 上定义线性泛函 $f(x)=\sum_{k=1}^\infty\dfrac{3k}{k+1}\,x_k$，则 $\|f\|=$ ____

= 3

### 解析
上界：$|f(x)|\le\sum_k\frac{3k}{k+1}|x_k|\le3\sum_k|x_k|=3\|x\|_1$。下界：取 $e_k$（第 $k$ 项为 $1$），$\|e_k\|_1=1$，$f(e_k)=\frac{3k}{k+1}\to3$。所以 $\|f\|=\sup_k\frac{3k}{k+1}=3$。这个上确界取不到：每个系数都严格小于 $3$，$x\ne0$ 时 $|f(x)|<3\|x\|_1$。

## [choice] 难度3
设 $X$ 是 Banach 空间，$T\in\mathcal B(X)$，$\|T\|=\frac13$。Neumann 级数给出的估计 $\|(I-T)^{-1}\|\le\dfrac{1}{1-\|T\|}$ 的右端等于

- ( ) $3$
- (x) $\frac32$
- ( ) $\frac23$
- ( ) $\frac43$

### 解析
$\frac{1}{1-1/3}=\frac32$。它来自 $\|(I-T)^{-1}\|\le\sum_{n\ge0}\|T\|^n=1+\frac13+\frac19+\cdots$。$\frac43$ 是只算了 $1+\frac13$；$\frac23$ 是 $1-\|T\|$ 本身，忘了取倒数；$3$ 是 $\frac1{\|T\|}$。

## [tf] 难度3
若 $X$ 是有限维赋范空间，$Y$ 是任意赋范空间，则每个线性算子 $T:X\to Y$ 都有界。

= 对

### 解析
取基 $e_1,\dots,e_n$，$x=\sum\alpha_ke_k$，则 $\|Tx\|\le\max_k\|Te_k\|\cdot\sum_k|\alpha_k|$。有限维空间上所有范数等价，$\sum_k|\alpha_k|\le C\|x\|$，所以 $\|Tx\|\le C\max_k\|Te_k\|\cdot\|x\|$。注意条件是**定义域**有限维；值域有限维不够（无穷维空间上存在无界线性泛函）。

## [tf] 难度3
只要 $X$ 是 Banach 空间，$\mathcal B(X,Y)$ 就是 Banach 空间（$Y$ 是任意赋范空间）。

= 错

### 解析
$\mathcal B(X,Y)$ 的完备性来自**值空间** $Y$ 的完备性，而不是 $X$。取 $X=\mathbb K$：每个 $T\in\mathcal B(\mathbb K,Y)$ 由 $y=T(1)$ 唯一确定，且 $\|T\|=\|y\|$，所以 $\mathcal B(\mathbb K,Y)$ 与 $Y$ 等距同构。若 $Y$ 不完备，它也不完备。

## [choice] 难度4
在实空间 $C[0,1]$（最大值范数）上定义 $\varphi(x)=\int_0^1x(t)\,\dd t-x(0)$，则 $\|\varphi\|$ 等于

- ( ) $0$
- ( ) $1$
- (x) $2$
- ( ) $\frac12$

### 解析
上界：$|\varphi(x)|\le\int_0^1|x|+|x(0)|\le2\|x\|_\infty$。下界：想让积分接近 $1$ 而 $x(0)=-1$，取 $x_n$ 在 $t=0$ 处为 $-1$，在 $\bigl[0,\frac1n\bigr]$ 上线性升到 $1$，之后恒为 $1$。那段线性部分的积分为 $0$，所以 $\int_0^1x_n=1-\frac1n$，$\varphi(x_n)=2-\frac1n\to2$，而 $\|x_n\|_\infty=1$。因此 $\|\varphi\|=2$。用 $x\equiv1$ 试算只得到 $\varphi(x)=0$，一个试验函数不能说明范数小；选 $1$ 则是漏掉了其中一项的贡献。

## [open] 难度4
设 $T\in\mathcal B(X,Y)$，$S\in\mathcal B(Y,Z)$。证明 $\|ST\|\le\|S\|\,\|T\|$，并举例说明严格不等号可以出现。

### 解析
对任意 $x\in X$，两次使用基本不等式：

$$\|STx\|=\|S(Tx)\|\le\|S\|\,\|Tx\|\le\|S\|\,\|T\|\,\|x\|.$$

所以 $ST$ 有界，并且满足 $\|STx\|\le M\|x\|$ 的最小常数 $\|ST\|$ 不超过 $\|S\|\,\|T\|$。

严格不等号的例子：在 $(\R^2,\|\cdot\|_\infty)$ 上取 $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，即 $N(x_1,x_2)=(x_2,0)$。$\|Nx\|_\infty=|x_2|\le\|x\|_\infty$，且 $N(0,1)=(1,0)$，所以 $\|N\|=1$。但 $N^2=0$，于是 $\|N\cdot N\|=0<1=\|N\|\,\|N\|$。原因是 $N$ 把向量拉伸得最厉害的方向，并不是下一次作用时被拉伸得最厉害的方向。

## [open] 难度5
在 $C[0,1]$（最大值范数）上考虑 Volterra 算子 $(Vx)(t)=\int_0^tx(s)\,\dd s$。

(1) 证明对一切正整数 $n$ 有 $\|V^n\|=\dfrac1{n!}$。

(2) 证明对任意数 $\lambda$，算子 $I-\lambda V$ 都可逆（尽管 $\|\lambda V\|=|\lambda|$ 可以大于 $1$）。

### 解析
**(1)** 先用归纳法证明 $|(V^nx)(t)|\le\dfrac{t^n}{n!}\|x\|_\infty$。$n=1$ 时 $|(Vx)(t)|\le\int_0^t|x(s)|\,\dd s\le t\|x\|_\infty$。设对 $n$ 成立，则

$$|(V^{n+1}x)(t)|\le\int_0^t|(V^nx)(s)|\,\dd s\le\|x\|_\infty\int_0^t\frac{s^n}{n!}\,\dd s=\frac{t^{n+1}}{(n+1)!}\|x\|_\infty.$$

对 $t\in[0,1]$ 取最大值，得 $\|V^nx\|_\infty\le\frac1{n!}\|x\|_\infty$，即 $\|V^n\|\le\frac1{n!}$。另一方面取 $x\equiv1$，逐次积分得 $V^nx=\frac{t^n}{n!}$，其最大值为 $\frac1{n!}$，而 $\|x\|_\infty=1$，所以 $\|V^n\|\ge\frac1{n!}$。故 $\|V^n\|=\frac1{n!}$。这比一般估计 $\|V^n\|\le\|V\|^n=1$ 强得多。

**(2)** 考虑级数 $S=\sum_{n=0}^\infty\lambda^nV^n$。由 (1)，

$$\sum_{n=0}^\infty\|\lambda^nV^n\|=\sum_{n=0}^\infty\frac{|\lambda|^n}{n!}=e^{|\lambda|}<\infty.$$

$C[0,1]$ 完备，所以 $\mathcal B(C[0,1])$ 是 Banach 空间，绝对收敛的级数收敛，$S\in\mathcal B(C[0,1])$。记 $S_N=\sum_{n=0}^N\lambda^nV^n$，则

$$(I-\lambda V)S_N=S_N(I-\lambda V)=I-\lambda^{N+1}V^{N+1},$$

而 $\|\lambda^{N+1}V^{N+1}\|=\frac{|\lambda|^{N+1}}{(N+1)!}\to0$。令 $N\to\infty$ 得 $(I-\lambda V)S=S(I-\lambda V)=I$，所以 $I-\lambda V$ 是双射，逆算子 $S$ 有界，且 $\|S\|\le e^{|\lambda|}$。

Neumann 级数收敛所需要的其实不是 $\|T\|<1$，而是 $\sum_n\|T^n\|<\infty$。这个结论的含义是：积分方程 $x(t)-\lambda\int_0^tx(s)\,\dd s=y(t)$ 对任意连续的 $y$ 和任意 $\lambda$ 都有唯一连续解。例如 $y\equiv1$ 时解为 $x(t)=e^{\lambda t}$。
