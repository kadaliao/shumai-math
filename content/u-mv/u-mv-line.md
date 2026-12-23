---
id: u-mv-line
summary: 第一类与第二类曲线积分的定义和计算，Green 公式，以及曲线积分与路径无关的条件和势函数。
---

# 直觉

沿着一条曲线可以做两种不同的“求和”。

**第一类**：一根弯曲的铁丝，各处的线密度是 $f$，问总质量。把铁丝切成小段，每段质量约为“密度 $\times$ 弧长”，加起来就是 $\int_Lf\,\dd s$。这种积分只关心曲线的形状，与沿哪个方向走无关。

**第二类**：质点在力场 $F=(P,Q)$ 中沿曲线运动，问力做了多少功。每一小段位移 $(\dd x,\dd y)$ 上做的功是 $P\,\dd x+Q\,\dd y$，加起来就是 $\int_LP\,\dd x+Q\,\dd y$。这种积分与方向有关：反着走，功变号。

对第二类积分，一个基本的问题是：从 $A$ 到 $B$，走不同的路做的功一样吗？下图是从 $O(0,0)$ 到 $A(1,1)$ 的两条路径：直线 $y=x$ 和抛物线 $y=x^2$。

```plot
y = x
y = x^2
x: -0.1, 1.2
y: -0.1, 1.2
点: (0, 0) O
点: (1, 1) A
```

对 $\int y\,\dd x+x\,\dd y$，两条路给出同样的结果；对 $\int y\,\dd x-x\,\dd y$，结果不同（见例 2）。重力场属于前一种：做功只取决于起点和终点的高度差，所以才能谈“势能”。

把两条路径首尾相接，“与路径无关”就等价于“沿闭曲线的积分为零”。而 **Green 公式**告诉我们闭曲线上的积分等于什么：它等于曲线所围区域上 $\dfrac{\partial Q}{\partial x}-\dfrac{\partial P}{\partial y}$ 的二重积分。直观上，把区域切成许多小方格，每个小方格边界上的环流加起来，内部公共边上的贡献因方向相反两两抵消，只剩下最外面的边界。

# 讲解

## 第一类曲线积分（对弧长）

设 $L$ 是可求长的曲线，$f$ 定义在 $L$ 上。把 $L$ 分成 $n$ 小段，弧长为 $\Delta s_i$，任取其上一点 $(\xi_i,\eta_i)$。若小段长度的最大值趋于零时 $\sum f(\xi_i,\eta_i)\Delta s_i$ 有确定的极限，记为 $\displaystyle\int_Lf(x,y)\,\dd s$。

**计算。** 设 $L$：$x=x(t)$，$y=y(t)$（$\alpha\le t\le\beta$）是光滑曲线，$f$ 在 $L$ 上连续，则

$$\int_Lf\,\dd s=\int_\alpha^\beta f\bigl(x(t),y(t)\bigr)\sqrt{x'(t)^2+y'(t)^2}\,\dd t\qquad(\alpha<\beta).$$

弧长微元 $\dd s$ 总是正的，所以定积分的**下限必须小于上限**。$L$ 为 $y=y(x)$ 时 $\dd s=\sqrt{1+y'^2}\,\dd x$。空间曲线类似，$\dd s=\sqrt{x'^2+y'^2+z'^2}\,\dd t$。

第一类曲线积分与曲线的方向无关。

## 第二类曲线积分（对坐标）

设 $L$ 是从 $A$ 到 $B$ 的**有向**曲线，$P,Q$ 定义在 $L$ 上。沿方向依次取分点，$\Delta x_i$、$\Delta y_i$ 是第 $i$ 小段的坐标增量。$\sum\bigl[P(\xi_i,\eta_i)\Delta x_i+Q(\xi_i,\eta_i)\Delta y_i\bigr]$ 的极限记为

$$\int_LP\,\dd x+Q\,\dd y.$$

**计算。** 设 $L$：$x=x(t)$，$y=y(t)$ 是光滑曲线，$P,Q$ 在 $L$ 上连续，$t=\alpha$ 对应起点，$t=\beta$ 对应终点，则

$$\int_LP\,\dd x+Q\,\dd y=\int_\alpha^\beta\bigl[P(x(t),y(t))\,x'(t)+Q(x(t),y(t))\,y'(t)\bigr]\dd t.$$

**下限对应起点，上限对应终点**，不要求 $\alpha<\beta$。

- 方向相反，积分变号：$\displaystyle\int_{L^-}=-\int_L$。
- 在垂直于 $x$ 轴的线段上 $\dd x=0$，在垂直于 $y$ 轴的线段上 $\dd y=0$。
- 沿闭曲线的积分记作 $\oint_L$。

**两类积分的联系**：设 $\tau=(\cos\alpha,\cos\beta)$ 是与 $L$ 方向一致的单位切向量，则

$$\int_LP\,\dd x+Q\,\dd y=\int_L(P\cos\alpha+Q\cos\beta)\,\dd s=\int_LF\cdot\tau\,\dd s.$$

## Green 公式

区域 $D$ 的边界 $\partial D$ 的**正向**规定为：沿这个方向前进时，区域总在左手边。于是外边界取逆时针方向，内边界（洞的边界）取顺时针方向。

> **定理（Green 公式）** 设有界闭区域 $D$ 由有限条分段光滑的简单闭曲线围成，$P,Q$ 在 $D$ 上有连续的偏导数。则
> $$\oint_{\partial D}P\,\dd x+Q\,\dd y=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\dd x\dd y,$$
> 其中 $\partial D$ 取正向。

**证明思路** 先设 $D=\{a\le x\le b,\ \varphi_1(x)\le y\le\varphi_2(x)\}$ 是 $x$ 型区域。由 Newton–Leibniz 公式，

$$-\iint_D\frac{\partial P}{\partial y}\,\dd x\dd y=-\int_a^b\bigl[P(x,\varphi_2(x))-P(x,\varphi_1(x))\bigr]\dd x=\oint_{\partial D}P\,\dd x,$$

因为下边界从左向右走、上边界从右向左走，竖直边上 $\dd x=0$。对 $y$ 型区域同理得 $\iint_DQ_x=\oint Q\,\dd y$。一般区域用辅助线分割成有限块这样的区域，公共边上的曲线积分方向相反，互相抵消。

**常见用法。**

- 把闭曲线上的积分化成二重积分。
- 曲线不闭合时**补线**成闭曲线，用 Green 公式后再减去补线上的积分。
- 求面积：取 $P=-y$，$Q=x$，得 $S_D=\dfrac12\displaystyle\oint_{\partial D}x\,\dd y-y\,\dd x$。
- $P,Q$ 在 $D$ 内有奇点时不能直接用，要先“挖洞”把奇点去掉。

## 路径无关与势函数

> **定理** 设 $D$ 是**单连通**区域，$P,Q$ 在 $D$ 内有连续偏导数。下列四条等价：
> 1. 沿 $D$ 内任意分段光滑闭曲线 $C$，$\oint_CP\,\dd x+Q\,\dd y=0$；
> 2. $\int_LP\,\dd x+Q\,\dd y$ 在 $D$ 内与路径无关，只与起点、终点有关；
> 3. 存在 $D$ 上的函数 $u$，使 $\dd u=P\,\dd x+Q\,\dd y$（即 $\nabla u=(P,Q)$）；
> 4. 在 $D$ 内处处有 $\dfrac{\partial P}{\partial y}=\dfrac{\partial Q}{\partial x}$。

$u$ 称为 $P\,\dd x+Q\,\dd y$ 的**原函数**，或向量场 $(P,Q)$ 的**势函数**；这样的场称为保守场。此时有曲线积分的 Newton–Leibniz 公式：

$$\int_A^BP\,\dd x+Q\,\dd y=u(B)-u(A).$$

逻辑结构：$1\Leftrightarrow2\Leftrightarrow3$ 在任何区域上都成立；$3\Rightarrow4$ 是混合偏导相等（$P_y=u_{xy}=u_{yx}=Q_x$）；只有 $4\Rightarrow1$ 用到 Green 公式，需要闭曲线所围的区域整个落在 $D$ 内，这正是**单连通**的含义（区域里没有洞）。

**求势函数**：取定 $(x_0,y_0)\in D$，沿平行于坐标轴的折线积分，

$$u(x,y)=\int_{x_0}^xP(t,y_0)\,\dd t+\int_{y_0}^yQ(x,t)\,\dd t$$

（要求折线在 $D$ 内）；或者由 $u_x=P$ 对 $x$ 积分得 $u=\int P\,\dd x+\varphi(y)$，再由 $u_y=Q$ 定出 $\varphi$。

## 单连通条件不能去掉

在 $D=\R^2\setminus\{(0,0)\}$ 上取

$$P=\frac{-y}{x^2+y^2},\qquad Q=\frac{x}{x^2+y^2}.$$

直接计算，$P_y=Q_x=\dfrac{y^2-x^2}{(x^2+y^2)^2}$ 在 $D$ 上处处成立。但沿单位圆周（逆时针，$x=\cos t$，$y=\sin t$）：

$$\oint\frac{-y\,\dd x+x\,\dd y}{x^2+y^2}=\int_0^{2\pi}(\sin^2t+\cos^2t)\,\dd t=2\pi\ne0.$$

条件 4 成立而条件 1 不成立，因为 $D$ 有一个洞。局部上这个微分式是极角 $\theta$ 的全微分，但 $\theta$ 无法定义成整个 $D$ 上的单值连续函数：绕原点一圈，它增加 $2\pi$。

# 例题

## 例 1：第一类曲线积分

设 $L$ 是上半圆周 $x^2+y^2=a^2$（$y\ge0$，$a>0$），计算 $\displaystyle\int_Ly\,\dd s$。

### 解

**参数化。** $x=a\cos t$，$y=a\sin t$，$0\le t\le\pi$。

**弧长微元。** $\dd s=\sqrt{a^2\sin^2t+a^2\cos^2t}\,\dd t=a\,\dd t$。

**计算。**

$$\int_Ly\,\dd s=\int_0^\pi a\sin t\cdot a\,\dd t=a^2\bigl[-\cos t\bigr]_0^\pi=2a^2.$$

这个结果除以半圆周的长度 $\pi a$，得到均匀半圆形铁丝的质心高度 $\dfrac{2a}\pi$。

## 例 2：第二类曲线积分与路径

分别沿 $L_1$：直线 $y=x$ 与 $L_2$：抛物线 $y=x^2$，从 $O(0,0)$ 到 $A(1,1)$，计算

$$I=\int_Ly\,\dd x-x\,\dd y,\qquad J=\int_Ly\,\dd x+x\,\dd y.$$

### 解

以 $x$ 为参数，$x$ 从 $0$ 到 $1$。

**沿 $L_1$**：$y=x$，$\dd y=\dd x$。

$$I_1=\int_0^1(x-x)\,\dd x=0,\qquad J_1=\int_0^1(x+x)\,\dd x=1.$$

**沿 $L_2$**：$y=x^2$，$\dd y=2x\,\dd x$。

$$I_2=\int_0^1(x^2-2x^2)\,\dd x=-\frac13,\qquad J_2=\int_0^1(x^2+2x^2)\,\dd x=1.$$

$I$ 依赖于路径，$J$ 不依赖。原因：对 $J$，$P=y$，$Q=x$，$P_y=Q_x=1$，并且 $y\,\dd x+x\,\dd y=\dd(xy)$，所以 $J=xy\Big|_{(0,0)}^{(1,1)}=1$。对 $I$，$P=y$，$Q=-x$，$P_y=1\ne-1=Q_x$。

## 例 3：补线后用 Green 公式

设 $a>0$，$L$ 是上半圆周 $x^2+y^2=ax$（$y\ge0$）上从 $A(a,0)$ 到 $O(0,0)$ 的弧。计算

$$I=\int_L(e^x\sin y-y)\,\dd x+(e^x\cos y-1)\,\dd y.$$

### 解

直接参数化很繁。注意到

$$\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=e^x\cos y-(e^x\cos y-1)=1$$

非常简单，考虑用 Green 公式。

**补线。** $L$ 不闭合。补上线段 $\overline{OA}$：$y=0$，$x$ 从 $0$ 到 $a$。$L$ 沿上半圆周从 $A$ 到 $O$ 是逆时针方向，再接上从 $O$ 到 $A$ 的线段，构成半圆盘 $D$ 的正向边界。

**Green 公式。**

$$\oint_{L+\overline{OA}}P\,\dd x+Q\,\dd y=\iint_D1\,\dd x\dd y=\frac12\pi\left(\frac a2\right)^2=\frac{\pi a^2}8.$$

**补线上的积分。** 在 $\overline{OA}$ 上 $y=0$，$\dd y=0$，$P=e^x\sin0-0=0$，所以 $\displaystyle\int_{\overline{OA}}=0$。

**结论。** $I=\dfrac{\pi a^2}8-0=\dfrac{\pi a^2}8$。

## 例 4：求势函数

验证 $(2xy+3)\,\dd x+(x^2+2y)\,\dd y$ 是某个函数的全微分，求出这个函数，并计算从 $(0,0)$ 到 $(1,2)$ 的曲线积分。

### 解

**验证。** $P=2xy+3$，$Q=x^2+2y$，$P_y=2x=Q_x$ 在全平面（单连通）上成立，所以势函数存在。

**求势函数。** 由 $u_x=2xy+3$，对 $x$ 积分：$u=x^2y+3x+\varphi(y)$。再由 $u_y=x^2+\varphi'(y)=x^2+2y$ 得 $\varphi'(y)=2y$，$\varphi(y)=y^2+C$。所以

$$u(x,y)=x^2y+3x+y^2+C.$$

**计算积分。** 积分与路径无关，

$$\int_{(0,0)}^{(1,2)}P\,\dd x+Q\,\dd y=u(1,2)-u(0,0)=(2+3+4)-0=9.$$

# 易错点

- 第一类曲线积分化为定积分时把下限写得比上限大；或者第二类曲线积分不按“起点到终点”定限。
- 用 Green 公式前不检查三件事：曲线是否闭合、方向是否为正向、$P,Q$ 在所围区域内是否有连续偏导数（有没有奇点）。
- 把 Green 公式的被积式写成 $\dfrac{\partial P}{\partial y}-\dfrac{\partial Q}{\partial x}$ 或 $\dfrac{\partial P}{\partial x}+\dfrac{\partial Q}{\partial y}$。
- 由 $P_y=Q_x$ 直接断言积分与路径无关，不检查区域是否单连通。
- 化成二重积分以后，还把边界曲线的方程代入被积函数。曲线积分中点在曲线上，可以代入；二重积分中点在区域内部，不满足边界方程。

# 题库

## [fill] 难度1
设 $L$ 是从点 $(0,0)$ 到点 $(3,4)$ 的直线段，则 $\displaystyle\int_L2\,\dd s=$ ____

= 10

### 解析
$\int_L\dd s$ 就是曲线的弧长。线段长为 $\sqrt{3^2+4^2}=5$，所以 $\int_L2\,\dd s=2\times5=10$。

## [choice] 难度2
设 $L^-$ 表示与有向曲线 $L$ 方向相反的曲线。下列关系正确的是

- (x) $\displaystyle\int_{L^-}f\,\dd s=\int_Lf\,\dd s$，且 $\displaystyle\int_{L^-}P\,\dd x+Q\,\dd y=-\int_LP\,\dd x+Q\,\dd y$
- ( ) $\displaystyle\int_{L^-}f\,\dd s=-\int_Lf\,\dd s$，且 $\displaystyle\int_{L^-}P\,\dd x+Q\,\dd y=-\int_LP\,\dd x+Q\,\dd y$
- ( ) $\displaystyle\int_{L^-}f\,\dd s=\int_Lf\,\dd s$，且 $\displaystyle\int_{L^-}P\,\dd x+Q\,\dd y=\int_LP\,\dd x+Q\,\dd y$
- ( ) $\displaystyle\int_{L^-}f\,\dd s=-\int_Lf\,\dd s$，且 $\displaystyle\int_{L^-}P\,\dd x+Q\,\dd y=\int_LP\,\dd x+Q\,\dd y$

### 解析
第一类曲线积分的 Riemann 和中出现的是弧长 $\Delta s_i>0$，与方向无关。第二类曲线积分的 Riemann 和中出现的是坐标增量 $\Delta x_i$、$\Delta y_i$，方向反过来它们都变号，积分变号。物理上：铁丝的质量与怎么数无关；而逆着原路走，力做的功相反。

## [fill] 难度3
设 $C$ 是以 $(0,0)$、$(1,0)$、$(0,1)$ 为顶点的三角形的边界，取逆时针方向。则 $\displaystyle\oint_C(x^2-y)\,\dd x+(x+y^2)\,\dd y=$ ____

= 1

### 解析
$P=x^2-y$，$Q=x+y^2$ 在全平面有连续偏导数，$C$ 是正向闭曲线，可以用 Green 公式：

$$\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=1-(-1)=2,\qquad\oint_C=\iint_D2\,\dd x\dd y=2\times\frac12=1.$$

## [tf] 难度3
设 $P,Q$ 在区域 $D$ 内有连续偏导数，且处处有 $\dfrac{\partial P}{\partial y}=\dfrac{\partial Q}{\partial x}$，则曲线积分 $\displaystyle\int_LP\,\dd x+Q\,\dd y$ 在 $D$ 内与路径无关。

= 错

### 解析
还需要 $D$ 单连通。反例：$D=\R^2\setminus\{(0,0)\}$，$P=\dfrac{-y}{x^2+y^2}$，$Q=\dfrac x{x^2+y^2}$，$P_y=Q_x$ 处处成立，但沿单位圆周逆时针一圈的积分为 $2\pi\ne0$。于是从 $(1,0)$ 到 $(-1,0)$ 沿上半圆周积分得 $\pi$，沿下半圆周积分得 $-\pi$，与路径有关。

## [multi] 难度3
设 $D$ 是单连通区域，$P,Q$ 在 $D$ 内有连续偏导数。下列条件中，与“$\displaystyle\int_LP\,\dd x+Q\,\dd y$ 在 $D$ 内与路径无关”等价的有

- (x) 沿 $D$ 内任意分段光滑闭曲线的积分为零
- (x) 存在 $D$ 上的可微函数 $u$，使 $\dd u=P\,\dd x+Q\,\dd y$
- (x) 在 $D$ 内处处有 $\dfrac{\partial P}{\partial y}=\dfrac{\partial Q}{\partial x}$
- ( ) 在 $D$ 内处处有 $\dfrac{\partial P}{\partial x}=\dfrac{\partial Q}{\partial y}$
- ( ) 在 $D$ 内处处有 $\dfrac{\partial P}{\partial x}+\dfrac{\partial Q}{\partial y}=0$

### 解析
绕任意分段光滑闭曲线的积分为零、$P\,\dd x+Q\,\dd y$ 是全微分、$P_y=Q_x$，这三个是定理中的等价条件。$P_x=Q_y$ 和 $P_x+Q_y=0$ 则与路径无关没有逻辑关系：取 $P=x$，$Q=0$，$x\,\dd x=\dd\left(\dfrac{x^2}2\right)$ 与路径无关，但 $P_x=1\ne0=Q_y$，$P_x+Q_y=1\ne0$；反过来 $P=y$，$Q=-x$ 满足 $P_x=Q_y=0$ 和 $P_x+Q_y=0$，但 $P_y=1\ne-1=Q_x$，与路径有关。

## [fill] 难度3
设 $L$ 是上半圆周 $y=\sqrt{2x-x^2}$ 上从 $(0,0)$ 到 $(1,1)$ 的一段弧，则 $\displaystyle\int_L(x^2-y)\,\dd x-(x+y^2)\,\dd y=$ ____

= -1

### 解析
$P=x^2-y$，$Q=-(x+y^2)$，$P_y=-1=Q_x$ 在全平面成立，积分与路径无关。改走折线 $(0,0)\to(1,0)\to(1,1)$：

第一段 $y=0$，$\dd y=0$：$\displaystyle\int_0^1x^2\,\dd x=\frac13$。

第二段 $x=1$，$\dd x=0$：$\displaystyle\int_0^1-(1+y^2)\,\dd y=-\frac43$。

合计 $\dfrac13-\dfrac43=-1$。也可以用势函数 $u=\dfrac{x^3}3-xy-\dfrac{y^3}3$：$u(1,1)-u(0,0)=-1$。

## [choice] 难度4
设 $C$ 是椭圆 $\dfrac{x^2}4+y^2=1$，取逆时针方向。则 $\displaystyle\oint_C\frac{-y\,\dd x+x\,\dd y}{x^2+y^2}$ 等于

- (x) $2\pi$
- ( ) $0$
- ( ) $\pi$
- ( ) $4\pi$

### 解析
$P_y=Q_x$ 在原点以外成立，但原点在椭圆内部，$P,Q$ 在原点没有定义，不能直接用 Green 公式得出 $0$。

**挖洞。** 取小圆周 $C_\varepsilon$：$x^2+y^2=\varepsilon^2$（$\varepsilon<1$，逆时针），它在椭圆内部。在 $C$ 与 $C_\varepsilon$ 之间的环形区域上 $P,Q$ 有连续偏导数且 $Q_x-P_y=0$，由 Green 公式（内边界取顺时针）：

$$\oint_C-\oint_{C_\varepsilon}=0.$$

**在小圆上计算。** 在 $C_\varepsilon$ 上分母恒为 $\varepsilon^2$：

$$\oint_{C_\varepsilon}=\frac1{\varepsilon^2}\oint_{C_\varepsilon}-y\,\dd x+x\,\dd y=\frac1{\varepsilon^2}\cdot2\cdot\pi\varepsilon^2=2\pi.$$

所以原积分等于 $2\pi$。直接在椭圆上参数化计算要麻烦得多。

## [open] 难度4
设 $P,Q$ 在区域 $D$（连通开集）上连续，且曲线积分 $\displaystyle\int_LP\,\dd x+Q\,\dd y$ 在 $D$ 内与路径无关。固定一点 $A\in D$，定义

$$u(x,y)=\int_A^{(x,y)}P\,\dd x+Q\,\dd y$$

（沿 $D$ 内任一条从 $A$ 到 $(x,y)$ 的分段光滑曲线）。证明 $u_x=P$，$u_y=Q$，从而 $\dd u=P\,\dd x+Q\,\dd y$。

### 解析
由于积分与路径无关，$u$ 的定义合理（不依赖于路径的选取）。

**求 $u_x$。** 取定 $(x,y)\in D$。$D$ 是开集，存在以 $(x,y)$ 为心的小圆盘含于 $D$；取 $|h|$ 小于这个圆盘的半径，则从 $(x,y)$ 到 $(x+h,y)$ 的水平线段 $\ell$ 落在 $D$ 内。

计算 $u(x+h,y)$ 时，可以选这样的路径：先沿任一条路从 $A$ 到 $(x,y)$，再沿 $\ell$ 到 $(x+h,y)$。于是

$$u(x+h,y)-u(x,y)=\int_\ell P\,\dd x+Q\,\dd y=\int_x^{x+h}P(t,y)\,\dd t,$$

这里用到在水平线段上 $\dd y=0$。

$P(t,y)$ 关于 $t$ 连续，由积分中值定理，存在 $\theta\in[0,1]$ 使

$$\int_x^{x+h}P(t,y)\,\dd t=P(x+\theta h,y)\,h.$$

所以

$$\frac{u(x+h,y)-u(x,y)}h=P(x+\theta h,y)\to P(x,y)\qquad(h\to0),$$

最后一步用了 $P$ 的连续性。即 $u_x=P$。

**求 $u_y$。** 改用竖直线段，在其上 $\dd x=0$，完全相同的论证给出 $u_y=Q$。

**可微。** $u_x=P$、$u_y=Q$ 在 $D$ 上连续，由“偏导数连续蕴含可微”，$u$ 在 $D$ 上可微，$\dd u=u_x\,\dd x+u_y\,\dd y=P\,\dd x+Q\,\dd y$。

## [open] 难度5
设 $C$ 是不经过原点的分段光滑简单闭曲线，取逆时针方向。证明：

$$\oint_C\frac{x\,\dd y-y\,\dd x}{x^2+y^2}=\begin{cases}0,&\text{原点在 }C\text{ 的外部},\\2\pi,&\text{原点在 }C\text{ 的内部}.\end{cases}$$

### 解析
记 $P=\dfrac{-y}{x^2+y^2}$，$Q=\dfrac{x}{x^2+y^2}$。在 $(x,y)\ne(0,0)$ 处它们有连续偏导数，且

$$\frac{\partial Q}{\partial x}=\frac{(x^2+y^2)-2x^2}{(x^2+y^2)^2}=\frac{y^2-x^2}{(x^2+y^2)^2},\qquad\frac{\partial P}{\partial y}=\frac{-(x^2+y^2)+2y^2}{(x^2+y^2)^2}=\frac{y^2-x^2}{(x^2+y^2)^2},$$

所以 $Q_x-P_y=0$。

**原点在外部。** 设 $C$ 围成的闭区域为 $D$，原点不在 $D$ 上，$P,Q$ 在 $D$ 上有连续偏导数。由 Green 公式，

$$\oint_CP\,\dd x+Q\,\dd y=\iint_D0\,\dd x\dd y=0.$$

**原点在内部。** 原点是 $D$ 的内点，取 $\varepsilon>0$ 充分小，使圆盘 $x^2+y^2\le\varepsilon^2$ 含于 $D$ 的内部。记 $C_\varepsilon$ 为圆周 $x^2+y^2=\varepsilon^2$（逆时针），$D_\varepsilon$ 为 $C$ 与 $C_\varepsilon$ 之间的闭区域。原点不在 $D_\varepsilon$ 上，$P,Q$ 在 $D_\varepsilon$ 上有连续偏导数。$D_\varepsilon$ 的正向边界由逆时针的 $C$ 和顺时针的 $C_\varepsilon$ 组成，由 Green 公式，

$$\oint_C P\,\dd x+Q\,\dd y-\oint_{C_\varepsilon}P\,\dd x+Q\,\dd y=\iint_{D_\varepsilon}0\,\dd x\dd y=0.$$

所以只需计算 $C_\varepsilon$ 上的积分。用参数 $x=\varepsilon\cos t$，$y=\varepsilon\sin t$，$t$ 从 $0$ 到 $2\pi$：

$$x\,\dd y-y\,\dd x=\bigl(\varepsilon\cos t\cdot\varepsilon\cos t+\varepsilon\sin t\cdot\varepsilon\sin t\bigr)\dd t=\varepsilon^2\,\dd t,$$

$$\oint_{C_\varepsilon}\frac{x\,\dd y-y\,\dd x}{x^2+y^2}=\int_0^{2\pi}\frac{\varepsilon^2}{\varepsilon^2}\,\dd t=2\pi.$$

因此 $\displaystyle\oint_C\frac{x\,\dd y-y\,\dd x}{x^2+y^2}=2\pi$。

这个积分除以 $2\pi$ 就是曲线绕原点的圈数。它只取整数值，是连续变形下不变的量，这类不变量是拓扑学研究的对象。
