---
id: u-ana-fnlim
summary: 用 ε-δ 语言定义函数极限，用 Heine 原理联系数列极限，掌握两个重要极限与无穷小的阶。
---

# 直觉

函数 $f(x)=\dfrac{\sin x}{x}$ 在 $x=0$ 处没有定义，但它的图像在 $0$ 附近稳稳地指向高度 $1$。函数极限关心的正是这件事：**当 $x$ 靠近 $x_0$（但不等于 $x_0$）时，$f(x)$ 靠近谁**。$f$ 在 $x_0$ 这一点取什么值、甚至有没有定义，都与极限无关。

```plot
y = sin(x)/x
x: -12, 12
y: -0.5, 1.3
点: (0, 1) 图像指向这里
```

并不是每个函数都这么“听话”。$\sin\dfrac1x$ 在 $0$ 附近无穷次地在 $-1$ 与 $1$ 之间振荡，不靠近任何一个确定的数，极限不存在。

```plot
y = sin(1/x)
x: -0.4, 0.4
y: -1.3, 1.3
```

另一个问题是“趋于零的快慢”。$x$、$x^2$、$\sin x$、$1-\cos x$ 在 $x\to0$ 时都趋于零，但 $x^2$ 比 $x$ 快得多，$\sin x$ 与 $x$ 几乎一样快。把这种快慢量化，就是无穷小的阶；它让许多极限计算变成“只看主要部分”。

# 讲解

## ε-δ 定义

设 $f$ 在 $x_0$ 的某个去心邻域内有定义，$A$ 是实数。若对任意 $\varepsilon>0$，存在 $\delta>0$，使得当 $0<|x-x_0|<\delta$ 时都有

$$|f(x)-A|<\varepsilon,$$

则称 $x\to x_0$ 时 $f(x)$ 以 $A$ 为极限，记作 $\lim\limits_{x\to x_0}f(x)=A$。

- 条件 $0<|x-x_0|$ 把 $x_0$ 本身排除在外。
- **单侧极限**：把条件改为 $0<x-x_0<\delta$ 得右极限 $f(x_0+0)$，改为 $-\delta<x-x_0<0$ 得左极限 $f(x_0-0)$。$\lim\limits_{x\to x_0}f(x)=A$ 当且仅当左右极限都存在且都等于 $A$。
- **$x\to\infty$**：$\lim\limits_{x\to+\infty}f(x)=A$ 指对任意 $\varepsilon>0$ 存在 $X>0$，当 $x>X$ 时 $|f(x)-A|<\varepsilon$。
- **无穷大**：$\lim\limits_{x\to x_0}f(x)=\infty$ 指对任意 $G>0$ 存在 $\delta>0$，当 $0<|x-x_0|<\delta$ 时 $|f(x)|>G$。此时极限**不存在**，只是借用了极限记号。

## 性质

函数极限具有与数列极限平行的性质：唯一性、**局部**有界性（在 $x_0$ 的某个去心邻域内有界）、局部保号性、保不等式、夹逼定理、四则运算法则。

**复合函数的极限**要小心。设 $\lim\limits_{x\to x_0}g(x)=u_0$，$\lim\limits_{u\to u_0}f(u)=A$。若再满足下列条件之一：

1. 在 $x_0$ 的某去心邻域内 $g(x)\ne u_0$；
2. $f$ 在 $u_0$ 有定义且 $f(u_0)=A$（即 $f$ 在 $u_0$ 连续），

则 $\lim\limits_{x\to x_0}f(g(x))=A$。两个条件都不满足时结论可能不成立（见题库）。

## Heine 归结原理

> **定理** $\lim\limits_{x\to x_0}f(x)=A$ 的充要条件是：对**任意**满足 $x_n\to x_0$、$x_n\ne x_0$ 的数列 $\{x_n\}$，都有 $\lim\limits_{n\to\infty}f(x_n)=A$。

必要性直接由定义得到。充分性用反证法：若 $f(x)\not\to A$，则存在 $\varepsilon_0>0$，对每个 $\delta=\frac1n$ 都能找到 $x_n$ 满足 $0<|x_n-x_0|<\frac1n$ 而 $|f(x_n)-A|\ge\varepsilon_0$，这个数列趋于 $x_0$ 但 $f(x_n)\not\to A$，矛盾。

两种主要用途：

- **证明极限不存在**：找到两个趋于 $x_0$ 的数列，使函数值数列的极限不同（或找到一个使函数值数列发散）。
- **把数列极限的定理搬到函数上**，或者反过来用函数极限求数列极限。

与数列类似，函数极限也有 **Cauchy 准则**：$\lim\limits_{x\to x_0}f(x)$ 存在当且仅当对任意 $\varepsilon>0$ 存在 $\delta>0$，使得去心 $\delta$ 邻域内任意两点 $x',x''$ 都满足 $|f(x')-f(x'')|<\varepsilon$。

## 两个重要极限

$$\lim_{x\to0}\frac{\sin x}{x}=1,\qquad\lim_{x\to\infty}\left(1+\frac1x\right)^x=e.$$

**第一个**：当 $0<x<\frac\pi2$ 时，比较单位圆中三角形、扇形与外切三角形的面积，得 $\sin x<x<\tan x$，于是 $\cos x<\dfrac{\sin x}x<1$。又 $0\le1-\cos x=2\sin^2\dfrac x2\le\dfrac{x^2}2\to0$，由夹逼定理得右极限为 $1$；$\dfrac{\sin x}{x}$ 是偶函数，左极限也是 $1$。

**第二个**：数列情形 $\left(1+\frac1n\right)^n\to e$ 已知。对 $x\ge1$ 令 $n=\lfloor x\rfloor$，则

$$\left(1+\frac1{n+1}\right)^n<\left(1+\frac1x\right)^x<\left(1+\frac1n\right)^{n+1},$$

两端都趋于 $e$。$x\to-\infty$ 时令 $x=-y$ 化归为正的情形。等价写法：$\lim\limits_{t\to0}(1+t)^{1/t}=e$。

由第二个极限和对数、指数函数的连续性可得

$$\lim_{x\to0}\frac{\ln(1+x)}{x}=1,\qquad\lim_{x\to0}\frac{e^x-1}{x}=1,\qquad\lim_{x\to0}\frac{(1+x)^\alpha-1}{x}=\alpha.$$

## 无穷小及其阶

若 $\lim\limits_{x\to x_0}\alpha(x)=0$，称 $\alpha$ 是 $x\to x_0$ 时的**无穷小**。$\lim f(x)=A$ 当且仅当 $f(x)=A+\alpha(x)$，其中 $\alpha$ 是无穷小。无穷小与有界量的乘积仍是无穷小。

设 $\alpha,\beta$ 是同一过程中的无穷小，$\beta\ne0$。

| 条件 | 名称 | 记号 |
| --- | --- | --- |
| $\lim\frac\alpha\beta=0$ | $\alpha$ 是比 $\beta$ 高阶的无穷小 | $\alpha=o(\beta)$ |
| $\lim\frac\alpha\beta=c\ne0$ | 同阶无穷小 | |
| $\lim\frac\alpha\beta=1$ | 等价无穷小 | $\alpha\sim\beta$ |
| $\frac\alpha\beta$ 在去心邻域内有界 | | $\alpha=O(\beta)$ |

若 $\alpha$ 与 $(x-x_0)^k$（$k>0$）同阶，称 $\alpha$ 是 $x\to x_0$ 时的 **$k$ 阶无穷小**。并非任意两个无穷小都能比较：$x\sin\frac1x$ 与 $x$ 之比 $\sin\frac1x$ 没有极限。

**常用等价无穷小**（$x\to0$）：

$$\sin x\sim\tan x\sim\arcsin x\sim\arctan x\sim\ln(1+x)\sim e^x-1\sim x,\qquad1-\cos x\sim\frac{x^2}2,\qquad(1+x)^\alpha-1\sim\alpha x\ (\alpha\ne0).$$

**等价代换定理** 若 $\alpha\sim\alpha_1$，$\beta\sim\beta_1$，且 $\lim\dfrac{\alpha_1}{\beta_1}f(x)$ 存在，则 $\lim\dfrac{\alpha}{\beta}f(x)=\lim\dfrac{\alpha_1}{\beta_1}f(x)$。代换只能对**乘除因子**进行；在加减法中各自代换可能丢掉决定性的高阶项。

# 例题

## 例 1：用 ε-δ 定义证明极限

证明 $\lim\limits_{x\to2}x^2=4$。

### 解

$|x^2-4|=|x-2|\,|x+2|$。因子 $|x-2|$ 可以任意小，需要控制住 $|x+2|$。

**先限制范围。** 要求 $|x-2|<1$，则 $1<x<3$，从而 $|x+2|<5$，于是 $|x^2-4|<5|x-2|$。

**再取 $\delta$。** 任给 $\varepsilon>0$，取 $\delta=\min\left\{1,\dfrac\varepsilon5\right\}$。当 $0<|x-2|<\delta$ 时，$|x^2-4|<5|x-2|<5\cdot\dfrac\varepsilon5=\varepsilon$。证毕。

“先把 $x$ 限制在一个固定的小范围内，再取 $\delta$ 为两者中较小的”是 ε-δ 证明的标准套路。

## 例 2：用 Heine 原理证明极限不存在

证明 $\lim\limits_{x\to0}\sin\dfrac1x$ 不存在。

### 解

取两个都趋于 $0$ 且各项不为 $0$ 的数列：

$$x_n=\frac{1}{n\pi},\qquad x_n'=\frac{1}{2n\pi+\frac\pi2}.$$

则 $\sin\dfrac1{x_n}=\sin n\pi=0\to0$，而 $\sin\dfrac1{x_n'}=\sin\left(2n\pi+\dfrac\pi2\right)=1\to1$。如果极限存在且等于 $A$，由 Heine 原理这两个函数值数列都应收敛于 $A$，但 $0\ne1$，矛盾。所以极限不存在。

## 例 3：等价无穷小代换的正确用法

求 $\lim\limits_{x\to0}\dfrac{\tan x-\sin x}{x^3}$。

### 解

**错误做法**：分子中 $\tan x\sim x$、$\sin x\sim x$，于是分子“等于” $x-x=0$，极限为 $0$。错在对加减项分别代换。

**正确做法**：先把分子化成乘积，

$$\tan x-\sin x=\tan x\,(1-\cos x).$$

现在 $\tan x$ 与 $1-\cos x$ 都是乘积因子，可以代换：$\tan x\sim x$，$1-\cos x\sim\dfrac{x^2}2$。所以

$$\lim_{x\to0}\frac{\tan x-\sin x}{x^3}=\lim_{x\to0}\frac{x\cdot\frac{x^2}{2}}{x^3}=\frac12.$$

这说明 $\tan x-\sin x$ 是 $x$ 的 $3$ 阶无穷小，$\tan x$ 与 $\sin x$ 的差别出现在三次项上。

# 易错点

- 认为 $\lim\limits_{x\to x_0}f(x)$ 与 $f(x_0)$ 有关。定义里的 $0<|x-x_0|$ 明确排除了 $x_0$。
- 把 $\lim\limits_{x\to\infty}\dfrac{\sin x}{x}$ 当成重要极限写成 $1$。这里 $x\to\infty$，分子有界、分母趋于无穷，极限是 $0$。重要极限要求“$\sin$ 里面的量趋于 $0$，且与分母相同”。
- 在加减法中使用等价无穷小代换，例如把 $\tan x-\sin x$ 换成 $x-x$。
- 用 Heine 原理证明极限**存在**时只检验了一个或几个数列。存在性需要对**所有**数列成立；只有证明不存在时才举特殊数列。
- 把“无穷大”与“无界”混为一谈。$x\sin x$ 在 $x\to+\infty$ 时无界，但不是无穷大（在 $x=n\pi$ 处为 $0$）。

# 题库

## [fill] 难度1
$\lim\limits_{x\to0}\dfrac{\sin3x}{x}=$ ____

= 3

### 解析
$\dfrac{\sin3x}{x}=3\cdot\dfrac{\sin3x}{3x}$，令 $t=3x\to0$，$\dfrac{\sin t}t\to1$，所以极限为 $3$。也可用 $\sin3x\sim3x$。

## [choice] 难度2
下列极限中，值等于 $1$ 的是

- (x) $\lim\limits_{x\to\infty}x\sin\dfrac1x$
- ( ) $\lim\limits_{x\to\infty}\dfrac{\sin x}{x}$
- ( ) $\lim\limits_{x\to0}x\sin\dfrac1x$
- ( ) $\lim\limits_{x\to\pi}\dfrac{\sin x}{x}$

### 解析
$x\to\infty$ 时的 $x\sin\frac1x$：令 $t=\frac1x\to0$，化为 $\frac{\sin t}t\to1$。$x\to\infty$ 时的 $\frac{\sin x}x$：$|\sin x|\le1$，$\frac1x\to0$，有界量乘无穷小，极限为 $0$。$x\to0$ 时的 $x\sin\frac1x$ 同理，$\left|x\sin\frac1x\right|\le|x|\to0$。$x\to\pi$ 时的 $\frac{\sin x}x$ 直接代入得 $\frac{\sin\pi}\pi=0$。判断是否是“重要极限”，要看正弦里面的量是否趋于零并与分母一致，而不是看形状。

## [tf] 难度2
若存在一个数列 $\{x_n\}$ 满足 $x_n\to x_0$、$x_n\ne x_0$，且 $\lim\limits_{n\to\infty}f(x_n)=A$，则 $\lim\limits_{x\to x_0}f(x)=A$。

= 错

### 解析
Heine 原理要求对**所有**这样的数列都成立。反例：$f(x)=\sin\frac1x$，$x_0=0$，取 $x_n=\frac1{n\pi}$，则 $f(x_n)=0\to0$，但 $\lim\limits_{x\to0}\sin\frac1x$ 不存在。

## [choice] 难度3
$\lim\limits_{x\to\infty}\left(\dfrac{x+1}{x-1}\right)^x$ 等于

- (x) $e^2$
- ( ) $e$
- ( ) $1$
- ( ) $e^{-2}$

### 解析
$\dfrac{x+1}{x-1}=1+\dfrac{2}{x-1}$。令 $t=\dfrac{x-1}2$，则 $x=2t+1$，原式 $=\left(1+\dfrac1t\right)^{2t+1}=\left[\left(1+\dfrac1t\right)^t\right]^2\left(1+\dfrac1t\right)\to e^2\cdot1=e^2$。认为“底数趋于 $1$，所以极限是 $1$”忽略了指数同时趋于无穷，这是 $1^\infty$ 型未定式。

## [fill] 难度3
当 $x\to0$ 时，$\tan x-\sin x$ 是 $x$ 的 ____ 阶无穷小。

= 3
= 三

### 解析
$\tan x-\sin x=\tan x(1-\cos x)\sim x\cdot\dfrac{x^2}2=\dfrac{x^3}2$，与 $x^3$ 同阶，所以是 $3$ 阶无穷小。

## [multi] 难度3
当 $x\to0$ 时，下列等价关系成立的有

- (x) $\sqrt{1+x}-1\sim\dfrac x2$
- (x) $\ln(1+2x)\sim2x$
- ( ) $1-\cos x\sim x^2$
- ( ) $x^2\sin\dfrac1x\sim x^2$

### 解析
$\sqrt{1+x}-1\sim\frac x2$ 成立：在 $(1+x)^\alpha-1\sim\alpha x$ 中取 $\alpha=\frac12$；或有理化 $\sqrt{1+x}-1=\frac{x}{\sqrt{1+x}+1}$，与 $\frac x2$ 之比趋于 $1$。$\ln(1+2x)\sim2x$ 成立：在 $\ln(1+t)\sim t$ 中令 $t=2x$。$1-\cos x\sim x^2$ 不成立：$\frac{1-\cos x}{x^2}\to\frac12\ne1$，正确的是 $1-\cos x\sim\frac{x^2}2$。$x^2\sin\frac1x\sim x^2$ 不成立：两者之比是 $\sin\frac1x$，没有极限，它们甚至不能比较阶。

## [choice] 难度4
设 $f(u)=\begin{cases}0,&u\ne0,\\1,&u=0,\end{cases}$ $g(x)=x\sin\dfrac1x$（$x\ne0$）。已知 $\lim\limits_{x\to0}g(x)=0$，$\lim\limits_{u\to0}f(u)=0$。则 $\lim\limits_{x\to0}f(g(x))$

- (x) 不存在
- ( ) 等于 $0$
- ( ) 等于 $1$
- ( ) 等于 $\dfrac12$

### 解析
$g(x)=0$ 当且仅当 $\sin\frac1x=0$，即 $x=\frac1{k\pi}$（$k$ 为非零整数）。这些点在 $0$ 的任何去心邻域里都有无穷多个，在这些点上 $f(g(x))=f(0)=1$；在其余点上 $g(x)\ne0$，$f(g(x))=0$。取 $x_n=\frac1{n\pi}$ 得函数值恒为 $1$，取 $x_n'=\frac1{2n\pi+\pi/2}$ 得函数值恒为 $0$，由 Heine 原理极限不存在。这正是复合函数极限定理中“$g(x)\ne u_0$ 或 $f$ 在 $u_0$ 连续”这个条件不能省略的原因；想当然地“代入”会误选 $0$。

## [open] 难度4
设 Dirichlet 函数 $D(x)=\begin{cases}1,&x\in\Q,\\0,&x\notin\Q.\end{cases}$ 令 $f(x)=xD(x)$。证明：$\lim\limits_{x\to0}f(x)=0$；而当 $x_0\ne0$ 时 $\lim\limits_{x\to x_0}f(x)$ 不存在。

### 解析
**在 $0$ 处。** $|f(x)-0|=|x|\,|D(x)|\le|x|$。任给 $\varepsilon>0$，取 $\delta=\varepsilon$，当 $0<|x|<\delta$ 时 $|f(x)|\le|x|<\varepsilon$。所以 $\lim\limits_{x\to0}f(x)=0$。

**在 $x_0\ne0$ 处。** 由有理数与无理数的稠密性，可取有理数列 $r_n\to x_0$（$r_n\ne x_0$）与无理数列 $s_n\to x_0$（$s_n\ne x_0$）：例如在 $\left(x_0,x_0+\frac1n\right)$ 中各取一个有理数和一个无理数。则

$$f(r_n)=r_n\to x_0,\qquad f(s_n)=0\to0.$$

因为 $x_0\ne0$，两个极限不同，由 Heine 原理 $\lim\limits_{x\to x_0}f(x)$ 不存在。

## [open] 难度5
Riemann 函数定义为：当 $x=\dfrac pq$（$q>0$，$p,q$ 为互素整数）时 $R(x)=\dfrac1q$；当 $x$ 为无理数时 $R(x)=0$。证明：对任意实数 $x_0$，$\lim\limits_{x\to x_0}R(x)=0$。

### 解析
任给 $\varepsilon>0$。要使 $|R(x)|\ge\varepsilon$，$x$ 必须是既约分数 $\frac pq$ 且 $\frac1q\ge\varepsilon$，即分母 $q\le\frac1\varepsilon$。

**关键观察：这样的“坏点”在有界区间里只有有限个。** 在区间 $(x_0-1,x_0+1)$ 内，对每个固定的正整数 $q$，形如 $\frac pq$ 的数至多有 $2q+1$ 个；而满足 $q\le\frac1\varepsilon$ 的正整数 $q$ 只有有限个。所以 $(x_0-1,x_0+1)$ 内满足 $R(x)\ge\varepsilon$ 的点只有有限个，记为 $r_1,\dots,r_m$（可能没有）。

**取 $\delta$。** 在这些点中去掉 $x_0$ 本身（如果它在其中），令 $\delta$ 为 $1$ 与其余各点到 $x_0$ 的距离中的最小者；若没有其余的点就取 $\delta=1$。有限个正数的最小值仍是正数，故 $\delta>0$。

**验证。** 当 $0<|x-x_0|<\delta$ 时，$x$ 不是任何一个坏点，所以 $0\le R(x)<\varepsilon$。因此 $\lim\limits_{x\to x_0}R(x)=0$。

注意极限值 $0$ 与 $R(x_0)$ 无关：在无理点处 $R(x_0)=0$ 等于极限，在有理点处 $R(x_0)>0$ 不等于极限。
