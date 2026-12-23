---
id: g-prob-ergodic
summary: Birkhoff 遍历定理把时间平均化为空间平均；混合时间度量 Markov 链多快接近平稳分布。
---

# 直觉

强大数定律说：独立同分布的观测值，其算术平均收敛到期望。可是现实中的数据往往**不独立**：今天的气温与昨天相关，Markov 链的下一步依赖当前状态，一条确定性轨道上的各点更是完全相关。尽管如此，我们仍然习惯用“沿一条长轨道的时间平均”来估计“对整个状态空间的平均”——统计物理的遍历假设、MCMC 算法都建立在这个做法上。它什么时候正确？

Birkhoff 遍历定理给出了答案：只要过程是**平稳的**，时间平均就几乎必然收敛；极限等于空间平均，当且仅当系统是**遍历的**，即状态空间不能分成两块互不往来的不变部分。独立同分布只是遍历系统最简单的例子。

遍历定理是定性的：它保证收敛，却不说多快。对 Markov 链，更实际的问题是：从某个固定状态出发，要走多少步，分布才与平稳分布相差无几？洗牌要洗几次才算洗匀？这就是**混合时间**。它用全变差距离度量，用耦合、谱隙等工具估计，是 MCMC 算法分析的核心。

# 讲解

## 保测变换与平稳过程

设 $(\Omega,\mathcal F,P)$ 是概率空间，可测映射 $T:\Omega\to\Omega$ 称为**保测的**，如果 $P(T^{-1}A)=P(A)$ 对一切 $A\in\mathcal F$ 成立。此时对任意随机变量 $f$，序列 $X_n=f\circ T^n$ 是**平稳的**：$(X_k,\dots,X_{k+m})$ 的分布与 $k$ 无关。反过来，任何平稳序列都可以实现为序列空间 $\R^{\N}$ 上的坐标过程，$T$ 取为左移位 $(\omega_0,\omega_1,\dots)\mapsto(\omega_1,\omega_2,\dots)$。

基本例子（后两个取 $\Omega=[0,1)$、Lebesgue 测度）：

- 独立同分布序列、从平稳分布出发的 Markov 链（移位保测）；
- 圆周旋转 $T(x)=x+\alpha\bmod1$；
- 倍角映射 $T(x)=2x\bmod1$（$T^{-1}$ 把一个区间变成两个各一半长的区间，测度不变）。

## 遍历性

事件 $A$ 称为**不变的**，如果 $T^{-1}A=A$。不变事件全体 $\mathcal I$ 是一个 σ-代数。

**定义** 保测变换 $T$ 称为**遍历的**，如果每个不变事件的概率都是 $0$ 或 $1$。

等价说法：满足 $f\circ T=f$ a.s. 的可测函数 $f$ 都几乎必然是常数。

- 独立同分布序列的移位是遍历的：不变事件（差一个零测集）是尾事件，由 Kolmogorov 0-1 律概率为 $0$ 或 $1$。
- 旋转 $x\mapsto x+\alpha$ 遍历当且仅当 $\alpha$ 是无理数（用 Fourier 级数证明，见题库）。
- 倍角映射是遍历的：在二进制展开下它就是独立均匀数字序列的移位。
- 有限状态平稳 Markov 链（不变分布 $\pi$ 处处为正）的移位遍历，当且仅当链**不可约**。若状态空间分成两个互不连通的类，“从第一类出发”就是一个概率介于 $0,1$ 之间的不变事件。

## Birkhoff 遍历定理

**定理（Birkhoff）** 设 $T$ 保测，$f\in L^1(P)$。则

$$\frac1n\sum_{k=0}^{n-1}f(T^k\omega)\longrightarrow E[f\mid\mathcal I](\omega)\qquad\text{a.s. 且在 }L^1\text{ 中}.$$

若 $T$ 遍历，则极限是常数 $Ef=\int f\,\dd P$。

证明的核心是**极大遍历引理**：令 $S_n=\sum_{k<n}f\circ T^k$，$M_n=\max(0,S_1,\dots,S_n)$，则 $\int_{\{M_n>0\}}f\,\dd P\ge0$。证明只有几行：在 $\{M_n>0\}$ 上 $M_n\le f+M_n\circ T$，积分并利用保测性即得。把它用于 $f-E[f\mid\mathcal I]-\varepsilon$，可证“$\limsup$ 超过 $E[f\mid\mathcal I]+\varepsilon$”的不变集概率为零。

推论与对照：

- **强大数定律**：独立同分布移位遍历，$\frac1n\sum X_k\to EX_1$。
- **正规数（Borel）**：对几乎所有 $x\in[0,1)$，二进制展开中数字 $1$ 的频率是 $\frac12$；更一般地，任何长度 $m$ 的数字块出现的频率是 $2^{-m}$。
- **von Neumann 平均遍历定理**：在 $L^2$ 中，时间平均收敛到 $f$ 在不变函数子空间上的正交投影。
- 定理的结论是“对几乎所有起点”成立，不是所有起点：倍角映射从 $x=0$ 出发永远停在 $0$。

## Markov 链的遍历定理

设有限状态 Markov 链不可约，不变分布为 $\pi$。则对任意初始分布和任意函数 $f$，

$$\frac1n\sum_{k=0}^{n-1}f(X_k)\to\sum_x\pi(x)f(x)\qquad\text{a.s.}$$

这里**不需要**非周期性。非周期性只在讨论“$X_t$ 的分布是否收敛到 $\pi$”时才需要：在两个状态间确定性交替的链，时间平均收敛到 $\frac12$，但 $X_t$ 的分布永远在振荡。

## 全变差距离与混合时间

有限集上两个概率分布的**全变差距离**为

$$\|\mu-\nu\|_{TV}=\max_A|\mu(A)-\nu(A)|=\frac12\sum_x|\mu(x)-\nu(x)|=\min\{P(X\ne Y):X\sim\mu,\ Y\sim\nu\},$$

最后的最小值取遍 $(\mu,\nu)$ 的所有**耦合**（联合分布）。

对转移矩阵为 $P$、不变分布为 $\pi$ 的不可约非周期链，定义

$$d(t)=\max_x\|P^t(x,\cdot)-\pi\|_{TV},\qquad t_{\mathrm{mix}}(\varepsilon)=\min\{t:d(t)\le\varepsilon\},\qquad t_{\mathrm{mix}}=t_{\mathrm{mix}}(\tfrac14).$$

基本事实：

- $d(t)$ 关于 $t$ 单调不增，且存在 $C$、$\alpha<1$ 使 $d(t)\le C\alpha^t$（收敛定理）。
- 令 $\bar d(t)=\max_{x,y}\|P^t(x,\cdot)-P^t(y,\cdot)\|_{TV}$，则 $d(t)\le\bar d(t)\le2d(t)$，且 $\bar d$ **次可乘**：$\bar d(s+t)\le\bar d(s)\bar d(t)$。
- 因此 $d(k\,t_{\mathrm{mix}})\le2^{-k}$，$t_{\mathrm{mix}}(\varepsilon)\le\lceil\log_2(1/\varepsilon)\rceil\,t_{\mathrm{mix}}$：阈值 $\frac14$ 的选取无关紧要，过了混合时间以后误差指数衰减。

## 估计混合时间的两种工具

**耦合**：在同一概率空间上构造从 $x,y$ 出发的两条链 $(X_t,Y_t)$，各自按 $P$ 演化，相遇后永远同行。令 $\tau=\min\{t:X_t=Y_t\}$，则

$$\|P^t(x,\cdot)-P^t(y,\cdot)\|_{TV}\le P_{x,y}(\tau>t),\qquad d(t)\le\max_{x,y}P_{x,y}(\tau>t).$$

**谱隙**：若链可逆（$\pi(x)P(x,y)=\pi(y)P(y,x)$），$P$ 的特征值都是实数，$1=\lambda_1>\lambda_2\ge\dots\ge\lambda_N\ge-1$。令 $\lambda_*=\max\{|\lambda_i|:i\ge2\}$，**松弛时间** $t_{\mathrm{rel}}=\frac{1}{1-\lambda_*}$。则

$$(t_{\mathrm{rel}}-1)\ln\frac{1}{2\varepsilon}\le t_{\mathrm{mix}}(\varepsilon)\le t_{\mathrm{rel}}\ln\frac{1}{\varepsilon\,\pi_{\min}}.$$

典型结果：$n$ 维超立方体上的惰性随机游走 $t_{\mathrm{mix}}\sim\frac12n\ln n$；$n$ 张牌的随机对换洗牌约 $\frac12n\ln n$ 次；把牌分成两叠再交错并拢的鸽尾式洗牌（riffle shuffle）约 $\frac32\log_2n$ 次（$52$ 张牌洗 $7$ 次后，全变差距离约为 $0.33$，此后每多洗一次大约减半）。这些例子还表现出**截断现象**：全变差距离在混合时间附近的一个相对很窄的窗口内从接近 $1$ 骤降到接近 $0$。

# 例题

## 例 1：$2^n$ 的首位数字

在 $2^1,2^2,2^3,\dots$ 的十进制表示中，首位数字是 $1$ 的比例趋于多少？

### 解

**第一步，化为圆周旋转。** $2^n$ 的首位是 $1$，当且仅当存在整数 $k$ 使 $10^k\le2^n<2\cdot10^k$，即 $n\log_{10}2$ 的小数部分落在 $[0,\log_{10}2)$ 内。令 $\alpha=\log_{10}2$（无理数，否则 $2^q=10^p$），$T(x)=x+\alpha\bmod1$，问题变成：轨道 $T^n(0)$ 落在 $A=[0,\log_{10}2)$ 中的频率。

**第二步，时间平均等于空间平均。** 无理旋转关于 Lebesgue 测度遍历，Birkhoff 定理给出：对几乎所有起点 $x$，频率趋于 $\lambda(A)=\log_{10}2$。

**第三步，从“几乎所有”到“起点 $0$”。** Birkhoff 定理不保证特定起点。但对旋转，不同起点的轨道只差一个平移：$T^n(x)=T^n(0)+x$。取一个“好”的起点 $x$ 和略小、略大的区间夹逼，可知起点 $0$ 也成立（这就是 Weyl 等分布定理：无理旋转的**每一条**轨道都等分布）。

所以比例是 $\log_{10}2\approx0.301$。同理首位为 $d$ 的比例是 $\log_{10}\left(1+\frac1d\right)$，这就是 Benford 定律。数值上，前 $20000$ 个 $2$ 的幂中首位为 $1$ 的约占 $30.1\%$。

## 例 2：两状态链的精确混合

状态 $\{0,1\}$，$P=\begin{pmatrix}1-p&p\\q&1-q\end{pmatrix}$，$0<p,q<1$。求 $d(t)$，并在 $p=q=\frac14$ 时求 $t_{\mathrm{mix}}$ 与松弛时间。

### 解

不变分布 $\pi=\left(\frac{q}{p+q},\frac{p}{p+q}\right)$，特征值为 $1$ 和 $\lambda=1-p-q$。

令 $\Delta_t=P^t(0,0)-\pi(0)$。由 $P^{t+1}(0,0)=(1-p)P^t(0,0)+q\big(1-P^t(0,0)\big)$ 与 $\pi(0)=(1-p)\pi(0)+q(1-\pi(0))$ 相减，得 $\Delta_{t+1}=\lambda\Delta_t$，$\Delta_0=1-\pi(0)=\pi(1)$。两点空间上全变差距离就是一个点上概率之差的绝对值：

$$\|P^t(0,\cdot)-\pi\|_{TV}=\pi(1)|\lambda|^t,\qquad\|P^t(1,\cdot)-\pi\|_{TV}=\pi(0)|\lambda|^t,$$

所以 $d(t)=\dfrac{\max(p,q)}{p+q}\,|1-p-q|^t$。

$p=q=\frac14$ 时 $\lambda=\frac12$，$d(t)=\frac12\cdot2^{-t}=2^{-(t+1)}$。$d(0)=\frac12>\frac14$，$d(1)=\frac14$，故 $t_{\mathrm{mix}}=1$。松弛时间 $t_{\mathrm{rel}}=\frac{1}{1-1/2}=2$。验证谱界：上界 $t_{\mathrm{rel}}\ln\frac{1}{\varepsilon\pi_{\min}}=2\ln8\approx4.16\ge1$，下界 $(t_{\mathrm{rel}}-1)\ln\frac{1}{2\varepsilon}=\ln2\approx0.69\le1$。

注意 $p+q=1$ 时 $\lambda=0$，一步即达平稳；$p+q>1$ 时 $\lambda<0$，分布在 $\pi$ 两侧振荡着收敛；$p=q=1$ 时链有周期 $2$，$d(t)\equiv\frac12$ 不收敛。

## 例 3：正规数

证明：对 Lebesgue 几乎所有的 $x\in[0,1)$，其二进制展开中“相邻两位是 $11$”出现的频率等于 $\frac14$。

### 解

设 $T(x)=2x\bmod1$。若 $x=0.b_1b_2b_3\dots$（二进制），则 $T^k(x)=0.b_{k+1}b_{k+2}\dots$。于是“第 $k+1$、$k+2$ 位是 $11$”等价于 $T^k(x)\in[\frac34,1)$。取 $f=\mathbf 1_{[3/4,1)}$，

$$\frac1n\#\{0\le k<n:b_{k+1}b_{k+2}=11\}=\frac1n\sum_{k=0}^{n-1}f(T^kx).$$

$T$ 保持 Lebesgue 测度且遍历，由 Birkhoff 定理，右边对几乎所有 $x$ 收敛到 $\int f\,\dd\lambda=\frac14$。

对所有有限数字块同时成立的 $x$（可数个零测例外集的并仍是零测集）称为二进制正规数。几乎所有数都是正规数，但要判断一个具体的数（如 $\sqrt2$、$\pi$）是否正规，至今仍是未解决的问题——遍历定理对“具体的起点”无能为力。

# 易错点

- **遍历定理的结论是“几乎所有起点”**。对具体的一个起点，需要额外的论证（如旋转的等分布定理）。
- **平稳不等于遍历**。以概率 $\frac12$ 取全 $0$ 序列、$\frac12$ 取全 $1$ 序列的过程是平稳的，时间平均收敛，但极限是随机变量 $E[f\mid\mathcal I]$ 而不是常数。
- **时间平均收敛不需要非周期，分布收敛需要**。周期链的 $d(t)$ 不趋于零，但 Birkhoff 平均照样收敛到 $\pi(f)$。
- **全变差距离的归一化**：$\|\mu-\nu\|_{TV}=\frac12\sum|\mu(x)-\nu(x)|$，取值在 $[0,1]$。漏掉 $\frac12$ 会差一倍。
- **混合时间看的是最坏起点**，且与松弛时间不同：$t_{\mathrm{rel}}$ 只反映渐近衰减速率，$t_{\mathrm{mix}}$ 还包含“启动”阶段，可以比 $t_{\mathrm{rel}}$ 多出一个因子（由上面的谱界，至多是 $\ln(1/\pi_{\min})$ 的量级）。超立方体上 $t_{\mathrm{rel}}=n$，而 $t_{\mathrm{mix}}\sim\frac12n\ln n$。

# 题库

## [tf] 难度2
圆周旋转 $T(x)=x+\alpha\bmod1$ 关于 $[0,1)$ 上的 Lebesgue 测度是遍历的，当且仅当 $\alpha$ 是无理数。

= 对

### 解析
若 $\alpha=\frac pq$ 是有理数，则 $T^q$ 是恒等映射，$f(x)=\cos(2\pi qx)$ 是非常数的不变函数，不遍历。若 $\alpha$ 是无理数，设 $f\in L^2$ 不变，$f=\sum c_ke^{2\pi\mathrm ikx}$，则 $f\circ T$ 的 Fourier 系数是 $c_ke^{2\pi\mathrm ik\alpha}$，由唯一性 $c_k(e^{2\pi\mathrm ik\alpha}-1)=0$；$k\ne0$ 时 $k\alpha$ 不是整数，故 $c_k=0$，$f$ 是常数。

## [choice] 难度2
设 $T(x)=2x\bmod1$。对 Lebesgue 几乎所有的 $x\in[0,1)$，$\displaystyle\lim_{n\to\infty}\frac1n\sum_{k=0}^{n-1}\big(T^kx\big)^2$ 等于

- (x) $\dfrac13$
- ( ) $\dfrac12$
- ( ) $\dfrac14$
- ( ) $x^2$

### 解析
倍角映射保持 Lebesgue 测度且遍历，Birkhoff 定理给出时间平均等于空间平均 $\int_0^1x^2\,\dd x=\frac13$。选 $\frac14$ 是先求 $x$ 的平均 $\frac12$ 再平方；极限也不依赖起点 $x$（对几乎所有 $x$ 相同）。

## [fill] 难度3
设 $\mu$ 是 $\{1,2,3,4\}$ 上的均匀分布，$\nu$ 是 $\{1,2,3,4,5,6\}$ 上的均匀分布。则 $\|\mu-\nu\|_{TV}=$ ____

= 1/3

### 解析
$\frac12\sum_x|\mu(x)-\nu(x)|=\frac12\left(4\cdot\left|\frac14-\frac16\right|+2\cdot\frac16\right)=\frac12\left(\frac13+\frac13\right)=\frac13$。也可以取 $A=\{5,6\}$：$\nu(A)-\mu(A)=\frac13$，这正是使差最大的事件。

## [choice] 难度3
在数列 $2^1,2^2,2^3,\dots$ 中，十进制首位数字为 $7$ 的项所占的比例趋于

- ( ) $\dfrac19$
- (x) $\log_{10}\dfrac87$
- ( ) $\log_{10}\dfrac76$
- ( ) $\dfrac1{10}$

### 解析
首位是 $7$ 等价于 $n\log_{10}2$ 的小数部分落在 $[\log_{10}7,\log_{10}8)$，区间长度为 $\log_{10}\frac87\approx0.058$。由无理旋转的等分布性，比例就是这个长度。$\frac19$ 是误以为九个首位数字等可能；$\log_{10}\frac76$ 是首位为 $6$ 的比例。

## [fill] 难度3
两状态 Markov 链的转移矩阵为 $P=\begin{pmatrix}2/3&1/3\\1/6&5/6\end{pmatrix}$。$P$ 除 $1$ 以外的另一个特征值是 ____

= 1/2

### 解析
两个特征值之和等于迹：$1+\lambda=\frac23+\frac56=\frac32$，所以 $\lambda=\frac12$。也可用公式 $\lambda=1-p-q=1-\frac13-\frac16$。到平稳分布的全变差距离按 $\left(\frac12\right)^t$ 衰减，松弛时间为 $2$。

## [multi] 难度4
下列 $[0,1)$ 上的变换都保持 Lebesgue 测度。其中关于 Lebesgue 测度遍历的有

- (x) $x\mapsto x+\sqrt2\bmod1$
- (x) $x\mapsto2x\bmod1$
- ( ) $x\mapsto x+\tfrac12\bmod1$
- ( ) $x\mapsto-x\bmod1$

### 解析
无理旋转和倍角映射是遍历的。旋转 $\frac12$：集合 $[0,\frac14)\cup[\frac12,\frac34)$ 不变，测度为 $\frac12$。反射 $x\mapsto-x\bmod1$：集合 $[0,\frac14)\cup(\frac34,1)$ 不变，测度为 $\frac12$（也可以说 $\cos2\pi x$ 是非常数的不变函数）。保测只是遍历的前提，不是保证。

## [tf] 难度3
有限状态空间上不可约的 Markov 链，从任意初始分布出发，$X_t$ 的分布都按全变差距离收敛到不变分布 $\pi$。

= 错

### 解析
还需要非周期。反例：两个状态之间确定性地交替，$P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，不可约，$\pi=\left(\frac12,\frac12\right)$；从状态 $0$ 出发，$X_t$ 的分布在 $\delta_0$ 与 $\delta_1$ 之间交替，与 $\pi$ 的全变差距离恒为 $\frac12$。不可约性保证的是**时间平均**收敛。

## [fill] 难度4
两状态链 $P=\begin{pmatrix}3/4&1/4\\1/4&3/4\end{pmatrix}$ 满足 $d(t)=\max_x\|P^t(x,\cdot)-\pi\|_{TV}=2^{-(t+1)}$。使 $d(t)\le\frac1{100}$ 的最小整数 $t$ 是 ____

= 6

### 解析
需要 $2^{t+1}\ge100$。$2^6=64<100$，$2^7=128\ge100$，所以 $t+1=7$，$t=6$。验证公式：$\pi=\left(\frac12,\frac12\right)$，$\lambda=1-\frac14-\frac14=\frac12$，$d(t)=\frac12\cdot\left(\frac12\right)^t$。

## [open] 难度4
设 $(X,Y)$ 是概率分布 $\mu,\nu$（有限集 $S$ 上）的任意一个耦合，即 $X\sim\mu$，$Y\sim\nu$ 定义在同一概率空间上。证明 $\|\mu-\nu\|_{TV}\le P(X\ne Y)$；并构造一个使等号成立的耦合。

### 解析
**不等式。** 对任意 $A\subset S$，

$$\mu(A)-\nu(A)=P(X\in A)-P(Y\in A)\le P(X\in A,\ Y\notin A)\le P(X\ne Y).$$

对称地 $\nu(A)-\mu(A)\le P(X\ne Y)$。对 $A$ 取最大值得 $\|\mu-\nu\|_{TV}\le P(X\ne Y)$。

**最优耦合。** 令 $m(x)=\min(\mu(x),\nu(x))$，$p=\sum_xm(x)$。由 $\frac12\sum|\mu-\nu|=\frac12\sum(\mu+\nu-2m)=1-p$ 知 $1-p=\|\mu-\nu\|_{TV}$。若 $p=1$ 则 $\mu=\nu$，取 $X=Y$ 即可；若 $p=0$ 任取独立的 $X,Y$。否则构造如下：

- 以概率 $p$：按分布 $m/p$ 取一个点 $Z$，令 $X=Y=Z$；
- 以概率 $1-p$：独立地按分布 $\frac{\mu-m}{1-p}$ 取 $X$，按分布 $\frac{\nu-m}{1-p}$ 取 $Y$。

边缘分布：$P(X=x)=p\cdot\frac{m(x)}{p}+(1-p)\cdot\frac{\mu(x)-m(x)}{1-p}=\mu(x)$，同理 $Y\sim\nu$。在第二种情形下，$\mu-m$ 与 $\nu-m$ 的支撑不相交（在每个 $x$ 处至少一个为零），所以 $X\ne Y$。于是 $P(X\ne Y)=1-p=\|\mu-\nu\|_{TV}$。

## [open] 难度5
$n$ 维超立方体 $\{0,1\}^n$ 上的惰性随机游走：每一步均匀随机选一个坐标 $i\in\{1,\dots,n\}$，再把该坐标替换为一个新的均匀随机比特。它的不变分布是均匀分布。用耦合证明 $d(t)\le n\left(1-\frac1n\right)^t$，并由此得到 $t_{\mathrm{mix}}(\varepsilon)\le\lceil n\ln(n/\varepsilon)\rceil$。

### 解析
**构造耦合。** 设两条链分别从 $x,y$ 出发。每一步让它们使用**同一个**随机坐标 $i$ 和**同一个**随机比特 $b$：两条链都把第 $i$ 个坐标设为 $b$。每条链单独来看都按规定的转移规则演化，所以这是合法的耦合；而且某个坐标一旦被选中过，两条链在该坐标上此后永远相等。

**耦合时间。** 令 $\tau$ 为所有 $n$ 个坐标都至少被选中一次的时刻（集卡问题），则 $X_t=Y_t$ 对 $t\ge\tau$ 成立。坐标 $i$ 在前 $t$ 步都没被选中的概率是 $\left(1-\frac1n\right)^t$，对 $n$ 个坐标用并的界：

$$P(\tau>t)\le n\left(1-\frac1n\right)^t\le ne^{-t/n}.$$

**从耦合到 $d(t)$。** 由耦合不等式，$\|P^t(x,\cdot)-P^t(y,\cdot)\|_{TV}\le P(X_t\ne Y_t)\le P(\tau>t)$。又因 $\pi=\sum_y\pi(y)P^t(y,\cdot)$，由三角不等式（全变差距离是范数）

$$\|P^t(x,\cdot)-\pi\|_{TV}\le\sum_y\pi(y)\|P^t(x,\cdot)-P^t(y,\cdot)\|_{TV}\le n\left(1-\frac1n\right)^t.$$

对 $x$ 取最大值得 $d(t)\le n\left(1-\frac1n\right)^t$。

**混合时间。** 取 $t=\lceil n\ln(n/\varepsilon)\rceil$，则 $ne^{-t/n}\le n\cdot\frac{\varepsilon}{n}=\varepsilon$，故 $t_{\mathrm{mix}}(\varepsilon)\le\lceil n\ln(n/\varepsilon)\rceil$。

注：这个上界的量级 $n\ln n$ 是对的，但常数不是最优的；精确的结果是 $t_{\mathrm{mix}}\sim\frac12n\ln n$，直观原因是只需更新到“剩下约 $\sqrt n$ 个坐标未更新”时，分布就已与均匀分布难以区分。
