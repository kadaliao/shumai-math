---
id: u-pde-heat
summary: 热方程的解是初值与热核的卷积：扩散使解立刻光滑、最大值只出现在初始时刻或边界上，过程不可逆。
---

# 直觉

把一根铁棒的中间烧红，然后撤掉火源。热量从热的地方流向冷的地方，中间慢慢凉下来，两边慢慢热起来，温度分布越来越平缓。描述这个过程的是热方程 $u_t=ku_{xx}$，$u(x,t)$ 是位置 $x$ 处在时刻 $t$ 的温度，$k>0$ 是材料的热扩散系数。同一个方程也描述墨水在水中的扩散、污染物在空气中的弥散。

方程的含义可以这样读：$u_{xx}$ 衡量一点的温度与它两侧邻居的平均值之差。$u_{xx}<0$ 表示这一点比周围平均更热，于是 $u_t<0$，它要降温；$u_{xx}>0$ 表示它比周围更冷，要升温。热方程是一台“削峰填谷”的机器，每一点都在向邻居的平均值靠拢。

最典型的情形是初始时刻所有热量集中在原点。此后的温度分布是一个不断变宽、变矮的钟形曲线，叫做**热核**：

```plot
y = exp(-x^2/0.2)/sqrt(0.2pi)
y = exp(-x^2)/sqrt(pi)
y = exp(-x^2/4)/sqrt(4pi)
x: -4, 4
y: 0, 1.4
```

图中是 $k=1$ 时 $t=0.05,\ 0.25,\ 1$ 三个时刻的热核。曲线下的面积（总热量）始终是 $1$，宽度按 $\sqrt t$ 增长。注意两点：无论 $t$ 多小，曲线在整个实轴上都是正的（热“瞬间”传到了无穷远处）；曲线永远是光滑的。这两点，加上“最高温度只会下降”，是热方程区别于波动方程的三个标志。

# 讲解

## 方程的来源

设细杆的温度为 $u(x,t)$。**Fourier 定律**说热流密度与温度梯度成正比、方向相反：$q=-\kappa u_x$。对小段 $[x,x+\Delta x]$ 用能量守恒（内能的增加率等于净流入的热量）：$c\rho\,\Delta x\,u_t\approx q(x)-q(x+\Delta x)$，令 $\Delta x\to0$ 得 $c\rho\,u_t=-q_x=\kappa u_{xx}$，即

$$u_t=ku_{xx},\qquad k=\frac{\kappa}{c\rho}.$$

## 热核（基本解）

$$\Phi(x,t)=\frac{1}{\sqrt{4\pi kt}}\,e^{-\frac{x^2}{4kt}},\qquad t>0.$$

它有三条基本性质：

1. 当 $t>0$ 时 $\Phi_t=k\Phi_{xx}$；
2. $\displaystyle\int_{-\infty}^{+\infty}\Phi(x,t)\,\dd x=1$ 对所有 $t>0$ 成立；
3. $t\to0^+$ 时，$\Phi(\cdot,t)$ 的质量全部集中到原点：对任意 $\delta>0$，$\displaystyle\int_{|x|\ge\delta}\Phi(x,t)\,\dd x\to0$。

所以 $\Phi$ 是“初始时刻在原点放置单位热量”的解。它的来历是方程的**尺度不变性**：若 $u(x,t)$ 是解，则 $u(\lambda x,\lambda^2t)$ 也是解（空间放大 $\lambda$ 倍对应时间放大 $\lambda^2$ 倍）。于是寻找只依赖于组合 $x/\sqrt t$ 的自相似解 $u=t^{-1/2}v(x/\sqrt t)$（因子 $t^{-1/2}$ 保证总热量守恒），代入后化为关于 $v$ 的常微分方程，解出来就是 Gauss 函数。

## 初值问题的解

考虑全直线上的初值问题 $u_t=ku_{xx}$（$x\in\R,\ t>0$），$u(x,0)=\varphi(x)$。把初值看成各点热源的叠加，每个热源各自按热核扩散，由线性叠加得

$$u(x,t)=\int_{-\infty}^{+\infty}\Phi(x-y,t)\,\varphi(y)\,\dd y=\frac{1}{\sqrt{4\pi kt}}\int_{-\infty}^{+\infty}e^{-\frac{(x-y)^2}{4kt}}\varphi(y)\,\dd y.$$

**定理** 设 $\varphi$ 在 $\R$ 上有界连续，则上式定义的 $u$ 在 $t>0$ 时无穷次可微，满足热方程，并且 $\lim\limits_{(x,t)\to(x_0,0^+)}u(x,t)=\varphi(x_0)$。它是有界解中唯一的解。

（唯一性需要对解的增长加限制，例如有界，或 $|u|\le Me^{ax^2}$。不加限制时存在初值为零的非零解，这是 Tychonoff 的著名例子；这类解增长极快，没有物理意义。）

从公式可以读出热方程的基本性质：

- **加权平均**：$u(x,t)$ 是 $\varphi$ 以 $\Phi(x-\cdot,t)$ 为权的平均，所以 $\inf\varphi\le u\le\sup\varphi$。
- **无限传播速度**：若 $\varphi\ge0$ 且不恒为零，则对任意 $t>0$ 和任意 $x$ 都有 $u(x,t)>0$。
- **光滑化效应**：即使 $\varphi$ 只是有界的、甚至有间断，$u$ 在 $t>0$ 时也是 $C^\infty$ 的。求导都落在光滑的热核上。
- **守恒**：若 $\varphi$ 绝对可积，则 $\displaystyle\int u(x,t)\,\dd x=\int\varphi(x)\,\dd x$。
- **不可逆**：不同的粗糙初值会演化成几乎相同的光滑分布，所以无法由现在稳定地反推过去；逆向问题不适定。

## 极值原理

在有限区间上，记 $Q_T=\{(x,t):0<x<L,\ 0<t\le T\}$，它的**抛物边界** $\Gamma$ 由底边 $t=0$ 和两条侧边 $x=0$、$x=L$ 组成（不含顶边 $t=T$）。

**定理（弱极值原理）** 设 $u$ 在闭矩形 $\overline{Q_T}$ 上连续，在 $Q_T$ 内 $u_t$、$u_{xx}$ 连续，且 $u_t-ku_{xx}\le0$。则

$$\max_{\overline{Q_T}}u=\max_{\Gamma}u.$$

特别地，热方程的解的最大值和最小值都在抛物边界上取到（对 $-u$ 再用一次）。

物理意义：没有内部热源时，杆内任何时刻的温度都不会超过初始温度和边界温度的最大值。证明的核心是：若最大值在内部或顶边的某点取到，则那里 $u_t\ge0$、$u_{xx}\le0$，与严格不等式 $u_t-ku_{xx}<0$ 矛盾；一般情形用辅助函数 $u+\varepsilon x^2$ 化为严格情形（完整证明见题库）。

**推论**

- **唯一性**：初边值问题（给定 $u(x,0)$、$u(0,t)$、$u(L,t)$）至多有一个解。
- **稳定性**：两个解之差的最大值不超过它们在 $\Gamma$ 上数据之差的最大值。
- **比较原理**：若在 $\Gamma$ 上 $u_1\le u_2$，则在整个 $\overline{Q_T}$ 上 $u_1\le u_2$。

## 能量方法

对齐次 Dirichlet 边界条件 $u(0,t)=u(L,t)=0$ 的解，令 $E(t)=\displaystyle\int_0^Lu^2\,\dd x$。则

$$\frac{\dd E}{\dd t}=2\int_0^Luu_t\,\dd x=2k\int_0^Luu_{xx}\,\dd x=2k\Big[uu_x\Big]_0^L-2k\int_0^Lu_x^2\,\dd x=-2k\int_0^Lu_x^2\,\dd x\le0.$$

$E$ 单调不增，这是“耗散”的定量表述，也给出唯一性的另一个证明。

## 与波动方程的对比

| | 波动方程 $u_{tt}=c^2u_{xx}$ | 热方程 $u_t=ku_{xx}$ |
| --- | --- | --- |
| 类型 | 双曲型 | 抛物型 |
| 初始条件 | 两个（位移与速度） | 一个（温度） |
| 传播速度 | 有限，等于 $c$ | 无限 |
| 正则性 | 奇性沿特征线传播 | $t>0$ 时立即 $C^\infty$ |
| 时间方向 | 可逆 | 不可逆 |
| 能量 | 守恒 | 耗散 |
| 极值原理 | 不成立 | 成立 |

# 例题

## 例 1：阶跃初值

求解 $u_t=ku_{xx}$（$x\in\R$，$t>0$），初值为：$x>0$ 时 $u(x,0)=1$，$x<0$ 时 $u(x,0)=0$。

### 解

**代入公式。** 只有 $y>0$ 的部分有贡献：

$$u(x,t)=\frac{1}{\sqrt{4\pi kt}}\int_0^{+\infty}e^{-\frac{(x-y)^2}{4kt}}\,\dd y.$$

**换元。** 令 $s=\dfrac{y-x}{\sqrt{4kt}}$，$\dd y=\sqrt{4kt}\,\dd s$，下限变为 $-\dfrac{x}{\sqrt{4kt}}$：

$$u(x,t)=\frac{1}{\sqrt\pi}\int_{-x/\sqrt{4kt}}^{+\infty}e^{-s^2}\,\dd s=\frac12+\frac{1}{\sqrt\pi}\int_0^{x/\sqrt{4kt}}e^{-s^2}\,\dd s,$$

其中用了 $\displaystyle\int_0^{+\infty}e^{-s^2}\dd s=\frac{\sqrt\pi}{2}$ 和被积函数是偶函数。用误差函数 $\operatorname{erf}(z)=\dfrac{2}{\sqrt\pi}\displaystyle\int_0^ze^{-s^2}\dd s$ 表示：

$$u(x,t)=\frac12\left[1+\operatorname{erf}\left(\frac{x}{\sqrt{4kt}}\right)\right].$$

**解读。** 初值在 $x=0$ 处有跳跃，但对任意 $t>0$，$u$ 是 $x$ 的光滑函数，从 $0$ 单调上升到 $1$；$u(0,t)=\dfrac12$ 恒成立；过渡区的宽度约为 $\sqrt{4kt}$。解只依赖于组合 $x/\sqrt t$，这是扩散问题的典型尺度：扩散距离正比于时间的平方根。

## 例 2：Gauss 初值

设 $k>0$。验证 $u(x,t)=\dfrac{1}{\sqrt{1+4kt}}\exp\left(-\dfrac{x^2}{1+4kt}\right)$ 是 $u_t=ku_{xx}$，$u(x,0)=e^{-x^2}$ 的解。

### 解

记 $a=a(t)=1+4kt$，则 $a'=4k$，$u=a^{-1/2}e^{-x^2/a}$。初值：$t=0$ 时 $a=1$，$u=e^{-x^2}$。

**对 $t$ 求导。**

$$u_t=a'\left(-\frac12a^{-3/2}+a^{-1/2}\cdot\frac{x^2}{a^2}\right)e^{-x^2/a}=4k\,a^{-3/2}\left(-\frac12+\frac{x^2}{a}\right)e^{-x^2/a}.$$

**对 $x$ 求导。** $u_x=a^{-1/2}\left(-\dfrac{2x}{a}\right)e^{-x^2/a}$，

$$u_{xx}=a^{-1/2}\left(-\frac2a+\frac{4x^2}{a^2}\right)e^{-x^2/a}=4a^{-3/2}\left(-\frac12+\frac{x^2}{a}\right)e^{-x^2/a}.$$

比较即得 $u_t=ku_{xx}$。

**解读。** Gauss 型初值保持 Gauss 形状，只是“方差”随时间线性增加（$a=1+4kt$），峰值按 $a^{-1/2}$ 下降，总热量 $\displaystyle\int u\,\dd x=\sqrt\pi$ 不变。热核本身就是 $a=4kt$ 的极限情形。

## 例 3：有限杆上高频成分衰减得更快

求解 $u_t=u_{xx}$（$0<x<\pi$），$u(0,t)=u(\pi,t)=0$，$u(x,0)=\sin x+\dfrac12\sin3x$，并用极值原理估计解的范围。

### 解

**求解。** 对每个正整数 $n$，$e^{-n^2t}\sin nx$ 满足方程（$u_t=-n^2u=u_{xx}$）和边界条件。由叠加原理，

$$u(x,t)=e^{-t}\sin x+\frac12e^{-9t}\sin3x$$

满足方程、边界条件和初始条件，由唯一性它就是解。

**解读。** $\sin3x$ 成分按 $e^{-9t}$ 衰减，比 $\sin x$ 成分的 $e^{-t}$ 快得多：$t=0.5$ 时前者只剩约 $1\%$，后者还剩约 $61\%$。空间上振荡越剧烈的成分消失得越快，这是光滑化效应在有限区间上的表现。经过一段时间后解的形状就基本是 $e^{-t}\sin x$。

**极值原理。** 初值记作 $g(x)=\sin x+\dfrac12\sin3x$。令 $s=\sin x\in[0,1]$，由 $\sin3x=3s-4s^3$ 得 $g=\dfrac52s-2s^3$，在 $[0,1]$ 上非负，最大值在 $s^2=\dfrac5{12}$ 处取到，为 $\dfrac53\sqrt{\dfrac5{12}}\approx1.08$。边界值为零。由极值原理，对所有 $t\ge0$ 和 $0\le x\le\pi$，

$$0\le u(x,t)\le\frac53\sqrt{\frac{5}{12}}.$$

这个估计不需要解的表达式。

# 易错点

- **以为热也像波那样以有限速度传播。** 热方程的解在任意短的时间之后处处受到影响（尽管远处的影响指数小）。这是模型的数学性质。
- **把抛物边界当成整个边界。** 极值原理说最大值在底边和侧边上取到，**不包括顶边** $t=T$。如果最大值可以随意出现在后来的时刻，就谈不上“原理”了。
- **认为极值原理对有热源的方程同样成立。** 对 $u_t-ku_{xx}=f$，$f>0$ 时内部可以出现新的最大值；原理的条件是 $u_t-ku_{xx}\le0$。
- **试图对热方程倒着解。** $u_t=-ku_{xx}$（或热方程向 $t<0$ 求解）是不适定的，高频误差被指数放大。
- **热核公式中的系数记错。** 指数是 $-\dfrac{x^2}{4kt}$，前面的因子是 $\dfrac{1}{\sqrt{4\pi kt}}$；可用“对 $x$ 积分等于 $1$”来检验。

# 题库

## [tf] 难度1
设 $u$ 是热方程初值问题 $u_t=u_{xx}$（$x\in\R$），$u(x,0)=\varphi(x)$ 的有界解，其中 $\varphi\ge0$ 连续、不恒为零，且只在区间 $[-1,1]$ 上不为零。则对任意 $t>0$，$u(\cdot,t)$ 也只在某个有界区间上不为零。

= 错

### 解析
$u(x,t)=\displaystyle\int_{-1}^1\Phi(x-y,t)\varphi(y)\,\dd y$。热核 $\Phi$ 处处为正，$\varphi\ge0$ 且不恒为零，所以对任意 $t>0$ 和**任意** $x$ 都有 $u(x,t)>0$。热方程具有无限传播速度，这与波动方程（扰动只传到 $|x|\le1+ct$）形成鲜明对比。

## [choice] 难度2
下列函数中，满足热方程 $u_t=u_{xx}$ 的是

- (x) $u=e^{-t}\sin x$
- ( ) $u=e^{t}\sin x$
- ( ) $u=e^{-t}\sin2x$
- ( ) $u=\sin(x-t)$

### 解析
$u=e^{-t}\sin x$：$u_t=-u$，$u_{xx}=-u$，相等。$e^{t}\sin x$：$u_t=u$ 而 $u_{xx}=-u$。$e^{-t}\sin2x$：$u_t=-u$ 而 $u_{xx}=-4u$，正确的衰减率应是 $e^{-4t}$。$\sin(x-t)$ 是行波，$u_t=-\cos(x-t)$，$u_{xx}=-\sin(x-t)$，不相等；不衰减的行波是输运方程和波动方程的解，不是热方程的解。

## [fill] 难度2
设 $u$ 满足 $u_t=u_{xx}$（$0<x<\pi$），$u(0,t)=u(\pi,t)=0$，$u(x,0)=3\sin2x$。则解可写成 $u=3e^{-\lambda t}\sin2x$，其中 $\lambda=$ ____

= 4

### 解析
把 $u=3e^{-\lambda t}\sin2x$ 代入方程：$u_t=-\lambda u$，$u_{xx}=-4u$，所以 $\lambda=4$。一般地，$\sin nx$ 成分的衰减率是 $n^2$（扩散系数为 $1$ 时）。

## [choice] 难度3
设 $u$ 是 $u_t=u_{xx}$（$x\in\R$，$t>0$），$u(x,0)=e^{-x^2}$ 的有界解，则 $u(0,t)$ 等于

- (x) $\dfrac{1}{\sqrt{1+4t}}$
- ( ) $e^{-t}$
- ( ) $\dfrac{1}{1+4t}$
- ( ) $\dfrac{1}{\sqrt{4\pi t}}$

### 解析
直接用公式：$u(0,t)=\dfrac{1}{\sqrt{4\pi t}}\displaystyle\int e^{-\frac{y^2}{4t}}e^{-y^2}\,\dd y=\dfrac{1}{\sqrt{4\pi t}}\sqrt{\dfrac{\pi}{1+\frac{1}{4t}}}=\dfrac{1}{\sqrt{1+4t}}$，其中用了 $\displaystyle\int e^{-by^2}\dd y=\sqrt{\pi/b}$。也可由例 2 的解 $u=\dfrac{1}{\sqrt{1+4t}}e^{-x^2/(1+4t)}$ 取 $x=0$。$\dfrac{1}{\sqrt{4\pi t}}$ 是热核在原点的值，它在 $t\to0^+$ 时趋于无穷，不满足 $u(0,0)=1$；全直线上的解按 $t^{-1/2}$ 的幂次衰减，不是指数衰减。

## [multi] 难度3
设 $u$ 是热方程 $u_t=u_{xx}$ 在矩形 $0\le x\le L$，$0\le t\le T$ 上的解（在闭矩形上连续）。下列说法中正确的有

- (x) $u$ 在闭矩形上的最大值一定在底边 $t=0$ 或侧边 $x=0$、$x=L$ 上取到
- (x) $u$ 在闭矩形上的最小值也一定在底边或两条侧边上取到
- ( ) $u$ 在闭矩形上的最大值一定在顶边 $t=T$ 上取到
- (x) 若两个解在底边和两条侧边上的值相同，则它们在整个矩形上相同

### 解析
弱极值原理：最大值在抛物边界（底边和两条侧边）上取到。对 $-u$ 应用同一结论得到最小值的结论。两个解之差 $w$ 是解且在抛物边界上为零，于是 $w$ 的最大值和最小值都是 $0$，$w\equiv0$，这就是唯一性。顶边不属于抛物边界：例如 $u=e^{-t}\sin x$（$L=\pi$）的最大值 $1$ 在 $t=0$ 取到，顶边上的值都不超过 $e^{-T}<1$。

## [fill] 难度3
长为 $1$ 的细杆满足 $u_t=u_{xx}$（$0<x<1$），两端温度保持为 $u(0,t)=10$，$u(1,t)=30$。无论初始温度如何，当 $t\to+\infty$ 时 $u\left(\dfrac14,t\right)$ 趋于 ____

= 15

### 解析
长时间后温度趋于**稳态** $v(x)$，它满足 $v''=0$，$v(0)=10$，$v(1)=30$，所以 $v(x)=10+20x$，$v\left(\dfrac14\right)=15$。理由：$w=u-v$ 满足热方程和齐次边界条件 $w(0,t)=w(1,t)=0$，其能量 $\displaystyle\int_0^1w^2\dd x$ 指数衰减到零，$w$ 的各个 Fourier 成分都按 $e^{-n^2\pi^2t}$ 衰减。

## [choice] 难度4
设 $u$ 是 $u_t=u_{xx}$（$0<x<\pi$），$u(0,t)=u(\pi,t)=0$ 的光滑解，$E(t)=\displaystyle\int_0^\pi u^2(x,t)\,\dd x$。下列结论中对**所有**这样的解都成立的是

- (x) $E(t)\le E(0)\,e^{-2t}$
- ( ) $E(t)=E(0)$，能量守恒
- ( ) $E(t)$ 单调递增
- ( ) $E(t)=E(0)\,e^{-2t}$

### 解析
$E'(t)=2\displaystyle\int_0^\pi uu_{xx}\,\dd x=-2\int_0^\pi u_x^2\,\dd x$（分部积分，边界项因 $u=0$ 消失）。对在两端为零的函数，把 $u$ 展开成正弦级数 $u=\sum b_n\sin nx$，由 Parseval 等式 $\displaystyle\int_0^\pi u_x^2=\frac\pi2\sum n^2b_n^2\ge\frac\pi2\sum b_n^2=\int_0^\pi u^2$。所以 $E'\le-2E$，$\big(e^{2t}E\big)'\le0$，$E(t)\le E(0)e^{-2t}$。等号一般不成立：初值为 $\sin2x$ 时 $E(t)=E(0)e^{-8t}$，衰减更快；只有初值是 $\sin x$ 的倍数时才取等。能量守恒是波动方程的性质。

## [open] 难度4
设 $Q_T=\{0<x<L,\ 0<t\le T\}$，$\Gamma$ 是它的抛物边界（底边与两条侧边）。设 $u$ 在 $\overline{Q_T}$ 上连续，$u_t,u_{xx}$ 在 $Q_T$ 内连续，且 $u_t-ku_{xx}\le0$（$k>0$）。证明 $\max\limits_{\overline{Q_T}}u=\max\limits_{\Gamma}u$。

### 解析
**第一步：严格不等式的情形。** 先设 $v$ 满足同样的正则性条件且在 $Q_T$ 内 $v_t-kv_{xx}<0$。$v$ 在有界闭集 $\overline{Q_T}$ 上连续，最大值在某点 $(x_0,t_0)$ 取到。假设 $(x_0,t_0)\notin\Gamma$，即 $0<x_0<L$，$0<t_0\le T$。

- 固定 $t=t_0$，$x\mapsto v(x,t_0)$ 在内点 $x_0$ 取最大值，所以 $v_{xx}(x_0,t_0)\le0$。
- 固定 $x=x_0$，$t\mapsto v(x_0,t)$ 在 $(0,t_0]$ 上于 $t_0$ 取最大值。若 $t_0<T$，则 $v_t(x_0,t_0)=0$；若 $t_0=T$，则左导数 $v_t(x_0,T)\ge0$。总之 $v_t(x_0,t_0)\ge0$。

于是 $v_t-kv_{xx}\ge0$ 在该点成立，与严格不等式矛盾。所以最大值点必在 $\Gamma$ 上。

**第二步：一般情形。** 对 $\varepsilon>0$ 令 $v=u+\varepsilon x^2$。则

$$v_t-kv_{xx}=(u_t-ku_{xx})-2k\varepsilon<0.$$

由第一步，$\max\limits_{\overline{Q_T}}v=\max\limits_\Gamma v$。因此

$$\max_{\overline{Q_T}}u\le\max_{\overline{Q_T}}v=\max_\Gamma v\le\max_\Gamma u+\varepsilon L^2.$$

令 $\varepsilon\to0^+$ 得 $\max\limits_{\overline{Q_T}}u\le\max\limits_\Gamma u$。反向不等式因 $\Gamma\subset\overline{Q_T}$ 显然成立。证毕。

**说明。** 辅助函数 $\varepsilon x^2$ 的作用是把“$\le$”变成“$<$”，使得在最大值点处的导数符号能产生矛盾；这种加小扰动的技巧在椭圆型和抛物型方程中反复出现。顶边上只能得到 $v_t\ge0$ 而不是 $v_t=0$，但这已经足够，所以顶边可以不算进抛物边界。

## [open] 难度5
设 $\varphi$ 在 $\R$ 上连续且有界，$|\varphi|\le M$，$u(x,t)=\displaystyle\int_{-\infty}^{+\infty}\Phi(x-y,t)\varphi(y)\,\dd y$，其中 $\Phi(x,t)=\dfrac{1}{\sqrt{4\pi kt}}e^{-x^2/(4kt)}$。证明：对每个 $x_0\in\R$，$\lim\limits_{t\to0^+}u(x_0,t)=\varphi(x_0)$。

### 解析
利用 $\displaystyle\int\Phi(x_0-y,t)\,\dd y=1$，可以把 $\varphi(x_0)$ 写进积分：

$$u(x_0,t)-\varphi(x_0)=\int_{-\infty}^{+\infty}\Phi(x_0-y,t)\big(\varphi(y)-\varphi(x_0)\big)\,\dd y.$$

任给 $\varepsilon>0$。由 $\varphi$ 在 $x_0$ 连续，取 $\delta>0$ 使 $|y-x_0|<\delta$ 时 $|\varphi(y)-\varphi(x_0)|<\varepsilon$。把积分分成近处和远处两部分。

**近处（$|y-x_0|<\delta$）。** 因为 $\Phi>0$ 且总积分为 $1$，

$$\left|\int_{|y-x_0|<\delta}\Phi(x_0-y,t)\big(\varphi(y)-\varphi(x_0)\big)\dd y\right|\le\varepsilon\int_{-\infty}^{+\infty}\Phi(x_0-y,t)\,\dd y=\varepsilon.$$

**远处（$|y-x_0|\ge\delta$）。** 这里 $|\varphi(y)-\varphi(x_0)|\le2M$。令 $s=\dfrac{y-x_0}{\sqrt{4kt}}$：

$$\left|\int_{|y-x_0|\ge\delta}\Phi(x_0-y,t)\big(\varphi(y)-\varphi(x_0)\big)\dd y\right|\le2M\int_{|y-x_0|\ge\delta}\Phi(x_0-y,t)\,\dd y=\frac{2M}{\sqrt\pi}\int_{|s|\ge\delta/\sqrt{4kt}}e^{-s^2}\,\dd s.$$

当 $t\to0^+$ 时积分下限 $\dfrac{\delta}{\sqrt{4kt}}\to+\infty$，而 $\displaystyle\int_{-\infty}^{+\infty}e^{-s^2}\dd s$ 收敛，所以这个“尾部”趋于零。于是存在 $t_0>0$，当 $0<t<t_0$ 时远处部分的绝对值小于 $\varepsilon$。

**合并。** 当 $0<t<t_0$ 时 $|u(x_0,t)-\varphi(x_0)|<2\varepsilon$。由 $\varepsilon$ 的任意性，$\lim\limits_{t\to0^+}u(x_0,t)=\varphi(x_0)$。

**说明。** 证明只用了热核的三条性质：非负、总积分为 $1$、$t\to0^+$ 时质量集中到原点。具有这三条性质的函数族叫做“恒等逼近”（或 $\delta$ 型函数族），Fourier 级数中的 Fejér 核、调和函数的 Poisson 核都属于这一类，证明的写法也完全相同。
