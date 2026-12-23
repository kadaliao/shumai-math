---
id: u-ana-mvt
summary: Rolle、Lagrange、Cauchy 三个中值定理把导数与函数的整体变化联系起来，并由此得到洛必达法则。
---

# 直觉

一辆车一小时走了 $60$ 千米，平均速度是 $60$ 千米每小时。即使司机一路时快时慢，也一定有某个时刻，速度表的指针恰好指在 $60$ 上。这就是 Lagrange 中值定理：**平均变化率一定等于某一点的瞬时变化率**。

几何上，它说的是：光滑曲线弧上至少有一点，那里的切线平行于连接两端点的弦。下图中 $y=x^2$ 在 $[0,2]$ 上的弦是 $y=2x$，在 $x=1$ 处的切线 $y=2x-1$ 与它平行。

```plot
y = x^2
y = 2x
y = 2x - 1
x: -0.5, 2.5
y: -1.5, 5
点: (1, 1) 切线平行于弦
```

导数是“一点附近”的信息，函数值的差 $f(b)-f(a)$ 是“一段区间上”的信息。中值定理是连接两者的桥：有了它，才能从 $f'>0$ 推出函数递增，从 $f'\equiv0$ 推出函数是常数，才能证明洛必达法则和泰勒公式。

# 讲解

## Fermat 引理

> 若 $x_0$ 是 $f$ 的极值点（在 $x_0$ 的某邻域内 $f(x)\le f(x_0)$ 或 $f(x)\ge f(x_0)$），且 $f$ 在 $x_0$ 可导，则 $f'(x_0)=0$。

以极大值为例：右侧差商 $\dfrac{f(x_0+h)-f(x_0)}{h}\le0$（$h>0$），左侧差商 $\ge0$（$h<0$），取极限得 $f'(x_0)\le0$ 且 $f'(x_0)\ge0$。注意 $x_0$ 必须是**内点**。

## Rolle 定理

> 设 $f$ 满足：（1）在 $[a,b]$ 上连续；（2）在 $(a,b)$ 内可导；（3）$f(a)=f(b)$。则存在 $\xi\in(a,b)$ 使 $f'(\xi)=0$。

**证明** 由最值定理，$f$ 在 $[a,b]$ 上取到最大值 $M$ 和最小值 $m$。若 $M=m$，$f$ 是常数，结论显然；否则 $M$、$m$ 中至少有一个不等于 $f(a)=f(b)$，它在内点 $\xi$ 处取到，由 Fermat 引理 $f'(\xi)=0$。

三个条件缺一不可：

| 去掉的条件 | 反例（区间 $[0,1]$ 或 $[-1,1]$） |
| --- | --- |
| 闭区间上连续 | $f(x)=x$（$0\le x<1$），$f(1)=0$ |
| 开区间内可导 | $f(x)=|x|$，$x\in[-1,1]$ |
| 端点值相等 | $f(x)=x$，$x\in[0,1]$ |

另一方面，定理并不要求 $f$ 在端点可导：$\sqrt{1-x^2}$ 在 $[-1,1]$ 上满足全部条件。

## Lagrange 中值定理

> 设 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，则存在 $\xi\in(a,b)$ 使
> $$f(b)-f(a)=f'(\xi)(b-a).$$

**证明** 对 $F(x)=f(x)-\dfrac{f(b)-f(a)}{b-a}(x-a)$ 用 Rolle 定理（$F(a)=F(b)=f(a)$）。

常写成有限增量公式 $f(x_0+h)-f(x_0)=f'(x_0+\theta h)h$，$0<\theta<1$。重要推论：

- 若在区间 $I$ 上 $f'\equiv0$，则 $f$ 在 $I$ 上是常数。
- 若在 $I$ 上 $f'\ge0$，则 $f$ 递增；若 $f'>0$，则 $f$ 严格递增。反过来，可导的严格递增函数只能保证 $f'\ge0$（如 $x^3$ 在 $0$ 处导数为零）。
- 若 $|f'|\le L$，则 $|f(x')-f(x'')|\le L|x'-x''|$，$f$ 满足 Lipschitz 条件，从而一致连续。
- **导数极限定理**：若 $f$ 在 $x_0$ 连续，在 $x_0$ 的去心邻域内可导，且 $\lim\limits_{x\to x_0}f'(x)=A$，则 $f'(x_0)=A$。因此导函数不可能有第一类间断点。
- **Darboux 定理**：若 $f$ 在 $[a,b]$ 上可导，则 $f'$ 能取到 $f'(a)$ 与 $f'(b)$ 之间的一切值。导函数未必连续，却一定具有介值性。

## Cauchy 中值定理

> 设 $f,g$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且 $g'(x)\ne0$。则存在 $\xi\in(a,b)$ 使
> $$\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\xi)}{g'(\xi)}.$$

由 $g'\ne0$ 与 Rolle 定理知 $g(b)\ne g(a)$。证明是对 $F(x)=f(x)-\dfrac{f(b)-f(a)}{g(b)-g(a)}\bigl(g(x)-g(a)\bigr)$ 用 Rolle 定理。它不能通过“对 $f$、$g$ 分别用 Lagrange 定理再相除”得到，因为两次得到的中值点一般不同。取 $g(x)=x$ 就回到 Lagrange 定理。

## 洛必达法则

> **$\frac00$ 型** 设 $f,g$ 在 $a$ 的某去心邻域内可导，$g'(x)\ne0$，$\lim\limits_{x\to a}f(x)=\lim\limits_{x\to a}g(x)=0$。若 $\lim\limits_{x\to a}\dfrac{f'(x)}{g'(x)}=A$（$A$ 为有限数或 $\infty$），则 $\lim\limits_{x\to a}\dfrac{f(x)}{g(x)}=A$。

**证明思路** 补充定义 $f(a)=g(a)=0$，在 $a$ 与 $x$ 之间用 Cauchy 中值定理：$\dfrac{f(x)}{g(x)}=\dfrac{f(x)-f(a)}{g(x)-g(a)}=\dfrac{f'(\xi)}{g'(\xi)}$，$x\to a$ 时 $\xi\to a$。

> **$\frac\infty\infty$ 型** 把条件换成 $\lim\limits_{x\to a}g(x)=\infty$（对 $f$ 的极限不作要求），结论相同。

两种情形对 $x\to a^\pm$、$x\to\pm\infty$ 同样成立。其他未定式先化成这两种：

- $0\cdot\infty$：把一个因子放到分母，$fg=\dfrac{f}{1/g}$；
- $\infty-\infty$：通分；
- $1^\infty$、$0^0$、$\infty^0$：取对数，$f^g=e^{g\ln f}$。

**使用时的三点注意**

1. 每次使用前都要确认是 $\frac00$ 或 $\frac\infty\infty$ 型。
2. 法则是**充分条件**：$\lim\dfrac{f'}{g'}$ 不存在（且不是 $\infty$）时，不能断言 $\lim\dfrac fg$ 不存在，只是法则失效。例如 $\lim\limits_{x\to\infty}\dfrac{x+\sin x}{x}=1$，但 $\dfrac{1+\cos x}{1}$ 没有极限。
3. 与等价无穷小代换、有理化、提取非零因子配合使用，往往比一味求导简单。

# 例题

## 例 1：用 Lagrange 定理证明不等式

设 $0<a<b$，证明 $\dfrac{b-a}{b}<\ln\dfrac ba<\dfrac{b-a}{a}$。

### 解

**选函数和区间。** 中间的量 $\ln\dfrac ba=\ln b-\ln a$ 是 $f(x)=\ln x$ 在 $[a,b]$ 上的增量。$f$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，由 Lagrange 定理，存在 $\xi\in(a,b)$ 使

$$\ln b-\ln a=\frac1\xi(b-a).$$

**估计中值点处的导数。** 由 $a<\xi<b$ 得 $\dfrac1b<\dfrac1\xi<\dfrac1a$，两边乘以正数 $b-a$：

$$\frac{b-a}b<\ln\frac ba<\frac{b-a}a.$$

我们并不知道 $\xi$ 的具体位置，只利用了“它在 $a$、$b$ 之间”。取 $a=1$，$b=1+x$ 就得到常用不等式 $\dfrac{x}{1+x}<\ln(1+x)<x$（$x>0$）。

## 例 2：洛必达法则与其他方法配合

求（1）$\lim\limits_{x\to0}\dfrac{x-\sin x}{x^3}$；（2）$\lim\limits_{x\to0^+}x^{\sin x}$。

### 解

**（1）** 这是 $\frac00$ 型。用一次洛必达法则：

$$\lim_{x\to0}\frac{x-\sin x}{x^3}=\lim_{x\to0}\frac{1-\cos x}{3x^2}.$$

此时不必继续求导，用等价无穷小 $1-\cos x\sim\dfrac{x^2}2$ 即得极限 $\dfrac16$。

**（2）** 这是 $0^0$ 型，取对数：$x^{\sin x}=e^{\sin x\ln x}$。指数部分是 $0\cdot\infty$ 型，先用 $\sin x\sim x$ 简化，再把 $x$ 放到分母化为 $\frac\infty\infty$ 型：

$$\lim_{x\to0^+}\sin x\ln x=\lim_{x\to0^+}x\ln x=\lim_{x\to0^+}\frac{\ln x}{1/x}=\lim_{x\to0^+}\frac{1/x}{-1/x^2}=\lim_{x\to0^+}(-x)=0.$$

所以原极限为 $e^0=1$。

## 例 3：构造辅助函数用 Rolle 定理

设 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且 $f(a)=f(b)=0$。证明：对任意实数 $\lambda$，存在 $\xi\in(a,b)$ 使 $f'(\xi)+\lambda f(\xi)=0$。

### 解

**寻找辅助函数。** 希望 $f'+\lambda f$ 成为某个函数导数的一个因子。注意到 $\left(e^{\lambda x}f(x)\right)'=e^{\lambda x}\bigl(f'(x)+\lambda f(x)\bigr)$，而 $e^{\lambda x}$ 恒不为零。

**验证条件。** 令 $g(x)=e^{\lambda x}f(x)$，它在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且 $g(a)=g(b)=0$。

**用 Rolle 定理。** 存在 $\xi\in(a,b)$ 使 $g'(\xi)=e^{\lambda\xi}\bigl(f'(\xi)+\lambda f(\xi)\bigr)=0$，约去 $e^{\lambda\xi}\ne0$ 即得结论。

常见的配对：要证 $\xi f'(\xi)+f(\xi)=0$ 用 $xf(x)$；要证 $f'(\xi)+\lambda f(\xi)=0$ 用 $e^{\lambda x}f(x)$；要证 $\xi f'(\xi)-f(\xi)=0$ 用 $\dfrac{f(x)}x$（要求区间 $[a,b]$ 不含 $0$）。

# 易错点

- 不验证条件就用中值定理。$|x|$ 在 $[-1,1]$ 上端点值相等，却没有导数为零的点，因为它在 $0$ 处不可导。
- 对 $f$ 和 $g$ 分别用 Lagrange 定理，再把两个式子相除来“证明”Cauchy 中值定理。两个中值点 $\xi_1$、$\xi_2$ 一般不相等。
- 对不是未定式的极限用洛必达法则。例如 $\lim\limits_{x\to0}\dfrac{x+1}{x+2}=\dfrac12$，对分子分母求导会得到错误的 $1$。
- 因为 $\lim\dfrac{f'}{g'}$ 不存在就断定原极限不存在。
- 由“$f$ 严格递增”推出“$f'>0$”。可导的严格递增函数允许在个别点导数为零。

# 题库

## [choice] 难度1
函数 $f(x)=x^3$ 在区间 $[0,3]$ 上满足 Lagrange 中值定理的中值点 $\xi$ 等于

- (x) $\sqrt3$
- ( ) $\dfrac32$
- ( ) $1$
- ( ) $2$

### 解析
$\dfrac{f(3)-f(0)}{3-0}=\dfrac{27}3=9$，令 $f'(\xi)=3\xi^2=9$，得 $\xi=\pm\sqrt3$，其中在 $(0,3)$ 内的是 $\sqrt3$。选 $\frac32$ 是想当然地取了区间中点；“中值点总是区间中点”是二次函数的特性，对一般函数不成立。

## [tf] 难度2
Cauchy 中值定理可以这样证明：由 Lagrange 定理，存在 $\xi\in(a,b)$ 使 $f(b)-f(a)=f'(\xi)(b-a)$，$g(b)-g(a)=g'(\xi)(b-a)$，两式相除即得结论。

= 错

### 解析
对 $f$ 用 Lagrange 定理得到的中值点 $\xi_1$ 与对 $g$ 用得到的 $\xi_2$ 一般不同，不能写成同一个 $\xi$。例如在 $[0,1]$ 上取 $f(x)=x^2$、$g(x)=x^3$，则 $\xi_1=\frac12$，$\xi_2=\frac1{\sqrt3}$。Cauchy 中值定理要求的是**同一个** $\xi$，必须构造辅助函数用 Rolle 定理证明。

## [tf] 难度3
若 $f$ 在开区间 $(a,b)$ 内可导，且导函数 $f'$ 在 $(a,b)$ 内有界，则 $f$ 在 $(a,b)$ 上一致连续。

= 对

### 解析
设 $|f'(x)|\le L$。对任意 $x',x''\in(a,b)$，由 Lagrange 定理，$|f(x')-f(x'')|=|f'(\xi)|\,|x'-x''|\le L|x'-x''|$。任给 $\varepsilon>0$，取 $\delta=\frac\varepsilon{L+1}$ 即可。导数有界蕴含 Lipschitz 条件，进而蕴含一致连续。

## [choice] 难度3
关于极限 $\lim\limits_{x\to\infty}\dfrac{x+\sin x}{x}$，下列说法正确的是

- (x) 极限等于 $1$，但不能用洛必达法则求出
- ( ) 极限不存在，因为 $\lim\limits_{x\to\infty}(1+\cos x)$ 不存在
- ( ) 极限等于 $1$，由洛必达法则直接得到
- ( ) 极限等于 $2$

### 解析
直接计算：$\dfrac{x+\sin x}{x}=1+\dfrac{\sin x}x\to1+0=1$。若用洛必达法则，导数之比 $\dfrac{1+\cos x}1$ 在 $x\to\infty$ 时振荡，没有极限，法则的条件“$\lim\frac{f'}{g'}$ 存在”不满足，因而法则失效。但失效不等于原极限不存在：洛必达法则只是充分条件。

## [multi] 难度3
下列函数中，在区间 $[-1,1]$ 上满足 Rolle 定理全部三个条件的有

- (x) $\sqrt{1-x^2}$
- (x) $\cos\pi x$
- ( ) $\sqrt[3]{x^2}$
- ( ) $x^3$

### 解析
$\sqrt{1-x^2}$：在 $[-1,1]$ 上连续，在 $(-1,1)$ 内可导（端点处不可导，但定理不要求），$f(\pm1)=0$，满足。$\cos\pi x$：处处可导，$f(\pm1)=-1$，满足。$\sqrt[3]{x^2}$：$f(\pm1)=1$ 且连续，但在内点 $x=0$ 处差商 $h^{-1/3}$ 无界，不可导，不满足条件（2）。$x^3$：$f(-1)=-1\ne1=f(1)$，不满足条件（3）。

## [fill] 难度3
$\lim\limits_{x\to0}\left(\dfrac1x-\dfrac1{e^x-1}\right)=$ ____

= 1/2

### 解析
这是 $\infty-\infty$ 型，先通分：$\dfrac1x-\dfrac1{e^x-1}=\dfrac{e^x-1-x}{x(e^x-1)}$，成为 $\frac00$ 型。分母用等价无穷小 $e^x-1\sim x$ 换成 $x^2$，再用洛必达法则：

$$\lim_{x\to0}\frac{e^x-1-x}{x^2}=\lim_{x\to0}\frac{e^x-1}{2x}=\frac12.$$

## [choice] 难度4
下列四个定义在 $(-1,1)$ 上的函数中，**不可能**是任何一个函数在 $(-1,1)$ 上的导函数的是

- (x) 符号函数 $\operatorname{sgn}x$（$x>0$ 时为 $1$，$x<0$ 时为 $-1$，$x=0$ 时为 $0$）
- ( ) $g(x)=2x\sin\dfrac1x-\cos\dfrac1x$（$x\ne0$），$g(0)=0$
- ( ) $|x|$
- ( ) $\sqrt[3]{x}$

### 解析
导函数不能有第一类间断点（导数极限定理），并且具有介值性（Darboux 定理）。$\operatorname{sgn}x$ 在 $0$ 处是跳跃间断点，而且只取 $-1,0,1$ 三个值，不具有介值性，所以它不是任何函数的导函数。其余三个都能找到原函数：$g$ 是 $x^2\sin\frac1x$（补充 $0$ 处值为 $0$）的导函数，尽管 $g$ 在 $0$ 处有第二类间断点；$|x|=\left(\frac12x|x|\right)'$；$\sqrt[3]x=\left(\frac34x^{4/3}\right)'$。

## [open] 难度4
证明导数极限定理：设 $f$ 在 $x_0$ 的某邻域 $U$ 内连续，在去心邻域内可导，且 $\lim\limits_{x\to x_0}f'(x)=A$（有限）。则 $f$ 在 $x_0$ 可导，且 $f'(x_0)=A$。

### 解析
先看右导数。任取 $x\in U$，$x>x_0$。$f$ 在 $[x_0,x]$ 上连续，在 $(x_0,x)$ 内可导，由 Lagrange 定理，存在 $\xi_x\in(x_0,x)$ 使

$$\frac{f(x)-f(x_0)}{x-x_0}=f'(\xi_x).$$

当 $x\to x_0^+$ 时，由 $x_0<\xi_x<x$ 得 $\xi_x\to x_0^+$（且 $\xi_x\ne x_0$），而 $\lim\limits_{t\to x_0}f'(t)=A$，所以 $f'(\xi_x)\to A$。严格地说：任给 $\varepsilon>0$，存在 $\delta>0$，当 $0<|t-x_0|<\delta$ 时 $|f'(t)-A|<\varepsilon$；于是当 $0<x-x_0<\delta$ 时 $0<\xi_x-x_0<\delta$，$\left|\frac{f(x)-f(x_0)}{x-x_0}-A\right|<\varepsilon$。故 $f'_+(x_0)=A$。

同理在 $[x,x_0]$ 上用 Lagrange 定理得 $f'_-(x_0)=A$。左右导数相等，所以 $f'(x_0)=A$。

注意证明中用到了 $f$ 在 $x_0$ **连续**这一条件（否则不能在以 $x_0$ 为端点的闭区间上用 Lagrange 定理）。没有它结论不成立：$f(x)=\operatorname{sgn}x$ 在 $x\ne0$ 处 $f'=0$，极限为 $0$，但 $f$ 在 $0$ 处不可导。

## [open] 难度5
证明 Darboux 定理：设 $f$ 在 $[a,b]$ 上可导（端点处指单侧导数），$f'(a)<c<f'(b)$。则存在 $\xi\in(a,b)$ 使 $f'(\xi)=c$。（注意：不假设 $f'$ 连续，所以不能对 $f'$ 用介值定理。）

### 解析
**化归。** 令 $g(x)=f(x)-cx$，则 $g$ 在 $[a,b]$ 上可导，$g'(a)=f'(a)-c<0$，$g'(b)=f'(b)-c>0$。只需证存在 $\xi\in(a,b)$ 使 $g'(\xi)=0$。

**取最小值点。** $g$ 可导故连续，由最值定理，$g$ 在 $[a,b]$ 上某点 $\xi$ 取到最小值。

**最小值点不在端点。** 因为 $g'(a)=\lim\limits_{x\to a^+}\dfrac{g(x)-g(a)}{x-a}<0$，由极限的保号性，存在 $\delta>0$，当 $a<x<a+\delta$ 时 $\dfrac{g(x)-g(a)}{x-a}<0$，即 $g(x)<g(a)$，所以 $a$ 不是最小值点。同理由 $g'(b)>0$，当 $x$ 在 $b$ 左侧附近时 $\dfrac{g(x)-g(b)}{x-b}>0$，分母为负，故 $g(x)<g(b)$，$b$ 也不是最小值点。

**用 Fermat 引理。** 于是 $\xi\in(a,b)$ 是内点，且是极小值点，$g$ 在 $\xi$ 可导，由 Fermat 引理 $g'(\xi)=0$，即 $f'(\xi)=c$。

$f'(a)>c>f'(b)$ 的情形改取最大值点即可。
