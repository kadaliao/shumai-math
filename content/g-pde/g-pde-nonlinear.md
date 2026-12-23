---
id: g-pde-nonlinear
summary: 求解非线性方程的三条基本途径：不动点定理、变分直接方法，以及紧性与弱收敛论证。
---

# 直觉

线性方程有叠加原理，有 Fourier 分析，有 Lax–Milgram 定理；非线性方程一样都没有，也不存在统一的理论。但有三种思路反复出现，几乎每个非线性存在性定理都是它们的组合。

**不动点。** 把非线性“冻结”：给定 $v$，解一个线性问题得到 $A[v]$，使得原方程的解恰是 $A$ 的不动点。若 $A$ 是压缩映射，迭代收敛（这要求某种“小性”）；若只知道 $A$ 连续且紧，拓扑不动点定理仍给出解，代价是失去唯一性与构造性。

**变分。** 许多方程是某个能量泛函 $I[u]$ 的 Euler–Lagrange 方程。与其解方程，不如直接找 $I$ 的极小点：取极小化序列，证明它有收敛子列，再证明极限确实达到下确界。这就是“直接方法”，它把存在性问题变成两个性质：强制性与下半连续性。

**紧性。** 以上两条路最终都卡在同一处：从有界性只能得到**弱**收敛子列，而弱收敛与非线性运算不交换。$\sin(kx)$ 弱收敛到 $0$，但 $\sin^2(kx)$ 弱收敛到 $\frac12$ 而不是 $0^2$——高频振荡在平均意义下消失，却在平方之后留下痕迹。非线性分析的技术核心就是在具体问题里找到额外的结构（紧嵌入、凸性、单调性、微分约束）来越过这道障碍；而障碍确实无法越过的地方（临界指数）正是方程性质发生突变的地方。

# 讲解

## 不动点方法

> **Banach 压缩映射原理** 设 $(X,d)$ 是完备度量空间，$A:X\to X$ 满足 $d(A[u],A[v])\le\gamma\,d(u,v)$，$\gamma<1$。则 $A$ 有唯一不动点，且迭代 $u_{k+1}=A[u_k]$ 收敛到它。

> **Schauder 不动点定理** 设 $X$ 是 Banach 空间，$K\subset X$ 是非空有界闭凸集，$A:K\to K$ 连续且 $A(K)$ 相对紧。则 $A$ 在 $K$ 中有不动点。

> **Schaefer 定理（Leray–Schauder 原理）** 设 $A:X\to X$ 连续且紧（把有界集映成相对紧集）。若集合
> $$\{u\in X:\ u=\lambda A[u]\ \text{对某个}\ 0\le\lambda\le1\}$$
> 有界，则 $A$ 有不动点。

三者的分工：

| 定理 | 需要 | 给出 | 典型场合 |
| --- | --- | --- | --- |
| Banach | 压缩（小初值、短时间、小 Lipschitz 常数） | 存在、唯一、连续依赖 | 发展方程的局部适定性 |
| Schauder | 连续 + 紧 + 不变凸集 | 存在 | 非线性项有界的椭圆问题 |
| Schaefer | 连续 + 紧 + 先验估计 | 存在 | 拟线性椭圆方程 |

Schaefer 定理把“**先验估计蕴含存在性**”这条原则变成了定理：只要能证明一切可能的解（连同同伦族 $u=\lambda A[u]$ 的解）都满足一个统一的界，解就存在。

**紧性不可省。** Brouwer 不动点定理在无穷维不成立：无穷维 Hilbert 空间的闭单位球到自身存在没有不动点的连续映射。在偏微分方程中，紧性来自正则性加紧嵌入：$A=(-\Delta)^{-1}\circ(\text{非线性})$ 把 $L^2$ 映入 $H^2\cap H_0^1$，后者紧嵌入 $L^2$（甚至 $H_0^1$）。

## 变分法：直接方法

设 $\Omega\subset\R^n$ 是有界光滑区域，$L=L(p,z,x)$ 光滑，考虑

$$I[u]=\int_\Omega L(\nabla u(x),u(x),x)\dd x,\qquad u\in\mathcal A=\{u\in W^{1,q}(\Omega):\ u=g\ \text{于}\ \partial\Omega\ \text{（迹意义）}\},$$

其中 $1<q<\infty$，并设 $\mathcal A$ 非空。直接方法分三步：

1. **强制性** $L(p,z,x)\ge\alpha|p|^q-\beta$（$\alpha>0$）保证 $I$ 有下界，且极小化序列 $\{u_k\}$ 在 $W^{1,q}$ 中有界（用到 Poincaré 不等式）。
2. **弱紧性** $W^{1,q}$ 自反（这里需要 $1<q<\infty$），故有子列 $u_k\rightharpoonup u$；$\mathcal A$ 是闭凸集，因而弱闭，$u\in\mathcal A$。
3. **弱下半连续性** $I[u]\le\liminf_kI[u_k]$。于是 $I[u]\le\inf_{\mathcal A}I$，$u$ 是极小点。

第 3 步是关键，它由凸性保证：

> **定理（Tonelli）** 设 $L$ 有下界，且对每个 $(z,x)$，$p\mapsto L(p,z,x)$ 是凸函数。则 $I$ 在 $W^{1,q}(\Omega)$ 上弱下半连续。

> **推论（极小点的存在性）** 若 $L$ 满足强制性条件且关于 $p$ 凸，则 $I$ 在 $\mathcal A$ 上达到最小值。若 $L$ 不依赖于 $z$ 且关于 $p$ 一致凸，则极小点唯一。

注意只要求关于**梯度变量 $p$** 凸；对 $z$ 的依赖通过 Rellich 紧嵌入（$u_k\to u$ 强收敛）处理，不需要凸性。在标量情形（$u$ 实值），关于 $p$ 的凸性对弱下半连续性也是必要的；例 2 展示了不凸时极小点不存在。对向量值的 $u$，正确的条件是较弱的拟凸性（Morrey）。

在适当的增长条件下，极小点是 Euler–Lagrange 方程

$$-\sum_i\partial_i\big(L_{p_i}(\nabla u,u,x)\big)+L_z(\nabla u,u,x)=0$$

的弱解。

## 弱收敛为什么危险，以及如何补救

设 $u_k\rightharpoonup u$（在 $L^p$ 中）。范数下半连续：$\|u\|_p\le\liminf\|u_k\|_p$。但对非线性的 $F$，一般 $F(u_k)\not\rightharpoonup F(u)$。弱收敛而不强收敛只有三种机制：

- **振荡**：$\sin(kx)\rightharpoonup0$；
- **集中**：$k^{n/p}\phi(kx)\rightharpoonup0$（$1<p<\infty$），质量挤向一点；
- **逃逸**：$\phi(x-ke_1)\rightharpoonup0$，质量跑向无穷远（无界区域上）。

常用的补救手段：

- **紧嵌入。** $H^1$ 中有界 $\Rightarrow$ 有子列在 $L^2$ 中强收敛（Rellich），进而几乎处处收敛，于是低阶非线性项 $f(u_k)\to f(u)$。发展方程中的对应物是 Aubin–Lions 引理（$\Omega$ 有界）：$\{u_k\}$ 在 $L^2(0,T;H^1)$ 中有界且 $\{\partial_tu_k\}$ 在 $L^2(0,T;H^{-1})$ 中有界，则 $\{u_k\}$ 在 $L^2(0,T;L^2)$ 中相对紧。
- **凸性。** 给出下半连续性（上一小节）。
- **单调性（Minty–Browder）。** 对 $-\operatorname{div}\mathbf a(\nabla u)=f$，若 $(\mathbf a(p)-\mathbf a(q))\cdot(p-q)\ge0$，则可以辨认出 $\mathbf a(\nabla u_k)$ 的弱极限就是 $\mathbf a(\nabla u)$，尽管 $\nabla u_k$ 只是弱收敛。
- **补偿紧性。** div–curl 引理：若 $v_k\rightharpoonup v$、$w_k\rightharpoonup w$（在 $L^2$ 中），且 $\operatorname{div}v_k$、$\operatorname{curl}w_k$ 在 $H^{-1}_{\mathrm{loc}}$ 中相对紧，则 $v_k\cdot w_k\to v\cdot w$（分布意义）。微分约束禁止了两个序列在同一方向上振荡。
- **集中紧性（P.-L. Lions）。** 在临界问题中精确刻画紧性如何丧失，再用能量比较排除之。

## 临界点与临界指数

并非所有解都是极小点。对

$$-\Delta u=|u|^{p-1}u\ \text{于}\ \Omega,\qquad u=0\ \text{于}\ \partial\Omega\qquad(p>1,\ n\ge3),$$

相应的泛函 $I[u]=\int_\Omega\big(\frac12|\nabla u|^2-\frac{1}{p+1}|u|^{p+1}\big)\dd x$ 既无上界也无下界，非零解是鞍点型的临界点。

- **次临界 $1<p<\frac{n+2}{n-2}$**：$p+1<2^*=\frac{2n}{n-2}$，嵌入 $H_0^1\subset L^{p+1}$ 紧，$I$ 满足 Palais–Smale 条件，山路定理（Ambrosetti–Rabinowitz）给出一个非零解。
- **临界与超临界 $p\ge\frac{n+2}{n-2}$**：在星形区域上，Pohozaev 恒等式
$$\Big(\frac{n}{p+1}-\frac{n-2}{2}\Big)\int_\Omega|u|^{p+1}\dd x=\frac12\int_{\partial\Omega}\Big|\frac{\partial u}{\partial\nu}\Big|^2(x\cdot\nu)\dd S$$
排除了非零解的存在：$p>\frac{n+2}{n-2}$ 时左边系数为负而右边非负，迫使 $u\equiv0$；$p=\frac{n+2}{n-2}$ 时排除正解。

临界指数 $\frac{n+2}{n-2}$ 恰是 Sobolev 嵌入失去紧性之处：解的存在与否随紧性一起改变。

# 例题

## 例 1：用直接方法解一个半线性方程

设 $\Omega\subset\R^3$ 是有界光滑区域，$f\in L^2(\Omega)$。证明 $-\Delta u+u^3=f$，$u|_{\partial\Omega}=0$ 存在唯一的弱解 $u\in H_0^1(\Omega)$。

### 解

**第一步：能量泛函。** $I[u]=\int_\Omega\big(\frac12|\nabla u|^2+\frac14u^4-fu\big)\dd x$。因为 $n=3$ 时 $H_0^1\subset L^6\subset L^4$，$I$ 在 $H_0^1(\Omega)$ 上处处有限。

**第二步：强制性。** 由 Poincaré 不等式 $\|u\|_2\le C_P\|\nabla u\|_2$ 与 $ab\le\frac14a^2+b^2$，

$$I[u]\ge\frac12\|\nabla u\|_2^2-C_P\|f\|_2\|\nabla u\|_2\ge\frac14\|\nabla u\|_2^2-C_P^2\|f\|_2^2.$$

所以 $m=\inf I>-\infty$，极小化序列 $\{u_k\}$ 在 $H_0^1$ 中有界。

**第三步：取子列。** 存在子列使 $u_k\rightharpoonup u$（在 $H_0^1$ 中）；由 Rellich 定理 $u_k\to u$（在 $L^2$ 中），再取子列使 $u_k\to u$ 几乎处处。

**第四步：下半连续性，逐项处理。**

- $\|\nabla u\|_2^2\le\liminf\|\nabla u_k\|_2^2$（范数的弱下半连续性，即凸性）；
- $\int u^4\le\liminf\int u_k^4$（Fatou 引理，用到几乎处处收敛）；
- $\int fu_k\to\int fu$（$L^2$ 强收敛）。

相加得 $I[u]\le\liminf I[u_k]=m$，$u$ 是极小点。

**第五步：Euler–Lagrange 方程。** 对 $v\in H_0^1$，$t\mapsto I[u+tv]$ 是在 $t=0$ 取最小值的多项式，求导得

$$\int_\Omega\big(\nabla u\cdot\nabla v+u^3v-fv\big)\dd x=0,$$

即 $u$ 是弱解（$u^3\in L^2$，$u^3v$ 可积）。

**第六步：唯一性。** 若 $u_1,u_2$ 都是弱解，取 $v=w=u_1-u_2$ 相减：$\int|\nabla w|^2+\int(u_1^3-u_2^3)(u_1-u_2)=0$。$t\mapsto t^3$ 递增，第二项非负，故 $\nabla w=0$，$w=0$。

这里符号 $+u^3$ 至关重要：它使泛函凸、方程单调。换成 $-u^3$，泛函无下界，就进入山路定理与临界指数的范围。

## 例 2：振荡的两个后果

（1）求 $u_k(x)=\sin(kx)$ 与 $u_k^2$ 在 $L^2(0,2\pi)$ 中的弱极限。
（2）证明 $I[u]=\int_0^1\big[(u'^2-1)^2+u^2\big]\dd x$ 在 $W_0^{1,4}(0,1)$ 上的下确界为 $0$ 但不能达到。

### 解

**（1）** 由 Riemann–Lebesgue 引理，对每个 $\varphi\in L^2$，$\int_0^{2\pi}\sin(kx)\varphi(x)\dd x\to0$，故 $u_k\rightharpoonup0$。而 $u_k^2=\frac12-\frac12\cos(2kx)\rightharpoonup\frac12$。所以 $\lim(u_k^2)=\frac12\ne0=(\lim u_k)^2$：弱极限与平方不交换。$\|u_k\|_2^2=\pi$ 不趋于零，也说明收敛不是强的。

**（2）** 被积函数非负，$I\ge0$。取锯齿函数 $u_k$：$u_k(0)=0$，斜率在长为 $\frac{1}{2k}$ 的小区间上交替取 $+1$ 与 $-1$。则 $u_k\in W_0^{1,4}(0,1)$，$|u_k'|=1$ 几乎处处，$0\le u_k\le\frac{1}{2k}$，于是

$$I[u_k]=\int_0^1u_k^2\dd x\le\frac{1}{4k^2}\to0,$$

$\inf I=0$。若某个 $u$ 使 $I[u]=0$，则 $u=0$ 几乎处处（从而 $u'=0$）并且 $|u'|=1$ 几乎处处，矛盾。

**发生了什么。** $u_k\to0$ 一致收敛，$u_k'$ 在 $\pm1$ 之间振荡而弱收敛到 $0$，所以 $u_k\rightharpoonup0$（在 $W^{1,4}$ 中）。但 $I[0]=1>0=\lim I[u_k]$：弱下半连续性失败。原因是 $p\mapsto(p^2-1)^2$ 不凸——它有两个“势阱” $p=\pm1$，极小化序列通过在两个阱之间越来越细地振荡来同时照顾 $u'=\pm1$ 与 $u=0$。材料科学中的微结构（马氏体相变）正是这种现象。

# 易错点

- 从弱收敛直接推出非线性项收敛，例如由 $u_k\rightharpoonup u$ 写 $u_k^2\rightharpoonup u^2$ 或 $f(u_k)\rightharpoonup f(u)$。必须先得到强收敛（紧嵌入）或利用凸性、单调性。
- 在无穷维空间里对连续映射直接使用 Brouwer 定理。Schauder 定理要求映射是紧的。
- 以为直接方法要求 $L$ 关于 $(p,z)$ 联合凸。存在性只需要关于 $p$ 凸；联合凸性用来证明临界点必是极小点，联合严格凸时还给出唯一性。
- 在 $q=1$ 时使用直接方法。$W^{1,1}$ 不自反，有界序列未必有弱收敛子列（导数可能集中成测度），线性增长的泛函（如面积泛函）要在 BV 空间里处理。
- 认为极小化序列有界就够了。强制性给出有界性，但没有下半连续性时下确界可以不被达到（例 2）。
- 把“次临界”条件 $p<\frac{n+2}{n-2}$ 当成技术性假设。临界与超临界时解可以真的不存在（Pohozaev）。

# 题库

## [fill] 难度2
对 $n\ge3$，半线性方程 $-\Delta u=|u|^{p-1}u$ 的临界指数是 $p=\frac{n+2}{n-2}$。当 $n=3$ 时它等于 ____

= 5

### 解析
$\frac{3+2}{3-2}=5$。等价地 $p+1=6=2^*$ 是 $H^1(\R^3)$ 的 Sobolev 共轭指标：能量泛函中的 $\int|u|^{p+1}$ 恰好处在嵌入 $H_0^1\subset L^{p+1}$ 失去紧性的位置。

## [tf] 难度2
若 $u_k\rightharpoonup u$（在 $L^2(0,1)$ 中弱收敛）且 $\{u_k\}$ 在 $L^\infty$ 中有界，则 $u_k^2\rightharpoonup u^2$（在 $L^2(0,1)$ 中弱收敛）。

= 错

### 解析
取 $u_k=\sin(2\pi kx)$：$u_k\rightharpoonup0$，而 $u_k^2=\frac12-\frac12\cos(4\pi kx)\rightharpoonup\frac12\ne0$。弱收敛允许振荡，振荡在平方之后不再相消。若 $u_k\to u$ 强收敛（或几乎处处收敛且有界），结论才成立。

## [choice] 难度3
设 $u_k(x)=\sin(kx)$，$x\in(0,2\pi)$。$u_k^4$ 在 $L^2(0,2\pi)$ 中的弱极限是常数函数

- (x) $\frac38$
- ( ) $0$
- ( ) $\frac14$
- ( ) $\frac12$

### 解析
周期函数的高频伸缩弱收敛到它在一个周期上的平均值。$\sin^4\theta=\big(\frac{1-\cos2\theta}{2}\big)^2=\frac{3-4\cos2\theta+\cos4\theta}{8}$，平均值为 $\frac38$。$0$ 是 $(\lim u_k)^4$；$\frac14$ 是 $(\lim u_k^2)^2$——两者都错误地把弱极限与非线性运算交换；$\frac12$ 是 $\sin^2$ 的平均值。

## [multi] 难度3
设 $1<q<\infty$，$L(p,z,x)$ 光滑。用直接方法证明 $I[u]=\int_\Omega L(\nabla u,u,x)\dd x$ 在 $\{u\in W^{1,q}(\Omega):u|_{\partial\Omega}=g\}$ 上存在极小点时，标准存在性定理用到的假设有

- (x) 强制性：$L(p,z,x)\ge\alpha|p|^q-\beta$，$\alpha>0$
- (x) 对每个 $(z,x)$，$p\mapsto L(p,z,x)$ 是凸函数
- ( ) 对每个 $(p,x)$，$z\mapsto L(p,z,x)$ 是凸函数
- ( ) $L$ 有上界

### 解析
强制性给出极小化序列的有界性，关于 $p$ 的凸性给出弱下半连续性，这两条（加上 $1<q<\infty$ 带来的自反性）就够了。对 $z$ 的依赖不需要凸性，因为 $u_k\to u$ 在 $L^q$ 中强收敛（Rellich）。上界与存在性无关，强制的泛函本来就无上界。

## [tf] 难度3
设 $H$ 是无穷维 Hilbert 空间，$B$ 是其闭单位球。则每个连续映射 $A:B\to B$ 都有不动点。

= 错

### 解析
Brouwer 定理在无穷维失效。在 $\ell^2$ 中取 $A[x]=\big(\sqrt{1-\|x\|^2},x_1,x_2,\dots\big)$：它连续，且 $\|A[x]\|=1$，把 $B$ 映入 $B$。若 $A[x]=x$，则 $\|x\|=1$，于是 $x_1=0$，进而 $x_2=x_1=0$，……，$x=0$，与 $\|x\|=1$ 矛盾。Schauder 定理额外要求 $A(B)$ 相对紧。

## [choice] 难度4
设 $\Omega\subset\R^3$ 是单位球。对下列哪个 $p$，问题 $-\Delta u=|u|^{p-1}u$ 于 $\Omega$、$u=0$ 于 $\partial\Omega$ **没有**非零的古典解 $u\in C^2(\overline\Omega)$？

- ( ) $p=2$
- ( ) $p=3$
- ( ) $p=4$
- (x) $p=7$

### 解析
$n=3$ 时临界指数是 $5$。$p=2,3,4$ 是次临界的，山路定理给出非零解（并且由椭圆正则性是古典解）。$p=7>5$ 是超临界的：球是星形区域，$x\cdot\nu=1>0$，Pohozaev 恒等式左边的系数 $\frac{3}{8}-\frac12<0$，右边非负，迫使 $\int|u|^{8}=0$，即 $u\equiv0$。

## [open] 难度4
设 $\Omega$ 有界，$1<q<\infty$，$F:\R^n\to[0,\infty)$ 是 $C^1$ 的凸函数。证明：若 $u_k\rightharpoonup u$（在 $W^{1,q}(\Omega)$ 中弱收敛），则
$$\int_\Omega F(\nabla u)\dd x\le\liminf_{k\to\infty}\int_\Omega F(\nabla u_k)\dd x.$$

### 解析
**凸性不等式。** $C^1$ 凸函数位于其切平面上方：对一切 $p,r\in\R^n$，$F(r)\ge F(p)+DF(p)\cdot(r-p)$。取 $p=\nabla u(x)$，$r=\nabla u_k(x)$：

$$F(\nabla u_k)\ge F(\nabla u)+DF(\nabla u)\cdot(\nabla u_k-\nabla u)\qquad\text{几乎处处}.$$

**截断。** 直接积分的困难是 $DF(\nabla u)$ 未必属于 $L^{q'}$。对 $M>0$ 令 $E_M=\{x\in\Omega:|\nabla u(x)|\le M\}$。因为 $F\ge0$，

$$\int_\Omega F(\nabla u_k)\ge\int_{E_M}F(\nabla u_k)\ge\int_{E_M}F(\nabla u)+\int_\Omega\mathbf 1_{E_M}DF(\nabla u)\cdot(\nabla u_k-\nabla u)\dd x.$$

**用弱收敛。** 在 $E_M$ 上 $|DF(\nabla u)|\le\sup_{|p|\le M}|DF(p)|<\infty$，所以 $\mathbf 1_{E_M}DF(\nabla u)\in L^\infty(\Omega)\subset L^{q'}(\Omega)$（$\Omega$ 有界）。而 $\nabla u_k\rightharpoonup\nabla u$（在 $L^q$ 中），故最后一个积分趋于 $0$。于是

$$\liminf_{k\to\infty}\int_\Omega F(\nabla u_k)\ge\int_{E_M}F(\nabla u)\dd x.$$

**令 $M\to\infty$。** $\nabla u$ 几乎处处有限，$E_M$ 递增到 $\Omega$（除去零测集），由单调收敛定理右边趋于 $\int_\Omega F(\nabla u)$。

证明只用到“凸函数被其线性化从下方控制”与“线性泛函关于弱收敛连续”。非凸时第一条失败，例如 $F(p)=(p^2-1)^2$ 与锯齿序列。

## [open] 难度4
设 $\Omega\subset\R^n$ 是有界区域，$f:\R\to\R$ 连续且有界。用 Schauder 不动点定理证明 $-\Delta u=f(u)$ 于 $\Omega$、$u=0$ 于 $\partial\Omega$ 存在弱解 $u\in H_0^1(\Omega)$。

### 解析
设 $|f|\le M$，$C_P$ 是 Poincaré 常数。

**定义映射。** 对 $v\in L^2(\Omega)$，$f(v)\in L^\infty\subset L^2$，$\|f(v)\|_2\le M|\Omega|^{1/2}$。令 $A[v]=w$ 为线性问题 $-\Delta w=f(v)$ 在 $H_0^1(\Omega)$ 中的唯一弱解。能量估计给出

$$\|\nabla w\|_2\le C_P\|f(v)\|_2\le C_PM|\Omega|^{1/2}=:R_1,\qquad\|w\|_2\le C_PR_1=:R.$$

**不变凸集与紧性。** 令 $K=\{v\in L^2(\Omega):\|v\|_2\le R\}$，它是 $L^2$ 中的有界闭凸集，$A(K)\subset K$。并且 $A(K)$ 含于 $H_0^1$ 中半径为 $R_1$ 的球内，由 Rellich 定理它在 $L^2$ 中相对紧。

**连续性。** 设 $v_k\to v$（在 $L^2$ 中）。任取子列，存在进一步的子列几乎处处收敛；$f$ 连续，故 $f(v_k)\to f(v)$ 几乎处处，又 $|f(v_k)-f(v)|\le2M$，由控制收敛定理 $f(v_k)\to f(v)$（在 $L^2$ 中）。每个子列都有收敛到同一极限的子列，所以整个序列 $f(v_k)\to f(v)$。由线性问题的估计，$\|A[v_k]-A[v]\|_2\le C_P^2\|f(v_k)-f(v)\|_2\to0$。

**结论。** Schauder 定理给出 $u\in K$ 使 $A[u]=u$。于是 $u\in H_0^1(\Omega)$ 且 $\int\nabla u\cdot\nabla\varphi=\int f(u)\varphi$ 对一切 $\varphi\in H_0^1$ 成立，即 $u$ 是弱解。

这里没有唯一性的断言，一般也确实不唯一。$f$ 的有界性用来得到不变球；若 $f$ 无界，就需要先验估计配合 Schaefer 定理。
