---
id: f-ana-kakeya
summary: 包含各方向单位线段的集合必须多大：Kakeya 猜想，及其与 Fourier 限制性猜想、解耦定理的联系。
---

# 直觉

1917 年，挂谷宗一（Kakeya）问：把一根长度为 $1$ 的针在平面上掉转 $180^\circ$，扫过的面积最小是多少？直觉上总该有个正的下界。Besicovitch 的回答令人吃惊：面积可以任意小。背后的构造更极端——平面上存在面积为**零**的集合，却包含每一个方向上的一条单位线段。这样的集合叫 Besicovitch 集（或 Kakeya 集）。

面积是零，那它还能有多“小”？衡量零测集大小的尺子是分形维数。**Kakeya 猜想**说：无论怎么巧妙地让线段重叠，$\R^n$ 中的 Besicovitch 集的维数必须是满的 $n$。也就是说，各个方向的线段可以挤到测度为零，但不可能挤进一个低维的分形里。

一个关于针的趣题为什么成了调和分析的中心问题？因为波是沿直线传播的。把一个函数的 Fourier 变换限制在球面上（等价地，研究频率落在球面上的波的叠加），得到的波可以分解成一个个“波包”，每个波包集中在一根细长的管子里，管子的方向由频率决定。不同方向的管子如果能大量重叠，波就能在很小的区域里高度聚集，各种估计就会失败。管子到底能重叠到什么程度，正是 Kakeya 问题。

# 讲解

## Besicovitch 集与 Kakeya 猜想

$\R^n$ 中的紧集 $K$ 称为 Besicovitch 集，如果对每个单位方向 $e$，$K$ 包含一条方向为 $e$ 的单位线段。

**Kakeya 集合猜想**：$\R^n$ 中的 Besicovitch 集的 Hausdorff 维数与 Minkowski 维数都等于 $n$。

离散化的说法更便于操作：取 $\delta$ 很小，考虑约 $\delta^{-(n-1)}$ 根粗细为 $\delta$、长度为 $1$ 的管子，方向两两至少相差 $\delta$。猜想大致相当于：对任意 $\varepsilon>0$，这些管子并集的体积至少是 $C_\varepsilon\delta^{\varepsilon}$——几乎不随 $\delta$ 变小。更强的定量版本叫 **Kakeya 极大函数猜想**，它控制管子重叠次数的 $L^p$ 范数。

## 历史脉络

| 时间 | 进展 |
| --- | --- |
| 1919 年前后 | Besicovitch 构造出零测度的 Besicovitch 集 |
| 1971 | Davies 证明平面 Besicovitch 集的 Hausdorff 维数为 $2$；Córdoba（1977）证明平面的极大函数估计 |
| 1971 | Fefferman 用 Besicovitch 集否定了球乘子猜想，Kakeya 现象正式进入调和分析 |
| 1991–1999 | Bourgain 把限制性猜想与 Kakeya 定量地联系起来；Wolff 用“毛刷”论证得到维数下界 $\frac{n+2}{2}$；Bourgain、Katz–Tao 引入加性组合方法 |
| 2000–2019 | 三维中下界从 $\frac52$ 改进到 $\frac52+\varepsilon$（Katz–Łaba–Tao 对 Minkowski 维数，Katz–Zahl 对 Hausdorff 维数） |
| 2008 | Dvir 用多项式方法解决有限域上的 Kakeya 猜想 |
| 2025 | **王虹（Hong Wang）与 Joshua Zahl** 公布三维 Kakeya 集合猜想的证明 |
| 2026 | OpenAI 公布一切维数的局部光滑化猜想的证明，若成立则推出一切维数的 Kakeya 猜想（未经同行评议，见后文） |

王虹–Zahl 的证明由三篇论文组成：先处理“粘性”情形（管子在每个尺度上都以自相似的方式聚成更粗的管子），再证明三维 Besicovitch 集的 Assouad 维数是 $3$（Assouad 维数不小于 Hausdorff 维数，所以这是较弱的结论），这两篇已正式发表；最后通过多尺度归纳把一般情形化归到粘性情形。第三篇就是 2025 年 2 月公布的主论文（127 页），截至 2026 年 12 月仍以预印本形式流传，但已被领域内专家广泛研读。Guth、王虹与 Zahl 随后给出了这一步的精简证明，2026 年 10 月的版本注明已被 *Mathematika* 接收；两组数学家借助 AI 工具把它和粘性情形分别写成 Lean，合起来是三维定理的完整形式化。王虹因调和分析与几何测度论方面的工作（包括三维 Kakeya 问题）获得 2026 年 Fields 奖。

## 二维为什么容易

平面上两根 $\delta\times1$ 的管子若夹角为 $\theta$，交集的面积约为 $\delta^2/\theta$。夹角越大，交得越少，而方向分离的条件保证了大多数管子对之间夹角不小。把这个观察代入一个 Cauchy–Schwarz 不等式，就得到并集面积至少约为 $1/\log(1/\delta)$（见例 2）。高维的困难在于：三根以上的管子可以以“共面”“成簇”等多种方式勾结，两两相交的信息远远不够。

## 有限域模型与多项式方法

Wolff 提出把问题搬到有限域 $\F_q$ 上：$K\subset\F_q^n$ 称为 Kakeya 集，如果它在每个方向上包含一整条直线。问题变成：$\lvert K\rvert$ 至少是 $q^n$ 的常数倍吗？

**定理（Dvir，2008）**：$\lvert K\rvert\ge\binom{q+n-1}{n}\ge\frac{q^n}{n!}$。

证明只有几行。假如 $\lvert K\rvert<\binom{q+n-1}{n}$。右边恰是 $n$ 个变量、次数不超过 $q-1$ 的单项式的个数，所以由线性代数，存在非零多项式 $P$，次数 $d\le q-1$，在 $K$ 上处处为零。任取方向 $v\ne0$，$K$ 包含某条直线 $\{a+tv\}$，于是一元多项式 $t\mapsto P(a+tv)$ 次数不超过 $d<q$ 却有 $q$ 个根，必恒为零；它的 $t^d$ 项系数是 $P$ 的最高次齐次部分 $P_d$ 在 $v$ 处的值，所以 $P_d(v)=0$ 对所有 $v$ 成立。一个次数小于 $q$ 的非零多项式不可能在整个 $\F_q^n$ 上为零，矛盾。

这个证明不能直接搬到 $\R^n$（实数上没有“次数小于点数”的限制），但它启发了 Guth 等人的多项式分割方法，后者成为欧氏空间里的重要工具（见 f-comb-polymethod）。

## Fourier 限制性猜想

对球面 $S^{n-1}$ 上的函数 $g$，定义延拓算子 $Eg(x)=\int_{S^{n-1}}g(\omega)e^{ix\cdot\omega}\,\dd\sigma(\omega)$，即频率在球面上的平面波的叠加。

**限制性猜想（Stein）**：当 $p>\frac{2n}{n-1}$ 时，$\lVert Eg\rVert_{L^p(\R^n)}\le C\lVert g\rVert_{L^\infty(S^{n-1})}$。

- $n=2$ 已在 1970 年代证明（Fefferman、Zygmund 等）。
- **Tomas–Stein 定理**：右边换成 $\lVert g\rVert_{L^2}$ 时，估计对 $p\ge\frac{2(n+1)}{n-1}$ 成立，且范围最优。色散方程的 Strichartz 估计就是它的近亲。
- $n\ge3$ 时还没有经同行评议确认的完整证明（2026 年 10 月的声明见后文）。三维中猜想的范围是 $p>3$；已知范围由 Tomas–Stein 的 $p\ge4$ 逐步推进到 $p>3.25$（Guth，多项式分割，2016）、$p>3+\frac{3}{13}$（王虹，2022），以及 $p>\frac{22}{7}$（Wang–Wu，2024 年预印本）。

逻辑关系是一条单向链：**局部光滑化猜想 $\Rightarrow$ Bochner–Riesz 猜想 $\Rightarrow$ 限制性猜想 $\Rightarrow$ Kakeya 猜想**（局部光滑化见后面的专门小节；Bochner–Riesz 猜想讨论球面附近被磨光的 Fourier 截断何时在 $L^p$ 上有界）。反过来，Kakeya 型的几何信息是证明限制性估计的必要原料，但目前不知道它是否充分。

## 解耦定理

**定理（Bourgain–Demeter，2015）**：设 $f$ 的 Fourier 变换支在抛物面 $\{(\xi,\lvert\xi\rvert^2)\}\subset\R^n$ 的 $\delta$ 邻域内。把这个邻域切成约 $\delta^{-(n-1)/2}$ 个尺寸为 $\delta^{1/2}$ 的小片 $\theta$，记 $f_\theta$ 为 $f$ 在频率 $\theta$ 上的部分。则对 $2\le p\le\frac{2(n+1)}{n-1}$ 和任意 $\varepsilon>0$，

$$\lVert f\rVert_{L^p(\R^n)}\le C_\varepsilon\,\delta^{-\varepsilon}\Big(\sum_\theta\lVert f_\theta\rVert_{L^p(\R^n)}^2\Big)^{1/2}.$$

含义：来自不同方向的波在 $L^p$ 意义下“几乎正交”，像 $p=2$ 时的勾股定理一样，只损失 $\delta^{-\varepsilon}$。证明的引擎是多线性 Kakeya 估计加多尺度归纳。应用遍及数论与方程：

- **Vinogradov 中值定理**：记 $J_{s,k}(N)$ 为方程组 $x_1^j+\dots+x_s^j=y_1^j+\dots+y_s^j$（$j=1,\dots,k$）在 $1\le x_i,y_i\le N$ 中的整数解个数。主猜想 $J_{s,k}(N)\le C_\varepsilon N^{\varepsilon}\big(N^{s}+N^{2s-k(k+1)/2}\big)$ 在 $k=3$ 由 Wooley 证明，在 $k>3$ 由 Bourgain–Demeter–Guth（2016）用矩曲线的解耦证明。
- 环面上 Schrödinger 方程的 Strichartz 估计、格点问题、ζ 函数的估计等。

## 局部光滑化猜想

链条的最上端来自波动方程。分散在一个球面附近的波，过一段时间可以聚焦到球心，所以在固定时刻 $t$ 用 $L^p$ 范数（$p>2$）控制波动方程的解，必须付出导数：半波算子 $e^{it\sqrt{-\Delta}}$ 要损失 $(n-1)\big(\frac12-\frac1p\big)$ 阶导数，这个数是最优的。Sogge（1991）注意到，聚焦只发生在少数时刻，若再对时间取平均，损失应当更小。

**局部光滑化猜想（Sogge）**：设 $n\ge2$，$p\ge\frac{2n}{n-1}$，则对任意 $\varepsilon>0$，

$$\Big(\int_1^2\lVert e^{it\sqrt{-\Delta}}f\rVert_{L^p(\R^n)}^p\,\dd t\Big)^{1/p}\le C_\varepsilon\lVert f\rVert_{L^p_s(\R^n)},\qquad s=(n-1)\Big(\frac12-\frac1p\Big)-\frac1p+\varepsilon,$$

其中 $L^p_s$ 是有 $s$ 阶导数属于 $L^p$ 的 Sobolev 空间。也就是说，对时间平均几乎能赚回 $\frac1p$ 阶导数。在临界指数 $p=\frac{2n}{n-1}$ 处，$(n-1)\big(\frac12-\frac1p\big)=\frac{n-1}{2n}=\frac1p$，损失恰好全部赚回，只剩 $\varepsilon$。

Bourgain–Demeter 的解耦定理给出 $p\ge\frac{2(n+1)}{n-1}$ 的情形；二维空间（$2+1$ 维时空）的猜想由 Guth–王虹–张瑞祥（2020）用锥面的平方函数估计完全证明。

## 现状（截至 2026 年 12 月）

**经同行评议的结果**：平面上的 Kakeya、限制性、Bochner–Riesz 与局部光滑化猜想；三维 Kakeya 的粘性情形；高维各猜想的部分指数范围。三维 Kakeya 集合猜想的精简证明已被期刊接收。

**2026 年 10 月 OpenAI 的声明**，分两批，都由 AI 系统生成，都没有经过同行评议：

- 10 月 6 日公开的大批手稿中，有三维 Kakeya 极大函数猜想、四维 Kakeya 集合猜想、三维限制性猜想（$p>3$）、三维 Bochner–Riesz 猜想和三维临界指数处的局部光滑化，当时没有附形式化。
- 10 月 26 日公布的论文声称对**每个** $n\ge2$ 证明了 Sogge 的局部光滑化猜想。沿着上面的蕴含链，这就给出一切维数的 Bochner–Riesz 猜想、限制性猜想、Kakeya 极大函数猜想（允许 $\delta^{-\varepsilon}$ 的损失）和 Kakeya 集合猜想。证明的核心是临界指数处一个只损失对数因子的估计，用到了四元数 Monge–Ampère 方程，与此前以波包和管子的几何为主的路线很不一样。局部光滑化、Bochner–Riesz、球面延拓、Kakeya 极大函数、Kakeya 集合的维数、平方函数估计这六条结论附有 Lean 形式化。

核对情况：已有第三方独立重新编译 Lean 代码，用另一个检查程序复核通过，确认只用到 Lean 的标准公理；11 月有研究者写出面向调和分析学者的解读（预印本）。这说明形式化的陈述确实被推导出来了；形式定义与通行的定义是否一致、证明的思想能否被同行读懂和确认，仍要靠人来审读。所以稳妥的说法是：$n\ge4$ 的 Kakeya 集合猜想、$n\ge3$ 的 Kakeya 极大函数猜想、限制性猜想、Bochner–Riesz 猜想和局部光滑化猜想，都有了已公布并附带形式化的证明，但还没有经同行评议确认。

不论这些声明结局如何，不允许 $\varepsilon$ 损失的端点估计、一般曲面与流形上的对应问题都不在它们的范围之内。

## 与其他方向的联系

加性组合（g-comb-additive）提供了“和集—差集”型的算术 Kakeya 估计；多项式方法（f-comb-polymethod）源自有限域模型；Strichartz 估计把限制性理论与色散方程（f-ana-dispersive）连在一起；解耦定理则直通解析数论。

# 例题

## 例 1：有限域平面上的 Kakeya 集

设 $K\subset\F_q^2$ 在每个方向上都包含一条直线。用初等的计数证明 $\lvert K\rvert\ge\frac{q(q+1)}{2}$，并与 Dvir 定理比较。

### 解

$\F_q^2$ 中的直线有 $q+1$ 个方向（斜率取 $\F_q$ 中的 $q$ 个值，再加上竖直方向）。在每个方向上取一条含于 $K$ 的直线，记为 $\ell_1,\dots,\ell_{q+1}$，每条有 $q$ 个点。

方向不同的两条直线恰好交于一点。把直线一条一条加进来：$\ell_1$ 贡献 $q$ 个点；$\ell_2$ 与 $\ell_1$ 至多有 $1$ 个公共点，至少贡献 $q-1$ 个新点；一般地，$\ell_i$ 与前面 $i-1$ 条直线各至多交于一点，至少贡献 $q-(i-1)$ 个新点。所以

$$\lvert K\rvert\ge q+(q-1)+\dots+1+0=\frac{q(q+1)}{2}.$$

Dvir 的界在 $n=2$ 时是 $\binom{q+1}{2}=\frac{q(q+1)}{2}$，与此相同，都约为 $q^2/2$：集合必须占到整个平面的常数比例。在高维，只利用“两条直线至多交于一点”的计数远远达不到 $q^n$；即使是经过精心改进的初等几何论证（如 Wolff 的“毛刷”），也只给出约 $q^{(n+2)/2}$。多项式方法的威力正在于一次性利用了所有直线的代数结构。

## 例 2：平面管子的重叠与 $L^2$ 论证

设 $\delta=1/N$，$T_1,\dots,T_N$ 是平面上 $N$ 个 $\delta\times1$ 的长方形，$T_j$ 的方向角为 $j\delta$。证明它们并集的面积至少是 $c/\log N$ 的量级。

### 解

**两两相交。** 夹角为 $\theta$ 的两根管子的交集含于一个边长约为 $\delta$ 与 $\delta/\theta$ 的平行四边形，面积至多约为 $\delta^2/\theta$。$T_i$ 与 $T_j$ 的夹角是 $\lvert i-j\rvert\delta$，所以 $\lvert T_i\cap T_j\rvert\lesssim\frac{\delta}{\lvert i-j\rvert}$（$i\ne j$）。

**求和。** 令 $F=\sum_j\mathbf 1_{T_j}$ 为重叠次数。则

$$\int F^2=\sum_{i,j}\lvert T_i\cap T_j\rvert\lesssim\sum_i\lvert T_i\rvert+\sum_{i\ne j}\frac{\delta}{\lvert i-j\rvert}\lesssim1+N\cdot\delta\cdot2\log N\lesssim\log N.$$

**Cauchy–Schwarz。** $\int F=\sum_j\lvert T_j\rvert=N\delta=1$，而 $F$ 支在并集 $U=\bigcup T_j$ 上，所以

$$1=\Big(\int_UF\Big)^2\le\lvert U\rvert\int F^2\lesssim\lvert U\rvert\log N,\qquad\text{即}\quad\lvert U\rvert\gtrsim\frac{1}{\log N}.$$

并集面积只损失一个对数因子，换算成维数就是 $2$。这基本上是 Córdoba 的论证；对数损失是真实的——Besicovitch 的构造说明面积确实可以趋于零。

# 易错点

- 把 Kakeya 猜想说成“Besicovitch 集有正测度”。恰恰相反，零测度的例子早就存在；猜想说的是**维数**为 $n$。
- 把 Dvir 的有限域定理当成实数情形的证明。有限域上没有“多尺度”，也没有小角度相交的问题；多项式方法给了重要启发，但 $\R^n$ 的问题要难得多。
- 把蕴含关系的方向记反。限制性猜想推出 Kakeya 猜想，而不是反过来；Kakeya 是必要条件。
- 把 Tomas–Stein 定理与限制性猜想混为一谈。前者是右边取 $L^2$ 范数时的完整定理，后者要求更大的 $p$ 的范围，在三维及更高维还没有经同行评议确认的证明。
- 认为解耦不等式对所有 $p$ 都成立。临界指数 $\frac{2(n+1)}{n-1}$ 是最优的，超过它必须付出 $\delta$ 的负幂次损失。

# 题库

## [choice] 难度2
Kakeya 集合猜想断言：$\R^n$ 中包含每个方向上一条单位线段的紧集

- ( ) 一定有正的 Lebesgue 测度
- (x) Hausdorff 维数一定等于 $n$
- ( ) Hausdorff 维数至少是 $n-1$，且这个界可以取到
- ( ) 一定包含一个小球

### 解析
Besicovitch 早已构造出零测度的例子，所以“正测度”“包含小球”都是错的。猜想的内容是：尽管测度可以为零，维数必须是满的 $n$。

## [tf] 难度2
平面上存在 Lebesgue 测度为零的集合，它包含每一个方向上的一条单位线段。

= 对

### 解析
这正是 Besicovitch 的经典构造，也是“转针问题”答案为“面积可以任意小”的原因。Kakeya 猜想讨论的是这类零测集的维数。

## [fill] 难度2
按例 1 的计数论证，$\F_5^2$ 中的 Kakeya 集（每个方向含一条直线）至少有 ____ 个点。

= 15

### 解析
下界是 $\frac{q(q+1)}{2}$，取 $q=5$ 得 $\frac{5\times6}{2}=15$。$\F_5^2$ 一共 $25$ 个点，Kakeya 集至少占去六成。

## [choice] 难度3
关于 Kakeya 集合猜想在各维数的状况（截至 2026 年），下列哪项准确？

- ( ) Dvir 在 2008 年证明了 $\R^n$ 中所有维数的情形
- ( ) $n=3$ 的情形由 Wolff 在 1995 年证明
- (x) $n=2$ 早已证明；$n=3$ 的证明由王虹与 Zahl 于 2025 年公布；$n\ge4$ 没有经同行评议确认的证明
- ( ) $n=2$ 的情形至今未解决

### 解析
Dvir 的定理是关于有限域 $\F_q^n$ 的。Wolff 1995 年得到的是下界 $\frac{n+2}{2}$，在三维为 $\frac52$，不是 $3$。平面情形由 Davies 在 1971 年解决。对 $n\ge4$，2026 年 10 月公布过附带 Lean 形式化的证明，但截至 2026 年底还没有经过同行评议。

## [choice] 难度3
Dvir 的证明中，假设 Kakeya 集 $K\subset\F_q^n$ 太小，就能找到次数 $d<q$ 的非零多项式 $P$ 在 $K$ 上为零。接下来导出矛盾的关键一步是

- ( ) $P$ 的根的个数超过 $q^n$
- (x) $P$ 的最高次齐次部分在每个方向向量处都为零
- ( ) $P$ 必须是线性多项式
- ( ) $K$ 中任意两条直线至多交于一点

### 解析
沿 $K$ 中方向为 $v$ 的直线，$P(a+tv)$ 是次数不超过 $d<q$ 却有 $q$ 个根的一元多项式，故恒为零，其 $t^d$ 系数 $P_d(v)=0$。于是 $P_d$ 在整个 $\F_q^n$ 上为零，而它次数小于 $q$ 且非零，矛盾。“两线交于一点”是例 1 的初等论证用的，在高维给不出最优界。

## [fill] 难度3
$J_{2,2}(N)$ 表示方程组 $x_1+x_2=y_1+y_2$，$x_1^2+x_2^2=y_1^2+y_2^2$ 在 $1\le x_i,y_i\le N$ 中的整数解个数。$J_{2,2}(4)=$ ____

= 28

### 解析
两个方程合起来推出 $x_1x_2=y_1y_2$，所以 $\{y_1,y_2\}$ 与 $\{x_1,x_2\}$ 是同一个多重集。$(x_1,x_2)$ 有 $N^2$ 种取法；$x_1\ne x_2$ 时 $(y_1,y_2)$ 有 $2$ 种，$x_1=x_2$ 时只有 $1$ 种。总数为 $2N^2-N$，$N=4$ 时是 $32-4=28$。只有这些“平凡解”，正是 Vinogradov 主猜想在小 $s$ 时预言的 $N^s$ 量级。

## [multi] 难度4
下列说法中准确的有

- (x) 限制性猜想若成立，可以推出 Kakeya 集合猜想
- (x) Bourgain–Demeter–Guth 用解耦定理证明了次数 $k>3$ 时的 Vinogradov 中值定理主猜想
- (x) Tomas–Stein 定理是一个已证明的定理，它给出右端为 $L^2$ 范数时的最优延拓估计
- ( ) 已经知道 Kakeya 猜想可以直接推出限制性猜想
- ( ) 抛物面的 $\ell^2$ 解耦不等式对所有 $2\le p\le\infty$ 都只损失 $\delta^{-\varepsilon}$

### 解析
限制性猜想推出 Kakeya 猜想、Bourgain–Demeter–Guth 的定理和 Tomas–Stein 定理都已有完整证明。Kakeya 是限制性猜想的必要条件，反向蕴含并不为人所知。解耦不等式只在 $2\le p\le\frac{2(n+1)}{n-1}$ 时仅损失 $\delta^{-\varepsilon}$，超过临界指数后损失是 $\delta$ 的负幂。

## [open] 难度4
用自己的话解释：为什么“管子怎样重叠”这样一个几何问题会控制 Fourier 变换的限制性估计？

### 解析
参考回答：延拓算子 $Eg$ 是频率在球面上的平面波的叠加。把球面切成很多小帽，每个小帽上的频率几乎相同，对应的那部分波在物理空间里沿小帽的法方向传播，在大球内表现为若干“波包”：每个波包的振幅集中在一根沿该方向的细长管子里，管子外迅速衰减。于是 $Eg$ 大致是许多管子上的振荡函数之和，不同小帽对应不同方向的管子。$\lVert Eg\rVert_{L^p}$ 的大小取决于两件事：重叠处波包的相位是否相消（振荡），以及管子在空间中能重叠多少（几何）。如果大量不同方向的管子能挤进一个很小的集合（即存在“很小”的 Kakeya 型构型），取相位使它们在那里相长干涉，$Eg$ 就在小集合上很大，$L^p$ 估计失败。所以限制性估计成立的前提是管子不能过度重叠，这就是 Kakeya 猜想；Fefferman 否定球乘子猜想用的正是 Besicovitch 集。反过来，要证明限制性估计，既要有 Kakeya 型的几何信息，又要利用振荡相消，后者是它比 Kakeya 更难的原因。
