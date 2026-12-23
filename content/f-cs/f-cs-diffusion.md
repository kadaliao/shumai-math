---
id: f-cs-diffusion
summary: 把数据逐步加噪成高斯分布，再学会把这个过程倒放：逆向 SDE、score matching、流匹配与最优传输。
---

# 直觉

往清水里滴一滴墨水，不管墨滴最初是什么形状，过一阵子都会散成均匀的一片。扩散是“忘记”初始状态的过程：把一个复杂的分布变成一个简单的分布，只要不停地加噪声就行，这件事毫不费力。

生成模型要做的恰恰相反。我们手里有一批样本（比如一百万张照片），想造出同一分布的新样本；能直接取样的却只有高斯噪声这样的简单分布。扩散模型的想法是：既然“数据 $\to$ 噪声”这条路每一步都简单而且完全已知，那就学会把这条路**倒着走**。数学上的关键事实是：扩散过程的时间反演仍然是一个扩散过程，它的漂移项里只多出一个未知量，即各个时刻带噪分布的对数密度梯度 $\nabla\log p_t$，称为 score。于是“生成”被化成了“估计一族 score 函数”，而后者又可以化成一个普通的回归问题：给样本加噪，再让网络预测加进去的噪声。

稍后出现的流匹配把同一思想推到了更简单的形式：不用随机过程，直接用直线段把噪声样本和数据样本连起来，学习沿线的速度场。这样一来问题就落进了最优传输的语言：我们在寻找一个把高斯分布搬运成数据分布的流。本文讲清这三件事：逆向过程为什么存在、score 怎么学、流匹配与最优传输是什么关系；也讲清哪些已有定理、哪些还只是经验。

# 讲解

## 前向过程：把数据变成噪声

设数据分布为 $p_0$（$\R^d$ 上的概率分布）。取随机微分方程

$$\dd X_t=f(X_t,t)\,\dd t+g(t)\,\dd B_t,\qquad X_0\sim p_0,$$

记 $X_t$ 的密度为 $p_t$，它满足 Fokker–Planck 方程 $\partial_tp_t=-\nabla\cdot(fp_t)+\frac12g^2\Delta p_t$。最常用的选择是 Ornstein–Uhlenbeck 过程

$$\dd X_t=-X_t\,\dd t+\sqrt2\,\dd B_t.$$

它有显式解：给定 $X_0=x_0$ 时，

$$X_t\mid X_0=x_0\ \sim\ N\big(\alpha_tx_0,\ \sigma_t^2I\big),\qquad \alpha_t=e^{-t},\quad \sigma_t^2=1-e^{-2t}.$$

也就是说 $X_t=\alpha_tX_0+\sigma_t\varepsilon$，其中 $\varepsilon\sim N(0,I)$ 与 $X_0$ 独立：信号按 $e^{-t}$ 衰减，噪声相应补足。不管 $p_0$ 是什么（只要二阶矩有限），$p_t$ 都以指数速度趋于标准高斯 $N(0,I)$。实际使用的各种“噪声日程”都是这个过程做时间重参数化后的变体；Ho、Jain 与 Abbeel（2020）的 DDPM 是它的时间离散版本。

## 逆向过程：时间反演仍是扩散

固定终止时刻 $T$，令 $\tilde X_s=X_{T-s}$（$0\le s\le T$），这是把前向过程倒过来看。

**定理（Anderson，1982）。** 在适当的正则性条件下，$\tilde X$ 是下面这个随机微分方程的解：

$$\dd\tilde X_s=\Big[-f(\tilde X_s,T-s)+g(T-s)^2\,\nabla\log p_{T-s}(\tilde X_s)\Big]\dd s+g(T-s)\,\dd\tilde B_s,$$

其中 $\tilde B$ 是一个布朗运动。

验证的办法是看密度：令 $q_s=p_{T-s}$，由 Fokker–Planck 方程，

$$\partial_sq=\nabla\cdot(fq)-\tfrac12g^2\Delta q=-\nabla\cdot\big((-f+g^2\nabla\log q)\,q\big)+\tfrac12g^2\Delta q,$$

这里用到 $\nabla\cdot(q\nabla\log q)=\Delta q$。右端正是漂移为 $-f+g^2\nabla\log q$、扩散系数为 $g$ 的过程的 Fokker–Planck 方程。

同样的计算给出一个**确定性**的替代品。把 Fokker–Planck 方程改写成 $\partial_tp_t=-\nabla\cdot\big((f-\frac12g^2\nabla\log p_t)\,p_t\big)$，可见常微分方程

$$\frac{\dd x}{\dd t}=f(x,t)-\tfrac12g(t)^2\,\nabla\log p_t(x)$$

的解在每个时刻的分布也是 $p_t$。它称为概率流 ODE，从 $t=T$ 积到 $t=0$ 就把噪声变成数据。

于是生成算法是：从 $N(0,I)\approx p_T$ 取一个样本，数值求解逆向 SDE 或概率流 ODE。这里唯一未知的量是 score 函数 $s(x,t)=\nabla\log p_t(x)$。Song、Ermon 等人在 2019–2021 年间的工作把这一图景确立为统一的框架。

## score matching：把估计 score 变成回归

我们没有 $p_t$ 的表达式，只有 $p_0$ 的样本，怎样学 $\nabla\log p_t$？

Hyvärinen（2005）最早指出，目标 $\mathbb E_p\lVert s_\theta-\nabla\log p\rVert^2$ 可以用分部积分改写成不含 $\nabla\log p$ 的形式。对扩散模型更方便的是 Vincent（2011）的**去噪 score matching**：由于 $p_t(x)=\int p_0(x_0)\,p_t(x\mid x_0)\,\dd x_0$，而条件密度是高斯，其 score 有显式表达

$$\nabla_x\log p_t(x\mid x_0)=-\frac{x-\alpha_tx_0}{\sigma_t^2}=-\frac{\varepsilon}{\sigma_t}\qquad(x=\alpha_tx_0+\sigma_t\varepsilon).$$

**命题。** 对任意函数 $s_\theta$，

$$\mathbb E\big\lVert s_\theta(X_t,t)-\nabla\log p_t(X_t\mid X_0)\big\rVert^2=\mathbb E\big\lVert s_\theta(X_t,t)-\nabla\log p_t(X_t)\big\rVert^2+C,$$

其中 $C$ 与 $\theta$ 无关。

原因是平方损失回归的最优解是条件期望，而 $\mathbb E\big[\nabla\log p_t(X_t\mid X_0)\,\big|\,X_t=x\big]=\nabla\log p_t(x)$。左端只需要样本对 $(X_0,X_t)$ 就能估计，所以训练过程是：取数据 $x_0$，取噪声 $\varepsilon$，合成 $x_t$，让网络从 $x_t$ 预测 $\varepsilon$（差一个因子 $-1/\sigma_t$ 就是 score）。

这个条件期望关系还有一个等价写法，称为 **Tweedie 公式**：

$$\mathbb E[X_0\mid X_t=x]=\frac{x+\sigma_t^2\,\nabla\log p_t(x)}{\alpha_t}.$$

知道 score 等价于知道“对干净数据的最佳猜测”，所以 score 网络也常被说成去噪器。

## 采样的理论保证

用估计的 $s_\theta$ 代替真实 score，误差有三个来源：$p_T$ 不恰好是高斯；score 估计有误差；SDE 要离散求解。第二项可以用 Girsanov 定理精确刻画：在适当的可积性条件下，以真实 score 和以 $s_\theta$ 为漂移的两个逆向过程（同一初始分布）的路径测度 $P$、$P_\theta$ 之间的相对熵为

$$\mathrm{KL}(P\,\Vert\,P_\theta)=\frac12\int_0^Tg(t)^2\,\mathbb E\big\lVert s_\theta(X_t,t)-\nabla\log p_t(X_t)\big\rVert^2\,\dd t.$$

所以训练时最小化的 $L^2$ 误差，恰好控制了生成分布与数据分布的差距。

**定理（Chen–Chewi–Li–Li–Salim–Zhang，2023；Lee–Lu–Tan 有相近的结果）。** 设数据分布的二阶矩有限，各时刻的 score 是 Lipschitz 的，且 score 估计的 $L^2(p_t)$ 误差不超过 $\varepsilon$。则离散化的逆向 SDE 的输出分布与数据分布的全变差距离为 $O(\varepsilon)$ 量级（差对数因子），所需步数是维数 $d$ 和 $1/\varepsilon$ 的多项式。

值得注意的是定理**不要求**数据分布对数凹，也不要求它满足任何等周不等式或泛函不等式。这与 Langevin 型的 MCMC 形成对比：后者在多峰分布上可能要指数长的时间才能混合。扩散模型把采样的困难整个转移给了“学习 score”这一步，这也是这一定理的论文标题“采样与学习 score 一样容易”的含义。后续工作把步数对维数的依赖改进到接近线性，并去掉了一部分光滑性假设。

## 流匹配

流匹配（Lipman 等人；Liu–Gong–Liu 称之为 rectified flow；Albergo–Vanden-Eijnden 称之为随机插值；均发表于 2023 年）直接学习一个常微分方程 $\frac{\dd x}{\dd t}=v(x,t)$，让它把 $\pi_0=N(0,I)$ 搬运到 $\pi_1=$ 数据分布（注意这里时间方向与上面相反：$t=0$ 是噪声，$t=1$ 是数据）。

**构造。** 任取 $(X_0,X_1)$ 的一个耦合，使 $X_0\sim\pi_0$、$X_1\sim\pi_1$（最简单的是两者独立）。令

$$X_t=(1-t)X_0+tX_1,\qquad v(x,t)=\mathbb E\big[X_1-X_0\,\big|\,X_t=x\big].$$

**命题。** 设 $p_t$ 是 $X_t$ 的分布，则 $(p_t,v)$ 满足连续性方程 $\partial_tp_t+\nabla\cdot(p_tv)=0$。因此在 $v$ 足够正则时，从 $\pi_0$ 出发沿 $v$ 流动，时刻 $t$ 的分布恰为 $p_t$，终点分布为 $\pi_1$。

证明只有一行：对任意试验函数 $\varphi$，$\frac{\dd}{\dd t}\mathbb E\varphi(X_t)=\mathbb E\big[\nabla\varphi(X_t)\cdot(X_1-X_0)\big]=\mathbb E\big[\nabla\varphi(X_t)\cdot v(X_t,t)\big]$，这就是连续性方程的弱形式。训练同样是回归：最小化 $\mathbb E\lVert v_\theta(X_t,t)-(X_1-X_0)\rVert^2$，最优解就是上面的条件期望。

流匹配与扩散模型并不是两套理论。当 $\pi_0$ 是高斯且两端独立时，$X_t$ 的分布族与前向加噪过程相同（相差时间重参数化和一个整体缩放），速度场与 score 之间有显式的换算：

$$v(x,t)=\frac{x+(1-t)\,\nabla\log p_t(x)}{t}.$$

## 与最优传输的关系

回忆 Benamou–Brenier 的动力学表述：$W_2^2(\pi_0,\pi_1)$ 等于所有满足连续性方程、连接 $\pi_0$ 与 $\pi_1$ 的 $(p_t,v_t)$ 的最小动能 $\int_0^1\!\!\int\lVert v_t\rVert^2\,\dd p_t\,\dd t$；最优解中每个质点沿直线匀速运动（位移插值），不同质点的轨迹互不相交。流匹配找到的流是这个极小化问题的**可行解**，是否最优取决于耦合：

- 若 $(X_0,X_1)$ 取为最优耦合，即 $X_1=T(X_0)$，$T$ 是 Brenier 映射，则 $X_t$ 就是位移插值，学到的流就是最优传输。但这要求事先解出最优传输问题。
- 若 $X_0$ 与 $X_1$ 独立，连线会大量交叉；$v(x,t)$ 是经过 $(x,t)$ 的所有连线方向的平均，积分曲线一般是弯的，得到的映射是一个合法的传输映射，但一般**不是**最优传输映射。
- Liu 等人证明了一个单调性：由流诱导的新耦合 $(Z_0,Z_1)$（$Z_1$ 是从 $Z_0$ 出发沿 ODE 流到的终点）对任何凸代价 $c$ 都满足 $\mathbb E\,c(Z_1-Z_0)\le\mathbb E\,c(X_1-X_0)$。用新耦合重新训练（“reflow”）可以把轨迹逐步拉直，从而允许用很少的步数求解 ODE。不过轨迹全是直线的耦合在二维以上不一定是最优耦合。
- 一维是例外：只要 $v$ 足够正则、解唯一，直线上常微分方程的轨迹就不能交叉，所以流映射必然单调，它就是单调重排，即最优传输映射（例 2）。

折中的做法是在每个小批量内部先解一个离散最优传输问题来配对样本。另一条连接两者的线索是 Schrödinger 桥，即带熵正则的、路径空间上的最优传输问题，它的解是一个扩散过程。

## 已知与未知（截至 2026 年）

属于定理的：逆向 SDE 与概率流 ODE 的公式、去噪 score matching 与流匹配目标的正确性、给定 score 的 $L^2$ 精度时采样算法的多项式收敛性。

尚未被理论解释清楚的：

- **泛化与记忆。** 对有限训练集，去噪 score matching 目标的精确最小值点是“经验分布加噪”的 score，严格沿它采样只会复现训练样本（例 3）。实际模型能生成新图像，靠的是网络没有、也不能把这个目标精确最小化——归纳偏好在其中起什么作用，还没有完整的理论。
- **高维下 score 为什么学得动。** 一般密度的估计受维数灾难限制；已有的统计结果表明，在光滑性或低维结构（数据集中在低维流形附近）的假设下，扩散模型可以达到接近最优的估计速率，但这些假设与真实数据之间的关系仍不清楚。
- **少步采样。** 把上百步的求解压缩到几步的各种蒸馏方法在实践中很成功，理论上只有部分分析。

2026 年下半年出现了一批借助 AI、附带形式化验证的证明声明，它们针对的是有精确陈述的著名猜想；本专题没有这样的单一猜想，截至 2026 年 12 月这里的进展仍是收敛界的逐步改进，上述状态没有变化。

# 例题

## 例 1：一维高斯数据——所有对象都能算出来

设数据分布为 $p_0=N(0,4)$（一维），前向过程为 $\dd X_t=-X_t\,\dd t+\sqrt2\,\dd B_t$。求 $p_t$、score、概率流 ODE，并验证 Tweedie 公式。

### 解

**密度。** $X_t=e^{-t}X_0+\sigma_t\varepsilon$ 是两个独立高斯之和，所以 $p_t=N(0,v_t)$，其中

$$v_t=4e^{-2t}+(1-e^{-2t})=1+3e^{-2t}.$$

$v_0=4$，$t\to\infty$ 时 $v_t\to1$。

**score。** $\log p_t(x)=-\frac{x^2}{2v_t}+\text{常数}$，所以 $\nabla\log p_t(x)=-\dfrac{x}{v_t}$。

**概率流 ODE。** 这里 $f=-x$，$g^2=2$，所以

$$\frac{\dd x}{\dd t}=-x-\frac12\cdot2\cdot\Big(-\frac{x}{v_t}\Big)=x\Big(\frac{1}{v_t}-1\Big).$$

检验它确实给出同样的方差：若 $x(t)$ 的方差为 $V(t)$，则 $\dot V=2\big(\frac{1}{v_t}-1\big)V$；代入 $V=v_t$ 得右端 $=2-2v_t=-6e^{-2t}$，而 $\dot v_t=-6e^{-2t}$，两边相等。这是一个线性 ODE，解为 $x(t)=\sqrt{v_t/v_0}\;x(0)$，即把样本按标准差之比缩放。

**Tweedie 公式。** 右端为

$$\frac{x+\sigma_t^2\nabla\log p_t(x)}{\alpha_t}=\frac{x\,(v_t-\sigma_t^2)}{v_t\,e^{-t}}=\frac{4e^{-2t}}{v_t\,e^{-t}}\,x=\frac{4e^{-t}}{v_t}\,x.$$

另一方面，$(X_0,X_t)$ 是联合高斯，$\operatorname{Cov}(X_0,X_t)=4e^{-t}$，$\operatorname{Var}(X_t)=v_t$，所以 $\mathbb E[X_0\mid X_t=x]=\frac{4e^{-t}}{v_t}x$。两者一致。

## 例 2：一维流匹配——终点映射最优，路径却不是位移插值

取 $\pi_0=\pi_1=N(0,1)$（一维），$X_0$ 与 $X_1$ 独立，$X_t=(1-t)X_0+tX_1$。求速度场 $v(x,t)$ 和流映射，并与最优传输比较。

### 解

**边缘分布。** $X_t\sim N(0,m_t^2)$，$m_t^2=(1-t)^2+t^2$。注意 $m_0=m_1=1$，而 $m_{1/2}^2=\frac12$：中间时刻分布变窄了。

**速度场。** $(X_1-X_0,\,X_t)$ 是联合高斯，所以条件期望是线性的：

$$v(x,t)=\frac{\operatorname{Cov}(X_1-X_0,X_t)}{\operatorname{Var}(X_t)}\,x=\frac{t-(1-t)}{(1-t)^2+t^2}\,x=\frac{2t-1}{1-2t+2t^2}\,x.$$

分子恰好是 $\frac12\frac{\dd}{\dd t}m_t^2$，所以 $v(x,t)=\dfrac{\dot m_t}{m_t}\,x$。

**流映射。** 解 $\dot x=\frac{\dot m_t}{m_t}x$ 得 $x(t)=m_t\,x(0)$。终点 $x(1)=x(0)$：流映射是恒等映射。两个相同分布之间的最优传输映射正是恒等映射，所以终点映射是最优的，这与“一维流映射必然单调”的一般结论相符。

**路径。** 最优传输的位移插值是每个质点原地不动，$p_t$ 恒为 $N(0,1)$。而流匹配的轨迹 $x(t)=m_tx(0)$ 先向原点收缩（$t<\frac12$ 时 $v$ 指向原点），到 $t=\frac12$ 时缩到原来的 $\frac{1}{\sqrt2}$，再原路返回。它的动能 $\int_0^1\!\!\int v^2\,\dd p_t\,\dd t>0$，而最优值是 $0$。

这个例子说明：流匹配保证的是两端的分布正确；中间的路径由插值方式和耦合决定，一般不是 Wasserstein 测地线。

## 例 3：两个数据点——精确的 score 只会背答案

设“训练集”只有两个点，$p_0=\frac12\delta_{-1}+\frac12\delta_{+1}$。求加噪后的 score 和 $\mathbb E[X_0\mid X_t=x]$，并说明 $t\to0$ 时逆向过程的行为。

### 解

$p_t$ 是两个高斯的混合：$p_t(x)\propto e^{-(x-\alpha_t)^2/(2\sigma_t^2)}+e^{-(x+\alpha_t)^2/(2\sigma_t^2)}\propto e^{-x^2/(2\sigma_t^2)}\cosh\!\Big(\dfrac{\alpha_tx}{\sigma_t^2}\Big)$。取对数再求导：

$$\nabla\log p_t(x)=-\frac{x}{\sigma_t^2}+\frac{\alpha_t}{\sigma_t^2}\tanh\!\Big(\frac{\alpha_tx}{\sigma_t^2}\Big).$$

代入 Tweedie 公式：

$$\mathbb E[X_0\mid X_t=x]=\frac{x+\sigma_t^2\nabla\log p_t(x)}{\alpha_t}=\tanh\!\Big(\frac{\alpha_tx}{\sigma_t^2}\Big).$$

当 $t\to0$ 时 $\sigma_t\to0$，$\tanh$ 的自变量趋于 $\pm\infty$，上式趋于 $\operatorname{sign}(x)$：去噪器把任何输入都判定为 $+1$ 或 $-1$ 之一，逆向过程的终点只能是这两个训练点。把两个点换成 $n$ 个训练样本，结论相同：经验分布的精确 score 生成的样本就是训练样本本身。实际的扩散模型之所以能产生新样本，正是因为网络学到的不是这个精确解。

# 易错点

- 把 score 理解成密度本身或需要归一化常数的量。score 是 $\nabla_x\log p_t(x)$，对 $x$ 求梯度时归一化常数消失，这正是它便于学习的原因。
- 认为逆向过程就是“把前向 SDE 的漂移反号”。只反号得到的过程不会把噪声变回数据；逆向漂移里必须有 $g^2\nabla\log p_t$ 这一项，它携带了数据分布的全部信息。
- 混淆条件 score 与边缘 score。训练时回归的目标是显式的 $\nabla\log p_t(x_t\mid x_0)$，但最优解是它的条件期望，即边缘 score $\nabla\log p_t(x_t)$；两者逐点并不相等。
- 认为流匹配学到的就是最优传输。它只保证两端的分布正确；在独立耦合下，路径一般不是位移插值，二维以上终点映射一般也不是 Brenier 映射。
- 把“采样有多项式收敛保证”误读成“扩散模型的成功已被完全解释”。定理的前提是 score 已经学准了；网络为什么能在高维学准、为什么能泛化而不是记忆，仍是未解决的问题。

# 题库

## [choice] 难度1
前向过程 $\dd X_t=-X_t\,\dd t+\sqrt2\,\dd B_t$ 从数据分布 $p_0$（二阶矩有限）出发。当 $t\to\infty$ 时，$X_t$ 的分布

- (x) 趋于标准高斯分布 $N(0,I)$，与 $p_0$ 是什么无关
- ( ) 趋于数据分布 $p_0$
- ( ) 方差无限增大，没有极限分布
- ( ) 始终保持为 $p_0$ 不变

### 解析
$X_t=e^{-t}X_0+\sigma_t\varepsilon$，$\sigma_t^2=1-e^{-2t}$：信号项按 $e^{-t}$ 衰减到零，噪声项的方差趋于 $1$，所以极限是 $N(0,I)$。这个过程有回复到原点的漂移，方差不会无限增大（纯布朗运动才会）；$p_0$ 一般不是它的平稳分布，所以不会保持不变。

## [fill] 难度2
对前向过程 $\dd X_t=-X_t\,\dd t+\sqrt2\,\dd B_t$，给定 $X_0=x_0$ 时 $X_t$ 的每个坐标服从均值为 $e^{-t}x_0$ 的高斯分布。若某时刻 $e^{-t}=0.6$，则该高斯分布的方差为 ____。

= 0.64
= 16/25

### 解析
条件方差为 $\sigma_t^2=1-e^{-2t}=1-0.6^2=0.64$。信号系数的平方与噪声方差之和恒为 $1$：$\alpha_t^2+\sigma_t^2=1$。

## [choice] 难度2
用逆向 SDE 生成样本时，哪一个量是事先未知、必须从数据中学习的？

- (x) 各时刻带噪分布的 score 函数 $\nabla\log p_t(x)$
- ( ) 扩散系数 $g(t)$
- ( ) 带噪分布 $p_t$ 的归一化常数
- ( ) 前向过程的条件分布 $p_t(x_t\mid x_0)$

### 解析
逆向漂移为 $-f+g^2\nabla\log p_t$。$f$、$g$ 是我们自己选定的；条件分布 $p_t(x_t\mid x_0)$ 是显式的高斯。唯一依赖于数据分布的未知量是 score。score 是对数密度的梯度，归一化常数求导后消失，根本不需要知道。

## [tf] 难度2
概率流 ODE 与逆向 SDE 在每个时刻给出相同的边缘分布 $p_t$；区别在于前者没有噪声项，给定起点后轨迹是确定的。

= 对

### 解析
两者的密度满足同一个 Fokker–Planck 方程（把二阶项 $\frac12g^2\Delta p$ 改写成输运项即得 ODE 的漂移 $f-\frac12g^2\nabla\log p_t$），所以边缘分布相同。但作为过程它们不同：ODE 的解由初值唯一决定，SDE 的解是随机的。

## [fill] 难度3
一维情形下，某时刻 $\alpha_t=0.8$，$\sigma_t^2=0.36$，且在 $x=1$ 处 score 的值为 $\nabla\log p_t(1)=-2$。由 Tweedie 公式，$\mathbb E[X_0\mid X_t=1]=$ ____。

= 0.35
= 7/20

### 解析
$\mathbb E[X_0\mid X_t=x]=\dfrac{x+\sigma_t^2\nabla\log p_t(x)}{\alpha_t}=\dfrac{1+0.36\times(-2)}{0.8}=\dfrac{0.28}{0.8}=0.35$。常见错误：把加号写成减号得 $2.15$；忘记除以 $\alpha_t$ 得 $0.28$。

## [choice] 难度3
去噪 score matching 为什么不需要知道 $\nabla\log p_t$ 就能训练出它的估计？

- (x) 回归的目标取为显式的条件 score $\nabla\log p_t(x_t\mid x_0)$，而平方损失的最优解是它在给定 $x_t$ 时的条件期望，恰好等于 $\nabla\log p_t(x_t)$
- ( ) 因为对任何数据分布，$p_t$ 本身都是高斯分布，score 有显式公式
- ( ) 因为神经网络可以对数据的经验密度直接自动求导
- ( ) 因为条件 score 与边缘 score 在每一点都相等

### 解析
关键是恒等式 $\mathbb E[\nabla\log p_t(X_t\mid X_0)\mid X_t=x]=\nabla\log p_t(x)$ 和“平方损失回归的最优解是条件期望”。只有条件分布 $p_t(\cdot\mid x_0)$ 是高斯，边缘分布 $p_t$ 一般不是；经验分布是一堆点质量，没有可求导的密度；条件 score 依赖于 $x_0$，与边缘 score 逐点并不相等，相等的只是条件期望。

## [choice] 难度3
流匹配中取 $\pi_0=N(0,1)$，数据分布为单点分布 $\pi_1=\delta_a$，$X_t=(1-t)X_0+tX_1$。速度场 $v(x,t)=\mathbb E[X_1-X_0\mid X_t=x]$ 等于

- (x) $\dfrac{a-x}{1-t}$
- ( ) $a-x$
- ( ) $\dfrac{a-x}{t}$
- ( ) $a$

### 解析
$X_1=a$ 是确定的，由 $x=(1-t)X_0+ta$ 解出 $X_0=\dfrac{x-ta}{1-t}$，于是 $X_1-X_0=a-\dfrac{x-ta}{1-t}=\dfrac{a-x}{1-t}$。直观上：位于 $x$ 的质点要在剩余的 $1-t$ 时间内匀速走完到 $a$ 的距离 $a-x$。写成 $a-x$ 是忘了除以剩余时间。

## [tf] 难度3
在流匹配中，若 $X_0$ 与 $X_1$ 独立抽取，则沿学到的速度场积分 ODE 得到的映射在任意维数下都是从 $\pi_0$ 到 $\pi_1$ 的最优传输映射。

= 错

### 解析
流匹配只保证终点分布是 $\pi_1$，即得到的是一个传输映射；是否最优取决于耦合。独立耦合下连线大量交叉，速度场是交叉方向的平均，二维以上得到的映射一般不是 Brenier 映射。一维时由于轨迹不能交叉，流映射单调，才必然是最优的。

## [multi] 难度4
下列说法中，属于已被证明的结论的有

- (x) 在适当的正则性条件下，扩散过程的时间反演仍是扩散过程，其漂移比前向漂移的相反数多出 $g^2\nabla\log p_t$ 一项
- (x) 若 score 的估计在 $L^2(p_t)$ 意义下足够准确，则在二阶矩有限、score 为 Lipschitz 等条件下，离散化逆向 SDE 的输出按全变差距离接近数据分布，步数是维数的多项式
- ( ) 离散化逆向 SDE 的这个收敛定理要求数据分布是对数凹的
- ( ) 独立耦合下的流匹配路径 $p_t$ 就是连接 $\pi_0$ 与 $\pi_1$ 的 Wasserstein 测地线

### 解析
“时间反演仍是扩散过程”是 Anderson 的定理；“score 足够准确时采样以多项式步数收敛”是 Chen 等人的定理。这个收敛定理的特点恰恰是不需要对数凹性或任何等周不等式，困难被转移到了 score 的学习上。独立耦合的流匹配路径一般不是位移插值（例 2 中两端同为 $N(0,1)$，测地线应当恒为 $N(0,1)$，而流匹配路径在中间时刻方差只有 $\frac12$）。

## [tf] 难度4
对一个有限的训练集，去噪 score matching 目标的精确最小值点是“经验分布加噪后”的 score；严格按照它运行逆向过程，$t\to0$ 时得到的样本会落在训练样本上。

= 对

### 解析
把数据分布取为训练集的经验分布，前面的全部推导照常成立，目标的最小值点就是这个经验分布对应的 $\nabla\log p_t$。$p_t$ 是以各 $\alpha_tx^{(i)}$ 为中心的高斯混合，逆向过程把 $p_T$ 精确地运回 $p_0$，即回到训练点上（例 3 是两个点的情形）。所以“能生成新样本”不能由目标函数本身解释，它依赖于网络对这个最小值点的偏离方式。

## [open] 难度4
设 $X_0\sim p_0$，$X_t$ 由转移密度 $p_t(x\mid x_0)$ 得到，$p_t(x)=\int p_0(x_0)\,p_t(x\mid x_0)\,\dd x_0$。

（1）证明 $\mathbb E\big[\nabla_x\log p_t(X_t\mid X_0)\,\big|\,X_t=x\big]=\nabla\log p_t(x)$。

（2）由此证明去噪 score matching 的等价性：$\mathbb E\lVert s(X_t)-\nabla\log p_t(X_t\mid X_0)\rVert^2=\mathbb E\lVert s(X_t)-\nabla\log p_t(X_t)\rVert^2+C$，$C$ 与 $s$ 无关。

### 解析
（1）在积分号下求导：

$$\nabla p_t(x)=\int p_0(x_0)\,\nabla_xp_t(x\mid x_0)\,\dd x_0=\int p_0(x_0)\,p_t(x\mid x_0)\,\nabla_x\log p_t(x\mid x_0)\,\dd x_0.$$

两边除以 $p_t(x)$。由 Bayes 公式，$\dfrac{p_0(x_0)\,p_t(x\mid x_0)}{p_t(x)}$ 正是给定 $X_t=x$ 时 $X_0$ 的条件密度，所以右端是 $\mathbb E[\nabla_x\log p_t(x\mid X_0)\mid X_t=x]$，左端是 $\nabla\log p_t(x)$。

（2）记 $Y=\nabla\log p_t(X_t\mid X_0)$，$m(X_t)=\mathbb E[Y\mid X_t]=\nabla\log p_t(X_t)$。把 $s(X_t)-Y$ 拆成 $(s(X_t)-m(X_t))+(m(X_t)-Y)$ 并展开平方：

$$\mathbb E\lVert s-Y\rVert^2=\mathbb E\lVert s-m\rVert^2+\mathbb E\lVert m-Y\rVert^2+2\,\mathbb E\langle s-m,\ m-Y\rangle.$$

交叉项中 $s(X_t)-m(X_t)$ 是 $X_t$ 的函数，先对 $X_t$ 取条件期望，$\mathbb E[m-Y\mid X_t]=0$，所以交叉项为零。$C=\mathbb E\lVert m-Y\rVert^2$ 不依赖于 $s$。这就是所要的等式；它同时说明最小值点是 $s=m=\nabla\log p_t$。

## [open] 难度5
设 $(X_0,X_1)$ 是 $\R^d$ 上任意一对有有限二阶矩的随机向量，$X_t=(1-t)X_0+tX_1$，$p_t$ 是 $X_t$ 的分布，$v(x,t)=\mathbb E[X_1-X_0\mid X_t=x]$。

（1）证明对任意光滑、紧支集的 $\varphi$，有 $\dfrac{\dd}{\dd t}\displaystyle\int\varphi\,\dd p_t=\int\nabla\varphi\cdot v(\cdot,t)\,\dd p_t$（连续性方程的弱形式）。

（2）证明流匹配的流的动能不超过原耦合的代价：$\displaystyle\int_0^1\!\!\int\lVert v(x,t)\rVert^2\,\dd p_t(x)\,\dd t\le\mathbb E\lVert X_1-X_0\rVert^2$。

（3）结合 Benamou–Brenier 公式说明：当 $(X_0,X_1)$ 是 $W_2$ 的最优耦合时，（2）中等号成立。

### 解析
（1）$\int\varphi\,\dd p_t=\mathbb E\varphi(X_t)$。对 $t$ 求导（$\varphi$ 光滑有界，可在期望号下求导）：

$$\frac{\dd}{\dd t}\mathbb E\varphi(X_t)=\mathbb E\big[\nabla\varphi(X_t)\cdot(X_1-X_0)\big]=\mathbb E\Big[\nabla\varphi(X_t)\cdot\mathbb E[X_1-X_0\mid X_t]\Big]=\mathbb E\big[\nabla\varphi(X_t)\cdot v(X_t,t)\big],$$

第二个等号是全期望公式（$\nabla\varphi(X_t)$ 关于 $X_t$ 可测）。最后一项就是 $\int\nabla\varphi\cdot v\,\dd p_t$。

（2）对每个 $t$，由条件期望的 Jensen 不等式，

$$\int\lVert v(x,t)\rVert^2\,\dd p_t(x)=\mathbb E\big\lVert\mathbb E[X_1-X_0\mid X_t]\big\rVert^2\le\mathbb E\lVert X_1-X_0\rVert^2.$$

右端与 $t$ 无关，对 $t$ 从 $0$ 到 $1$ 积分即得。

（3）由（1），$(p_t,v)$ 满足连续性方程并连接 $\pi_0$ 与 $\pi_1$，是 Benamou–Brenier 极小化问题的可行解，所以它的动能不小于 $W_2^2(\pi_0,\pi_1)$。当 $(X_0,X_1)$ 是最优耦合时 $\mathbb E\lVert X_1-X_0\rVert^2=W_2^2(\pi_0,\pi_1)$，与（2）合起来得

$$W_2^2(\pi_0,\pi_1)\le\int_0^1\!\!\int\lVert v\rVert^2\,\dd p_t\,\dd t\le\mathbb E\lVert X_1-X_0\rVert^2=W_2^2(\pi_0,\pi_1),$$

各处取等号：此时流匹配的流达到最小动能，就是最优传输的位移插值。反过来，对独立耦合，（2）一般是严格不等式——交叉的连线在取条件期望时相互抵消，动能下降，这也是 reflow 能降低传输代价的原因。
