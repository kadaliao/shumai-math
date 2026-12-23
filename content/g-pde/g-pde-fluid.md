---
id: g-pde-fluid
summary: 推导 Navier–Stokes 与 Euler 方程，用能量、尺度与涡量解释二维与三维的根本差别。
---

# 直觉

不可压缩流体的运动方程就是牛顿第二定律：跟着一个流体微团走，它的加速度等于压力梯度加上粘性摩擦力。写成方程，

$$u_t+(u\cdot\nabla)u+\nabla p=\nu\Delta u,\qquad\operatorname{div}u=0.$$

每一项各有性格。$(u\cdot\nabla)u$ 是流体被自己的速度场搬运，它是非线性的，把能量从大尺度送到小尺度；$\nu\Delta u$ 是粘性耗散，把小尺度的结构抹平；$\nabla p$ 不是独立的未知量，而是为了维持不可压缩约束而瞬时调整的“拉格朗日乘子”，它使方程成为非局部的。整个理论就是非线性输运与粘性扩散之间的较量。

谁占上风由尺度分析判断。我们无条件掌握的先验估计只有能量：动能不增，耗散的总量有限。在二维，能量恰好是尺度不变的量，它足以控制非线性——解整体光滑且唯一。在三维，能量是**超临界**的：越小的尺度上，能量约束越弱，无法排除能量向一点集中而形成奇点。没有外力时，三维 Navier–Stokes 方程从光滑初值出发的解是否永远光滑，是 Clay 千禧年问题之一的核心，截至 2026 年 12 月还没有经同行评议确认的答案（2026 年下半年公布的爆破声明见讲解末尾）。

涡量 $\omega=\operatorname{curl}u$ 提供了同一差别的几何解释。二维时涡量是被流体搬运并扩散的标量，满足极值原理；三维时方程多出一项 $(\omega\cdot\nabla)u$：涡管被流动拉长的同时变细、转得更快，涡量可以增长。能否无限增长，正是问题所在。

# 讲解

## 方程的推导

设流体的密度为常数（取为 $1$），速度场为 $u(x,t)\in\R^n$，$n=2,3$。

**质量守恒。** 一般的连续性方程是 $\rho_t+\operatorname{div}(\rho u)=0$；$\rho$ 为常数时化为 $\operatorname{div}u=0$：流动保持体积。

**动量守恒。** 沿轨道 $\dot x=u(x,t)$ 的导数是**物质导数** $\frac{D}{Dt}=\partial_t+u\cdot\nabla$，流体微团的加速度是 $\frac{Du}{Dt}=u_t+(u\cdot\nabla)u$。作用在微团上的面力由应力张量 $\sigma$ 给出：$\frac{Du}{Dt}=\operatorname{div}\sigma$。对牛顿流体，

$$\sigma_{ij}=-p\,\delta_{ij}+\nu\big(\partial_iu_j+\partial_ju_i\big),$$

压力各向同性，粘性应力与应变率成正比。利用 $\operatorname{div}u=0$，$\partial_j\big(\partial_iu_j+\partial_ju_i\big)=\Delta u_i$，得到 **Navier–Stokes 方程**

$$u_t+(u\cdot\nabla)u+\nabla p=\nu\Delta u,\qquad\operatorname{div}u=0,\qquad u(\cdot,0)=u_0.$$

$\nu>0$ 是运动粘性系数；$\nu=0$ 时是理想流体的 **Euler 方程**。

**压力。** 对方程取散度，用 $\operatorname{div}u=0$：

$$-\Delta p=\sum_{i,j}\partial_i\partial_j(u_iu_j)=\sum_{i,j}\partial_iu_j\,\partial_ju_i.$$

压力由速度场通过椭圆方程瞬时决定，$p=\sum_{i,j}R_iR_j(u_iu_j)$（$R_i$ 是 Riesz 变换）。等价地，用 **Leray 投影** $\mathbb P$（到无散向量场上的 $L^2$ 正交投影，Fourier 乘子为 $\delta_{ij}-\xi_i\xi_j/|\xi|^2$）消去压力：

$$u_t+\mathbb P\big[(u\cdot\nabla)u\big]=\nu\Delta u.$$

$\mathbb P$ 是 Calderón–Zygmund 算子，在 $L^p$（$1<p<\infty$）上有界，在 $L^1$ 与 $L^\infty$ 上无界。

## 能量与尺度

无散条件使非线性项在能量估计中消失：对光滑、衰减的向量场，若 $\operatorname{div}u=0$，则

$$\int(u\cdot\nabla v)\cdot v\dd x=0,\qquad\int\nabla p\cdot u\dd x=0.$$

用 $u$ 乘方程并积分，得到**能量恒等式**

$$\frac12\|u(t)\|_{L^2}^2+\nu\int_0^t\|\nabla u(s)\|_{L^2}^2\dd s=\frac12\|u_0\|_{L^2}^2.$$

所以先验地 $u\in L^\infty(0,T;L^2)\cap L^2(0,T;\dot H^1)$。对 Euler 方程（$\nu=0$）光滑解的能量守恒。

**尺度不变性。** 若 $(u,p)$ 是解，则对 $\lambda>0$

$$u_\lambda(x,t)=\lambda u(\lambda x,\lambda^2t),\qquad p_\lambda(x,t)=\lambda^2p(\lambda x,\lambda^2t)$$

也是解。在此变换下不变的范数称为**临界**的：$L^n(\R^n)$、$\dot H^{\frac n2-1}(\R^n)$、以及 $L^q_tL^r_x$（$\frac2q+\frac nr=1$）。能量 $\|u_\lambda\|_{L^\infty_tL^2_x}^2=\lambda^{2-n}\|u\|_{L^\infty_tL^2_x}^2$：

- $n=2$：能量是临界量；
- $n=3$：$\lambda\to\infty$（集中到小尺度）时能量趋于零。小尺度上的剧烈结构几乎不耗费能量，能量估计管不住它们。

## Leray–Hopf 弱解

记 $L^2_\sigma=\{u\in L^2(\R^n;\R^n):\operatorname{div}u=0\}$。

> **定义** 称 $u$ 是 $[0,T]$ 上的 **Leray–Hopf 弱解**，若 $u\in L^\infty(0,T;L^2_\sigma)\cap L^2(0,T;H^1)$，方程在分布意义下成立，$u(t)\to u_0$（在 $L^2$ 中，$t\to0^+$），并且对几乎所有 $t$ 成立**能量不等式**
> $$\frac12\|u(t)\|_{L^2}^2+\nu\int_0^t\|\nabla u(s)\|_{L^2}^2\dd s\le\frac12\|u_0\|_{L^2}^2.$$

> **定理（Leray 1934；Hopf 1951）** 设 $n=2$ 或 $3$。对任意 $u_0\in L^2_\sigma(\R^n)$，存在整体的 Leray–Hopf 弱解。

**证明的骨架。** （1）构造逼近解 $u^\varepsilon$（Galerkin 截断，或把对流项磨光成 $(u*\eta_\varepsilon)\cdot\nabla u$），它们整体光滑并满足一致的能量估计。（2）由方程，$\partial_tu^\varepsilon$ 在 $L^{4/3}(0,T;H^{-1})$（三维）中一致有界。（3）Aubin–Lions 引理给出 $u^\varepsilon\to u$ 在 $L^2_{\mathrm{loc}}$ 中强收敛，这足以在非线性项 $u^\varepsilon\otimes u^\varepsilon$ 中取极限。（4）弱极限只保留下半连续性，所以得到的是能量**不等式**。

第（3）步是非线性分析中“紧性补救弱收敛”的典型例子；第（4）步留下的不等号暗示了可能存在的反常耗散。

**二维：完整的理论。**

> **定理（Leray；Ladyzhenskaya；Lions–Prodi）** $n=2$ 时，Leray–Hopf 弱解唯一，满足能量等式，属于 $C([0,\infty);L^2)$，并且在 $t>0$ 时光滑。

关键工具是二维的 Ladyzhenskaya 不等式 $\|f\|_{L^4}^2\le C\|f\|_{L^2}\|\nabla f\|_{L^2}$，它使 $u\in L^\infty_tL^2_x\cap L^2_t\dot H^1_x$ 蕴含 $u\in L^4_{t,x}$——一个临界范数。

**三维：已知与未知。** 三维的相应不等式是 $\|f\|_{L^4}\le C\|f\|_{L^2}^{1/4}\|\nabla f\|_{L^2}^{3/4}$，能量类只给出 $u\in L^{8/3}_tL^4_x$，达不到临界。目前知道的是：

- **局部强解与小初值整体解**：$u_0\in\dot H^{1/2}$（Fujita–Kato）或 $L^3$（Kato）时存在唯一的局部光滑解，范数小时整体存在；小初值的整体存在性可以一直推广到 $\mathrm{BMO}^{-1}$（Koch–Tataru）。这些都是临界空间。
- **弱强唯一性**：只要强解存在，一切 Leray–Hopf 弱解都与它相同。
- **条件正则性（Prodi–Serrin–Ladyzhenskaya）**：若 Leray–Hopf 弱解满足 $u\in L^q(0,T;L^r)$，$\frac2q+\frac3r\le1$，$3<r\le\infty$，则 $u$ 在 $(0,T]$ 上光滑。端点 $L^\infty_tL^3_x$ 由 Escauriaza–Seregin–Šverák 证明。
- **部分正则性（Caffarelli–Kohn–Nirenberg）**：适当弱解的时空奇点集的一维抛物 Hausdorff 测度为零。奇点即使存在也极为稀少。
- **弱解的非唯一性**：Buckmaster–Vicol（2019）用凸积分证明，无外力方程的有限能量弱解（属于 $C_tL^2_x$，但不属于 Leray–Hopf 类）不唯一。对 Leray–Hopf 解，Albritton–Brué–Colombo（2022）构造了一个特殊的（在初始时刻奇异的）外力，使零初值对应两个不同的解。无外力时 Leray–Hopf 解的不唯一性有 Hou–Wang–Yang 2025 年公布的计算机辅助证明（预印本，2026 年 12 月有了 Lean 形式化），尚未经过同行评议。
- **整体正则性**：无外力、光滑初值的解是否永远光滑，没有经同行评议确认的答案。

## 涡量

令 $\omega=\operatorname{curl}u$。对方程取旋度（压力项消失）：

$$n=3:\quad\omega_t+(u\cdot\nabla)\omega=(\omega\cdot\nabla)u+\nu\Delta\omega;\qquad n=2:\quad\omega_t+(u\cdot\nabla)\omega=\nu\Delta\omega,$$

其中二维时 $\omega=\partial_1u_2-\partial_2u_1$ 是标量。三维方程右端的 $(\omega\cdot\nabla)u$ 称为**涡量拉伸项**；二维时 $\omega$ 垂直于流动平面，这一项恒为零。

**二维。** 涡量满足输运–扩散方程，于是

$$\|\omega(t)\|_{L^p}\le\|\omega_0\|_{L^p},\qquad1\le p\le\infty.$$

速度由涡量恢复（Biot–Savart 定律）：$u=K*\omega$，$K(x)=\frac{1}{2\pi}\frac{x^\perp}{|x|^2}$，$x^\perp=(-x_2,x_1)$。$\nabla u$ 是 $\omega$ 的奇异积分，$\|\nabla u\|_{L^p}\le C_p\|\omega\|_{L^p}$（$1<p<\infty$），且 $\|\nabla u\|_{L^2}=\|\omega\|_{L^2}$。这些估计对 $\nu$ 一致，所以对 Euler 方程同样有效：

> **定理（Wolibner；Yudovich）** 二维 Euler 方程对光滑初值有整体光滑解；对 $\omega_0\in L^1\cap L^\infty$ 存在唯一的整体弱解。

Yudovich 定理的微妙之处在于 $\omega\in L^\infty$ 不蕴含 $\nabla u\in L^\infty$（奇异积分在 $L^\infty$ 上无界），速度场只是对数 Lipschitz 的：$|u(x)-u(y)|\le C|x-y|\big(1+\big|\ln|x-y|\big|\big)$，但这恰好够用（Osgood 条件）。

**三维。** 对涡量方程作 $L^2$ 估计（拟能 $\|\omega\|_2^2$）：

$$\frac12\frac{\dd}{\dd t}\|\omega\|_2^2+\nu\|\nabla\omega\|_2^2=\int(\omega\cdot\nabla u)\cdot\omega\dd x\le C\|\omega\|_{L^3}^3\le C\|\omega\|_2^{3/2}\|\nabla\omega\|_2^{3/2}\le\nu\|\nabla\omega\|_2^2+\frac{C}{\nu^3}\|\omega\|_2^6.$$

$y=\|\omega\|_2^2$ 满足 $y'\le C\nu^{-3}y^3$，这个常微分不等式只在有限时间内给出控制：局部存在，整体未知。

对三维 Euler 方程：$u_0\in H^s$（$s>\frac52$）时有局部解（Kato；与拟线性对称双曲组的门槛 $s>\frac n2+1$ 相同）。

> **定理（Beale–Kato–Majda）** 三维 Euler 方程的光滑解在 $T^*<\infty$ 时刻失去光滑性，当且仅当 $\int_0^{T^*}\|\omega(t)\|_{L^\infty}\dd t=\infty$。

三维 Euler 方程的光滑解是否会有限时间爆破，长期是公开问题。两个里程碑各自放宽了一个条件：Elgindi（2021）在全空间、无外力的情形对 $C^{1,\alpha}$（$\alpha$ 很小）的轴对称无旋转分量的速度场证明了有限时间爆破，但初值不是光滑的；Chen–Hou（2022 年公布）对光滑的轴对称初值给出了计算机辅助证明，但区域带有边界，奇点就在边界上形成。全空间或周期边界条件下的光滑初值，2026 年下半年才出现肯定爆破的证明，见下一小节。

## 2026 年下半年的爆破声明

2026 年 9 月以后公布了几项有限时间爆破的证明，多数借助 AI 得到。截至 2026 年 12 月它们都没有经过同行评议，不能与上文的定理同等看待；范围也各不相同：

| 方程 | 公布者与时间 | 声明的内容 | 核对情况 |
| --- | --- | --- | --- |
| Navier–Stokes，带光滑外力 | OpenAI，9 月 | 从静止出发、能量保持有限的解在有限时间爆破；全空间与环面都有，对应 Clay 官方描述中允许外力的破裂命题 (C)(D) | Lean 形式化已公开，第三方已重新编译；形式化与自然语言证明是否一致有人质疑；11 月 Lei–Ren 公布了简化证明（预印本） |
| Navier–Stokes，无外力 | Alpöge–Buckmaster，11 月 | 从光滑、有限能量的初值出发有限时间爆破；若成立，整体正则性命题 (A)(B) 不成立 | 计算机辅助证明，关键的数值证书尚未公开，等待独立核查 |
| Euler，无外力 | OpenAI，9 月（全空间、光滑紧支初值）；Alpöge–Buckmaster–Coiculescu，11 月（周期光滑初值）；Shao–Wei–Zhang，12 月（全空间、带旋转分量的轴对称光滑初值）；Bang–Cheskidov–Hou，12 月（两个同轴圆柱面之间，奇点在区域内部） | 光滑解在有限时间爆破 | 前两项附有 Lean 形式化，后两项是预印本 |

读这类结果要先问三件事：是哪个方程（Euler 方程的爆破不蕴含 Navier–Stokes 方程的爆破），有没有外力，初值与区域是什么。带外力的爆破即使成立，也不回答“没有外力时会不会爆破”。形式化验证保证的是推导无误，形式化的陈述是否就是原来的问题，仍要由人来核对；Clay 数学研究所的认定还要求正式发表并经过至少两年的检验。

# 例题

## 例 1：能量恒等式

设 $u$ 是 $\R^n$ 上 Navier–Stokes 方程的光滑解，在无穷远处足够快地衰减。证明 $\frac{\dd}{\dd t}\frac12\|u\|_2^2=-\nu\|\nabla u\|_2^2$。

### 解

用 $u$ 与方程作内积并积分：

$$\int u_t\cdot u+\int(u\cdot\nabla u)\cdot u+\int\nabla p\cdot u=\nu\int\Delta u\cdot u.$$

**第一项**：$\frac{\dd}{\dd t}\frac12\int|u|^2$。

**对流项**：$(u\cdot\nabla u)\cdot u=\sum_{i,j}u_j(\partial_ju_i)u_i=\sum_ju_j\partial_j\frac{|u|^2}{2}$。分部积分，

$$\int(u\cdot\nabla u)\cdot u=-\int(\operatorname{div}u)\frac{|u|^2}{2}=0.$$

同样的计算给出一般的恒等式 $\int(u\cdot\nabla v)\cdot v=0$（只要 $\operatorname{div}u=0$），以及由此极化得到的反对称性 $\int(u\cdot\nabla v)\cdot w=-\int(u\cdot\nabla w)\cdot v$。

**压力项**：$\int\nabla p\cdot u=-\int p\operatorname{div}u=0$。压力不做功。

**粘性项**：$\nu\int\Delta u\cdot u=-\nu\int|\nabla u|^2$。

合起来即得结论。非线性项只是在不同尺度之间重新分配能量，本身不产生也不消耗能量；耗散全部来自粘性。

## 例 2：Taylor–Green 涡

验证

$$u(x,y,t)=\big(\sin x\cos y,\ -\cos x\sin y\big)e^{-2\nu t},\qquad p(x,y,t)=\frac14\big(\cos2x+\cos2y\big)e^{-4\nu t}$$

是二维 Navier–Stokes 方程在环面 $\mathbb T^2=[0,2\pi]^2$ 上的解，并求其涡量与能量。

### 解

记 $F=e^{-2\nu t}$，$u=(u_1,u_2)$。

**无散**：$\partial_xu_1+\partial_yu_2=F(\cos x\cos y-\cos x\cos y)=0$。

**线性部分**：$\Delta u=-2u$，$u_t=-2\nu u$，所以 $u_t-\nu\Delta u=0$。

**对流项**：

$$u\cdot\nabla u_1=F^2\big[\sin x\cos y\cdot\cos x\cos y+(-\cos x\sin y)(-\sin x\sin y)\big]=F^2\sin x\cos x=\frac{F^2}{2}\sin2x,$$

$$u\cdot\nabla u_2=F^2\big[\sin x\cos y\cdot\sin x\sin y+(-\cos x\sin y)(-\cos x\cos y)\big]=F^2\sin y\cos y=\frac{F^2}{2}\sin2y.$$

**压力**：$-\nabla p=\frac{F^2}{4}(2\sin2x,2\sin2y)=\frac{F^2}{2}(\sin2x,\sin2y)$，恰好等于对流项。所以 $u_t+u\cdot\nabla u+\nabla p-\nu\Delta u=0$。

**涡量**：$\omega=\partial_xu_2-\partial_yu_1=2F\sin x\sin y$。此时 $u\cdot\nabla\omega=2F^2(\sin x\cos y\cos x\sin y-\cos x\sin y\sin x\cos y)=0$：流线就是涡量的等值线，对流不改变涡量分布，涡量方程退化为热方程 $\omega_t=\nu\Delta\omega$。

**能量**：$\frac12\int_{\mathbb T^2}|u|^2=\frac{F^2}{2}\int(\sin^2x\cos^2y+\cos^2x\sin^2y)=\frac{F^2}{2}(\pi^2+\pi^2)=\pi^2e^{-4\nu t}$。

核对能量恒等式：$\|\nabla u\|_2^2=2\|u\|_2^2=4\pi^2F^2$，$-\nu\|\nabla u\|_2^2=-4\nu\pi^2F^2=\frac{\dd}{\dd t}\big(\pi^2F^2\big)$。

$\nu=0$ 时这是 Euler 方程的一个定常解。这类“非线性项恰为梯度”的显式解很特殊；它们的稳定性才是真正的问题。

## 例 3：尺度分析与临界空间

对 Navier–Stokes 方程的尺度变换 $u_\lambda(x,t)=\lambda u(\lambda x,\lambda^2t)$，计算 $L^p_x$、$\dot H^s_x$、$L^q_tL^r_x$ 范数的变化，并解释 Fujita–Kato 定理与 Serrin 条件中的指标。

### 解

**计算。** 换元 $y=\lambda x$、$s=\lambda^2t$：

$$\|u_\lambda(0)\|_{L^p}=\lambda^{1-\frac np}\|u(0)\|_{L^p},\qquad\|u_\lambda(0)\|_{\dot H^s}=\lambda^{1+s-\frac n2}\|u(0)\|_{\dot H^s},\qquad\|u_\lambda\|_{L^q_tL^r_x}=\lambda^{1-\frac nr-\frac2q}\|u\|_{L^q_tL^r_x}.$$

**临界指标。** 令指数为零：$p=n$；$s=\frac n2-1$；$\frac2q+\frac nr=1$。$n=3$ 时分别是 $L^3$、$\dot H^{1/2}$、$\frac2q+\frac3r=1$。

**解释。** 尺度变换把一个解变成另一个解，把存在时间 $T$ 变成 $T/\lambda^2$。若一个整体存在性定理的假设是“某个齐次范数小”（伸缩时它只乘以 $\lambda$ 的一个幂），而这个范数不是尺度不变的，就可以通过伸缩把任何初值变小，从而得到无条件的整体存在性。所以只用一个齐次范数的小性来陈述的整体存在性定理，除非顺带解决大初值问题，否则只能写在临界空间里（或写在嵌入临界空间的更小的空间里，如 $H^1$），这正是 $\dot H^{1/2}$ 与 $L^3$ 出现的原因。同理，一个正则性判据若用次临界或临界范数表述是合理的；Serrin 条件 $\frac2q+\frac3r\le1$ 恰是临界与次临界的范围。

**能量在哪里。** 能量类 $L^\infty_tL^2_x\cap L^2_t\dot H^1_x$ 经插值与 Sobolev 嵌入含于 $L^q_tL^r_x$，$\frac2q+\frac3r=\frac32$（三维）。$\frac32>1$：能量是超临界的，与 Serrin 条件之间差着“半个导数”。二维时相应的数是 $\frac2q+\frac2r=1$，恰好临界。

# 易错点

- 把压力当成独立的未知量或给它配初值、发展方程。不可压缩流中 $p$ 由 $-\Delta p=\partial_i\partial_j(u_iu_j)$ 瞬时确定。
- 认为三维弱解的存在性未知。整体弱解的存在性是 Leray 1934 年的定理；它没有回答的是这些弱解是否唯一、是否光滑。
- 把 Leray–Hopf 弱解的能量不等式写成等式。三维时等式是否成立未知。
- 以为二维的结论来自“二维的 Sobolev 嵌入更好”这样的泛泛理由。本质是能量在二维恰为临界量，以及涡量方程没有拉伸项。
- 在三维使用 $\|\omega(t)\|_{L^p}\le\|\omega_0\|_{L^p}$。它只在二维成立。
- 由 $\omega\in L^\infty$ 推出 $\nabla u\in L^\infty$。Biot–Savart 核的导数是奇异积分核，在 $L^\infty$ 上无界，只能得到 $\nabla u\in\mathrm{BMO}$。

# 题库

## [fill] 难度2
三维 Navier–Stokes 方程在尺度变换 $u_\lambda(x,t)=\lambda u(\lambda x,\lambda^2t)$ 下，初值的 $L^p(\R^3)$ 范数不变当且仅当 $p=$ ____

= 3

### 解析
$\|\lambda u_0(\lambda\cdot)\|_{L^p(\R^3)}=\lambda^{1-\frac3p}\|u_0\|_{L^p}$，指数为零即 $p=3$。$L^3(\R^3)$ 是临界空间，Kato 的小初值整体存在性定理就建立在其中。

## [choice] 难度2
二维不可压缩 Navier–Stokes 方程的涡量 $\omega=\partial_1u_2-\partial_2u_1$ 满足的方程是

- (x) $\omega_t+u\cdot\nabla\omega=\nu\Delta\omega$
- ( ) $\omega_t+u\cdot\nabla\omega=(\omega\cdot\nabla)u+\nu\Delta\omega$
- ( ) $\omega_t+u\cdot\nabla\omega+\Delta p=\nu\Delta\omega$
- ( ) $\omega_t=\nu\Delta\omega$

### 解析
对方程取旋度，$\nabla p$ 的旋度为零，压力消失；$\operatorname{curl}(u\cdot\nabla u)=u\cdot\nabla\omega+(\operatorname{div}u)\omega=u\cdot\nabla\omega$（二维、无散）。拉伸项 $(\omega\cdot\nabla)u$ 只在三维出现：二维时把 $\omega$ 看成沿 $x_3$ 方向的向量，而 $u$ 不依赖于 $x_3$。$\omega_t=\nu\Delta\omega$ 丢掉了输运项，一般不成立。

## [multi] 难度3
下列关于不可压缩 Navier–Stokes 方程（$\nu>0$，全空间）的陈述中，属于已经证明的定理的有

- (x) 二维时，对任意 $u_0\in L^2_\sigma$ 存在唯一的整体 Leray–Hopf 弱解，且在 $t>0$ 时光滑
- (x) 三维时，对任意 $u_0\in L^2_\sigma$ 存在整体的 Leray–Hopf 弱解
- (x) 三维时，若 $\|u_0\|_{\dot H^{1/2}}$ 足够小，则存在整体光滑解
- ( ) 三维时，Leray–Hopf 弱解由初值唯一确定

### 解析
二维的唯一性与光滑性是 Leray、Ladyzhenskaya、Lions–Prodi 的理论。三维整体弱解的存在性是 Leray 与 Hopf 的定理。$\dot H^{1/2}$ 小初值的整体光滑解是 Fujita–Kato 定理（$\dot H^{1/2}$ 是三维的临界空间）。三维 Leray–Hopf 弱解的唯一性从未被证明；相反，带外力时已有不唯一的例子（Albritton–Brué–Colombo），无外力时也有计算机辅助的不唯一性证明以预印本形式公布。

## [choice] 难度4
设 $u$ 是三维 Navier–Stokes 方程在 $[0,T]$ 上的 Leray–Hopf 弱解。下列哪个附加条件已被证明能保证 $u$ 在 $(0,T]$ 上光滑？

- (x) $u\in L^5(0,T;L^5(\R^3))$
- ( ) $u\in L^2(0,T;L^6(\R^3))$
- ( ) $u\in L^\infty(0,T;L^2(\R^3))$
- ( ) $u\in L^{10/3}(0,T;L^{10/3}(\R^3))$

### 解析
Prodi–Serrin–Ladyzhenskaya 条件是 $\frac2q+\frac3r\le1$（$3<r\le\infty$）。$L^5_tL^5_x$：$\frac25+\frac35=1$，满足。其余三个的 $\frac2q+\frac3r$ 都等于 $\frac32$，而且它们对**每一个** Leray–Hopf 弱解自动成立：$L^\infty_tL^2_x$ 与 $L^2_tL^6_x$（由 $L^2_t\dot H^1_x$ 与 Sobolev 嵌入）来自能量不等式，$L^{10/3}_{t,x}$ 由两者插值得到。若其中任何一个能推出光滑性，那么每个 Leray–Hopf 弱解都光滑，整体正则性就随之得证了。

## [fill] 难度3
对二维环面上的 Taylor–Green 涡 $u=(\sin x\cos y,-\cos x\sin y)e^{-2\nu t}$，动能满足 $E(t)=E(0)e^{-c\nu t}$，其中 $c=$ ____

= 4

### 解析
$E(t)=\frac12\int|u|^2$ 是 $u$ 的二次量，$u\propto e^{-2\nu t}$，所以 $E\propto e^{-4\nu t}$，$c=4$。也可由能量恒等式验证：$-\Delta u=2u$ 给出 $\|\nabla u\|_2^2=2\|u\|_2^2=4E$，$E'=-\nu\|\nabla u\|_2^2=-4\nu E$。

## [tf] 难度3
对三维 Euler 方程的光滑解，涡量满足 $\|\omega(t)\|_{L^\infty}\le\|\omega_0\|_{L^\infty}$。

= 错

### 解析
这是二维的结论。三维涡量方程 $\omega_t+u\cdot\nabla\omega=(\omega\cdot\nabla)u$ 含拉伸项，涡量可以增长。显式的例子（无穷能量的精确解）：$u=\big(-\frac\gamma2x_1-\frac{a(t)}{2}x_2,\ -\frac\gamma2x_2+\frac{a(t)}{2}x_1,\ \gamma x_3\big)$，$\gamma>0$。它无散，涡量 $\omega=(0,0,a(t))$ 与 $x$ 无关，涡量方程化为 $a'=\gamma a$，$a(t)=a(0)e^{\gamma t}$：沿 $x_3$ 方向的拉伸使涡量指数增长。Beale–Kato–Majda 定理说明 $\|\omega\|_{L^\infty}$ 的增长速度正是三维 Euler 方程正则性的关键。

## [open] 难度4
设 $(u,\omega)$ 是二维 Navier–Stokes 方程（$\nu\ge0$）在 $\R^2$ 上的光滑解，在无穷远处足够快地衰减。证明对 $2\le p<\infty$ 有 $\|\omega(t)\|_{L^p}\le\|\omega_0\|_{L^p}$，并由此得到 $p=\infty$ 的情形。指出证明在三维何处失效。

### 解析
二维涡量方程：$\omega_t+u\cdot\nabla\omega=\nu\Delta\omega$。用 $|\omega|^{p-2}\omega$ 乘方程并积分。

**时间项**：$\int\omega_t|\omega|^{p-2}\omega=\frac1p\frac{\dd}{\dd t}\int|\omega|^p$。

**输运项**：$(u\cdot\nabla\omega)|\omega|^{p-2}\omega=u\cdot\nabla\frac{|\omega|^p}{p}$，分部积分并用 $\operatorname{div}u=0$：

$$\int u\cdot\nabla\frac{|\omega|^p}{p}=-\frac1p\int(\operatorname{div}u)|\omega|^p=0.$$

**扩散项**：$\nabla\big(|\omega|^{p-2}\omega\big)=(p-1)|\omega|^{p-2}\nabla\omega$（$p\ge2$ 时这个函数是 $C^1$ 的），于是

$$\nu\int\Delta\omega\,|\omega|^{p-2}\omega=-\nu(p-1)\int|\omega|^{p-2}|\nabla\omega|^2\le0.$$

合起来，$\frac{\dd}{\dd t}\|\omega\|_{L^p}^p\le0$，即 $\|\omega(t)\|_{L^p}\le\|\omega_0\|_{L^p}$；$\nu=0$ 时等号成立。

**$p=\infty$**：对固定的 $t$，$\|\omega(t)\|_{L^\infty}=\lim_{p\to\infty}\|\omega(t)\|_{L^p}\le\lim_{p\to\infty}\|\omega_0\|_{L^p}=\|\omega_0\|_{L^\infty}$（衰减的光滑函数属于所有 $L^p$，$L^p$ 范数当 $p\to\infty$ 时收敛到 $L^\infty$ 范数）。

**三维**：涡量方程多出 $(\omega\cdot\nabla)u$。同样的计算（乘以 $|\omega|^{p-2}\omega$）留下

$$\frac1p\frac{\dd}{\dd t}\|\omega\|_{L^p}^p\le\int\big((\omega\cdot\nabla)u\cdot\omega\big)|\omega|^{p-2}\dd x,$$

右边没有确定的符号，大小约为 $\int|\nabla u||\omega|^p$。由于 $\nabla u$ 与 $\omega$ 同阶，这是 $|\omega|^{p+1}$ 量级的项，无法被左边控制，只能得到局部时间内的估计。

## [open] 难度5
设 $u,v$ 是二维 Navier–Stokes 方程（$\nu>0$）在 $\R^2\times[0,T]$ 上的两个解，初值相同，都属于 $L^\infty(0,T;L^2)\cap L^2(0,T;H^1)$，并假设它们足够正则以使下面的能量计算合法。利用 Ladyzhenskaya 不等式 $\|f\|_{L^4(\R^2)}^2\le C\|f\|_{L^2}\|\nabla f\|_{L^2}$ 证明 $u\equiv v$。说明同样的论证在三维为什么不能闭合。

### 解析
**差的方程。** 令 $w=u-v$，$\pi$ 为压力之差。两个方程相减，利用 $u\cdot\nabla u-v\cdot\nabla v=u\cdot\nabla w+w\cdot\nabla v$：

$$w_t+u\cdot\nabla w+w\cdot\nabla v+\nabla\pi=\nu\Delta w,\qquad\operatorname{div}w=0,\qquad w(0)=0.$$

**能量估计。** 与 $w$ 作内积。$\int(u\cdot\nabla w)\cdot w=0$（$\operatorname{div}u=0$），$\int\nabla\pi\cdot w=0$（$\operatorname{div}w=0$），所以

$$\frac12\frac{\dd}{\dd t}\|w\|_2^2+\nu\|\nabla w\|_2^2=-\int(w\cdot\nabla v)\cdot w\dd x\le\|w\|_{L^4}^2\|\nabla v\|_{L^2}.$$

**Ladyzhenskaya 与 Young 不等式。**

$$\|w\|_{L^4}^2\|\nabla v\|_2\le C\|w\|_2\|\nabla w\|_2\|\nabla v\|_2\le\nu\|\nabla w\|_2^2+\frac{C^2}{4\nu}\|\nabla v\|_2^2\|w\|_2^2.$$

粘性项被左边吸收：

$$\frac{\dd}{\dd t}\|w\|_2^2\le\frac{C^2}{2\nu}\|\nabla v(t)\|_2^2\,\|w\|_2^2.$$

**Gronwall。** 记 $a(t)=\frac{C^2}{2\nu}\|\nabla v(t)\|_2^2$。由 $v\in L^2(0,T;H^1)$，$\int_0^Ta(t)\dd t<\infty$。于是

$$\|w(t)\|_2^2\le\|w(0)\|_2^2\exp\Big(\int_0^ta(s)\dd s\Big)=0,$$

即 $u\equiv v$。同一估计还给出解对初值的 $L^2$ 连续依赖。（对一般的二维 Leray–Hopf 弱解，$u\in L^4_{t,x}$ 保证 $u\otimes u\in L^2_{t,x}$，从而 $\partial_tu\in L^2(0,T;H^{-1})$，以 $w$ 为试验函数是合法的，上面的形式计算可以严格化。）

**三维为什么失败。** 三维的 Ladyzhenskaya 不等式是 $\|f\|_{L^4}^2\le C\|f\|_2^{1/2}\|\nabla f\|_2^{3/2}$，于是

$$\|w\|_{L^4}^2\|\nabla v\|_2\le C\|w\|_2^{1/2}\|\nabla w\|_2^{3/2}\|\nabla v\|_2\le\nu\|\nabla w\|_2^2+\frac{C'}{\nu^3}\|\nabla v\|_2^4\|w\|_2^2$$

（Young 不等式，指数 $\frac43$ 与 $4$）。Gronwall 论证现在需要 $\int_0^T\|\nabla v\|_2^4\dd t<\infty$，即 $\nabla v\in L^4_tL^2_x$；能量不等式只给出 $\nabla v\in L^2_tL^2_x$。若其中一个解额外满足这样的（Serrin 型）条件，论证即可完成，这就是弱强唯一性；对两个一般的 Leray–Hopf 弱解，缺口正是能量的超临界性。
