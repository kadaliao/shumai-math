---
id: u-ana-seqlim
summary: 用 ε-N 语言定义数列极限，并用单调有界、致密性定理、Cauchy 准则与上下极限判断收敛。
---

# 直觉

“$a_n$ 越来越接近 $a$”听起来像极限的定义，其实不是。数列 $\frac1n$ 与 $-1$ 的距离 $1+\frac1n$ 也在一步步变小，可它的极限显然不是 $-1$。极限要求的不是“越来越近”，而是“**想多近就能多近，并且从某一项起一直保持这么近**”。

这可以看成一场游戏：你任意给一个误差范围 $\varepsilon$（比如 $0.001$），我必须交出一个项数 $N$，保证第 $N$ 项以后**所有**的项都落在 $(a-\varepsilon,a+\varepsilon)$ 里。无论你把 $\varepsilon$ 给得多小我都能应对，才算 $a_n\to a$。下图是 $y=\left(1+\frac1x\right)^x$ 在 $x=n$ 处的值逐渐贴近水平线 $y=e$ 的情形。

```plot
y = (1 + 1/x)^x
y = e
x: 1, 40
y: 1.9, 2.9
```

第二个问题更深：很多时候我们并不知道极限是多少（比如上面的 $e$），只想知道“有没有极限”。单调有界定理、致密性定理和 Cauchy 准则回答的就是这个问题，它们都是实数完备性的化身。

# 讲解

## ε-N 定义

设 $\{a_n\}$ 是数列，$a$ 是实数。若对任意 $\varepsilon>0$，存在正整数 $N$，使得当 $n>N$ 时都有

$$|a_n-a|<\varepsilon,$$

则称 $\{a_n\}$ **收敛**于 $a$，记作 $\lim\limits_{n\to\infty}a_n=a$。不收敛的数列称为**发散**。

- 量词顺序是“$\forall\varepsilon\ \exists N\ \forall n>N$”，$N$ 依赖于 $\varepsilon$。
- 几何说法：$a$ 的任何邻域之外只有数列的**有限项**。
- 否定形式：$a_n\not\to a$ 当且仅当存在 $\varepsilon_0>0$，使得对任意 $N$ 都有 $n>N$ 满足 $|a_n-a|\ge\varepsilon_0$。

## 基本性质

设 $a_n\to a$，$b_n\to b$。

- **唯一性**：极限若存在则唯一。
- **有界性**：收敛数列必有界（逆命题不成立，如 $(-1)^n$）。
- **保号性**：若 $a>0$，则存在 $N$，当 $n>N$ 时 $a_n>\frac a2>0$。
- **保不等式**：若从某项起 $a_n\le b_n$，则 $a\le b$。即使 $a_n<b_n$ 严格成立，也只能得到 $a\le b$（如 $0<\frac1n$）。
- **夹逼**：若 $a_n\le c_n\le b_n$ 且 $a=b$，则 $c_n\to a$。
- **四则运算**：$a_n\pm b_n\to a\pm b$，$a_nb_n\to ab$，$b\ne0$ 时 $\frac{a_n}{b_n}\to\frac ab$。
- **子列**：$a_n\to a$ 当且仅当它的每个子列都收敛于 $a$。因此只要找到两个极限不同的子列，就证明了发散。

## 单调有界定理

> **定理** 单调递增且有上界的数列必收敛，极限为 $\sup\{a_n\}$；单调递减且有下界的数列必收敛，极限为 $\inf\{a_n\}$。

**证明** 设 $\{a_n\}$ 递增有上界，由确界原理 $a=\sup\{a_n\}$ 存在。任给 $\varepsilon>0$，$a-\varepsilon$ 不是上界，故有 $N$ 使 $a_N>a-\varepsilon$。当 $n>N$ 时 $a-\varepsilon<a_N\le a_n\le a$，即 $|a_n-a|<\varepsilon$。

**重要例子** $e_n=\left(1+\frac1n\right)^n$ 收敛。对 $n$ 个 $1+\frac1n$ 和一个 $1$ 用均值不等式：

$$\left(1+\frac1n\right)^{\frac{n}{n+1}}\le\frac{n\left(1+\frac1n\right)+1}{n+1}=1+\frac1{n+1},$$

两边 $n+1$ 次方得 $e_n\le e_{n+1}$。又由二项式展开，$e_n\le1+1+\frac1{2!}+\cdots+\frac1{n!}\le1+1+\frac12+\cdots+\frac1{2^{n-1}}<3$。它的极限记为 $e$。

## 致密性定理（Bolzano–Weierstrass）

> **定理** 有界数列必有收敛子列。

**证明思路一（二分法）** 设 $\{a_n\}\subseteq[A,B]$。把区间二等分，至少有一半含有数列的无穷多项，取这一半；如此反复得到区间套，其公共点 $\xi$ 的任何邻域都含无穷多项，逐次挑出下标递增的项即得收敛于 $\xi$ 的子列。

**证明思路二** 任何数列都有单调子列（称 $a_n$ 为“峰”，如果它不小于其后所有的项：峰有无穷多个时，峰组成递减子列；只有有限个时，从最后一个峰之后出发可依次挑出严格递增子列）。有界加单调即收敛。

## Cauchy 收敛准则

> **定理** $\{a_n\}$ 收敛的充要条件是：对任意 $\varepsilon>0$，存在 $N$，使得当 $m,n>N$ 时 $|a_m-a_n|<\varepsilon$。

满足这个条件的数列称为 **Cauchy 列**（基本列）。必要性由三角不等式立得。充分性分三步：Cauchy 列有界；由致密性定理取出收敛子列 $a_{n_k}\to a$；再由 $|a_n-a|\le|a_n-a_{n_k}|+|a_{n_k}-a|$ 得整个数列收敛于 $a$。

它的价值在于**不需要事先知道极限**。注意条件中 $m,n$ 是任意的两个大下标：只知道“相邻两项之差趋于零”是不够的，例如调和数列 $H_n=1+\frac12+\cdots+\frac1n$ 满足 $H_{n+1}-H_n\to0$，但 $H_{2n}-H_n=\frac1{n+1}+\cdots+\frac1{2n}\ge\frac12$，不是 Cauchy 列，发散。

## 上极限与下极限

设 $\{a_n\}$ 有界。令 $M_n=\sup\limits_{k\ge n}a_k$，$m_n=\inf\limits_{k\ge n}a_k$，则 $\{M_n\}$ 递减、$\{m_n\}$ 递增且都有界，定义

$$\varlimsup_{n\to\infty}a_n=\lim_{n\to\infty}M_n,\qquad\varliminf_{n\to\infty}a_n=\lim_{n\to\infty}m_n.$$

- $\varlimsup a_n$ 是 $\{a_n\}$ 的所有收敛子列的极限（聚点）中最大的一个，$\varliminf a_n$ 是最小的一个。
- $H=\varlimsup a_n$ 当且仅当对任意 $\varepsilon>0$：从某项起恒有 $a_n<H+\varepsilon$，且有无穷多项满足 $a_n>H-\varepsilon$。
- $\{a_n\}$ 收敛当且仅当 $\varlimsup a_n=\varliminf a_n$，此时极限就是这个公共值。
- $\varlimsup(a_n+b_n)\le\varlimsup a_n+\varlimsup b_n$，等号未必成立。

对无界数列，允许上下极限取 $\pm\infty$。上下极限的好处是**永远存在**，所以可以先对它们做估计，再证明二者相等。

## 一个实用工具：Stolz 定理

设 $\{b_n\}$ 严格递增且 $b_n\to+\infty$。若 $\lim\limits_{n\to\infty}\dfrac{a_{n+1}-a_n}{b_{n+1}-b_n}=L$（$L$ 为实数或 $\pm\infty$），则 $\lim\limits_{n\to\infty}\dfrac{a_n}{b_n}=L$。它是数列版本的“洛必达法则”。

# 例题

## 例 1：用定义证明极限

用 ε-N 定义证明 $\lim\limits_{n\to\infty}\dfrac{3n^2+n}{2n^2-1}=\dfrac32$。

### 解

**先化简差的绝对值。**

$$\left|\frac{3n^2+n}{2n^2-1}-\frac32\right|=\frac{2n+3}{2(2n^2-1)}.$$

**再适当放大**，目标是得到一个容易解出 $n$ 的式子。当 $n\ge3$ 时，$2n+3\le3n$，且 $2n^2-1\ge n^2$，所以

$$\frac{2n+3}{2(2n^2-1)}\le\frac{3n}{2n^2}=\frac{3}{2n}.$$

**取 $N$。** 任给 $\varepsilon>0$，取 $N=\max\left\{3,\left\lceil\frac{3}{2\varepsilon}\right\rceil\right\}$，则当 $n>N$ 时 $\frac3{2n}<\varepsilon$，从而原式的差小于 $\varepsilon$。证毕。

放大时不必追求最优，只要放大后的量仍趋于零即可；“当 $n\ge3$ 时”这类附加限制用 $\max$ 并入 $N$。

## 例 2：单调有界定理求递推数列的极限

设 $a_1=\sqrt2$，$a_{n+1}=\sqrt{2+a_n}$。证明 $\{a_n\}$ 收敛并求极限。

### 解

**有上界。** 归纳证明 $a_n<2$：$a_1=\sqrt2<2$；若 $a_n<2$，则 $a_{n+1}=\sqrt{2+a_n}<\sqrt4=2$。

**单调递增。** $a_{n+1}>a_n\iff 2+a_n>a_n^2\iff(a_n-2)(a_n+1)<0$，由 $0<a_n<2$ 知成立。

**求极限。** 由单调有界定理，$a_n\to a$ 存在，且 $\sqrt2\le a\le2$。在 $a_{n+1}^2=2+a_n$ 两边取极限得 $a^2=2+a$，解得 $a=2$ 或 $a=-1$，舍去负根，$a=2$。

顺序不能颠倒：必须**先证明极限存在**，才能在递推式两边取极限。对 $a_{n+1}=2a_n$、$a_1=1$ 贸然“设极限为 $a$”会得到 $a=0$ 的荒谬结论。

## 例 3：Cauchy 准则

证明 $a_n=1+\dfrac1{2^2}+\dfrac1{3^2}+\cdots+\dfrac1{n^2}$ 收敛。

### 解

设 $m>n$。利用 $\dfrac1{k^2}<\dfrac1{k(k-1)}=\dfrac1{k-1}-\dfrac1k$，

$$|a_m-a_n|=\sum_{k=n+1}^{m}\frac1{k^2}<\sum_{k=n+1}^{m}\left(\frac1{k-1}-\frac1k\right)=\frac1n-\frac1m<\frac1n.$$

任给 $\varepsilon>0$，取 $N=\left\lceil\frac1\varepsilon\right\rceil$，则当 $m>n>N$ 时 $|a_m-a_n|<\frac1n<\varepsilon$。由 Cauchy 准则，$\{a_n\}$ 收敛。（这里我们完全不知道极限的值，它其实是 $\frac{\pi^2}6$。）

# 易错点

- 把量词顺序写成“存在 $N$，对任意 $\varepsilon$”。那样的 $N$ 与 $\varepsilon$ 无关，等于要求数列从某项起恒等于 $a$。
- 认为“有无穷多项落在 $a$ 的每个邻域内”就是收敛。这只说明 $a$ 是一个聚点；$(-1)^n$ 有无穷多项等于 $1$，却不收敛于 $1$。
- 由 $a_n<b_n$ 推出 $\lim a_n<\lim b_n$。取极限后严格不等号可能变成等号。
- 用“$a_{n+1}-a_n\to0$”代替 Cauchy 条件。调和数列与 $\sqrt n$ 都满足前者却发散。
- 没有证明极限存在就在递推式两边取极限。

# 题库

## [tf] 难度1
收敛数列一定有界。

= 对

### 解析
设 $a_n\to a$。取 $\varepsilon=1$，存在 $N$ 使 $n>N$ 时 $|a_n|<|a|+1$。于是 $|a_n|\le\max\{|a_1|,\dots,|a_N|,|a|+1\}$ 对一切 $n$ 成立。注意逆命题不成立：$(-1)^n$ 有界但发散。

## [choice] 难度2
下列说法中，与“$\lim\limits_{n\to\infty}a_n=a$”等价的是

- (x) 对任意 $\varepsilon>0$，数列中只有有限项落在 $(a-\varepsilon,a+\varepsilon)$ 之外
- ( ) 对任意 $\varepsilon>0$，数列中有无穷多项落在 $(a-\varepsilon,a+\varepsilon)$ 之内
- ( ) 存在 $N$，使得对任意 $\varepsilon>0$，当 $n>N$ 时 $|a_n-a|<\varepsilon$
- ( ) 对任意 $N$，存在 $\varepsilon>0$，使得当 $n>N$ 时 $|a_n-a|<\varepsilon$

### 解析
“邻域外只有有限项”就是“存在 $N$，第 $N$ 项以后全在邻域内”，与定义等价。“有无穷多项落在邻域之内”只说明 $a$ 是聚点，$a_n=(-1)^n$、$a=1$ 满足它却不收敛。“存在 $N$，使得对任意 $\varepsilon>0$……”中的 $N$ 不依赖 $\varepsilon$，意味着 $n>N$ 时 $a_n=a$，比收敛强得多（$\frac1n\to0$ 就不满足）。“对任意 $N$，存在 $\varepsilon>0$……”只说明数列有界（$\varepsilon$ 可以取得很大），$(-1)^n$ 对任何 $a$ 都满足。

## [fill] 难度2
$\lim\limits_{n\to\infty}\left(\sqrt{n^2+n}-n\right)=$ ____

= 1/2

### 解析
分子有理化：$\sqrt{n^2+n}-n=\dfrac{n}{\sqrt{n^2+n}+n}=\dfrac{1}{\sqrt{1+\frac1n}+1}\to\dfrac12$。直接写成“$\infty-\infty=0$”是典型错误。

## [fill] 难度3
设 $a_1=\sqrt6$，$a_{n+1}=\sqrt{6+a_n}$，则 $\lim\limits_{n\to\infty}a_n=$ ____

= 3

### 解析
归纳可得 $0<a_n<3$（若 $a_n<3$ 则 $a_{n+1}<\sqrt9=3$）；又 $a_{n+1}>a_n\iff6+a_n>a_n^2\iff(a_n-3)(a_n+2)<0$，成立。数列递增有上界，极限 $a$ 存在，满足 $a^2=6+a$，即 $(a-3)(a+2)=0$，取正根 $a=3$。

## [choice] 难度3
设 $a_n=\dfrac{n}{n+1}\cos\dfrac{2n\pi}{3}$，则 $\varlimsup\limits_{n\to\infty}a_n$ 与 $\varliminf\limits_{n\to\infty}a_n$ 分别为

- (x) $1$ 与 $-\dfrac12$
- ( ) $1$ 与 $-1$
- ( ) $\dfrac12$ 与 $-\dfrac12$
- ( ) $1$ 与 $0$

### 解析
$\cos\frac{2n\pi}3$ 以 $3$ 为周期：$n=3k$ 时为 $1$，$n=3k+1$ 与 $n=3k+2$ 时都为 $-\frac12$。因子 $\frac n{n+1}\to1$，所以三个子列的极限分别是 $1,-\frac12,-\frac12$，这三个子列合起来就是整个数列，聚点只有 $1$ 与 $-\frac12$。最大聚点 $1$ 是上极限，最小聚点 $-\frac12$ 是下极限。误选 $-1$ 是把余弦的最小值 $-1$ 当成了能取到的值。

## [multi] 难度3
下列条件中，能够推出数列 $\{a_n\}$ 收敛的有

- (x) $\{a_n\}$ 单调递增且有上界
- (x) 子列 $\{a_{2n}\}$ 与 $\{a_{2n-1}\}$ 都收敛，且极限相同
- ( ) $\{a_n\}$ 有界，且 $\lim\limits_{n\to\infty}(a_{n+1}-a_n)=0$
- (x) 对任意 $\varepsilon>0$，存在 $N$，当 $n>N$ 时对一切正整数 $p$ 都有 $|a_{n+p}-a_n|<\varepsilon$
- ( ) 对每个固定的正整数 $p$，都有 $\lim\limits_{n\to\infty}(a_{n+p}-a_n)=0$

### 解析
“单调递增且有上界”就是单调有界定理。“$\{a_{2n}\}$ 与 $\{a_{2n-1}\}$ 收敛于同一极限”：奇、偶两个子列覆盖了所有的项，对给定的 $\varepsilon$ 取两个 $N$ 中较大的即可。“存在 $N$，当 $n>N$ 时对一切 $p$ 都有 $|a_{n+p}-a_n|<\varepsilon$”就是 Cauchy 条件（$m=n+p$）。“有界且 $a_{n+1}-a_n\to0$”的反例是 $a_n=\sin\sqrt n$：有界，$|a_{n+1}-a_n|\le\sqrt{n+1}-\sqrt n\to0$，但它在 $[-1,1]$ 中来回振荡而不收敛。“对每个固定的 $p$ 都有 $a_{n+p}-a_n\to0$”的反例是调和数列 $H_n$：对固定的 $p$，$H_{n+p}-H_n\le\frac pn\to0$，但 $H_n\to+\infty$。它与 Cauchy 条件的区别在于 $N$ 是否对所有 $p$ **一致**。

## [tf] 难度4
若数列 $\{a_n\}$ 的子列 $\{a_{2n}\}$ 与 $\{a_{3n}\}$ 都收敛，则 $\{a_n\}$ 收敛。

= 错

### 解析
这两个子列没有覆盖所有的项：下标与 $6$ 互素的项（$n=1,5,7,11,\dots$）不受任何约束。反例：当 $n$ 能被 $2$ 或 $3$ 整除时令 $a_n=0$，否则令 $a_n=1$。则 $a_{2n}=a_{3n}=0$ 都收敛，而 $\{a_n\}$ 有无穷多项为 $0$、无穷多项为 $1$，发散。（不过由于 $\{a_{6n}\}$ 是两者的公共子列，这两个子列的极限必定相同。）

## [open] 难度4
设 $\lim\limits_{n\to\infty}a_n=a$。证明算术平均值也收敛于 $a$：

$$\lim_{n\to\infty}\frac{a_1+a_2+\cdots+a_n}{n}=a.$$

并举例说明逆命题不成立。

### 解析
记 $\sigma_n=\frac{a_1+\cdots+a_n}n$。任给 $\varepsilon>0$，由 $a_n\to a$ 取 $N_1$ 使 $n>N_1$ 时 $|a_n-a|<\frac\varepsilon2$。记常数 $C=|a_1-a|+\cdots+|a_{N_1}-a|$。当 $n>N_1$ 时

$$|\sigma_n-a|=\left|\frac{(a_1-a)+\cdots+(a_n-a)}{n}\right|\le\frac Cn+\frac{n-N_1}{n}\cdot\frac\varepsilon2<\frac Cn+\frac\varepsilon2.$$

再取 $N_2$ 使 $n>N_2$ 时 $\frac Cn<\frac\varepsilon2$。令 $N=\max\{N_1,N_2\}$，则 $n>N$ 时 $|\sigma_n-a|<\varepsilon$。

关键是“分段估计”：前面有限项的贡献被 $\frac1n$ 压小，后面的项本身就接近 $a$。

逆命题不成立：$a_n=(-1)^n$ 发散，但 $\sigma_n$ 等于 $0$ 或 $-\frac1n$，趋于 $0$。

（也可以直接用 Stolz 定理：取分子 $a_1+\cdots+a_n$、分母 $n$，相邻差之比为 $a_{n+1}\to a$。）

## [open] 难度5
设 $0<a_1<b_1$，定义

$$a_{n+1}=\sqrt{a_nb_n},\qquad b_{n+1}=\frac{a_n+b_n}{2}.$$

证明 $\{a_n\}$ 与 $\{b_n\}$ 都收敛，并且极限相同。

### 解析
**第一步：$a_n\le b_n$。** $n=1$ 时成立。对 $n\ge1$，由均值不等式 $a_{n+1}=\sqrt{a_nb_n}\le\frac{a_n+b_n}2=b_{n+1}$（这里用到 $a_n,b_n>0$，归纳可知）。

**第二步：单调性。** 由 $a_n\le b_n$，$a_{n+1}=\sqrt{a_nb_n}\ge\sqrt{a_na_n}=a_n$，$b_{n+1}=\frac{a_n+b_n}2\le b_n$。所以 $\{a_n\}$ 递增，$\{b_n\}$ 递减。

**第三步：有界。** $a_1\le a_n\le b_n\le b_1$。于是 $\{a_n\}$ 递增有上界 $b_1$，$\{b_n\}$ 递减有下界 $a_1$。由单调有界定理，$a_n\to\alpha$，$b_n\to\beta$ 都存在。

**第四步：极限相等。** 在 $b_{n+1}=\frac{a_n+b_n}2$ 两边取极限得 $\beta=\frac{\alpha+\beta}2$，即 $\alpha=\beta$。

这个公共极限称为 $a_1$ 与 $b_1$ 的算术–几何平均。
