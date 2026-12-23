---
id: u-real-lp
summary: 把函数当作向量：Hölder、Minkowski 不等式，$L^p$ 空间的完备性与稠密子集。
---

# 直觉

两个函数“差多少”？这取决于你在乎什么。在乎两条曲线之间的面积，就用 $\int|f-g|$；在乎能量或最小二乘误差，就用 $\left(\int|f-g|^2\right)^{1/2}$；在乎最坏情形的偏差，就用 $\sup|f-g|$。它们分别对应 $p=1$、$p=2$、$p=\infty$。一般的 $p$ 介于其间：$p$ 越大，越不能容忍又高又窄的尖峰；$p$ 越小，越不能容忍又矮又长的尾巴。

一旦有了“距离”，函数就可以当作向量来研究：谈长度、谈收敛、谈逼近。这时最要紧的问题是**完备性**：一列彼此越来越接近的函数，是否一定收敛到空间里的某个函数？看一个例子：

```plot
y = min(max(2(x - 0.5) + 0.5, 0), 1)
y = min(max(6(x - 0.5) + 0.5, 0), 1)
y = min(max(20(x - 0.5) + 0.5, 0), 1)
x: 0, 1
y: -0.1, 1.1
```

这些连续的“斜坡函数”在面积意义下彼此越来越近，但它们趋向的是一个在 $x=\frac12$ 处跳跃的阶梯函数，跑出了连续函数的范围。连续函数空间在积分距离下**不完备**，Riemann 可积函数空间同样不完备。Lebesgue 积分的一大回报就是：用它定义的 $L^p$ 空间是完备的（Riesz–Fischer 定理）。这使得 $L^p$ 成为现代分析、偏微分方程、概率论和 Fourier 分析的基本舞台。

# 讲解

## 定义

设 $E\subseteq\R^d$ 可测。对 $1\le p<\infty$，

$$L^p(E)=\left\{f\text{ 在 }E\text{ 上可测}:\int_E|f|^p\,\dd m<\infty\right\},\qquad\|f\|_p=\left(\int_E|f|^p\,\dd m\right)^{1/p}.$$

对 $p=\infty$，$L^\infty(E)$ 由**本性有界**的可测函数组成，范数是**本性上确界**

$$\|f\|_\infty=\inf\{M\ge0:|f(x)|\le M\ \text{a.e. 于 }E\}.$$

这个下确界能取到：$|f|\le\|f\|_\infty$ a.e.。

两点约定：

- **几乎处处相等的函数视为同一个元素。** 否则 $\|f\|_p=0$ 只能推出 $f=0$ a.e.，不满足范数的正定性。所以 $L^p$ 的元素严格说是函数的等价类，“$f$ 在某一点的值”一般没有意义；$\|\cdot\|_\infty$ 也因此对零测集上的值视而不见。
- **共轭指数。** 若 $\dfrac1p+\dfrac1q=1$（$1\le p,q\le\infty$，约定 $\dfrac1\infty=0$），称 $q$ 是 $p$ 的共轭指数。$2$ 与自己共轭，$1$ 与 $\infty$ 共轭。

## Hölder 不等式

出发点是 **Young 不等式**：对 $a,b\ge0$ 和共轭指数 $1<p,q<\infty$，

$$ab\le\frac{a^p}{p}+\frac{b^q}{q},$$

等号成立当且仅当 $a^p=b^q$。（它是 $\ln$ 的凹性：$\ln\left(\frac{a^p}{p}+\frac{b^q}{q}\right)\ge\frac1p\ln a^p+\frac1q\ln b^q=\ln(ab)$。）

> **定理（Hölder 不等式）** 设 $p,q$ 是共轭指数，$f\in L^p(E)$，$g\in L^q(E)$。则 $fg\in L^1(E)$，且
> $$\int_E|fg|\,\dd m\le\|f\|_p\,\|g\|_q.$$

**证明**（$1<p<\infty$）若 $\|f\|_p=0$ 或 $\|g\|_q=0$，则 $fg=0$ a.e.，结论显然。否则把 $f,g$ 分别除以各自的范数，可设 $\|f\|_p=\|g\|_q=1$。对每个 $x$ 用 Young 不等式再积分：

$$\int_E|fg|\le\frac1p\int_E|f|^p+\frac1q\int_E|g|^q=\frac1p+\frac1q=1.$$

$p=1,q=\infty$ 的情形直接由 $|fg|\le|f|\,\|g\|_\infty$ a.e. 得到。$p=q=2$ 时就是 **Cauchy–Schwarz 不等式**。$1<p<\infty$ 时等号成立当且仅当 $|f|^p$ 与 $|g|^q$ 几乎处处成比例。

## Minkowski 不等式

> **定理（Minkowski 不等式）** 设 $1\le p\le\infty$，$f,g\in L^p(E)$。则 $f+g\in L^p(E)$，且
> $$\|f+g\|_p\le\|f\|_p+\|g\|_p.$$

**证明**（$1<p<\infty$）先由 $|f+g|^p\le2^p\left(|f|^p+|g|^p\right)$ 知 $f+g\in L^p$。再写

$$|f+g|^p\le|f|\,|f+g|^{p-1}+|g|\,|f+g|^{p-1},$$

对右边两项分别用 Hölder 不等式。注意 $(p-1)q=p$，所以 $\left\||f+g|^{p-1}\right\|_q=\|f+g\|_p^{p/q}$，得

$$\|f+g\|_p^p\le\left(\|f\|_p+\|g\|_p\right)\|f+g\|_p^{p/q}.$$

两边除以 $\|f+g\|_p^{p/q}$（不为零时），因为 $p-\dfrac pq=1$，即得结论。

Minkowski 不等式就是范数的三角不等式，所以 $\left(L^p,\|\cdot\|_p\right)$ 是赋范线性空间。**$p\ge1$ 不可少**：当 $0<p<1$ 时，取 $f=\chi_{[0,\frac12]}$、$g=\chi_{(\frac12,1]}$，则 $\|f+g\|_p=1$，而 $\|f\|_p+\|g\|_p=2\cdot2^{-1/p}=2^{1-1/p}<1$，三角不等式反向了。

## 不同指数之间的关系

> **定理** 若 $m(E)<\infty$，$1\le p<q\le\infty$，则 $L^q(E)\subset L^p(E)$，且 $\|f\|_p\le m(E)^{\frac1p-\frac1q}\|f\|_q$。

$m(E)=\infty$ 时，不同的 $L^p$ **互不包含**。看幂函数就清楚了：

| 函数 | 属于 $L^p$ 的条件 | 问题出在哪里 |
| --- | --- | --- |
| $x^{-a}$ 于 $(0,1)$ | $ap<1$ | 原点处的奇性：$p$ 大了不行 |
| $x^{-a}$ 于 $(1,+\infty)$ | $ap>1$ | 无穷远处的衰减：$p$ 小了不行 |

例如 $x^{-1/2}\chi_{(0,1)}\in L^1(\R)\setminus L^2(\R)$，而 $x^{-1}\chi_{(1,+\infty)}\in L^2(\R)\setminus L^1(\R)$。对数列空间 $\ell^p$（计数测度下的 $L^p$），包含关系恰好**反过来**：$p<q$ 时 $\ell^p\subset\ell^q$，因为数列没有“局部奇性”，只有“尾巴”。

另一个常用事实是**插值**：若 $p<r<q$，则 $L^p\cap L^q\subset L^r$（例 2）。

## 完备性

> **定理（Riesz–Fischer）** 对 $1\le p\le\infty$，$L^p(E)$ 是完备的：若 $\|f_n-f_m\|_p\to0$（$n,m\to\infty$），则存在 $f\in L^p(E)$ 使 $\|f_n-f\|_p\to0$。

**证明思路**（$1\le p<\infty$）取子列使 $\|f_{n_{k+1}}-f_{n_k}\|_p<2^{-k}$。令

$$g=|f_{n_1}|+\sum_{k=1}^\infty|f_{n_{k+1}}-f_{n_k}|.$$

对部分和用 Minkowski 不等式，再用单调收敛定理，得 $\|g\|_p\le\|f_{n_1}\|_p+1<\infty$，所以 $g$ a.e. 有限，级数 $f_{n_1}+\sum_k(f_{n_{k+1}}-f_{n_k})$ a.e. 绝对收敛，即 $f_{n_k}\to f$ a.e.，且 $|f|\le g$。再由 $|f_{n_k}-f|^p\le(2g)^p$ 和控制收敛定理得 $\|f_{n_k}-f\|_p\to0$。Cauchy 列有收敛子列，自身必收敛。

证明顺带给出：**$L^p$ 收敛的函数列必有子列几乎处处收敛**。三大收敛定理在这里各司其职，这是 Riemann 积分做不到的。

$L^p$ 收敛与其他收敛方式的关系（$1\le p<\infty$）：

- $L^p$ 收敛 $\Rightarrow$ 依测度收敛（Chebyshev 不等式：$m\{|f_n-f|\ge\sigma\}\le\sigma^{-p}\|f_n-f\|_p^p$）；
- $L^p$ 收敛 $\not\Rightarrow$ a.e. 收敛（“来回扫描的小方块”在 $L^p$ 中趋于 $0$，却处处不收敛）；
- a.e. 收敛 $\not\Rightarrow$ $L^p$ 收敛（$n^{1/p}\chi_{(0,1/n)}$ 处处趋于 $0$，范数恒为 $1$）；若有 $g\in L^p$ 使 $|f_n|\le g$ a.e. 则可以（对 $|f_n-f|^p\le(2g)^p$ 用控制收敛定理）。

## 稠密子集与可分性

> **定理** 设 $1\le p<\infty$。下列函数类都在 $L^p(\R)$ 中稠密：
>
> 1. 可积的简单函数（在有限测度集之外为零的简单函数）；
> 2. 阶梯函数（有限个有界区间的特征函数的线性组合）；
> 3. 具有紧支集的连续函数 $C_c(\R)$。

思路是一层层逼近：$f$ 用简单函数逼近（简单函数逼近定理加控制收敛）；可测集的特征函数用有限个区间的并逼近；区间的特征函数用梯形状的连续函数逼近。两个推论：

- **可分性**：取端点和系数都是有理数的阶梯函数，得到可数稠密子集，所以 $L^p$（$p<\infty$）可分。
- **平移的连续性**：对 $f\in L^p(\R)$（$p<\infty$），$\lim_{h\to0}\|f(\cdot+h)-f\|_p=0$（先对 $C_c$ 函数验证，再用稠密性）。

**$p=\infty$ 是例外。** $L^\infty$ 范数下的收敛就是（除去零测集的）一致收敛，连续函数的一致极限仍连续，所以连续函数在 $L^\infty$ 中不稠密；$L^\infty[0,1]$ 也不可分：不可数族 $\{\chi_{[0,t]}:0<t<1\}$ 中任意两个的距离都是 $1$。

最后，$p=2$ 时 $\langle f,g\rangle=\int_Ef\,\overline g\,\dd m$ 是内积（由 Cauchy–Schwarz 不等式有定义），$L^2$ 是完备的内积空间，即 Hilbert 空间，正交、投影、Fourier 展开等几何语言都可以搬进来。

# 例题

## 例 1：只属于 $L^2$ 的函数

设 $f(x)=\dfrac{1}{\sqrt x\,(1+|\ln x|)}$，$x\in(0,+\infty)$。确定所有使 $f\in L^p(0,+\infty)$ 的 $p\in[1,\infty]$。

### 解

**$1\le p<\infty$。** 作代换 $x=e^t$（$\dd x=e^t\,\dd t$）：

$$\int_0^{+\infty}|f|^p\,\dd x=\int_0^{+\infty}\frac{x^{-p/2}}{(1+|\ln x|)^p}\,\dd x=\int_{-\infty}^{+\infty}\frac{e^{(1-\frac p2)t}}{(1+|t|)^p}\,\dd t.$$

- 若 $p=2$：指数因子消失，积分为 $\int_{-\infty}^{+\infty}\dfrac{\dd t}{(1+|t|)^2}=2\int_0^{+\infty}\dfrac{\dd t}{(1+t)^2}=2<\infty$。
- 若 $p<2$：$1-\dfrac p2>0$，$t\to+\infty$ 时被积函数指数增长（多项式衰减压不住），积分发散。这对应 $x\to+\infty$ 时 $f$ 衰减得不够快。
- 若 $p>2$：$1-\dfrac p2<0$，$t\to-\infty$ 时被积函数指数增长，积分发散。这对应 $x\to0^+$ 时 $f$ 的奇性太强。

**$p=\infty$。** $x\to0^+$ 时 $\dfrac{1}{\sqrt x(1+|\ln x|)}\to+\infty$，$f$ 不是本性有界的。

所以 $f\in L^p(0,+\infty)$ 当且仅当 $p=2$，且 $\|f\|_2=\sqrt2$。对数因子恰好在临界指数处“救活”了积分。这个例子说明在无穷测度的集合上，各个 $L^p$ 之间没有任何包含关系。

## 例 2：用 Hölder 不等式做插值

设 $1\le p<r<q<\infty$，$f\in L^p(E)\cap L^q(E)$。取 $\theta\in(0,1)$ 使 $\dfrac1r=\dfrac\theta p+\dfrac{1-\theta}{q}$。证明 $f\in L^r(E)$ 且 $\|f\|_r\le\|f\|_p^{\theta}\,\|f\|_q^{1-\theta}$。

### 解

**拆分。** 把 $|f|^r$ 写成两个因子的乘积：$|f|^r=|f|^{r\theta}\cdot|f|^{r(1-\theta)}$。

**选指数。** 希望第一个因子凑出 $\int|f|^p$，第二个凑出 $\int|f|^q$，所以取

$$s=\frac{p}{r\theta},\qquad s'=\frac{q}{r(1-\theta)}.$$

由 $\theta$ 的定义，$\dfrac1s+\dfrac1{s'}=\dfrac{r\theta}{p}+\dfrac{r(1-\theta)}{q}=r\cdot\dfrac1r=1$，它们确实是共轭指数（且都大于 $1$）。

**用 Hölder 不等式。**

$$\int_E|f|^r\le\left(\int_E|f|^{r\theta s}\right)^{1/s}\left(\int_E|f|^{r(1-\theta)s'}\right)^{1/s'}=\left(\int_E|f|^p\right)^{\frac{r\theta}{p}}\left(\int_E|f|^q\right)^{\frac{r(1-\theta)}{q}}=\|f\|_p^{r\theta}\,\|f\|_q^{r(1-\theta)}.$$

右边有限，所以 $f\in L^r$；两边开 $r$ 次方即得 $\|f\|_r\le\|f\|_p^\theta\|f\|_q^{1-\theta}$。

Hölder 不等式的大多数应用都是这个套路：把被积函数拆成两个因子，再反过来由“想凑出什么”决定指数。

## 例 3：连续函数空间在 $L^1$ 距离下不完备

在 $[0,1]$ 上令 $f_n(x)=\min\left\{\max\left\{n\left(x-\tfrac12\right)+\tfrac12,\,0\right\},\,1\right\}$（直觉部分图中的斜坡函数）。证明 $\{f_n\}$ 是 $L^1[0,1]$ 中的 Cauchy 列，但不存在连续函数 $g$ 使 $\|f_n-g\|_1\to0$。

### 解

**求 $L^1$ 极限。** 令 $h=\chi_{(\frac12,1]}$。$f_n$ 在 $\left[0,\frac12-\frac1{2n}\right]$ 上为 $0$，在 $\left[\frac12+\frac1{2n},1\right]$ 上为 $1$，中间是斜率为 $n$ 的线段，过点 $\left(\frac12,\frac12\right)$。$|f_n-h|$ 的图像是 $x=\frac12$ 两侧各一个直角三角形，底为 $\dfrac1{2n}$，高为 $\dfrac12$，所以

$$\|f_n-h\|_1=2\cdot\frac12\cdot\frac{1}{2n}\cdot\frac12=\frac{1}{4n}\to0.$$

收敛列必为 Cauchy 列：$\|f_n-f_m\|_1\le\|f_n-h\|_1+\|h-f_m\|_1\to0$。

**极限不是连续函数。** 假设连续函数 $g$ 满足 $\|f_n-g\|_1\to0$。由三角不等式 $\|g-h\|_1\le\|g-f_n\|_1+\|f_n-h\|_1\to0$，所以 $g=h$ a.e.。于是 $g=0$ 在 $\left[0,\frac12\right)$ 上几乎处处成立；零测集的补集稠密，由 $g$ 的连续性，$g\equiv0$ 于 $\left[0,\frac12\right]$。同理 $g\equiv1$ 于 $\left[\frac12,1\right]$。在 $x=\frac12$ 处矛盾。

所以 $\left(C[0,1],\|\cdot\|_1\right)$ 不完备。$L^1[0,1]$ 正是它的完备化：把所有“应该存在的极限”都补了进来。

# 易错点

- **把有限测度下的包含关系搬到 $\R$ 上。** $L^q\subset L^p$（$p<q$）只在 $m(E)<\infty$ 时成立；在 $\R$ 上互不包含；在 $\ell^p$ 中方向相反。
- **认为 $L^p$ 收敛蕴含几乎处处收敛。** 只能得到子列几乎处处收敛。
- **把 $\|f\|_\infty$ 当成 $\sup|f|$。** 它是本性上确界，忽略零测集：Dirichlet 函数的 $\|\cdot\|_\infty$ 是 $0$。
- **把 $p<\infty$ 的结论照搬到 $p=\infty$。** 连续函数不稠密、空间不可分、平移不连续，这些在 $L^\infty$ 中都与 $p<\infty$ 时相反。
- **用 Hölder 不等式时指数不共轭。** 必须验证 $\frac1p+\frac1q=1$；拆分因子后的指数常常需要像例 2 那样反推。

# 题库

## [fill] 难度1
$p=3$ 的共轭指数 $q$（满足 $\dfrac1p+\dfrac1q=1$）等于 ____

= 3/2

### 解析
$\dfrac1q=1-\dfrac13=\dfrac23$，所以 $q=\dfrac32$。一般地 $q=\dfrac{p}{p-1}$。于是 Hölder 不等式给出 $\int|fg|\le\|f\|_3\|g\|_{3/2}$。

## [choice] 难度2
设 $f(x)=x^{-1/2}$，$x\in(0,1)$。则 $f\in L^p(0,1)$（$1\le p<\infty$）当且仅当

- (x) $1\le p<2$
- ( ) $1\le p\le2$
- ( ) $p>2$
- ( ) $p\ge1$ 任意

### 解析
$\int_0^1x^{-p/2}\,\dd x$ 收敛当且仅当 $\dfrac p2<1$，即 $p<2$。$p=2$ 时是 $\int_0^1\dfrac{\dd x}{x}=+\infty$，恰好发散，所以端点不能取。原点处的奇性只允许较小的 $p$；这与有限测度集上 $L^q\subset L^p$（$p<q$）一致。

## [multi] 难度3
下列包含关系中成立的有

- (x) $L^2[0,1]\subset L^1[0,1]$
- ( ) $L^1[0,1]\subset L^2[0,1]$
- ( ) $L^2(\R)\subset L^1(\R)$
- (x) $\ell^1\subset\ell^2$
- (x) $L^1(\R)\cap L^\infty(\R)\subset L^2(\R)$

### 解析
有限测度集上大指数的空间更小：由 Cauchy–Schwarz 不等式 $\int_0^1|f|\le\left(\int_0^1|f|^2\right)^{1/2}$，$L^2[0,1]\subset L^1[0,1]$ 成立；$x^{-1/2}\in L^1[0,1]\setminus L^2[0,1]$，反方向的包含不成立。$\R$ 上没有包含关系：$\dfrac{1}{1+|x|}\in L^2(\R)\setminus L^1(\R)$，所以 $L^2(\R)\subset L^1(\R)$ 不成立。数列空间方向相反：若 $\sum|a_n|<\infty$，则 $a_n\to0$，从某项起 $|a_n|^2\le|a_n|$，故 $\sum|a_n|^2<\infty$，即 $\ell^1\subset\ell^2$。对 $f\in L^1(\R)\cap L^\infty(\R)$：$\int|f|^2\le\|f\|_\infty\int|f|<\infty$，所以 $f\in L^2(\R)$。

## [choice] 难度3
$\sup\left\{\displaystyle\int_0^1xf(x)\,\dd x:\ f\in L^2[0,1],\ \|f\|_2\le1\right\}$ 等于

- ( ) $\dfrac12$
- ( ) $\dfrac13$
- (x) $\dfrac{\sqrt3}{3}$
- ( ) $1$

### 解析
由 Cauchy–Schwarz 不等式，$\int_0^1xf\le\|x\|_2\|f\|_2\le\left(\int_0^1x^2\,\dd x\right)^{1/2}=\dfrac{1}{\sqrt3}=\dfrac{\sqrt3}{3}$。等号在 $f$ 与 $x$ 成比例时取到：$f(x)=\sqrt3\,x$ 满足 $\|f\|_2=1$，$\int_0^1x\cdot\sqrt3x\,\dd x=\dfrac{\sqrt3}{3}$。选 $\frac12$ 是只试了 $f\equiv1$；选 $\frac13$ 是忘了开方。

## [tf] 难度3
设 $1\le p<\infty$。若 $\|f_n-f\|_p\to0$，则 $f_n(x)\to f(x)$ 对几乎所有 $x$ 成立。

= 错

### 解析
反例是 $[0,1]$ 上“来回扫描的小方块”：$n=2^k+j$（$0\le j<2^k$）时 $f_n=\chi_{[j/2^k,(j+1)/2^k]}$。$\|f_n\|_p=2^{-k/p}\to0$，但对每个 $x$，$f_n(x)$ 取 $0$ 和 $1$ 都无穷多次，处处不收敛。正确的结论是：存在**子列**几乎处处收敛（Riesz–Fischer 定理证明的副产品）。

## [choice] 难度3
在 $(0,1)$ 上令 $f_n=n^\alpha\chi_{(0,1/n)}$，其中 $\alpha$ 是实常数。则 $f_n$ 在 $L^2(0,1)$ 中收敛于 $0$ 当且仅当

- ( ) $\alpha<1$
- (x) $\alpha<\dfrac12$
- ( ) $\alpha\le\dfrac12$
- ( ) $\alpha$ 为任意实数

### 解析
$\|f_n\|_2^2=n^{2\alpha}\cdot\dfrac1n=n^{2\alpha-1}$，它趋于 $0$ 当且仅当 $2\alpha-1<0$，即 $\alpha<\dfrac12$。$\alpha=\dfrac12$ 时范数恒为 $1$，不收敛于 $0$。$\alpha<1$ 是 $L^1$ 收敛的条件（$\|f_n\|_1=n^{\alpha-1}$）。而对任意 $\alpha$，$f_n$ 都逐点收敛于 $0$：几乎处处收敛不能推出 $L^p$ 收敛，而且同一列函数可以在 $L^1$ 中收敛却不在 $L^2$ 中收敛。

## [choice] 难度4
关于 $L^\infty[0,1]$，下列说法正确的是

- ( ) $[0,1]$ 上的连续函数全体在 $L^\infty[0,1]$ 中稠密
- (x) $L^\infty[0,1]$ 是完备的，但不可分
- ( ) $L^\infty[0,1]$ 不完备
- ( ) 对每个有界可测函数 $f$，都有 $\|f\|_\infty=\sup_{x\in[0,1]}|f(x)|$

### 解析
Riesz–Fischer 定理对 $p=\infty$ 也成立，$L^\infty$ 完备。不可分：族 $\{\chi_{[0,t]}:0<t<1\}$ 不可数，且 $s\ne t$ 时 $\|\chi_{[0,s]}-\chi_{[0,t]}\|_\infty=1$；任何稠密子集必须在每个以 $\chi_{[0,t]}$ 为心、半径 $\frac12$ 的球里各有一个点，这些球两两不交，故稠密子集不可数。连续函数不稠密：$\|\cdot\|_\infty$ 收敛是 a.e. 意义下的一致收敛，连续函数列的这种极限 a.e. 等于一个连续函数，而 $\chi_{[0,\frac12]}$ 不是。“$\|f\|_\infty=\sup|f|$”错在本性上确界忽略零测集：Dirichlet 函数的上确界是 $1$，$\|\cdot\|_\infty$ 是 $0$。

## [open] 难度4
设 $m(E)<\infty$，$1\le p<q<\infty$。

（1）证明 $L^q(E)\subset L^p(E)$，且对 $f\in L^q(E)$ 有 $\|f\|_p\le m(E)^{\frac1p-\frac1q}\,\|f\|_q$。

（2）举例说明当 $m(E)=\infty$ 时 $L^q(E)\subset L^p(E)$ 不成立。

### 解析
（1）设 $f\in L^q(E)$。对函数 $|f|^p$ 与常数函数 $1$ 用 Hölder 不等式，指数取 $s=\dfrac qp>1$ 及其共轭指数 $s'=\dfrac{q}{q-p}$：

$$\int_E|f|^p\cdot1\,\dd m\le\left(\int_E|f|^{ps}\,\dd m\right)^{1/s}\left(\int_E1^{s'}\,\dd m\right)^{1/s'}=\left(\int_E|f|^q\,\dd m\right)^{p/q}m(E)^{1-\frac pq}.$$

右边有限，所以 $f\in L^p(E)$。两边开 $p$ 次方：

$$\|f\|_p\le\|f\|_q\,m(E)^{\frac1p-\frac1q}.$$

（2）取 $E=[1,+\infty)$，$f(x)=x^{-1/p}$。因为 $\dfrac qp>1$，$\int_1^{+\infty}|f|^q=\int_1^{+\infty}x^{-q/p}\,\dd x<\infty$，即 $f\in L^q(E)$；但 $\int_1^{+\infty}|f|^p=\int_1^{+\infty}\dfrac{\dd x}{x}=+\infty$，$f\notin L^p(E)$。

评注：（1）中 $m(E)<\infty$ 用在“常数函数 $1$ 属于 $L^{s'}(E)$”这一步。直观上，有限测度集上函数不可积的唯一原因是局部太大，而指数越大对“大”越敏感。

## [open] 难度5
设 $0<m(E)<\infty$，$f\in L^\infty(E)$。证明 $\displaystyle\lim_{p\to\infty}\|f\|_p=\|f\|_\infty$。

### 解析
记 $M=\|f\|_\infty$。若 $M=0$，则 $f=0$ a.e.，所有范数都是 $0$，结论成立。下设 $M>0$。

**上界。** 因为 $|f|\le M$ a.e.，

$$\|f\|_p=\left(\int_E|f|^p\,\dd m\right)^{1/p}\le\left(M^p\,m(E)\right)^{1/p}=M\,m(E)^{1/p}.$$

$p\to\infty$ 时 $m(E)^{1/p}\to1$（这里用到 $0<m(E)<\infty$），所以 $\limsup_{p\to\infty}\|f\|_p\le M$。

**下界。** 任取 $0<M'<M$。令 $A=\{x\in E:|f(x)|>M'\}$。由本性上确界的定义，$M'$ 不是 $|f|$ 的本性上界，所以 $m(A)>0$。于是

$$\|f\|_p\ge\left(\int_A|f|^p\,\dd m\right)^{1/p}\ge M'\,m(A)^{1/p}.$$

$p\to\infty$ 时 $m(A)^{1/p}\to1$（$0<m(A)<\infty$），所以 $\liminf_{p\to\infty}\|f\|_p\ge M'$。$M'<M$ 是任意的，故 $\liminf_{p\to\infty}\|f\|_p\ge M$。

**结论。** $M\le\liminf\|f\|_p\le\limsup\|f\|_p\le M$，极限存在且等于 $\|f\|_\infty$。

评注：这解释了记号 $\|\cdot\|_\infty$ 的来历。直观上，$p$ 越大，$|f|^p$ 的积分越被 $|f|$ 最大的那部分区域支配；开 $p$ 次方后，区域的测度因子 $m(A)^{1/p}$ 趋于 $1$，只剩下高度。
