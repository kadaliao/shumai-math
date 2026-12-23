---
id: g-comb-algebraic
summary: 用邻接矩阵与 Laplace 矩阵的特征值读出图的组合性质：闭途径计数、连通性、Cheeger 不等式与扩展图。
---

# 直觉

图是纯组合的对象，矩阵是线性代数的对象。把图写成邻接矩阵 $A$ 之后，一件看似不讲道理的事发生了：$A$ 的特征值——一组实数——竟然“知道”图的许多组合信息。它知道边数和三角形数，知道图是不是二部图、有几个连通分支、有多少棵生成树，甚至知道图“连得有多结实”：是否存在一个只需切断很少的边就能分离出来的大块。

原因有两条。其一，$A^k$ 的 $(u,v)$ 元素恰好是从 $u$ 到 $v$ 的长为 $k$ 的途径条数，所以矩阵的幂（进而特征值的幂和）在数途径。其二，Laplace 矩阵 $L$ 的二次型 $x^{\mathsf T}Lx=\sum_{uv\in E}(x_u-x_v)^2$ 衡量一个顶点函数沿着边的“起伏”；起伏小的非常数函数对应着稀疏的割。谱图论就是系统地利用这两条桥梁，其最重要的产物是**扩展图**：边很少却连通得极好的图，它们在计算机科学、数论和编码理论中无处不在。

# 讲解

## 邻接矩阵的谱

设 $G$ 是 $n$ 个顶点的简单无向图，邻接矩阵 $A$ 是实对称矩阵，由谱定理它有 $n$ 个实特征值（计重数）

$$\lambda_1\ge\lambda_2\ge\dots\ge\lambda_n$$

和一组标准正交的特征向量。这组特征值称为 $G$ 的**谱**。

**途径计数。** $(A^k)_{uv}$ 等于从 $u$ 到 $v$ 的长为 $k$ 的途径条数（对 $k$ 归纳）。因此 $\operatorname{tr}A^k=\sum_i\lambda_i^k$ 等于长为 $k$ 的闭途径条数。特别地，

$$\sum_i\lambda_i=0,\qquad\sum_i\lambda_i^2=2e(G),\qquad\sum_i\lambda_i^3=6\,t(G),$$

其中 $t(G)$ 是三角形个数（每个三角形给出 $6$ 条长为 $3$ 的闭途径：$3$ 个起点、$2$ 个方向）。

**基本性质。**

- 平均度 $\le\lambda_1\le$ 最大度 $\Delta(G)$。
- 若 $G$ 是 $d$-正则图，则 $\lambda_1=d$（全 $1$ 向量 $\mathbf 1$ 是特征向量），$d$ 的重数等于连通分支的个数，并且所有特征值满足 $|\lambda_i|\le d$。
- $G$ 是二部图当且仅当它的谱关于 $0$ 对称。对连通的 $d$-正则图，$G$ 是二部图当且仅当 $\lambda_n=-d$。

| 图 | 邻接谱（上标为重数） |
| --- | --- |
| 完全图 $K_n$ | $n-1,\ (-1)^{(n-1)}$ |
| 完全二部图 $K_{m,n}$ | $\sqrt{mn},\ 0^{(m+n-2)},\ -\sqrt{mn}$ |
| 圈 $C_n$ | $2\cos\frac{2\pi k}{n}$，$k=0,1,\dots,n-1$ |
| 超立方体 $Q_d$ | $d-2k$，重数 $\binom dk$，$k=0,\dots,d$ |
| Petersen 图 | $3,\ 1^{(5)},\ (-2)^{(4)}$ |

谱并不能决定图：存在不同构但谱相同的图（“同谱图”），最小的例子是星 $K_{1,4}$ 与 $C_4\cup K_1$，它们的谱都是 $2,0,0,0,-2$。

## Laplace 矩阵

设 $D$ 是度数对角矩阵，**Laplace 矩阵**为 $L=D-A$。对任意 $x\in\R^n$，

$$x^{\mathsf T}Lx=\sum_{uv\in E}(x_u-x_v)^2\ \ge0 .$$

所以 $L$ 半正定，特征值记为 $0=\mu_1\le\mu_2\le\dots\le\mu_n$。

- $\mu=0$ 的重数等于 $G$ 的连通分支数；特别地，$G$ 连通当且仅当 $\mu_2>0$。$\mu_2$ 称为**代数连通度**。
- 由 Courant–Fischer 极小极大原理，$\mu_2=\min\Bigl\{\dfrac{x^{\mathsf T}Lx}{x^{\mathsf T}x}:x\ne0,\ x\perp\mathbf 1\Bigr\}$。
- 对 $d$-正则图，$L=dI-A$，所以 $\mu_i=d-\lambda_i$。

**定理（矩阵—树定理，Kirchhoff）** 连通图 $G$ 的生成树个数为

$$\tau(G)=\frac1n\,\mu_2\mu_3\cdots\mu_n ,$$

它也等于 $L$ 删去任意一行及对应的列后所得矩阵的行列式。

## Cheeger 不等式与扩展图

对顶点子集 $S$，记 $e(S,\overline S)$ 为 $S$ 与其补集之间的边数。图的**边扩展常数**（Cheeger 常数）定义为

$$h(G)=\min_{0<|S|\le n/2}\frac{e(S,\overline S)}{|S|}.$$

$h(G)$ 大意味着任何一块顶点都有许多边通向外面，没有“瓶颈”。

**定理（离散 Cheeger 不等式）** 设 $G$ 是 $d$-正则图，则

$$\frac{d-\lambda_2}{2}\ \le\ h(G)\ \le\ \sqrt{2d\,(d-\lambda_2)} .$$

$d-\lambda_2=\mu_2$ 称为**谱间隙**。不等式说明：谱间隙大 $\Longleftrightarrow$ 扩展性好（在相差平方的意义下）。左边容易：把割 $S$ 的示性向量减去常数使之与 $\mathbf 1$ 正交，代入 Courant–Fischer。右边较难：取 $\mu_2$ 的特征向量，把顶点按分量大小排序，证明某个“前缀集合”给出稀疏的割；这同时是谱聚类算法的理论依据。

**扩展图族**是一列顶点数趋于无穷的 $d$-正则图（$d$ 固定），其 $h(G_n)\ge\varepsilon>0$，等价地，谱间隙有正下界。

**定理（扩展图混合引理）** 设 $G$ 是 $d$-正则图，$\lambda=\max(|\lambda_2|,|\lambda_n|)$。对任意顶点子集 $S,T$，记 $e(S,T)$ 为满足 $s\in S$、$t\in T$、$st\in E$ 的有序对 $(s,t)$ 的个数，则

$$\Bigl|e(S,T)-\frac{d|S||T|}{n}\Bigr|\le\lambda\sqrt{|S||T|}.$$

即 $\lambda$ 小的图中，任意两个集合之间的边数接近随机图中的期望值。

谱间隙能有多大？**Alon–Boppana 定理**说：对固定的 $d$，$n\to\infty$ 时任何 $d$-正则图都有 $\lambda_2\ge2\sqrt{d-1}-o(1)$。满足“除 $\pm d$ 外的特征值绝对值都不超过 $2\sqrt{d-1}$”的图称为 **Ramanujan 图**，它们是谱意义下最优的扩展图；其存在性与构造涉及深刻的数论（Lubotzky–Phillips–Sarnak、Margulis）以及交错多项式方法（Marcus–Spielman–Srivastava）。

## 特征值界的一个范例：Hoffman 界

**定理（Hoffman）** $n$ 个顶点的 $d$-正则图（$d\ge1$）的独立数满足 $\alpha(G)\le n\cdot\dfrac{-\lambda_n}{d-\lambda_n}$。

**证明。** 设 $S$ 是独立集，$s=|S|$，取 $x=\mathbf 1_S-\frac sn\mathbf 1$。因为 $S$ 内部没有边，$\mathbf 1_S^{\mathsf T}A\mathbf 1_S=0$；又 $A\mathbf 1=d\mathbf 1$，于是

$$x^{\mathsf T}Ax=0-2\cdot\frac sn\cdot ds+\frac{s^2}{n^2}\cdot dn=-\frac{ds^2}{n},\qquad x^{\mathsf T}x=s-\frac{s^2}{n}.$$

由 $x^{\mathsf T}Ax\ge\lambda_n\,x^{\mathsf T}x$ 得 $-\frac{ds}{n}\ge\lambda_n\bigl(1-\frac sn\bigr)$，整理即 $s\le\frac{-n\lambda_n}{d-\lambda_n}$。

“选一个与组合对象相关的试验向量，代入 Rayleigh 商”是谱图论最基本的论证模式。

# 例题

## 例 1：Petersen 图的谱

Petersen 图是 $10$ 个顶点的 $3$-正则图，任意两个相邻顶点没有公共邻点，任意两个不相邻顶点恰有一个公共邻点。求它的邻接谱。

```geo
点: a0(0,2) a1(1.9,0.62) a2(1.18,-1.62) a3(-1.18,-1.62) a4(-1.9,0.62) b0(0,1) b1(0.95,0.31) b2(0.59,-0.81) b3(-0.59,-0.81) b4(-0.95,0.31)
线段: a0-a1-a2-a3-a4-a0
线段: a0-b0 a1-b1 a2-b2 a3-b3 a4-b4
线段: b0-b2-b4-b1-b3-b0
```

### 解

**把组合条件写成矩阵方程。** $(A^2)_{uv}$ 是 $u,v$ 的公共邻点数（$u\ne v$ 时）或度数（$u=v$ 时）。由题设，

$$A^2=3I+0\cdot A+1\cdot(J-I-A),\qquad\text{即}\qquad A^2+A-2I=J,$$

其中 $J$ 是全 $1$ 矩阵。

**解特征值。** $\mathbf 1$ 是特征向量，特征值 $3$（验证：$9+3-2=10$，正是 $J\mathbf 1=10\cdot\mathbf 1$）。其余特征向量可取为与 $\mathbf 1$ 正交，对它们 $Jx=0$，所以特征值满足 $\lambda^2+\lambda-2=0$，即 $\lambda=1$ 或 $\lambda=-2$。

**定重数。** 设 $1$ 的重数为 $a$，$-2$ 的重数为 $b$。由维数 $1+a+b=10$ 和迹 $3+a-2b=0$，解得 $a=5$，$b=4$。

所以谱为 $3,\ 1^{(5)},\ (-2)^{(4)}$。检验：$\sum\lambda_i^2=9+5+16=30=2\times15$，与 $15$ 条边相符；$\sum\lambda_i^3=27+5-32=0$，Petersen 图没有三角形。

## 例 2：超立方体的谱与 Cheeger 常数

$Q_d$ 的顶点是 $\{0,1\}^d$，恰有一个坐标不同的两点相邻。求它的谱，并证明 $h(Q_d)=1$。

### 解

**特征向量。** 对每个 $S\subseteq\{1,\dots,d\}$，定义 $\chi_S(x)=(-1)^{\sum_{i\in S}x_i}$。把 $x$ 的第 $i$ 个坐标翻转，$\chi_S$ 在 $i\in S$ 时变号，否则不变。所以

$$(A\chi_S)(x)=\sum_{i=1}^d\chi_S(x\oplus e_i)=\bigl((d-|S|)-|S|\bigr)\chi_S(x)=(d-2|S|)\,\chi_S(x).$$

这 $2^d$ 个向量两两正交，构成一组特征基。特征值 $d-2k$ 的重数是 $\binom dk$。

**Cheeger 常数。** $\lambda_2=d-2$，谱间隙为 $2$。Cheeger 不等式的左边给出 $h(Q_d)\ge\frac{d-\lambda_2}{2}=1$。另一方面取 $S=\{x:x_1=0\}$，$|S|=2^{d-1}$，$S$ 的每个顶点恰有一条边（翻转第一个坐标）通向 $\overline S$，所以 $\frac{e(S,\overline S)}{|S|}=1$，$h(Q_d)\le1$。

因此 $h(Q_d)=1$。这也说明 Cheeger 不等式的左半边是紧的。注意 $Q_d$ 的度 $d=\log_2n$ 随顶点数增长，它不构成（度固定的）扩展图族。

## 例 3：用矩阵—树定理数生成树

求 $K_n$ 与 $K_{2,3}$ 的生成树个数。

### 解

**$K_n$。** $L=nI-J$。$J$ 的特征值是 $n$（一重）和 $0$（$n-1$ 重），所以 $L$ 的特征值是 $0$ 和 $n^{(n-1)}$。由矩阵—树定理，

$$\tau(K_n)=\frac1n\cdot n^{n-1}=n^{n-2},$$

这正是 Cayley 公式。

**$K_{2,3}$。** $K_{m,n}$ 的 Laplace 谱是 $0,\ m^{(n-1)},\ n^{(m-1)},\ m+n$（可由“在一侧上和为零且在另一侧上为零的向量”直接验证）。取 $m=2,n=3$：$0,2,2,3,5$。于是

$$\tau(K_{2,3})=\frac{2\cdot2\cdot3\cdot5}{5}=12 .$$

一般地 $\tau(K_{m,n})=m^{n-1}n^{m-1}$。

# 易错点

- 认为谱决定图。同谱不同构的图大量存在（如 $K_{1,4}$ 与 $C_4\cup K_1$）；谱甚至不能判断连通性——这个例子里一个连通、一个不连通。
- 混淆邻接谱与 Laplace 谱。连通性由 Laplace 矩阵零特征值的重数读出；对非正则图，邻接谱与 Laplace 谱之间没有简单的换算关系，$\mu_i=d-\lambda_i$ 只对 $d$-正则图成立。
- 把“$\lambda_2$ 大”当成扩展性好。恰恰相反：扩展性好对应谱间隙 $d-\lambda_2$ 大，即 $\lambda_2$ 远离 $d$。
- 用 $\sum\lambda_i^3$ 数三角形时忘记除以 $6$，或用 $\sum\lambda_i^2$ 数边时忘记除以 $2$。
- 把“二部图当且仅当 $-d$ 是特征值”用于不连通的正则图。不连通时只能推出“某个连通分支是二部图”。

# 题库

## [fill] 难度2
某个图的邻接谱是 $4,0,0,0,-2,-2$。这个图有 ____ 个三角形。

= 8

### 解析
$\sum\lambda_i^3=64+0+(-8)+(-8)=48$，三角形个数为 $\frac{48}{6}=8$。顺便 $\sum\lambda_i^2=16+4+4=24$，所以有 $12$ 条边。这其实是八面体图 $K_{2,2,2}$：它有 $6$ 个顶点、$12$ 条边、$2\times2\times2=8$ 个三角形。

## [choice] 难度2
完全二部图 $K_{3,3}$ 的邻接谱是

- (x) $3,0,0,0,0,-3$
- ( ) $3,3,0,0,-3,-3$
- ( ) $5,-1,-1,-1,-1,-1$
- ( ) $3,1,1,-1,-1,-3$

### 解析
$K_{m,n}$ 的邻接矩阵秩为 $2$，非零特征值为 $\pm\sqrt{mn}=\pm3$，其余 $4$ 个为 $0$。也可以用 $\sum\lambda_i^2=2e=18$ 排除干扰项：$3,3,0,0,-3,-3$ 的平方和是 $36$，$3,1,1,-1,-1,-3$ 的平方和是 $22$；$5,-1,-1,-1,-1,-1$ 是 $K_6$ 的谱（平方和 $30$，且关于 $0$ 不对称，不可能是二部图）。

## [tf] 难度2
如果两个图的邻接矩阵有相同的特征值（计重数），那么这两个图同构。

= 错

### 解析
反例：星 $K_{1,4}$ 的谱是 $2,0,0,0,-2$（$\pm\sqrt{1\cdot4}$ 加三个 $0$）；$C_4\cup K_1$ 的谱是 $C_4$ 的谱 $2,0,0,-2$ 再添一个 $0$，也是 $2,0,0,0,-2$。两图顶点数、边数相同，但一个连通一个不连通，显然不同构。

## [tf] 难度3
设 $G$ 是连通的 $d$-正则图（$d\ge1$）。则 $G$ 是二部图当且仅当 $-d$ 是 $G$ 的邻接矩阵的特征值。

= 对

### 解析
若 $G$ 是二部图，两部分为 $X,Y$，取 $x$ 在 $X$ 上为 $1$、在 $Y$ 上为 $-1$，则 $Ax=-dx$。反之设 $Ax=-dx$，$x\ne0$，取 $|x_u|$ 最大的顶点 $u$，不妨 $x_u>0$；$-dx_u=\sum_{v\sim u}x_v$ 迫使 $u$ 的所有邻点都满足 $x_v=-x_u$。由连通性逐步传播，所有分量绝对值相等且相邻顶点异号，按符号分成两部分就是二部划分。

## [fill] 难度2
超立方体 $Q_4$ 的邻接矩阵中，特征值 $0$ 的重数是 ____

= 6

### 解析
$Q_d$ 的特征值为 $d-2k$，重数 $\binom dk$。$d=4$ 时 $4-2k=0$ 给出 $k=2$，重数 $\binom42=6$。完整的谱是 $4,\ 2^{(4)},\ 0^{(6)},\ (-2)^{(4)},\ -4$。

## [fill] 难度3
Petersen 图的邻接谱为 $3,\ 1^{(5)},\ (-2)^{(4)}$。由矩阵—树定理，它的生成树个数是 ____

= 2000

### 解析
Petersen 图是 $3$-正则的，Laplace 特征值为 $\mu=3-\lambda$：$0,\ 2^{(5)},\ 5^{(4)}$。由矩阵—树定理，

$$\tau=\frac1{10}\cdot2^5\cdot5^4=\frac{32\times625}{10}=2000 .$$

常见错误是直接把邻接特征值相乘，或忘记除以顶点数 $10$。

## [choice] 难度3
对 Petersen 图（$n=10$，$d=3$，$\lambda_n=-2$），Hoffman 界给出的独立数上界是

- ( ) $3$
- (x) $4$
- ( ) $5$
- ( ) $6$

### 解析
$\alpha\le n\cdot\frac{-\lambda_n}{d-\lambda_n}=10\cdot\frac{2}{3+2}=4$。这个界是紧的：Petersen 图的独立数恰为 $4$。若把分母写成 $d+\lambda_n=1$ 或误用 $\lambda_2$，会得到错误的数值。

## [multi] 难度3
设 $G$ 是 $n$ 个顶点的 $d$-正则图，邻接特征值为 $\lambda_1\ge\dots\ge\lambda_n$。下列说法正确的有

- (x) $\lambda_1=d$
- (x) 特征值 $d$ 的重数等于 $G$ 的连通分支数
- ( ) $\lambda_2$ 越接近 $d$，$G$ 的边扩展常数的下界 $\frac{d-\lambda_2}{2}$ 越大
- (x) $\sum_i\lambda_i^2=nd$
- ( ) 若 $G$ 连通，则 $\lambda_n>-d$

### 解析
$\lambda_1=d$ 以及“$d$ 的重数等于连通分支数”是正则图谱的基本性质。平方和 $\sum\lambda_i^2=\operatorname{tr}A^2=2e=nd$。关于扩展性的说法反了：$\lambda_2$ 越接近 $d$，谱间隙 $d-\lambda_2$ 越小，Cheeger 下界越小。“$G$ 连通则 $\lambda_n>-d$”也不对：连通的二部正则图（如 $C_4$、$K_{3,3}$）有 $\lambda_n=-d$。

## [open] 难度3
设 $L=D-A$ 是图 $G$ 的 Laplace 矩阵。证明：(1) 对任意 $x\in\R^n$，$x^{\mathsf T}Lx=\sum_{uv\in E}(x_u-x_v)^2$；(2) $L$ 的特征值 $0$ 的重数等于 $G$ 的连通分支数。

### 解析
(1) 展开：

$$x^{\mathsf T}Lx=\sum_ud(u)x_u^2-\sum_{u,v}A_{uv}x_ux_v=\sum_ud(u)x_u^2-2\sum_{uv\in E}x_ux_v .$$

每条边 $uv$ 对 $\sum_ud(u)x_u^2$ 的贡献是 $x_u^2+x_v^2$，所以上式等于 $\sum_{uv\in E}(x_u^2+x_v^2-2x_ux_v)=\sum_{uv\in E}(x_u-x_v)^2$。

(2) 由 (1)，$L$ 半正定。对半正定矩阵，$Lx=0$ 当且仅当 $x^{\mathsf T}Lx=0$（一个方向显然；反过来，把 $x$ 按特征基展开，$x^{\mathsf T}Lx=\sum_i\mu_ic_i^2=0$ 迫使 $\mu_i>0$ 的分量全为零）。而 $x^{\mathsf T}Lx=0$ 当且仅当对每条边 $uv$ 有 $x_u=x_v$，即 $x$ 在每个连通分支上是常数。这样的向量构成的空间以各连通分支的示性向量为基，维数等于连通分支数 $c$。所以 $\ker L$ 的维数为 $c$；$L$ 对称可对角化，特征值 $0$ 的重数等于 $\dim\ker L=c$。

## [open] 难度4
设 $G$ 是 $n$ 个顶点的 $d$-正则图。证明 Cheeger 不等式的容易方向：$h(G)\ge\dfrac{d-\lambda_2}{2}$。

### 解析
设 $S$ 是任一满足 $0<|S|\le\frac n2$ 的顶点子集，$s=|S|$。取 $x=\mathbf 1_S-\frac sn\mathbf 1$，则 $\sum_ux_u=s-s=0$，即 $x\perp\mathbf 1$，且 $x\ne0$。

**分子。** Laplace 二次型对加常数不变：$x_u-x_v=(\mathbf 1_S)_u-(\mathbf 1_S)_v$，它在 $u,v$ 分居 $S$ 与 $\overline S$ 时为 $\pm1$，否则为 $0$。所以 $x^{\mathsf T}Lx=e(S,\overline S)$。

**分母。** $x^{\mathsf T}x=s\bigl(1-\frac sn\bigr)^2+(n-s)\frac{s^2}{n^2}=\frac{s(n-s)}{n}$。

**代入 Courant–Fischer。** $d$-正则图的 Laplace 第二小特征值为 $\mu_2=d-\lambda_2$，且 $\mu_2\le\frac{x^{\mathsf T}Lx}{x^{\mathsf T}x}$ 对所有非零的 $x\perp\mathbf 1$ 成立，于是

$$d-\lambda_2\le\frac{n\,e(S,\overline S)}{s(n-s)}\quad\Longrightarrow\quad\frac{e(S,\overline S)}{s}\ge(d-\lambda_2)\cdot\frac{n-s}{n}\ge\frac{d-\lambda_2}{2},$$

最后一步用到 $s\le\frac n2$，即 $\frac{n-s}{n}\ge\frac12$。对所有这样的 $S$ 取最小值，得 $h(G)\ge\frac{d-\lambda_2}{2}$。
