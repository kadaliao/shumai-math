---
id: h-ana-param
summary: 学会极坐标与直角坐标的互化，掌握直线、圆、椭圆的参数方程，并用参数的几何意义求距离和最值。
---

# 直觉

用直角坐标 $(x,y)$ 描述位置，相当于说“向东走多少、向北走多少”。但雷达屏幕、航海、台风预报用的是另一种说法：“在东偏北 $30^\circ$ 方向、距离 $200$ 千米处”。**一个方向加一个距离**，同样能确定平面上的一个点，这就是极坐标。对于绕着一个中心转的图形（圆、螺线），用极坐标写出来的方程往往比直角坐标简单得多：以极点为圆心、半径为 $2$ 的圆，方程就是 $\rho=2$。

参数方程则来自另一个朴素的想法。炮弹飞行时，它的水平位置和高度都随时间变化：$x=v_0t\cos\alpha$，$y=v_0t\sin\alpha-\frac12gt^2$。与其费劲找 $x$ 和 $y$ 之间的直接关系，不如让它们都听命于第三个变量 $t$。这个“幕后”的变量就叫参数。

这两样工具都不是新的曲线，而是描述曲线的**新语言**。学习的重点有两个：一是会在几种语言之间互相翻译；二是知道什么时候换一种语言能让问题变简单——比如求椭圆上的点到直线的最远距离，用参数方程一步就能化成三角函数的最值。

# 讲解

## 极坐标系

在平面内取一个定点 $O$（极点），从 $O$ 引一条射线 $Ox$（极轴），再选定长度单位和角的正方向（通常取逆时针）。对平面内任一点 $M$，用 $\rho$ 表示线段 $OM$ 的长度（极径），用 $\theta$ 表示以 $Ox$ 为始边、$OM$ 为终边的角（极角），有序数对 $(\rho,\theta)$ 叫做点 $M$ 的**极坐标**。

一般规定 $\rho\ge0$。同一个点的极坐标不唯一：$(\rho,\theta)$ 与 $(\rho,\theta+2k\pi)$（$k\in\Z$）表示同一个点，极点的极角可以取任意值。如果限定 $\rho>0$，$0\le\theta<2\pi$，那么除极点外，点与极坐标一一对应。

## 极坐标与直角坐标的互化

把极点作为原点、极轴作为 $x$ 轴的非负半轴，并取相同的长度单位，则

$$x=\rho\cos\theta,\quad y=\rho\sin\theta;\qquad\rho^2=x^2+y^2,\quad\tan\theta=\frac yx\ (x\ne0).$$

由直角坐标求极角时，$\tan\theta$ 只能确定 $\theta$ 的终边所在的直线，**还要根据点所在的象限确定 $\theta$**。

方程的互化就是整体代换。极坐标方程化直角坐标方程时，常在两边同乘 $\rho$，凑出 $\rho^2$、$\rho\cos\theta$、$\rho\sin\theta$。

| 曲线 | 极坐标方程 | 直角坐标方程 |
| --- | --- | --- |
| 圆心在极点、半径为 $r$ 的圆 | $\rho=r$ | $x^2+y^2=r^2$ |
| 圆心的直角坐标为 $(a,0)$、半径为 $a$ 的圆 | $\rho=2a\cos\theta$ | $(x-a)^2+y^2=a^2$ |
| 圆心的直角坐标为 $(0,a)$、半径为 $a$ 的圆 | $\rho=2a\sin\theta$ | $x^2+(y-a)^2=a^2$ |
| 过极点、倾斜角为 $\alpha$ 的直线 | $\theta=\alpha$（$\rho\in\R$） | $y=x\tan\alpha$ |
| 垂直于极轴的直线 | $\rho\cos\theta=a$ | $x=a$ |
| 平行于极轴的直线 | $\rho\sin\theta=a$ | $y=a$ |

（表中 $a>0$；倾斜角 $\alpha\ne\frac{\pi}{2}$ 时直线才写成 $y=x\tan\alpha$。）极坐标的一个便利之处：射线 $\theta=\alpha$（$\rho\ge0$）与两条曲线分别交于 $A$、$B$ 时，两点在同一条射线上，$|AB|=|\rho_A-\rho_B|$，把 $\theta=\alpha$ 直接代入两个方程即可。

## 参数方程

如果曲线上任意一点的坐标 $x$、$y$ 都是某个变量 $t$ 的函数

$$\begin{cases}x=f(t),\\y=g(t),\end{cases}$$

并且对 $t$ 的每一个允许值，由方程组确定的点 $(x,y)$ 都在这条曲线上，那么这个方程组叫做曲线的**参数方程**，$t$ 叫做参数。相对地，直接给出 $x$、$y$ 关系的方程叫做普通方程。

| 曲线 | 普通方程 | 参数方程 |
| --- | --- | --- |
| 过点 $(x_0,y_0)$、倾斜角为 $\alpha$ 的直线 | $y-y_0=\tan\alpha\,(x-x_0)$（$\alpha\ne\frac{\pi}{2}$） | $x=x_0+t\cos\alpha$，$y=y_0+t\sin\alpha$（$t$ 为参数） |
| 圆 | $(x-a)^2+(y-b)^2=r^2$ | $x=a+r\cos\theta$，$y=b+r\sin\theta$（$\theta$ 为参数） |
| 椭圆 | $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ | $x=a\cos\varphi$，$y=b\sin\varphi$（$\varphi$ 为参数） |
| 抛物线 | $y^2=2px$ | $x=2pt^2$，$y=2pt$（$t$ 为参数） |

椭圆参数方程中的 $\varphi$ 叫做离心角，它**不是**点 $M$ 与原点连线 $OM$ 的倾斜角。

**消参。** 把参数方程化成普通方程，常用两种办法：从一个式子解出参数，代入另一个式子；或者利用 $\sin^2\theta+\cos^2\theta=1$。消参后要检查 $x$、$y$ 的取值范围有没有变化。

## 直线参数方程中 $t$ 的几何意义

对标准形式

$$\begin{cases}x=x_0+t\cos\alpha,\\y=y_0+t\sin\alpha,\end{cases}$$

记定点 $M_0(x_0,y_0)$，参数 $t$ 对应的点为 $M$，则 $|M_0M|=\sqrt{(t\cos\alpha)^2+(t\sin\alpha)^2}=|t|$。也就是说，**$|t|$ 等于动点到定点 $M_0$ 的距离**，$t$ 的正负表示 $M$ 在 $M_0$ 的哪一侧。

设直线与曲线交于 $A$、$B$ 两点，对应的参数为 $t_1$、$t_2$（把参数方程代入曲线方程，得到关于 $t$ 的二次方程，$t_1$、$t_2$ 是它的两个根），则

- $|AB|=|t_1-t_2|=\sqrt{(t_1+t_2)^2-4t_1t_2}$；
- $|M_0A|\cdot|M_0B|=|t_1t_2|$；
- $|M_0A|+|M_0B|=|t_1|+|t_2|$：当 $t_1t_2>0$（$A$、$B$ 在 $M_0$ 同侧）时等于 $|t_1+t_2|$，当 $t_1t_2<0$（$M_0$ 在 $A$、$B$ 之间）时等于 $|t_1-t_2|$。

**注意**：只有 $t$ 的两个系数的平方和等于 $1$ 时，$t$ 才有这个几何意义。对 $x=x_0+at$，$y=y_0+bt$，有 $|M_0M|=\sqrt{a^2+b^2}\,|t|$。

## 用参数方程求最值

设椭圆上的点为 $(a\cos\varphi,b\sin\varphi)$，目标式往往变成 $A\cos\varphi+B\sin\varphi$ 的形式。它的取值范围可以由一个恒等式得到：

$$(A\cos\varphi+B\sin\varphi)^2+(A\sin\varphi-B\cos\varphi)^2=A^2+B^2,$$

所以 $|A\cos\varphi+B\sin\varphi|\le\sqrt{A^2+B^2}$，并且当 $\cos\varphi=\frac{A}{\sqrt{A^2+B^2}}$，$\sin\varphi=\frac{B}{\sqrt{A^2+B^2}}$ 时取到最大值 $\sqrt{A^2+B^2}$，两者同时变号时取到最小值 $-\sqrt{A^2+B^2}$。（这个结论以后会以“辅助角公式”的形式再次出现。）

# 例题

## 例 1：点和方程的互化

（1）把点 $M$ 的极坐标 $\left(2,\frac{2\pi}{3}\right)$ 化成直角坐标；

（2）把点 $N$ 的直角坐标 $(1,-1)$ 化成极坐标（$\rho>0$，$0\le\theta<2\pi$）；

（3）把曲线 $\rho=4\cos\theta$ 化成直角坐标方程，并说明它是什么曲线。

### 解

（1）$x=2\cos\frac{2\pi}{3}=-1$，$y=2\sin\frac{2\pi}{3}=\sqrt3$，所以 $M(-1,\sqrt3)$。

（2）$\rho=\sqrt{1^2+(-1)^2}=\sqrt2$，$\tan\theta=\frac{-1}{1}=-1$。点 $N$ 在第四象限，所以 $\theta=\frac{7\pi}{4}$（不是 $\frac{3\pi}{4}$）。极坐标为 $\left(\sqrt2,\frac{7\pi}{4}\right)$。

（3）两边同乘 $\rho$：$\rho^2=4\rho\cos\theta$，代入 $\rho^2=x^2+y^2$，$\rho\cos\theta=x$，得 $x^2+y^2=4x$，即

$$(x-2)^2+y^2=4.$$

它是以 $(2,0)$ 为圆心、$2$ 为半径的圆。（两边同乘 $\rho$ 可能多出极点 $\rho=0$，但极点本来就在曲线 $\rho=4\cos\theta$ 上——取 $\theta=\frac{\pi}{2}$ 即得 $\rho=0$，所以两个方程表示同一条曲线。）

## 例 2：参数 $t$ 的几何意义

直线 $l$ 过点 $P(1,0)$，倾斜角为 $\frac{\pi}{4}$，与抛物线 $y^2=4x$ 交于 $A$、$B$ 两点，求 $|PA|\cdot|PB|$ 和 $|AB|$。

### 解

**写出标准形式的参数方程。**

$$\begin{cases}x=1+\dfrac{\sqrt2}{2}t,\\y=\dfrac{\sqrt2}{2}t\end{cases}\quad(t\text{ 为参数}).$$

**代入曲线方程。** $\left(\frac{\sqrt2}{2}t\right)^2=4\left(1+\frac{\sqrt2}{2}t\right)$，即 $\frac12t^2=4+2\sqrt2t$，整理得

$$t^2-4\sqrt2t-8=0.$$

$\Delta=32+32>0$，$t_1+t_2=4\sqrt2$，$t_1t_2=-8$。

**用几何意义。**

$$|PA|\cdot|PB|=|t_1t_2|=8,\qquad|AB|=|t_1-t_2|=\sqrt{(t_1+t_2)^2-4t_1t_2}=\sqrt{32+32}=8.$$

（$P(1,0)$ 恰好是抛物线的焦点，$|AB|=8$ 与用焦点弦公式算出的结果一致。）

## 例 3：椭圆上的点到直线距离的最值

求椭圆 $\frac{x^2}{9}+\frac{y^2}{4}=1$ 上的点到直线 $l:\ x+2y-10=0$ 的距离的最小值，并求出取得最小值的点的坐标。

### 解

**用参数表示椭圆上的点。** 设 $P(3\cos\varphi,2\sin\varphi)$，它到直线 $l$ 的距离为

$$d=\frac{|3\cos\varphi+4\sin\varphi-10|}{\sqrt{1^2+2^2}}=\frac{|3\cos\varphi+4\sin\varphi-10|}{\sqrt5}.$$

**求三角式的范围。** $|3\cos\varphi+4\sin\varphi|\le\sqrt{3^2+4^2}=5$，所以 $-15\le3\cos\varphi+4\sin\varphi-10\le-5$，于是

$$\sqrt5\le d\le3\sqrt5.$$

**求取到最小值的点。** $d=\sqrt5$ 时 $3\cos\varphi+4\sin\varphi=5$，此时 $\cos\varphi=\frac35$，$\sin\varphi=\frac45$，点 $P$ 的坐标为 $\left(\frac95,\frac85\right)$。

所以最小距离是 $\sqrt5$，在点 $\left(\frac95,\frac85\right)$ 处取得（顺便得到最大距离是 $3\sqrt5$）。如果用普通方程做，需要设与 $l$ 平行的切线再联立求判别式，计算量大得多。

# 易错点

- **化极坐标时不看象限。** $\tan\theta=1$ 对应的 $\theta$ 可能是 $\frac{\pi}{4}$，也可能是 $\frac{5\pi}{4}$，必须由点所在的象限决定。
- **直线的参数方程不是标准形式就用 $t$ 的几何意义。** 对 $x=1+3t$，$y=4t$，$t$ 不是距离，$|M_0M|=5|t|$。要先化成 $x=1+\frac35t'$，$y=\frac45t'$。
- **$|PA|+|PB|$ 一律写成 $|t_1+t_2|$。** 当 $t_1t_2<0$ 时，点 $P$ 在 $A$、$B$ 之间，$|PA|+|PB|=|t_1-t_2|$。
- **消参后忽略范围。** 例如 $x=\cos^2\theta$，$y=\sin^2\theta$ 消参得 $x+y=1$，但 $0\le x\le1$，它只是一条线段。
- **把椭圆的参数 $\varphi$ 当成倾斜角或极角。** 点 $(a\cos\varphi,b\sin\varphi)$ 与原点连线的斜率是 $\frac ba\tan\varphi$，一般不等于 $\tan\varphi$。

# 题库

## [choice] 难度1
极坐标为 $\left(2,\dfrac{\pi}{6}\right)$ 的点的直角坐标是

- (x) $(\sqrt3,1)$
- ( ) $(1,\sqrt3)$
- ( ) $\left(\dfrac{\sqrt3}{2},\dfrac12\right)$
- ( ) $(-\sqrt3,1)$

### 解析
$x=\rho\cos\theta=2\cos\frac{\pi}{6}=\sqrt3$，$y=\rho\sin\theta=2\sin\frac{\pi}{6}=1$。$(1,\sqrt3)$ 是把正弦、余弦用反了；$\left(\frac{\sqrt3}{2},\frac12\right)$ 是忘了乘 $\rho=2$。

## [choice] 难度2
点 $M$ 的直角坐标为 $(-\sqrt3,-1)$，则它的极坐标（$\rho>0$，$0\le\theta<2\pi$）是

- ( ) $\left(2,\dfrac{\pi}{6}\right)$
- ( ) $\left(2,\dfrac{5\pi}{6}\right)$
- (x) $\left(2,\dfrac{7\pi}{6}\right)$
- ( ) $\left(2,\dfrac{4\pi}{3}\right)$

### 解析
$\rho=\sqrt{3+1}=2$，$\tan\theta=\frac{-1}{-\sqrt3}=\frac{\sqrt3}{3}$。点 $M$ 在第三象限，所以 $\theta=\pi+\frac{\pi}{6}=\frac{7\pi}{6}$。只看 $\tan\theta=\frac{\sqrt3}{3}$ 而不看象限，就会错选 $\frac{\pi}{6}$；$\frac{4\pi}{3}$ 是把正切值算成了 $\sqrt3$。

## [fill] 难度2
极坐标方程 $\rho=6\sin\theta$ 表示一个圆，这个圆的半径是 ____

= 3

### 解析
两边同乘 $\rho$：$\rho^2=6\rho\sin\theta$，化为直角坐标方程 $x^2+y^2=6y$，即 $x^2+(y-3)^2=9$。圆心为 $(0,3)$，半径为 $3$。

## [tf] 难度2
参数方程 $x=\cos^2\theta$，$y=\sin^2\theta$（$\theta$ 为参数）表示的曲线是直线 $x+y=1$。

= 错

### 解析
两式相加消去参数得 $x+y=1$，但 $x=\cos^2\theta\in[0,1]$，$y=\sin^2\theta\in[0,1]$，所以曲线只是直线 $x+y=1$ 上从 $(1,0)$ 到 $(0,1)$ 的一条**线段**。消参时必须注意变量的取值范围。

## [choice] 难度3
在极坐标系中，点 $\left(2,\dfrac{\pi}{2}\right)$ 到直线 $\rho(\cos\theta+\sin\theta)=6$ 的距离是

- ( ) $\sqrt2$
- (x) $2\sqrt2$
- ( ) $3\sqrt2$
- ( ) $4$

### 解析
都化成直角坐标来算。点的直角坐标为 $\left(2\cos\frac{\pi}{2},2\sin\frac{\pi}{2}\right)=(0,2)$；直线方程 $\rho\cos\theta+\rho\sin\theta=6$ 化为 $x+y-6=0$。距离 $d=\dfrac{|0+2-6|}{\sqrt2}=2\sqrt2$。$3\sqrt2$ 是极点到这条直线的距离；$4$ 是忘了除以 $\sqrt{1^2+1^2}$。

## [fill] 难度3
直线 $x=1+\dfrac35t$，$y=\dfrac45t$（$t$ 为参数）与圆 $x^2+y^2=4$ 交于 $A$、$B$ 两点，点 $P(1,0)$，则 $|PA|\cdot|PB|=$ ____

= 3

### 解析
$\left(\frac35\right)^2+\left(\frac45\right)^2=1$，参数方程是标准形式，$|t|$ 表示到点 $P(1,0)$ 的距离。代入圆的方程：

$$\left(1+\frac35t\right)^2+\left(\frac45t\right)^2=4\implies t^2+\frac65t-3=0.$$

所以 $t_1t_2=-3$，$|PA|\cdot|PB|=|t_1t_2|=3$。

## [multi] 难度3
已知曲线 $C$ 的参数方程为 $x=4\cos\varphi$，$y=3\sin\varphi$（$\varphi$ 为参数），下列说法正确的有

- (x) 曲线 $C$ 的普通方程是 $\dfrac{x^2}{16}+\dfrac{y^2}{9}=1$
- (x) 参数 $\varphi=\dfrac{\pi}{3}$ 对应的点是 $\left(2,\dfrac{3\sqrt3}{2}\right)$
- ( ) 参数 $\varphi$ 等于曲线上对应的点 $M$ 与原点的连线 $OM$ 的倾斜角
- (x) 曲线 $C$ 的焦距是 $2\sqrt7$

### 解析
由 $\cos\varphi=\frac x4$，$\sin\varphi=\frac y3$ 平方相加得 $\frac{x^2}{16}+\frac{y^2}{9}=1$，普通方程正确。$\varphi=\frac{\pi}{3}$ 时 $x=4\times\frac12=2$，$y=3\times\frac{\sqrt3}{2}=\frac{3\sqrt3}{2}$，对应的点也正确。这个点与原点连线的斜率是 $\frac{3\sqrt3}{4}$，而 $\tan\frac{\pi}{3}=\sqrt3$，两者不等，可见 $\varphi$ 不是 $OM$ 的倾斜角，这条说法错误。$c=\sqrt{16-9}=\sqrt7$，焦距是 $2\sqrt7$，正确。

## [choice] 难度3
在极坐标系中，射线 $\theta=\dfrac{\pi}{6}$（$\rho\ge0$）与曲线 $C_1:\ \rho=4\cos\theta$ 交于异于极点的点 $A$，与曲线 $C_2:\ \rho=4\sin\theta$ 交于异于极点的点 $B$，则 $|AB|$ 等于

- ( ) $2\sqrt3+2$
- (x) $2\sqrt3-2$
- ( ) $\sqrt3-1$
- ( ) $2$

### 解析
把 $\theta=\frac{\pi}{6}$ 分别代入两条曲线的方程：$\rho_A=4\cos\frac{\pi}{6}=2\sqrt3$，$\rho_B=4\sin\frac{\pi}{6}=2$。$A$、$B$ 在同一条从极点出发的射线上，所以 $|AB|=|\rho_A-\rho_B|=2\sqrt3-2$。写成 $2\sqrt3+2$ 是把两段长度相加了，那是 $A$、$B$ 分居极点两侧时才对。

## [fill] 难度3
已知点 $P(x,y)$ 在椭圆 $\dfrac{x^2}{64}+\dfrac{y^2}{36}=1$ 上，则 $x+y$ 的最大值是 ____

= 10

### 解析
设 $x=8\cos\varphi$，$y=6\sin\varphi$，则 $x+y=8\cos\varphi+6\sin\varphi$。由 $|A\cos\varphi+B\sin\varphi|\le\sqrt{A^2+B^2}$，$x+y\le\sqrt{64+36}=10$，当 $\cos\varphi=\frac45$，$\sin\varphi=\frac35$，即 $P\left(\frac{32}{5},\frac{18}{5}\right)$ 时取到。直接把 $x$ 的最大值 $8$ 和 $y$ 的最大值 $6$ 相加得 $14$ 是错的，因为它们不能同时取到。

## [open] 难度4
在直角坐标系 $xOy$ 中，以原点为极点、$x$ 轴的正半轴为极轴建立极坐标系。圆 $C$ 的极坐标方程为 $\rho=4\sin\theta$，直线 $l$ 过点 $P(1,2)$ 且倾斜角为 $\dfrac{\pi}{4}$。

（1）求圆 $C$ 的直角坐标方程和直线 $l$ 的参数方程；

（2）设直线 $l$ 与圆 $C$ 交于 $A$、$B$ 两点，求 $|PA|\cdot|PB|$ 和 $|PA|+|PB|$ 的值。

### 解析
（1）$\rho=4\sin\theta$ 两边同乘 $\rho$：$\rho^2=4\rho\sin\theta$，所以圆 $C$ 的直角坐标方程为 $x^2+y^2=4y$，即

$$x^2+(y-2)^2=4.$$

直线 $l$ 过 $P(1,2)$，倾斜角为 $\frac{\pi}{4}$，参数方程为

$$\begin{cases}x=1+\dfrac{\sqrt2}{2}t,\\y=2+\dfrac{\sqrt2}{2}t\end{cases}\quad(t\text{ 为参数}).$$

（2）把直线的参数方程代入圆的方程：

$$\left(1+\frac{\sqrt2}{2}t\right)^2+\left(\frac{\sqrt2}{2}t\right)^2=4\implies1+\sqrt2t+\frac12t^2+\frac12t^2=4\implies t^2+\sqrt2t-3=0.$$

$\Delta=2+12=14>0$。设 $A$、$B$ 对应的参数分别为 $t_1$、$t_2$，则 $t_1+t_2=-\sqrt2$，$t_1t_2=-3$。

由参数 $t$ 的几何意义，

$$|PA|\cdot|PB|=|t_1t_2|=3.$$

因为 $t_1t_2<0$，$t_1$、$t_2$ 异号，点 $P$ 在 $A$、$B$ 之间（事实上 $P$ 到圆心 $(0,2)$ 的距离为 $1<2$，$P$ 在圆内），所以

$$|PA|+|PB|=|t_1|+|t_2|=|t_1-t_2|=\sqrt{(t_1+t_2)^2-4t_1t_2}=\sqrt{2+12}=\sqrt{14}.$$

**易错提醒：** 如果不看符号直接写 $|PA|+|PB|=|t_1+t_2|=\sqrt2$，就错了：$P$ 在线段 $AB$ 上，$|PA|+|PB|$ 就是弦长 $|AB|$，而过圆内一点 $P$ 的弦长至少是 $2\sqrt{4-1}=2\sqrt3$，不可能只有 $\sqrt2$。
