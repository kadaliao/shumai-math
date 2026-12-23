---
id: u-nt-quadres
summary: 判断一个数是否为模素数的平方：Legendre 符号、Euler 判别法与二次互反律。
---

# 直觉

把 $1,2,\dots,6$ 逐个平方再模 $7$：

$$1^2\equiv1,\quad2^2\equiv4,\quad3^2\equiv2,\quad4^2\equiv2,\quad5^2\equiv4,\quad6^2\equiv1.$$

只出现了 $1,2,4$ 三个数，$3,5,6$ 永远不是平方。换成任何奇素数 $p$ 都一样：非零剩余中恰好一半是“平方数”，一半不是。于是自然要问：给定 $a$ 和 $p$，怎样判断 $x^2\equiv a\pmod p$ 有没有解？当 $p$ 有几百位时，逐个平方显然行不通。

Euler 给出了一个判别公式，而更深刻的发现是**二次互反律**：对两个不同的奇素数 $p,q$，“$p$ 是不是模 $q$ 的平方”与“$q$ 是不是模 $p$ 的平方”这两个看似毫不相干的问题，答案之间有一个简单的关系。Gauss 称它为“黄金定理”，一生给出了多个不同的证明。有了它，计算 Legendre 符号就像辗转相除一样快；它也是代数数论中各种“互反律”的源头。

# 讲解

## 二次剩余

设 $p$ 是奇素数，$p\nmid a$。若同余方程 $x^2\equiv a\pmod p$ 有解，称 $a$ 是模 $p$ 的**二次剩余**，否则称为**二次非剩余**。

- 若 $x_0$ 是解，则 $-x_0$ 也是解，且 $x_0\not\equiv-x_0$（$p$ 为奇数）；由 Lagrange 定理（或直接由 $p\mid(x-x_0)(x+x_0)$）没有别的解。所以方程要么无解，要么**恰有两个解**。
- $1^2,2^2,\dots,\left(\frac{p-1}{2}\right)^2$ 两两不同余，而 $(p-k)^2\equiv k^2$。所以模 $p$ 的二次剩余恰有 $\frac{p-1}{2}$ 个，二次非剩余也恰有 $\frac{p-1}{2}$ 个。

## Legendre 符号与 Euler 判别法

对奇素数 $p$ 和整数 $a$，定义 **Legendre 符号**

$$\left(\frac ap\right)=\begin{cases}1,&a\text{ 是模 }p\text{ 的二次剩余},\\-1,&a\text{ 是模 }p\text{ 的二次非剩余},\\0,&p\mid a.\end{cases}$$

**定理（Euler 判别法）.** $\left(\dfrac ap\right)\equiv a^{\frac{p-1}{2}}\pmod p$。

证明（$p\nmid a$ 时）：若 $a\equiv b^2$，则 $a^{\frac{p-1}{2}}\equiv b^{p-1}\equiv1$。若 $a$ 是非剩余，对每个 $x\in\{1,\dots,p-1\}$，存在唯一的 $x'$ 使 $xx'\equiv a$，且 $x'\ne x$（否则 $a\equiv x^2$）。于是 $1,\dots,p-1$ 分成 $\frac{p-1}{2}$ 对，每对乘积为 $a$，全部相乘得 $(p-1)!\equiv a^{\frac{p-1}{2}}$；再由 Wilson 定理，$a^{\frac{p-1}{2}}\equiv-1$。

由此立即得到 Legendre 符号的性质：

1. 若 $a\equiv b\pmod p$，则 $\left(\frac ap\right)=\left(\frac bp\right)$；
2. **完全积性**：$\left(\frac{ab}{p}\right)=\left(\frac ap\right)\left(\frac bp\right)$；特别地 $\left(\frac{a^2}{p}\right)=1$（$p\nmid a$）；
3. **第一补充律**：$\left(\frac{-1}{p}\right)=(-1)^{\frac{p-1}{2}}$，即 $-1$ 是模 $p$ 的二次剩余 $\iff p\equiv1\pmod4$。

性质 2 说明：剩余 $\times$ 剩余 $=$ 剩余，剩余 $\times$ 非剩余 $=$ 非剩余，非剩余 $\times$ 非剩余 $=$ 剩余。

## Gauss 引理与 $\left(\frac2p\right)$

**Gauss 引理.** 设 $p\nmid a$。把 $a,2a,3a,\dots,\frac{p-1}{2}a$ 分别取模 $p$ 的最小正剩余，其中大于 $\frac p2$ 的个数记为 $\mu$，则 $\left(\frac ap\right)=(-1)^\mu$。

证明思路：把大于 $\frac p2$ 的剩余 $r$ 换成 $-(p-r)$，这 $\frac{p-1}{2}$ 个数就变成 $\pm1,\pm2,\dots,\pm\frac{p-1}{2}$，每个绝对值恰好出现一次（若 $ia\equiv\pm ja$ 则 $i\equiv\pm j$，在 $1\le i,j\le\frac{p-1}{2}$ 范围内只能 $i=j$）。全部相乘：$a^{\frac{p-1}{2}}\left(\frac{p-1}{2}\right)!\equiv(-1)^\mu\left(\frac{p-1}{2}\right)!$，约去阶乘并用 Euler 判别法即得。

取 $a=2$：$2,4,\dots,p-1$ 中大于 $\frac p2$ 的有 $\mu=\frac{p-1}{2}-\left\lfloor\frac p4\right\rfloor$ 个，按 $p$ 模 $8$ 分类计算奇偶性，得到

**第二补充律.** $\left(\dfrac2p\right)=(-1)^{\frac{p^2-1}{8}}$，即 $2$ 是模 $p$ 的二次剩余 $\iff p\equiv\pm1\pmod8$。

## 二次互反律

**定理（Gauss）.** 设 $p,q$ 是不同的奇素数，则

$$\left(\frac pq\right)\left(\frac qp\right)=(-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}.$$

换句话说：

| $p,q$ 模 $4$ 的情况 | 结论 |
| --- | --- |
| $p,q$ 中至少有一个 $\equiv1\pmod4$ | $\left(\frac pq\right)=\left(\frac qp\right)$ |
| $p\equiv q\equiv3\pmod4$ | $\left(\frac pq\right)=-\left(\frac qp\right)$ |

标准证明之一是用 Gauss 引理把两个符号的指数 $\mu$ 解释为某个矩形内格点的个数（Eisenstein 的证明）。

**计算流程.** 求 $\left(\frac ap\right)$：先把 $a$ 模 $p$ 约化；分解 $a=\pm2^e q_1q_2\cdots$；$\pm1$、$2$ 用两条补充律，奇素数 $q_i$ 用互反律“翻转”成 $\left(\frac{p}{q_i}\right)$ 再约化。每翻转一次分母就变小，像辗转相除一样很快结束。

## Jacobi 符号与合数模

对正奇数 $n=p_1p_2\cdots p_r$（素因数可重复），定义 Jacobi 符号 $\left(\frac an\right)=\prod\left(\frac a{p_i}\right)$。它满足与 Legendre 符号形式相同的互反律和补充律，因此计算时除了提出负号和因子 $2$，不必再分解分子。但要注意：Jacobi 符号等于 $1$ **不能**说明 $a$ 是模 $n$ 的平方，例如 $\left(\frac2{15}\right)=\left(\frac23\right)\left(\frac25\right)=(-1)(-1)=1$，而 $2$ 不是模 $15$ 的平方（它连模 $3$ 的平方都不是）。

对合数模，由中国剩余定理：当 $p,q$ 是不同的奇素数且 $\gcd(a,pq)=1$ 时，$x^2\equiv a\pmod{pq}$ 有解 $\iff\left(\frac ap\right)=\left(\frac aq\right)=1$，有解时有 $4$ 个解。

# 例题

## 例 1：用互反律计算 Legendre 符号

计算 $\left(\dfrac{219}{383}\right)$（$383$ 是素数）。

### 解

$219=3\times73$，所以 $\left(\frac{219}{383}\right)=\left(\frac{3}{383}\right)\left(\frac{73}{383}\right)$。

**算 $\left(\frac{3}{383}\right)$.** $3\equiv3$，$383\equiv3\pmod4$，翻转要变号：

$$\left(\frac{3}{383}\right)=-\left(\frac{383}{3}\right)=-\left(\frac23\right)=-(-1)=1.$$

（$383=3\times127+2$；$3\equiv3\pmod8$，故 $\left(\frac23\right)=-1$。）

**算 $\left(\frac{73}{383}\right)$.** $73\equiv1\pmod4$，翻转不变号：

$$\left(\frac{73}{383}\right)=\left(\frac{383}{73}\right)=\left(\frac{18}{73}\right)=\left(\frac{2}{73}\right)\left(\frac{3^2}{73}\right)=\left(\frac{2}{73}\right)=1.$$

（$383=5\times73+18$；$73\equiv1\pmod8$。）

所以 $\left(\frac{219}{383}\right)=1\times1=1$，$219$ 是模 $383$ 的二次剩余。

## 例 2：$3$ 是哪些素数的二次剩余

求所有使 $\left(\frac3p\right)=1$ 的素数 $p>3$。

### 解

由互反律，$\left(\frac3p\right)=(-1)^{\frac{p-1}{2}}\left(\frac p3\right)$（因为 $\frac{3-1}{2}=1$）。而 $\left(\frac p3\right)=1\iff p\equiv1\pmod3$。

- 若 $p\equiv1\pmod4$：$\left(\frac3p\right)=\left(\frac p3\right)$，等于 $1$ 当且仅当 $p\equiv1\pmod3$。两个条件合并（中国剩余定理）得 $p\equiv1\pmod{12}$。
- 若 $p\equiv3\pmod4$：$\left(\frac3p\right)=-\left(\frac p3\right)$，等于 $1$ 当且仅当 $p\equiv2\pmod3$。合并得 $p\equiv11\pmod{12}$。

所以 $\left(\frac3p\right)=1\iff p\equiv\pm1\pmod{12}$。例如 $p=11$：$5^2=25\equiv3$；$p=13$：$4^2=16\equiv3$；而 $p=5,7$ 时 $3$ 是非剩余。

这类结论的意义在于：$3$ 是否为模 $p$ 的平方，只取决于 $p$ 模 $12$ 的余数。

## 例 3：判别并求解

判断 $x^2\equiv5\pmod{29}$ 是否有解；若有，求出全部解。

### 解

$5\equiv1\pmod4$，翻转不变号：$\left(\frac{5}{29}\right)=\left(\frac{29}{5}\right)=\left(\frac45\right)=1$。有解，且恰有两个。

模数不大，可在 $5,\ 5+29,\ 5+58,\dots$ 中找完全平方数：$5,34,63,92,121=11^2$。所以 $x\equiv\pm11$，即 $x\equiv11$ 或 $x\equiv18\pmod{29}$。

# 易错点

- **对合数“分母”直接下结论。** Legendre 符号的分母必须是奇素数。对合数模，Jacobi 符号为 $1$ 不代表有解：$\left(\frac{2}{15}\right)=1$，但 $x^2\equiv2\pmod{15}$ 无解。
- **翻转时忘记变号。** 只有当 $p\equiv q\equiv3\pmod4$ 时 $\left(\frac pq\right)=-\left(\frac qp\right)$，其他情形相等。
- **对 $2$ 和 $-1$ 使用互反律。** 互反律只适用于两个不同的奇素数；$-1$ 和 $2$ 要用两条补充律。
- **分子是合数时不分解就翻转。** 用 Legendre 符号计算时须先把分子分解成素因数（或改用 Jacobi 符号）。
- **以为“非剩余乘非剩余还是非剩余”。** 模素数时两个非剩余之积是剩余，这正是完全积性的内容。

# 题库

## [fill] 难度1
在 $1,2,\dots,10$ 中，模 $11$ 的二次剩余共有 ____ 个。

= 5

### 解析
模奇素数 $p$ 的二次剩余恰有 $\frac{p-1}{2}$ 个，$p=11$ 时为 $5$ 个。具体地，$1^2,2^2,3^2,4^2,5^2$ 模 $11$ 为 $1,4,9,5,3$。

## [tf] 难度1
$-1$ 是模 $13$ 的二次剩余。

= 对

### 解析
$13\equiv1\pmod4$，由第一补充律 $\left(\frac{-1}{13}\right)=(-1)^{6}=1$。具体地，$5^2=25\equiv-1\pmod{13}$。

## [choice] 难度2
下列素数 $p$ 中，使 $2$ 是模 $p$ 的二次剩余的是

- ( ) $3$
- ( ) $5$
- ( ) $11$
- (x) $17$

### 解析
$\left(\frac2p\right)=1\iff p\equiv\pm1\pmod8$。$3\equiv3$，$5\equiv5$，$11\equiv3$，$17\equiv1\pmod8$。只有 $17$ 符合，例如 $6^2=36\equiv2\pmod{17}$。

## [fill] 难度3
计算 Legendre 符号：$\left(\dfrac{5}{103}\right)=$ ____（$103$ 是素数，填 $1$ 或 $-1$）

= -1

### 解析
$5\equiv1\pmod4$，翻转不变号：$\left(\frac{5}{103}\right)=\left(\frac{103}{5}\right)=\left(\frac35\right)$。模 $5$ 的二次剩余只有 $1,4$，所以 $\left(\frac35\right)=-1$。

## [choice] 难度3
设 $p>3$ 是素数。$-3$ 是模 $p$ 的二次剩余的充要条件是

- (x) $p\equiv1\pmod3$
- ( ) $p\equiv1\pmod4$
- ( ) $p\equiv\pm1\pmod{12}$
- ( ) $p\equiv2\pmod3$

### 解析
$\left(\frac{-3}{p}\right)=\left(\frac{-1}{p}\right)\left(\frac3p\right)=(-1)^{\frac{p-1}{2}}\cdot(-1)^{\frac{p-1}{2}}\left(\frac p3\right)=\left(\frac p3\right)$，两个符号因子恰好抵消。而 $\left(\frac p3\right)=1\iff p\equiv1\pmod3$。选项 $p\equiv\pm1\pmod{12}$ 是 $3$（而不是 $-3$）为二次剩余的条件；例如 $p=7$ 时 $-3\equiv4=2^2$ 是剩余，而 $7\not\equiv\pm1\pmod{12}$。

## [multi] 难度3
设 $p$ 是奇素数，整数 $a,b$ 都不被 $p$ 整除。下列说法正确的有

- (x) $\left(\frac{ab}{p}\right)=\left(\frac ap\right)\left(\frac bp\right)$
- (x) 若 $a,b$ 都是模 $p$ 的二次非剩余，则 $ab$ 是二次剩余
- ( ) 若 $a,b$ 都是模 $p$ 的二次非剩余，则 $a+b$ 也是二次非剩余
- (x) $a$ 与它模 $p$ 的逆元有相同的 Legendre 符号

### 解析
$\left(\frac{ab}{p}\right)=\left(\frac ap\right)\left(\frac bp\right)$ 是完全积性（由 Euler 判别法）。两个非剩余之积：$(-1)(-1)=1$，是剩余。关于 $a+b$ 的说法不对：Legendre 符号对加法没有规律，例如模 $7$ 时 $3,5$ 都是非剩余，而 $3+5\equiv1$ 是剩余。逆元：$a\cdot a^{-1}\equiv1$，所以两个符号之积为 $\left(\frac1p\right)=1$，二者相等。

## [fill] 难度4
计算 Legendre 符号：$\left(\dfrac{713}{1009}\right)=$ ____（$1009$ 是素数，填 $1$ 或 $-1$）

= 1

### 解析
$713=23\times31$，$1009\equiv1\pmod4$，所以与任何奇素数翻转都不变号。

$\left(\frac{23}{1009}\right)=\left(\frac{1009}{23}\right)=\left(\frac{20}{23}\right)=\left(\frac{5}{23}\right)=\left(\frac{23}{5}\right)=\left(\frac35\right)=-1$。（$1009=43\times23+20$，$20=2^2\times5$。）

$\left(\frac{31}{1009}\right)=\left(\frac{1009}{31}\right)=\left(\frac{17}{31}\right)=\left(\frac{31}{17}\right)=\left(\frac{14}{17}\right)=\left(\frac{2}{17}\right)\left(\frac{7}{17}\right)=1\cdot\left(\frac{17}{7}\right)=\left(\frac37\right)=-1$。（$1009=32\times31+17$；$17\equiv1\pmod8$；模 $7$ 的二次剩余是 $1,2,4$。）

所以 $\left(\frac{713}{1009}\right)=(-1)\times(-1)=1$。两个非剩余的乘积是剩余。

## [open] 难度3
设 $p$ 是素数，$p\equiv3\pmod4$，$a,b$ 是整数。证明：若 $p\mid a^2+b^2$，则 $p\mid a$ 且 $p\mid b$。

### 解析
反证。假设 $p\nmid b$，则 $b$ 模 $p$ 有逆元 $c$（$bc\equiv1$）。由 $a^2\equiv-b^2\pmod p$ 两边乘以 $c^2$：

$$(ac)^2\equiv-(bc)^2\equiv-1\pmod p.$$

这说明 $-1$ 是模 $p$ 的二次剩余。但 $p\equiv3\pmod4$，由第一补充律 $\left(\frac{-1}{p}\right)=(-1)^{\frac{p-1}{2}}=-1$，矛盾。所以 $p\mid b$。

于是 $p\mid a^2=(a^2+b^2)-b^2$，$p$ 是素数，故 $p\mid a$。

（推论：若 $n=a^2+b^2$，则 $n$ 的标准分解中 $4k+3$ 型素数的指数必为偶数。）

## [open] 难度4
证明：形如 $4k+1$ 的素数有无穷多个。

### 解析
假设 $4k+1$ 型素数只有有限个：$p_1,p_2,\dots,p_r$（至少有 $5$）。令

$$N=(2p_1p_2\cdots p_r)^2+1.$$

$N$ 是大于 $1$ 的奇数，取它的一个素因数 $p$，则 $p$ 是奇素数，且

$$(2p_1\cdots p_r)^2\equiv-1\pmod p,$$

即 $-1$ 是模 $p$ 的二次剩余。由第一补充律，$p\equiv1\pmod4$。

另一方面，每个 $p_i$ 整除 $N-1$，若 $p=p_i$ 则 $p\mid N-(N-1)=1$，不可能。所以 $p$ 是一个不在列表中的 $4k+1$ 型素数，与假设矛盾。

（对比：证明“$4k+3$ 型素数无穷多”只需要初等的同余论证；$4k+1$ 型则必须知道 $x^2+1$ 的素因数的形状，这正是二次剩余理论提供的信息。）
