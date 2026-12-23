---
id: u-ana-fourier
summary: 用三角函数系的正交性把周期函数展开成傅里叶级数，掌握系数公式、收敛定理与 Parseval 等式。
---

# 直觉

一个和弦由几个纯音叠加而成，耳朵能把它们分辨出来。Fourier 的想法是把这件事推到极致：**任何周期函数都可以分解成一系列频率成整数倍的正弦波、余弦波的叠加**，哪怕这个函数有棱角、有跳跃。（“任何”二字说得太满：函数要满足一定的条件，“叠加”的含义也要说清楚，这正是后面收敛定理的内容。）

这个想法在当时很难让人接受：光滑的正弦曲线怎么可能叠出一个带间断的“方波”？下图给出了回答。方波在 $(0,\pi)$ 上取 $1$、在 $(-\pi,0)$ 上取 $-1$；另外三条曲线分别是它的 Fourier 级数的前 $1$、$3$、$5$ 项之和。项数越多，越贴近方波；在跳跃点处，叠加的结果总是经过上下两个值的正中间。

```plot
y = sign(sin(x))
y = (4/pi)sin(x)
y = (4/pi)(sin(x) + sin(3x)/3 + sin(5x)/5)
y = (4/pi)(sin(x) + sin(3x)/3 + sin(5x)/5 + sin(7x)/7 + sin(9x)/9)
x: -3.14, 3.14
y: -1.5, 1.5
```

与幂级数相比，Fourier 级数对函数的要求低得多（不需要可导，甚至不需要连续），而且每个系数由整个周期上的积分决定，反映的是函数的整体形状。能把每个频率的“分量”单独提取出来，靠的是三角函数系的**正交性**。

# 讲解

## 三角函数系的正交性

函数系 $1,\cos x,\sin x,\cos2x,\sin2x,\dots$ 中，任意两个不同函数的乘积在 $[-\pi,\pi]$ 上的积分为零：

$$\int_{-\pi}^\pi\cos mx\cos nx\,\dd x=\int_{-\pi}^\pi\sin mx\sin nx\,\dd x=0\ (m\ne n),\qquad\int_{-\pi}^\pi\sin mx\cos nx\,\dd x=0.$$

而每个函数与自身的乘积的积分为

$$\int_{-\pi}^\pi1^2\,\dd x=2\pi,\qquad\int_{-\pi}^\pi\cos^2nx\,\dd x=\int_{-\pi}^\pi\sin^2nx\,\dd x=\pi\quad(n\ge1).$$

这些都可以由积化和差公式直接验证。把 $\int_{-\pi}^\pi fg$ 看作函数的“内积”，三角函数系就是一组两两垂直的“向量”。

## Fourier 系数与 Fourier 级数

假设 $f(x)=\dfrac{a_0}2+\sum\limits_{n=1}^\infty(a_n\cos nx+b_n\sin nx)$ 且右边一致收敛。两边乘以 $\cos mx$ 并在 $[-\pi,\pi]$ 上逐项积分，由正交性，右边只剩下第 $m$ 项。由此得到 **Euler–Fourier 公式**：

$$a_n=\frac1\pi\int_{-\pi}^\pi f(x)\cos nx\,\dd x\ (n\ge0),\qquad b_n=\frac1\pi\int_{-\pi}^\pi f(x)\sin nx\,\dd x\ (n\ge1).$$

常数项写成 $\dfrac{a_0}2$，是为了让 $a_0$ 也符合统一的公式；$\dfrac{a_0}2$ 就是 $f$ 在一个周期上的平均值。

反过来，对任何以 $2\pi$ 为周期、在 $[-\pi,\pi]$ 上可积（本节的“可积”都指 Riemann 可积，因而 $f$ 有界）的函数 $f$，都可以用上述公式算出 $a_n,b_n$，写出它的 **Fourier 级数**

$$f(x)\sim\frac{a_0}2+\sum_{n=1}^\infty(a_n\cos nx+b_n\sin nx).$$

记号“$\sim$”只表示“右边是由 $f$ 生成的级数”，它是否收敛、是否收敛到 $f(x)$，需要另外的定理。

**奇偶性**

- $f$ 为偶函数：$b_n=0$，$a_n=\dfrac2\pi\int_0^\pi f(x)\cos nx\,\dd x$，得到**余弦级数**；
- $f$ 为奇函数：$a_n=0$，$b_n=\dfrac2\pi\int_0^\pi f(x)\sin nx\,\dd x$，得到**正弦级数**。

对只定义在 $[0,\pi]$ 上的函数，可以先作偶延拓或奇延拓，分别展开成余弦级数或正弦级数。

**一般周期** 若 $f$ 以 $2l$ 为周期，则

$$f(x)\sim\frac{a_0}2+\sum_{n=1}^\infty\left(a_n\cos\frac{n\pi x}l+b_n\sin\frac{n\pi x}l\right),\quad a_n=\frac1l\int_{-l}^lf(x)\cos\frac{n\pi x}l\,\dd x,\quad b_n=\frac1l\int_{-l}^lf(x)\sin\frac{n\pi x}l\,\dd x.$$

## 收敛定理

称 $f$ 在 $[a,b]$ 上**分段光滑**，如果除有限个点外 $f$ 可导且 $f'$ 连续，并且在这有限个点处 $f$ 与 $f'$ 的左右极限都存在。

> **收敛定理** 设 $f$ 以 $2\pi$ 为周期，在 $[-\pi,\pi]$ 上分段光滑。则 $f$ 的 Fourier 级数在每一点 $x$ 处都收敛，且和为
> $$\frac{f(x+0)+f(x-0)}2.$$

于是：在 $f$ 的连续点处，级数收敛于 $f(x)$；在跳跃间断点处，收敛于左右极限的平均值，与 $f$ 在该点的取值无关。对由 $(-\pi,\pi]$ 上的表达式周期延拓得到的函数，端点 $x=\pm\pi$ 处的和是 $\dfrac{f(-\pi+0)+f(\pi-0)}2$。

关于条件的几点说明：

- 仅有连续性是**不够**的：存在连续的周期函数，其 Fourier 级数在某些点发散。
- 若 $f$ 连续且分段光滑，则它的 Fourier 级数**一致收敛**于 $f$。
- 函数越光滑，系数衰减越快：有跳跃时系数一般是 $\dfrac1n$ 的量级；连续而有折角时是 $\dfrac1{n^2}$ 的量级。
- 在跳跃点附近，部分和总会“冲过头”，超出量约为跳跃幅度的 $9\%$，并不随项数增加而消失，这称为 **Gibbs 现象**。

## Bessel 不等式与 Parseval 等式

设 $f$ 在 $[-\pi,\pi]$ 上可积，$S_n$ 是 Fourier 级数的前 $n$ 阶部分和。利用正交性计算可得

$$\frac1\pi\int_{-\pi}^\pi\bigl(f(x)-S_n(x)\bigr)^2\dd x=\frac1\pi\int_{-\pi}^\pi f(x)^2\,\dd x-\left[\frac{a_0^2}2+\sum_{k=1}^n(a_k^2+b_k^2)\right]\ge0.$$

> **Bessel 不等式** $\dfrac{a_0^2}2+\sum\limits_{n=1}^\infty(a_n^2+b_n^2)\le\dfrac1\pi\int_{-\pi}^\pi f(x)^2\,\dd x$。

特别地 $\sum(a_n^2+b_n^2)$ 收敛，所以 $a_n\to0$，$b_n\to0$（**Riemann–Lebesgue 引理**）。

> **Parseval 等式** 对 $[-\pi,\pi]$ 上的任何可积函数 $f$，
> $$\frac{a_0^2}2+\sum_{n=1}^\infty(a_n^2+b_n^2)=\frac1\pi\int_{-\pi}^\pi f(x)^2\,\dd x.$$

Bessel 不等式和 Parseval 等式都要用到 $\int_{-\pi}^\pi f^2$：Riemann 可积函数有界，$f^2$ 自动可积；如果改用允许 $f$ 无界的更一般的积分，就必须另外假设 $f^2$ 可积。

Parseval 等式等价于 $\int_{-\pi}^\pi(f-S_n)^2\to0$，即 Fourier 级数总是在“平方平均”的意义下收敛于 $f$，哪怕它在个别点不收敛。可以把它看作无穷维的勾股定理：“向量” $f$ 的长度平方等于各正交分量的平方和。另外，在所有 $n$ 阶三角多项式中，$S_n$ 是使 $\int_{-\pi}^\pi(f-T_n)^2$ 最小的那一个（最佳平方逼近）。

## 逐项积分与逐项求导

Fourier 级数**总可以逐项积分**（即使它本身不收敛）。逐项求导则要小心：若 $f$ 以 $2\pi$ 为周期，**连续**且分段光滑，则把它的 Fourier 级数逐项求导，得到的正是 $f'$ 的 Fourier 级数（$f'$ 在有限个折点处没有定义，不影响系数）；要让求导后的级数收敛到 $f'(x)$，还需要 $f'$ 也满足收敛定理的条件，例如 $f'$ 分段光滑，且 $x$ 是 $f'$ 的连续点。最容易忽略的是“周期延拓后连续”这一条。

# 例题

## 例 1：方波

设 $f$ 以 $2\pi$ 为周期，在 $(-\pi,\pi]$ 上 $f(x)=\begin{cases}1,&0<x<\pi,\\-1,&-\pi<x<0,\\0,&x=0,\ \pi.\end{cases}$ 求它的 Fourier 级数，并讨论收敛情况。

### 解

**利用奇偶性。** $f$ 是奇函数，所以 $a_n=0$，

$$b_n=\frac2\pi\int_0^\pi\sin nx\,\dd x=\frac2{n\pi}(1-\cos n\pi)=\begin{cases}\dfrac4{n\pi},&n\text{ 为奇数},\\0,&n\text{ 为偶数}.\end{cases}$$

**写出级数。**

$$f(x)\sim\frac4\pi\left(\sin x+\frac{\sin3x}3+\frac{\sin5x}5+\cdots\right).$$

**收敛情况。** $f$ 分段光滑。在 $0<|x|<\pi$ 的点处 $f$ 连续，级数收敛于 $f(x)$。在 $x=0$ 处，左右极限为 $-1$ 和 $1$，级数收敛于 $0$；在 $x=\pm\pi$ 处同样收敛于 $0$。这与直接代入（每一项 $\sin nx$ 都是 $0$）一致，也正好等于我们规定的 $f(0)=f(\pi)=0$，所以等号在所有点成立。

**一个副产品。** 取 $x=\dfrac\pi2$：$1=\dfrac4\pi\left(1-\dfrac13+\dfrac15-\cdots\right)$，即 $1-\dfrac13+\dfrac15-\cdots=\dfrac\pi4$。

## 例 2：$x^2$ 的展开与两个著名的和

把 $f(x)=x^2$（$-\pi\le x\le\pi$）展开成 Fourier 级数，并求 $\sum\limits_{n=1}^\infty\dfrac1{n^2}$ 与 $\sum\limits_{n=1}^\infty\dfrac1{n^4}$。

### 解

**系数。** $f$ 是偶函数，$b_n=0$。

$$a_0=\frac2\pi\int_0^\pi x^2\,\dd x=\frac{2\pi^2}3.$$

对 $n\ge1$ 分部积分两次：

$$\int_0^\pi x^2\cos nx\,\dd x=\frac{x^2\sin nx}n\Big|_0^\pi-\frac2n\int_0^\pi x\sin nx\,\dd x=-\frac2n\left(-\frac{x\cos nx}n\Big|_0^\pi+\frac1n\int_0^\pi\cos nx\,\dd x\right)=\frac{2\pi(-1)^n}{n^2},$$

所以 $a_n=\dfrac2\pi\cdot\dfrac{2\pi(-1)^n}{n^2}=\dfrac{4(-1)^n}{n^2}$。

**展开式。** 周期延拓后的函数连续且分段光滑，级数处处（一致）收敛于它：

$$x^2=\frac{\pi^2}3+4\sum_{n=1}^\infty\frac{(-1)^n}{n^2}\cos nx,\qquad-\pi\le x\le\pi.$$

**代入 $x=\pi$。** $\cos n\pi=(-1)^n$，所以 $\pi^2=\dfrac{\pi^2}3+4\sum\dfrac1{n^2}$，得

$$\sum_{n=1}^\infty\frac1{n^2}=\frac{\pi^2}6.$$

**用 Parseval 等式。** 左边 $\dfrac{a_0^2}2+\sum a_n^2=\dfrac{2\pi^4}9+16\sum\dfrac1{n^4}$；右边 $\dfrac1\pi\int_{-\pi}^\pi x^4\,\dd x=\dfrac{2\pi^4}5$。所以

$$\sum_{n=1}^\infty\frac1{n^4}=\frac1{16}\left(\frac{2\pi^4}5-\frac{2\pi^4}9\right)=\frac1{16}\cdot\frac{8\pi^4}{45}=\frac{\pi^4}{90}.$$

# 易错点

- 把常数项写成 $a_0$。Fourier 级数的常数项是 $\dfrac{a_0}2$，Parseval 等式中相应的是 $\dfrac{a_0^2}2$。
- 认为 Fourier 级数在每一点都收敛到 $f(x)$。在跳跃间断点处，和是左右极限的平均值；周期延拓后的端点 $\pm\pi$ 也常常是间断点。
- 把“$\sim$”直接写成“$=$”而不说明收敛性。
- 对只在 $[0,\pi]$ 上给出的函数，弄混两种延拓：要正弦级数作奇延拓，要余弦级数作偶延拓。
- 对 Fourier 级数随意逐项求导。$x=2\sum\limits_{n=1}^\infty\dfrac{(-1)^{n+1}}n\sin nx$（$|x|<\pi$）逐项求导后得到的级数通项不趋于零，处处发散。

# 题库

## [choice] 难度1
$\int_{-\pi}^\pi\cos^24x\,\dd x$ 等于

- (x) $\pi$
- ( ) $2\pi$
- ( ) $0$
- ( ) $\dfrac\pi2$

### 解析
$\cos^24x=\dfrac{1+\cos8x}2$，$\cos8x$ 在 $[-\pi,\pi]$ 上的积分为零，所以结果是 $\dfrac12\cdot2\pi=\pi$。这是正交关系中“自己与自己”的情形：对任意 $n\ge1$，$\int_{-\pi}^\pi\cos^2nx\,\dd x=\pi$。只有常数函数 $1$ 对应的值是 $2\pi$。

## [tf] 难度2
以 $2\pi$ 为周期的可积奇函数，其 Fourier 级数中只含正弦项。

= 对

### 解析
$f$ 为奇函数时，$f(x)\cos nx$ 是奇函数，在对称区间 $[-\pi,\pi]$ 上积分为零，所以 $a_n=0$（$n\ge0$），级数只剩 $\sum b_n\sin nx$。

## [choice] 难度2
函数 $f(x)=x$（$-\pi<x<\pi$）的 Fourier 级数为 $\sum\limits_{n=1}^\infty b_n\sin nx$，其中 $b_n$ 等于

- (x) $\dfrac{2(-1)^{n+1}}{n}$
- ( ) $\dfrac{2(-1)^{n}}{n}$
- ( ) $\dfrac{(-1)^{n+1}}{n}$
- ( ) $\dfrac{2}{n}$

### 解析
$f$ 是奇函数，$b_n=\dfrac2\pi\int_0^\pi x\sin nx\,\dd x$。分部积分：

$$\int_0^\pi x\sin nx\,\dd x=-\frac{x\cos nx}n\Big|_0^\pi+\frac1n\int_0^\pi\cos nx\,\dd x=-\frac{\pi\cos n\pi}n=\frac{\pi(-1)^{n+1}}n.$$

所以 $b_n=\dfrac{2(-1)^{n+1}}n$，即 $x=2\left(\sin x-\dfrac{\sin2x}2+\dfrac{\sin3x}3-\cdots\right)$。符号可以用 $n=1$ 检验：$b_1=\dfrac2\pi\int_0^\pi x\sin x\,\dd x>0$。

## [fill] 难度2
设 $f$ 以 $2\pi$ 为周期，在 $(-\pi,\pi]$ 上 $f(x)=\begin{cases}2,&-\pi<x\le0,\\x^3,&0<x\le\pi.\end{cases}$ 则 $f$ 的 Fourier 级数在 $x=0$ 处收敛于 ____

= 1

### 解析
$f$ 分段光滑。$x=0$ 是跳跃间断点：$f(0-0)=2$，$f(0+0)=0$。由收敛定理，级数在该点收敛于 $\dfrac{2+0}2=1$，而不是 $f(0)=2$。

## [choice] 难度3
方波 $f(x)=\operatorname{sgn}x$（$-\pi<x<\pi$）的 Fourier 系数为：$a_n=0$；$n$ 为奇数时 $b_n=\dfrac4{n\pi}$，$n$ 为偶数时 $b_n=0$。对它用 Parseval 等式，可得 $\sum\limits_{k=1}^\infty\dfrac1{(2k-1)^2}$ 等于

- (x) $\dfrac{\pi^2}8$
- ( ) $\dfrac{\pi^2}6$
- ( ) $\dfrac{\pi^2}{12}$
- ( ) $\dfrac{\pi^2}4$

### 解析
Parseval 等式右边：$\dfrac1\pi\int_{-\pi}^\pi f^2\,\dd x=\dfrac1\pi\cdot2\pi=2$。左边：$\sum b_n^2=\dfrac{16}{\pi^2}\sum\limits_{k=1}^\infty\dfrac1{(2k-1)^2}$。所以 $\sum\limits_{k=1}^\infty\dfrac1{(2k-1)^2}=\dfrac{2\pi^2}{16}=\dfrac{\pi^2}8$。检验：全体 $\sum\frac1{n^2}=\frac{\pi^2}6$ 中，偶数项之和是 $\frac14\cdot\frac{\pi^2}6=\frac{\pi^2}{24}$，奇数项之和是 $\frac{\pi^2}6-\frac{\pi^2}{24}=\frac{\pi^2}8$，一致。

## [tf] 难度3
在 $(-\pi,\pi)$ 内有 $x=2\sum\limits_{n=1}^\infty\dfrac{(-1)^{n+1}}{n}\sin nx$。对两边逐项求导，可得在 $(-\pi,\pi)$ 内 $1=2\sum\limits_{n=1}^\infty(-1)^{n+1}\cos nx$。

= 错

### 解析
右边级数的通项 $2(-1)^{n+1}\cos nx$ 不趋于零（例如 $x=0$ 时是 $2-2+2-\cdots$），级数处处发散，等式不可能成立。原因是：$f(x)=x$ 周期延拓后在 $x=\pm\pi$ 处有跳跃，不连续，不满足逐项求导的条件；它的系数只有 $\frac1n$ 的衰减速度，求导后乘上 $n$ 就不再趋于零了。

## [multi] 难度4
下列命题正确的有

- (x) 若 $f$ 在 $[-\pi,\pi]$ 上可积，则它的 Fourier 系数满足 $a_n\to0$，$b_n\to0$
- (x) 若 $f$ 以 $2\pi$ 为周期，连续且分段光滑，则它的 Fourier 级数一致收敛于 $f$
- ( ) 若 $f$ 以 $2\pi$ 为周期且连续，则它的 Fourier 级数必在每一点收敛于 $f$
- ( ) 若三角级数 $\sum\limits_{n=2}^\infty b_n\sin nx$ 在每一点都收敛，则它一定是某个 Riemann 可积函数的 Fourier 级数

### 解析
“可积则 $a_n\to0$，$b_n\to0$”是 Riemann–Lebesgue 引理，由 Bessel 不等式推出。“连续且分段光滑则一致收敛”是正文中的定理。“连续则级数必在每一点收敛于 $f$”错：仅有连续性不能保证收敛，存在连续函数其 Fourier 级数在某点发散。“处处收敛的三角级数一定是某个 Riemann 可积函数的 Fourier 级数”错：取 $b_n=\dfrac1{\ln n}$。对每个固定的 $x$，$\sum\sin nx$ 的部分和有界，$\dfrac1{\ln n}$ 单调趋于零，由 Dirichlet 判别法级数处处收敛；但 $\sum b_n^2=\sum\dfrac1{\ln^2n}$ 发散，而 Riemann 可积函数有界、平方也可积，它的 Fourier 系数必须满足 Bessel 不等式（平方和收敛），所以这个级数不是任何 Riemann 可积函数的 Fourier 级数。（Bessel 不等式只能说到这一步。把积分推广到 Lebesgue 意义后结论仍然成立，但要换一个论证：那时正弦系数必须使 $\sum\dfrac{b_n}n$ 收敛，而 $\sum\dfrac1{n\ln n}$ 发散。）

## [open] 难度4
把 $f(x)=x(\pi-x)$（$0\le x\le\pi$）展开成正弦级数，并由此求 $1-\dfrac1{3^3}+\dfrac1{5^3}-\dfrac1{7^3}+\cdots$ 的值。

### 解析
**延拓。** 要正弦级数，把 $f$ 奇延拓到 $[-\pi,\pi]$，再作 $2\pi$ 周期延拓。延拓后的函数处处连续（$f(0)=f(\pi)=0$）且分段光滑，所以级数处处收敛于它。

**系数。** $b_n=\dfrac2\pi\int_0^\pi x(\pi-x)\sin nx\,\dd x$。记 $g(x)=x(\pi-x)$，$g'(x)=\pi-2x$，$g''(x)=-2$，分部积分两次：

$$\int_0^\pi g\sin nx\,\dd x=-\frac{g\cos nx}n\Big|_0^\pi+\frac1n\int_0^\pi g'\cos nx\,\dd x=\frac1n\left(\frac{g'\sin nx}n\Big|_0^\pi-\frac1n\int_0^\pi g''\sin nx\,\dd x\right).$$

两个边界项都是零（$g(0)=g(\pi)=0$，$\sin0=\sin n\pi=0$），剩下

$$\frac2{n^2}\int_0^\pi\sin nx\,\dd x=\frac{2\bigl(1-(-1)^n\bigr)}{n^3}.$$

所以 $n$ 为偶数时 $b_n=0$，$n$ 为奇数时 $b_n=\dfrac2\pi\cdot\dfrac4{n^3}=\dfrac8{\pi n^3}$。

**展开式。**

$$x(\pi-x)=\frac8\pi\sum_{k=1}^\infty\frac{\sin(2k-1)x}{(2k-1)^3},\qquad0\le x\le\pi.$$

**求和。** 取 $x=\dfrac\pi2$：左边为 $\dfrac{\pi^2}4$；右边 $\sin\dfrac{(2k-1)\pi}2=(-1)^{k-1}$。所以

$$1-\frac1{3^3}+\frac1{5^3}-\frac1{7^3}+\cdots=\frac\pi8\cdot\frac{\pi^2}4=\frac{\pi^3}{32}.$$

## [open] 难度5
设 $f$ 在 $[-\pi,\pi]$ 上可积，$a_n,b_n$ 是它的 Fourier 系数，$S_n(x)=\dfrac{a_0}2+\sum\limits_{k=1}^n(a_k\cos kx+b_k\sin kx)$。证明

$$\frac1\pi\int_{-\pi}^\pi\bigl(f-S_n\bigr)^2\dd x=\frac1\pi\int_{-\pi}^\pi f^2\,\dd x-\left[\frac{a_0^2}2+\sum_{k=1}^n(a_k^2+b_k^2)\right],$$

并由此推出 Bessel 不等式以及 $a_n\to0$，$b_n\to0$。

### 解析
展开平方：$\int_{-\pi}^\pi(f-S_n)^2=\int_{-\pi}^\pi f^2-2\int_{-\pi}^\pi fS_n+\int_{-\pi}^\pi S_n^2$。

**计算 $\int fS_n$。** 由 Fourier 系数的定义，$\int_{-\pi}^\pi f\,\dd x=\pi a_0$，$\int_{-\pi}^\pi f\cos kx\,\dd x=\pi a_k$，$\int_{-\pi}^\pi f\sin kx\,\dd x=\pi b_k$。所以

$$\int_{-\pi}^\pi fS_n\,\dd x=\frac{a_0}2\cdot\pi a_0+\sum_{k=1}^n(a_k\cdot\pi a_k+b_k\cdot\pi b_k)=\pi\left[\frac{a_0^2}2+\sum_{k=1}^n(a_k^2+b_k^2)\right].$$

**计算 $\int S_n^2$。** 把 $S_n^2$ 展开，由正交性，所有不同函数的交叉乘积的积分为零，只剩平方项：

$$\int_{-\pi}^\pi S_n^2\,\dd x=\frac{a_0^2}4\cdot2\pi+\sum_{k=1}^n(a_k^2\cdot\pi+b_k^2\cdot\pi)=\pi\left[\frac{a_0^2}2+\sum_{k=1}^n(a_k^2+b_k^2)\right].$$

**合并。** 记 $A_n=\dfrac{a_0^2}2+\sum\limits_{k=1}^n(a_k^2+b_k^2)$，则

$$\int_{-\pi}^\pi(f-S_n)^2\,\dd x=\int_{-\pi}^\pi f^2\,\dd x-2\pi A_n+\pi A_n=\int_{-\pi}^\pi f^2\,\dd x-\pi A_n,$$

两边除以 $\pi$ 即得所证等式。

**Bessel 不等式。** 等式左边非负，所以对每个 $n$ 都有 $A_n\le\dfrac1\pi\int_{-\pi}^\pi f^2$。右边与 $n$ 无关，$A_n$ 是单调递增有上界的数列，故正项级数 $\dfrac{a_0^2}2+\sum\limits_{k=1}^\infty(a_k^2+b_k^2)$ 收敛，且和不超过 $\dfrac1\pi\int_{-\pi}^\pi f^2$。

**系数趋于零。** 收敛级数的通项趋于零：$a_n^2+b_n^2\to0$，所以 $a_n\to0$，$b_n\to0$。
