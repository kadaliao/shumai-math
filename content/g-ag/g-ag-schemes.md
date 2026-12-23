---
id: g-ag-schemes
summary: 概形由仿射概形 Spec A 粘合而成，容纳幂零元、算术与泛点；纤维积统一了乘积、纤维与相交。
---

# 直觉

抛物线 $y=x^2$ 与直线 $y=c$ 交于两点 $(\pm\sqrt c,c)$。让 $c\to0$，两个交点合并成一个。作为点集，交集从两个点变成了一个点，“$2$”这个数丢了；但坐标环没有丢：$k[x]/(x^2-c)$ 始终是二维的，$c=0$ 时它是 $k[x]/(x^2)$，带着一个幂零元 $x$。经典的簇只认约化的环，看不见这个“重点”。如果想让“相交”“纤维”“极限”这些操作总有好的答案，就必须允许函数环里有幂零元。

第二个动机来自数论。方程 $x^2+y^2=z^2$ 可以在 $\Q$ 上解、在 $\F_p$ 上解、在 $\Z$ 上解，这些应当是同一个几何对象的不同侧面，但经典的簇只在一个固定的代数闭域上才有定义。

Grothendieck 的回答干净利落：**任何交换环 $A$ 都是某个几何空间 $\operatorname{Spec}A$ 上的函数环**，不管它有没有幂零元、是不是域上的代数。这些“仿射概形”再粘起来，就是概形。于是 $\operatorname{Spec}\Z$ 是一条“曲线”，它上面的点是素数；$\operatorname{Spec}\Z[x]$ 是一张“曲面”；数论与几何在同一种语言里书写。代价是点变得陌生了：有不闭的点，有剩余域各不相同的点。本节约定环都是含幺交换环。

# 讲解

## 仿射概形

回忆 $\operatorname{Spec}A$ 是 $A$ 的素理想集合，配以 Zariski 拓扑，$D(f)=\{\mathfrak p:\ f\notin\mathfrak p\}$ 构成拓扑基。

**结构层.** 在 $X=\operatorname{Spec}A$ 上存在唯一的环层 $\mathcal O_X$，使得对每个 $f\in A$

$$\mathcal O_X(D(f))=A_f,$$

限制映射是自然的局部化映射。（要验证的是层公理：若 $D(f)=\bigcup D(f_i)$，则相容的 $s_i\in A_{f_i}$ 能唯一粘成 $s\in A_f$。证明的核心是“单位分解” $f^N=\sum a_if_i^N$。）于是

$$\Gamma(X,\mathcal O_X)=A,\qquad\mathcal O_{X,\mathfrak p}=A_{\mathfrak p}.$$

每个茎都是局部环，$(X,\mathcal O_X)$ 是**局部环化空间**，称为**仿射概形**。

**函数的值.** 点 $\mathfrak p$ 的**剩余域**是 $\kappa(\mathfrak p)=A_{\mathfrak p}/\mathfrak pA_{\mathfrak p}=\operatorname{Frac}(A/\mathfrak p)$。$f\in A$ 在 $\mathfrak p$ 处的“值”是它在 $\kappa(\mathfrak p)$ 中的像。不同点处的值落在不同的域里：整数 $n$ 在 $\operatorname{Spec}\Z$ 的点 $(p)$ 处的值是 $n\bmod p\in\F_p$，在泛点 $(0)$ 处的值是 $n\in\Q$。函数在每一点取值为零当且仅当它幂零——函数不再由它的值决定。

**态射.** 局部环化空间的态射是 $(\varphi,\varphi^\#)$：连续映射 $\varphi\colon X\to Y$ 与层同态 $\varphi^\#\colon\mathcal O_Y\to\varphi_*\mathcal O_X$，要求在茎上诱导的 $\mathcal O_{Y,\varphi(x)}\to\mathcal O_{X,x}$ 是**局部同态**（把极大理想映入极大理想：在 $\varphi(x)$ 处为零的函数拉回后在 $x$ 处为零）。

**定理.** $\operatorname{Hom}(\operatorname{Spec}B,\operatorname{Spec}A)\cong\operatorname{Hom}_{\text{环}}(A,B)$。仿射概形范畴与交换环范畴反等价。

## 概形

**定义.** **概形**是局部环化空间 $(X,\mathcal O_X)$，其中每一点都有开邻域 $U$ 使 $(U,\mathcal O_X|_U)$ 同构于某个仿射概形。概形的态射就是局部环化空间的态射。

- 对任意概形 $X$ 与环 $A$：$\operatorname{Hom}(X,\operatorname{Spec}A)\cong\operatorname{Hom}_{\text{环}}(A,\Gamma(X,\mathcal O_X))$。特别地每个概形到 $\operatorname{Spec}\Z$ 有唯一的态射。给定 $X\to S$ 时称 $X$ 是 **$S$-概形**；$S=\operatorname{Spec}k$ 时说“$k$ 上的概形”。
- **粘合**：$\mathbb A^n_A=\operatorname{Spec}A[x_1,\dots,x_n]$；**射影空间** $\mathbb P^n_A$ 由 $n+1$ 片 $U_i=\operatorname{Spec}A\left[\frac{x_0}{x_i},\dots,\frac{x_n}{x_i}\right]$ 沿 $U_i\cap U_j$ 粘成。$\Gamma(\mathbb P^n_A,\mathcal O)=A$，所以 $A\ne0$、$n\ge1$ 时 $\mathbb P^n_A$ 不是仿射的。
- **闭子概形**：$\operatorname{Spec}A$ 的闭子概形与理想 $I\subseteq A$ 一一对应，即 $\operatorname{Spec}A/I\hookrightarrow\operatorname{Spec}A$。$V(x)$ 与 $V(x^2)\subset\mathbb A^1_k$ 底空间相同，却是不同的闭子概形。
- **开子概形**：任何开集 $U$ 配上 $\mathcal O_X|_U$。$\mathbb A^2_k\setminus\{0\}$ 是概形但不是仿射的。

## 概形上的点

| 概形 | 点 |
| --- | --- |
| $\operatorname{Spec}k$（$k$ 域） | 一个点 |
| $\operatorname{Spec}k[\varepsilon]/(\varepsilon^2)$ | 一个点，带一个“无穷小切向量” |
| 离散赋值环的谱 | 闭点 $\mathfrak m$ 与开的泛点 $(0)$ |
| $\mathbb A^1_k$，$k$ 代数闭 | 闭点 $(x-a)$，$a\in k$；泛点 $(0)$，剩余域 $k(x)$ |
| $\mathbb A^1_\R$ | 闭点：实数 $a$（剩余域 $\R$）与共轭复数对 $\{z,\bar z\}$（剩余域 $\C$）；泛点 |
| $\operatorname{Spec}\Z$ | 闭点 $(p)$，剩余域 $\F_p$；泛点 $(0)$，剩余域 $\Q$ |
| $\mathbb A^2_k$，$k$ 代数闭 | 闭点 $(a,b)$；每条不可约曲线的泛点 $(f)$；整个平面的泛点 $(0)$ |

一般地，不可约闭子集 $Z$ 有唯一的**泛点** $\eta$ 使 $\overline{\{\eta\}}=Z$。对代数闭域上的仿射簇 $X$，$\operatorname{Spec}k[X]$ 的闭点就是 $X$ 的点，非闭点是正维数不可约子簇的泛点。

**点函子.** 对概形 $T$，$X(T)=\operatorname{Hom}(T,X)$ 称为 $X$ 的 $T$-值点。若 $X=\operatorname{Spec}\Z[x_1,\dots,x_n]/(f_1,\dots,f_r)$，则 $X(\operatorname{Spec}R)$ 就是方程组在 $R^n$ 中的解集。由 Yoneda 引理，函子 $T\mapsto X(T)$ 决定 $X$。

## 概形的基本性质

| 性质 | 定义 | 对 $\operatorname{Spec}A$ |
| --- | --- | --- |
| 约化 | 各 $\mathcal O_X(U)$ 没有非零幂零元 | $A$ 约化 |
| 不可约 | 底空间不可约 | 幂零根是素理想 |
| 整 | 约化且不可约 | $A$ 是整环 |
| 局部 Noether | 可被 Noether 环的谱覆盖 | $A$ 是 Noether 环 |
| 在 $k$ 上有限型 | 可被有限个有限生成 $k$-代数的谱覆盖 | $A$ 是有限生成 $k$-代数 |
| 分离 | 对角态射 $X\to X\times_SX$ 是闭浸入 | 总成立 |
| 真（proper） | 有限型、分离且泛闭 | 仅当 $A$ 在基环上有限 |

分离性代替 Hausdorff 性（概形的底空间几乎从不 Hausdorff）：把两条仿射直线沿 $\mathbb A^1\setminus\{0\}$ 粘起来得到“有两个原点的直线”，它不分离。真性代替紧性：$\mathbb P^n_A\to\operatorname{Spec}A$ 是真的，$\mathbb A^1_k\to\operatorname{Spec}k$ 不是。

**簇**在概形语言中是：代数闭域 $k$ 上有限型的、分离的整概形。经典的拟射影簇都是这种概形（把闭点取出来就回到经典图像）。

## 纤维积

**定理.** 对任意态射 $X\to S$，$Y\to S$，纤维积 $X\times_SY$ 在概形范畴中存在：它带有到 $X$、$Y$ 的投影，并且对任意 $T$，给出 $T\to X\times_SY$ 等价于给出在 $S$ 上相容的一对 $T\to X$，$T\to Y$。仿射情形：

$$\operatorname{Spec}A\times_{\operatorname{Spec}R}\operatorname{Spec}B=\operatorname{Spec}(A\otimes_RB).$$

这里 $A\otimes_RB$ 是 $R$-代数的张量积，计算时最常用的是 $R[x]\otimes_RR[y]=R[x,y]$ 以及 $\big(R[x]/(f)\big)\otimes_RB=B[x]/(f)$。一般情形由仿射片粘合。纤维积一个构造统一了四种操作：

1. **乘积**：$\mathbb A^m_k\times_k\mathbb A^n_k=\mathbb A^{m+n}_k$。
2. **基变换**：$X_K=X\times_{\operatorname{Spec}k}\operatorname{Spec}K$，把 $k$ 上的概形看成 $K$ 上的。
3. **纤维**：态射 $f\colon X\to Y$ 在点 $y$ 上的纤维 $X_y=X\times_Y\operatorname{Spec}\kappa(y)$。它的底空间是 $f^{-1}(y)$，但带有概形结构（可以不约化）。
4. **相交**：闭子概形 $Z_1,Z_2\subseteq X$ 的交 $Z_1\times_XZ_2$；仿射时 $\operatorname{Spec}A/I\times_{\operatorname{Spec}A}\operatorname{Spec}A/J=\operatorname{Spec}A/(I+J)$。

要小心：$X\times_SY$ 的底**集合**一般不是底集合的纤维积。$\operatorname{Spec}\C\times_{\operatorname{Spec}\R}\operatorname{Spec}\C=\operatorname{Spec}(\C\times\C)$ 有两个点，而三个单点集的纤维积只有一个点。

# 例题

## 例 1：让交点重数活下来

设 $k$ 是特征不为 $2$ 的代数闭域。在 $\mathbb A^2_k$ 中，求抛物线 $Z_1=V(y-x^2)$ 与直线 $Z_2=V(y-c)$ 的概形交，并讨论 $c$ 变化时的情况。

### 解

概形交是 $\operatorname{Spec}$ 下面这个环：

$$k[x,y]/(y-x^2,\ y-c)\cong k[x]/(x^2-c).$$

**$c\ne0$.** $x^2-c=(x-\sqrt c)(x+\sqrt c)$，两个因子互素，由中国剩余定理 $k[x]/(x^2-c)\cong k\times k$。交是两个约化的点。

**$c=0$.** 环是 $k[x]/(x^2)$。谱只有一个点 $(x)$，但环不约化，$x$ 是非零幂零元。交是一个“二重点”：一个点连同沿 $x$ 方向的一阶无穷小信息——这正是抛物线与切线 $y=0$ 的公共切方向。

**不变量.** 两种情形下 $\dim_kk[x]/(x^2-c)=2$。概形交的“长度”始终是 $2$，与 Bézout 定理（二次曲线与直线交于 $2$ 点）一致。如果只取点集，$c=0$ 时会得到 $1$，连续性被破坏。

## 例 2：$\operatorname{Spec}\Z[i]\to\operatorname{Spec}\Z$ 的纤维

含入 $\Z\hookrightarrow\Z[i]$ 诱导 $\pi\colon\operatorname{Spec}\Z[i]\to\operatorname{Spec}\Z$。求 $\pi$ 在点 $(2)$、$(3)$、$(5)$ 与泛点 $(0)$ 上的纤维。

### 解

$\Z[i]=\Z[x]/(x^2+1)$。点 $(p)$ 上的纤维是

$$\operatorname{Spec}\big(\Z[i]\otimes_\Z\F_p\big)=\operatorname{Spec}\F_p[x]/(x^2+1),$$

泛点上的纤维是 $\operatorname{Spec}\big(\Z[i]\otimes_\Z\Q\big)=\operatorname{Spec}\Q[x]/(x^2+1)$。逐个分解 $x^2+1$：

| 点 | $x^2+1$ 的分解 | 纤维的环 | 纤维 |
| --- | --- | --- | --- |
| $(2)$ | $(x+1)^2$ | $\F_2[x]/(x+1)^2$ | 一个点，不约化（分歧） |
| $(3)$ | 不可约 | $\F_9$ | 一个点，剩余域 $\F_9$（惯性） |
| $(5)$ | $(x-2)(x+2)$ | $\F_5\times\F_5$ | 两个点，剩余域都是 $\F_5$（分裂） |
| $(0)$ | 不可约 | $\Q(i)$ | 一个点，剩余域 $\Q(i)$ |

每条纤维的环在剩余域上都是 $2$ 维的：$\pi$ 是一个“二重覆盖”。纤维上方的点对应 $\Z[i]$ 中的素理想 $(1+i)$；$(3)$；$(2+i)$ 与 $(2-i)$。素数在 Gauss 整数环中的三种分解方式，就是覆盖映射的纤维的三种形状，其中 $(2)$ 处的不约化纤维相当于 Riemann 面覆盖的分歧点。

## 例 3：对偶数与切向量

设 $k$ 是特征不为 $2,3$ 的代数闭域，$X=\operatorname{Spec}k[x,y]/(y^2-x^3)$，$D=\operatorname{Spec}k[\varepsilon]/(\varepsilon^2)$。描述全体 $k$-态射 $D\to X$。

### 解

由仿射概形与环的反等价，$k$-态射 $D\to X$ 对应 $k$-代数同态

$$\varphi\colon k[x,y]/(y^2-x^3)\to k[\varepsilon]/(\varepsilon^2).$$

这由 $\varphi(x)=a+b\varepsilon$，$\varphi(y)=c+d\varepsilon$（$a,b,c,d\in k$）决定，条件是关系式被保持：

$$(c+d\varepsilon)^2=(a+b\varepsilon)^3\iff c^2+2cd\,\varepsilon=a^3+3a^2b\,\varepsilon.$$

比较系数：

$$c^2=a^3,\qquad2cd=3a^2b.$$

第一个方程说 $P=(a,c)$ 是曲线上的点（$D$ 的唯一的点映到 $P$）。第二个方程说向量 $(b,d)$ 被 $f=y^2-x^3$ 在 $P$ 处的梯度 $(-3a^2,\ 2c)$ 零化，即 $(b,d)\in T_PX$。

- 在 $P=(1,1)$ 处：$2d=3b$，解空间一维，是切线方向。
- 在原点处：$0=0$，$(b,d)$ 任意，解空间二维——尖点处的 Zariski 切空间是整个平面。

所以 $X(D)=\{(P,v):\ P\in X(k),\ v\in T_PX\}$：**$D$ 到 $X$ 的态射就是 $X$ 上的点连同一个切向量。** 带幂零元的小概形 $D$ 充当了“探针”，切空间成了点函子的一部分。

# 易错点

- 以为概形的点就是“方程的解”。$\operatorname{Spec}A$ 的点是素理想，其中有非闭的泛点；“解”对应的是 $T$-值点 $X(T)$，两者是不同的概念。
- 认为函数由它在各点的值决定。幂零元在每一点的值都是 $0$；$\operatorname{Spec}k[x]/(x^2)$ 上的函数 $x$ 处处取零却不是零。
- 把 $V(I)$ 的集合与闭子概形混为一谈。$V(x)$ 与 $V(x^2)$ 是同一个闭集、不同的闭子概形。
- 把纤维积的底集合当成集合的纤维积。$\mathbb A^1_k\times_k\mathbb A^1_k=\mathbb A^2_k$ 中有大量不来自“点对”的点（例如对角线的泛点）。
- 把整体截面与局部截面混同：对仿射概形 $\Gamma(X,\mathcal O_X)=A$ 决定一切，但对一般概形（如 $\mathbb P^n$）整体截面远远不够，必须用层。

# 题库

## [tf] 难度1
对任意交换环 $A$，仿射概形 $X=\operatorname{Spec}A$ 的结构层的整体截面环 $\Gamma(X,\mathcal O_X)$ 等于 $A$。

= 对

### 解析
$X=D(1)$，由结构层的定义 $\mathcal O_X(D(1))=A_1=A$。这是仿射概形与环反等价的基础：环 $A$ 可以从概形 $\operatorname{Spec}A$ 中完整地恢复出来，包括幂零元。

## [fill] 难度2
概形 $\operatorname{Spec}\C\times_{\operatorname{Spec}\R}\operatorname{Spec}\C$ 的底空间共有 ____ 个点。

= 2

### 解析
纤维积是 $\operatorname{Spec}(\C\otimes_\R\C)$。$\C\otimes_\R\C\cong\C[x]/(x^2+1)\cong\C[x]/(x-i)\times\C[x]/(x+i)\cong\C\times\C$，它有两个素理想，所以有 $2$ 个点。答 $1$ 是把纤维积当成了底集合的纤维积。这两个点对应 $\C$ 的两个 $\R$-自同构（恒等与复共轭）。

## [choice] 难度3
含入 $\Z\hookrightarrow\Z[\sqrt2]$ 诱导 $\pi\colon\operatorname{Spec}\Z[\sqrt2]\to\operatorname{Spec}\Z$。$\pi$ 在点 $(7)$ 上的纤维是

- (x) 两个约化的点，剩余域都是 $\F_7$
- ( ) 一个约化的点，剩余域是 $\F_{49}$
- ( ) 一个不约化的点
- ( ) 空集

### 解析
纤维是 $\operatorname{Spec}\F_7[x]/(x^2-2)$。在 $\F_7$ 中 $3^2=9=2$，所以 $x^2-2=(x-3)(x+3)$，两个因子互素，环同构于 $\F_7\times\F_7$：两个约化的点。若 $2$ 不是模 $p$ 的平方（如 $p=3$），纤维是一个点，剩余域 $\F_{p^2}$；$p=2$ 时 $x^2-2=x^2$，纤维不约化。整扩张的纤维不会是空集。

## [multi] 难度3
设 $k$ 是域。下列仿射概形中是整概形的有

- (x) $\operatorname{Spec}\Z$
- ( ) $\operatorname{Spec}k[x,y]/(xy)$
- ( ) $\operatorname{Spec}k[x]/(x^2)$
- (x) $\operatorname{Spec}k[x,y]/(y^2-x^3)$
- ( ) $\operatorname{Spec}(k\times k)$

### 解析
$\operatorname{Spec}A$ 是整概形当且仅当 $A$ 是整环。$\Z$ 与 $k[x,y]/(y^2-x^3)\cong k[t^2,t^3]$ 是整环。$k[x,y]/(xy)$ 约化但可约（两条直线）；$k[x]/(x^2)$ 不可约但不约化；$k\times k$ 的谱是两个点，不连通。注意尖点曲线虽然有奇点，仍是整概形：整性与光滑性无关。

## [tf] 难度3
对任意概形的态射 $X\to S$、$Y\to S$，纤维积 $X\times_SY$ 的底集合等于底集合的纤维积 $\{(x,y):\ x,y\ \text{在}\ S\ \text{中的像相同}\}$。

= 错

### 解析
反例一：$\operatorname{Spec}\C\times_{\operatorname{Spec}\R}\operatorname{Spec}\C$ 有两个点，而集合的纤维积只有一个点。反例二：$\mathbb A^1_k\times_k\mathbb A^1_k=\mathbb A^2_k$ 含有曲线 $xy=1$ 的泛点，它不是任何“点对”。纤维积是由泛性质（对所有 $T$-值点成立）刻画的，不是由底集合刻画的。

## [fill] 难度3
设 $k$ 是域。尖点曲线 $V(y^2-x^3)$ 与直线 $V(y)$ 在 $\mathbb A^2_k$ 中的概形交是 $\operatorname{Spec}k[x,y]/(y^2-x^3,\ y)$。这个坐标环作为 $k$-线性空间的维数是 ____。

= 3

### 解析
模 $y$ 后 $y^2-x^3\equiv-x^3$，所以环是 $k[x]/(x^3)$，以 $1,x,x^2$ 为基，维数为 $3$。几何上，直线 $y=0$ 是尖点处的切线，与曲线在原点处的相交重数是 $3$。对比：与直线 $x=0$ 的交是 $k[y]/(y^2)$，重数为 $2$，等于尖点的重数。

## [choice] 难度4
实仿射直线 $\mathbb A^1_\R=\operatorname{Spec}\R[x]$ 的闭点与下列哪个集合一一对应？

- (x) 全体实数，连同全体共轭的非实复数对 $\{z,\bar z\}$
- ( ) 全体实数
- ( ) 全体复数
- ( ) 全体实数，连同一个泛点

### 解析
闭点是极大理想，即 $(f)$，$f$ 是 $\R$ 上的首一不可约多项式：一次的 $x-a$ 对应实数 $a$（剩余域 $\R$）；判别式为负的二次多项式 $(x-z)(x-\bar z)$ 对应一对共轭复数（剩余域 $\C$）。$z$ 与 $\bar z$ 给出同一个点，所以不是“全体复数”。泛点 $(0)$ 不是闭点。等价地：闭点是 $\C$ 在复共轭作用下的轨道。

## [open] 难度4
概形 $X$ 称为**约化**的，如果对每个开集 $U$，$\mathcal O_X(U)$ 没有非零幂零元；称为**整**的，如果它约化且底空间不可约。证明：仿射概形 $X=\operatorname{Spec}A$ 是整概形当且仅当 $A$ 是整环。

### 解析
回忆：$\operatorname{Spec}A$ 不可约当且仅当幂零根 $\mathfrak N(A)$ 是素理想（$\operatorname{Spec}A=V(\mathfrak N(A))$，而 $V(I)$ 不可约当且仅当 $\sqrt I$ 是素理想）。

**（$\Rightarrow$）** 设 $X$ 是整概形。约化性用于 $U=X$：$A=\mathcal O_X(X)$ 没有非零幂零元，$\mathfrak N(A)=0$。不可约性给出 $\mathfrak N(A)=(0)$ 是素理想。零理想是素理想，即 $A$ 是整环。

**（$\Leftarrow$）** 设 $A$ 是整环。

*不可约.* $\mathfrak N(A)=(0)$ 是素理想，所以 $X$ 不可约（事实上 $X$ 是泛点 $(0)$ 的闭包）。

*约化.* 设 $U\subseteq X$ 是开集，$s\in\mathcal O_X(U)$ 满足 $s^n=0$。对每个 $\mathfrak p\in U$，$s$ 在茎 $\mathcal O_{X,\mathfrak p}=A_{\mathfrak p}$ 中的芽 $s_{\mathfrak p}$ 满足 $s_{\mathfrak p}^n=0$。$A_{\mathfrak p}$ 是整环 $A$ 的局部化，是分式域 $\operatorname{Frac}A$ 的子环，也是整环，所以 $s_{\mathfrak p}=0$。一个截面在每一点的芽都为零，由层的分离性（局部为零则为零）得 $s=0$。所以 $\mathcal O_X(U)$ 约化。

因此 $X$ 约化且不可约，是整概形。

注：同样的论证表明，对整概形 $X$ 的任意非空开集 $U$，$\mathcal O_X(U)$ 都是整环，而且都嵌入同一个域——泛点处的茎 $\mathcal O_{X,\eta}$，即 $X$ 的函数域。
