---
id: u-mv-chain
summary: 多元复合函数的链式法则，方向导数与梯度的关系及几何意义，曲面的切平面与法线。
---

# 直觉

站在山坡上，地面的高度是位置的函数 $h(x,y)$。往不同的方向迈一步，上升或下降的快慢各不相同：这就是**方向导数**。所有方向里，有一个方向上升得最快，沿这个方向画一个箭头，长度取为最大的上升率，这个箭头就是**梯度**。知道了梯度，任何方向的变化率都可以由它投影得到。

在等高线地图上，梯度有一个漂亮的几何性质：它总是垂直于等高线。因为沿等高线走高度不变，变化率为零；而变化率是梯度在行进方向上的投影，投影为零就意味着垂直。下图是 $f(x,y)=x^2+y^2$ 的三条等值线（同心圆），在点 $P(1.2,1.6)$ 处，梯度沿半径方向向外，与等值线的切线垂直。

```geo
点: O(0,0) P(1.2,1.6) q(2.1,2.8) s(2.8,0.4) t(-0.4,2.8)
圆: O 1
圆: O 2
圆: O 3
箭头: P-q
虚线: s-t
文字: (2.7,3.0) 梯度
文字: (3.3,0.3) 切线
```

把同样的道理用到三维：曲面 $F(x,y,z)=0$ 是 $F$ 的一个等值面，$\nabla F$ 垂直于它，这就立刻给出了切平面的法向量。

至于链式法则，它回答的是“变量之间层层依赖时，变化如何传递”：最终的变化率等于沿每一条依赖路径传递的变化率之和。

# 讲解

## 链式法则

> **定理** 设 $u=u(x,y)$、$v=v(x,y)$ 在点 $(x,y)$ 处存在偏导数，$z=f(u,v)$ 在对应点 $(u,v)$ 处**可微**。则复合函数 $z=f(u(x,y),v(x,y))$ 在 $(x,y)$ 处存在偏导数，且
> $$\frac{\partial z}{\partial x}=\frac{\partial f}{\partial u}\frac{\partial u}{\partial x}+\frac{\partial f}{\partial v}\frac{\partial v}{\partial x},\qquad\frac{\partial z}{\partial y}=\frac{\partial f}{\partial u}\frac{\partial u}{\partial y}+\frac{\partial f}{\partial v}\frac{\partial v}{\partial y}.$$

记忆方法是画“依赖树”：$z$ 依赖 $u,v$，$u,v$ 各自依赖 $x,y$。求 $\dfrac{\partial z}{\partial x}$ 时，把从 $z$ 到 $x$ 的每条路径上的偏导数相乘，再把各条路径的结果相加。

- 特例（全导数）：$z=f(x(t),y(t))$ 时 $\dfrac{\dd z}{\dd t}=f_x\,x'(t)+f_y\,y'(t)$。
- 矩阵形式：对可微映射 $G:\R^n\to\R^m$、$F:\R^m\to\R^k$，$(F\circ G)'(a)=F'(G(a))\,G'(a)$，即 Jacobi 矩阵相乘。
- **全微分形式不变性**：无论 $u,v$ 是自变量还是中间变量，都有 $\dd z=f_u\,\dd u+f_v\,\dd v$。
- 外层函数 $f$ 的**可微性不能减弱为可偏导**（见题库中的反例）。

求**高阶偏导**时要记住：$f_u$、$f_v$ 仍然是以 $u,v$ 为中间变量的复合函数，对它们求导要再用一次链式法则。对抽象函数常用 $f_1,f_2,f_{12}$ 等记号表示对第 1、第 2 个位置变量的偏导数。

## 方向导数

设 $l$ 是单位向量。$f$ 在点 $a$ 沿方向 $l$ 的**方向导数**是

$$\frac{\partial f}{\partial l}(a)=\lim_{t\to0^+}\frac{f(a+tl)-f(a)}{t}.$$

它是 $f$ 沿射线 $a+tl$（$t\ge0$）的单侧变化率。

> **定理** 若 $f$ 在点 $a$ 可微，则 $f$ 在 $a$ 沿任何方向的方向导数都存在，且
> $$\frac{\partial f}{\partial l}(a)=\nabla f(a)\cdot l.$$
> 二元情形 $l=(\cos\alpha,\sin\alpha)$ 时即 $f_x\cos\alpha+f_y\sin\alpha$。

不可微时这个公式可能失效，而且：

- 各方向的方向导数都存在，不能推出可微，甚至不能推出连续（如 $\dfrac{x^2y}{x^4+y^2}$ 在原点）；
- 方向导数存在不等于偏导数存在：$\sqrt{x^2+y^2}$ 在原点沿任何方向的方向导数都是 $1$，但 $f_x(0,0)$ 不存在（偏导数是双侧极限）。

## 梯度

$$\nabla f=\operatorname{grad}f=\left(\frac{\partial f}{\partial x_1},\dots,\frac{\partial f}{\partial x_n}\right).$$

设 $f$ 在 $a$ 可微，$\nabla f(a)\ne0$，$\theta$ 是 $l$ 与 $\nabla f(a)$ 的夹角，则 $\dfrac{\partial f}{\partial l}=|\nabla f(a)|\cos\theta$。于是：

- 沿梯度方向（$\theta=0$），方向导数最大，等于 $|\nabla f(a)|$：**梯度指向函数增长最快的方向，模是最大增长率**；
- 沿负梯度方向，函数下降最快，方向导数为 $-|\nabla f(a)|$；
- 沿与梯度垂直的方向，方向导数为 $0$。

**梯度与等值集垂直**：设曲线 $r(t)$ 落在等值面 $f=c$ 上，对 $f(r(t))=c$ 求导得 $\nabla f\cdot r'(t)=0$。

## 切平面与法线

**隐式曲面** $F(x,y,z)=0$。设 $P_0(x_0,y_0,z_0)$ 在曲面上，$F$ 在 $P_0$ 附近有连续偏导数，$\nabla F(P_0)\ne0$。曲面上过 $P_0$ 的任何光滑曲线的切向量都与 $\nabla F(P_0)$ 垂直，这些切向量张成的平面就是**切平面**：

$$F_x(P_0)(x-x_0)+F_y(P_0)(y-y_0)+F_z(P_0)(z-z_0)=0,$$

**法线**为 $\dfrac{x-x_0}{F_x(P_0)}=\dfrac{y-y_0}{F_y(P_0)}=\dfrac{z-z_0}{F_z(P_0)}$（某个分母为 $0$ 时，约定对应的分子也为 $0$）。

**显式曲面** $z=f(x,y)$：取 $F=f(x,y)-z$，法向量为 $(f_x,f_y,-1)$，切平面为

$$z-z_0=f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0).$$

这正是全微分的几何意义：可微等价于曲面在该点有（不竖直的）切平面。

**空间曲线** $r(t)=(x(t),y(t),z(t))$ 在 $t_0$ 处的切向量是 $r'(t_0)$（要求不为零）。若曲线是两个曲面 $F=0$、$G=0$ 的交线，切向量可取为 $\nabla F\times\nabla G$（要求两个梯度在该点不平行）。

## 多元函数的中值定理

> **定理** 设 $f$ 在凸区域 $D$ 上可微，$a,b\in D$。则在线段 $ab$ 上存在一点 $\xi$，使 $f(b)-f(a)=\nabla f(\xi)\cdot(b-a)$。

证明是对一元函数 $\varphi(t)=f(a+t(b-a))$ 用 Lagrange 中值定理和链式法则。推论：若在区域 $D$ 上 $\nabla f\equiv0$，则 $f$ 是常数。

# 例题

## 例 1：抽象复合函数的二阶偏导

设 $z=f(x+y,\,xy)$，$f$ 有连续的二阶偏导数。求 $\dfrac{\partial z}{\partial x}$ 与 $\dfrac{\partial^2z}{\partial x\,\partial y}$。

### 解

记 $u=x+y$，$v=xy$，$f_1=f_u$，$f_2=f_v$。$u_x=u_y=1$，$v_x=y$，$v_y=x$。

**一阶。**

$$\frac{\partial z}{\partial x}=f_1\cdot1+f_2\cdot y=f_1+yf_2.$$

**二阶。** 对上式关于 $y$ 求偏导。注意 $f_1$、$f_2$ 仍是 $(u,v)$ 的函数，对 $y$ 求导要再走一遍依赖树：

$$\frac{\partial f_1}{\partial y}=f_{11}\cdot1+f_{12}\cdot x,\qquad\frac{\partial f_2}{\partial y}=f_{21}\cdot1+f_{22}\cdot x.$$

而 $yf_2$ 是乘积，要用乘积法则：

$$\frac{\partial^2z}{\partial x\,\partial y}=\bigl(f_{11}+xf_{12}\bigr)+f_2+y\bigl(f_{21}+xf_{22}\bigr).$$

由二阶偏导连续，$f_{12}=f_{21}$，合并得

$$\frac{\partial^2z}{\partial x\,\partial y}=f_{11}+(x+y)f_{12}+xyf_{22}+f_2.$$

最容易漏掉的是 $f_2$ 这一项（对 $yf_2$ 中的 $y$ 求导）以及 $f_1,f_2$ 对 $y$ 的依赖。

## 例 2：方向导数与梯度

设 $f(x,y,z)=x^2+2y^2+3z^2$，$P(1,1,1)$。求 $f$ 在 $P$ 处沿向量 $(1,2,2)$ 方向的方向导数，以及在 $P$ 处方向导数的最大值。

### 解

**梯度。** $\nabla f=(2x,4y,6z)$，$\nabla f(P)=(2,4,6)$。$f$ 是多项式，处处可微，可以用公式 $\dfrac{\partial f}{\partial l}=\nabla f\cdot l$。

**把方向单位化。** $|(1,2,2)|=3$，$l=\left(\dfrac13,\dfrac23,\dfrac23\right)$。

**方向导数。** $\dfrac{\partial f}{\partial l}(P)=2\cdot\dfrac13+4\cdot\dfrac23+6\cdot\dfrac23=\dfrac{22}3$。

**最大值。** 沿梯度方向取到，等于 $|\nabla f(P)|=\sqrt{4+16+36}=2\sqrt{14}\approx7.48$。它确实比 $\dfrac{22}3\approx7.33$ 大。

## 例 3：切平面与法线

求椭球面 $x^2+2y^2+3z^2=6$ 在点 $P(1,1,1)$ 处的切平面与法线方程。

### 解

令 $F(x,y,z)=x^2+2y^2+3z^2-6$。$P$ 在曲面上（$1+2+3=6$）。

**法向量。** $\nabla F(P)=(2,4,6)$，可取 $n=(1,2,3)$。

**切平面。** $1\cdot(x-1)+2(y-1)+3(z-1)=0$，即 $x+2y+3z=6$。

**法线。** $\dfrac{x-1}1=\dfrac{y-1}2=\dfrac{z-1}3$。

与例 2 对照：椭球面正是 $f=x^2+2y^2+3z^2$ 的等值面 $f=6$，它在 $P$ 处的法向量就是 $\nabla f(P)$。

# 易错点

- 外层函数只是可偏导（不可微）时套用链式法则。
- 求抽象复合函数的二阶偏导时，把 $f_1$、$f_2$ 当成常数，或者漏掉乘积法则产生的项。
- 计算方向导数时没有把方向向量单位化。
- 把曲面 $z=f(x,y)$ 的法向量写成 $(f_x,f_y)$。那是平面上等值线的法向量；空间曲面的法向量是 $(f_x,f_y,-1)$。
- 认为“沿与梯度垂直的方向函数下降最快”。垂直方向上变化率为零；下降最快的是负梯度方向。

# 题库

## [fill] 难度1
设 $z=x^2y$，$x=t$，$y=t^2$，则 $\dfrac{\dd z}{\dd t}\Big|_{t=1}=$ ____

= 4

### 解析
链式法则：$\dfrac{\dd z}{\dd t}=z_x\,x'(t)+z_y\,y'(t)=2xy\cdot1+x^2\cdot2t$。$t=1$ 时 $x=y=1$，得 $2+2=4$。验证：直接代入 $z=t^2\cdot t^2=t^4$，$z'=4t^3$，$t=1$ 时为 $4$。

## [fill] 难度2
函数 $f(x,y)=x^2+y^2$ 在点 $(1,2)$ 处沿向量 $(3,4)$ 方向的方向导数为 ____

= 22/5

### 解析
$\nabla f(1,2)=(2,4)$。方向向量单位化：$l=\left(\dfrac35,\dfrac45\right)$。方向导数为 $2\cdot\dfrac35+4\cdot\dfrac45=\dfrac{22}5$。若忘记单位化，会得到 $22$。

## [choice] 难度3
函数 $f(x,y,z)=xyz$ 在点 $(1,2,2)$ 处，方向导数的最大值是

- (x) $2\sqrt6$
- ( ) $8$
- ( ) $\sqrt6$
- ( ) $4$

### 解析
$\nabla f=(yz,xz,xy)$，在 $(1,2,2)$ 处为 $(4,2,2)$。方向导数的最大值是梯度的模：$\sqrt{16+4+4}=\sqrt{24}=2\sqrt6$。$8$ 是把三个分量直接相加；$4$ 是只取了最大的分量。

## [choice] 难度3
曲面 $z=x^2+y^2$ 在点 $(1,1,2)$ 处的切平面方程是

- (x) $2x+2y-z=2$
- ( ) $2x+2y+z=6$
- ( ) $x+y-z=0$
- ( ) $2x+2y-z=0$

### 解析
$f_x=2x$，$f_y=2y$，在 $(1,1)$ 处都等于 $2$。切平面：$z-2=2(x-1)+2(y-1)$，整理得 $2x+2y-z=2$。$2x+2y+z=6$ 是把法向量 $(f_x,f_y,-1)$ 中的 $-1$ 写成了 $+1$；$x+y-z=0$ 是漏了系数 $2$；$2x+2y-z=0$ 的法向量正确，但不经过点 $(1,1,2)$。

## [tf] 难度3
若 $f(x,y)$ 在点 $P$ 沿任意方向的方向导数都存在，则 $f$ 在 $P$ 连续。

= 错

### 解析
反例：$f(x,y)=\dfrac{x^2y}{x^4+y^2}$（$(x,y)\ne(0,0)$），$f(0,0)=0$，$P$ 为原点。沿方向 $(\cos\theta,\sin\theta)$：

$$\frac{f(t\cos\theta,t\sin\theta)}{t}=\frac{\cos^2\theta\sin\theta}{t^2\cos^4\theta+\sin^2\theta}.$$

$\sin\theta\ne0$ 时极限为 $\dfrac{\cos^2\theta}{\sin\theta}$，$\sin\theta=0$ 时恒为 $0$，所以各方向的方向导数都存在。但沿抛物线 $y=x^2$ 有 $f\equiv\dfrac12$，$f$ 在原点不连续。方向导数只考察沿射线的行为。

## [multi] 难度3
设 $f$ 在点 $P$ 可微，且 $\nabla f(P)\ne0$。下列说法正确的有

- (x) 沿 $\nabla f(P)$ 的方向，方向导数取最大值 $|\nabla f(P)|$
- (x) $\nabla f(P)$ 垂直于 $f$ 过点 $P$ 的等值线（面）
- (x) 沿 $-\nabla f(P)$ 的方向，函数值下降最快
- ( ) 沿与 $\nabla f(P)$ 垂直的方向，方向导数取最小值

### 解析
$\dfrac{\partial f}{\partial l}=|\nabla f(P)|\cos\theta$：$\theta=0$ 时最大，$\theta=\pi$（负梯度方向）时最小，等于 $-|\nabla f(P)|$；$\theta=\dfrac\pi2$ 时为 $0$，既不是最大也不是最小。梯度垂直于等值集，是因为沿等值集函数值不变。

## [choice] 难度4
设 $f(x,y)=\dfrac{x^2y}{x^2+y^2}$（$(x,y)\ne(0,0)$），$f(0,0)=0$，已知 $f_x(0,0)=f_y(0,0)=0$。令 $g(t)=f(t,t)$。下列说法正确的是

- (x) $g'(0)=\dfrac12$，而 $f_x(0,0)\cdot1+f_y(0,0)\cdot1=0$；两者不等是因为 $f$ 在原点不可微，链式法则不适用
- ( ) $g'(0)=0$，与链式法则的结果一致
- ( ) $g'(0)$ 不存在
- ( ) $g'(0)=\dfrac12$，由链式法则可知 $f_x(0,0)+f_y(0,0)=\dfrac12$，所以已知条件有误

### 解析
直接计算：$t\ne0$ 时 $g(t)=\dfrac{t^3}{2t^2}=\dfrac t2$，$g(0)=0$，所以 $g(t)=\dfrac t2$ 对一切 $t$ 成立，$g'(0)=\dfrac12$。偏导数：$f(h,0)=0$、$f(0,k)=0$，所以 $f_x(0,0)=f_y(0,0)=0$ 没有错。“链式法则”给出的 $0$ 与真实值 $\dfrac12$ 不符，原因是链式法则要求外层函数可微，而 $f$ 在原点只是可偏导、不可微。

## [open] 难度4
设 $a>0$。证明：曲面 $\sqrt x+\sqrt y+\sqrt z=\sqrt a$（$x,y,z>0$）上任意一点处的切平面在三条坐标轴上的截距之和等于常数 $a$。

### 解析
设 $P_0(x_0,y_0,z_0)$ 是曲面上任一点，$\sqrt{x_0}+\sqrt{y_0}+\sqrt{z_0}=\sqrt a$。

**法向量。** 令 $F=\sqrt x+\sqrt y+\sqrt z-\sqrt a$，$\nabla F(P_0)=\left(\dfrac1{2\sqrt{x_0}},\dfrac1{2\sqrt{y_0}},\dfrac1{2\sqrt{z_0}}\right)$，可取法向量 $\left(\dfrac1{\sqrt{x_0}},\dfrac1{\sqrt{y_0}},\dfrac1{\sqrt{z_0}}\right)$。

**切平面。**

$$\frac{x-x_0}{\sqrt{x_0}}+\frac{y-y_0}{\sqrt{y_0}}+\frac{z-z_0}{\sqrt{z_0}}=0,$$

即

$$\frac x{\sqrt{x_0}}+\frac y{\sqrt{y_0}}+\frac z{\sqrt{z_0}}=\sqrt{x_0}+\sqrt{y_0}+\sqrt{z_0}=\sqrt a.$$

**截距。** 令 $y=z=0$ 得 $x$ 轴上的截距 $\sqrt{a}\sqrt{x_0}$；同理另两个截距为 $\sqrt a\sqrt{y_0}$、$\sqrt a\sqrt{z_0}$。

**求和。**

$$\sqrt a\left(\sqrt{x_0}+\sqrt{y_0}+\sqrt{z_0}\right)=\sqrt a\cdot\sqrt a=a.$$

与 $P_0$ 的位置无关。

## [open] 难度5
设 $f(x,y)$ 在 $\R^2\setminus\{(0,0)\}$ 上可微，$n$ 为实数。称 $f$ 是 $n$ 次齐次函数，如果对一切 $t>0$ 和 $(x,y)\ne(0,0)$ 有 $f(tx,ty)=t^nf(x,y)$。证明 Euler 定理：$f$ 是 $n$ 次齐次函数，当且仅当

$$xf_x(x,y)+yf_y(x,y)=nf(x,y).$$

### 解析
**必要性。** 设 $f(tx,ty)=t^nf(x,y)$。固定 $(x,y)$，两边对 $t$ 求导。左边用链式法则（$f$ 可微）：

$$xf_x(tx,ty)+yf_y(tx,ty)=nt^{n-1}f(x,y).$$

令 $t=1$ 即得 $xf_x+yf_y=nf$。

**充分性。** 设 $xf_x+yf_y=nf$ 处处成立。固定 $(x,y)\ne(0,0)$，对 $t>0$ 定义

$$\varphi(t)=\frac{f(tx,ty)}{t^n}.$$

要证 $\varphi(t)\equiv\varphi(1)=f(x,y)$。求导：

$$\varphi'(t)=\frac{\bigl[xf_x(tx,ty)+yf_y(tx,ty)\bigr]t^n-nt^{n-1}f(tx,ty)}{t^{2n}}=\frac{(tx)f_x(tx,ty)+(ty)f_y(tx,ty)-nf(tx,ty)}{t^{n+1}}.$$

分子正是条件等式在点 $(tx,ty)$ 处的“左边减右边”，等于 $0$。所以 $\varphi'(t)=0$ 对一切 $t>0$ 成立，$\varphi$ 在 $(0,+\infty)$ 上是常数，$\varphi(t)=\varphi(1)$，即 $f(tx,ty)=t^nf(x,y)$。

例如 $f=\dfrac{xy}{x^2+y^2}$ 是 $0$ 次齐次的，所以 $xf_x+yf_y=0$；$f=\sqrt{x^2+y^2}$ 是 $1$ 次齐次的，$xf_x+yf_y=f$。
