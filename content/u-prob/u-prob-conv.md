---
id: u-prob-conv
summary: 区分依概率收敛、几乎必然收敛与依分布收敛及其强弱关系，理解弱大数定律、强大数定律的条件和含义。
---

# 直觉

“掷硬币次数越多，正面的频率越接近 $\frac12$”——这句话里的“接近”到底是什么意思？它不可能是数列极限的意思：掷 $n$ 次全是正面的概率 $2^{-n}$ 虽小却不是零，所以没有任何一个 $N$ 能保证“$n>N$ 时频率与 $\frac12$ 的差一定小于 $0.01$”。随机变量的收敛必须把概率考虑进去。

至少有三种合理的说法。第一种：$n$ 很大时，频率偏离 $\frac12$ 超过 $0.01$ 的**概率**很小——这是依概率收敛。第二种：把试验无限地做下去，得到一个具体的无穷频率数列，这个数列收敛到 $\frac12$ 这件事的概率是 $1$——这是几乎必然收敛。第三种最弱：只要求**分布**越来越像某个分布——这是依分布收敛。它们不等价，三者分别对应弱大数定律、强大数定律和下一节的中心极限定理。

大数定律是“概率等于长期频率”“用样本均值估计总体均值”以及 Monte Carlo 方法的理论依据。但它也有条件：可以证明，Cauchy 分布（密度为 $\frac{1}{\pi(1+x^2)}$，期望不存在）的样本均值与单个观测同分布，无论取多少个观测，波动都不减小。

# 讲解

## 三种收敛的定义

设 $X,X_1,X_2,\dots$ 是随机变量。

- **几乎必然收敛**（记作 $X_n\xrightarrow{a.s.}X$）：$P\left(\lim_{n\to\infty}X_n=X\right)=1$。也叫以概率 $1$ 收敛。
- **依概率收敛**（$X_n\xrightarrow{P}X$）：对任意 $\varepsilon>0$，$\lim_{n\to\infty}P(|X_n-X|\ge\varepsilon)=0$。
- **依分布收敛**（$X_n\xrightarrow{d}X$）：在 $X$ 的分布函数 $F$ 的每个连续点 $x$ 处，$F_n(x)\to F(x)$。

依分布收敛只涉及分布函数，说的是“分布像”，不是“取值近”。只要求在连续点收敛是必要的：取 $X_n\equiv\frac1n$，$X\equiv0$，当然应该算收敛，但 $F_n(0)=0$ 而 $F(0)=1$，在间断点 $0$ 处不收敛。

另外常用的还有**均方收敛**：$E|X_n-X|^2\to0$。由 Markov 不等式，$P(|X_n-X|\ge\varepsilon)\le\frac{E|X_n-X|^2}{\varepsilon^2}$，所以均方收敛蕴含依概率收敛。

## 强弱关系

$$X_n\xrightarrow{a.s.}X\ \Longrightarrow\ X_n\xrightarrow{P}X\ \Longrightarrow\ X_n\xrightarrow{d}X,\qquad\text{均方收敛}\ \Longrightarrow\ X_n\xrightarrow{P}X.$$

反方向一般都不成立，只有一个例外：若 $X_n$ 依分布收敛于**常数** $c$，则 $X_n\xrightarrow{P}c$。

几乎必然收敛为什么更强？可以证明，$X_n\xrightarrow{a.s.}X$ 等价于：对任意 $\varepsilon>0$，

$$\lim_{n\to\infty}P\left(\bigcup_{k\ge n}\{|X_k-X|\ge\varepsilon\}\right)=0.$$

依概率收敛只要求第 $n$ 项单独偏离的概率小；几乎必然收敛要求“从第 $n$ 项起**再也不**偏离”的概率接近 $1$。前者是对每个时刻的陈述，后者是对整条样本轨道的陈述。

| 反例 | 说明什么 |
| --- | --- |
| “滑动区间”序列（例 1） | 依概率收敛，但不几乎必然收敛 |
| $\Omega=(0,1)$ 上均匀取 $\omega$，$X_n=n\mathbf 1_{(0,1/n)}(\omega)$ | 几乎必然收敛于 $0$，但 $EX_n=1\not\to0$，不均方收敛 |
| $X\sim N(0,1)$，$X_n=-X$ | $X_n$ 与 $X$ 同分布，故依分布收敛于 $X$；但 $\lvert X_n-X\rvert=2\lvert X\rvert$，不依概率收敛 |

第二个例子还说明：**依概率（甚至几乎必然）收敛不保证期望收敛**。

## Borel–Cantelli 引理

记 $\{A_n\text{ 无穷多次发生}\}=\bigcap_{n\ge1}\bigcup_{k\ge n}A_k$。

- **第一引理**：若 $\sum_nP(A_n)<\infty$，则 $P(A_n\text{ 无穷多次发生})=0$。
- **第二引理**：若 $A_1,A_2,\dots$ 相互独立且 $\sum_nP(A_n)=\infty$，则 $P(A_n\text{ 无穷多次发生})=1$。

第一引理给出几乎必然收敛的实用判别法：若对每个 $\varepsilon>0$ 都有 $\sum_nP(|X_n-X|\ge\varepsilon)<\infty$，则 $X_n\xrightarrow{a.s.}X$。也就是说，偏离的概率不仅要趋于零，还要趋于零得足够快。

## 收敛的运算

若 $X_n\xrightarrow{P}a$，$Y_n\xrightarrow{P}b$（$a,b$ 为常数），$g$ 在 $(a,b)$ 处连续，则 $g(X_n,Y_n)\xrightarrow{P}g(a,b)$。因此依概率收敛可以像数列极限一样做四则运算。依分布收敛则不行：$X_n\xrightarrow{d}X$、$Y_n\xrightarrow{d}Y$ 一般推不出 $X_n+Y_n\xrightarrow{d}X+Y$。

## 大数定律

设 $X_1,X_2,\dots$ 是随机变量列，$\bar X_n=\frac1n\sum_{i=1}^nX_i$。

**Chebyshev 弱大数定律**　若 $X_i$ 两两不相关，方差一致有界（$\operatorname{Var}X_i\le C$），则

$$\bar X_n-\frac1n\sum_{i=1}^nEX_i\xrightarrow{P}0.$$

证明只有一行：由不相关性 $\operatorname{Var}\bar X_n=\frac1{n^2}\sum\operatorname{Var}X_i\le\frac Cn$，再由 Chebyshev 不等式 $P\left(|\bar X_n-E\bar X_n|\ge\varepsilon\right)\le\frac{C}{n\varepsilon^2}\to0$。特例是 **Bernoulli 大数定律**：$n$ 次独立重复试验中事件发生的频率依概率收敛于它的概率 $p$。

**Khinchin 弱大数定律**　若 $X_i$ 独立同分布，期望 $\mu=EX_1$ 存在（不要求方差有限），则 $\bar X_n\xrightarrow{P}\mu$。

**Kolmogorov 强大数定律**　若 $X_i$ 独立同分布，则 $\bar X_n$ 几乎必然收敛于某个常数 $\mu$ 的充分必要条件是 $E|X_1|<\infty$ 且 $EX_1=\mu$。

弱大数定律说：对每个固定的大 $n$，样本均值偏离 $\mu$ 的概率很小。强大数定律说：对几乎每一次（无限长的）试验序列，样本均值作为普通数列收敛到 $\mu$。后者才真正对应“一直做下去，频率稳定在概率附近”的经验事实。

大数定律的一个直接应用是 Monte Carlo 方法：要计算 $I=\int_0^1g(x)\,\dd x=E\,g(U)$（$U\sim U(0,1)$），只需生成独立的均匀随机数 $U_1,\dots,U_n$，用 $\frac1n\sum g(U_i)$ 近似 $I$。

# 例题

## 例 1：依概率收敛但处处不收敛

在 $\Omega=[0,1)$ 上均匀取一点 $\omega$。把正整数写成 $n=2^k+j$（$k\ge0$，$0\le j<2^k$），定义

$$X_n(\omega)=\begin{cases}1,&\omega\in\left[\dfrac{j}{2^k},\dfrac{j+1}{2^k}\right),\\0,&\text{其他}.\end{cases}$$

即 $X_1$ 是 $[0,1)$ 的指示变量，$X_2,X_3$ 是左右两半的指示变量，$X_4,\dots,X_7$ 是四等分各段的指示变量，依此类推。讨论 $X_n$ 的收敛性。

### 解

**依概率收敛于 $0$。** 对 $0<\varepsilon\le1$，$P(|X_n|\ge\varepsilon)=P(X_n=1)=2^{-k}$，其中 $k=\lfloor\log_2n\rfloor\to\infty$，所以概率趋于 $0$。

**处处不收敛。** 固定任意 $\omega\in[0,1)$。对每个 $k$，$2^k$ 个小区间恰有一个包含 $\omega$，所以在 $n=2^k,\dots,2^{k+1}-1$ 这一“轮”中，$X_n(\omega)$ 恰有一次取 $1$，其余取 $0$（$k\ge1$ 时）。于是数列 $X_n(\omega)$ 中有无穷多个 $1$，也有无穷多个 $0$，不收敛。这对每个 $\omega$ 都成立，所以 $P(\lim X_n\text{ 存在})=0$。

**有几乎必然收敛的子列。** 取 $n_k=2^k$，$X_{n_k}$ 是 $\left[0,2^{-k}\right)$ 的指示变量，对任意 $\omega>0$，当 $2^{-k}\le\omega$ 后恒为 $0$，所以 $X_{n_k}\xrightarrow{a.s.}0$。这是一般规律：依概率收敛的序列总有几乎必然收敛的子列。

直观上，取 $1$ 的小区间越来越窄（依概率收敛），却一遍又一遍地扫过整个 $[0,1)$（每个点都被无穷多次扫到）。

## 例 2：用 Chebyshev 不等式确定试验次数

用频率估计事件的未知概率 $p$。要保证频率与 $p$ 的误差小于 $0.05$ 的概率不低于 $0.95$，由 Chebyshev 不等式，至少需要做多少次独立试验？

### 解

设 $n$ 次试验中事件发生 $S_n$ 次，频率 $f_n=\frac{S_n}{n}$，$Ef_n=p$，$\operatorname{Var}f_n=\frac{p(1-p)}{n}$。由 Chebyshev 不等式，

$$P(|f_n-p|\ge0.05)\le\frac{p(1-p)}{n\cdot0.05^2}\le\frac{1}{4n\cdot0.0025}=\frac{100}{n},$$

其中用了 $p(1-p)\le\frac14$（$p$ 未知，取最坏情形）。要使右边不超过 $0.05$，需 $n\ge2000$。

这个界与分布无关，所以很保守。下一节用中心极限定理重新计算，只需要 $385$ 次左右。

## 例 3：样本最大值的三种收敛

设 $U_1,U_2,\dots$ 独立，都服从 $U(0,1)$，$M_n=\max(U_1,\dots,U_n)$。证明：(1) $M_n\xrightarrow{P}1$；(2) $M_n\xrightarrow{a.s.}1$；(3) $n(1-M_n)$ 依分布收敛于 $Exp(1)$。

### 解

**(1)** 对 $0<\varepsilon<1$，$P(|M_n-1|\ge\varepsilon)=P(M_n\le1-\varepsilon)=(1-\varepsilon)^n\to0$。

**(2)** $\sum_n(1-\varepsilon)^n<\infty$，由 Borel–Cantelli 第一引理，以概率 $1$ 只有有限个 $n$ 使 $|M_n-1|\ge\varepsilon$。对 $\varepsilon=\frac1m$（$m=2,3,\dots$）取可列个概率为 $1$ 的事件的交，得 $M_n\xrightarrow{a.s.}1$。

**(3)** 对 $x>0$，当 $n>x$ 时，

$$P\left(n(1-M_n)>x\right)=P\left(M_n<1-\frac xn\right)=\left(1-\frac xn\right)^n\to e^{-x}.$$

所以 $n(1-M_n)$ 的分布函数收敛于 $1-e^{-x}$（$x>0$），即 $Exp(1)$ 的分布函数。$M_n$ 本身收敛到常数 $1$，但把差距 $1-M_n$ 放大 $n$ 倍后，得到一个非退化的极限分布：差距的量级是 $\frac1n$。

# 易错点

- 把依概率收敛理解成“对每个 $\omega$，数列 $X_n(\omega)$ 收敛”。那是几乎必然收敛；依概率收敛只控制每个时刻偏离的概率（例 1）。
- 认为 $X_n\xrightarrow{P}X$ 就有 $EX_n\to EX$。小概率事件上的极大取值可以让期望不收敛。
- 依分布收敛时要求分布函数处处收敛，或者以为依分布收敛说明 $X_n$ 的取值接近 $X$。它只说分布接近；$X_n=-X$ 的例子中两者相差 $2|X|$。
- 认为大数定律无条件成立。独立同分布时需要期望存在；Cauchy 分布的样本均值不收敛。
- 把大数定律理解成“前面正面出多了，后面反面会多出来补偿”（赌徒谬误）。频率收敛靠的是分母 $n$ 的稀释，正面次数与 $\frac n2$ 之差的典型大小是 $\sqrt n$ 的量级，反而越来越大。

# 题库

## [choice] 难度1
关于三种收敛的强弱关系，下列正确的是

- (x) 几乎必然收敛 $\Rightarrow$ 依概率收敛 $\Rightarrow$ 依分布收敛
- ( ) 依分布收敛 $\Rightarrow$ 依概率收敛 $\Rightarrow$ 几乎必然收敛
- ( ) 依概率收敛 $\Rightarrow$ 几乎必然收敛 $\Rightarrow$ 依分布收敛
- ( ) 几乎必然收敛 $\Rightarrow$ 依分布收敛 $\Rightarrow$ 依概率收敛

### 解析
几乎必然收敛最强，依分布收敛最弱。“滑动区间”序列依概率收敛但不几乎必然收敛；$X\sim N(0,1)$、$X_n=-X$ 依分布收敛但不依概率收敛。所以其余三种排列中都含有不成立的箭头。

## [tf] 难度2
若 $X_n$ 依概率收敛于 $X$，则 $EX_n\to EX$。

= 错

### 解析
反例：在 $(0,1)$ 上均匀取 $\omega$，令 $X_n=n$（当 $\omega<\frac1n$）、$X_n=0$（其他）。$P(X_n\ne0)=\frac1n\to0$，所以 $X_n\xrightarrow{P}0$；但 $EX_n=n\cdot\frac1n=1$，不趋于 $0$。概率很小的事件上取值很大，足以影响期望。

## [tf] 难度2
若 $X_n$ 依分布收敛于常数 $c$，则 $X_n$ 依概率收敛于 $c$。

= 对

### 解析
常数 $c$ 的分布函数只在 $c$ 处间断，$c\pm\varepsilon$ 都是连续点。于是 $P(|X_n-c|>\varepsilon)\le F_n(c-\varepsilon)+1-F_n(c+\varepsilon)\to0+1-1=0$。这是“依分布收敛推不出依概率收敛”的唯一常见例外。

## [fill] 难度2
设 $X_1,\dots,X_n$ 独立同分布，方差为 $4$，期望为 $\mu$。用 Chebyshev 不等式保证 $P\left(|\bar X_n-\mu|\ge0.5\right)\le0.04$，$n$ 至少应取 ____

= 400

### 解析
$\operatorname{Var}\bar X_n=\frac4n$。由 Chebyshev 不等式，$P(|\bar X_n-\mu|\ge0.5)\le\frac{4/n}{0.25}=\frac{16}{n}$。令 $\frac{16}{n}\le0.04$ 得 $n\ge400$。

## [multi] 难度3
下列情形中，样本均值 $\bar X_n=\frac1n\sum_{i=1}^nX_i$ 一定依概率收敛于某个常数的有

- (x) $X_i$ 独立同分布，期望存在，但方差为无穷
- (x) $X_i$ 两两不相关，期望相同，方差一致有界
- ( ) $X_i$ 独立同分布，服从 Cauchy 分布
- (x) $X_i$ 独立同分布，服从 $U(0,1)$

### 解析
独立同分布、期望存在而方差无穷的情形由 Khinchin 大数定律保证（只需期望存在）；两两不相关、期望相同、方差一致有界的情形是 Chebyshev 大数定律；$U(0,1)$ 的情形两个定律都适用，极限是 $\frac12$。Cauchy 分布没有期望，$\bar X_n$ 与 $X_1$ 同分布，不收敛于任何常数。

## [choice] 难度3
设 $X_1,X_2,\dots$ 独立同分布，都服从 $U(0,1)$。则几何平均 $\left(X_1X_2\cdots X_n\right)^{1/n}$ 几乎必然收敛于

- ( ) $0$
- ( ) $\dfrac12$
- (x) $e^{-1}$
- ( ) $1$

### 解析
取对数：$\ln\left(X_1\cdots X_n\right)^{1/n}=\frac1n\sum\ln X_i$。$\ln X_i$ 独立同分布，$E\ln X_1=\int_0^1\ln x\,\dd x=-1$。由强大数定律，$\frac1n\sum\ln X_i\xrightarrow{a.s.}-1$，再由指数函数的连续性，几何平均几乎必然收敛于 $e^{-1}\approx0.368$。它小于算术平均的极限 $\frac12$，这正是 Jensen 不等式 $E\ln X\le\ln EX$。

## [choice] 难度4
设 $X_1,X_2,\dots$ 相互独立，$P(X_n=1)=\frac1n$，$P(X_n=0)=1-\frac1n$。下列说法正确的是

- (x) $X_n$ 依概率收敛于 $0$，但不几乎必然收敛于 $0$
- ( ) $X_n$ 几乎必然收敛于 $0$
- ( ) $X_n$ 不依概率收敛于 $0$
- ( ) $X_n$ 依分布收敛于参数为 $\frac12$ 的两点分布

### 解析
对 $0<\varepsilon\le1$，$P(|X_n|\ge\varepsilon)=\frac1n\to0$，所以依概率收敛于 $0$（从而也依分布收敛于 $0$）。另一方面，事件 $\{X_n=1\}$ 相互独立且 $\sum\frac1n=\infty$，由 Borel–Cantelli 第二引理，以概率 $1$ 有无穷多个 $n$ 使 $X_n=1$，所以数列 $X_n(\omega)$ 几乎必然不收敛于 $0$。若改成 $P(X_n=1)=\frac1{n^2}$，则 $\sum\frac1{n^2}<\infty$，由第一引理就几乎必然收敛了。

## [open] 难度4
设随机变量列 $X_n$ 依分布收敛于常数 $c$。证明 $X_n$ 依概率收敛于 $c$。

### 解析
常数 $c$ 的分布函数为 $F(x)=0$（$x<c$），$F(x)=1$（$x\ge c$），它只在 $x=c$ 处间断。设 $F_n$ 是 $X_n$ 的分布函数。

任取 $\varepsilon>0$。$c-\varepsilon$ 与 $c+\frac\varepsilon2$ 都是 $F$ 的连续点，由依分布收敛，

$$F_n(c-\varepsilon)\to F(c-\varepsilon)=0,\qquad F_n\left(c+\tfrac\varepsilon2\right)\to F\left(c+\tfrac\varepsilon2\right)=1.$$

于是

$$P(|X_n-c|\ge\varepsilon)=P(X_n\le c-\varepsilon)+P(X_n\ge c+\varepsilon)\le F_n(c-\varepsilon)+1-F_n\left(c+\tfrac\varepsilon2\right)\to0+1-1=0.$$

其中 $P(X_n\ge c+\varepsilon)\le P\left(X_n>c+\frac\varepsilon2\right)=1-F_n\left(c+\frac\varepsilon2\right)$。所以 $X_n\xrightarrow{P}c$。

证明的关键在于极限是常数：它的分布函数在 $c$ 两侧分别是 $0$ 和 $1$，逼着 $X_n$ 的概率集中到 $c$ 附近。极限是非退化随机变量时没有这种效果。

## [open] 难度5
设 $X_1,X_2,\dots$ 独立同分布，$EX_1=0$，$EX_1^4=K<\infty$。记 $S_n=X_1+\dots+X_n$。

(1) 证明 $ES_n^4\le3Kn^2$；

(2) 证明 $\dfrac{S_n}{n}\xrightarrow{a.s.}0$（四阶矩有限条件下的强大数定律）。

### 解析
**(1)** 展开 $S_n^4=\sum_{i,j,k,l}X_iX_jX_kX_l$ 并取期望。若某个下标只出现一次，比如 $i$ 与 $j,k,l$ 都不同，则由独立性 $E(X_iX_jX_kX_l)=EX_i\cdot E(X_jX_kX_l)=0$。剩下非零的项只有两类：

- 四个下标全相同：共 $n$ 项，每项为 $EX_1^4=K$；
- 下标两两配对（如 $i=j\ne k=l$）：四个位置分成两对有 $3$ 种分法，每种有 $n(n-1)$ 项，每项为 $(EX_1^2)^2$。

由 Cauchy–Schwarz 不等式，$(EX_1^2)^2\le EX_1^4=K$。所以

$$ES_n^4=nK+3n(n-1)(EX_1^2)^2\le nK+3n(n-1)K\le3Kn^2.$$

**(2)** 任取 $\varepsilon>0$。对非负随机变量 $S_n^4$ 用 Markov 不等式：

$$P\left(\left|\frac{S_n}{n}\right|\ge\varepsilon\right)=P\left(S_n^4\ge n^4\varepsilon^4\right)\le\frac{ES_n^4}{n^4\varepsilon^4}\le\frac{3K}{\varepsilon^4n^2}.$$

右边关于 $n$ 求和收敛。由 Borel–Cantelli 第一引理，事件 $A_\varepsilon=\left\{\left|\frac{S_n}{n}\right|\ge\varepsilon\text{ 对无穷多个 }n\text{ 成立}\right\}$ 的概率为 $0$。

取 $\varepsilon=\frac1m$（$m=1,2,\dots$），由次可加性 $P\left(\bigcup_mA_{1/m}\right)=0$。在这个并集之外，对每个 $m$ 都只有有限个 $n$ 使 $\left|\frac{S_n}{n}\right|\ge\frac1m$，即 $\frac{S_n}{n}\to0$。所以 $\frac{S_n}{n}\xrightarrow{a.s.}0$。

注：只用二阶矩和 Chebyshev 不等式得到的界是 $\frac{C}{n}$，求和发散，只能证明弱大数定律；用四阶矩把界改进到 $\frac{C}{n^2}$，才能用 Borel–Cantelli 引理。Kolmogorov 的定理只需要一阶矩，证明要精细得多。
