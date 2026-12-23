---
id: h-vec-coord
summary: 平面内任一向量都能用一组基底唯一表示；取互相垂直的单位向量作基底就得到坐标，向量运算从此变成数的运算。
---

# 直觉

给朋友指路时，你不会说“朝东偏北 $53^\circ$ 的方向走 $500$ 米”，而会说“向东走 $300$ 米，再向北走 $400$ 米”。一个斜着的位移，被拆成了“东”和“北”两个方向上的分量。物理里分析斜面上的木块，也是把重力拆成“沿斜面”和“垂直斜面”的两个分力。

这种拆法靠得住吗？两个问题：第一，是不是**任何**向量都能这样拆？第二，拆法是不是**唯一**的？答案是：只要选定的两个方向不平行，平面内每一个向量都能拆，而且只有一种拆法。这就是平面向量基本定理，选定的那两个不共线向量叫做一组**基底**。

```geo
点: O(0,0) M(3,0) N(1,2) A(4,2)
箭头: O-M O-N O-A
虚线: M-A N-A
文字: (1.5,-0.3) λ1 e1
文字: (0.05,1.15) λ2 e2
文字: (2.3,0.85) a
```

唯一性带来一个巨大的好处：既然一个向量和一对实数 $(\lambda_1,\lambda_2)$ 一一对应，那就可以用这对数来代表向量。特别地，选 $x$ 轴、$y$ 轴方向上的两个单位向量作基底，这对数就是向量的**坐标**。从此以后，向量的加、减、数乘以及“是否平行”，全都可以用坐标算出来，几何问题变成了代数问题。

# 讲解

## 平面向量基本定理

**如果 $\boldsymbol e_1$、$\boldsymbol e_2$ 是同一平面内两个不共线的向量，那么对于这个平面内的任一向量 $\boldsymbol a$，有且只有一对实数 $\lambda_1$、$\lambda_2$，使**

$$\boldsymbol a=\lambda_1\boldsymbol e_1+\lambda_2\boldsymbol e_2.$$

不共线的向量 $\boldsymbol e_1$、$\boldsymbol e_2$ 叫做表示这个平面内所有向量的一组**基底**，记作 $\{\boldsymbol e_1,\boldsymbol e_2\}$。

- **存在**：把 $\boldsymbol a$、$\boldsymbol e_1$、$\boldsymbol e_2$ 平移到同一起点 $O$，过 $\boldsymbol a$ 的终点分别作 $\boldsymbol e_2$、$\boldsymbol e_1$ 所在直线的平行线，得到一个平行四边形，它的两条邻边分别与 $\boldsymbol e_1$、$\boldsymbol e_2$ 共线，由共线向量定理可写成 $\lambda_1\boldsymbol e_1$、$\lambda_2\boldsymbol e_2$。
- **唯一**：若 $\boldsymbol a=\lambda_1\boldsymbol e_1+\lambda_2\boldsymbol e_2=\mu_1\boldsymbol e_1+\mu_2\boldsymbol e_2$，则 $(\lambda_1-\mu_1)\boldsymbol e_1+(\lambda_2-\mu_2)\boldsymbol e_2=\boldsymbol 0$。因为 $\boldsymbol e_1$、$\boldsymbol e_2$ 不共线，两个系数只能都是 $0$。

要点：基底必须**不共线**（因此都不是零向量）；基底的选法有无穷多种，同一个向量在不同基底下的系数不同；一旦基底选定，系数就唯一确定，所以可以“比较系数”列方程。

## 正交分解与坐标

把向量分解到两个互相垂直的方向上，叫**正交分解**。在平面直角坐标系中，取与 $x$ 轴、$y$ 轴正方向相同的单位向量 $\boldsymbol i$、$\boldsymbol j$ 作基底。对任一向量 $\boldsymbol a$，有唯一的一对实数 $x$、$y$ 使 $\boldsymbol a=x\boldsymbol i+y\boldsymbol j$，把有序数对 $(x,y)$ 叫做 $\boldsymbol a$ 的**坐标**，记作

$$\boldsymbol a=(x,y).$$

- $\boldsymbol i=(1,0)$，$\boldsymbol j=(0,1)$，$\boldsymbol 0=(0,0)$。
- 起点在原点的向量 $\overrightarrow{OA}$ 的坐标就是终点 $A$ 的坐标。
- 一般地，若 $A(x_1,y_1)$、$B(x_2,y_2)$，则 $\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}=(x_2-x_1,\ y_2-y_1)$，即**终点坐标减起点坐标**。
- 相等的向量坐标相同。向量平移后坐标不变，但它的起点、终点的坐标都变了：向量的坐标和点的坐标是两回事。

## 坐标运算

设 $\boldsymbol a=(x_1,y_1)$，$\boldsymbol b=(x_2,y_2)$，$\lambda\in\R$。

| 运算 | 坐标公式 |
| --- | --- |
| 加法 | $\boldsymbol a+\boldsymbol b=(x_1+x_2,\ y_1+y_2)$ |
| 减法 | $\boldsymbol a-\boldsymbol b=(x_1-x_2,\ y_1-y_2)$ |
| 数乘 | $\lambda\boldsymbol a=(\lambda x_1,\ \lambda y_1)$ |
| 模 | $\lvert\boldsymbol a\rvert=\sqrt{x_1^2+y_1^2}$ |

前三条来自线性运算的运算律，例如 $\boldsymbol a+\boldsymbol b=(x_1\boldsymbol i+y_1\boldsymbol j)+(x_2\boldsymbol i+y_2\boldsymbol j)=(x_1+x_2)\boldsymbol i+(y_1+y_2)\boldsymbol j$。模的公式就是勾股定理，由它得到两点间的距离 $|AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$。

由中点的向量公式 $\overrightarrow{OM}=\frac12\left(\overrightarrow{OA}+\overrightarrow{OB}\right)$ 立刻得到**中点坐标公式**：线段 $AB$ 的中点是 $\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right)$。

## 共线的坐标条件

设 $\boldsymbol a=(x_1,y_1)$，$\boldsymbol b=(x_2,y_2)$，则

$$\boldsymbol a\parallel\boldsymbol b\iff x_1y_2-x_2y_1=0.$$

推导：当 $\boldsymbol b\ne\boldsymbol 0$ 时，$\boldsymbol a\parallel\boldsymbol b$ 等价于存在 $\lambda$ 使 $\boldsymbol a=\lambda\boldsymbol b$，即 $x_1=\lambda x_2$，$y_1=\lambda y_2$，消去 $\lambda$ 得 $x_1y_2-x_2y_1=0$；$\boldsymbol b=\boldsymbol 0$ 时两边显然都成立。

口诀“交叉相乘差为零”。不要写成 $\frac{x_1}{x_2}=\frac{y_1}{y_2}$，因为分母可能为零。

这个条件有两个直接用途：已知平行求参数；判断三点共线（$A$、$B$、$C$ 共线 $\iff\overrightarrow{AB}\parallel\overrightarrow{AC}$）。它也可以用来判断两个向量能否作基底：$x_1y_2-x_2y_1\ne0$ 时不共线，可以作基底。

# 例题

## 例 1：用基底表示向量

在平行四边形 $ABCD$ 中，$E$ 是 $BC$ 的中点，点 $F$ 在 $CD$ 上且 $DF=\frac13DC$。设 $\overrightarrow{AB}=\boldsymbol a$，$\overrightarrow{AD}=\boldsymbol b$。

（1）用 $\boldsymbol a$、$\boldsymbol b$ 表示 $\overrightarrow{AE}$、$\overrightarrow{AF}$；

（2）若 $\overrightarrow{AC}=x\overrightarrow{AE}+y\overrightarrow{AF}$，求 $x$、$y$ 的值。

### 解

（1）平行四边形中 $\overrightarrow{BC}=\overrightarrow{AD}=\boldsymbol b$，$\overrightarrow{DC}=\overrightarrow{AB}=\boldsymbol a$。

$$\overrightarrow{AE}=\overrightarrow{AB}+\overrightarrow{BE}=\boldsymbol a+\frac12\boldsymbol b,\qquad\overrightarrow{AF}=\overrightarrow{AD}+\overrightarrow{DF}=\frac13\boldsymbol a+\boldsymbol b.$$

（2）把等式两边都用基底 $\{\boldsymbol a,\boldsymbol b\}$ 表示。左边 $\overrightarrow{AC}=\boldsymbol a+\boldsymbol b$；右边

$$x\left(\boldsymbol a+\frac12\boldsymbol b\right)+y\left(\frac13\boldsymbol a+\boldsymbol b\right)=\left(x+\frac{y}{3}\right)\boldsymbol a+\left(\frac{x}{2}+y\right)\boldsymbol b.$$

$\boldsymbol a$、$\boldsymbol b$ 不共线，由基本定理的唯一性，对应系数相等：

$$x+\frac{y}{3}=1,\qquad\frac{x}{2}+y=1.$$

由第一式 $x=1-\frac{y}{3}$，代入第二式：$\frac12-\frac{y}{6}+y=1$，解得 $y=\frac35$，$x=\frac45$。

## 例 2：坐标运算与待定系数

已知 $\boldsymbol a=(2,1)$，$\boldsymbol b=(-3,4)$。

（1）求 $3\boldsymbol a+4\boldsymbol b$ 的坐标和 $|\boldsymbol a+\boldsymbol b|$；

（2）把向量 $\boldsymbol c=(7,-2)$ 用 $\boldsymbol a$、$\boldsymbol b$ 表示出来。

### 解

（1）$3\boldsymbol a+4\boldsymbol b=(6,3)+(-12,16)=(-6,19)$。

$\boldsymbol a+\boldsymbol b=(-1,5)$，所以 $|\boldsymbol a+\boldsymbol b|=\sqrt{(-1)^2+5^2}=\sqrt{26}$。

（2）设 $\boldsymbol c=m\boldsymbol a+n\boldsymbol b$，即 $(7,-2)=(2m-3n,\ m+4n)$。两个向量相等，对应坐标相等：

$$2m-3n=7,\qquad m+4n=-2.$$

由第二式 $m=-2-4n$，代入第一式：$-4-8n-3n=7$，$n=-1$，$m=2$。

所以 $\boldsymbol c=2\boldsymbol a-\boldsymbol b$。检验：$2(2,1)-(-3,4)=(4+3,\ 2-4)=(7,-2)$，正确。

## 例 3：由平行求参数

已知 $\boldsymbol a=(1,2)$，$\boldsymbol b=(x,1)$，且 $\boldsymbol a+2\boldsymbol b$ 与 $2\boldsymbol a-\boldsymbol b$ 平行，求 $x$。

### 解

先算出两个向量的坐标：

$$\boldsymbol a+2\boldsymbol b=(1+2x,\ 4),\qquad2\boldsymbol a-\boldsymbol b=(2-x,\ 3).$$

由共线的坐标条件“交叉相乘差为零”：

$$(1+2x)\times3-(2-x)\times4=0,$$

即 $3+6x-8+4x=0$，解得 $x=\frac12$。

检验：$x=\frac12$ 时 $\boldsymbol b=\left(\frac12,1\right)=\frac12\boldsymbol a$，此时 $\boldsymbol a$ 与 $\boldsymbol b$ 本身共线，它们的任何线性组合当然也共线。

# 易错点

- 求 $\overrightarrow{AB}$ 的坐标时用起点减终点。应当是终点 $B$ 的坐标减起点 $A$ 的坐标。
- 把向量的坐标当成它终点的坐标。只有起点在原点时两者才相同。
- 共线条件记成 $x_1x_2-y_1y_2=0$ 或 $x_1y_1-x_2y_2=0$。正确的是“交叉相乘”：$x_1y_2-x_2y_1=0$。
- 用比例式 $\frac{x_1}{x_2}=\frac{y_1}{y_2}$ 判断共线，遇到分量为零时出错或漏解。
- 拿共线的两个向量（或含零向量）当基底去表示别的向量。作基底的前提是不共线。
- “$|AP|=2|PB|$ 且 $P$ 在直线 $AB$ 上”只考虑 $P$ 在线段 $AB$ 上的情形，漏掉 $P$ 在延长线上的情形。

# 题库

## [fill] 难度1
已知点 $A(1,2)$，$B(4,6)$，则 $|\overrightarrow{AB}|=$ ____

= 5

### 解析
$\overrightarrow{AB}=(4-1,\ 6-2)=(3,4)$，所以 $|\overrightarrow{AB}|=\sqrt{3^2+4^2}=5$。

## [tf] 难度1
平面内任意两个向量都可以作为一组基底。

= 错

### 解析
作基底的两个向量必须不共线。如果两个向量共线（包括其中有零向量的情形），它们的线性组合只能表示与它们共线的向量，无法表示平面内的所有向量。

## [choice] 难度1
已知 $\boldsymbol a=(1,-2)$，$\boldsymbol b=(3,1)$，则 $2\boldsymbol a-\boldsymbol b$ 等于

- (x) $(-1,-5)$
- ( ) $(-1,-3)$
- ( ) $(5,-3)$
- ( ) $(-2,-3)$

### 解析
$2\boldsymbol a=(2,-4)$，$2\boldsymbol a-\boldsymbol b=(2-3,\ -4-1)=(-1,-5)$。$(-1,-3)$ 是纵坐标算成了 $-4+1$；$(5,-3)$ 是 $2\boldsymbol a+\boldsymbol b$；$(-2,-3)$ 是 $\boldsymbol a-\boldsymbol b$。

## [fill] 难度2
已知向量 $\boldsymbol a=(2,m)$，$\boldsymbol b=(-1,3)$，且 $\boldsymbol a\parallel\boldsymbol b$，则 $m=$ ____

= -6

### 解析
由共线的坐标条件 $x_1y_2-x_2y_1=0$：$2\times3-(-1)\times m=0$，即 $6+m=0$，$m=-6$。检验：$\boldsymbol a=(2,-6)=-2\boldsymbol b$，确实共线。

## [choice] 难度2
下列各组向量中，可以作为平面内一组基底的是

- ( ) $\boldsymbol e_1=(0,0)$，$\boldsymbol e_2=(1,-2)$
- (x) $\boldsymbol e_1=(-1,2)$，$\boldsymbol e_2=(5,7)$
- ( ) $\boldsymbol e_1=(3,5)$，$\boldsymbol e_2=(6,10)$
- ( ) $\boldsymbol e_1=(2,-3)$，$\boldsymbol e_2=\left(\frac12,-\frac34\right)$

### 解析
能作基底等价于两个向量不共线，即 $x_1y_2-x_2y_1\ne0$。$(-1,2)$ 与 $(5,7)$：$(-1)\times7-5\times2=-17\ne0$，不共线，可以作基底。其余三组：零向量与任何向量共线；$(6,10)=2(3,5)$；$2\times\left(-\frac34\right)-\frac12\times(-3)=-\frac32+\frac32=0$，即 $(2,-3)=4\left(\frac12,-\frac34\right)$，都共线。

## [choice] 难度3
已知平行四边形 $ABCD$ 的三个顶点 $A(-2,1)$，$B(-1,3)$，$C(3,4)$，则顶点 $D$ 的坐标是

- (x) $(2,2)$
- ( ) $(4,6)$
- ( ) $(-6,0)$
- ( ) $(0,2)$

### 解析
平行四边形 $ABCD$ 的顶点按顺序排列，所以 $\overrightarrow{AB}=\overrightarrow{DC}$。设 $D(x,y)$，$\overrightarrow{AB}=(1,2)$，$\overrightarrow{DC}=(3-x,\ 4-y)$，于是 $3-x=1$，$4-y=2$，得 $D(2,2)$。$(4,6)$ 和 $(-6,0)$ 分别使 $ABDC$、$ADBC$ 成为平行四边形，顶点顺序与题意不符。

## [multi] 难度3
已知向量 $\boldsymbol a=(2,-1)$，$\boldsymbol b=(-4,2)$，$\boldsymbol c=(1,2)$。下列结论正确的有

- (x) $\boldsymbol a\parallel\boldsymbol b$
- (x) $\{\boldsymbol a,\boldsymbol c\}$ 可以作为平面内的一组基底
- ( ) $\boldsymbol a+\boldsymbol c$ 与 $\boldsymbol b$ 共线
- (x) $|\boldsymbol a+\boldsymbol b|=|\boldsymbol c|$

### 解析
$\boldsymbol a\parallel\boldsymbol b$：$\boldsymbol b=-2\boldsymbol a$（或 $2\times2-(-4)\times(-1)=0$），共线，正确。$\{\boldsymbol a,\boldsymbol c\}$ 作基底：$2\times2-1\times(-1)=5\ne0$，$\boldsymbol a$、$\boldsymbol c$ 不共线，可以作基底，正确。$\boldsymbol a+\boldsymbol c$ 与 $\boldsymbol b$ 共线：$\boldsymbol a+\boldsymbol c=(3,1)$，与 $\boldsymbol b=(-4,2)$ 交叉相乘得 $3\times2-(-4)\times1=10\ne0$，不共线，错误。$|\boldsymbol a+\boldsymbol b|=|\boldsymbol c|$：$\boldsymbol a+\boldsymbol b=(-2,1)$，模为 $\sqrt5$；$|\boldsymbol c|=\sqrt{1+4}=\sqrt5$，相等，正确。

## [fill] 难度3
已知 $A(1,-1)$，$B(3,3)$，$C(m,5)$ 三点共线，则 $m=$ ____

= 4

### 解析
$\overrightarrow{AB}=(2,4)$，$\overrightarrow{AC}=(m-1,6)$。三点共线等价于 $\overrightarrow{AB}\parallel\overrightarrow{AC}$：$2\times6-(m-1)\times4=0$，即 $12-4m+4=0$，$m=4$。检验：$\overrightarrow{AC}=(3,6)=\frac32\overrightarrow{AB}$。

## [open] 难度4
已知点 $A(-1,2)$，$B(5,-1)$，点 $P$ 在直线 $AB$ 上，且 $|\overrightarrow{AP}|=2|\overrightarrow{PB}|$，求点 $P$ 的坐标。

### 解析
$P$ 在直线 $AB$ 上，$\overrightarrow{AP}$ 与 $\overrightarrow{PB}$ 共线，模是 $2$ 倍关系，所以 $\overrightarrow{AP}=2\overrightarrow{PB}$ 或 $\overrightarrow{AP}=-2\overrightarrow{PB}$，要分两种情况。设 $P(x,y)$，则 $\overrightarrow{AP}=(x+1,\ y-2)$，$\overrightarrow{PB}=(5-x,\ -1-y)$。

**情形一：$\overrightarrow{AP}=2\overrightarrow{PB}$（$P$ 在线段 $AB$ 上）。**

$$x+1=2(5-x),\qquad y-2=2(-1-y),$$

解得 $x=3$，$y=0$，即 $P(3,0)$。

**情形二：$\overrightarrow{AP}=-2\overrightarrow{PB}$（$P$ 在线段 $AB$ 的延长线上）。**

$$x+1=-2(5-x),\qquad y-2=-2(-1-y),$$

解得 $x=11$，$y=-4$，即 $P(11,-4)$。

检验情形二：$\overrightarrow{AP}=(12,-6)$，$\overrightarrow{PB}=(-6,3)$，$|\overrightarrow{AP}|=6\sqrt5=2|\overrightarrow{PB}|$，符合。

综上，$P(3,0)$ 或 $P(11,-4)$。只给出模的关系时，方向有同向、反向两种可能，漏掉第二种是常见错误。

## [open] 难度5
在 $\triangle OAB$ 中，$\overrightarrow{OC}=\frac14\overrightarrow{OA}$，$\overrightarrow{OD}=\frac12\overrightarrow{OB}$，$AD$ 与 $BC$ 相交于点 $M$。设 $\overrightarrow{OA}=\boldsymbol a$，$\overrightarrow{OB}=\boldsymbol b$。

（1）用 $\boldsymbol a$、$\boldsymbol b$ 表示 $\overrightarrow{OM}$；

（2）在线段 $AC$ 上取一点 $E$，在线段 $BD$ 上取一点 $F$，使直线 $EF$ 经过点 $M$。设 $\overrightarrow{OE}=p\overrightarrow{OA}$，$\overrightarrow{OF}=q\overrightarrow{OB}$，证明：$\dfrac{1}{7p}+\dfrac{3}{7q}=1$。

### 解析
（1）点 $M$ 既在直线 $AD$ 上，又在直线 $BC$ 上，用两次“三点共线”。

$A$、$M$、$D$ 共线：存在实数 $t$ 使

$$\overrightarrow{OM}=(1-t)\overrightarrow{OA}+t\overrightarrow{OD}=(1-t)\boldsymbol a+\frac{t}{2}\boldsymbol b.$$

$B$、$M$、$C$ 共线：存在实数 $s$ 使

$$\overrightarrow{OM}=s\overrightarrow{OC}+(1-s)\overrightarrow{OB}=\frac{s}{4}\boldsymbol a+(1-s)\boldsymbol b.$$

$\boldsymbol a$、$\boldsymbol b$ 不共线，由平面向量基本定理，两种表示的系数对应相等：

$$1-t=\frac{s}{4},\qquad\frac{t}{2}=1-s.$$

由第一式 $s=4-4t$，代入第二式：$\frac{t}{2}=1-4+4t$，即 $\frac72t=3$，$t=\frac67$，$s=\frac47$。所以

$$\overrightarrow{OM}=\frac17\boldsymbol a+\frac37\boldsymbol b.$$

（2）由 $\overrightarrow{OE}=p\boldsymbol a$、$\overrightarrow{OF}=q\boldsymbol b$（点 $E$、$F$ 都不与 $O$ 重合，$p\ne0$，$q\ne0$），得 $\boldsymbol a=\frac1p\overrightarrow{OE}$，$\boldsymbol b=\frac1q\overrightarrow{OF}$。代入（1）的结论：

$$\overrightarrow{OM}=\frac{1}{7p}\overrightarrow{OE}+\frac{3}{7q}\overrightarrow{OF}.$$

因为 $E$、$M$、$F$ 三点共线，而 $O$ 不在直线 $EF$ 上，所以 $\overrightarrow{OM}$ 用 $\overrightarrow{OE}$、$\overrightarrow{OF}$ 表示时系数之和为 $1$：

$$\frac{1}{7p}+\frac{3}{7q}=1.$$

本题两问用的是同一个工具：“$P$ 在直线 $AB$ 上 $\iff\overrightarrow{OP}=x\overrightarrow{OA}+y\overrightarrow{OB}$ 且 $x+y=1$”，再加上基本定理的唯一性来比较系数。
