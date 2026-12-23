---
id: u-ana-series
summary: 无穷级数收敛的定义，正项级数的比较、比值、根值判别法，交错级数，绝对收敛、条件收敛与重排。
---

# 直觉

“无穷多个数相加”本身没有意义，加法只对有限个数有定义。我们能做的是先加前 $n$ 项，再看 $n$ 越来越大时这些“部分和”有没有极限。$\dfrac12+\dfrac14+\dfrac18+\cdots$ 的部分和是 $1-\dfrac1{2^n}$，趋于 $1$，于是规定这个无穷和等于 $1$。

无穷和与有限和有两处根本的不同。

第一，通项趋于零并不保证和有限。调和级数 $1+\dfrac12+\dfrac13+\cdots$ 的项越来越小，但把它这样分组：

$$1+\frac12+\left(\frac13+\frac14\right)+\left(\frac15+\cdots+\frac18\right)+\left(\frac19+\cdots+\frac1{16}\right)+\cdots,$$

每个括号都不小于 $\dfrac12$，所以部分和可以超过任何数。它发散得极慢（前一百万项的和还不到 $15$），但确实发散。

第二，加法交换律可能失效。$1-\dfrac12+\dfrac13-\dfrac14+\cdots$ 收敛，但只要改变各项的先后次序，就能让它收敛到任何你指定的数。能不能随意交换次序，取决于级数是“绝对收敛”还是只是“条件收敛”。

# 讲解

## 基本概念

对数列 $\{a_n\}$，称 $S_n=a_1+a_2+\cdots+a_n$ 为**部分和**。若 $\lim\limits_{n\to\infty}S_n=S$ 存在（有限），称级数 $\sum\limits_{n=1}^\infty a_n$ **收敛**，$S$ 为它的**和**；否则称**发散**。

- **几何级数**：$\sum\limits_{n=0}^\infty q^n$ 当 $|q|<1$ 时收敛于 $\dfrac1{1-q}$，当 $|q|\ge1$ 时发散。
- **必要条件**：若 $\sum a_n$ 收敛，则 $a_n=S_n-S_{n-1}\to0$。逆命题不成立。
- **Cauchy 准则**：$\sum a_n$ 收敛当且仅当对任意 $\varepsilon>0$ 存在 $N$，当 $n>N$ 时对任意正整数 $p$ 有 $|a_{n+1}+\cdots+a_{n+p}|<\varepsilon$。
- 收敛级数可以逐项相加、乘以常数；增删或改变有限项不影响敛散性。
- **加括号**：收敛级数任意加括号后仍收敛于原来的和。反过来不行：$(1-1)+(1-1)+\cdots$ 收敛，去掉括号后的 $1-1+1-1+\cdots$ 发散。

## 正项级数

设 $a_n\ge0$。部分和单调递增，所以**正项级数收敛当且仅当部分和有上界**。

> **比较判别法** 设从某项起 $0\le a_n\le b_n$。若 $\sum b_n$ 收敛，则 $\sum a_n$ 收敛；若 $\sum a_n$ 发散，则 $\sum b_n$ 发散。
>
> **极限形式** 设 $a_n\ge0$，$b_n>0$，$\lim\limits_{n\to\infty}\dfrac{a_n}{b_n}=l$。若 $0<l<+\infty$，两级数同敛散；若 $l=0$ 且 $\sum b_n$ 收敛，则 $\sum a_n$ 收敛；若 $l=+\infty$ 且 $\sum b_n$ 发散，则 $\sum a_n$ 发散。

**p-级数** $\sum\dfrac1{n^p}$ 当 $p>1$ 时收敛，当 $p\le1$ 时发散。证明用分组：把下标从 $2^k$ 到 $2^{k+1}-1$ 的 $2^k$ 项放在一起，它们的和不超过 $2^k\cdot\dfrac1{2^{kp}}=\left(2^{1-p}\right)^k$，$p>1$ 时这是收敛的几何级数。同样的想法给出 **Cauchy 凝聚判别法**：若 $a_n$ 单调递减且非负，则 $\sum a_n$ 与 $\sum2^ka_{2^k}$ 同敛散。（学过反常积分后，还可以用积分判别法：$f$ 非负递减时 $\sum f(n)$ 与 $\int_1^{+\infty}f$ 同敛散。）

与几何级数比较，得到两个最常用的判别法（$a_n>0$）：

| 判别法 | 考察的量 | $\rho<1$ | $\rho>1$ | $\rho=1$ |
| --- | --- | --- | --- | --- |
| 比值（d'Alembert） | $\rho=\lim\dfrac{a_{n+1}}{a_n}$ | 收敛 | 发散 | 失效 |
| 根值（Cauchy） | $\rho=\varlimsup\sqrt[n]{a_n}$ | 收敛 | 发散 | 失效 |

$\rho=1$ 时两种情况都可能出现：$\sum\dfrac1n$ 发散，$\sum\dfrac1{n^2}$ 收敛，它们的 $\rho$ 都是 $1$。根值判别法比比值判别法适用范围更广：比值的极限存在时，根值的极限也存在且相等。对于 $\rho=1$ 的情形，可以改用比较判别法（与 p-级数比较）或更精细的 **Raabe 判别法**：若 $\lim n\left(\dfrac{a_n}{a_{n+1}}-1\right)=r$，则 $r>1$ 时收敛，$r<1$ 时发散。

## 交错级数

> **Leibniz 判别法** 若 $a_n$ 单调递减且 $a_n\to0$，则交错级数 $\sum\limits_{n=1}^\infty(-1)^{n-1}a_n$ 收敛，其和 $S$ 满足 $0\le S\le a_1$，并且余项满足 $|S-S_n|\le a_{n+1}$。

**证明** $S_{2m}=(a_1-a_2)+\cdots+(a_{2m-1}-a_{2m})$ 单调递增，又 $S_{2m}=a_1-(a_2-a_3)-\cdots-a_{2m}\le a_1$ 有上界，故收敛；而 $S_{2m+1}=S_{2m}+a_{2m+1}$ 与它有相同的极限。

“单调递减”不能去掉（见题库）。

## 绝对收敛与条件收敛

若 $\sum|a_n|$ 收敛，称 $\sum a_n$ **绝对收敛**；若 $\sum a_n$ 收敛而 $\sum|a_n|$ 发散，称**条件收敛**。

> **定理** 绝对收敛的级数必收敛。

由 Cauchy 准则和 $|a_{n+1}+\cdots+a_{n+p}|\le|a_{n+1}|+\cdots+|a_{n+p}|$ 立得。

对一般项级数 $\sum a_nb_n$，还有基于 Abel 分部求和的两个判别法：

- **Dirichlet 判别法**：$\sum a_n$ 的部分和有界，$b_n$ 单调趋于 $0$，则 $\sum a_nb_n$ 收敛。
- **Abel 判别法**：$\sum a_n$ 收敛，$b_n$ 单调有界，则 $\sum a_nb_n$ 收敛。

Leibniz 判别法是 Dirichlet 判别法取 $a_n=(-1)^{n-1}$ 的特例。

## 重排

把级数的项重新排列次序（每一项恰好出现一次）得到的新级数称为原级数的**重排**。

> **定理** 绝对收敛级数的任意重排仍绝对收敛，且和不变。

> **Riemann 重排定理** 设 $\sum a_n$ 条件收敛。则对任意实数 $A$，存在一个重排使新级数收敛于 $A$；也存在重排使它发散到 $+\infty$ 或 $-\infty$。

原因在于：条件收敛级数的正项之和与负项之和**分别**发散到 $+\infty$ 与 $-\infty$，而通项趋于零。于是可以先取若干正项使部分和刚好超过 $A$，再取若干负项使它刚好低于 $A$，如此往复，摆动的幅度由趋于零的通项控制，部分和就收敛到 $A$。

绝对收敛级数因此可以像有限和一样运算：任意重排、任意分组；两个绝对收敛级数还可以逐项相乘（Cauchy 乘积），乘积级数绝对收敛于两个和的乘积。

# 例题

## 例 1：正项级数判别法的选择

判别下列级数的敛散性：（1）$\sum\limits_{n=1}^\infty\dfrac{n!}{n^n}$；（2）$\sum\limits_{n=1}^\infty\left(1-\cos\dfrac1n\right)$；（3）$\sum\limits_{n=2}^\infty\dfrac1{n\ln n}$。

### 解

**（1）含阶乘，用比值判别法。**

$$\frac{a_{n+1}}{a_n}=\frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^n}{n!}=\left(\frac{n}{n+1}\right)^n=\frac1{\left(1+\frac1n\right)^n}\to\frac1e<1,$$

收敛。

**（2）通项是无穷小，找它的阶，用比较判别法。** $1-\cos\dfrac1n\sim\dfrac1{2n^2}$，与收敛的 $\sum\dfrac1{n^2}$ 同敛散，收敛。这里比值判别法得到 $\rho=1$，失效。

**（3）比值、根值都失效，且通项比 $\dfrac1n$ 小，无法直接与调和级数比较。** $a_n=\dfrac1{n\ln n}$ 单调递减，用凝聚判别法：

$$2^ka_{2^k}=\frac{2^k}{2^k\ln2^k}=\frac1{k\ln2},$$

$\sum\dfrac1{k\ln2}$ 发散，所以原级数发散。

## 例 2：绝对收敛、条件收敛与发散

讨论 $\sum\limits_{n=1}^\infty\dfrac{(-1)^{n-1}}{n^p}$ 的敛散性（$p$ 为实数）。

### 解

- **$p>1$**：$\sum\left|\dfrac{(-1)^{n-1}}{n^p}\right|=\sum\dfrac1{n^p}$ 收敛，原级数**绝对收敛**。
- **$0<p\le1$**：$\dfrac1{n^p}$ 单调递减趋于 $0$，由 Leibniz 判别法收敛；但 $\sum\dfrac1{n^p}$ 发散。原级数**条件收敛**。
- **$p\le0$**：通项 $\dfrac{(-1)^{n-1}}{n^p}$ 不趋于 $0$，**发散**。

讨论一般项级数的标准流程：先看通项是否趋于零；再看是否绝对收敛（用正项级数判别法）；不绝对收敛时再用 Leibniz、Dirichlet、Abel 判别法考察条件收敛。

## 例 3：重排改变了和

设 $S=1-\dfrac12+\dfrac13-\dfrac14+\cdots$（由例 2，它条件收敛；又 $S\ge S_2=\dfrac12>0$）。证明按“两个正项、一个负项”重排的级数

$$1+\frac13-\frac12+\frac15+\frac17-\frac14+\frac19+\frac1{11}-\frac16+\cdots$$

收敛于 $\dfrac32S$。

### 解

把原级数乘以 $\dfrac12$，再在每一项前面插入一个 $0$（插入零项不改变部分和的极限）：

$$\frac12S=0+\frac12+0-\frac14+0+\frac16+0-\frac18+\cdots$$

把它与原级数**逐项相加**（两个收敛级数可以逐项相加）：

$$\begin{aligned}
S&=1-\frac12+\frac13-\frac14+\frac15-\frac16+\frac17-\frac18+\cdots\\
\frac12S&=0+\frac12+0-\frac14+0+\frac16+0-\frac18+\cdots\\
\frac32S&=1+0+\frac13-\frac12+\frac15+0+\frac17-\frac14+\cdots
\end{aligned}$$

第三行去掉零项后，正好是题目中的重排级数，所以它收敛于 $\dfrac32S$。因为 $S\ne0$，$\dfrac32S\ne S$：同样的项，换一个次序相加，和变了。（事实上 $S=\ln2$。）

# 易错点

- 由 $a_n\to0$ 断定 $\sum a_n$ 收敛。这只是必要条件，调和级数是反例。
- 比值判别法中把“$\dfrac{a_{n+1}}{a_n}<1$ 对一切 $n$ 成立”当成收敛的条件。调和级数满足它却发散；需要的是比值的**极限**小于 $1$（或比值一致地不超过某个小于 $1$ 的常数）。
- 对变号级数使用比较判别法或其极限形式。$a_n\sim b_n$ 且 $\sum b_n$ 收敛，在变号的情形不能推出 $\sum a_n$ 收敛。
- 使用 Leibniz 判别法时不验证单调性。
- 对条件收敛的级数随意交换项的次序或任意拆括号。

# 题库

## [tf] 难度1
若 $\lim\limits_{n\to\infty}a_n=0$，则级数 $\sum\limits_{n=1}^\infty a_n$ 收敛。

= 错

### 解析
通项趋于零只是收敛的必要条件。反例：调和级数 $\sum\frac1n$，通项趋于 $0$，但 $S_{2n}-S_n=\frac1{n+1}+\cdots+\frac1{2n}\ge\frac12$，不满足 Cauchy 准则，发散。

## [fill] 难度2
$\sum\limits_{n=0}^\infty\dfrac{2^n+3^n}{6^n}=$ ____

= 7/2

### 解析
拆成两个收敛的几何级数：$\sum\limits_{n=0}^\infty\left(\dfrac13\right)^n+\sum\limits_{n=0}^\infty\left(\dfrac12\right)^n=\dfrac1{1-\frac13}+\dfrac1{1-\frac12}=\dfrac32+2=\dfrac72$。注意求和从 $n=0$ 开始。

## [choice] 难度2
下列级数中**发散**的是

- (x) $\sum\limits_{n=1}^\infty\dfrac1{\sqrt{n(n+1)}}$
- ( ) $\sum\limits_{n=1}^\infty\dfrac n{2^n}$
- ( ) $\sum\limits_{n=1}^\infty\dfrac1{n\sqrt n}$
- ( ) $\sum\limits_{n=1}^\infty\dfrac{(-1)^n}{\sqrt n}$

### 解析
$\dfrac1{\sqrt{n(n+1)}}>\dfrac1{n+1}$，而 $\sum\dfrac1{n+1}$ 发散，由比较判别法发散（或者：它与 $\dfrac1n$ 等价）。$\sum\dfrac n{2^n}$：比值 $\dfrac{n+1}{2n}\to\dfrac12<1$，收敛。$\sum\dfrac1{n^{3/2}}$ 是 $p=\frac32>1$ 的 p-级数，收敛。$\sum\dfrac{(-1)^n}{\sqrt n}$：$\dfrac1{\sqrt n}$ 单调递减趋于 $0$，由 Leibniz 判别法收敛（条件收敛）。

## [choice] 难度3
级数 $\sum\limits_{n=1}^\infty(-1)^n\left(\sqrt{n+1}-\sqrt n\right)$

- (x) 条件收敛
- ( ) 绝对收敛
- ( ) 发散，但部分和有界
- ( ) 发散，且部分和无界

### 解析
$\sqrt{n+1}-\sqrt n=\dfrac1{\sqrt{n+1}+\sqrt n}$ 单调递减趋于 $0$，由 Leibniz 判别法，级数收敛。取绝对值后，$\sum\left(\sqrt{n+1}-\sqrt n\right)$ 的部分和是 $\sqrt{n+1}-1\to+\infty$，发散（也可由 $\frac1{\sqrt{n+1}+\sqrt n}\sim\frac1{2\sqrt n}$ 判断）。所以是条件收敛。

## [multi] 难度3
设 $a_n>0$。下列条件中，能够推出 $\sum\limits_{n=1}^\infty a_n$ 收敛的有

- (x) $\lim\limits_{n\to\infty}\dfrac{a_{n+1}}{a_n}=\dfrac12$
- ( ) 对一切 $n$ 都有 $\dfrac{a_{n+1}}{a_n}<1$
- (x) $\lim\limits_{n\to\infty}n^2a_n=3$
- ( ) $\lim\limits_{n\to\infty}na_n=0$

### 解析
“$\frac{a_{n+1}}{a_n}\to\frac12$”满足比值判别法。“$n^2a_n\to3$”说明 $a_n\sim\frac3{n^2}$，与收敛的 p-级数同敛散。“对一切 $n$ 都有 $\frac{a_{n+1}}{a_n}<1$”不够：$a_n=\frac1n$ 满足 $\frac{a_{n+1}}{a_n}=\frac n{n+1}<1$，但发散。“$na_n\to0$”也不够：$a_n=\frac1{n\ln n}$（$n\ge2$）满足 $na_n=\frac1{\ln n}\to0$，但由凝聚判别法它发散；“比 $\frac1n$ 高阶”还不足以保证收敛。

## [tf] 难度3
若级数 $\sum\limits_{n=1}^\infty a_n$ 收敛，则 $\sum\limits_{n=1}^\infty a_n^2$ 也收敛。

= 错

### 解析
反例：$a_n=\dfrac{(-1)^n}{\sqrt n}$。由 Leibniz 判别法 $\sum a_n$ 收敛，但 $\sum a_n^2=\sum\dfrac1n$ 发散。如果加上“$a_n\ge0$”的条件，命题就成立了：收敛蕴含 $a_n\to0$，从某项起 $0\le a_n^2\le a_n$，由比较判别法得出结论。问题出在变号级数不能用比较判别法。

## [tf] 难度3
若级数 $\sum\limits_{n=1}^\infty a_n$ 条件收敛，则存在它的一个重排发散到 $+\infty$。

= 对

### 解析
这是 Riemann 重排定理的一部分。条件收敛时，正项组成的级数发散到 $+\infty$（否则正项部分与负项部分同时收敛，原级数将绝对收敛；或一个收敛一个发散，原级数将发散）。于是可以这样重排：先取足够多的正项使部分和超过 $1$，接着放入第一个负项；再取足够多的正项使部分和超过 $2$，放入第二个负项……每个负项都被用到，而因为负项趋于零，部分和趋于 $+\infty$。

## [open] 难度4
设 $a_n>0$ 单调递减，且 $\sum\limits_{n=1}^\infty a_n$ 收敛。证明 $\lim\limits_{n\to\infty}na_n=0$。并说明逆命题不成立。

### 解析
**利用 Cauchy 准则。** 任给 $\varepsilon>0$，存在 $N$，当 $n>N$ 时

$$a_{n+1}+a_{n+2}+\cdots+a_{2n}<\varepsilon.$$

**利用单调性。** 上式左边共 $n$ 项，每项都不小于最后一项 $a_{2n}$，所以 $na_{2n}\le a_{n+1}+\cdots+a_{2n}<\varepsilon$，即

$$2n\,a_{2n}<2\varepsilon\quad(n>N).$$

对奇数下标，由单调性 $a_{2n+1}\le a_{2n}$，

$$(2n+1)a_{2n+1}\le(2n+1)a_{2n}=2na_{2n}+a_{2n}<2\varepsilon+a_{2n}.$$

而 $a_{2n}\to0$（收敛级数的通项趋于零）。所以偶数项子列与奇数项子列都满足 $ka_k\to0$，从而 $\lim\limits_{n\to\infty}na_n=0$。

**逆命题不成立。** $a_n=\dfrac1{n\ln n}$（$n\ge2$）单调递减，$na_n=\dfrac1{\ln n}\to0$，但 $\sum a_n$ 发散。

（单调性也不能去掉：令 $a_n=\dfrac1n$（$n$ 为完全平方数），其余 $a_n=\dfrac1{n^2}$，则 $\sum a_n$ 收敛，但 $na_n$ 在平方数处等于 $1$。）

## [open] 难度5
讨论级数 $\sum\limits_{n=2}^\infty\dfrac{(-1)^n}{\sqrt n+(-1)^n}$ 的敛散性。它的通项与 $\dfrac{(-1)^n}{\sqrt n}$ 等价，这说明了什么？

### 解析
**不能直接用 Leibniz 判别法**：$\dfrac1{\sqrt n+(-1)^n}$ 不是单调的（$n$ 为偶数时分母偏大，为奇数时分母偏小）。

**把通项拆开。** 分子分母同乘 $\sqrt n-(-1)^n$：

$$\frac{(-1)^n}{\sqrt n+(-1)^n}=\frac{(-1)^n\left(\sqrt n-(-1)^n\right)}{n-1}=\frac{(-1)^n\sqrt n}{n-1}-\frac1{n-1}.$$

**分别考察两部分。**

- $\sum\limits_{n=2}^\infty\dfrac{(-1)^n\sqrt n}{n-1}$：$b_n=\dfrac{\sqrt n}{n-1}$ 趋于 $0$，且单调递减（$\left(\dfrac{\sqrt x}{x-1}\right)'=\dfrac{-(x+1)}{2\sqrt x(x-1)^2}<0$），由 Leibniz 判别法收敛。
- $\sum\limits_{n=2}^\infty\dfrac1{n-1}$ 是调和级数，发散。

**结论。** 若原级数收敛，则 $\sum\dfrac1{n-1}=\sum\left[\dfrac{(-1)^n\sqrt n}{n-1}-\dfrac{(-1)^n}{\sqrt n+(-1)^n}\right]$ 是两个收敛级数的差，也应收敛，矛盾。所以原级数**发散**。

**说明了什么。** 原级数的通项 $a_n$ 与 $b_n'=\dfrac{(-1)^n}{\sqrt n}$ 满足 $\dfrac{a_n}{b_n'}\to1$，而 $\sum b_n'$ 收敛、$\sum a_n$ 却发散。可见比较判别法的极限形式只对正项级数有效；对变号级数，“通项等价”不能保证同敛散，因为差 $a_n-b_n'$ 虽然是高阶无穷小，它的级数却可能发散。同时也说明 Leibniz 判别法中的单调性条件不能去掉。
