---
id: u-real-fubini
summary: 重积分何时等于累次积分、积分次序何时可交换：非负用 Tonelli，绝对可积用 Fubini，并看清反例。
---

# 直觉

把一张数表的所有数加起来，先按行加还是先按列加，结果应当一样。对有限的表当然如此；对无穷的表却未必。看这张表（第 $m$ 行第 $n$ 列的数记作 $a_{mn}$）：

$$\begin{pmatrix}1&-1&0&0&\cdots\\0&1&-1&0&\cdots\\0&0&1&-1&\cdots\\\vdots&\vdots&\vdots&\ddots&\ddots\end{pmatrix}$$

每一行的和都是 $1-1=0$，所以“先行后列”得 $0$。可是第一列的和是 $1$，其余各列的和是 $-1+1=0$，“先列后行”得 $1$。交换求和次序，答案变了。原因是表里的正数之和、负数之和都是无穷大，所谓“总和”只是 $\infty-\infty$ 的某种抵消方式，而抵消方式依赖于求和的次序。

重积分是连续版本的二重求和，会遇到一模一样的问题。数学分析里处理的是有界闭区域上的连续函数，问题被掩盖了。Lebesgue 理论给出的答案干净利落：

- 被积函数**非负**时，没有抵消，怎么积都一样（允许结果是 $+\infty$）。这是 Tonelli 定理。
- 被积函数**绝对可积**时，正负部分都有限，抵消是无歧义的，怎么积都一样。这是 Fubini 定理。
- 两者都不满足时，上面那张表就是下场。

# 讲解

## 记号：乘积空间与截口

$\R^d$ 上的 Lebesgue 测度的定义与一维完全平行，只是把“区间的长度”换成“长方体的体积”。把 $\R^{p+q}$ 看成 $\R^p\times\R^q$，点记作 $(x,y)$。对 $E\subseteq\R^{p+q}$，它的**截口**是

$$E_x=\{y\in\R^q:(x,y)\in E\},\qquad E^y=\{x\in\R^p:(x,y)\in E\}.$$

对函数 $f(x,y)$，固定 $x$ 得到 $y$ 的函数 $f(x,\cdot)$。两个**累次积分**是指

$$\int_{\R^p}\left(\int_{\R^q}f(x,y)\,\dd y\right)\dd x\qquad\text{与}\qquad\int_{\R^q}\left(\int_{\R^p}f(x,y)\,\dd x\right)\dd y,$$

而**重积分**是 $f$ 在 $\R^{p+q}$ 上对 $(p+q)$ 维 Lebesgue 测度的积分 $\int_{\R^{p+q}}f\,\dd m$。

在抽象测度论里，对两个 **$\sigma$-有限**的测度空间 $(X,\mu)$、$(Y,\nu)$（$\sigma$-有限指全空间是可数个有限测度集的并），存在唯一的**乘积测度** $\mu\times\nu$ 满足 $(\mu\times\nu)(A\times B)=\mu(A)\nu(B)$；$\R^{p+q}$ 上的 Lebesgue 测度正是 $\R^p$ 与 $\R^q$ 上 Lebesgue 测度的乘积（再作完备化）。下面的定理对一般的 $\sigma$-有限乘积测度同样成立。

## Tonelli 定理

> **定理（Tonelli）** 设 $f$ 是 $\R^{p+q}$ 上的**非负**可测函数。则
>
> 1. 对几乎所有的 $x\in\R^p$，$f(x,\cdot)$ 是 $\R^q$ 上的可测函数；
> 2. $x\mapsto\int_{\R^q}f(x,y)\,\dd y$ 是 $\R^p$ 上的非负可测函数；
> 3. $\displaystyle\int_{\R^{p+q}}f\,\dd m=\int_{\R^p}\left(\int_{\R^q}f(x,y)\,\dd y\right)\dd x=\int_{\R^q}\left(\int_{\R^p}f(x,y)\,\dd x\right)\dd y$，
>
> 三者可以同为 $+\infty$。

## Fubini 定理

> **定理（Fubini）** 设 $f$ 在 $\R^{p+q}$ 上 **Lebesgue 可积**。则
>
> 1. 对几乎所有的 $x\in\R^p$，$f(x,\cdot)$ 在 $\R^q$ 上可积；
> 2. $x\mapsto\int_{\R^q}f(x,y)\,\dd y$（a.e. 有定义）在 $\R^p$ 上可积；
> 3. 重积分等于两个累次积分。

**证明的脉络** 先对最简单的函数验证：长方体的特征函数显然成立；再推到开集、零测集、一般可测集的特征函数（这里要用单调收敛定理和测度的连续性，并且出现“对几乎所有 $x$”的说法）；由线性推到简单函数；用简单函数递增逼近和单调收敛定理推到非负可测函数（Tonelli）；最后对 $f^+$、$f^-$ 分别应用，可积性保证相减时不出现 $\infty-\infty$（Fubini）。

## 怎样用：先 Tonelli，后 Fubini

实际问题里，事先并不知道 $f$ 在乘积空间上是否可积。标准流程是：

1. 确认 $f$ 可测（连续函数、分段连续函数等都可测）；
2. 对 $|f|$ 用 Tonelli 定理，挑一个好算的次序计算 $\int\left(\int|f|\,\dd y\right)\dd x$；
3. 若结果有限，则 $f$ 可积，于是由 Fubini 定理，$f$ 的两个累次积分相等，可以放心交换次序。

如果 $f$ 本身非负，直接用 Tonelli 定理，连第 2 步都不需要。

## 几何推论

- **截口公式**：若 $E\subseteq\R^{p+q}$ 可测，则几乎所有截口 $E_x$ 可测，且 $m(E)=\int_{\R^p}m(E_x)\,\dd x$（对 $\chi_E$ 用 Tonelli 定理）。特别地，$m(E)=0$ 当且仅当几乎所有截口是零测集。
- **曲边梯形**：$f\ge0$ 在 $E\subseteq\R^p$ 上可测，则下方图形 $\{(x,t):x\in E,\ 0\le t<f(x)\}$ 可测，测度等于 $\int_Ef$。积分确实是“面积”。可测函数的图像 $\{(x,f(x))\}$ 是 $\R^{p+1}$ 中的零测集。
- **分布函数公式**：$\displaystyle\int_E|f|\,\dd m=\int_0^{+\infty}m\{x\in E:|f(x)|>\lambda\}\,\dd\lambda$（例 3）。

## 条件为什么不能去掉

| 被破坏的条件 | 反例 | 现象 |
| --- | --- | --- |
| 绝对可积 | $f=\dfrac{x^2-y^2}{(x^2+y^2)^2}$ 于 $(0,1)^2$ | 两个累次积分为 $\dfrac\pi4$ 与 $-\dfrac\pi4$ |
| 绝对可积 | $f=\dfrac{xy}{(x^2+y^2)^2}$ 于 $[-1,1]^2$ | 两个累次积分都是 $0$，但 $f$ 不可积 |
| $\sigma$-有限 | $[0,1]$ 上 Lebesgue 测度 $\times$ 计数测度，对角线的特征函数 | 非负函数的两个累次积分为 $1$ 与 $0$ |

第二个例子提醒我们：**两个累次积分存在且相等，并不能反推 $f$ 在乘积空间上可积**。第三个例子中，计数测度 $\#$（集合的测度等于它的元素个数）在不可数集 $[0,1]$ 上不是 $\sigma$-有限的，连 Tonelli 定理都失效。此外，定理中“$f$ 关于乘积空间可测”的假设也去不掉：在连续统假设下，Sierpiński 构造过 $[0,1]^2$ 的一个子集，其特征函数的两个累次积分都存在却不相等。

# 例题

## 例 1：把一元积分写成二重积分再换序

设 $0<a<b$。求 $\displaystyle I=\int_0^{+\infty}\frac{e^{-ax}-e^{-bx}}{x}\,\dd x$。

### 解

**第一步：把被积函数写成积分。** 对 $x>0$，

$$\frac{e^{-ax}-e^{-bx}}{x}=\int_a^be^{-xy}\,\dd y.$$

于是 $I=\displaystyle\int_0^{+\infty}\left(\int_a^be^{-xy}\,\dd y\right)\dd x$。

**第二步：检查条件。** $e^{-xy}$ 在 $(0,+\infty)\times[a,b]$ 上连续（因而可测）且**非负**，可以直接用 Tonelli 定理交换次序，不需要事先知道积分是否有限。

**第三步：换序计算。**

$$I=\int_a^b\left(\int_0^{+\infty}e^{-xy}\,\dd x\right)\dd y=\int_a^b\frac1y\,\dd y=\ln\frac ba.$$

原来的积分直接算并不容易（$\frac{e^{-ax}}{x}$ 与 $\frac{e^{-bx}}{x}$ 各自在 $0$ 附近都不可积，不能拆开），换序以后内层积分变成了初等的指数积分。

## 例 2：交换次序会改变答案的例子

设 $f(x,y)=\dfrac{x^2-y^2}{(x^2+y^2)^2}$，$(x,y)\in(0,1)^2$。计算两个累次积分，并说明这与 Fubini 定理不矛盾。

### 解

**先对 $y$ 积分。** 注意 $\dfrac{\partial}{\partial y}\left(\dfrac{y}{x^2+y^2}\right)=\dfrac{(x^2+y^2)-2y^2}{(x^2+y^2)^2}=f(x,y)$。所以对固定的 $x\in(0,1)$，

$$\int_0^1f(x,y)\,\dd y=\left[\frac{y}{x^2+y^2}\right]_{y=0}^{y=1}=\frac{1}{1+x^2},\qquad\int_0^1\left(\int_0^1f\,\dd y\right)\dd x=\int_0^1\frac{\dd x}{1+x^2}=\frac\pi4.$$

**先对 $x$ 积分。** 因为 $f(y,x)=-f(x,y)$，把上面的计算中 $x$、$y$ 的角色互换，得

$$\int_0^1\left(\int_0^1f\,\dd x\right)\dd y=-\frac\pi4.$$

**为什么不矛盾。** Fubini 定理要求 $f$ 在 $(0,1)^2$ 上可积，而这里 $\iint|f|=+\infty$。在四分之一单位圆盘 $\{r<1,\ 0<\theta<\frac\pi2\}\subseteq(0,1)^2$ 上用极坐标，$f=\dfrac{r^2\cos2\theta}{r^4}=\dfrac{\cos2\theta}{r^2}$，于是（$|f|\ge0$，可用 Tonelli 定理）

$$\iint_{(0,1)^2}|f|\,\dd x\,\dd y\ge\int_0^{\pi/2}|\cos2\theta|\,\dd\theta\int_0^1\frac{1}{r^2}\,r\,\dd r=1\cdot\int_0^1\frac{\dd r}{r}=+\infty.$$

$f$ 在原点附近的正部和负部的积分都是无穷大，两个累次积分只是两种不同的“$\infty-\infty$ 抵消方式”，与直觉里那张数表如出一辙。

## 例 3：分布函数公式

设 $f$ 是可测集 $E\subseteq\R^d$ 上的可测函数。证明 $\displaystyle\int_E|f|\,\dd m=\int_0^{+\infty}m\{x\in E:|f(x)|>\lambda\}\,\dd\lambda$，并用 $E=(0,1)$、$f(x)=x^{-1/2}$ 验证。

### 解

**证明。** 考虑 $E\times(0,+\infty)\subseteq\R^{d+1}$ 的子集

$$A=\{(x,\lambda):x\in E,\ 0<\lambda<|f(x)|\}.$$

它是可测函数 $(x,\lambda)\mapsto|f(x)|-\lambda$ 取正值的集合，故可测。$\chi_A\ge0$，由 Tonelli 定理两种次序的累次积分相等。固定 $x$，对 $\lambda$ 积分：$\int_0^{+\infty}\chi_A(x,\lambda)\,\dd\lambda=|f(x)|$（截口是区间 $(0,|f(x)|)$）。固定 $\lambda$，对 $x$ 积分：$\int_E\chi_A(x,\lambda)\,\dd x=m\{x\in E:|f(x)|>\lambda\}$。所以

$$\int_E|f(x)|\,\dd x=\int_E\left(\int_0^{+\infty}\chi_A\,\dd\lambda\right)\dd x=\int_0^{+\infty}\left(\int_E\chi_A\,\dd x\right)\dd\lambda=\int_0^{+\infty}m\{|f|>\lambda\}\,\dd\lambda.$$

**验证。** $f(x)=x^{-1/2}$ 于 $(0,1)$。当 $0<\lambda<1$ 时 $\{f>\lambda\}=(0,1)$，测度为 $1$；当 $\lambda\ge1$ 时 $\{f>\lambda\}=(0,\lambda^{-2})$，测度为 $\lambda^{-2}$。右边 $=\int_0^11\,\dd\lambda+\int_1^{+\infty}\lambda^{-2}\,\dd\lambda=1+1=2$，左边 $=\int_0^1x^{-1/2}\,\dd x=2$，相符。

这个公式是“按函数值分层”的精确表述：竖着切是 $\int|f|$，横着切是 $\int m\{|f|>\lambda\}\,\dd\lambda$，Tonelli 定理保证两种切法得到同一个面积。

# 易错点

- **不验证条件就交换积分次序。** 需要先确认被积函数非负（Tonelli），或对 $|f|$ 算出一个有限的累次积分（Fubini）。
- **以为“两个累次积分都存在且相等”就说明 $f$ 可积。** $\frac{xy}{(x^2+y^2)^2}$ 在 $[-1,1]^2$ 上两个累次积分都是 $0$，却不可积。
- **把 Fubini 定理结论中的“几乎所有 $x$”读成“所有 $x$”。** 个别 $x$ 处 $f(x,\cdot)$ 可以不可积甚至不可测，这些 $x$ 构成零测集，不影响外层积分。
- **忽视 $\sigma$-有限性。** 在计数测度这类非 $\sigma$-有限的测度下，连非负函数都不能换序。
- **只检查一个累次积分 $\int(\int f\,\dd y)\dd x$ 有限。** 要检查的是 $|f|$ 的累次积分有限；$f$ 本身的累次积分有限说明不了任何问题（例 2）。

# 题库

## [tf] 难度2
设 $f$ 是 $\R^2$ 上的可测函数。若两个累次积分 $\int_{\R}\left(\int_{\R}f\,\dd y\right)\dd x$ 与 $\int_{\R}\left(\int_{\R}f\,\dd x\right)\dd y$ 都存在、有限且相等，则 $f$ 在 $\R^2$ 上 Lebesgue 可积。

= 错

### 解析
反例：$f(x,y)=\dfrac{xy}{(x^2+y^2)^2}$（$(x,y)\in[-1,1]^2\setminus\{(0,0)\}$），其余处为 $0$。固定 $x\ne0$ 时它是 $y$ 的连续奇函数，$\int_{-1}^1f\,\dd y=0$，所以两个累次积分都是 $0$。但用极坐标，$|f|=\dfrac{|\sin\theta\cos\theta|}{r^2}$，$\iint|f|\ge\int_0^{2\pi}|\sin\theta\cos\theta|\,\dd\theta\int_0^1\dfrac{\dd r}{r}=+\infty$。Fubini 定理是“可积 $\Rightarrow$ 累次积分相等”，逆命题不成立。

## [fill] 难度2
设无穷数表 $(a_{mn})_{m,n\ge1}$ 为：$a_{mn}=1$（$n=m$），$a_{mn}=-\dfrac12$（$n=m+1$ 或 $n=m+2$），其余 $a_{mn}=0$。则先对行标 $m$ 求和、再对列标 $n$ 求和的结果 $\displaystyle\sum_{n=1}^\infty\left(\sum_{m=1}^\infty a_{mn}\right)=$ ____

= 3/2

### 解析
固定列标 $n$，这一列的非零元只可能在 $m=n$（值 $1$）、$m=n-1$（值 $-\frac12$）、$m=n-2$（值 $-\frac12$）处，前提是行标 $\ge1$。第 $1$ 列：只有 $a_{11}=1$，和为 $1$。第 $2$ 列：$a_{22}+a_{12}=1-\frac12=\frac12$。第 $n\ge3$ 列：$1-\frac12-\frac12=0$。总和为 $1+\frac12=\frac32$。而每一行的和都是 $1-\frac12-\frac12=0$，另一种次序得 $0$。两者不等，因为 $\sum_{m,n}|a_{mn}|=+\infty$：这是 Fubini 定理对“计数测度 $\times$ 计数测度”的情形。

## [fill] 难度3
$\displaystyle\int_0^1\left(\int_0^1\frac{x-y}{(x+y)^3}\,\dd y\right)\dd x=$ ____

= 1/2

### 解析
把分子写成 $x-y=2x-(x+y)$：

$$\int_0^1\frac{x-y}{(x+y)^3}\,\dd y=\int_0^1\left[\frac{2x}{(x+y)^3}-\frac{1}{(x+y)^2}\right]\dd y=\left[-\frac{x}{(x+y)^2}+\frac{1}{x+y}\right]_{y=0}^{y=1}=\frac{1}{(1+x)^2}.$$

（$y=0$ 处两项抵消为 $0$，$y=1$ 处通分得 $\frac{-x+(1+x)}{(1+x)^2}$。）再积分：$\int_0^1\dfrac{\dd x}{(1+x)^2}=\dfrac12$。由反对称性，另一种次序给出 $-\dfrac12$。次序不能交换，因为 $\dfrac{x-y}{(x+y)^3}$ 在原点附近不绝对可积。

## [choice] 难度3
$\displaystyle\int_0^{+\infty}\frac{\arctan(2x)-\arctan x}{x}\,\dd x$ 等于

- ( ) $\ln2$
- ( ) $\dfrac\pi4$
- (x) $\dfrac\pi2\ln2$
- ( ) $\pi\ln2$

### 解析
对 $x>0$，$\arctan(2x)-\arctan x=\displaystyle\int_1^2\frac{x}{1+x^2y^2}\,\dd y$（对 $y$ 求导验证：$\frac{\partial}{\partial y}\arctan(xy)=\frac{x}{1+x^2y^2}$）。所以原式 $=\displaystyle\int_0^{+\infty}\int_1^2\frac{\dd y}{1+x^2y^2}\,\dd x$。被积函数非负，由 Tonelli 定理换序：

$$\int_1^2\left(\int_0^{+\infty}\frac{\dd x}{1+x^2y^2}\right)\dd y=\int_1^2\frac{\pi}{2y}\,\dd y=\frac\pi2\ln2.$$

内层积分用代换 $u=xy$。漏掉因子 $\frac\pi2$ 会得到 $\ln2$。

## [choice] 难度3
设 $E=\{(x,y)\in[0,1]^2:x-y\in\Q\}$。则 $E$ 的二维 Lebesgue 测度是

- (x) $0$
- ( ) $\dfrac12$
- ( ) $1$
- ( ) 没有定义，因为 $E$ 不可测

### 解析
$E=\bigcup_{r\in\Q}\{(x,y)\in[0,1]^2:x-y=r\}$ 是可数条线段的并，每条线段是闭集，所以 $E$ 可测。用截口公式：对每个 $x$，截口 $E_x=\{y\in[0,1]:x-y\in\Q\}$ 是可数集，$m(E_x)=0$，故 $m(E)=\int_0^1m(E_x)\,\dd x=0$。$E$ 在正方形中稠密，但测度为零。

## [multi] 难度4
下列说法正确的有

- (x) 若 $f$ 在 $\R^2$ 上可测，且 $\displaystyle\int_{\R}\left(\int_{\R}|f(x,y)|\,\dd y\right)\dd x<\infty$，则 $f$ 在 $\R^2$ 上可积，且 $f$ 的两个累次积分相等
- ( ) 若 $f$ 在 $\R^2$ 上可测，且累次积分 $\displaystyle\int_{\R}\left(\int_{\R}f(x,y)\,\dd y\right)\dd x$ 存在且有限，则 $f$ 在 $\R^2$ 上可积
- (x) 若 $E\subseteq\R^2$ 可测且 $m(E)=0$，则对几乎所有的 $x$，截口 $E_x$ 是 $\R$ 中的零测集
- ( ) 若 $E\subseteq\R^2$ 是 Lebesgue 可测集，则对每一个 $x$，截口 $E_x$ 都是 $\R$ 中的 Lebesgue 可测集
- (x) 若 $A,B\subseteq\R$ 可测，则 $A\times B$ 是 $\R^2$ 中的可测集，且 $m(A\times B)=m(A)\,m(B)$（约定 $0\cdot\infty=0$）

### 解析
“$|f|$ 的累次积分有限”这一条是“先 Tonelli 后 Fubini”：对 $|f|$ 用 Tonelli 定理知 $\iint|f|<\infty$，再用 Fubini 定理。“$f$ 本身的一个累次积分存在且有限就可积”是错的，$\frac{x^2-y^2}{(x^2+y^2)^2}$（在 $(0,1)^2$ 上，其余处取 $0$）是反例。“零测集的几乎所有截口是零测集”由截口公式 $0=m(E)=\int m(E_x)\,\dd x$ 与“非负函数积分为零则 a.e. 为零”得到。“每一个截口都可测”是错的：取 Vitali 不可测集 $V$，$E=\{0\}\times V$ 是 $\R^2$ 中的零测集（含于直线 $x=0$），因而可测，但截口 $E_0=V$ 不可测。只能说“几乎所有”截口可测。“$m(A\times B)=m(A)\,m(B)$”是乘积测度的基本性质。

## [choice] 难度4
在 $X=Y=[0,1]$ 上，取 $\mu$ 为 Lebesgue 测度，$\nu$ 为计数测度（$\nu(B)$ 等于 $B$ 的元素个数），$D=\{(x,y):x=y\}$ 为对角线。则

$$\int_X\left(\int_Y\chi_D(x,y)\,\dd\nu(y)\right)\dd\mu(x)\quad\text{与}\quad\int_Y\left(\int_X\chi_D(x,y)\,\dd\mu(x)\right)\dd\nu(y)$$

分别等于

- ( ) $0$ 与 $0$
- ( ) $0$ 与 $1$
- (x) $1$ 与 $0$
- ( ) $1$ 与 $1$

### 解析
先对 $\nu$ 后对 $\mu$ 的累次积分：固定 $x$，$\chi_D(x,\cdot)$ 是单点集 $\{x\}$ 的特征函数，对计数测度的积分是 $\nu(\{x\})=1$；再对 $\mu$ 积分得 $\int_0^11\,\dd\mu=1$。先对 $\mu$ 后对 $\nu$ 的累次积分：固定 $y$，$\chi_D(\cdot,y)$ 是单点集 $\{y\}$ 的特征函数，对 Lebesgue 测度的积分是 $0$；再对 $\nu$ 积分得 $0$。被积函数非负，两个累次积分却不相等，原因是计数测度在不可数集 $[0,1]$ 上不是 $\sigma$-有限的，Tonelli 定理的前提不满足。

## [open] 难度4
设 $f,g\in L^1(\R)$。承认 $(x,y)\mapsto f(x-y)g(y)$ 是 $\R^2$ 上的可测函数。证明：对几乎所有的 $x\in\R$，卷积

$$(f*g)(x)=\int_{\R}f(x-y)g(y)\,\dd y$$

有定义（即被积函数关于 $y$ 可积），$f*g\in L^1(\R)$，并且 $\displaystyle\int_{\R}|f*g|\,\dd x\le\int_{\R}|f|\,\dd x\cdot\int_{\R}|g|\,\dd y$。

### 解析
记 $F(x,y)=f(x-y)g(y)$，$\|f\|_1=\int_{\R}|f|$，$\|g\|_1=\int_{\R}|g|$。

**第一步：对 $|F|$ 用 Tonelli 定理。** $|F|\ge0$ 可测，可以任选次序。先对 $x$ 积分：固定 $y$，由 Lebesgue 测度的平移不变性，$\int_{\R}|f(x-y)|\,\dd x=\|f\|_1$。所以

$$\iint_{\R^2}|F|\,\dd x\,\dd y=\int_{\R}|g(y)|\left(\int_{\R}|f(x-y)|\,\dd x\right)\dd y=\|f\|_1\|g\|_1<\infty.$$

因此 $F\in L^1(\R^2)$。

**第二步：用 Fubini 定理。** 由 $F$ 可积：对几乎所有的 $x$，$y\mapsto F(x,y)$ 在 $\R$ 上可积，即 $(f*g)(x)$ 有定义；并且 $x\mapsto(f*g)(x)$ 是可积函数。

**第三步：估计。** 由 $\left|\int F\,\dd y\right|\le\int|F|\,\dd y$ 以及第一步（Tonelli 定理允许换成先 $y$ 后 $x$ 的次序），

$$\int_{\R}|(f*g)(x)|\,\dd x\le\int_{\R}\left(\int_{\R}|F(x,y)|\,\dd y\right)\dd x=\iint_{\R^2}|F|=\|f\|_1\|g\|_1.$$

注意对个别的 $x$，卷积可以没有定义（积分发散），定理只保证这样的 $x$ 构成零测集。

## [open] 难度5
利用 $\dfrac1x=\displaystyle\int_0^{+\infty}e^{-xy}\,\dd y$（$x>0$）与 Fubini 定理，证明 $\displaystyle\lim_{A\to+\infty}\int_0^A\frac{\sin x}{x}\,\dd x=\frac\pi2$。并说明为什么不能直接在 $(0,+\infty)\times(0,+\infty)$ 上对 $e^{-xy}\sin x$ 使用 Fubini 定理。

### 解析
**第一步：在有限区间上换序。** 固定 $A>0$，

$$\int_0^A\frac{\sin x}{x}\,\dd x=\int_0^A\left(\int_0^{+\infty}e^{-xy}\sin x\,\dd y\right)\dd x.$$

在 $(0,A)\times(0,+\infty)$ 上检验绝对可积（对 $|e^{-xy}\sin x|$ 用 Tonelli 定理）：

$$\int_0^A\left(\int_0^{+\infty}e^{-xy}|\sin x|\,\dd y\right)\dd x=\int_0^A\frac{|\sin x|}{x}\,\dd x\le A<\infty.$$

所以 Fubini 定理适用，可以交换次序。

**第二步：算内层积分。** 直接求导可验证 $\dfrac{\dd}{\dd x}\left[-\dfrac{e^{-xy}(y\sin x+\cos x)}{1+y^2}\right]=e^{-xy}\sin x$，于是

$$\int_0^Ae^{-xy}\sin x\,\dd x=\frac{1-e^{-Ay}(y\sin A+\cos A)}{1+y^2}.$$

**第三步：对 $y$ 积分并估计余项。**

$$\int_0^A\frac{\sin x}{x}\,\dd x=\int_0^{+\infty}\frac{\dd y}{1+y^2}-R(A)=\frac\pi2-R(A),\qquad R(A)=\int_0^{+\infty}\frac{e^{-Ay}(y\sin A+\cos A)}{1+y^2}\,\dd y.$$

因为 $|y\sin A+\cos A|\le y+1$，且对 $y\ge0$ 有 $y+1\le2(1+y^2)$（即 $2y^2-y+1\ge0$，判别式为负），所以

$$|R(A)|\le\int_0^{+\infty}2e^{-Ay}\,\dd y=\frac2A\to0\quad(A\to+\infty).$$

故 $\lim_{A\to+\infty}\int_0^A\dfrac{\sin x}{x}\,\dd x=\dfrac\pi2$。

**为什么不能直接在整个第一象限上用。** 在 $(0,+\infty)^2$ 上，$\iint e^{-xy}|\sin x|\,\dd y\,\dd x=\int_0^{+\infty}\dfrac{|\sin x|}{x}\,\dd x=+\infty$，$e^{-xy}\sin x$ 不可积，Fubini 定理的前提不成立。与之呼应，$\dfrac{\sin x}{x}$ 在 $(0,+\infty)$ 上本来就不是 Lebesgue 可积的，$\dfrac\pi2$ 是反常积分（先截断再取极限）的值，所以必须先在 $(0,A)$ 上换序，再令 $A\to+\infty$。
