---
id: g-prob-weak
summary: 度量空间上概率测度的弱收敛：Portmanteau 定理、胎紧性与 Prokhorov 定理。
---

# 直觉

点质量 $\delta_{1/n}$ 显然应该“收敛”到 $\delta_0$。可是如果逐个集合地比较，$\delta_{1/n}(\{0\})=0$ 而 $\delta_0(\{0\})=1$；按全变差距离，$\delta_{1/n}$ 与 $\delta_0$ 的距离恒为 $1$。要让这种“质量位置的微小移动”算作收敛，就不能用集合去测试，而要用**连续函数**去测试：$\int f\,\dd\delta_{1/n}=f(\tfrac1n)\to f(0)$。这就是弱收敛。本科学过的“依分布收敛只要求分布函数在连续点收敛”，正是同一现象在 $\R$ 上的表现。

为什么要在一般度量空间上讲？因为现代概率论关心的随机对象常常是一整条轨道、一个随机测度、一个随机图的极限。Donsker 定理说“随机游走的折线依分布收敛到布朗运动”，这里的随机变量取值于函数空间 $C[0,1]$，分布函数无从谈起，只能用连续泛函来定义收敛。

弱收敛还有一个新的障碍：质量可能逃到无穷远。$N(n,1)$ 的每一个都是概率测度，但没有任何子列收敛到概率测度。**胎紧性**正是“质量不逃逸”的精确表述，Prokhorov 定理说它等价于弱拓扑下的相对紧性。于是证明弱收敛有了标准的两步走：先证胎紧（存在收敛子列），再证极限唯一（所有子列极限相同）。

# 讲解

## 定义

设 $(S,d)$ 是度量空间，$\mathcal B(S)$ 是 Borel σ-代数，$\mu_n,\mu$ 是其上的概率测度。称 $\mu_n$ **弱收敛**到 $\mu$，记作 $\mu_n\Rightarrow\mu$，如果对每个有界连续函数 $f\in C_b(S)$，

$$\int_Sf\,\dd\mu_n\to\int_Sf\,\dd\mu.$$

取值于 $S$ 的随机元 $X_n$ **依分布收敛**到 $X$（$X_n\Rightarrow X$），指它们的分布弱收敛，即 $Ef(X_n)\to Ef(X)$；$X_n$ 可以定义在不同的概率空间上。

从泛函分析看，概率测度是 $C_b(S)$ 上的连续线性泛函，这里的收敛是对偶空间里的弱* 收敛；“弱收敛”是概率论的习惯叫法。

## Portmanteau 定理

**定理** 下列条件等价：

1. $\mu_n\Rightarrow\mu$；
2. 对一切有界 Lipschitz 函数 $f$，$\int f\,\dd\mu_n\to\int f\,\dd\mu$；
3. 对一切闭集 $F$，$\limsup_n\mu_n(F)\le\mu(F)$；
4. 对一切开集 $G$，$\liminf_n\mu_n(G)\ge\mu(G)$；
5. 对一切 **$\mu$-连续集** $A$（即 $\mu(\partial A)=0$），$\mu_n(A)\to\mu(A)$。

记忆方法：极限过程中质量可以从外面“挤到”闭集的边界上，所以闭集在极限下只会变重；开集边界上的质量可能被“挤出去”，所以开集在极限下只会变轻。$\delta_{1/n}\Rightarrow\delta_0$ 中取 $F=\{0\}$、$G=(0,1)$ 即可看到两个不等式都可以严格。

证明梗概（2 ⇒ 3）：对闭集 $F$ 令 $f_k(x)=\big(1-k\,d(x,F)\big)^+$，它有界、Lipschitz，且 $f_k\downarrow\mathbf 1_F$。于是 $\limsup_n\mu_n(F)\le\lim_n\int f_k\,\dd\mu_n=\int f_k\,\dd\mu$，再令 $k\to\infty$。下图是 $F=[-1,1]$、$k=1,3$ 时的 $f_k$。

```plot
y = max(0, 1 - max(abs(x) - 1, 0))
y = max(0, 1 - 3 max(abs(x) - 1, 0))
x: -3, 3
y: -0.2, 1.3
```

（3 ⇔ 4）取补集。（3、4 ⇒ 5）$\mu(A^\circ)\le\liminf\mu_n(A)\le\limsup\mu_n(A)\le\mu(\bar A)$，两端相等。（5 ⇒ 1）用 $\mu$-连续的水平集把有界连续函数逼近成简单函数。

## 常用推论

- **连续映射定理**：若 $X_n\Rightarrow X$，$g:S\to S'$ 可测且不连续点集 $D_g$ 满足 $P(X\in D_g)=0$，则 $g(X_n)\Rightarrow g(X)$。
- **$\R$ 上的刻画**：$\mu_n\Rightarrow\mu$ $\Longleftrightarrow$ 分布函数 $F_n(x)\to F(x)$ 在 $F$ 的每个连续点成立（$(-\infty,x]$ 是 $\mu$-连续集当且仅当 $x$ 是连续点）$\Longleftrightarrow$ 特征函数逐点收敛（Lévy 连续性定理）。
- **与其他收敛的关系**：依概率收敛蕴含依分布收敛；极限是常数时反过来也对。
- **Slutsky 引理**：$X_n\Rightarrow X$，$Y_n\to c$ 依概率（$c$ 为常数），则 $X_n+Y_n\Rightarrow X+c$，$X_nY_n\Rightarrow cX$。
- **Skorokhod 表示定理**：若 $S$ 可分，$\mu_n\Rightarrow\mu$，则存在同一概率空间上的随机元 $Y_n\sim\mu_n$、$Y\sim\mu$，使 $Y_n\to Y$ 几乎必然成立。许多关于弱收敛的命题借此化为 a.s. 收敛的命题。
- **无界函数**：$X_n\Rightarrow X$ 且 $\{X_n\}$ 一致可积时，$EX_n\to EX$；没有一致可积性时一般只有 $E|X|\le\liminf E|X_n|$。

## 胎紧性与 Prokhorov 定理

**定义** 概率测度族 $\Pi$ 称为**胎紧的**（tight），如果对任意 $\varepsilon>0$，存在**紧集** $K$ 使 $\mu(K)\ge1-\varepsilon$ 对所有 $\mu\in\Pi$ 成立。

在 $\R^d$ 上，这就是 $\lim_{M\to\infty}\sup_{\mu\in\Pi}\mu(|x|>M)=0$。矩条件是常用的充分条件：若 $\sup_{\mu\in\Pi}\int|x|^p\,\dd\mu<\infty$（某个 $p>0$），由 Markov 不等式即得胎紧。完备可分度量空间上的单个概率测度总是胎紧的（Ulam 定理）。

**定理（Prokhorov）** 设 $\Pi$ 是度量空间 $S$ 上的一族概率测度。

1. 若 $\Pi$ 胎紧，则 $\Pi$ 相对紧：其中任何序列都有弱收敛的子列（极限是概率测度）。
2. 若 $S$ 完备可分（Polish），则反过来也成立：相对紧蕴含胎紧。

在 $\R$ 上，方向 1 就是 Helly 选择定理加上“极限不丢质量”：任何一列分布函数都有子列在连续点收敛到某个右连续不减函数 $F$，但可能 $F(+\infty)-F(-\infty)<1$；胎紧性恰好排除这种情况。

**证明弱收敛的标准模式**：

1. 证明 $\{\mu_n\}$ 胎紧，于是每个子列都有进一步的收敛子列；
2. 证明任何子列极限都等于同一个 $\mu$（在 $\R^d$ 上用特征函数；在 $C[0,1]$ 上用有限维分布，因为有限维柱集构成生成 Borel σ-代数的 π 系）；
3. 由“每个子列都有收敛到 $\mu$ 的子子列”推出 $\mu_n\Rightarrow\mu$。

在 $C[0,1]$ 上，有限维分布收敛**不**蕴含弱收敛，胎紧性（由 Arzelà–Ascoli 定理翻译为对连续模的一致控制）是实质性的条件。

## 度量化

在可分度量空间上，弱收敛可以由 Lévy–Prokhorov 度量或有界 Lipschitz 度量 $d_{BL}(\mu,\nu)=\sup\left\{\left|\int f\,\dd\mu-\int f\,\dd\nu\right|:\|f\|_\infty\le1,\ \mathrm{Lip}(f)\le1\right\}$ 度量化。全变差收敛严格强于弱收敛。

# 例题

## 例 1：离散均匀分布趋于 Lebesgue 测度

设 $\mu_n$ 是 $\{\frac1n,\frac2n,\dots,\frac nn\}$ 上的均匀分布，$\lambda$ 是 $[0,1]$ 上的 Lebesgue 测度。证明 $\mu_n\Rightarrow\lambda$，并说明 $\mu_n(A)\to\lambda(A)$ 对 $A=\Q\cap[0,1]$ 不成立，这与 Portmanteau 定理是否矛盾。

### 解

对 $f\in C_b(\R)$，$\int f\,\dd\mu_n=\frac1n\sum_{k=1}^nf\left(\frac kn\right)$ 是 $f$ 在 $[0,1]$ 上的 Riemann 和，连续函数 Riemann 可积，所以它收敛到 $\int_0^1f(x)\,\dd x=\int f\,\dd\lambda$。按定义 $\mu_n\Rightarrow\lambda$。

对 $A=\Q\cap[0,1]$：$\mu_n(A)=1$ 对一切 $n$ 成立，而 $\lambda(A)=0$。

不矛盾。Portmanteau 定理只保证对 $\lambda$-连续集收敛，而 $\partial A=[0,1]$，$\lambda(\partial A)=1\ne0$。对闭集 $\bar A=[0,1]$ 检验第 3 条：$\limsup\mu_n([0,1])=1\le\lambda([0,1])=1$，没有问题。

## 例 2：质量逃逸与胎紧性

讨论下列测度列的胎紧性与弱收敛性：(a) $\mu_n=N(n,1)$；(b) $\nu_n=\left(1-\frac1n\right)\delta_0+\frac1n\delta_n$。

### 解

(a) 对任意 $M$，$\mu_n([-M,M])\to0$（$n\to\infty$），所以不存在一个紧集同时装下所有 $\mu_n$ 的大部分质量，不胎紧。它的任何子列也不弱收敛到概率测度：若 $\mu_{n_k}\Rightarrow\mu$，取 $M$ 使 $\pm M$ 不是 $\mu$ 的原子且 $\mu((-M,M))>\frac12$，则应有 $\mu_{n_k}((-M,M))\to\mu((-M,M))>\frac12$，矛盾。

(b) 对 $\varepsilon>0$，取 $N>1/\varepsilon$，紧集 $K=[0,N]$ 满足：$n\le N$ 时 $\nu_n(K)=1$，$n>N$ 时 $\nu_n(K)=1-\frac1n>1-\varepsilon$。所以胎紧。对 $f\in C_b$，$\int f\,\dd\nu_n=\left(1-\frac1n\right)f(0)+\frac1nf(n)\to f(0)$（因为 $f$ 有界），故 $\nu_n\Rightarrow\delta_0$。

但是 $\int x\,\dd\nu_n=1$ 对所有 $n$ 成立，而 $\int x\,\dd\delta_0=0$：弱收敛不保证矩收敛。概率只有 $\frac1n$ 的那一小块质量跑到了 $n$ 处，对有界函数的积分没有影响，对无界函数 $f(x)=x$ 的积分却贡献了 $1$。这族测度胎紧但不一致可积。

## 例 3：极值的极限分布

设 $X_1,X_2,\dots$ 独立同分布，服从参数为 $1$ 的指数分布，$M_n=\max(X_1,\dots,X_n)$。证明 $M_n-\ln n$ 依分布收敛，并求极限分布。

### 解

对固定的 $x\in\R$，当 $n$ 足够大使 $x+\ln n>0$ 时，

$$P(M_n-\ln n\le x)=P(X_1\le x+\ln n)^n=\left(1-e^{-x-\ln n}\right)^n=\left(1-\frac{e^{-x}}{n}\right)^n\to\exp\left(-e^{-x}\right).$$

极限 $G(x)=\exp(-e^{-x})$ 是一个连续的分布函数（Gumbel 分布），分布函数在每一点都收敛，所以 $M_n-\ln n\Rightarrow G$。

注意这里没有用特征函数：对最大值，分布函数的乘积结构最方便。由连续映射定理还可得 $e^{-(M_n-\ln n)}=ne^{-M_n}\Rightarrow$ 参数为 $1$ 的指数分布。

# 易错点

- **弱收敛不是“对每个集合收敛”**。$\mu_n(A)\to\mu(A)$ 只对边界零测的集合保证成立；一般只有闭集的 $\limsup$ 不等式和开集的 $\liminf$ 不等式，方向不要记反。
- **测试函数必须有界**。$\mu_n\Rightarrow\mu$ 不蕴含均值、方差收敛，需要额外的一致可积性。
- **胎紧只给出收敛子列**，不给出整个序列收敛：$\delta_{(-1)^n}$ 胎紧但不收敛。还必须证明子列极限唯一。
- **边缘分别收敛不蕴含联合收敛**。$X_n\Rightarrow X$、$Y_n\Rightarrow Y$ 一般推不出 $X_n+Y_n\Rightarrow X+Y$；Slutsky 引理要求其中一个的极限是常数。
- **在函数空间里有限维分布收敛不够**。$C[0,1]$ 上还要验证胎紧，否则质量可能“逃逸”到振荡越来越剧烈的函数上。

# 题库

## [tf] 难度2
若 $\R$ 上的概率测度 $\mu_n\Rightarrow\mu$，则对每个 Borel 集 $A$ 都有 $\mu_n(A)\to\mu(A)$。

= 错

### 解析
取 $\mu_n=\delta_{1/n}$，$\mu=\delta_0$，$A=\{0\}$：$\mu_n(A)=0$ 而 $\mu(A)=1$。Portmanteau 定理只保证对 $\mu(\partial A)=0$ 的集合成立，这里 $\partial A=\{0\}$ 恰好承载了 $\mu$ 的全部质量。

## [fill] 难度2
设 $X_n\equiv\frac1n$（常数随机变量），$F_n$ 是 $X_n$ 的分布函数，即 $F_n(x)=P(X_n\le x)$。则 $\lim_{n\to\infty}F_n(0)=$ ____

= 0

### 解析
$F_n(0)=P(\frac1n\le0)=0$ 对所有 $n$ 成立，极限为 $0$。而极限分布 $\delta_0$ 的分布函数在 $0$ 处的值是 $F(0)=1$。$X_n\Rightarrow0$ 没有问题：$0$ 是 $F$ 的间断点，依分布收敛只要求在连续点处 $F_n(x)\to F(x)$。

## [choice] 难度2
设 $\mu_n\Rightarrow\mu$。下列结论中总成立的是

- ( ) 对任意闭集 $F$，$\liminf_n\mu_n(F)\ge\mu(F)$
- (x) 对任意闭集 $F$，$\limsup_n\mu_n(F)\le\mu(F)$
- ( ) 对任意开集 $G$，$\limsup_n\mu_n(G)\le\mu(G)$
- ( ) 对任意开集 $G$，$\lim_n\mu_n(G)=\mu(G)$

### 解析
这是 Portmanteau 定理：闭集取 $\limsup\le$，开集取 $\liminf\ge$。用 $\delta_{1/n}\Rightarrow\delta_0$ 可以同时否定其余三项。取闭集 $F=\{0\}$：$\mu_n(F)=0$ 而 $\mu(F)=1$，所以“闭集的 $\liminf\ge$”不成立。取开集 $G=(0,1)$：$n\ge2$ 时 $\mu_n(G)=1$ 而 $\mu(G)=0$，所以关于开集的“$\limsup\le$”和“极限相等”都不成立。

## [fill] 难度3
设 $\mu_n=\left(1-\frac1n\right)\delta_0+\frac1n\delta_n$。已知 $\mu_n\Rightarrow\delta_0$。则 $\lim_{n\to\infty}\displaystyle\int x\,\mu_n(\dd x)=$ ____

= 1

### 解析
$\int x\,\dd\mu_n=\left(1-\frac1n\right)\cdot0+\frac1n\cdot n=1$，极限是 $1$，而不是 $\int x\,\dd\delta_0=0$。$f(x)=x$ 无界，弱收敛对它不作保证。填 $0$ 的同学误以为弱收敛蕴含期望收敛。

## [multi] 难度3
下列 $\R$ 上的概率测度族中，胎紧的有

- (x) $\{N(0,\tfrac1n):n\ge1\}$
- ( ) $\{N(n,1):n\ge1\}$
- ( ) $\{[-n,n]\text{ 上的均匀分布}:n\ge1\}$
- (x) 所有满足 $\int|x|\,\dd\mu\le1$ 的概率测度 $\mu$

### 解析
$N(0,\frac1n)$ 的方差不超过 $1$，由 Chebyshev 不等式 $\mu_n(|x|>M)\le M^{-2}$，胎紧。满足 $\int|x|\,\dd\mu\le1$ 的测度由 Markov 不等式有 $\mu(|x|>M)\le\frac1M$，对整族一致，胎紧。$N(n,1)$ 的质量整体向 $+\infty$ 平移；$[-n,n]$ 上的均匀分布满足 $\mu_n([-M,M])=\frac Mn\to0$，质量向两侧摊薄。这两族都不胎紧。

## [choice] 难度3
下列命题中**错误**的是（各随机变量取值于 $\R$，同一个 $n$ 的 $X_n,Y_n$ 定义在同一概率空间上）

- ( ) 若 $X_n\Rightarrow X$，$Y_n$ 依概率收敛到常数 $c$，则 $X_n+Y_n\Rightarrow X+c$
- ( ) 若 $X_n\Rightarrow X$，$g$ 连续，则 $g(X_n)\Rightarrow g(X)$
- (x) 若 $X_n\Rightarrow X$，$Y_n\Rightarrow Y$，且 $X$ 与 $Y$ 独立，则 $X_n+Y_n\Rightarrow X+Y$
- ( ) 若 $X_n\Rightarrow c$（$c$ 为常数），则 $X_n$ 依概率收敛到 $c$

### 解析
反例：取 $Z\sim N(0,1)$，$X_n=Z$，$Y_n=-Z$。则 $X_n\Rightarrow N(0,1)$，$Y_n\Rightarrow N(0,1)$，取独立的 $X,Y\sim N(0,1)$，$X+Y\sim N(0,2)$；但 $X_n+Y_n\equiv0$。边缘分布收敛不能控制 $(X_n,Y_n)$ 的联合分布。其余三项分别是 Slutsky 引理、连续映射定理和“极限为常数时依分布收敛等价于依概率收敛”。

## [tf] 难度3
若 $\R$ 上的概率测度列 $\{\mu_n\}$ 是胎紧的，则 $\mu_n$ 弱收敛。

= 错

### 解析
$\mu_n=\delta_{(-1)^n}$ 全部集中在紧集 $[-1,1]$ 上，胎紧；但偶数项子列收敛到 $\delta_1$，奇数项子列收敛到 $\delta_{-1}$，整个序列不收敛。Prokhorov 定理只保证存在弱收敛的**子列**；要得到整个序列收敛，还需证明所有子列极限相同。

## [choice] 难度4
设 $U_1,U_2,\dots$ 独立同分布，服从 $(0,1)$ 上的均匀分布，$M_n=\max(U_1,\dots,U_n)$。则 $n(1-M_n)$ 依分布收敛到

- (x) 参数为 $1$ 的指数分布
- ( ) 标准正态分布
- ( ) 集中在 $0$ 的点质量 $\delta_0$
- ( ) $(0,1)$ 上的均匀分布

### 解析
对 $x>0$，当 $n>x$ 时 $P(n(1-M_n)>x)=P\left(M_n<1-\frac xn\right)=\left(1-\frac xn\right)^n\to e^{-x}$，这是参数为 $1$ 的指数分布的尾概率。$1-M_n$ 本身依概率趋于 $0$，但乘以正确的尺度 $n$ 后有非退化极限；选 $\delta_0$ 是没有注意到这个尺度。极值问题的尺度不是 $\sqrt n$，极限也不是正态分布。

## [open] 难度4
设 $c$ 是常数，实值随机变量 $X_n\Rightarrow c$。证明 $X_n$ 依概率收敛到 $c$，即对任意 $\varepsilon>0$，$P(|X_n-c|>\varepsilon)\to0$。

### 解析
固定 $\varepsilon>0$。集合 $F=\{x:|x-c|\ge\varepsilon\}$ 是闭集。由 Portmanteau 定理（闭集的 $\limsup$ 不等式），

$$\limsup_{n\to\infty}P(X_n\in F)\le\delta_c(F)=0,$$

因为 $c\notin F$。于是 $P(|X_n-c|>\varepsilon)\le P(X_n\in F)\to0$。

另一种不用 Portmanteau 定理的证法：取有界连续函数 $f(x)=\min(|x-c|,\varepsilon)$。由弱收敛的定义 $Ef(X_n)\to f(c)=0$。由 Markov 不等式，

$$P(|X_n-c|\ge\varepsilon)=P(f(X_n)\ge\varepsilon)\le\frac{Ef(X_n)}{\varepsilon}\to0.$$

注意：极限不是常数时结论不成立，甚至命题本身没有意义——依分布收敛的 $X_n$ 可以定义在不同的概率空间上。

## [open] 难度5
设 $\mu_n=N(m_n,\sigma_n^2)$（$\sigma_n>0$）。证明：$\{\mu_n\}$ 胎紧当且仅当 $\sup_n|m_n|<\infty$ 且 $\sup_n\sigma_n^2<\infty$。

### 解析
**充分性。** 设 $|m_n|\le m$，$\sigma_n^2\le s^2$。若 $X_n\sim\mu_n$，则 $EX_n^2=m_n^2+\sigma_n^2\le m^2+s^2$，由 Chebyshev 不等式 $\mu_n(|x|>M)\le\frac{m^2+s^2}{M^2}$，对 $n$ 一致地随 $M\to\infty$ 趋于 $0$，故胎紧。

**必要性。** 设胎紧，则存在 $K>0$ 使 $\mu_n([-K,K])\ge\frac34$ 对所有 $n$ 成立。

*均值有界。* 正态分布关于均值对称：若 $m_n>K$，则 $\mu_n([-K,K])\le\mu_n((-\infty,m_n))=\frac12<\frac34$；$m_n<-K$ 时同理。所以 $|m_n|\le K$ 对所有 $n$ 成立。

*方差有界。* $N(m_n,\sigma_n^2)$ 的密度不超过 $\frac{1}{\sigma_n\sqrt{2\pi}}$，所以

$$\frac34\le\mu_n([-K,K])\le\frac{2K}{\sigma_n\sqrt{2\pi}},$$

即 $\sigma_n\le\dfrac{8K}{3\sqrt{2\pi}}$ 对所有 $n$ 成立。

两个方向合起来即得结论。这个例子显示了质量逃逸的两种方式：整体平移（均值无界）与无限摊薄（方差无界）。
