---
id: u-ode-exist
summary: Lipschitz 条件下初值问题的解存在且唯一；用 Picard 迭代构造解，并讨论解能延拓多远。
---

# 直觉

能用初等积分解出来的微分方程是极少数。对绝大多数方程，我们写不出解的表达式，于是必须先回答两个更基本的问题：过给定的点，解**有没有**？如果有，是不是**只有一条**？没有这两条保证，数值计算算出来的东西不知道在逼近什么，用方程做预测也无从谈起（同一个初始状态可以有两种未来，模型就失去了确定性）。

这两个问题的答案都可能是否定的。看初值问题 $y'=2\sqrt{|y|}$，$y(0)=0$。显然 $y\equiv0$ 是解；但 $y=x|x|$ 也是解（$y'=2|x|=2\sqrt{|y|}$）；甚至可以先沿 $y=0$ 走一段，到任意时刻再“起飞”：

```plot
y = 0
y = x*abs(x)
y = max(0, x-1)^2
y = -min(0, x+1)^2
x: -3, 3
y: -4, 4
```

图中四条曲线都是这个初值问题的解，过原点的积分曲线有无穷多条。物理上这对应“漏桶问题”：看到一只已经漏空的桶，无法反推它是什么时候漏空的。问题出在右端函数 $2\sqrt{|y|}$ 在 $y=0$ 附近变化得太陡（斜率趋于无穷）。把“不能太陡”精确化，就是 Lipschitz 条件；在这个条件下，存在性和唯一性可以一并得到，而且证明是构造性的。

# 讲解

## Lipschitz 条件

考虑初值问题

$$\frac{\dd y}{\dd x}=f(x,y),\qquad y(x_0)=y_0,$$

其中 $f$ 定义在闭矩形 $R=\{(x,y):|x-x_0|\le a,\ |y-y_0|\le b\}$ 上。称 $f$ 在 $R$ 上**关于 $y$ 满足 Lipschitz 条件**，如果存在常数 $L>0$，使得对 $R$ 中任意两点 $(x,y_1)$、$(x,y_2)$ 都有

$$|f(x,y_1)-f(x,y_2)|\le L\,|y_1-y_2|.$$

- **常用的充分条件**：若 $\dfrac{\partial f}{\partial y}$ 在 $R$ 上存在且连续（从而有界），由微分中值定理可取 $L=\max\limits_R\left|\dfrac{\partial f}{\partial y}\right|$。
- Lipschitz 条件比“$\dfrac{\partial f}{\partial y}$ 连续”弱：$f=|y|$ 在 $y=0$ 处不可导，但 $\big||y_1|-|y_2|\big|\le|y_1-y_2|$，$L=1$。
- $f=\sqrt{|y|}$、$f=\sqrt[3]{y}$ 在含 $y=0$ 的矩形上不满足：$\dfrac{|f(y)-f(0)|}{|y|}$ 在 $y\to0$ 时无界。

## Picard 存在唯一性定理

**定理（Picard–Lindelöf）** 设 $f$ 在矩形 $R$ 上连续，且关于 $y$ 满足 Lipschitz 条件。记

$$M=\max_{R}|f(x,y)|,\qquad h=\min\left\{a,\ \frac bM\right\}.$$

则初值问题在区间 $[x_0-h,\,x_0+h]$ 上存在唯一的解。

$h$ 的含义：解曲线的斜率不超过 $M$，所以在 $|x-x_0|\le\dfrac bM$ 内它不会从矩形的上下边跑出去。定理是**局部**的，只保证在 $x_0$ 附近一小段上有解。

## 证明思路：Picard 逐次逼近

**第一步，化为积分方程。** $y=\varphi(x)$ 是初值问题的解，当且仅当它是连续函数并满足

$$\varphi(x)=y_0+\int_{x_0}^{x}f(s,\varphi(s))\,\dd s.$$

**第二步，构造 Picard 序列。** 取 $\varphi_0(x)\equiv y_0$，

$$\varphi_{n+1}(x)=y_0+\int_{x_0}^{x}f(s,\varphi_n(s))\,\dd s,\qquad n=0,1,2,\dots$$

由 $|\varphi_{n+1}(x)-y_0|\le M|x-x_0|\le Mh\le b$ 可知每个 $\varphi_n$ 的图像都留在 $R$ 内，迭代可以一直做下去。

**第三步，证明一致收敛。** 用归纳法和 Lipschitz 条件可得

$$|\varphi_{n+1}(x)-\varphi_n(x)|\le\frac{ML^n}{(n+1)!}|x-x_0|^{n+1}\le\frac{ML^nh^{n+1}}{(n+1)!}.$$

右端是收敛的数项级数的通项，由 Weierstrass 判别法，$\varphi_0+\sum(\varphi_{n+1}-\varphi_n)$ 在 $[x_0-h,x_0+h]$ 上一致收敛到某个连续函数 $\varphi$。

**第四步，取极限。** 一致收敛加上 Lipschitz 条件保证 $f(s,\varphi_n(s))$ 一致收敛到 $f(s,\varphi(s))$，可以在积分号下取极限，所以 $\varphi$ 满足积分方程。同时得到误差估计 $|\varphi_n(x)-\varphi(x)|\le\dfrac{ML^nh^{n+1}}{(n+1)!}$。

**第五步，唯一性**，用下面的 Gronwall 不等式。

## Gronwall 不等式与对初值的连续依赖

**Gronwall 不等式** 设 $u(x)$ 在 $[x_0,x_1]$ 上连续非负，常数 $C\ge0$，$L>0$，且 $u(x)\le C+L\displaystyle\int_{x_0}^{x}u(s)\,\dd s$，则 $u(x)\le Ce^{L(x-x_0)}$。

设 $\varphi$、$\psi$ 是同一方程分别以 $y_1$、$y_2$ 为初值的解，对 $u=|\varphi-\psi|$ 用积分方程和 Lipschitz 条件得 $u(x)\le|y_1-y_2|+L\left|\int_{x_0}^xu\right|$，于是

$$|\varphi(x)-\psi(x)|\le|y_1-y_2|\,e^{L|x-x_0|}.$$

取 $y_1=y_2$ 就是唯一性；一般情形说明解**连续依赖于初值**：初值差一点，有限时间内解也只差一点（但允许的放大倍数随时间指数增长）。

## 只有连续时：Peano 定理

**Peano 存在定理** 若 $f$ 仅在 $R$ 上连续，则初值问题在 $[x_0-h,x_0+h]$ 上**至少**有一个解，但不保证唯一。直觉中的 $y'=2\sqrt{|y|}$ 就是存在而不唯一的例子。Lipschitz 条件是唯一性的充分条件，不是必要条件。

## 解的延拓

设 $f$ 在开区域 $G$ 内连续，且关于 $y$ 满足**局部 Lipschitz 条件**（$G$ 内每一点都有一个小矩形，$f$ 在其上满足 Lipschitz 条件；例如 $\dfrac{\partial f}{\partial y}$ 在 $G$ 内连续）。把 Picard 定理在解的端点处反复使用，可以把解一段一段接下去。

**延拓定理** 在上述条件下，过 $G$ 内任一点的解都可以延拓成**饱和解**，它的最大存在区间是开区间 $(\alpha,\beta)$；并且当 $x\to\beta^-$（或 $x\to\alpha^+$）时，点 $(x,\varphi(x))$ 趋于 $G$ 的边界，即最终离开 $G$ 的任何一个有界闭子集。

当 $G$ 是全平面时，结论变成二择一：要么 $\beta=+\infty$，要么 $\beta<+\infty$ 且 $|\varphi(x)|\to\infty$（$x\to\beta^-$），称为解在有限时间**爆破**。右端光滑并不能阻止爆破（见例 3）。一个常用的不爆破的充分条件是线性增长：若 $|f(x,y)|\le A|y|+B$，则所有解在 $(-\infty,+\infty)$ 上存在；线性方程 $y'=a(x)y+b(x)$ 在系数连续的每个有界闭区间上都满足这样的估计，所以解在系数连续的整个区间上存在。

# 例题

## 例 1：计算 Picard 迭代与存在区间

对初值问题 $y'=x^2+y^2$，$y(0)=0$，取矩形 $R:|x|\le1,\ |y|\le1$。求定理保证的存在区间，并计算前三次 Picard 近似。

### 解

**存在区间。** $M=\max\limits_R(x^2+y^2)=2$，$h=\min\left\{1,\dfrac12\right\}=\dfrac12$，所以解至少在 $\left[-\dfrac12,\dfrac12\right]$ 上存在唯一。Lipschitz 常数可取 $L=\max\limits_R|2y|=2$。

**迭代。** $\varphi_0=0$。

$$\varphi_1(x)=\int_0^x(s^2+0)\,\dd s=\frac{x^3}{3},$$

$$\varphi_2(x)=\int_0^x\left(s^2+\frac{s^6}{9}\right)\dd s=\frac{x^3}{3}+\frac{x^7}{63},$$

$$\varphi_3(x)=\int_0^x\left[s^2+\left(\frac{s^3}{3}+\frac{s^7}{63}\right)^2\right]\dd s=\frac{x^3}{3}+\frac{x^7}{63}+\frac{2x^{11}}{2079}+\frac{x^{15}}{59535}.$$

**误差。** 由 $|\varphi_n-\varphi|\le\dfrac{ML^nh^{n+1}}{(n+1)!}$，$n=3$ 时误差不超过 $\dfrac{2\cdot8\cdot(1/2)^4}{24}=\dfrac1{24}$。这个方程（Riccati 方程）的解不能用初等函数表示，但 Picard 迭代照样一步步给出它的近似，每迭代一次，低次项就稳定下来不再改变。

## 例 2：不满足 Lipschitz 条件时唯一性失效

说明初值问题 $y'=2\sqrt{|y|}$，$y(0)=0$ 有无穷多个解，并指出定理的哪个条件不成立。

### 解

**验证解。** 对任意 $c\ge0$，令

$$y_c(x)=\begin{cases}0,&x\le c,\\ {(x-c)^2},&x>c.\end{cases}$$

当 $x>c$ 时 $y_c'=2(x-c)=2\sqrt{y_c}$；当 $x<c$ 时两边都是 $0$；在 $x=c$ 处左右导数都是 $0$，所以 $y_c$ 处处可导并满足方程，且 $y_c(0)=0$。不同的 $c$ 给出不同的解，再加上 $y\equiv0$，共有无穷多个解。

**哪个条件不成立。** $f(x,y)=2\sqrt{|y|}$ 连续，所以由 Peano 定理解存在。但在任何包含 $y=0$ 的矩形上，

$$\frac{|f(x,y)-f(x,0)|}{|y-0|}=\frac{2}{\sqrt{|y|}}\to\infty\quad(y\to0),$$

不存在满足要求的常数 $L$，Lipschitz 条件不成立。若把初值改成 $y(0)=1$，在 $y=1$ 附近 $\dfrac{\partial f}{\partial y}=\dfrac{1}{\sqrt y}$ 连续，局部唯一性就恢复了。

## 例 3：光滑的右端，有限的寿命

求初值问题 $y'=1+y^2$，$y(0)=0$ 的饱和解及其最大存在区间，并与 Picard 定理保证的区间比较。

### 解

**求解。** 分离变量：$\dfrac{\dd y}{1+y^2}=\dd x$，$\arctan y=x+C$，由 $y(0)=0$ 得 $C=0$，$y=\tan x$。

**最大存在区间。** $\tan x$ 在 $\left(-\dfrac\pi2,\dfrac\pi2\right)$ 上是解，且 $x\to\dfrac\pi2^-$ 时 $y\to+\infty$，解不能再向右延拓（解必须是连续函数）。所以最大存在区间是 $\left(-\dfrac\pi2,\dfrac\pi2\right)$，尽管 $f=1+y^2$ 在全平面上无穷次可微。

**与定理比较。** 在矩形 $|x|\le a,\ |y|\le b$ 上 $M=1+b^2$，$h=\min\left\{a,\dfrac{b}{1+b^2}\right\}$。因为 $\dfrac{b}{1+b^2}\le\dfrac12$（$b=1$ 时取等），无论矩形怎么选，定理一次只能保证 $h\le\dfrac12$，而真实的存在半径是 $\dfrac\pi2\approx1.57$。Picard 定理给出的是保守的下界；要知道解究竟能走多远，得靠延拓定理和对解的估计。

# 易错点

- **把“连续”当成唯一性的充分条件。** 连续只保证存在（Peano）；唯一性需要额外条件，如 Lipschitz 条件。
- **把 Lipschitz 条件当成唯一性的必要条件。** 它只是充分条件。$y'=1+\sqrt{|y|}$，$y(0)=0$ 的右端在 $y=0$ 附近不满足 Lipschitz 条件，解却是唯一的。
- **以为定理给的 $h$ 就是解的真实存在范围。** $h=\min\{a,b/M\}$ 只是一个保证值，真正的最大存在区间通常更大。
- **以为右端处处光滑，解就对所有 $x$ 存在。** $y'=y^2$、$y'=1+y^2$ 的解都在有限处爆破。局部 Lipschitz 只管局部存在唯一，全局存在需要增长性条件。
- **Lipschitz 条件只对 $y$ 要求。** 对 $x$ 只需连续；检验时固定 $x$，比较同一个 $x$ 处两个不同 $y$ 的函数值。

# 题库

## [tf] 难度1
若 $f(x,y)$ 与 $\dfrac{\partial f}{\partial y}$ 都在闭矩形 $R$ 上连续，则 $f$ 在 $R$ 上关于 $y$ 满足 Lipschitz 条件。

= 对

### 解析
闭矩形上的连续函数有界，记 $L=\max\limits_R\left|\dfrac{\partial f}{\partial y}\right|$。对 $R$ 中的 $(x,y_1)$、$(x,y_2)$，由 Lagrange 中值定理，$f(x,y_1)-f(x,y_2)=\dfrac{\partial f}{\partial y}(x,\xi)(y_1-y_2)$，所以 $|f(x,y_1)-f(x,y_2)|\le L|y_1-y_2|$。这是检验 Lipschitz 条件最常用的办法。

## [choice] 难度2
下列函数 $f(x,y)$ 中，在任何包含原点的矩形 $|x|\le a,\ |y|\le b$ 上关于 $y$ 都**不**满足 Lipschitz 条件的是

- ( ) $f=|y|$
- (x) $f=\sqrt[3]{y}$
- ( ) $f=xy^2$
- ( ) $f=\sin(xy)$

### 解析
$f=\sqrt[3]{y}$：$\dfrac{|f(y)-f(0)|}{|y|}=|y|^{-2/3}\to\infty$（$y\to0$），不存在 Lipschitz 常数。$|y|$ 虽不可导但 $\big||y_1|-|y_2|\big|\le|y_1-y_2|$，$L=1$。$xy^2$ 与 $\sin(xy)$ 对 $y$ 的偏导数 $2xy$、$x\cos(xy)$ 在有界矩形上连续有界，都满足 Lipschitz 条件。

## [fill] 难度2
对初值问题 $y'=2x(1+y)$，$y(0)=0$ 作 Picard 迭代，$\varphi_0(x)\equiv0$。则第二次近似在 $x=1$ 处的值 $\varphi_2(1)=$ ____

= 3/2

### 解析
$\varphi_1(x)=\int_0^x2s(1+0)\,\dd s=x^2$；$\varphi_2(x)=\int_0^x2s(1+s^2)\,\dd s=x^2+\dfrac{x^4}{2}$，所以 $\varphi_2(1)=\dfrac32$。真解是 $y=e^{x^2}-1=x^2+\dfrac{x^4}{2}+\dfrac{x^6}{6}+\cdots$，Picard 迭代每次多给出一项，$y(1)=e-1\approx1.718$。

## [choice] 难度3
对初值问题 $y'=x+y^2$，$y(0)=0$，取矩形 $R:|x|\le2,\ |y|\le1$。Picard 定理保证解在 $[-h,h]$ 上存在唯一，其中 $h$ 等于

- (x) $\dfrac13$
- ( ) $2$
- ( ) $\dfrac12$
- ( ) $3$

### 解析
$M=\max\limits_R|x+y^2|=2+1=3$（在 $x=2,\ y=\pm1$ 处取到），$h=\min\left\{a,\dfrac bM\right\}=\min\left\{2,\dfrac13\right\}=\dfrac13$。选 $2$ 是只看了 $a$；选 $\dfrac12$ 是把 $M$ 算成 $2$（漏了 $y^2$ 的贡献）；选 $3$ 是把 $M$ 当成了 $h$。

## [multi] 难度3
下列初值问题中，解（在初始点附近）存在且唯一的有

- (x) $y'=\sqrt[3]{y}$，$y(0)=1$
- ( ) $y'=\sqrt[3]{y}$，$y(0)=0$
- (x) $y'=|y|$，$y(0)=0$
- ( ) $y'=3y^{2/3}$，$y(2)=0$

### 解析
$y'=\sqrt[3]{y}$，$y(0)=1$：在 $y=1$ 附近 $\dfrac{\partial f}{\partial y}=\dfrac13y^{-2/3}$ 连续，满足 Lipschitz 条件，解唯一。同一方程取 $y(0)=0$：$y\equiv0$ 与 $y=\left(\dfrac{2x}{3}\right)^{3/2}$（$x\ge0$，$x<0$ 时取 $0$）都是解，不唯一。$y'=|y|$：$|y|$ 满足 Lipschitz 条件（$L=1$），唯一解是 $y\equiv0$。$y'=3y^{2/3}$，$y(2)=0$：$y\equiv0$ 和 $y=(x-2)^3$ 都是解，不唯一；初始点的横坐标是多少无关紧要，要害是 $y=0$ 处右端不满足 Lipschitz 条件。

## [choice] 难度3
初值问题 $y'=y^2$，$y(0)=-1$ 的饱和解的最大存在区间是

- (x) $(-1,+\infty)$
- ( ) $(-\infty,1)$
- ( ) $(-\infty,+\infty)$
- ( ) $(-1,1)$

### 解析
分离变量得 $y=-\dfrac{1}{x+C}$，由 $y(0)=-1$ 得 $C=1$，$y=-\dfrac1{x+1}$。它在 $x=-1$ 处无定义，包含 $x=0$ 的最大区间是 $(-1,+\infty)$：向右解趋于 $0$ 永远存在，向左在 $x\to-1^+$ 时 $y\to-\infty$ 爆破。$(-\infty,1)$ 是初值 $y(0)=1$ 时的答案（$y=\dfrac1{1-x}$）；同一个方程，不同初值的解寿命不同。

## [tf] 难度4
设 $f(x,y)$ 连续。如果 $f$ 在点 $(x_0,y_0)$ 的任何邻域内都不满足关于 $y$ 的 Lipschitz 条件，那么过 $(x_0,y_0)$ 的解一定不唯一。

= 错

### 解析
Lipschitz 条件只是唯一性的充分条件。反例：$y'=1+\sqrt{|y|}$，$y(0)=0$。右端在 $y=0$ 附近不满足 Lipschitz 条件（$\dfrac{|f(y)-f(0)|}{|y|}=\dfrac1{\sqrt{|y|}}$ 无界）。但 $f\ge1>0$，任何解都严格递增，有可导的反函数 $x=x(y)$，它满足 $\dfrac{\dd x}{\dd y}=\dfrac{1}{1+\sqrt{|y|}}$，$x(0)=0$。这个方程右端只含自变量 $y$，解只能是 $x(y)=\displaystyle\int_0^y\frac{\dd s}{1+\sqrt{|s|}}$，唯一确定，所以原问题的解也唯一。唯一性被破坏通常发生在 $f(x_0,y_0)=0$ 且 $f$ 在该处“太陡”的地方。

## [open] 难度4
设 $u(x)$ 在 $[x_0,x_1]$ 上连续且非负，常数 $C\ge0$，$L>0$，满足

$$u(x)\le C+L\int_{x_0}^{x}u(s)\,\dd s,\qquad x\in[x_0,x_1].$$

(1) 证明 $u(x)\le Ce^{L(x-x_0)}$。(2) 由此证明：若 $f$ 在矩形 $R$ 上连续且关于 $y$ 满足常数为 $L$ 的 Lipschitz 条件，则初值问题 $y'=f(x,y)$，$y(x_0)=y_0$ 在 $[x_0,x_0+h]$ 上至多有一个（图像在 $R$ 内的）解。

### 解析
**(1)** 令 $v(x)=C+L\displaystyle\int_{x_0}^xu(s)\,\dd s$。$u$ 连续，所以 $v$ 可导，$v'(x)=Lu(x)\le Lv(x)$。于是

$$\frac{\dd}{\dd x}\left(v(x)e^{-L(x-x_0)}\right)=\big(v'(x)-Lv(x)\big)e^{-L(x-x_0)}\le0,$$

函数 $v(x)e^{-L(x-x_0)}$ 单调不增，$v(x)e^{-L(x-x_0)}\le v(x_0)=C$。所以 $u(x)\le v(x)\le Ce^{L(x-x_0)}$。

**(2)** 设 $\varphi$、$\psi$ 都是解，则它们都满足积分方程，相减得

$$|\varphi(x)-\psi(x)|=\left|\int_{x_0}^x\big[f(s,\varphi(s))-f(s,\psi(s))\big]\dd s\right|\le L\int_{x_0}^x|\varphi(s)-\psi(s)|\,\dd s.$$

对 $u=|\varphi-\psi|$ 应用 (1)，其中 $C=0$，得 $u(x)\le0$。又 $u\ge0$，所以 $u\equiv0$，即 $\varphi\equiv\psi$。（区间 $[x_0-h,x_0]$ 上令 $t=2x_0-x$ 化为同样的情形。）

注意证明的关键一步是把微分不等式 $v'\le Lv$ 乘上积分因子 $e^{-L(x-x_0)}$，与解一阶线性方程的手法完全一样。

## [open] 难度5
设 $f(x,y)$ 在全平面上连续，关于 $y$ 满足局部 Lipschitz 条件，且存在常数 $A>0$，$B\ge0$ 使得 $|f(x,y)|\le A|y|+B$ 对所有 $(x,y)$ 成立。证明：初值问题 $y'=f(x,y)$，$y(x_0)=y_0$ 的饱和解的最大存在区间是 $(-\infty,+\infty)$。

### 解析
设饱和解 $\varphi$ 的最大存在区间为 $(\alpha,\beta)$。用反证法，假设 $\beta<+\infty$。

**第一步，在 $[x_0,\beta)$ 上估计解。** 由积分方程和增长条件，对 $x\in[x_0,\beta)$，

$$|\varphi(x)|\le|y_0|+\int_{x_0}^x\big(A|\varphi(s)|+B\big)\dd s\le\underbrace{|y_0|+B(\beta-x_0)}_{C}+A\int_{x_0}^x|\varphi(s)|\,\dd s.$$

**第二步，用 Gronwall 不等式。** 对任意 $x_1\in(x_0,\beta)$，在 $[x_0,x_1]$ 上对 $u=|\varphi|$ 应用 Gronwall 不等式，得 $|\varphi(x)|\le Ce^{A(x-x_0)}\le Ce^{A(\beta-x_0)}=:K$。$K$ 与 $x_1$ 无关，所以这个估计在整个 $[x_0,\beta)$ 上成立。

**第三步，与延拓定理矛盾。** 于是当 $x\in[x_0,\beta)$ 时，点 $(x,\varphi(x))$ 始终落在有界闭集 $[x_0,\beta]\times[-K,K]$ 内。而延拓定理（区域 $G$ 为全平面）断言：当 $x\to\beta^-$ 时，$(x,\varphi(x))$ 最终要离开任何有界闭集。矛盾。所以 $\beta=+\infty$。

对左端点，令 $t=2x_0-x$、$z(t)=y(x)$，$z$ 满足 $z'=-f(2x_0-t,z)$，右端满足同样的条件，由已证结论 $z$ 的右端点为 $+\infty$，即 $\alpha=-\infty$。

**说明。** 增长条件中的“线性”是临界的：$y'=y^2$ 的右端是二次增长，解就会爆破。线性方程 $y'=p(x)y+q(x)$ 在任何有界闭区间上满足线性增长条件，这解释了为什么线性方程的解在系数连续的整个区间上存在。
