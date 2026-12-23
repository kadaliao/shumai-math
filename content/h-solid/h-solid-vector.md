---
id: h-solid-vector
summary: 把向量从平面推广到空间，建立空间直角坐标系，用坐标做线性运算和数量积，计算长度、夹角，判断平行与垂直。
---

# 直觉

一架无人机从起飞点出发，向东飞 $3$ 米，向北飞 $4$ 米，再上升 $12$ 米。它现在的位置用两个数说不清了，要三个数：$(3,4,12)$。它离起飞点多远？先在地面上算，水平方向离开了 $\sqrt{3^2+4^2}=5$ 米；再和高度合起来，$\sqrt{5^2+12^2}=13$ 米，也就是 $\sqrt{3^2+4^2+12^2}$。平面上的坐标和距离公式，多添一项就到了空间。

平面向量的加法、减法、数乘、数量积，定义里都只牵涉到两个向量，而空间里任意两个向量总能平移到同一个平面内。所以这些运算搬到空间后，定义和运算律一条都不用改。真正新的东西只有一件：平面上用两个不共线的向量就能表示所有向量，空间里需要**三个不共面**的向量，坐标也就从两个变成三个。

上一个知识点里求角和距离，要添辅助线，要找垂足，靠的是空间想象。有了空间向量和坐标，垂直就是“数量积等于零”，长度和夹角就是代公式。这一节先把工具备齐，下一节再用它们系统地解立体几何题。

# 讲解

## 空间向量及其线性运算

空间中既有大小又有方向的量叫空间向量。零向量、单位向量、相等向量、相反向量、共线（平行）向量的含义都与平面向量相同。向量可以自由平移，所以空间中任意两个向量都可以移到同一个平面内，它们的加法（三角形法则、平行四边形法则）、减法和数乘与平面向量完全一样，交换律、结合律、分配律也都成立。

多个向量首尾相接，它们的和就是从第一个向量的起点指向最后一个向量的终点的向量。例如在平行六面体 $ABCD\text{-}A_1B_1C_1D_1$ 中，

$$\overrightarrow{AC_1}=\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CC_1}=\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA_1}.$$

**共线向量定理**　对空间向量 $\boldsymbol a$、$\boldsymbol b$（$\boldsymbol b\ne\boldsymbol 0$），$\boldsymbol a\parallel\boldsymbol b$ 的充要条件是存在实数 $\lambda$，使 $\boldsymbol a=\lambda\boldsymbol b$。

**共面向量定理**　如果向量 $\boldsymbol a$、$\boldsymbol b$ 不共线，那么向量 $\boldsymbol p$ 与 $\boldsymbol a$、$\boldsymbol b$ 共面的充要条件是存在唯一的有序实数对 $(x,y)$，使 $\boldsymbol p=x\boldsymbol a+y\boldsymbol b$。

由它可以得到判断四点共面的常用结论：设 $A$、$B$、$C$ 三点不共线，$O$ 是平面 $ABC$ 外一点，则点 $P$ 在平面 $ABC$ 内的充要条件是

$$\overrightarrow{OP}=x\overrightarrow{OA}+y\overrightarrow{OB}+z\overrightarrow{OC},\quad\text{且 }x+y+z=1.$$

## 空间向量基本定理

如果三个向量 $\boldsymbol a$、$\boldsymbol b$、$\boldsymbol c$ **不共面**，那么对空间任一向量 $\boldsymbol p$，存在唯一的有序实数组 $(x,y,z)$，使

$$\boldsymbol p=x\boldsymbol a+y\boldsymbol b+z\boldsymbol c.$$

$\{\boldsymbol a,\boldsymbol b,\boldsymbol c\}$ 叫做空间的一个基底。三个向量共面时不能作基底，因为它们只能表示出那个平面内的向量。

没有现成的垂直关系、不方便建坐标系时，可以用**基底法**：选从同一个顶点出发的三条棱对应的向量作基底，把别的向量都用它们表示，再借助数量积求长度和夹角。

## 数量积

两个非零向量 $\boldsymbol a$、$\boldsymbol b$ 平移到同一起点后所成的角叫它们的夹角，记作 $\langle\boldsymbol a,\boldsymbol b\rangle$，范围是 $[0,\pi]$。数量积的定义和平面上一样：

$$\boldsymbol a\cdot\boldsymbol b=|\boldsymbol a||\boldsymbol b|\cos\langle\boldsymbol a,\boldsymbol b\rangle.$$

- $\boldsymbol a\perp\boldsymbol b\iff\boldsymbol a\cdot\boldsymbol b=0$；
- $|\boldsymbol a|^2=\boldsymbol a\cdot\boldsymbol a$；
- $\cos\langle\boldsymbol a,\boldsymbol b\rangle=\dfrac{\boldsymbol a\cdot\boldsymbol b}{|\boldsymbol a||\boldsymbol b|}$。

运算律：$\boldsymbol a\cdot\boldsymbol b=\boldsymbol b\cdot\boldsymbol a$，$(\lambda\boldsymbol a)\cdot\boldsymbol b=\lambda(\boldsymbol a\cdot\boldsymbol b)$，$(\boldsymbol a+\boldsymbol b)\cdot\boldsymbol c=\boldsymbol a\cdot\boldsymbol c+\boldsymbol b\cdot\boldsymbol c$。和平面上一样，数量积没有结合律，也不能“约分”：由 $\boldsymbol a\cdot\boldsymbol b=\boldsymbol a\cdot\boldsymbol c$ 推不出 $\boldsymbol b=\boldsymbol c$。

## 空间直角坐标系

过空间一点 $O$ 作三条两两垂直的数轴 $Ox$、$Oy$、$Oz$，就建立了空间直角坐标系 $O\text{-}xyz$。通常采用右手系：右手的拇指、食指、中指两两垂直地伸开，依次指向 $x$ 轴、$y$ 轴、$z$ 轴的正方向。三条轴两两确定的平面 $xOy$、$yOz$、$zOx$ 叫坐标平面。

```geo
点: A(0,0) B(4,0) C(5.4,1.4) D(1.4,1.4) A1(0,4) B1(4,4) C1(5.4,5.4) D1(1.4,5.4) px(-0.9,-0.9) py(7,1.4) pz(1.4,7)
线段: A-B-B1-A1-A B-C-C1-B1 A1-D1-C1
虚线: A-D-C D-D1
箭头: A-px C-py D1-pz
文字: (-1.3,-0.6) x
文字: (7.3,1.75) y
文字: (1.8,7.2) z
```

上图以正方体的顶点 $D$ 为原点，$DA$、$DC$、$DD_1$ 所在直线为 $x$、$y$、$z$ 轴。若棱长为 $2$，则 $A(2,0,0)$，$C(0,2,0)$，$D_1(0,0,2)$，$B(2,2,0)$，$B_1(2,2,2)$。

点 $P$ 的坐标 $(x,y,z)$ 中，三个数依次叫横坐标、纵坐标、竖坐标。几条常用的规律：

- 坐标轴上的点有两个坐标为 $0$，如 $x$ 轴上的点是 $(x,0,0)$；坐标平面内的点有一个坐标为 $0$，如 $xOy$ 平面内的点是 $(x,y,0)$。
- 对称点的口诀是“关于谁对称，谁不变，其余变号”：$P(x,y,z)$ 关于 $xOy$ 平面的对称点是 $(x,y,-z)$，关于 $x$ 轴的对称点是 $(x,-y,-z)$，关于原点的对称点是 $(-x,-y,-z)$。

取 $x$、$y$、$z$ 轴正方向上的单位向量 $\boldsymbol i$、$\boldsymbol j$、$\boldsymbol k$ 作基底。若 $\boldsymbol a=x\boldsymbol i+y\boldsymbol j+z\boldsymbol k$，就说 $\boldsymbol a$ 的坐标是 $(x,y,z)$。对 $A(x_1,y_1,z_1)$、$B(x_2,y_2,z_2)$，

$$\overrightarrow{AB}=(x_2-x_1,\ y_2-y_1,\ z_2-z_1),$$

即“终点坐标减起点坐标”。

## 坐标运算

设 $\boldsymbol a=(x_1,y_1,z_1)$，$\boldsymbol b=(x_2,y_2,z_2)$。

| 运算 | 坐标公式 |
| --- | --- |
| 加减 | $\boldsymbol a\pm\boldsymbol b=(x_1\pm x_2,\ y_1\pm y_2,\ z_1\pm z_2)$ |
| 数乘 | $\lambda\boldsymbol a=(\lambda x_1,\ \lambda y_1,\ \lambda z_1)$ |
| 数量积 | $\boldsymbol a\cdot\boldsymbol b=x_1x_2+y_1y_2+z_1z_2$ |
| 模 | $\lvert\boldsymbol a\rvert=\sqrt{x_1^2+y_1^2+z_1^2}$ |
| 夹角 | $\cos\langle\boldsymbol a,\boldsymbol b\rangle=\dfrac{x_1x_2+y_1y_2+z_1z_2}{\sqrt{x_1^2+y_1^2+z_1^2}\,\sqrt{x_2^2+y_2^2+z_2^2}}$ |

数量积的坐标公式来自 $\boldsymbol i$、$\boldsymbol j$、$\boldsymbol k$ 两两垂直且都是单位向量：把 $(x_1\boldsymbol i+y_1\boldsymbol j+z_1\boldsymbol k)\cdot(x_2\boldsymbol i+y_2\boldsymbol j+z_2\boldsymbol k)$ 展开，交叉项全是 $0$，只剩三项。由此还得到：

- **两点间的距离**：$|AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$；
- **中点坐标**：线段 $AB$ 的中点是 $\left(\dfrac{x_1+x_2}{2},\dfrac{y_1+y_2}{2},\dfrac{z_1+z_2}{2}\right)$；
- **垂直**：$\boldsymbol a\perp\boldsymbol b\iff x_1x_2+y_1y_2+z_1z_2=0$；
- **平行**：$\boldsymbol a\parallel\boldsymbol b$（$\boldsymbol b\ne\boldsymbol 0$）$\iff$ 存在 $\lambda$ 使 $x_1=\lambda x_2$，$y_1=\lambda y_2$，$z_1=\lambda z_2$。当 $\boldsymbol b$ 的坐标都不为 $0$ 时，可以写成 $\dfrac{x_1}{x_2}=\dfrac{y_1}{y_2}=\dfrac{z_1}{z_2}$。

## 怎样建系

建系的关键是找到三条两两垂直、交于一点的直线，就像找一个“墙角”：

- 正方体、长方体：任取一个顶点为原点，过它的三条棱为轴；
- 有“侧棱垂直于底面”的几何体：以这条侧棱为 $z$ 轴，再在底面内找两条互相垂直的直线；
- 底面没有现成的直角时，利用等腰三角形底边上的中线、菱形的对角线等造出垂直。

写坐标时先写轴上的点和坐标平面内的点，其余的点用中点公式或“向量相等”推出来。

# 例题

## 例 1：基底法求长度、证垂直

平行六面体 $ABCD\text{-}A_1B_1C_1D_1$ 中，$AB=AD=AA_1=1$，$\angle BAD=\angle BAA_1=\angle DAA_1=60^\circ$。（1）求对角线 $AC_1$ 的长；（2）求证：$AC_1\perp BD$。

### 解

这个图形里没有三条两两垂直的棱，不便建系。取 $\overrightarrow{AB}=\boldsymbol a$，$\overrightarrow{AD}=\boldsymbol b$，$\overrightarrow{AA_1}=\boldsymbol c$ 作基底，则

$$|\boldsymbol a|=|\boldsymbol b|=|\boldsymbol c|=1,\qquad\boldsymbol a\cdot\boldsymbol b=\boldsymbol a\cdot\boldsymbol c=\boldsymbol b\cdot\boldsymbol c=1\times1\times\cos60^\circ=\frac12.$$

（1）$\overrightarrow{AC_1}=\boldsymbol a+\boldsymbol b+\boldsymbol c$，所以

$$\left|\overrightarrow{AC_1}\right|^2=(\boldsymbol a+\boldsymbol b+\boldsymbol c)^2=\boldsymbol a^2+\boldsymbol b^2+\boldsymbol c^2+2(\boldsymbol a\cdot\boldsymbol b+\boldsymbol a\cdot\boldsymbol c+\boldsymbol b\cdot\boldsymbol c)=3+2\times\frac32=6,$$

$AC_1=\sqrt6$。求长度的办法就是“先平方，再开方”。

（2）$\overrightarrow{BD}=\boldsymbol b-\boldsymbol a$，于是

$$\overrightarrow{AC_1}\cdot\overrightarrow{BD}=(\boldsymbol a+\boldsymbol b+\boldsymbol c)\cdot(\boldsymbol b-\boldsymbol a)=\boldsymbol b^2-\boldsymbol a^2+\boldsymbol c\cdot\boldsymbol b-\boldsymbol c\cdot\boldsymbol a=1-1+\frac12-\frac12=0.$$

所以 $AC_1\perp BD$。

## 例 2：坐标运算

已知 $\boldsymbol a=(2,-1,2)$，$\boldsymbol b=(1,2,2)$。

（1）求 $\boldsymbol a\cdot\boldsymbol b$ 以及 $\boldsymbol a$ 与 $\boldsymbol b$ 夹角的余弦值；

（2）若 $k\boldsymbol a+\boldsymbol b$ 与 $\boldsymbol a$ 垂直，求实数 $k$；

（3）若 $\boldsymbol c=(4,m,n)$ 与 $\boldsymbol a$ 平行，求 $m$、$n$。

### 解

（1）$\boldsymbol a\cdot\boldsymbol b=2\times1+(-1)\times2+2\times2=4$。$|\boldsymbol a|=\sqrt{4+1+4}=3$，$|\boldsymbol b|=\sqrt{1+4+4}=3$，所以

$$\cos\langle\boldsymbol a,\boldsymbol b\rangle=\frac{4}{3\times3}=\frac49.$$

（2）垂直就是数量积为零。不必先把 $k\boldsymbol a+\boldsymbol b$ 的坐标写出来，直接用运算律：

$$(k\boldsymbol a+\boldsymbol b)\cdot\boldsymbol a=k\boldsymbol a^2+\boldsymbol a\cdot\boldsymbol b=9k+4=0,$$

解得 $k=-\frac49$。

（3）$\boldsymbol c\parallel\boldsymbol a$，所以存在 $\lambda$ 使 $\boldsymbol c=\lambda\boldsymbol a$，即 $(4,m,n)=(2\lambda,-\lambda,2\lambda)$。由第一个坐标得 $\lambda=2$，于是 $m=-2$，$n=4$。

## 例 3：建系解决正方体中的问题

正方体 $ABCD\text{-}A_1B_1C_1D_1$ 的棱长为 $2$，$E$ 是 $BB_1$ 的中点，$F$ 是 $CD$ 的中点。

（1）求线段 $EF$ 的长；（2）求证：$AE\perp D_1F$；（3）求 $\cos\langle\overrightarrow{EF},\overrightarrow{DB_1}\rangle$。

### 解

以 $D$ 为原点，$DA$、$DC$、$DD_1$ 所在直线分别为 $x$ 轴、$y$ 轴、$z$ 轴建立空间直角坐标系（正方体中这三条棱两两垂直）。各点坐标为

$$D(0,0,0),\ A(2,0,0),\ B(2,2,0),\ C(0,2,0),\ D_1(0,0,2),\ B_1(2,2,2).$$

由中点公式，$E(2,2,1)$，$F(0,1,0)$。

（1）$\overrightarrow{EF}=(0-2,\ 1-2,\ 0-1)=(-2,-1,-1)$，$|EF|=\sqrt{4+1+1}=\sqrt6$。

（2）$\overrightarrow{AE}=(0,2,1)$，$\overrightarrow{D_1F}=(0,1,-2)$，

$$\overrightarrow{AE}\cdot\overrightarrow{D_1F}=0\times0+2\times1+1\times(-2)=0,$$

所以 $AE\perp D_1F$。这两条直线是异面的，用综合法证垂直要动一番脑筋，用坐标只是一步计算。

（3）$\overrightarrow{DB_1}=(2,2,2)$，$\left|\overrightarrow{DB_1}\right|=2\sqrt3$，$\overrightarrow{EF}\cdot\overrightarrow{DB_1}=-4-2-2=-8$，所以

$$\cos\langle\overrightarrow{EF},\overrightarrow{DB_1}\rangle=\frac{-8}{\sqrt6\times2\sqrt3}=-\frac{2\sqrt2}{3}.$$

余弦值为负，说明这两个向量的夹角是钝角。向量的夹角可以是钝角，这一点和“两条直线所成的角”不同。

# 易错点

- 向量的坐标写反：$\overrightarrow{AB}$ 是终点 $B$ 的坐标减起点 $A$ 的坐标，不是 $A$ 减 $B$。
- 把平行条件写成 $\frac{x_1}{x_2}=\frac{y_1}{y_2}=\frac{z_1}{z_2}$ 却不管分母是否为 $0$。有坐标为 $0$ 时应回到 $\boldsymbol a=\lambda\boldsymbol b$ 去判断。
- 把数量积当成数的乘法：由 $\boldsymbol a\cdot\boldsymbol b=\boldsymbol a\cdot\boldsymbol c$ 约去 $\boldsymbol a$ 得 $\boldsymbol b=\boldsymbol c$，或者认为 $(\boldsymbol a\cdot\boldsymbol b)\boldsymbol c=\boldsymbol a(\boldsymbol b\cdot\boldsymbol c)$，都是错的。
- 求向量的夹角时没有“共起点”。例如 $\langle\overrightarrow{AB},\overrightarrow{BC}\rangle$ 是 $\angle ABC$ 的补角，不是 $\angle ABC$。
- 拿三个共面的向量当基底；用四点共面的结论时忘了检查系数之和等于 $1$。
- 建系时没有确认三条轴两两垂直就动手写坐标。垂直关系要先说明（必要时先证明），坐标才有依据。

# 题库

## [choice] 难度1
在空间直角坐标系中，点 $P(1,2,3)$ 关于 $xOy$ 平面的对称点的坐标是

- (x) $(1,2,-3)$
- ( ) $(-1,-2,3)$
- ( ) $(1,-2,-3)$
- ( ) $(-1,-2,-3)$

### 解析
关于 $xOy$ 平面对称，横坐标和纵坐标不变，竖坐标变为相反数，得 $(1,2,-3)$。$(-1,-2,3)$ 是关于 $z$ 轴的对称点，$(1,-2,-3)$ 是关于 $x$ 轴的对称点，$(-1,-2,-3)$ 是关于原点的对称点。

## [fill] 难度1
已知点 $A(1,0,2)$，$B(3,2,1)$，则 $A$、$B$ 两点间的距离是 ____

= 3

### 解析
$|AB|=\sqrt{(3-1)^2+(2-0)^2+(1-2)^2}=\sqrt{4+4+1}=3$。

## [tf] 难度1
空间中任意三个向量都可以构成空间的一个基底。

= 错

### 解析
作为基底的三个向量必须不共面。三个向量共面时（比如其中两个共线，或者有一个是零向量），它们的线性组合只能表示这个平面内的向量，不能表示空间中所有的向量。

## [tf] 难度1
空间中任意两个向量都是共面向量。

= 对

### 解析
向量可以自由平移。把两个向量平移到同一个起点，它们的两条有向线段在同一个平面内，所以任意两个空间向量总是共面的。正因为如此，平面向量的加法、减法、数量积才能原封不动地用到空间向量上。

## [choice] 难度2
已知 $\boldsymbol a=(2,-1,3)$，$\boldsymbol b=(-4,2,x)$，且 $\boldsymbol a\parallel\boldsymbol b$，则 $x$ 等于

- ( ) $6$
- (x) $-6$
- ( ) $\frac{10}{3}$
- ( ) $-\frac{10}{3}$

### 解析
$\boldsymbol a\parallel\boldsymbol b$，设 $\boldsymbol b=\lambda\boldsymbol a$。比较横坐标和纵坐标，$-4=2\lambda$，$2=-\lambda$，得 $\lambda=-2$，所以 $x=3\lambda=-6$。$\frac{10}{3}$ 是把条件当成垂直（$-8-2+3x=0$）解出来的。

## [fill] 难度2
已知 $\boldsymbol a=(1,2,-2)$，$\boldsymbol b=(2,x,3)$，且 $\boldsymbol a\perp\boldsymbol b$，则 $x=$ ____

= 2

### 解析
$\boldsymbol a\perp\boldsymbol b$ 等价于 $\boldsymbol a\cdot\boldsymbol b=0$，即 $1\times2+2x+(-2)\times3=0$，$2x-4=0$，$x=2$。

## [choice] 难度2
已知 $\boldsymbol a=(1,0,1)$，$\boldsymbol b=(0,1,1)$，则 $\boldsymbol a$ 与 $\boldsymbol b$ 的夹角是

- ( ) $30^\circ$
- ( ) $45^\circ$
- (x) $60^\circ$
- ( ) $90^\circ$

### 解析
$\boldsymbol a\cdot\boldsymbol b=0+0+1=1$，$|\boldsymbol a|=|\boldsymbol b|=\sqrt2$，所以 $\cos\langle\boldsymbol a,\boldsymbol b\rangle=\frac{1}{\sqrt2\times\sqrt2}=\frac12$，夹角为 $60^\circ$。

## [tf] 难度2
对空间向量 $\boldsymbol a$、$\boldsymbol b$、$\boldsymbol c$，若 $\boldsymbol a\ne\boldsymbol 0$ 且 $\boldsymbol a\cdot\boldsymbol b=\boldsymbol a\cdot\boldsymbol c$，则 $\boldsymbol b=\boldsymbol c$。

= 错

### 解析
$\boldsymbol a\cdot\boldsymbol b=\boldsymbol a\cdot\boldsymbol c$ 只说明 $\boldsymbol a\cdot(\boldsymbol b-\boldsymbol c)=0$，即 $\boldsymbol a$ 与 $\boldsymbol b-\boldsymbol c$ 垂直，$\boldsymbol b-\boldsymbol c$ 不一定是零向量。例如 $\boldsymbol a=(1,0,0)$，$\boldsymbol b=(0,1,0)$，$\boldsymbol c=(0,0,1)$，两边的数量积都是 $0$，但 $\boldsymbol b\ne\boldsymbol c$。数量积不能约分。

## [choice] 难度3
四面体 $OABC$ 中，$\overrightarrow{OA}=\boldsymbol a$，$\overrightarrow{OB}=\boldsymbol b$，$\overrightarrow{OC}=\boldsymbol c$，$M$ 是 $OA$ 的中点，$N$ 是 $BC$ 的中点，则 $\overrightarrow{MN}$ 等于

- (x) $-\frac12\boldsymbol a+\frac12\boldsymbol b+\frac12\boldsymbol c$
- ( ) $\frac12\boldsymbol a+\frac12\boldsymbol b-\frac12\boldsymbol c$
- ( ) $\frac12\boldsymbol a-\frac12\boldsymbol b+\frac12\boldsymbol c$
- ( ) $\frac12\boldsymbol a+\frac12\boldsymbol b+\frac12\boldsymbol c$

### 解析
$\overrightarrow{MN}=\overrightarrow{ON}-\overrightarrow{OM}$。$N$ 是 $BC$ 的中点，$\overrightarrow{ON}=\frac12(\boldsymbol b+\boldsymbol c)$；$M$ 是 $OA$ 的中点，$\overrightarrow{OM}=\frac12\boldsymbol a$。所以 $\overrightarrow{MN}=-\frac12\boldsymbol a+\frac12\boldsymbol b+\frac12\boldsymbol c$。三项都取正号是把减法做成了加法。

## [fill] 难度3
已知 $A$、$B$、$C$ 三点不共线，$O$ 是平面 $ABC$ 外一点。若点 $P$ 在平面 $ABC$ 内，且 $\overrightarrow{OP}=\frac12\overrightarrow{OA}+\frac13\overrightarrow{OB}+\lambda\overrightarrow{OC}$，则 $\lambda=$ ____

= 1/6

### 解析
$P$ 在平面 $ABC$ 内的充要条件是三个系数之和为 $1$：$\frac12+\frac13+\lambda=1$，所以 $\lambda=\frac16$。

理由：$P$ 在平面 $ABC$ 内，则 $\overrightarrow{AP}=s\overrightarrow{AB}+t\overrightarrow{AC}$，即 $\overrightarrow{OP}-\overrightarrow{OA}=s(\overrightarrow{OB}-\overrightarrow{OA})+t(\overrightarrow{OC}-\overrightarrow{OA})$，整理得 $\overrightarrow{OP}=(1-s-t)\overrightarrow{OA}+s\overrightarrow{OB}+t\overrightarrow{OC}$，三个系数相加正好是 $1$。

## [multi] 难度3
已知 $\boldsymbol a=(1,1,0)$，$\boldsymbol b=(-1,0,2)$。下列结论正确的有

- (x) $\boldsymbol a\cdot\boldsymbol b=-1$
- (x) $|\boldsymbol b|=\sqrt5$
- (x) $\boldsymbol a+\boldsymbol b=(0,1,2)$
- ( ) $\boldsymbol a$ 与 $\boldsymbol b$ 的夹角是锐角

### 解析
$\boldsymbol a\cdot\boldsymbol b=1\times(-1)+1\times0+0\times2=-1$；$|\boldsymbol b|=\sqrt{1+0+4}=\sqrt5$；$\boldsymbol a+\boldsymbol b=(1-1,1+0,0+2)=(0,1,2)$。数量积为负，说明夹角的余弦值为负，夹角是钝角，所以“夹角是锐角”的说法是错的。

## [fill] 难度3
空间向量 $\boldsymbol a$、$\boldsymbol b$、$\boldsymbol c$ 两两之间的夹角都是 $60^\circ$，且 $|\boldsymbol a|=1$，$|\boldsymbol b|=2$，$|\boldsymbol c|=3$，则 $|\boldsymbol a+\boldsymbol b+\boldsymbol c|=$ ____

= 5

### 解析
先平方。$\boldsymbol a\cdot\boldsymbol b=1\times2\times\frac12=1$，$\boldsymbol a\cdot\boldsymbol c=1\times3\times\frac12=\frac32$，$\boldsymbol b\cdot\boldsymbol c=2\times3\times\frac12=3$。

$$|\boldsymbol a+\boldsymbol b+\boldsymbol c|^2=1+4+9+2\left(1+\frac32+3\right)=14+11=25,$$

所以 $|\boldsymbol a+\boldsymbol b+\boldsymbol c|=5$。直接把三个模相加得 $6$ 是错的，那只有三个向量同向时才成立。

## [choice] 难度3
正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，$M$ 是 $A_1B_1$ 的中点，$N$ 是 $BB_1$ 的中点，则 $\cos\langle\overrightarrow{AM},\overrightarrow{CN}\rangle$ 等于

- ( ) $-\frac25$
- ( ) $\frac15$
- (x) $\frac25$
- ( ) $\frac{\sqrt5}{5}$

### 解析
设棱长为 $2$，以 $A$ 为原点，$AB$、$AD$、$AA_1$ 所在直线为 $x$、$y$、$z$ 轴建系，则 $A(0,0,0)$，$C(2,2,0)$，$M(1,0,2)$，$N(2,0,1)$。

$\overrightarrow{AM}=(1,0,2)$，$\overrightarrow{CN}=(0,-2,1)$，数量积为 $0+0+2=2$，两个向量的模都是 $\sqrt5$，所以余弦值为 $\frac{2}{\sqrt5\times\sqrt5}=\frac25$。若把 $\overrightarrow{CN}$ 写成 $C$ 减 $N$ 的 $(0,2,-1)$，就会得到 $-\frac25$。

## [choice] 难度4
已知 $\triangle ABC$ 的三个顶点为 $A(1,-1,2)$，$B(5,-6,2)$，$C(1,3,-1)$，则 $AC$ 边上的高 $BD$ 的长是

- ( ) $3$
- ( ) $4$
- (x) $5$
- ( ) $\sqrt{41}$

### 解析
$\overrightarrow{AB}=(4,-5,0)$，$\overrightarrow{AC}=(0,4,-3)$，$|\overrightarrow{AB}|=\sqrt{41}$，$|\overrightarrow{AC}|=5$。

$\overrightarrow{AB}$ 在 $\overrightarrow{AC}$ 方向上的投影的带符号长度为 $\frac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{|\overrightarrow{AC}|}=\frac{-20}{5}=-4$，所以垂足 $D$ 到 $A$ 的距离 $|AD|=4$（负号表示 $D$ 在 $CA$ 的延长线上，$\angle A$ 是钝角）。

在直角三角形 $ABD$ 中，$BD=\sqrt{|AB|^2-|AD|^2}=\sqrt{41-16}=5$。$4$ 是 $AD$ 的长，$\sqrt{41}$ 是 $AB$ 的长。

## [open] 难度4
在四面体 $ABCD$ 中，已知 $AB\perp CD$，$AC\perp BD$。用向量方法证明：$AD\perp BC$。

### 解析
取 $\overrightarrow{AB}=\boldsymbol b$，$\overrightarrow{AC}=\boldsymbol c$，$\overrightarrow{AD}=\boldsymbol d$ 作基底，则 $\overrightarrow{CD}=\boldsymbol d-\boldsymbol c$，$\overrightarrow{BD}=\boldsymbol d-\boldsymbol b$，$\overrightarrow{BC}=\boldsymbol c-\boldsymbol b$。

由 $AB\perp CD$ 得 $\boldsymbol b\cdot(\boldsymbol d-\boldsymbol c)=0$，即 $\boldsymbol b\cdot\boldsymbol d=\boldsymbol b\cdot\boldsymbol c$。

由 $AC\perp BD$ 得 $\boldsymbol c\cdot(\boldsymbol d-\boldsymbol b)=0$，即 $\boldsymbol c\cdot\boldsymbol d=\boldsymbol b\cdot\boldsymbol c$。

两式比较，$\boldsymbol b\cdot\boldsymbol d=\boldsymbol c\cdot\boldsymbol d$，所以

$$\overrightarrow{AD}\cdot\overrightarrow{BC}=\boldsymbol d\cdot(\boldsymbol c-\boldsymbol b)=\boldsymbol c\cdot\boldsymbol d-\boldsymbol b\cdot\boldsymbol d=0.$$

因此 $AD\perp BC$。这说明：四面体如果有两组对棱互相垂直，第三组对棱也互相垂直。

## [open] 难度5
在四面体 $ABCD$ 中，$G$ 是 $\triangle BCD$ 的重心，$G'$ 是 $\triangle ACD$ 的重心。

（1）求证：$\overrightarrow{AG}=\frac13\left(\overrightarrow{AB}+\overrightarrow{AC}+\overrightarrow{AD}\right)$；

（2）设点 $M$ 在线段 $AG$ 上，且 $AM=\frac34AG$。求证：$M$ 也在线段 $BG'$ 上，并且 $BM=\frac34BG'$。

### 解析
记 $\overrightarrow{AB}=\boldsymbol b$，$\overrightarrow{AC}=\boldsymbol c$，$\overrightarrow{AD}=\boldsymbol d$。

（1）取 $CD$ 的中点 $E$，则 $\overrightarrow{AE}=\frac12(\boldsymbol c+\boldsymbol d)$。重心 $G$ 在中线 $BE$ 上，且 $BG=\frac23BE$，所以

$$\overrightarrow{AG}=\overrightarrow{AB}+\frac23\overrightarrow{BE}=\boldsymbol b+\frac23\left(\frac12\boldsymbol c+\frac12\boldsymbol d-\boldsymbol b\right)=\frac13(\boldsymbol b+\boldsymbol c+\boldsymbol d).$$

（2）由（1），$\overrightarrow{AM}=\frac34\overrightarrow{AG}=\frac14(\boldsymbol b+\boldsymbol c+\boldsymbol d)$，所以

$$\overrightarrow{BM}=\overrightarrow{AM}-\overrightarrow{AB}=\frac14(\boldsymbol c+\boldsymbol d)-\frac34\boldsymbol b.$$

$G'$ 是 $\triangle ACD$ 的重心，$E$ 仍是 $CD$ 的中点，$\overrightarrow{AG'}=\frac23\overrightarrow{AE}=\frac13(\boldsymbol c+\boldsymbol d)$，所以

$$\overrightarrow{BG'}=\overrightarrow{AG'}-\overrightarrow{AB}=\frac13(\boldsymbol c+\boldsymbol d)-\boldsymbol b.$$

比较两式，$\overrightarrow{BM}=\frac34\overrightarrow{BG'}$。这说明 $\overrightarrow{BM}$ 与 $\overrightarrow{BG'}$ 共线且同向，$M$ 在线段 $BG'$ 上，并且 $BM=\frac34BG'$。

把 $B$ 换成 $C$ 或 $D$，同样的计算仍然成立。所以四面体的四条“顶点与对面重心的连线”交于同一点 $M$，并且 $M$ 把每一条都分成 $3:1$ 的两段。这个点叫四面体的重心。
