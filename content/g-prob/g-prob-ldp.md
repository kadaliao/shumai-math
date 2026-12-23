---
id: g-prob-ldp
summary: 大偏差原理刻画罕见事件概率的指数衰减率：Cramér 定理、速率函数与 Sanov 定理。
---

# 直觉

掷 $n$ 次均匀硬币，正面比例 $S_n/n$ 集中在 $\frac12$ 附近。大数定律说偏离 $\frac12$ 的概率趋于零，中心极限定理描述了 $\frac{1}{\sqrt n}$ 尺度上的涨落。但如果问“正面比例至少 $75\%$ 的概率有多大”，这是一个偏离量不随 $n$ 缩小的**大偏差**事件，中心极限定理无能为力：把正态近似硬套上去，连指数的系数都是错的。

正确的答案是指数衰减：$P(S_n/n\ge a)=e^{-nI(a)+o(n)}$，其中 $I(a)>0$ 称为**速率函数**。大偏差理论的任务就是算出 $I$。这类估计在很多地方是核心：保险公司的破产概率、通信系统的误码率、假设检验两类错误的最优衰减速率、统计力学里熵的概率含义。

大偏差还有一个定性的教益：**罕见事件以最不罕见的方式发生**。$P(X_n\in A)\approx\exp\left(-n\inf_AI\right)$，指数由 $A$ 中 $I$ 最小的那个点决定，其余的贡献在指数尺度上可以忽略。若硬币真的出现了 $75\%$ 的正面，那么这串结果看起来最像是一枚正面概率 $0.75$ 的硬币掷出来的——这就是证明里“指数倾斜”的思想。

# 讲解

## Chernoff 界

设 $X_1,X_2,\dots$ 独立同分布，均值 $m$，$S_n=X_1+\dots+X_n$。**对数矩母函数**（累积量母函数）为

$$\Lambda(\theta)=\ln E\,e^{\theta X_1}.$$

对 $\theta\ge0$ 用指数形式的 Markov 不等式：

$$P(S_n\ge na)\le e^{-n\theta a}E\,e^{\theta S_n}=\exp\big(-n(\theta a-\Lambda(\theta))\big).$$

对 $\theta$ 优化，引入 **Legendre 变换**

$$\Lambda^*(x)=\sup_{\theta\in\R}\big(\theta x-\Lambda(\theta)\big).$$

当 $a\ge m$ 时，上确界只需对 $\theta\ge0$ 取（$\theta<0$ 时由 Jensen 不等式 $\theta a-\Lambda(\theta)\le\theta(a-m)\le0$），于是对**每个** $n$ 都有 $P(S_n\ge na)\le e^{-n\Lambda^*(a)}$。这是非渐近的上界。

## Cramér 定理

**定理（Cramér）** 设 $\Lambda(\theta)<\infty$ 在 $0$ 的某个邻域内成立。则对 $a>m$，

$$\lim_{n\to\infty}\frac1n\ln P\left(\frac{S_n}{n}\ge a\right)=-\Lambda^*(a),$$

对 $a<m$ 的下偏差 $P(S_n/n\le a)$ 同理。更完整地，$S_n/n$ 的分布满足以 $\Lambda^*$ 为速率函数的大偏差原理（定义见下）。

上界就是 Chernoff 界。**下界的证明——指数倾斜**：设 $\mu$ 是 $X_1$ 的分布，定义倾斜分布

$$\mu_\theta(\dd x)=e^{\theta x-\Lambda(\theta)}\mu(\dd x),$$

它的均值是 $\Lambda'(\theta)$，方差是 $\Lambda''(\theta)$。取 $\theta>0$ 使 $\Lambda'(\theta)=a$（设这样的 $\theta$ 存在；不存在时要先截断 $X_i$ 再取极限）：在 $\mu_\theta$ 下，$\{S_n/n\approx a\}$ 是典型事件。用似然比换回原测度：对 $\delta>0$，

$$P\left(\frac{S_n}{n}\in[a,a+\delta)\right)=E_\theta\left[e^{-\theta S_n+n\Lambda(\theta)}\mathbf 1_{\{S_n/n\in[a,a+\delta)\}}\right]\ge e^{-n(\theta(a+\delta)-\Lambda(\theta))}P_\theta\left(\frac{S_n}{n}\in[a,a+\delta)\right).$$

由中心极限定理，最后的概率趋于 $\frac12$；取对数除以 $n$，再令 $\delta\downarrow0$ 即得下界 $-(\theta a-\Lambda(\theta))=-\Lambda^*(a)$。

定理只确定指数的主项。更精细的结果（Bahadur–Rao）表明非格点情形下 $P(S_n\ge na)\sim\dfrac{e^{-n\Lambda^*(a)}}{\theta_a\sqrt{2\pi n\Lambda''(\theta_a)}}$，还有一个多项式因子。

## $\Lambda$ 与 $\Lambda^*$ 的性质

- $\Lambda$ 是凸函数（Hölder 不等式），$\Lambda(0)=0$，在有限区间的内部光滑，$\Lambda'(0)=m$，$\Lambda''(0)=\sigma^2$。
- $\Lambda^*$ 是凸、下半连续、非负的函数；$\Lambda^*(m)=0$（$\theta=0$ 给出 $\Lambda^*\ge0$，Jensen 不等式 $\Lambda(\theta)\ge\theta m$ 给出 $\Lambda^*(m)\le0$）；在有限矩母函数的假设下 $m$ 是唯一零点。
- 若 $\Lambda'(\theta_x)=x$ 有解，则 $\Lambda^*(x)=\theta_xx-\Lambda(\theta_x)$，$(\Lambda^*)'(x)=\theta_x$，$(\Lambda^*)''(x)=1/\Lambda''(\theta_x)$。
- 在均值附近 $\Lambda^*(x)\approx\dfrac{(x-m)^2}{2\sigma^2}$，与中心极限定理的尺度衔接；远离均值时二者不同。

| 分布 | $\Lambda(\theta)$ | $\Lambda^*(x)$ |
| --- | --- | --- |
| $N(m,\sigma^2)$ | $m\theta+\frac12\sigma^2\theta^2$ | $\dfrac{(x-m)^2}{2\sigma^2}$ |
| Bernoulli$(p)$ | $\ln(1-p+pe^\theta)$ | $x\ln\dfrac xp+(1-x)\ln\dfrac{1-x}{1-p}$，$x\in[0,1]$ |
| Poisson$(\lambda)$ | $\lambda(e^\theta-1)$ | $x\ln\dfrac x\lambda-x+\lambda$，$x\ge0$ |
| 指数分布（速率 $\lambda$） | $\ln\dfrac{\lambda}{\lambda-\theta}$，$\theta<\lambda$ | $\lambda x-1-\ln(\lambda x)$，$x>0$ |

表中未列出的 $x$ 处 $\Lambda^*=+\infty$。下图是均匀硬币（$p=\frac12$）的速率函数与它在均值处的二次近似 $2(x-\frac12)^2$：靠近 $\frac12$ 时两者贴合，靠近端点时真实的速率函数更大，在端点处等于 $\ln2\approx0.693$。

```plot
y = x ln(2x) + (1-x) ln(2(1-x))
y = 2(x-0.5)^2
x: 0.01, 0.99
y: 0, 0.75
点: (0.75, 0.1308) I(0.75)
```

## 大偏差原理的一般定义

设 $(\mu_n)$ 是度量空间 $S$ 上的一列概率测度，$I:S\to[0,\infty]$ 下半连续。称 $(\mu_n)$ 满足以 $I$ 为**速率函数**（速度为 $n$）的**大偏差原理**（LDP），如果

$$\limsup_{n\to\infty}\frac1n\ln\mu_n(F)\le-\inf_{x\in F}I(x)\quad(F\text{ 闭}),\qquad\liminf_{n\to\infty}\frac1n\ln\mu_n(G)\ge-\inf_{x\in G}I(x)\quad(G\text{ 开}).$$

若水平集 $\{I\le c\}$ 都是紧集，称 $I$ 是**好的**速率函数。这个定义与弱收敛的 Portmanteau 定理平行：闭集给上界，开集给下界。对满足 $\inf_{A^\circ}I=\inf_{\bar A}I$ 的集合 $A$，极限存在且等于 $-\inf_AI$。

两个常用工具：

- **压缩原理**：若 $f:S\to S'$ 连续，$(\mu_n)$ 满足以好的速率函数 $I$ 的 LDP，则 $(\mu_n\circ f^{-1})$ 满足 LDP，速率函数为 $I'(y)=\inf\{I(x):f(x)=y\}$。
- **Varadhan 引理**：若 $I$ 是好的速率函数，则对有界连续的 $F$，$\lim\frac1n\ln\int e^{nF}\,\dd\mu_n=\sup_x\big(F(x)-I(x)\big)$。这是 Laplace 渐近方法的无穷维版本。

## Sanov 定理

设 $X_1,X_2,\dots$ 独立同分布，分布为 $\mu$。**经验测度** $L_n=\frac1n\sum_{i=1}^n\delta_{X_i}$ 是取值于概率测度空间的随机元。

**定理（Sanov）** $L_n$ 的分布在概率测度空间（弱拓扑）上满足 LDP，速率函数是**相对熵**

$$H(\nu\mid\mu)=\int\ln\frac{\dd\nu}{\dd\mu}\,\dd\nu\quad(\nu\ll\mu),\qquad\text{否则为 }+\infty.$$

有限字母表上的证明思路（型方法）：$L_n$ 的可能取值（“型”）至多 $(n+1)^{|S|}$ 个，是多项式多；对每个型 $\nu$，多项分布公式加 Stirling 公式给出 $P(L_n=\nu)=e^{-nH(\nu\mid\mu)+O(\ln n)}$。多项式多个指数项之和由最大的一项主导。

$H(\nu\mid\mu)\ge0$，等号当且仅当 $\nu=\mu$。把压缩原理用于均值映射 $\nu\mapsto\int x\,\dd\nu$（$\mu$ 的支撑有界时它在弱拓扑下连续；一般情形还需要截断论证），可从 Sanov 定理重新得到 Cramér 定理：

$$\Lambda^*(x)=\inf\left\{H(\nu\mid\mu):\int y\,\nu(\dd y)=x\right\},$$

当 $\Lambda'(\theta_x)=x$ 有解时，下确界在倾斜分布 $\mu_{\theta_x}$ 处达到。这也解释了“条件于罕见事件 $\{S_n/n\approx x\}$，单个 $X_i$ 的分布近似为 $\mu_{\theta_x}$”（Gibbs 条件原理）。

# 例题

## 例 1：硬币出现 $75\%$ 正面的概率

掷 $n$ 次均匀硬币，$S_n$ 为正面次数。求 $\lim\frac1n\ln P(S_n\ge\frac34n)$，并与正态近似给出的指数比较。

### 解

Bernoulli$(\frac12)$ 的速率函数是 $I(x)=x\ln(2x)+(1-x)\ln(2(1-x))=\ln2+x\ln x+(1-x)\ln(1-x)$。代入 $x=\frac34$：

$$I\left(\tfrac34\right)=\ln2+\tfrac34\ln\tfrac34+\tfrac14\ln\tfrac14=\ln2+\tfrac34\ln3-\tfrac32\ln2-\tfrac12\ln2=\tfrac34\ln3-\ln2\approx0.1308.$$

由 Cramér 定理，$\lim\frac1n\ln P(S_n\ge\frac34n)=-0.1308$。

**与正态近似比较。** 若把 $S_n/n$ 当成 $N\left(\frac12,\frac1{4n}\right)$，尾概率的指数是 $-\frac{(1/4)^2}{2\cdot1/(4n)}=-\frac n8=-0.125n$。两个指数不同，相差的因子 $e^{0.0058n}$ 随 $n$ 指数增长：正态近似系统性地**高估**了这个概率。

**数值检验。** 精确计算二项分布的尾概率，$-\frac1n\ln P(S_n\ge\frac34n)$ 在 $n=100,400,1600$ 时分别约为 $0.1508$、$0.1375$、$0.1329$，缓慢地趋向 $0.1308$。收敛慢是因为还有 $n^{-1/2}$ 量级的多项式因子：$n=100$ 时真实概率约 $2.8\times10^{-7}$，而 $e^{-100I}\approx2.1\times10^{-6}$。

## 例 2：计算 Legendre 变换

求参数为 $1$ 的指数分布（密度 $e^{-x}$，$x>0$）的速率函数，并指出使上确界达到的 $\theta$。

### 解

**矩母函数。** $Ee^{\theta X}=\int_0^\infty e^{\theta x}e^{-x}\,\dd x=\frac{1}{1-\theta}$（$\theta<1$），所以 $\Lambda(\theta)=-\ln(1-\theta)$，$\theta\ge1$ 时为 $+\infty$。

**求驻点。** 对 $x>0$，令 $\frac{\dd}{\dd\theta}\big(\theta x-\Lambda(\theta)\big)=x-\frac{1}{1-\theta}=0$，得 $\theta_x=1-\frac1x<1$。目标函数关于 $\theta$ 是凹的，驻点即最大值点。

**代入。** $\Lambda^*(x)=\left(1-\frac1x\right)x+\ln\left(1-\theta_x\right)=x-1+\ln\frac1x=x-1-\ln x$。

对 $x\le0$：令 $\theta\to-\infty$，$\theta x-\Lambda(\theta)=\theta x+\ln(1-\theta)\to+\infty$，所以 $\Lambda^*(x)=+\infty$，与 $P(S_n/n\le0)=0$ 一致。

检验：$\Lambda^*(1)=0$（均值处为零）；$(\Lambda^*)''(x)=x^{-2}$，在 $x=1$ 处为 $1=1/\sigma^2$。倾斜分布 $\mu_{\theta}$ 的密度正比于 $e^{\theta x}e^{-x}$，是速率 $1-\theta$ 的指数分布，均值 $\frac{1}{1-\theta}$；取 $\theta=\theta_x$ 时均值恰为 $x$。

## 例 3：Sanov 定理与“最可能的方式”

独立地从 $\{1,2,3\}$ 中均匀抽取 $n$ 次。求“符号 $1$ 出现的频率至少为 $\frac12$”的概率的指数衰减率，并说明此时另外两个符号的频率如何分布。

### 解

设 $\mu=\left(\frac13,\frac13,\frac13\right)$，$A=\{\nu:\nu(1)\ge\frac12\}$（闭集，其内部 $\{\nu(1)>\frac12\}$ 上 $H$ 的下确界与 $A$ 上相同）。由 Sanov 定理，衰减率是 $\inf_{\nu\in A}H(\nu\mid\mu)$。

**求最小值。** $H(\nu\mid\mu)=\sum_i\nu_i\ln(3\nu_i)$。固定 $\nu_1=s\ge\frac12$，剩余质量 $1-s$ 在符号 $2,3$ 间分配；由 $t\ln t$ 的凸性，平均分配 $\nu_2=\nu_3=\frac{1-s}{2}$ 时最小。此时

$$H=s\ln(3s)+(1-s)\ln\frac{3(1-s)}{2},$$

它正是 Bernoulli$(\frac13)$ 的速率函数在 $s$ 处的值，$s\ge\frac12>\frac13$ 时关于 $s$ 递增，所以最小值在 $s=\frac12$ 处：

$$\inf_AH=\tfrac12\ln\tfrac32+\tfrac12\ln\tfrac34=\tfrac12\ln\tfrac98\approx0.0589.$$

所以概率约为 $e^{-0.0589n}$，最优的 $\nu^*=\left(\frac12,\frac14,\frac14\right)$。

**解读。** 条件于这个罕见事件，经验分布以压倒性的概率接近 $\nu^*$：符号 $1$ 的频率恰好压在门槛 $\frac12$ 上（不会多出来），其余两个符号保持原来的相对比例 $1:1$。事件只约束了 $\nu_1$，系统就在满足约束的前提下尽量贴近 $\mu$。

# 易错点

- **不要用正态近似估计大偏差概率**。中心极限定理只在 $|x-m|=O(n^{-1/2})$ 的范围内有效；$\Lambda^*(x)$ 只在均值附近才近似于 $\frac{(x-m)^2}{2\sigma^2}$。
- **LDP 是对数意义下的渐近**。$\frac1n\ln P\to-I$ 不等于 $P\sim e^{-nI}$，二者可以相差多项式因子，甚至任何 $e^{o(n)}$ 因子。
- **上界对闭集、下界对开集**。对一般 Borel 集，两个界里要分别取闭包和内部上的下确界，可能不相等。
- **$\Lambda^*$ 可以取 $+\infty$**。在分布支撑的凸包之外 $\Lambda^*=\infty$，对应概率恰为零的事件。
- **重尾分布不适用**。若对所有 $\theta>0$ 都有 $Ee^{\theta X}=\infty$，则 $\Lambda^*(x)=0$（$x>m$），上偏差概率不是指数衰减的；此时大偏差由“单个巨大的项”而不是“所有项集体倾斜”造成。

# 题库

## [choice] 难度2
设 $X_i$ 独立同分布于 $N(0,1)$。$S_n/n$ 的大偏差速率函数是

- (x) $I(x)=\dfrac{x^2}{2}$
- ( ) $I(x)=x^2$
- ( ) $I(x)=|x|$
- ( ) $I(x)=\dfrac{x^2}{4}$

### 解析
$\Lambda(\theta)=\frac12\theta^2$，$\theta x-\frac12\theta^2$ 在 $\theta=x$ 处取最大值 $\frac12x^2$。直接验证：$S_n/n\sim N(0,\frac1n)$，$P(S_n/n\ge a)=P(Z\ge a\sqrt n)=e^{-na^2/2+o(n)}$。

## [fill] 难度2
设 $X_i$ 独立同分布于 $N(0,4)$（方差为 $4$），$I$ 是 $S_n/n$ 的速率函数。则 $I(2)=$ ____

= 1/2

### 解析
正态分布 $N(m,\sigma^2)$ 的速率函数是 $\frac{(x-m)^2}{2\sigma^2}$，代入 $m=0$、$\sigma^2=4$、$x=2$ 得 $\frac{4}{8}=\frac12$。若把 $4$ 当成标准差会得到 $\frac18$。

## [tf] 难度2
Cramér 定理的结论 $\lim\frac1n\ln P(S_n\ge na)=-\Lambda^*(a)$ 意味着 $P(S_n\ge na)$ 与 $e^{-n\Lambda^*(a)}$ 之比趋于 $1$。

= 错

### 解析
定理只给出对数意义下的等价，即 $P(S_n\ge na)=e^{-n\Lambda^*(a)+o(n)}$。实际上通常还有一个趋于零的多项式因子（量级 $n^{-1/2}$），比值趋于 $0$ 而不是 $1$。例如均匀硬币 $a=\frac34$、$n=100$ 时，真实概率约为 $2.8\times10^{-7}$，而 $e^{-n\Lambda^*(a)}\approx2.1\times10^{-6}$。

## [choice] 难度3
设 $X_i$ 独立同分布于参数为 $1$ 的 Poisson 分布。$S_n/n$ 的速率函数在 $x>0$ 处等于

- ( ) $x\ln x$
- (x) $x\ln x-x+1$
- ( ) $x-1-\ln x$
- ( ) $\dfrac{(x-1)^2}{2}$

### 解析
$\Lambda(\theta)=e^\theta-1$。对 $\theta x-e^\theta+1$ 求导得 $x=e^\theta$，$\theta=\ln x$，代入得 $x\ln x-x+1$。$x-1-\ln x$ 是参数为 $1$ 的指数分布的速率函数；$\frac{(x-1)^2}{2}$ 是均值、方差都为 $1$ 的正态近似，只在 $x=1$ 附近近似正确；$x\ln x$ 在 $x=1$ 处虽为零，但在 $x<1$ 时为负，不可能是速率函数。

## [choice] 难度3
掷 $n$ 次均匀硬币，$S_n$ 为正面次数。$\displaystyle\lim_{n\to\infty}\frac1n\ln P\left(S_n\ge\tfrac34n\right)$ 等于

- (x) $\ln2-\tfrac34\ln3$
- ( ) $-\tfrac18$
- ( ) $-\ln2$
- ( ) $\tfrac34\ln3-\ln2$

### 解析
速率函数 $I(x)=\ln2+x\ln x+(1-x)\ln(1-x)$，$I(\frac34)=\frac34\ln3-\ln2\approx0.1308$，极限是它的相反数 $\ln2-\frac34\ln3\approx-0.1308$。$-\frac18$ 来自正态近似；$-\ln2$ 是全部为正面（$x=1$）的衰减率；$\frac34\ln3-\ln2$ 是正数，概率的对数不可能有正的极限。

## [multi] 难度3
设 $X_1$ 非退化且矩母函数处处有限，$m=EX_1$，$\Lambda^*$ 是 Cramér 速率函数。下列说法中正确的有

- (x) $\Lambda^*$ 是凸函数
- (x) $\Lambda^*(m)=0$
- ( ) $\Lambda^*$ 在整个实轴上取有限值
- ( ) $\Lambda^*$ 的图像关于直线 $x=m$ 对称

### 解析
$\Lambda^*$ 是一族仿射函数 $x\mapsto\theta x-\Lambda(\theta)$ 的上确界，所以是凸的；$\Lambda^*(m)=0$。有限性不对：对 Bernoulli 分布，$\Lambda^*$ 在 $[0,1]$ 之外是 $+\infty$。对称性也不对：Poisson$(1)$ 的 $\Lambda^*(x)=x\ln x-x+1$ 满足 $\Lambda^*(0)=1$ 而 $\Lambda^*(2)=2\ln2-1\approx0.386$；只有分布本身关于均值对称时速率函数才对称。

## [tf] 难度3
若 $(\mu_n)$ 满足速率函数为 $I$ 的大偏差原理，则对任意 Borel 集 $A$ 都有 $\limsup_n\frac1n\ln\mu_n(A)\le-\inf_{x\in A}I(x)$。

= 错

### 解析
上界只对闭集保证成立；对一般集合，右边要换成 $-\inf_{\bar A}I$。反例：令 $\mu_n=\delta_{1/n}$，它满足 LDP，速率函数 $I(0)=0$、其余点处 $I=+\infty$。取 $A=(0,\infty)$：$\mu_n(A)=1$，左边为 $0$；而 $\inf_AI=+\infty$，右边为 $-\infty$。

## [fill] 难度4
设 $X_i$ 独立同分布于参数为 $1$ 的指数分布，$\Lambda(\theta)=-\ln(1-\theta)$。计算 $\Lambda^*(2)=\sup_\theta(2\theta-\Lambda(\theta))$ 时，上确界在 $\theta=$ ____ 处达到。

= 1/2

### 解析
令 $\frac{\dd}{\dd\theta}\big(2\theta+\ln(1-\theta)\big)=2-\frac{1}{1-\theta}=0$，得 $\theta=\frac12$。对应的倾斜分布是速率 $1-\theta=\frac12$ 的指数分布，均值恰为 $2$：要让样本均值达到 $2$，最省“代价”的方式是让每个观测都像来自均值为 $2$ 的指数分布。此时 $\Lambda^*(2)=1-\ln2\approx0.307$。

## [open] 难度4
设 $X_i$ 独立同分布于 Bernoulli$(p)$，$0<p<1$。(1) 证明对 $a\in(p,1)$ 和任意 $n$，$P(S_n\ge na)\le e^{-n\Lambda^*(a)}$。(2) 计算 $\Lambda^*(a)=a\ln\dfrac ap+(1-a)\ln\dfrac{1-a}{1-p}$。

### 解析
**(1)** 对任意 $\theta\ge0$，由 Markov 不等式和独立性，

$$P(S_n\ge na)=P\left(e^{\theta S_n}\ge e^{n\theta a}\right)\le e^{-n\theta a}\left(Ee^{\theta X_1}\right)^n=\exp\big(-n(\theta a-\Lambda(\theta))\big).$$

对 $\theta\ge0$ 取下确界：$P(S_n\ge na)\le\exp\left(-n\sup_{\theta\ge0}(\theta a-\Lambda(\theta))\right)$。还需说明对 $a>p$，$\sup_{\theta\ge0}$ 与 $\sup_{\theta\in\R}$ 相等：$g(\theta)=\theta a-\Lambda(\theta)$ 是凹函数，$g(0)=0$，$g'(0)=a-\Lambda'(0)=a-p>0$，所以 $\theta<0$ 时 $g(\theta)<0=g(0)$，最大值点在 $\theta>0$。

**(2)** $\Lambda(\theta)=\ln(1-p+pe^\theta)$。令 $g'(\theta)=a-\dfrac{pe^\theta}{1-p+pe^\theta}=0$，解得

$$e^{\theta_a}=\frac{a(1-p)}{p(1-a)},$$

$a\in(p,1)$ 时右边大于 $1$，$\theta_a>0$。此时 $1-p+pe^{\theta_a}=(1-p)\left(1+\frac{a}{1-a}\right)=\frac{1-p}{1-a}$。代入：

$$\Lambda^*(a)=a\ln\frac{a(1-p)}{p(1-a)}-\ln\frac{1-p}{1-a}=a\ln\frac ap+(1-a)\ln\frac{1-a}{1-p}.$$

这正是 Bernoulli$(a)$ 相对于 Bernoulli$(p)$ 的相对熵 $H(\mathrm{Ber}(a)\mid\mathrm{Ber}(p))$，与 Sanov 定理吻合。

## [open] 难度5
设 $S\subset\R$ 是有限集，$\mu$ 是 $S$ 上处处为正的概率分布，$\Lambda(\theta)=\ln\sum_{y\in S}e^{\theta y}\mu(y)$，$\mu_\theta(y)=e^{\theta y-\Lambda(\theta)}\mu(y)$。设 $\min S<x<\max S$。证明

$$\inf\left\{H(\nu\mid\mu):\nu\text{ 是 }S\text{ 上的概率分布},\ \sum_yy\,\nu(y)=x\right\}=\Lambda^*(x),$$

并且下确界在某个倾斜分布 $\mu_{\theta_x}$ 处唯一达到。

### 解析
**一个恒等式。** 对任意 $\theta\in\R$ 和任意满足 $\sum_yy\,\nu(y)=x$ 的 $\nu$，

$$H(\nu\mid\mu)=\sum_y\nu(y)\ln\frac{\nu(y)}{\mu_\theta(y)}+\sum_y\nu(y)\ln\frac{\mu_\theta(y)}{\mu(y)}=H(\nu\mid\mu_\theta)+\sum_y\nu(y)\big(\theta y-\Lambda(\theta)\big),$$

即

$$H(\nu\mid\mu)=H(\nu\mid\mu_\theta)+\theta x-\Lambda(\theta).$$

**下界。** 相对熵非负，所以 $H(\nu\mid\mu)\ge\theta x-\Lambda(\theta)$ 对一切 $\theta$ 成立，取上确界得 $H(\nu\mid\mu)\ge\Lambda^*(x)$。

**存在合适的 $\theta$。** $\Lambda'(\theta)=\sum_yy\,\mu_\theta(y)$ 是 $\mu_\theta$ 的均值，$\Lambda''(\theta)$ 是其方差，因 $S$ 至少有两个点而严格为正，故 $\Lambda'$ 严格递增且连续。当 $\theta\to+\infty$ 时 $\mu_\theta$ 集中到 $\max S$，$\Lambda'(\theta)\to\max S$；$\theta\to-\infty$ 时 $\Lambda'(\theta)\to\min S$。由介值定理，存在唯一的 $\theta_x$ 使 $\Lambda'(\theta_x)=x$。

**达到下界。** $\theta\mapsto\theta x-\Lambda(\theta)$ 是凹函数，在 $\theta_x$ 处导数为零，所以 $\Lambda^*(x)=\theta_xx-\Lambda(\theta_x)$。取 $\nu=\mu_{\theta_x}$：它的均值是 $x$，满足约束；在恒等式中取 $\theta=\theta_x$ 得 $H(\mu_{\theta_x}\mid\mu)=0+\theta_xx-\Lambda(\theta_x)=\Lambda^*(x)$。

**唯一性。** 若 $\nu$ 满足约束且 $H(\nu\mid\mu)=\Lambda^*(x)$，在恒等式中取 $\theta=\theta_x$ 得 $H(\nu\mid\mu_{\theta_x})=0$，从而 $\nu=\mu_{\theta_x}$。

这就是压缩原理把 Sanov 定理化为 Cramér 定理的具体内容，也说明条件于 $\{S_n/n\approx x\}$ 时经验分布集中在 $\mu_{\theta_x}$ 附近。
