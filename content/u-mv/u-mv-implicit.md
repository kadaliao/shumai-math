---
id: u-mv-implicit
summary: 隐函数定理与反函数定理：Jacobi 行列式非零时，方程（组）局部可解、映射局部可逆，并给出求导公式。
---

# 直觉

方程 $x^2+y^2=1$ 没有把 $y$ 明确写成 $x$ 的函数，但它“隐含”着函数关系。在点 $(0,1)$ 附近，圆弧是函数 $y=\sqrt{1-x^2}$ 的图像；在点 $(1,0)$ 附近，无论把范围取得多小，圆弧都同时有上下两支，而且 $x>1$ 的一侧根本没有点，它不是任何函数 $y=f(x)$ 的图像。

```plot
y = sqrt(1 - x^2)
y = -sqrt(1 - x^2)
x: -1.3, 1.3
y: -1.3, 1.3
点: (0, 1) 这里能解出 y
点: (1, 0) 这里不能
```

区别在哪里？在 $(1,0)$ 处切线是竖直的，也就是 $F(x,y)=x^2+y^2-1$ 关于 $y$ 的偏导数 $F_y=2y$ 等于零。把方程线性化看得更清楚：在 $(x_0,y_0)$ 附近，$F(x,y)\approx F_x\Delta x+F_y\Delta y$，令它等于零解 $\Delta y$，需要 $F_y\ne0$。

**隐函数定理**把这个线性化的直觉变成严格的结论：只要线性化后的方程能解，原来的非线性方程在局部也能解，而且解出的函数和 $F$ 一样光滑。对方程组，“系数 $F_y$ 不为零”换成“系数矩阵可逆”，也就是 **Jacobi 行列式不为零**。反函数定理是同一个思想的另一种表述：导数（Jacobi 矩阵）可逆的映射，局部上是可逆的。

# 讲解

## 一个方程的隐函数定理

> **定理** 设 $F(x,y)$ 在点 $(x_0,y_0)$ 的某邻域内满足：
> 1. $F$、$F_x$、$F_y$ 连续；
> 2. $F(x_0,y_0)=0$；
> 3. $F_y(x_0,y_0)\ne0$。
>
> 则存在 $x_0$ 的邻域 $I$ 和 $y_0$ 的邻域 $J$，使得对每个 $x\in I$，方程 $F(x,y)=0$ 在 $J$ 中有**唯一**解 $y=f(x)$。函数 $f$ 满足 $f(x_0)=y_0$，在 $I$ 上有连续导数，且
> $$f'(x)=-\frac{F_x(x,y)}{F_y(x,y)}\Big|_{y=f(x)}.$$

**证明思路** 不妨设 $F_y(x_0,y_0)>0$。由连续性，在一个小矩形上 $F_y>0$，于是对固定的 $x$，$F(x,\cdot)$ 关于 $y$ 严格递增。$F(x_0,y_0)=0$ 导致 $F(x_0,y_0-b)<0<F(x_0,y_0+b)$；再由 $F$ 关于 $x$ 的连续性，对 $x_0$ 附近的 $x$ 仍有 $F(x,y_0-b)<0<F(x,y_0+b)$。由介值定理和严格单调性，恰有一个 $y$ 使 $F(x,y)=0$。求导公式来自对恒等式 $F(x,f(x))=0$ 用链式法则：$F_x+F_yf'=0$。

要点：

- 定理是**局部**的：只保证在 $(x_0,y_0)$ 附近的一个小矩形内解唯一。
- 条件 3 是**充分条件**，不是必要条件。$F=y^3-x$ 在 $(0,0)$ 处 $F_y=0$，方程仍唯一确定 $y=\sqrt[3]{x}$（只是它在 $0$ 处不可导）。
- 想解出哪个变量，就要求 $F$ 对**那个变量**的偏导数不为零。
- 多个自变量时完全类似：$F(x_1,\dots,x_n,y)=0$，$F_y\ne0$，则 $y=f(x_1,\dots,x_n)$，$\dfrac{\partial y}{\partial x_i}=-\dfrac{F_{x_i}}{F_y}$。

## Jacobi 行列式

对 $n$ 个 $n$ 元函数 $y_i=f_i(x_1,\dots,x_n)$，称

$$\frac{\partial(y_1,\dots,y_n)}{\partial(x_1,\dots,x_n)}=\det\left(\frac{\partial y_i}{\partial x_j}\right)$$

为 **Jacobi 行列式**。它是一元导数在多元情形的对应物：

- **链式法则**：$\dfrac{\partial(u,v)}{\partial(s,t)}=\dfrac{\partial(u,v)}{\partial(x,y)}\cdot\dfrac{\partial(x,y)}{\partial(s,t)}$（矩阵相乘，行列式相乘）。
- **逆映射**：$\dfrac{\partial(u,v)}{\partial(x,y)}\cdot\dfrac{\partial(x,y)}{\partial(u,v)}=1$。
- **几何意义**：它的绝对值是映射在该点附近的面积（体积）伸缩率，这是重积分换元公式的来源。

例如极坐标 $x=r\cos\theta$，$y=r\sin\theta$：

$$\frac{\partial(x,y)}{\partial(r,\theta)}=\begin{vmatrix}\cos\theta&-r\sin\theta\\ \sin\theta&r\cos\theta\end{vmatrix}=r.$$

## 方程组的隐函数定理

> **定理** 设 $F(x,y,u,v)$、$G(x,y,u,v)$ 在点 $P_0(x_0,y_0,u_0,v_0)$ 的某邻域内有连续偏导数，$F(P_0)=G(P_0)=0$，且
> $$J=\frac{\partial(F,G)}{\partial(u,v)}\Big|_{P_0}=\begin{vmatrix}F_u&F_v\\G_u&G_v\end{vmatrix}_{P_0}\ne0.$$
> 则方程组 $F=0$、$G=0$ 在 $P_0$ 附近唯一确定一组有连续偏导数的函数 $u=u(x,y)$、$v=v(x,y)$，满足 $u(x_0,y_0)=u_0$，$v(x_0,y_0)=v_0$。

求偏导数时，不必背公式：把方程组两边对 $x$ 求偏导（$u,v$ 看作 $x,y$ 的函数），得到关于 $u_x,v_x$ 的**线性方程组**

$$\begin{cases}F_x+F_uu_x+F_vv_x=0,\\G_x+G_uu_x+G_vv_x=0,\end{cases}$$

它的系数行列式正是 $J$，由 Cramer 法则解出

$$u_x=-\frac1J\frac{\partial(F,G)}{\partial(x,v)},\qquad v_x=-\frac1J\frac{\partial(F,G)}{\partial(u,x)}.$$

一般地，$m$ 个方程、$n+m$ 个变量，若关于其中 $m$ 个变量的 Jacobi 行列式不为零，就可以局部地把这 $m$ 个变量解成其余 $n$ 个变量的函数。

## 反函数定理

> **定理** 设 $U\subseteq\R^n$ 是开集，$F:U\to\R^n$ 有连续偏导数，$a\in U$，且 Jacobi 行列式 $\det F'(a)\ne0$。则存在 $a$ 的邻域 $U_0$ 和 $F(a)$ 的邻域 $V_0$，使得 $F:U_0\to V_0$ 是一一对应，逆映射 $F^{-1}:V_0\to U_0$ 也有连续偏导数，并且
> $$(F^{-1})'(y)=\bigl[F'(x)\bigr]^{-1},\qquad y=F(x).$$

它可以由隐函数定理推出（对方程组 $F(x)-y=0$ 解 $x$），反过来隐函数定理也可以由它推出，两者等价。

两点重要的提醒：

- **局部可逆不等于整体可逆。** 一元时，区间上 $f'\ne0$ 蕴含 $f$ 严格单调，从而整体一一；$n\ge2$ 时不再如此。$F(x,y)=(e^x\cos y,e^x\sin y)$ 的 Jacobi 行列式 $e^{2x}$ 处处不为零，但 $F(x,y+2\pi)=F(x,y)$，不是单射。
- **逆映射的偏导数不是原来偏导数的倒数。** 互逆的是整个 Jacobi **矩阵**。对极坐标，$\dfrac{\partial x}{\partial r}=\cos\theta$，而 $\dfrac{\partial r}{\partial x}=\dfrac xr=\cos\theta$，并不是 $\dfrac1{\cos\theta}$。

# 例题

## 例 1：验证条件并求导数

证明方程 $\sin y+e^x-xy-1=0$ 在点 $(0,0)$ 附近唯一确定一个连续可导的函数 $y=y(x)$，并求 $y'(0)$。

### 解

令 $F(x,y)=\sin y+e^x-xy-1$。

**验证三个条件。**

1. $F$、$F_x=e^x-y$、$F_y=\cos y-x$ 在全平面连续；
2. $F(0,0)=0+1-0-1=0$；
3. $F_y(0,0)=\cos0-0=1\ne0$。

由隐函数定理，在 $(0,0)$ 附近方程唯一确定连续可导的 $y=y(x)$，$y(0)=0$。

**求导。** $y'(x)=-\dfrac{F_x}{F_y}=-\dfrac{e^x-y}{\cos y-x}$，代入 $(0,0)$：$y'(0)=-\dfrac{1}{1}=-1$。

（由于 $F_x(0,0)=1\ne0$，这个方程在 $(0,0)$ 附近也能唯一地解出 $x=x(y)$。）

## 例 2：方程组确定的隐函数

设 $u=u(x,y)$、$v=v(x,y)$ 由方程组 $\begin{cases}xu-yv=0,\\yu+xv=1\end{cases}$ 确定，求 $\dfrac{\partial u}{\partial x}$ 与 $\dfrac{\partial v}{\partial x}$。

### 解

**检查可解性。** 令 $F=xu-yv$，$G=yu+xv-1$。

$$J=\frac{\partial(F,G)}{\partial(u,v)}=\begin{vmatrix}x&-y\\y&x\end{vmatrix}=x^2+y^2.$$

在 $(x,y)\ne(0,0)$ 处 $J\ne0$，可以确定 $u,v$ 为 $x,y$ 的函数。

**两边对 $x$ 求偏导。**

$$\begin{cases}u+xu_x-yv_x=0,\\yu_x+v+xv_x=0,\end{cases}\qquad\text{即}\qquad\begin{cases}xu_x-yv_x=-u,\\yu_x+xv_x=-v.\end{cases}$$

**用 Cramer 法则解。**

$$u_x=\frac{\begin{vmatrix}-u&-y\\-v&x\end{vmatrix}}{x^2+y^2}=-\frac{xu+yv}{x^2+y^2},\qquad v_x=\frac{\begin{vmatrix}x&-u\\y&-v\end{vmatrix}}{x^2+y^2}=\frac{yu-xv}{x^2+y^2}.$$

（这个方程组关于 $u,v$ 是线性的，可以直接解出 $u=\dfrac{y}{x^2+y^2}$，$v=\dfrac{x}{x^2+y^2}$ 来验证：$u_x=-\dfrac{2xy}{(x^2+y^2)^2}$，与上式代入后一致。）

## 例 3：局部可逆但整体不可逆

设 $F(x,y)=(e^x\cos y,\ e^x\sin y)$。证明 $F$ 在 $\R^2$ 的每一点附近都有连续可微的逆映射，但 $F$ 在 $\R^2$ 上不是单射。

### 解

**Jacobi 行列式。**

$$\det F'(x,y)=\begin{vmatrix}e^x\cos y&-e^x\sin y\\e^x\sin y&e^x\cos y\end{vmatrix}=e^{2x}(\cos^2y+\sin^2y)=e^{2x}>0.$$

$F$ 的各分量有连续偏导数，Jacobi 行列式处处不为零，由反函数定理，每一点都有一个邻域，$F$ 在其上是一一的，且逆映射连续可微。

**不是单射。** $F(x,y+2\pi)=F(x,y)$，例如 $F(0,0)=F(0,2\pi)=(1,0)$。

这两件事并不矛盾：反函数定理给出的邻域可能很小（这里若取以该点为心的开圆盘，半径一旦超过 $\pi$，$F$ 在其上就不再是一一的）。用极坐标的语言，$F$ 把点 $(x,y)$ 映到极径为 $e^x$、极角为 $y$ 的点，极角相差 $2\pi$ 的点重合。

# 易错点

- 把隐函数定理的条件当成必要条件，认为 $F_y=0$ 的地方一定没有隐函数。
- 把局部结论当成整体结论，例如由“Jacobi 行列式处处非零”推出“映射是单射”。
- 求隐函数的二阶导数时忘记 $y$（或 $z$）是自变量的函数。例如由 $z_x=\dfrac{x}{2-z}$ 求 $z_{xx}$，分母中的 $z$ 也要对 $x$ 求导。
- 认为 $\dfrac{\partial r}{\partial x}=1\Big/\dfrac{\partial x}{\partial r}$。多元情形中互为逆的是 Jacobi 矩阵，不是单个偏导数。
- 用公式 $y'=-\dfrac{F_x}{F_y}$ 时漏掉负号，或者把分子分母写反。

# 题库

## [fill] 难度1
极坐标变换 $x=r\cos\theta$，$y=r\sin\theta$ 的 Jacobi 行列式 $\dfrac{\partial(x,y)}{\partial(r,\theta)}$ 在 $r=2$、$\theta=\dfrac\pi3$ 处的值为 ____

= 2

### 解析
$\dfrac{\partial(x,y)}{\partial(r,\theta)}=\begin{vmatrix}\cos\theta&-r\sin\theta\\ \sin\theta&r\cos\theta\end{vmatrix}=r\cos^2\theta+r\sin^2\theta=r$，与 $\theta$ 无关，所以在 $r=2$ 处等于 $2$。

## [fill] 难度2
设 $z=z(x,y)$ 由方程 $x^2+2y^2+3z^2=6$ 在点 $(1,1,1)$ 附近确定，则 $\dfrac{\partial z}{\partial x}\Big|_{(1,1)}=$ ____

= -1/3

### 解析
令 $F=x^2+2y^2+3z^2-6$，$F_x=2x$，$F_z=6z$。在 $(1,1,1)$ 处 $F_z=6\ne0$，隐函数存在，$z_x=-\dfrac{F_x}{F_z}=-\dfrac{2}{6}=-\dfrac13$。

## [choice] 难度3
方程 $x^2+y^2=1$ 在下列哪一点的任何邻域内，都**不能**确定唯一的函数 $y=y(x)$？

- (x) $(1,0)$
- ( ) $(0,1)$
- ( ) $(0,-1)$
- ( ) $\left(\dfrac35,\dfrac45\right)$

### 解析
$F=x^2+y^2-1$，$F_y=2y$。在 $(0,1)$、$(0,-1)$、$\left(\frac35,\frac45\right)$ 处 $F_y\ne0$，由隐函数定理可以局部解出 $y=\pm\sqrt{1-x^2}$ 的相应一支。在 $(1,0)$ 处 $F_y=0$，定理的条件不满足；直接看图：这一点附近 $x>1$ 时方程无解，$x<1$ 时有上下两个解，确实不能确定唯一的 $y(x)$。（不过在这一点 $F_x=2\ne0$，可以解出 $x=\sqrt{1-y^2}$。）

## [tf] 难度3
若 $F$ 有连续偏导数，$F(x_0,y_0)=0$ 且 $F_y(x_0,y_0)=0$，则方程 $F(x,y)=0$ 在 $(x_0,y_0)$ 附近一定不能确定唯一的函数 $y=f(x)$。

= 错

### 解析
$F_y\ne0$ 是充分条件，不是必要条件。反例：$F(x,y)=y^3-x$，在 $(0,0)$ 处 $F_y=3y^2=0$，但方程 $y^3=x$ 对每个 $x$ 恰有一个实数解 $y=\sqrt[3]x$。此时隐函数存在唯一、连续，只是在 $x=0$ 处不可导；定理的条件不满足时，结论可能成立也可能不成立。

## [multi] 难度3
设映射 $F(x,y)=(e^x\cos y,\ e^x\sin y)$，$(x,y)\in\R^2$。下列说法正确的有

- (x) $F$ 的 Jacobi 行列式在 $\R^2$ 上处处不为零
- (x) 在 $\R^2$ 的每一点附近，$F$ 都有连续可微的局部逆映射
- (x) $F$ 的像集是 $\R^2$ 去掉原点
- ( ) $F$ 是从 $\R^2$ 到它的像集的一一对应

### 解析
Jacobi 行列式为 $e^{2x}>0$，由反函数定理处处局部可逆。像点的极径是 $e^x$（取遍一切正数），极角是 $y$（取遍一切实数），所以像集是除原点外的整个平面。但 $F(x,y+2\pi)=F(x,y)$，不是单射。这说明高维时“导数处处可逆”只能保证局部一一。

## [fill] 难度3
设 $u=x^2-y^2$，$v=2xy$。在点 $(x,y)=(1,1)$ 处，逆映射的 Jacobi 行列式 $\dfrac{\partial(x,y)}{\partial(u,v)}=$ ____

= 1/8

### 解析
$\dfrac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}2x&-2y\\2y&2x\end{vmatrix}=4(x^2+y^2)$，在 $(1,1)$ 处等于 $8\ne0$，局部逆映射存在。互逆映射的 Jacobi 行列式互为倒数，所以 $\dfrac{\partial(x,y)}{\partial(u,v)}=\dfrac18$。不需要把 $x,y$ 用 $u,v$ 解出来。

## [choice] 难度4
设 $x=r\cos\theta$，$y=r\sin\theta$（$r>0$）。把 $r,\theta$ 看作 $x,y$ 的函数，则 $\dfrac{\partial r}{\partial x}$ 等于

- (x) $\cos\theta$
- ( ) $\dfrac1{\cos\theta}$
- ( ) $-r\sin\theta$
- ( ) $\dfrac{\cos\theta}{r}$

### 解析
$r=\sqrt{x^2+y^2}$，$\dfrac{\partial r}{\partial x}=\dfrac{x}{\sqrt{x^2+y^2}}=\dfrac xr=\cos\theta$。选 $\dfrac1{\cos\theta}$ 是套用一元的“反函数的导数等于导数的倒数”：$\dfrac{\partial x}{\partial r}=\cos\theta$ 是固定 $\theta$ 求的，$\dfrac{\partial r}{\partial x}$ 是固定 $y$ 求的，二者被固定的变量不同，不是倒数关系。正确的关系是矩阵 $\dfrac{\partial(r,\theta)}{\partial(x,y)}$ 与 $\dfrac{\partial(x,y)}{\partial(r,\theta)}$ 互逆。

## [open] 难度4
设 $z=z(x,y)$ 由方程 $x^2+y^2+z^2=4z$ 确定（$z\ne2$）。求 $\dfrac{\partial z}{\partial x}$ 与 $\dfrac{\partial^2z}{\partial x^2}$。

### 解析
令 $F=x^2+y^2+z^2-4z$，$F_z=2z-4\ne0$（因为 $z\ne2$），隐函数存在且可导。

**一阶偏导。** 方程两边对 $x$ 求偏导，$z$ 是 $x,y$ 的函数：

$$2x+2z\,z_x=4z_x\ \Longrightarrow\ z_x=\frac{x}{2-z}.$$

**二阶偏导。** 对 $z_x=\dfrac{x}{2-z}$ 再对 $x$ 求偏导，分母中的 $z$ 依赖于 $x$：

$$z_{xx}=\frac{1\cdot(2-z)-x\cdot(-z_x)}{(2-z)^2}=\frac{(2-z)+x\,z_x}{(2-z)^2}.$$

代入 $z_x=\dfrac x{2-z}$：

$$z_{xx}=\frac{(2-z)+\dfrac{x^2}{2-z}}{(2-z)^2}=\frac{(2-z)^2+x^2}{(2-z)^3}.$$

## [open] 难度5
证明隐函数定理中的存在唯一性：设 $F$、$F_y$ 在 $(x_0,y_0)$ 的某邻域内连续，$F(x_0,y_0)=0$，$F_y(x_0,y_0)>0$。则存在 $\delta>0$ 和 $b>0$，使得对每个 $x\in(x_0-\delta,x_0+\delta)$，方程 $F(x,y)=0$ 在区间 $(y_0-b,y_0+b)$ 内恰有一个解 $y=f(x)$；并且 $f$ 在 $x_0$ 处连续。

### 解析
**第一步：取一个 $F_y>0$ 的矩形。** 由 $F_y$ 连续和 $F_y(x_0,y_0)>0$，存在 $a>0$、$b>0$，使得在闭矩形 $R=[x_0-a,x_0+a]\times[y_0-b,y_0+b]$ 上 $F_y>0$（且 $R$ 含于所给邻域）。于是对每个固定的 $x\in[x_0-a,x_0+a]$，一元函数 $y\mapsto F(x,y)$ 在 $[y_0-b,y_0+b]$ 上严格递增。

**第二步：在 $x=x_0$ 这条竖线上。** $F(x_0,y_0)=0$ 且 $F(x_0,\cdot)$ 严格递增，所以

$$F(x_0,y_0-b)<0<F(x_0,y_0+b).$$

**第三步：把符号保持到附近的竖线上。** $F$ 连续，故一元函数 $x\mapsto F(x,y_0-b)$ 与 $x\mapsto F(x,y_0+b)$ 连续。由保号性，存在 $\delta\in(0,a]$，当 $|x-x_0|<\delta$ 时

$$F(x,y_0-b)<0<F(x,y_0+b).$$

**第四步：存在唯一。** 固定这样的 $x$。$F(x,\cdot)$ 在 $[y_0-b,y_0+b]$ 上连续，两端异号，由零点定理存在 $y\in(y_0-b,y_0+b)$ 使 $F(x,y)=0$；又因严格递增，零点唯一。记它为 $f(x)$。显然 $f(x_0)=y_0$。

**第五步：$f$ 在 $x_0$ 连续。** 任给 $\varepsilon\in(0,b)$。把第二、三步中的 $b$ 换成 $\varepsilon$ 重做一遍：$F(x_0,y_0-\varepsilon)<0<F(x_0,y_0+\varepsilon)$，于是存在 $\delta'\in(0,\delta]$，当 $|x-x_0|<\delta'$ 时 $F(x,y_0-\varepsilon)<0<F(x,y_0+\varepsilon)$，方程在 $(y_0-\varepsilon,y_0+\varepsilon)$ 内有解。这个解也在 $(y_0-b,y_0+b)$ 内，由唯一性它就是 $f(x)$。所以 $|f(x)-y_0|<\varepsilon$，即 $f$ 在 $x_0$ 连续。

（对 $(x_0-\delta,x_0+\delta)$ 内任一点 $x_1$，点 $(x_1,f(x_1))$ 同样满足定理的条件，重复上面的论证即知 $f$ 在 $x_1$ 也连续。）
