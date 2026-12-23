---
id: u-ode-first
summary: 一阶方程的三种基本解法：分离变量、线性方程的积分因子、恰当方程与一般积分因子。
---

# 直觉

代数方程的未知量是一个数，微分方程的未知量是一整个函数：我们不知道 $y(x)$ 是什么，只知道它的变化率与它自身、与自变量之间的关系。一杯热水的降温速度正比于它与室温的温差，放射性物质的衰变速度正比于现存的量，这些规律写出来都是 $y'=f(x,y)$ 的形状。

一阶方程 $y'=f(x,y)$ 有一个很好的几何图像：它在平面上每一点 $(x,y)$ 处规定了一个斜率 $f(x,y)$，像在每一点插了一根小箭头（**方向场**）。所谓“解”，就是一条处处与箭头相切的曲线（**积分曲线**）。箭头只规定了走向，没有规定从哪里出发，所以解不是一条而是一族；再指定曲线经过的一个点 $(x_0,y_0)$，才挑出其中一条。

```plot
y = x - 1 + 2exp(-x)
y = x - 1 + exp(-x)
y = x - 1
y = x - 1 - exp(-x)
x: -1, 4
y: -3, 4
```

上图是方程 $y'=x-y$ 的四条积分曲线 $y=x-1+Ce^{-x}$（$C=2,1,0,-1$）。它们互不相交，并且都向直线 $y=x-1$ 靠拢。本节的任务是：对几类结构特殊的一阶方程，把这样的解族用积分明确地写出来。能这样“积出来”的方程其实很少，但它们是整个微分方程理论的出发点和试金石。

# 讲解

## 基本概念

含有未知函数的导数的等式叫**微分方程**；未知函数是一元函数时叫**常微分方程**，其中出现的最高阶导数的阶数叫方程的**阶**。一阶方程的常见写法有两种：

$$\frac{\dd y}{\dd x}=f(x,y)\qquad\text{或}\qquad M(x,y)\,\dd x+N(x,y)\,\dd y=0.$$

- 在区间 $I$ 上可导、代入后使方程成为恒等式的函数 $y=\varphi(x)$ 叫**解**；由 $\Phi(x,y)=C$ 隐式给出的解叫**隐式解**（通积分）。
- 含一个任意常数的解族叫**通解**；取定常数得到**特解**。通解不一定包含全部解。
- 方程加上条件 $y(x_0)=y_0$ 叫**初值问题**（Cauchy 问题）。

## 可分离变量方程

形如 $\dfrac{\dd y}{\dd x}=f(x)\,g(y)$ 的方程，右端是“只含 $x$ 的因子”乘“只含 $y$ 的因子”。

1. 先找常数解：若 $g(y_0)=0$，则 $y\equiv y_0$ 是解。
2. 在 $g(y)\ne 0$ 处把变量分到两边并积分：

$$\int\frac{\dd y}{g(y)}=\int f(x)\,\dd x+C.$$

这一步的依据是换元积分：若 $y=\varphi(x)$ 是解，则 $\dfrac{\varphi'(x)}{g(\varphi(x))}=f(x)$，两边对 $x$ 积分，左边换元 $y=\varphi(x)$ 即得上式。第 1 步不能省：除以 $g(y)$ 时已经默认 $g(y)\neq0$，常数解可能不在通解公式里。

**齐次方程** $y'=\varphi\!\left(\dfrac yx\right)$ 可以化成可分离变量方程：令 $u=\dfrac yx$，则 $y=ux$，$y'=u+xu'$，方程变为 $xu'=\varphi(u)-u$。

## 一阶线性方程

$$y'+p(x)\,y=q(x),\qquad p,q\text{ 在区间 }I\text{ 上连续}.$$

$q\equiv0$ 时叫齐次的，否则叫非齐次的。解法的核心是**积分因子**：取 $\mu(x)=e^{\int p(x)\,\dd x}$，它满足 $\mu'=p\mu$，于是

$$\mu y'+p\mu y=(\mu y)'.$$

方程两边同乘 $\mu$ 后左边变成一个完整的导数：$(\mu y)'=\mu q$。积分得通解

$$y=e^{-\int p\,\dd x}\left(\int q(x)\,e^{\int p\,\dd x}\,\dd x+C\right).$$

三点值得记住：

- **结构**：通解 $=$ 齐次方程的通解 $Ce^{-\int p\,\dd x}$ $+$ 非齐次方程的一个特解。这是线性的本质，高阶线性方程和线性方程组都会重现这一结构。
- **常数变易法**：把齐次通解 $y=Ce^{-\int p\,\dd x}$ 中的常数 $C$ 换成待定函数 $C(x)$ 再代入原方程，同样得到上面的公式。
- **全局性**：线性方程的解在 $p,q$ 连续的整个区间 $I$ 上都存在，且这个公式给出了**全部**解，不会丢解。

**Bernoulli 方程** $y'+p(x)y=q(x)y^n$（$n\ne0,1$）两边除以 $y^n$ 并令 $z=y^{1-n}$，化为线性方程 $z'+(1-n)p\,z=(1-n)q$。$n>0$ 时 $y\equiv0$ 也是原方程的解，除以 $y^n$ 时会丢掉它，要补上。

## 恰当方程

把方程写成对称形式 $M\,\dd x+N\,\dd y=0$。如果存在二元函数 $u(x,y)$ 使得

$$\frac{\partial u}{\partial x}=M,\qquad \frac{\partial u}{\partial y}=N$$

（$\dfrac{\partial u}{\partial x}$ 表示把 $y$ 看作常数对 $x$ 求导），那么方程左边就是全微分 $\dd u$，方程称为**恰当方程**，通积分就是 $u(x,y)=C$。

**判别定理**：设 $M,N$ 在矩形区域（或更一般的单连通区域）上有连续的一阶偏导数，则 $M\,\dd x+N\,\dd y=0$ 是恰当方程当且仅当

$$\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}.$$

必要性来自混合偏导数相等：$\dfrac{\partial M}{\partial y}=\dfrac{\partial^2u}{\partial y\,\partial x}=\dfrac{\partial^2u}{\partial x\,\partial y}=\dfrac{\partial N}{\partial x}$。充分性的证明同时给出了求 $u$ 的办法：先对 $x$ 积分 $u=\int M\,\dd x+\varphi(y)$，再由 $\dfrac{\partial u}{\partial y}=N$ 定出 $\varphi'(y)$，判别条件恰好保证 $\varphi'$ 只依赖 $y$。

## 积分因子

若方程不是恰当的，但乘上某个不恒为零的函数 $\mu(x,y)$ 后成为恰当方程，就称 $\mu$ 为**积分因子**。$\mu$ 需满足 $\dfrac{\partial(\mu M)}{\partial y}=\dfrac{\partial(\mu N)}{\partial x}$，这一般是个更难的偏微分方程，但有两种容易判断的情形：

| 条件 | 积分因子 |
| --- | --- |
| $\dfrac{1}{N}\left(\dfrac{\partial M}{\partial y}-\dfrac{\partial N}{\partial x}\right)=\varphi(x)$ 只依赖 $x$ | $\mu=e^{\int\varphi(x)\,\dd x}$ |
| $\dfrac{1}{M}\left(\dfrac{\partial N}{\partial x}-\dfrac{\partial M}{\partial y}\right)=\psi(y)$ 只依赖 $y$ | $\mu=e^{\int\psi(y)\,\dd y}$ |

线性方程 $y'+py=q$ 写成 $(py-q)\,\dd x+\dd y=0$ 后，第一行的条件给出 $\varphi=p$，$\mu=e^{\int p\,\dd x}$，这正是前面的积分因子，名字也由此而来。积分因子不唯一：同一个方程可以有形式完全不同的积分因子。

# 例题

## 例 1：分离变量与解的存在区间

求初值问题 $\dfrac{\dd y}{\dd x}=xy^2$，$y(0)=1$ 的解，并指出解的存在区间。

### 解

**第一步，找常数解。** $y\equiv0$ 是方程的解，但不满足 $y(0)=1$。

**第二步，分离变量。** 在 $y\ne0$ 处，$\dfrac{\dd y}{y^2}=x\,\dd x$，积分得 $-\dfrac1y=\dfrac{x^2}{2}+C_1$，即

$$y=-\frac{2}{x^2+C},\qquad C=2C_1.$$

**第三步，定常数。** 由 $y(0)=1$ 得 $-\dfrac2C=1$，$C=-2$，所以 $y=\dfrac{2}{2-x^2}$。

**第四步，看存在区间。** 分母在 $x=\pm\sqrt2$ 处为零，包含初始点 $x=0$ 的最大区间是 $(-\sqrt2,\sqrt2)$；当 $x\to\sqrt2^-$ 时 $y\to+\infty$。方程右端 $xy^2$ 处处光滑，解却在有限处“爆破”，这是非线性方程特有的现象。另外注意：通解 $y=-\dfrac{2}{x^2+C}$ 无论 $C$ 取何值都得不到常数解 $y\equiv0$。

## 例 2：一阶线性方程

求初值问题 $xy'+2y=4x^2$（$x>0$），$y(1)=2$ 的解。

### 解

**先化成标准形式**（$y'$ 的系数为 $1$）：$y'+\dfrac2x\,y=4x$，所以 $p(x)=\dfrac2x$，$q(x)=4x$。

**积分因子**：$\mu=e^{\int\frac2x\,\dd x}=e^{2\ln x}=x^2$。两边同乘 $x^2$：

$$x^2y'+2xy=(x^2y)'=4x^3.$$

**积分**：$x^2y=x^4+C$，即 $y=x^2+\dfrac{C}{x^2}$。由 $y(1)=2$ 得 $C=1$，所以

$$y=x^2+\frac1{x^2}.$$

**检验**：$y'=2x-\dfrac{2}{x^3}$，$xy'+2y=2x^2-\dfrac2{x^2}+2x^2+\dfrac2{x^2}=4x^2$，正确。通解中 $\dfrac{C}{x^2}$ 是齐次方程 $xy'+2y=0$ 的通解，$x^2$ 是非齐次方程的一个特解。

## 例 3：先找积分因子，再按恰当方程求解

求方程 $(3xy+y^2)\,\dd x+(x^2+xy)\,\dd y=0$（$x>0$）的通积分。

### 解

记 $M=3xy+y^2$，$N=x^2+xy$。$\dfrac{\partial M}{\partial y}=3x+2y$，$\dfrac{\partial N}{\partial x}=2x+y$，两者不等，方程不是恰当的。

**找积分因子**：

$$\frac1N\left(\frac{\partial M}{\partial y}-\frac{\partial N}{\partial x}\right)=\frac{x+y}{x(x+y)}=\frac1x$$

只依赖 $x$，所以 $\mu=e^{\int\frac1x\,\dd x}=x$。乘上 $x$ 后方程变为

$$(3x^2y+xy^2)\,\dd x+(x^3+x^2y)\,\dd y=0.$$

验证：$\dfrac{\partial}{\partial y}(3x^2y+xy^2)=3x^2+2xy=\dfrac{\partial}{\partial x}(x^3+x^2y)$，确实恰当。

**求 $u$**：对 $x$ 积分，$u=\int(3x^2y+xy^2)\,\dd x=x^3y+\dfrac12x^2y^2+\varphi(y)$。再由 $\dfrac{\partial u}{\partial y}=x^3+x^2y+\varphi'(y)=x^3+x^2y$ 得 $\varphi'(y)=0$，取 $\varphi=0$。通积分为

$$x^3y+\frac12x^2y^2=C.$$

# 易错点

- **分离变量时丢掉常数解。** 两边除以 $g(y)$ 之前要先检查 $g(y)=0$ 的根，它们对应的常数解往往不在通解公式里（如 $y'=y^2$ 的解 $y\equiv0$）。
- **线性方程没有先化成标准形式。** 积分因子 $e^{\int p\,\dd x}$ 中的 $p$ 是 $y'$ 系数为 $1$ 时 $y$ 的系数。对 $xy'+2y=4x^2$ 直接取 $p=2$ 就错了。
- **把含 $y^2$、$\sin y$、$yy'$ 的方程当成线性方程。** “线性”是对未知函数 $y$ 及其导数而言的，系数可以是 $x$ 的任意函数，但 $y$ 和 $y'$ 只能以一次的形式出现。
- **恰当方程的判别条件记反。** 是 $\dd x$ 的系数对 $y$ 求偏导、$\dd y$ 的系数对 $x$ 求偏导，即 $M_y=N_x$，不是 $M_x=N_y$。
- **把通解等同于全部解。** 通解只是“含一个任意常数的解族”。线性方程的通解确实包含全部解，非线性方程则未必。

# 题库

## [tf] 难度1
方程 $y'+xy^2=\sin x$ 是一阶线性微分方程。

= 错

### 解析
线性方程要求未知函数 $y$ 及其导数都只以一次形式出现。这里有 $y^2$ 项，所以是非线性方程（它是一个 Riccati 型方程）。系数里出现 $x$、$\sin x$ 并不影响线性与否，关键只看 $y$。

## [tf] 难度2
用分离变量法解方程 $y'=y^2$ 得到 $y=-\dfrac{1}{x+C}$，这个式子已经包含了该方程的全部解。

= 错

### 解析
分离变量时两边除以了 $y^2$，默认 $y\ne0$。而 $y\equiv0$ 显然满足 $y'=y^2$，它却不能由 $y=-\dfrac1{x+C}$ 取任何常数 $C$ 得到。所以全部解是 $y=-\dfrac1{x+C}$ 与 $y\equiv0$。

## [fill] 难度2
设 $y(x)$ 是初值问题 $y'+y=2$，$y(0)=0$ 的解，则 $y(\ln 2)=$ ____

= 1

### 解析
积分因子 $\mu=e^{x}$：$(e^xy)'=2e^x$，$e^xy=2e^x+C$，$y=2+Ce^{-x}$。由 $y(0)=0$ 得 $C=-2$，$y=2-2e^{-x}$。于是 $y(\ln2)=2-2\cdot\frac12=1$。

## [choice] 难度2
方程 $y'+\dfrac1x\,y=3x$（$x>0$）的通解是

- (x) $y=x^2+\dfrac Cx$
- ( ) $y=x^2+C$
- ( ) $y=x^2+Cx$
- ( ) $y=\dfrac32x^2+\dfrac Cx$

### 解析
积分因子 $\mu=e^{\int\frac1x\dd x}=x$，方程化为 $(xy)'=3x^2$，$xy=x^3+C$，$y=x^2+\dfrac Cx$。$y=x^2+C$ 是把任意常数直接加在特解后面，忘了齐次通解是 $\dfrac Cx$；$y=x^2+Cx$ 是把齐次方程 $y'+\dfrac1xy=0$ 的通解的符号弄反了（正确的是 $\dfrac Cx$ 而不是 $Cx$）；$\dfrac32x^2$ 是没乘积分因子就直接对 $3x$ 积分。把四个选项逐一代回方程检验，只有 $y=x^2+\dfrac Cx$ 满足。

## [multi] 难度3
下列方程中，是恰当方程的有

- (x) $(2x+y)\,\dd x+(x+2y)\,\dd y=0$
- ( ) $y\,\dd x-x\,\dd y=0$
- (x) $(y\cos x+2xe^y)\,\dd x+(\sin x+x^2e^y-1)\,\dd y=0$
- ( ) $y^2\,\dd x+x^2\,\dd y=0$

### 解析
逐个检验 $\dfrac{\partial M}{\partial y}=\dfrac{\partial N}{\partial x}$。$(2x+y)\,\dd x+(x+2y)\,\dd y$：两边都是 $1$，恰当（$u=x^2+xy+y^2$）。$y\,\dd x-x\,\dd y$：$\dfrac{\partial M}{\partial y}=1$，$\dfrac{\partial N}{\partial x}=-1$，不恰当。含 $\cos x$、$e^y$ 的那个方程：$\dfrac{\partial M}{\partial y}=\cos x+2xe^y=\dfrac{\partial N}{\partial x}$，恰当（$u=y\sin x+x^2e^y-y$）。$y^2\,\dd x+x^2\,\dd y$：$2y\ne2x$，不恰当。

## [choice] 难度3
方程 $y\,\dd x-x\,\dd y=0$ 不是恰当方程。下列函数中，**不是**它的积分因子的是

- ( ) $\dfrac{1}{x^2}$
- ( ) $\dfrac{1}{xy}$
- ( ) $\dfrac{1}{x^2+y^2}$
- (x) $xy$

### 解析
乘 $\dfrac1{x^2}$：$\dfrac{y}{x^2}\dd x-\dfrac1x\dd y$，$\dfrac{\partial M}{\partial y}=\dfrac1{x^2}=\dfrac{\partial N}{\partial x}$，恰当（$u=-\dfrac yx$）。乘 $\dfrac1{xy}$：$\dfrac{\dd x}{x}-\dfrac{\dd y}{y}$，两个偏导数都是 $0$，恰当。乘 $\dfrac1{x^2+y^2}$：$\dfrac{\partial}{\partial y}\dfrac{y}{x^2+y^2}=\dfrac{x^2-y^2}{(x^2+y^2)^2}=\dfrac{\partial}{\partial x}\dfrac{-x}{x^2+y^2}$，恰当。乘 $xy$：$xy^2\dd x-x^2y\dd y$，$\dfrac{\partial M}{\partial y}=2xy$，$\dfrac{\partial N}{\partial x}=-2xy$，不相等。这道题同时说明积分因子远不唯一。

## [choice] 难度3
对 Bernoulli 方程 $y'+y=xy^2$ 作代换 $z=y^{-1}$，得到关于 $z$ 的线性方程是

- (x) $z'-z=-x$
- ( ) $z'+z=x$
- ( ) $z'-z=x$
- ( ) $z'+z=-x$

### 解析
$z=\dfrac1y$，$z'=-\dfrac{y'}{y^2}$。把 $y'=xy^2-y$ 代入：$z'=-\dfrac{xy^2-y}{y^2}=-x+\dfrac1y=-x+z$，即 $z'-z=-x$。也可直接套公式 $z'+(1-n)pz=(1-n)q$，其中 $n=2$，$p=1$，$q=x$。常见错误是求 $z'$ 时漏掉负号，得到 $z'+z=x$。

## [open] 难度4
设 $M(x,y)$、$N(x,y)$ 有连续的一阶偏导数，$N\ne0$，且

$$\frac{1}{N}\left(\frac{\partial M}{\partial y}-\frac{\partial N}{\partial x}\right)=\varphi(x)$$

只依赖于 $x$。证明 $\mu(x)=e^{\int\varphi(x)\,\dd x}$ 是方程 $M\,\dd x+N\,\dd y=0$ 的积分因子，并用这一结论求 $(x^2+y^2+x)\,\dd x+xy\,\dd y=0$（$x>0$）的通积分。

### 解析
**证明。** 需要验证 $\dfrac{\partial(\mu M)}{\partial y}=\dfrac{\partial(\mu N)}{\partial x}$。因为 $\mu$ 只依赖 $x$，左边 $=\mu\dfrac{\partial M}{\partial y}$，右边 $=\mu'N+\mu\dfrac{\partial N}{\partial x}$。而 $\mu'=\varphi\mu$，所以

$$\text{右边}=\mu\left(\varphi N+\frac{\partial N}{\partial x}\right)=\mu\left(\frac{\partial M}{\partial y}-\frac{\partial N}{\partial x}+\frac{\partial N}{\partial x}\right)=\mu\frac{\partial M}{\partial y}=\text{左边}.$$

又 $\mu>0$，所以 $\mu$ 是积分因子。

**应用。** $M=x^2+y^2+x$，$N=xy$，$\dfrac{\partial M}{\partial y}-\dfrac{\partial N}{\partial x}=2y-y=y$，除以 $N$ 得 $\varphi=\dfrac1x$，$\mu=x$。乘上 $x$：

$$(x^3+xy^2+x^2)\,\dd x+x^2y\,\dd y=0,$$

检验 $\dfrac{\partial}{\partial y}(x^3+xy^2+x^2)=2xy=\dfrac{\partial}{\partial x}(x^2y)$。对 $y$ 积分较简单：$u=\int x^2y\,\dd y=\dfrac12x^2y^2+\psi(x)$，由 $\dfrac{\partial u}{\partial x}=xy^2+\psi'(x)=x^3+xy^2+x^2$ 得 $\psi=\dfrac{x^4}{4}+\dfrac{x^3}{3}$。通积分为

$$\frac12x^2y^2+\frac{x^4}{4}+\frac{x^3}{3}=C.$$

## [open] 难度5
设 $p(x)$、$q(x)$ 在 $[0,+\infty)$ 上连续，存在常数 $a>0$ 使 $p(x)\ge a$，且 $\lim\limits_{x\to+\infty}q(x)=0$。证明方程 $y'+p(x)y=q(x)$ 的每一个解都满足 $\lim\limits_{x\to+\infty}y(x)=0$。

### 解析
记 $P(x)=\int_0^xp(s)\,\dd s$。由通解公式，满足 $y(0)=y_0$ 的解是

$$y(x)=e^{-P(x)}y_0+\int_0^xe^{-(P(x)-P(s))}q(s)\,\dd s.$$

因为 $p\ge a$，对 $0\le s\le x$ 有 $P(x)-P(s)=\int_s^xp\ge a(x-s)$，特别地 $P(x)\ge ax$。

**第一项**：$|e^{-P(x)}y_0|\le|y_0|e^{-ax}\to0$。

**第二项**：任给 $\varepsilon>0$，由 $q(x)\to0$ 取 $X>0$ 使 $s\ge X$ 时 $|q(s)|<\varepsilon$。当 $x>X$ 时把积分拆成 $[0,X]$ 和 $[X,x]$ 两段。

后一段：
$$\left|\int_X^xe^{-(P(x)-P(s))}q(s)\,\dd s\right|\le\varepsilon\int_X^xe^{-a(x-s)}\,\dd s\le\frac{\varepsilon}{a}.$$

前一段：记 $K=\max\limits_{[0,X]}|q|$，则
$$\left|\int_0^Xe^{-(P(x)-P(s))}q(s)\,\dd s\right|\le K\int_0^Xe^{-a(x-s)}\,\dd s\le\frac{K}{a}e^{-a(x-X)}\to0\quad(x\to+\infty).$$

所以 $\limsup\limits_{x\to+\infty}|y(x)|\le\dfrac{\varepsilon}{a}$。由 $\varepsilon$ 的任意性，$y(x)\to0$。

这个结论的含义是：$p\ge a>0$ 相当于一个持续的“阻尼”，初值的影响以指数速度被遗忘，解最终只跟随外力 $q$；外力趋于零，解也趋于零。
