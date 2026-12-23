---
id: u-dg-geodesic
summary: 测地线是曲面上“不拐弯”的曲线：测地曲率为零，满足二阶常微分方程，并且在局部上是最短路径。
---

# 直觉

从北京飞往纽约的航班并不沿着纬线向东飞，而是先向北，擦过北极附近再南下。在常见的地图上这条航线是一道大弧，看起来绕了远路，其实它是球面上最短的路线：一段大圆弧。大圆就是球面上的“直线”。

曲面上的“直线”应当怎样定义？有两个出发点。

**最直。** 设想一只蚂蚁在曲面上爬，它始终笔直向前，从不向左或向右转。蚂蚁的路径在空间中当然是弯的（曲面本身是弯的，它不得不跟着弯），但这种弯曲完全是曲面强加的，在曲面之内它没有拐弯。把加速度分解成“垂直于曲面”和“切于曲面”两部分，蚂蚁感觉到的转弯是切向的那部分。切向部分为零的曲线叫**测地线**。一个动手的判别法：把一条窄而直的胶带平整地贴在曲面上，胶带的中线就是测地线。

**最短。** 在曲面上拉紧一根橡皮筋，它会停在最短的路径上。

这两种想法得到同一类曲线，但有一个重要的区别：最直是逐点的性质，最短是整体的性质。测地线总是“最直”的，却只在足够短的一段上保证“最短”。大圆上的优弧是测地线，但显然不是最短路径。

# 讲解

## 测地曲率

设 $S$ 是取定了单位法向量场 $\mathbf n$ 的曲面，$\alpha(s)$ 是 $S$ 上的弧长参数曲线。在曲线的每一点取三个互相垂直的单位向量

$$T=\alpha',\qquad V=\mathbf n\times T,\qquad\mathbf n,$$

其中 $V$ 切于曲面且垂直于曲线，指向曲线前进方向的“左侧”。因为 $\alpha''\perp T$，加速度可以分解为

$$\alpha''=\kappa_g\,V+\kappa_n\,\mathbf n.$$

- $\kappa_n=\alpha''\cdot\mathbf n$ 是**法曲率**，由曲面和切方向决定，曲线别无选择；
- $\kappa_g=\alpha''\cdot(\mathbf n\times\alpha')$ 称为**测地曲率**，是曲线在曲面之内的弯曲。

由勾股定理，曲线作为空间曲线的曲率满足

$$\kappa^2=\kappa_g^2+\kappa_n^2.$$

平面上 $\kappa_n=0$，测地曲率就是平面曲线的带符号曲率。可以证明 $\kappa_g$ 只依赖第一基本形式和定向，是内蕴量；改变定向（或曲线的方向）时 $\kappa_g$ 变号。

## 测地线

> **定义** 曲面 $S$ 上的参数曲线 $\gamma(t)$ 称为**测地线**，如果它的加速度处处垂直于曲面：$\gamma''(t)\perp T_{\gamma(t)}S$。

- 测地线的速率是常数：$(|\gamma'|^2)'=2\gamma'\cdot\gamma''=0$，因为 $\gamma'$ 是切向量而 $\gamma''$ 是法向量。
- 对弧长参数曲线，测地线等价于 $\kappa_g\equiv0$；在 $\kappa\ne0$ 的点，又等价于曲线的主法向量 $N$ 与曲面的法向量 $\mathbf n$ 平行。
- 力学解释：被约束在光滑曲面上、不受其他外力的质点沿测地线匀速运动，因为约束力垂直于曲面。

**基本例子**

- 平面上的测地线是匀速直线。
- 曲面上若含有一条直线，匀速走过它时 $\gamma''=0$，所以它是测地线。马鞍面 $z=xy$ 上的两族直线、正螺面的直母线都是测地线。
- 球面上的大圆是测地线（例 1）。
- 若曲面关于某个平面对称并与它横截相交，交线（按弧长参数化）是测地线：由对称性，加速度和曲面法向量都落在对称平面内，而加速度又垂直于曲线，只能沿法向。旋转曲面的经线属于这种情形。

## 测地线方程

设 $\gamma(t)=\mathbf x(u(t),v(t))$。求导两次并用 Gauss 公式把 $\mathbf x_{uu},\mathbf x_{uv},\mathbf x_{vv}$ 展开，令切向分量为零，得到**测地线方程**

$$\begin{aligned}u''+\Gamma^1_{11}u'^2+2\Gamma^1_{12}u'v'+\Gamma^1_{22}v'^2&=0,\\v''+\Gamma^2_{11}u'^2+2\Gamma^2_{12}u'v'+\Gamma^2_{22}v'^2&=0.\end{aligned}$$

这是关于 $(u(t),v(t))$ 的二阶常微分方程组，系数只含 Christoffel 符号。由此得到两个基本结论。

> **定理（存在唯一性）** 对曲面上任一点 $p$ 和任一切向量 $w\in T_pS$，存在唯一的测地线 $\gamma$ 满足 $\gamma(0)=p$，$\gamma'(0)=w$（定义在 $0$ 附近的某个区间上）。

这是常微分方程解的存在唯一性定理的直接推论：过每一点、沿每个方向恰有一条测地线，正如平面上过一点沿一个方向恰有一条直线。

> **定理（内蕴性）** 测地线由第一基本形式决定；局部等距把测地线映成测地线。

等价的另一种写法在计算中常常更方便：

$$\frac{\dd}{\dd t}(Eu'+Fv')=\tfrac12\left(E_uu'^2+2F_uu'v'+G_uv'^2\right),\qquad\frac{\dd}{\dd t}(Fu'+Gv')=\tfrac12\left(E_vu'^2+2F_vu'v'+G_vv'^2\right).$$

它们分别来自 $\gamma''\cdot\mathbf x_u=0$ 和 $\gamma''\cdot\mathbf x_v=0$。由此立刻看出：**若 $E,F,G$ 都不依赖 $u$，则 $Eu'+Fv'$ 沿测地线守恒。**

## 旋转曲面与 Clairaut 关系

对旋转曲面 $\mathbf x(u,v)=(f(v)\cos u,f(v)\sin u,g(v))$，$E=f^2$，$F=0$，$G=f'^2+g'^2$ 都与 $u$ 无关，于是 $f^2u'$ 守恒。

> **定理（Clairaut 关系）** 设 $\gamma$ 是旋转曲面上的弧长参数测地线，$r$ 是 $\gamma$ 上的点到旋转轴的距离，$\theta$ 是 $\gamma$ 与所过纬线圆的夹角。则沿 $\gamma$
> $$r\cos\theta=\text{常数}.$$

推论：

- 经线（$\theta=\frac\pi2$，常数为 $0$）总是测地线；
- 纬线圆 $v=v_0$ 是测地线当且仅当 $f'(v_0)=0$，即该处母线的切线平行于旋转轴（球面的赤道、环面的最外圈与最内圈）；
- 常数 $c\ne0$ 的测地线永远留在 $r\ge|c|$ 的区域内。

Clairaut 关系在力学上就是绕旋转轴的角动量守恒。

## 最短性

> **定理** (1) 若曲面上一条正则曲线是连接其两个端点的所有分段光滑曲线中最短的，则它（按弧长参数化后）是测地线。
>
> (2) 每一点 $p\in S$ 有一个邻域 $U$，使得对任意 $q\in U$，在 $U$ 内有唯一一条连接 $p,q$ 的测地线，并且它是 $S$ 上连接 $p,q$ 的最短曲线。

**证明思路** (1) 是变分法：把曲线沿 $V$ 方向做小的扰动 $\varepsilon\,h(s)V$（两端固定），长度的一阶变化率是 $-\int\kappa_g\,h\,\dd s$。若某处 $\kappa_g\ne0$，取 $h$ 与 $\kappa_g$ 同号就能把曲线变短，所以最短曲线必须 $\kappa_g\equiv0$。

(2) 以 $p$ 为中心取**测地极坐标** $(r,\theta)$：沿从 $p$ 出发、方向角为 $\theta$ 的测地线走过弧长 $r$ 到达的点。Gauss 引理说，在这组坐标下 $\dd s^2=\dd r^2+G(r,\theta)\,\dd\theta^2$，即径向测地线与测地圆正交。于是对 $U$ 内从 $p$ 到 $q=(r_0,\theta_0)$ 的任何曲线，

$$L=\int\sqrt{r'^2+G\,\theta'^2}\ \dd t\ \ge\int|r'|\,\dd t\ \ge r_0,$$

等号当且仅当 $\theta$ 不变且 $r$ 单调，即曲线就是径向测地线。离开 $U$ 的曲线更长。

**“局部”二字不能去掉。** 球面上不是对径点的两点由两段大圆弧相连，都是测地线，只有劣弧最短；圆柱面上两点之间有无穷多条测地线（例 2）。

在测地极坐标下 $K=-\dfrac{(\sqrt G)_{rr}}{\sqrt G}$，由此可得半径 $r$ 的测地圆周长 $C(r)=2\pi r-\dfrac\pi3K(p)\,r^3+\cdots$。曲面上的生物可以通过比较小圆的周长与 $2\pi r$ 来测量曲率：$K>0$ 时周长偏小，$K<0$ 时偏大。

# 例题

## 例 1：球面上的测地线与纬线圆的测地曲率

在半径 $R$ 的球面上（取外法向 $\mathbf n=\frac{\mathbf x}{R}$），证明测地线恰好是大圆，并求余纬为 $\theta_0$ 的纬线圆的测地曲率。

### 解

**大圆是测地线。** 取互相垂直的单位向量 $e_1,e_2$，大圆为 $\alpha(s)=R\left(\cos\frac sR\,e_1+\sin\frac sR\,e_2\right)$，$|\alpha'|=1$，

$$\alpha''=-\frac1{R^2}\alpha=-\frac1R\,\mathbf n.$$

加速度沿法向，所以是测地线。

**没有别的测地线。** 过球面上任一点 $p$、沿任一切方向 $w$，都有一个大圆（$p$ 与 $w$ 张成的过球心的平面截出）。由唯一性定理，过 $p$ 沿 $w$ 的测地线就是它。

**纬线圆。** 记 $\rho=R\sin\theta_0$，$\phi=\frac s\rho$，

$$\alpha(s)=(\rho\cos\phi,\ \rho\sin\phi,\ R\cos\theta_0),\qquad T=(-\sin\phi,\cos\phi,0),\qquad\alpha''=-\frac1\rho(\cos\phi,\sin\phi,0).$$

法向量 $\mathbf n=(\sin\theta_0\cos\phi,\ \sin\theta_0\sin\phi,\ \cos\theta_0)$，于是

$$V=\mathbf n\times T=(-\cos\theta_0\cos\phi,\ -\cos\theta_0\sin\phi,\ \sin\theta_0).$$

$$\kappa_n=\alpha''\cdot\mathbf n=-\frac{\sin\theta_0}{\rho}=-\frac1R,\qquad\kappa_g=\alpha''\cdot V=\frac{\cos\theta_0}{\rho}=\frac{\cot\theta_0}{R}.$$

检验：$\kappa_g^2+\kappa_n^2=\dfrac{\cos^2\theta_0+\sin^2\theta_0}{R^2\sin^2\theta_0}=\dfrac1{\rho^2}=\kappa^2$。

$\kappa_g=0$ 当且仅当 $\theta_0=\frac\pi2$：纬线圆中只有赤道是测地线。北半球的纬线圆（自西向东走）$\kappa_g>0$，一直在向左（向北极一侧）转弯；越靠近极点转得越急。

## 例 2：圆柱面上的测地线

求单位圆柱面 $x^2+y^2=1$ 上的全部测地线，并求连接 $p=(1,0,0)$ 与 $q=(1,0,3)$ 的所有测地线的长度。

### 解

映射 $\varphi(s,t)=(\cos s,\sin s,t)$ 是平面到圆柱面的局部等距（$E=G=1$，$F=0$）。局部等距把测地线映成测地线，所以圆柱面上的测地线正是平面直线的像：

- 竖直线 $s=s_0$ 的像是直母线；
- 水平线 $t=t_0$ 的像是圆；
- 斜线 $t=bs+c$ 的像是圆柱螺旋线 $(\cos s,\sin s,bs+c)$。

直接验证螺旋线：$\gamma(s)=(\cos s,\sin s,bs)$，$\gamma''=-(\cos s,\sin s,0)$，正好沿圆柱面的法向。

**连接 $p,q$ 的测地线。** $p=\varphi(0,0)$。$q$ 在平面上有无穷多个原像 $(2\pi k,3)$，$k\in\Z$。从 $(0,0)$ 到每个原像的线段都给出一条从 $p$ 到 $q$ 的测地线，它绕圆柱 $|k|$ 圈：

```geo
点: P(0,0) Q(0,3) Q1(6.28,3) Q2(-6.28,3) a(-7.5,0) b(7.5,0) c(-7.5,3) d(7.5,3)
虚线: a-b c-d
线段: P-Q P-Q1 P-Q2
文字: (0.9,1.5) k=0
文字: (4.2,1.5) k=1
文字: (-4.2,1.5) k=-1
```

长度为

$$L_k=\sqrt{(2\pi k)^2+9},\qquad k=0,\pm1,\pm2,\dots$$

$k=0$ 是直母线上的线段，长 $3$，是最短的；$k=\pm1$ 是绕一圈的螺旋线，长 $\sqrt{4\pi^2+9}\approx6.96$。它们都是测地线，但只有一条是最短路径。

## 例 3：用守恒量解测地线方程

平面在极坐标下 $\dd s^2=\dd r^2+r^2\,\dd\theta^2$。写出测地线方程并解出所有不过原点的测地线。

### 解

$u=r$，$v=\theta$，$E=1$，$F=0$，$G=r^2$。用第二种写法：

$$\frac{\dd}{\dd s}(r')=\tfrac12G_r\,\theta'^2=r\,\theta'^2,\qquad\frac{\dd}{\dd s}(r^2\theta')=0.$$

（与 Christoffel 符号 $\Gamma^1_{22}=-r$、$\Gamma^2_{12}=\frac1r$ 给出的 $r''-r\theta'^2=0$、$\theta''+\frac2rr'\theta'=0$ 一致。）

第二式给出守恒量 $r^2\theta'=c$。取弧长参数，$r'^2+r^2\theta'^2=1$，代入得

$$r'^2=1-\frac{c^2}{r^2}.$$

所以 $r\ge|c|$。设 $c>0$，把 $s=0$ 取在 $r$ 最小处，解得 $r=\sqrt{c^2+s^2}$（验证：$r'=\frac sr$，$r'^2=\frac{s^2}{r^2}=1-\frac{c^2}{r^2}$）。再由 $\theta'=\dfrac{c}{c^2+s^2}$ 积分得 $\theta=\theta_0+\arctan\dfrac sc$。于是

$$r\cos(\theta-\theta_0)=\sqrt{c^2+s^2}\cdot\frac{c}{\sqrt{c^2+s^2}}=c.$$

这是到原点距离为 $c$ 的直线的极坐标方程。测地线方程解出来的正是直线，守恒量 $c$ 是直线到原点的距离。把平面看成绕过原点的法线旋转而成的旋转曲面，设直线与圆周 $r=$ 常数的夹角为 $\psi$，则 $\cos\psi=r\theta'$，守恒量 $r^2\theta'=r\cos\psi$ 正是 Clairaut 常数。

# 易错点

- 把测地线等同于最短路径。测地线只在足够短的一段上保证最短；球面上的优弧、圆柱面上多绕几圈的螺旋线都是测地线但不是最短的。
- 认为纬线圆是测地线。除赤道外，纬线圆所在平面不过球心，主法向量指向小圆圆心而不是球心，$\kappa_g=\frac{\cot\theta_0}{R}\ne0$。
- 认为测地线在空间中是直的。测地线只是 $\kappa_g=0$，它的空间曲率 $\kappa=|\kappa_n|$ 一般不为零，大圆的曲率是 $\frac1R$。
- 忽略参数化。测地线方程要求匀速参数；同一条大圆若以变速走过，就不满足方程（加速度有了切向分量）。
- 把 Clairaut 关系当成充分条件。纬线圆上 $r\cos\theta=r$ 也是常数，但它一般不是测地线；Clairaut 关系只是测地线的必要条件。

# 题库

## [tf] 难度1
球面上除赤道以外的纬线圆也是测地线。

= 错

### 解析
测地线的主法向量必须与曲面法向量平行。纬线圆的主法向量指向它自己的圆心（在地轴上），球面的法向量则指向球心，除赤道外两者不平行。定量地，余纬 $\theta_0$ 的纬线圆有 $\kappa_g=\dfrac{\cot\theta_0}{R}$，只在 $\theta_0=\dfrac\pi2$ 时为零。球面上的测地线只有大圆。

## [tf] 难度2
曲面上连接两点的测地线，一定是这两点之间在曲面上的最短曲线。

= 错

### 解析
测地线只保证局部最短。球面上两点（非对径点）被大圆分成优弧和劣弧，两段都是测地线，优弧不是最短的。圆柱面上同一条母线上的两点之间，除了直线段，还有绕圆柱任意多圈的螺旋线，它们都是测地线。

## [choice] 难度2
单位球面上北纬 $60^\circ$ 的纬线圆，其测地曲率的绝对值是

- (x) $\sqrt3$
- ( ) $2$
- ( ) $\dfrac{\sqrt3}{3}$
- ( ) $\dfrac12$

### 解析
北纬 $60^\circ$ 的纬线圆半径为 $\cos60^\circ=\dfrac12$，空间曲率 $\kappa=2$。单位球面上任何方向的法曲率绝对值都是 $1$。由 $\kappa^2=\kappa_g^2+\kappa_n^2$ 得 $\kappa_g^2=4-1=3$，$|\kappa_g|=\sqrt3$。用公式 $\cot\theta_0$ 时要代余纬 $\theta_0=30^\circ$；误代 $60^\circ$ 得 $\dfrac{\sqrt3}3$。$2$ 是空间曲率，$\dfrac12$ 是圆的半径。

## [fill] 难度3
单位球面上的一条曲线在某点处的曲率为 $\dfrac53$，则它在该点的测地曲率的绝对值是 ____

= 4/3

### 解析
单位球面上每一点、每个方向的法曲率绝对值都是 $1$（法截线都是大圆）。由 $\kappa^2=\kappa_g^2+\kappa_n^2$ 得 $\kappa_g^2=\dfrac{25}{9}-1=\dfrac{16}{9}$，$|\kappa_g|=\dfrac43$。

## [multi] 难度3
在圆柱面 $x^2+y^2=1$ 上，下列曲线（匀速参数化后）中是测地线的有

- (x) 平行于轴的直母线
- (x) 垂直于轴的平面截出的圆
- (x) 圆柱螺旋线 $(\cos t,\ \sin t,\ 2t)$
- ( ) 平面 $z=x$ 截出的椭圆

### 解析
把圆柱面沿一条母线剪开摊平是局部等距，测地线对应平面上的直线。直母线对应竖直线，圆对应水平线，螺旋线对应斜线，都是测地线。平面 $z=x$ 截出的椭圆在摊平后是曲线 $t=\cos s$（余弦曲线），不是直线，所以不是测地线。也可以直接看：椭圆的主法向量在平面 $z=x$ 内，一般不指向圆柱的轴。

## [choice] 难度3
环面 $\mathbf x(u,v)=((R+r\cos v)\cos u,\ (R+r\cos v)\sin u,\ r\sin v)$ 的纬线圆 $v=v_0$ 中，是测地线的有

- ( ) 只有最外圈 $v_0=0$
- (x) 最外圈 $v_0=0$ 和最内圈 $v_0=\pi$
- ( ) 顶圆 $v_0=\dfrac\pi2$ 和底圆 $v_0=\dfrac{3\pi}2$
- ( ) 所有纬线圆

### 解析
旋转曲面的纬线圆是测地线当且仅当该处 $f'(v_0)=0$，其中 $f(v)=R+r\cos v$ 是到轴的距离。$f'(v)=-r\sin v=0$ 给出 $v_0=0$ 或 $\pi$。在这两个圆上，纬线圆的主法向量（水平指向轴）与环面的法向量共线。在顶圆上环面的法向量竖直，而圆的主法向量水平，两者垂直：顶圆的法曲率为零，测地曲率的绝对值等于它的空间曲率 $\dfrac1R$。

## [fill] 难度4
旋转抛物面 $z=x^2+y^2$ 上的一条测地线，在经过纬线圆 $x^2+y^2=4$ 时与该纬线圆成 $60^\circ$ 角。由 Clairaut 关系，这条测地线上的点到 $z$ 轴的距离的最小值是 ____

= 1

### 解析
Clairaut 关系：沿测地线 $r\cos\theta$ 为常数。在 $r=2$ 处 $\theta=60^\circ$，常数 $c=2\cos60^\circ=1$。因为 $|\cos\theta|\le1$，沿测地线总有 $r\ge c=1$。测地线向内走时 $\theta$ 逐渐减小，到 $r=1$ 处 $\cos\theta=1$，它与纬线圆 $r=1$ 相切；抛物面上没有纬线圆是测地线（$r$ 沿母线严格单调），所以它不会停在这个圆上，而是折返向外。最小距离为 $1$，对应的最低高度是 $z=1$。

## [open] 难度4
设旋转曲面 $\mathbf x(u,v)=(f(v)\cos u,\ f(v)\sin u,\ g(v))$ 满足 $f>0$，且母线以弧长为参数（$f'^2+g'^2=1$）。证明：

1. 每条经线 $u=u_0$ 都是测地线；
2. 纬线圆 $v=v_0$ 是测地线当且仅当 $f'(v_0)=0$。

### 解析
判别准则：匀速参数曲线 $\gamma$ 是测地线，当且仅当 $\gamma''$ 垂直于切平面，即 $\gamma''\cdot\mathbf x_u=0$ 且 $\gamma''\cdot\mathbf x_v=0$。这里

$$\mathbf x_u=(-f\sin u,\ f\cos u,\ 0),\qquad\mathbf x_v=(f'\cos u,\ f'\sin u,\ g').$$

**(1)** 经线 $\gamma(v)=\mathbf x(u_0,v)$，$\gamma'=\mathbf x_v$，$|\gamma'|^2=f'^2+g'^2=1$，是弧长参数。

$$\gamma''=(f''\cos u_0,\ f''\sin u_0,\ g'').$$

- $\gamma''\cdot\mathbf x_u=ff''(-\cos u_0\sin u_0+\sin u_0\cos u_0)=0$；
- $\gamma''\cdot\mathbf x_v=f'f''+g'g''=\frac12(f'^2+g'^2)'=0$。

所以 $\gamma''$ 垂直于切平面，经线是测地线。

**(2)** 纬线圆 $\beta(u)=\mathbf x(u,v_0)$，$\beta'=\mathbf x_u$，$|\beta'|=f(v_0)$ 是常数，匀速。

$$\beta''=-f(v_0)\,(\cos u,\ \sin u,\ 0).$$

- $\beta''\cdot\mathbf x_u=-f^2(-\cos u\sin u+\sin u\cos u)=0$，总成立；
- $\beta''\cdot\mathbf x_v=-f(v_0)f'(v_0)(\cos^2u+\sin^2u)=-f(v_0)f'(v_0)$。

因为 $f(v_0)>0$，$\beta''$ 垂直于切平面当且仅当 $f'(v_0)=0$。

**几何解释。** $f'(v_0)=0$ 表示母线在该处的切线平行于旋转轴，这时曲面的法向量水平，与纬线圆的主法向量（水平指向轴）共线。球面的赤道、环面的最外圈和最内圈、圆柱面的每个圆、单叶双曲面的腰圆都属于这种情形。

## [open] 难度5
设 $\gamma(s)=\mathbf x(u(s),v(s))$ 是旋转曲面 $\mathbf x(u,v)=(f(v)\cos u,\ f(v)\sin u,\ g(v))$（$f>0$）上的弧长参数测地线，$\theta(s)$ 是 $\gamma$ 与所过纬线圆的夹角。

1. 证明 Clairaut 关系：$f\cos\theta$ 沿 $\gamma$ 为常数 $c$。
2. 证明：$c=0$ 当且仅当 $\gamma$ 是经线；$c\ne0$ 时 $\gamma$ 始终落在 $f\ge|c|$ 的区域内。
3. 举例说明满足 $f\cos\theta=$ 常数的曲线不一定是测地线。

### 解析
**(1)** 令 $h(s)=\gamma'(s)\cdot\mathbf x_u$，其中 $\mathbf x_u$ 在点 $\gamma(s)$ 处取值。求导：

$$h'=\gamma''\cdot\mathbf x_u+\gamma'\cdot\frac{\dd}{\dd s}\mathbf x_u.$$

$\gamma$ 是测地线，$\gamma''$ 垂直于切平面，第一项为零。对第二项，$\gamma'=u'\mathbf x_u+v'\mathbf x_v$，$\frac{\dd}{\dd s}\mathbf x_u=u'\mathbf x_{uu}+v'\mathbf x_{uv}$，所以

$$\gamma'\cdot\frac{\dd}{\dd s}\mathbf x_u=u'^2\,\mathbf x_u\cdot\mathbf x_{uu}+u'v'\,(\mathbf x_u\cdot\mathbf x_{uv}+\mathbf x_v\cdot\mathbf x_{uu})+v'^2\,\mathbf x_v\cdot\mathbf x_{uv}=\tfrac12E_uu'^2+F_uu'v'+\tfrac12G_uv'^2,$$

这里用到 $\mathbf x_u\cdot\mathbf x_{uu}=\frac12E_u$，$\mathbf x_u\cdot\mathbf x_{uv}+\mathbf x_v\cdot\mathbf x_{uu}=(\mathbf x_u\cdot\mathbf x_v)_u=F_u$，$\mathbf x_v\cdot\mathbf x_{uv}=\frac12G_u$。

旋转曲面的 $E=f(v)^2$，$F=0$，$G=f'(v)^2+g'(v)^2$ 都不依赖 $u$，所以 $E_u=F_u=G_u=0$，$h'=0$，$h$ 是常数 $c$。

另一方面，纬线圆的单位切向量是 $\dfrac{\mathbf x_u}{|\mathbf x_u|}=\dfrac{\mathbf x_u}{f}$，$\gamma'$ 是单位向量，所以

$$\cos\theta=\gamma'\cdot\frac{\mathbf x_u}{f}=\frac hf,\qquad\text{即 }f\cos\theta=h=c.$$

顺便得到 $c=h=Eu'+Fv'=f^2u'$。

**(2)** 若 $c=0$，则 $f^2u'=0$，$u'\equiv0$，$u$ 是常数，$\gamma$ 是经线。反之经线上 $u'=0$，$c=0$。

若 $c\ne0$，由 $|\cos\theta|\le1$ 得 $|c|=f|\cos\theta|\le f$，所以 $\gamma$ 上处处 $f\ge|c|$：测地线不能进入离轴太近的区域。

**(3)** 纬线圆 $v=v_0$ 上 $\theta\equiv0$，$f\cos\theta=f(v_0)$ 是常数。但纬线圆是测地线当且仅当 $f'(v_0)=0$。例如单位球面上北纬 $60^\circ$ 的纬线圆满足 $f\cos\theta\equiv\frac12$，却不是测地线。所以 Clairaut 关系只是必要条件。

**注** 旋转曲面上 $\mathbf x_u=e_3\times\gamma$（$e_3$ 是轴的方向），所以 $h=\gamma'\cdot(e_3\times\gamma)=e_3\cdot(\gamma\times\gamma')$ 是质点绕轴的角动量。Clairaut 关系就是角动量守恒：约束力沿曲面法向，而旋转曲面的法线总与轴共面，对轴没有力矩。
