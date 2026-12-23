---
id: u-dg-forms
summary: 外微分统一梯度、旋度、散度；广义 Stokes 定理把 Green、Gauss、Stokes 公式合为一式。
---

# 直觉

多元微积分里有四个看上去各不相同的定理。

- Newton–Leibniz 公式：$\int_a^bf'(x)\,\dd x=f(b)-f(a)$；
- Green 公式：平面区域上的二重积分等于边界上的曲线积分；
- Stokes 公式：曲面上旋度的通量等于边界上的环量；
- Gauss 公式：空间区域上散度的积分等于边界上的通量。

它们说的是同一句话：**某个“导数”在一个区域上的积分，等于原来的对象在区域边界上的积分。** 要把这句话写成一个式子，需要先回答两个问题：被积分的对象到底是什么？这里的“导数”又是什么？

答案是**微分形式**和**外微分**。$k$-形式就是“可以在 $k$ 维有向几何体上积分的东西”：$1$-形式在曲线上积分，$2$-形式在曲面上积分。积分号下面的 $P\,\dd x+Q\,\dd y$ 不再只是记号，它本身是一个数学对象。

形式之间的乘法是反对称的：$\dd x\wedge\dd y=-\dd y\wedge\dd x$。原因很朴素：$\dd x\wedge\dd y$ 量的是有向面积，两个向量张成的平行四边形的有向面积是一个行列式，交换两个向量就变号，两个向量共线时为零。重积分换元公式里的 Jacobi 行列式，在这套语言里是自动出现的。

有了这套语言，四个定理合并成一行：$\int_M\dd\omega=\int_{\partial M}\omega$。

# 讲解

## 微分形式与外积

设 $U\subseteq\R^n$ 是开集，坐标为 $x_1,\dots,x_n$。

- **$0$-形式**是 $U$ 上的光滑函数。
- **$1$-形式**是 $\omega=a_1\,\dd x_1+\cdots+a_n\,\dd x_n$，系数 $a_i$ 是光滑函数。在每一点，它是切向量空间上的线性函数（对偶空间的元素）：$\dd x_i$ 取出向量的第 $i$ 个分量，$\dd x_1,\dots,\dd x_n$ 是标准基的对偶基。
- **$k$-形式**是形如 $\displaystyle\sum_{i_1<\cdots<i_k}a_{i_1\cdots i_k}\,\dd x_{i_1}\wedge\cdots\wedge\dd x_{i_k}$ 的表达式。

**外积** $\wedge$ 满足结合律、对加法和函数数乘的分配律，以及

$$\dd x_i\wedge\dd x_j=-\dd x_j\wedge\dd x_i,\qquad\dd x_i\wedge\dd x_i=0.$$

由此，对 $k$-形式 $\alpha$ 和 $l$-形式 $\beta$，

$$\alpha\wedge\beta=(-1)^{kl}\,\beta\wedge\alpha.$$

两个 $1$-形式反交换；偶数次的形式与任何形式交换。$\R^n$ 上次数大于 $n$ 的形式都是零（必有重复的 $\dd x_i$）。

$2$-形式作用在一对向量上得到行列式：$(\dd x\wedge\dd y)(v,w)=v_1w_2-v_2w_1$，即 $v,w$ 在 $xy$ 平面上的投影张成的有向面积。

**$\R^3$ 中的字典**

| 次数 | 一般形式 | 对应的经典对象 |
| --- | --- | --- |
| $0$ | $f$ | 函数 |
| $1$ | $P\,\dd x+Q\,\dd y+R\,\dd z$ | 向量场 $(P,Q,R)$，沿曲线积分得功或环量 |
| $2$ | $P\,\dd y\wedge\dd z+Q\,\dd z\wedge\dd x+R\,\dd x\wedge\dd y$ | 向量场 $(P,Q,R)$，在曲面上积分得通量 |
| $3$ | $f\,\dd x\wedge\dd y\wedge\dd z$ | 函数，在区域上积分 |

在这个字典下，两个 $1$-形式的外积对应向量积，$1$-形式与 $2$-形式的外积对应数量积。

## 外微分

> **定义** 对函数 $f$，$\dd f=\displaystyle\sum_i\frac{\partial f}{\partial x_i}\,\dd x_i$。对 $k$-形式 $\omega=\sum a_I\,\dd x_I$（$\dd x_I$ 表示 $\dd x_{i_1}\wedge\cdots\wedge\dd x_{i_k}$），
> $$\dd\omega=\sum_I\dd a_I\wedge\dd x_I.$$

$\dd$ 把 $k$-形式变成 $(k+1)$-形式。它有三条基本性质：

1. 线性：$\dd(\alpha+\beta)=\dd\alpha+\dd\beta$；
2. Leibniz 法则：若 $\alpha$ 是 $k$-形式，$\dd(\alpha\wedge\beta)=\dd\alpha\wedge\beta+(-1)^k\alpha\wedge\dd\beta$；
3. $\dd\circ\dd=0$：对任意形式 $\omega$，$\dd(\dd\omega)=0$。

**在 $\R^3$ 中，$\dd$ 就是梯度、旋度、散度：**

$$\begin{aligned}\dd f&=f_x\,\dd x+f_y\,\dd y+f_z\,\dd z,\\\dd(P\,\dd x+Q\,\dd y+R\,\dd z)&=(R_y-Q_z)\,\dd y\wedge\dd z+(P_z-R_x)\,\dd z\wedge\dd x+(Q_x-P_y)\,\dd x\wedge\dd y,\\\dd(P\,\dd y\wedge\dd z+Q\,\dd z\wedge\dd x+R\,\dd x\wedge\dd y)&=(P_x+Q_y+R_z)\,\dd x\wedge\dd y\wedge\dd z.\end{aligned}$$

于是 $\dd^2=0$ 同时包含了两个熟悉的恒等式：$\operatorname{curl}(\operatorname{grad}f)=0$ 和 $\operatorname{div}(\operatorname{curl}\mathbf F)=0$。

## 拉回

设 $\varphi:V\to U$ 是光滑映射（$V\subseteq\R^m$，坐标 $t_1,\dots,t_m$），$\omega$ 是 $U$ 上的形式。**拉回** $\varphi^*\omega$ 是 $V$ 上的形式，计算方法就是代入：把 $x_i$ 换成 $\varphi_i(t)$，把 $\dd x_i$ 换成 $\dd\varphi_i=\sum_j\dfrac{\partial\varphi_i}{\partial t_j}\dd t_j$。

拉回与一切运算相容：

$$\varphi^*(\alpha\wedge\beta)=\varphi^*\alpha\wedge\varphi^*\beta,\qquad\varphi^*(\dd\omega)=\dd(\varphi^*\omega),\qquad(\varphi\circ\psi)^*=\psi^*\circ\varphi^*.$$

当 $m=n$ 时，最高次形式的拉回自动产生 Jacobi 行列式：

$$\varphi^*(f\,\dd x_1\wedge\cdots\wedge\dd x_n)=(f\circ\varphi)\,\det(D\varphi)\,\dd t_1\wedge\cdots\wedge\dd t_n.$$

这就是重积分的换元公式。向量场不能沿任意光滑映射搬运，微分形式可以，这是形式比向量场更适合做积分的原因。

## 积分与广义 Stokes 定理

区域 $D\subseteq\R^k$ 上的 $k$-形式按 $\int_Df\,\dd t_1\wedge\cdots\wedge\dd t_k=\int_Df\,\dd t_1\cdots\dd t_k$ 积分。对由 $\varphi:D\to\R^n$ 参数化的 $k$ 维有向曲面 $M$ 和 $k$-形式 $\omega$，定义

$$\int_M\omega=\int_D\varphi^*\omega.$$

由换元公式，结果与保持定向的重新参数化无关；定向反过来，积分变号。$k=1$ 时这是第二型曲线积分，$k=2$ 时是第二型曲面积分（通量）。

> **定理（广义 Stokes 定理）** 设 $M$ 是紧致的 $k$ 维有向带边流形，边界 $\partial M$ 取诱导定向，$\omega$ 是 $M$ 上的光滑 $(k-1)$-形式。则
> $$\int_M\dd\omega=\int_{\partial M}\omega.$$

诱导定向的规则是“外法向在前”：平面区域的边界取逆时针方向（区域在左侧），空间区域的边界曲面取外法向。

| $M$ | $\omega$ | 得到的经典定理 |
| --- | --- | --- |
| 区间 $[a,b]$ | 函数 $f$ | Newton–Leibniz：$\int_a^bf'\,\dd x=f(b)-f(a)$ |
| 平面区域 $D$ | $P\,\dd x+Q\,\dd y$ | Green：$\iint_D(Q_x-P_y)\,\dd x\,\dd y=\oint_{\partial D}P\,\dd x+Q\,\dd y$ |
| $\R^3$ 中的曲面 $\Sigma$ | $P\,\dd x+Q\,\dd y+R\,\dd z$ | Stokes：旋度穿过 $\Sigma$ 的通量等于沿 $\partial\Sigma$ 的环量 |
| 空间区域 $\Omega$ | 通量 $2$-形式 | Gauss：$\iiint_\Omega\operatorname{div}\mathbf F\,\dd V=\iint_{\partial\Omega}\mathbf F\cdot\mathbf n\,\dd S$ |

**证明思路** 用单位分解把 $\omega$ 拆成支集很小的若干项，再用参数化拉回，问题归结为矩形（或半空间）上的情形，这时只需对一个变量用 Newton–Leibniz 公式。以矩形 $R=[a,b]\times[c,d]$、$\omega=P\,\dd x+Q\,\dd y$ 为例：

$$\int_R\dd\omega=\iint_R(Q_x-P_y)\,\dd x\,\dd y=\int_c^d\bigl[Q(b,y)-Q(a,y)\bigr]\dd y-\int_a^b\bigl[P(x,d)-P(x,c)\bigr]\dd x.$$

右边四项恰好是 $\omega$ 沿右、左、上、下四条边按逆时针方向的积分。

## 闭形式与恰当形式

若 $\dd\omega=0$，称 $\omega$ 为**闭形式**；若存在 $\eta$ 使 $\omega=\dd\eta$，称 $\omega$ 为**恰当形式**。由 $\dd^2=0$，恰当形式一定是闭的。反过来是否成立，取决于区域的形状。

> **定理（Poincaré 引理）** 在星形开集（例如 $\R^n$、开球）上，次数 $k\ge1$ 的闭形式都是恰当的。

**反例。** 在 $\R^2\setminus\{0\}$ 上令

$$\omega=\frac{x\,\dd y-y\,\dd x}{x^2+y^2}.$$

直接计算 $\dd\omega=0$。但沿单位圆 $\gamma(t)=(\cos t,\sin t)$ 积分，$\gamma^*\omega=\dd t$，$\oint\omega=2\pi\ne0$。假如 $\omega=\dd f$，沿闭曲线的积分应为 $f$ 在起点和终点的值之差，即 $0$。所以 $\omega$ 闭而不恰当。局部地 $\omega=\dd\theta$（极角的微分），但极角 $\theta$ 不能在整个 $\R^2\setminus\{0\}$ 上连续地定义。

闭而不恰当的形式探测到的是区域里的“洞”。商空间“闭形式 / 恰当形式”称为 de Rham 上同调，它是区域的拓扑不变量。用物理的语言，$1$-形式闭相当于向量场无旋，恰当相当于有势；无旋场在单连通区域上一定有势，在有“洞”的区域上则未必。

# 例题

## 例 1：计算外微分

设 $\omega=xy\,\dd x+yz\,\dd y+zx\,\dd z$。求 $\dd\omega$，并直接验证 $\dd(\dd\omega)=0$。

### 解

逐项用定义 $\dd(a\,\dd x_i)=\dd a\wedge\dd x_i$：

$$\begin{aligned}\dd(xy)\wedge\dd x&=(y\,\dd x+x\,\dd y)\wedge\dd x=x\,\dd y\wedge\dd x=-x\,\dd x\wedge\dd y,\\\dd(yz)\wedge\dd y&=(z\,\dd y+y\,\dd z)\wedge\dd y=y\,\dd z\wedge\dd y=-y\,\dd y\wedge\dd z,\\\dd(zx)\wedge\dd z&=(x\,\dd z+z\,\dd x)\wedge\dd z=z\,\dd x\wedge\dd z=-z\,\dd z\wedge\dd x.\end{aligned}$$

每一行里含重复因子的项（如 $\dd x\wedge\dd x$）为零。相加：

$$\dd\omega=-y\,\dd y\wedge\dd z-z\,\dd z\wedge\dd x-x\,\dd x\wedge\dd y.$$

**与旋度对照。** 向量场 $\mathbf F=(xy,yz,zx)$ 的旋度是 $(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)=(-y,-z,-x)$，与上式的系数一致。

**验证 $\dd^2=0$。** $\dd\omega$ 对应向量场 $(-y,-z,-x)$，

$$\dd(\dd\omega)=\left(\frac{\partial(-y)}{\partial x}+\frac{\partial(-z)}{\partial y}+\frac{\partial(-x)}{\partial z}\right)\dd x\wedge\dd y\wedge\dd z=0.$$

## 例 2：极坐标变换下的拉回

设 $\varphi(r,\theta)=(r\cos\theta,\ r\sin\theta)$。求 $\varphi^*(\dd x\wedge\dd y)$ 和 $\varphi^*(x\,\dd y-y\,\dd x)$。

### 解

代入 $x=r\cos\theta$，$y=r\sin\theta$：

$$\dd x=\cos\theta\,\dd r-r\sin\theta\,\dd\theta,\qquad\dd y=\sin\theta\,\dd r+r\cos\theta\,\dd\theta.$$

**面积形式。** 展开外积，$\dd r\wedge\dd r=\dd\theta\wedge\dd\theta=0$：

$$\dd x\wedge\dd y=r\cos^2\theta\,\dd r\wedge\dd\theta-r\sin^2\theta\,\dd\theta\wedge\dd r=r(\cos^2\theta+\sin^2\theta)\,\dd r\wedge\dd\theta=r\,\dd r\wedge\dd\theta.$$

系数 $r$ 正是极坐标变换的 Jacobi 行列式，“$\dd x\,\dd y=r\,\dd r\,\dd\theta$”在这里是一个可以算出来的等式。

**$1$-形式。**

$$x\,\dd y-y\,\dd x=r\cos\theta(\sin\theta\,\dd r+r\cos\theta\,\dd\theta)-r\sin\theta(\cos\theta\,\dd r-r\sin\theta\,\dd\theta)=r^2\,\dd\theta.$$

$\dd r$ 的系数抵消。所以 $\varphi^*\left(\dfrac{x\,\dd y-y\,\dd x}{x^2+y^2}\right)=\dd\theta$，这解释了为什么把这个形式称为“$\dd\theta$”。

## 例 3：用两种方法计算球面上的积分

设 $\omega=x\,\dd y\wedge\dd z+y\,\dd z\wedge\dd x+z\,\dd x\wedge\dd y$，$S^2$ 是单位球面，取外法向。求 $\int_{S^2}\omega$。

### 解

**方法一：Stokes 定理。** $S^2=\partial B$，$B$ 是单位球体。

$$\dd\omega=(1+1+1)\,\dd x\wedge\dd y\wedge\dd z,\qquad\int_{S^2}\omega=\int_B3\,\dd x\wedge\dd y\wedge\dd z=3\cdot\frac{4\pi}3=4\pi.$$

**方法二：参数化后拉回。** $\varphi(\theta,\phi)=(\sin\theta\cos\phi,\ \sin\theta\sin\phi,\ \cos\theta)$，$0\le\theta\le\pi$，$0\le\phi\le2\pi$（这个顺序对应外法向）。

$$\dd x=\cos\theta\cos\phi\,\dd\theta-\sin\theta\sin\phi\,\dd\phi,\quad\dd y=\cos\theta\sin\phi\,\dd\theta+\sin\theta\cos\phi\,\dd\phi,\quad\dd z=-\sin\theta\,\dd\theta.$$

逐个计算：

$$\dd y\wedge\dd z=\sin^2\theta\cos\phi\,\dd\theta\wedge\dd\phi,\qquad\dd z\wedge\dd x=\sin^2\theta\sin\phi\,\dd\theta\wedge\dd\phi,\qquad\dd x\wedge\dd y=\sin\theta\cos\theta\,\dd\theta\wedge\dd\phi.$$

于是

$$\varphi^*\omega=\left(\sin^3\theta\cos^2\phi+\sin^3\theta\sin^2\phi+\sin\theta\cos^2\theta\right)\dd\theta\wedge\dd\phi=\sin\theta\,\dd\theta\wedge\dd\phi.$$

$$\int_{S^2}\omega=\int_0^{2\pi}\!\!\int_0^\pi\sin\theta\,\dd\theta\,\dd\phi=4\pi.$$

两种方法结果相同。$\varphi^*\omega=\sin\theta\,\dd\theta\wedge\dd\phi$ 是球面的面积元，所以 $\omega$ 限制在球面上就是面积形式，积分得到球面面积 $4\pi$。

# 易错点

- 忽略顺序。$\dd y\wedge\dd x=-\dd x\wedge\dd y$；$\R^3$ 中 $2$-形式的标准写法用循环顺序 $\dd y\wedge\dd z,\ \dd z\wedge\dd x,\ \dd x\wedge\dd y$，写成 $\dd x\wedge\dd z$ 时系数要变号。
- 求外微分时保留了本应为零的项。$\dd(P\,\dd x)=\dd P\wedge\dd x$ 中 $P_x\,\dd x\wedge\dd x=0$，只剩下对其他变量的偏导。
- Leibniz 法则漏掉符号。$\dd(\alpha\wedge\beta)=\dd\alpha\wedge\beta+(-1)^k\alpha\wedge\dd\beta$，$\alpha$ 是奇数次形式时第二项带负号。
- 认为闭形式一定恰当。这只在星形区域（更一般地，没有相应“洞”的区域）上成立；$\R^2\setminus\{0\}$ 上的 $\dd\theta$ 是标准反例。
- 用 Stokes 定理时不管定向。边界必须取诱导定向；定向取反，积分变号。

# 题库

## [tf] 难度1
对任意光滑的微分形式 $\omega$，都有 $\dd(\dd\omega)=0$。

= 对

### 解析
这是外微分的基本性质 $\dd^2=0$，来源于二阶混合偏导数可以交换次序，而 $\dd x_i\wedge\dd x_j$ 关于 $i,j$ 反对称，两者相乘求和后恰好抵消。在 $\R^3$ 中它就是“梯度的旋度为零”和“旋度的散度为零”。

## [fill] 难度2
把 $(2\,\dd x+3\,\dd y)\wedge(\dd x-\dd y)$ 写成 $c\,\dd x\wedge\dd y$ 的形式，则 $c=$ ____

= -5

### 解析
展开：$2\,\dd x\wedge\dd x-2\,\dd x\wedge\dd y+3\,\dd y\wedge\dd x-3\,\dd y\wedge\dd y$。其中 $\dd x\wedge\dd x=\dd y\wedge\dd y=0$，$\dd y\wedge\dd x=-\dd x\wedge\dd y$，所以结果是 $(-2-3)\,\dd x\wedge\dd y=-5\,\dd x\wedge\dd y$。$c$ 就是系数行列式 $\begin{vmatrix}2&3\\1&-1\end{vmatrix}=-5$。

## [choice] 难度2
设 $\omega=x^2y\,\dd x+xy\,\dd y$，则 $\dd\omega$ 等于

- (x) $(y-x^2)\,\dd x\wedge\dd y$
- ( ) $(y+x^2)\,\dd x\wedge\dd y$
- ( ) $(x^2-y)\,\dd x\wedge\dd y$
- ( ) $(2xy+x)\,\dd x\wedge\dd y$

### 解析
$\dd(x^2y)\wedge\dd x=(2xy\,\dd x+x^2\,\dd y)\wedge\dd x=x^2\,\dd y\wedge\dd x=-x^2\,\dd x\wedge\dd y$；$\dd(xy)\wedge\dd y=(y\,\dd x+x\,\dd y)\wedge\dd y=y\,\dd x\wedge\dd y$。相加得 $(y-x^2)\,\dd x\wedge\dd y$，即 $(Q_x-P_y)\,\dd x\wedge\dd y$。$(y+x^2)$ 是忘了 $\dd y\wedge\dd x$ 要变号；$(2xy+x)$ 是误用了 $P_x+Q_y$。

## [fill] 难度3
设 $\varphi(u,v)=(u^2-v^2,\ 2uv)$，$\varphi^*(\dd x\wedge\dd y)=c(u,v)\,\dd u\wedge\dd v$，则 $c(1,1)=$ ____

= 8

### 解析
$\dd x=2u\,\dd u-2v\,\dd v$，$\dd y=2v\,\dd u+2u\,\dd v$。$\dd x\wedge\dd y=4u^2\,\dd u\wedge\dd v-4v^2\,\dd v\wedge\dd u=4(u^2+v^2)\,\dd u\wedge\dd v$。所以 $c(u,v)=4(u^2+v^2)$，$c(1,1)=8$。$c$ 就是 Jacobi 行列式 $\begin{vmatrix}2u&-2v\\2v&2u\end{vmatrix}$；这个映射是复平面上的 $z\mapsto z^2$，面积放大率为 $|2z|^2$。

## [multi] 难度3
下列关于微分形式的命题中，正确的有

- (x) 恰当形式一定是闭形式
- ( ) 在任意开集上，闭的 $1$-形式一定是恰当形式
- (x) 在 $\R^n$ 上，闭的 $1$-形式一定是恰当形式
- (x) 对任意两个 $1$-形式 $\alpha,\beta$，有 $\alpha\wedge\beta=-\beta\wedge\alpha$
- ( ) 对任意 $1$-形式 $\alpha$ 和 $2$-形式 $\beta$，有 $\alpha\wedge\beta=-\beta\wedge\alpha$

### 解析
恰当推出闭是因为 $\dd^2=0$。$\R^n$ 是星形区域，由 Poincaré 引理闭形式恰当；但在有洞的区域上不成立，$\R^2\setminus\{0\}$ 上的 $\dfrac{x\,\dd y-y\,\dd x}{x^2+y^2}$ 闭而不恰当。交换律是 $\alpha\wedge\beta=(-1)^{kl}\beta\wedge\alpha$：两个 $1$-形式 $(-1)^{1}=-1$ 反交换；$1$-形式与 $2$-形式 $(-1)^{2}=1$ 可交换，例如 $\dd x\wedge(\dd y\wedge\dd z)=(\dd y\wedge\dd z)\wedge\dd x$。

## [choice] 难度3
设 $C$ 是圆周 $(x-3)^2+y^2=1$，取逆时针方向。$\displaystyle\oint_C\frac{x\,\dd y-y\,\dd x}{x^2+y^2}$ 等于

- (x) $0$
- ( ) $2\pi$
- ( ) $\pi$
- ( ) $-2\pi$

### 解析
被积形式 $\omega$ 在 $\R^2\setminus\{0\}$ 上是闭的。圆周 $C$ 所围的圆盘 $D$ 不含原点，$\omega$ 在 $D$ 上光滑，由 Stokes 定理 $\oint_C\omega=\iint_D\dd\omega=0$。几何上 $\omega=\dd\theta$，绕 $C$ 一圈极角先增后减，净变化为零。只有当闭曲线把原点围在里面时积分才是 $\pm2\pi$。

## [fill] 难度4
设 $\omega=x^2\,\dd y\wedge\dd z+y\,\dd z\wedge\dd x+z\,\dd x\wedge\dd y$，$\partial Q$ 是单位立方体 $Q=[0,1]^3$ 的表面，取外法向。则 $\displaystyle\int_{\partial Q}\omega=$ ____

= 3

### 解析
$\dd\omega=(2x+1+1)\,\dd x\wedge\dd y\wedge\dd z$。由 Stokes 定理（即 Gauss 公式），$\int_{\partial Q}\omega=\iiint_Q(2x+2)\,\dd V=2\cdot\dfrac12+2=3$。直接验证：在面 $x=1$ 上只有第一项有贡献，积分为 $1$；$y=1$、$z=1$ 上各为 $1$；在 $x=0$、$y=0$、$z=0$ 三个面上被积形式为零。合计 $3$。

## [open] 难度4
设 $U\subseteq\R^n$ 是开集。

1. 证明对光滑函数 $f$ 有 $\dd(\dd f)=0$；
2. 证明对任意光滑 $k$-形式 $\omega$ 有 $\dd(\dd\omega)=0$；
3. 说明在 $\R^3$ 中这对应哪两个向量分析恒等式。

### 解析
先注意一点：定义 $\dd(a\,\dd x_{j_1}\wedge\cdots\wedge\dd x_{j_k})=\dd a\wedge\dd x_{j_1}\wedge\cdots\wedge\dd x_{j_k}$ 对任意次序的指标都成立（不必递增）。因为把指标重排成递增顺序时两边同乘一个符号；有重复指标时两边都是零。

**(1)** $\dd f=\sum_j\dfrac{\partial f}{\partial x_j}\dd x_j$，于是

$$\dd(\dd f)=\sum_j\dd\!\left(\frac{\partial f}{\partial x_j}\right)\wedge\dd x_j=\sum_{i,j}\frac{\partial^2f}{\partial x_i\partial x_j}\,\dd x_i\wedge\dd x_j.$$

$i=j$ 的项因 $\dd x_i\wedge\dd x_i=0$ 消失。对 $i\ne j$，把 $(i,j)$ 项与 $(j,i)$ 项配对：

$$\frac{\partial^2f}{\partial x_i\partial x_j}\,\dd x_i\wedge\dd x_j+\frac{\partial^2f}{\partial x_j\partial x_i}\,\dd x_j\wedge\dd x_i=\left(\frac{\partial^2f}{\partial x_i\partial x_j}-\frac{\partial^2f}{\partial x_j\partial x_i}\right)\dd x_i\wedge\dd x_j=0,$$

因为 $f$ 光滑，混合偏导数相等。所以 $\dd(\dd f)=0$。

**(2)** 由线性，只需对 $\omega=a\,\dd x_I$ 证明（$a$ 是光滑函数，$\dd x_I=\dd x_{i_1}\wedge\cdots\wedge\dd x_{i_k}$）。

$$\dd\omega=\dd a\wedge\dd x_I=\sum_j\frac{\partial a}{\partial x_j}\,\dd x_j\wedge\dd x_I.$$

再作用一次 $\dd$（用开头的说明）：

$$\dd(\dd\omega)=\sum_j\dd\!\left(\frac{\partial a}{\partial x_j}\right)\wedge\dd x_j\wedge\dd x_I=\left(\sum_{i,j}\frac{\partial^2a}{\partial x_i\partial x_j}\,\dd x_i\wedge\dd x_j\right)\wedge\dd x_I=\dd(\dd a)\wedge\dd x_I=0,$$

最后一步用了 (1)。

**(3)** 在 $\R^3$ 的字典下：

- $f$ 是 $0$-形式时，$\dd f$ 对应 $\operatorname{grad}f$，再作用 $\dd$ 对应取旋度，所以 $\dd(\dd f)=0$ 即 $\operatorname{curl}(\operatorname{grad}f)=0$；
- $\omega$ 是对应向量场 $\mathbf F$ 的 $1$-形式时，$\dd\omega$ 对应 $\operatorname{curl}\mathbf F$，再作用 $\dd$ 对应取散度，所以 $\dd(\dd\omega)=0$ 即 $\operatorname{div}(\operatorname{curl}\mathbf F)=0$。

两个恒等式的证明都归结为同一件事：对称的二阶偏导数与反对称的外积相乘后求和为零。

## [open] 难度5
设 $D=\{(u,v):u^2+v^2\le1\}$ 是闭单位圆盘，$S^1=\partial D$。用 Stokes 定理证明：不存在光滑映射 $r:D\to\R^2$，使得 $r(D)\subseteq S^1$ 且对所有 $p\in S^1$ 有 $r(p)=p$。

### 解析
反设这样的 $r=(f,g)$ 存在，其中 $f,g$ 是 $D$ 上的光滑函数，满足 $f^2+g^2=1$，且在 $S^1$ 上 $f=u$，$g=v$。

取 $\R^2$ 上的 $1$-形式 $\omega=x\,\dd y-y\,\dd x$，考虑它的拉回

$$\eta=r^*\omega=f\,\dd g-g\,\dd f.$$

**第一步：$\dd\eta=0$。** 直接计算 $\dd\eta=\dd f\wedge\dd g-\dd g\wedge\dd f=2\,\dd f\wedge\dd g$。对恒等式 $f^2+g^2=1$ 求外微分：

$$f\,\dd f+g\,\dd g=0.$$

两边右乘 $\wedge\,\dd g$，得 $f\,\dd f\wedge\dd g=0$；两边左乘 $\dd f\,\wedge$，得 $g\,\dd f\wedge\dd g=0$。分别乘以 $f$ 和 $g$ 后相加：

$$(f^2+g^2)\,\dd f\wedge\dd g=\dd f\wedge\dd g=0.$$

所以 $\dd\eta=0$。（这是在说 $r$ 的 Jacobi 行列式处处为零：$r$ 的像落在一维的圆周上，不可能有二维的面积。）

**第二步：用 Stokes 定理。**

$$\int_{S^1}\eta=\int_D\dd\eta=0.$$

**第三步：直接计算边界上的积分。** 用 $\gamma(t)=(\cos t,\sin t)$，$0\le t\le2\pi$ 参数化 $S^1$（逆时针，即诱导定向）。因为 $r$ 在 $S^1$ 上是恒等映射，$r\circ\gamma=\gamma$，所以

$$\int_{S^1}\eta=\int_0^{2\pi}\gamma^*(r^*\omega)=\int_0^{2\pi}(r\circ\gamma)^*\omega=\int_0^{2\pi}\gamma^*\omega=\int_0^{2\pi}\bigl(\cos t\cdot\cos t-\sin t\cdot(-\sin t)\bigr)\dd t=2\pi.$$

**矛盾。** 第二步给出 $0$，第三步给出 $2\pi$。所以这样的 $r$ 不存在。

**注** 这就是“圆盘不能收缩到它的边界上”（无收缩定理）的光滑版本，由它可以推出 Brouwer 不动点定理。同一结论在拓扑学中用基本群证明：$\pi_1(S^1)\cong\Z$ 而 $\pi_1(D)$ 平凡。这里的证明把 $\Z$ 换成了积分 $\oint\dd\theta=2\pi$，闭而不恰当的形式 $\dd\theta$ 起的作用与基本群的生成元相同。这种论证可以原样推广到高维，而基本群不行。
