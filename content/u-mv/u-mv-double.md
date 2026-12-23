---
id: u-mv-double
summary: 二重与三重积分的定义和可积条件，化为累次积分的 Fubini 定理，以及极坐标、柱坐标、球坐标换元。
---

# 直觉

定积分 $\int_a^bf(x)\,\dd x$ 是曲线下的面积；二重积分 $\iint_Df(x,y)\,\dd x\dd y$ 是曲面 $z=f(x,y)$ 下方、区域 $D$ 上方的**曲顶柱体的体积**。定义的方式一模一样：把 $D$ 切成小块，每块上用“高 $\times$ 底面积”近似，求和再取极限。

真正的问题是怎么算。答案是**切片**：像切面包一样，用垂直于 $x$ 轴的平面把立体切成薄片。位于 $x$ 处的薄片的截面面积是一个一元积分 $A(x)=\int f(x,y)\,\dd y$，再把截面面积对 $x$ 积分就得到体积。这样二重积分化成了两次定积分，这就是 Fubini 定理。

切片时最要紧的是弄清每一片的范围。下图是由 $y=x$ 与 $y=x^2$ 围成的区域：固定 $x\in[0,1]$，竖直线段从抛物线 $y=x^2$ 到直线 $y=x$；如果改成水平切，固定 $y\in[0,1]$，水平线段从 $x=y$ 到 $x=\sqrt y$。同一个区域，两种切法，积分限完全不同。

```plot
y = x
y = x^2
x: -0.1, 1.2
y: -0.1, 1.2
点: (1, 1) (1, 1)
```

另一个工具是**换元**。圆形区域在直角坐标下积分限带根号，换成极坐标就成了矩形 $0\le r\le R$、$0\le\theta\le2\pi$。代价是面积微元要乘上伸缩因子：极坐标网格中的小块近似是边长为 $\dd r$ 和 $r\,\dd\theta$ 的矩形，所以 $\dd x\dd y=r\,\dd r\dd\theta$。一般换元的伸缩因子就是 Jacobi 行列式的绝对值。

# 讲解

## 二重积分的定义与可积性

平面有界集 $D$ 称为**可求面积**的，如果它的边界的面积为零（能被总面积任意小的有限个矩形盖住）。由有限条光滑曲线围成的有界闭区域都可求面积。

设 $f$ 在可求面积的有界闭区域 $D$ 上有定义。把 $D$ 分割成小块 $\sigma_1,\dots,\sigma_n$，面积为 $\Delta\sigma_i$，任取 $(\xi_i,\eta_i)\in\sigma_i$。若当各小块直径的最大值 $\lambda\to0$ 时，Riemann 和

$$\sum_{i=1}^nf(\xi_i,\eta_i)\Delta\sigma_i$$

有与分割和取点无关的极限 $I$，称 $f$ 在 $D$ 上**可积**，$I=\iint_Df\,\dd\sigma=\iint_Df(x,y)\,\dd x\dd y$。

- 可积函数必有界。
- $D$ 上的连续函数可积；更一般地，有界且间断点集面积为零的函数可积。
- 性质与定积分平行：线性、对区域的可加性、保序性、$\left|\iint f\right|\le\iint|f|$。
- **中值定理**：$f$ 在有界闭区域 $D$ 上连续，则存在 $(\xi,\eta)\in D$ 使 $\iint_Df\,\dd\sigma=f(\xi,\eta)\cdot S_D$（$S_D$ 为 $D$ 的面积）。

## 化为累次积分

> **定理（Fubini）** 设 $f$ 在矩形 $R=[a,b]\times[c,d]$ 上可积，且对每个 $x\in[a,b]$，积分 $F(x)=\int_c^df(x,y)\,\dd y$ 存在。则 $F$ 在 $[a,b]$ 上可积，且
> $$\iint_Rf\,\dd x\dd y=\int_a^b\dd x\int_c^df(x,y)\,\dd y.$$

**证明思路** 用分点把 $R$ 分成小矩形，$m_{ij}$、$M_{ij}$ 为 $f$ 在其上的下、上确界。对 $\xi_i\in[x_{i-1},x_i]$，把 $m_{ij}\le f(\xi_i,y)\le M_{ij}$ 对 $y$ 在 $[y_{j-1},y_j]$ 上积分再对 $j$ 求和，得 $\sum_jm_{ij}\Delta y_j\le F(\xi_i)\le\sum_jM_{ij}\Delta y_j$。乘以 $\Delta x_i$ 再对 $i$ 求和：$F$ 的 Riemann 和被夹在 $f$ 的 Darboux 下和与上和之间，两者都趋于二重积分。

特别地，$f$ 连续时两种次序的累次积分都等于二重积分，可以**交换积分次序**。

**一般区域。** 设 $f$ 在 $D$ 上连续，下面的边界函数 $\varphi_1,\varphi_2,\psi_1,\psi_2$ 也都连续。

- **$x$ 型区域** $D=\{a\le x\le b,\ \varphi_1(x)\le y\le\varphi_2(x)\}$：$\displaystyle\iint_Df=\int_a^b\dd x\int_{\varphi_1(x)}^{\varphi_2(x)}f(x,y)\,\dd y$。
- **$y$ 型区域** $D=\{c\le y\le d,\ \psi_1(y)\le x\le\psi_2(y)\}$：$\displaystyle\iint_Df=\int_c^d\dd y\int_{\psi_1(y)}^{\psi_2(y)}f(x,y)\,\dd x$。

外层积分限必须是常数，内层积分限只能依赖外层变量。交换次序时不能只交换积分号，要先由积分限还原出区域 $D$，再按另一种方式重新描述它。

**定理的条件不能丢。** 设 $f(x,y)=\dfrac{x^2-y^2}{(x^2+y^2)^2}$，在 $(0,1]\times(0,1]$ 上考虑。由 $\dfrac{\partial}{\partial y}\dfrac{y}{x^2+y^2}=\dfrac{x^2-y^2}{(x^2+y^2)^2}$，

$$\int_0^1\dd x\int_0^1f\,\dd y=\int_0^1\frac{\dd x}{1+x^2}=\frac\pi4,\qquad\int_0^1\dd y\int_0^1f\,\dd x=-\frac\pi4.$$

两个累次积分都存在却不相等。原因是 $f$ 在原点附近无界，不是可积函数，Fubini 定理不适用。

## 换元公式

> **定理** 设变换 $T:x=x(u,v),\ y=y(u,v)$ 把 $uv$ 平面上的有界闭区域 $D'$ 一一地映成 $D$，$x(u,v)$、$y(u,v)$ 有连续偏导数，且 $J=\dfrac{\partial(x,y)}{\partial(u,v)}\ne0$。若 $f$ 在 $D$ 上连续，则
> $$\iint_Df(x,y)\,\dd x\dd y=\iint_{D'}f\bigl(x(u,v),y(u,v)\bigr)\,|J|\,\dd u\dd v.$$

$|J|$ 是面积的局部伸缩率。“一一”与“$J\ne0$”允许在面积为零的集合上不成立，所以极坐标可以放心使用。

**极坐标** $x=r\cos\theta$，$y=r\sin\theta$，$J=r$：

$$\iint_Df(x,y)\,\dd x\dd y=\iint_{D'}f(r\cos\theta,r\sin\theta)\,r\,\dd r\dd\theta.$$

适用于圆、圆环、扇形区域，或被积函数含 $x^2+y^2$ 的情形。

**选取换元的原则**：让区域变简单（边界曲线变成坐标线），或让被积函数变简单。若只知道 $u,v$ 用 $x,y$ 表示，可以先算 $\dfrac{\partial(u,v)}{\partial(x,y)}$，再取倒数。

## 三重积分

定义与性质完全类似。化为累次积分有两种方式：

- **投影法（先一后二）**：$\Omega=\{(x,y)\in D,\ z_1(x,y)\le z\le z_2(x,y)\}$，$\displaystyle\iiint_\Omega f\,\dd V=\iint_D\dd x\dd y\int_{z_1(x,y)}^{z_2(x,y)}f\,\dd z$。
- **截面法（先二后一）**：$\Omega$ 夹在 $z=c$ 与 $z=d$ 之间，$D_z$ 是高度 $z$ 处的截面，$\displaystyle\iiint_\Omega f\,\dd V=\int_c^d\dd z\iint_{D_z}f\,\dd x\dd y$。被积函数只依赖 $z$ 而截面面积易求时特别方便。

**柱坐标** $x=r\cos\theta$，$y=r\sin\theta$，$z=z$：$\dd V=r\,\dd r\dd\theta\dd z$。

**球坐标** $x=\rho\sin\varphi\cos\theta$，$y=\rho\sin\varphi\sin\theta$，$z=\rho\cos\varphi$，其中 $\rho\ge0$ 是到原点的距离，$\varphi\in[0,\pi]$ 是与 $z$ 轴正向的夹角，$\theta\in[0,2\pi]$ 是经度角：

$$\frac{\partial(x,y,z)}{\partial(\rho,\varphi,\theta)}=\rho^2\sin\varphi,\qquad\dd V=\rho^2\sin\varphi\,\dd\rho\,\dd\varphi\,\dd\theta.$$

## 对称性

若 $D$ 关于 $y$ 轴对称，$f(-x,y)=-f(x,y)$，则 $\iint_Df=0$；若 $f(-x,y)=f(x,y)$，则积分等于右半部分上积分的 $2$ 倍。若 $D$ 关于直线 $y=x$ 对称，则 $\iint_Df(x,y)=\iint_Df(y,x)$（轮换对称性）。使用时区域的对称性与被积函数的奇偶性缺一不可。

# 例题

## 例 1：交换积分次序

计算 $I=\displaystyle\int_0^1\dd y\int_y^1e^{x^2}\,\dd x$。

### 解

$e^{x^2}$ 的原函数不是初等函数，内层积分算不出来，考虑交换次序。

**还原区域。** 由积分限，$D=\{0\le y\le1,\ y\le x\le1\}$，这是以 $(0,0)$、$(1,0)$、$(1,1)$ 为顶点的三角形。

**按 $x$ 型重新描述。** $D=\{0\le x\le1,\ 0\le y\le x\}$。

**计算。** $e^{x^2}$ 在 $D$ 上连续，可以交换次序：

$$I=\int_0^1\dd x\int_0^xe^{x^2}\,\dd y=\int_0^1xe^{x^2}\,\dd x=\frac12e^{x^2}\Big|_0^1=\frac{e-1}2.$$

内层对 $y$ 积分时 $e^{x^2}$ 是常数，产生的因子 $x$ 恰好使外层可以凑微分。

## 例 2：极坐标与概率积分

证明 $\displaystyle\int_0^{+\infty}e^{-x^2}\,\dd x=\frac{\sqrt\pi}2$。

### 解

记 $I(R)=\int_0^Re^{-x^2}\,\dd x$。把它的平方写成正方形 $Q_R=[0,R]^2$ 上的二重积分：

$$I(R)^2=\int_0^Re^{-x^2}\,\dd x\cdot\int_0^Re^{-y^2}\,\dd y=\iint_{Q_R}e^{-(x^2+y^2)}\,\dd x\dd y.$$

**在四分之一圆上用极坐标。** 记 $S_a$ 为第一象限中半径为 $a$ 的四分之一圆盘，

$$\iint_{S_a}e^{-(x^2+y^2)}\,\dd x\dd y=\int_0^{\pi/2}\dd\theta\int_0^ae^{-r^2}r\,\dd r=\frac\pi2\cdot\frac{1-e^{-a^2}}2=\frac\pi4\left(1-e^{-a^2}\right).$$

Jacobi 因子 $r$ 正好使 $e^{-r^2}r$ 可以积出来。

**夹逼。** $S_R\subseteq Q_R\subseteq S_{\sqrt2R}$，被积函数为正，所以

$$\frac\pi4\left(1-e^{-R^2}\right)\le I(R)^2\le\frac\pi4\left(1-e^{-2R^2}\right).$$

令 $R\to+\infty$，两端都趋于 $\dfrac\pi4$，故 $\lim\limits_{R\to+\infty}I(R)=\dfrac{\sqrt\pi}2$。

由偶函数性质，$\displaystyle\int_{-\infty}^{+\infty}e^{-x^2}\,\dd x=\sqrt\pi$。

## 例 3：三重积分的两种算法

设 $\Omega$ 是由圆锥面 $z=\sqrt{x^2+y^2}$ 与平面 $z=1$ 围成的区域，计算 $\displaystyle\iiint_\Omega z\,\dd V$。

### 解

**方法一：柱坐标（投影法）。** $\Omega$ 在 $xy$ 平面上的投影是单位圆盘，固定 $(r,\theta)$ 时 $z$ 从锥面 $z=r$ 到平面 $z=1$：

$$\iiint_\Omega z\,\dd V=\int_0^{2\pi}\dd\theta\int_0^1r\,\dd r\int_r^1z\,\dd z=2\pi\int_0^1r\cdot\frac{1-r^2}2\,\dd r=\pi\left(\frac12-\frac14\right)=\frac\pi4.$$

**方法二：截面法。** 高度 $z\in[0,1]$ 处的截面 $D_z$ 是半径为 $z$ 的圆盘，面积 $\pi z^2$。被积函数只依赖 $z$：

$$\iiint_\Omega z\,\dd V=\int_0^1z\cdot\pi z^2\,\dd z=\frac\pi4.$$

两种方法结果一致，这里截面法更快。

# 易错点

- 极坐标换元漏掉因子 $r$，球坐标漏掉 $\rho^2\sin\varphi$。
- 交换积分次序时只把两个积分号对调，没有重新确定积分限；或者写出外层积分限含变量的式子。
- 只看区域对称就断言积分为零，不检查被积函数的奇偶性。
- 换元时混淆 $\dfrac{\partial(x,y)}{\partial(u,v)}$ 与 $\dfrac{\partial(u,v)}{\partial(x,y)}$，或者忘记取绝对值。
- 认为两个累次积分存在就一定相等、二重积分就一定存在。

# 题库

## [fill] 难度1
设 $D=[0,1]\times[0,2]$，则 $\displaystyle\iint_Dxy\,\dd x\dd y=$ ____

= 1

### 解析
矩形区域上被积函数可分离变量：$\displaystyle\iint_Dxy\,\dd x\dd y=\int_0^1x\,\dd x\cdot\int_0^2y\,\dd y=\frac12\cdot2=1$。

## [fill] 难度2
设 $D$ 是由直线 $y=x$ 与抛物线 $y=x^2$ 围成的区域，则 $\displaystyle\iint_Dx\,\dd x\dd y=$ ____

= 1/12

### 解析
两曲线交于 $(0,0)$ 和 $(1,1)$，在 $0\le x\le1$ 上 $x^2\le x$。按 $x$ 型区域：

$$\iint_Dx\,\dd x\dd y=\int_0^1\dd x\int_{x^2}^xx\,\dd y=\int_0^1x(x-x^2)\,\dd x=\frac13-\frac14=\frac1{12}.$$

## [choice] 难度2
设 $f$ 连续。交换积分次序：$\displaystyle\int_0^1\dd x\int_{x^2}^xf(x,y)\,\dd y$ 等于

- (x) $\displaystyle\int_0^1\dd y\int_y^{\sqrt y}f(x,y)\,\dd x$
- ( ) $\displaystyle\int_0^1\dd y\int_{\sqrt y}^yf(x,y)\,\dd x$
- ( ) $\displaystyle\int_0^1\dd y\int_{y^2}^yf(x,y)\,\dd x$
- ( ) $\displaystyle\int_{x^2}^x\dd y\int_0^1f(x,y)\,\dd x$

### 解析
区域 $D=\{0\le x\le1,\ x^2\le y\le x\}$，夹在抛物线 $y=x^2$（下）与直线 $y=x$（上）之间。固定 $y\in[0,1]$，水平线与区域的交是 $x$ 从直线上的 $x=y$ 到抛物线上的 $x=\sqrt y$（$0<y<1$ 时 $y<\sqrt y$）。所以是 $\int_0^1\dd y\int_y^{\sqrt y}f\,\dd x$。$\int_0^1\dd y\int_{\sqrt y}^yf\,\dd x$ 的内层上下限颠倒，差一个负号；$\int_0^1\dd y\int_{y^2}^yf\,\dd x$ 对应的是另一个区域 $y^2\le x\le y$；$\int_{x^2}^x\dd y\int_0^1f\,\dd x$ 的外层积分限含变量，没有意义。

## [choice] 难度3
设 $D=\{x^2+y^2\le1\}$，则 $\displaystyle\iint_D\sqrt{x^2+y^2}\,\dd x\dd y$ 等于

- (x) $\dfrac{2\pi}3$
- ( ) $\pi$
- ( ) $\dfrac\pi2$
- ( ) $2\pi$

### 解析
用极坐标，被积函数为 $r$，面积微元为 $r\,\dd r\dd\theta$：

$$\int_0^{2\pi}\dd\theta\int_0^1r\cdot r\,\dd r=2\pi\cdot\frac13=\frac{2\pi}3.$$

若漏掉 Jacobi 因子 $r$，会得到 $2\pi\cdot\dfrac12=\pi$。几何上，这是圆柱体（体积 $\pi$）挖去一个倒置圆锥（体积 $\dfrac\pi3$）后的体积。

## [tf] 难度3
设 $f(x,y)$ 在 $(0,1]\times(0,1]$ 上连续，且两个累次积分 $\displaystyle\int_0^1\dd x\int_0^1f\,\dd y$ 与 $\displaystyle\int_0^1\dd y\int_0^1f\,\dd x$ 都存在，则它们相等。

= 错

### 解析
反例：$f(x,y)=\dfrac{x^2-y^2}{(x^2+y^2)^2}$。对固定的 $x\in(0,1]$，$\displaystyle\int_0^1f\,\dd y=\frac{y}{x^2+y^2}\Big|_{y=0}^{y=1}=\frac1{1+x^2}$，所以先 $y$ 后 $x$ 的累次积分等于 $\dfrac\pi4$。由 $f(y,x)=-f(x,y)$，另一个次序的累次积分等于 $-\dfrac\pi4$。这个 $f$ 在原点附近无界，不满足 Fubini 定理的条件。

## [multi] 难度3
下列关于换元的说法正确的有

- (x) 极坐标下的面积微元是 $r\,\dd r\dd\theta$
- (x) 球坐标（$\varphi$ 为与 $z$ 轴正向的夹角）下的体积微元是 $\rho^2\sin\varphi\,\dd\rho\dd\varphi\dd\theta$
- (x) 作变换 $x=au$，$y=bv$（$a,b>0$）时，$\dd x\dd y=ab\,\dd u\dd v$
- ( ) 柱坐标下的体积微元是 $\dd r\dd\theta\dd z$
- ( ) 若变换的 Jacobi 行列式为负，换元后的积分要添一个负号

### 解析
柱坐标是“极坐标加上 $z$”，体积微元是 $r\,\dd r\dd\theta\dd z$。重积分换元公式中出现的是 Jacobi 行列式的**绝对值**：重积分的积分区域没有方向，面积伸缩率总是正的。（这与一元定积分换元不同，那里上下限的次序记录了方向。）变换 $x=au$、$y=bv$ 的 Jacobi 行列式为 $ab$，由此可得椭圆 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}\le1$ 的面积为 $\pi ab$。

## [choice] 难度4
设 $D$ 是第一象限中由曲线 $xy=1$、$xy=2$ 与直线 $y=x$、$y=4x$ 围成的区域，则 $D$ 的面积为

- (x) $\ln2$
- ( ) $2\ln2$
- ( ) $3$
- ( ) $15$

### 解析
令 $u=xy$，$v=\dfrac yx$，则 $D$ 变成矩形 $1\le u\le2$，$1\le v\le4$。

$$\frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}y&x\\-\dfrac y{x^2}&\dfrac1x\end{vmatrix}=\frac yx+\frac yx=2v,\qquad\text{所以}\quad\frac{\partial(x,y)}{\partial(u,v)}=\frac1{2v}.$$

面积为

$$\iint_D\dd x\dd y=\int_1^2\dd u\int_1^4\frac{\dd v}{2v}=1\cdot\frac12\ln4=\ln2.$$

$3$ 是完全漏掉 Jacobi 因子（矩形的面积）；$15$ 是错用了 $\dfrac{\partial(u,v)}{\partial(x,y)}=2v$ 而没有取倒数。

## [open] 难度4
设 $a>0$。求两个圆柱体 $x^2+y^2\le a^2$ 与 $x^2+z^2\le a^2$ 的公共部分 $\Omega$ 的体积。

### 解析
两个不等式都含 $x$，用垂直于 $x$ 轴的平面去截（截面法，把 $x$ 放在最外层）。

**截面。** 固定 $x\in[-a,a]$。点 $(x,y,z)\in\Omega$ 当且仅当

$$y^2\le a^2-x^2,\qquad z^2\le a^2-x^2,$$

即 $|y|\le\sqrt{a^2-x^2}$ 且 $|z|\le\sqrt{a^2-x^2}$。截面 $D_x$ 是边长为 $2\sqrt{a^2-x^2}$ 的正方形，面积

$$A(x)=4(a^2-x^2).$$

**积分。**

$$V=\int_{-a}^aA(x)\,\dd x=4\int_{-a}^a(a^2-x^2)\,\dd x=4\left(2a^3-\frac{2a^3}3\right)=\frac{16}3a^3.$$

这个立体的边界由圆柱面组成，体积却不含 $\pi$。作为检验：它包含半径为 $a$ 的球（体积 $\dfrac43\pi a^3\approx4.19a^3$），又含于边长 $2a$ 的正方体（体积 $8a^3$），$\dfrac{16}3a^3\approx5.33a^3$ 介于两者之间。

## [open] 难度5
设 $f,g$ 在 $[a,b]$ 上连续。用二重积分证明：

（1）若 $f>0$，则 $\displaystyle\int_a^bf(x)\,\dd x\cdot\int_a^b\frac{\dd x}{f(x)}\ge(b-a)^2$。

（2）（Chebyshev 不等式）若 $f,g$ 都单调递增，则 $\displaystyle\int_a^bf(x)\,\dd x\cdot\int_a^bg(x)\,\dd x\le(b-a)\int_a^bf(x)g(x)\,\dd x$。

### 解析
记 $Q=[a,b]\times[a,b]$。关键是把两个定积分的乘积写成 $Q$ 上的二重积分（被积函数连续，Fubini 定理适用）：

$$\int_a^b\varphi(x)\,\dd x\cdot\int_a^b\psi(y)\,\dd y=\iint_Q\varphi(x)\psi(y)\,\dd x\dd y.$$

**（1）** 记左边为 $I$，则

$$I=\iint_Q\frac{f(x)}{f(y)}\,\dd x\dd y.$$

$Q$ 关于直线 $y=x$ 对称，交换 $x,y$ 的角色得 $I=\displaystyle\iint_Q\frac{f(y)}{f(x)}\,\dd x\dd y$。两式相加：

$$2I=\iint_Q\left(\frac{f(x)}{f(y)}+\frac{f(y)}{f(x)}\right)\dd x\dd y\ge\iint_Q2\,\dd x\dd y=2(b-a)^2,$$

这里用了 $t+\dfrac1t\ge2$（$t>0$）。所以 $I\ge(b-a)^2$。

**（2）** 因为 $f,g$ 都递增，对任意 $x,y\in[a,b]$，$f(x)-f(y)$ 与 $g(x)-g(y)$ 同号（或为零），故

$$\bigl(f(x)-f(y)\bigr)\bigl(g(x)-g(y)\bigr)\ge0.$$

在 $Q$ 上积分。展开被积函数为 $f(x)g(x)-f(x)g(y)-f(y)g(x)+f(y)g(y)$，逐项计算：

$$\iint_Qf(x)g(x)\,\dd x\dd y=(b-a)\int_a^bfg,\qquad\iint_Qf(x)g(y)\,\dd x\dd y=\int_a^bf\cdot\int_a^bg,$$

另两项由对称性分别与这两项相等。于是

$$0\le2(b-a)\int_a^bfg-2\int_a^bf\cdot\int_a^bg,$$

移项即得结论。（若 $f$ 递增而 $g$ 递减，同样的论证给出反向的不等式。）
