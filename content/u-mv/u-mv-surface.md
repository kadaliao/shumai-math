---
id: u-mv-surface
summary: 两类曲面积分的定义与计算，散度与旋度，以及把边界上的积分化为内部积分的 Gauss 公式和 Stokes 公式。
---

# 直觉

曲面积分是曲线积分升一维的版本，同样分两类。

**第一类**：一张弯曲的薄壳，面密度为 $f$，总质量是 $\iint_Sf\,\dd S$。关键是面积微元 $\dd S$ 怎么算。一小块倾斜的曲面投影到 $xy$ 平面上，面积会缩小，缩小的比例是曲面法线与 $z$ 轴夹角 $\gamma$ 的余弦：$\dd\sigma=|\cos\gamma|\,\dd S$。

```geo
点: a(0,0) b(4,0) c(5.2,1.4) d(1.2,1.4) p(0,2.6) q(4,3.8) r(5.2,5.6) s(1.2,4.4)
填充: p-q-r-s
线段: p-q-r-s-p
线段: a-b-c-d-a
虚线: p-a q-b r-c s-d
文字: (2.6,4.1) 曲面上的小块 dS
文字: (2.6,0.7) 投影 dσ
```

对曲面 $z=z(x,y)$，$\dfrac1{|\cos\gamma|}=\sqrt{1+z_x^2+z_y^2}$，所以 $\dd S=\sqrt{1+z_x^2+z_y^2}\,\dd x\dd y$。

**第二类**：流体以速度场 $v$ 流动，单位时间内穿过曲面 $S$ 的流量是多少？只有垂直于曲面的速度分量才对流量有贡献，所以流量是 $\iint_Sv\cdot n\,\dd S$。它依赖于法向量 $n$ 指向曲面的哪一侧：换一侧，流量变号。

两个大定理都在说同一件事：**边界上的积分等于内部某种“导数”的积分**。

- **Gauss 公式**：流出一个封闭曲面的总流量，等于内部所有“源”的强度之和。源的强度由**散度**度量。
- **Stokes 公式**：沿一张曲面的边界曲线的环流量，等于曲面上各处“微小旋转”的总和。旋转由**旋度**度量。

它们与 Newton–Leibniz 公式、Green 公式是一家人。

# 讲解

## 第一类曲面积分（对面积）

设光滑曲面 $S$：$z=z(x,y)$，$(x,y)\in D$。它的**面积**为

$$A=\iint_D\sqrt{1+z_x^2+z_y^2}\,\dd x\dd y.$$

函数 $f$ 在 $S$ 上的第一类曲面积分定义为 Riemann 和 $\sum f(\xi_i,\eta_i,\zeta_i)\Delta S_i$ 的极限，计算公式为

$$\iint_Sf(x,y,z)\,\dd S=\iint_Df\bigl(x,y,z(x,y)\bigr)\sqrt{1+z_x^2+z_y^2}\,\dd x\dd y.$$

对参数曲面 $r=r(u,v)$，$(u,v)\in D'$：$\dd S=|r_u\times r_v|\,\dd u\dd v$。例如半径为 $a$ 的球面用球坐标的两个角参数化，$\dd S=a^2\sin\varphi\,\dd\varphi\dd\theta$。

第一类曲面积分与曲面的侧无关。

## 第二类曲面积分（对坐标）

**曲面的侧。** 若曲面上可以连续地指定单位法向量 $n$，称它是**双侧曲面**，选定 $n$ 就选定了一侧，得到**有向曲面**。$z=z(x,y)$ 有上侧（$n$ 的第三分量为正）和下侧；封闭曲面有外侧和内侧。Möbius 带是单侧曲面，不在讨论范围内。

**定义。** 设 $F=(P,Q,R)$，$S$ 是有向曲面，单位法向量 $n=(\cos\alpha,\cos\beta,\cos\gamma)$。

$$\iint_SP\,\dd y\dd z+Q\,\dd z\dd x+R\,\dd x\dd y=\iint_SF\cdot n\,\dd S=\iint_S(P\cos\alpha+Q\cos\beta+R\cos\gamma)\,\dd S.$$

记号 $\dd x\dd y$ 代表 $\cos\gamma\,\dd S$，是面积微元在 $xy$ 平面上的**带符号**的投影。这个量称为 $F$ 穿过 $S$（指定一侧）的**通量**。

**计算。** 设 $S$：$z=z(x,y)$，$(x,y)\in D$。

$$\iint_SR\,\dd x\dd y=\pm\iint_DR\bigl(x,y,z(x,y)\bigr)\,\dd x\dd y,$$

上侧取正号，下侧取负号。三项也可以一次投影到 $xy$ 平面：上侧的法向量与 $(-z_x,-z_y,1)$ 同向，

$$\iint_SP\,\dd y\dd z+Q\,\dd z\dd x+R\,\dd x\dd y=\pm\iint_D\bigl(-Pz_x-Qz_y+R\bigr)\,\dd x\dd y.$$

- 改变曲面的侧，积分变号。
- 若曲面是垂直于 $xy$ 平面的柱面，则 $\cos\gamma=0$，$\iint_SR\,\dd x\dd y=0$；在平面 $z=c$ 上，$\dd y\dd z$ 与 $\dd z\dd x$ 两项为零。

## Gauss 公式与散度

向量场 $F=(P,Q,R)$ 的**散度**是数量场

$$\operatorname{div}F=\nabla\cdot F=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}.$$

> **定理（Gauss 公式）** 设空间有界闭区域 $\Omega$ 的边界 $\partial\Omega$ 是分片光滑的封闭曲面，取**外侧**；$P,Q,R$ 在 $\Omega$ 上有连续偏导数。则
> $$\oiint_{\partial\Omega}P\,\dd y\dd z+Q\,\dd z\dd x+R\,\dd x\dd y=\iiint_\Omega\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}\right)\dd V,$$
> 即 $\displaystyle\oiint_{\partial\Omega}F\cdot n\,\dd S=\iiint_\Omega\operatorname{div}F\,\dd V$。

**证明思路** 与 Green 公式相同。设 $\Omega=\{(x,y)\in D,\ z_1(x,y)\le z\le z_2(x,y)\}$，

$$\iiint_\Omega\frac{\partial R}{\partial z}\,\dd V=\iint_D\bigl[R(x,y,z_2)-R(x,y,z_1)\bigr]\dd x\dd y=\oiint_{\partial\Omega}R\,\dd x\dd y,$$

因为顶面取上侧、底面取下侧、侧面是柱面（贡献为零）。另两项同理，一般区域用分割处理。

**散度的意义**：把公式用于缩向点 $M$ 的小区域并用积分中值定理，

$$\operatorname{div}F(M)=\lim_{\Omega\to M}\frac1{V(\Omega)}\oiint_{\partial\Omega}F\cdot n\,\dd S,$$

即单位体积的流出量。$\operatorname{div}F>0$ 处有“源”，$<0$ 处有“汇”。

**常见用法**：封闭曲面上的积分化为三重积分；不封闭时**补面**；有奇点时挖去小球。例如 $F=\dfrac{(x,y,z)}{(x^2+y^2+z^2)^{3/2}}$ 在原点以外散度为零，但它穿过任何包围原点的封闭曲面（外侧）的通量都是 $4\pi$，不是 $0$。

## Stokes 公式与旋度

向量场 $F=(P,Q,R)$ 的**旋度**是向量场

$$\operatorname{rot}F=\nabla\times F=\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right).$$

> **定理（Stokes 公式）** 设 $S$ 是分片光滑的有向曲面，边界 $\partial S$ 是分段光滑的闭曲线，其方向与 $S$ 的侧符合**右手规则**（右手四指沿 $\partial S$ 的方向弯曲时，拇指指向 $S$ 的法向量一侧）；$P,Q,R$ 在包含 $S$ 的某个空间区域内有连续偏导数。则
> $$\oint_{\partial S}P\,\dd x+Q\,\dd y+R\,\dd z=\iint_S\operatorname{rot}F\cdot n\,\dd S.$$

当 $S$ 是 $xy$ 平面上的区域（取上侧）时，它就是 Green 公式。

- 右边只依赖于边界：以同一条闭曲线为边界的不同曲面给出相同的结果，计算时可以挑最简单的曲面（通常是平面片）。
- 旋度在方向 $n$ 上的分量是垂直于 $n$ 的小平面内单位面积的环流量。
- 在全空间（或球、长方体这类没有“洞”的区域）上，$\operatorname{rot}F=0$ 等价于 $\int P\,\dd x+Q\,\dd y+R\,\dd z$ 与路径无关，也等价于 $F=\nabla u$ 有势函数。

## 一族公式

对充分光滑的函数和向量场，有恒等式 $\operatorname{rot}(\nabla u)=0$，$\operatorname{div}(\operatorname{rot}F)=0$。

| 公式 | 内部的积分 | 边界上的积分 |
| --- | --- | --- |
| Newton–Leibniz | $\int_a^bf'(x)\,\dd x$ | $f(b)-f(a)$ |
| Green | $\iint_D(Q_x-P_y)\,\dd x\dd y$ | $\oint_{\partial D}P\,\dd x+Q\,\dd y$ |
| Stokes | $\iint_S\operatorname{rot}F\cdot n\,\dd S$ | $\oint_{\partial S}F\cdot\dd r$ |
| Gauss | $\iiint_\Omega\operatorname{div}F\,\dd V$ | $\oiint_{\partial\Omega}F\cdot n\,\dd S$ |

在微分形式的语言里，它们统一为一个公式 $\int_{\partial M}\omega=\int_M\dd\omega$。

# 例题

## 例 1：第一类曲面积分

设 $S$ 是上半球面 $z=\sqrt{a^2-x^2-y^2}$（$a>0$），计算 $\displaystyle\iint_Sz\,\dd S$。

### 解

**面积微元。** $z_x=-\dfrac xz$，$z_y=-\dfrac yz$，

$$\sqrt{1+z_x^2+z_y^2}=\sqrt{\frac{z^2+x^2+y^2}{z^2}}=\frac az.$$

**计算。** 投影区域 $D$：$x^2+y^2\le a^2$。

$$\iint_Sz\,\dd S=\iint_Dz\cdot\frac az\,\dd x\dd y=a\iint_D\dd x\dd y=a\cdot\pi a^2=\pi a^3.$$

除以半球面的面积 $2\pi a^2$，得均匀半球壳的质心高度 $\dfrac a2$。

（因子 $\dfrac az$ 在球面边缘 $z=0$ 处无界，这里的二重积分应理解为反常积分；本题中它恰好被 $z$ 消去了。）

## 例 2：用两种方法算通量

设 $S$ 是球面 $x^2+y^2+z^2=a^2$，取外侧。计算 $I=\displaystyle\oiint_Sx\,\dd y\dd z+y\,\dd z\dd x+z\,\dd x\dd y$。

### 解

**方法一：化为第一类。** 球面外侧的单位法向量为 $n=\dfrac{(x,y,z)}a$，$F=(x,y,z)$，

$$F\cdot n=\frac{x^2+y^2+z^2}a=\frac{a^2}a=a.$$

这里把球面方程代入了被积函数（点在球面上）。所以 $I=a\cdot4\pi a^2=4\pi a^3$。

**方法二：Gauss 公式。** $\operatorname{div}F=1+1+1=3$，

$$I=\iiint_\Omega3\,\dd V=3\cdot\frac43\pi a^3=4\pi a^3.$$

两种方法一致。由方法二还得到体积公式 $V=\dfrac13\displaystyle\oiint_{\partial\Omega}x\,\dd y\dd z+y\,\dd z\dd x+z\,\dd x\dd y$。

## 例 3：补面后用 Gauss 公式

设 $S$ 是抛物面 $z=1-x^2-y^2$（$z\ge0$），取上侧。计算 $I=\displaystyle\iint_Sx\,\dd y\dd z+y\,\dd z\dd x+z\,\dd x\dd y$。

### 解

**补面。** $S$ 不封闭。补上底面 $S_1$：$z=0$，$x^2+y^2\le1$，取**下侧**。$S+S_1$ 是区域 $\Omega$（抛物面与 $xy$ 平面之间）的边界外侧。

**Gauss 公式。** $\operatorname{div}F=3$，$\Omega$ 的体积用柱坐标计算：

$$V=\int_0^{2\pi}\dd\theta\int_0^1(1-r^2)\,r\,\dd r=2\pi\left(\frac12-\frac14\right)=\frac\pi2,\qquad\oiint_{S+S_1}=3V=\frac{3\pi}2.$$

**底面上的积分。** 在 $S_1$ 上 $z=0$：$\dd y\dd z$、$\dd z\dd x$ 两项为零（平面 $z=0$ 的法向量沿 $z$ 轴），第三项的被积函数 $z=0$。所以 $\displaystyle\iint_{S_1}=0$。

**结论。** $I=\dfrac{3\pi}2-0=\dfrac{3\pi}2$。

**验证（直接计算）。** 上侧，$z_x=-2x$，$z_y=-2y$，

$$-Pz_x-Qz_y+R=2x^2+2y^2+(1-x^2-y^2)=1+r^2,\qquad I=\int_0^{2\pi}\dd\theta\int_0^1(1+r^2)\,r\,\dd r=2\pi\cdot\frac34=\frac{3\pi}2.$$

## 例 4：Stokes 公式

设 $\Gamma$ 是球面 $x^2+y^2+z^2=a^2$ 与平面 $x+y+z=0$ 的交线，从 $z$ 轴正向看去取逆时针方向。计算 $\displaystyle\oint_\Gamma y\,\dd x+z\,\dd y+x\,\dd z$。

### 解

**旋度。** $P=y$，$Q=z$，$R=x$：

$$\operatorname{rot}F=\left(\frac{\partial x}{\partial y}-\frac{\partial z}{\partial z},\ \frac{\partial y}{\partial z}-\frac{\partial x}{\partial x},\ \frac{\partial z}{\partial x}-\frac{\partial y}{\partial y}\right)=(-1,-1,-1).$$

**选曲面。** 取 $S$ 为平面 $x+y+z=0$ 上被 $\Gamma$ 围住的圆盘（半径 $a$，因为平面过球心）。按右手规则，$\Gamma$ 从上方看是逆时针，$S$ 应取上侧，$n=\dfrac{(1,1,1)}{\sqrt3}$。

**计算。**

$$\operatorname{rot}F\cdot n=\frac{-1-1-1}{\sqrt3}=-\sqrt3,\qquad\oint_\Gamma=\iint_S(-\sqrt3)\,\dd S=-\sqrt3\,\pi a^2.$$

# 易错点

- 计算第二类曲面积分时不看曲面的侧，漏掉下侧（或后侧、左侧）的负号。
- 用 Gauss 公式时曲面不封闭，或者方向不是外侧；补面后忘记减去补面上的积分。
- 化成三重积分后还把曲面方程代入被积函数。例如球面上 $\oiint(x^2+y^2+z^2)\,\dd S=a^2\cdot4\pi a^2$ 是对的，但球体上 $\iiint(x^2+y^2+z^2)\,\dd V\ne a^2\cdot V$。
- 第一类曲面积分漏掉因子 $\sqrt{1+z_x^2+z_y^2}$。
- 被积函数在区域内有奇点时直接套 Gauss 公式。

# 题库

## [fill] 难度1
向量场 $F=(x^2,\ y^2,\ z^2)$ 在点 $(1,2,3)$ 处的散度为 ____

= 12

### 解析
$\operatorname{div}F=\dfrac{\partial(x^2)}{\partial x}+\dfrac{\partial(y^2)}{\partial y}+\dfrac{\partial(z^2)}{\partial z}=2x+2y+2z$，在 $(1,2,3)$ 处为 $2+4+6=12$。

## [choice] 难度2
向量场 $F=(-y,\ x,\ 0)$ 的旋度是

- (x) $(0,0,2)$
- ( ) $(0,0,1)$
- ( ) $(0,0,0)$
- ( ) $(0,0,-2)$

### 解析
$P=-y$，$Q=x$，$R=0$。$\operatorname{rot}F=\left(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y\right)=(0-0,\ 0-0,\ 1-(-1))=(0,0,2)$。这个场是绕 $z$ 轴以角速度 $1$ 匀速旋转的速度场，旋度的大小是角速度的 $2$ 倍，方向沿转轴。

## [fill] 难度2
平面 $z=2x+2y$ 位于正方形 $0\le x\le1$、$0\le y\le1$ 上方的那一部分的面积为 ____

= 3

### 解析
$z_x=2$，$z_y=2$，$\sqrt{1+z_x^2+z_y^2}=\sqrt{1+4+4}=3$。面积为 $\displaystyle\iint_D3\,\dd x\dd y=3\times1=3$。倾斜的平面片的面积等于投影面积除以 $\cos\gamma$，这里 $\cos\gamma=\dfrac13$。

## [fill] 难度3
设 $S$ 是正方体 $[0,1]^3$ 的表面，取外侧。则 $\displaystyle\oiint_Sx^2\,\dd y\dd z+y^2\,\dd z\dd x+z^2\,\dd x\dd y=$ ____

= 3

### 解析
用 Gauss 公式，$\operatorname{div}F=2x+2y+2z$：

$$\iiint_{[0,1]^3}(2x+2y+2z)\,\dd V=2\left(\frac12+\frac12+\frac12\right)=3.$$

直接验证：在面 $x=1$（外侧法向量沿 $x$ 轴正向）上 $\iint x^2\,\dd y\dd z=1$，在面 $x=0$ 上被积函数为 $0$；另两对面同理各贡献 $1$，合计 $3$。

## [multi] 难度3
设数量场 $u$ 与向量场 $F$ 都有连续的二阶偏导数。下列恒等式成立的有

- (x) $\operatorname{rot}(\nabla u)=0$
- (x) $\operatorname{div}(\operatorname{rot}F)=0$
- (x) $\operatorname{div}(\nabla u)=u_{xx}+u_{yy}+u_{zz}$
- ( ) $\nabla(\operatorname{div}F)=0$
- ( ) $\operatorname{rot}(\operatorname{rot}F)=0$

### 解析
$\operatorname{rot}(\nabla u)$ 的 $x$ 分量是 $u_{zy}-u_{yz}=0$，其余类似。$\operatorname{div}(\operatorname{rot}F)=(R_y-Q_z)_x+(P_z-R_x)_y+(Q_x-P_y)_z$，六项混合偏导两两抵消。$\operatorname{div}(\nabla u)=u_{xx}+u_{yy}+u_{zz}$ 就是 Laplace 算子的定义。$\nabla(\operatorname{div}F)=0$ 的反例：$F=(x^2,0,0)$，$\operatorname{div}F=2x$，梯度为 $(2,0,0)$。$\operatorname{rot}(\operatorname{rot}F)=0$ 的反例：$F=(0,0,x^2)$，$\operatorname{rot}F=(0,-2x,0)$，再求旋度得 $(0,0,-2)$。

## [tf] 难度4
向量场 $F=\dfrac{(x,y,z)}{(x^2+y^2+z^2)^{3/2}}$ 在原点以外处处满足 $\operatorname{div}F=0$，因此它穿过任何不经过原点的封闭曲面（外侧）的通量都为零。

= 错

### 解析
记 $\rho=\sqrt{x^2+y^2+z^2}$。$\dfrac{\partial}{\partial x}\dfrac x{\rho^3}=\dfrac1{\rho^3}-\dfrac{3x^2}{\rho^5}$，三项相加得 $\dfrac3{\rho^3}-\dfrac{3\rho^2}{\rho^5}=0$，散度确实为零。但 Gauss 公式要求 $F$ 在曲面所围的**整个区域**上有连续偏导数。若封闭曲面包围原点，条件不满足。例如取球面 $\rho=a$：$F\cdot n=\dfrac{(x,y,z)}{a^3}\cdot\dfrac{(x,y,z)}a=\dfrac1{a^2}$，通量为 $\dfrac1{a^2}\cdot4\pi a^2=4\pi\ne0$。只有当原点在曲面外部时通量才是零。这正是点电荷电场的 Gauss 定律。

## [choice] 难度4
设 $S$ 是上半球面 $z=\sqrt{1-x^2-y^2}$，取上侧。则 $\displaystyle\iint_Sx\,\dd y\dd z+y\,\dd z\dd x+(z+1)\,\dd x\dd y$ 等于

- (x) $3\pi$
- ( ) $2\pi$
- ( ) $\pi$
- ( ) $4\pi$

### 解析
**补面。** 补上底面 $S_1$：$z=0$，$x^2+y^2\le1$，取下侧。$S+S_1$ 是上半球体 $\Omega$ 的边界外侧。

**Gauss 公式。** $\operatorname{div}F=1+1+1=3$，$\displaystyle\oiint_{S+S_1}=3\cdot\frac{2\pi}3=2\pi$。

**底面。** 在 $S_1$ 上只有 $\dd x\dd y$ 项，被积函数 $z+1=1$，下侧取负号：$\displaystyle\iint_{S_1}=-\iint_{x^2+y^2\le1}1\,\dd x\dd y=-\pi$。

**结论。** $\displaystyle\iint_S=2\pi-(-\pi)=3\pi$。

选 $2\pi$ 是忘了减去补面上的积分；选 $\pi$ 是把底面的符号弄反。验证：球面上 $n=(x,y,z)$，$F\cdot n=x^2+y^2+z^2+z=1+z$，$\displaystyle\iint_S(1+z)\,\dd S=2\pi+\pi=3\pi$。

## [open] 难度4
设 $\Omega$ 是有界闭区域，边界 $S=\partial\Omega$ 分片光滑，$n=(\cos\alpha,\cos\beta,\cos\gamma)$ 是 $S$ 的单位外法向量，$p$ 在 $\Omega$ 上有连续偏导数。

（1）证明 $\displaystyle\oiint_Sp\,n\,\dd S=\iiint_\Omega\nabla p\,\dd V$（两边都是向量，按分量理解）。

（2）密度为 $\rho_0$ 的静止液体占据 $z\le0$，深度 $-z$ 处的压强为 $p=-\rho_0gz$。物体 $\Omega$ 完全浸没在液体中，它受到的压力的合力为 $-\displaystyle\oiint_Sp\,n\,\dd S$。证明这个合力竖直向上，大小等于物体排开的液体的重量。

### 解析
**（1）** 第一个分量：$\displaystyle\oiint_Sp\cos\alpha\,\dd S=\oiint_Sp\,\dd y\dd z$。对向量场 $(p,0,0)$ 用 Gauss 公式：

$$\oiint_Sp\,\dd y\dd z=\iiint_\Omega\frac{\partial p}{\partial x}\,\dd V.$$

对 $(0,p,0)$、$(0,0,p)$ 分别用 Gauss 公式得另两个分量：

$$\oiint_Sp\cos\beta\,\dd S=\iiint_\Omega\frac{\partial p}{\partial y}\,\dd V,\qquad\oiint_Sp\cos\gamma\,\dd S=\iiint_\Omega\frac{\partial p}{\partial z}\,\dd V.$$

合起来就是 $\displaystyle\oiint_Sp\,n\,\dd S=\iiint_\Omega\nabla p\,\dd V$。

**（2）** 压强垂直作用于表面并指向物体内部，面积元 $\dd S$ 上的力是 $-p\,n\,\dd S$，合力 $\vec F=-\displaystyle\oiint_Sp\,n\,\dd S$。函数 $p=-\rho_0gz$ 在全空间有连续偏导数，$\nabla p=(0,0,-\rho_0g)$。由（1），

$$\vec F=-\iiint_\Omega\nabla p\,\dd V=-\iiint_\Omega(0,0,-\rho_0g)\,\dd V=(0,\ 0,\ \rho_0gV),$$

其中 $V$ 是 $\Omega$ 的体积。合力的水平分量为零，竖直分量为正（向上），大小 $\rho_0gV$ 正是体积为 $V$ 的液体的重量。这就是 Archimedes 浮力定律，对任意形状的物体都成立。

## [open] 难度5
设 $\Omega$ 是空间有界闭区域（其内部连通），边界 $\partial\Omega$ 分片光滑，$n$ 是单位外法向量。设 $u$ 在包含 $\Omega$ 的一个开集上有连续的二阶偏导数。

（1）证明 $\displaystyle\oiint_{\partial\Omega}u\,\nabla u\cdot n\,\dd S=\iiint_\Omega\bigl(|\nabla u|^2+u\,\Delta u\bigr)\,\dd V$，其中 $\Delta u=u_{xx}+u_{yy}+u_{zz}$。

（2）若 $\Delta u=0$ 在 $\Omega$ 内成立，且 $u$ 在 $\partial\Omega$ 上恒为零，证明 $u$ 在 $\Omega$ 上恒为零。

### 解析
**（1）** 对向量场 $F=u\nabla u=(uu_x,uu_y,uu_z)$ 用 Gauss 公式。$u$ 是 $C^2$ 的，所以 $F$ 有连续偏导数。计算散度：

$$\frac{\partial(uu_x)}{\partial x}=u_x^2+uu_{xx},$$

另两项类似，相加得

$$\operatorname{div}(u\nabla u)=u_x^2+u_y^2+u_z^2+u(u_{xx}+u_{yy}+u_{zz})=|\nabla u|^2+u\,\Delta u.$$

代入 Gauss 公式即得所证等式。

**（2）** 在 $\partial\Omega$ 上 $u=0$，所以（1）的左边为 $0$；在 $\Omega$ 内 $\Delta u=0$，右边第二项为 $0$。于是

$$\iiint_\Omega|\nabla u|^2\,\dd V=0.$$

**由积分为零推出恒为零。** $|\nabla u|^2$ 连续且非负。若它在 $\Omega$ 的某个内点 $M$ 处为正，由连续性它在以 $M$ 为心的某个小球 $B\subseteq\Omega$ 上大于 $\dfrac12|\nabla u(M)|^2>0$，于是积分不小于 $\dfrac12|\nabla u(M)|^2\cdot V(B)>0$，矛盾。所以在 $\Omega$ 的内部 $\nabla u\equiv0$。

**由梯度为零推出常数。** $\Omega$ 的内部是连通开集，其中任意两点可用内部的折线连接；在每条线段上，由多元中值定理 $u$ 的增量为 $\nabla u(\xi)\cdot(b-a)=0$。所以 $u$ 在内部是常数 $c$。

**确定常数。** $u$ 在 $\Omega$ 上连续。取边界点 $M_0$ 和内部趋于 $M_0$ 的点列，得 $c=u(M_0)=0$。所以 $u\equiv0$。

推论：若 $u_1,u_2$ 在 $\Omega$ 内都满足 $\Delta u=0$ 且在边界上取相同的值，则 $u_1-u_2$ 满足（2）的条件，故 $u_1=u_2$。即 Laplace 方程的边值问题至多有一个解。
