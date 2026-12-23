---
id: u-cx-riemann
summary: 除整个平面外，每个单连通区域都共形等价于单位圆盘；证明靠 Schwarz 引理、Montel 定理和一个极值问题。
---

# 直觉

上一篇用具体的公式把半平面、角形、半圆盘变成了圆盘。区域再复杂一些，比如边界像雪花一样处处带尖角的区域，还能不能找到这样的映射？公式肯定写不出来了，那映射本身还存在吗？

按理说不该太乐观。解析函数非常“硬”，在一小段曲线上的值就决定了整体；我们却要求它把一个任意形状的区域一一地、处处保角地铺满圆盘。Riemann 在 1851 年给出的答案出人意料：**只要区域没有洞，并且不是整个平面，这样的映射就一定存在。** 形状完全无关紧要。

两个例外都有清楚的理由。整个平面不行，因为到圆盘的解析映射是有界整函数，由 Liouville 定理只能是常数。有洞的区域不行，因为共形映射是连续的双射，逆也连续，不会凭空补上一个洞。

证明的想法也值得记住。既然写不出公式，就换一个问法：在所有把区域**一一地映进**圆盘、并把指定点 $z_0$ 送到圆心的解析函数里，哪一个在 $z_0$ 处放大得最厉害？如果某个映射没有铺满圆盘，总能想办法再撑大一点；所以撑到最大的那一个，必定铺满了。剩下的问题是“最大”是否真的取得到，这需要一条关于函数列收敛的定理。整个证明把“构造一个映射”变成了“求一个极值”。

# 讲解

记单位圆盘 $\mathbb D=\{|z|<1\}$。区域、单连通、共形映射（解析双射）的含义与前几篇相同。如果存在 $D$ 到 $G$ 的共形映射，就说 $D$ 与 $G$ **共形等价**。

## Schwarz 引理

> **定理 1（Schwarz 引理）** 设 $f:\mathbb D\to\mathbb D$ 解析，$f(0)=0$。则
>
> 1. 对一切 $z\in\mathbb D$，$|f(z)|\le|z|$；并且 $|f'(0)|\le1$。
> 2. 如果在某个 $z_0\ne0$ 处 $|f(z_0)|=|z_0|$，或者 $|f'(0)|=1$，那么 $f$ 是旋转：$f(z)=e^{i\theta}z$，$\theta$ 为实常数。

**证明。** 令 $g(z)=\dfrac{f(z)}z$（$z\ne0$），$g(0)=f'(0)$。它在 $\mathbb D$ 内解析：因为 $f(0)=0$，沿线段积分得 $f(z)=z\displaystyle\int_0^1f'(tz)\,\dd t$，所以 $g(z)=\displaystyle\int_0^1f'(tz)\,\dd t$，在 $0$ 处也复可导。

任取 $z\in\mathbb D$ 和满足 $|z|<r<1$ 的 $r$。在圆周 $|\zeta|=r$ 上 $|g(\zeta)|=\dfrac{|f(\zeta)|}{r}<\dfrac1r$，由最大模原理 $|g(z)|\le\dfrac1r$。左边与 $r$ 无关，令 $r\to1$ 得 $|g(z)|\le1$。这就是第 1 条。

第 2 条的两种情形，都说明 $|g|$ 在 $\mathbb D$ 的**内点**取到最大值 $1$。由最大模原理 $g$ 是常数，模为 $1$，即 $g\equiv e^{i\theta}$。

直观地说：把圆盘映进自身并固定圆心的解析映射，只会把点拉近圆心；有一个点没有被拉近，就全都没有被拉近，整个映射只是转了一下。条件 $f(0)=0$ 不能省，常数函数 $f\equiv\dfrac12$ 就不满足 $|f(z)|\le|z|$。

## 圆盘的自同构

区域到自身的共形映射称为它的**自同构**。记 $\varphi_a(z)=\dfrac{z-a}{1-\bar az}$（$|a|<1$），上一篇已知它是 $\mathbb D$ 的自同构，把 $a$ 送到 $0$，逆是 $\varphi_{-a}$。

> **定理 2** $\mathbb D$ 的自同构恰好是 $e^{i\theta}\varphi_a(z)$（$\theta\in\R$，$|a|<1$）。

**证明。** 设 $f$ 是自同构，$a=f^{-1}(0)$。$h=f\circ\varphi_a^{-1}$ 也是自同构，且 $h(0)=f(a)=0$。对 $h$ 用 Schwarz 引理得 $|h(z)|\le|z|$；$h^{-1}$ 同样把 $\mathbb D$ 映到 $\mathbb D$ 且固定 $0$，得 $|h^{-1}(w)|\le|w|$，取 $w=h(z)$ 即 $|z|\le|h(z)|$。所以 $|h(z)|=|z|$，$h$ 是旋转，$f=h\circ\varphi_a=e^{i\theta}\varphi_a$。

自同构有三个实参数：$a$ 占两个，$\theta$ 占一个。用 Cayley 变换搬到上半平面，可知上半平面的自同构恰好是 $\dfrac{az+b}{cz+d}$，$a,b,c,d$ 为实数且 $ad-bc>0$。

把 Schwarz 引理与自同构复合，可以去掉“固定圆心”的限制：

> **推论（Schwarz–Pick）** 设 $f:\mathbb D\to\mathbb D$ 解析，则对任意 $a,z\in\mathbb D$，
>
> $$\left|\frac{f(z)-f(a)}{1-\overline{f(a)}f(z)}\right|\le\left|\frac{z-a}{1-\bar az}\right|,\qquad|f'(a)|\le\frac{1-|f(a)|^2}{1-|a|^2}.$$

**证明。** 对 $F=\varphi_{f(a)}\circ f\circ\varphi_a^{-1}$ 用 Schwarz 引理，它把 $\mathbb D$ 映到 $\mathbb D$ 并固定 $0$。第一式是 $|F(\zeta)|\le|\zeta|$ 在 $\zeta=\varphi_a(z)$ 处的写法。第二式是 $|F'(0)|\le1$：由链式法则和 $\varphi_a'(a)=\dfrac1{1-|a|^2}$，$F'(0)=\dfrac{f'(a)(1-|a|^2)}{1-|f(a)|^2}$。

## 正规族与 Montel 定理

证明存在性需要从一列函数中取出收敛的子列。先说清楚收敛的方式。$D$ 内的函数列 $f_n$ **内闭一致收敛**于 $f$，是指在 $D$ 的每个有界闭子集（紧集）上一致收敛。例如 $z^n$ 在 $\mathbb D$ 内内闭一致收敛于 $0$（在 $|z|\le r$ 上不超过 $r^n$），但在 $\mathbb D$ 上不一致收敛。这种收敛很适合解析函数：

> **Weierstrass 定理** 若 $f_n$ 在 $D$ 内解析，内闭一致收敛于 $f$，则 $f$ 在 $D$ 内解析，并且 $f_n'$ 内闭一致收敛于 $f'$。

理由：$f$ 连续；在 $D$ 内的小圆盘中，$f_n$ 沿闭路径的积分为零，取极限后 $f$ 的积分也为零，由 Morera 定理 $f$ 解析；导数的收敛由 Cauchy 积分公式给出。实函数没有这么好的性质，光滑函数的一致极限可以处处不可导。

**定义** $D$ 内的一族解析函数 $\mathcal F$ 称为**正规族**，如果 $\mathcal F$ 中每个函数列都有在 $D$ 内内闭一致收敛的子列（极限函数不要求属于 $\mathcal F$）。

> **定理 3（Montel）** 设 $\mathcal F$ 是 $D$ 内的一族解析函数，并且**局部一致有界**：对 $D$ 的每个紧子集 $K$，存在常数 $M_K$，使 $|f(z)|\le M_K$ 对一切 $f\in\mathcal F$、$z\in K$ 成立。则 $\mathcal F$ 是正规族。

**证明梗概。** 关键在于：对解析函数，**函数值的界自动控制函数的变化快慢**。设闭圆盘 $|\zeta-a|\le2r$ 含于 $D$，其上 $|f|\le M$。当 $z,w$ 都在 $|\zeta-a|<r$ 内时，由 Cauchy 积分公式

$$|f(z)-f(w)|=\left|\frac{z-w}{2\pi i}\oint_{|\zeta-a|=2r}\frac{f(\zeta)}{(\zeta-z)(\zeta-w)}\,\dd\zeta\right|\le\frac{|z-w|}{2\pi}\cdot\frac{M}{r^2}\cdot4\pi r=\frac{2M}{r}|z-w|.$$

右边的常数与 $f\in\mathcal F$ 无关，整族函数“同等程度地连续”。再取 $D$ 中可数的稠密点集 $\{\zeta_k\}$（例如有理点），用对角线法选出子列，使它在每个 $\zeta_k$ 处的值都收敛（数列有界，总能选出收敛子列）；上面的估计保证，在稠密点上收敛就蕴含在每个紧集上一致收敛。

实函数没有这样的定理：$\sin nx$ 一致有界，在 $\R$ 的任何区间上都没有一致收敛的子列，因为它们抖动得越来越快。

反过来，正规族必定局部一致有界，所以 Montel 定理的条件也是必要的。

还需要一条关于单射的事实。

> **Hurwitz 定理** 设 $f_n$ 在区域 $D$ 内解析且都是单射，内闭一致收敛于 $f$。则 $f$ 是单射，或者是常数。

理由：若 $f$ 不是常数而 $f(a)=f(b)=w_0$，$a\ne b$，以 $a$、$b$ 为圆心各取一个小圆，使两圆盘不相交，且 $f-w_0$ 在两个圆周上都不为零。$n$ 充分大时，圆周上 $|f_n-f|<|f-w_0|$，由 Rouché 定理，$f_n-w_0$ 在两个小圆盘内各有零点，与 $f_n$ 单射矛盾。

## Riemann 映射定理

> **定理 4（Riemann）** 设 $D$ 是 $\C$ 中的非空单连通区域，$D\ne\C$，$z_0\in D$。则存在唯一的共形映射 $f:D\to\mathbb D$，满足
>
> $$f(z_0)=0,\qquad f'(z_0)>0.$$

由此，任何两个不等于 $\C$ 的非空单连通区域都共形等价（都先映到 $\mathbb D$，再复合）。

**条件的必要性。** $D=\C$ 时，$f$ 是有界整函数，只能是常数。若 $D$ 有洞，即 $D$ 内有一条简单闭曲线 $\gamma$，内部含有不属于 $D$ 的点 $p$，而 $g:\mathbb D\to D$ 是共形映射，则换元 $z=g(w)$ 后

$$2\pi i=\oint_\gamma\frac{\dd z}{z-p}=\oint_{g^{-1}(\gamma)}\frac{g'(w)}{g(w)-p}\,\dd w=0$$

（若 $\gamma$ 取逆时针方向；最右边的被积函数在 $\mathbb D$ 内解析，用 Cauchy 定理），矛盾。

**唯一性。** 若 $f_1,f_2$ 都满足要求，$h=f_1\circ f_2^{-1}$ 是 $\mathbb D$ 的自同构，$h(0)=0$，所以是旋转；又 $h'(0)=\dfrac{f_1'(z_0)}{f_2'(z_0)}>0$，只能 $h(z)=z$。

**存在性的证明梗概。** 反复用到一个事实：单连通区域 $D$ 内处处不为零的解析函数 $F$ 有解析的平方根。因为 $\dfrac{F'}F$ 有原函数 $L$，$\bigl(Fe^{-L}\bigr)'=0$，调整 $L$ 的常数可使 $F=e^L$，取 $e^{L/2}$ 即可。单连通的条件就用在这里。

考虑函数族

$$\mathcal F=\{f:D\to\mathbb D\ \text{解析、单射},\ f(z_0)=0,\ f'(z_0)>0\}.$$

*第一步：$\mathcal F$ 非空。* 取 $p\notin D$（这里用到 $D\ne\C$）。$z-p$ 在 $D$ 内不为零，有解析平方根 $h$，$h^2=z-p$。$h$ 是单射，并且不会同时取到 $w$ 和 $-w$：若 $h(z_1)=-h(z_2)$，平方得 $z_1=z_2$，于是 $h(z_1)=0$，矛盾。由开映射定理，$h(D)$ 包含某个圆盘 $|w-h(z_0)|<r$，所以它完全避开圆盘 $|w+h(z_0)|<r$，即 $|h(z)+h(z_0)|\ge r$。于是 $\dfrac{r}{2\,(h+h(z_0))}$ 是映进 $\mathbb D$ 的单射，再复合一个圆盘自同构，使 $z_0\mapsto0$ 且导数为正。

*第二步：极值函数存在。* 取以 $z_0$ 为圆心、含于 $D$ 的闭圆盘，半径为 $\rho$，由 Cauchy 不等式，对 $f\in\mathcal F$ 有 $f'(z_0)\le\dfrac1\rho$。所以 $S=\sup\limits_{f\in\mathcal F}f'(z_0)$ 有限。取 $f_n\in\mathcal F$ 使 $f_n'(z_0)\to S$。$|f_n|<1$，由 Montel 定理，有子列内闭一致收敛于解析函数 $f$；由 Weierstrass 定理 $f'(z_0)=S>0$，$f$ 不是常数；由 Hurwitz 定理 $f$ 是单射；$|f|\le1$ 加上最大模原理给出 $|f|<1$。所以 $f\in\mathcal F$，上确界取到了。

*第三步：极值函数是满射。* 假设 $f$ 漏掉了 $w_0\in\mathbb D$。$w_0\ne0$，因为 $f(z_0)=0$。$\varphi_{w_0}\circ f$ 在 $D$ 内不为零，取它的解析平方根 $g$，$g^2=\varphi_{w_0}\circ f$。由 $|g|^2=|\varphi_{w_0}\circ f|<1$，$g$ 映进 $\mathbb D$；$g$ 又是单射：若 $g(z_1)=g(z_2)$，平方得 $\varphi_{w_0}(f(z_1))=\varphi_{w_0}(f(z_2))$，而 $\varphi_{w_0}$ 和 $f$ 都是单射，所以 $z_1=z_2$。记 $b=g(z_0)$，$|b|^2=|w_0|$，$\psi=\varphi_b\circ g$ 把 $z_0$ 送到 $0$。用链式法则计算（见题库）得

$$|\psi'(z_0)|=\frac{1+|w_0|}{2\sqrt{|w_0|}}\,S>S,$$

因为 $1+t>2\sqrt t$（$0<t<1$）。再乘一个旋转使导数为正，得到 $\mathcal F$ 中导数比 $S$ 还大的函数，矛盾。所以 $f$ 是满射，就是所求的共形映射。

## 意义与界限

- **历史。** Riemann 当年的论证依赖 Dirichlet 原理（某个能量积分的最小值一定取得到），而这条原理那时没有严格的证明；完整的证明到 1900 年前后才出现。上面的极值证法是更晚的简化，难点同样是“最值取得到”，由 Montel 定理解决。
- **它是存在定理，不是公式。** 只有少数区域的映射能写成初等函数；对多边形有 Schwarz–Christoffel 公式，把映射表示成积分；一般情形靠数值计算。
- **边界。** 定理只说区域内部。如果 $D$ 是由一条简单闭曲线围成的有界区域，那么 $f$ 可以连续地延拓成 $\overline D$ 到 $\overline{\mathbb D}$ 的一一对应（Carathéodory）。边界更复杂时，未必能这样延拓。
- **有洞的区域。** 双连通区域不再只有一种：圆环 $1<|z|<R$ 与 $1<|z|<R'$ 共形等价，当且仅当 $R=R'$（$R,R'>1$）。洞一出现，形状就重要起来了。
- **一维特有。** 在 $\C^2$ 中，单位球 $|z|^2+|w|^2<1$ 与双圆盘 $|z|<1,|w|<1$ 都没有洞，却不存在它们之间的解析双射（Poincaré）。
- 把区域换成单连通的复一维流形（Riemann 面），结论推广为单值化定理：共形等价的意义下只有球面 $\overline{\C}$、平面 $\C$ 和圆盘 $\mathbb D$ 三种。

# 例题

## 例 1：不固定圆心时的导数估计

设 $f:\mathbb D\to\mathbb D$ 解析，$f(0)=\dfrac12$。求 $|f'(0)|$ 的最大可能值，并指出何时取到。

### 解

$f(0)\ne0$，不能直接用 Schwarz 引理。先用圆盘自同构把 $\dfrac12$ 移到 $0$。

**移到圆心。** 令 $F=\varphi_{1/2}\circ f$，$\varphi_{1/2}(w)=\dfrac{w-\frac12}{1-\frac12w}$。则 $F:\mathbb D\to\mathbb D$，$F(0)=0$，由 Schwarz 引理 $|F'(0)|\le1$。

**算导数。** $\varphi_{1/2}'(w)=\dfrac{1-\frac14}{\left(1-\frac12w\right)^2}$，$\varphi_{1/2}'\left(\dfrac12\right)=\dfrac{\frac34}{\left(\frac34\right)^2}=\dfrac43$。所以 $F'(0)=\dfrac43f'(0)$，得

$$|f'(0)|\le\frac34.$$

**等号。** $|F'(0)|=1$ 当且仅当 $F(z)=e^{i\theta}z$，即 $f(z)=\varphi_{-1/2}\left(e^{i\theta}z\right)=\dfrac{e^{i\theta}z+\frac12}{1+\frac12e^{i\theta}z}$。所以最大值 $\dfrac34$ 能取到，且只被圆盘的自同构取到。

若直接套用 Schwarz 引理的结论 $|f'(0)|\le1$，得到的界不是最好的；圆心被移到离边界更近的地方，留给导数的余地就变小了。

## 例 2：求割线平面的 Riemann 映射

设 $D=\C\setminus(-\infty,0]$。求共形映射 $f:D\to\mathbb D$，满足 $f(1)=0$，$f'(1)>0$。

### 解

$D$ 是单连通的（去掉的射线一直通到 $\infty$，没有围出洞），且 $D\ne\C$，定理保证 $f$ 存在唯一。

**第一步：开平方。** $D$ 中的点写成 $z=re^{i\theta}$，$-\pi<\theta<\pi$，令 $s=\sqrt z=\sqrt r\,e^{i\theta/2}$。辐角范围变成 $\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$，$D$ 被一一地变成右半平面 $\operatorname{Re}s>0$。

**第二步：右半平面变成圆盘。** $z=1$ 对应 $s=1$，它关于虚轴的对称点是 $-1$，取 $w=\dfrac{s-1}{s+1}$：$s$ 在虚轴上时 $|s-1|=|s+1|$，虚轴变成单位圆，$s=1$ 变成 $0$，所以右半平面变成 $\mathbb D$。

**第三步：检查规范化条件。**

$$f(z)=\frac{\sqrt z-1}{\sqrt z+1},\qquad f'(1)=\left.\frac{2}{(s+1)^2}\right|_{s=1}\cdot\left.\frac1{2\sqrt z}\right|_{z=1}=\frac12\cdot\frac12=\frac14>0.$$

满足要求，由唯一性这就是答案。

## 例 3：哪些区域共形等价

判断下列各组区域是否共形等价：（1）正方形的内部与上半平面；（2）$\C$ 与上半平面；（3）$\C\setminus\{0\}$ 与 $\mathbb D\setminus\{0\}$。

### 解

**（1）等价。** 两者都是不等于 $\C$ 的非空单连通区域，由 Riemann 映射定理都与 $\mathbb D$ 共形等价。不需要写出公式就能下结论，这正是定理的用处。

**（2）不等价。** 若 $g:\C\to\mathbb H$ 是共形映射，复合 Cayley 变换得到 $\C\to\mathbb D$ 的非常数有界整函数，与 Liouville 定理矛盾。两个区域在拓扑上没有区别（都可以连续地互相变形），差别完全来自解析结构。

**（3）不等价。** 两者都恰有一个洞，定理不适用，要直接论证。若 $g:\C\setminus\{0\}\to\mathbb D\setminus\{0\}$ 是共形映射，则 $g$ 在 $0$ 附近有界，由 Riemann 可去奇点定理（孤立奇点附近有界的解析函数，补充定义后在该点也解析），$g$ 可以延拓成整函数。它仍满足 $|g|\le1$，由 Liouville 定理是常数，矛盾。

# 易错点

- 用 Schwarz 引理时忘记检查 $f(0)=0$，或者忘记检查 $f$ 把圆盘映**进**圆盘。条件不满足时先用自同构调整。
- 漏掉 $D\ne\C$。整个平面是单连通的，却不与圆盘共形等价。
- 把“单连通区域都共形等价”用到有洞的区域上。圆环之间都未必等价。
- 认为定理给出的映射唯一。只有加上 $f(z_0)=0$、$f'(z_0)>0$ 之后才唯一；不加条件时可以再复合任意一个圆盘自同构，有三个实参数的自由。
- 把“局部一致有界”读成“在 $D$ 上一致有界”。Montel 定理只要求在每个紧子集上有界，界可以随紧子集变化。
- 以为共形映射总能连续延拓到边界。定理本身对边界不作任何断言。

# 题库

## [choice] 难度2
下列区域中，与单位圆盘共形等价的是

- ( ) 整个复平面 $\C$
- ( ) 圆环 $1<|z|<2$
- (x) $\C\setminus[0,+\infty)$
- ( ) $\C\setminus\{0\}$

### 解析
Riemann 映射定理要求单连通且不等于 $\C$。$\C\setminus[0,+\infty)$ 去掉的射线通到 $\infty$，没有洞，满足条件。$\C$ 单连通但等于整个平面，由 Liouville 定理不行。圆环和 $\C\setminus\{0\}$ 都有洞，不是单连通的。

## [tf] 难度2
存在解析函数 $f:\mathbb D\to\mathbb D$，满足 $f(0)=0$ 且 $f\left(\dfrac12\right)=\dfrac35$。

= 错

### 解析
由 Schwarz 引理，$f(0)=0$ 时必有 $\left|f\left(\dfrac12\right)\right|\le\dfrac12<\dfrac35$。

## [choice] 难度2
Riemann 映射定理为什么必须排除 $D=\C$？

- ( ) 因为 $\C$ 不是单连通的
- ( ) 因为 $\C$ 上没有非常数的解析函数
- ( ) 因为 Cauchy 定理在无界区域上不成立
- (x) 因为 $\C$ 到圆盘的解析映射是有界整函数，只能是常数

### 解析
$f:\C\to\mathbb D$ 满足 $|f|<1$，由 Liouville 定理是常数，不可能是双射。$\C$ 是单连通的。$\C$ 上有大量非常数的解析函数，如多项式和 $e^z$，只是它们无界。Cauchy 定理对任何单连通区域都成立，与有界无界无关；半平面也是无界区域，它与圆盘共形等价。

## [choice] 难度3
设 $f:\mathbb D\to\mathbb D$ 解析，$f(0)=0$，$f\left(\dfrac12\right)=\dfrac i2$。则 $f\left(\dfrac13\right)$

- ( ) 等于 $\dfrac13$
- (x) 等于 $\dfrac i3$
- ( ) 不能由条件确定，只知道模不超过 $\dfrac13$
- ( ) 等于 $-\dfrac i3$

### 解析
$\left|f\left(\dfrac12\right)\right|=\dfrac12$，Schwarz 引理在非零点 $\dfrac12$ 处取到等号，所以 $f(z)=e^{i\theta}z$。由 $e^{i\theta}\cdot\dfrac12=\dfrac i2$ 得 $e^{i\theta}=i$，$f(z)=iz$，$f\left(\dfrac13\right)=\dfrac i3$。“不能确定”忽略了等号情形的刚性：一个点上取等，整个函数就定了。

## [fill] 难度3
设 $f:\mathbb D\to\mathbb D$ 解析，$f(0)=\dfrac13$，则 $|f'(0)|$ 的最大可能值是 ____

= 8/9

### 解析
由 Schwarz–Pick 不等式，$|f'(0)|\le\dfrac{1-|f(0)|^2}{1-0}=1-\dfrac19=\dfrac89$，在 $f(z)=\dfrac{z+\frac13}{1+\frac13z}$ 时取到。直接写 $1$ 是忽略了 $f(0)\ne0$。

## [fill] 难度3
设 $f:\mathbb D\to\mathbb D$ 解析，$f\left(\dfrac12\right)=0$，则 $\left|f\left(\dfrac14\right)\right|$ 的最大可能值是 ____

= 2/7

### 解析
对 $f\circ\varphi_{1/2}^{-1}$ 用 Schwarz 引理，得 $|f(z)|\le\left|\dfrac{z-\frac12}{1-\frac12z}\right|$。取 $z=\dfrac14$：$\dfrac{\frac14}{1-\frac18}=\dfrac{\frac14}{\frac78}=\dfrac27$。$f=\varphi_{1/2}$ 时取到。答 $\dfrac14$ 是把距离 $\left|\dfrac14-\dfrac12\right|$ 直接当成了界，漏掉了分母。

## [multi] 难度3
下列函数族中，是单位圆盘 $\mathbb D$ 内的正规族（每个函数列都有内闭一致收敛的子列）的有

- (x) $\{z^n:n=1,2,3,\dots\}$
- ( ) $\{nz:n=1,2,3,\dots\}$
- (x) 所有满足 $|f(z)|\le1$ 的解析函数 $f$
- (x) 所有满足 $|f(z)|\le\dfrac1{1-|z|}$ 的解析函数 $f$
- ( ) $\{e^{nz}:n=1,2,3,\dots\}$

### 解析
用 Montel 定理：局部一致有界就正规，反过来也必要。$|z^n|\le1$；$|f|\le1$ 本身就是一致有界。对 $|f(z)|\le\dfrac1{1-|z|}$，在紧集 $|z|\le r$ 上有统一的界 $\dfrac1{1-r}$，虽然在整个 $\mathbb D$ 上无界，仍是正规族。$nz$ 在 $z=\dfrac12$ 处的值 $\dfrac n2\to\infty$，$e^{nz}$ 在 $z=\dfrac12$ 处的值 $e^{n/2}\to\infty$，都没有收敛的子列。

## [tf] 难度2
设 $D_1$、$D_2$ 是 $\C$ 中的非空单连通区域，都不等于 $\C$，则存在 $D_1$ 到 $D_2$ 的解析双射。

= 对

### 解析
由 Riemann 映射定理，存在共形映射 $f_1:D_1\to\mathbb D$，$f_2:D_2\to\mathbb D$，$f_2^{-1}\circ f_1$ 就是 $D_1$ 到 $D_2$ 的解析双射。边界多么复杂都没有关系。

## [choice] 难度3
设 $D\ne\C$ 是非空单连通区域，$z_0\in D$。满足 $f(z_0)=0$ 的共形映射 $f:D\to\mathbb D$（对导数不加要求）

- (x) 有无穷多个，任意两个只相差一个模为 $1$ 的常数因子
- ( ) 恰有一个
- ( ) 恰有两个，互为相反数
- ( ) 有无穷多个，任意两个相差 $\mathbb D$ 的任意一个自同构

### 解析
若 $f_1,f_2$ 都满足 $f(z_0)=0$，则 $f_1\circ f_2^{-1}$ 是固定 $0$ 的自同构，由 Schwarz 引理是旋转 $e^{i\theta}z$，所以 $f_1=e^{i\theta}f_2$；反过来乘上任何 $e^{i\theta}$ 仍满足要求。再要求 $f'(z_0)>0$ 才唯一。一般的自同构 $e^{i\theta}\varphi_a$（$a\ne0$）会把 $0$ 移走，破坏 $f(z_0)=0$。

## [fill] 难度4
设 $D=\C\setminus(-\infty,0]$，$f:D\to\mathbb D$ 是共形映射，$f(4)=0$，$f'(4)>0$。则 $f'(4)=$ ____

= 1/16

### 解析
$s=\sqrt z$ 把 $D$ 变成右半平面，$4\mapsto2$。$2$ 关于虚轴的对称点是 $-2$，所以 $f(z)=\dfrac{\sqrt z-2}{\sqrt z+2}$。求导：$\dfrac{\dd w}{\dd s}=\dfrac{4}{(s+2)^2}$，在 $s=2$ 处为 $\dfrac14$；$\dfrac{\dd s}{\dd z}=\dfrac1{2\sqrt z}$，在 $z=4$ 处为 $\dfrac14$。相乘得 $\dfrac1{16}>0$，由唯一性就是所求。

## [open] 难度4
设 $f:\mathbb D\to\mathbb D$ 解析，并且在 $\mathbb D$ 内有两个不同的不动点。证明 $f(z)=z$。

### 解析
设 $f(a)=a$，$f(b)=b$，$a\ne b$。

**把一个不动点移到圆心。** 令 $F=\varphi_a\circ f\circ\varphi_a^{-1}$。它是 $\mathbb D$ 到 $\mathbb D$ 的解析映射，$F(0)=\varphi_a(f(a))=\varphi_a(a)=0$。

**另一个不动点给出等号。** 记 $c=\varphi_a(b)$。$\varphi_a$ 是单射，$b\ne a$，所以 $c\ne0$。$F(c)=\varphi_a(f(b))=\varphi_a(b)=c$，于是 $|F(c)|=|c|$，$c\ne0$。

**用 Schwarz 引理的等号情形。** $F(z)=e^{i\theta}z$，由 $F(c)=c$ 得 $e^{i\theta}=1$，$F(z)=z$。所以 $f=\varphi_a^{-1}\circ F\circ\varphi_a$ 是恒等映射。

对一般的单连通区域 $D\ne\C$，用 Riemann 映射搬到 $\mathbb D$，结论同样成立。$D=\C$ 时不成立：$f(z)=z^2$ 有两个不动点 $0$ 和 $1$。

## [open] 难度4
补全 Riemann 映射定理证明第三步的计算。设 $f$ 在 $D$ 内解析，$f(z_0)=0$，$f'(z_0)=S>0$，$|f|<1$，$0<|w_0|<1$，$g$ 是 $\varphi_{w_0}\circ f$ 的解析平方根，$b=g(z_0)$，$\psi=\varphi_b\circ g$。证明

$$|\psi'(z_0)|=\frac{1+|w_0|}{2\sqrt{|w_0|}}\,S.$$

### 解析
记 $\varphi_a(z)=\dfrac{z-a}{1-\bar az}$，求导得 $\varphi_a'(z)=\dfrac{1-|a|^2}{(1-\bar az)^2}$，所以

$$\varphi_a'(0)=1-|a|^2,\qquad\varphi_a'(a)=\frac1{1-|a|^2}.$$

**第一次复合。** $F=\varphi_{w_0}\circ f$，$F(z_0)=\varphi_{w_0}(0)=-w_0$，$F'(z_0)=\varphi_{w_0}'(0)f'(z_0)=(1-|w_0|^2)S$。

**平方根。** $g^2=F$，所以 $2g(z_0)g'(z_0)=F'(z_0)$，且 $|g(z_0)|=|b|=\sqrt{|w_0|}$：

$$|g'(z_0)|=\frac{(1-|w_0|^2)S}{2\sqrt{|w_0|}}.$$

**第二次复合。** $\psi'(z_0)=\varphi_b'(b)g'(z_0)$，$\varphi_b'(b)=\dfrac1{1-|b|^2}=\dfrac1{1-|w_0|}$，所以

$$|\psi'(z_0)|=\frac{(1-|w_0|)(1+|w_0|)S}{2\sqrt{|w_0|}\,(1-|w_0|)}=\frac{1+|w_0|}{2\sqrt{|w_0|}}\,S.$$

由 $\left(1-\sqrt{|w_0|}\right)^2>0$ 知系数大于 $1$。背后的原因可以这样看：$f$ 是由 $\psi$ 复合“自同构—平方—自同构”得到的，这个复合是 $\mathbb D$ 到自身、固定 $0$ 且不是旋转的解析映射，由 Schwarz 引理它在 $0$ 处的导数的模小于 $1$，所以 $f$ 的导数必然小于 $\psi$ 的导数。

## [open] 难度5
设 $f:\mathbb D\to\mathbb D$ 解析，$f(0)=0$，且 $f$ 不是旋转。记 $f^{[n]}=f\circ f\circ\cdots\circ f$（$n$ 次）。证明 $f^{[n]}$ 在 $\mathbb D$ 内内闭一致收敛于 $0$。

### 解析
**在每个小一点的闭圆盘上得到压缩。** 固定 $0<r<1$。令 $g(z)=\dfrac{f(z)}z$，$g(0)=f'(0)$，由 Schwarz 引理的证明，$g$ 在 $\mathbb D$ 内解析，$|g|\le1$。$f$ 不是旋转，所以由等号情形，$|g(z)|<1$ 对一切 $z\in\mathbb D$ 成立。$|g|$ 在闭圆盘 $|z|\le r$ 上连续，取到最大值

$$c=\max_{|z|\le r}|g(z)|<1.$$

于是 $|z|\le r$ 时 $|f(z)|\le c|z|$。

**迭代。** $|z|\le r$ 时 $|f(z)|\le cr\le r$，$f(z)$ 仍在同一个闭圆盘内，可以再用一次估计。归纳得

$$\left|f^{[n]}(z)\right|\le c^n|z|\le c^nr\qquad(|z|\le r).$$

$c<1$ 且与 $z$ 无关，所以在 $|z|\le r$ 上 $f^{[n]}$ 一致趋于 $0$。$\mathbb D$ 的任一紧子集都含于某个 $|z|\le r$，结论得证。

注意不能直接对整个 $\mathbb D$ 说“$|f(z)|\le c|z|$，$c<1$”：例如 $f(z)=z^2$ 时 $|g(z)|=|z|$，在 $\mathbb D$ 上的上确界是 $1$，收敛只是内闭一致的。
