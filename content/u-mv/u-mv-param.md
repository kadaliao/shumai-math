---
id: u-mv-param
summary: 含参变量的正常积分与反常积分：连续性、积分号下求导与积分换序，一致收敛的作用，以及 Γ 函数和 B 函数。
---

# 直觉

积分 $\int_a^bf(x,y)\,\dd x$ 把 $x$ 积掉以后，结果还依赖于 $y$，是 $y$ 的函数 $I(y)$。很多重要的函数就是这样定义的，它们往往没有初等表达式，我们只能通过积分去研究它们。于是有三个基本问题：

- $I(y)$ 连续吗？（极限号能否移到积分号里面？）
- $I(y)$ 可导吗？导数能否通过对被积函数求偏导得到？（积分号下求导）
- 对 $I(y)$ 再积分时，两个积分号能否交换？

这三个问题都是“两种极限运算能否交换次序”。在有界闭区间上、被积函数连续时（求导时还要求被积函数对参数的偏导数连续），答案都是肯定的。但对反常积分，逐点收敛不够，需要**一致收敛**。这与函数项级数的理论完全平行：含参反常积分 $\int_a^{+\infty}f(x,y)\,\dd x$ 就是函数项级数 $\sum u_n(y)$ 的“连续版本”，求和指标 $n$ 换成了积分变量 $x$。

最著名的含参积分是 $\Gamma$ 函数 $\Gamma(s)=\int_0^{+\infty}x^{s-1}e^{-x}\,\dd x$。下图是 $s=1,2,3$ 时的被积函数：

```plot
y = exp(-x)
y = x*exp(-x)
y = x^2*exp(-x)
x: 0, 8
y: 0, 1.1
```

三条曲线下方的面积分别是 $\Gamma(1)=1$、$\Gamma(2)=1$、$\Gamma(3)=2$，正好是 $0!$、$1!$、$2!$。$\Gamma$ 函数把阶乘从正整数推广到了所有正实数。

积分号下求导还是一种计算技巧：算不出来的积分，引入一个参数，对参数求导后被积函数可能变简单；求出导数再积回去，就得到原来的积分。

# 讲解

## 含参变量的正常积分

设 $f(x,y)$ 在矩形 $[a,b]\times[c,d]$ 上连续，$I(y)=\displaystyle\int_a^bf(x,y)\,\dd x$。

> **定理** 
> 1. （连续性）$I$ 在 $[c,d]$ 上连续，即 $\lim\limits_{y\to y_0}\displaystyle\int_a^bf(x,y)\,\dd x=\int_a^bf(x,y_0)\,\dd x$。
> 2. （积分换序）$\displaystyle\int_c^d\dd y\int_a^bf(x,y)\,\dd x=\int_a^b\dd x\int_c^df(x,y)\,\dd y$。
> 3. （积分号下求导）若 $f_y$ 也在矩形上连续，则 $I$ 可导，且 $I'(y)=\displaystyle\int_a^bf_y(x,y)\,\dd x$。

**证明思路** 第 1 条：$f$ 在有界闭矩形上一致连续，$|y-y_0|<\delta$ 时 $|f(x,y)-f(x,y_0)|<\varepsilon$ 对所有 $x$ 同时成立，于是 $|I(y)-I(y_0)|\le\varepsilon(b-a)$。第 2 条是 Fubini 定理。第 3 条：令 $g(y)=\int_a^bf_y\,\dd x$，由第 2 条 $\int_c^yg(t)\,\dd t=\int_a^b[f(x,y)-f(x,c)]\,\dd x=I(y)-I(c)$，两边求导。

**积分限也含参数**时：设 $f$、$f_y$ 在矩形上连续，$a(y)$、$b(y)$ 可导且取值在 $[a,b]$ 内，$F(y)=\displaystyle\int_{a(y)}^{b(y)}f(x,y)\,\dd x$，则

$$F'(y)=\int_{a(y)}^{b(y)}f_y(x,y)\,\dd x+f\bigl(b(y),y\bigr)b'(y)-f\bigl(a(y),y\bigr)a'(y).$$

这是链式法则：$F$ 通过上限、下限和被积函数三个渠道依赖于 $y$。

## 含参反常积分的一致收敛

设对每个 $y\in Y$，$I(y)=\displaystyle\int_a^{+\infty}f(x,y)\,\dd x$ 收敛。若对任意 $\varepsilon>0$，存在**只依赖于 $\varepsilon$** 的 $A_0$，使得当 $A>A_0$ 时对一切 $y\in Y$ 有

$$\left|\int_A^{+\infty}f(x,y)\,\dd x\right|<\varepsilon,$$

称该积分关于 $y\in Y$ **一致收敛**。等价地，$\sup\limits_{y\in Y}\left|\displaystyle\int_A^{+\infty}f(x,y)\,\dd x\right|\to0$（$A\to+\infty$）。

**判别法。**

- **Weierstrass 判别法（M 判别法）**：若 $|f(x,y)|\le F(x)$ 对一切 $y\in Y$ 成立，且 $\int_a^{+\infty}F(x)\,\dd x$ 收敛，则一致收敛。控制函数 $F$ 不能依赖 $y$。
- **Dirichlet 判别法**：若 $\int_a^Af(x,y)\,\dd x$ 关于 $A$ 和 $y$ 一致有界，$g(x,y)$ 对每个 $y$ 关于 $x$ 单调，且 $x\to+\infty$ 时关于 $y$ 一致趋于 $0$，则 $\int_a^{+\infty}fg\,\dd x$ 一致收敛。
- **Abel 判别法**：若 $\int_a^{+\infty}f(x,y)\,\dd x$ 一致收敛，$g(x,y)$ 对每个 $y$ 关于 $x$ 单调，且一致有界，则 $\int_a^{+\infty}fg\,\dd x$ 一致收敛。

**基本例子。** $\displaystyle\int_0^{+\infty}ye^{-xy}\,\dd x$。余项可以算出来：$y>0$ 时 $\displaystyle\int_A^{+\infty}ye^{-xy}\,\dd x=e^{-Ay}$。

- 在 $y\in[\delta,+\infty)$（$\delta>0$）上：$\sup e^{-Ay}=e^{-A\delta}\to0$，一致收敛。
- 在 $y\in(0,+\infty)$ 上：$\sup e^{-Ay}=1$，不一致收敛。

不一致收敛的后果是看得见的：$I(y)=1$（$y>0$），而 $I(0)=0$，$I$ 在 $[0,+\infty)$ 上不连续，尽管被积函数处处连续。

含参瑕积分的一致收敛及判别法完全类似。

## 一致收敛积分的性质

设 $f(x,y)$ 在 $[a,+\infty)\times[c,d]$ 上连续。

> **定理**
> 1. （连续性）若 $\int_a^{+\infty}f\,\dd x$ 在 $[c,d]$ 上一致收敛，则 $I(y)$ 在 $[c,d]$ 上连续。
> 2. （积分换序）在同样条件下，$\displaystyle\int_c^dI(y)\,\dd y=\int_a^{+\infty}\dd x\int_c^df(x,y)\,\dd y$。
> 3. （积分号下求导）若 $f_y$ 连续，$\int_a^{+\infty}f\,\dd x$ 收敛，且 $\int_a^{+\infty}f_y\,\dd x$ 在 $[c,d]$ 上**一致收敛**，则 $I'(y)=\displaystyle\int_a^{+\infty}f_y(x,y)\,\dd x$。

注意第 3 条要求的是**求导之后**的积分一致收敛。

连续和可导都是局部性质，所以对开区间上的参数，只需要在每个闭子区间上一致收敛（**内闭一致收敛**）。

## $\Gamma$ 函数

$$\Gamma(s)=\int_0^{+\infty}x^{s-1}e^{-x}\,\dd x\qquad(s>0).$$

**收敛性**：在 $x=0$ 附近被积函数与 $x^{s-1}$ 同阶，$s>0$ 时收敛；在无穷远处有指数衰减，总收敛。

**性质。**

- **递推公式** $\Gamma(s+1)=s\Gamma(s)$（分部积分）。由 $\Gamma(1)=1$ 得 $\Gamma(n+1)=n!$。
- $\Gamma\left(\dfrac12\right)=\sqrt\pi$：令 $x=t^2$，$\Gamma\left(\dfrac12\right)=2\displaystyle\int_0^{+\infty}e^{-t^2}\,\dd t=\sqrt\pi$。
- $\Gamma$ 在 $(0,+\infty)$ 上连续且任意次可导，$\Gamma^{(k)}(s)=\displaystyle\int_0^{+\infty}x^{s-1}(\ln x)^ke^{-x}\,\dd x$。特别地 $\Gamma''>0$，$\Gamma$ 是下凸函数。
- $s\to0^+$ 时 $\Gamma(s)=\dfrac{\Gamma(s+1)}s\to+\infty$。
- 另一种常用形式：令 $x=u^2$，$\Gamma(s)=2\displaystyle\int_0^{+\infty}u^{2s-1}e^{-u^2}\,\dd u$。

## B 函数

$$\mathrm B(p,q)=\int_0^1x^{p-1}(1-x)^{q-1}\,\dd x\qquad(p>0,\ q>0).$$

- 对称性：$\mathrm B(p,q)=\mathrm B(q,p)$（令 $x\to1-x$）。
- 三角形式：令 $x=\sin^2\theta$，$\mathrm B(p,q)=2\displaystyle\int_0^{\pi/2}\sin^{2p-1}\theta\cos^{2q-1}\theta\,\dd\theta$。

> **定理** $\mathrm B(p,q)=\dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$。

**证明思路** 用 $\Gamma(p)=2\int_0^{+\infty}u^{2p-1}e^{-u^2}\,\dd u$，把乘积写成第一象限上的二重积分，再换极坐标：

$$\Gamma(p)\Gamma(q)=4\iint_{u,v>0}u^{2p-1}v^{2q-1}e^{-(u^2+v^2)}\,\dd u\dd v=2\int_0^{\pi/2}\cos^{2p-1}\theta\sin^{2q-1}\theta\,\dd\theta\cdot2\int_0^{+\infty}r^{2(p+q)-1}e^{-r^2}\,\dd r,$$

两个因子分别是 $\mathrm B(q,p)$ 和 $\Gamma(p+q)$。

还有**余元公式** $\Gamma(s)\Gamma(1-s)=\dfrac\pi{\sin\pi s}$（$0<s<1$），这里不证。

许多定积分可以化为 $\Gamma$、B 函数，再用递推公式求值。

# 例题

## 例 1：通过积分换序求值

设 $0<a<b$，计算 $I=\displaystyle\int_0^1\frac{x^b-x^a}{\ln x}\,\dd x$。

### 解

**把被积函数写成积分。** 对 $0<x<1$，

$$\int_a^bx^y\,\dd y=\frac{x^y}{\ln x}\Big|_{y=a}^{y=b}=\frac{x^b-x^a}{\ln x}.$$

所以 $I=\displaystyle\int_0^1\dd x\int_a^bx^y\,\dd y$。

**验证条件。** 规定 $0^y=0$，则 $x^y$ 在 $[0,1]\times[a,b]$ 上连续（在 $x=0$ 处：$0\le x^y\le x^a\to0$，这里用到 $a>0$）。

**交换次序。**

$$I=\int_a^b\dd y\int_0^1x^y\,\dd x=\int_a^b\frac{\dd y}{y+1}=\ln\frac{b+1}{a+1}.$$

## 例 2：用 $\Gamma$ 函数和 B 函数计算积分

计算（1）$\displaystyle\int_0^{+\infty}x^4e^{-x^2}\,\dd x$；（2）$\displaystyle\int_0^{\pi/2}\sin^4\theta\cos^2\theta\,\dd\theta$。

### 解

先准备两个值：$\Gamma\left(\dfrac32\right)=\dfrac12\Gamma\left(\dfrac12\right)=\dfrac{\sqrt\pi}2$，$\Gamma\left(\dfrac52\right)=\dfrac32\Gamma\left(\dfrac32\right)=\dfrac{3\sqrt\pi}4$。

**（1）** 令 $t=x^2$，$\dd x=\dfrac{\dd t}{2\sqrt t}$：

$$\int_0^{+\infty}x^4e^{-x^2}\,\dd x=\frac12\int_0^{+\infty}t^{3/2}e^{-t}\,\dd t=\frac12\Gamma\left(\frac52\right)=\frac{3\sqrt\pi}8.$$

**（2）** 对照三角形式 $2\int_0^{\pi/2}\sin^{2p-1}\theta\cos^{2q-1}\theta\,\dd\theta$：$2p-1=4$，$2q-1=2$，即 $p=\dfrac52$，$q=\dfrac32$。

$$\int_0^{\pi/2}\sin^4\theta\cos^2\theta\,\dd\theta=\frac12\mathrm B\left(\frac52,\frac32\right)=\frac12\cdot\frac{\Gamma\left(\frac52\right)\Gamma\left(\frac32\right)}{\Gamma(4)}=\frac12\cdot\frac{\frac{3\sqrt\pi}4\cdot\frac{\sqrt\pi}2}{6}=\frac\pi{32}.$$

验证：用 Wallis 公式，$\displaystyle\int_0^{\pi/2}\sin^4\theta\,\dd\theta-\int_0^{\pi/2}\sin^6\theta\,\dd\theta=\frac{3\pi}{16}-\frac{15\pi}{96}=\frac\pi{32}$。

## 例 3：Dirichlet 积分

证明 $\displaystyle\int_0^{+\infty}\frac{\sin x}x\,\dd x=\frac\pi2$。

### 解

引入收敛因子：对 $a\ge0$ 令

$$I(a)=\int_0^{+\infty}e^{-ax}\frac{\sin x}x\,\dd x,$$

被积函数在 $x=0$ 处补充定义为 $1$，在 $[0,+\infty)\times[0,+\infty)$ 上连续。所求为 $I(0)$。

**第一步：$a>0$ 时求导。** 对 $a$ 求偏导后的积分是 $-\displaystyle\int_0^{+\infty}e^{-ax}\sin x\,\dd x$。任取 $\delta>0$，在 $a\ge\delta$ 上 $|e^{-ax}\sin x|\le e^{-\delta x}$，由 M 判别法一致收敛。所以可以在积分号下求导：

$$I'(a)=-\int_0^{+\infty}e^{-ax}\sin x\,\dd x=-\frac1{1+a^2}\qquad(a>0).$$

**第二步：积回去。** $I(a)=C-\arctan a$（$a>0$）。由 $\left|\dfrac{\sin x}x\right|\le1$，

$$|I(a)|\le\int_0^{+\infty}e^{-ax}\,\dd x=\frac1a\to0\qquad(a\to+\infty),$$

所以 $C=\dfrac\pi2$，$I(a)=\dfrac\pi2-\arctan a$（$a>0$）。

**第三步：$I$ 在 $a=0$ 处右连续。** 这一步不能省。$\displaystyle\int_0^{+\infty}\frac{\sin x}x\,\dd x$ 收敛且不含 $a$，自然关于 $a$ 一致收敛；$e^{-ax}$ 对每个 $a\ge0$ 关于 $x$ 单调，且 $0<e^{-ax}\le1$ 一致有界。由 Abel 判别法，$I(a)$ 的积分在 $a\in[0,+\infty)$ 上一致收敛，从而 $I$ 在 $[0,+\infty)$ 上连续。

**结论。** $I(0)=\lim\limits_{a\to0^+}\left(\dfrac\pi2-\arctan a\right)=\dfrac\pi2$。

# 易错点

- 认为反常积分对每个参数值都收敛，就可以交换极限、求导、积分的次序。需要一致收敛。
- 积分号下求导时，只验证了原积分一致收敛，没有验证求导后的积分一致收敛。
- 用 M 判别法时取的控制函数依赖于参数。
- 积分限含参数时求导，漏掉上、下限产生的两项。
- 记成 $\Gamma(n)=n!$。正确的是 $\Gamma(n+1)=n!$，$\Gamma(n)=(n-1)!$。

# 题库

## [fill] 难度1
$\Gamma(5)=$ ____

= 24

### 解析
$\Gamma(n+1)=n!$，所以 $\Gamma(5)=4!=24$。注意不是 $5!=120$。

## [fill] 难度2
$\mathrm B(3,2)=$ ____

= 1/12

### 解析
$\mathrm B(3,2)=\dfrac{\Gamma(3)\Gamma(2)}{\Gamma(5)}=\dfrac{2!\cdot1!}{4!}=\dfrac2{24}=\dfrac1{12}$。直接验证：$\displaystyle\int_0^1x^2(1-x)\,\dd x=\frac13-\frac14=\frac1{12}$。

## [choice] 难度2
$\displaystyle\int_0^{+\infty}\sqrt x\,e^{-x}\,\dd x$ 等于

- (x) $\dfrac{\sqrt\pi}2$
- ( ) $\sqrt\pi$
- ( ) $\dfrac12$
- ( ) $\dfrac\pi2$

### 解析
$\sqrt x=x^{\frac32-1}$，所以积分是 $\Gamma\left(\dfrac32\right)=\dfrac12\Gamma\left(\dfrac12\right)=\dfrac{\sqrt\pi}2$。$\sqrt\pi$ 是 $\Gamma\left(\dfrac12\right)$，对应被积函数 $x^{-1/2}e^{-x}$。

## [fill] 难度3
设 $F(y)=\displaystyle\int_0^y\ln(1+xy)\,\dd x$（$y>0$），则 $F'(1)=$ ____

= 1

### 解析
上限含参数，三项中下限的一项为零：

$$F'(y)=\int_0^y\frac{x}{1+xy}\,\dd x+\ln(1+y\cdot y)\cdot1.$$

第一项：$\dfrac{x}{1+xy}=\dfrac1y\left(1-\dfrac1{1+xy}\right)$，积分得 $\dfrac1y\left(y-\dfrac{\ln(1+y^2)}y\right)=1-\dfrac{\ln(1+y^2)}{y^2}$。所以

$$F'(y)=1-\frac{\ln(1+y^2)}{y^2}+\ln(1+y^2),\qquad F'(1)=1-\ln2+\ln2=1.$$

漏掉上限那一项会得到 $1-\ln2$。

## [tf] 难度3
设 $f(x,y)$ 在 $[0,+\infty)\times[0,1]$ 上连续，且对每个 $y\in[0,1]$，积分 $I(y)=\displaystyle\int_0^{+\infty}f(x,y)\,\dd x$ 收敛，则 $I(y)$ 在 $[0,1]$ 上连续。

= 错

### 解析
逐点收敛不够。反例：$f(x,y)=ye^{-xy}$，它在 $[0,+\infty)\times[0,1]$ 上连续。$y>0$ 时 $I(y)=\bigl[-e^{-xy}\bigr]_0^{+\infty}=1$；$y=0$ 时被积函数恒为零，$I(0)=0$。$I$ 在 $y=0$ 处不连续。原因是该积分在 $[0,1]$ 上不一致收敛：余项 $e^{-Ay}$ 在 $y\to0^+$ 时趋于 $1$。

## [multi] 难度3
下列含参反常积分中，在指定的参数范围内一致收敛的有

- (x) $\displaystyle\int_1^{+\infty}\frac{\cos xy}{x^2}\,\dd x$，$y\in\R$
- (x) $\displaystyle\int_0^{+\infty}ye^{-xy}\,\dd x$，$y\in[1,+\infty)$
- (x) $\displaystyle\int_1^{+\infty}\frac{\dd x}{x^y}$，$y\in[2,+\infty)$
- ( ) $\displaystyle\int_0^{+\infty}ye^{-xy}\,\dd x$，$y\in(0,1]$
- ( ) $\displaystyle\int_1^{+\infty}\frac{\dd x}{x^y}$，$y\in(1,+\infty)$

### 解析
$\displaystyle\int_1^{+\infty}\frac{\cos xy}{x^2}\,\dd x$：$\left|\dfrac{\cos xy}{x^2}\right|\le\dfrac1{x^2}$，由 M 判别法一致收敛。$\displaystyle\int_0^{+\infty}ye^{-xy}\,\dd x$：余项为 $e^{-Ay}$；在 $[1,+\infty)$ 上不超过 $e^{-A}\to0$，一致收敛；在 $(0,1]$ 上上确界为 $1$，不一致收敛。$\displaystyle\int_1^{+\infty}\frac{\dd x}{x^y}$：$y\ge2$ 时 $x^{-y}\le x^{-2}$，由 M 判别法一致收敛；在 $(1,+\infty)$ 上余项 $\displaystyle\int_A^{+\infty}x^{-y}\,\dd x=\frac{A^{1-y}}{y-1}$，当 $y\to1^+$ 时趋于 $+\infty$，上确界不趋于零。一致收敛与否取决于参数范围：坏点（这里是 $y=0$ 和 $y=1$）被隔开就一致，能任意逼近就不一致。

## [choice] 难度4
设 $0<a<b$，则 $\displaystyle\int_0^{+\infty}\frac{e^{-ax}-e^{-bx}}x\,\dd x$ 等于

- (x) $\ln\dfrac ba$
- ( ) $\ln\dfrac ab$
- ( ) $\dfrac1a-\dfrac1b$
- ( ) $b-a$

### 解析
把被积函数写成对参数的积分：$\dfrac{e^{-ax}-e^{-bx}}x=\displaystyle\int_a^be^{-xy}\,\dd y$。

$e^{-xy}$ 在 $[0,+\infty)\times[a,b]$ 上连续，且 $|e^{-xy}|\le e^{-ax}$，由 M 判别法 $\displaystyle\int_0^{+\infty}e^{-xy}\,\dd x$ 在 $[a,b]$ 上一致收敛，可以交换积分次序：

$$\int_0^{+\infty}\dd x\int_a^be^{-xy}\,\dd y=\int_a^b\dd y\int_0^{+\infty}e^{-xy}\,\dd x=\int_a^b\frac{\dd y}y=\ln\frac ba.$$

被积函数为正（$a<b$ 时 $e^{-ax}>e^{-bx}$），结果应为正数，可以排除 $\ln\dfrac ab$。$\dfrac1a-\dfrac1b$ 是 $\displaystyle\int_0^{+\infty}(e^{-ax}-e^{-bx})\,\dd x$，漏了分母的 $x$。

## [open] 难度4
证明 $\Gamma$ 函数在 $(0,+\infty)$ 上连续。

### 解析
$\Gamma(s)=\displaystyle\int_0^{+\infty}x^{s-1}e^{-x}\,\dd x$ 在 $x=0$（当 $s<1$）和无穷远处都是反常的，把它拆成

$$\Gamma(s)=\int_0^1x^{s-1}e^{-x}\,\dd x+\int_1^{+\infty}x^{s-1}e^{-x}\,\dd x=:I_1(s)+I_2(s).$$

任取 $s_0>0$，取 $a,b$ 使 $0<a<s_0<b$。只需证 $I_1$、$I_2$ 在 $[a,b]$ 上连续。被积函数 $x^{s-1}e^{-x}$ 在 $(0,+\infty)\times[a,b]$ 上连续。

**$I_1$ 在 $[a,b]$ 上一致收敛。** 当 $0<x\le1$、$s\ge a$ 时，$x^{s-1}\le x^{a-1}$（底数不超过 $1$，指数越大值越小），故

$$0<x^{s-1}e^{-x}\le x^{a-1}.$$

$\displaystyle\int_0^1x^{a-1}\,\dd x$ 收敛（$a>0$），控制函数与 $s$ 无关，由 M 判别法 $I_1$ 在 $[a,b]$ 上一致收敛。

**$I_2$ 在 $[a,b]$ 上一致收敛。** 当 $x\ge1$、$s\le b$ 时，$x^{s-1}\le x^{b-1}$，故

$$0<x^{s-1}e^{-x}\le x^{b-1}e^{-x}.$$

$\displaystyle\int_1^{+\infty}x^{b-1}e^{-x}\,\dd x$ 收敛（例如 $x^{b-1}e^{-x}\cdot x^2\to0$，用比较判别法），由 M 判别法 $I_2$ 在 $[a,b]$ 上一致收敛。

**结论。** 由“连续的被积函数加一致收敛推出积分连续”，$I_1$、$I_2$ 都在 $[a,b]$ 上连续，于是 $\Gamma=I_1+I_2$ 在 $s_0$ 处连续。$s_0>0$ 是任意的，所以 $\Gamma$ 在 $(0,+\infty)$ 上连续。

注意 $\Gamma$ 的积分在整个 $(0,+\infty)$ 上并不一致收敛（$s\to0^+$ 时出问题），但连续性是局部性质，内闭一致收敛就够了。

## [open] 难度5
设 $a\in\R$，$I(a)=\displaystyle\int_0^{+\infty}e^{-x^2}\cos2ax\,\dd x$。证明 $I(a)=\dfrac{\sqrt\pi}2e^{-a^2}$。

### 解析
**第一步：可以在积分号下求导。** 记 $f(x,a)=e^{-x^2}\cos2ax$，它与 $f_a=-2xe^{-x^2}\sin2ax$ 都在 $[0,+\infty)\times\R$ 上连续。

- $|f|\le e^{-x^2}$，$\int_0^{+\infty}e^{-x^2}\,\dd x$ 收敛，所以 $I(a)$ 对每个 $a$ 收敛。
- $|f_a|\le2xe^{-x^2}$，$\displaystyle\int_0^{+\infty}2xe^{-x^2}\,\dd x=1$ 收敛，控制函数与 $a$ 无关，由 M 判别法 $\int_0^{+\infty}f_a\,\dd x$ 关于 $a\in\R$ 一致收敛。

因此 $I$ 可导，

$$I'(a)=-\int_0^{+\infty}2xe^{-x^2}\sin2ax\,\dd x.$$

**第二步：分部积分。** 注意 $-2xe^{-x^2}\,\dd x=\dd\left(e^{-x^2}\right)$：

$$I'(a)=\int_0^{+\infty}\sin2ax\,\dd\left(e^{-x^2}\right)=\Bigl[e^{-x^2}\sin2ax\Bigr]_0^{+\infty}-\int_0^{+\infty}e^{-x^2}\cdot2a\cos2ax\,\dd x.$$

边界项在 $x=0$ 处为 $0$，在 $x\to+\infty$ 时也趋于 $0$。所以

$$I'(a)=-2aI(a).$$

**第三步：解微分方程。** 令 $\varphi(a)=I(a)e^{a^2}$，则

$$\varphi'(a)=\bigl(I'(a)+2aI(a)\bigr)e^{a^2}=0,$$

$\varphi$ 是常数，$\varphi(a)=\varphi(0)=I(0)$。

**第四步：初值。** $I(0)=\displaystyle\int_0^{+\infty}e^{-x^2}\,\dd x=\frac{\sqrt\pi}2$。

所以 $I(a)=\dfrac{\sqrt\pi}2e^{-a^2}$。

这个结果说明 $e^{-x^2}$ 的“余弦变换”仍是同类型的函数，这是 Fourier 分析中的一个基本事实。
