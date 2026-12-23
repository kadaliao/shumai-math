---
id: u-prob-clt
summary: 独立同分布随机变量之和标准化后依分布收敛于标准正态分布；会用正态近似计算概率并做连续性修正。
---

# 直觉

大数定律说样本均值 $\bar X_n$ 会靠近期望 $\mu$，但没有说偏差 $\bar X_n-\mu$ 有多大、服从什么规律。掷 $100$ 次均匀硬币，正面恰好 $50$ 次的概率其实只有约 $8\%$；正面数落在 $45$ 到 $55$ 之间的概率约为 $73\%$。这些数是怎么来的？

和 $S_n=X_1+\dots+X_n$ 的期望是 $n\mu$，标准差是 $\sigma\sqrt n$。把它“标准化”：减去期望、除以标准差，得到均值为 $0$、方差为 $1$ 的 $Z_n=\frac{S_n-n\mu}{\sigma\sqrt n}$。中心极限定理说：**不管 $X_i$ 原来服从什么分布，只要方差有限，$Z_n$ 的分布都趋于同一个标准正态分布。**

下图画的是 $U(0,1)$ 总体：$n=1$ 时标准化后的密度是矩形，$n=2$ 时已经是三角形，和钟形的标准正态密度相差不远；$n$ 再大一些，肉眼就分辨不出来了。

```plot
y = (sign(sqrt(3) - abs(x)) + 1)/(4sqrt(3))
y = max(0, 1 - abs(x)/sqrt(6))/sqrt(6)
y = exp(-x^2/2)/sqrt(2pi)
x: -4, 4
y: 0, 0.45
```

这也解释了正态分布为什么无处不在：测量误差、身高、一袋零件的总重量，都是大量微小的、近似独立的因素叠加的结果。

# 讲解

## 定理的陈述

**定理**（Lindeberg–Lévy）　设 $X_1,X_2,\dots$ 独立同分布，$EX_1=\mu$，$0<\operatorname{Var}X_1=\sigma^2<\infty$，$S_n=\sum_{i=1}^nX_i$。则对任意实数 $x$，

$$\lim_{n\to\infty}P\left(\frac{S_n-n\mu}{\sigma\sqrt n}\le x\right)=\Phi(x).$$

即 $\dfrac{S_n-n\mu}{\sigma\sqrt n}=\dfrac{\sqrt n(\bar X_n-\mu)}{\sigma}\xrightarrow{d}N(0,1)$。

实用的说法是：$n$ 较大时，

$$S_n\ \text{近似服从}\ N(n\mu,n\sigma^2),\qquad\bar X_n\ \text{近似服从}\ N\left(\mu,\frac{\sigma^2}{n}\right).$$

## 证明思路

令 $Y_i=\frac{X_i-\mu}{\sigma}$，它们独立同分布，$EY_i=0$，$EY_i^2=1$。设 $Y_i$ 的特征函数为 $\varphi$，由二阶矩存在，

$$\varphi(t)=1-\frac{t^2}{2}+o(t^2)\quad(t\to0).$$

$Z_n=\frac{1}{\sqrt n}\sum Y_i$ 的特征函数是

$$\varphi_{Z_n}(t)=\left[\varphi\left(\frac{t}{\sqrt n}\right)\right]^n=\left[1-\frac{t^2}{2n}+o\left(\frac1n\right)\right]^n\longrightarrow e^{-t^2/2}.$$

右边是 $N(0,1)$ 的特征函数，由连续性定理得 $Z_n\xrightarrow{d}N(0,1)$。

从证明中可以看出“普适性”的来源：展开式里只出现了均值和方差，原分布的其他细节都藏在 $o(t^2)$ 里，取极限时被冲刷掉了。

## De Moivre–Laplace 定理与连续性修正

把定理用于两点分布：若 $X\sim B(n,p)$，$q=1-p$，则

$$\frac{X-np}{\sqrt{npq}}\xrightarrow{d}N(0,1).$$

这是历史上最早的中心极限定理。因为 $X$ 只取整数值，用连续的正态分布近似时，应把整数 $k$ 看成区间 $\left[k-\frac12,k+\frac12\right]$，这叫**连续性修正**：

$$P(a\le X\le b)\approx\Phi\left(\frac{b+0.5-np}{\sqrt{npq}}\right)-\Phi\left(\frac{a-0.5-np}{\sqrt{npq}}\right)\quad(a,b\text{ 为整数}).$$

经验上 $np\ge5$ 且 $nq\ge5$ 时正态近似效果较好；$p$ 很小而 $np$ 不大时应改用泊松近似。

## 与大数定律的比较

大数定律：$\bar X_n-\mu\to0$。中心极限定理更精细：把这个趋于零的偏差放大 $\sqrt n$ 倍后，它有非退化的极限分布 $N(0,\sigma^2)$。所以

- 偏差 $\bar X_n-\mu$ 的典型大小是 $\frac{\sigma}{\sqrt n}$：要把精度提高到原来的 $10$ 倍，样本量要增大到 $100$ 倍；
- 偏差的概率可以定量计算：$P\left(|\bar X_n-\mu|<\varepsilon\right)\approx2\Phi\left(\frac{\varepsilon\sqrt n}{\sigma}\right)-1$。这比 Chebyshev 不等式给出的界精确得多。

## 条件与推广

- **方差有限不可少。** Cauchy 分布的样本均值与单个观测同分布，怎么标准化也不会趋于正态。
- **独立但不同分布。** 设 $X_i$ 独立，$B_n^2=\sum_{i=1}^n\operatorname{Var}X_i$。若存在 $\delta>0$ 使 $\frac{1}{B_n^{2+\delta}}\sum_{i=1}^nE|X_i-EX_i|^{2+\delta}\to0$（Lyapunov 条件），则 $\frac{S_n-ES_n}{B_n}\xrightarrow{d}N(0,1)$。直观含义是：没有哪一项在总和中占主导。
- **收敛速度。** 若 $\rho=E|X_1-\mu|^3<\infty$，则（Berry–Esseen 定理）$\sup_x\left|P(Z_n\le x)-\Phi(x)\right|\le\dfrac{C\rho}{\sigma^3\sqrt n}$，其中 $C$ 是一个小于 $1$ 的绝对常数。误差的量级是 $\frac1{\sqrt n}$，总体越偏斜，需要的 $n$ 越大。
- **用估计的标准差代替 $\sigma$。** 若 $\hat\sigma_n\xrightarrow{P}\sigma$，则 $\frac{\sqrt n(\bar X_n-\mu)}{\hat\sigma_n}\xrightarrow{d}N(0,1)$ 仍成立。统计中大样本的区间估计和检验都建立在这一点上。

# 例题

## 例 1：正态近似与连续性修正

掷一枚均匀硬币 $100$ 次，求正面次数 $X$ 满足 $45\le X\le55$ 的概率的近似值。已知 $\Phi(1)=0.8413$，$\Phi(1.1)=0.8643$。

### 解

$X\sim B(100,0.5)$，$np=50$，$\sqrt{npq}=5$。

**带连续性修正。** 把 $\{45\le X\le55\}$ 看成 $44.5\le X\le55.5$：

$$P(45\le X\le55)\approx\Phi\left(\frac{55.5-50}{5}\right)-\Phi\left(\frac{44.5-50}{5}\right)=2\Phi(1.1)-1=0.7286.$$

**不修正。** $\Phi(1)-\Phi(-1)=2\Phi(1)-1=0.6826$。

精确值（把 $11$ 项二项概率相加）是 $0.7287$。带修正的近似几乎完全准确，不修正则少算了两端各半个格子，偏差达 $0.05$。

## 例 2：舍入误差的累积

把 $300$ 个数分别四舍五入到整数后求和。假设各个舍入误差相互独立，都服从 $U(-0.5,0.5)$。求总误差的绝对值超过 $10$ 的概率。已知 $\Phi(2)=0.9772$。

### 解

单个误差 $X_i$ 的期望为 $0$，方差为 $\frac{1}{12}$。总误差 $S=\sum_{i=1}^{300}X_i$ 满足 $ES=0$，$\operatorname{Var}S=\frac{300}{12}=25$，标准差为 $5$。由中心极限定理，$\frac S5$ 近似服从 $N(0,1)$，

$$P(|S|>10)=P\left(\left|\frac S5\right|>2\right)\approx2\left(1-\Phi(2)\right)=0.0456.$$

最坏情形下总误差可达 $150$，但实际上超过 $10$ 的可能性不到 $5\%$：独立误差相互抵消，总误差只按 $\sqrt n$ 增长。这里 $X_i$ 是连续型，不需要连续性修正。

## 例 3：需要多大的样本

用频率 $f_n$ 估计事件的未知概率 $p$。要保证 $P(|f_n-p|<0.05)\ge0.95$，用中心极限定理估计至少需要多少次独立试验。（标准正态的 $0.975$ 分位数为 $1.96$。）

### 解

$f_n$ 近似服从 $N\left(p,\frac{p(1-p)}{n}\right)$，所以

$$P(|f_n-p|<0.05)\approx2\Phi\left(\frac{0.05\sqrt n}{\sqrt{p(1-p)}}\right)-1.$$

要它不小于 $0.95$，需 $\Phi(\cdot)\ge0.975$，即 $\frac{0.05\sqrt n}{\sqrt{p(1-p)}}\ge1.96$，

$$n\ge\left(\frac{1.96}{0.05}\right)^2p(1-p).$$

$p$ 未知，取最坏情形 $p(1-p)=\frac14$：$n\ge1536.64\times\frac14=384.16$，取 $n=385$。

上一节用 Chebyshev 不等式得到的是 $n\ge2000$。同一个问题，利用了“近似正态”这一信息后，所需样本量降到五分之一以下。

# 易错点

- 认为中心极限定理要求总体是正态的，或者认为它说“$n$ 大时每个 $X_i$（或样本数据的直方图）近似正态”。定理说的是**和**与**均值**的分布近似正态，对总体只要求方差有限。
- 标准化时用错标准差。$S_n$ 的标准差是 $\sigma\sqrt n$，$\bar X_n$ 的标准差是 $\frac{\sigma}{\sqrt n}$，两者不能混。
- 用正态分布近似取整数值的分布时忘了连续性修正，或者方向弄反：$P(X\ge40)$ 应从 $39.5$ 算起，$P(X>40)$ 应从 $40.5$ 算起。
- 不看条件就用正态近似。$n$ 小、分布严重偏斜、$p$ 接近 $0$ 或 $1$ 时近似很差；方差无穷时定理根本不成立。
- 把中心极限定理的“依分布收敛”当成 $Z_n$ 本身收敛。$Z_n$ 的分布趋于稳定，但 $Z_n$ 的取值随 $n$ 不断变动，并不依概率收敛（见题库最后一题）。

# 题库

## [tf] 难度1
Lindeberg–Lévy 中心极限定理要求总体本身服从正态分布。

= 错

### 解析
定理只要求 $X_i$ 独立同分布、方差有限且不为零，对分布的形状没有要求：总体可以是两点分布、均匀分布、指数分布等等。如果总体本身是正态的，样本均值对任何 $n$ 都**精确地**服从正态分布，根本不需要极限定理。

## [choice] 难度2
设 $X_1,\dots,X_{100}$ 独立同分布，期望为 $2$，方差为 $9$。则 $S=X_1+\dots+X_{100}$ 近似服从

- ( ) $N(200,9)$
- (x) $N(200,900)$
- ( ) $N(200,90000)$
- ( ) $N(2,0.09)$

### 解析
$ES=100\times2=200$，$\operatorname{Var}S=100\times9=900$（独立时方差相加），所以 $S$ 近似服从 $N(200,900)$。$N(2,0.09)$ 是样本均值 $\bar X$ 的近似分布；$N(200,90000)$ 是把方差乘了 $n^2$，那是 $100X_1$ 的方差。

## [fill] 难度2
总体的标准差为 $6$，从中抽取容量为 $36$ 的独立同分布样本，则样本均值 $\bar X$ 的标准差为 ____

= 1

### 解析
$\operatorname{Var}\bar X=\frac{\sigma^2}{n}=\frac{36}{36}=1$，标准差为 $\frac{\sigma}{\sqrt n}=\frac66=1$。样本均值的波动只有单个观测的 $\frac{1}{\sqrt n}$。

## [choice] 难度3
设 $X\sim B\left(180,\frac16\right)$。用正态近似并作连续性修正，$P(X\ge40)$ 约等于

- (x) $1-\Phi(1.9)$
- ( ) $1-\Phi(2)$
- ( ) $1-\Phi(2.1)$
- ( ) $\Phi(1.9)$

### 解析
$np=30$，$npq=180\times\frac16\times\frac56=25$，标准差为 $5$。$X\ge40$ 包含整数 $40$，对应的区间从 $39.5$ 开始：$P(X\ge40)\approx1-\Phi\left(\frac{39.5-30}{5}\right)=1-\Phi(1.9)$。$1-\Phi(2)$ 没有做修正；$1-\Phi(2.1)$ 是从 $40.5$ 算起，那对应的是 $P(X>40)$。

## [multi] 难度3
下列说法中正确的有

- (x) 中心极限定理表明 $\bar X_n-\mu$ 的典型大小是 $\dfrac{\sigma}{\sqrt n}$ 的量级
- (x) 无论总体是离散型还是连续型，只要方差有限且不为零，独立同分布样本的标准化样本均值都依分布收敛于 $N(0,1)$
- ( ) 中心极限定理说明当 $n$ 很大时，每个 $X_i$ 都近似服从正态分布
- ( ) 对独立同分布的 Cauchy 样本，适当标准化后的样本均值也收敛于正态分布

### 解析
“$\bar X_n-\mu$ 的典型大小是 $\frac{\sigma}{\sqrt n}$ 的量级”和“方差有限且不为零时标准化样本均值依分布收敛于 $N(0,1)$”是定理的内容和直接推论。“每个 $X_i$ 都近似服从正态分布”是错的：单个 $X_i$ 的分布不随 $n$ 改变，趋于正态的是和（均值）的分布。关于 Cauchy 样本的说法也是错的：Cauchy 分布没有方差，样本均值与单个观测同分布，仍是 Cauchy 分布，怎样平移、伸缩都不会趋于正态。

## [tf] 难度3
设 $X_n\sim P(n)$（参数为 $n$ 的泊松分布），则 $\dfrac{X_n-n}{\sqrt n}$ 依分布收敛于 $N(0,1)$。

= 对

### 解析
$n$ 个独立的 $P(1)$ 随机变量之和的特征函数是 $\left[\exp(e^{\mathrm it}-1)\right]^n=\exp\left(n(e^{\mathrm it}-1)\right)$，正是 $P(n)$ 的特征函数，所以 $X_n$ 与这个和同分布。$P(1)$ 的期望和方差都是 $1$，由 Lindeberg–Lévy 定理，$\frac{X_n-n}{\sqrt n}\xrightarrow{d}N(0,1)$。所以参数很大的泊松分布可以用正态分布近似。

## [choice] 难度4
某民意调查要估计支持率 $p$，希望以约 $95\%$ 的概率保证样本支持率与 $p$ 的误差不超过 $0.03$。按最保守的估计（$p$ 未知），用正态近似计算，至少应调查的人数是（$\Phi(1.96)=0.975$）

- ( ) $267$
- ( ) $385$
- (x) $1068$
- ( ) $4269$

### 解析
要求 $1.96\sqrt{\frac{p(1-p)}{n}}\le0.03$，即 $n\ge\left(\frac{1.96}{0.03}\right)^2p(1-p)$。最保守时取 $p(1-p)=\frac14$：$n\ge4268.4\times\frac14=1067.1$，向上取整为 $1068$。$4269$ 是忘了乘 $\frac14$；$385$ 是误差限 $0.05$ 时的答案；$267$ 是误差限 $0.06$ 时的答案。许多民调的样本量在一千出头，原因就在这里。

## [open] 难度4
用中心极限定理证明：

$$\lim_{n\to\infty}e^{-n}\sum_{k=0}^n\frac{n^k}{k!}=\frac12.$$

### 解析
设 $X_1,X_2,\dots$ 独立同分布，都服从 $P(1)$，则 $EX_1=1$，$\operatorname{Var}X_1=1$。$S_n=X_1+\dots+X_n$ 的特征函数是 $\left[\exp(e^{\mathrm it}-1)\right]^n=\exp\left(n(e^{\mathrm it}-1)\right)$，由唯一性定理 $S_n\sim P(n)$，所以

$$e^{-n}\sum_{k=0}^n\frac{n^k}{k!}=P(S_n\le n)=P\left(\frac{S_n-n}{\sqrt n}\le0\right).$$

由 Lindeberg–Lévy 中心极限定理，$\frac{S_n-n}{\sqrt n}\xrightarrow{d}N(0,1)$。$\Phi$ 处处连续，$0$ 是连续点，所以

$$\lim_{n\to\infty}P\left(\frac{S_n-n}{\sqrt n}\le0\right)=\Phi(0)=\frac12.$$

这是一个纯分析的极限，直接估计并不容易，用概率的语言却只需几行。数值上 $n=10,100,1000$ 时左边分别约为 $0.583$、$0.527$、$0.508$，以 $\frac{1}{\sqrt n}$ 的速度趋于 $\frac12$。

## [open] 难度5
设 $X_1,X_2,\dots$ 独立同分布，$EX_1=0$，$\operatorname{Var}X_1=1$，$Z_n=\dfrac{X_1+\dots+X_n}{\sqrt n}$。由中心极限定理 $Z_n\xrightarrow{d}N(0,1)$。证明：$Z_n$ **不**依概率收敛于任何随机变量。

### 解析
用反证法。假设存在随机变量 $Z$ 使 $Z_n\xrightarrow{P}Z$。子列 $Z_{2n}$ 也依概率收敛于 $Z$，于是

$$Z_{2n}-Z_n\xrightarrow{P}0,$$

从而 $Z_{2n}-Z_n$ 依分布收敛于 $0$，其特征函数对每个 $t$ 应趋于 $1$。

另一方面，记 $S_n=X_1+\dots+X_n$，$U_n=\frac{S_{2n}-S_n}{\sqrt n}$。$U_n$ 只依赖 $X_{n+1},\dots,X_{2n}$，所以与 $Z_n$ 独立，并且与 $Z_n$ 同分布。直接计算，

$$Z_{2n}-Z_n=\frac{S_n+(S_{2n}-S_n)}{\sqrt{2n}}-\frac{S_n}{\sqrt n}=\left(\frac{1}{\sqrt2}-1\right)Z_n+\frac{1}{\sqrt2}U_n.$$

记 $\varphi_n$ 为 $Z_n$ 的特征函数。由中心极限定理和连续性定理，对每个实数 $s$ 有 $\varphi_n(s)\to e^{-s^2/2}$。由独立性，$Z_{2n}-Z_n$ 的特征函数为

$$\varphi_n\left(\left(\tfrac{1}{\sqrt2}-1\right)t\right)\varphi_n\left(\tfrac{t}{\sqrt2}\right)\longrightarrow\exp\left(-\frac{t^2}{2}\left[\left(1-\tfrac{1}{\sqrt2}\right)^2+\frac12\right]\right)=\exp\left(-\frac{(2-\sqrt2)\,t^2}{2}\right).$$

这是 $N(0,2-\sqrt2)$ 的特征函数，$t\ne0$ 时不等于 $1$。与上面的结论矛盾，所以 $Z_n$ 不依概率收敛。

这说明中心极限定理的收敛只能是“依分布”的：$Z_n$ 的分布稳定下来了，但 $Z_n$ 的值始终在随机游荡，$Z_{2n}$ 与 $Z_n$ 之间总隔着一个方差为 $2-\sqrt2$ 的随机量。
