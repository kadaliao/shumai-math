---
id: f-comb-threshold
summary: 随机结构中性质出现的阈值至多比期望阈值大一个对数因子：Kahn–Kalai 猜想与 Park–Pham 的证明。
---

# 直觉

在随机图 $G(n,p)$ 里慢慢调大 $p$，各种结构会依次“突然出现”：$p$ 到 $1/n$ 附近开始有三角形，到 $\log n/n$ 附近图变得连通、出现完美匹配和 Hamilton 圈。确定这些阈值是随机图理论的核心工作，而每一个阈值在历史上都要单独攻克，有些（比如超图的完美匹配）花了几十年。

有没有一个傻瓜式的办法猜出阈值？最朴素的想法是算期望：要让某种结构以大概率出现，它的期望个数至少得是常数量级。对三角形，$\binom n3p^3\approx1$ 给出 $p\approx1/n$，猜对了。对完美匹配，期望个数在 $p=C/n$ 时就已经大得惊人，可真正的阈值是 $\log n/n$。差距的来源很平凡：$p=C/n$ 时还有孤立顶点，要等到每个顶点都至少有一条边，就像集齐一套卡片，多出来的正是“集卡问题”里的那个 $\log n$。

2006 年，Kahn 与 Kalai 提出了一个大胆得近乎鲁莽的猜想：这种现象是普遍的。对任何单调性质，“期望论证能给出的最好下界”与真正的阈值之间，至多只差一个对数因子。这个猜想如果成立，许多各自成篇的困难定理都成了它的一行推论。2022 年，Park 与 Pham 用一篇六页的论文证明了它。

# 讲解

## 记号：递增族与阈值

设 $X$ 是有限集，$X_p$ 表示每个元素独立地以概率 $p$ 被选中得到的随机子集。$\mathcal F\subseteq2^X$ 称为**递增族**，如果 $A\in\mathcal F$、$A\subseteq B$ 推出 $B\in\mathcal F$；并假设它非平凡（$\mathcal F\ne\varnothing$，$\varnothing\notin\mathcal F$）。记

$$\mu_p(\mathcal F)=\Pr[X_p\in\mathcal F].$$

它关于 $p$ 连续且严格递增，所以存在唯一的 $p_c(\mathcal F)$ 使 $\mu_{p_c}(\mathcal F)=\frac12$，称为 $\mathcal F$ 的**阈值**。

随机图是特例：$X$ 是 $K_n$ 的边集，$X_p$ 就是 $G(n,p)$，$\mathcal F$ 是某个单调图性质（含三角形、含完美匹配……）。

## 期望阈值

称 $\mathcal G\subseteq2^X$ **覆盖** $\mathcal F$，如果 $\mathcal F$ 的每个成员都包含 $\mathcal G$ 的某个成员。称 $\mathcal F$ 是 **$p$-小的**，如果存在覆盖 $\mathcal G$ 满足

$$\sum_{S\in\mathcal G}p^{|S|}\le\frac12.$$

左边是“$X_p$ 所包含的 $\mathcal G$ 的成员个数”的期望。于是由并集界，

$$\mu_p(\mathcal F)\le\Pr[X_p\text{ 包含 }\mathcal G\text{ 的某个成员}]\le\sum_{S\in\mathcal G}p^{|S|}\le\frac12,$$

所以 $p\le p_c(\mathcal F)$。**期望阈值**定义为

$$q(\mathcal F)=\max\{p:\mathcal F\text{ 是 }p\text{-小的}\}.$$

它是一切“一阶矩论证”能给出的阈值下界中最好的那个，并且总有 $q(\mathcal F)\le p_c(\mathcal F)$。定义中对覆盖取最优是必要的：最显然的覆盖（$\mathcal F$ 的全体极小元）未必是最便宜的，见例 2。

再记 $\ell(\mathcal F)$ 为 $\mathcal F$ 的极小元的最大元素个数。

**定理（Park–Pham，2022；原为 Kahn–Kalai 猜想）** 存在绝对常数 $K$，使得对任意有限集 $X$ 和任意递增族 $\mathcal F$（$\ell(\mathcal F)\ge2$），

$$q(\mathcal F)\le p_c(\mathcal F)\le K\,q(\mathcal F)\log\ell(\mathcal F).$$

## 几个例子

| 性质（$G(n,p)$ 或随机超图） | 期望阈值 $q$ | 真实阈值 $p_c$ | 是否有对数差距 |
| --- | --- | --- | --- |
| 含三角形 | $\asymp1/n$ | $\asymp1/n$ | 否 |
| 含固定图 $H$ | $\asymp n^{-1/m(H)}$ | $\asymp n^{-1/m(H)}$ | 否 |
| 含完美匹配、含 Hamilton 圈 | $\asymp1/n$ | $\asymp\log n/n$ | 是 |
| 含给定的有界度生成树 | $\asymp1/n$ | $\asymp\log n/n$ | 是 |
| $k$-一致超图含完美匹配（Shamir 问题） | $\asymp n^{-(k-1)}$ | $\asymp n^{-(k-1)}\log n$ | 是 |
| 含 Hamilton 圈的平方 | $\asymp n^{-1/2}$ | $\asymp n^{-1/2}$ | 否 |

这里 $m(H)=\max_{H'\subseteq H}e(H')/v(H')$ 是 $H$ 的最稠密子图的密度。表中每一行的右边一列原本都是独立的定理：Shamir 问题由 Johansson、Kahn 与 Vu 在 2008 年解决，是当时的重大突破；有界度生成树由 Montgomery 在 2019 年解决；Hamilton 圈的平方由 Kahn、Narayanan 与 Park 在 2021 年解决。有了 Kahn–Kalai 定理，凡是“有对数差距”的行，上界都只需要估计 $q$；而最后一行说明对数因子并不总是需要的，定理给出的只是上界。

## 分数版本与 spread 条件

Talagrand 在 2010 年提出了一个放松的版本。**分数覆盖**是一个权函数 $g:2^X\to[0,\infty)$，满足对每个 $F\in\mathcal F$ 有 $\sum_{S\subseteq F}g(S)\ge1$；它的代价是 $\sum_Sg(S)p^{|S|}$。相应地定义分数期望阈值 $q_f(\mathcal F)$。普通覆盖是分数覆盖的特例，而一阶矩论证对分数覆盖照样成立，所以

$$q(\mathcal F)\le q_f(\mathcal F)\le p_c(\mathcal F).$$

分数版本的好处是它有一个线性规划对偶。称 $\mathcal F$ 上的概率测度 $\nu$ 是 **$\kappa$-spread** 的，如果对每个 $S\subseteq X$，

$$\nu\left(\{F\in\mathcal F:F\supseteq S\}\right)\le\kappa^{-|S|}.$$

意思是：$\nu$ 的质量没有集中在包含某个固定小集合的那些成员上。把分数覆盖的条件对 $\nu$ 积分立刻得到：如果 $\mathcal F$ 上存在 $\kappa$-spread 的测度，那么 $q_f(\mathcal F)\le1/\kappa$；对偶定理说这本质上就是 $q_f$ 的刻画。

**定理（Frankston–Kahn–Narayanan–Park，2019；Talagrand 的分数版猜想）** $p_c(\mathcal F)\le K\,q_f(\mathcal F)\log\ell(\mathcal F)$。等价的实用形式：若超图 $\mathcal H$ 的每条边至多 $\ell$ 个元素，且 $\mathcal H$ 上有 $\kappa$-spread 的概率测度，则当 $p\ge K\log\ell/\kappa$ 时，$X_p$ 以大概率包含 $\mathcal H$ 的一条边。

在应用中，“找一个 spread 测度”通常很容易（往往就是均匀测度，见题库最后一题），所以这个 2019 年的定理已经足以推出上表中几乎所有的上界。它的证明技术来自一个看似无关的问题。

## 来源：向日葵引理

$r$ 个集合构成**向日葵**，如果它们两两的交集都相同。Erdős 与 Rado（1960）证明：任何多于 $k!(r-1)^k$ 个 $k$ 元集合的族必含 $r$ 瓣向日葵，并猜想 $k!$ 可以换成 $C_r^k$。六十年里这个界几乎没有改进。2019 年，Alweiss、Lovett、Wu 与 Zhang 把 $k!\approx k^k$ 降到了 $(\log k)^{(1+o(1))k}$，经后人整理为 $(Cr\log k)^k$。他们的核心引理正是“spread 的集族在随机限制下仍然存在成员”，Frankston 等人意识到这恰好是 Talagrand 猜想需要的东西。向日葵猜想本身（去掉 $\log k$）在经过同行评议的文献里仍未解决。2026 年 11 月 24 日 OpenAI 公布的稿件声称证明了它：对每个 $r\ge3$ 存在 $C_r$，使多于 $C_r^k$ 个 $k$ 元集合的族必含 $r$ 瓣向日葵；按发布方的说明，这个陈述有 Lean 形式化，论文中更精确的 $C_r$ 估计没有形式化。它未经同行评议，属于“P vs NP 问题”一篇所说的第 3 档。

## Park–Pham 的证明思路

设 $\mathcal H$ 是 $\mathcal F$ 的全体极小元，每个至多 $\ell$ 个元素。分若干轮撒下随机集 $W_1,W_2,\dots$，每轮的密度是 $q$ 的常数倍。

第一轮撒下 $W=W_1$ 之后，对每个 $S\in\mathcal H$ 定义它的**最小碎片** $T(S,W)$：在所有满足 $S'\subseteq S\cup W$ 的 $S'\in\mathcal H$ 中，取 $S'\setminus W$ 最小的那个，令 $T=S'\setminus W$。直观上，$T$ 是“借助 $S$ 的帮助，在 $W$ 之外还需要补上的最少元素”。

- 如果 $T(S,W)$ 比 $S$ 小得多（比如不超过 $0.9\ell$ 个元素），说这个 $S$ 是“好”的；
- 否则是“坏”的。坏的 $S$ 都被各自的碎片覆盖（$T(S,W)\subseteq S$），所以全体大碎片构成坏集合的一个覆盖 $\mathcal U(W)$。

关键的计数引理说：对随机的 $W$，覆盖 $\mathcal U(W)$ 的期望代价 $\sum_{U\in\mathcal U(W)}q^{|U|}$ 极小。证明是对 $(W,T)$ 的巧妙的双重计数：给定并集 $W\cup T$，由碎片的“最小性”，能产生它的 $T$ 很少。

于是坏集合被一个便宜的覆盖打发掉；好集合的碎片构成一个新的、边更小（$0.9\ell$）的超图，对它重复同样的过程。每轮边的大小缩小一个常数因子，$O(\log\ell)$ 轮之后碎片变成空集，这意味着 $\mathcal H$ 的某个成员整个落在 $W_1\cup W_2\cup\cdots$ 里。如果这件事以不小的概率失败，各轮的便宜覆盖合起来就是 $\mathcal F$ 的一个代价不超过 $\frac12$ 的覆盖，与 $q$ 的定义矛盾。总密度是 $O(q\log\ell)$，对数因子就来自轮数。

整个证明不需要 spread 条件，也不经过分数版本，只有六页。

## 影响与未解决的问题

除了上表中的阈值，这套方法还给出：随机超图中 Steiner 三元系、拉丁方出现的阈值（量级 $\log n/n$，由 2022 年前后多组作者的工作确定），以及 Talagrand 关于“选择过程”的另一个猜想（同样由 Park 与 Pham 证明）。

截至 2026 年仍在研究的问题：

- **$q$ 与 $q_f$。** Talagrand 还猜想 $q_f(\mathcal F)\le Kq(\mathcal F)$，即分数覆盖不比普通覆盖好多少。2026 年这一方向接连出现预印本，既有只差一个极缓慢增长因子的比较结果，也有声称完整证明的工作，其中 OpenAI 10 月 6 日公布的稿件附有 Lean 形式化，给出 $q_f\le25\cdot512^4\,q$。截至 2026 年底它们都还没有经过同行评议。
- **什么时候需要对数因子。** 定理只给上界；判定具体性质（如 Hamilton 圈的幂、各种生成结构）是否真的需要 $\log\ell$，仍要逐个分析。
- **图包含问题的更细版本。** Kahn 与 Kalai 的原文还有一个针对“包含给定图 $H$”的猜想，用只看 $H$ 的子图期望个数的更简单的量代替 $q$；它对若干图类已被证明，一般情形在经过同行评议的文献里未解决；OpenAI 10 月 6 日公布的稿件声称证明了它（损失因子为 $1+\log_2 e(H)$），附 Lean 形式化，未经同行评议。
- **向日葵猜想。**

# 例题

## 例 1：三个玩具族

对下面三个递增族分别求出（或估计）阈值 $p_c$ 与期望阈值 $q$。(a) $X=[n]$，$\mathcal F$ 为全体非空子集；(b) $X=[n]$，$\mathcal F=\{X\}$；(c) $X$ 分成 $n$ 个互不相交的块，每块 $m$ 个元素，$\mathcal F$ 为与每一块都相交的子集全体（设 $m$ 远大于 $\log n$）。

### 解

**(a)** $\mu_p=1-(1-p)^n$。令它等于 $\frac12$ 得 $p_c=1-2^{-1/n}\approx\frac{\ln2}n$。取覆盖 $\mathcal G$ 为全体单元素集，代价为 $np$，所以 $p\le\frac1{2n}$ 时 $\mathcal F$ 是 $p$-小的，$q\ge\frac1{2n}$。结合 $q\le p_c$ 得

$$\frac{1}{2n}\le q\le p_c\approx\frac{0.69}{n}.$$

两者同阶。（事实上 $q$ 恰好等于 $\frac1{2n}$：任何覆盖都必须盖住每个单元素集 $\{x\}$，因而要么含有 $\{x\}$，要么含有空集，而空集的代价是 $1$。）这里极小元都是单元素集。

**(b)** $\mu_p=p^n$，$p_c=2^{-1/n}$。$\mathcal F$ 只有一个成员 $X$，覆盖它只需要一个集合 $S\subseteq X$，代价 $p^{|S|}\ge p^n$，所以最便宜的覆盖就是 $\mathcal G=\{X\}$，代价为 $p^n$。它不超过 $\frac12$ 当且仅当 $p\le2^{-1/n}$，故 $q=2^{-1/n}=p_c$。

**(c)** 各块相互独立，每块被 $X_p$ 击中的概率是 $1-(1-p)^m$，所以

$$\mu_p=\left(1-(1-p)^m\right)^n.$$

令其等于 $\frac12$：$(1-p)^m=1-2^{-1/n}\approx\frac{\ln2}n$，解得

$$p_c\approx\frac1m\ln\frac n{\ln2}\approx\frac{\ln n}m.$$

再看期望阈值。极小元是“每块恰取一个元素”的横截集，共 $m^n$ 个，每个 $n$ 元，所以 $\ell=n$。用全体横截集作覆盖，代价是 $m^np^n$，当 $p\le\frac{2^{-1/n}}{m}$ 时不超过 $\frac12$，故 $q\ge\frac1{2m}$。反过来，横截集上的均匀测度是 $m$-spread 的：包含给定的 $s$ 个元素（分属不同的块）的横截集恰占 $m^{-s}$。所以 $q\le q_f\le\frac1m$。于是

$$q\asymp\frac1m,\qquad p_c\asymp\frac{\ln n}{m}=q\cdot\ln\ell.$$

这个例子说明定理中的 $\log\ell$ 因子一般不能去掉。它就是“集卡问题”：平均每块撒到一个元素并不够，要保证 $n$ 块无一遗漏，需要多撒 $\ln n$ 倍。完美匹配阈值里的 $\log n$ 是同一个机制。

## 例 2：为什么要对覆盖取最优

设 $H$ 是在 $K_4$ 的一个顶点上再挂一条边得到的图（$5$ 个顶点，$7$ 条边）。$G(n,p)$ 含有 $H$ 的阈值是什么量级？

### 解

**朴素的期望计算。** $G(n,p)$ 中 $H$ 的拷贝的期望个数约为 $n^5p^7$（$5$ 个顶点、$7$ 条边），当 $p\gg n^{-5/7}$ 时趋于无穷。这似乎提示阈值是 $n^{-5/7}$。

**这是错的。** 含有 $H$ 首先得含有 $K_4$，而 $K_4$ 的期望个数约为 $n^4p^6$，当 $p\ll n^{-2/3}$ 时趋于 $0$。由于 $\frac23<\frac57$，有 $n^{-2/3}\gg n^{-5/7}$。在 $n^{-5/7}\ll p\ll n^{-2/3}$ 这个区间里，$H$ 的期望个数趋于无穷，但图中几乎必然连一个 $K_4$ 都没有，更不会有 $H$。（期望大是因为极少数含 $K_4$ 的图里，每个 $K_4$ 带着大量的悬挂边。）

**用覆盖的语言说。** $\mathcal F$ 是含 $H$ 的图的全体。用“$H$ 的所有拷贝”作覆盖 $\mathcal G_1$，代价约为 $n^5p^7$，只能证明 $q\gtrsim n^{-5/7}$。但“$K_4$ 的所有拷贝”也是 $\mathcal F$ 的覆盖，记为 $\mathcal G_2$，代价约为 $n^4p^6$，证明 $q\gtrsim n^{-2/3}$，更好。期望阈值的定义自动选择了更聪明的覆盖。

**结论。** 真实阈值是 $n^{-2/3}=n^{-1/m(H)}$，其中 $m(H)=\max\{\frac75,\frac64\}=\frac32$ 由最稠密的子图 $K_4$ 决定。$p\gg n^{-2/3}$ 时确实有 $K_4$，而给一个 $K_4$ 再挂上一条边毫无困难。

# 易错点

- 把定理的两个方向混为一谈。$q\le p_c$ 是平凡的（并集界）；深刻的是反方向 $p_c\le Kq\log\ell$。
- 以为阈值总是等于期望阈值乘以 $\log\ell$。对数因子是上界里的容许损失，不是必然出现的：三角形、Hamilton 圈的平方都没有对数差距。
- 以为“期望个数趋于无穷”就意味着“以大概率出现”。例 2 中 $H$ 的期望个数很大，却几乎必然不出现；要看的是最优覆盖（最稠密的子结构）。
- 把 $\ell(\mathcal F)$ 理解成底集 $X$ 的大小。它是**极小元**的最大元素个数，例如 $G(n,p)$ 中“含三角形”的 $\ell=3$，“含完美匹配”的 $\ell=n/2$。
- 认为分数版本（2019）与完整的 Kahn–Kalai 猜想（2022）是一回事。前者用 $q_f$，后者用更小的 $q$，后者在形式上更强；不过绝大多数应用只需要前者的 spread 形式。

# 题库

## [fill] 难度1
设 $X$ 有 $3$ 个元素，$\mathcal F$ 是 $X$ 的全体非空子集。则 $\mu_{1/2}(\mathcal F)=$ ____

= 7/8

### 解析
$X_{1/2}$ 为空集的概率是 $(1-\frac12)^3=\frac18$，所以 $\mu_{1/2}(\mathcal F)=1-\frac18=\frac78$。

## [choice] 难度2
设 $n$ 为偶数。随机图 $G(n,p)$ 含有完美匹配的阈值的量级是

- ( ) $1/n$
- (x) $\log n/n$
- ( ) $n^{-1/2}$
- ( ) $1/\log n$

### 解析
完美匹配要求没有孤立顶点，而孤立顶点恰在 $p\approx\log n/n$ 时消失；Erdős 与 Rényi 证明这也足够。$1/n$ 是期望阈值的量级：此时完美匹配的期望个数已经很大，但图中仍有孤立顶点。两者相差的 $\log n$ 正是 Kahn–Kalai 定理允许的对数因子。

## [tf] 难度2
对任意非平凡的递增族 $\mathcal F$ 都有 $q(\mathcal F)\le p_c(\mathcal F)$，其证明只需要并集界（一阶矩估计）。

= 对

### 解析
若 $\mathcal F$ 是 $p$-小的，有覆盖 $\mathcal G$ 使 $\sum_{S\in\mathcal G}p^{|S|}\le\frac12$。$X_p\in\mathcal F$ 蕴含 $X_p$ 包含 $\mathcal G$ 的某个成员，由并集界其概率不超过 $\sum_{S\in\mathcal G}p^{|S|}\le\frac12$。所以 $\mu_p(\mathcal F)\le\frac12$，即 $p\le p_c$。

## [fill] 难度3
设 $X=\{a_1,a_2,b_1,b_2\}$，$\mathcal F$ 由同时与 $\{a_1,a_2\}$ 和 $\{b_1,b_2\}$ 相交的子集组成。则 $\mu_{1/2}(\mathcal F)=$ ____

= 9/16

### 解析
两个块相互独立。$X_{1/2}$ 与 $\{a_1,a_2\}$ 相交的概率是 $1-(\frac12)^2=\frac34$，与 $\{b_1,b_2\}$ 相交的概率同样是 $\frac34$，所以 $\mu_{1/2}(\mathcal F)=\frac34\cdot\frac34=\frac9{16}$。这是例 1(c) 中 $n=2$、$m=2$ 的情形。

## [choice] 难度3
Park 与 Pham 证明的 Kahn–Kalai 猜想断言：存在绝对常数 $K>0$，使得对任意递增族 $\mathcal F$（$\ell(\mathcal F)\ge2$）都有

- (x) $p_c(\mathcal F)\le K\,q(\mathcal F)\log\ell(\mathcal F)$
- ( ) $p_c(\mathcal F)\le K\,q(\mathcal F)$
- ( ) $p_c(\mathcal F)\ge K\,q(\mathcal F)\log\ell(\mathcal F)$
- ( ) $p_c(\mathcal F)=q(\mathcal F)$

### 解析
定理是带对数因子的上界。$p_c\le Kq$ 不成立：完美匹配的 $q\asymp1/n$ 而 $p_c\asymp\log n/n$。带对数因子的下界也不成立：Hamilton 圈的平方有 $\ell=2n$，但 $p_c\asymp q\asymp n^{-1/2}$。$p_c=q$ 更不对，一般只有 $q\le p_c$。

## [multi] 难度3
关于这段历史，下列说法正确的有

- (x) 分数版本（Talagrand 的猜想）先由 Frankston、Kahn、Narayanan 与 Park 证明
- (x) 其关键技术来自 Alweiss、Lovett、Wu 与 Zhang 对向日葵引理的改进
- (x) 完整的 Kahn–Kalai 猜想由 Park 与 Pham 在 2022 年证明
- ( ) 这些工作同时证明了 Erdős–Rado 向日葵猜想

### 解析
时间线是：2019 年 Alweiss 等人改进向日葵引理的界；同年 Frankston 等人用其中的 spread 引理证明分数版 Kahn–Kalai 猜想；2022 年 Park 与 Pham 证明完整的猜想。这些工作都没有证明向日葵猜想（把界降到 $C_r^k$），它们给出的界是 $(Cr\log k)^k$ 的形状。（2026 年 11 月出现了附 Lean 形式化的向日葵猜想证明声明，尚未经过同行评议，与本题无关。）

## [tf] 难度3
Kahn–Kalai 定理说明：每个递增性质的阈值都恰好是期望阈值的 $\log\ell$ 倍的量级。

= 错

### 解析
定理给出的是夹逼 $q\le p_c\le Kq\log\ell$，对数因子只出现在上界里。$G(n,p)$ 含三角形（$\ell=3$）、含 Hamilton 圈的平方（$\ell=2n$）时，$p_c$ 与 $q$ 同阶，没有对数差距；完美匹配、Hamilton 圈则确实相差 $\log n$。

## [choice] 难度4
设 $H$ 是在 $K_5$ 的两个不同顶点上各挂一条悬挂边得到的图（$7$ 个顶点，$12$ 条边）。$G(n,p)$ 含有 $H$ 的阈值的量级是

- (x) $n^{-1/2}$
- ( ) $n^{-7/12}$
- ( ) $n^{-12/7}$
- ( ) $n^{-1}$

### 解析
阈值是 $n^{-1/m(H)}$，$m(H)$ 是最稠密子图的密度。$K_5$ 的密度是 $\frac{10}5=2$，加一条悬挂边是 $\frac{11}6$，整个 $H$ 是 $\frac{12}7$，最大值为 $2$，所以阈值是 $n^{-1/2}$。$n^{-7/12}$ 来自只算 $H$ 本身的期望个数 $n^7p^{12}$，它忽略了 $K_5$ 这个更难出现的子结构：在 $n^{-7/12}\ll p\ll n^{-1/2}$ 时 $H$ 的期望个数很大，但图中几乎必然没有 $K_5$。$n^{-12/7}$ 是把指数的分子分母写反了。

## [open] 难度3
设 $\mathcal F$ 是有限集 $X$ 上的非平凡递增族。从定义出发证明 $q(\mathcal F)\le p_c(\mathcal F)$，并说明证明中哪里用到了“$\mathcal G$ 覆盖 $\mathcal F$”。

### 解析
设 $\mathcal F$ 是 $p$-小的，即存在 $\mathcal G\subseteq2^X$ 覆盖 $\mathcal F$ 且 $\sum_{S\in\mathcal G}p^{|S|}\le\frac12$。

**第一步。** 若 $X_p\in\mathcal F$，由覆盖的定义，存在 $S\in\mathcal G$ 使 $S\subseteq X_p$。所以事件 $\{X_p\in\mathcal F\}$ 包含于事件 $\bigcup_{S\in\mathcal G}\{S\subseteq X_p\}$。这是唯一用到“覆盖”的地方。

**第二步。** 对固定的 $S$，$\Pr[S\subseteq X_p]=p^{|S|}$（$|S|$ 个元素都被独立选中）。由并集界，

$$\mu_p(\mathcal F)\le\sum_{S\in\mathcal G}\Pr[S\subseteq X_p]=\sum_{S\in\mathcal G}p^{|S|}\le\frac12=\mu_{p_c}(\mathcal F).$$

**第三步。** $\mu_p(\mathcal F)$ 关于 $p$ 严格递增，所以 $\mu_p(\mathcal F)\le\mu_{p_c}(\mathcal F)$ 推出 $p\le p_c(\mathcal F)$。

对所有使 $\mathcal F$ 为 $p$-小的 $p$ 取最大值，得 $q(\mathcal F)\le p_c(\mathcal F)$。

## [open] 难度4
设 $X$ 是完全图 $K_{2m}$ 的边集，$\mathcal H$ 是 $K_{2m}$ 的全体完美匹配，$\nu$ 是 $\mathcal H$ 上的均匀测度。证明 $\nu$ 是 $\kappa$-spread 的，其中 $\kappa=m/e$；并由 Frankston–Kahn–Narayanan–Park 定理说明 $G(2m,p)$ 含完美匹配的阈值是 $O(\log m/m)$。

### 解析
**数完美匹配。** $K_{2m}$ 的完美匹配共有 $(2m-1)!!=(2m-1)(2m-3)\cdots3\cdot1$ 个（给编号最小的顶点选配偶有 $2m-1$ 种方法，再递归）。

**包含给定边集 $S$ 的完美匹配。** 若 $S$ 不是匹配（有两条边共用顶点），没有完美匹配包含它，$\nu$ 值为 $0$。若 $S$ 是 $s$ 条边的匹配，去掉它用掉的 $2s$ 个顶点，其余 $2m-2s$ 个顶点上的完美匹配有 $(2m-2s-1)!!$ 个。所以

$$\nu\left(\{M\in\mathcal H:M\supseteq S\}\right)=\frac{(2m-2s-1)!!}{(2m-1)!!}=\prod_{i=0}^{s-1}\frac1{2m-2i-1}.$$

**估计乘积。** 因子 $2m-2i-1$ 随 $i$ 递减，所以前 $s$ 个因子的几何平均不小于全部 $m$ 个因子的几何平均：

$$\Big(\prod_{i=0}^{s-1}(2m-2i-1)\Big)^{1/s}\ge\big((2m-1)!!\big)^{1/m}.$$

而 $(2m-1)!!=\prod_{j=1}^m(2j-1)\ge\prod_{j=1}^mj=m!\ge(m/e)^m$（最后一步来自 $e^m=\sum_k\frac{m^k}{k!}\ge\frac{m^m}{m!}$）。所以前 $s$ 个因子的乘积至少是 $(m/e)^s$，即

$$\nu\left(\{M:M\supseteq S\}\right)\le\left(\frac em\right)^s=\kappa^{-|S|},\qquad\kappa=\frac me.$$

**应用定理。** $\mathcal H$ 的每条“边”（一个完美匹配）有 $\ell=m$ 个元素，$\nu$ 是 $\kappa$-spread 的。由定理，当

$$p\ge\frac{K\log\ell}{\kappa}=\frac{Ke\log m}{m}$$

时，$X_p=G(2m,p)$ 以大概率包含一个完美匹配。所以阈值是 $O(\log m/m)$，与真实阈值（量级 $\log n/n$，$n=2m$）一致。整个推导只用了一个初等的计数，这就是 spread 方法“一行推出阈值”的含义；对超图的完美匹配做同样的计数，就重新得到 Johansson–Kahn–Vu 定理。
