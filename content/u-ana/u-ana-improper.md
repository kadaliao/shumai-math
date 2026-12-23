---
id: u-ana-improper
summary: 把定积分推广到无穷区间和无界函数：无穷积分与瑕积分的定义、比较判别法、绝对收敛与条件收敛。
---

# 直觉

Riemann 积分有两个硬性限制：积分区间有限，被积函数有界。但很多自然的问题会越过这两条线。例如：曲线 $y=\dfrac1{x^2}$ 在 $x\ge1$ 的部分与 $x$ 轴之间是一条无限延伸的“尾巴”，它的面积是多少？

做法很朴素：先算到 $A$ 为止的面积 $\int_1^A\dfrac{\dd x}{x^2}=1-\dfrac1A$，再让 $A\to+\infty$，得到 $1$。无限长的区域可以有有限的面积。但把 $\dfrac1{x^2}$ 换成 $\dfrac1x$，$\int_1^A\dfrac{\dd x}{x}=\ln A\to+\infty$，面积就是无穷大了。两条曲线看起来都贴向 $x$ 轴，区别只在于贴近得够不够快。

```plot
y = 1/x
y = 1/x^2
x: 1, 10
y: 0, 1.1
```

所以反常积分的核心问题是**收敛还是发散**，而判断的基本思想是“和标准的 $\dfrac1{x^p}$ 比快慢”。此外还有一种更微妙的收敛：$\dfrac{\sin x}x$ 的尾巴面积本身是无穷的，但正负部分相互抵消后积分仍然收敛，这就是条件收敛。

# 讲解

## 无穷积分

设 $f$ 在 $[a,+\infty)$ 上有定义，在每个 $[a,A]$ 上可积。若极限

$$\int_a^{+\infty}f(x)\,\dd x=\lim_{A\to+\infty}\int_a^Af(x)\,\dd x$$

存在（有限），称无穷积分**收敛**，否则称**发散**。$\int_{-\infty}^b$ 类似定义。对于 $\int_{-\infty}^{+\infty}f$，任取一点 $c$ 拆成 $\int_{-\infty}^c+\int_c^{+\infty}$，**两个积分都收敛**才称它收敛。这比“对称地取极限” $\lim\limits_{A\to+\infty}\int_{-A}^Af$ 要求更高；后者称为 Cauchy 主值。

## 瑕积分

设 $f$ 在 $[a,b)$ 上有定义，在 $b$ 的左邻域内无界（$b$ 称为**瑕点**），在每个 $[a,b-\eta]$ 上可积。若极限

$$\int_a^bf(x)\,\dd x=\lim_{\eta\to0^+}\int_a^{b-\eta}f(x)\,\dd x$$

存在，称瑕积分收敛。瑕点在左端点或区间内部时类似处理；内部有瑕点 $c$ 时拆成 $\int_a^c+\int_c^b$，两部分都收敛才算收敛。一个积分同时有几处“毛病”（如 $\int_0^{+\infty}$ 且 $0$ 是瑕点）时，要拆成每段只含一处毛病的积分分别讨论。

## 标准尺子：p-积分

$$\int_1^{+\infty}\frac{\dd x}{x^p}\ \begin{cases}\text{收敛},&p>1,\\ \text{发散},&p\le1;\end{cases}\qquad\int_0^1\frac{\dd x}{x^p}\ \begin{cases}\text{收敛},&p<1,\\ \text{发散},&p\ge1.\end{cases}$$

两者的方向正好相反，$p=1$ 时都发散。因此 $\int_0^{+\infty}\dfrac{\dd x}{x^p}$ 对任何 $p$ 都发散。

## 收敛的 Cauchy 准则

$\int_a^{+\infty}f$ 收敛，当且仅当对任意 $\varepsilon>0$ 存在 $A_0\ge a$，使得当 $A',A''>A_0$ 时

$$\left|\int_{A'}^{A''}f(x)\,\dd x\right|<\varepsilon.$$

这是函数极限的 Cauchy 准则用于 $F(A)=\int_a^Af$ 的结果。

## 非负函数的判别法

设在 $[a,+\infty)$ 上 $f,g\ge0$。此时 $F(A)=\int_a^Af$ 单调递增，收敛等价于 $F$ 有上界。

> **比较判别法** 若 $0\le f(x)\le g(x)$（$x$ 充分大时），则 $\int_a^{+\infty}g$ 收敛 $\Rightarrow\int_a^{+\infty}f$ 收敛；$\int_a^{+\infty}f$ 发散 $\Rightarrow\int_a^{+\infty}g$ 发散。

> **极限形式** 设 $g>0$，$\lim\limits_{x\to+\infty}\dfrac{f(x)}{g(x)}=l$。
> - 若 $0<l<+\infty$，两个积分同敛散；
> - 若 $l=0$，$\int g$ 收敛 $\Rightarrow\int f$ 收敛；
> - 若 $l=+\infty$，$\int g$ 发散 $\Rightarrow\int f$ 发散。

取 $g(x)=\dfrac1{x^p}$ 得 **Cauchy 判别法**：设 $\lim\limits_{x\to+\infty}x^pf(x)=l$，则 $p>1$ 且 $0\le l<+\infty$ 时收敛；$p\le1$ 且 $0<l\le+\infty$ 时发散。

瑕积分有完全平行的结论，尺子换成 $\dfrac1{(x-a)^p}$ 或 $\dfrac1{(b-x)^p}$，收敛的范围是 $p<1$。

这些判别法只适用于**不变号**的函数。

## 绝对收敛与条件收敛

若 $\int_a^{+\infty}|f|$ 收敛，称 $\int_a^{+\infty}f$ **绝对收敛**。由 Cauchy 准则与 $\left|\int_{A'}^{A''}f\right|\le\int_{A'}^{A''}|f|$ 得：

> **定理** 绝对收敛的反常积分必收敛。

收敛但不绝对收敛称为**条件收敛**。判别条件收敛要用下面两个判别法（证明基于积分第二中值定理）：

> **Dirichlet 判别法** 若 $F(A)=\int_a^Af$ 在 $[a,+\infty)$ 上有界，$g$ 单调且 $\lim\limits_{x\to+\infty}g(x)=0$，则 $\int_a^{+\infty}fg$ 收敛。

> **Abel 判别法** 若 $\int_a^{+\infty}f$ 收敛，$g$ 在 $[a,+\infty)$ 上单调有界，则 $\int_a^{+\infty}fg$ 收敛。

## 与“被积函数趋于零”的关系

对数项级数，收敛必须通项趋于零。无穷积分**没有**这样的结论：

- $f(x)\to0$ 不能保证收敛：$\int_1^{+\infty}\dfrac{\dd x}x$ 发散；
- 收敛也不能保证 $f(x)\to0$：$\int_0^{+\infty}\sin(x^2)\,\dd x$ 收敛，被积函数却一直在 $\pm1$ 之间振荡。

不过，若 $\int_a^{+\infty}f$ 收敛且 $\lim\limits_{x\to+\infty}f(x)$ 存在，则该极限一定是 $0$；若 $f$ 一致连续且积分收敛，也有 $f(x)\to0$。

# 例题

## 例 1：按定义计算

计算（1）$\int_0^{+\infty}xe^{-x}\,\dd x$；（2）$\int_0^1\ln x\,\dd x$。

### 解

**（1）** 先算有限区间上的积分，分部积分：

$$\int_0^Axe^{-x}\,\dd x=-xe^{-x}\Big|_0^A+\int_0^Ae^{-x}\,\dd x=-Ae^{-A}+1-e^{-A}.$$

令 $A\to+\infty$，$Ae^{-A}\to0$，$e^{-A}\to0$，所以积分收敛，值为 $1$。

**（2）** $x\to0^+$ 时 $\ln x\to-\infty$，$0$ 是瑕点。

$$\int_\eta^1\ln x\,\dd x=(x\ln x-x)\Big|_\eta^1=-1-\eta\ln\eta+\eta.$$

令 $\eta\to0^+$，$\eta\ln\eta\to0$，所以积分收敛，值为 $-1$。

熟练后可以把极限过程并入记号，写成 $-xe^{-x}\Big|_0^{+\infty}$，但心里要清楚每一项代入“无穷”或瑕点都是在取极限。

## 例 2：拆分后分别用比较判别法

讨论 $\int_0^{+\infty}\dfrac{\dd x}{\sqrt x\,(1+x)}$ 的敛散性；若收敛，求其值。

### 解

被积函数为正。它有两处毛病：$0$ 是瑕点，上限是 $+\infty$。拆成 $\int_0^1+\int_1^{+\infty}$。

**在 $0$ 附近。** $\dfrac1{\sqrt x(1+x)}\sim\dfrac1{x^{1/2}}$（$x\to0^+$），$p=\dfrac12<1$，瑕积分收敛。

**在 $+\infty$ 附近。** $\dfrac1{\sqrt x(1+x)}\sim\dfrac1{x^{3/2}}$（$x\to+\infty$），$p=\dfrac32>1$，无穷积分收敛。

两部分都收敛，所以原积分收敛。

**求值。** 令 $x=t^2$（$t>0$），$\dd x=2t\,\dd t$：

$$\int_0^{+\infty}\frac{\dd x}{\sqrt x\,(1+x)}=\int_0^{+\infty}\frac{2t\,\dd t}{t(1+t^2)}=2\arctan t\Big|_0^{+\infty}=\pi.$$

## 例 3：条件收敛的典型例子

证明 $\int_1^{+\infty}\dfrac{\sin x}x\,\dd x$ 条件收敛。

### 解

**收敛。** 取 $f(x)=\sin x$，$g(x)=\dfrac1x$。$\left|\int_1^A\sin x\,\dd x\right|=|\cos1-\cos A|\le2$ 有界，$g$ 单调递减趋于 $0$。由 Dirichlet 判别法，积分收敛。

**不绝对收敛。** 利用 $|\sin x|\ge\sin^2x=\dfrac{1-\cos2x}2$：

$$\frac{|\sin x|}{x}\ge\frac1{2x}-\frac{\cos2x}{2x}.$$

$\int_1^{+\infty}\dfrac{\cos2x}{2x}\,\dd x$ 由 Dirichlet 判别法收敛，而 $\int_1^{+\infty}\dfrac{\dd x}{2x}$ 发散，所以右边的积分发散到 $+\infty$。由比较判别法，$\int_1^{+\infty}\dfrac{|\sin x|}x\,\dd x$ 发散。

综上，原积分条件收敛。（顺便一提，$\int_0^{+\infty}\dfrac{\sin x}x\,\dd x=\dfrac\pi2$，这里 $0$ 不是瑕点，因为 $\dfrac{\sin x}x\to1$。）

# 易错点

- 把 $\int_{-\infty}^{+\infty}f$ 当成对称极限 $\lim\limits_{A\to+\infty}\int_{-A}^Af$。例如 $\int_{-\infty}^{+\infty}\dfrac{x}{1+x^2}\,\dd x$：对称极限是 $0$，但 $\int_0^{+\infty}\dfrac{x}{1+x^2}\,\dd x$ 发散，所以这个反常积分发散。
- 没有发现区间内部的瑕点。$\int_{-1}^1\dfrac{\dd x}x$ 不能由“奇函数”得出 $0$，它在 $0$ 处发散。
- 对变号函数使用比较判别法。比较判别法只对非负（或不变号）函数有效；变号时应先考察绝对收敛，再考虑 Dirichlet、Abel 判别法。
- 记混 p-积分在 $0$ 处和 $+\infty$ 处的收敛范围。
- 认为“无穷积分收敛，则被积函数趋于零”。这是数项级数的性质，对积分不成立。

# 题库

## [choice] 难度1
反常积分 $\int_1^{+\infty}\dfrac{\dd x}{x^p}$ 收敛的充要条件是

- (x) $p>1$
- ( ) $p\ge1$
- ( ) $p<1$
- ( ) $p>0$

### 解析
$p\ne1$ 时 $\int_1^A\dfrac{\dd x}{x^p}=\dfrac{A^{1-p}-1}{1-p}$，当 $p>1$ 时 $A^{1-p}\to0$，极限为 $\dfrac1{p-1}$；当 $p<1$ 时趋于 $+\infty$。$p=1$ 时 $\int_1^A\dfrac{\dd x}x=\ln A\to+\infty$。所以恰好当 $p>1$ 时收敛。$p<1$ 是瑕积分 $\int_0^1\dfrac{\dd x}{x^p}$ 的收敛范围，不要记混。

## [fill] 难度2
$\int_0^{+\infty}e^{-2x}\,\dd x=$ ____

= 1/2

### 解析
$\int_0^Ae^{-2x}\,\dd x=\dfrac12\left(1-e^{-2A}\right)\to\dfrac12$（$A\to+\infty$）。

## [tf] 难度2
因为 $\dfrac1x$ 是奇函数，所以 $\int_{-1}^1\dfrac{\dd x}x=0$。

= 错

### 解析
$x=0$ 是区间内部的瑕点，必须拆成 $\int_{-1}^0\dfrac{\dd x}x+\int_0^1\dfrac{\dd x}x$，两部分都收敛才算收敛。而 $\int_0^1\dfrac{\dd x}{x}=\lim\limits_{\eta\to0^+}(-\ln\eta)=+\infty$ 发散，所以原积分发散。“奇函数在对称区间上积分为零”只对可积（或积分收敛）的情形成立。

## [choice] 难度3
下列反常积分中收敛的是

- (x) $\int_1^{+\infty}\dfrac{\dd x}{x\sqrt{x+1}}$
- ( ) $\int_1^{+\infty}\dfrac{\dd x}{\sqrt{x^2+1}}$
- ( ) $\int_0^1\dfrac{\dd x}{\sin x}$
- ( ) $\int_2^{+\infty}\dfrac{\dd x}{x\ln x}$

### 解析
$\dfrac1{x\sqrt{x+1}}\sim\dfrac1{x^{3/2}}$（$x\to+\infty$），$p=\frac32>1$，收敛。$\dfrac1{\sqrt{x^2+1}}\sim\dfrac1x$（$x\to+\infty$），发散。$\int_0^1\dfrac{\dd x}{\sin x}$ 以 $0$ 为瑕点，$\dfrac1{\sin x}\sim\dfrac1x$（$x\to0^+$），$p=1$，发散。对 $\dfrac1{x\ln x}$ 直接计算：$\int_2^A\dfrac{\dd x}{x\ln x}=\ln\ln A-\ln\ln2\to+\infty$，发散；它比 $\dfrac1x$ 小，但小得不够多。

## [fill] 难度3
$\int_1^{+\infty}\dfrac{\ln x}{x^2}\,\dd x=$ ____

= 1

### 解析
分部积分，取 $u=\ln x$，$\dd v=\dfrac{\dd x}{x^2}$，$v=-\dfrac1x$：

$$\int_1^A\frac{\ln x}{x^2}\,\dd x=-\frac{\ln x}x\Big|_1^A+\int_1^A\frac{\dd x}{x^2}=-\frac{\ln A}A+1-\frac1A.$$

令 $A\to+\infty$，$\dfrac{\ln A}A\to0$，所以积分等于 $1$。

## [multi] 难度4
设 $f$ 在 $[a,+\infty)$ 上连续。下列命题正确的有

- (x) 若 $\int_a^{+\infty}|f(x)|\,\dd x$ 收敛，则 $\int_a^{+\infty}f(x)\,\dd x$ 收敛
- ( ) 若 $\int_a^{+\infty}f(x)\,\dd x$ 收敛，则 $\lim\limits_{x\to+\infty}f(x)=0$
- ( ) 若 $\lim\limits_{x\to+\infty}f(x)=0$，则 $\int_a^{+\infty}f(x)\,\dd x$ 收敛
- (x) 若 $\int_a^{+\infty}f(x)\,\dd x$ 收敛，且 $\lim\limits_{x\to+\infty}f(x)$ 存在，则这个极限等于 $0$

### 解析
“$\int|f|$ 收敛则 $\int f$ 收敛”就是绝对收敛必收敛。“积分收敛则 $f(x)\to0$”错：$\int_0^{+\infty}\sin(x^2)\,\dd x$ 收敛（令 $t=x^2$ 化为 $\int\frac{\sin t}{2\sqrt t}\dd t$，用 Dirichlet 判别法），但 $\sin(x^2)$ 没有极限。“$f(x)\to0$ 则积分收敛”错：$f(x)=\frac1x$ 趋于 $0$，积分却发散。“积分收敛且极限存在，则极限为 $0$”对：反设极限为 $L\ne0$，不妨 $L>0$，则 $x$ 充分大时 $f(x)>\frac L2$，$\int_{A}^{2A}f>\frac{LA}2\to+\infty$，与 Cauchy 准则矛盾。

## [choice] 难度4
设 $p>0$。反常积分 $\int_1^{+\infty}\dfrac{\sin x}{x^p}\,\dd x$ **条件收敛**的 $p$ 的取值范围是

- (x) $0<p\le1$
- ( ) $p>1$
- ( ) $0<p<1$
- ( ) $p\ge1$

### 解析
$p>1$ 时 $\left|\dfrac{\sin x}{x^p}\right|\le\dfrac1{x^p}$，绝对收敛。$0<p\le1$ 时：$\int_1^A\sin x\,\dd x$ 有界，$\dfrac1{x^p}$ 单调趋于 $0$，由 Dirichlet 判别法收敛；另一方面 $\dfrac{|\sin x|}{x^p}\ge\dfrac{\sin^2x}{x^p}=\dfrac1{2x^p}-\dfrac{\cos2x}{2x^p}$，其中 $\int\dfrac{\cos2x}{2x^p}$ 收敛而 $\int\dfrac{\dd x}{2x^p}$（$p\le1$）发散，所以不绝对收敛。因此条件收敛的范围是 $0<p\le1$，端点 $p=1$ 包含在内。

## [open] 难度4
讨论反常积分 $\int_0^{+\infty}\dfrac{x^{p-1}}{1+x}\,\dd x$ 的敛散性（$p$ 为实数）。

### 解析
被积函数为正，可以用比较判别法。积分可能在 $0$ 处有瑕点，上限又是 $+\infty$，拆成 $I_1=\int_0^1$ 与 $I_2=\int_1^{+\infty}$。

**$I_1$：** $x\to0^+$ 时 $\dfrac{x^{p-1}}{1+x}\sim x^{p-1}=\dfrac1{x^{1-p}}$。由瑕积分的 p-判别，收敛当且仅当 $1-p<1$，即 $p>0$。（$p\ge1$ 时被积函数在 $0$ 附近有界，是普通积分，也包含在 $p>0$ 中。）

**$I_2$：** $x\to+\infty$ 时 $\dfrac{x^{p-1}}{1+x}\sim x^{p-2}=\dfrac1{x^{2-p}}$。由无穷积分的 p-判别，收敛当且仅当 $2-p>1$，即 $p<1$。

**结论：** 两部分都收敛才收敛，所以原积分当且仅当 $0<p<1$ 时收敛。（可以证明此时它的值是 $\dfrac{\pi}{\sin p\pi}$。）

## [open] 难度5
设 $f$ 在 $[a,+\infty)$ 上一致连续，且 $\int_a^{+\infty}f(x)\,\dd x$ 收敛。证明 $\lim\limits_{x\to+\infty}f(x)=0$。

### 解析
**反证。** 设 $f(x)\not\to0$。则存在 $\varepsilon_0>0$ 和数列 $x_n\to+\infty$ 使 $|f(x_n)|\ge\varepsilon_0$。

**用一致连续把“一点大”变成“一段大”。** 由一致连续性，存在 $\delta>0$，只要 $|x'-x''|\le\delta$ 就有 $|f(x')-f(x'')|<\dfrac{\varepsilon_0}2$。于是对 $x\in[x_n,x_n+\delta]$，

$$|f(x)|\ge|f(x_n)|-|f(x)-f(x_n)|>\varepsilon_0-\frac{\varepsilon_0}2=\frac{\varepsilon_0}2.$$

$f$ 连续且在这一段上不为零，所以在 $[x_n,x_n+\delta]$ 上不变号，从而

$$\left|\int_{x_n}^{x_n+\delta}f(x)\,\dd x\right|=\int_{x_n}^{x_n+\delta}|f(x)|\,\dd x\ge\frac{\varepsilon_0\delta}2.$$

**与 Cauchy 准则矛盾。** 积分收敛，取 $\varepsilon=\dfrac{\varepsilon_0\delta}2$，应存在 $A_0$，使得当 $A',A''>A_0$ 时 $\left|\int_{A'}^{A''}f\right|<\dfrac{\varepsilon_0\delta}2$。但 $x_n\to+\infty$，取 $n$ 使 $x_n>A_0$，令 $A'=x_n$、$A''=x_n+\delta$，就与上面的估计矛盾。

所以 $\lim\limits_{x\to+\infty}f(x)=0$。注意 $\delta$ 与 $n$ 无关是关键：仅仅连续时，“大”的那一段可以越来越窄，$\sin(x^2)$ 就是这样。
