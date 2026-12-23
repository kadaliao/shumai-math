---
id: f-cs-sampling
summary: 高维凸体怎样抽样、怎样算体积？收敛速度归结为等周不等式，引出 KLS 猜想与 Bourgain 切片问题。
---

# 直觉

怎样在一个 $n$ 维凸体里均匀地取一个点？低维时最省事的办法是在外接的方盒里随机撒点，落在外面的扔掉。用它从边长为 $2$ 的方盒里抽单位球：$n=3$ 时成功率 $52\%$，$n=10$ 时 $0.25\%$，$n=50$ 时约 $1.5\times10^{-28}$。体积几乎全在方盒的角落里，这个办法彻底失效。

另一个办法是不求一步到位，而是在凸体里随机游走：从某点出发，每次走一小步，走足够久以后，位置就近似均匀分布。这就是 **Markov 链 Monte Carlo**（MCMC）。Bayes 统计的后验抽样、统计物理的模拟、体积与积分的计算都靠它。问题只有一个：“足够久”是多久？

设想两个大房间由一条细走廊相连。在一个房间里游走的人很难碰巧走进走廊，要很久才能到另一个房间。走得慢的原因是**瓶颈**：存在一个切口，把空间分成两大块，而切口本身很小。反过来，若任何切口相对于它切下的体积都不小（这叫**等周不等式**），游走就很快。

凸体没有走廊。那么凸体里最坏的瓶颈有多窄？Kannan、Lovász 与 Simonovits 在 1995 年猜想：除了整体形状太扁长这一明显的原因之外，不会有别的瓶颈，而且常数与维数无关。这个来自算法分析的问题，后来被发现与 Bourgain 在 1980 年代提出的切片问题、与“高维凸体的质量集中在薄球壳上”是同一条链上的几个环节。三十年间，这条链一环一环地解开，最后一环在 2026 年秋天出现了证明的声明。

# 讲解

## 对数凹分布

**定义** $\R^n$ 上的概率测度 $\mu$ 若有密度 $e^{-V}$，$V:\R^n\to(-\infty,+\infty]$ 是凸函数，称 $\mu$ 是**对数凹的**。

凸体（有内点的紧凸集）上的均匀分布（$V$ 在体内为常数，体外为 $+\infty$）、Gauss 分布、指数分布都是例子。这一类在线性变换、取边缘分布、卷积下封闭（Prékopa–Leindler 不等式），是研究凸体的自然范围。两个相距很远的 Gauss 分布的混合不是对数凹的，密度有两个峰。

设 $X\sim\mu$，$b=\mathbb EX$，$\operatorname{Cov}(\mu)=\mathbb E(X-b)(X-b)^{\mathsf T}$。若 $b=0$，$\operatorname{Cov}(\mu)=I$，称 $\mu$ 是**各向同性**的。每个不退化的对数凹测度都可由仿射变换变成各向同性的，这相当于选了合适的坐标，排除“太扁长”。

## Langevin 动力学与 Poincaré 不等式

设 $V$ 光滑，$\mu=e^{-V}\dd x$。考虑扩散过程

$$\dd X_t=-\nabla V(X_t)\,\dd t+\sqrt2\,\dd B_t,$$

漂移把点推向密度大的地方，噪声让它不停在原处。生成元是 $\mathcal Lf=\Delta f-\nabla V\cdot\nabla f$，分部积分得

$$\int(-\mathcal Lf)\,g\,\dd\mu=\int\nabla f\cdot\nabla g\,\dd\mu,$$

所以 $\mu$ 是可逆的不变测度。抽样者只需要会算 $\nabla V$，不需要知道归一化常数。

**定义** 使下式对一切局部 Lipschitz 函数 $f$ 成立的最小常数 $C$ 称为 $\mu$ 的 **Poincaré 常数** $C_P(\mu)$：

$$\operatorname{Var}_\mu(f)\le C\int|\nabla f|^2\,\dd\mu .$$

它就是 $-\mathcal L$ 的谱隙的倒数。设 $P_t$ 是转移半群，则（证明见题库）

$$\operatorname{Var}_\mu(P_tf)\le e^{-2t/C_P(\mu)}\operatorname{Var}_\mu(f).$$

所以收敛的时间尺度就是 $C_P(\mu)$。几个事实：

- 取线性函数 $f(x)=\langle x,\theta\rangle$，$|\theta|=1$，得 $C_P(\mu)\ge\langle\operatorname{Cov}(\mu)\theta,\theta\rangle$，所以 $C_P(\mu)\ge\lVert\operatorname{Cov}(\mu)\rVert_{\mathrm{op}}$。
- 乘积测度：$C_P(\mu_1\otimes\mu_2)=\max(C_P(\mu_1),C_P(\mu_2))$，与维数无关。
- 若 $\nabla^2V\succeq mI$，$m>0$，则 $C_P(\mu)\le\frac1m$（Brascamp–Lieb 不等式的推论）。Gauss 分布 $N(0,\Sigma)$ 的 $C_P=\lVert\Sigma\rVert_{\mathrm{op}}$。
- 长为 $L$ 的区间上的均匀分布：$C_P=\frac{L^2}{\pi^2}$，最优函数是余弦。单边指数分布 $e^{-x}\dd x$（$x\ge0$）：$C_P=4$，而方差是 $1$（见题库）。

**从连续到算法。** 计算机上要离散化：$x_{k+1}=x_k-\eta\nabla V(x_k)+\sqrt{2\eta}\,\xi_k$，$\xi_k$ 是独立的标准 Gauss 向量。这叫**未校正的 Langevin 算法**（ULA）。它的不变分布不是 $\mu$，而有与步长 $\eta$ 有关的偏差（例 2）；加一步 Metropolis 接受—拒绝可以消除偏差，得到 MALA。

## 瓶颈：电导与 Cheeger 不等式

**离散版本。** 有限状态的可逆链，转移矩阵 $P$，平稳分布 $\pi$，**电导**

$$\Phi=\min_{0<\pi(S)\le1/2}\frac{\sum_{x\in S,\,y\notin S}\pi(x)P(x,y)}{\pi(S)}$$

是“从 $S$ 出发一步逃出去的概率”的最小值。谱隙满足

$$\frac{\Phi^2}2\le1-\lambda_2\le2\Phi .$$

这是图的 Cheeger 不等式的推广，$d$-正则图上的简单随机游走对应 $\Phi=\frac{h(G)}d$。

**连续版本。** $\mu$ 的**等周常数**是

$$h(\mu)=\inf_A\frac{\mu^+(\partial A)}{\min(\mu(A),1-\mu(A))},\qquad\mu^+(\partial A)=\liminf_{\varepsilon\to0}\frac{\mu(A_\varepsilon)-\mu(A)}\varepsilon,$$

$A_\varepsilon$ 是 $A$ 的 $\varepsilon$-邻域。对凸体的均匀分布，分子是切口的面积除以体积。Cheeger 不等式说 $C_P(\mu)\le\frac4{h(\mu)^2}$，对任何测度成立。反向一般不成立，但对**对数凹**测度，Buser 与 Ledoux 证明了 $h(\mu)^2\ge\frac c{C_P(\mu)}$。所以在对数凹的范围内，$C_P$ 与 $h^{-2}$ 只差绝对常数，两种说法可以互换。

**非凸的反例。** 两个单位立方体由长为 $\ell$、截面边长为 $\varepsilon$ 的走廊相连。取 $f$ 在两个立方体上分别为 $1$ 和 $-1$，在走廊里线性变化，$\operatorname{Var}(f)\approx1$，而 $\int|\nabla f|^2\,\dd\mu\approx\frac12\varepsilon^{n-1}\ell\cdot\frac4{\ell^2}$，所以 $C_P\gtrsim\frac{\ell}{2\varepsilon^{n-1}}$，可以任意大，而协方差始终有界。凸性是必需的。

## 凸体的抽样与体积

设凸体 $K$ 由**成员判定**给出：对任一点可以问“是否在 $K$ 中”。

- **球游走**：在当前点为心、半径 $\delta$ 的球中均匀取一点，若在 $K$ 中就移过去，否则不动。
- **打了就跑**（hit-and-run）：过当前点取随机方向的直线，在它与 $K$ 相交的线段上均匀取一点。

有了抽样就能算体积。取一列凸体 $K_0\subset K_1\subset\cdots\subset K_m=K$，$K_0$ 是球，相邻体积之比不超过 $2$（例如 $K_i=K\cap2^{i/n}B$）。每个比值 $\frac{\operatorname{vol}K_{i-1}}{\operatorname{vol}K_i}$ 可由在 $K_i$ 中抽样、统计落在 $K_{i-1}$ 中的比例估出，再连乘起来。

Dyer、Frieze 与 Kannan（1991）由此给出第一个多项式时间的随机算法，而 Bárány 与 Füredi 证明了只用成员判定的**确定性**多项式时间算法，误差必然随维数超指数地增长。这是随机性带来指数级好处的少数可以证明的例子之一。此后算法的指数不断下降：Lovász 与 Vempala 做到约 $n^4$ 次询问，Jia、Laddha、Lee 与 Vempala 做到约 $n^{3.5}$，每次改进都同时来自更好的算法和更好的等周不等式。

## KLS 猜想

$C_P(\mu)\ge\lVert\operatorname{Cov}(\mu)\rVert_{\mathrm{op}}$ 是显然的。KLS 猜想说，对数凹时反过来也对：

> **猜想（Kannan–Lovász–Simonovits，1995）** 存在绝对常数 $C$，对任意维数 $n$ 和 $\R^n$ 上任意对数凹概率测度 $\mu$，$C_P(\mu)\le C\lVert\operatorname{Cov}(\mu)\rVert_{\mathrm{op}}$。

等价地，各向同性的对数凹测度满足 $C_P(\mu)\le C$；用等周语言说，在常数倍之内，最坏的切口是半空间。记 $\psi_n$ 为 $\frac1{h(\mu)}$ 在 $n$ 维各向同性对数凹测度上的上确界，则 $\psi_n^2$ 与 $\sup C_P$ 只差常数倍。文献中两种量都有，差一个平方，读的时候要分清。

| 时间 | 作者 | 各向同性时 $C_P(\mu)$ 的上界（略去常数） |
| --- | --- | --- |
| 1995 | Kannan–Lovász–Simonovits | $n$ |
| 2013 | Eldan | $n^{2/3}$（差对数因子） |
| 2017 | Lee–Vempala | $n^{1/2}$ |
| 2021 | Chen | $n^{o(1)}$ |
| 2022 | Klartag–Lehec | $\log n$ 的固定次幂 |
| 2023 | Klartag | $\log n$，即 $\psi_n\lesssim\sqrt{\log n}$ |

2013 年以后的进展都用到 Eldan 的**随机局部化**。它是测度值的随机过程 $\mu_t$，$\mu_0=\mu$，密度形如

$$\frac{\dd\mu_t}{\dd\mu}(x)=\frac1{Z_t}\exp\Big(\langle c_t,x\rangle-\frac t2|x|^2\Big),$$

$c_t$ 由 Brown 运动驱动，使得对每个集合 $A$，$\mu_t(A)$ 是鞅，$\mathbb E\mu_t(A)=\mu(A)$。时刻 $t$ 的 $\mu_t$ 比 $\mu$ 多出一个 Gauss 因子，$\nabla^2V_t\succeq tI$，所以 $C_P(\mu_t)\le\frac1t$，有很好的等周性质。只要在常数大小的时间内 $\mu_t(A)$ 没有跑到 $0$ 或 $1$，$\mu$ 就继承了这个性质。困难在于控制 $\operatorname{Cov}(\mu_t)$ 的算子范数在此期间不爆炸。

## 切片问题与薄壳

**Bourgain 切片问题（1986）**：是否存在绝对常数 $c>0$，使每个体积为 $1$ 的凸体 $K\subset\R^n$ 都有一个超平面 $H$，$\operatorname{vol}_{n-1}(K\cap H)\ge c$？直观上，体积为 $1$ 的东西总不能在每个方向上都薄。它等价于**各向同性常数**

$$L_K=\frac{(\det\operatorname{Cov}(K))^{1/(2n)}}{\operatorname{vol}(K)^{1/n}}$$

有绝对的上界，$\operatorname{Cov}(K)$ 指 $K$ 上均匀分布的协方差。立方体的 $L_K=\frac1{\sqrt{12}}\approx0.289$；球的 $L_K$ 随维数减小，趋于 $\frac1{\sqrt{2\pi e}}\approx0.242$，球是最小的；单纯形的 $L_K$ 递增趋于 $\frac1e\approx0.368$。

**薄壳**：设 $X$ 服从各向同性的对数凹分布，$\mathbb E|X|^2=n$。薄壳估计说 $\mathbb E(|X|-\sqrt n)^2\le C$，即质量集中在半径 $\sqrt n$、厚度为常数的球壳上。它与“高维凸体的大多数一维边缘接近 Gauss 分布”（凸体的中心极限定理，Klartag，2007）紧密相关。

三个命题有强弱之分：

$$\text{KLS}\ \Longrightarrow\ \text{薄壳}\ \Longrightarrow\ \text{切片}.$$

第一个蕴含很短（例 3），第二个是 Eldan 与 Klartag 的定理（2011）。解决的顺序则从弱到强：

- **切片问题**：Klartag 与 Lehec 在 2024 年 12 月给出肯定的回答，用到 Guan 不久前关于随机局部化的一个估计；论文发表于 *Geometric and Functional Analysis*（2025）。此后又出现了多个不同的证明。
- **薄壳猜想**：Klartag 与 Lehec 在 2025 年 7 月的预印本中证明，Chen 与 Klartag 随后得到最优的 $\operatorname{Var}(|X|^2)\le8n$（单边指数分布的乘积取等号）。

## 2026 年的进展与现状

沿用“P vs NP 问题”一篇中的四档状态（第 1 档：经同行评议并被接受的定理；第 2 档：形式化证明已由第三方独立编译、陈述经过核对，但没有同行评议；第 3 档：已公布、核对尚未完成或有争议；第 4 档：未解决）。

**第 1 档：** 上表中的各个上界，切片问题的解决。

**KLS 猜想的证明声明（第 3 档，但可信度明显高于同档的多数声明）。** 2026 年 7 月，Letwin 的预印本把界改进到 $\psi_n\lesssim(\log n)^{1/4}$。10 月上旬，三份预印本先后宣布证明了整个猜想：Song 与 Zhang（10 月 1 日的第一版给出迭代对数型的界，10 月 4 日的第二版宣布常数界）；Bizeul、Klartag 与 Lehec（10 月 4 日，沿用 Song 与 Zhang 的关键判据，12 月的修订版给出更简单的证明）；Balasubramanian 与 Kasiviswanathan（10 月 6 日，给出具体常数 $C_P\le25$）。几组作者都说明，证明的发现大量借助了 AI。

核对的情况是：三份稿件都是人能读懂的完整证明，其中一份的作者正是此前主要进展的作者；有不止一组人公开了 Lean 形式化，其中一份于 2026 年 11 月 1 日登记在第三方的形式化登记处（Palomar），登记处用两个独立实现的内核重新检查过，只用标准公理；已有后续论文引用这一结果。登记的陈述是：对每个维数 $n$ 和每个各向同性的对数凹概率密度，$\operatorname{Var}(f)\le C\,\mathbb E\lvert\nabla f\rvert^2$ 对一切**光滑紧支撑**的检验函数 $f$ 成立，常数 $C$ 与维数无关。登记者明确说明，不主张这个陈述与论文中以局部 Lipschitz 函数为检验类的形式在 Lean 中等价（两者在数学上靠标准的逼近论证联系起来），也不给出常数的数值。截至 2026 年 12 月，没有看到其中任何一篇经同行评议正式发表；登记处的陈述评审由 AI 模型自动完成，没有公开的人工核对结论。第 2 档要求陈述经人核对，这一条还没有达到，所以按四档的定义它归第 3 档。它与同档的多数声明不同的地方在于：有几份彼此独立、人能读懂的证明，形式化陈述又短又初等。在本篇中它的地位是“很可能成立、等待正式评审”，而不是教科书定理。

形式化能保证什么？内核检查排除了证明中的漏洞；它不能保证被形式化的那句话就是 KLS 猜想，这要靠人去核对定义（对数凹、各向同性、检验函数的范围）。这里的陈述短、定义初等，核对比较容易，这也是它比许多其他声明更可信的原因。

**同时期的其他声明（第 3 档）。** OpenAI 在 2026 年 10 月 6 日公布的一批模型生成的稿件中，有几篇属于本篇的范围：单纯形使各向同性常数达到最大（强形式的切片猜想，没有形式化）；Mahler 关于凸体与其极体体积乘积的猜想（附 Lean 形式化）；当 $I\preceq\nabla^2V\preceq2I$ 且极小点已知时，抽样到全变差误差 $\frac1{10}$ 只需 $C_\varepsilon n^\varepsilon$ 次梯度询问（附 Lean 形式化）。这些形式化的陈述是否忠实于论文，尚未经过人工核对。

**第 4 档，未解决：** KLS 的最优常数（至少是 $4$，因为单边指数分布的方差是 $1$ 而 $C_P=4$）；体积计算所需询问次数的确切阶。

即使 KLS 完全成立，也只解决了收敛时间中与等周有关的部分。初始分布离 $\mu$ 有多远（“热启动”）、怎样先把凸体变换到近似各向同性、步长能取多大，仍要各自分析。

# 例题

## 例 1：方盒与各向同性立方体

(1) 求边长为 $L$ 的立方体 $[0,L]^n$ 上均匀分布的 $C_P$。(2) 取 $L$ 使分布的协方差为 $I$，此时 $C_P$ 是多少？(3) 方盒 $[0,1]^{n-1}\times[0,R]$，$R$ 很大时如何？

### 解

**(1)** 一维情形：在 $[0,L]$ 上使 $\frac{\int|f'|^2}{\operatorname{Var}f}$ 最小，Euler–Lagrange 方程是 $-f''=\lambda f$，自然边界条件 $f'(0)=f'(L)=0$，最小的非零特征值对应 $f=\cos\frac{\pi x}L$，$\lambda=\frac{\pi^2}{L^2}$，所以 $C_P=\frac{L^2}{\pi^2}$。乘积测度取最大值，仍是 $\frac{L^2}{\pi^2}$，与 $n$ 无关。

**(2)** 均匀分布的方差是 $\frac{L^2}{12}$，$L=\sqrt{12}$ 时为 $1$，$C_P=\frac{12}{\pi^2}\approx1.216$。它只比下界 $\lVert\operatorname{Cov}\rVert_{\mathrm{op}}=1$ 大一点，高维立方体没有瓶颈。

**(3)** $C_P=\frac{\max(1,R^2)}{\pi^2}=\frac{R^2}{\pi^2}$，随 $R$ 增大。这就是“太扁长”造成的慢：沿长边扩散距离 $R$ 需要时间 $R^2$。同时 $\lVert\operatorname{Cov}\rVert_{\mathrm{op}}=\frac{R^2}{12}$，比值仍是 $\frac{12}{\pi^2}$。先做线性变换把长边压短，问题就消失了，所以算法先要“取整”到近似各向同性。

## 例 2：Langevin 算法在 Gauss 分布上的偏差

目标 $\mu=N(0,1)$，$V(x)=\frac{x^2}2$。(1) 连续 Langevin 的收敛速度。(2) ULA 步长 $\eta\in(0,2)$ 时的不变分布。(3) 目标为 $N(0,\operatorname{diag}(1,\kappa))$，$\kappa>1$ 时，步长受什么限制，要走多少步？

### 解

**(1)** $\dd X=-X\dd t+\sqrt2\,\dd B$，$X_t\sim N\left(e^{-t}x_0,\,1-e^{-2t}\right)$。均值按 $e^{-t}$ 收敛，与 $C_P=1$ 一致。

**(2)** $x_{k+1}=(1-\eta)x_k+\sqrt{2\eta}\,\xi_k$。不变分布是 Gauss，均值 $0$，方差 $s$ 满足 $s=(1-\eta)^2s+2\eta$，

$$s=\frac{2\eta}{1-(1-\eta)^2}=\frac{2\eta}{\eta(2-\eta)}=\frac1{1-\eta/2}.$$

$\eta=0.1$ 时 $s\approx1.053$。不管走多少步，都收敛到这个略宽的分布，而不是 $\mu$。偏差随 $\eta\to0$ 消失，但步长越小需要的步数越多。

**(3)** $V=\frac{x^2}2+\frac{y^2}{2\kappa}$。$x$ 方向的稳定性要求 $\eta<2$，步长受最陡方向限制；$y$ 方向每步收缩 $1-\frac\eta\kappa$，步数约为 $\frac\kappa\eta$。所以步数正比于条件数 $\kappa=\frac{\max\text{曲率}}{\min\text{曲率}}$。这与梯度下降法的情形相同，抽样与优化在这里是平行的。

## 例 3：从 KLS 推出薄壳

设 $\mu$ 各向同性、对数凹，$X\sim\mu$。证明 $\mathbb E(|X|-\sqrt n)^2\le4C_P(\mu)$，并对各向同性的立方体计算 $\operatorname{Var}(|X|^2)$ 加以比较。

### 解

**推导。** 对 $f(x)=|x|^2$ 用 Poincaré 不等式，$\nabla f=2x$，

$$\operatorname{Var}(|X|^2)\le C_P\cdot4\,\mathbb E|X|^2=4n\,C_P .$$

又 $\mathbb E|X|^2=n$，$\big||X|-\sqrt n\big|=\frac{\big||X|^2-n\big|}{|X|+\sqrt n}\le\frac{\big||X|^2-n\big|}{\sqrt n}$，所以

$$\mathbb E(|X|-\sqrt n)^2\le\frac{\operatorname{Var}(|X|^2)}n\le4C_P .$$

若 $C_P$ 有与维数无关的上界，球壳的厚度就是常数，而半径是 $\sqrt n$。反向的蕴含不显然：薄壳只用到了一个特殊的函数 $|x|^2$，KLS 要求所有函数。

**立方体。** $X_i$ 在 $[-\sqrt3,\sqrt3]$ 上均匀分布，$\mathbb EX_i^2=1$，$\mathbb EX_i^4=\frac95$，$\operatorname{Var}(X_i^2)=\frac45$。各分量独立，$\operatorname{Var}(|X|^2)=\frac45n$。所以 $\mathbb E(|X|-\sqrt n)^2\le\frac45$。用 $C_P=\frac{12}{\pi^2}$ 得到的界是 $\frac{48}{\pi^2}n\approx4.86n$，正确但不紧。$n=100$ 时，$|X|$ 约为 $10$，波动不到 $1$。

# 易错点

- 混淆 $\psi_n$ 与 $C_P$。$\psi_n$ 是等周常数的倒数，$C_P$ 与 $\psi_n^2$ 同阶。Klartag 2023 年的结果是 $C_P\lesssim\log n$，也就是 $\psi_n\lesssim\sqrt{\log n}$，两种写法说的是同一件事。
- 忘记“各向同性”或“除以 $\lVert\operatorname{Cov}\rVert$”。没有这个归一化，$C_P$ 显然无界（把凸体拉长即可）。
- 把 KLS 用到非对数凹的分布。多峰分布的 $C_P$ 可以对峰间距指数地大，这正是 MCMC 在实际中常见的失败方式。
- 以为 ULA 走得足够久就能得到精确样本。固定步长时它收敛到有偏差的分布。
- 把“切片问题已解决”与“KLS 已解决”等同起来。切片是链条中较弱的一环，2025 年已正式发表；KLS 的证明在 2026 年 10 月才公布，截至 2026 年 12 月仍在等待同行评议。

# 题库

## [fill] 难度2
$\R^2$ 上的 Gauss 分布 $N\big(0,\operatorname{diag}(1,9)\big)$ 的 Poincaré 常数是 ____

= 9

### 解析
Gauss 分布的 $C_P=\lVert\Sigma\rVert_{\mathrm{op}}=9$，由方差最大的方向决定。乘积测度的 $C_P$ 是各因子的最大值，不是和，也不是积。

## [choice] 难度2
从高维立方体中撒点、拒绝落在内切球外的点，这个方法失效的根本原因是

- ( ) 高维随机数难以生成
- ( ) 判断一个点是否在球内需要指数时间
- (x) 球与外接立方体的体积之比趋于零，比任何固定底数的指数衰减都快
- ( ) 球不是凸集

### 解析
体积比是 $\frac{\pi^{n/2}}{2^n\Gamma(n/2+1)}$，$n=20$ 时已约为 $2.5\times10^{-8}$，平均要试四千万次才成功一次。生成一个点、判断它是否在球内都只需要 $O(n)$ 的时间。球当然是凸集。

## [multi] 难度2
下列分布中，密度对数凹的有

- (x) 三角形上的均匀分布
- (x) 密度正比于 $e^{-|x|}$ 的 Laplace 分布（$\R$ 上）
- ( ) $\frac12N(-5,1)+\frac12N(5,1)$
- (x) 任意非退化的 Gauss 分布
- ( ) 密度正比于 $\frac1{1+x^2}$ 的 Cauchy 分布

### 解析
$V$ 分别为：在凸集内为常数、外为 $+\infty$；$|x|$；正定二次型，都是凸的。Gauss 混合有两个峰，对数凹密度必为单峰。Cauchy 分布的 $V=\ln(1+x^2)$ 在 $|x|>1$ 时二阶导数为负；对数凹分布的尾部至少指数衰减，Cauchy 分布连期望都没有。

## [fill] 难度3
设 $X$ 在各向同性的立方体 $[-\sqrt3,\sqrt3]^{10}$ 上均匀分布。$\operatorname{Var}(|X|^2)=$ ____

= 8

### 解析
$\mathbb EX_i^4=\frac{(\sqrt3)^4}5=\frac95$，$\operatorname{Var}(X_i^2)=\frac95-1=\frac45$。各分量独立，方差相加，$10\times\frac45=8$。

## [fill] 难度3
用未校正的 Langevin 算法 $x_{k+1}=x_k-\eta V'(x_k)+\sqrt{2\eta}\,\xi_k$ 抽取 $N(0,1)$，步长 $\eta=\frac12$。它的不变分布的方差是 ____

= 4/3

### 解析
$x_{k+1}=\frac12x_k+\xi_k$，$s=\frac14s+1$，$s=\frac43$。目标方差是 $1$，偏差来自离散化，不会随步数增加而消失。

## [choice] 难度3
一条有限可逆链的电导是 $\Phi=\frac15$。由 Cheeger 型不等式，谱隙 $1-\lambda_2$ 一定落在

- (x) $\left[\frac1{50},\frac25\right]$ 中
- ( ) $\left[\frac15,\frac25\right]$ 中
- ( ) $\left[\frac1{50},\frac1{25}\right]$ 中
- ( ) $\left[\frac1{10},\frac15\right]$ 中

### 解析
$\frac{\Phi^2}2=\frac1{50}$，$2\Phi=\frac25$。下界是平方关系，上界是线性关系，两端都可能接近取到（长圈上的游走与下界同阶，超立方体上的游走取到上界）。以 $\Phi$ 作下界忘了平方，以 $\Phi^2$ 作上界则把方向弄反。

## [tf] 难度2
对任意概率测度 $\mu$（不必对数凹），$C_P(\mu)\ge\lVert\operatorname{Cov}(\mu)\rVert_{\mathrm{op}}$。

= 对

### 解析
取线性函数 $f(x)=\langle x,\theta\rangle$，$\operatorname{Var}(f)=\langle\operatorname{Cov}(\mu)\theta,\theta\rangle$，$\int|\nabla f|^2=1$。这个方向不需要任何凸性；KLS 猜想说的是对数凹时反向的不等式（差绝对常数倍）也成立。

## [tf] 难度3
对 $\R^n$ 中任意连通的有界开集上的均匀分布，$C_P$ 都不超过协方差算子范数的某个绝对常数倍。

= 错

### 解析
两个立方体由细走廊相连是反例：走廊截面趋于零时，协方差有界，$C_P\to\infty$。连通性只保证 $C_P$（边界足够好时）有限，不给出一致的界。凸性在 KLS 猜想中不可缺少。

## [choice] 难度3
Klartag 在 2023 年证明的结果是

- ( ) 各向同性对数凹测度的 $C_P$ 有与维数无关的上界
- ( ) 每个体积为 $1$ 的凸体有面积不小于绝对常数的超平面截面
- ( ) $\psi_n\lesssim\log n$，但不能改进到 $\sqrt{\log n}$
- (x) 各向同性对数凹测度的 $C_P\lesssim\log n$，等价地 $\psi_n\lesssim\sqrt{\log n}$

### 解析
$\psi_n$ 是等周常数倒数的上确界，$\psi_n^2$ 与 $C_P$ 的上确界同阶，所以 $C_P\lesssim\log n$ 对应 $\sqrt{\log n}$。“与维数无关”是 KLS 猜想本身。截面面积有绝对下界是切片问题，由 Klartag 与 Lehec 在 2024 年底解决。

## [multi] 难度3
关于 KLS、薄壳与切片三个命题，正确的有

- (x) 若 KLS 猜想成立，则薄壳估计成立
- (x) 若薄壳估计成立，则切片问题的回答是肯定的
- ( ) 切片问题的肯定回答直接推出 KLS 猜想
- (x) 证明薄壳估计时，只需对一个特殊的函数 $|x|^2$ 控制方差，而 KLS 要求控制所有函数
- ( ) 切片问题只对各向同性的凸体才有意义

### 解析
蕴含关系是 KLS $\Rightarrow$ 薄壳 $\Rightarrow$ 切片，已知的方法不能反推。切片问题对任意体积为 $1$ 的凸体提出；各向同性只是研究时方便的标准位置，$L_K$ 在仿射变换下不变。

## [choice] 难度2
某个猜想的证明附有 Lean 形式化，已由第三方重新编译通过，没有使用额外的公理。这**不能**保证的是

- ( ) 形式化文件中的每一步推理都符合逻辑规则
- (x) 形式化文件中的定理陈述与原来的猜想是同一个命题
- ( ) 证明没有隐藏的“此处从略”
- ( ) 编译结果可以由其他人重复得到

### 解析
内核检查保证从公理到“写下的那个陈述”的推理无误，不含占位符，而且任何人都能重复检查。至于写下的陈述是否就是人们想证明的命题（定义是否正确、量词与条件是否完整），需要人去读定义和陈述。

## [open] 难度3
设 $\mu=e^{-V}\dd x$，$V$ 光滑，$P_t$ 是 Langevin 扩散的转移半群，生成元 $\mathcal L=\Delta-\nabla V\cdot\nabla$。假设 $f$ 足够好，使下面的求导与分部积分都合法。证明：若 $C_P(\mu)=C$，则 $\operatorname{Var}_\mu(P_tf)\le e^{-2t/C}\operatorname{Var}_\mu(f)$。反之，若这个不等式对一切这样的 $f$ 和 $t\ge0$ 成立，则 $\mu$ 满足常数为 $C$ 的 Poincaré 不等式。

### 解析
$\mu$ 是不变测度，$\int P_tf\,\dd\mu=\int f\,\dd\mu$，减去常数后可设 $\int f\,\dd\mu=0$，于是 $\int P_tf\,\dd\mu=0$。令 $u(t)=\operatorname{Var}_\mu(P_tf)=\int(P_tf)^2\,\dd\mu$。

**求导。** $\frac{\dd}{\dd t}P_tf=\mathcal LP_tf$，由分部积分公式

$$u'(t)=2\int(P_tf)\,\mathcal L(P_tf)\,\dd\mu=-2\int|\nabla P_tf|^2\,\dd\mu .$$

**正向。** 对函数 $P_tf$ 用 Poincaré 不等式，$\int|\nabla P_tf|^2\,\dd\mu\ge\frac1Cu(t)$，所以 $u'\le-\frac2Cu$，$\left(e^{2t/C}u\right)'\le0$，$u(t)\le e^{-2t/C}u(0)$。

**反向。** 令 $w(t)=e^{-2t/C}u(0)-u(t)\ge0$，$w(0)=0$，所以 $w'(0)\ge0$，即 $-\frac2Cu(0)+2\int|\nabla f|^2\,\dd\mu\ge0$，这就是 $\operatorname{Var}_\mu(f)\le C\int|\nabla f|^2\,\dd\mu$。

所以 Poincaré 不等式与“方差以速率 $\frac2C$ 指数衰减”完全等价，静态的几何性质和动态的收敛速度是同一件事。

## [open] 难度4
设 $\nu$ 是 $[0,\infty)$ 上密度为 $e^{-x}$ 的单边指数分布。证明 $C_P(\nu)=4$。由此说明：KLS 猜想中的绝对常数（对 $\lVert\operatorname{Cov}\rVert_{\mathrm{op}}$ 归一化后）至少是 $4$，在每个维数都如此。

### 解析
**上界。** 设 $f$ 有界、局部 Lipschitz，$\int f'^2e^{-x}\,\dd x<\infty$（一般情形由截断逼近）。令 $g=f-f(0)$，$g(0)=0$。分部积分，边界项为零：

$$\int_0^\infty g^2e^{-x}\,\dd x=\big[-g^2e^{-x}\big]_0^\infty+2\int_0^\infty gg'e^{-x}\,\dd x\le2\Big(\int g^2e^{-x}\Big)^{1/2}\Big(\int g'^2e^{-x}\Big)^{1/2}.$$

所以 $\int g^2\,\dd\nu\le4\int g'^2\,\dd\nu$。又 $\operatorname{Var}(f)\le\int(f-f(0))^2\,\dd\nu=\int g^2\,\dd\nu$，$g'=f'$，得 $C_P(\nu)\le4$。

**下界。** 取 $f_a(x)=e^{ax}$，$0<a<\frac12$。$\int f_a\,\dd\nu=\frac1{1-a}$，$\int f_a^2\,\dd\nu=\frac1{1-2a}$，$\int f_a'^2\,\dd\nu=\frac{a^2}{1-2a}$，

$$\frac{\operatorname{Var}(f_a)}{\int f_a'^2\,\dd\nu}=\frac{\frac1{1-2a}-\frac1{(1-a)^2}}{\frac{a^2}{1-2a}}=\frac{(1-a)^2-(1-2a)}{a^2(1-a)^2}=\frac1{(1-a)^2}\ \longrightarrow\ 4\quad\left(a\to\tfrac12\right).$$

所以 $C_P(\nu)\ge4$，合起来 $C_P(\nu)=4$，上确界取不到。

**对 KLS 的含义。** $\nu$ 对数凹，方差为 $1$。$n$ 个独立的 $\nu$ 平移到均值为零后的乘积是 $\R^n$ 上各向同性的对数凹测度，$C_P$ 等于各因子的最大值，仍为 $4$。所以绝对常数至少是 $4$。均匀分布只给出 $\frac{12}{\pi^2}\approx1.22$，指数尾部是更坏的情形。
