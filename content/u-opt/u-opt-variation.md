---
id: u-opt-variation
summary: 自变量是函数的极值问题：由一阶变分为零导出 Euler–Lagrange 方程，用于最速降线、等周问题与测地线。
---

# 直觉

从高处的 $O$ 点到斜下方的 $B$ 点架一条滑道，让小球由静止开始无摩擦地滑下。滑道取什么形状，用时最短？

直线段的路程最短，但小球开始时加速得慢。一开始就陡一些，小球早早获得较大的速度，虽然多走了路，却可能更快到达。陡到什么程度最合适？这个问题叫**最速降线问题**，由 Johann Bernoulli 在 1696 年公开征解。

它与以前的极值问题有一个根本的区别。以前要找的是一个数或一个点，现在要找的是**一条曲线**，也就是一个函数 $y(x)$。每条曲线对应一个数（滑行时间），我们要在所有可能的曲线中找使这个数最小的那一条。这种“输入一个函数，输出一个数”的对应称为**泛函**，研究泛函极值的方法叫**变分法**。

怎样对“函数”求极值？想法与普通微积分一样：如果在最优处作一个微小的改动，那么数值的一阶变化必须为零。假设 $y$ 是最优的曲线，任取一个两端为零的“扰动” $\eta(x)$，考察一族曲线 $y+\varepsilon\eta$。固定了 $\eta$ 之后，泛函的值只是实数 $\varepsilon$ 的函数，它在 $\varepsilon=0$ 处取极值，导数必为零。于是一个无穷维的问题化成了许多个一元微积分的问题，每个 $\eta$ 一个。把所有这些条件合起来，得到的是 $y$ 应当满足的一个微分方程。

# 讲解

## 问题的提法

设 $F(x,y,p)$ 是三元函数，考虑泛函

$$J[y]=\int_a^bF\left(x,y(x),y'(x)\right)\dd x,\qquad y(a)=A,\quad y(b)=B.$$

讨论极值必须先说清**在哪些函数中比较**。这里先取**容许函数类**

$$\mathcal A=\{y\in C^2[a,b]:y(a)=A,\ y(b)=B\}.$$

$C^2[a,b]$ 指二阶导数在 $[a,b]$ 上连续的函数。若 $y\in\mathcal A$，$\eta\in C^2[a,b]$ 且 $\eta(a)=\eta(b)=0$，则对任何 $\varepsilon$ 都有 $y+\varepsilon\eta\in\mathcal A$。这样的 $\eta$ 称为容许的变分。

典型的例子：平面曲线 $y=y(x)$ 的长度 $\int_a^b\sqrt{1+y'^2}\,\dd x$；弹性弦的能量 $\frac12\int_a^by'^2\,\dd x$。

## 变分法基本引理

**引理**　设 $f$ 在 $[a,b]$ 上**连续**。如果对每个满足 $\eta(a)=\eta(b)=0$ 的 $\eta\in C^2[a,b]$ 都有

$$\int_a^bf(x)\eta(x)\,\dd x=0,$$

那么在 $[a,b]$ 上 $f\equiv0$。

**证明。** 假设 $f(c)\ne0$，不妨设 $f(c)>0$。由连续性可取 $c\in(a,b)$（若 $c$ 是端点，附近的内点处 $f$ 也为正），并且存在包含 $c$ 的小区间 $[\alpha,\beta]\subset(a,b)$，在其上 $f>0$。取

$$\eta(x)=\begin{cases}(x-\alpha)^3(\beta-x)^3,&\alpha\le x\le\beta,\\0,&\text{其他}.\end{cases}$$

三次方保证在 $\alpha$、$\beta$ 处 $\eta,\eta',\eta''$ 都为零，所以 $\eta\in C^2[a,b]$，且两端为零。在 $(\alpha,\beta)$ 内 $f\eta>0$，于是 $\int_a^bf\eta\,\dd x>0$，与假设矛盾。

连续性不能去掉：$f$ 若只在一点不为零，所有积分照样是零。

## Euler–Lagrange 方程

**定理**　设 $F(x,y,p)$ 有连续的二阶偏导数，$y\in\mathcal A$ 使 $J$ 在 $\mathcal A$ 中取得极值（局部极值也可以：与 $y$ 充分接近、导数也充分接近的容许函数中取最大或最小）。则 $y$ 在 $[a,b]$ 上满足

$$\boxed{\ F_y(x,y,y')-\frac{\dd}{\dd x}F_{p}(x,y,y')=0\ }$$

这称为 **Euler–Lagrange 方程**（E–L 方程）。习惯上把 $F_p$ 写成 $F_{y'}$。

**证明。** 任取容许的变分 $\eta$，令

$$\varphi(\varepsilon)=J[y+\varepsilon\eta]=\int_a^bF(x,y+\varepsilon\eta,y'+\varepsilon\eta')\,\dd x.$$

$\varphi$ 在 $\varepsilon=0$ 处取极值。被积函数对 $\varepsilon$ 的偏导数在 $[a,b]\times[-1,1]$ 上连续，所以可以在积分号下求导，

$$0=\varphi'(0)=\int_a^b\left(F_y\,\eta+F_{y'}\,\eta'\right)\dd x.$$

右边称为 $J$ 在 $y$ 处的**一阶变分**，记作 $\delta J[y;\eta]$。因为 $F$ 二阶连续可微且 $y\in C^2$，$F_{y'}(x,y(x),y'(x))$ 对 $x$ 有连续导数，可以对第二项分部积分：

$$\int_a^bF_{y'}\,\eta'\,\dd x=\Big[F_{y'}\,\eta\Big]_a^b-\int_a^b\left(\frac{\dd}{\dd x}F_{y'}\right)\eta\,\dd x.$$

$\eta(a)=\eta(b)=0$，边界项消失，所以

$$\int_a^b\left(F_y-\frac{\dd}{\dd x}F_{y'}\right)\eta\,\dd x=0\qquad\text{对一切容许的 }\eta.$$

括号里是 $x$ 的连续函数，由基本引理它恒为零。

展开全导数，E–L 方程是关于 $y$ 的二阶常微分方程

$$F_{y'y'}\,y''+F_{y'y}\,y'+F_{y'x}-F_y=0,$$

配上两个边界条件。E–L 方程的解称为**极值曲线**。注意这是边值问题，不是初值问题，解可能不存在，也可能不唯一。

光滑性假设在证明中用了两次：$y\in C^2$ 使分部积分合法，$F\in C^2$ 使括号里的函数连续。若只知道 $y\in C^1$，换一种分部积分的方式（对 $F_y$ 那一项分部积分）仍能证明 $F_{y'}$ 沿 $y$ 可导且方程成立，这里不展开。

**一端自由的情形。** 如果只规定 $y(a)=A$，$y(b)$ 任意，那么 $\eta(b)$ 也任意。先取两端为零的 $\eta$ 仍得到 E–L 方程，剩下的边界项要求 $F_{y'}\big|_{x=b}=0$，称为**自然边界条件**。

## 两种可以降阶的情形

- **$F$ 不含 $y$**：E–L 方程成为 $\frac{\dd}{\dd x}F_{y'}=0$，即 $F_{y'}(x,y')=C$。
- **$F$ 不含 $x$**：沿 E–L 方程的解有 **Beltrami 恒等式**

$$F-y'F_{y'}=C.$$

因为 $\frac{\dd}{\dd x}(F-y'F_{y'})=F_yy'+F_{y'}y''-y''F_{y'}-y'\frac{\dd}{\dd x}F_{y'}=y'\left(F_y-\frac{\dd}{\dd x}F_{y'}\right)$。由这个式子也看出，反过来由 Beltrami 恒等式只能在 $y'\ne0$ 处推出 E–L 方程；常数函数总满足 Beltrami 恒等式，却未必满足 E–L 方程。

例如平面上的弧长 $F=\sqrt{1+y'^2}$ 不含 $y$，$F_{y'}=\frac{y'}{\sqrt{1+y'^2}}=C$，所以 $y'$ 是常数，极值曲线是直线。

## E–L 方程只是必要条件

E–L 方程对应的是普通微积分里的 $f'(x)=0$：满足它的只是候选者。

**它可能不是极小。** 考虑 $J[y]=\int_0^T(y'^2-y^2)\,\dd x$，$y(0)=y(T)=0$。$y\equiv0$ 满足 E–L 方程 $y''+y=0$，$J[0]=0$。但取 $y=c\sin\frac{\pi x}{T}$，

$$J=c^2\int_0^T\left(\frac{\pi^2}{T^2}\cos^2\frac{\pi x}{T}-\sin^2\frac{\pi x}{T}\right)\dd x=\frac{c^2}{2T}\left(\pi^2-T^2\right).$$

$T>\pi$ 时它是负的，且随 $c$ 增大趋于 $-\infty$：$y\equiv0$ 不是极小，泛函根本没有下界。

**凸性给出充分条件。** 如果对每个 $x$，$F(x,y,p)$ 关于 $(y,p)$ 是**凸函数**，那么 $\mathcal A$ 中满足 E–L 方程的 $y$ 就是全局最小。因为可微凸函数在切平面之上，对任何容许的 $\eta$，

$$J[y+\eta]-J[y]\ge\int_a^b\left(F_y\,\eta+F_{y'}\,\eta'\right)\dd x=\int_a^b\left(F_y-\frac{\dd}{\dd x}F_{y'}\right)\eta\,\dd x=0.$$

$\sqrt{1+p^2}$ 关于 $p$ 是凸函数，所以在所有 $C^2$ 图像曲线中直线段确实最短。

**最小可能根本取不到。** 在有限维，连续函数在有界闭集上必有最小值；函数空间没有这样的保证，泛函有下界时下确界也未必能达到（例 4）。所以完整地解决一个变分问题需要三步：由 E–L 方程找出候选者；证明最小确实存在，或者直接验证候选者最优（例如用凸性）；若有多个候选者，再作比较。

## 带积分约束的问题：等周问题

古代传说中，Dido 用一根牛皮条在海岸边围地，要围得尽量大。这类“周长固定，面积最大”的问题称为**等周问题**，一般形式是：在约束

$$K[y]=\int_a^bG(x,y,y')\,\dd x=\ell$$

之下求 $J[y]=\int_a^bF(x,y,y')\,\dd x$ 的极值。

**定理（Lagrange 乘数法则）**　设 $F,G$ 有连续的二阶偏导数，$y\in\mathcal A$ 是上述条件极值问题的解，并且 $y$ **不是** $K$ 自己的极值曲线（不满足 $G$ 的 E–L 方程）。则存在常数 $\lambda$，使 $y$ 满足 $F+\lambda G$ 的 E–L 方程。

**证明。** $y$ 不满足 $G$ 的 E–L 方程，所以有容许的 $\eta_2$ 使 $\delta K[y;\eta_2]\ne0$。任取容许的 $\eta_1$，令

$$\varphi(s,t)=J[y+s\eta_1+t\eta_2],\qquad\psi(s,t)=K[y+s\eta_1+t\eta_2].$$

$(0,0)$ 是函数 $\varphi$ 在约束 $\psi=\ell$ 下的条件极值点，且 $\psi_t(0,0)=\delta K[y;\eta_2]\ne0$。由二元函数的 Lagrange 乘数法，存在 $\lambda$ 使 $\varphi_s+\lambda\psi_s=0$，$\varphi_t+\lambda\psi_t=0$ 在 $(0,0)$ 处成立。由第二式，$\lambda=-\frac{\delta J[y;\eta_2]}{\delta K[y;\eta_2]}$ 与 $\eta_1$ 无关；第一式说 $\delta J[y;\eta_1]+\lambda\,\delta K[y;\eta_1]=0$ 对一切 $\eta_1$ 成立。再用基本引理即得结论。

**Dido 问题。** 设海岸线是 $x$ 轴，绳子两端固定在 $(\pm a,0)$，长为 $\ell>2a$，求 $y(x)\ge0$ 使面积 $\int_{-a}^ay\,\dd x$ 最大。$F+\lambda G=y+\lambda\sqrt{1+y'^2}$ 的 E–L 方程是

$$1-\lambda\frac{\dd}{\dd x}\frac{y'}{\sqrt{1+y'^2}}=0,\qquad\text{即}\qquad\frac{y''}{(1+y'^2)^{3/2}}=\frac1\lambda.$$

左边是曲线的（带符号）曲率，它是常数，所以曲线是半径为 $|\lambda|$ 的**圆弧**。弧向上凸时 $y''<0$，故 $\lambda<0$，$y+\lambda\sqrt{1+p^2}$ 关于 $(y,p)$ 是凹函数；把前面的凸性论证反过来用于 $J+\lambda K$（在约束下 $K$ 不变），可知圆弧确实使面积最大。把曲线写成函数图像 $y(x)$ 本身是个限制：$\ell<\pi a$ 时圆弧不到半圆，写法有效；绳子更长时最优曲线会向两侧鼓出，要改用参数方程。对平面上的闭曲线，相应的结论是**等周不等式**：长为 $\ell$ 的简单闭曲线所围面积 $S$ 满足 $4\pi S\le\ell^2$，等号仅对圆成立。

## 测地线

曲面上连接两点的最短曲线也是变分问题。在半径为 $R$ 的球面上用余纬 $\theta$（与北极方向的夹角）和经度 $\phi$ 作坐标，$(R\sin\theta\cos\phi,R\sin\theta\sin\phi,R\cos\theta)$。曲线 $\phi=\phi(\theta)$ 的长度是

$$L[\phi]=R\int_{\theta_1}^{\theta_2}\sqrt{1+\sin^2\theta\,\phi'(\theta)^2}\,\dd\theta.$$

被积函数不含 $\phi$，所以

$$\frac{\sin^2\theta\,\phi'}{\sqrt{1+\sin^2\theta\,\phi'^2}}=C.$$

转动坐标系，让起点就是北极（$\theta_1=0$）。左边的绝对值不超过 $\sin\theta$，在 $\theta\to0$ 时趋于零，所以 $C=0$，$\phi'\equiv0$：经度不变，曲线是经线，即**大圆弧**。这时也能直接看出它最短：$L\ge R\int_0^{\theta_2}\dd\theta=R\theta_2$，等号恰在 $\phi'\equiv0$ 时成立。

E–L 方程给出的曲线称为**测地线**。它仍然只是候选者：球面上不是对径点的两点把所在的大圆分成两段，优弧和劣弧都满足测地线的方程，只有劣弧最短。

## 多个未知函数与力学

$F$ 含有几个未知函数时，对每个函数分别作变分，得到一组 E–L 方程。力学中取 $F=$ 动能减势能，例如 $F=\frac12mx'(t)^2-V(x)$，E–L 方程 $-V'(x)-mx''=0$ 就是 Newton 第二定律 $mx''=-V'(x)$。这称为 Hamilton 原理：真实的运动使作用量 $\int F\,\dd t$ 的一阶变分为零。注意它说的是“一阶变分为零”，不一定是最小。

# 例题

## 例 1：二次泛函

求 $J[y]=\int_0^1(y'^2+y^2)\,\dd x$ 在条件 $y(0)=0$，$y(1)=1$ 下的最小值。

### 解

**E–L 方程。** $F=y'^2+y^2$，$F_y=2y$，$F_{y'}=2y'$，方程为 $2y-2y''=0$，即 $y''-y=0$。

**解边值问题。** 特征根为 $\pm1$，通解 $y=C_1\cosh x+C_2\sinh x$。$y(0)=0$ 给出 $C_1=0$，$y(1)=1$ 给出 $C_2=\frac{1}{\sinh1}$，

$$y^*(x)=\frac{\sinh x}{\sinh1}.$$

**它确是最小。** $F$ 是 $(y,p)$ 的凸函数（$y^2+p^2$），所以满足 E–L 方程的容许函数是全局最小。

**最小值。** 分部积分并用 $y''=y$：

$$J[y^*]=\Big[y^*y^{*\prime}\Big]_0^1-\int_0^1y^*y^{*\prime\prime}\,\dd x+\int_0^1y^{*2}\,\dd x=y^*(1)\,y^{*\prime}(1)=\frac{\cosh1}{\sinh1}\approx1.313.$$

对照：直线 $y=x$ 给出 $\int_0^1(1+x^2)\,\dd x=\frac43\approx1.333$，略大一些。

## 例 2：最速降线

取 $O$ 为原点，$x$ 轴水平向右，$y$ 轴竖直**向下**，小球从 $O$ 由静止沿曲线 $y=y(x)$ 无摩擦滑到 $B=(b,h)$，$b,h>0$。求用时最短的曲线。

### 解

**写出泛函。** 由能量守恒，下降 $y$ 后速率为 $v=\sqrt{2gy}$，

$$T[y]=\int_0^b\frac{\sqrt{1+y'^2}}{\sqrt{2gy}}\,\dd x,\qquad y(0)=0,\ y(b)=h.$$

被积函数在 $y=0$ 处无界，讲解中的定理不能直接用在整个 $[0,b]$ 上。取容许函数为在 $[0,b]$ 上连续、在 $(0,b]$ 上二阶连续可微且为正的函数，只用在 $0$ 附近为零的 $\eta$ 作变分，仍得到 E–L 方程在 $(0,b)$ 内成立。

**Beltrami 恒等式。** 略去常数因子，$F=\sqrt{\frac{1+y'^2}{y}}$ 不含 $x$：

$$F-y'F_{y'}=\sqrt{\frac{1+y'^2}{y}}-\frac{y'^2}{\sqrt{y(1+y'^2)}}=\frac{1}{\sqrt{y(1+y'^2)}}=C.$$

所以 $y(1+y'^2)=2r$，$r>0$ 是常数。（水平线 $y\equiv2r$ 也满足它，但不满足 E–L 方程，舍去。）

**求解。** 令 $y'=\cot\frac\theta2$，则 $y=2r\sin^2\frac\theta2=r(1-\cos\theta)$，$\dd y=r\sin\theta\,\dd\theta$，

$$\dd x=\frac{\dd y}{y'}=r\sin\theta\tan\frac\theta2\,\dd\theta=2r\sin^2\frac\theta2\,\dd\theta=r(1-\cos\theta)\,\dd\theta.$$

由 $x(0)=0$ 得

$$x=r(\theta-\sin\theta),\qquad y=r(1-\cos\theta),\qquad0\le\theta\le\theta_1.$$

这是**摆线**：半径为 $r$ 的圆在水平直线下方滚动时，圆周上一点的轨迹。$\frac{\theta-\sin\theta}{1-\cos\theta}$ 在 $(0,2\pi)$ 上从 $0$ 严格增加到 $+\infty$，所以由 $\frac bh$ 唯一确定 $\theta_1$，再确定 $r$。

**用时。** $\left(\frac{\dd x}{\dd\theta}\right)^2+\left(\frac{\dd y}{\dd\theta}\right)^2=2r^2(1-\cos\theta)=2ry$，所以

$$T=\int_0^{\theta_1}\sqrt{\frac{2ry}{2gy}}\,\dd\theta=\theta_1\sqrt{\frac rg}.$$

**比较。** 取 $B=(\pi r,2r)$，即 $\theta_1=\pi$，摆线用时 $\pi\sqrt{\frac rg}\approx3.14\sqrt{\frac rg}$。直线段长 $r\sqrt{\pi^2+4}$，沿斜面的加速度为 $\frac{2g}{\sqrt{\pi^2+4}}$，用时 $\sqrt{\pi^2+4}\sqrt{\frac rg}\approx3.72\sqrt{\frac rg}$，慢了近两成。下图画出 $r=1$ 的情形，实线是摆线，虚线是直线段；摆线在起点处是竖直的，先陡后平。

```geo
点: O(0,0) B(3.1416,-2) a(0.0052,-0.0489) b(0.0406,-0.191) c(0.1335,-0.4122) d(0.3056,-0.691) e(0.5708,-1) f(0.9339,-1.309) g(1.3901,-1.5878) h(1.9255,-1.809) i(2.5184,-1.9511)
线段: O-a-b-c-d-e-f-g-h-i-B
虚线: O-B
```

**它确是最小。** 作代换 $y=\frac{z^2}{2}$（$z>0$），被积函数 $\sqrt{\frac{1+y'^2}{y}}$ 变成 $\sqrt2\sqrt{z^{-2}+z'^2}$，它关于 $(z,z')$ 是凸函数：$\frac1z$ 是正的凸函数，而 $\sqrt{u^2+p^2}$ 是凸函数且关于 $u\ge0$ 递增。在 $[\delta,b]$ 上用讲解中的凸性论证，再令 $\delta\to0$（边界项中 $\left|\frac{z'}{\sqrt{z^{-2}+z'^2}}\right|\le1$，而两条曲线的 $z$ 之差在 $\delta\to0$ 时趋于零），可知摆线的用时不超过任何其他容许曲线。

## 例 3：带约束的极值与特征值

在 $y(0)=y(\pi)=0$，$\int_0^\pi y^2\,\dd x=1$ 的条件下，求 $J[y]=\int_0^\pi y'^2\,\dd x$ 的最小值。

### 解

**乘数法则。** $F+\lambda G=y'^2+\lambda y^2$ 的 E–L 方程为 $2\lambda y-2y''=0$，即 $y''=\lambda y$。约束 $G=y^2$ 自己的 E–L 方程是 $2y=0$，满足约束的 $y$ 不恒为零，所以定理的条件成立。

**解边值问题。** 记 $\mu=-\lambda$，方程为 $y''+\mu y=0$，$y(0)=y(\pi)=0$，要求不恒为零的解。

- $\mu<0$：$y=C_1\cosh kx+C_2\sinh kx$（$k=\sqrt{-\mu}$），两个边界条件迫使 $C_1=C_2=0$。
- $\mu=0$：$y=C_1+C_2x$，同样只有零解。
- $\mu>0$：$y=C\sin\sqrt\mu\,x$，$y(\pi)=0$ 要求 $\sqrt\mu=n$ 为正整数。

由 $\int_0^\pi C^2\sin^2nx\,\dd x=\frac{\pi C^2}{2}=1$ 得 $C=\pm\sqrt{\frac2\pi}$。

**比较候选者。** 候选者有无穷多个：$y_n=\pm\sqrt{\frac2\pi}\sin nx$。分部积分得 $J[y_n]=-\int_0^\pi y_ny_n''\,\dd x=n^2\int_0^\pi y_n^2\,\dd x=n^2$。最小的是 $n=1$，$J=1$。

这里只比较了 E–L 方程的解；要断定最小值就是 $1$，还需要证明 $\int_0^\pi y'^2\,\dd x\ge\int_0^\pi y^2\,\dd x$ 对一切容许函数成立，题库中有一道题专门证明这个不等式。其余的 $y_n$（$n\ge2$）都满足 E–L 方程，却不是最小。

## 例 4：下确界达不到

考虑 $J[y]=\int_{-1}^1x^2y'(x)^2\,\dd x$，$y\in C^1[-1,1]$，$y(-1)=-1$，$y(1)=1$。证明 $J$ 的下确界是 $0$，但没有容许函数能取到它。

### 解

**下界。** 被积函数非负，$J[y]\ge0$。

**取不到 $0$。** 若 $J[y]=0$，被积函数连续且非负，故 $x^2y'(x)^2\equiv0$，$x\ne0$ 时 $y'(x)=0$；由 $y'$ 的连续性 $y'(0)=0$。于是 $y$ 是常数，与 $y(-1)\ne y(1)$ 矛盾。

**可以任意接近 $0$。** 对 $\varepsilon>0$ 取

$$y_\varepsilon(x)=\frac{\arctan(x/\varepsilon)}{\arctan(1/\varepsilon)},\qquad y_\varepsilon'(x)=\frac{1}{\arctan(1/\varepsilon)}\cdot\frac{\varepsilon}{x^2+\varepsilon^2}.$$

它光滑且满足边界条件，

$$J[y_\varepsilon]\le\int_{-1}^1(x^2+\varepsilon^2)\,y_\varepsilon'^2\,\dd x=\frac{\varepsilon^2}{\arctan^2(1/\varepsilon)}\int_{-1}^1\frac{\dd x}{x^2+\varepsilon^2}=\frac{2\varepsilon}{\arctan(1/\varepsilon)}\to0.$$

所以下确界为 $0$ 而不能达到。函数 $y_\varepsilon$ 越来越陡地在 $x=0$ 附近从 $-1$ 跳到 $1$，那里的权 $x^2$ 很小，代价几乎为零；极限是不连续的阶梯函数，已经不在容许函数类里了。

**E–L 方程怎么说。** $F$ 不含 $y$，$2x^2y'=C$，令 $x=0$ 得 $C=0$，$y$ 只能是常数，不满足边界条件。候选者一个都没有，这与上面的结论一致。这个例子由 Weierstrass 提出，用来说明“下确界存在，所以极小函数存在”是错误的推理。

# 易错点

- 把 $\frac{\dd}{\dd x}F_{y'}$ 当成对 $x$ 的偏导数。它是全导数，$y$ 和 $y'$ 都要看作 $x$ 的函数来求导。
- 求 $F_y$、$F_{y'}$ 时把 $y'$ 看成依赖 $y$。求偏导数时 $x,y,p$ 是三个独立变量，代入 $p=y'(x)$ 是之后的事。
- 解出 E–L 方程就宣布找到了最小。它只是必要条件，要用凸性或直接估计来验证，还要当心最小根本不存在。
- 用基本引理时忘记验证“括号里的函数连续”，或忘记容许变分在两端为零。端点自由时边界项不会自动消失，它给出自然边界条件。
- 由 Beltrami 恒等式求出常数解就当作极值曲线。$y'\equiv0$ 时恒等式自动成立，必须代回 E–L 方程检验。
- 不说明容许函数类。同一个泛函在 $C^1$ 函数中可能取不到下确界，在允许有折角的函数中却能取到。

# 题库

## [tf] 难度1
满足 Euler–Lagrange 方程和边界条件的函数，一定使泛函取得最小值。

= 错

### 解析
E–L 方程只说明一阶变分为零，是极值的必要条件，相当于一元函数的 $f'(x)=0$。例如 $\int_0^T(y'^2-y^2)\,\dd x$，$y(0)=y(T)=0$，$y\equiv0$ 满足 E–L 方程，但 $T>\pi$ 时它不是极小。被积函数关于 $(y,y')$ 是凸函数时，结论才成立。

## [choice] 难度1
泛函 $J[y]=\int_a^b(y'^2-y^2)\,\dd x$ 的 Euler–Lagrange 方程是

- (x) $y''+y=0$
- ( ) $y''-y=0$
- ( ) $y'+y=0$
- ( ) $y'^2-y^2=0$

### 解析
$F=y'^2-y^2$，$F_y=-2y$，$F_{y'}=2y'$，$F_y-\frac{\dd}{\dd x}F_{y'}=-2y-2y''=0$，即 $y''+y=0$。写成 $y''-y=0$ 是符号错误，那是 $\int(y'^2+y^2)\,\dd x$ 的方程。$y'+y=0$ 来自 $F_y-F_{y'}=0$，忘了把 $F_{y'}$ 再对 $x$ 求导。

## [fill] 难度2
设 $J[y]=\int_0^1y'^2\,\dd x$，$y_0(x)=x$，$\eta(x)=x(1-x)$。则 $J[y_0+\varepsilon\eta]=1+c\,\varepsilon^2$，其中 $c=$ ____

= 1/3

### 解析
$J[y_0+\varepsilon\eta]=\int_0^1(1+\varepsilon\eta')^2\,\dd x=1+2\varepsilon\int_0^1\eta'\,\dd x+\varepsilon^2\int_0^1\eta'^2\,\dd x$。$\int_0^1\eta'\,\dd x=\eta(1)-\eta(0)=0$，一次项消失，这就是一阶变分为零。$\int_0^1(1-2x)^2\,\dd x=\frac13$。二次项系数为正，与直线是最小一致。

## [fill] 难度2
泛函 $\int_0^1(y'^2+12xy)\,\dd x$ 在 $y(0)=0$，$y(1)=1$ 下的极值曲线 $y(x)$ 满足 $y\left(\frac12\right)=$ ____

= 1/8

### 解析
$F_y=12x$，$F_{y'}=2y'$，E–L 方程为 $12x-2y''=0$，即 $y''=6x$，$y=x^3+C_1x+C_2$。$y(0)=0$ 给出 $C_2=0$，$y(1)=1$ 给出 $C_1=0$，所以 $y=x^3$，$y\left(\frac12\right)=\frac18$。

## [choice] 难度2
当被积函数 $F=F(y,y')$ 不显含 $x$ 时，沿 Euler–Lagrange 方程的解保持为常数的量是

- ( ) $F_{y'}$
- ( ) $F+y'F_{y'}$
- (x) $F-y'F_{y'}$
- ( ) $F-yF_y$

### 解析
对 $x$ 求全导数：$\frac{\dd}{\dd x}(F-y'F_{y'})=y'\left(F_y-\frac{\dd}{\dd x}F_{y'}\right)=0$。$F_{y'}$ 守恒是 $F$ 不含 $y$ 时的结论。以弧长 $F=\sqrt{1+y'^2}$ 为例，$F-y'F_{y'}=\frac{1}{\sqrt{1+y'^2}}$，它是常数同样说明 $y'$ 是常数。

## [choice] 难度3
曲线 $y=y(x)>0$ 绕 $x$ 轴旋转所成曲面的面积是 $2\pi\int_a^by\sqrt{1+y'^2}\,\dd x$。它的极值曲线是

- ( ) 圆弧
- ( ) 抛物线
- ( ) 摆线
- (x) 悬链线 $y=c\cosh\dfrac{x-d}{c}$

### 解析
$F=y\sqrt{1+y'^2}$ 不含 $x$，由 Beltrami 恒等式，$F-y'F_{y'}=\frac{y}{\sqrt{1+y'^2}}=c$，即 $y'^2=\frac{y^2}{c^2}-1$，解为 $y=c\cosh\frac{x-d}{c}$。验证：此时 $1+y'^2=\cosh^2\frac{x-d}{c}$，$\frac{y}{\sqrt{1+y'^2}}=c$。常数函数也满足 Beltrami 恒等式，但代回 E–L 方程得 $F_y=1\ne0$，不是极值曲线。圆弧来自等周问题，摆线来自最速降线问题，两者的泛函与这里不同。

## [fill] 难度3
在 $y(0)=0$、$y(1)$ 自由的条件下，使 $\int_0^1(y'^2-2y)\,\dd x$ 最小的函数满足 $y(1)=$ ____

= 1/2

### 解析
E–L 方程为 $-2-2y''=0$，$y''=-1$。右端自由，自然边界条件为 $F_{y'}\big|_{x=1}=2y'(1)=0$。由 $y'(x)=1-x$ 和 $y(0)=0$ 得 $y=x-\frac{x^2}{2}$，$y(1)=\frac12$。被积函数关于 $(y,y')$ 是凸函数，所以它确是最小。

## [fill] 难度3
在 $y(0)=y(1)=0$ 和 $\int_0^1y\,\dd x=1$ 的条件下，$\int_0^1y'^2\,\dd x$ 的最小值为 ____

= 12

### 解析
$F+\lambda G=y'^2+\lambda y$，E–L 方程为 $\lambda-2y''=0$，$y''$ 是常数，所以 $y=Cx(1-x)$。由 $\int_0^1Cx(1-x)\,\dd x=\frac C6=1$ 得 $C=6$。$\int_0^1y'^2\,\dd x=36\int_0^1(1-2x)^2\,\dd x=12$。它确是最小：对满足约束的 $y+\eta$ 有 $\int_0^1\eta\,\dd x=0$，$\eta(0)=\eta(1)=0$，交叉项 $2\int_0^1y'\eta'\,\dd x=-2\int_0^1y''\eta\,\dd x=24\int_0^1\eta\,\dd x=0$。

## [choice] 难度3
小球由静止开始，沿摆线 $x=r(\theta-\sin\theta)$，$y=r(1-\cos\theta)$（$y$ 轴向下）从 $\theta=0$ 无摩擦滑到最低点 $\theta=\pi$，所用时间是

- ( ) $2\sqrt{\dfrac rg}$
- (x) $\pi\sqrt{\dfrac rg}$
- ( ) $\sqrt{\pi^2+4}\,\sqrt{\dfrac rg}$
- ( ) $2\pi\sqrt{\dfrac rg}$

### 解析
$\dd s=\sqrt{2ry}\,\dd\theta$，$v=\sqrt{2gy}$，所以 $\dd t=\sqrt{\frac rg}\,\dd\theta$，从 $0$ 到 $\pi$ 积分得 $\pi\sqrt{\frac rg}$。$2\sqrt{\frac rg}$ 是自由下落高度 $2r$ 的时间，比任何滑道都快，但到不了右边的终点；$\sqrt{\pi^2+4}\sqrt{\frac rg}$ 是沿直线段滑下的时间；$2\pi\sqrt{\frac rg}$ 是滑过整整一拱的时间。

## [tf] 难度3
设 $f$ 在 $[a,b]$ 上连续，并且对每个满足 $\eta(a)=\eta(b)=0$ 的 $\eta\in C^2[a,b]$ 都有 $\int_a^bf\eta\,\dd x=0$。虽然所有的 $\eta$ 在端点处为零，仍然可以断定 $f(a)=f(b)=0$。

= 对

### 解析
由基本引理的证明，$f$ 在开区间 $(a,b)$ 内恒为零。再由 $f$ 在端点处的连续性，$f(a)=\lim\limits_{x\to a^+}f(x)=0$，$f(b)$ 同理。如果去掉连续性，就不能断定个别点上的值。

## [multi] 难度3
下列说法正确的有

- (x) 若 $F(x,y,p)$ 关于 $(y,p)$ 是凸函数，则满足 E–L 方程和固定端点条件的 $C^2$ 函数使 $\int F\,\dd x$ 取得全局最小
- (x) 泛函有下界时，下确界也可能不被任何容许函数取到
- ( ) 泛函有下界时，E–L 方程一定有满足边界条件的解
- (x) 球面上不是对径点的两点之间，所在大圆的优弧也满足测地线的方程，但不是最短曲线
- ( ) $F$ 不含 $x$ 时，满足 $F-y'F_{y'}=C$ 的函数一定满足 E–L 方程

### 解析
凸性的结论由“凸函数在切平面之上”推出。$\int_{-1}^1x^2y'^2\,\dd x$（$y(\pm1)=\pm1$）有下界 $0$，但下确界取不到，E–L 方程也没有满足边界条件的 $C^1$ 解，它同时说明了“下确界可能取不到”是对的、“一定有满足边界条件的解”是错的。优弧是大圆的一部分，满足测地线方程，但劣弧更短。常数函数总满足 $F-y'F_{y'}=C$，却未必满足 E–L 方程，例如 $F=y'^2-y^2$ 时的 $y\equiv1$。

## [choice] 难度4
对下列哪个 $T$，$y\equiv0$ **不是** $\int_0^T(y'^2-y^2)\,\dd x$ 在 $y(0)=y(T)=0$ 下的最小？

- ( ) $T=1$
- ( ) $T=2$
- ( ) $T=3$
- (x) $T=4$

### 解析
取 $y=\sin\frac{\pi x}{T}$，泛函的值为 $\frac{\pi^2-T^2}{2T}$，$T>\pi$ 时为负，小于 $y\equiv0$ 时的值 $0$。$T=4>\pi$ 属于这种情形。$T\le\pi$ 时可以证明 $\int_0^Ty'^2\,\dd x\ge\frac{\pi^2}{T^2}\int_0^Ty^2\,\dd x\ge\int_0^Ty^2\,\dd x$，$y\equiv0$ 是最小。对每个 $T$，$y\equiv0$ 都满足 E–L 方程，区别要靠更细的分析才能看出。

## [choice] 难度4
在 $C^1[0,1]$ 中满足 $y(0)=0$，$y(1)=\frac12$ 的函数里考虑 $J[y]=\int_0^1(y'^2-1)^2\,\dd x$。下列结论正确的是

- ( ) $J$ 的最小值是 $\frac{9}{16}$，在 $y=\frac x2$ 处取到
- (x) $J$ 的下确界是 $0$，但取不到
- ( ) $J$ 的最小值是 $0$，可以取到
- ( ) $J$ 没有下界

### 解析
$J\ge0$。若 $J=0$，则 $y'=\pm1$ 处处成立，由 $y'$ 连续知 $y'\equiv1$ 或 $y'\equiv-1$，$y(1)=\pm1\ne\frac12$，所以取不到。取在 $\left[0,\frac34\right]$ 上斜率为 $1$、在 $\left[\frac34,1\right]$ 上斜率为 $-1$ 的折线，终点值为 $\frac34-\frac14=\frac12$，把折角在很小的范围内磨光并微调，得到的 $C^1$ 函数使 $J$ 任意小。$y=\frac x2$ 满足 E–L 方程，$J=\left(\frac14-1\right)^2=\frac{9}{16}$，但不是最小；被积函数关于 $y'$ 不是凸函数。若允许折角，最小值 $0$ 就能取到。

## [open] 难度4
设 $F=F(y,p)$ 有连续的二阶偏导数，不含 $x$，$y\in C^2[a,b]$。

(1) 证明：若 $y$ 满足 E–L 方程，则 $F(y,y')-y'F_{p}(y,y')$ 是常数；
(2) 证明：若 $F-y'F_p$ 是常数，且 $y'$ 只在孤立的点处为零，则 $y$ 满足 E–L 方程；
(3) 举例说明 (2) 中关于 $y'$ 的条件不能去掉。

### 解析
**(1)** 沿曲线对 $x$ 求全导数。$F$ 不显含 $x$，

$$\frac{\dd}{\dd x}F(y,y')=F_yy'+F_py'',\qquad\frac{\dd}{\dd x}(y'F_p)=y''F_p+y'\frac{\dd}{\dd x}F_p.$$

相减，

$$\frac{\dd}{\dd x}\left(F-y'F_p\right)=y'\left(F_y-\frac{\dd}{\dd x}F_p\right).\tag{1}$$

$y$ 满足 E–L 方程时右边为零，所以 $F-y'F_p$ 在 $[a,b]$ 上是常数。

**(2)** 若 $F-y'F_p$ 是常数，(1) 式左边为零，于是 $y'(x)\cdot E(x)=0$，其中 $E(x)=F_y-\frac{\dd}{\dd x}F_p$ 是 $x$ 的连续函数。在 $y'(x)\ne0$ 的点，$E(x)=0$。在 $y'$ 的孤立零点 $x_0$ 处，附近其他点的 $E$ 都为零，由连续性 $E(x_0)=0$。所以 $E\equiv0$，即 E–L 方程成立。

**(3)** 取 $F=p^2-y^2$，$y\equiv1$。$F-y'F_p=-1$ 是常数，但 E–L 方程为 $y''+y=0$，$y\equiv1$ 不满足它。原因是 $y'\equiv0$ 时 (1) 式两边恒为零，不给出任何信息。

## [open] 难度5
设 $y\in C^1[0,\pi]$，$y(0)=y(\pi)=0$。

(1) 证明 $\int_0^\pi y'^2\,\dd x\ge\int_0^\pi y^2\,\dd x$，等号当且仅当 $y=c\sin x$；
(2) 由此求出在约束 $\int_0^\pi y^2\,\dd x=1$ 下 $\int_0^\pi y'^2\,\dd x$ 的最小值；
(3) 讨论 $\int_0^T(y'^2-y^2)\,\dd x$ 在 $y\in C^1[0,T]$，$y(0)=y(T)=0$ 下的下确界如何随 $T$ 变化。

### 解析
**(1)** 在 $(0,\pi)$ 内展开平方，并用 $(\cot x)'=-\frac{1}{\sin^2x}$：

$$\left(y'-y\cot x\right)^2=y'^2-2yy'\cot x+y^2\cot^2x,$$

$$\left(y^2\cot x\right)'=2yy'\cot x-\frac{y^2}{\sin^2x}.$$

两式相加，利用 $\cot^2x-\frac{1}{\sin^2x}=-1$，得

$$\left(y'-y\cot x\right)^2+\left(y^2\cot x\right)'=y'^2-y^2.$$

在 $[\delta,\pi-\delta]$ 上积分，再令 $\delta\to0$。因为 $y\in C^1$ 且 $y(0)=0$，$|y(x)|\le Mx$，其中 $M=\max|y'|$，所以 $|y^2\cot x|\le M^2x^2|\cot x|\to0$（$x\to0^+$）；在 $\pi$ 处同理。边界项趋于零，得到

$$\int_0^\pi(y'^2-y^2)\,\dd x=\int_0^\pi\left(y'-y\cot x\right)^2\dd x\ge0,$$

右边的积分理解为 $\delta\to0$ 的极限。等号成立当且仅当在 $(0,\pi)$ 内 $y'=y\cot x$，即 $\left(\frac{y}{\sin x}\right)'=0$，$y=c\sin x$。

**(2)** 约束下由 (1)，$\int_0^\pi y'^2\,\dd x\ge1$，且 $y=\sqrt{\frac2\pi}\sin x$ 满足约束并取到等号。最小值为 $1$，这就补全了例 3。

**(3)** 作变量替换 $x=\frac{T}{\pi}u$，$w(u)=y(x)$，由 (1) 得

$$\int_0^Ty'^2\,\dd x=\frac\pi T\int_0^\pi w'^2\,\dd u\ge\frac\pi T\int_0^\pi w^2\,\dd u=\frac{\pi^2}{T^2}\int_0^Ty^2\,\dd x.$$

- $T\le\pi$：$\int_0^T(y'^2-y^2)\,\dd x\ge\left(\frac{\pi^2}{T^2}-1\right)\int_0^Ty^2\,\dd x\ge0$，下确界为 $0$，由 $y\equiv0$ 取到（$T=\pi$ 时 $y=c\sin x$ 也都取到）。
- $T>\pi$：取 $y=c\sin\frac{\pi x}{T}$，泛函的值为 $\frac{c^2(\pi^2-T^2)}{2T}<0$，令 $c\to\infty$，下确界为 $-\infty$。

同一个泛函、同一个 E–L 方程、同一个解 $y\equiv0$，它是不是最小，取决于区间的长度。
