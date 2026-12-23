---
id: u-real-integral
summary: 按函数值分层、用测度加权求和，分三步定义 Lebesgue 积分，并弄清它与 Riemann 积分、反常积分的关系。
---

# 直觉

Lebesgue 本人打过一个比方：要数清一袋硬币的总金额，可以按掏出来的顺序一枚一枚地加（Riemann 的办法）；也可以先按面值分堆，数出每种面值有多少枚，再用“面值 $\times$ 枚数”相加（Lebesgue 的办法）。两种办法对规规矩矩的函数给出同一个答案，但第二种办法不在乎硬币掏出来的顺序有多乱。

对函数而言，Riemann 积分把**定义域**切成小区间，要求每个小区间上函数值变化不大，所以它害怕剧烈振荡。Lebesgue 积分把**值域**切成小段，对每一段问“函数值落在这一段的那些 $x$ 的测度是多少”。Dirichlet 函数只取两个值：取 $1$ 的点（有理数）测度为 $0$，取 $0$ 的点测度为 $1$，于是积分是 $1\times0+0\times1=0$。在 Riemann 意义下不可积的函数，在这里毫无困难。

换一套定义的回报不只是“能积的函数变多了”。更重要的是，新的积分与极限交换时条件宽松得多，并且可积函数全体构成完备的空间，这些是后面几节的内容。本节先把定义搭起来，并回答一个自然的问题：它和已经学过的 Riemann 积分、反常积分是什么关系？

# 讲解

## 三步定义

设 $E\subseteq\R$ 可测，积分记作 $\int_Ef\,\dd m$ 或 $\int_Ef(x)\,\dd x$。

**第一步：非负简单函数。** 设 $\varphi=\sum_{i=1}^Na_i\chi_{E_i}$，$a_i\ge0$，$E_i\subseteq E$ 可测。定义

$$\int_E\varphi\,\dd m=\sum_{i=1}^Na_i\,m(E_i),$$

约定 $0\cdot\infty=0$。可以验证它与 $\varphi$ 的写法无关（各 $E_i$ 是否相交都不要紧）。这一步就是“面值 $\times$ 枚数”。

**第二步：非负可测函数。** 对 $f\ge0$ 可测，定义

$$\int_Ef\,\dd m=\sup\left\{\int_E\varphi\,\dd m:\ 0\le\varphi\le f,\ \varphi\text{ 是简单函数}\right\}.$$

这个值总有意义，可以是 $+\infty$。

**第三步：一般可测函数。** 把 $f$ 分成正部与负部，$f=f^+-f^-$，$|f|=f^++f^-$。若 $\int_Ef^+$ 与 $\int_Ef^-$ 至少有一个有限，定义

$$\int_Ef\,\dd m=\int_Ef^+\,\dd m-\int_Ef^-\,\dd m.$$

若两者**都有限**，称 $f$ 在 $E$ 上 **Lebesgue 可积**，记 $f\in L(E)$ 或 $L^1(E)$。

由 $|f|=f^++f^-$ 立刻看出：

> 对可测函数 $f$，$f$ 可积 $\iff$ $|f|$ 可积 $\iff\int_E|f|\,\dd m<\infty$。

所以 Lebesgue 积分是一种**绝对收敛**的积分：正的部分和负的部分必须各自有限，不允许靠正负抵消来“条件收敛”。

## 基本性质

设 $f,g\in L(E)$。

- **线性**：$\int_E(\alpha f+\beta g)=\alpha\int_Ef+\beta\int_Eg$。
- **单调性**：$f\le g$ a.e. $\Rightarrow\int_Ef\le\int_Eg$；特别地 $\left|\int_Ef\right|\le\int_E|f|$。
- **零测集不起作用**：$f=g$ a.e. $\Rightarrow\int_Ef=\int_Eg$；$m(E)=0$ 时任何函数的积分为 $0$。
- **Chebyshev 不等式**：对 $\lambda>0$，$m\{x\in E:|f(x)|\ge\lambda\}\le\dfrac1\lambda\int_E|f|$。
- 由 Chebyshev 不等式：$\int_E|f|=0\iff f=0$ a.e.；$f$ 可积 $\Rightarrow f$ a.e. 有限。
- **对积分区域的可数可加性**：若 $E=\bigcup_kE_k$，$E_k$ 可测且两两不交，则 $\int_Ef=\sum_k\int_{E_k}f$（对非负可测函数也成立，允许取 $+\infty$；证明要用下一节的单调收敛定理）。
- **积分的绝对连续性**：对任意 $\varepsilon>0$，存在 $\delta>0$，只要可测集 $A\subseteq E$ 满足 $m(A)<\delta$，就有 $\int_A|f|<\varepsilon$。

## 与 Riemann 积分的关系

> **定理** 设 $f$ 是 $[a,b]$ 上的有界函数。
>
> 1. （Lebesgue 判别法）$f$ 在 $[a,b]$ 上 Riemann 可积 $\iff$ $f$ 的间断点集是零测集（即 $f$ 几乎处处连续）。
> 2. 若 $f$ Riemann 可积，则 $f$ Lebesgue 可积，并且两种积分的值相等。

**证明思路** 取一列逐次加细、细度趋于 $0$ 的分割。在第 $n$ 个分割的每个小区间上，分别取 $f$ 的下确界和上确界，得到阶梯函数 $l_n\le f\le u_n$，它们的积分恰是 Darboux 下和与上和。$l_n$ 递增、$u_n$ 递减，设极限为 $l\le f\le u$，它们是可测函数，且（由下一节的收敛定理）$\int l=$ 下积分，$\int u=$ 上积分。于是

$$f\ \text{Riemann 可积}\iff\int_{[a,b]}(u-l)\,\dd m=0\iff u=l\ \text{a.e.}$$

而在不是分点的 $x$ 处，$u(x)=l(x)$ 恰好等价于 $f$ 在 $x$ 连续，这就是第 1 条。此时 $f=l$ a.e.，所以 $f$ 可测，且 $\int f\,\dd m=\int l\,\dd m$ 等于 Riemann 积分，这是第 2 条。

第 1 条把“Riemann 可积”这个原本要靠上下和验证的性质，变成了一句关于间断点的话：单调函数（间断点可数）、只有有限个或可数个间断点的有界函数都 Riemann 可积；Dirichlet 函数处处间断，所以不可积。

| | Riemann 积分 | Lebesgue 积分 |
| --- | --- | --- |
| 切分对象 | 定义域 | 值域 |
| 适用函数 | 有界且几乎处处连续 | 可测且 $\int\lvert f\rvert<\infty$ |
| 改动零测集上的值 | 可能破坏可积性 | 不影响 |
| 无界函数、无界区间 | 需另行定义反常积分 | 同一个定义直接适用 |
| 条件收敛 | 反常积分允许 | 不允许 |

## 与反常积分的关系

设 $f$ 在每个有限区间 $[a,b]$ 上 Riemann 可积。

- 若反常积分 $\int_a^{+\infty}|f(x)|\,\dd x$ 收敛（**绝对收敛**），则 $f\in L([a,+\infty))$，且 Lebesgue 积分等于反常积分的值。无界函数的瑕积分同理。
- 若反常积分只是**条件收敛**，则 $f$ **不是** Lebesgue 可积的，因为 $\int|f|=+\infty$。

典型例子是 $\dfrac{\sin x}{x}$：反常积分 $\int_0^{+\infty}\dfrac{\sin x}{x}\,\dd x=\dfrac\pi2$ 收敛，但它在 $[0,+\infty)$ 上不 Lebesgue 可积（例 3）。所以严格说来，两种积分互不包含：Lebesgue 积分囊括了通常的 Riemann 积分和绝对收敛的反常积分，却不包括条件收敛的反常积分。

# 例题

## 例 1：Riemann 不可积而 Lebesgue 可积

在 $[0,1]$ 上定义 $f(x)=x^2$（$x$ 为无理数），$f(x)=5$（$x$ 为有理数）。讨论 $f$ 的 Riemann 可积性，并求 $\int_{[0,1]}f\,\dd m$。

### 解

**Riemann 不可积。** 任取 $x_0\in[0,1]$。沿无理点趋于 $x_0$ 时 $f\to x_0^2\le1$，沿有理点趋于 $x_0$ 时 $f\to5$，两者不等，所以 $f$ 在 $x_0$ 间断。间断点集是整个 $[0,1]$，测度为 $1$，不是零测集。由 Lebesgue 判别法，$f$ 不 Riemann 可积。

**Lebesgue 积分。** 令 $g(x)=x^2$。$f$ 与 $g$ 只在有理点上不同，而 $m(\Q\cap[0,1])=0$，所以 $f=g$ a.e.，$f$ 可测，且

$$\int_{[0,1]}f\,\dd m=\int_{[0,1]}g\,\dd m=\int_0^1x^2\,\dd x=\frac13.$$

最后一步用到：连续函数 $g$ 的 Lebesgue 积分等于它的 Riemann 积分。计算 Lebesgue 积分的常用套路就是：先在零测集上把函数“修好”，再用 Riemann 积分算。

## 例 2：用 Lebesgue 判别法判断 Riemann 可积性

判断下列 $[0,1]$ 上的函数是否 Riemann 可积。（1）Riemann 函数：$R(x)=\dfrac1q$（$x=\dfrac pq$ 为既约分数，$q\ge1$），$R(x)=0$（$x$ 为无理数）。（2）Cantor 三分集 $C$ 的特征函数 $\chi_C$。（3）测度为 $\dfrac12$ 的胖 Cantor 集 $K$（不含任何区间的闭集）的特征函数 $\chi_K$。

### 解

三个函数都有界，只需看间断点集的测度。

（1）$R$ 在无理点连续（对任意 $\varepsilon>0$，分母不超过 $1/\varepsilon$ 的既约分数在 $[0,1]$ 中只有有限个，无理点附近可以避开它们），在有理点间断。间断点集是可数集，测度为零，所以 $R$ Riemann 可积；又 $R=0$ a.e.，积分为 $0$。

（2）若 $x\notin C$：补集是开集，$x$ 的某个邻域内 $\chi_C\equiv0$，连续。若 $x\in C$：$C$ 不含区间，$x$ 的任何邻域内都有 $C$ 之外的点，那里 $\chi_C=0\ne1=\chi_C(x)$，间断。所以间断点集恰为 $C$，$m(C)=0$，$\chi_C$ Riemann 可积，积分为 $0$。

（3）同样的推理（只用到“闭且不含区间”）表明 $\chi_K$ 的间断点集恰为 $K$，但 $m(K)=\dfrac12>0$，所以 $\chi_K$ **不** Riemann 可积。它的 Lebesgue 积分是 $m(K)=\dfrac12$。

（2）与（3）的函数长得几乎一样，都是无处稠密闭集的特征函数，可积性却相反：决定 Riemann 可积性的是间断点集的测度，而不是它的拓扑形态。

## 例 3：$\dfrac{\sin x}{x}$ 不是 Lebesgue 可积的

证明 $f(x)=\dfrac{\sin x}{x}$ 在 $(0,+\infty)$ 上不 Lebesgue 可积。

### 解

只需证明 $\int_{(0,+\infty)}|f|\,\dd m=+\infty$。在区间 $[k\pi,(k+1)\pi]$（$k\ge0$）上，$\dfrac1x\ge\dfrac{1}{(k+1)\pi}$，所以

$$\int_{k\pi}^{(k+1)\pi}\frac{|\sin x|}{x}\,\dd x\ge\frac{1}{(k+1)\pi}\int_{k\pi}^{(k+1)\pi}|\sin x|\,\dd x=\frac{2}{(k+1)\pi}.$$

对 $k=0,1,\dots,N-1$ 求和，由积分的单调性，

$$\int_{(0,+\infty)}|f|\,\dd m\ge\int_0^{N\pi}\frac{|\sin x|}{x}\,\dd x\ge\frac2\pi\sum_{k=1}^{N}\frac1k\to+\infty\quad(N\to\infty).$$

所以 $|f|$ 不可积，从而 $f$ 不可积。直观上，正的“波峰”面积之和与负的“波谷”面积之和都是 $+\infty$，反常积分 $\dfrac\pi2$ 是两者按从左到右的顺序交替抵消的结果；Lebesgue 积分不承认这种依赖顺序的抵消。

# 易错点

- **以为 Lebesgue 可积的函数类包含一切“广义可积”的函数。** 条件收敛的反常积分（如 $\frac{\sin x}{x}$）不是 Lebesgue 积分。
- **混淆“积分有意义”与“可积”。** 非负可测函数的积分总有意义，但可以是 $+\infty$；可积要求 $\int|f|<\infty$。
- **由 $|f|$ 可积推 $f$ 可积时忘了可测性。** “$f$ 可积 $\iff|f|$ 可积”的前提是 $f$ 可测；不可测的 $f$ 可以有可积的 $|f|$。
- **认为可积函数必有界，或 a.e. 有限的函数必可积。** $x^{-1/2}$ 在 $(0,1)$ 上可积而无界；$\frac1x$ 在 $(0,1)$ 上处处有限却不可积。
- **用间断点“个数”判断 Riemann 可积性。** 标准是间断点集的**测度**：可以有不可数个间断点而可积（$\chi_C$），也可以因间断点集测度为正而不可积（$\chi_K$）。

# 题库

## [fill] 难度1
设简单函数 $\varphi=3\chi_{[0,2]}+5\chi_{[1,4]}$，则 $\int_{\R}\varphi\,\dd m=$ ____

= 21

### 解析
简单函数的积分对系数是线性的，与表示是否“标准”无关：$3\,m([0,2])+5\,m([1,4])=3\times2+5\times3=21$。也可以先化成不交的表示验证：$\varphi$ 在 $[0,1)$ 上取 $3$，在 $[1,2]$ 上取 $8$，在 $(2,4]$ 上取 $5$，积分 $=3+8+10=21$。

## [choice] 难度2
在 $[0,1]$ 上定义 $f(x)=2x$（$x$ 为无理数），$f(x)=7$（$x$ 为有理数）。则 Lebesgue 积分 $\int_{[0,1]}f\,\dd m$ 等于

- (x) $1$
- ( ) $7$
- ( ) $0$
- ( ) 不存在，因为 $f$ 处处不连续

### 解析
$f$ 与连续函数 $g(x)=2x$ 只在有理点上不同，有理点全体是零测集，所以 $\int f\,\dd m=\int_0^12x\,\dd x=1$。$f$ 处处不连续只说明它不 Riemann 可积，不影响 Lebesgue 积分。填 $0$ 是照搬了 Dirichlet 函数的结论；填 $7$ 是把零测集上的值当成了主角。

## [tf] 难度2
设 $f$ 是可测集 $E$ 上的可测函数。则 $f$ 在 $E$ 上 Lebesgue 可积当且仅当 $|f|$ 在 $E$ 上 Lebesgue 可积。

= 对

### 解析
$|f|=f^++f^-$，且 $0\le f^\pm\le|f|$。若 $f$ 可积，则 $\int f^+$、$\int f^-$ 都有限，$\int|f|=\int f^++\int f^-<\infty$；反之若 $\int|f|<\infty$，由单调性 $\int f^\pm\le\int|f|<\infty$。这是 Lebesgue 积分与条件收敛的反常积分的根本区别。注意“$f$ 可测”这个前提不能少。

## [choice] 难度3
下列 $[0,1]$ 上的函数中，在通常的定积分意义下（不含反常积分）Riemann 可积的是

- ( ) Dirichlet 函数 $\chi_{\Q\cap[0,1]}$
- (x) Cantor 三分集的特征函数 $\chi_C$
- ( ) 测度为 $\frac12$ 的胖 Cantor 集 $K$（不含区间的闭集）的特征函数 $\chi_K$
- ( ) $f(x)=\dfrac{1}{\sqrt x}$（$0<x\le1$），$f(0)=0$

### 解析
有界函数 Riemann 可积当且仅当间断点集为零测集。$\chi_C$ 的间断点集恰是 $C$，$m(C)=0$，可积。Dirichlet 函数处处间断，间断点集测度为 $1$；$\chi_K$ 的间断点集是 $K$，测度为 $\frac12$；这两个都不可积。$\frac1{\sqrt x}$ 无界，不是通常意义下的 Riemann 可积函数（它的瑕积分收敛，也 Lebesgue 可积，但那是另一回事）。

## [multi] 难度3
设 $f$ 是可测集 $E$ 上的非负可测函数。下列说法正确的有

- (x) 若 $\int_Ef\,\dd m=0$，则 $f=0$ a.e. 于 $E$
- (x) 若 $\int_Ef\,\dd m<\infty$，则 $f$ 在 $E$ 上几乎处处有限
- ( ) 若 $f$ 在 $E$ 上处处有限，则 $\int_Ef\,\dd m<\infty$
- (x) 对任意 $\lambda>0$，$m\{x\in E:f(x)\ge\lambda\}\le\dfrac1\lambda\displaystyle\int_Ef\,\dd m$
- ( ) 若 $\int_Ef\,\dd m<\infty$，则 $m(E)<\infty$

### 解析
“$m\{f\ge\lambda\}\le\frac1\lambda\int_Ef$”是 Chebyshev 不等式：$f\ge\lambda\chi_{\{f\ge\lambda\}}$，两边积分即得。由它推出“积分为零则 $f=0$ a.e.”与“积分有限则 $f$ a.e. 有限”：前者因为 $\{f>0\}=\bigcup_n\{f\ge\frac1n\}$ 是零测集的可数并；后者因为 $\{f=+\infty\}\subseteq\{f\ge n\}$，测度不超过 $\frac1n\int f\to0$。“处处有限则积分有限”的反例是 $(0,1)$ 上的 $\frac1x$。“积分有限则 $m(E)<\infty$”的反例是 $\R$ 上的 $f\equiv0$，或 $f(x)=\frac{1}{1+x^2}$。

## [fill] 难度3
设 $C$ 是 Cantor 三分集。在 $[0,1]$ 上定义函数 $f$：当 $x\in C$ 时 $f(x)=0$；在构造 $C$ 的第 $n$ 步挖去的 $2^{n-1}$ 个长为 $3^{-n}$ 的开区间上 $f(x)=n$（$n=1,2,\dots$）。则 $\int_{[0,1]}f\,\dd m=$ ____

= 3

### 解析
$C$ 是零测集，不贡献积分。第 $n$ 步挖去的集合测度为 $2^{n-1}3^{-n}$，其上 $f=n$。由积分对区域的可数可加性，

$$\int_{[0,1]}f\,\dd m=\sum_{n=1}^\infty n\cdot\frac{2^{n-1}}{3^n}=\frac12\sum_{n=1}^\infty n\left(\frac23\right)^n=\frac12\cdot\frac{2/3}{(1-2/3)^2}=3,$$

这里用了 $\sum_{n\ge1}nx^n=\dfrac{x}{(1-x)^2}$。$f$ 无界，却可积。这正是“按函数值分层求和”的算法。

## [tf] 难度3
若反常积分 $\int_0^{+\infty}f(x)\,\dd x$ 收敛（$f$ 在每个 $[0,b]$ 上 Riemann 可积），则 $f$ 在 $[0,+\infty)$ 上 Lebesgue 可积。

= 错

### 解析
反例：$f(x)=\dfrac{\sin x}{x}$。它的反常积分收敛于 $\dfrac\pi2$，但 $\int_0^{+\infty}\dfrac{|\sin x|}{x}\,\dd x=+\infty$，所以不 Lebesgue 可积。正确的说法是：反常积分**绝对收敛**时，$f$ 才 Lebesgue 可积，并且两个积分相等。

## [open] 难度4
设 $f$ 是可测集 $E$ 上的可测函数。

（1）证明 Chebyshev 不等式：对任意 $\lambda>0$，$m\{x\in E:|f(x)|\ge\lambda\}\le\dfrac1\lambda\displaystyle\int_E|f|\,\dd m$。

（2）证明：若 $\int_E|f|\,\dd m=0$，则 $f=0$ a.e. 于 $E$。

（3）证明：若 $\int_E|f|\,\dd m<\infty$，则 $f$ 在 $E$ 上几乎处处有限。

### 解析
（1）记 $A_\lambda=\{x\in E:|f(x)|\ge\lambda\}$，它是可测集。在 $A_\lambda$ 上 $|f|\ge\lambda$，在其余地方 $|f|\ge0$，所以 $|f|\ge\lambda\chi_{A_\lambda}$ 在 $E$ 上处处成立。右边是非负简单函数，由积分的单调性，

$$\int_E|f|\,\dd m\ge\int_E\lambda\chi_{A_\lambda}\,\dd m=\lambda\,m(A_\lambda).$$

两边除以 $\lambda$ 即得。

（2）$\{f\ne0\}=\bigcup_{n=1}^\infty\left\{|f|\ge\frac1n\right\}$。由（1），$m\left\{|f|\ge\frac1n\right\}\le n\int_E|f|=0$。零测集的可数并仍是零测集，所以 $m\{f\ne0\}=0$。

（3）对每个正整数 $n$，$\{|f|=+\infty\}\subseteq\{|f|\ge n\}$，由（1）

$$m\{|f|=+\infty\}\le\frac1n\int_E|f|\,\dd m.$$

右边的积分是有限数，令 $n\to\infty$ 得 $m\{|f|=+\infty\}=0$。

## [open] 难度5
（积分的绝对连续性）设 $f\in L(E)$。证明：对任意 $\varepsilon>0$，存在 $\delta>0$，使得对任何可测集 $A\subseteq E$，只要 $m(A)<\delta$，就有 $\displaystyle\int_A|f|\,\dd m<\varepsilon$。并举例说明 $\delta$ 一般不能取成与 $f$ 无关。

### 解析
**证明。** 因为 $\int_E|f|<\infty$，由非负可测函数积分的定义（取上确界），存在简单函数 $\varphi$，$0\le\varphi\le|f|$，使

$$\int_E|f|\,\dd m-\int_E\varphi\,\dd m<\frac\varepsilon2,\qquad\text{即}\quad\int_E\bigl(|f|-\varphi\bigr)\,\dd m<\frac\varepsilon2.$$

简单函数只取有限个值，设 $0\le\varphi\le M$（可取 $M>0$）。令 $\delta=\dfrac{\varepsilon}{2M}$。若 $A\subseteq E$ 可测且 $m(A)<\delta$，则

$$\int_A|f|\,\dd m=\int_A\bigl(|f|-\varphi\bigr)\,\dd m+\int_A\varphi\,\dd m\le\int_E\bigl(|f|-\varphi\bigr)\,\dd m+M\,m(A)<\frac\varepsilon2+\frac\varepsilon2=\varepsilon.$$

第一项用了被积函数非负、$A\subseteq E$；第二项用了 $\varphi\le M$。

**思路小结。** 把 $|f|$ 拆成“有界的主要部分 $\varphi$”与“积分很小的尾巴 $|f|-\varphi$”：有界部分在小集合上的积分自然小，尾巴在任何集合上的积分都小。

**$\delta$ 依赖于 $f$。** 在 $E=(0,1)$ 上取 $f_n=n\chi_{(0,1/n)}$，每个 $f_n$ 都可积且 $\int_E|f_n|=1$。对 $A_n=(0,1/n)$ 有 $m(A_n)\to0$，但 $\int_{A_n}|f_n|=1$。所以不存在对所有 $f_n$ 同时适用的 $\delta$（取 $\varepsilon=1$ 即可看出）。
