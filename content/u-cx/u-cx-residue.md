---
id: u-cx-residue
summary: 闭路积分等于 2πi 乘以围道内各奇点的留数之和；学会求留数，并用它计算三类实积分。
---

# 直觉

绕一个孤立奇点 $a$ 积分一圈，会得到什么？把函数在 $a$ 附近展开成洛朗级数，逐项积分。前面算过：$(z-a)^n$ 绕 $a$ 一圈的积分，除了 $n=-1$ 以外全是零。于是无穷多项里只有 $\dfrac{c_{-1}}{z-a}$ 这一项有贡献，积分等于 $2\pi i\,c_{-1}$。其余各项都被“积掉”了，只有这个系数留了下来，所以叫它**留数**。

围道里有好几个奇点时，用闭路变形把它们各自圈起来，贡献相加。结论是：闭路积分完全由围道内各奇点处的一个数决定。一个看上去要沿整条曲线累加的“全局”量，变成了几个点上的“局部”量之和，积分问题变成了代数问题。

更妙的是它能算**实**积分。像 $\displaystyle\int_{-\infty}^{+\infty}\frac{\dd x}{1+x^4}$、$\displaystyle\int_0^{+\infty}\frac{\cos x}{1+x^2}\,\dd x$ 这样的积分，原函数很难求甚至写不出来。把实轴看作复平面上一条大围道的一部分，再补一段大半圆把它封闭起来；如果半圆弧上的积分随半径增大而趋于零，实轴上的积分就等于 $2\pi i$ 乘以上半平面里的留数之和。

```plot
y = sqrt(9 - x^2)
x: -3.8, 3.8
y: -0.8, 3.6
点: (-3, 0) -R
点: (3, 0) R
点: (0, 1) 奇点
```

# 讲解

## 留数与留数定理

设 $a$ 是 $f$ 的孤立奇点，$f$ 在 $0<|z-a|<\delta$ 内的洛朗展开为 $\sum\limits_{n=-\infty}^{+\infty}c_n(z-a)^n$。称 $(z-a)^{-1}$ 的系数为 $f$ 在 $a$ 处的**留数**：

$$\operatorname{Res}(f,a)=c_{-1}=\frac1{2\pi i}\oint_{|z-a|=\rho}f(z)\,\dd z\qquad(0<\rho<\delta).$$

> **留数定理** 设 $C$ 是简单闭曲线，$f$ 在 $C$ 上解析，在 $C$ 的内部除有限个孤立奇点 $a_1,\dots,a_n$ 外处处解析。则
>
> $$\oint_Cf(z)\,\dd z=2\pi i\sum_{k=1}^n\operatorname{Res}(f,a_k).$$

**证明。** 以每个 $a_k$ 为心作互不相交的小圆 $C_k$。由闭路变形原理，$\displaystyle\oint_Cf\,\dd z=\sum_k\oint_{C_k}f\,\dd z$，而每个小圆上的积分按定义是 $2\pi i\operatorname{Res}(f,a_k)$。

Cauchy 定理（没有奇点）、Cauchy 积分公式和高阶导数公式（一个极点）都是它的特例。

## 留数的计算

| 情形 | 公式 |
| --- | --- |
| 可去奇点 | $\operatorname{Res}(f,a)=0$ |
| $1$ 阶极点 | $\operatorname{Res}(f,a)=\lim\limits_{z\to a}(z-a)f(z)$ |
| $f=\dfrac PQ$，$P$、$Q$ 在 $a$ 解析，$Q(a)=0$，$Q'(a)\ne0$ | $\operatorname{Res}(f,a)=\dfrac{P(a)}{Q'(a)}$ |
| $m$ 阶极点 | $\operatorname{Res}(f,a)=\dfrac1{(m-1)!}\lim\limits_{z\to a}\dfrac{\dd^{m-1}}{\dd z^{m-1}}\bigl[(z-a)^mf(z)\bigr]$ |
| 本性奇点，或求导太繁 | 直接展开洛朗级数，读出 $c_{-1}$ |

**来历。** 若 $a$ 是 $m$ 阶极点，则

$$(z-a)^mf(z)=c_{-m}+c_{-m+1}(z-a)+\cdots+c_{-1}(z-a)^{m-1}+\cdots$$

是一个泰勒级数，$c_{-1}$ 是其中 $(z-a)^{m-1}$ 的系数，求 $m-1$ 阶导数再除以 $(m-1)!$ 就得到它；$m=1$ 时就是第二行。对第三行：$\dfrac{(z-a)P(z)}{Q(z)}=\dfrac{P(z)}{\frac{Q(z)-Q(a)}{z-a}}\to\dfrac{P(a)}{Q'(a)}$。

两点提醒：$m$ 阶极点的公式，在极点的实际阶数**低于** $m$ 时仍然给出正确结果，所以拿不准阶数时可以把 $m$ 取大一些；另一方面，$m$ 较大时求导往往很繁，不如直接展开。

## 第一类：三角有理式在一个周期上的积分

$$I=\int_0^{2\pi}R(\cos\theta,\sin\theta)\,\dd\theta,$$

其中 $R$ 是有理式，在 $[0,2\pi]$ 上分母不为零。令 $z=e^{i\theta}$，当 $\theta$ 从 $0$ 到 $2\pi$ 时，$z$ 沿单位圆逆时针转一圈，并且

$$\cos\theta=\frac{z+z^{-1}}{2},\qquad\sin\theta=\frac{z-z^{-1}}{2i},\qquad\dd\theta=\frac{\dd z}{iz}.$$

于是 $I$ 化为有理函数沿 $|z|=1$ 的积分，等于 $2\pi i$ 乘以**单位圆内**各极点的留数之和。

## 第二类：有理函数在整条实轴上的积分

> 设 $P$、$Q$ 是多项式，$Q$ 在实轴上没有零点，且 $\deg Q\ge\deg P+2$。则
>
> $$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}\,\dd x=2\pi i\sum_{\operatorname{Im}a_k>0}\operatorname{Res}\left(\frac PQ,a_k\right),$$
>
> 求和取遍**上半平面**内的全部极点。

**推导。** 取围道为实轴上的线段 $[-R,R]$ 加上半圆弧 $C_R$：$z=Re^{i\theta}$，$0\le\theta\le\pi$（见直觉中的图）。$R$ 充分大时，围道包住上半平面的全部极点，由留数定理

$$\int_{-R}^R\frac{P(x)}{Q(x)}\,\dd x+\int_{C_R}\frac{P(z)}{Q(z)}\,\dd z=2\pi i\sum\operatorname{Res}.$$

由次数条件，$|z|=R$ 充分大时 $\left|\dfrac{P(z)}{Q(z)}\right|\le\dfrac{K}{R^2}$（$K$ 为常数），而弧长为 $\pi R$，由估值不等式，弧上积分的模不超过 $\dfrac{\pi K}{R}\to0$。令 $R\to+\infty$ 即得。条件 $\deg Q\ge\deg P+2$ 同时保证了反常积分收敛。

## 第三类：带振荡因子的积分

> 设 $a>0$，$P$、$Q$ 是多项式，$Q$ 在实轴上没有零点，且 $\deg Q\ge\deg P+1$。则
>
> $$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}e^{iax}\,\dd x=2\pi i\sum_{\operatorname{Im}a_k>0}\operatorname{Res}\left(\frac{P(z)}{Q(z)}e^{iaz},a_k\right).$$

当 $P$、$Q$ 是实系数多项式时，分别取实部和虚部，就得到含 $\cos ax$ 和 $\sin ax$ 的积分。这里次数只要求相差 $1$，比第二类宽松，靠的是下面的引理。

> **Jordan 引理** 设 $a>0$，$C_R$ 是上半圆弧 $z=Re^{i\theta}$（$0\le\theta\le\pi$）。如果 $g$ 在 $C_R$ 上连续，且 $M(R)=\max\limits_{z\in C_R}|g(z)|\to0$（$R\to+\infty$），那么
>
> $$\lim_{R\to+\infty}\int_{C_R}g(z)e^{iaz}\,\dd z=0.$$

要点是在上半平面 $\left|e^{iaz}\right|=e^{-a\operatorname{Im}z}\le1$，而且离实轴越远衰减越快。由此可见两条注意事项：

- **必须用 $e^{iaz}$，不能用 $\cos az$ 或 $\sin az$。** $\cos az=\dfrac{e^{iaz}+e^{-iaz}}{2}$ 中的 $e^{-iaz}$ 在上半平面指数增长，弧上的积分不趋于零。
- 若 $a<0$，$e^{iaz}$ 在**下**半平面才衰减，要改用下半圆围道，这时围道是顺时针方向，结果多一个负号。

如果被积函数在实轴上有 $1$ 阶极点，就用小半圆弧把它绕开；让小半圆的半径趋于零，同样可以算出积分，$\displaystyle\int_0^{+\infty}\frac{\sin x}{x}\,\dd x=\frac{\pi}{2}$ 就是这样得到的（题库中有一道题专门推导它）。

# 例题

## 例 1：三种求留数的办法

求下列留数：（1）$\operatorname{Res}(\cot z,0)$；（2）$\operatorname{Res}\left(\dfrac{1}{z(z-1)^2},1\right)$；（3）$\operatorname{Res}\left(z^2e^{1/z},0\right)$。

### 解

**（1）用 $\dfrac{P(a)}{Q'(a)}$。** $\cot z=\dfrac{\cos z}{\sin z}$，$Q(z)=\sin z$ 在 $0$ 处为零而 $Q'(0)=\cos0=1\ne0$，所以

$$\operatorname{Res}(\cot z,0)=\frac{\cos0}{\cos0}=1.$$

**（2）用 $2$ 阶极点公式。** $z=1$ 是 $2$ 阶极点，$(z-1)^2f(z)=\dfrac1z$，

$$\operatorname{Res}=\frac1{1!}\lim_{z\to1}\frac{\dd}{\dd z}\left(\frac1z\right)=\lim_{z\to1}\left(-\frac1{z^2}\right)=-1.$$

**（3）展开洛朗级数。** $z=0$ 是本性奇点，没有现成公式。

$$z^2e^{1/z}=z^2\left(1+\frac1z+\frac1{2!\,z^2}+\frac1{3!\,z^3}+\cdots\right)=z^2+z+\frac12+\frac{1}{6z}+\cdots$$

$\dfrac1z$ 的系数是 $\dfrac16$，所以留数为 $\dfrac16$。

## 例 2：三角有理式的积分

计算 $I=\displaystyle\int_0^{2\pi}\frac{\dd\theta}{5+4\cos\theta}$。

### 解

**换元。** 令 $z=e^{i\theta}$，$\cos\theta=\dfrac{z+z^{-1}}{2}$，$\dd\theta=\dfrac{\dd z}{iz}$：

$$5+4\cos\theta=5+2z+\frac2z=\frac{2z^2+5z+2}{z},$$

$$I=\oint_{|z|=1}\frac{z}{2z^2+5z+2}\cdot\frac{\dd z}{iz}=\frac1i\oint_{|z|=1}\frac{\dd z}{(2z+1)(z+2)}.$$

**找单位圆内的极点。** 极点是 $z=-\dfrac12$ 和 $z=-2$，只有 $-\dfrac12$ 在单位圆内，是 $1$ 阶极点。

**求留数。** 用 $\dfrac{P(a)}{Q'(a)}$，$Q(z)=2z^2+5z+2$，$Q'(z)=4z+5$：

$$\operatorname{Res}\left(\frac1{2z^2+5z+2},-\frac12\right)=\frac{1}{4\cdot\left(-\frac12\right)+5}=\frac13.$$

**结果。** $I=\dfrac1i\cdot2\pi i\cdot\dfrac13=\dfrac{2\pi}{3}$。

结果是正实数，与被积函数恒正相符；如果算出虚数或负数，一定是哪里错了。

## 例 3：有理函数的积分

计算 $\displaystyle\int_{-\infty}^{+\infty}\frac{\dd x}{(x^2+1)^2}$。

### 解

**检查条件。** 分母 $4$ 次、分子 $0$ 次，次数差 $4\ge2$；分母在实轴上无零点。可以用第二类的结论。

**上半平面的极点。** $(z^2+1)^2=(z-i)^2(z+i)^2$，上半平面只有 $z=i$，是 $2$ 阶极点。

**求留数。** $(z-i)^2f(z)=\dfrac1{(z+i)^2}$，

$$\operatorname{Res}(f,i)=\lim_{z\to i}\frac{\dd}{\dd z}\frac1{(z+i)^2}=\lim_{z\to i}\frac{-2}{(z+i)^3}=\frac{-2}{(2i)^3}=\frac{-2}{-8i}=\frac1{4i}.$$

**结果。**

$$\int_{-\infty}^{+\infty}\frac{\dd x}{(x^2+1)^2}=2\pi i\cdot\frac1{4i}=\frac{\pi}{2}.$$

## 例 4：带余弦的积分

计算 $\displaystyle\int_0^{+\infty}\frac{\cos x}{x^2+1}\,\dd x$。

### 解

**化成整条实轴上的指数型积分。** 被积函数是偶函数，且 $\cos x=\operatorname{Re}e^{ix}$，所以

$$\int_0^{+\infty}\frac{\cos x}{x^2+1}\,\dd x=\frac12\operatorname{Re}\int_{-\infty}^{+\infty}\frac{e^{ix}}{x^2+1}\,\dd x.$$

**检查条件。** $a=1>0$，分母比分子高 $2$ 次，分母在实轴上无零点，可以用第三类的结论，被积的复函数取 $\dfrac{e^{iz}}{z^2+1}$。

**求留数。** 上半平面的极点只有 $z=i$（$1$ 阶）。用 $\dfrac{P(a)}{Q'(a)}$，$P(z)=e^{iz}$，$Q'(z)=2z$：

$$\operatorname{Res}\left(\frac{e^{iz}}{z^2+1},i\right)=\frac{e^{i\cdot i}}{2i}=\frac{e^{-1}}{2i}.$$

**结果。**

$$\int_{-\infty}^{+\infty}\frac{e^{ix}}{x^2+1}\,\dd x=2\pi i\cdot\frac{e^{-1}}{2i}=\frac{\pi}{e},$$

它本身是实数，所以所求积分等于 $\dfrac12\cdot\dfrac{\pi}{e}=\dfrac{\pi}{2e}$。

# 易错点

- 把围道外的奇点也算进去。留数定理只对围道**内部**的奇点求和；第二、三类实积分只取上半平面的极点。
- 高阶极点套用 $1$ 阶极点的公式 $\lim(z-a)f(z)$。对 $2$ 阶以上的极点，这个极限是 $\infty$。
- 算含 $\cos x$ 的积分时，把 $\cos z$ 直接放进围道积分。应当用 $e^{iz}$，最后再取实部。
- 三角换元后漏掉 $\dd\theta=\dfrac{\dd z}{iz}$ 中的 $\dfrac1{iz}$，或者把单位圆外的极点算了进去。
- 忘记检查次数条件和“实轴上无极点”。条件不满足时，圆弧上的积分未必趋于零，公式不能直接用。

# 题库

## [fill] 难度1
$\operatorname{Res}\left(\dfrac{e^z}{z},0\right)=$ ____

= 1

### 解析
$z=0$ 是 $1$ 阶极点，$\lim\limits_{z\to0}z\cdot\dfrac{e^z}{z}=e^0=1$。也可以由展开式 $\dfrac{e^z}{z}=\dfrac1z+1+\dfrac z2+\cdots$ 直接读出。

## [choice] 难度2
$\operatorname{Res}\left(\dfrac{1}{z^2+1},i\right)$ 等于

- (x) $-\dfrac{i}{2}$
- ( ) $\dfrac{i}{2}$
- ( ) $\dfrac12$
- ( ) $-\dfrac12$

### 解析
$z=i$ 是 $1$ 阶极点。用 $\dfrac{P(a)}{Q'(a)}$：$Q'(z)=2z$，留数为 $\dfrac1{2i}=-\dfrac i2$。把 $\dfrac1{2i}$ 化简成 $\dfrac i2$ 是常见的符号错误（$\dfrac1i=-i$）。

## [fill] 难度2
$\operatorname{Res}\left(\dfrac{\sin z}{z^4},0\right)=$ ____

= -1/6

### 解析
$\dfrac{\sin z}{z^4}=\dfrac1{z^4}\left(z-\dfrac{z^3}{6}+\dfrac{z^5}{120}-\cdots\right)=\dfrac1{z^3}-\dfrac1{6z}+\cdots$，$\dfrac1z$ 的系数是 $-\dfrac16$。这里展开比用 $3$ 阶极点的求导公式快得多。

## [choice] 难度2
$\displaystyle\oint_{|z|=2}\frac{\dd z}{z^2+1}$ 等于

- (x) $0$
- ( ) $\pi$
- ( ) $-\pi$
- ( ) $2\pi i$

### 解析
围道内有两个 $1$ 阶极点 $\pm i$，留数分别为 $\dfrac1{2i}$ 和 $\dfrac1{-2i}$，和为零，所以积分为 $0$。只算 $z=i$ 会得到 $2\pi i\cdot\dfrac1{2i}=\pi$；只算 $z=-i$ 会得到 $-\pi$。

## [choice] 难度3
$\operatorname{Res}\left(\tan z,\dfrac{\pi}{2}\right)$ 等于

- (x) $-1$
- ( ) $1$
- ( ) $0$
- ( ) $\infty$

### 解析
$\tan z=\dfrac{\sin z}{\cos z}$，$\cos z$ 在 $\dfrac{\pi}{2}$ 处是 $1$ 阶零点。用 $\dfrac{P(a)}{Q'(a)}$：$\dfrac{\sin\frac{\pi}{2}}{-\sin\frac{\pi}{2}}=-1$。得到 $1$ 是忘了 $(\cos z)'=-\sin z$ 的负号。$\infty$ 是 $\tan z$ 在极点处的极限，不是留数；留数总是一个有限的复数。

## [fill] 难度3
已知 $\displaystyle\oint_{|z|=1}z\,e^{1/z}\,\dd z=k\pi i$，则 $k=$ ____

= 1

### 解析
$z=0$ 是本性奇点，展开：$z\,e^{1/z}=z\left(1+\dfrac1z+\dfrac1{2z^2}+\cdots\right)=z+1+\dfrac1{2z}+\cdots$，留数为 $\dfrac12$。由留数定理，积分 $=2\pi i\cdot\dfrac12=\pi i$，所以 $k=1$。

## [choice] 难度3
$\displaystyle\int_{-\infty}^{+\infty}\frac{\dd x}{x^2+4}$ 等于

- (x) $\dfrac{\pi}{2}$
- ( ) $\dfrac{\pi}{4}$
- ( ) $\pi$
- ( ) $2\pi$

### 解析
上半平面的极点只有 $z=2i$（$1$ 阶），留数为 $\dfrac{1}{2z}\Big|_{z=2i}=\dfrac1{4i}$，积分 $=2\pi i\cdot\dfrac1{4i}=\dfrac{\pi}{2}$。用原函数验证：$\dfrac12\arctan\dfrac x2\Big|_{-\infty}^{+\infty}=\dfrac{\pi}{2}$。$\dfrac{\pi}{4}$ 是只在 $[0,+\infty)$ 上积分的值。

## [tf] 难度3
设 $f$ 在去心圆盘 $0<|z|<\delta$ 内解析，并且是偶函数（$f(-z)=f(z)$），则 $\operatorname{Res}(f,0)=0$。

= 对

### 解析
设 $f(z)=\sum c_nz^n$。把 $z$ 换成 $-z$：$f(-z)=\sum(-1)^nc_nz^n$。由 $f(-z)=f(z)$ 和洛朗展开的唯一性，$(-1)^nc_n=c_n$，所以 $n$ 为奇数时 $c_n=0$，特别地 $c_{-1}=0$。例如 $\dfrac1{z^2}$、$\dfrac{\cos z}{z^4}$ 在 $0$ 处的留数都是零。

## [tf] 难度3
计算 $\displaystyle\int_{-\infty}^{+\infty}\frac{\cos x}{x^2+1}\,\dd x$ 时，可以对 $\dfrac{\cos z}{z^2+1}$ 使用上半圆围道，因为当半径 $R\to+\infty$ 时它在上半圆弧上的积分趋于零。

= 错

### 解析
$\cos z=\dfrac{e^{iz}+e^{-iz}}{2}$，其中 $e^{-iz}$ 在上半平面的模是 $e^{\operatorname{Im}z}$，指数增长；例如在弧的顶点 $z=iR$ 处 $\cos(iR)=\cosh R$。弧上的积分并不趋于零。正确做法是对 $\dfrac{e^{iz}}{z^2+1}$ 用上半圆围道，算出结果后取实部。

## [choice] 难度4
$\displaystyle\int_0^{2\pi}\frac{\dd\theta}{2+\cos\theta}$ 等于

- (x) $\dfrac{2\pi}{\sqrt3}$
- ( ) $0$
- ( ) $\dfrac{\pi}{\sqrt3}$
- ( ) $\dfrac{2\pi}{3}$

### 解析
令 $z=e^{i\theta}$：$2+\cos\theta=\dfrac{z^2+4z+1}{2z}$，$\dd\theta=\dfrac{\dd z}{iz}$，积分化为 $\dfrac2i\displaystyle\oint_{|z|=1}\dfrac{\dd z}{z^2+4z+1}$。分母的根是 $-2\pm\sqrt3$，只有 $z_1=-2+\sqrt3\approx-0.27$ 在单位圆内，留数为 $\dfrac1{2z_1+4}=\dfrac1{2\sqrt3}$。所以积分 $=\dfrac2i\cdot2\pi i\cdot\dfrac1{2\sqrt3}=\dfrac{2\pi}{\sqrt3}$。如果把圆外的根 $-2-\sqrt3$ 也算进去，两个留数相消得 $0$，但被积函数恒正，积分不可能是零。

## [choice] 难度4
$\displaystyle\int_{-\infty}^{+\infty}\frac{x\sin x}{x^2+1}\,\dd x$ 等于

- (x) $\dfrac{\pi}{e}$
- ( ) $\dfrac{\pi}{2e}$
- ( ) $0$
- ( ) $\pi e$

### 解析
考虑 $\displaystyle\int_{-\infty}^{+\infty}\frac{x\,e^{ix}}{x^2+1}\,\dd x$：分母比分子高 $1$ 次，满足第三类的条件。上半平面的极点 $z=i$ 处，留数为 $\dfrac{z\,e^{iz}}{2z}\Big|_{z=i}=\dfrac{e^{-1}}{2}$，所以这个积分等于 $2\pi i\cdot\dfrac{e^{-1}}{2}=\dfrac{\pi i}{e}$。取虚部得 $\dfrac{\pi}{e}$。$0$ 是它的实部，对应的是 $\displaystyle\int\frac{x\cos x}{x^2+1}\,\dd x$（奇函数）；$\dfrac{\pi}{2e}$ 是只在 $[0,+\infty)$ 上积分的值。

## [open] 难度4
用留数计算 $\displaystyle\int_0^{+\infty}\frac{\dd x}{x^4+1}$。

### 解析
被积函数是偶函数，所以所求积分等于 $\dfrac12\displaystyle\int_{-\infty}^{+\infty}\frac{\dd x}{x^4+1}$。分母 $4$ 次、分子 $0$ 次，在实轴上无零点，满足第二类的条件。

**上半平面的极点。** $z^4=-1=e^{i\pi}$ 的四个根是 $e^{i(\pi+2k\pi)/4}$，在上半平面的是 $z_1=e^{i\pi/4}$ 和 $z_2=e^{3i\pi/4}$，都是 $1$ 阶极点。

**留数。** 用 $\dfrac{P(a)}{Q'(a)}$，$Q'(z)=4z^3$。在极点处 $z^4=-1$，所以 $\dfrac1{4z^3}=\dfrac{z}{4z^4}=-\dfrac z4$：

$$\operatorname{Res}(f,z_1)+\operatorname{Res}(f,z_2)=-\frac14\left(e^{i\pi/4}+e^{3i\pi/4}\right)=-\frac14\cdot\sqrt2\,i=-\frac{\sqrt2}{4}i,$$

这里用到 $e^{i\pi/4}+e^{3i\pi/4}=\dfrac{\sqrt2}{2}(1+i)+\dfrac{\sqrt2}{2}(-1+i)=\sqrt2\,i$。

**结果。**

$$\int_{-\infty}^{+\infty}\frac{\dd x}{x^4+1}=2\pi i\cdot\left(-\frac{\sqrt2}{4}i\right)=\frac{\sqrt2}{2}\pi,\qquad\int_0^{+\infty}\frac{\dd x}{x^4+1}=\frac{\sqrt2}{4}\pi=\frac{\pi}{2\sqrt2}.$$

## [open] 难度5
证明 $\displaystyle\int_0^{+\infty}\frac{\sin x}{x}\,\dd x=\frac{\pi}{2}$。提示：对 $f(z)=\dfrac{e^{iz}}{z}$ 取围道——实轴上的 $[-R,-\varepsilon]$ 和 $[\varepsilon,R]$、上半平面的小半圆弧 $\gamma_\varepsilon$（半径 $\varepsilon$，从 $-\varepsilon$ 到 $\varepsilon$）和大半圆弧 $C_R$（半径 $R$，从 $R$ 到 $-R$）。

### 解析
$f(z)=\dfrac{e^{iz}}{z}$ 只在 $z=0$ 处有奇点，它被小半圆弧挡在围道外面，围道内 $f$ 解析。由 Cauchy 定理，

$$\int_{-R}^{-\varepsilon}\frac{e^{ix}}{x}\,\dd x+\int_{\gamma_\varepsilon}f\,\dd z+\int_\varepsilon^R\frac{e^{ix}}{x}\,\dd x+\int_{C_R}f\,\dd z=0.$$

**实轴上的两段。** 在第一个积分中把 $x$ 换成 $-x$，得 $-\displaystyle\int_\varepsilon^R\frac{e^{-ix}}{x}\,\dd x$。两段合起来是

$$\int_\varepsilon^R\frac{e^{ix}-e^{-ix}}{x}\,\dd x=2i\int_\varepsilon^R\frac{\sin x}{x}\,\dd x.$$

**大半圆弧。** $g(z)=\dfrac1z$ 在 $C_R$ 上的最大模是 $\dfrac1R\to0$，由 Jordan 引理（$a=1>0$），$\displaystyle\int_{C_R}f\,\dd z\to0$。

**小半圆弧。** 把 $f$ 拆成 $\dfrac{e^{iz}}{z}=\dfrac1z+h(z)$，其中 $h(z)=\dfrac{e^{iz}-1}{z}$ 在 $0$ 处是可去奇点，在 $0$ 附近有界，设 $|h|\le K$。$\gamma_\varepsilon$ 的长度是 $\pi\varepsilon$，所以 $\left|\displaystyle\int_{\gamma_\varepsilon}h\,\dd z\right|\le K\pi\varepsilon\to0$。对 $\dfrac1z$：$\gamma_\varepsilon$ 是 $z=\varepsilon e^{i\theta}$，$\theta$ 从 $\pi$ 减小到 $0$（顺时针），$\dfrac{\dd z}{z}=i\,\dd\theta$，

$$\int_{\gamma_\varepsilon}\frac{\dd z}{z}=\int_\pi^0i\,\dd\theta=-\pi i.$$

**取极限。** 令 $R\to+\infty$，$\varepsilon\to0^+$：

$$2i\int_0^{+\infty}\frac{\sin x}{x}\,\dd x-\pi i=0,$$

所以 $\displaystyle\int_0^{+\infty}\frac{\sin x}{x}\,\dd x=\frac{\pi}{2}$。

小半圆弧贡献的 $-\pi i$ 恰好是“$-\dfrac12\cdot2\pi i\cdot\operatorname{Res}(f,0)$”：绕 $1$ 阶极点转半圈，得到半个留数。
