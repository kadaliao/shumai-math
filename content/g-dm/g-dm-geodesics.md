---
id: g-dm-geodesics
summary: 测地线与指数映射：Gauss 引理、Hopf–Rinow 完备性定理，以及描述测地线聚散的 Jacobi 场。
---

# 直觉

弯曲空间里没有直线，但有两种“直线的替身”：**最短的路**和**不拐弯的路**。飞机从北京飞纽约走的是大圆弧而不是地图上的直线，那是最短的路；而“不拐弯”指的是速度向量沿着路径平行移动，加速度（协变意义下）为零。黎曼几何的第一个基本事实是：这两种替身局部上是一回事，都叫测地线；但整体上不同——从北京出发沿大圆往“反方向”绕地球大半圈到纽约，也是不拐弯的路，却不是最短的。

从一点 $p$ 出发，朝方向 $v$ 不拐弯地走 $|v|$ 那么远，到达的点记作 $\exp_p(v)$。这个**指数映射**把平直的切空间“卷”到流形上，给出最自然的局部坐标。两个整体问题随之而来。其一：能一直走下去吗？在挖掉一个点的平面上，朝着洞走的测地线会在有限时间内“掉出去”；Hopf–Rinow 定理说，只要作为度量空间没有“缺口”（完备），测地线就能无限延伸，而且任意两点之间都有最短测地线。其二：相邻的测地线是散开还是聚拢？球面上从北极出发的所有经线在南极重新相遇；双曲面上它们指数式地分离。描述这种行为的无穷小工具是 **Jacobi 场**，它把曲率和测地线的整体行为联系起来。

# 讲解

## 测地线

设 $(M,g)$ 是黎曼流形，$\nabla$ 为 Levi-Civita 联络。曲线 $\gamma$ 称为**测地线**，如果它的速度沿自身平行：

$$D_t\dot\gamma=0,\qquad\text{坐标下}\quad\ddot x^k+\Gamma^k_{ij}(x)\,\dot x^i\dot x^j=0.$$

这是二阶常微分方程组，由存在唯一性定理：对任意 $p\in M$，$v\in T_pM$，存在唯一的极大测地线 $\gamma_v$ 满足 $\gamma_v(0)=p$，$\dot\gamma_v(0)=v$。基本性质：

- **常速**：$\frac{\dd}{\dd t}|\dot\gamma|^2=2\langle D_t\dot\gamma,\dot\gamma\rangle=0$。所以测地线的参数必与弧长成正比；一条曲线换成非仿射的参数后不再满足测地线方程。
- **齐性**：$\gamma_{cv}(t)=\gamma_v(ct)$。
- **等距不变**：等距把测地线映为测地线。由此得一个实用技巧：若某条曲线是一个等距的不动点集（的一个分支），它必是测地线。球面的大圆（关于过球心平面的反射）、双曲上半平面的竖直线（关于 $x\mapsto-x$）都可这样看出。

模型空间的测地线：$\R^n$ 中的直线；$S^n$ 上的大圆；双曲上半平面中的竖直线和圆心在边界 $\{y=0\}$ 上的半圆。

## 指数映射与法坐标

令 $\mathcal E_p=\{v\in T_pM:\gamma_v\text{ 在 }[0,1]\text{ 上有定义}\}$，它是含 $0$ 的星形开集。**指数映射**

$$\exp_p:\mathcal E_p\to M,\qquad\exp_p(v)=\gamma_v(1).$$

由齐性，$\exp_p(tv)=\gamma_v(t)$：过原点的射线被映成从 $p$ 出发的测地线。

**命题** $\dd(\exp_p)_0=\mathrm{id}_{T_pM}$（把 $T_0(T_pM)$ 与 $T_pM$ 等同）。因此 $\exp_p$ 把 $0$ 的某个邻域微分同胚地映到 $p$ 的邻域 $U$ 上，称为**法邻域**。

取 $T_pM$ 的标准正交基，把 $T_pM$ 等同于 $\R^n$，$(\exp_p)^{-1}$ 就给出 $U$ 上的**法坐标** $(x^1,\dots,x^n)$。在法坐标下：

- 过 $p$ 的测地线是直线 $t\mapsto tv$；
- $g_{ij}(0)=\delta_{ij}$，$\partial_kg_{ij}(0)=0$，$\Gamma^k_{ij}(0)=0$；
- 二阶项由曲率给出：$g_{ij}(x)=\delta_{ij}-\frac13R_{iklj}\,x^kx^l+O(|x|^3)$。

所以度量在一点处总能“一阶地”化为欧氏度量，真正的障碍出现在二阶——那就是曲率。使 $\exp_p$ 在以 $0$ 为心、半径 $\varepsilon$ 的开球上是到其像的微分同胚的 $\varepsilon$ 的上确界（可以是 $+\infty$），称为 $p$ 处的**单射半径**。

## Gauss 引理与局部最短性

**定理（Gauss 引理）** 设 $v\in\mathcal E_p$，$w\in T_pM$，则

$$\big\langle\dd(\exp_p)_v(v),\ \dd(\exp_p)_v(w)\big\rangle=\langle v,w\rangle.$$

即 $\exp_p$ 虽然不是等距，但保持“与径向的内积”。特别地，径向测地线与测地球面 $\exp_p(\{|v|=r\})$ 正交。

**证明梗概** 考虑 $f(s,t)=\exp_p(t(v+sw))$。对固定的 $s$ 它是测地线，$|\partial_tf|=|v+sw|$。由无挠性 $D_t\partial_sf=D_s\partial_tf$，故

$$\partial_t\langle\partial_sf,\partial_tf\rangle=\langle D_s\partial_tf,\partial_tf\rangle+\langle\partial_sf,D_t\partial_tf\rangle=\tfrac12\partial_s|v+sw|^2+0.$$

在 $s=0$ 处右边等于 $\langle v,w\rangle$；又 $t=0$ 时 $\partial_sf=0$。积分得 $\langle\partial_sf,\partial_tf\rangle(0,t)=t\langle v,w\rangle$，取 $t=1$ 即所求。

在法邻域内引入测地极坐标，Gauss 引理等价于度量具有形式 $g=\dd r^2+g_r$，其中 $r=|x|$，$g_r$ 是测地球面上的度量，没有 $\dd r$ 与球面方向的交叉项。于是任何从 $p$ 到测地球面 $\{r=r_0\}$ 的曲线长度至少是 $\int|\dd r(\dot\sigma)|\,\dd t\ge r_0$，等号仅对径向测地线成立：

**推论** 在单射半径以内，径向测地线是连接 $p$ 与 $\exp_p(v)$ 的唯一最短曲线，$d(p,\exp_p(v))=|v|$。因此**测地线局部最短**；反之，最短曲线按弧长参数化后必是测地线。

## 完备性与 Hopf–Rinow 定理

称 $M$ **测地完备**，如果每条测地线都能延拓到整个 $\R$，即对所有 $p$，$\exp_p$ 定义在整个 $T_pM$ 上。

**定理（Hopf–Rinow）** 设 $M$ 是连通黎曼流形，$d$ 是黎曼距离。下列条件等价：

1. $(M,d)$ 是完备度量空间；
2. $M$ 测地完备；
3. 存在一点 $p$，使 $\exp_p$ 定义在整个 $T_pM$ 上；
4. $M$ 的有界闭子集都是紧的。

并且这些条件之一成立时，**任意两点都可以用一条最短测地线连接**（长度等于 $d(p,q)$）。

**证明梗概** 核心是 $(3)\Rightarrow$“$p$ 可与任意 $q$ 用最短测地线相连”。取 $p$ 的小测地球面 $S_\delta$，在其上取离 $q$ 最近的点 $x_0=\exp_p(\delta v)$，令 $\gamma(t)=\exp_p(tv)$。断言对 $t\in[\delta,d(p,q)]$ 有 $d(\gamma(t),q)=d(p,q)-t$：使之成立的 $t$ 的集合是闭的，又在每个这样的 $t_0<d(p,q)$ 处，对 $\gamma(t_0)$ 重复“小球面上取最近点”的论证并用三角不等式，可知它还能向右延伸。取 $t=d(p,q)$ 即得 $\gamma$ 到达 $q$。由此有界集含于某个紧集 $\exp_p(\bar B_R(0))$ 中，得 $(4)$；$(4)\Rightarrow(1)$ 因 Cauchy 列有界；$(1)\Rightarrow(2)$：若测地线只定义到 $b<\infty$，则 $\gamma(t_i)$（$t_i\to b$）是 Cauchy 列，在其极限点的一致法邻域内可把 $\gamma$ 延过 $b$。

推论与注记：

- 紧黎曼流形都完备；$\R^n$、$\mathbb{H}^n$ 完备。
- $\R^2\setminus\{0\}$（欧氏度量）不完备，$(-1,0)$ 与 $(1,0)$ 之间距离为 $2$ 但没有最短曲线。
- “任意两点可用最短测地线连接”并不反推完备：欧氏开圆盘是凸的，但不完备。
- 最短测地线不必唯一（球面的对径点）。

## Jacobi 场与共轭点

设 $\gamma$ 是测地线，$\Gamma(s,t)$ 是一族测地线（对每个 $s$，$t\mapsto\Gamma(s,t)$ 是测地线，$\Gamma(0,t)=\gamma(t)$）。变分场 $J(t)=\partial_s\Gamma(0,t)$ 描述相邻测地线相对 $\gamma$ 的无穷小偏离。记 $R$ 为 Riemann 曲率张量（约定 $R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z$，$Rm(X,Y,Z,W)=\langle R(X,Y)Z,W\rangle$，详见“曲率张量”一节），则 $J$ 满足 **Jacobi 方程**

$$D_t^2J+R(J,\dot\gamma)\dot\gamma=0.$$

推导：$D_t^2\partial_s\Gamma=D_tD_s\partial_t\Gamma=D_sD_t\partial_t\Gamma+R(\partial_t\Gamma,\partial_s\Gamma)\partial_t\Gamma$，第一项因测地线方程为零，再用 $R(X,Y)=-R(Y,X)$。沿 $\gamma$ 满足该方程的向量场称为 **Jacobi 场**。

- 这是二阶线性常微分方程组：Jacobi 场由 $J(0)$、$D_tJ(0)$ 唯一决定，全体构成 $2n$ 维空间；当 $\gamma$ 定义在紧区间上或 $M$ 完备时，每个 Jacobi 场都是某个测地线变分的变分场。
- $\dot\gamma$ 与 $t\dot\gamma$ 是（平凡的）切向 Jacobi 场；与 $\dot\gamma$ 处处垂直的称为法 Jacobi 场。
- 满足 $J(0)=0$、$D_tJ(0)=w$ 的 Jacobi 场是 $J(t)=\dd(\exp_p)_{tv}(tw)$：**Jacobi 场就是指数映射的微分**。
- **常曲率 $\kappa$** 时，沿单位速测地线，$J(0)=0$ 的法 Jacobi 场为 $J(t)=s_\kappa(t)E(t)$，其中 $E$ 是沿 $\gamma$ 平行的法向量场，

$$s_\kappa(t)=\begin{cases}\dfrac{\sin(\sqrt\kappa\,t)}{\sqrt\kappa},&\kappa>0,\\t,&\kappa=0,\\\dfrac{\sinh(\sqrt{-\kappa}\,t)}{\sqrt{-\kappa}},&\kappa<0.\end{cases}$$

因为此时对法向量 $J$ 有 $R(J,\dot\gamma)\dot\gamma=\kappa J$，方程化为 $f''+\kappa f=0$。

**共轭点** 若存在沿 $\gamma$ 的非零 Jacobi 场在 $t=a$ 和 $t=b$ 处都为零，称 $\gamma(b)$ 沿 $\gamma$ 与 $\gamma(a)$ **共轭**。等价地（取 $a=0$），$\exp_p$ 在 $b\dot\gamma(0)$ 处的微分退化。

**定理（Jacobi）** 测地线越过第一个共轭点之后不再是最短的（甚至不是邻近曲线中的极小）。

单位球面上，$s_1(t)=\sin t$ 在 $t=\pi$ 首次为零：对径点是第一个共轭点，超过半个大圆的弧不是最短的。$\kappa\le0$ 时 $s_\kappa(t)>0$（$t>0$），没有共轭点。注意没有共轭点不保证整体最短：平坦圆柱面上绕一圈以上的螺旋线是测地线、没有共轭点，却不是最短的。

# 例题

## 例 1：球面的测地线与指数映射

对单位球面 $S^n\subset\R^{n+1}$，求过 $p$、初速度为 $v\in T_pS^n$（$v\perp p$）的测地线，写出 $\exp_p$，并（对 $n\ge2$）找出共轭点。

### 解

**猜并验证。** 设 $v\ne0$，$u=v/|v|$。令

$$\gamma(t)=\cos(|v|t)\,p+\sin(|v|t)\,u.$$

它在球面上（$|\gamma|^2=\cos^2+\sin^2=1$），$\gamma(0)=p$，$\dot\gamma(0)=|v|u=v$。在 $\R^{n+1}$ 中求二阶导数：$\ddot\gamma=-|v|^2\gamma$，它平行于位置向量，即垂直于球面。子流形的 Levi-Civita 联络是求导后取切向投影，故 $D_t\dot\gamma=(\ddot\gamma)^\top=0$。由唯一性，这就是所求测地线——以 $p,u$ 张成的平面截出的大圆。

**指数映射。** 取 $t=1$：

$$\exp_p(v)=\cos|v|\,p+\sin|v|\,\frac{v}{|v|}.$$

它在整个 $T_pS^n$ 上有定义（球面完备）。

**共轭点。** $\exp_p$ 把整个球面 $\{|v|=\pi\}$ 映到一个点 $-p$，在这些 $v$ 处微分沿球面切向全部退化。所以沿每条测地线，$-p$（$t=\pi$）是 $p$ 的第一个共轭点，重数 $n-1$；$t=2\pi$ 时回到 $p$，又是共轭点。在 $|v|<\pi$ 上 $\exp_p$ 是到 $S^n\setminus\{-p\}$ 的微分同胚，单射半径为 $\pi$。

## 例 2：双曲平面中的竖直测地线

在 $\mathbb{H}^2$（$g=\frac{\dd x^2+\dd y^2}{y^2}$）中，验证 $\gamma(t)=(0,e^t)$ 是单位速测地线，求 $(0,1)$ 与 $(0,a)$（$a>0$）的距离，并说明为什么朝 $y\to0$ 方向不会“在有限时间内掉出去”。

### 解

**测地线方程。** 用已求出的 $\Gamma^x_{xy}=-\frac1y$，$\Gamma^y_{xx}=\frac1y$，$\Gamma^y_{yy}=-\frac1y$：

$$\ddot x-\frac2y\dot x\dot y=0,\qquad\ddot y+\frac1y\big(\dot x^2-\dot y^2\big)=0.$$

代入 $x\equiv0$，$y=e^t$：第一式两边为零；第二式 $e^t+e^{-t}(0-e^{2t})=0$。成立。

**单位速。** $|\dot\gamma|^2=\dfrac{\dot x^2+\dot y^2}{y^2}=\dfrac{e^{2t}}{e^{2t}}=1$。

**距离。** $\gamma$ 对一切 $t\in\R$ 有定义。任给从 $(0,1)$ 到 $(0,a)$ 的曲线 $\sigma=(x,y)$，

$$L(\sigma)=\int\frac{\sqrt{\dot x^2+\dot y^2}}{y}\,\dd t\ge\int\frac{|\dot y|}{y}\,\dd t\ge\left|\int\frac{\dot y}{y}\,\dd t\right|=|\ln a|,$$

等号对竖直线段成立。所以 $d\big((0,1),(0,a)\big)=|\ln a|$。

**完备性。** 当 $a\to0^+$ 时 $|\ln a|\to\infty$：边界 $y=0$ 在无穷远处。竖直测地线 $t\mapsto(0,e^{t})$ 向下走（$t\to-\infty$）要花无穷长时间。$\mathbb{H}^2$ 是完备的；同一个上半平面若带欧氏度量则不完备。可见完备性是度量的性质，不是流形的性质。

## 例 3：测地圆的周长

设曲面具有常曲率 $\kappa$。用 Jacobi 场求以 $p$ 为心、半径 $r$（小于单射半径）的测地圆的周长。

### 解

在 $T_pM$ 中用极坐标，测地圆是 $\theta\mapsto c(\theta)=\exp_p(r\,u(\theta))$，$u(\theta)=(\cos\theta,\sin\theta)$。它的速度是

$$c'(\theta)=\dd(\exp_p)_{ru(\theta)}\big(r\,u'(\theta)\big)=J_\theta(r),$$

其中 $J_\theta$ 是沿测地线 $t\mapsto\exp_p(tu(\theta))$ 的 Jacobi 场，$J_\theta(0)=0$，$D_tJ_\theta(0)=u'(\theta)$，这是与径向垂直的单位向量。由常曲率的公式，$|J_\theta(r)|=s_\kappa(r)$。所以

$$\text{周长}=\int_0^{2\pi}|c'(\theta)|\,\dd\theta=2\pi\,s_\kappa(r).$$

即单位球面上为 $2\pi\sin r$（比欧氏的 $2\pi r$ 短），欧氏平面上为 $2\pi r$，双曲平面（$\kappa=-1$）上为 $2\pi\sinh r$（指数增长）。曲率的符号可以通过量小圆的周长来探测。

# 易错点

- 把“测地线”等同于“最短线”。测地线只是局部最短；球面上超过半个大圆的弧是测地线但不是最短的。
- 认为测地线只是一条“轨迹”，与参数无关。测地线方程要求常速参数化；把大圆用非匀速参数描出，就不满足 $D_t\dot\gamma=0$。
- 把完备性当成拓扑性质。上半平面带双曲度量完备，带欧氏度量不完备；完备与否取决于度量。
- 颠倒 Hopf–Rinow 的结论。完备 $\Rightarrow$ 任意两点有最短测地线；反之不对（欧氏开圆盘）。也不要把“存在”读成“唯一”。
- 认为法坐标下度量就是欧氏度量。只有在中心点处 $g_{ij}=\delta_{ij}$ 且一阶导数为零；二阶导数由曲率决定，一般不为零。
- 认为没有共轭点的测地线一定最短。平坦环面、圆柱面上没有共轭点，但长测地线可以被“绕另一边”的路径超过。

# 题库

## [fill] 难度2
在双曲上半平面 $g=\dfrac{\dd x^2+\dd y^2}{y^2}$ 中，点 $(0,1)$ 与点 $(0,e^3)$ 之间的距离是 ____。

= 3

### 解析
竖直线 $t\mapsto(0,e^t)$ 是单位速的最短测地线，从 $t=0$ 走到 $t=3$。也可直接算：$\int_1^{e^3}\frac{\dd y}{y}=\ln e^3=3$。任何别的路径因为多了 $\dd x$ 的分量而更长。

## [tf] 难度2
连通的紧黎曼流形一定是测地完备的。

= 对

### 解析
紧度量空间是完备的（Cauchy 列有收敛子列，从而收敛），由 Hopf–Rinow 定理，度量完备等价于测地完备。所以紧流形上每条测地线都可无限延伸，且任意两点有最短测地线相连。

## [multi] 难度3
设 $M$ 是连通黎曼流形，$d$ 是黎曼距离。下列条件中，与“$(M,d)$ 是完备度量空间”**等价**的有

- (x) 每条测地线都可以延拓到整个 $\R$ 上
- (x) $M$ 的每个有界闭子集都是紧的
- (x) 存在一点 $p$，使 $\exp_p$ 在整个 $T_pM$ 上有定义
- ( ) $M$ 是紧的
- ( ) 任意两点之间都存在最短测地线

### 解析
“每条测地线都可以延拓到整个 $\R$”“有界闭子集都是紧的”“某一点的 $\exp_p$ 在整个 $T_pM$ 上有定义”正是 Hopf–Rinow 定理中的等价条件。紧性蕴含完备，但完备不必紧（$\R^n$）。“任意两点有最短测地线”是完备性的推论而非等价条件：欧氏开圆盘中任意两点由线段（最短测地线）相连，但它不完备。

## [tf] 难度3
如果连通黎曼流形上任意两点都能用一条最短测地线连接，那么它是完备的。

= 错

### 解析
反例：$\R^2$ 中的开单位圆盘（欧氏度量）。它是凸集，任意两点间的线段是最短测地线；但趋向边界的点列是不收敛的 Cauchy 列，径向测地线在有限时间内到达边界而无法延拓。Hopf–Rinow 定理只给出“完备 $\Rightarrow$ 可连接”这一个方向。

## [choice] 难度3
在单位球面 $S^2$ 上，$\gamma$ 是从 $p$ 出发的单位速测地线，$J$ 是沿 $\gamma$ 的法 Jacobi 场，满足 $J(0)=0$，$|D_tJ(0)|=1$。则 $|J(t)|$（$0\le t\le\pi$）等于

- ( ) $t$
- (x) $\sin t$
- ( ) $\sinh t$
- ( ) $\cos t$

### 解析
常曲率 $\kappa=1$ 时 $R(J,\dot\gamma)\dot\gamma=J$，写 $J=f(t)E(t)$（$E$ 为平行单位法向量场），Jacobi 方程化为 $f''+f=0$，$f(0)=0$，$f'(0)=1$，解为 $f=\sin t$。$t$ 是平坦情形，$\sinh t$ 是曲率 $-1$ 的情形；$\cos t$ 不满足初值 $J(0)=0$。$\sin t$ 在 $t=\pi$ 处为零，对应对径点是共轭点。

## [fill] 难度3
在半径为 $2$ 的球面 $S^2(2)$ 上，沿任一条单位速测地线，起点的第一个共轭点出现在弧长 $t=$ ____ $\pi$ 处。

= 2

### 解析
曲率 $\kappa=\frac1{r^2}=\frac14$，法 Jacobi 场为 $s_\kappa(t)E(t)$，$s_\kappa(t)=2\sin\frac t2$。它在 $t>0$ 的第一个零点是 $\frac t2=\pi$，即 $t=2\pi$——半个大圆的长度 $\pi r$，到达对径点。

## [choice] 难度4
关于以 $p$ 为中心的法坐标 $(x^i)$ 中度量分量 $g_{ij}$ 的性质，下列说法正确的是

- (x) $g_{ij}(0)=\delta_{ij}$，$\partial_kg_{ij}(0)=0$，但二阶偏导数一般不为零
- ( ) 在整个法邻域内 $g_{ij}=\delta_{ij}$
- ( ) 在整个法邻域内 $\Gamma^k_{ij}=0$
- ( ) $g_{ij}(0)=\delta_{ij}$，并且 $g_{ij}$ 在原点处的各阶偏导数都为零

### 解析
法坐标下 $g_{ij}(x)=\delta_{ij}-\frac13R_{iklj}x^kx^l+O(|x|^3)$：零阶是欧氏的，一阶项消失（等价于 $\Gamma^k_{ij}(0)=0$），二阶项由曲率给出。若在整个邻域内 $g_{ij}=\delta_{ij}$ 或 $\Gamma\equiv0$，则曲率为零，只对平坦度量成立；若各阶导数都为零，曲率在 $p$ 也必须为零。

## [open] 难度3
设 $J$ 是沿测地线 $\gamma$ 的 Jacobi 场。证明 $\langle J(t),\dot\gamma(t)\rangle$ 是 $t$ 的一次函数 $at+b$。并推出：若 $J$ 在两个不同的时刻为零，则 $J$ 处处与 $\dot\gamma$ 垂直。

### 解析
令 $f(t)=\langle J,\dot\gamma\rangle$。因 $D_t\dot\gamma=0$ 且联络与度量相容，

$$f'=\langle D_tJ,\dot\gamma\rangle,\qquad f''=\langle D_t^2J,\dot\gamma\rangle.$$

由 Jacobi 方程 $D_t^2J=-R(J,\dot\gamma)\dot\gamma$，

$$f''=-\langle R(J,\dot\gamma)\dot\gamma,\dot\gamma\rangle=-Rm(J,\dot\gamma,\dot\gamma,\dot\gamma)=0,$$

最后一步用了曲率张量对后两个变元的反对称性 $Rm(X,Y,Z,W)=-Rm(X,Y,W,Z)$（取 $Z=W=\dot\gamma$）。所以 $f''\equiv0$，$f(t)=at+b$。

若 $J(t_1)=J(t_2)=0$，$t_1\ne t_2$，则一次函数 $f$ 有两个不同的零点，故 $f\equiv0$，即 $J\perp\dot\gamma$ 处处成立。这说明讨论共轭点时只需考虑法 Jacobi 场。

## [open] 难度5
设 $M$ 是完备、连通、**非紧**的黎曼流形，$p\in M$。证明存在从 $p$ 出发的**射线**：单位速测地线 $\gamma:[0,\infty)\to M$，$\gamma(0)=p$，使得对所有 $t\ge0$ 有 $d(p,\gamma(t))=t$。

### 解析
**第一步：$M$ 无界。** 若 $M$ 有界，则 $M$ 自身是有界闭集，由 Hopf–Rinow 定理（完备 $\Rightarrow$ 有界闭集紧）$M$ 紧，矛盾。所以存在点列 $q_i$ 使 $d_i=d(p,q_i)\to\infty$。

**第二步：取最短测地线并抽子列。** 由 Hopf–Rinow 定理，对每个 $i$ 存在单位速最短测地线 $\gamma_i(t)=\exp_p(tv_i)$，$|v_i|=1$，$\gamma_i(d_i)=q_i$。$T_pM$ 的单位球面紧，可取子列（仍记为 $v_i$）使 $v_i\to v$，$|v|=1$。令 $\gamma(t)=\exp_p(tv)$，由完备性它对所有 $t\ge0$ 有定义。

**第三步：$\gamma$ 是射线。** 固定 $T>0$。当 $i$ 充分大时 $d_i>T$。最短测地线的任何一段仍是最短的（否则用更短的一段替换可缩短整条曲线），所以 $d(p,\gamma_i(T))=T$。$\exp_p$ 连续，故 $\gamma_i(T)=\exp_p(Tv_i)\to\exp_p(Tv)=\gamma(T)$；距离函数连续，故

$$d(p,\gamma(T))=\lim_{i\to\infty}d(p,\gamma_i(T))=T.$$

$T>0$ 任意，所以 $d(p,\gamma(t))=t$ 对所有 $t\ge0$ 成立，即 $\gamma$ 的每个初始段都是最短的，$\gamma$ 是射线。

注：紧流形上没有射线（距离有界），所以非紧性不可少；完备性用于保证最短测地线存在和 $\exp_p$ 处处有定义。
