---
id: g-dyn-ergodic
summary: 研究连续映射的不变测度：它们何时存在、何时唯一，遍历与混合的强弱层次，以及度量随机程度的测度熵。
---

# 直觉

拓扑动力系统问的是“轨道能到哪儿”，遍历论问的是“轨道在各处待多久”。Birkhoff 遍历定理已经告诉我们：只要有一个不变的概率测度，时间平均就对几乎所有起点收敛。但给定一个具体的映射，测度从哪里来？有几个？倍增映射 $E_2(x)=2x\bmod1$ 保持 Lebesgue 测度，可它也保持集中在不动点 $0$ 上的点测度 $\delta_0$，保持均匀分布在周期轨道 $\{\frac13,\frac23\}$ 上的测度，还保持无穷多个别的测度。每个测度都有自己的“几乎所有点”，给出的统计规律各不相同。所以第一件事是把一个系统的全部不变测度看成一个整体来研究。

第二件事是区分“搅动”的强弱。往咖啡里倒一点奶，端着杯子整体转动，奶会跑遍杯子的每个方位，却始终是一团；用勺子搅，奶才会均匀地散开。前者像无理旋转：遍历，但不混合。后者像倍增映射：任何一个集合经过多次迭代后，都均匀地铺在整个空间里，$\mu(T^{-n}A\cap B)\to\mu(A)\mu(B)$。

第三件事是给“随机程度”一个数。两个 Bernoulli 移位——抛硬币的序列和掷三面骰子的序列——都混合，从谱的角度完全无法区分，它们是不是同一个系统？Kolmogorov 引入测度熵回答了这个问题：前者每一步产生 $\ln2$ 的信息，后者是 $\ln3$，所以不同构。

# 讲解

## 不变测度的存在与结构

设 $X$ 是紧度量空间，$f:X\to X$ 连续，$\mathcal M(X)$ 是 $X$ 上 Borel 概率测度的全体，赋予弱\*拓扑（$\mu_n\to\mu$ 指 $\int\varphi\,\dd\mu_n\to\int\varphi\,\dd\mu$ 对一切 $\varphi\in C(X)$ 成立）。由 Riesz 表示定理和 Banach–Alaoglu 定理，$\mathcal M(X)$ 是紧的。测度 $\mu$ 称为 $f$-**不变的**，如果 $\mu(f^{-1}A)=\mu(A)$ 对一切 Borel 集成立；等价地，

$$\int\varphi\circ f\,\dd\mu=\int\varphi\,\dd\mu\qquad\text{对一切 }\varphi\in C(X).$$

不变概率测度的全体记作 $\mathcal M_f(X)$。

**定理（Krylov–Bogolyubov）** 紧度量空间上的连续映射至少有一个不变的 Borel 概率测度。

证明：任取 $\nu\in\mathcal M(X)$（例如一个点测度），令 $\mu_n=\frac1n\sum_{k=0}^{n-1}f^k_*\nu$，其中 $f^k_*\nu(A)=\nu(f^{-k}A)$。由紧性有子列 $\mu_{n_j}\to\mu$。对 $\varphi\in C(X)$，

$$\left|\int\varphi\circ f\,\dd\mu_n-\int\varphi\,\dd\mu_n\right|=\frac1n\left|\int\varphi\circ f^n\,\dd\nu-\int\varphi\,\dd\nu\right|\le\frac{2\|\varphi\|_\infty}{n}\to0,$$

沿子列取极限即得 $\mu$ 不变。

**$\mathcal M_f(X)$ 的结构**

- 它是凸集，且在弱\*拓扑下紧。
- 它的**端点恰好是遍历测度**。若 $\mu$ 不遍历，取不变集 $A$，$0<\mu(A)<1$，则 $\mu$ 是它在 $A$ 与 $A^c$ 上的条件测度的凸组合，不是端点。反之，若 $\mu$ 遍历且 $\mu=t\mu_1+(1-t)\mu_2$，则 $\mu_1\ll\mu$，密度 $\frac{\dd\mu_1}{\dd\mu}$ 是不变函数，因而是常数，$\mu_1=\mu$。
- 两个不同的遍历测度互相奇异；每个不变测度都能写成遍历测度的“积分平均”（遍历分解）。

所以遍历测度是基本的积木。不变测度只有一个的系统称为**唯一遍历**的，见下一小节。

**测度住在哪里** Poincaré 回归定理说：若 $\mu$ 不变，$\mu(A)>0$，则 $A$ 中 $\mu$-几乎所有的点都无穷多次回到 $A$。把它用于可数拓扑基中的每个开集，得到：$\mu$-几乎所有的点都是回复点。因此任何不变测度都集中在回复点集的闭包上，从而集中在非游荡集 $\Omega(f)$ 上。对遍历的 $\mu$ 还有 **Kac 引理**：从 $A$ 出发首次回到 $A$ 的时间 $\tau_A$ 满足 $\int_A\tau_A\,\dd\mu=1$，即平均回归时间是 $\frac{1}{\mu(A)}$。

## 唯一遍历

**定理** 对紧度量空间上的连续映射 $f$，下列条件等价：

1. $f$ 唯一遍历，唯一的不变测度记为 $\mu$；
2. 对每个 $\varphi\in C(X)$，时间平均 $\frac1n\sum_{k=0}^{n-1}\varphi(f^kx)$ 关于 $x$ **一致**收敛到常数 $\int\varphi\,\dd\mu$；
3. 对每个 $\varphi\in C(X)$ 和**每个** $x$，时间平均收敛到一个与 $x$ 无关的常数。

Birkhoff 定理里的“几乎所有点”在这里升级成了“所有点”。无理旋转是唯一遍历的（题库中用 Fourier 系数证明），于是它的每一条轨道都在圆周上等分布，这就是 Weyl 等分布定理。倍增映射离唯一遍历最远：它有不可数多个遍历测度，例如把参数为 $(p,1-p)$ 的独立数字序列经二进制展开搬到 $[0,1)$ 上，不同的 $p$ 给出互相奇异的不变测度，$p=\frac12$ 才是 Lebesgue 测度。

## 遍历、弱混合、混合

设 $T$ 是概率空间 $(X,\mathcal B,\mu)$ 上的保测变换。对可测集 $A,B$，比较 $\mu(T^{-n}A\cap B)$ 与 $\mu(A)\mu(B)$：

| 性质 | 条件（对一切可测集 $A,B$） |
| --- | --- |
| 遍历 | $\dfrac1n\sum_{k=0}^{n-1}\mu(T^{-k}A\cap B)\to\mu(A)\mu(B)$ |
| 弱混合 | $\dfrac1n\sum_{k=0}^{n-1}\big\lvert\mu(T^{-k}A\cap B)-\mu(A)\mu(B)\big\rvert\to0$ |
| 混合 | $\mu(T^{-n}A\cap B)\to\mu(A)\mu(B)$ |

混合 $\Rightarrow$ 弱混合 $\Rightarrow$ 遍历，反向都不成立。混合是说 $T^{-n}A$ 与 $B$ 渐近独立；遍历只要求平均意义下独立。条件只需对一个生成 $\mathcal B$ 的半代数（如区间、柱集）验证。

用 **Koopman 算子** $U_T\varphi=\varphi\circ T$（$L^2(\mu)$ 上的等距）可以把这些性质翻译成谱的语言：

- 遍历 $\iff$ 特征值 $1$ 的特征函数只有常数；
- 弱混合 $\iff$ 除常数外 $U_T$ 没有任何特征函数 $\iff$ $T\times T$ 关于 $\mu\times\mu$ 遍历；
- 混合 $\iff$ 对一切 $\varphi,\psi\in L^2$，相关系数 $\int(\varphi\circ T^n)\,\overline\psi\,\dd\mu-\int\varphi\,\dd\mu\int\overline\psi\,\dd\mu\to0$。

| 系统 | 遍历 | 弱混合 | 混合 |
| --- | --- | --- | --- |
| 有理旋转 | 否 | 否 | 否 |
| 无理旋转 | 是 | 否 | 否 |
| 倍增映射（Lebesgue 测度）、Bernoulli 移位 | 是 | 是 | 是 |
| Markov 移位，转移矩阵不可约但有周期 | 是 | 否 | 否 |
| Markov 移位，转移矩阵不可约且非周期 | 是 | 是 | 是 |

无理旋转不弱混合，因为 $e^{2\pi\mathrm ikx}$ 是特征函数：$U_T e^{2\pi\mathrm ikx}=e^{2\pi\mathrm ik\alpha}e^{2\pi\mathrm ikx}$。弱混合而不混合的例子存在，但要专门构造。

## 测度熵

设 $\xi=\{A_1,\dots,A_m\}$ 是 $X$ 的有限可测分割。它的**熵**

$$H_\mu(\xi)=-\sum_{i=1}^m\mu(A_i)\ln\mu(A_i)\qquad(0\ln0=0)$$

是“得知 $x$ 落在哪一块”平均获得的信息量，$0\le H_\mu(\xi)\le\ln m$，各块等测度时取到最大值。两个分割的**加细** $\xi\vee\eta=\{A\cap B\}$。令

$$\xi^n=\xi\vee T^{-1}\xi\vee\cdots\vee T^{-(n-1)}\xi,$$

它的每一块由长为 $n$ 的旅程（$x,Tx,\dots,T^{n-1}x$ 各落在 $\xi$ 的哪一块）确定。

**定义** $T$ 关于分割 $\xi$ 的熵，以及 $T$ 的**测度熵**（Kolmogorov–Sinai 熵）：

$$h_\mu(T,\xi)=\lim_{n\to\infty}\frac1nH_\mu(\xi^n),\qquad h_\mu(T)=\sup_\xi h_\mu(T,\xi).$$

极限存在，是因为 $a_n=H_\mu(\xi^n)$ 次可加：$a_{n+m}\le a_n+a_m$（用到 $H(\xi\vee\eta)\le H(\xi)+H(\eta)$ 和 $T$ 保测）。$h_\mu(T,\xi)$ 是通过 $\xi$ 观察系统时，每一步平均得到的新信息。

上确界看起来没法算，下面的定理解决了这个问题。

**定理（Kolmogorov–Sinai）** 若 $\xi$ 是**生成分割**，即 $\{T^{-n}\xi\}_{n\ge0}$（$T$ 可逆时取 $n\in\Z$）生成整个 σ-代数（差零测集），则 $h_\mu(T)=h_\mu(T,\xi)$。

基本性质：测度熵是保测同构下的不变量；$h_\mu(T^k)=k\,h_\mu(T)$；$\mu\mapsto h_\mu(T)$ 是仿射的。

| 系统 | 测度熵 |
| --- | --- |
| Bernoulli 移位，概率 $(p_0,\dots,p_{N-1})$ | $-\sum_ip_i\ln p_i$ |
| Markov 移位，平稳分布 $\pi$、转移矩阵 $P$ | $-\sum_{i,j}\pi_iP_{ij}\ln P_{ij}$ |
| 倍增映射，Lebesgue 测度 | $\ln2$ |
| 圆周旋转，Lebesgue 测度 | $0$ |
| 集中在一条周期轨道上的测度 | $0$ |

Bernoulli 移位的计算：按第 $0$ 个坐标分割是生成分割，$\xi^n$ 的块是长为 $n$ 的柱集，测度为 $p_{s_0}\cdots p_{s_{n-1}}$；各坐标独立，所以 $H_\mu(\xi^n)=nH_\mu(\xi)$。无理旋转：取两段弧的分割，$\xi^n$ 的块由 $2n$ 个分点切出，至多 $2n$ 块，$H_\mu(\xi^n)\le\ln(2n)$，除以 $n$ 趋于零。

**熵的含义（Shannon–McMillan–Breiman）** 若 $\mu$ 遍历，记 $\xi^n(x)$ 为 $\xi^n$ 中含 $x$ 的那一块，则对几乎所有 $x$，$-\frac1n\ln\mu(\xi^n(x))\to h_\mu(T,\xi)$。典型的长为 $n$ 的旅程，概率约为 $e^{-nh}$，这样的旅程约有 $e^{nh}$ 条。

**作为同构不变量** 概率为 $(\frac12,\frac12)$ 与 $(\frac13,\frac13,\frac13)$ 的 Bernoulli 移位熵分别是 $\ln2$ 和 $\ln3$，所以不同构，尽管它们的 Koopman 算子酉等价。Ornstein 后来证明了反方向：熵相等的两个双边 Bernoulli 移位一定同构。

## 变分原理

**定理（变分原理）** 设 $f$ 是紧度量空间 $X$ 上的连续映射，则

$$h_{\mathrm{top}}(f)=\sup\{h_\mu(f):\ \mu\in\mathcal M_f(X)\},$$

并且上确界只需对遍历测度取。

拓扑熵数的是所有可分辨的轨道段，测度熵只数对 $\mu$ 来说典型的轨道段，所以 $h_\mu\le h_{\mathrm{top}}$；定理说差距可以任意小。达到上确界的测度叫**最大熵测度**：$N$ 个符号的全移位上是均匀的 Bernoulli 测度，倍增映射上是 Lebesgue 测度，不可约的有限型子移位上是一个特定的 Markov 测度（Parry 测度，见例 2）。

## Lyapunov 指数

Birkhoff 定理用在导数上，就得到轨道分离速率的统计描述。设 $f$ 是区间上分段 $C^1$ 的映射，$\mu$ 是遍历的不变测度，$\ln|f'|\in L^1(\mu)$。由链式法则 $(f^n)'(x)=\prod_{k<n}f'(f^kx)$，对 $\mu$-几乎所有 $x$，

$$\lambda=\lim_{n\to\infty}\frac1n\ln\big|(f^n)'(x)\big|=\lim_{n\to\infty}\frac1n\sum_{k=0}^{n-1}\ln|f'(f^kx)|=\int\ln|f'|\,\dd\mu.$$

$\lambda$ 称为 $\mu$ 的 **Lyapunov 指数**。$\lambda>0$ 表示无限接近的两条轨道以 $e^{\lambda n}$ 的速率分开，是敏感依赖的定量形式。它依赖测度：倍增映射对任何不变测度都有 $\lambda=\ln2$，而 $4x(1-x)$ 对 $\delta_0$ 的指数是 $\ln|f'(0)|=\ln4$，对绝对连续的不变测度是 $\ln2$（例 1）。熵与指数之间有 Ruelle 不等式 $h_\mu(f)\le\max(\lambda,0)$；倍增映射的 Lebesgue 测度和例 1 中的测度都使等号成立。

# 例题

## 例 1：$4x(1-x)$ 的不变密度与 Lyapunov 指数

设 $f(x)=4x(1-x)$，$x\in[0,1]$。求一个绝对连续的不变概率测度，并计算它的 Lyapunov 指数。

### 解

**第一步，从帐篷映射搬测度。** 帐篷映射 $T(x)=\min(2x,2-2x)$ 保持 Lebesgue 测度 $m$：一个区间的原像是两个长度各一半的区间。它关于 $m$ 遍历，证法与倍增映射相同。已知 $h(x)=\sin^2\frac{\pi x}{2}$ 满足 $h\circ T=f\circ h$，所以 $\mu=h_*m$ 是 $f$ 的遍历不变测度。

**第二步，求密度。** $h$ 递增，$\mu([0,y])=m(h^{-1}[0,y])=h^{-1}(y)=\frac2\pi\arcsin\sqrt y$。求导：

$$\rho(y)=\frac2\pi\cdot\frac{1}{\sqrt{1-y}}\cdot\frac{1}{2\sqrt y}=\frac{1}{\pi\sqrt{y(1-y)}},\qquad0<y<1.$$

密度在两端趋于无穷：轨道在 $0$ 和 $1$ 附近停留得多，在中间停留得少。

**第三步，Lyapunov 指数。** $\lambda=\int_0^1\ln|f'(y)|\,\rho(y)\,\dd y$。换元 $y=h(x)$，测度变回 $\dd x$，而

$$|f'(h(x))|=4\left|1-2\sin^2\tfrac{\pi x}{2}\right|=4|\cos\pi x|.$$

于是

$$\lambda=\int_0^1\ln\big(4|\cos\pi x|\big)\,\dd x=\ln4+\int_0^1\ln|\cos\pi x|\,\dd x=\ln4-\ln2=\ln2,$$

其中用到经典积分 $\int_0^{\pi/2}\ln\cos t\,\dd t=-\frac\pi2\ln2$。

结果与帐篷映射的 $\ln2$ 相同。这不是巧合：对 $f^n\circ h=h\circ T^n$ 求导得 $(f^n)'(h(x))=(T^n)'(x)\cdot\dfrac{h'(T^nx)}{h'(x)}$，取 $\frac1n\ln$ 后，最后那个分式对几乎所有 $x$ 不起作用。$\mu$ 的测度熵也是 $\ln2$，等于拓扑熵，$\mu$ 是最大熵测度。

## 例 2：黄金分割移位上熵最大的 Markov 测度

在不出现相邻两个 $1$ 的 $0$-$1$ 序列空间 $\Sigma_A^+$ 上，考虑转移矩阵为 $P=\begin{pmatrix}1-p&p\\1&0\end{pmatrix}$（$0<p<1$）的平稳 Markov 测度 $\mu_p$。求 $h_{\mu_p}(\sigma)$，并求使熵最大的 $p$。

### 解

**第一步，平稳分布。** $\pi P=\pi$ 给出 $\pi_1=p\,\pi_0$，结合 $\pi_0+\pi_1=1$：$\pi_0=\frac{1}{1+p}$，$\pi_1=\frac{p}{1+p}$。

**第二步，熵。** 从状态 $1$ 出发下一步是确定的，不贡献熵；从状态 $0$ 出发贡献 $H(p)=-p\ln p-(1-p)\ln(1-p)$。所以

$$h(p)=-\sum_{i,j}\pi_iP_{ij}\ln P_{ij}=\frac{H(p)}{1+p}.$$

例如 $p=\frac12$ 时 $h=\frac23\ln2\approx0.462$。

**第三步，求最大值。** $H'(p)=\ln\frac{1-p}{p}$，令 $h'(p)=0$：

$$(1+p)\ln\frac{1-p}{p}=-p\ln p-(1-p)\ln(1-p).$$

整理得 $2\ln(1-p)=\ln p$，即 $(1-p)^2=p$，$p^2-3p+1=0$，在 $(0,1)$ 内的根是

$$p=\frac{3-\sqrt5}{2}=\frac{1}{\varphi^2}\approx0.382,\qquad\varphi=\frac{1+\sqrt5}{2}.$$

此时 $1-p=\frac1\varphi$，$1+p=\frac{\varphi^2+1}{\varphi^2}$，$H(p)=\frac{1}{\varphi}\ln\varphi+\frac{2}{\varphi^2}\ln\varphi=\frac{\varphi+2}{\varphi^2}\ln\varphi$。由 $\varphi^2=\varphi+1$ 知 $\varphi+2=\varphi^2+1$，所以

$$h_{\max}=\frac{H(p)}{1+p}=\ln\varphi\approx0.481.$$

这正是黄金分割移位的拓扑熵 $\ln\rho(A)$：变分原理中的上确界被这个 Markov 测度取到，它就是 Parry 测度。

## 例 3：Gauss 映射的不变测度

Gauss 映射 $G(x)=\frac1x-\left\lfloor\frac1x\right\rfloor$（$0<x\le1$）把 $x$ 的连分数展开 $[a_1,a_2,a_3,\dots]$ 左移一位，其中 $a_1=\lfloor\frac1x\rfloor$。验证 Gauss 测度 $\mu(A)=\dfrac{1}{\ln2}\displaystyle\int_A\frac{\dd x}{1+x}$ 是不变的。

### 解

只需对区间 $[0,a]$（$0<a\le1$）验证 $\mu(G^{-1}[0,a])=\mu([0,a])$，这类区间生成 Borel σ-代数。

**右边：** $\mu([0,a])=\frac{1}{\ln2}\ln(1+a)$。

**左边：** $G(x)\le a$ 且 $\lfloor\frac1x\rfloor=n$ 等价于 $n\le\frac1x\le n+a$，即 $x\in\left[\frac{1}{n+a},\frac1n\right]$。所以

$$\mu(G^{-1}[0,a])=\frac{1}{\ln2}\sum_{n=1}^\infty\left[\ln\left(1+\frac1n\right)-\ln\left(1+\frac{1}{n+a}\right)\right]=\frac{1}{\ln2}\sum_{n=1}^\infty\ln\frac{(n+1)(n+a)}{n(n+a+1)}.$$

前 $N$ 项的和是对数里的乘积：

$$\prod_{n=1}^N\frac{n+1}{n}\cdot\prod_{n=1}^N\frac{n+a}{n+a+1}=(N+1)\cdot\frac{1+a}{N+1+a}\longrightarrow1+a.$$

所以左边也等于 $\frac{1}{\ln2}\ln(1+a)$。

Gauss 映射关于这个测度是遍历的（这里不证）。由 Birkhoff 定理，几乎所有实数的连分数展开中，各个数字出现的频率都由 Gauss 测度决定，题库中算了数字 $1$ 的频率。

# 易错点

- **以为“几乎所有点”与测度无关。** 倍增映射对 Lebesgue 几乎所有点的统计，与对 $\delta_0$ 或 Bernoulli $(\frac13,\frac23)$ 测度的典型点的统计完全不同。说“典型轨道”必须先说对哪个不变测度。
- **把遍历当成混合。** 无理旋转遍历，甚至唯一遍历，但 $\mu(T^{-n}A\cap A)$ 不收敛到 $\mu(A)^2$：$n\alpha$ 接近整数时 $T^{-n}A$ 几乎与 $A$ 重合。
- **只用一个分割算熵。** $h_\mu(T,\xi)$ 依赖分割，粗的分割会漏掉信息（平凡分割给出 $0$）。只有生成分割才保证 $h_\mu(T)=h_\mu(T,\xi)$。
- **Markov 测度的熵漏掉平稳分布的权重。** 公式是 $-\sum\pi_iP_{ij}\ln P_{ij}$，每一行的熵要按 $\pi_i$ 加权，不是各行熵的简单平均或求和。
- **把测度熵与拓扑熵混为一谈。** 拓扑熵是所有不变测度的熵的上确界。拓扑熵为正的系统照样有熵为零的不变测度（周期轨道上的测度）。

# 题库

## [choice] 难度1
概率为 $\left(\frac12,\frac12\right)$ 的 Bernoulli 移位的测度熵是

- (x) $\ln2$
- ( ) $\frac12\ln2$
- ( ) $2\ln2$
- ( ) $0$

### 解析
$h=-\sum p_i\ln p_i=-2\cdot\frac12\ln\frac12=\ln2$。$\frac12\ln2$ 是只算了一项；$2\ln2$ 是漏了权重 $p_i$；熵为 $0$ 的是确定性很强的系统，如旋转。

## [tf] 难度2
紧度量空间上的任何连续映射都至少有一个不变的 Borel 概率测度。

= 对

### 解析
这是 Krylov–Bogolyubov 定理。任取一个点测度，把它沿轨道前 $n$ 步的推前取平均，由概率测度空间的弱\*紧性取收敛子列，极限就是不变测度。紧性和连续性都不能少：$\R$ 上的平移 $x\mapsto x+1$ 没有不变的概率测度；$[0,1]$ 上令 $f(x)=\frac x2$（$x>0$）、$f(0)=1$，这个不连续的映射也没有。

## [fill] 难度2
倍增映射 $E_2$ 关于 $[0,1)$ 上的 Lebesgue 测度遍历。在 $A=\left[0,\frac18\right)$ 中按 Lebesgue 测度随机取一点，它首次回到 $A$ 所需步数的平均值是 ____ 。

= 8

### 解析
Kac 引理：对遍历的保测变换，$\int_A\tau_A\,\dd\mu=1$，所以在 $A$ 上的条件平均回归时间是 $\frac{1}{\mu(A)}=8$。集合越小，回来得越慢，且恰好成反比。

## [tf] 难度2
圆周上的无理旋转关于 Lebesgue 测度是混合的。

= 错

### 解析
它遍历，但不混合，连弱混合都不是：$e^{2\pi\mathrm ix}$ 是 Koopman 算子的非常数特征函数。直接看：取 $A$ 为一段短弧，存在 $n_j\to\infty$ 使 $n_j\alpha$ 任意接近整数，此时 $T^{-n_j}A$ 几乎与 $A$ 重合，$\mu(T^{-n_j}A\cap A)\to\mu(A)\ne\mu(A)^2$。

## [fill] 难度2
概率为 $\left(\frac14,\frac14,\frac14,\frac14\right)$ 的 Bernoulli 移位的测度熵等于 ____ $\times\ln2$。

= 2

### 解析
$h=-4\cdot\frac14\ln\frac14=\ln4=2\ln2$。它与概率为 $\left(\frac12,\frac12\right)$ 的 Bernoulli 移位的平方（一次移两位）有相同的熵，事实上两者同构。

## [choice] 难度3
三个状态的 Markov 链：从状态 $0$ 等概率地转到 $1$ 或 $2$，从 $1$ 和 $2$ 都必然回到 $0$。对应的平稳 Markov 移位的测度熵是

- ( ) $\ln2$
- (x) $\frac12\ln2$
- ( ) $\frac13\ln2$
- ( ) $\ln3$

### 解析
平稳分布：链每两步回到 $0$ 一次，$\pi=\left(\frac12,\frac14,\frac14\right)$（验证：$\pi_0=\pi_1+\pi_2$，$\pi_1=\pi_2=\frac12\pi_0$）。只有从状态 $0$ 出发的一步有随机性，贡献 $\ln2$，按权重 $\pi_0=\frac12$ 计：$h=\frac12\ln2$。答 $\ln2$ 是漏了平稳分布的权重；$\frac13\ln2$ 是误把 $\pi$ 当成均匀分布。

## [multi] 难度3
关于概率空间上的保测变换，下列说法正确的有

- (x) 混合的变换一定遍历
- ( ) 遍历的变换一定弱混合
- (x) Bernoulli 移位是混合的
- ( ) 唯一遍历的系统关于它唯一的不变测度一定混合

### 解析
混合 $\Rightarrow$ 弱混合 $\Rightarrow$ 遍历。Bernoulli 移位中，依赖不相交坐标的两个柱集独立，所以对柱集 $A,B$，$n$ 充分大时 $\mu(T^{-n}A\cap B)=\mu(A)\mu(B)$ 严格成立；一般的可测集用柱集逼近，故混合。无理旋转同时是两个错误说法的反例：它遍历、唯一遍历，却不弱混合，更不混合。

## [choice] 难度3
映射 $f(x)=x^2$（$X=[0,1]$）的遍历不变 Borel 概率测度共有

- ( ) $1$ 个
- (x) $2$ 个
- ( ) 无穷多个
- ( ) $0$ 个

### 解析
由 Poincaré 回归定理，不变测度的几乎所有点都是回复点。$f^n(x)=x^{2^n}$，回复点只有不动点 $0$ 和 $1$，所以任何不变测度都形如 $t\delta_0+(1-t)\delta_1$。其中的端点，即遍历测度，是 $\delta_0$ 和 $\delta_1$ 两个。Lebesgue 测度不是不变的；不变测度有无穷多个（$t$ 任意），但遍历的只有两个。

## [tf] 难度3
若连续映射 $f$ 的拓扑熵为正，则 $f$ 的每个不变概率测度的测度熵都为正。

= 错

### 解析
变分原理只说拓扑熵是测度熵的上确界。倍增映射的拓扑熵是 $\ln2$，但点测度 $\delta_0$（$0$ 是不动点）是不变测度，熵为 $0$；任何集中在周期轨道上的测度熵都是 $0$。

## [choice] 难度4
斜帐篷映射 $f(x)=4x$（$0\le x\le\frac14$），$f(x)=\frac43(1-x)$（$\frac14\le x\le1$）保持 Lebesgue 测度并且遍历。它关于 Lebesgue 测度的 Lyapunov 指数是

- (x) $\ln4-\frac34\ln3$
- ( ) $\ln2$
- ( ) $\frac12\ln4+\frac12\ln\frac43$
- ( ) $\frac14\ln4+\frac34\ln\frac34$

### 解析
$\lambda=\int_0^1\ln|f'|\,\dd x=\frac14\ln4+\frac34\ln\frac43=\ln4-\frac34\ln3\approx0.562$。两个斜率的对数要按各自区间的长度加权，各取一半是错的；含 $\ln\frac34$ 的那个式子把对数的符号写反了。$\ln2$ 是这个映射的拓扑熵（两个满分支），大于 $\lambda$；这里 $\lambda$ 等于概率为 $\left(\frac14,\frac34\right)$ 的 Bernoulli 移位的熵，即 Lebesgue 测度的测度熵。

## [choice] 难度4
Gauss 映射关于 Gauss 测度 $\dd\mu=\dfrac{1}{\ln2}\dfrac{\dd x}{1+x}$ 遍历。对几乎所有 $x\in(0,1)$，连分数展开 $[a_1,a_2,\dots]$ 中数字 $1$ 出现的频率是

- (x) $\log_2\frac43$
- ( ) $\frac12$
- ( ) $\log_2\frac32$
- ( ) $\frac13$

### 解析
$a_n=1$ 等价于 $G^{n-1}(x)\in\left(\frac12,1\right]$。由 Birkhoff 定理，频率等于 $\mu\left(\left(\frac12,1\right]\right)=\frac{1}{\ln2}\left[\ln2-\ln\frac32\right]=\log_2\frac43\approx0.415$。$\frac12$ 是用 Lebesgue 测度量了这个区间，但 Lebesgue 测度不是 Gauss 映射的不变测度；$\log_2\frac32$ 是区间 $\left[0,\frac12\right]$ 的 Gauss 测度，即数字不小于 $2$ 的频率。

## [open] 难度3
设 $T$ 是概率空间 $(X,\mathcal B,\mu)$ 上的保测变换。(1) 证明：若 $T$ 混合，则 $T$ 遍历。(2) 证明圆周 $\R/\Z$ 上的无理旋转 $R_\alpha$ 关于 Lebesgue 测度不混合。

### 解析
**(1)** 设 $A$ 是不变集，$T^{-1}A=A$。则 $T^{-n}A=A$，$\mu(T^{-n}A\cap A)=\mu(A)$ 对一切 $n$ 成立。混合性要求它趋于 $\mu(A)^2$，所以 $\mu(A)=\mu(A)^2$，$\mu(A)\in\{0,1\}$。

**(2)** 取 $A=\left[0,\frac14\right)$。$R_\alpha^{-n}A=A-n\alpha$ 是把 $A$ 平移 $-n\alpha$ 得到的弧。记 $\|t\|$ 为 $t$ 到最近整数的距离，则两段长为 $\frac14$、相对平移 $\|n\alpha\|$ 的弧的交的长度至少为 $\frac14-\|n\alpha\|$。无理旋转的轨道稠密，存在 $n_j\to\infty$ 使 $\|n_j\alpha\|\to0$，于是

$$\mu\big(R_\alpha^{-n_j}A\cap A\big)\ge\frac14-\|n_j\alpha\|\to\frac14\ne\frac1{16}=\mu(A)^2.$$

所以 $\mu(R_\alpha^{-n}A\cap A)$ 不收敛到 $\mu(A)^2$，$R_\alpha$ 不混合。

## [open] 难度4
设 $\alpha$ 是无理数。证明圆周 $\R/\Z$ 上的旋转 $R_\alpha$ 唯一遍历：它的不变 Borel 概率测度只有 Lebesgue 测度。并由此说明每一条轨道都等分布。

### 解析
设 $\mu$ 是 $R_\alpha$ 的不变 Borel 概率测度，记 $e_k(x)=e^{2\pi\mathrm ikx}$，$\hat\mu(k)=\int e_k\,\dd\mu$。

**第一步，Fourier 系数。** $e_k(R_\alpha x)=e^{2\pi\mathrm ik\alpha}e_k(x)$。由不变性 $\int e_k\circ R_\alpha\,\dd\mu=\int e_k\,\dd\mu$，得

$$\big(e^{2\pi\mathrm ik\alpha}-1\big)\hat\mu(k)=0.$$

$\alpha$ 是无理数，$k\ne0$ 时 $k\alpha\notin\Z$，$e^{2\pi\mathrm ik\alpha}\ne1$，所以 $\hat\mu(k)=0$（$k\ne0$），而 $\hat\mu(0)=1$。

**第二步，确定测度。** Lebesgue 测度 $m$ 有同样的 Fourier 系数，所以对每个三角多项式 $P$ 有 $\int P\,\dd\mu=\int P\,\dd m$。由 Weierstrass 逼近定理，三角多项式在 $C(\R/\Z)$ 中按一致范数稠密，故 $\int\varphi\,\dd\mu=\int\varphi\,\dd m$ 对一切连续函数成立。由 Riesz 表示定理的唯一性，$\mu=m$。

**第三步，等分布。** 由唯一遍历的等价刻画，对每个连续函数 $\varphi$ 和**每个**起点 $x$，

$$\frac1n\sum_{k=0}^{n-1}\varphi(x+k\alpha)\to\int_0^1\varphi\,\dd m.$$

用连续函数从上下两侧逼近一段弧的示性函数，得到轨道落在任一段弧里的频率等于弧长。

## [open] 难度5
证明倍增映射 $T(x)=2x\bmod1$ 关于 $[0,1)$ 上的 Lebesgue 测度 $m$ 是混合的。

### 解析
要证对任意可测集 $A,B$，$m(A\cap T^{-n}B)\to m(A)m(B)$。

**第一步，$T^{-n}B$ 的形状。** $T^n(x)=2^nx\bmod1$，所以

$$T^{-n}B=\bigcup_{j=0}^{2^n-1}\frac{B+j}{2^n},$$

其中 $\frac{B+j}{2^n}\subset\left[\frac{j}{2^n},\frac{j+1}{2^n}\right)$ 是 $B$ 缩小 $2^n$ 倍后放进第 $j$ 个小区间的拷贝，测度为 $2^{-n}m(B)$。也就是说，$T^{-n}B$ 在每个长为 $2^{-n}$ 的二进区间里所占的比例都是 $m(B)$。

**第二步，$A$ 是二进区间。** 设 $A=\left[\frac{i}{2^k},\frac{i+1}{2^k}\right)$，$n\ge k$。$A$ 恰好是 $2^{n-k}$ 个长为 $2^{-n}$ 的二进区间的并，所以

$$m(A\cap T^{-n}B)=2^{n-k}\cdot2^{-n}m(B)=m(A)\,m(B).$$

对 $n\ge k$ 等式精确成立。由可加性，$A$ 是有限个二进区间的不交并时，$n$ 充分大后等式同样精确成立。

**第三步，一般的 $A$。** 任给 $\varepsilon>0$，取有限个二进区间的并 $A'$ 使 $m(A\triangle A')<\varepsilon$（二进区间生成 Borel σ-代数）。则对一切 $n$，

$$\big|m(A\cap T^{-n}B)-m(A'\cap T^{-n}B)\big|\le m(A\triangle A')<\varepsilon,\qquad\big|m(A)m(B)-m(A')m(B)\big|<\varepsilon.$$

当 $n$ 充分大时 $m(A'\cap T^{-n}B)=m(A')m(B)$，于是 $|m(A\cap T^{-n}B)-m(A)m(B)|<2\varepsilon$。$\varepsilon$ 任意，结论成立。

注：第二步说明二进区间与 $T^{-n}B$ 在 $n$ 大时严格独立，这就是“倍增映射是独立数字序列的移位”的测度论说法。
