---
id: g-prob-sde
summary: 随机微分方程强解的存在唯一性、线性方程的显式解、Girsanov 测度变换与 Feynman–Kac 公式。
---

# 直觉

常微分方程 $\dot x=b(x)$ 描述确定性的演化。现实中的系统还受到大量微小、快速、无法逐一追踪的扰动：分子碰撞、市场交易、环境噪声。把这些扰动理想化为“白噪声”，就得到形式上的方程 $\dot X_t=b(X_t)+\sigma(X_t)\,\dot B_t$。布朗运动不可导，$\dot B$ 没有逐点意义，但积分形式

$$X_t=X_0+\int_0^tb(X_s)\,\dd s+\int_0^t\sigma(X_s)\,\dd B_s$$

借助 Itô 积分完全有意义。这就是随机微分方程（SDE）。

三个问题随之而来。第一，解存在且唯一吗？与常微分方程一样，Lipschitz 条件加 Picard 迭代可以回答，只是估计时要用 Itô 等距代替普通的积分不等式。第二，改变漂移 $b$ 会怎样？Girsanov 定理给出惊人的答案：在有限时间区间上，改变漂移只相当于换一个等价的概率测度，轨道空间上的“零概率事件”不变。这是金融数学里风险中性定价、统计里扩散过程似然比的基础。第三，解的期望怎么算？Feynman–Kac 公式说 $u(t,x)=E[g(X_T)\mid X_t=x]$ 满足一个二阶抛物型偏微分方程——概率问题与分析问题可以互相翻译。

# 讲解

## 方程与解的概念

给定可测函数 $b,\sigma:[0,T]\times\R\to\R$（多维情形类似）和带滤子的概率空间上的布朗运动 $B$，考虑

$$\dd X_t=b(t,X_t)\,\dd t+\sigma(t,X_t)\,\dd B_t,\qquad X_0=\xi.$$

- **强解**：在**给定**的概率空间和布朗运动 $B$ 上，关于 $B$（与 $\xi$）生成的滤子适应的连续过程 $X$，满足积分方程。强解是驱动噪声的泛函：$X=F(\xi,B)$。
- **弱解**：允许自己选概率空间和布朗运动，只要求存在一对 $(X,B)$ 满足方程。
- **轨道唯一性**：同一空间同一 $B$ 上的两个解几乎必然处处相等。**分布唯一性**：任何两个弱解同分布。

Yamada–Watanabe 定理：弱解存在加轨道唯一，蕴含强解存在且分布唯一。

## 存在唯一性定理

**定理** 设存在常数 $K$，使对一切 $t\in[0,T]$、$x,y\in\R$，

$$|b(t,x)-b(t,y)|+|\sigma(t,x)-\sigma(t,y)|\le K|x-y|,\qquad|b(t,x)|+|\sigma(t,x)|\le K(1+|x|),$$

且 $\xi$ 与 $B$ 独立、$E\xi^2<\infty$。则方程在 $[0,T]$ 上存在唯一的强解，并且 $E\sup_{t\le T}X_t^2<\infty$。

证明梗概（Picard 迭代）：令 $X^{(0)}\equiv\xi$，

$$X^{(n+1)}_t=\xi+\int_0^tb(s,X^{(n)}_s)\,\dd s+\int_0^t\sigma(s,X^{(n)}_s)\,\dd B_s.$$

记 $\Delta_n(t)=E\sup_{s\le t}|X^{(n+1)}_s-X^{(n)}_s|^2$。对漂移部分用 Cauchy–Schwarz 不等式，对随机积分部分用 Doob 的 $L^2$ 极大不等式和 Itô 等距，再用 Lipschitz 条件，得

$$\Delta_n(t)\le C\int_0^t\Delta_{n-1}(s)\,\dd s,\qquad C=2K^2(T+4).$$

迭代得 $\Delta_n(T)\le\Delta_0(T)\frac{(CT)^n}{n!}$，可和，于是 $X^{(n)}$ 几乎必然一致收敛，极限即为解。唯一性：两个解之差 $D(t)=E\sup_{s\le t}|X_s-Y_s|^2$ 满足 $D(t)\le C\int_0^tD(s)\,\dd s$，由 Gronwall 引理 $D\equiv0$。

条件不满足时可能出的问题：

| 现象 | 例子 |
| --- | --- |
| 有限时间爆破（缺线性增长） | $\dd X=X^2\,\dd t$，$X_0=1$，$X_t=\frac{1}{1-t}$ |
| 不唯一（缺 Lipschitz） | $\dd X=3X^{1/3}\dd t+3X^{2/3}\dd B$，$X_0=0$：$X\equiv0$ 与 $X=B^3$ 都是解 |
| 只有弱解（Tanaka） | $\dd X=\operatorname{sgn}(X)\,\dd B$：弱解存在且分布唯一（是布朗运动），但没有强解，轨道唯一性也不成立 |

一维时条件可以放宽：$b$ 仍为 Lipschitz、$\sigma$ 只需 $\frac12$-Hölder 连续，就有轨道唯一性（Yamada–Watanabe），这覆盖了 $\sigma(x)=\sqrt x$ 的平方根扩散。

## 线性方程：两个基本模型

**几何布朗运动** $\dd S_t=\mu S_t\,\dd t+\sigma S_t\,\dd B_t$ 的解是 $S_t=S_0\exp\left(\left(\mu-\frac12\sigma^2\right)t+\sigma B_t\right)$。

**Ornstein–Uhlenbeck 过程** $\dd X_t=-\theta X_t\,\dd t+\sigma\,\dd B_t$（$\theta>0$）。用积分因子：$\dd(e^{\theta t}X_t)=\sigma e^{\theta t}\,\dd B_t$，于是

$$X_t=X_0e^{-\theta t}+\sigma\int_0^te^{-\theta(t-s)}\,\dd B_s.$$

$X_0=x$ 时 $X_t\sim N\left(xe^{-\theta t},\ \frac{\sigma^2}{2\theta}\left(1-e^{-2\theta t}\right)\right)$。当 $t\to\infty$ 时分布收敛到**平稳分布** $N\left(0,\frac{\sigma^2}{2\theta}\right)$；从平稳分布出发时，$\operatorname{Cov}(X_s,X_t)=\frac{\sigma^2}{2\theta}e^{-\theta|t-s|}$。下图取 $\theta=1$，$\sigma=\sqrt2$，$X_0=3$：中间是均值 $3e^{-t}$，上下两条是均值加减一个标准差，带宽趋于平稳标准差 $1$。

```plot
y = 3exp(-x)
y = 3exp(-x) + sqrt(1 - exp(-2x))
y = 3exp(-x) - sqrt(1 - exp(-2x))
x: 0, 5
y: -1.5, 3.5
```

## Girsanov 定理

**定理** 设 $(\theta_t)_{t\le T}$ 是适应过程，满足 Novikov 条件 $E\exp\left(\frac12\int_0^T\theta_s^2\,\dd s\right)<\infty$。令

$$Z_t=\exp\left(-\int_0^t\theta_s\,\dd B_s-\frac12\int_0^t\theta_s^2\,\dd s\right).$$

则 $Z$ 是鞅，$EZ_T=1$；定义新测度 $\dd Q=Z_T\,\dd P$。在 $Q$ 下，

$$\tilde B_t=B_t+\int_0^t\theta_s\,\dd s\qquad(0\le t\le T)$$

是布朗运动。

思路：$Z$ 满足 $\dd Z=-\theta Z\,\dd B$，是非负局部鞅，Novikov 条件保证它是真鞅。用乘积法则验证 $\tilde B_tZ_t$ 是 $P$-局部鞅，即 $\tilde B$ 是 $Q$-局部鞅；测度变换不改变二次变差，$\langle\tilde B\rangle_t=t$，由 Lévy 刻画 $\tilde B$ 是 $Q$-布朗运动。

常数 $\theta$ 的情形（Cameron–Martin）最直观：在 $\dd Q=\exp\left(\mu B_T-\frac12\mu^2T\right)\dd P$ 下，$B_t-\mu t$ 是布朗运动，即 $B$ 在 $Q$ 下是**带漂移 $\mu$ 的布朗运动**。所以对轨道的泛函 $F$，

$$E\big[F\big((B_t+\mu t)_{t\le T}\big)\big]=E\Big[F\big((B_t)_{t\le T}\big)\exp\left(\mu B_T-\tfrac12\mu^2T\right)\Big].$$

用途：(1) 把带漂移的问题化成无漂移的问题；(2) 对有界可测漂移 $b$ 构造 $\dd X=b(X)\,\dd t+\dd B$ 的弱解；(3) $P$ 与 $Q$ 在 $\mathcal F_T$ 上等价，几乎必然成立的轨道性质在两个测度下相同。注意在 $[0,\infty)$ 上两者一般互相奇异（由大数定律，$B_t/t$ 的极限不同）。

## Feynman–Kac 公式

设 $b,\sigma$ 满足上面存在唯一性定理的条件，$X$ 解 $\dd X=b(X)\,\dd t+\sigma(X)\,\dd B$，其**生成元**为 $\mathcal L=b\,\partial_x+\frac12\sigma^2\partial_{xx}$。

**定理** 设 $u\in C^{1,2}([0,T)\times\R)$ 在 $[0,T]\times\R$ 上连续且至多多项式增长，满足

$$\partial_tu+\mathcal Lu-r(x)u=0,\qquad u(T,x)=g(x),$$

其中 $r\ge0$ 连续。则

$$u(t,x)=E\left[\exp\left(-\int_t^Tr(X_s)\,\dd s\right)g(X_T)\,\Big|\,X_t=x\right].$$

证明：对 $Y_s=\exp\left(-\int_t^sr(X_v)\,\dd v\right)u(s,X_s)$ 用 Itô 公式，$\dd Y_s=e^{-\int r}\left[(\partial_tu+\mathcal Lu-ru)\,\dd s+\sigma\,\partial_xu\,\dd B_s\right]$，漂移项由方程为零，$Y$ 是（局部）鞅；增长条件保证是真鞅，于是 $u(t,x)=Y_t=E[Y_T]$。

$r\equiv0$ 时就是 Kolmogorov 倒向方程的概率表示。取 $r$ 为常数利率、$X$ 为漂移率等于 $r$ 的几何布朗运动、$g(x)=(x-K)^+$，就得到 Black–Scholes 方程及其期权定价公式。

# 例题

## 例 1：OU 过程的矩与平稳分布

设 $\dd X_t=-\theta X_t\,\dd t+\sigma\,\dd B_t$，$X_0=x$，$\theta>0$。求 $EX_t$、$\operatorname{Var}X_t$，并指出平稳分布。

### 解

**第一步，积分因子。** 对 $e^{\theta t}X_t$ 用乘积法则（$e^{\theta t}$ 是有界变差的，没有交叉变差项）：

$$\dd(e^{\theta t}X_t)=\theta e^{\theta t}X_t\,\dd t+e^{\theta t}(-\theta X_t\,\dd t+\sigma\,\dd B_t)=\sigma e^{\theta t}\,\dd B_t.$$

积分并乘以 $e^{-\theta t}$：$X_t=xe^{-\theta t}+\sigma\int_0^te^{-\theta(t-s)}\,\dd B_s$。

**第二步，求矩。** 随机积分的被积函数是确定性的，所以它服从正态分布，均值为 $0$，由 Itô 等距，

$$\operatorname{Var}X_t=\sigma^2\int_0^te^{-2\theta(t-s)}\,\dd s=\frac{\sigma^2}{2\theta}\left(1-e^{-2\theta t}\right),\qquad EX_t=xe^{-\theta t}.$$

**第三步，平稳分布。** $t\to\infty$ 时均值趋于 $0$、方差趋于 $\frac{\sigma^2}{2\theta}$，极限分布 $N\left(0,\frac{\sigma^2}{2\theta}\right)$。若 $X_0$ 服从该分布且与 $B$ 独立，则 $X_t$ 的方差为 $\frac{\sigma^2}{2\theta}e^{-2\theta t}+\frac{\sigma^2}{2\theta}(1-e^{-2\theta t})=\frac{\sigma^2}{2\theta}$，分布不随时间改变。

回复力 $-\theta X$ 把过程拉回原点，噪声 $\sigma\,\dd B$ 把它推开，两者平衡在方差 $\frac{\sigma^2}{2\theta}$ 处。

## 例 2：用 Feynman–Kac 公式解终值问题

求解 $\partial_tu+\frac12\partial_{xx}u=0$（$t<T$），$u(T,x)=x^2$。

### 解

这里 $b=0$，$\sigma=1$，$r=0$，$X$ 是布朗运动。给定 $X_t=x$ 时 $X_T=x+(B_T-B_t)$，其中 $B_T-B_t\sim N(0,T-t)$。由 Feynman–Kac 公式，

$$u(t,x)=E\big[(x+B_T-B_t)^2\big]=x^2+(T-t).$$

验证：$\partial_tu=-1$，$\frac12\partial_{xx}u=1$，和为 $0$；$u(T,x)=x^2$。

同理，终值为 $x^4$ 时 $u(t,x)=E[(x+\sqrt{T-t}\,Z)^4]=x^4+6x^2(T-t)+3(T-t)^2$。

## 例 3：用 Girsanov 定理算带漂移布朗运动的期望

设 $X_t=B_t+\mu t$。用测度变换计算 $E[X_T]$ 与 $E[e^{\lambda X_T}]$，并与直接计算对照。

### 解

由 Cameron–Martin 公式，对任何（适当可积的）函数 $f$，

$$E[f(B_T+\mu T)]=E\left[f(B_T)\exp\left(\mu B_T-\tfrac12\mu^2T\right)\right].$$

**取 $f(x)=x$。** 右边是 $e^{-\mu^2T/2}E[B_Te^{\mu B_T}]$。对 $N(0,T)$ 变量有 $E[B_Te^{\mu B_T}]=\frac{\dd}{\dd\mu}E[e^{\mu B_T}]=\frac{\dd}{\dd\mu}e^{\mu^2T/2}=\mu Te^{\mu^2T/2}$，所以右边等于 $\mu T$，与 $E[B_T+\mu T]=\mu T$ 一致。

**取 $f(x)=e^{\lambda x}$。** 右边 $=e^{-\mu^2T/2}E[e^{(\lambda+\mu)B_T}]=e^{-\mu^2T/2}e^{(\lambda+\mu)^2T/2}=e^{\lambda\mu T+\lambda^2T/2}$，与直接计算 $e^{\lambda\mu T}E[e^{\lambda B_T}]$ 一致。

这两个结果本身不需要 Girsanov 定理，但同一个公式对**依赖整条轨道**的泛函（如最大值、击中时间）同样成立，那时直接计算就困难了，而无漂移布朗运动的对应量可以用反射原理得到。

# 易错点

- **Itô 型 SDE 不能按普通微积分求解**。$\dd S=\sigma S\,\dd B$ 的解是 $S_0e^{\sigma B_t-\sigma^2t/2}$，不是 $S_0e^{\sigma B_t}$。
- **系数连续不保证唯一**。需要 Lipschitz 条件（或一维时的 Yamada–Watanabe 条件）；线性增长条件防止爆破。
- **强解与弱解不同**。Tanaka 方程有分布唯一的弱解却没有强解：$X$ 不能写成驱动布朗运动的泛函。
- **Girsanov 定理的符号**。$\dd Q/\dd P=\exp\left(-\int\theta\,\dd B-\frac12\int\theta^2\,\dd s\right)$ 时，$B+\int\theta\,\dd s$ 是 $Q$-布朗运动；也就是说在 $Q$ 下原来的 $B$ 获得漂移 $-\theta$。指数里的符号与漂移的符号容易配错，用 $E_Q[B_T]$ 检验一下。
- **Feynman–Kac 公式的方程是倒向的**（给终值条件，$\partial_tu+\mathcal Lu=\dots$）。换成 $v(\tau,x)=u(T-\tau,x)$ 才是通常的初值问题 $\partial_\tau v=\mathcal Lv-rv$。

# 题库

## [fill] 难度2
OU 过程 $\dd X_t=-2X_t\,\dd t+2\,\dd B_t$ 的平稳分布是 $N(0,v)$，其中 $v=$ ____

= 1

### 解析
平稳方差为 $\frac{\sigma^2}{2\theta}=\frac{4}{2\times2}=1$。也可以由 $\frac{\dd}{\dd t}E[X_t^2]=-4E[X_t^2]+4$（对 $X^2$ 用 Itô 公式：$\dd X^2=2X\,\dd X+\sigma^2\,\dd t$）令导数为零得到。

## [choice] 难度2
方程 $\dd S_t=\mu S_t\,\dd t+\sigma S_t\,\dd B_t$（$S_0>0$）的解是

- ( ) $S_0\exp\left(\mu t+\sigma B_t\right)$
- (x) $S_0\exp\left(\left(\mu-\tfrac12\sigma^2\right)t+\sigma B_t\right)$
- ( ) $S_0\exp\left(\left(\mu+\tfrac12\sigma^2\right)t+\sigma B_t\right)$
- ( ) $S_0\left(1+\mu t+\sigma B_t\right)$

### 解析
对 $\ln S_t$ 用 Itô 公式：$\dd\ln S=\frac{\dd S}{S}-\frac{1}{2S^2}\dd\langle S\rangle=\mu\,\dd t+\sigma\,\dd B-\frac12\sigma^2\,\dd t$。所以 $\ln S_t=\ln S_0+\left(\mu-\frac12\sigma^2\right)t+\sigma B_t$。$\exp(\mu t+\sigma B_t)$ 是按普通微积分求解的结果，漏掉了 Itô 修正；它的期望是 $S_0e^{(\mu+\sigma^2/2)t}$，与 $ES_t=S_0e^{\mu t}$ 矛盾。

## [choice] 难度3
设 $S$ 是几何布朗运动 $\dd S_t=\mu S_t\,\dd t+\sigma S_t\,\dd B_t$，$S_0=1$。则 $E[S_t^2]$ 等于

- ( ) $e^{2\mu t}$
- (x) $e^{(2\mu+\sigma^2)t}$
- ( ) $e^{(2\mu-\sigma^2)t}$
- ( ) $e^{(2\mu+2\sigma^2)t}$

### 解析
$S_t^2=\exp\left((2\mu-\sigma^2)t+2\sigma B_t\right)$，而 $Ee^{2\sigma B_t}=e^{2\sigma^2t}$，所以 $ES_t^2=e^{(2\mu-\sigma^2+2\sigma^2)t}=e^{(2\mu+\sigma^2)t}$。也可对 $S^2$ 用 Itô 公式：$\dd S^2=2S\,\dd S+\sigma^2S^2\,\dd t$，得 $\frac{\dd}{\dd t}ES_t^2=(2\mu+\sigma^2)ES_t^2$。$e^{2\mu t}=(ES_t)^2$，二者之差正是方差。

## [fill] 难度3
设 $X$ 是平稳的 OU 过程，满足 $\dd X_t=-X_t\,\dd t+\sqrt2\,\dd B_t$，$X_0\sim N(0,1)$ 与 $B$ 独立。则 $X_0$ 与 $X_{\ln2}$ 的相关系数是 ____

= 1/2

### 解析
$X_t=X_0e^{-t}+\sqrt2\int_0^te^{-(t-s)}\,\dd B_s$，第二项与 $X_0$ 独立，所以 $\operatorname{Cov}(X_0,X_t)=e^{-t}\operatorname{Var}X_0=e^{-t}$。平稳时各时刻方差都是 $1$，相关系数就是 $e^{-t}$，取 $t=\ln2$ 得 $\frac12$。

## [fill] 难度3
设 $u(t,x)$ 满足 $\partial_tu+\frac12\partial_{xx}u=0$（$0\le t<1$），$u(1,x)=x^4$，且至多多项式增长。则 $u(0,0)=$ ____

= 3

### 解析
由 Feynman–Kac 公式，$u(0,0)=E[B_1^4]=3$。完整的解是 $u(t,x)=x^4+6x^2(1-t)+3(1-t)^2$，可以直接验证：$\partial_tu=-6x^2-6(1-t)$，$\frac12\partial_{xx}u=6x^2+6(1-t)$。

## [tf] 难度3
若系数 $b,\sigma$ 是有界连续函数，则方程 $\dd X_t=b(X_t)\,\dd t+\sigma(X_t)\,\dd B_t$ 从任意初值出发的强解都是唯一的。

= 错

### 解析
连续性不够，需要 Lipschitz 型条件。最简单的反例甚至不需要噪声：取 $\sigma\equiv0$，$b(x)=\min(2\sqrt{|x|},2)$（有界连续），$X_0=0$，则 $X\equiv0$ 是解，而 $X_t=t^2$（$t\le1$）、$X_t=2t-1$（$t>1$）也是解。真正带噪声的经典反例是 $\dd X=3X^{1/3}\,\dd t+3X^{2/3}\,\dd B$，$X_0=0$：$X\equiv0$ 是解，由 Itô 公式 $\dd(B^3)=3B^2\,\dd B+3B\,\dd t$ 知 $X=B^3$ 也是解。

## [tf] 难度4
对 Tanaka 方程 $\dd X_t=\operatorname{sgn}(X_t)\,\dd B_t$，$X_0=0$（约定 $\operatorname{sgn}(0)=1$），弱解存在且所有弱解同分布，但轨道唯一性不成立。

= 对

### 解析
任取布朗运动 $X$，令 $B_t=\int_0^t\operatorname{sgn}(X_s)\,\dd X_s$。它是连续局部鞅，二次变差为 $\int_0^t\operatorname{sgn}(X_s)^2\,\dd s=t$，由 Lévy 刻画是布朗运动，且 $\dd X=\operatorname{sgn}(X)\,\dd B$，所以弱解存在。反过来任何解都是二次变差为 $t$ 的连续局部鞅，必为布朗运动，故分布唯一。但若 $X$ 是解，则 $-X$ 也是同一个 $B$ 驱动的解（布朗运动在零点停留的时间为零，$\operatorname{sgn}(0)$ 的约定不影响积分），轨道唯一性不成立。

## [choice] 难度4
设 $B$ 是 $P$ 下的标准布朗运动，$\theta$ 为常数，$T>0$。则 $E_P\left[B_T\exp\left(\theta B_T-\tfrac12\theta^2T\right)\right]$ 等于

- ( ) $0$
- (x) $\theta T$
- ( ) $\theta$
- ( ) $\theta^2T$

### 解析
令 $\dd Q=\exp\left(\theta B_T-\frac12\theta^2T\right)\dd P$。由 Girsanov 定理，在 $Q$ 下 $B_t-\theta t$ 是布朗运动，所以所求 $=E_Q[B_T]=\theta T$。直接验算：对 $N(0,T)$ 变量，$E[B_Te^{\theta B_T}]=\frac{\dd}{\dd\theta}e^{\theta^2T/2}=\theta Te^{\theta^2T/2}$，乘以 $e^{-\theta^2T/2}$ 得 $\theta T$。答 $0$ 的同学忽略了密度因子与 $B_T$ 的相关性。

## [multi] 难度4
对自治方程 $\dd X_t=b(X_t)\,\dd t+\sigma(X_t)\,\dd B_t$，下列系数中满足“全局 Lipschitz 条件加线性增长条件”的有

- (x) $b(x)=-x$，$\sigma(x)=1$
- (x) $b(x)=\sin x$，$\sigma(x)=\cos x$
- ( ) $b(x)=-x^3$，$\sigma(x)=1$
- ( ) $b(x)=0$，$\sigma(x)=\sqrt{|x|}$

### 解析
$-x$、$\sin x$、$\cos x$、常数的导数都有界，所以全局 Lipschitz 且线性增长。$-x^3$ 的导数 $-3x^2$ 无界，不是全局 Lipschitz 的，也不满足线性增长（尽管这个方程因为漂移指向原点而仍有唯一的全局解，但那需要别的定理）。$\sqrt{|x|}$ 在 $0$ 附近的差商 $\sqrt{|x|}/|x|\to\infty$，不是 Lipschitz 的（它是 $\frac12$-Hölder 的，一维时轨道唯一性由 Yamada–Watanabe 条件保证）。

## [open] 难度4
设 $\mu<0$，$a>0$，$X_t=B_t+\mu t$。证明 $P\left(\sup_{t\ge0}X_t\ge a\right)=e^{2\mu a}$。

### 解析
**找鞅。** 令 $\lambda=-2\mu>0$，$M_t=e^{\lambda X_t}=\exp\left(\lambda B_t+\lambda\mu t\right)$。因为 $\lambda\mu=-\frac12\lambda^2$（两边都等于 $-2\mu^2$），$M_t=\exp\left(\lambda B_t-\frac12\lambda^2t\right)$ 是指数鞅。

**停时。** 对 $b>0$，令 $T=\inf\{t:X_t=a\text{ 或 }X_t=-b\}$。因为 $X_t\to-\infty$ a.s.（$B_t/t\to0$，$\mu<0$），所以 $T<\infty$ a.s.。在 $[0,T]$ 上 $X_t\in[-b,a]$，$0<M_{t\wedge T}\le e^{\lambda a}$，停止过程有界，可选停止定理给出

$$1=EM_T=e^{\lambda a}P(X_T=a)+e^{-\lambda b}P(X_T=-b).$$

**令 $b\to\infty$。** $e^{-\lambda b}\to0$；事件 $\{X_T=a\}$（先到 $a$ 后到 $-b$）随 $b$ 增大而递增，并集是 $\{X\text{ 到达过 }a\}=\{\sup_tX_t\ge a\}$（因为每条到达 $a$ 的轨道在此之前的最小值有限）。由概率的连续性，

$$P\left(\sup_{t\ge0}X_t\ge a\right)=e^{-\lambda a}=e^{2\mu a}.$$

所以负漂移布朗运动的全局最大值服从参数为 $2|\mu|$ 的指数分布。

## [open] 难度5
设 $b,\sigma$ 满足全局 Lipschitz 条件（常数 $K$），$X,Y$ 是同一概率空间上由同一布朗运动驱动、初值相同的两个解，且 $E\sup_{t\le T}(X_t^2+Y_t^2)<\infty$。证明 $P(X_t=Y_t,\ \forall t\le T)=1$。

### 解析
令 $D_t=X_t-Y_t$，则

$$D_t=\int_0^t\big(b(X_s)-b(Y_s)\big)\,\dd s+\int_0^t\big(\sigma(X_s)-\sigma(Y_s)\big)\,\dd B_s.$$

由 $(u+v)^2\le2u^2+2v^2$ 取期望。漂移项用 Cauchy–Schwarz 不等式：

$$E\left(\int_0^t\big(b(X_s)-b(Y_s)\big)\,\dd s\right)^2\le t\,E\int_0^t\big(b(X_s)-b(Y_s)\big)^2\,\dd s\le TK^2\int_0^tE[D_s^2]\,\dd s.$$

随机积分项用 Itô 等距（被积过程平方可积，因为 $|\sigma(X)-\sigma(Y)|\le K|D|$ 且 $D$ 的二阶矩有限）：

$$E\left(\int_0^t\big(\sigma(X_s)-\sigma(Y_s)\big)\,\dd B_s\right)^2=E\int_0^t\big(\sigma(X_s)-\sigma(Y_s)\big)^2\,\dd s\le K^2\int_0^tE[D_s^2]\,\dd s.$$

记 $\phi(t)=E[D_t^2]$（有界），得

$$\phi(t)\le2K^2(T+1)\int_0^t\phi(s)\,\dd s,\qquad0\le t\le T.$$

由 Gronwall 引理，$\phi\equiv0$：若 $\phi\le C\int_0^t\phi$ 且 $\phi\le M$，迭代得 $\phi(t)\le M\frac{(Ct)^n}{n!}\to0$。

于是对每个固定的 $t$，$P(X_t=Y_t)=1$。取 $[0,T]$ 中全体有理数，可数个零测集的并仍为零测集，所以几乎必然 $X_t=Y_t$ 对所有有理 $t$ 成立；再由两个过程的轨道连续性，对所有 $t\le T$ 成立。
