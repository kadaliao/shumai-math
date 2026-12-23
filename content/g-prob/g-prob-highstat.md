---
id: g-prob-highstat
summary: 极大似然估计的渐近正态性、局部渐近正态（LAN）理论，以及证明极小极大下界的方法。
---

# 直觉

本科统计课告诉我们：无偏估计的方差不小于 Cramér–Rao 下界 $\frac{1}{nI(\theta)}$，而极大似然估计（MLE）“渐近地达到”这个下界。但细究起来有两个漏洞。其一，MLE 一般是有偏的，Cramér–Rao 不等式并不约束它；有偏估计完全可以在某些点比下界更好。其二，Hodges 给出过一个估计量，它在每一点的渐近方差都不超过 MLE，在 $\theta=0$ 处甚至为零——“MLE 渐近最优”的朴素说法是错的。

Le Cam 的回答是把视角从“固定一个 $\theta$、令 $n\to\infty$”改为**局部**的：在真值周围 $\frac{1}{\sqrt n}$ 尺度的邻域里，统计问题整体上看起来像“从一次正态观测中估计均值”这个最简单的问题。这个性质叫局部渐近正态（LAN）。在局部一致的意义下，没有估计量能胜过 $N(0,I^{-1})$ 这个极限，Hodges 式的“超有效”必然在邻近的参数处付出代价。

另一条线索是**极小极大**：不谈渐近，直接问“最坏情形下最好的估计量能做到多好”。上界靠构造一个具体的估计量；下界必须对**所有**估计量成立，难得多。标准做法是把估计问题化为检验问题：如果两个参数相距较远、对应的数据分布却难以区分，那么任何估计量至少在其中一个参数上要犯大错。这套方法同样适用于非参数和高维问题，给出 $n^{-2\beta/(2\beta+1)}$ 这类不同于参数速率 $n^{-1}$ 的最优速率。

# 讲解

## MLE 的渐近正态性

设 $X_1,\dots,X_n$ 独立同分布，密度 $p_\theta$，$\theta\in\Theta\subset\R$（多维类似）。记**得分函数** $s_\theta(x)=\partial_\theta\ln p_\theta(x)$，**Fisher 信息** $I(\theta)=E_\theta[s_\theta(X)^2]$。在正则条件下 $E_\theta s_\theta=0$，$I(\theta)=-E_\theta[\partial_\theta s_\theta]$。

**定理** 设真值 $\theta_0$ 是 $\Theta$ 的内点，并且：(1) 模型可识别，支撑不依赖 $\theta$；(2) $\ln p_\theta(x)$ 关于 $\theta$ 三次连续可微，三阶导数在 $\theta_0$ 的邻域内被一个可积函数 $M(x)$ 控制；(3) 可以在积分号下求导两次，且 $0<I(\theta_0)<\infty$；(4) $\hat\theta_n$ 是似然方程 $\sum_is_\theta(X_i)=0$ 的相合根。则

$$\sqrt n\,(\hat\theta_n-\theta_0)\Rightarrow N\left(0,\ I(\theta_0)^{-1}\right).$$

证明梗概：在 $\theta_0$ 处对似然方程作 Taylor 展开，

$$0=\frac{1}{\sqrt n}\sum_is_{\hat\theta_n}(X_i)=\underbrace{\frac{1}{\sqrt n}\sum_is_{\theta_0}(X_i)}_{\Rightarrow N(0,I(\theta_0))}+\underbrace{\left[\frac1n\sum_i\partial_\theta s_{\theta_0}(X_i)+o_P(1)\right]}_{\to-I(\theta_0)}\sqrt n\,(\hat\theta_n-\theta_0).$$

第一项用中心极限定理，方括号用大数定律（余项由条件 (2) 和相合性控制），再由 Slutsky 引理得结论。副产品是**渐近线性表示**

$$\sqrt n\,(\hat\theta_n-\theta_0)=I(\theta_0)^{-1}\frac{1}{\sqrt n}\sum_is_{\theta_0}(X_i)+o_P(1).$$

**Delta 方法**：若 $\sqrt n(T_n-\theta)\Rightarrow N(0,\sigma^2)$，$g$ 在 $\theta$ 处可微，则 $\sqrt n\big(g(T_n)-g(\theta)\big)\Rightarrow N\left(0,g'(\theta)^2\sigma^2\right)$。因此 MLE 的渐近有效性在光滑重参数化下保持。

正则条件不是摆设：对 $(0,\theta)$ 上的均匀分布，支撑依赖参数，MLE 是 $\max_iX_i$，收敛速率是 $n^{-1}$ 而不是 $n^{-1/2}$，极限分布是指数分布而不是正态分布。

## 超有效性：Hodges 的例子

对 $N(\theta,1)$ 模型，令

$$\hat\theta^H_n=\begin{cases}\bar X_n,&|\bar X_n|\ge n^{-1/4},\\0,&|\bar X_n|<n^{-1/4}.\end{cases}$$

则 $\theta\ne0$ 时 $\sqrt n(\hat\theta^H_n-\theta)\Rightarrow N(0,1)$，$\theta=0$ 时 $\sqrt n\,\hat\theta^H_n\to0$：它处处不差于 $\bar X_n$，在 $0$ 处严格更好（“超有效”）。但这是假象：在 $\theta_n=n^{-1/4}$ 处，$n\,E_{\theta_n}(\hat\theta^H_n-\theta_n)^2\to\infty$。逐点的渐近方差不能反映估计量在有限样本下的行为。Le Cam 证明了超有效点的集合必为 Lebesgue 零测集。

## 局部渐近正态（LAN）

**定义** 称模型在 $\theta_0$ 处**局部渐近正态**，如果对每个 $h\in\R$，

$$\ln\prod_{i=1}^n\frac{p_{\theta_0+h/\sqrt n}(X_i)}{p_{\theta_0}(X_i)}=h\Delta_n-\tfrac12h^2I(\theta_0)+o_{P_{\theta_0}}(1),\qquad\Delta_n=\frac{1}{\sqrt n}\sum_is_{\theta_0}(X_i)\Rightarrow N(0,I(\theta_0)).$$

光滑模型都满足 LAN（充分条件是“均方可微”，比逐点三次可微弱得多）。

**含义** 考虑只观测一个 $Y\sim N(h,I^{-1})$ 的“高斯位移实验”。它的对数似然比是 $\ln\frac{\dd N(h,I^{-1})}{\dd N(0,I^{-1})}(Y)=h\cdot IY-\frac12h^2I$，其中 $IY\sim N(0,I)$（$h=0$ 时）。这与 LAN 展开的形式完全相同。所以在 $\theta_0+h/\sqrt n$ 这个局部参数化下，$n$ 个观测的实验渐近等价于“观测一个 $N(h,I(\theta_0)^{-1})$ 变量来估计 $h$”。

由此得到渐近最优性的正确表述：

- **卷积定理（Hájek）**：正则估计量（极限分布在局部扰动下不变）的极限分布必为 $N(0,I^{-1})*M$，即至少与 $N(0,I^{-1})$ 一样分散。
- **局部渐近极小极大定理（Hájek–Le Cam）**：对任意估计量序列 $T_n$ 和碗形损失 $\ell$（如 $\ell(u)=u^2$），

$$\lim_{c\to\infty}\liminf_{n\to\infty}\sup_{|h|\le c}E_{\theta_0+h/\sqrt n}\,\ell\Big(\sqrt n\big(T_n-\theta_0-\tfrac{h}{\sqrt n}\big)\Big)\ge E\,\ell(Z),\qquad Z\sim N\left(0,I(\theta_0)^{-1}\right).$$

在适当的正则条件下 MLE 达到这个下界；而对平方损失，Hodges 估计量在 $\theta_0=0$ 处的左边是 $+\infty$。

## 极小极大风险与下界方法

对损失 $\ell$ 和参数空间 $\Theta$，**极小极大风险**为

$$R_n^*=\inf_{\hat\theta}\sup_{\theta\in\Theta}E_\theta\,\ell(\hat\theta,\theta).$$

上界：给出一个估计量并算出最坏风险。下界有三种基本手段。

**(1) Bayes 风险。** 对任意先验 $\pi$，$\sup_\theta E_\theta\ell\ge\int E_\theta\ell\,\pi(\dd\theta)$，所以 $R_n^*$ 不小于任何先验下的 Bayes 风险。对 $N(\theta,\sigma^2)$ 均值取先验 $N(0,\tau^2)$ 并令 $\tau\to\infty$，得 $R_n^*\ge\frac{\sigma^2}{n}$，故样本均值是极小极大的。

**(2) Le Cam 两点法。** 记全变差距离 $\mathrm{TV}(P,Q)=\sup_A|P(A)-Q(A)|$，Kullback–Leibler 散度 $\mathrm{KL}(P\|Q)=\int\ln\frac{\dd P}{\dd Q}\,\dd P$。若 $|\theta_0-\theta_1|\ge2\delta$，则对任意估计量

$$\max_{j\in\{0,1\}}E_{\theta_j}(\hat\theta-\theta_j)^2\ge\frac{\delta^2}{2}\Big(1-\mathrm{TV}\big(P^n_{\theta_0},P^n_{\theta_1}\big)\Big).$$

全变差距离用 **Pinsker 不等式** $\mathrm{TV}\le\sqrt{\mathrm{KL}/2}$ 和乘积测度的可加性 $\mathrm{KL}(P^n\|Q^n)=n\,\mathrm{KL}(P\|Q)$ 控制。配方：选两个参数，间距 $2\delta$ 尽量大，同时保持 $n\,\mathrm{KL}\lesssim1$。光滑参数模型中 $\mathrm{KL}(P_\theta\|P_{\theta+u})\approx\frac12I(\theta)u^2$，于是 $\delta\asymp(nI)^{-1/2}$，下界为 $\frac{c}{nI(\theta)}$，与 Cramér–Rao 的量级一致，但对一切估计量成立。

**(3) Fano 方法。** 取 $M$ 个两两相距至少 $2\delta$ 的参数 $\theta_1,\dots,\theta_M$。若任意两个对应分布满足 $\mathrm{KL}(P_j\|P_k)\le\kappa$，则任何检验 $\psi$ 满足

$$\max_jP_j(\psi\ne j)\ge1-\frac{\kappa+\ln2}{\ln M}.$$

当参数空间“很大”（高维、非参数）时，可以放进指数多个分得开的假设，两点法不够用，Fano 方法才能给出正确的速率。

| 问题（平方损失） | 极小极大速率 |
| --- | --- |
| $N(\theta,\sigma^2)$ 的均值，$n$ 个观测 | $\sigma^2/n$（精确） |
| $\R^d$ 中 $N(\theta,\sigma^2I_d)$ 的均值 | $\sigma^2d/n$（精确） |
| $\beta$-Hölder 光滑的回归函数或密度，一点处的值 | $n^{-2\beta/(2\beta+1)}$ |
| $\R^d$ 中 $s$-稀疏的正态均值 | $\sigma^2s\ln(d/s)/n$（量级） |

非参数速率来自偏差与方差的平衡：窗宽为 $h$ 的局部平均，偏差约 $h^\beta$，方差约 $\frac{1}{nh}$。下图是 $\beta=1$、$n=100$ 时的均方误差 $h^2+\frac{1}{nh}$（上方曲线）及其两个组成部分，最小值在 $h\asymp n^{-1/3}$ 处取到，量级为 $n^{-2/3}$。

```plot
y = x^2 + 0.01/x
y = x^2
y = 0.01/x
x: 0.03, 0.6
y: 0, 0.4
```

# 例题

## 例 1：指数分布的 MLE

设 $X_1,\dots,X_n$ 独立同分布，密度 $p_\lambda(x)=\lambda e^{-\lambda x}$（$x>0$）。求 MLE 及其渐近分布，并用 Delta 方法验证。

### 解

**MLE。** 对数似然 $\sum_i(\ln\lambda-\lambda X_i)$，求导得 $\frac n\lambda-\sum X_i=0$，$\hat\lambda=1/\bar X$。

**Fisher 信息。** $s_\lambda(x)=\frac1\lambda-x$，$\partial_\lambda s_\lambda=-\frac{1}{\lambda^2}$，所以 $I(\lambda)=\frac{1}{\lambda^2}$。也可由 $I=\operatorname{Var}(X)=\frac{1}{\lambda^2}$ 得到。

**渐近分布。** 由定理，$\sqrt n(\hat\lambda-\lambda)\Rightarrow N\left(0,I(\lambda)^{-1}\right)=N(0,\lambda^2)$。

**用 Delta 方法验证。** 中心极限定理：$\sqrt n\left(\bar X-\frac1\lambda\right)\Rightarrow N\left(0,\frac{1}{\lambda^2}\right)$。取 $g(x)=\frac1x$，$g'\left(\frac1\lambda\right)=-\lambda^2$，

$$\sqrt n\left(g(\bar X)-g(\tfrac1\lambda)\right)\Rightarrow N\left(0,\ \lambda^4\cdot\frac{1}{\lambda^2}\right)=N(0,\lambda^2),$$

与定理一致。由此得近似置信区间 $\hat\lambda\left(1\pm\frac{1.96}{\sqrt n}\right)$。注意 $\hat\lambda$ 是有偏的（$E\hat\lambda=\frac{n}{n-1}\lambda$），渐近正态性并不要求无偏。

## 例 2：正态模型恰好满足 LAN

设 $X_i\sim N(\theta,1)$ 独立同分布。计算 $\theta_0=0$ 处的局部对数似然比，并说明 Hodges 估计量为何不是“正则”的。

### 解

$$\ln\prod_{i=1}^n\frac{p_{h/\sqrt n}(X_i)}{p_0(X_i)}=\sum_i\left[-\tfrac12\left(X_i-\tfrac{h}{\sqrt n}\right)^2+\tfrac12X_i^2\right]=\frac{h}{\sqrt n}\sum_iX_i-\frac{h^2}{2}=h\Delta_n-\tfrac12h^2,$$

其中 $\Delta_n=\sqrt n\,\bar X_n$。这里 $I=1$，展开式没有余项，且在 $P_0$ 下 $\Delta_n\sim N(0,1)$ 精确成立：正态位移模型就是 LAN 的原型。

在局部参数 $\theta=h/\sqrt n$ 下，$\sqrt n\,\bar X_n\sim N(h,1)$，所以 $\sqrt n(\bar X_n-h/\sqrt n)\sim N(0,1)$ 与 $h$ 无关——$\bar X_n$ 是正则估计量。

Hodges 估计量则不然：对固定的 $h$，$|\bar X_n|$ 的量级是 $n^{-1/2}\ll n^{-1/4}$，所以 $\hat\theta^H_n=0$ 的概率趋于 $1$，$\sqrt n(\hat\theta^H_n-h/\sqrt n)\to-h$。极限“分布”是点质量 $\delta_{-h}$，依赖于 $h$；在局部扰动下它的表现并不稳定，$|h|$ 越大误差越大。卷积定理和局部极小极大定理正是通过在整个局部邻域内考察估计量，排除了这种靠牺牲邻居换取单点优势的做法。

## 例 3：两点法给出正态均值的下界

设 $X_1,\dots,X_n\sim N(\theta,\sigma^2)$ 独立同分布，$\theta\in\R$。用 Le Cam 两点法证明 $\inf_{\hat\theta}\sup_\theta E_\theta(\hat\theta-\theta)^2\ge\dfrac{\sigma^2}{16n}$。

### 解

**选假设。** 取 $\theta_0=0$，$\theta_1=2\delta$，$\delta>0$ 待定。

**算散度。** 两个正态分布（同方差）的 KL 散度是 $\frac{(\theta_1-\theta_0)^2}{2\sigma^2}$，$n$ 个独立观测相加：

$$\mathrm{KL}\big(P^n_{\theta_0}\|P^n_{\theta_1}\big)=\frac{n(2\delta)^2}{2\sigma^2}=\frac{2n\delta^2}{\sigma^2}.$$

由 Pinsker 不等式，$\mathrm{TV}\le\sqrt{\mathrm{KL}/2}=\dfrac{\delta\sqrt n}{\sigma}$。

**选 $\delta$。** 取 $\delta=\dfrac{\sigma}{2\sqrt n}$，则 $\mathrm{TV}\le\frac12$。

**代入两点不等式。**

$$\sup_\theta E_\theta(\hat\theta-\theta)^2\ge\max_{j}E_{\theta_j}(\hat\theta-\theta_j)^2\ge\frac{\delta^2}{2}\left(1-\frac12\right)=\frac{\delta^2}{4}=\frac{\sigma^2}{16n}.$$

真实的极小极大风险是 $\frac{\sigma^2}{n}$：两点法只损失了常数因子 $16$，速率 $\frac1n$ 完全正确。它的长处是通用：只需要算两个分布之间的 KL 散度，对任何模型都能套用。

# 易错点

- **渐近方差是 $I(\theta)^{-1}$，不是 $I(\theta)$**。信息越大，方差越小。$n$ 个样本的 Fisher 信息是 $nI(\theta)$，所以 $\hat\theta$ 本身的方差约为 $\frac{1}{nI(\theta)}$。
- **渐近正态性需要正则条件**：真值是内点、支撑不依赖参数、信息量正且有限。均匀分布 $U(0,\theta)$、参数在边界上、混合模型的不可识别点都是反例。
- **“MLE 渐近最优”要在局部一致的意义下理解**。逐点比较渐近方差会被 Hodges 型估计量击败；正确的表述是卷积定理或局部渐近极小极大定理。
- **极小极大下界必须对所有估计量成立**，不能只对无偏估计或某一类估计量论证。Cramér–Rao 不等式本身不是极小极大下界。
- **两点法中两个要求是相反的**：参数要分得开（$\delta$ 大），分布要难区分（$\mathrm{TV}$ 小）。$\delta$ 取得太大，TV 接近 $1$，下界平凡；取得太小，下界不紧。临界点 $n\,\mathrm{KL}\asymp1$ 给出正确的速率。

# 题库

## [fill] 难度2
设 $X_1,\dots,X_n$ 独立同分布于 Bernoulli$(p)$，$\hat p=\bar X$。当真值 $p=\frac12$ 时，$\sqrt n(\hat p-p)$ 的渐近方差是 ____

= 1/4

### 解析
$I(p)=\frac{1}{p(1-p)}$，渐近方差 $I(p)^{-1}=p(1-p)=\frac14$。也可直接由中心极限定理：$\operatorname{Var}(X_1)=p(1-p)$。填 $4$ 是把信息量本身当成了方差。

## [choice] 难度3
设 $X_1,\dots,X_n$ 独立同分布于参数为 $\lambda$ 的 Poisson 分布，$\hat\lambda$ 是 MLE。则 $\sqrt n(\hat\lambda-\lambda)$ 依分布收敛到

- (x) $N(0,\lambda)$
- ( ) $N(0,1/\lambda)$
- ( ) $N(0,\lambda^2)$
- ( ) $N(0,\sqrt\lambda)$

### 解析
$\ln p_\lambda(x)=x\ln\lambda-\lambda-\ln x!$，$s_\lambda(x)=\frac x\lambda-1$，$I(\lambda)=\frac{\operatorname{Var}X}{\lambda^2}=\frac1\lambda$。MLE 是 $\bar X$，渐近方差 $I^{-1}=\lambda$，与中心极限定理（Poisson 方差为 $\lambda$）一致。$N(0,1/\lambda)$ 是把 $I$ 与 $I^{-1}$ 弄反；$N(0,\lambda^2)$ 是指数分布速率参数的结果。

## [fill] 难度3
设 $X_1,\dots,X_n$ 独立同分布，密度为 $\lambda e^{-\lambda x}$（$x>0$），真值 $\lambda=2$，$\hat\lambda=1/\bar X$。则 $\sqrt n(\hat\lambda-\lambda)$ 的渐近方差是 ____

= 4

### 解析
$I(\lambda)=\frac{1}{\lambda^2}$，渐近方差 $I^{-1}=\lambda^2=4$。Delta 方法验证：$\bar X$ 的渐近方差是 $\frac{1}{\lambda^2}=\frac14$，$g(x)=\frac1x$ 在 $\frac12$ 处的导数为 $-4$，$16\times\frac14=4$。

## [choice] 难度3
设 $\sqrt n(\bar X_n-\mu)\Rightarrow N(0,\sigma^2)$，$\mu\ne0$。则 $\sqrt n\left(\bar X_n^2-\mu^2\right)$ 依分布收敛到

- ( ) $N(0,\sigma^4)$
- ( ) $N(0,2\mu\sigma^2)$
- (x) $N(0,4\mu^2\sigma^2)$
- ( ) $N(0,\mu^2\sigma^2)$

### 解析
Delta 方法：$g(x)=x^2$，$g'(\mu)=2\mu$，渐近方差为 $g'(\mu)^2\sigma^2=4\mu^2\sigma^2$。$2\mu\sigma^2$ 是忘了把导数平方；$\mu^2\sigma^2$ 漏了导数里的因子 $2$。当 $\mu=0$ 时 $g'(\mu)=0$，一阶 Delta 方法退化，此时 $n\bar X_n^2\Rightarrow\sigma^2\chi^2_1$，尺度变为 $n$。

## [fill] 难度3
设 $P_0^n$、$P_1^n$ 分别是 $n=50$ 个独立的 $N(0,1)$、$N(0.2,1)$ 观测的联合分布。则 $\mathrm{KL}(P_0^n\|P_1^n)=$ ____

= 1

### 解析
单个观测：$\mathrm{KL}(N(\theta_0,\sigma^2)\|N(\theta_1,\sigma^2))=\frac{(\theta_0-\theta_1)^2}{2\sigma^2}=\frac{0.04}{2}=0.02$。独立观测的 KL 散度相加：$50\times0.02=1$。由 Pinsker 不等式，全变差距离不超过 $\sqrt{1/2}\approx0.71$：$50$ 个观测还不足以可靠地区分这两个均值。

## [tf] 难度3
对 $N(\theta,1)$ 模型的 $n$ 个独立观测，$\ln\dfrac{\dd P^n_{h/\sqrt n}}{\dd P^n_0}$ 精确等于 $h\Delta_n-\frac12h^2$，其中 $\Delta_n=\sqrt n\,\bar X_n$。

= 对

### 解析
$\sum_i\left[-\frac12(X_i-\frac{h}{\sqrt n})^2+\frac12X_i^2\right]=\frac{h}{\sqrt n}\sum_iX_i-\frac{n}{2}\cdot\frac{h^2}{n}=h\sqrt n\,\bar X_n-\frac12h^2$。这是 LAN 展开在 $I=1$ 时的形式，而且没有余项。一般的光滑模型只是渐近地具有这个形式。

## [tf] 难度4
Hodges 估计量 $\hat\theta^H_n$（当 $|\bar X_n|<n^{-1/4}$ 时取 $0$，否则取 $\bar X_n$）在 $N(\theta,1)$ 模型中满足：$\sup_{|\theta|\le1}n\,E_\theta\big(\hat\theta^H_n-\theta\big)^2$ 关于 $n$ 有界。

= 错

### 解析
取 $\theta_n=n^{-1/4}$。此时 $\bar X_n\sim N(\theta_n,\frac1n)$ 以约 $\frac12$ 的概率落在 $(-n^{-1/4},n^{-1/4})$ 内，这时估计值为 $0$，误差平方为 $\theta_n^2=n^{-1/2}$。所以 $n\,E_{\theta_n}(\hat\theta^H_n-\theta_n)^2\gtrsim\frac12n\cdot n^{-1/2}=\frac12\sqrt n\to\infty$。数值上 $n=10^4$ 时这个归一化风险约为 $50$，$n=10^6$ 时约为 $500$，而样本均值恒为 $1$。在 $0$ 处的“超有效”是以邻近点的灾难性表现为代价的。

## [multi] 难度4
关于极小极大理论，下列说法中正确的有

- (x) 对 $N(\theta,\sigma^2)$（$\theta\in\R$）的均值和平方损失，样本均值是极小极大估计，极小极大风险为 $\sigma^2/n$
- (x) 任意先验分布下的 Bayes 风险都不超过极小极大风险
- (x) Le Cam 两点法需要两个假设的参数相距较远、而对应的数据分布在全变差意义下较近
- ( ) 极小极大估计量一定是无偏估计量

### 解析
“最坏情形不小于平均情形”：$\sup_\theta R(\hat\theta,\theta)\ge\int R(\hat\theta,\theta)\,\pi(\dd\theta)\ge$ Bayes 风险，对 $\hat\theta$ 取下确界即得 Bayes 风险是极小极大风险的下界；对正态均值用越来越平坦的正态先验，Bayes 风险趋于 $\frac{\sigma^2}{n}$，而样本均值的风险恒为 $\frac{\sigma^2}{n}$，故它是极小极大的。两点法的下界是 $\frac{\delta^2}{2}(1-\mathrm{TV})$，要 $\delta$ 大且 $\mathrm{TV}$ 小。极小极大估计量不必无偏：二项分布 $B(n,p)$ 中 $p$ 的极小极大估计是 $\frac{X+\sqrt n/2}{n+\sqrt n}$，它向 $\frac12$ 收缩，是有偏的。

## [choice] 难度4
观测 $Y_i=f(x_i)+\varepsilon_i$（$i=1,\dots,n$），$x_i$ 在 $[0,1]$ 上等距，$\varepsilon_i$ 独立同分布于 $N(0,1)$，只知道 $f$ 是 Lipschitz 函数（Lipschitz 常数不超过 $1$）。估计某一内点处的函数值 $f(x_0)$，极小极大均方误差的速率是

- ( ) $n^{-1}$
- (x) $n^{-2/3}$
- ( ) $n^{-1/2}$
- ( ) $n^{-1/3}$

### 解析
Lipschitz 对应 Hölder 指数 $\beta=1$，速率为 $n^{-2\beta/(2\beta+1)}=n^{-2/3}$。上界：用 $x_0$ 附近窗宽 $h$ 内的观测取平均，偏差不超过 $h$，方差约 $\frac{1}{nh}$，均方误差 $h^2+\frac{1}{nh}$ 在 $h\asymp n^{-1/3}$ 时最小，为 $n^{-2/3}$ 量级。下界：两点法取 $f_0\equiv0$ 与以 $x_0$ 为顶点、高度 $h$、底宽 $2h$ 的“帐篷”函数 $f_1(x)=\max(h-|x-x_0|,0)$（斜率为 $\pm1$，满足 Lipschitz 条件），在 $x_0$ 处两者相差 $h$，而 $\mathrm{KL}=\frac12\sum_if_1(x_i)^2$ 的量级是 $nh\cdot h^2=nh^3$（约 $2nh$ 个设计点落在帐篷下，每个贡献至多 $h^2$），令其为常数得 $h\asymp n^{-1/3}$。$n^{-1}$ 是参数模型的速率；$n^{-1/3}$ 是误差本身（未平方）的速率。

## [open] 难度4
设 $P_0,P_1$ 是同一可测空间上的概率测度，$\theta_0,\theta_1\in\R$ 满足 $|\theta_0-\theta_1|\ge2\delta$。证明对任意估计量 $\hat\theta$（数据的可测函数），

$$\max_{j\in\{0,1\}}E_j(\hat\theta-\theta_j)^2\ge\frac{\delta^2}{2}\big(1-\mathrm{TV}(P_0,P_1)\big),$$

其中 $\mathrm{TV}(P_0,P_1)=\sup_A|P_0(A)-P_1(A)|$。

### 解析
**第一步，从风险到概率。** 由 Markov 不等式，$E_j(\hat\theta-\theta_j)^2\ge\delta^2P_j(|\hat\theta-\theta_j|\ge\delta)$。最大值不小于平均值：

$$\max_jE_j(\hat\theta-\theta_j)^2\ge\frac{\delta^2}{2}\Big[P_0(|\hat\theta-\theta_0|\ge\delta)+P_1(|\hat\theta-\theta_1|\ge\delta)\Big].$$

**第二步，构造事件。** 令 $A=\{|\hat\theta-\theta_0|<\delta\}$。在 $A$ 上，由三角不等式

$$|\hat\theta-\theta_1|\ge|\theta_0-\theta_1|-|\hat\theta-\theta_0|>2\delta-\delta=\delta,$$

所以 $A\subset\{|\hat\theta-\theta_1|\ge\delta\}$，$P_1(|\hat\theta-\theta_1|\ge\delta)\ge P_1(A)$。又 $P_0(|\hat\theta-\theta_0|\ge\delta)=1-P_0(A)$。

**第三步，用全变差。**

$$P_0(|\hat\theta-\theta_0|\ge\delta)+P_1(|\hat\theta-\theta_1|\ge\delta)\ge1-P_0(A)+P_1(A)\ge1-\mathrm{TV}(P_0,P_1).$$

代回第一步即得结论。

直观含义：估计量的值把样本空间分成“更像 $\theta_0$”和“更像 $\theta_1$”两部分，相当于一个检验；两个分布越难区分，检验的两类错误概率之和就越接近 $1$，估计量就至少在一个假设下以不小的概率偏离真值 $\delta$ 以上。

## [open] 难度5
设 $X_1,\dots,X_n\sim N(\theta,1)$ 独立同分布，$\hat\theta^H_n$ 是 Hodges 估计量（$|\bar X_n|\ge n^{-1/4}$ 时取 $\bar X_n$，否则取 $0$）。证明：(1) $\theta=0$ 时 $\sqrt n\,\hat\theta^H_n\to0$ 依概率成立；(2) $\theta\ne0$ 时 $\sqrt n(\hat\theta^H_n-\theta)\Rightarrow N(0,1)$；(3) 取 $\theta_n=n^{-1/4}$，则 $n\,E_{\theta_n}(\hat\theta^H_n-\theta_n)^2\to\infty$。

### 解析
记 $Z=\sqrt n(\bar X_n-\theta)\sim N(0,1)$（在 $P_\theta$ 下精确成立）。

**(1)** $\theta=0$ 时 $\bar X_n=Z/\sqrt n$，

$$P_0(\hat\theta^H_n\ne0)=P(|Z|/\sqrt n\ge n^{-1/4})=P(|Z|\ge n^{1/4})\to0.$$

所以 $P_0(\sqrt n\,\hat\theta^H_n=0)\to1$，从而 $\sqrt n\,\hat\theta^H_n\to0$ 依概率成立。

**(2)** 设 $\theta\ne0$。$\bar X_n\to\theta$ 依概率成立，而 $n^{-1/4}\to0$，所以 $P_\theta(|\bar X_n|<n^{-1/4})\le P_\theta(|\bar X_n-\theta|>|\theta|/2)\to0$（$n$ 充分大使 $n^{-1/4}<|\theta|/2$）。于是 $P_\theta(\hat\theta^H_n=\bar X_n)\to1$，$\sqrt n(\hat\theta^H_n-\theta)$ 与 $\sqrt n(\bar X_n-\theta)=Z$ 之差依概率趋于 $0$，由 Slutsky 引理它依分布收敛到 $N(0,1)$。

**(3)** 在 $P_{\theta_n}$ 下 $\bar X_n=n^{-1/4}+Z/\sqrt n$。事件 $\{|\bar X_n|<n^{-1/4}\}$ 包含 $\{-n^{1/4}<Z<0\}$：此时 $0<n^{-1/4}+Z/\sqrt n<n^{-1/4}$。在这个事件上 $\hat\theta^H_n=0$，误差平方为 $\theta_n^2=n^{-1/2}$。所以

$$n\,E_{\theta_n}(\hat\theta^H_n-\theta_n)^2\ge n\cdot n^{-1/2}\cdot P(-n^{1/4}<Z<0)=\sqrt n\left(\tfrac12-P(Z\le-n^{1/4})\right).$$

括号内趋于 $\frac12$，故右边 $\sim\frac12\sqrt n\to\infty$。

**结论。** 逐点看，$\hat\theta^H_n$ 的渐近方差在 $\theta\ne0$ 处是 $1$（与 $\bar X_n$ 相同），在 $\theta=0$ 处是 $0$；但它在 $[-1,1]$ 上的最大归一化风险趋于无穷，而 $\bar X_n$ 的恒为 $1$。“渐近方差逐点不超过 $I^{-1}$”与“估计量好”是两回事。
