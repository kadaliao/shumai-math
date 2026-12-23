---
id: g-dm-riemann
summary: 用黎曼度量在流形上量长度与角度，并由“无挠且与度量相容”唯一确定 Levi-Civita 联络，定义协变导数与平行移动。
---

# 直觉

光滑流形本身是“橡皮做的”：只知道什么叫光滑，不知道什么叫长度、角度、直线。给每个切空间配一个内积，并让它随点光滑变化，橡皮就凝固成了有形状的东西——这就是黎曼度量。有了它，曲线有长度，两点间有距离，区域有体积。同一个环面，既可以带上甜甜圈表面那样有鼓有凹的度量，也可以带上 $\R^2/\Z^2$ 那样处处平坦的度量；流形相同，几何完全不同。

第二个问题更微妙：怎么对向量场求导？求导要做减法 $Y_{q}-Y_p$，可 $Y_q\in T_qM$、$Y_p\in T_pM$ 住在不同的向量空间里，没法相减。我们需要一条规则把相邻点的切空间“连接”起来，这条规则就叫联络。$\R^3$ 中的曲面上有个自然的办法：先在 $\R^3$ 里求导，再把结果投影回切平面。本科微分几何里 Gauss 的发现是，这样得到的导数只依赖第一基本形式。抽象的说法是：任何黎曼流形上，存在唯一一个“无挠、保持内积”的联络——Levi-Civita 联络。

联络给出**平行移动**：沿曲线“不转动地”搬运向量。在平面上这平凡无奇，在球面上却有惊喜：从北极出发，把一个向量沿经线搬到赤道，沿赤道走四分之一圈，再沿经线搬回北极，向量转了 $90^\circ$。平行移动依赖路径，这正是下一节“曲率”的源头。

# 讲解

## 黎曼度量

**定义** 光滑流形 $M$ 上的**黎曼度量**是一个光滑的对称 $(0,2)$ 张量场 $g$，在每点 $p$ 处 $g_p$ 是 $T_pM$ 上的正定内积。记 $\langle v,w\rangle=g_p(v,w)$，$|v|=\sqrt{g_p(v,v)}$。在坐标下

$$g=g_{ij}\,\dd x^i\,\dd x^j,\qquad g_{ij}=g(\partial_i,\partial_j),$$

矩阵 $(g_{ij})$ 对称正定，逆矩阵记作 $(g^{ij})$。（这里 $\dd x^i\,\dd x^j$ 表示对称积，$\dd x^2=\dd x\otimes\dd x$。）

度量带来的基本构造：

- **长度与距离**：分段光滑曲线 $\gamma:[a,b]\to M$ 的长度 $L(\gamma)=\int_a^b|\dot\gamma(t)|\,\dd t$；连通流形上 $d(p,q)=\inf_\gamma L(\gamma)$ 是一个度量，诱导的拓扑就是流形拓扑。
- **等距**：微分同胚 $\phi:(M,g)\to(\tilde M,\tilde g)$ 满足 $\phi^*\tilde g=g$。
- **诱导度量**：若 $F:M\to(\tilde M,\tilde g)$ 是浸入，则 $F^*\tilde g$ 是 $M$ 上的黎曼度量。曲面的第一基本形式就是 $\R^3$ 的欧氏度量的拉回。
- **升降指标**：$g$ 给出同构 $TM\cong T^*M$，$X\mapsto X^\flat=g(X,\cdot)$，逆记作 $\sharp$。分量上 $X_i=g_{ij}X^j$，$\omega^i=g^{ij}\omega_j$。函数的**梯度** $\operatorname{grad}f=(\dd f)^\sharp=g^{ij}\partial_jf\,\partial_i$。
- **体积形式**（定向时）：$\dd V_g=\sqrt{\det(g_{ij})}\,\dd x^1\wedge\cdots\wedge\dd x^n$。

| 空间 | 度量 |
| --- | --- |
| 欧氏空间 $\R^n$ | $\sum_i(\dd x^i)^2$ |
| 球面 $S^2(r)$（余纬 $\varphi$、经度 $\theta$） | $r^2(\dd\varphi^2+\sin^2\varphi\,\dd\theta^2)$ |
| 双曲上半空间 $\mathbb{H}^n=\{x^n>0\}$ | $\dfrac{(\dd x^1)^2+\cdots+(\dd x^n)^2}{(x^n)^2}$ |
| 平坦环面 $\R^n/\Z^n$ | 由 $\R^n$ 的欧氏度量下降 |
| 乘积 $M\times N$ | $g_M\oplus g_N$ |

**命题** 任何光滑流形都有黎曼度量。（在各图卡上取欧氏度量，用单位分解加权求和；正定内积的凸组合仍正定。）

## 联络

**定义** $TM$ 上的（仿射）**联络**是映射 $\nabla:\mathfrak X(M)\times\mathfrak X(M)\to\mathfrak X(M)$，$(X,Y)\mapsto\nabla_XY$，满足

1. 对 $X$ 是 $C^\infty(M)$-线性的：$\nabla_{fX+hX'}Y=f\nabla_XY+h\nabla_{X'}Y$；
2. 对 $Y$ 是 $\R$-线性的；
3. Leibniz 法则：$\nabla_X(fY)=(Xf)Y+f\nabla_XY$。

$\nabla_XY$ 称为 $Y$ 沿 $X$ 的**协变导数**。在坐标标架下定义 **Christoffel 符号** $\nabla_{\partial_i}\partial_j=\Gamma^k_{ij}\partial_k$，则

$$\nabla_XY=\Big(X(Y^k)+\Gamma^k_{ij}X^iY^j\Big)\partial_k.$$

由条件 1，$(\nabla_XY)_p$ 只依赖 $X_p$；但由条件 3，它依赖 $Y$ 在 $p$ 附近（沿 $X_p$ 方向）的值，所以 $\nabla$ 不是张量，$\Gamma^k_{ij}$ 也不是张量的分量（换坐标时多出含二阶导数的非齐次项）。不过两个联络之差 $A(X,Y)=\nabla_XY-\tilde\nabla_XY$ 是 $(1,2)$ 型张量：联络全体构成一个仿射空间。

## Levi-Civita 联络

对黎曼流形 $(M,g)$ 上的联络 $\nabla$，考虑两个条件：

- **与度量相容**：$X\langle Y,Z\rangle=\langle\nabla_XY,Z\rangle+\langle Y,\nabla_XZ\rangle$；
- **无挠**（对称）：$\nabla_XY-\nabla_YX=[X,Y]$，在坐标下即 $\Gamma^k_{ij}=\Gamma^k_{ji}$。

**定理（黎曼几何基本定理）** 黎曼流形上存在唯一的无挠且与度量相容的联络，称为 **Levi-Civita 联络**。它由 **Koszul 公式**给出：

$$2\langle\nabla_XY,Z\rangle=X\langle Y,Z\rangle+Y\langle Z,X\rangle-Z\langle X,Y\rangle-\langle Y,[X,Z]\rangle-\langle Z,[Y,X]\rangle+\langle X,[Z,Y]\rangle.$$

**证明梗概** 唯一性：把相容性条件对 $(X,Y,Z)$ 的三个轮换各写一遍，并用无挠性把 $\nabla_XZ$ 换成 $\nabla_ZX+[X,Z]$ 等，得

$$\begin{aligned}X\langle Y,Z\rangle&=\langle\nabla_XY,Z\rangle+\langle Y,\nabla_ZX\rangle+\langle Y,[X,Z]\rangle,\\Y\langle Z,X\rangle&=\langle\nabla_YZ,X\rangle+\langle Z,\nabla_XY\rangle+\langle Z,[Y,X]\rangle,\\Z\langle X,Y\rangle&=\langle\nabla_ZX,Y\rangle+\langle X,\nabla_YZ\rangle+\langle X,[Z,Y]\rangle.\end{aligned}$$

前两式相加减去第三式，含 $\nabla_ZX$、$\nabla_YZ$ 的项抵消，剩下 $2\langle\nabla_XY,Z\rangle$ 与括号项，即 Koszul 公式；右边不含 $\nabla$，所以 $\nabla$ 唯一。存在性：用 Koszul 公式的右边**定义** $\nabla_XY$（它对 $Z$ 是函数线性的，故确实定义一个向量场），再逐条验证联络公理、相容性与无挠性。

取 $X=\partial_i,Y=\partial_j,Z=\partial_l$（括号全为零）得到坐标公式

$$\Gamma^k_{ij}=\frac12g^{kl}\big(\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij}\big).$$

两点说明：

- **自然性**：等距把 Levi-Civita 联络变成 Levi-Civita 联络（因为它由度量唯一决定）。
- **子流形**：若 $M\subset\R^N$ 带诱导度量，则 $\nabla_XY=(\bar\nabla_XY)^\top$，即先在 $\R^N$ 中按分量求导，再正交投影到 $T_pM$。这正是本科曲面论中的做法，上面的公式与曲面论里的 Christoffel 符号一致。

## 沿曲线的协变导数与平行移动

设 $\gamma:I\to M$ 是光滑曲线，$V$ 是沿 $\gamma$ 的向量场（$V(t)\in T_{\gamma(t)}M$）。**沿 $\gamma$ 的协变导数**为

$$D_tV=\Big(\dot V^k+\Gamma^k_{ij}(\gamma(t))\,\dot\gamma^i\,V^j\Big)\partial_k.$$

若 $V$ 是某个向量场 $Y$ 在曲线上的限制，则 $D_tV=\nabla_{\dot\gamma}Y$。称 $V$ 沿 $\gamma$ **平行**，如果 $D_tV\equiv0$。

这是关于 $V^k(t)$ 的一阶**线性**常微分方程组，所以：

**定理** 对任意 $v\in T_{\gamma(t_0)}M$，存在唯一的沿 $\gamma$ 的平行向量场 $V$ 满足 $V(t_0)=v$，且定义在整个区间 $I$ 上。

由此定义**平行移动** $P^\gamma_{t_0t_1}:T_{\gamma(t_0)}M\to T_{\gamma(t_1)}M$，$v\mapsto V(t_1)$。它是线性同构；对 Levi-Civita 联络（任何与度量相容的联络），它是**线性等距**，因为 $\frac{\dd}{\dd t}\langle V,W\rangle=\langle D_tV,W\rangle+\langle V,D_tW\rangle=0$。

平行移动一般**依赖路径**。沿闭曲线移动一周得到 $T_pM$ 的一个正交变换，称为和乐（holonomy）；欧氏空间里它总是恒等，球面上则不然（例 2）。反过来，联络可由平行移动恢复：

$$\nabla_XY\big|_p=\lim_{t\to0}\frac{(P^\gamma_{0t})^{-1}Y_{\gamma(t)}-Y_p}{t},\qquad\dot\gamma(0)=X_p.$$

这正是直觉中“把相邻的切空间连接起来再做减法”。

## 张量场的协变导数

$\nabla_X$ 可唯一地延拓到所有张量场上，使得它对函数是 $X f$，满足对张量积的 Leibniz 法则并与缩并交换。例如对 $1$-形式和 $(0,2)$ 张量：

$$(\nabla_X\omega)(Y)=X(\omega(Y))-\omega(\nabla_XY),\qquad(\nabla_Xg)(Y,Z)=X\,g(Y,Z)-g(\nabla_XY,Z)-g(Y,\nabla_XZ).$$

于是“与度量相容”等价于 $\nabla g=0$。函数的**Hessian** 是 $\nabla^2f=\nabla\dd f$，$\nabla^2f(X,Y)=X(Yf)-(\nabla_XY)f$；它对称当且仅当联络无挠。Hessian 关于 $g$ 的迹是 **Laplace–Beltrami 算子** $\Delta f=g^{ij}(\partial_i\partial_jf-\Gamma^k_{ij}\partial_kf)$。（这里取“Hessian 的迹”这一符号，在 $\R^n$ 上就是 $\sum_i\partial_i^2f$；Hodge 理论中的 $\Delta=\dd\delta+\delta\dd$ 在函数上与它相差一个负号。）

# 例题

## 例 1：双曲上半平面的 Christoffel 符号

求 $\mathbb{H}^2=\{(x,y):y>0\}$，$g=\dfrac{\dd x^2+\dd y^2}{y^2}$ 的全部 Christoffel 符号。

### 解

$g_{xx}=g_{yy}=y^{-2}$，$g_{xy}=0$，$g^{xx}=g^{yy}=y^2$。度量分量只依赖 $y$，唯一非零的导数是 $\partial_yg_{xx}=\partial_yg_{yy}=-2y^{-3}$。度量是对角的，所以 $\Gamma^k_{ij}=\frac12g^{kk}(\partial_ig_{jk}+\partial_jg_{ik}-\partial_kg_{ij})$（对 $k$ 不求和）。逐个计算：

$$\begin{aligned}\Gamma^x_{xy}=\Gamma^x_{yx}&=\tfrac12g^{xx}\,\partial_yg_{xx}=\tfrac12y^2\cdot(-2y^{-3})=-\frac1y,\\\Gamma^y_{xx}&=\tfrac12g^{yy}\,(-\partial_yg_{xx})=\tfrac12y^2\cdot2y^{-3}=\frac1y,\\\Gamma^y_{yy}&=\tfrac12g^{yy}\,\partial_yg_{yy}=-\frac1y.\end{aligned}$$

其余的 $\Gamma^x_{xx}$、$\Gamma^x_{yy}$、$\Gamma^y_{xy}$ 都只涉及对 $x$ 的导数或 $g_{xy}$ 的导数，等于零。

结论：$\Gamma^x_{xy}=\Gamma^x_{yx}=-\dfrac1y$，$\Gamma^y_{xx}=\dfrac1y$，$\Gamma^y_{yy}=-\dfrac1y$，其余为零。

## 例 2：球面上沿纬线的平行移动

在单位球面 $g=\dd\varphi^2+\sin^2\varphi\,\dd\theta^2$ 上，把一个切向量沿余纬度为 $\varphi_0$ 的纬线 $\gamma(t)=(\varphi_0,t)$，$t\in[0,2\pi]$ 平行移动一周。求它转过的角度。

### 解

**Christoffel 符号。** 只有 $g_{\theta\theta}=\sin^2\varphi$ 依赖坐标，非零的符号是

$$\Gamma^\varphi_{\theta\theta}=-\tfrac12\partial_\varphi(\sin^2\varphi)=-\sin\varphi\cos\varphi,\qquad\Gamma^\theta_{\varphi\theta}=\Gamma^\theta_{\theta\varphi}=\frac{1}{2\sin^2\varphi}\partial_\varphi(\sin^2\varphi)=\cot\varphi.$$

**平行方程。** $\dot\gamma=(0,1)$，$D_tV=0$ 写成分量：

$$\dot V^\varphi-\sin\varphi_0\cos\varphi_0\,V^\theta=0,\qquad\dot V^\theta+\cot\varphi_0\,V^\varphi=0.$$

**换成单位正交标架。** $e_\varphi=\partial_\varphi$，$e_\theta=\partial_\theta/\sin\varphi_0$ 是沿纬线的单位正交标架，$V=a\,e_\varphi+b\,e_\theta$，其中 $a=V^\varphi$，$b=\sin\varphi_0\,V^\theta$。方程变为

$$\dot a=\cos\varphi_0\,b,\qquad\dot b=-\cos\varphi_0\,a.$$

即 $(a+ib)'=-i\cos\varphi_0\,(a+ib)$，解为 $a+ib=e^{-i\cos\varphi_0\,t}(a_0+ib_0)$：向量相对于标架 $(e_\varphi,e_\theta)$ 以角速度 $\cos\varphi_0$ 匀速转动，长度不变（平行移动是等距）。

**结论。** $t=2\pi$ 时标架回到原位，向量相对初始位置转过了角度 $2\pi\cos\varphi_0$。

检验：在赤道 $\varphi_0=\frac\pi2$ 上转角为 $0$——赤道是测地线，切向量 $e_\theta$ 自己就是平行的。纬线越靠近极点，$\cos\varphi_0\to1$，转角趋于 $2\pi$，即几乎不转——小圈上的平行移动接近平面情形。转角与 $2\pi$ 的差 $2\pi(1-\cos\varphi_0)$ 恰好是纬线所围球冠的面积，这不是巧合（Gauss–Bonnet 定理）。

# 易错点

- 把 Christoffel 符号当作张量分量。欧氏平面在直角坐标下 $\Gamma=0$，在极坐标下 $\Gamma^r_{\theta\theta}=-r\ne0$；张量不可能在一个坐标系里为零、在另一个里非零。
- 把 Leibniz 法则写成对两个变元都函数线性。$\nabla_{fX}Y=f\nabla_XY$ 成立，$\nabla_X(fY)=f\nabla_XY$ 不成立，后者少了 $(Xf)Y$。
- 认为“无挠”就能唯一确定联络。无挠联络有很多（加上任何对称的 $(1,2)$ 张量仍无挠），与度量相容的联络也有很多；两个条件合起来才唯一。
- 认为平行移动与路径无关，或沿闭曲线回来必定复原。这只在平坦空间成立；球面上沿纬线一周转过 $2\pi\cos\varphi_0$。
- 计算 $\Gamma^k_{ij}$ 时把公式里的负号项放错。$\Gamma^k_{ij}=\frac12g^{kl}(\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij})$：对“被升起来的指标 $l$”求导的那一项带负号。

# 题库

## [choice] 难度2
在黎曼流形上，Levi-Civita 联络是由下列哪一组条件唯一确定的联络？

- (x) 无挠，且与度量相容
- ( ) 无挠，且曲率为零
- ( ) 与度量相容，且在某个坐标系里 $\Gamma^k_{ij}=0$
- ( ) 无挠，且 $\Gamma^k_{ij}=\Gamma^k_{ji}$

### 解析
黎曼几何基本定理：无挠（$\nabla_XY-\nabla_YX=[X,Y]$）加与度量相容（$\nabla g=0$）唯一确定一个联络，由 Koszul 公式给出。“$\Gamma^k_{ij}=\Gamma^k_{ji}$”只是无挠条件的坐标写法，没有增加信息；曲率为零或 $\Gamma$ 在某坐标系为零一般根本做不到（如球面）。

## [tf] 难度2
Levi-Civita 联络的 Christoffel 符号 $\Gamma^k_{ij}$ 是一个 $(1,2)$ 型张量场的分量。

= 错

### 解析
联络对第二个变元满足 Leibniz 法则而不是函数线性，所以不是张量；换坐标时 $\Gamma$ 的变换律多出一项含坐标变换二阶导数的非齐次项。具体例子：欧氏平面在直角坐标下 $\Gamma\equiv0$，在极坐标下 $\Gamma^r_{\theta\theta}=-r$。两个联络的**差**才是张量。

## [fill] 难度2
双曲上半平面 $g=\dfrac{\dd x^2+\dd y^2}{y^2}$ 上，Christoffel 符号 $\Gamma^y_{xx}$ 在点 $(0,2)$ 处的值是 ____。

= 1/2

### 解析
$\Gamma^y_{xx}=\frac12g^{yy}(\partial_xg_{xy}+\partial_xg_{xy}-\partial_yg_{xx})=\frac12y^2\cdot(2y^{-3})=\frac1y$。在 $y=2$ 处为 $\frac12$。注意符号：$-\partial_yg_{xx}=+2y^{-3}$，所以结果为正；$\Gamma^x_{xy}$ 和 $\Gamma^y_{yy}$ 才是 $-\frac1y$。

## [fill] 难度3
欧氏平面在极坐标下的度量是 $g=\dd r^2+r^2\,\dd\theta^2$。Christoffel 符号 $\Gamma^r_{\theta\theta}$ 在 $r=3$ 处的值是 ____。

= -3

### 解析
$g_{rr}=1$，$g_{\theta\theta}=r^2$。$\Gamma^r_{\theta\theta}=\frac12g^{rr}(2\partial_\theta g_{\theta r}-\partial_rg_{\theta\theta})=-\frac12\cdot2r=-r$，在 $r=3$ 处为 $-3$。另一个非零符号是 $\Gamma^\theta_{r\theta}=\frac1r$。空间是平坦的，但曲线坐标下 $\Gamma$ 并不为零。

## [tf] 难度3
在任意黎曼流形上，把一个切向量沿一条闭曲线平行移动一周（用 Levi-Civita 联络），得到的向量一定与原向量相同。

= 错

### 解析
平行移动保持长度，但一般会转动方向。单位球面上沿余纬 $\varphi_0$ 的纬线一周，向量转过 $2\pi\cos\varphi_0$；例如 $\varphi_0=\frac\pi3$ 时恰好反向。只有平坦流形上（且曲线可缩时）才保证复原。这种“回不来”正是曲率的表现。

## [choice] 难度4
在单位球面上，把一个切向量沿余纬度 $\varphi_0=\dfrac\pi3$（北纬 $30^\circ$）的纬线平行移动一周。回到起点时，它与初始向量的夹角是

- ( ) $0$
- ( ) $\dfrac\pi2$
- (x) $\pi$
- ( ) $\dfrac{2\pi}3$

### 解析
由例 2，沿余纬 $\varphi_0$ 的纬线一周，向量相对初始位置转过 $2\pi\cos\varphi_0=2\pi\cdot\frac12=\pi$，即恰好反向。等价的算法：转角（模 $2\pi$）等于纬线所围球冠的面积 $2\pi(1-\cos\varphi_0)=\pi$。选 $0$ 是误以为平行移动与路径无关。

## [multi] 难度3
设 $\nabla$ 是黎曼流形 $(M,g)$ 的 Levi-Civita 联络，$f\in C^\infty(M)$。下列说法正确的有

- (x) $\nabla_{fX}Y=f\,\nabla_XY$
- ( ) $\nabla_X(fY)=f\,\nabla_XY$
- (x) 若 $\tilde\nabla$ 是 $M$ 上另一个联络，则 $(X,Y)\mapsto\nabla_XY-\tilde\nabla_XY$ 是 $(1,2)$ 型张量场
- (x) 沿任意曲线的平行移动保持向量的内积
- ( ) $M$ 上无挠的联络只有 $\nabla$ 一个

### 解析
联络对下标变元函数线性，对被求导的变元满足 Leibniz 法则 $\nabla_X(fY)=(Xf)Y+f\nabla_XY$，所以 $\nabla_{fX}Y=f\,\nabla_XY$ 成立，而 $\nabla_X(fY)=f\,\nabla_XY$ 漏掉了 $(Xf)Y$。两个联络相减时 $(Xf)Y$ 项抵消，差是函数双线性的，故为张量。与度量相容推出 $\frac{\dd}{\dd t}\langle V,W\rangle=0$ 对平行的 $V,W$ 成立。“无挠的联络只有 $\nabla$ 一个”不对：给 $\nabla$ 加上任何对称的 $(1,2)$ 张量 $S(X,Y)=S(Y,X)$ 仍是无挠联络，唯一性需要同时要求与度量相容。

## [open] 难度3
设 $\nabla$ 与黎曼度量相容，$V,W$ 是沿曲线 $\gamma$ 的平行向量场。证明 $\langle V,W\rangle$ 沿 $\gamma$ 为常数，从而平行移动 $P^\gamma_{t_0t_1}$ 是线性等距。

### 解析
先说明相容性对沿曲线的向量场也成立：$\frac{\dd}{\dd t}\langle V,W\rangle=\langle D_tV,W\rangle+\langle V,D_tW\rangle$。在坐标下，左边为

$$\frac{\dd}{\dd t}\big(g_{ij}V^iW^j\big)=\partial_kg_{ij}\,\dot\gamma^kV^iW^j+g_{ij}\dot V^iW^j+g_{ij}V^i\dot W^j.$$

右边为 $g_{ij}(\dot V^i+\Gamma^i_{kl}\dot\gamma^kV^l)W^j+g_{ij}V^i(\dot W^j+\Gamma^j_{kl}\dot\gamma^kW^l)$。两边之差是 $\big(\partial_kg_{ij}-g_{lj}\Gamma^l_{ki}-g_{il}\Gamma^l_{kj}\big)\dot\gamma^kV^iW^j$，括号内正是相容性条件 $\partial_k\langle\partial_i,\partial_j\rangle=\langle\nabla_{\partial_k}\partial_i,\partial_j\rangle+\langle\partial_i,\nabla_{\partial_k}\partial_j\rangle$ 两边之差，等于零。

于是若 $D_tV=D_tW=0$，则 $\frac{\dd}{\dd t}\langle V,W\rangle=0$，$\langle V,W\rangle$ 为常数。

平行移动 $P=P^\gamma_{t_0t_1}$ 把 $v,w\in T_{\gamma(t_0)}M$ 送到以它们为初值的平行向量场在 $t_1$ 处的值，故 $\langle Pv,Pw\rangle=\langle v,w\rangle$。平行方程是线性的，解对初值线性依赖，所以 $P$ 是线性映射；保持内积的线性映射是单射，而两个切空间维数相同，故 $P$ 是线性等距同构。

## [open] 难度4
(1) 证明任何光滑流形上都存在黎曼度量。(2) 解释为什么同样的论证不能用来构造 Lorentz 度量（符号差为 $(-,+,\dots,+)$ 的非退化对称 $(0,2)$ 张量场）。

### 解析
**(1)** 取图册 $\{(U_\alpha,\varphi_\alpha)\}$ 及从属于它的光滑单位分解 $\{\psi_\alpha\}$。在每个 $U_\alpha$ 上令 $g_\alpha=\varphi_\alpha^*g_{\mathrm{euc}}$（欧氏度量的拉回），它是 $U_\alpha$ 上的黎曼度量。定义

$$g=\sum_\alpha\psi_\alpha\,g_\alpha,$$

其中 $\psi_\alpha g_\alpha$ 在 $U_\alpha$ 外理解为零。由局部有限性，每点附近这是有限和，故 $g$ 是光滑对称 $(0,2)$ 张量场。正定性：对 $0\ne v\in T_pM$，

$$g_p(v,v)=\sum_\alpha\psi_\alpha(p)\,g_\alpha(v,v).$$

每一项都 $\ge0$；因为 $\sum_\alpha\psi_\alpha(p)=1$，至少有一个 $\psi_\alpha(p)>0$，对应的项 $\psi_\alpha(p)g_\alpha(v,v)>0$。所以 $g_p(v,v)>0$。

**(2)** 上面的论证用到的关键事实是：正定内积全体构成**凸集**，非负系数的凸组合保持正定。符号差为 $(-,+,\dots,+)$ 的双线性型全体不是凸集：在 $\R^2$ 上，$-\dd x^2+\dd y^2$ 与 $\dd x^2-\dd y^2$ 都是 Lorentz 型，它们的平均是 $0$，退化。所以用单位分解拼接后非退化性和符号差都可能被破坏。

事实上这不只是证明方法的问题：Lorentz 度量的存在等价于存在处处非零的方向场（类时方向），对紧流形要求 Euler 示性数为零，例如 $S^2$ 上就没有 Lorentz 度量。
