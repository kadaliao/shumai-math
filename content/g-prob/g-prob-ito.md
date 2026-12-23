---
id: g-prob-ito
summary: 对布朗运动积分：Itô 积分的构造、Itô 等距、二次变差，以及带二阶修正项的 Itô 公式。
---

# 直觉

想给“随时间变化的赌注 $H_t$ 在布朗噪声 $B_t$ 上的累计收益”一个定义，自然会写下 $\int_0^tH_s\,\dd B_s$。但布朗轨道几乎必然无界变差，Riemann–Stieltjes 积分对它失效。失效的方式很具体：考虑 $\int_0^tB_s\,\dd B_s$ 的 Riemann 和 $\sum_iB_{\tau_i}(B_{t_{i+1}}-B_{t_i})$，取值点 $\tau_i$ 取左端点、右端点、中点，会得到三个**不同**的极限，分别是 $\frac12(B_t^2-t)$、$\frac12(B_t^2+t)$、$\frac12B_t^2$。差别来自二次变差：$\sum_i(B_{t_{i+1}}-B_{t_i})^2\to t\ne0$。

Itô 的选择是**左端点**。理由是因果性：$t_i$ 时刻下的赌注只能依赖 $t_i$ 之前的信息，而增量 $B_{t_{i+1}}-B_{t_i}$ 与过去独立、均值为零。这样定义出来的积分是鞅——公平游戏里无论怎么下注仍是公平的。

代价是微积分的链式法则要改写。因为 $(\dd B_t)^2=\dd t$ 是一阶量，Taylor 展开的二阶项不能丢：

$$\dd f(B_t)=f'(B_t)\,\dd B_t+\tfrac12f''(B_t)\,\dd t.$$

多出来的 $\frac12f''\,\dd t$ 就是 Itô 修正项。它把随机分析与二阶偏微分方程（热方程、Black–Scholes 方程）联系在一起。

# 讲解

## 简单过程的积分

设 $(\mathcal F_t)$ 是布朗运动 $B$ 的滤子。**简单过程**形如

$$H_t=\sum_{i=0}^{n-1}\xi_i\mathbf 1_{(t_i,t_{i+1}]}(t),\qquad\xi_i\text{ 有界且关于 }\mathcal F_{t_i}\text{ 可测}.$$

定义 $\displaystyle\int_0^tH_s\,\dd B_s=\sum_i\xi_i\big(B_{t_{i+1}\wedge t}-B_{t_i\wedge t}\big)$。关键是 $\xi_i$ 在区间**左端点**就已确定，与增量独立。由此直接算出：

- **鞅性**：$I_t=\int_0^tH\,\dd B$ 是连续鞅，$EI_t=0$；
- **Itô 等距**：$E\left[\left(\int_0^tH_s\,\dd B_s\right)^2\right]=E\int_0^tH_s^2\,\dd s$。

等距的证明：展开平方，交叉项 $E[\xi_i\xi_j\Delta_iB\Delta_jB]$（$i<j$）对 $\mathcal F_{t_j}$ 取条件后为 $0$；对角项 $E[\xi_i^2(\Delta_iB)^2]=E[\xi_i^2](t_{i+1}-t_i)$。

## 延拓到一般被积过程

记 $\mathcal H^2_T$ 为满足 $E\int_0^TH_s^2\,\dd s<\infty$ 的循序可测过程全体。简单过程在 $\mathcal H^2_T$ 中稠密，Itô 等距说明积分是从这个稠密子空间到 $L^2(\Omega)$ 的等距映射，于是唯一地延拓到整个 $\mathcal H^2_T$。

**定理** 对 $H\in\mathcal H^2_T$，$I_t=\int_0^tH_s\,\dd B_s$（$t\le T$）有连续修正，是平方可积鞅，满足 Itô 等距，并且

$$E\left[\int_0^tH\,\dd B\cdot\int_0^tK\,\dd B\right]=E\int_0^tH_sK_s\,\dd s.$$

连续性来自 Doob 极大不等式：简单过程逼近时，积分在 $\sup_{t\le T}$ 意义下收敛。若只知道 $\int_0^TH_s^2\,\dd s<\infty$ a.s.，可用停时局部化定义积分，但它只是**局部鞅**，期望未必为零。

特例（Wiener 积分）：$H=f$ 是确定性函数时，$\int_0^tf\,\dd B\sim N\left(0,\int_0^tf^2\,\dd s\right)$，因为它是独立正态增量的线性组合的 $L^2$ 极限。

## 二次变差与 Itô 过程

连续局部鞅 $M$ 的**二次变差** $\langle M\rangle_t$ 是沿分割的 $\sum(\Delta M)^2$ 的依概率极限，也是使 $M_t^2-\langle M\rangle_t$ 成为局部鞅的、从 $0$ 出发的唯一连续适应增过程。有

$$\langle B\rangle_t=t,\qquad\left\langle\int_0^{\cdot}H\,\dd B\right\rangle_t=\int_0^tH_s^2\,\dd s.$$

**Itô 过程**是形如 $X_t=X_0+\int_0^tb_s\,\dd s+\int_0^t\sigma_s\,\dd B_s$ 的过程，其中 $b,\sigma$ 循序可测，且对每个 $t$ 有 $\int_0^t|b_s|\,\dd s<\infty$、$\int_0^t\sigma_s^2\,\dd s<\infty$ a.s.；简记 $\dd X_t=b_t\,\dd t+\sigma_t\,\dd B_t$。有界变差部分对二次变差无贡献，$\dd\langle X\rangle_t=\sigma_t^2\,\dd t$。形式上的乘法表：

$$\dd B\cdot\dd B=\dd t,\qquad\dd B\cdot\dd t=0,\qquad\dd t\cdot\dd t=0.$$

## Itô 公式

**定理** 设 $X$ 是 Itô 过程，$f(t,x)$ 对 $t$ 一阶、对 $x$ 二阶连续可微。则

$$\dd f(t,X_t)=\partial_tf\,\dd t+\partial_xf\,\dd X_t+\tfrac12\partial_{xx}f\,\dd\langle X\rangle_t,$$

即 $\dd f=\left(\partial_tf+b\,\partial_xf+\tfrac12\sigma^2\partial_{xx}f\right)\dd t+\sigma\,\partial_xf\,\dd B_t$。

证明梗概（$f=f(x)$，$X=B$）：先用停时把 $B$ 局限在有界区间内，于是可设 $f',f''$ 有界且一致连续。对分割作二阶 Taylor 展开，

$$f(B_t)-f(B_0)=\sum_if'(B_{t_i})\Delta_iB+\tfrac12\sum_if''(B_{t_i})(\Delta_iB)^2+\text{余项}.$$

第一个和按定义收敛到 $\int f'(B)\,\dd B$。第二个和中把 $(\Delta_iB)^2$ 换成 $\Delta_it$ 的误差是鞅差之和，其 $L^2$ 范数由 $E[((\Delta B)^2-\Delta t)^2]=2(\Delta t)^2$ 控制而趋于 $0$，故它收敛到 $\frac12\int f''(B_s)\,\dd s$。余项由 $f''$ 的一致连续性与二次变差有限控制。

**多维与乘积法则**：对 Itô 过程 $X,Y$，

$$\dd(X_tY_t)=X_t\,\dd Y_t+Y_t\,\dd X_t+\dd\langle X,Y\rangle_t,$$

其中 $\dd\langle X,Y\rangle_t=\sigma^X_t\sigma^Y_t\,\dd t$（同一个布朗运动驱动时）。其中一个因子有界变差时，最后一项消失，回到普通的分部积分。

## 几个直接推论

- **什么时候 $f(t,B_t)$ 是鞅**：由 Itô 公式，漂移项为 $\left(\partial_tf+\frac12\partial_{xx}f\right)\dd t$。所以 $f$ 满足倒向热方程 $\partial_tf+\frac12\partial_{xx}f=0$（并有适当可积性）时 $f(t,B_t)$ 是鞅。例：$x^2-t$，$x^3-3tx$，$e^{\theta x-\theta^2t/2}$。
- **指数鞅**：$Z_t=\exp\left(\theta B_t-\frac12\theta^2t\right)$ 满足 $\dd Z_t=\theta Z_t\,\dd B_t$。
- **Lévy 刻画**：连续局部鞅 $M$（$M_0=0$）若满足 $\langle M\rangle_t=t$，则 $M$ 是布朗运动。
- **Stratonovich 积分** $\int X\circ\dd B=\int X\,\dd B+\frac12\langle X,B\rangle$ 对应中点取值，满足普通链式法则，但一般不是鞅。两种积分可以互相换算，建模时要说清用的是哪一种。

# 例题

## 例 1：从定义计算 $\int_0^tB_s\,\dd B_s$

沿 $[0,t]$ 的分割 $0=t_0<\dots<t_n=t$，分别用左端点和右端点取值，求 Riemann 和的极限。

### 解

记 $\Delta_i=B_{t_{i+1}}-B_{t_i}$。利用恒等式 $a(b-a)=\frac12(b^2-a^2)-\frac12(b-a)^2$：

$$\sum_iB_{t_i}\Delta_i=\frac12\sum_i\big(B_{t_{i+1}}^2-B_{t_i}^2\big)-\frac12\sum_i\Delta_i^2=\frac12B_t^2-\frac12\sum_i\Delta_i^2.$$

网径趋于 $0$ 时 $\sum_i\Delta_i^2\to t$（$L^2$ 意义下），所以左端点和收敛到

$$\int_0^tB_s\,\dd B_s=\frac12\big(B_t^2-t\big).$$

右端点和 $\sum_iB_{t_{i+1}}\Delta_i=\sum_iB_{t_i}\Delta_i+\sum_i\Delta_i^2\to\frac12(B_t^2+t)$。两者相差整整一个 $t$。

用 Itô 公式检验：取 $f(x)=x^2$，$\dd(B_t^2)=2B_t\,\dd B_t+\dd t$，积分即得同一结果。Itô 积分的期望为 $0$，与 $E\frac12(B_t^2-t)=0$ 吻合；右端点和的期望是 $t$，不是鞅。

## 例 2：用 Itô 公式求矩

求 $E[B_t^4]$ 和 $E[B_t^6]$。

### 解

对 $f(x)=x^4$：$\dd(B_t^4)=4B_t^3\,\dd B_t+6B_t^2\,\dd t$。被积过程 $4B_s^3$ 属于 $\mathcal H^2_t$（各阶矩有限），随机积分是真鞅，期望为 $0$：

$$E[B_t^4]=6\int_0^tE[B_s^2]\,\dd s=6\int_0^ts\,\dd s=3t^2.$$

对 $f(x)=x^6$：$\dd(B_t^6)=6B_t^5\,\dd B_t+15B_t^4\,\dd t$，

$$E[B_t^6]=15\int_0^tE[B_s^4]\,\dd s=15\int_0^t3s^2\,\dd s=15t^3.$$

一般地 $E[B_t^{2k}]=k(2k-1)\int_0^tE[B_s^{2k-2}]\,\dd s$，递推得 $E[B_t^{2k}]=(2k-1)!!\,t^k$，与正态分布的矩公式一致。这种“取期望消去鞅项、得到关于期望的常微分方程”的做法是用 Itô 公式做计算的基本模式。

## 例 3：几何布朗运动

设 $\mu\in\R$，$\sigma>0$，$S_t=S_0\exp\left(\left(\mu-\frac12\sigma^2\right)t+\sigma B_t\right)$。求 $\dd S_t$，并比较 $ES_t$ 与 $S_t$ 的典型大小。

### 解

令 $X_t=\left(\mu-\frac12\sigma^2\right)t+\sigma B_t$，则 $\dd X_t=\left(\mu-\frac12\sigma^2\right)\dd t+\sigma\,\dd B_t$，$\dd\langle X\rangle_t=\sigma^2\,\dd t$。对 $f(x)=S_0e^x$ 用 Itô 公式（$f'=f''=f$）：

$$\dd S_t=S_t\,\dd X_t+\tfrac12S_t\sigma^2\,\dd t=\mu S_t\,\dd t+\sigma S_t\,\dd B_t.$$

指数上的 $-\frac12\sigma^2t$ 恰好被 Itô 修正项抵消。于是 $S_t=S_0+\mu\int_0^tS_s\,\dd s+\text{鞅}$，$m(t)=ES_t$ 满足 $m'=\mu m$，$ES_t=S_0e^{\mu t}$。

另一方面 $\ln S_t=\ln S_0+\left(\mu-\frac12\sigma^2\right)t+\sigma B_t$，而 $B_t/t\to0$ a.s.，所以 $S_t$ 的中位数是 $S_0e^{(\mu-\sigma^2/2)t}$，并且当 $0<\mu<\frac12\sigma^2$ 时出现看似矛盾的现象：$ES_t\to\infty$，但 $S_t\to0$ a.s.。下图取 $S_0=1$，$\mu=0.1$，$\sigma=0.6$：上升的曲线是均值 $e^{0.1t}$，下降的曲线是中位数 $e^{-0.08t}$。均值被极少数极大的轨道抬高。

```plot
y = exp(0.1x)
y = exp(-0.08x)
x: 0, 20
y: 0, 8
```

# 易错点

- **漏掉二阶项**。$\dd(B_t^2)=2B_t\,\dd B_t+\dd t$，不是 $2B_t\,\dd B_t$；$\int_0^tB\,\dd B\ne\frac12B_t^2$。
- **被积过程必须适应**。$\int_0^1B_1\,\dd B_s$ 不是 Itô 积分（$B_1$ 偷看了未来），不能套用鞅性和等距；它“应该”等于 $B_1^2$，期望是 $1$ 而不是 $0$。
- **随机积分不一定是真鞅**。$E\int H^2\,\dd s<\infty$ 时可以保证它是（平方可积）鞅，从而“取期望得零”；若只知道 $\int H^2\,\dd s<\infty$ a.s.，它只是局部鞅。做计算时这一步需要验证。
- **Itô 积分一般不是正态的**。被积函数确定时一定是正态的，被积过程随机时就没有这个保证：$\int_0^tB\,\dd B=\frac12(B_t^2-t)$ 有偏斜的分布。
- **乘积法则有交叉项**：$\dd(XY)=X\,\dd Y+Y\,\dd X+\dd\langle X,Y\rangle$。其中一个是连续有界变差过程（如 $t$ 的光滑函数），或者两者由相互独立的布朗运动驱动时，最后一项为零；其他情形一般不能省略。

# 题库

## [choice] 难度2
设 $B$ 是标准布朗运动，则 Itô 积分 $\displaystyle\int_0^tB_s\,\dd B_s$ 等于

- ( ) $\tfrac12B_t^2$
- (x) $\tfrac12\big(B_t^2-t\big)$
- ( ) $\tfrac12\big(B_t^2+t\big)$
- ( ) $B_t^2-t$

### 解析
由 Itô 公式 $\dd(B_t^2)=2B_t\,\dd B_t+\dd t$，积分得 $B_t^2=2\int_0^tB\,\dd B+t$。$\frac12B_t^2$ 是普通微积分（或 Stratonovich 积分）的答案，它的期望是 $\frac t2\ne0$，不可能是 Itô 积分；$\frac12(B_t^2+t)$ 是右端点 Riemann 和的极限。

## [fill] 难度2
设 $B$ 是标准布朗运动。$E\left[\left(\displaystyle\int_0^1B_s\,\dd B_s\right)^2\right]=$ ____

= 1/2

### 解析
由 Itô 等距，它等于 $E\int_0^1B_s^2\,\dd s=\int_0^1s\,\dd s=\frac12$。验算：积分等于 $\frac12(B_1^2-1)$，其平方的期望为 $\frac14E[(B_1^2-1)^2]=\frac14\operatorname{Var}(B_1^2)=\frac14\cdot2=\frac12$。

## [choice] 难度3
对标准布朗运动 $B$，$\dd(B_t^3)$ 等于

- ( ) $3B_t^2\,\dd B_t$
- (x) $3B_t^2\,\dd B_t+3B_t\,\dd t$
- ( ) $3B_t^2\,\dd B_t+6B_t\,\dd t$
- ( ) $3B_t^2\,\dd B_t+\tfrac32B_t^2\,\dd t$

### 解析
取 $f(x)=x^3$，$f'=3x^2$，$f''=6x$。Itô 公式：$\dd f(B_t)=f'(B_t)\,\dd B_t+\frac12f''(B_t)\,\dd t=3B_t^2\,\dd B_t+3B_t\,\dd t$。只写 $3B_t^2\,\dd B_t$ 是漏了修正项；$6B_t\,\dd t$ 是忘了系数 $\frac12$；$\frac32B_t^2\,\dd t$ 是把 $f''$ 错写成了 $f'$。

## [fill] 难度3
设 $B$ 是标准布朗运动。$E\left[B_2\displaystyle\int_0^2s\,\dd B_s\right]=$ ____

= 2

### 解析
$B_2=\int_0^21\,\dd B_s$。由 Itô 等距的极化形式，$E\left[\int_0^21\,\dd B\cdot\int_0^2s\,\dd B\right]=\int_0^21\cdot s\,\dd s=2$。

## [multi] 难度3
设 $B$ 是标准布朗运动。下列过程中是鞅的有

- (x) $B_t^3-3tB_t$
- (x) $\exp\left(B_t-\tfrac12t\right)$
- ( ) $tB_t$
- (x) $tB_t-\displaystyle\int_0^tB_s\,\dd s$

### 解析
判别法：$f(t,B_t)$ 的漂移是 $\partial_tf+\frac12\partial_{xx}f$。$f=x^3-3tx$：$-3x+3x=0$。$f=e^{x-t/2}$：$-\frac12f+\frac12f=0$。$f=tx$：$\partial_tf=x\ne0$，$\dd(tB_t)=B_t\,\dd t+t\,\dd B_t$，有漂移，不是鞅。而 $tB_t-\int_0^tB_s\,\dd s$ 正是把这个漂移减掉：$tB_t-\int_0^tB_s\,\dd s=\int_0^ts\,\dd B_s$，被积函数确定且平方可积，是鞅。

## [tf] 难度3
对标准布朗运动 $B$，随机变量 $\displaystyle\int_0^1B_s\,\dd B_s$ 服从正态分布。

= 错

### 解析
它等于 $\frac12(B_1^2-1)$，取值不小于 $-\frac12$，分布是平移缩放后的 $\chi^2_1$ 分布，不对称，不是正态。被积函数是**确定性**函数时 Itô 积分必是正态的（Wiener 积分）；被积过程随机时没有这个保证，本题就是例子。

## [tf] 难度2
设 $f$ 是 $[0,T]$ 上确定性的连续函数，则 $\displaystyle\int_0^Tf(s)\,\dd B_s$ 服从均值为 $0$、方差为 $\displaystyle\int_0^Tf(s)^2\,\dd s$ 的正态分布。

= 对

### 解析
Riemann 和 $\sum_if(t_i)(B_{t_{i+1}}-B_{t_i})$ 是独立正态变量的线性组合，服从 $N\left(0,\sum_if(t_i)^2\Delta_it\right)$。它在 $L^2$ 中收敛到 Itô 积分，而正态变量的 $L^2$ 极限仍是正态的，方差是极限 $\int_0^Tf^2\,\dd s$（这也是 Itô 等距）。

## [choice] 难度4
设 $B$ 是标准布朗运动，则 $E[\sin^2B_t]$ 等于

- (x) $\tfrac12\big(1-e^{-2t}\big)$
- ( ) $\tfrac12\big(1-e^{-t}\big)$
- ( ) $\tfrac12\big(1-e^{-t/2}\big)$
- ( ) $1-e^{-2t}$

### 解析
$\sin^2x=\frac12(1-\cos2x)$。对 $f(x)=\cos2x$ 用 Itô 公式：$\dd\cos(2B_t)=-2\sin(2B_t)\,\dd B_t-2\cos(2B_t)\,\dd t$。被积函数有界，随机积分是鞅，令 $m(t)=E\cos(2B_t)$，则 $m'=-2m$，$m(0)=1$，$m(t)=e^{-2t}$。所以 $E\sin^2B_t=\frac12(1-e^{-2t})$。得到 $e^{-t}$ 或 $e^{-t/2}$ 的同学，是没有把 $f''=-4\cos2x$ 中的因子 $4$ 算对（$\frac12\cdot4=2$）。

## [open] 难度4
设 $B$ 是标准布朗运动，$M_t=e^{t/2}\cos B_t$。用 Itô 公式证明 $M$ 是鞅，并求 $E[\cos B_t]$。

### 解析
取 $f(t,x)=e^{t/2}\cos x$，则 $\partial_tf=\frac12e^{t/2}\cos x$，$\partial_xf=-e^{t/2}\sin x$，$\partial_{xx}f=-e^{t/2}\cos x$。Itô 公式给出

$$\dd M_t=\left(\tfrac12e^{t/2}\cos B_t-\tfrac12e^{t/2}\cos B_t\right)\dd t-e^{t/2}\sin B_t\,\dd B_t=-e^{t/2}\sin B_t\,\dd B_t.$$

所以 $M_t=1-\int_0^te^{s/2}\sin B_s\,\dd B_s$。被积过程 $H_s=e^{s/2}\sin B_s$ 连续、适应，且 $|H_s|\le e^{T/2}$（$s\le T$），于是 $E\int_0^TH_s^2\,\dd s\le Te^{T}<\infty$，$H\in\mathcal H^2_T$，随机积分是真鞅（不只是局部鞅）。因此 $M$ 是鞅。

取期望：$EM_t=M_0=1$，即 $e^{t/2}E\cos B_t=1$，

$$E[\cos B_t]=e^{-t/2}.$$

这与正态分布的特征函数 $Ee^{\mathrm i\theta B_t}=e^{-\theta^2t/2}$ 在 $\theta=1$ 处的实部一致。

## [open] 难度5
设 $B$ 是标准布朗运动。(1) 证明 $\displaystyle\int_0^ts\,\dd B_s=tB_t-\int_0^tB_s\,\dd s$。(2) 求 $Y=\displaystyle\int_0^1B_s\,\dd s$ 的分布。(3) 求 $\operatorname{Cov}(Y,B_1)$。

### 解析
**(1)** 对 $X_t=t$（有界变差）和 $B_t$ 用乘积法则。$\dd\langle X,B\rangle_t=0$，所以

$$\dd(tB_t)=t\,\dd B_t+B_t\,\dd t,$$

从 $0$ 到 $t$ 积分即得 $tB_t=\int_0^ts\,\dd B_s+\int_0^tB_s\,\dd s$。

**(2)** 取 $t=1$：$Y=B_1-\int_0^1s\,\dd B_s=\int_0^1(1-s)\,\dd B_s$。这是确定性函数的 Wiener 积分，所以 $Y$ 服从正态分布，均值为 $0$，方差为

$$\int_0^1(1-s)^2\,\dd s=\frac13.$$

即 $Y\sim N\left(0,\frac13\right)$。验算：直接用 Fubini 定理，$EY^2=\int_0^1\int_0^1\min(s,u)\,\dd s\,\dd u=2\int_0^1\int_0^us\,\dd s\,\dd u=\int_0^1u^2\,\dd u=\frac13$。

**(3)** $B_1=\int_0^11\,\dd B_s$，由 Itô 等距的极化形式，

$$\operatorname{Cov}(Y,B_1)=\int_0^1(1-s)\cdot1\,\dd s=\frac12.$$

验算：$E[YB_1]=\int_0^1E[B_sB_1]\,\dd s=\int_0^1s\,\dd s=\frac12$。
