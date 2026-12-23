---
id: u-ana-ftc
summary: 变上限积分的求导与牛顿-莱布尼茨公式把微分和积分联系起来，并用于计算面积、弧长与体积。
---

# 直觉

定积分是“无穷多个小矩形面积之和的极限”，导数是“差商的极限”。两者的定义毫无相似之处，却恰好互为逆运算，这是微积分最重要的发现。

设想用一根竖线从 $a$ 出发向右扫过曲线 $y=f(t)$ 下方的区域，扫到 $x$ 时已扫过的面积记作 $\Phi(x)$。竖线再向右移动一小段 $h$，新增的面积是一个宽 $h$、高约 $f(x)$ 的细条，所以 $\Phi(x+h)-\Phi(x)\approx f(x)h$，即 **面积函数的变化率就是曲线的高度**：$\Phi'(x)=f(x)$。

下图中 $y=\cos x$ 是被积函数，$y=\sin x$ 是它从 $0$ 开始的面积函数 $\int_0^x\cos t\,\dd t$：$\cos x$ 为正时面积函数上升，$\cos x$ 过零时面积函数达到顶点，$\cos x$ 为负时面积函数下降。

```plot
y = cos(x)
y = sin(x)
x: 0, 6.3
y: -1.3, 1.3
```

一旦知道“求面积”是“求导”的逆运算，计算定积分就不必再做分割求和，只要找到一个原函数，在两个端点取值相减。

# 讲解

## 变上限积分

设 $f$ 在 $[a,b]$ 上可积，定义

$$\Phi(x)=\int_a^xf(t)\,\dd t,\qquad x\in[a,b].$$

> **定理 1** $\Phi$ 在 $[a,b]$ 上连续。

因为 $f$ 有界，设 $|f|\le M$，则 $|\Phi(x+h)-\Phi(x)|=\left|\int_x^{x+h}f\right|\le M|h|$。

> **定理 2（微积分基本定理）** 若 $f$ 在点 $x_0\in[a,b]$ 连续，则 $\Phi$ 在 $x_0$ 可导，且 $\Phi'(x_0)=f(x_0)$。特别地，若 $f$ 在 $[a,b]$ 上连续，则 $\Phi$ 是 $f$ 的一个原函数。

**证明**

$$\left|\frac{\Phi(x_0+h)-\Phi(x_0)}{h}-f(x_0)\right|=\left|\frac1h\int_{x_0}^{x_0+h}\bigl(f(t)-f(x_0)\bigr)\dd t\right|\le\sup_{|t-x_0|\le|h|}|f(t)-f(x_0)|,$$

由 $f$ 在 $x_0$ 连续，右端当 $h\to0$ 时趋于 $0$。

这就证明了**连续函数必有原函数**。结合链式法则，若 $u,v$ 可导、$f$ 连续，则

$$\frac{\dd}{\dd x}\int_{u(x)}^{v(x)}f(t)\,\dd t=f(v(x))\,v'(x)-f(u(x))\,u'(x).$$

## 牛顿-莱布尼茨公式

> **定理 3** 设 $f$ 在 $[a,b]$ 上可积，$F$ 在 $[a,b]$ 上连续，且在 $(a,b)$ 内 $F'(x)=f(x)$。则
> $$\int_a^bf(x)\,\dd x=F(b)-F(a)=F(x)\Big|_a^b.$$

**证明** 对任意分割，在每个小区间上用 Lagrange 中值定理：

$$F(b)-F(a)=\sum_{i=1}^n\bigl(F(x_i)-F(x_{i-1})\bigr)=\sum_{i=1}^nf(\xi_i)\Delta x_i.$$

右边是 $f$ 的一个 Riemann 和，令 $\|P\|\to0$，由 $f$ 可积知它趋于 $\int_a^bf$。

注意定理并不要求 $f$ 连续，但要求两件事：$f$ 可积；$F$ 在**整个区间**上是 $f$ 的原函数（端点处只需 $F$ 连续）。“可积”与“有原函数”是两个互不包含的条件：

- 可积但没有原函数：有跳跃间断点的阶梯函数；
- 有原函数但不可积：$F(x)=x^2\sin\dfrac1{x^2}$（$F(0)=0$）处处可导，但 $F'$ 在 $0$ 附近无界。

## 定积分的换元法与分部积分法

> **换元** 设 $f$ 连续，$\varphi$ 在 $[\alpha,\beta]$ 上有连续导数，$\varphi(\alpha)=a$，$\varphi(\beta)=b$，且 $\varphi$ 的值域在 $f$ 的定义区间内。则
> $$\int_a^bf(x)\,\dd x=\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\dd t.$$

与不定积分不同：**换元必换限**，换完后不必代回原变量。

> **分部** 设 $u,v$ 在 $[a,b]$ 上有连续导数，则 $\int_a^bu\,\dd v=uv\Big|_a^b-\int_a^bv\,\dd u$。

几个常用结论（$f$ 连续）：

- 对称区间：$f$ 为奇函数时 $\int_{-a}^af=0$；$f$ 为偶函数时 $\int_{-a}^af=2\int_0^af$。
- 周期函数：若 $f$ 以 $T$ 为周期，则 $\int_a^{a+T}f=\int_0^Tf$ 与 $a$ 无关。
- $\int_0^{\pi/2}f(\sin x)\,\dd x=\int_0^{\pi/2}f(\cos x)\,\dd x$。
- **Wallis 公式**：$I_n=\int_0^{\pi/2}\sin^nx\,\dd x$ 满足 $I_n=\dfrac{n-1}nI_{n-2}$，$I_0=\dfrac\pi2$，$I_1=1$。

## 积分的几何应用：微元法

把所求的量 $Q$ 看成分布在区间 $[a,b]$ 上，写出小段 $[x,x+\dd x]$ 上的近似值 $\dd Q=q(x)\,\dd x$（误差是 $\dd x$ 的高阶无穷小），则 $Q=\int_a^bq(x)\,\dd x$。

**平面图形的面积**

| 描述方式 | 面积公式 |
| --- | --- |
| 直角坐标，曲线 $y=f(x)$ 与 $y=g(x)$ 之间，$a\le x\le b$ | $\int_a^b|f(x)-g(x)|\,\dd x$ |
| 极坐标，$r=r(\theta)$，$\alpha\le\theta\le\beta$ | $\dfrac12\int_\alpha^\beta r^2(\theta)\,\dd\theta$ |

**曲线的弧长**（要求导数连续）

| 描述方式 | 弧长公式 |
| --- | --- |
| $y=f(x)$，$a\le x\le b$ | $\int_a^b\sqrt{1+f'(x)^2}\,\dd x$ |
| 参数方程 $x=x(t)$，$y=y(t)$，$\alpha\le t\le\beta$ | $\int_\alpha^\beta\sqrt{x'(t)^2+y'(t)^2}\,\dd t$ |
| 极坐标 $r=r(\theta)$，$\alpha\le\theta\le\beta$ | $\int_\alpha^\beta\sqrt{r^2+r'^2}\,\dd\theta$ |

**体积**

- 已知平行截面面积 $A(x)$：$V=\int_a^bA(x)\,\dd x$。
- 曲线 $y=f(x)\ge0$（$a\le x\le b$）下方的区域绕 $x$ 轴旋转：$V=\pi\int_a^bf(x)^2\,\dd x$。
- 同一区域（$0\le a<b$）绕 $y$ 轴旋转（柱壳法）：$V=2\pi\int_a^bxf(x)\,\dd x$。

# 例题

## 例 1：变上限积分的求导

求 $\lim\limits_{x\to0}\dfrac{\int_0^{x^2}\sin t\,\dd t}{x^4}$。

### 解

$x\to0$ 时分子的积分上限趋于 $0$，分子趋于 $0$，这是 $\frac00$ 型。用洛必达法则，分子是上限为 $x^2$ 的变上限积分，求导时要乘以上限的导数：

$$\frac{\dd}{\dd x}\int_0^{x^2}\sin t\,\dd t=\sin(x^2)\cdot2x.$$

于是

$$\lim_{x\to0}\frac{\int_0^{x^2}\sin t\,\dd t}{x^4}=\lim_{x\to0}\frac{2x\sin(x^2)}{4x^3}=\lim_{x\to0}\frac{\sin(x^2)}{2x^2}=\frac12.$$

## 例 2：利用对称性的换元

计算 $I=\int_0^\pi\dfrac{x\sin x}{1+\cos^2x}\,\dd x$。

### 解

被积函数的原函数不容易求，但积分区间关于 $\dfrac\pi2$ 对称，试作换元 $x=\pi-t$。此时 $\dd x=-\dd t$，$x$ 从 $0$ 到 $\pi$ 对应 $t$ 从 $\pi$ 到 $0$，$\sin(\pi-t)=\sin t$，$\cos^2(\pi-t)=\cos^2t$：

$$I=\int_\pi^0\frac{(\pi-t)\sin t}{1+\cos^2t}(-\dd t)=\int_0^\pi\frac{(\pi-t)\sin t}{1+\cos^2t}\,\dd t=\pi\int_0^\pi\frac{\sin t}{1+\cos^2t}\,\dd t-I.$$

所以

$$2I=\pi\int_0^\pi\frac{\sin t}{1+\cos^2t}\,\dd t=-\pi\arctan(\cos t)\Big|_0^\pi=-\pi\left(-\frac\pi4-\frac\pi4\right)=\frac{\pi^2}2,$$

$I=\dfrac{\pi^2}4$。一般地，$\int_0^\pi xf(\sin x)\,\dd x=\dfrac\pi2\int_0^\pi f(\sin x)\,\dd x$。

## 例 3：心形线的面积与周长

心形线的极坐标方程为 $r=a(1+\cos\theta)$（$a>0$，$0\le\theta\le2\pi$）。求它围成的面积和它的全长。

### 解

**面积。**

$$A=\frac12\int_0^{2\pi}a^2(1+\cos\theta)^2\,\dd\theta=\frac{a^2}2\int_0^{2\pi}\left(1+2\cos\theta+\cos^2\theta\right)\dd\theta=\frac{a^2}2(2\pi+0+\pi)=\frac32\pi a^2.$$

**弧长。** $r'=-a\sin\theta$，

$$r^2+r'^2=a^2\left[(1+\cos\theta)^2+\sin^2\theta\right]=a^2(2+2\cos\theta)=4a^2\cos^2\frac\theta2.$$

开方时要加绝对值：$\sqrt{r^2+r'^2}=2a\left|\cos\dfrac\theta2\right|$。在 $[0,\pi]$ 上 $\cos\dfrac\theta2\ge0$，在 $[\pi,2\pi]$ 上 $\cos\dfrac\theta2\le0$，由对称性

$$L=2\int_0^\pi2a\cos\frac\theta2\,\dd\theta=4a\cdot2\sin\frac\theta2\Big|_0^\pi=8a.$$

如果忘记绝对值，直接算 $\int_0^{2\pi}2a\cos\dfrac\theta2\,\dd\theta$ 会得到 $0$。

# 易错点

- 被积函数在区间内有无界点时照搬牛顿-莱布尼茨公式。例如 $\int_{-1}^1\dfrac{\dd x}{x^2}$ 写成 $-\dfrac1x\Big|_{-1}^1=-2$：正的函数积出负数，原因是 $-\dfrac1x$ 在 $0$ 处不是原函数，被积函数也不可积。
- 变限积分求导时漏乘上、下限的导数；或者被积函数里含有 $x$ 时直接代入。例如 $\dfrac{\dd}{\dd x}\int_0^x(x-t)f(t)\,\dd t$ 应先拆成 $x\int_0^xf(t)\,\dd t-\int_0^xtf(t)\,\dd t$ 再求导。
- 定积分换元后不换积分限。
- 开平方不加绝对值，如把 $\sqrt{1-\sin^2x}$ 写成 $\cos x$ 而不是 $|\cos x|$。
- 求面积时写成 $\left|\int_a^b(f-g)\right|$。两条曲线交叉时，正负部分会相互抵消，应当是 $\int_a^b|f-g|$。

# 题库

## [fill] 难度1
设 $F(x)=\int_0^x\cos(t^2)\,\dd t$，则 $F'(0)=$ ____

= 1

### 解析
被积函数 $\cos(t^2)$ 连续，由微积分基本定理 $F'(x)=\cos(x^2)$，所以 $F'(0)=\cos0=1$。虽然 $\cos(t^2)$ 的原函数不是初等函数，$F$ 的导数却可以直接写出。

## [choice] 难度2
$\dfrac{\dd}{\dd x}\int_x^{x^2}e^{-t^2}\,\dd t$ 等于

- (x) $2xe^{-x^4}-e^{-x^2}$
- ( ) $e^{-x^4}-e^{-x^2}$
- ( ) $2xe^{-x^4}$
- ( ) $2xe^{-x^4}+e^{-x^2}$

### 解析
由公式 $\dfrac{\dd}{\dd x}\int_{u(x)}^{v(x)}f(t)\,\dd t=f(v)v'-f(u)u'$，取 $v=x^2$，$u=x$，$f(t)=e^{-t^2}$：上限贡献 $e^{-(x^2)^2}\cdot2x=2xe^{-x^4}$，下限贡献 $-e^{-x^2}\cdot1$。“$e^{-x^4}-e^{-x^2}$”漏乘了上限的导数 $2x$；“$2xe^{-x^4}$”漏掉了下限的贡献；“$2xe^{-x^4}+e^{-x^2}$”把下限项的符号写反了。

## [tf] 难度2
因为 $\left(-\dfrac1x\right)'=\dfrac1{x^2}$，所以 $\int_{-1}^1\dfrac{\dd x}{x^2}=-\dfrac1x\Big|_{-1}^1=-2$。

= 错

### 解析
$\dfrac1{x^2}$ 在 $x=0$ 附近无界，在 $[-1,1]$ 上不是 Riemann 可积的；$-\dfrac1x$ 在 $0$ 处没有定义，也不是 $[-1,1]$ 上的原函数。牛顿-莱布尼茨公式的条件不满足。结果的荒谬（正函数的积分为负）本身就是警告。把它当作反常积分来看，它发散到 $+\infty$。

## [choice] 难度3
$\int_0^\pi\sqrt{1-\sin^2x}\,\dd x$ 等于

- (x) $2$
- ( ) $0$
- ( ) $1$
- ( ) $\pi$

### 解析
$\sqrt{1-\sin^2x}=\sqrt{\cos^2x}=|\cos x|$。在 $\left[0,\frac\pi2\right]$ 上 $\cos x\ge0$，在 $\left[\frac\pi2,\pi\right]$ 上 $\cos x\le0$，所以

$$\int_0^\pi|\cos x|\,\dd x=\int_0^{\pi/2}\cos x\,\dd x-\int_{\pi/2}^\pi\cos x\,\dd x=1+1=2.$$

不加绝对值直接算 $\int_0^\pi\cos x\,\dd x$ 会得到 $0$。

## [fill] 难度3
$\lim\limits_{x\to0}\dfrac{\int_0^x\left(e^{t^2}-1\right)\dd t}{x^3}=$ ____

= 1/3

### 解析
$\frac00$ 型，用洛必达法则，分子的导数是 $e^{x^2}-1$：

$$\lim_{x\to0}\frac{e^{x^2}-1}{3x^2}=\lim_{x\to0}\frac{x^2}{3x^2}=\frac13,$$

其中用了 $e^u-1\sim u$（$u=x^2\to0$）。

## [choice] 难度3
由曲线 $y=\sqrt x$、直线 $x=1$ 与 $x$ 轴围成的平面区域绕 $x$ 轴旋转一周，所得旋转体的体积是

- (x) $\dfrac\pi2$
- ( ) $\dfrac{4\pi}5$
- ( ) $\dfrac{2\pi}3$
- ( ) $\dfrac\pi3$

### 解析
垂直于 $x$ 轴的截面是半径为 $\sqrt x$ 的圆盘，面积 $\pi x$，所以 $V=\pi\int_0^1(\sqrt x)^2\,\dd x=\pi\int_0^1x\,\dd x=\dfrac\pi2$。$\dfrac{4\pi}5$ 是同一区域绕 $y$ 轴旋转的体积（$2\pi\int_0^1x\sqrt x\,\dd x$）；$\dfrac{2\pi}3$ 是把截面半径误用成 $\sqrt x$ 的一次方，算了 $\pi\int_0^1\sqrt x\,\dd x$。

## [multi] 难度4
关于“可积”与“有原函数”，下列命题正确的有

- (x) 若 $f$ 在 $[a,b]$ 上连续，则 $\Phi(x)=\int_a^xf(t)\,\dd t$ 是 $f$ 在 $[a,b]$ 上的一个原函数
- (x) 若 $f$ 在 $[a,b]$ 上可积，则 $\Phi(x)=\int_a^xf(t)\,\dd t$ 在 $[a,b]$ 上连续
- ( ) 若 $f$ 在 $[a,b]$ 上可积，则 $f$ 在 $[a,b]$ 上必有原函数
- ( ) 若 $f$ 在 $[a,b]$ 上有原函数，则 $f$ 在 $[a,b]$ 上必可积

### 解析
“$f$ 连续则 $\Phi$ 是原函数”是定理 2，“$f$ 可积则 $\Phi$ 连续”是定理 1。“可积必有原函数”错：$[-1,1]$ 上的符号函数可积（只有一个间断点），但它有跳跃间断点，不可能是导函数。“有原函数必可积”错：$F(x)=x^2\sin\frac1{x^2}$（$F(0)=0$）在 $[-1,1]$ 上处处可导，$f=F'$ 有原函数 $F$；但 $x\ne0$ 时 $f(x)=2x\sin\frac1{x^2}-\frac2x\cos\frac1{x^2}$ 在 $0$ 附近无界，不可积。

## [open] 难度4
设 $I_n=\int_0^{\pi/2}\sin^nx\,\dd x$。证明当 $n\ge2$ 时 $I_n=\dfrac{n-1}nI_{n-2}$，并求 $I_4$ 与 $I_5$。

### 解析
**递推。** 分部积分，取 $u=\sin^{n-1}x$，$\dd v=\sin x\,\dd x$：

$$I_n=-\sin^{n-1}x\cos x\Big|_0^{\pi/2}+(n-1)\int_0^{\pi/2}\sin^{n-2}x\cos^2x\,\dd x.$$

边界项在两端都为零（$\cos\frac\pi2=0$，$\sin0=0$，这里用到 $n\ge2$）。再用 $\cos^2x=1-\sin^2x$：

$$I_n=(n-1)(I_{n-2}-I_n)\ \Longrightarrow\ I_n=\frac{n-1}nI_{n-2}.$$

**初值。** $I_0=\int_0^{\pi/2}\dd x=\dfrac\pi2$，$I_1=\int_0^{\pi/2}\sin x\,\dd x=1$。

**计算。**

$$I_4=\frac34\cdot\frac12\cdot I_0=\frac34\cdot\frac12\cdot\frac\pi2=\frac{3\pi}{16},\qquad I_5=\frac45\cdot\frac23\cdot I_1=\frac8{15}.$$

一般地，$n$ 为偶数时 $I_n=\dfrac{(n-1)!!}{n!!}\cdot\dfrac\pi2$，$n$ 为奇数时 $I_n=\dfrac{(n-1)!!}{n!!}$。

## [open] 难度5
设 $f$ 在 $[a,b]$ 上有连续的导数，且 $f(a)=0$。证明

$$\int_a^bf(x)^2\,\dd x\le\frac{(b-a)^2}2\int_a^bf'(x)^2\,\dd x.$$

（可以使用 Cauchy–Schwarz 不等式：$\left(\int_a^buv\right)^2\le\int_a^bu^2\cdot\int_a^bv^2$。）

### 解析
**Cauchy–Schwarz 不等式的由来。** 对任意实数 $\lambda$，$\int_a^b(u+\lambda v)^2\ge0$，即关于 $\lambda$ 的二次式 $\lambda^2\int v^2+2\lambda\int uv+\int u^2\ge0$ 恒成立，判别式非正，即得不等式（$\int v^2=0$ 的情形单独验证）。

**用牛顿-莱布尼茨公式表示 $f$。** 因为 $f(a)=0$ 且 $f'$ 连续，对 $x\in[a,b]$，

$$f(x)=f(x)-f(a)=\int_a^xf'(t)\,\dd t=\int_a^x1\cdot f'(t)\,\dd t.$$

**逐点估计。** 在 $[a,x]$ 上对 $u=1$、$v=f'$ 用 Cauchy–Schwarz 不等式：

$$f(x)^2\le\int_a^x1^2\,\dd t\cdot\int_a^xf'(t)^2\,\dd t\le(x-a)\int_a^bf'(t)^2\,\dd t.$$

第二个不等号是因为 $f'^2\ge0$，把积分上限从 $x$ 扩大到 $b$ 不会变小。

**再对 $x$ 积分。** 右边的 $\int_a^bf'^2$ 是常数，

$$\int_a^bf(x)^2\,\dd x\le\int_a^b(x-a)\,\dd x\cdot\int_a^bf'(t)^2\,\dd t=\frac{(b-a)^2}2\int_a^bf'(t)^2\,\dd t.$$

证毕。这类“用导数的积分控制函数本身的积分”的不等式（Poincaré 型不等式）在微分方程中十分常用。
