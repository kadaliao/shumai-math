---
id: u-prob-common
summary: 二项、泊松、几何、均匀、指数、正态、Γ 分布的定义与性质，以及它们之间的极限关系和特例关系。
---

# 直觉

现实里的随机现象千差万别，但产生随机性的“机制”翻来覆去就那么几种：做 $n$ 次独立试验，数成功了几次（二项分布）；一直试到第一次成功，数试了几次（几何分布）；稀有事件在一段时间里发生了几次（泊松分布）；一个随时可能发生的事件，要等多久才发生（指数分布）；大量微小的独立因素叠加在一起（正态分布）。认识一个分布，首先是认识它背后的机制和参数的含义，其次才是公式。

这些分布也不是互不相干的。二项分布里让 $n\to\infty$、$p\to0$ 而保持 $np$ 不变，就得到泊松分布；把几何分布的“每次试验”压缩到无穷短的时间间隔，就得到指数分布；把几个独立的指数等待时间加起来，就得到 Γ 分布。本节把这七个最常用的分布连同它们的“亲属关系”一次理清。

# 讲解

## 三个离散分布

**二项分布** $B(n,p)$：$n$ 次独立重复试验中成功的次数，

$$P(X=k)=\binom nk p^k(1-p)^{n-k},\quad k=0,1,\dots,n.$$

$n=1$ 时就是两点分布（Bernoulli 分布）。

**泊松分布** $P(\lambda)$（$\lambda>0$）：

$$P(X=k)=\frac{\lambda^k}{k!}e^{-\lambda},\quad k=0,1,2,\dots$$

由 $e^{\lambda}=\sum_{k\ge0}\frac{\lambda^k}{k!}$ 知这些概率之和为 $1$。它描述“单位时间内到达的电话数”“一页书上的印刷错误数”这类稀有事件的计数，$\lambda$ 是平均发生次数。

**几何分布** $Ge(p)$：独立重复试验中首次成功所需的试验次数，

$$P(X=k)=(1-p)^{k-1}p,\quad k=1,2,\dots$$

它最好用的形式是尾概率：$P(X>k)=(1-p)^k$（前 $k$ 次全失败）。

## 泊松定理：二项分布的极限

**定理**　设 $p_n\in(0,1)$ 且 $np_n\to\lambda>0$，则对每个固定的 $k$，

$$\lim_{n\to\infty}\binom nk p_n^k(1-p_n)^{n-k}=\frac{\lambda^k}{k!}e^{-\lambda}.$$

证明思路：记 $\lambda_n=np_n$，把左边改写成

$$\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\frac{\lambda_n^k}{k!}\cdot\left(1-\frac{\lambda_n}{n}\right)^{n}\cdot\left(1-\frac{\lambda_n}{n}\right)^{-k}.$$

$k$ 固定时第一、四个因子趋于 $1$，第二个趋于 $\frac{\lambda^k}{k!}$，第三个趋于 $e^{-\lambda}$。

用法：$n$ 很大、$p$ 很小时，$B(n,p)$ 的概率可以用 $P(np)$ 近似。这也解释了泊松分布为什么适合描述稀有事件：把时间切成 $n$ 小段，每段内事件发生的概率很小，各段近似独立。

## 四个连续分布

**均匀分布** $U(a,b)$：密度 $f(x)=\frac{1}{b-a}$（$a<x<b$），落在子区间内的概率正比于子区间长度。

**指数分布** $Exp(\lambda)$（$\lambda>0$）：

$$f(x)=\lambda e^{-\lambda x}\ (x>0),\qquad F(x)=1-e^{-\lambda x}\ (x>0),\qquad P(X>x)=e^{-\lambda x}.$$

$\lambda$ 是“速率”：$\lambda$ 越大，等待时间越短，平均等待时间是 $\frac1\lambda$。

**正态分布** $N(\mu,\sigma^2)$：

$$f(x)=\frac{1}{\sqrt{2\pi}\,\sigma}\exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right),\quad x\in\R.$$

$\mu$ 决定位置，$\sigma$ 决定胖瘦：密度的最大值是 $\frac{1}{\sqrt{2\pi}\sigma}$，$\sigma$ 越大曲线越矮越宽。$N(0,1)$ 称为标准正态分布，密度记作 $\varphi$，分布函数记作 $\Phi$，由对称性 $\Phi(-x)=1-\Phi(x)$。密度积分为 $1$ 依赖于 $\int_{-\infty}^{+\infty}e^{-x^2/2}\,\dd x=\sqrt{2\pi}$，这个积分要化成二重积分用极坐标来算。

```plot
y = exp(-x^2/2)/sqrt(2pi)
y = exp(-x^2/8)/(2sqrt(2pi))
y = exp(-(x-2)^2/2)/sqrt(2pi)
x: -6, 6
y: 0, 0.45
```

图中三条曲线依次是 $N(0,1)$、$N(0,4)$、$N(2,1)$ 的密度。

正态分布对线性变换封闭：若 $X\sim N(\mu,\sigma^2)$，$a\ne0$，则 $aX+b\sim N(a\mu+b,a^2\sigma^2)$。特别地，**标准化**变量 $Z=\frac{X-\mu}{\sigma}\sim N(0,1)$。这是因为

$$P(Z\le z)=P(X\le\mu+\sigma z)=\int_{-\infty}^{\mu+\sigma z}\frac{1}{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}\,\dd x=\int_{-\infty}^{z}\frac{1}{\sqrt{2\pi}}e^{-\frac{t^2}{2}}\,\dd t,$$

其中作了换元 $t=\frac{x-\mu}{\sigma}$。于是任何正态概率都归结为查 $\Phi$：

$$P(a<X\le b)=\Phi\left(\frac{b-\mu}{\sigma}\right)-\Phi\left(\frac{a-\mu}{\sigma}\right).$$

**Γ 分布** $\Gamma(\alpha,\lambda)$（形状参数 $\alpha>0$，速率参数 $\lambda>0$）：

$$f(x)=\frac{\lambda^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\lambda x},\quad x>0,$$

其中 $\Gamma(\alpha)=\int_0^{+\infty}x^{\alpha-1}e^{-x}\,\dd x$ 是 Γ 函数，满足 $\Gamma(\alpha+1)=\alpha\Gamma(\alpha)$，$\Gamma(n)=(n-1)!$，$\Gamma\left(\frac12\right)=\sqrt\pi$。

```plot
y = exp(-x)
y = x exp(-x)
y = x^2 exp(-x)/2
x: 0, 8
y: 0, 1
```

图中是 $\lambda=1$、$\alpha=1,2,3$ 的 Γ 密度：$\alpha=1$ 时就是指数分布，$\alpha$ 越大峰越靠右。

## 无记忆性

几何分布满足 $P(X>m+n\mid X>m)=\frac{(1-p)^{m+n}}{(1-p)^m}=P(X>n)$：已经失败了 $m$ 次，对今后还要等多久毫无影响。指数分布是它的连续版本：对任意 $s,t\ge0$，

$$P(X>s+t\mid X>s)=\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}=P(X>t).$$

反过来，取正整数值的无记忆分布只有几何分布，取正实数值的无记忆分布只有指数分布（见题库最后一题）。两者的联系还可以算出来：每隔 $\frac1n$ 秒做一次成功率为 $\frac{\lambda}{n}$ 的试验，首次成功的时刻 $T_n$ 满足 $P(T_n>t)=\left(1-\frac\lambda n\right)^{\lfloor nt\rfloor}\to e^{-\lambda t}$。

## 数字特征一览

离散型的期望与方差在高中已经学过；连续型的期望定义为 $\int xf(x)\,\dd x$，将在“期望、方差与协方差”一节系统讨论。这里先把结果列出备查。

| 分布 | 期望 | 方差 |
| --- | --- | --- |
| $B(n,p)$ | $np$ | $np(1-p)$ |
| $P(\lambda)$ | $\lambda$ | $\lambda$ |
| $Ge(p)$ | $\frac1p$ | $\frac{1-p}{p^2}$ |
| $U(a,b)$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ |
| $Exp(\lambda)$ | $\frac1\lambda$ | $\frac1{\lambda^2}$ |
| $N(\mu,\sigma^2)$ | $\mu$ | $\sigma^2$ |
| $\Gamma(\alpha,\lambda)$ | $\frac\alpha\lambda$ | $\frac{\alpha}{\lambda^2}$ |

## 分布之间的关系

- **二项 → 泊松**：泊松定理，$n$ 大 $p$ 小时 $B(n,p)\approx P(np)$。
- **二项 → 正态**：$n$ 大而 $p$ 不太靠近 $0$ 或 $1$ 时，$B(n,p)\approx N(np,np(1-p))$（中心极限定理，后面证明）。
- **几何 ↔ 指数**：离散与连续的无记忆等待时间。
- **指数 ⊂ Γ**：$Exp(\lambda)=\Gamma(1,\lambda)$；$n$ 个独立的 $Exp(\lambda)$ 之和服从 $\Gamma(n,\lambda)$（证明见“随机变量函数的分布”）。
- **Γ → 卡方**：$\Gamma\left(\frac n2,\frac12\right)$ 就是统计中的 $\chi^2(n)$ 分布。
- **泊松 ↔ Γ**：对正整数 $n$，若 $X\sim\Gamma(n,\lambda)$，则 $P(X>t)=\sum_{k=0}^{n-1}\frac{(\lambda t)^k}{k!}e^{-\lambda t}$，右边正是 $P(\lambda t)$ 分布取值不超过 $n-1$ 的概率（对左边反复分部积分即可验证）。直观解释是：第 $n$ 个事件在时刻 $t$ 之后才来，等价于 $[0,t]$ 内到达的事件不足 $n$ 个。

# 例题

## 例 1：用泊松分布近似二项分布

一批产品的次品率为 $0.002$，从中独立抽取 $1000$ 件。求其中至少有 $2$ 件次品的概率。

### 解

次品数 $X\sim B(1000,0.002)$。精确值为

$$P(X\ge2)=1-0.998^{1000}-1000\times0.002\times0.998^{999}\approx0.5943.$$

$n$ 大 $p$ 小，用 $\lambda=np=2$ 的泊松分布近似：

$$P(X\ge2)\approx1-e^{-2}-2e^{-2}=1-3e^{-2}\approx0.5940.$$

两者只在小数点后第四位上有差别，而泊松近似几乎不用计算。

## 例 2：指数分布的无记忆性

某电子元件的寿命 $X$（小时）服从 $Exp(\lambda)$，$\lambda=0.001$。(1) 求它能工作 $1000$ 小时以上的概率；(2) 已知它已经正常工作了 $500$ 小时，求它还能再工作 $1000$ 小时以上的概率。

### 解

**(1)** $P(X>1000)=e^{-0.001\times1000}=e^{-1}\approx0.368$。

**(2)** 所求为条件概率

$$P(X>1500\mid X>500)=\frac{P(X>1500)}{P(X>500)}=\frac{e^{-1.5}}{e^{-0.5}}=e^{-1}\approx0.368.$$

与 (1) 的答案相同：用指数分布描述寿命，等于假设元件“永远年轻”，不会老化。如果实际元件会老化（越旧越容易坏），指数分布就不是合适的模型。

## 例 3：正态概率的标准化计算

某地成年男子的身高 $X$（厘米）服从 $N(170,6^2)$。已知 $\Phi(1)=0.8413$，$\Phi(2)=0.9772$，求 $P(164<X\le182)$。

### 解

标准化：$\frac{164-170}{6}=-1$，$\frac{182-170}{6}=2$。所以

$$P(164<X\le182)=\Phi(2)-\Phi(-1)=\Phi(2)-\left(1-\Phi(1)\right)=0.9772+0.8413-1=0.8185.$$

注意两点：除的是标准差 $6$ 而不是方差 $36$；$\Phi(-1)$ 要用对称性 $\Phi(-x)=1-\Phi(x)$ 换成 $\Phi(1)$ 再查表。

# 易错点

- $N(\mu,\sigma^2)$ 的第二个参数是**方差**。标准化时要除以 $\sigma$，不是 $\sigma^2$；看到 $N(1,4)$ 要想到 $\sigma=2$。
- 指数分布和 Γ 分布的参数有两种写法：本课程用速率 $\lambda$（平均值为 $\frac1\lambda$）；有的教材和软件用尺度参数 $\theta=\frac1\lambda$。套公式前先确认参数的含义。
- 几何分布也有两种定义：“首次成功所需的试验次数”（从 $1$ 取起）和“首次成功前失败的次数”（从 $0$ 取起），期望相差 $1$。
- 滥用泊松近似。它要求 $n$ 大且 $p$ 小；$p$ 不小时（如 $p=0.4$）应当用正态近似。
- 误解无记忆性。它说的是“已等了 $s$ 之后，剩余等待时间的条件分布与原分布相同”，并不是说 $\{X>s+t\}$ 与 $\{X>s\}$ 两个事件独立。

# 题库

## [tf] 难度1
指数分布 $Exp(\lambda)$ 是 Γ 分布 $\Gamma(\alpha,\lambda)$ 在 $\alpha=1$ 时的特例。

= 对

### 解析
在 Γ 密度 $\frac{\lambda^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\lambda x}$ 中令 $\alpha=1$，由 $\Gamma(1)=1$ 得 $\lambda e^{-\lambda x}$，正是指数分布的密度。

## [tf] 难度2
正态分布 $N(\mu,\sigma^2)$ 的密度函数的最大值随 $\sigma$ 的增大而增大。

= 错

### 解析
密度在 $x=\mu$ 处取最大值 $\frac{1}{\sqrt{2\pi}\sigma}$，它随 $\sigma$ 增大而**减小**。曲线下的面积恒为 $1$，$\sigma$ 越大曲线越宽，峰就必须越矮。

## [fill] 难度2
独立重复地做一个试验，每次成功的概率为 $\frac13$。记 $X$ 为首次成功所需的试验次数，则 $P(X>3)=$ ____

= 8/27

### 解析
$X>3$ 等价于前 $3$ 次全部失败，概率为 $\left(\frac23\right)^3=\frac{8}{27}$。几何分布的尾概率 $P(X>k)=(1-p)^k$ 比逐项相加方便得多。

## [choice] 难度2
设 $X\sim N(1,4)$，则 $P(X>3)$ 等于

- (x) $1-\Phi(1)$
- ( ) $1-\Phi(2)$
- ( ) $1-\Phi\left(\frac12\right)$
- ( ) $\Phi(1)$

### 解析
方差为 $4$，标准差 $\sigma=2$。$P(X>3)=P\left(\frac{X-1}{2}>\frac{3-1}{2}\right)=1-\Phi(1)$。选 $1-\Phi\left(\frac12\right)$ 是误除以方差 $4$；选 $1-\Phi(2)$ 是只减了均值没有除以标准差。

## [fill] 难度3
某种灯泡的寿命 $X$（小时）服从指数分布，且 $P(X>100)=0.8$。则 $P(X>300\mid X>100)=$ ____

= 0.64

### 解析
由无记忆性，$P(X>300\mid X>100)=P(X>200)$。而 $P(X>200)=e^{-200\lambda}=\left(e^{-100\lambda}\right)^2=0.8^2=0.64$。不需要解出 $\lambda$。

## [multi] 难度3
下列说法中正确的有

- (x) 若 $X\sim B(n,p)$，$n$ 很大、$p$ 很小而 $np=\lambda$ 大小适中，则 $X$ 近似服从 $P(\lambda)$
- (x) 若 $X\sim N(\mu,\sigma^2)$，$a\ne0$，则 $aX+b\sim N(a\mu+b,a^2\sigma^2)$
- (x) 几何分布具有无记忆性：$P(X>m+n\mid X>m)=P(X>n)$
- ( ) 若 $X\sim Exp(\lambda)$，则 $2X\sim Exp(2\lambda)$

### 解析
三个正确的说法分别是泊松定理、正态分布对线性变换的封闭性、几何分布的无记忆性。“$2X\sim Exp(2\lambda)$”是错的：$P(2X>t)=P\left(X>\frac t2\right)=e^{-\lambda t/2}$，所以 $2X\sim Exp\left(\frac\lambda2\right)$。把随机变量放大 $2$ 倍，平均值变成 $2$ 倍，速率应当减半而不是加倍。

## [choice] 难度4
设 $X\sim\Gamma(2,1)$，即密度为 $f(x)=xe^{-x}$（$x>0$）。则 $P(X>1)$ 等于

- ( ) $e^{-1}$
- (x) $2e^{-1}$
- ( ) $1-2e^{-1}$
- ( ) $1-e^{-1}$

### 解析
分部积分：$\int_1^{+\infty}xe^{-x}\,\dd x=\left[-xe^{-x}\right]_1^{+\infty}+\int_1^{+\infty}e^{-x}\,\dd x=e^{-1}+e^{-1}=2e^{-1}$。也可以用泊松与 Γ 的关系：$P(X>1)$ 等于 $P(1)$ 分布取值不超过 $1$ 的概率 $e^{-1}(1+1)$。$1-2e^{-1}$ 是 $P(X\le1)$；$e^{-1}$ 是把 $X$ 错当成 $Exp(1)$。

## [open] 难度4
证明泊松定理：设 $p_n\in(0,1)$，$np_n\to\lambda>0$（$n\to\infty$），则对每个固定的非负整数 $k$，

$$\lim_{n\to\infty}\binom nk p_n^k(1-p_n)^{n-k}=\frac{\lambda^k}{k!}e^{-\lambda}.$$

### 解析
记 $\lambda_n=np_n$，则 $p_n=\frac{\lambda_n}{n}$，$\lambda_n\to\lambda$。当 $n\ge k$ 时，

$$\binom nk p_n^k(1-p_n)^{n-k}=\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\frac{\lambda_n^k}{k!}\cdot\left(1-\frac{\lambda_n}{n}\right)^{n}\cdot\left(1-\frac{\lambda_n}{n}\right)^{-k}.$$

逐个因子取极限（$k$ 固定）：

- $\frac{n(n-1)\cdots(n-k+1)}{n^k}=\prod_{j=0}^{k-1}\left(1-\frac jn\right)\to1$；
- $\frac{\lambda_n^k}{k!}\to\frac{\lambda^k}{k!}$；
- $\left(1-\frac{\lambda_n}{n}\right)^{-k}\to1$，因为 $\frac{\lambda_n}{n}\to0$；
- $\left(1-\frac{\lambda_n}{n}\right)^n\to e^{-\lambda}$。这是因为 $n\ln\left(1-\frac{\lambda_n}{n}\right)=-\lambda_n+n\cdot O\left(\frac{\lambda_n^2}{n^2}\right)\to-\lambda$，这里用到 $\ln(1-x)=-x+O(x^2)$（$x\to0$）以及 $\lambda_n$ 有界。

四个极限相乘即得结论。

## [open] 难度5
设随机变量 $X$ 满足 $P(X>0)=1$，并且对任意 $s,t\ge0$ 有

$$P(X>s+t)=P(X>s)\,P(X>t).$$

证明存在 $\lambda>0$，使得 $P(X>t)=e^{-\lambda t}$（$t\ge0$），即 $X\sim Exp(\lambda)$。

### 解析
记 $G(t)=P(X>t)=1-F(t)$（$t\ge0$）。$G$ 单调不增、右连续，$G(0)=1$，$G(t)\to0$（$t\to+\infty$），并且 $G(s+t)=G(s)G(t)$。

**第一步：$0<G(1)<1$。** 记 $a=G(1)$。由函数方程，$a=G\left(\frac1n\right)^n$，$G(n)=a^n$。若 $a=0$，则 $G\left(\frac1n\right)=0$ 对一切 $n$ 成立，由右连续性 $G(0)=\lim G\left(\frac1n\right)=0$，与 $G(0)=1$ 矛盾。若 $a=1$，则 $G(n)=1$ 对一切 $n$ 成立，与 $G(t)\to0$ 矛盾。所以 $0<a<1$，令 $\lambda=-\ln a>0$。

**第二步：有理点。** 对正整数 $m,n$，$G\left(\frac1n\right)\ge0$ 且 $G\left(\frac1n\right)^n=a$，所以 $G\left(\frac1n\right)=a^{1/n}$，进而 $G\left(\frac mn\right)=G\left(\frac1n\right)^m=a^{m/n}$。即对一切正有理数 $q$，$G(q)=a^q=e^{-\lambda q}$。

**第三步：实数点。** 任取实数 $t>0$，取有理数列 $q_k\downarrow t$。由 $G$ 的右连续性和指数函数的连续性，

$$G(t)=\lim_{k\to\infty}G(q_k)=\lim_{k\to\infty}e^{-\lambda q_k}=e^{-\lambda t}.$$

于是 $F(t)=1-e^{-\lambda t}$（$t\ge0$），$X\sim Exp(\lambda)$。证明中真正起作用的是函数方程加上分布函数的右连续性（或单调性），这正是 Cauchy 函数方程的标准解法。
