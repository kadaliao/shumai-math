---
id: g-ag-smooth
summary: 用 Zariski 切空间的维数判断一点是否光滑，Jacobi 判别法给出计算方法，奇点可以通过胀开来消解。
---

# 直觉

曲线 $y^2=x^2(x+1)$ 在原点处自己穿过自己，$y^2=x^3$ 在原点处有一个尖。直观上这两处都“不光滑”：在其他点，曲线局部上像一条直线，有唯一的切线；在原点却不是。

```plot
y = x*sqrt(x+1)
y = -x*sqrt(x+1)
x: -1, 1.2
y: -1.6, 1.6
点: (0, 0) 结点
```

怎样不借助图形、也不借助极限来说清这件事？线性化。在点 $P$ 处把定义方程换成它的一次项，得到一个线性子空间，叫 $P$ 处的切空间。对 $f=y^2-x^2(x+1)$，在点 $(3,6)$ 处一次项是 $-33(x-3)+12(y-6)$，切空间是一条直线，维数与曲线相同；在原点处一次项恒为零，“切空间”是整个平面，维数比曲线高了 $1$。**切空间的维数总是不小于簇的维数，相等的点是光滑点，严格大于的点是奇点。** 这个判据只涉及偏导数的秩，对任何域都有意义。

奇点不是病态现象，它们无处不在（锥的顶点、曲线的自交点），而且往往携带着最有趣的信息。但是很多工具只在光滑簇上好用，所以需要一种手术把奇点“修好”而不改变其余部分——这就是奇点消解。全节约定 $k$ 是代数闭域。

# 讲解

## 切空间的两种定义

**外蕴定义.** 设 $X\subseteq\mathbb A^n$ 是仿射簇，$I(X)=(f_1,\dots,f_r)$，$P\in X$。**Zariski 切空间**是

$$T_PX=\left\{v\in k^n:\ \sum_{j=1}^n\frac{\partial f_i}{\partial x_j}(P)\,v_j=0,\ i=1,\dots,r\right\}=\ker J(P),$$

其中 $J=\left(\frac{\partial f_i}{\partial x_j}\right)$ 是 $r\times n$ 的 **Jacobi 矩阵**。所以

$$\dim_kT_PX=n-\operatorname{rank}J(P).$$

这里 $f_i$ 必须生成整个理想 $I(X)$（根理想），不能只是“零点集等于 $X$”。

**内蕴定义.** 设 $\mathfrak m_P$ 是局部环 $\mathcal O_{X,P}$ 的极大理想。把函数在 $P$ 处取一次项，给出同构

$$\mathfrak m_P/\mathfrak m_P^2\ \cong\ (T_PX)^*,\qquad\text{即}\quad T_PX\cong(\mathfrak m_P/\mathfrak m_P^2)^*.$$

于是切空间只依赖于局部环，不依赖于嵌入，在同构下不变。态射 $\varphi\colon X\to Y$ 诱导线性映射（微分）$\dd\varphi_P\colon T_PX\to T_{\varphi(P)}Y$。

## 光滑点与奇点

由 Noether 局部环的维数理论，$\dim_k\mathfrak m_P/\mathfrak m_P^2\ge\dim\mathcal O_{X,P}$，而对簇 $X$ 有 $\dim\mathcal O_{X,P}=\dim X$。所以

$$\dim_kT_PX\ \ge\ \dim X\qquad(\forall P\in X).$$

**定义.** 若等号成立，称 $P$ 是 $X$ 的**光滑点**（非奇异点）；否则称为**奇点**。等价地：$P$ 光滑当且仅当 $\mathcal O_{X,P}$ 是**正则局部环**。每一点都光滑的簇称为光滑簇。

簇按约定是不可约的。对可约的代数集 $X$（如下面的例 3），把定义中的 $\dim X$ 换成局部维数 $\dim\mathcal O_{X,P}$，即过 $P$ 的各分支维数的最大值；当各分支维数都是 $d$ 时，下面的 Jacobi 判别法照样成立。

**定理（Jacobi 判别法）.** 设 $X\subseteq\mathbb A^n$ 是 $d$ 维仿射簇，$I(X)=(f_1,\dots,f_r)$。则对所有 $P\in X$ 有 $\operatorname{rank}J(P)\le n-d$，并且

$$P\ \text{是光滑点}\iff\operatorname{rank}J(P)=n-d.$$

**定理.** 奇点集 $\operatorname{Sing}X$ 是 $X$ 的**真**闭子集；即光滑点构成非空（因而稠密）的开集。

闭性：$\operatorname{Sing}X$ 是 $J$ 的全体 $(n-d)$ 阶子式在 $X$ 上的公共零点集。“真”需要论证（超曲面的情形见题库）。

光滑点处的局部环是正则局部环，因而是整环、整闭，甚至是唯一分解整环。对曲线：

$$P\ \text{光滑}\iff\mathcal O_{X,P}\ \text{是离散赋值环}\iff\mathcal O_{X,P}\ \text{整闭}.$$

## 超曲面的情形

设 $X=Z(f)\subset\mathbb A^n$，$f$ 无平方因子（于是 $I(X)=(f)$）。Jacobi 矩阵只有一行，光滑当且仅当梯度不为零：

$$\operatorname{Sing}X=Z\left(f,\ \frac{\partial f}{\partial x_1},\dots,\frac{\partial f}{\partial x_n}\right).$$

在光滑点 $P$ 处，切空间是超平面 $\sum_j\frac{\partial f}{\partial x_j}(P)(x_j-P_j)=0$。

对射影超曲面 $X=Z_+(F)\subset\mathbb P^n$，$F$ 是无平方因子的 $d$ 次齐次多项式，可以在各仿射片上检验，结果是

$$\operatorname{Sing}X=Z_+\left(F,\ \frac{\partial F}{\partial x_0},\dots,\frac{\partial F}{\partial x_n}\right).$$

**Euler 公式** $\sum_ix_i\frac{\partial F}{\partial x_i}=d\cdot F$ 表明：当 $\operatorname{char}k\nmid d$ 时，偏导数全为零的点自动在 $X$ 上，$F=0$ 这个条件可以省略。

## 平面曲线上的重数与切线

设平面曲线 $C=Z(f)$ 过原点，把 $f$ 按次数展开

$$f=f_m+f_{m+1}+\cdots,\qquad f_m\ne0,$$

$f_i$ 是 $i$ 次齐次多项式。$m$ 称为 $C$ 在原点的**重数**。$m=1$ 当且仅当原点是光滑点，此时 $f_1=0$ 就是切线。$m\ge2$ 时，$f_m$ 在代数闭域上分解为 $m$ 个一次因子，它们定义的直线称为 $C$ 在原点的**切线**（切锥）。下表中设 $\operatorname{char}k\ne2$。

| 名称 | 例子 | 重数 | 切线 |
| --- | --- | --- | --- |
| 结点（通常二重点） | $y^2=x^2+x^3$ | $2$ | $y=\pm x$，两条不同 |
| 尖点 | $y^2=x^3$ | $2$ | $y=0$，一条（重 $2$ 次） |
| 自切点 | $y^2=x^4$ | $2$ | $y=0$，两个光滑分支相切 |
| 通常三重点 | $xy(x-y)=x^4+y^4$ | $3$ | 三条不同 |

```plot
y = sqrt(x^3)
y = -sqrt(x^3)
x: -0.5, 1.6
y: -2, 2
点: (0, 0) 尖点
```

## 奇点消解

簇 $X$ 的一个**奇点消解**是一个真（proper）的双有理态射 $\pi\colon\widetilde X\to X$，其中 $\widetilde X$ 光滑；通常还要求 $\pi$ 在 $X$ 的光滑点集上方是同构。

- **曲线**：取整闭包（正规化）即可，也可以通过有限次点的胀开实现。结点和尖点各需胀开一次。
- **定理（Hironaka，1964）.** 在特征 $0$ 的域上，每个簇都有奇点消解，并且可以通过一系列以光滑子簇为中心的胀开得到。
- **特征 $p$**：维数不超过 $3$ 时消解的存在性已被证明；维数 $\ge4$ 的情形，截至 2026 年 12 月还没有经过同行评议的证明（当月 Bhatt 与 Kollár 代为公布了一份匿名作者的 Lean 形式化证明，声称在完全域上对任意维数成立，核对尚未完成）。de Jong（1996）证明了较弱的结论：任意特征下都存在“改造”（alteration），即把“双有理”放宽为“一般有限”。

例如二次锥面 $xy=z^2$ 在顶点处胀开一次即变光滑，例外曲线是一条 $\mathbb P^1$。

# 例题

## 例 1：找出三次曲线的奇点

设 $\operatorname{char}k\ne2,3$。求仿射曲线 $C\colon y^2=x^3-3x+2$ 的全部奇点，并判断奇点的类型。

### 解

令 $f=y^2-x^3+3x-2$。$f$ 关于 $y$ 是二次的且 $x^3-3x+2$ 不是完全平方，所以 $f$ 不可约，$I(C)=(f)$，可以用超曲面判别法。

$$\frac{\partial f}{\partial x}=-3x^2+3,\qquad\frac{\partial f}{\partial y}=2y.$$

两者同时为零：$y=0$，$x=\pm1$。再检查是否在曲线上：

- $(1,0)$：$f=0-1+3-2=0$，在曲线上，是奇点。
- $(-1,0)$：$f=0+1-3-2=-4\ne0$，不在曲线上。

所以唯一的奇点是 $(1,0)$。这与因式分解 $x^3-3x+2=(x-1)^2(x+2)$ 一致：右端有重根的地方出现奇点。

**类型.** 平移 $u=x-1$：$x^3-3x+2=(u+1)^3-3(u+1)+2=u^3+3u^2$。方程变为

$$y^2=3u^2+u^3,\qquad f=(y^2-3u^2)-u^3.$$

最低次部分 $y^2-3u^2=(y-\sqrt3u)(y+\sqrt3u)$ 是二次的，有两个不同的一次因子。所以 $(1,0)$ 是重数为 $2$ 的结点，两条切线是 $y=\pm\sqrt3(x-1)$。

## 例 2：曲面的孤立奇点与奇异曲线

设 $\operatorname{char}k\ne2,3$。分别求 $\mathbb A^3$ 中二次锥面 $X\colon xy=z^2$ 与“尖点柱面” $Y\colon y^2=x^3$ 的奇点集，以及奇点处切空间的维数。

### 解

**锥面.** $f=xy-z^2$ 不可约。梯度 $\nabla f=(y,\ x,\ -2z)$，全为零当且仅当 $x=y=z=0$，原点在 $X$ 上。所以 $\operatorname{Sing}X=\{(0,0,0)\}$，是孤立奇点。在原点 $J=0$，$T_0X=k^3$，维数 $3>2=\dim X$。

**尖点柱面.** $g=y^2-x^3$（看成三元多项式，不含 $z$）。$\nabla g=(-3x^2,\ 2y,\ 0)$，全为零当且仅当 $x=y=0$，这些点 $(0,0,z)$ 都在 $Y$ 上。所以

$$\operatorname{Sing}Y=\{x=y=0\}=z\text{ 轴},$$

奇点集是一条直线。在这些点处 $J=0$，切空间也是整个 $k^3$。

对比：两个曲面的奇点集都是真闭子集，维数分别为 $0$ 和 $1$。奇点集可以有正的维数，但永远不会是整个簇。

## 例 3：不是超曲面的例子

设 $X\subset\mathbb A^3$ 是三条坐标轴的并，$I(X)=(xy,\ yz,\ zx)$。用 Jacobi 矩阵求 $X$ 在点 $(a,0,0)$（$a\ne0$）与原点处的切空间维数，并说明 $X$ 在原点附近不可能同构于任何平面曲线。

### 解

$X$ 是一维的代数集。

$$J=\begin{pmatrix}y&x&0\\0&z&y\\z&0&x\end{pmatrix}.$$

**点 $(a,0,0)$，$a\ne0$.** $J=\begin{pmatrix}0&a&0\\0&0&0\\0&0&a\end{pmatrix}$，秩为 $2=n-d=3-1$。切空间是 $\{v_2=v_3=0\}$，一维，即 $x$ 轴的方向。该点光滑。

**原点.** $J=0$，秩为 $0$，$T_0X=k^3$，维数是 $3$。原点是奇点。

**不能放进平面.** 切空间是内蕴的：若原点的某个邻域同构于平面曲线 $C\subset\mathbb A^2$ 的开子集，则对应点处 $\dim T_PC\le2$（它是 $k^2$ 的子空间），与 $\dim T_0X=3$ 矛盾。所以三条不共面的直线交于一点，这种奇点不是平面曲线奇点。$\dim T_PX$ 给出了把 $X$ 在 $P$ 附近嵌入光滑簇所需的最低维数。

# 易错点

- 用不生成根理想的方程算 Jacobi 矩阵。直线 $y=0$ 也可以写成 $Z(y^2)$，但 $y^2$ 的梯度在整条直线上为零，会把每个点都误判成奇点。
- 只解“偏导数全为零”而忘了检查点是否在簇上。例 1 中 $(-1,0)$ 满足梯度为零却不在曲线上。
- 判断射影曲线时漏掉无穷远点。仿射部分光滑不代表射影闭包光滑，要在所有仿射片上（或用齐次偏导数）检验。
- 在特征 $p$ 下滥用 Euler 公式。当 $p\mid\deg F$ 时，偏导数全为零的点未必在超曲面上，必须把 $F=0$ 一并考虑。
- 以为奇点一定是“自交”。尖点 $y^2=x^3$ 在原点附近只有一个分支，与直线同胚，却仍是奇点；光滑性比拓扑上“像流形”更强。

# 题库

## [tf] 难度1
设 $P$ 是簇 $X$ 的光滑点，则 Zariski 切空间 $T_PX$ 的维数等于 $\dim X$。

= 对

### 解析
这正是光滑点的定义：总有 $\dim T_PX\ge\dim X$，等号成立的点称为光滑点，等价于局部环 $\mathcal O_{X,P}$ 是正则局部环。奇点处切空间的维数严格大于 $\dim X$。

## [fill] 难度2
设 $k=\C$。仿射平面曲线 $y^2=x^3(x-1)^2$ 的奇点共有 ____ 个。

= 2

### 解析
令 $f=y^2-x^3(x-1)^2$。$\frac{\partial f}{\partial y}=2y=0$ 给出 $y=0$；代回 $f=0$ 得 $x=0$ 或 $x=1$。$\frac{\partial f}{\partial x}=-3x^2(x-1)^2-2x^3(x-1)=-x^2(x-1)(5x-3)$，在 $x=0$ 和 $x=1$ 处都为零。所以奇点是 $(0,0)$ 与 $(1,0)$，共 $2$ 个：右端的每个重根给出一个奇点（$x=0$ 处是尖点型的，$x=1$ 处是结点）。

## [choice] 难度2
设 $k=\C$。当常数 $c$ 取下列哪个值时，曲线 $y^2=x^3-3x+c$ 有奇点？

- ( ) $c=0$
- ( ) $c=1$
- (x) $c=2$
- ( ) $c=3$

### 解析
奇点满足 $y=0$，$3x^2-3=0$，即 $x=\pm1$，且点在曲线上：$x^3-3x+c=0$。$x=1$ 给出 $c=2$，$x=-1$ 给出 $c=-2$。选项中只有 $c=2$。等价地，$x^3+ax+b$ 有重根当且仅当 $4a^3+27b^2=0$，这里 $4(-3)^3+27c^2=0$ 即 $c^2=4$。

## [fill] 难度2
设 $k=\C$。曲面 $x^2+y^3+z^5=0$ 在原点处的 Zariski 切空间的维数是 ____。

= 3

### 解析
$f=x^2+y^3+z^5$ 不可约，梯度 $(2x,\ 3y^2,\ 5z^4)$ 在原点为零，Jacobi 矩阵的秩为 $0$，切空间是 $\ker J=k^3$，维数为 $3$。曲面是 $2$ 维的，$3>2$，原点是奇点。答 $2$ 是把切空间维数与曲面维数混为一谈——那只在光滑点成立。

## [multi] 难度3
设 $k=\C$。下列 $\mathbb P^2$ 中的曲线里，光滑的有

- (x) $x^3+y^3+z^3=0$
- ( ) $y^2z=x^3$
- ( ) $y^2z=x^3+x^2z$
- (x) $x^2+y^2+z^2=0$

### 解析
求齐次偏导数的公共零点。Fermat 三次曲线：$3x^2=3y^2=3z^2=0$ 无非零解，光滑。$F=y^2z-x^3$：$F_x=-3x^2$，$F_y=2yz$，$F_z=y^2$，在 $[0:0:1]$ 处全为零，这是尖点。$F=y^2z-x^3-x^2z$：$F_x=-3x^2-2xz$，$F_y=2yz$，$F_z=y^2-x^2$，在 $[0:0:1]$ 处全为零，这是结点。二次曲线：$2x=2y=2z=0$ 无非零解，光滑。

## [tf] 难度3
设 $X=Z(f_1,\dots,f_r)\subseteq\mathbb A^n$ 是 $d$ 维仿射簇，$P\in X$。若 Jacobi 矩阵 $\left(\frac{\partial f_i}{\partial x_j}(P)\right)$ 的秩小于 $n-d$，则 $P$ 一定是 $X$ 的奇点。

= 错

### 解析
Jacobi 判别法要求 $f_1,\dots,f_r$ 生成 $I(X)$，仅仅“零点集是 $X$”不够。反例：$X=Z(y^2)\subset\mathbb A^2$ 是直线 $y=0$，$d=1$，Jacobi 矩阵 $(0,\ 2y)$ 在 $X$ 上处处为零，秩 $0<1$，但直线处处光滑。用正确的生成元 $y$ 计算，秩恒为 $1$。

## [choice] 难度4
设 $\operatorname{char}k\ne2$。Whitney 伞 $X\colon x^2=y^2z$（$\mathbb A^3$ 中的曲面）的奇点集是

- (x) $z$ 轴 $\{x=y=0\}$
- ( ) 只有原点
- ( ) 平面 $\{y=0\}$
- ( ) 空集

### 解析
$f=x^2-y^2z$，$\nabla f=(2x,\ -2yz,\ -y^2)$。$-y^2=0$ 给出 $y=0$，$2x=0$ 给出 $x=0$，此时 $-2yz$ 自动为零，且 $f(0,0,z)=0$。所以奇点集是整条 $z$ 轴。选“只有原点”是只看了最低次项；实际上沿着 $z$ 轴（$z\ne0$）曲面局部上是两张光滑曲面 $x=\pm y\sqrt z$ 的交叉，每一点都是奇点。平面 $\{y=0\}$ 与曲面的交只是 $z$ 轴，它本身不含于 $X$。

## [open] 难度4
设 $f\in k[x_1,\dots,x_n]$ 是不可约多项式，$X=Z(f)$。证明 $\operatorname{Sing}X\ne X$，即 $X$ 至少有一个光滑点。（分别讨论 $\operatorname{char}k=0$ 与 $\operatorname{char}k=p>0$。）

### 解析
$f$ 不可约，$(f)$ 是素理想，由零点定理 $I(X)=(f)$。于是

$$\operatorname{Sing}X=\left\{P\in X:\ \frac{\partial f}{\partial x_i}(P)=0,\ i=1,\dots,n\right\}.$$

用反证法，设 $\operatorname{Sing}X=X$。则每个 $\frac{\partial f}{\partial x_i}$ 在 $X$ 上恒为零，即 $\frac{\partial f}{\partial x_i}\in I(X)=(f)$，$f$ 整除 $\frac{\partial f}{\partial x_i}$。但 $\frac{\partial f}{\partial x_i}$ 的次数严格小于 $\deg f$，只能

$$\frac{\partial f}{\partial x_i}=0\quad(i=1,\dots,n)\quad\text{作为多项式恒为零}.$$

**特征 $0$.** 若单项式 $x_1^{a_1}\cdots x_n^{a_n}$（$a_i>0$）以非零系数出现在 $f$ 中，则 $\frac{\partial f}{\partial x_i}$ 含有非零项 $a_ix_1^{a_1}\cdots x_i^{a_i-1}\cdots x_n^{a_n}$，矛盾。所以 $f$ 不含任何变元，是常数，与 $f$ 不可约矛盾。

**特征 $p$.** $\frac{\partial f}{\partial x_i}=0$ 意味着 $f$ 的每个单项式中 $x_i$ 的指数都被 $p$ 整除。对所有 $i$ 成立，故

$$f=\sum_\alpha c_\alpha x_1^{p\alpha_1}\cdots x_n^{p\alpha_n}.$$

$k$ 代数闭，每个 $c_\alpha$ 有 $p$ 次方根 $b_\alpha$。在特征 $p$ 下 $(u+v)^p=u^p+v^p$，于是

$$f=\Big(\sum_\alpha b_\alpha x_1^{\alpha_1}\cdots x_n^{\alpha_n}\Big)^p,$$

$f$ 是一个非常数多项式的 $p$ 次幂，与不可约矛盾。

两种情形都导出矛盾，所以 $\operatorname{Sing}X\subsetneq X$。又 $\operatorname{Sing}X$ 由多项式方程定义，是闭集，所以光滑点集是非空开集，在不可约的 $X$ 中稠密。
