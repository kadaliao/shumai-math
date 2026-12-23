---
id: g-prob-concentration
summary: 非渐近的尾概率界：次高斯变量、Hoeffding、Bernstein、McDiarmid 不等式与随机矩阵的范数。
---

# 直觉

大数定律与中心极限定理都是 $n\to\infty$ 的极限陈述。可是在机器学习、信号处理和算法分析里，$n$ 是一个给定的有限数，问题常常是：“样本量取多大，才能以 $99\%$ 的把握保证误差不超过 $\varepsilon$？”这需要对**每个固定的 $n$** 都成立、带明确常数的尾概率界。这就是集中不等式。

它们背后有一个统一的原理：**一个依赖于许多独立变量、但对其中任何一个都不太敏感的函数，几乎是常数**。样本均值是最简单的例子，但原理远不限于求和：把 $n$ 个球随机投进 $n$ 个箱子后的空箱数、随机图的色数、随机矩阵的最大奇异值，都高度集中在各自的期望附近，尽管它们不是独立项之和。

高维空间让这个现象更加醒目，也更反直觉。$\R^n$ 中的标准高斯向量，范数几乎恰好是 $\sqrt n$，涨落只有 $O(1)$：高维高斯分布实际上集中在一层薄薄的球壳上。两个独立的随机方向几乎正交。一个 $m\times n$ 的随机矩阵，其最大奇异值以极高的概率不超过 $\sqrt m+\sqrt n$ 的常数倍。这些事实是压缩感知、随机降维和现代统计学习理论的基础。

# 讲解

## 次高斯随机变量

矩母函数方法（Chernoff 方法）：$P(X\ge t)\le e^{-\lambda t}E\,e^{\lambda X}$，再对 $\lambda>0$ 优化。于是关键是控制矩母函数。

**定义** 均值为零的随机变量 $X$ 称为**次高斯的**，方差代理为 $\sigma^2$，如果对一切 $\lambda\in\R$，

$$E\,e^{\lambda X}\le e^{\lambda^2\sigma^2/2}.$$

由 Chernoff 方法（取 $\lambda=t/\sigma^2$）立刻得到 $P(X\ge t)\le e^{-t^2/(2\sigma^2)}$，双侧则乘以 $2$。

在差一个绝对常数的意义下，下列条件互相等价（$EX=0$）：(i) 矩母函数条件；(ii) 尾概率 $P(|X|\ge t)\le2e^{-t^2/K^2}$；(iii) 矩的增长 $\left(E|X|^p\right)^{1/p}\le K\sqrt p$；(iv) $E\,e^{X^2/K^2}\le2$。满足 (iv) 的最小 $K$ 称为 $\psi_2$ 范数 $\|X\|_{\psi_2}$。

基本性质：若 $X_i$ 独立、次高斯，方差代理为 $\sigma_i^2$，则 $\sum a_iX_i$ 次高斯，方差代理为 $\sum a_i^2\sigma_i^2$。例子：$N(0,\sigma^2)$（代理 $\sigma^2$）；Rademacher 变量 $\pm1$（代理 $1$，因为 $\cosh\lambda\le e^{\lambda^2/2}$）；一切有界变量。

## Hoeffding 不等式

**Hoeffding 引理** 若 $EX=0$ 且 $a\le X\le b$，则 $E\,e^{\lambda X}\le\exp\left(\dfrac{\lambda^2(b-a)^2}{8}\right)$，即 $X$ 次高斯，方差代理为 $\dfrac{(b-a)^2}{4}$。

证明梗概：由 $e^{\lambda x}$ 的凸性，在 $[a,b]$ 上它不超过连接两端点的弦，取期望后得到只依赖 $a,b$ 的函数 $e^{L(\lambda(b-a))}$；验证 $L(0)=L'(0)=0$、$L''\le\frac14$，由 Taylor 公式 $L(h)\le\frac{h^2}{8}$。

**定理（Hoeffding）** 设 $X_1,\dots,X_n$ 独立，$a_i\le X_i\le b_i$。则对 $t>0$，

$$P\left(\sum_{i=1}^n(X_i-EX_i)\ge t\right)\le\exp\left(-\frac{2t^2}{\sum_{i=1}^n(b_i-a_i)^2}\right).$$

对取值于 $[0,1]$ 的独立同分布样本，$P(|\bar X-\mu|\ge\varepsilon)\le2e^{-2n\varepsilon^2}$。

## 次指数变量与 Bernstein 不等式

Hoeffding 不等式只用到取值范围，不用方差。当方差远小于范围的平方时它很浪费。

**定理（Bernstein）** 设 $X_1,\dots,X_n$ 独立，$EX_i=0$，$|X_i|\le M$，$\sigma^2=\sum_i\operatorname{Var}(X_i)$。则

$$P\left(\sum_{i=1}^nX_i\ge t\right)\le\exp\left(-\frac{t^2}{2\left(\sigma^2+Mt/3\right)}\right).$$

它有两个区域：$t\ll\sigma^2/M$ 时指数约为 $-\frac{t^2}{2\sigma^2}$，是以**真实方差**为参数的高斯型尾；$t\gg\sigma^2/M$ 时指数约为 $-\frac{3t}{2M}$，是指数型尾。下图取 $\sigma^2=M=1$，画出 Bernstein 指数 $\frac{t^2}{2(1+t/3)}$ 以及两条参照线：高斯型的 $\frac{t^2}{2}$ 和线性的 $\frac{3t}{2}$。指数始终在两者下方，$t$ 小时贴着抛物线，$t$ 大时以斜率 $\frac32$ 线性增长（与直线 $\frac{3t}{2}$ 平行，相差趋于常数 $\frac92$）。

```plot
y = x^2/(2(1 + x/3))
y = x^2/2
y = 3x/2
x: 0, 8
y: 0, 12
```

这种“高斯加指数”的混合尾是**次指数**变量（$P(|X|\ge t)\le2e^{-t/K}$）之和的典型行为。次高斯变量的平方是次指数的，所以 $\chi^2$ 型的量 $\sum(g_i^2-1)$ 用 Bernstein 型不等式处理。

## 鞅方法：Azuma 与 McDiarmid

**Azuma–Hoeffding 不等式** 设 $(M_k)_{k\le n}$ 是鞅，$|M_k-M_{k-1}|\le c_k$。则 $P(M_n-M_0\ge t)\le\exp\left(-\dfrac{t^2}{2\sum_kc_k^2}\right)$。

证明：对 $E[e^{\lambda(M_k-M_{k-1})}\mid\mathcal F_{k-1}]$ 用（条件形式的）Hoeffding 引理，逐层取条件期望。

**定理（McDiarmid，有界差分不等式）** 设 $X_1,\dots,X_n$ 独立，函数 $f$ 满足**有界差分条件**：只改变第 $i$ 个自变量时，$f$ 的值至多改变 $c_i$。则

$$P\big(f(X_1,\dots,X_n)-Ef\ge t\big)\le\exp\left(-\frac{2t^2}{\sum_ic_i^2}\right).$$

证明：令 $M_k=E[f\mid X_1,\dots,X_k]$（Doob 鞅），$M_0=Ef$，$M_n=f$。由独立性和有界差分条件，给定 $X_1,\dots,X_{k-1}$ 时增量 $M_k-M_{k-1}$ 落在一个长度不超过 $c_k$ 的区间内，再用 Hoeffding 引理。取 $f=\sum x_i$ 就回到 Hoeffding 不等式。

## 高斯集中与高维几何

**定理（高斯集中）** 设 $g\sim N(0,I_n)$，$f:\R^n\to\R$ 是 $L$-Lipschitz 函数（关于欧氏距离）。则

$$P\big(|f(g)-Ef(g)|\ge t\big)\le2e^{-t^2/(2L^2)}.$$

界与维数 $n$ 无关。取 $f(x)=\|x\|_2$（$L=1$），并注意 $\sqrt n-1\le E\|g\|_2\le\sqrt n$：高斯向量的范数是 $\sqrt n+O(1)$。相对涨落 $O(n^{-1/2})$ 趋于零，这就是“薄球壳”现象。

## ε-网与随机矩阵的算子范数

矩阵的算子范数 $\|A\|=\max_{x\in S^{n-1}}\|Ax\|_2=s_1(A)$ 是对不可数多个方向取上确界。处理办法是离散化。

- **ε-网**：$\mathcal N\subset S^{n-1}$ 称为 ε-网，如果球面上每个点到 $\mathcal N$ 的距离不超过 $\varepsilon$。体积论证给出：存在基数不超过 $\left(1+\frac2\varepsilon\right)^n$ 的 ε-网。
- **离散化引理**：若 $\mathcal N$ 是 $S^{n-1}$ 的 ε-网（$\varepsilon<1$），则 $\|A\|\le\dfrac{1}{1-\varepsilon}\max_{x\in\mathcal N}\|Ax\|_2$。

**定理** 设 $A$ 是 $m\times n$ 随机矩阵，元素独立、均值为零、次高斯（$\psi_2$ 范数不超过 $K$）。则存在绝对常数 $C$，对任意 $t>0$，

$$\|A\|\le CK\left(\sqrt m+\sqrt n+t\right)\qquad\text{以至少 }1-2e^{-t^2}\text{ 的概率成立}.$$

证明三步：(1) 取 $S^{n-1}$ 和 $S^{m-1}$ 的 $\frac14$-网，各有至多 $9^n$、$9^m$ 个点，且 $\|A\|\le2\max\langle Ax,y\rangle$；(2) 对固定的 $x,y$，$\langle Ax,y\rangle=\sum_{i,j}A_{ij}x_jy_i$ 是独立次高斯变量的线性组合，系数平方和为 $1$，所以有 $e^{-cu^2/K^2}$ 型的尾；(3) 对 $9^{m+n}$ 对 $(x,y)$ 用并的界，取 $u\asymp K(\sqrt m+\sqrt n+t)$ 使指数压过网的大小。

对标准高斯矩阵有更精确的结论：$E\,s_1(A)\le\sqrt m+\sqrt n$，$E\,s_n(A)\ge\sqrt m-\sqrt n$（$m\ge n$）。因此“高瘦”的随机矩阵（$m\gg n$）满足 $\frac{1}{\sqrt m}A$ 近似等距，这是样本协方差矩阵估计和 Johnson–Lindenstrauss 随机降维的基础。$n\times n$ 的高斯方阵范数约为 $2\sqrt n$。

# 例题

## 例 1：Hoeffding 不等式与样本量

(a) 掷 $100$ 次均匀硬币，用 Hoeffding 不等式估计正面至少 $60$ 次的概率，并与精确值比较。(b) 对取值于 $[0,1]$ 的独立同分布观测，要以至少 $95\%$ 的概率保证 $|\bar X-\mu|<0.05$，Hoeffding 不等式要求多大的样本量？

### 解

(a) $X_i\in\{0,1\}$，$b_i-a_i=1$，$t=60-50=10$：

$$P(S_{100}-50\ge10)\le\exp\left(-\frac{2\cdot10^2}{100}\right)=e^{-2}\approx0.135.$$

精确的二项概率 $P(S_{100}\ge60)\approx0.0284$。界并不紧（差约 $5$ 倍），但它对任何有界分布、任何 $n$ 都成立，而且指数 $-2t^2/n$ 的形式是正确的：正态近似的指数是 $-\frac{t^2}{2\cdot n/4}=-\frac{2t^2}{n}$，完全一样。

(b) 需要 $2e^{-2n\varepsilon^2}\le0.05$，$\varepsilon=0.05$：

$$n\ge\frac{\ln40}{2\varepsilon^2}=\frac{3.689}{0.005}\approx737.8,$$

取 $n=738$。样本量按 $\varepsilon^{-2}$ 增长，对置信水平只有对数依赖：把 $95\%$ 提高到 $99.9\%$，只需把 $\ln40$ 换成 $\ln2000\approx7.6$，样本量大约翻一倍。

## 例 2：空箱数的集中

把 $n$ 个球独立、均匀地投入 $n$ 个箱子，$Z$ 为空箱的个数。求 $EZ$，并证明 $P(|Z-EZ|\ge t)\le2e^{-2t^2/n}$。

### 解

**期望。** 第 $j$ 个箱子为空的概率是 $\left(1-\frac1n\right)^n$，由期望的线性性 $EZ=n\left(1-\frac1n\right)^n\approx\frac ne$。

**为什么不能直接用 Hoeffding。** $Z=\sum_j\mathbf 1\{\text{箱 }j\text{ 空}\}$，但这些示性变量不独立（一个箱子空了，别的箱子就更可能有球）。

**用 McDiarmid。** 把 $Z$ 看成球的位置 $X_1,\dots,X_n$（独立，各自在 $\{1,\dots,n\}$ 上均匀）的函数 $Z=f(X_1,\dots,X_n)$。只移动一个球：它原来所在的箱子可能变空（空箱数 $+1$），新去的箱子可能由空变非空（空箱数 $-1$），两种变化即使同时发生也互相抵消，所以 $f$ 的值至多改变 $1$，$c_i=1$。McDiarmid 不等式对 $f$ 和 $-f$ 各用一次：

$$P(|Z-EZ|\ge t)\le2\exp\left(-\frac{2t^2}{\sum_ic_i^2}\right)=2e^{-2t^2/n}.$$

所以 $Z$ 的涨落是 $O(\sqrt n)$ 量级，而均值是 $\Theta(n)$：$Z/n$ 以指数小的例外概率接近 $\frac1e$。

## 例 3：离散化引理

设 $\mathcal N$ 是单位球面 $S^{n-1}$ 的 $\frac12$-网，$A$ 是 $m\times n$ 矩阵。证明 $\|A\|\le2\max_{x\in\mathcal N}\|Ax\|_2$。

### 解

取 $x^*\in S^{n-1}$ 使 $\|Ax^*\|_2=\|A\|$（球面紧，最大值可达）。由网的定义，存在 $x_0\in\mathcal N$ 使 $\|x^*-x_0\|_2\le\frac12$。由三角不等式和算子范数的定义，

$$\|A\|=\|Ax^*\|_2\le\|Ax_0\|_2+\|A(x^*-x_0)\|_2\le\max_{x\in\mathcal N}\|Ax\|_2+\tfrac12\|A\|.$$

移项得 $\frac12\|A\|\le\max_{x\in\mathcal N}\|Ax\|_2$。

论证的关键是右边再次出现了 $\|A\|$ 本身，并带着小于 $1$ 的系数，可以被左边“吸收”。同样的论证对一般的 $\varepsilon<1$ 给出系数 $\frac{1}{1-\varepsilon}$。这样，对不可数个方向的上确界被换成了对至多 $5^n$ 个方向的最大值，代价只是一个常数因子 $2$；而 $5^n$ 这样的指数个数，正好可以被次高斯尾 $e^{-cu^2}$ 在 $u\asymp\sqrt n$ 时压住。

# 易错点

- **Hoeffding 不等式的常数**：指数是 $-\dfrac{2t^2}{\sum(b_i-a_i)^2}$，分母是区间**长度**的平方和。对 $\pm1$ 变量长度是 $2$，指数为 $-\frac{t^2}{2n}$。
- **Hoeffding 不看方差，Bernstein 看**。稀有事件的示性变量（$p$ 很小）方差约为 $p$，远小于范围的平方，这时必须用 Bernstein 型不等式才能得到正确的量级。
- **次指数不是次高斯**。指数分布、$\chi^2$ 分布、Poisson 分布的尾比高斯尾重；它们的和在大偏离处只有指数型衰减。
- **McDiarmid 需要自变量独立**，并且有界差分条件要对**所有**取值组合成立（最坏情形），不是“典型情形”。
- **并的界配合网使用时要数清个数**。$S^{n-1}$ 的 ε-网大小是 $e^{O(n)}$，所以单点的尾概率必须小到 $e^{-Cn}$ 才够用，这正是结论中出现 $\sqrt n$ 项的原因。

# 题库

## [choice] 难度2
下列不等式中，对所有满足 $EX=0$、$a\le X\le b$ 的随机变量 $X$ 和所有 $\lambda\in\R$ 都成立的是

- ( ) $E\,e^{\lambda X}\le\exp\left(\dfrac{\lambda^2(b-a)^2}{16}\right)$
- (x) $E\,e^{\lambda X}\le\exp\left(\dfrac{\lambda^2(b-a)^2}{8}\right)$
- ( ) $E\,e^{\lambda X}\le\exp\left(\dfrac{\lambda^2(b-a)}{8}\right)$
- ( ) $E\,e^{\lambda X}\le\exp\left(\dfrac{\lambda^2(b^2-a^2)}{8}\right)$

### 解析
Hoeffding 引理：$E\,e^{\lambda X}\le e^{\lambda^2(b-a)^2/8}$，等价于方差代理为 $\frac{(b-a)^2}{4}$，这正是取值于 $[a,b]$ 的变量方差的最大可能值（两端点各半）。用 Rademacher 变量（$a=-1,b=1$，$E\,e^{\lambda X}=\cosh\lambda=1+\frac{\lambda^2}{2}+\cdots$）检验其余三项：分母为 $16$ 时右边是 $e^{\lambda^2/4}=1+\frac{\lambda^2}{4}+\cdots$，对小的 $\lambda$ 不成立，说明常数 $8$ 不能再改进；含 $b^2-a^2$ 的右边等于 $1$，而 $\cosh\lambda>1$；指数与 $b-a$ 的一次方成正比的写法量纲不对，把 $X$ 放大 $10$ 倍（取值 $\pm10$）即可看出它不成立。

## [fill] 难度3
设 $X_1,\dots,X_{200}$ 独立同分布，取值于 $[0,1]$，均值为 $\mu$。Hoeffding 不等式给出 $P(\bar X-\mu\ge0.1)\le e^{-c}$，其中 $c=$ ____

= 4

### 解析
$P(\bar X-\mu\ge\varepsilon)\le e^{-2n\varepsilon^2}$，$n=200$，$\varepsilon=0.1$：$c=2\times200\times0.01=4$。等价地，对和用 $t=n\varepsilon=20$：$\frac{2t^2}{n}=\frac{800}{200}=4$。

## [fill] 难度3
对取值于 $[0,1]$ 的独立同分布观测，由双侧 Hoeffding 不等式 $P(|\bar X-\mu|\ge\varepsilon)\le2e^{-2n\varepsilon^2}$，要使右边不超过 $0.05$（取 $\varepsilon=0.1$），所需的最小样本量 $n$ 是 ____

= 185

### 解析
$2e^{-2n\cdot0.01}\le0.05$ 等价于 $0.02n\ge\ln40\approx3.689$，即 $n\ge184.4$，取整得 $185$。与例题中 $\varepsilon=0.05$ 需要 $738$ 相比，精度要求放宽一倍，样本量减为约四分之一。

## [multi] 难度3
下列均值为零的随机变量中，是次高斯的有

- (x) Rademacher 变量（以概率各 $\frac12$ 取 $\pm1$）
- (x) $[-1,1]$ 上的均匀分布
- ( ) $X-1$，其中 $X$ 服从参数为 $1$ 的指数分布
- ( ) $g^2-1$，其中 $g\sim N(0,1)$

### 解析
有界变量都是次高斯的（Hoeffding 引理），Rademacher 变量和均匀分布属于此类。中心化的指数分布右尾为 $P(X-1\ge t)=e^{-(t+1)}$，只是指数衰减，比任何 $e^{-ct^2}$ 都重，不是次高斯的。$P(g^2-1\ge t)=P(|g|\ge\sqrt{t+1})\approx e^{-t/2}$，同样只是指数尾。这两个是次指数变量。

## [choice] 难度3
把 $n$ 个球独立均匀地投入 $n$ 个箱子，$Z$ 是空箱数。McDiarmid 不等式（每个球的位置改变至多使 $Z$ 改变 $1$）给出的单侧界 $P(Z-EZ\ge t)$ 是

- (x) $\exp\left(-\dfrac{2t^2}{n}\right)$
- ( ) $\exp\left(-\dfrac{2t^2}{n^2}\right)$
- ( ) $\exp\left(-2t^2\right)$
- ( ) $\exp\left(-\dfrac{t^2}{2n^2}\right)$

### 解析
McDiarmid 不等式：$P(f-Ef\ge t)\le\exp\left(-\frac{2t^2}{\sum c_i^2}\right)$，这里 $n$ 个自变量各有 $c_i=1$，$\sum c_i^2=n$。分母写成 $n^2$ 是把 $\sum c_i^2$ 错成了 $(\sum c_i)^2$——那样的界只在 $t\gtrsim n$ 时才有意义，没有抓住 $\sqrt n$ 量级的涨落；分母里没有 $n$ 则是忘了对 $n$ 个自变量求和。

## [tf] 难度3
设 $g\sim N(0,I_n)$。当 $n$ 很大时，$\|g\|_2$ 与 $\sqrt n$ 之差的典型大小是 $O(1)$ 量级，与 $n$ 无关。

= 对

### 解析
$f(x)=\|x\|_2$ 是 $1$-Lipschitz 的，高斯集中不等式给出 $P(|\|g\|_2-E\|g\|_2|\ge t)\le2e^{-t^2/2}$，与 $n$ 无关；又 $\sqrt n-1\le E\|g\|_2\le\sqrt n$。数值上 $\|g\|_2$ 的标准差约为 $\frac{1}{\sqrt2}\approx0.71$，对 $n=10$ 和 $n=10^5$ 几乎一样。容易误以为涨落是 $\sqrt n$ 量级——那是 $\|g\|_2^2$ 的涨落（$\chi^2_n$ 的标准差为 $\sqrt{2n}$），开方后除以 $2\sqrt n$ 就成了常数。

## [tf] 难度3
Hoeffding 不等式利用了各项的方差信息，因此当方差远小于取值范围的平方时，它比 Bernstein 不等式更紧。

= 错

### 解析
恰好相反。Hoeffding 不等式只用取值范围 $b_i-a_i$，相当于按最坏的方差 $\frac{(b-a)^2}{4}$ 来估计。Bernstein 不等式在指数中使用真实方差 $\sigma^2$，当 $\sigma^2\ll n(b-a)^2$ 时（例如 $p$ 很小的 Bernoulli 变量之和）在中等偏离范围内给出好得多的界。

## [choice] 难度4
设 $A$ 是 $n\times n$ 矩阵，元素独立同分布于 $N(0,1)$。当 $n$ 很大时，算子范数 $\|A\|$（最大奇异值）的典型大小约为

- ( ) $\sqrt n$
- (x) $2\sqrt n$
- ( ) $n$
- ( ) $\sqrt{n\ln n}$

### 解析
对 $m\times n$ 高斯矩阵 $E\,s_1(A)\le\sqrt m+\sqrt n$，且这个界渐近精确；方阵时为 $2\sqrt n$（数值上 $n=400$ 时 $\|A\|/\sqrt n\approx1.98$）。$\sqrt n$ 是单个列向量的范数，即固定一个方向 $x$ 时 $\|Ax\|_2$ 的大小，对所有方向取最大值后多出一个因子 $2$。$n$ 是 Frobenius 范数 $\left(\sum A_{ij}^2\right)^{1/2}$ 的量级。并的界若用得粗糙会多出 $\sqrt{\ln n}$ 因子，但 ε-网论证表明它并不存在。

## [fill] 难度4
体积论证表明 $S^{n-1}$ 存在基数不超过 $\left(1+\frac2\varepsilon\right)^n$ 的 ε-网。取 $\varepsilon=\frac12$ 时，这个上界是 $c^n$，其中 $c=$ ____

= 5

### 解析
$1+\frac{2}{1/2}=5$，所以 $\frac12$-网的大小不超过 $5^n$。论证：取一个极大的 ε-分离集 $\mathcal N$（两两距离大于 $\varepsilon$），它必是 ε-网；以各点为心、半径 $\frac\varepsilon2$ 的球互不相交，且都含于半径 $1+\frac\varepsilon2$ 的球内，比较体积得 $|\mathcal N|\left(\frac\varepsilon2\right)^n\le\left(1+\frac\varepsilon2\right)^n$。

## [open] 难度4
设 $X_1,\dots,X_n$ 独立，$EX_i=0$，$a_i\le X_i\le b_i$。利用 Hoeffding 引理证明：对 $t>0$，

$$P\left(\sum_{i=1}^nX_i\ge t\right)\le\exp\left(-\frac{2t^2}{\sum_{i=1}^n(b_i-a_i)^2}\right).$$

### 解析
记 $S=\sum_iX_i$，$V=\sum_i(b_i-a_i)^2$。对任意 $\lambda>0$，由 Markov 不等式，

$$P(S\ge t)=P\left(e^{\lambda S}\ge e^{\lambda t}\right)\le e^{-\lambda t}E\,e^{\lambda S}.$$

由独立性，$E\,e^{\lambda S}=\prod_iE\,e^{\lambda X_i}$。对每个因子用 Hoeffding 引理：

$$E\,e^{\lambda S}\le\prod_{i=1}^n\exp\left(\frac{\lambda^2(b_i-a_i)^2}{8}\right)=\exp\left(\frac{\lambda^2V}{8}\right).$$

于是 $P(S\ge t)\le\exp\left(-\lambda t+\frac{\lambda^2V}{8}\right)$ 对一切 $\lambda>0$ 成立。右边指数是 $\lambda$ 的二次函数，在 $\lambda=\frac{4t}{V}>0$ 处取最小值

$$-\frac{4t^2}{V}+\frac{16t^2}{V^2}\cdot\frac V8=-\frac{4t^2}{V}+\frac{2t^2}{V}=-\frac{2t^2}{V}.$$

所以 $P(S\ge t)\le e^{-2t^2/V}$。对 $-X_i$ 用同样的论证得下尾的界，合起来 $P(|S|\ge t)\le2e^{-2t^2/V}$。

## [open] 难度5
(1) 证明：若 $\mathcal N\subset S^{n-1}$ 是极大的 ε-分离集（任意两点距离大于 $\varepsilon$，且不能再添加点），则 $\mathcal N$ 是 ε-网，且 $|\mathcal N|\le\left(1+\frac2\varepsilon\right)^n$。(2) 设 $g\in\R^n$ 的分量独立同分布于 $N(0,1)$。利用 (1) 和一维高斯尾界 $P(Z\ge u)\le e^{-u^2/2}$，证明 $P\left(\|g\|_2\ge2\sqrt{2\ln5}\,\sqrt n+2t\right)\le e^{-t^2/2}$ 对 $t\ge0$ 成立。

### 解析
**(1)** *是 ε-网。* 若存在 $x\in S^{n-1}$ 到 $\mathcal N$ 中每一点的距离都大于 $\varepsilon$，则 $\mathcal N\cup\{x\}$ 仍是 ε-分离的，与极大性矛盾。

*基数。* 以 $\mathcal N$ 中各点为心、半径 $\frac\varepsilon2$ 的闭球两两内部不相交（两心距离大于 $\varepsilon$），且都包含在以原点为心、半径 $1+\frac\varepsilon2$ 的球内。$\R^n$ 中半径 $r$ 的球体积为 $r^n\omega_n$，比较体积：

$$|\mathcal N|\left(\frac\varepsilon2\right)^n\omega_n\le\left(1+\frac\varepsilon2\right)^n\omega_n,\qquad|\mathcal N|\le\left(\frac{1+\varepsilon/2}{\varepsilon/2}\right)^n=\left(1+\frac2\varepsilon\right)^n.$$

**(2)** 取 $\varepsilon=\frac12$ 的网 $\mathcal N$，$|\mathcal N|\le5^n$。

*离散化。* $\|g\|_2=\max_{x\in S^{n-1}}\langle g,x\rangle$，在 $x^*=g/\|g\|_2$ 处达到。取 $x_0\in\mathcal N$ 使 $\|x^*-x_0\|_2\le\frac12$，则

$$\|g\|_2=\langle g,x_0\rangle+\langle g,x^*-x_0\rangle\le\max_{x\in\mathcal N}\langle g,x\rangle+\tfrac12\|g\|_2,$$

所以 $\|g\|_2\le2\max_{x\in\mathcal N}\langle g,x\rangle$。

*单点的尾。* 对固定的单位向量 $x$，$\langle g,x\rangle\sim N(0,1)$，$P(\langle g,x\rangle\ge u)\le e^{-u^2/2}$。

*并的界。* 取 $u=\sqrt{2\ln5}\sqrt n+t$。由 $u^2\ge2n\ln5+t^2$，

$$P\left(\max_{x\in\mathcal N}\langle g,x\rangle\ge u\right)\le5^ne^{-u^2/2}\le5^ne^{-n\ln5}e^{-t^2/2}=e^{-t^2/2}.$$

在补事件上 $\|g\|_2\le2u=2\sqrt{2\ln5}\sqrt n+2t$，即得结论。

评注：这个界给出 $\|g\|_2\le C\sqrt n$（$C=2\sqrt{2\ln5}\approx3.6$），量级正确，但常数远不如真实值 $1$。ε-网方法的价值不在常数，而在它对没有旋转不变性的一般次高斯向量、以及矩阵的算子范数同样有效。
