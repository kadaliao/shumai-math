---
id: u-pde-laplace
summary: 调和函数在每一点的值等于周围的平均值，因此内部没有峰谷；由此得到极值原理、唯一性，并用 Green 函数表示解。
---

# 直觉

把一块金属板的边缘各处固定在不同的温度，等足够长的时间，板上的温度不再变化。此时热方程 $u_t=k\Delta u$ 中 $u_t=0$，稳态温度满足 **Laplace 方程** $\Delta u=u_{xx}+u_{yy}=0$。同一个方程还描述没有电荷处的静电势、无旋不可压缩流体的速度势、绷在铁丝框上的肥皂膜（小变形时）的高度。它们的共同点是“平衡”：没有时间，没有传播，只有整体上的相互协调。

平衡意味着什么？热方程告诉我们，一点比周围平均更热就会降温，更冷就会升温。稳态就是既不升也不降，所以**每一点的温度恰好等于它周围温度的平均值**。这句话几乎就是 Laplace 方程的全部内容，它立刻带来一个强有力的推论：板的内部不可能有最热的点（否则它比周围都热，不可能等于周围的平均）。最热和最冷的地方一定在边界上。

一维情形可以帮助建立感觉：$u''=0$ 的解是直线，直线上每一点的值是左右等距两点的平均，最大最小值在端点。高维的调和函数就是“直线”的推广，但丰富得多。满足 $\Delta u=0$ 的函数称为**调和函数**。本节围绕“平均值”这一条主线展开：平均值性质，极值原理，唯一性，最后用 Green 函数把边值问题的解写出来。

# 讲解

## 调和函数及其例子

设 $\Omega\subset\R^n$ 是区域（连通开集）。$\Omega$ 内二阶连续可微且满足 $\Delta u=0$ 的函数称为 $\Omega$ 内的**调和函数**。非齐次的方程 $-\Delta u=f$ 称为 **Poisson 方程**。

- 平面上：一次函数，$x^2-y^2$，$xy$，$e^x\sin y$，极坐标下的 $r^n\cos n\theta$、$r^n\sin n\theta$。
- **径向解**：只依赖 $r=|x|$ 的调和函数满足 $u''+\dfrac{n-1}{r}u'=0$，解得平面上 $u=a\ln r+b$，三维空间中 $u=\dfrac ar+b$。它们在原点有奇性。
- **基本解**：$\Phi(x)=-\dfrac{1}{2\pi}\ln|x|$（$n=2$），$\Phi(x)=\dfrac{1}{4\pi|x|}$（$n=3$）。物理上是位于原点的单位点电荷的电势，形式上 $-\Delta\Phi=\delta$。

## Green 公式

设 $\Omega$ 是边界光滑的有界区域，$n$ 为单位外法向量，$u,v$ 在 $\overline\Omega$ 上足够光滑。对向量场 $v\nabla u$ 用 Gauss 公式（散度定理）得 **Green 第一公式**

$$\int_\Omega\big(v\,\Delta u+\nabla u\cdot\nabla v\big)\,\dd x=\int_{\partial\Omega}v\,\frac{\partial u}{\partial n}\,\dd S.$$

交换 $u,v$ 相减得 **Green 第二公式**

$$\int_\Omega\big(u\,\Delta v-v\,\Delta u\big)\,\dd x=\int_{\partial\Omega}\left(u\frac{\partial v}{\partial n}-v\frac{\partial u}{\partial n}\right)\dd S.$$

在第一公式中取 $v\equiv1$：$\displaystyle\int_\Omega\Delta u\,\dd x=\int_{\partial\Omega}\frac{\partial u}{\partial n}\,\dd S$。所以只要 $u$ 在闭曲面所围的整个区域（连同边界）上调和，穿过这个闭曲面的总通量就为零：流进多少就流出多少。（区域内有奇点时不成立：$\dfrac1r$ 在三维空间中除原点外调和，但向外穿过以原点为心的球面的通量是 $-4\pi$。）

## 平均值性质

**定理** 设 $u$ 在 $\Omega$ 内调和，闭球 $\overline{B_r(x_0)}\subset\Omega$。则 $u(x_0)$ 等于 $u$ 在球面 $\partial B_r(x_0)$ 上的平均值，也等于 $u$ 在球体 $B_r(x_0)$ 上的平均值。平面情形即

$$u(x_0)=\frac{1}{2\pi r}\oint_{\partial B_r(x_0)}u\,\dd s=\frac{1}{\pi r^2}\iint_{B_r(x_0)}u\,\dd A.$$

证明（平面情形）：令 $\varphi(\rho)=\dfrac{1}{2\pi}\displaystyle\int_0^{2\pi}u(x_0+\rho(\cos\theta,\sin\theta))\,\dd\theta$ 为半径 $\rho$ 的圆周上的平均值。对 $\rho$ 求导，被积函数的导数正是法向导数：

$$\varphi'(\rho)=\frac{1}{2\pi\rho}\oint_{\partial B_\rho}\frac{\partial u}{\partial n}\,\dd s=\frac{1}{2\pi\rho}\iint_{B_\rho}\Delta u\,\dd A=0.$$

所以 $\varphi$ 是常数；令 $\rho\to0^+$，由连续性 $\varphi(\rho)\to u(x_0)$。球体平均的公式由圆周平均对半径积分得到。

反过来也对：若连续函数 $u$ 在 $\Omega$ 内对每个闭球都满足平均值性质，则 $u$ 是调和的，而且自动无穷次可微。平均值性质是调和函数的**刻画**。

## 极值原理

**定理（强极值原理）** 设 $u$ 在区域 $\Omega$（连通）内调和。若 $u$ 在 $\Omega$ 内部某点取到最大值（或最小值），则 $u$ 是常数。

**推论（弱极值原理）** 设 $\Omega$ 有界，$u$ 在 $\Omega$ 内调和，在 $\overline\Omega$ 上连续，则

$$\max_{\overline\Omega}u=\max_{\partial\Omega}u,\qquad\min_{\overline\Omega}u=\min_{\partial\Omega}u.$$

强极值原理的证明完全依靠平均值性质（见题库）：若 $u(x_0)=M$ 是最大值，它又等于周围小球上的平均值，而周围的值都不超过 $M$，只能处处等于 $M$；再由连通性把“等于 $M$”传遍整个区域。

## 边值问题及其唯一性

- **Dirichlet 问题**：$\Delta u=0$ 于 $\Omega$ 内，$u=g$ 于 $\partial\Omega$ 上。
- **Neumann 问题**：$\Delta u=0$ 于 $\Omega$ 内，$\dfrac{\partial u}{\partial n}=g$ 于 $\partial\Omega$ 上。

**唯一性与稳定性** 有界区域上 Dirichlet 问题至多有一个解：两个解之差调和且边值为零，由弱极值原理其最大值和最小值都是零。同理，两个解之差的最大模不超过边值之差的最大模，$\max\limits_{\overline\Omega}|u_1-u_2|\le\max\limits_{\partial\Omega}|g_1-g_2|$，所以解连续依赖于边值。

**Neumann 问题的两个特点** (1) 有解的必要条件是 $\displaystyle\int_{\partial\Omega}g\,\dd S=0$（总通量为零）；对 Poisson 方程 $\Delta u=f$ 则是 $\displaystyle\int_\Omega f\,\dd x=\int_{\partial\Omega}g\,\dd S$。(2) 解不唯一，任意两个解相差一个常数：在 Green 第一公式中取 $u=v=w$（两解之差）得 $\displaystyle\int_\Omega|\nabla w|^2\dd x=0$，所以 $w$ 是常数。

**Liouville 定理** 在全空间 $\R^n$ 上有界的调和函数必为常数。

## 圆盘上的 Poisson 公式

对半径为 $a$ 的圆盘上的 Dirichlet 问题，边值 $g(\theta)$ 连续，解为

$$u(r,\theta)=\frac{1}{2\pi}\int_0^{2\pi}\frac{a^2-r^2}{a^2-2ar\cos(\theta-\phi)+r^2}\,g(\phi)\,\dd\phi\qquad(r<a).$$

等价的级数形式：若 $g(\theta)=\dfrac{a_0}{2}+\sum\limits_{n\ge1}(a_n\cos n\theta+b_n\sin n\theta)$ 是 $g$ 的 Fourier 级数，则

$$u(r,\theta)=\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(\frac ra\right)^n\big(a_n\cos n\theta+b_n\sin n\theta\big).$$

每个 Fourier 成分乘上 $(r/a)^n$ 向内延拓，频率越高衰减越快。$r=0$ 时只剩 $\dfrac{a_0}{2}$，即 $g$ 的平均值，与平均值性质一致。积分形式中的核（**Poisson 核**）是正的、对 $\phi$ 的平均为 $1$，所以圆盘内每一点的值都是边值的一个加权平均，只是权重偏向离它近的边界点。

## Green 函数

想把一般区域上的解也写成“边值的加权平均”。对固定的 $x\in\Omega$，取 $h^x(y)$ 为下述问题的解：$h^x$ 关于 $y$ 在 $\Omega$ 内调和，在 $\partial\Omega$ 上 $h^x(y)=\Phi(y-x)$。定义

$$G(x,y)=\Phi(y-x)-h^x(y).$$

$G(x,\cdot)$ 在 $y=x$ 处有基本解那样的奇性，在边界上为零。物理上它是“接地导体空腔内，位于 $x$ 的单位点电荷产生的电势”，$-h^x$ 是导体壁上感应电荷的贡献。

**表示公式** 问题 $-\Delta u=f$ 于 $\Omega$ 内、$u=g$ 于 $\partial\Omega$ 上的解为

$$u(x)=\int_\Omega G(x,y)\,f(y)\,\dd y-\int_{\partial\Omega}g(y)\,\frac{\partial G}{\partial n_y}(x,y)\,\dd S_y.$$

推导是对 $u$ 和 $G(x,\cdot)$ 在挖去 $x$ 附近小球的区域上用 Green 第二公式，再令小球半径趋于零。Green 函数只依赖区域，与数据 $f,g$ 无关；它关于两个变量对称，$G(x,y)=G(y,x)$。

**镜像法** 对称性好的区域可以直接写出 Green 函数。上半空间 $\{x_n>0\}$：把 $x$ 关于边界的镜像点记为 $x^*$，在 $x^*$ 处放一个负电荷，它在上半空间内产生的电势是调和的，并且在边界上恰好抵消 $x$ 处电荷的电势：

$$G(x,y)=\Phi(y-x)-\Phi(y-x^*).$$

```geo
点: p(1,2) q(3,1.2) m(1,-2) l(-1.5,0) r(5,0) f(1,0)
线段: l-r
线段: p-q
虚线: m-q
虚线: p-m
直角: p-f-r
文字: (0.7,2.3) x
文字: (0.6,-2.3) x*
文字: (3.3,1.4) y
文字: (4.4,0.3) 边界
```

当 $y$ 在边界上时，它到 $x$ 和 $x^*$ 的距离相等，所以 $G=0$。对上半平面，由此算出

$$u(x_1,x_2)=\frac{x_2}{\pi}\int_{-\infty}^{+\infty}\frac{g(s)}{(x_1-s)^2+x_2^2}\,\dd s,$$

这是上半平面的 Poisson 公式。球的 Green 函数同样可以用关于球面的反演镜像得到。

# 例题

## 例 1：圆盘上的 Dirichlet 问题

求单位圆盘 $r<1$ 内的调和函数 $u$，使它在边界上满足 $u(1,\theta)=\cos^2\theta$。并求 $u$ 在圆心的值和在闭圆盘上的取值范围。

### 解

**把边值展开成 Fourier 级数。** $\cos^2\theta=\dfrac12+\dfrac12\cos2\theta$，只有常数项和 $n=2$ 的余弦项。

**向内延拓。** 常数项不变，$\cos2\theta$ 项乘 $r^2$：

$$u(r,\theta)=\frac12+\frac{r^2}{2}\cos2\theta=\frac12+\frac{x^2-y^2}{2}.$$

**检验。** $u_{xx}+u_{yy}=1-1=0$；$r=1$ 时 $u=\dfrac12+\dfrac12\cos2\theta=\cos^2\theta$。

**圆心的值。** $u(0)=\dfrac12$，正好是边值 $\cos^2\theta$ 在圆周上的平均值 $\dfrac{1}{2\pi}\displaystyle\int_0^{2\pi}\cos^2\theta\,\dd\theta=\dfrac12$。

**取值范围。** 由极值原理，$u$ 的最大值和最小值在边界上取到，边值 $\cos^2\theta\in[0,1]$，所以 $0\le u\le1$，且在圆盘内部严格有 $0<u<1$（否则由强极值原理 $u$ 为常数）。

## 例 2：环域与球壳上的径向解

(1) 求平面环域 $1<r<2$ 内的调和函数，使 $u|_{r=1}=0$，$u|_{r=2}=1$。(2) 对三维球壳 $1<r<2$ 求解同样的问题。

### 解

边界条件和区域都是旋转对称的，由唯一性，解也是旋转对称的（把解旋转后仍是同一问题的解），所以只需在径向解中找。

**(1) 平面。** 径向调和函数为 $u=a\ln r+b$。$r=1$：$b=0$；$r=2$：$a\ln2=1$。所以

$$u=\frac{\ln r}{\ln2}.$$

**(2) 三维。** 径向调和函数为 $u=\dfrac ar+b$。$r=1$：$a+b=0$；$r=2$：$\dfrac a2+b=1$。解得 $a=-2$，$b=2$，

$$u=2-\frac2r.$$

**比较。** 在中间位置 $r=1.5$ 处，平面解的值是 $\dfrac{\ln1.5}{\ln2}\approx0.585$，三维解的值是 $2-\dfrac43=\dfrac23\approx0.667$，都不等于线性插值的 $0.5$。径向解的形式依赖于维数，这是因为 $\Delta u=u''+\dfrac{n-1}{r}u'$ 中的系数与维数有关。两个解都严格介于边值 $0$ 与 $1$ 之间，符合极值原理。

## 例 3：上半平面的 Poisson 公式

求上半平面 $y>0$ 内有界的调和函数 $u$，使它在边界 $y=0$ 上：$x>0$ 时等于 $1$，$x<0$ 时等于 $0$。

### 解

**代入上半平面的 Poisson 公式。** 边值 $g(s)$ 只在 $s>0$ 时为 $1$：

$$u(x,y)=\frac{y}{\pi}\int_0^{+\infty}\frac{\dd s}{(x-s)^2+y^2}=\frac1\pi\left[\arctan\frac{s-x}{y}\right]_{s=0}^{s=+\infty}=\frac1\pi\left(\frac\pi2+\arctan\frac xy\right).$$

即

$$u(x,y)=\frac12+\frac1\pi\arctan\frac xy.$$

**用极角改写。** 设 $\theta\in(0,\pi)$ 是点 $(x,y)$ 的极角，则 $\arctan\dfrac xy=\dfrac\pi2-\theta$，所以 $u=1-\dfrac\theta\pi$。

**检验。** 极角 $\theta$ 是调和函数（它是 $\ln(x+\mathrm iy)$ 的虚部；也可直接验证 $\arctan\dfrac xy$ 的两个二阶偏导数为 $\mp\dfrac{2xy}{(x^2+y^2)^2}$，和为零）。$\theta\to0^+$（正 $x$ 轴）时 $u\to1$，$\theta\to\pi^-$（负 $x$ 轴）时 $u\to0$。

**解读。** $u$ 在每一点的值等于“从该点看出去，边界上取值为 $1$ 的那一部分所张的视角占 $\pi$ 的比例”。边值在原点有跳跃，但解在上半平面内部处处光滑；等值线是从原点出发的射线。

# 易错点

- **把极值原理用到无界区域或忽略连通性。** 弱极值原理要求区域有界（上半平面内 $u=y$ 调和、边值为零，但不恒为零）；强极值原理要求区域连通。
- **认为调和函数可以在内部取到严格的局部最大值。** 不可能：任何内部局部最大值点附近，函数都是常数。非常数调和函数的临界点只能是鞍点（可以是退化的），如 $x^2-y^2$ 的原点。
- **给 Neumann 问题随意指定边值。** 必须满足相容性条件 $\displaystyle\int_{\partial\Omega}g\,\dd S=0$，否则无解；有解时也只确定到相差一个常数。
- **不同维数的基本解混用。** 平面上是对数 $\ln r$，三维是 $\dfrac1r$。$\dfrac1r$ 在平面上不调和，$\ln r$ 在三维空间中不调和。
- **把 Poisson 公式中 $(r/a)^n$ 的幂次弄错。** $\cos n\theta$ 对应的是 $r^n$，不是 $r$：边值 $\cos2\theta$ 延拓为 $r^2\cos2\theta$。

# 题库

## [choice] 难度1
下列函数中，在整个平面上调和的是

- (x) $u=x^2-y^2$
- ( ) $u=x^2+y^2$
- ( ) $u=x^2y$
- ( ) $u=e^{x+y}$

### 解析
$u=x^2-y^2$：$u_{xx}=2$，$u_{yy}=-2$，和为零。$x^2+y^2$：$\Delta u=4$。$x^2y$：$\Delta u=2y$。$e^{x+y}$：$\Delta u=2e^{x+y}$。调和函数的图像在每一点处，沿两个坐标轴方向要么“一个向上弯、一个向下弯”，要么都不弯，两个二阶导数正好抵消；$x^2+y^2$ 那样的碗形不可能是调和的。

## [tf] 难度2
设 $\Omega$ 是平面上的有界区域（连通开集），$u$ 在 $\Omega$ 内调和且不是常数。则 $u$ 可以在 $\Omega$ 内部的某一点取到它在 $\Omega$ 上的最大值。

= 错

### 解析
这正是强极值原理所排除的情形：区域（连通）内的调和函数若在内部取到最大值，必为常数。原因是平均值性质：最大值点处的值等于周围小圆盘上的平均值，而周围的值都不超过它，只能全都等于它，再由连通性传遍整个区域。

## [fill] 难度2
已知 $u(x,y)=x^2-y^2+3x+5$ 是平面上的调和函数。$u$ 在以点 $(1,2)$ 为圆心、半径为 $7$ 的圆周上的平均值等于 ____

= 5

### 解析
由平均值性质，调和函数在任何圆周上的平均值等于它在圆心的值，与半径无关：$u(1,2)=1-4+3+5=5$。不需要做任何积分。（先验证调和：$u_{xx}+u_{yy}=2-2=0$。）

## [choice] 难度3
设 $u$ 在单位圆盘 $r<1$ 内调和，在闭圆盘上连续，边值为 $u(1,\theta)=\sin\theta+\cos2\theta$。则 $u$ 在极坐标为 $\left(r,\theta\right)=\left(\dfrac12,\dfrac\pi2\right)$ 的点处的值是

- (x) $\dfrac14$
- ( ) $0$
- ( ) $\dfrac34$
- ( ) $\dfrac12$

### 解析
边值已经是 Fourier 级数的形式，$n=1$ 的项乘 $r$，$n=2$ 的项乘 $r^2$：$u(r,\theta)=r\sin\theta+r^2\cos2\theta$（直角坐标下即 $y+x^2-y^2$）。代入 $r=\dfrac12$，$\theta=\dfrac\pi2$：$\dfrac12\cdot1+\dfrac14\cdot(-1)=\dfrac14$。$0$ 是同一方向上边界点的值 $\sin\dfrac\pi2+\cos\pi$（也是把两项都只乘 $r$ 的结果）；$\dfrac34$ 是把 $\cos\pi$ 的符号弄错；$\dfrac12$ 是漏掉了 $r^2\cos2\theta$ 这一项。

## [multi] 难度3
设 $\Omega$ 是边界光滑的有界区域（连通）。下列关于 Laplace 方程边值问题的说法中，正确的有

- (x) Dirichlet 问题（在边界上给定 $u$）的解如果存在，则是唯一的
- ( ) Neumann 问题（在边界上给定 $\dfrac{\partial u}{\partial n}=g$）对任意连续的 $g$ 都有解
- (x) Neumann 问题的任意两个解相差一个常数
- (x) 在整个平面上调和且有界的函数一定是常数

### 解析
Dirichlet 问题的唯一性来自弱极值原理。Neumann 问题有解的必要条件是 $\displaystyle\int_{\partial\Omega}g\,\dd S=\int_\Omega\Delta u\,\dd x=0$，所以并非任意 $g$ 都可以；物理上，稳态时流入区域的总热量必须为零。两个 Neumann 解之差 $w$ 满足 $\displaystyle\int_\Omega|\nabla w|^2\dd x=\int_{\partial\Omega}w\frac{\partial w}{\partial n}\dd S=0$，所以 $w$ 是常数。在整个平面上调和且有界的函数必为常数，这是 Liouville 定理。

## [fill] 难度3
设 $u$ 是平面环域 $1<r<e^2$ 内只依赖于 $r$ 的调和函数，在闭环域上连续，满足 $u|_{r=1}=0$，$u|_{r=e^2}=6$。则 $u$ 在圆周 $r=e$ 上的值为 ____

= 3

### 解析
平面上的径向调和函数是 $u=a\ln r+b$。$r=1$：$b=0$。$r=e^2$：$2a=6$，$a=3$。所以 $u=3\ln r$，在 $r=e$ 处 $u=3$。若误用三维的径向解 $\dfrac ar+b$ 或误以为 $u$ 关于 $r$ 是线性的，都会得到错误的结果。

## [choice] 难度4
在单位圆盘 $\Omega=\{x^2+y^2<1\}$ 上考虑问题：$\Delta u=c$（$c$ 为常数）于 $\Omega$ 内，$\dfrac{\partial u}{\partial n}=1$ 于 $\partial\Omega$ 上。这个问题有解当且仅当 $c$ 等于

- (x) $2$
- ( ) $1$
- ( ) $\pi$
- ( ) $\dfrac12$

### 解析
由散度定理 $\displaystyle\int_\Omega\Delta u\,\dd x=\int_{\partial\Omega}\frac{\partial u}{\partial n}\,\dd s$。左边是 $c\cdot\pi$（圆盘面积为 $\pi$），右边是 $1\cdot2\pi$（周长为 $2\pi$），所以必须 $c=2$。$c=2$ 时确实有解：$u=\dfrac{r^2}{2}=\dfrac{x^2+y^2}{2}$ 满足 $\Delta u=2$，$\dfrac{\partial u}{\partial r}\Big|_{r=1}=1$。物理意义：边界上每单位长度流出 $1$ 的通量，内部必须有总量为 $2\pi$ 的源来补偿。

## [open] 难度4
设 $\Omega\subset\R^2$ 是区域（连通开集），$u$ 在 $\Omega$ 内调和。利用平均值性质证明强极值原理：若存在 $x_0\in\Omega$ 使 $u(x_0)=M=\sup\limits_\Omega u$，则 $u\equiv M$。并由此推出：若 $\Omega$ 有界、$u$ 在 $\overline\Omega$ 上连续，则 $\max\limits_{\overline\Omega}u=\max\limits_{\partial\Omega}u$。

### 解析
**强极值原理。** 令 $A=\{x\in\Omega:u(x)=M\}$。由假设 $x_0\in A$，$A$ 非空。

*$A$ 是 $\Omega$ 中的相对闭集。* $u$ 连续，$A$ 是闭集 $\{M\}$ 的原像。

*$A$ 是开集。* 任取 $x\in A$，取 $r>0$ 使闭圆盘 $\overline{B_r(x)}\subset\Omega$。由平均值性质，

$$M=u(x)=\frac{1}{\pi r^2}\iint_{B_r(x)}u\,\dd A,\qquad\text{即}\qquad\iint_{B_r(x)}\big(M-u\big)\,\dd A=0.$$

被积函数 $M-u$ 连续且非负（$M$ 是上确界），积分为零，所以它在 $B_r(x)$ 上恒为零，即 $B_r(x)\subset A$。

*结论。* $A$ 是连通集 $\Omega$ 的非空、既开又闭的子集，所以 $A=\Omega$，即 $u\equiv M$。

**弱极值原理。** $\overline\Omega$ 是有界闭集，连续函数 $u$ 在其上取到最大值 $M$，设在 $x_0\in\overline\Omega$ 处取到。若 $x_0\in\partial\Omega$，结论成立。若 $x_0\in\Omega$，由强极值原理 $u$ 在 $\Omega$ 内恒等于 $M$，由连续性在 $\partial\Omega$ 上也等于 $M$，结论同样成立。

对最小值，把结论用于 $-u$ 即可。

## [open] 难度5
（Liouville 定理）设 $u$ 在整个平面 $\R^2$ 上调和，且存在常数 $M$ 使 $|u(x)|\le M$ 对所有 $x$ 成立。证明 $u$ 是常数。

### 解析
任取两点 $x,y\in\R^2$，记 $d=|x-y|$。对任意 $R>d$，由（圆盘形式的）平均值性质，

$$u(x)-u(y)=\frac{1}{\pi R^2}\left(\iint_{B_R(x)}u\,\dd A-\iint_{B_R(y)}u\,\dd A\right).$$

两个圆盘的公共部分上的积分相互抵消，只剩下在 $B_R(x)\setminus B_R(y)$ 和 $B_R(y)\setminus B_R(x)$ 上的积分。记这两块的并集（对称差）为 $D$，则

$$|u(x)-u(y)|\le\frac{1}{\pi R^2}\iint_D|u|\,\dd A\le\frac{M\cdot|D|}{\pi R^2},$$

其中 $|D|$ 表示 $D$ 的面积。

**估计 $|D|$。** 由三角不等式，$B_{R-d}(x)\subset B_R(y)\subset B_{R+d}(x)$；又显然 $B_{R-d}(x)\subset B_R(x)\subset B_{R+d}(x)$。所以两个圆盘都夹在 $B_{R-d}(x)$ 与 $B_{R+d}(x)$ 之间，它们的对称差包含在圆环 $B_{R+d}(x)\setminus B_{R-d}(x)$ 中：

$$|D|\le\pi(R+d)^2-\pi(R-d)^2=4\pi Rd.$$

**取极限。** 于是

$$|u(x)-u(y)|\le\frac{M\cdot4\pi Rd}{\pi R^2}=\frac{4Md}{R}.$$

左边与 $R$ 无关，令 $R\to+\infty$ 得 $u(x)=u(y)$。由 $x,y$ 的任意性，$u$ 是常数。

**说明。** 直观上，两个很大的、圆心相距 $d$ 的圆盘几乎完全重合，它们上面的平均值也就几乎相等。证明只用到 $u$ 的有界性和平均值性质。有界的条件不能去掉：$u=x$ 在全平面调和而不是常数。
