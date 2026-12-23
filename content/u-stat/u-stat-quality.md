---
id: u-stat-quality
summary: 评价估计量的标准：无偏性、均方误差、相合性；Fisher 信息与 Cramér–Rao 下界；充分统计量与因子分解定理。
---

# 直觉

同一个参数可以有许多估计量。对总体 $U(0,\theta)$，上一节就得到了 $2\bar X$ 和 $X_{(n)}$ 两个，还可以再造出 $\frac{n+1}{n}X_{(n)}$、$X_{(1)}+X_{(n)}$ 等等。哪个好？

“这一次估得准不准”没法回答，因为 $\theta$ 未知，而且同一个估计量换一组数据就给出另一个值。能评价的只是**规则本身的长期表现**：把估计量看成随机变量，看它的分布相对于真值 $\theta$ 的位置。这像评价射手：一位弹着点散在靶心周围但很分散，一位打得很集中却整体偏左。前者没有系统偏差但波动大，后者波动小但有偏差。估计量的“偏差”和“方差”说的就是这两件事，把两者合成一个数，就是均方误差。

再往下有两个更深的问题。其一，精度有没有天花板？有：每个观测携带的关于 $\theta$ 的信息是有限的，Fisher 信息给它定量，Cramér–Rao 不等式由此给出无偏估计方差的下界。其二，估计 $\theta$ 时能不能只保留数据的某个摘要（比如只留 $\sum X_i$）而不损失信息？能做到这一点的摘要叫充分统计量。

# 讲解

下面用 $E_\theta$、$\operatorname{Var}_\theta$ 表示参数真值为 $\theta$ 时的期望和方差。

## 无偏性

**定义**　若对一切 $\theta\in\Theta$ 都有 $E_\theta\hat\theta=\theta$，称 $\hat\theta$ 是 $\theta$ 的**无偏估计**。$b(\theta)=E_\theta\hat\theta-\theta$ 称为偏差。

- $\bar X$ 是总体均值 $\mu$ 的无偏估计，$S^2$ 是总体方差 $\sigma^2$ 的无偏估计（对任何总体）。
- $\frac1n\sum(X_i-\bar X)^2$ 的期望是 $\frac{n-1}{n}\sigma^2$，有偏，偏小。
- 对 $U(0,\theta)$，$EX_{(n)}=\frac{n}{n+1}\theta$，偏小；修正为 $\frac{n+1}{n}X_{(n)}$ 就无偏了。

无偏性**不能通过非线性函数传递**。$S^2$ 是 $\sigma^2$ 的无偏估计，但 $S$ 不是 $\sigma$ 的无偏估计：只要 $S$ 不是常数，$(ES)^2=ES^2-\operatorname{Var}S<\sigma^2$，即 $ES<\sigma$。

无偏只是说“没有系统偏差”，不说明估计量好。只用第一个观测的 $\hat\mu=X_1$ 也是 $\mu$ 的无偏估计，却浪费了其余所有数据。

## 均方误差与有效性

**定义**　$\operatorname{MSE}_\theta(\hat\theta)=E_\theta(\hat\theta-\theta)^2$ 称为**均方误差**。把 $\hat\theta-\theta$ 拆成 $(\hat\theta-E\hat\theta)+(E\hat\theta-\theta)$，展开后交叉项的期望为零，得到

$$\operatorname{MSE}_\theta(\hat\theta)=\operatorname{Var}_\theta\hat\theta+b(\theta)^2.$$

对无偏估计，均方误差就是方差。两个无偏估计 $\hat\theta_1$、$\hat\theta_2$ 中，若对一切 $\theta$ 有 $\operatorname{Var}_\theta\hat\theta_1\le\operatorname{Var}_\theta\hat\theta_2$ 且至少对一个 $\theta$ 严格成立，称 $\hat\theta_1$ 比 $\hat\theta_2$ **有效**。

有偏估计不一定差。设 $X\sim B(n,p)$，比较 $\hat p_1=\frac Xn$（无偏）与 $\hat p_2=\frac{X+1}{n+2}$（有偏，把估计向 $\frac12$ 拉）：

$$\operatorname{MSE}(\hat p_1)=\frac{p(1-p)}{n},\qquad\operatorname{MSE}(\hat p_2)=\frac{np(1-p)+(1-2p)^2}{(n+2)^2}.$$

下图是 $n=10$ 的情形，开口向下的抛物线是 $\hat p_1$，较平的曲线是 $\hat p_2$。$p$ 在 $0.14$ 到 $0.86$ 之间时有偏的 $\hat p_2$ 反而更准，只有 $p$ 靠近 $0$ 或 $1$ 时 $\hat p_1$ 才占优。

```plot
y = x(1-x)/10
y = (10x(1-x) + (1-2x)^2)/144
x: 0, 1
y: 0, 0.03
```

这个例子也说明：在所有估计量里找一个“对一切 $\theta$ 均方误差都最小”的，一般做不到（恒等于 $0.5$ 的估计在 $p=0.5$ 处误差为零，谁也比不过）。所以通常先限定在无偏估计的范围内，再比较方差。

## 相合性

**定义**　若对一切 $\theta$，当 $n\to\infty$ 时 $\hat\theta_n\xrightarrow{P}\theta$，称 $\hat\theta_n$ 是 $\theta$ 的**相合估计**。

相合性是对估计量的最低要求：数据无限多时应该能把参数认准。两个常用的判别办法：

- 若 $E_\theta\hat\theta_n\to\theta$ 且 $\operatorname{Var}_\theta\hat\theta_n\to0$，则 $\hat\theta_n$ 相合。这是因为均方误差趋于零，而由 Chebyshev 型不等式 $P(|\hat\theta_n-\theta|\ge\varepsilon)\le\frac{\operatorname{MSE}(\hat\theta_n)}{\varepsilon^2}$。
- 由大数定律，样本矩依概率收敛于总体矩；依概率收敛在连续函数下保持，所以矩估计（参数是总体矩的连续函数时）都是相合的。

无偏与相合互不包含：$X_{(n)}$ 对 $U(0,\theta)$ 有偏但相合；$X_1$ 对 $\mu$ 无偏但不相合。

## Fisher 信息

设分布族 $\{f(x;\theta)\}$ 满足下面的**正则条件**：$\theta$ 在一个开区间内变动；集合 $\{x:f(x;\theta)>0\}$ 不依赖 $\theta$；$\ln f(x;\theta)$ 对 $\theta$ 可导，且对 $\theta$ 求导与对 $x$ 积分（求和）可以交换次序。

称 $\frac{\partial}{\partial\theta}\ln f(X;\theta)$ 为**得分**。它的期望为零：

$$E_\theta\left[\frac{\partial}{\partial\theta}\ln f(X;\theta)\right]=\int\frac{\partial f(x;\theta)}{\partial\theta}\,\dd x=\frac{\dd}{\dd\theta}\int f(x;\theta)\,\dd x=0.$$

**定义**　得分的方差

$$I(\theta)=E_\theta\left[\left(\frac{\partial}{\partial\theta}\ln f(X;\theta)\right)^2\right]$$

称为（一个观测所含的）**Fisher 信息**。若二阶导数也能与积分交换，则有更便于计算的等价形式

$$I(\theta)=-E_\theta\left[\frac{\partial^2}{\partial\theta^2}\ln f(X;\theta)\right].$$

第二个式子给出直观解释：$I(\theta)$ 是对数似然在真值附近的平均弯曲程度。弯得越厉害，似然函数的峰越尖，数据对 $\theta$ 的分辨力越强。独立观测的得分相加，方差也相加，所以容量为 $n$ 的样本所含的信息是 $nI(\theta)$。

| 总体 | 参数 | $I(\theta)$ |
| --- | --- | --- |
| $B(1,p)$ | $p$ | $\dfrac{1}{p(1-p)}$ |
| $P(\lambda)$ | $\lambda$ | $\dfrac1\lambda$ |
| $Exp(\lambda)$ | $\lambda$ | $\dfrac{1}{\lambda^2}$ |
| $N(\mu,\sigma^2)$，$\sigma^2$ 已知 | $\mu$ | $\dfrac{1}{\sigma^2}$ |

例如泊松分布：$\ln f=x\ln\lambda-\lambda-\ln x!$，二阶导数为 $-\frac{x}{\lambda^2}$，所以 $I(\lambda)=\frac{EX}{\lambda^2}=\frac1\lambda$。

## Cramér–Rao 下界

**定理（Cramér–Rao 不等式）**　设分布族满足上述正则条件且 $0<I(\theta)<\infty$。设 $T=T(X_1,\dots,X_n)$ 是 $g(\theta)$ 的无偏估计，方差有限，并且 $E_\theta T$ 对 $\theta$ 求导时可以与积分交换次序。则

$$\operatorname{Var}_\theta T\ge\frac{[g'(\theta)]^2}{nI(\theta)}.$$

特别地，$\theta$ 的无偏估计的方差不小于 $\dfrac{1}{nI(\theta)}$。

**证明思路。** 记样本的得分为 $S_n=\sum_{i=1}^n\frac{\partial}{\partial\theta}\ln f(X_i;\theta)=\frac{\partial\ln L}{\partial\theta}$，则 $ES_n=0$，$\operatorname{Var}S_n=nI(\theta)$。对 $g(\theta)=E_\theta T=\int T\cdot L\,\dd x$ 求导，利用 $\frac{\partial L}{\partial\theta}=L\cdot\frac{\partial\ln L}{\partial\theta}$：

$$g'(\theta)=\int T\,\frac{\partial\ln L}{\partial\theta}\,L\,\dd x=E(TS_n)=\operatorname{Cov}(T,S_n).$$

由 Cauchy–Schwarz 不等式，$[g'(\theta)]^2=\operatorname{Cov}(T,S_n)^2\le\operatorname{Var}T\cdot nI(\theta)$。等号成立当且仅当 $T$ 是 $S_n$ 的线性函数（系数可以依赖 $\theta$）。

方差达到这个下界的无偏估计称为**有效估计**。例如泊松总体中 $\operatorname{Var}\bar X=\frac\lambda n=\frac{1}{nI(\lambda)}$，正态总体中 $\operatorname{Var}\bar X=\frac{\sigma^2}{n}$，$\bar X$ 都是有效估计：在无偏估计里不可能有比它更好的。

两点提醒：

- **下界不一定能达到。** 等号要求估计量恰好是得分的线性函数，条件相当苛刻（见例 2 和题库）。
- **正则条件不可少。** $U(0,\theta)$ 的密度非零范围依赖 $\theta$，定理不适用；那里 $\frac{n+1}{n}X_{(n)}$ 的方差是 $\frac{\theta^2}{n(n+2)}$，以 $\frac{1}{n^2}$ 的速度趋于零，$n$ 充分大时比任何 $\frac{c}{n}$（$c>0$）形式的下界都小。

极大似然估计的大样本性质也由 Fisher 信息刻画：在正则条件下，$\sqrt n(\hat\theta_{\text{MLE}}-\theta)\xrightarrow{d}N\left(0,\frac{1}{I(\theta)}\right)$，即 $n$ 很大时它近似无偏，方差近似达到下界。

## 充分统计量

**定义**　设 $T=T(X_1,\dots,X_n)$ 是统计量。如果给定 $T=t$ 时样本 $(X_1,\dots,X_n)$ 的条件分布不依赖 $\theta$，称 $T$ 是 $\theta$ 的**充分统计量**。

意思是：知道了 $T$ 的值之后，数据里剩下的随机性与 $\theta$ 无关，不再提供关于 $\theta$ 的信息。例如 $n$ 次伯努利试验，给定成功总数 $\sum X_i=t$ 时，$t$ 次成功排在哪些位置有 $\binom nt$ 种可能，每种的条件概率都是 $\frac{1}{\binom nt}$，与 $p$ 无关。所以估计 $p$ 只需记录成功了几次。

直接验证定义往往麻烦，实用的是下面的判别法。

**定理（因子分解定理）**　$T$ 是 $\theta$ 的充分统计量，当且仅当样本的联合密度（或联合分布列）可以分解为

$$\prod_{i=1}^nf(x_i;\theta)=g\left(T(x_1,\dots,x_n);\theta\right)\cdot h(x_1,\dots,x_n),$$

其中 $h$ 不依赖 $\theta$，而 $g$ 只通过 $T$ 的值依赖数据。

由分解式立刻看出，似然函数关于 $\theta$ 的最大值点只依赖 $T$，所以**极大似然估计（唯一时）一定是充分统计量的函数**。更一般的结论（Rao–Blackwell 定理）是：任何一个无偏估计，都可以改造成只依赖充分统计量的无偏估计，方差不增。因此好的估计量应当到充分统计量的函数里去找；$U(0,\theta)$ 的矩估计 $2\bar X$ 不是充分统计量 $X_{(n)}$ 的函数，它不如 $\frac{n+1}{n}X_{(n)}$ 并非偶然。

# 例题

## 例 1：均匀总体三个估计量的比较

设 $X_1,\dots,X_n$ 来自 $U(0,\theta)$。比较 $\hat\theta_1=2\bar X$、$\hat\theta_2=X_{(n)}$、$\hat\theta_3=\frac{n+1}{n}X_{(n)}$ 的偏差、方差和均方误差。

### 解

**$\hat\theta_1$。** $EX=\frac\theta2$，$\operatorname{Var}X=\frac{\theta^2}{12}$，所以 $E\hat\theta_1=\theta$（无偏），$\operatorname{Var}\hat\theta_1=4\cdot\frac{\theta^2}{12n}=\frac{\theta^2}{3n}$。

**$\hat\theta_2$。** $X_{(n)}$ 的密度是 $\frac{nx^{n-1}}{\theta^n}$（$0<x<\theta$），于是

$$EX_{(n)}=\int_0^\theta x\cdot\frac{nx^{n-1}}{\theta^n}\,\dd x=\frac{n}{n+1}\theta,\qquad EX_{(n)}^2=\frac{n}{n+2}\theta^2.$$

偏差为 $-\frac{\theta}{n+1}$，方差为

$$\frac{n}{n+2}\theta^2-\frac{n^2}{(n+1)^2}\theta^2=\frac{n\theta^2}{(n+1)^2(n+2)},$$

均方误差为 $\frac{n\theta^2}{(n+1)^2(n+2)}+\frac{\theta^2}{(n+1)^2}=\frac{2\theta^2}{(n+1)(n+2)}$。

**$\hat\theta_3$。** 无偏，方差为 $\frac{(n+1)^2}{n^2}\cdot\frac{n\theta^2}{(n+1)^2(n+2)}=\frac{\theta^2}{n(n+2)}$。

**比较。** 取 $n=10$，三者的均方误差依次是 $\frac{\theta^2}{30}$、$\frac{\theta^2}{66}$、$\frac{\theta^2}{120}$。两个无偏估计中 $\hat\theta_3$ 比 $\hat\theta_1$ 有效（$n\ge2$ 时 $\frac{1}{n(n+2)}<\frac{1}{3n}$），而且随 $n$ 增大差距越来越悬殊：一个是 $\frac1n$ 的量级，一个是 $\frac{1}{n^2}$ 的量级。$n\ge3$ 时，有偏的 $\hat\theta_2$ 也比无偏的矩估计 $\hat\theta_1$ 好。三者的偏差和方差都趋于零，都是相合估计。

## 例 2：泊松总体中的 Cramér–Rao 下界

设 $X_1,\dots,X_n$ 来自 $P(\lambda)$。(1) 证明 $\bar X$ 是 $\lambda$ 的有效估计；(2) 用“样本中 $0$ 所占的比例” $T=\frac1n\sum_{i=1}^n\mathbf 1\{X_i=0\}$ 估计 $g(\lambda)=e^{-\lambda}=P(X=0)$，它的方差达到 Cramér–Rao 下界吗？

### 解

**(1)** 讲解中已算出 $I(\lambda)=\frac1\lambda$，下界为 $\frac{1}{nI(\lambda)}=\frac\lambda n$。而 $E\bar X=\lambda$，$\operatorname{Var}\bar X=\frac{\operatorname{Var}X}{n}=\frac\lambda n$，恰好等于下界，所以 $\bar X$ 是有效估计。从等号条件也能看出来：得分 $S_n=\sum\left(\frac{X_i}{\lambda}-1\right)=\frac n\lambda(\bar X-\lambda)$，$\bar X$ 正是它的线性函数。

**(2)** 每个示性变量 $\mathbf 1\{X_i=0\}$ 取 $1$ 的概率是 $e^{-\lambda}$，所以 $ET=e^{-\lambda}$，$T$ 无偏，且

$$\operatorname{Var}T=\frac{e^{-\lambda}(1-e^{-\lambda})}{n}.$$

$g'(\lambda)=-e^{-\lambda}$，下界为 $\frac{[g'(\lambda)]^2}{nI(\lambda)}=\frac{\lambda e^{-2\lambda}}{n}$。两者之比

$$\frac{\text{下界}}{\operatorname{Var}T}=\frac{\lambda e^{-\lambda}}{1-e^{-\lambda}}=\frac{\lambda}{e^\lambda-1}<1\quad(\lambda>0),$$

因为 $e^\lambda>1+\lambda$。所以 $T$ 没有达到下界；$\lambda=1$ 时这个比值只有约 $0.58$。原因是 $T$ 只记录了每个观测是不是 $0$，丢掉了其余信息，它不是充分统计量 $\sum X_i$ 的函数。

## 例 3：用因子分解定理找充分统计量

对下列总体，求参数的充分统计量：(1) $Exp(\lambda)$；(2) $N(\mu,\sigma^2)$，两个参数都未知；(3) $U(0,\theta)$。

### 解

**(1)** $\prod\lambda e^{-\lambda x_i}=\lambda^ne^{-\lambda\sum x_i}$。取 $T=\sum x_i$，$g(t;\lambda)=\lambda^ne^{-\lambda t}$，$h\equiv1$。所以 $\sum X_i$（等价地 $\bar X$）是充分统计量。

**(2)** 联合密度为

$$(2\pi\sigma^2)^{-n/2}\exp\left(-\frac{1}{2\sigma^2}\sum(x_i-\mu)^2\right)=(2\pi\sigma^2)^{-n/2}\exp\left(-\frac{\sum x_i^2-2\mu\sum x_i+n\mu^2}{2\sigma^2}\right).$$

它只通过 $\left(\sum x_i,\sum x_i^2\right)$ 依赖数据，取 $h\equiv1$ 即得：$\left(\sum X_i,\sum X_i^2\right)$ 是 $(\mu,\sigma^2)$ 的充分统计量。$(\bar X,S^2)$ 与它一一对应，也是充分统计量。对正态总体，记下样本均值和样本方差就够了。

**(3)** 密度是 $\frac1\theta\mathbf 1\{0<x<\theta\}$，范围条件必须写进去：

$$\prod_{i=1}^n\frac1\theta\mathbf 1\{0<x_i<\theta\}=\underbrace{\theta^{-n}\mathbf 1\{x_{(n)}<\theta\}}_{g(x_{(n)};\theta)}\cdot\underbrace{\mathbf 1\{x_{(1)}>0\}}_{h}.$$

所以 $X_{(n)}$ 是充分统计量。漏写示性函数就会得出“联合密度 $\theta^{-n}$ 与数据无关”的荒谬结论。

# 易错点

- 把“无偏”理解成“估计值等于真值”或“估计得准”。无偏只是说大量重复时平均不偏；$X_1$ 是 $\mu$ 的无偏估计，但精度很差。
- 认为无偏估计的函数还是无偏的。$E\hat\theta=\theta$ 推不出 $E\hat\theta^2=\theta^2$，实际上 $E\hat\theta^2=\theta^2+\operatorname{Var}\hat\theta$。
- 均方误差公式里把偏差的平方写成偏差：$\operatorname{MSE}=\operatorname{Var}+b^2$。
- 不验证条件就用 Cramér–Rao 下界。密度非零范围依赖参数时（如 $U(0,\theta)$）定理不成立；即使成立，下界也未必有估计量能达到。
- 把样本的 Fisher 信息 $nI(\theta)$ 与单个观测的 $I(\theta)$ 混淆；或者忘了 Fisher 信息依赖参数的取法：$Exp(\lambda)$ 关于速率 $\lambda$ 的信息是 $\frac{1}{\lambda^2}$，关于均值 $\theta=\frac1\lambda$ 的信息是 $\frac{1}{\theta^2}$，不能互相套用。

# 题库

## [tf] 难度1
若 $\hat\theta$ 是 $\theta$ 的无偏估计，则 $\hat\theta^2$ 一定是 $\theta^2$ 的无偏估计。

= 错

### 解析
$E\hat\theta^2=\operatorname{Var}\hat\theta+(E\hat\theta)^2=\operatorname{Var}\hat\theta+\theta^2$。只要 $\hat\theta$ 不是常数，方差就大于零，$\hat\theta^2$ 会高估 $\theta^2$。例如 $\bar X^2$ 的期望是 $\mu^2+\frac{\sigma^2}{n}$。

## [fill] 难度1
某估计量的方差为 $0.04$，偏差为 $0.1$。它的均方误差为 ____

= 0.05

### 解析
$\operatorname{MSE}=\operatorname{Var}+b^2=0.04+0.1^2=0.05$。答成 $0.14$ 是忘了把偏差平方。

## [choice] 难度2
设 $X_1,X_2,X_3$ 是来自均值为 $\mu$、方差为 $\sigma^2>0$ 的总体的样本。下列 $\mu$ 的无偏估计中，方差最小的是

- (x) $\dfrac{X_1+X_2+X_3}{3}$
- ( ) $\dfrac{X_1+X_2}{2}$
- ( ) $\dfrac{X_1+2X_2+3X_3}{6}$
- ( ) $X_1+X_2-X_3$

### 解析
四个估计量的系数之和都是 $1$，都无偏。方差等于 $\sigma^2$ 乘以系数的平方和：$\frac{X_1+X_2+X_3}{3}$ 的是 $\frac13$，$\frac{X_1+X_2}{2}$ 的是 $\frac12$，$\frac{X_1+2X_2+3X_3}{6}$ 的是 $\frac{1+4+9}{36}=\frac{7}{18}$，$X_1+X_2-X_3$ 的是 $3$。最小的是等权平均。一般地，在 $\sum a_i=1$ 的约束下 $\sum a_i^2$ 当且仅当各 $a_i=\frac1n$ 时最小。

## [fill] 难度2
设 $X_1,\dots,X_{25}$ 来自泊松总体 $P(\lambda)$。当 $\lambda=4$ 时，$\lambda$ 的无偏估计的方差的 Cramér–Rao 下界为 ____

= 0.16

### 解析
泊松分布的 Fisher 信息是 $I(\lambda)=\frac1\lambda$，下界为 $\frac{1}{nI(\lambda)}=\frac\lambda n=\frac{4}{25}=0.16$。它正是 $\bar X$ 的方差。

## [choice] 难度2
两点分布 $B(1,p)$ 的一个观测所含的关于 $p$ 的 Fisher 信息是

- ( ) $p(1-p)$
- (x) $\dfrac{1}{p(1-p)}$
- ( ) $\dfrac1p$
- ( ) $\dfrac{1}{p^2}$

### 解析
$\ln f=x\ln p+(1-x)\ln(1-p)$，二阶导数为 $-\frac{x}{p^2}-\frac{1-x}{(1-p)^2}$。取期望再变号：$I(p)=\frac{p}{p^2}+\frac{1-p}{(1-p)^2}=\frac1p+\frac{1}{1-p}=\frac{1}{p(1-p)}$。$p(1-p)$ 是方差，恰好是信息的倒数：$p$ 靠近 $0$ 或 $1$ 时观测的波动小，信息反而大。

## [choice] 难度3
设 $X_1,X_2,X_3$ 来自 $U(0,\theta)$，$X_{(3)}$ 是最大值。要使 $cX_{(3)}$ 是 $\theta$ 的无偏估计，$c$ 应取

- ( ) $\dfrac34$
- (x) $\dfrac43$
- ( ) $\dfrac32$
- ( ) $2$

### 解析
$X_{(3)}$ 的密度是 $\frac{3x^2}{\theta^3}$，$EX_{(3)}=\int_0^\theta\frac{3x^3}{\theta^3}\,\dd x=\frac34\theta$。要 $E(cX_{(3)})=\theta$，取 $c=\frac43$。$\frac34$ 是期望里的系数，方向弄反了；$2$ 是矩估计 $2\bar X$ 里的系数。

## [multi] 难度3
设总体的均值为 $\mu$、方差为 $\sigma^2$（$0<\sigma^2<\infty$），$X_1,\dots,X_n$ 是样本。下列说法正确的有

- (x) $X_1$ 是 $\mu$ 的无偏估计，但不是相合估计
- (x) $\dfrac1n\displaystyle\sum_{i=1}^n(X_i-\bar X)^2$ 是 $\sigma^2$ 的有偏估计，但是相合估计
- (x) $\bar X$ 是 $\mu$ 的相合估计
- ( ) 无偏估计的均方误差一定不大于有偏估计的均方误差

### 解析
$EX_1=\mu$，但 $X_1$ 的分布不随 $n$ 变化，不会向 $\mu$ 集中，所以无偏而不相合。$\frac1n\sum(X_i-\bar X)^2$ 的期望是 $\frac{n-1}{n}\sigma^2\ne\sigma^2$，有偏；又它等于 $\frac1n\sum X_i^2-\bar X^2$，由大数定律依概率收敛于 $EX^2-\mu^2=\sigma^2$，所以相合。$\bar X$ 的相合性就是大数定律。无偏估计的均方误差不一定更小：均方误差是方差加偏差平方，有偏估计可以用小得多的方差换来更小的均方误差，例如 $U(0,\theta)$ 中 $n\ge3$ 时，有偏的 $X_{(n)}$ 就比无偏的 $2\bar X$ 均方误差更小。

## [fill] 难度3
设 $\hat\theta_1$、$\hat\theta_2$ 是 $\theta$ 的两个相互独立的无偏估计，方差分别为 $1$ 和 $4$。在形如 $a\hat\theta_1+(1-a)\hat\theta_2$ 的无偏估计中，使方差最小的 $a=$ ____

= 0.8

### 解析
方差为 $a^2\cdot1+(1-a)^2\cdot4$。对 $a$ 求导：$2a-8(1-a)=0$，得 $a=\frac45=0.8$，此时方差为 $0.64+0.16=0.8$，比两个估计各自的方差都小。规律是按方差的倒数加权：权重之比 $1:\frac14=4:1$。

## [choice] 难度3
设 $X_1,X_2,X_3$ 来自两点分布 $B(1,p)$。下列统计量中，**不是** $p$ 的充分统计量的是

- ( ) $X_1+X_2+X_3$
- ( ) $(X_1+X_2,\ X_3)$
- ( ) $(X_1,X_2,X_3)$
- (x) $X_1+X_2$

### 解析
联合分布列 $p^{\sum x_i}(1-p)^{3-\sum x_i}$ 只通过 $\sum x_i$ 依赖数据，所以 $X_1+X_2+X_3$ 充分。凡是能从中算出 $\sum X_i$ 的统计量也都充分，包括 $(X_1+X_2,X_3)$ 和样本本身（只是没有压缩到最简）。$X_1+X_2$ 丢掉了 $X_3$：给定 $X_1+X_2$ 后，$X_3$ 的条件分布仍是 $B(1,p)$，依赖 $p$，所以不充分。

## [tf] 难度3
对总体 $U(0,\theta)$，$\theta$ 的无偏估计的方差受 Cramér–Rao 下界限制，不可能以比 $\dfrac1n$ 更快的速度趋于零。

= 错

### 解析
Cramér–Rao 不等式要求密度非零的范围不依赖参数，$U(0,\theta)$ 不满足。事实上 $\frac{n+1}{n}X_{(n)}$ 是 $\theta$ 的无偏估计，方差为 $\frac{\theta^2}{n(n+2)}$，以 $\frac{1}{n^2}$ 的速度趋于零。

## [choice] 难度4
设 $X_1,\dots,X_n$（$n\ge2$）来自 $N(\mu,\sigma^2)$，$\mu$、$\sigma^2$ 均未知。在形如 $c\sum_{i=1}^n(X_i-\bar X)^2$ 的估计量中，使 $\sigma^2$ 的均方误差最小的 $c$ 是

- ( ) $\dfrac{1}{n-1}$
- ( ) $\dfrac1n$
- (x) $\dfrac{1}{n+1}$
- ( ) $\dfrac{1}{n+2}$

### 解析
记 $W=\sum(X_i-\bar X)^2$，$\frac{W}{\sigma^2}\sim\chi^2(n-1)$，所以 $EW=(n-1)\sigma^2$，$\operatorname{Var}W=2(n-1)\sigma^4$。于是

$$\operatorname{MSE}(cW)=2(n-1)c^2\sigma^4+\left[(n-1)c-1\right]^2\sigma^4.$$

对 $c$ 求导并令其为零：$4(n-1)c+2(n-1)[(n-1)c-1]=0$，即 $(n+1)c=1$，$c=\frac{1}{n+1}$。三种分母对应的均方误差分别是：$n-1$（无偏的 $S^2$）为 $\frac{2\sigma^4}{n-1}$，$n$（极大似然估计）为 $\frac{(2n-1)\sigma^4}{n^2}$，$n+1$ 为 $\frac{2\sigma^4}{n+1}$。无偏的 $S^2$ 在这三者里均方误差最大。

## [open] 难度4
设 $X_1,\dots,X_n$（$n\ge3$）来自 $Exp(\lambda)$。已知 $\sum X_i\sim\Gamma(n,\lambda)$。

(1) 把总体用均值 $\theta=\frac1\lambda$ 参数化，密度为 $\frac1\theta e^{-x/\theta}$。证明 $\bar X$ 是 $\theta$ 的有效估计。
(2) 证明 $\hat\lambda=\dfrac{n-1}{\sum X_i}$ 是 $\lambda$ 的无偏估计，求它的方差，并与 Cramér–Rao 下界比较。

### 解析
**(1)** $\ln f=-\ln\theta-\frac x\theta$，二阶导数为 $\frac{1}{\theta^2}-\frac{2x}{\theta^3}$。$I(\theta)=-\frac{1}{\theta^2}+\frac{2EX}{\theta^3}=\frac{1}{\theta^2}$，下界为 $\frac{\theta^2}{n}$。而 $E\bar X=\theta$，$\operatorname{Var}\bar X=\frac{\theta^2}{n}$，等于下界，所以 $\bar X$ 是 $\theta$ 的有效估计。

**(2)** 记 $Y=\sum X_i\sim\Gamma(n,\lambda)$，密度为 $\frac{\lambda^n}{\Gamma(n)}y^{n-1}e^{-\lambda y}$。对 $k=1,2$（需要 $n>k$），

$$E\left(Y^{-k}\right)=\frac{\lambda^n}{\Gamma(n)}\int_0^{+\infty}y^{n-k-1}e^{-\lambda y}\,\dd y=\frac{\lambda^n}{\Gamma(n)}\cdot\frac{\Gamma(n-k)}{\lambda^{n-k}}=\frac{\lambda^k\,\Gamma(n-k)}{\Gamma(n)}.$$

所以 $E\left(\frac1Y\right)=\frac{\lambda}{n-1}$，$E\left(\frac{1}{Y^2}\right)=\frac{\lambda^2}{(n-1)(n-2)}$。于是 $E\hat\lambda=(n-1)\cdot\frac{\lambda}{n-1}=\lambda$，无偏；

$$\operatorname{Var}\hat\lambda=(n-1)^2\cdot\frac{\lambda^2}{(n-1)(n-2)}-\lambda^2=\frac{\lambda^2}{n-2}.$$

关于 $\lambda$ 的 Fisher 信息是 $\frac{1}{\lambda^2}$，下界为 $\frac{\lambda^2}{n}$。$\frac{\lambda^2}{n-2}>\frac{\lambda^2}{n}$，没有达到下界。

两问对照很有启发：同一个总体、同一组数据，估计均值 $\theta$ 时下界可以达到，估计速率 $\lambda=\frac1\theta$ 时却达不到。等号成立要求估计量是得分 $\frac n\lambda-\sum X_i$ 的线性函数，$\bar X$ 是，而 $\frac{n-1}{\sum X_i}$ 不是。顺带看到极大似然估计 $\frac{1}{\bar X}=\frac{n}{\sum X_i}$ 的期望是 $\frac{n}{n-1}\lambda$，有偏。

## [open] 难度5
设 $X_1,\dots,X_n$ 来自两点分布 $B(1,p)$，$0<p<1$。证明：$g(p)$ 存在无偏估计，当且仅当 $g$ 是次数不超过 $n$ 的多项式。由此说明 $\dfrac1p$ 和 $\sqrt p$ 都没有无偏估计。

### 解析
**必要性。** 设 $T(X_1,\dots,X_n)$ 是 $g(p)$ 的无偏估计。样本只有 $2^n$ 种可能的取值 $x=(x_1,\dots,x_n)\in\{0,1\}^n$，记 $s(x)=\sum x_i$，则

$$g(p)=E_pT=\sum_{x\in\{0,1\}^n}T(x)\,p^{s(x)}(1-p)^{n-s(x)}.$$

右边每一项都是 $p$ 的 $n$ 次多项式，有限项之和是次数不超过 $n$ 的多项式。

**充分性。** 对 $1\le k\le n$，令 $T_k=X_1X_2\cdots X_k$。由独立性 $ET_k=p^k$，所以 $p^k$ 有无偏估计；常数 $1$ 的无偏估计是它自己。对次数不超过 $n$ 的多项式 $g(p)=a_0+a_1p+\dots+a_np^n$，由期望的线性性，$a_0+a_1T_1+\dots+a_nT_n$ 是它的无偏估计。

**两个推论。** $\frac1p$ 在 $p\to0^+$ 时无界，而多项式在 $(0,1)$ 上有界，所以 $\frac1p$ 不是多项式，没有无偏估计。$\sqrt p$ 在 $(0,1)$ 上若等于某个多项式 $q(p)$，则 $q(p)^2=p$ 对无穷多个 $p$ 成立，作为多项式恒等，比较次数得 $2\deg q=1$，不可能；所以 $\sqrt p$ 也没有无偏估计。

这说明无偏性是相当强的要求：很自然的估计对象（例如“平均要试多少次才成功一次” $\frac1p$）可能根本没有无偏估计，这时只能接受有偏估计，用均方误差或相合性来评价。
