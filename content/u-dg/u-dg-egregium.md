---
id: u-dg-egregium
summary: Gauss 曲率只由第一基本形式决定，在等距下不变；由此解释球面为何无法保长地摊平。
---

# 直觉

拿起一片披萨，尖端会耷拉下去。把饼边稍微弯成 U 形，尖端立刻就挺直了。这个生活技巧背后是微分几何里最著名的定理。

一张平放的饼，Gauss 曲率是 $0$。饼可以弯，但几乎不能拉伸：弯的过程中，饼面上任何两点沿饼面的距离不变。Gauss 的定理说，**只要曲面上的长度不变，Gauss 曲率就不变**。所以无论怎么弯，饼面的 $K=k_1k_2$ 都必须是 $0$，即每一点至少有一个主曲率为零。你已经让它横向弯了（一个主曲率不为零），与之垂直的径向就只能保持笔直。

同一个定理解释了为什么不存在完美的地图。球面的 $K=\frac1{R^2}$，平面的 $K=0$，两者不等，所以球面的任何一小块都不可能不失真地画在纸上。反过来，圆柱面和圆锥面的 $K=0$，它们确实可以剪开摊平。

这个定理“绝妙”在哪里？$K$ 是用主曲率定义的，主曲率又是用法向量在空间中的转动定义的，这些都依赖曲面在 $\R^3$ 里的摆放方式。把纸卷成圆筒，主曲率从 $(0,0)$ 变成 $\left(0,\frac1a\right)$，确实变了。可是它们的乘积没有变。乘积 $k_1k_2$ 竟然可以由曲面上的生物只靠测量长度算出来，Gauss 本人称之为 Theorema Egregium（绝妙定理）。

# 讲解

## 等距与内蕴量

曲面间的光滑映射 $\varphi:S_1\to S_2$ 称为**局部等距**，如果它保持切向量的内积，等价地，保持所有曲线的长度。用参数表示：$\mathbf x(u,v)$ 与 $\mathbf y=\varphi\circ\mathbf x$ 有相同的第一基本形式系数 $E,F,G$。

只依赖 $E,F,G$（及其各阶偏导数）的量称为**内蕴量**，在局部等距下不变。长度、角度、面积是内蕴量。本讲的结论是：Gauss 曲率也是。

## Christoffel 符号

在曲面的每一点，$\{\mathbf x_u,\mathbf x_v,\mathbf n\}$ 是 $\R^3$ 的一组基（一般不正交）。把二阶偏导数用这组基展开：

$$\begin{aligned}\mathbf x_{uu}&=\Gamma^1_{11}\mathbf x_u+\Gamma^2_{11}\mathbf x_v+L\,\mathbf n,\\\mathbf x_{uv}&=\Gamma^1_{12}\mathbf x_u+\Gamma^2_{12}\mathbf x_v+M\,\mathbf n,\\\mathbf x_{vv}&=\Gamma^1_{22}\mathbf x_u+\Gamma^2_{22}\mathbf x_v+N\,\mathbf n.\end{aligned}$$

法向分量的系数就是第二基本形式的 $L,M,N$。切向分量的系数 $\Gamma^k_{ij}$ 称为 **Christoffel 符号**（下标 $1,2$ 分别对应 $u,v$，且 $\Gamma^k_{12}=\Gamma^k_{21}$）。这组式子称为 Gauss 公式，是 Frenet 公式在曲面上的类比。

> **命题** Christoffel 符号由 $E,F,G$ 及其一阶偏导数完全决定，因而是内蕴量。

**证明** 对 $E=\mathbf x_u\cdot\mathbf x_u$，$F=\mathbf x_u\cdot\mathbf x_v$，$G=\mathbf x_v\cdot\mathbf x_v$ 求偏导，可以解出

$$\begin{aligned}&\mathbf x_{uu}\cdot\mathbf x_u=\tfrac12E_u,&&\mathbf x_{uu}\cdot\mathbf x_v=F_u-\tfrac12E_v,\\&\mathbf x_{uv}\cdot\mathbf x_u=\tfrac12E_v,&&\mathbf x_{uv}\cdot\mathbf x_v=\tfrac12G_u,\\&\mathbf x_{vv}\cdot\mathbf x_u=F_v-\tfrac12G_u,&&\mathbf x_{vv}\cdot\mathbf x_v=\tfrac12G_v.\end{aligned}$$

把 Gauss 公式分别与 $\mathbf x_u,\mathbf x_v$ 作内积，例如第一式给出

$$\Gamma^1_{11}E+\Gamma^2_{11}F=\tfrac12E_u,\qquad\Gamma^1_{11}F+\Gamma^2_{11}G=F_u-\tfrac12E_v.$$

系数行列式 $EG-F^2\ne0$，可唯一解出 $\Gamma^1_{11},\Gamma^2_{11}$。其余两组同理。

当坐标曲线正交（$F=0$）时，结果很简单：

| 分量 | $\mathbf x_{uu}$ 的系数 | $\mathbf x_{uv}$ 的系数 | $\mathbf x_{vv}$ 的系数 |
| --- | --- | --- | --- |
| 沿 $\mathbf x_u$ | $\Gamma^1_{11}=\dfrac{E_u}{2E}$ | $\Gamma^1_{12}=\dfrac{E_v}{2E}$ | $\Gamma^1_{22}=-\dfrac{G_u}{2E}$ |
| 沿 $\mathbf x_v$ | $\Gamma^2_{11}=-\dfrac{E_v}{2G}$ | $\Gamma^2_{12}=\dfrac{G_u}{2G}$ | $\Gamma^2_{22}=\dfrac{G_v}{2G}$ |

## Gauss 绝妙定理

> **定理（Theorema Egregium）** 曲面的 Gauss 曲率 $K$ 由第一基本形式的系数 $E,F,G$ 及其一、二阶偏导数完全决定。因此 $K$ 在局部等距下不变。

**证明** 因为 $K=\dfrac{LN-M^2}{EG-F^2}$，只需证明 $LN-M^2$ 是内蕴量。用上标 $\top$ 表示切向分量，例如 $\mathbf x_{uu}^\top=\Gamma^1_{11}\mathbf x_u+\Gamma^2_{11}\mathbf x_v$。

第一步。由乘积求导法则（三阶混合偏导可交换），

$$\mathbf x_{uu}\cdot\mathbf x_{vv}-\mathbf x_{uv}\cdot\mathbf x_{uv}=(\mathbf x_u\cdot\mathbf x_{vv})_u-(\mathbf x_u\cdot\mathbf x_{uv})_v=\left(F_v-\tfrac12G_u\right)_u-\left(\tfrac12E_v\right)_v.$$

第二步。把每个二阶偏导分解为切向与法向两部分，两部分互相垂直：

$$\mathbf x_{uu}\cdot\mathbf x_{vv}=\mathbf x_{uu}^\top\cdot\mathbf x_{vv}^\top+LN,\qquad\mathbf x_{uv}\cdot\mathbf x_{uv}=|\mathbf x_{uv}^\top|^2+M^2.$$

两步合起来：

$$LN-M^2=F_{uv}-\tfrac12E_{vv}-\tfrac12G_{uu}-\mathbf x_{uu}^\top\cdot\mathbf x_{vv}^\top+|\mathbf x_{uv}^\top|^2.$$

右端的切向分量是 $\mathbf x_u,\mathbf x_v$ 以 Christoffel 符号为系数的组合，它们的内积可以用 $\Gamma^k_{ij}$ 和 $E,F,G$ 写出，而 $\Gamma^k_{ij}$ 是内蕴的。所以右端只含 $E,F,G$ 及其一、二阶偏导数。证毕。

证明里的关键是：$L,M,N$ 各自都不是内蕴量，但组合 $LN-M^2$ 恰好可以通过“混合偏导可交换”换成内蕴的表达式。这个关系称为 **Gauss 方程**。

## 内蕴计算公式

把上面的表达式具体写出来，得到只用第一基本形式计算 $K$ 的公式。

**正交坐标**（$F=0$）：

$$K=-\frac{1}{2\sqrt{EG}}\left[\left(\frac{E_v}{\sqrt{EG}}\right)_v+\left(\frac{G_u}{\sqrt{EG}}\right)_u\right].$$

**$E=1$，$F=0$**（例如测地极坐标）：

$$K=-\frac{(\sqrt G)_{uu}}{\sqrt G}.$$

**等温坐标**（$E=G=\lambda$，$F=0$）：

$$K=-\frac{1}{2\lambda}\,\Delta(\ln\lambda),\qquad\Delta=\frac{\partial^2}{\partial u^2}+\frac{\partial^2}{\partial v^2}.$$

| 度量 $\dd s^2$ | $\sqrt G$ | $K$ |
| --- | --- | --- |
| $\dd r^2+r^2\,\dd\theta^2$（平面极坐标） | $r$ | $0$ |
| $\dd r^2+\sin^2r\,\dd\theta^2$（单位球面） | $\sin r$ | $1$ |
| $\dd r^2+\sinh^2r\,\dd\theta^2$（双曲平面） | $\sinh r$ | $-1$ |

这些公式对任何一组给定的 $E,F,G$（$E>0$，$EG-F^2>0$）都有意义，不管它是否来自 $\R^3$ 中的某张曲面。于是可以谈论“抽象曲面”的曲率，表中第三行的双曲平面就是这样的例子，这是 Riemann 几何的出发点。

## 推论与边界

- **地图问题。** 球面 $K=\frac1{R^2}$，平面 $K=0$，所以球面的任何开子集与平面区域之间都不存在等距。任何地图都必然歪曲某些长度；能做到的最多是保角（球极投影、Mercator 投影）或保面积。
- **可展曲面。** 圆柱面、圆锥面的 $K=0$，它们与平面局部等距。
- **悬链面与正螺面**局部等距，所以对应点的 $K$ 相等，尽管两者的主方向、渐近方向完全不同。
- **逆命题不成立。** 存在两张曲面和它们之间的对应，使对应点 $K$ 相等，却不等距（见题库中比较 $(u\cos v,u\sin v,\ln u)$ 与正螺面的证明题）。但若两张曲面的 $K$ 是**相同的常数**，则它们局部等距（Minding 定理）。
- **平均曲率不是内蕴量。** 平面 $H=0$，圆柱面 $H=\pm\frac1{2a}$，而两者局部等距。

## Gauss–Codazzi 方程与曲面论基本定理

比较 $(\mathbf x_{uu})_v=(\mathbf x_{uv})_u$ 与 $(\mathbf x_{uv})_v=(\mathbf x_{vv})_u$ 两边在基 $\{\mathbf x_u,\mathbf x_v,\mathbf n\}$ 下的系数，切向分量给出 Gauss 方程，法向分量给出另外两个方程，称为 **Codazzi–Mainardi 方程**。它们是第一、第二基本形式必须满足的相容条件：$E,F,G,L,M,N$ 不能任意指定。

> **定理（Bonnet）** 若给定的 $E,F,G$（正定）与 $L,M,N$ 满足 Gauss 方程和 Codazzi–Mainardi 方程，则局部存在以它们为第一、第二基本形式的曲面，并且这样的曲面在相差一个刚体运动的意义下唯一。

这是曲线论基本定理在曲面上的对应物：曲率、挠率换成了两个基本形式，多出来的是相容条件。

# 例题

## 例 1：单位球面的 Christoffel 符号与曲率

单位球面以余纬 $u$、经度 $v$ 为参数时，$\dd s^2=\dd u^2+\sin^2u\,\dd v^2$。只用这个第一基本形式，求全部 Christoffel 符号和 Gauss 曲率。

### 解

$E=1$，$F=0$，$G=\sin^2u$。偏导数中只有 $G_u=2\sin u\cos u$ 不为零。代入 $F=0$ 时的公式：

$$\Gamma^2_{12}=\frac{G_u}{2G}=\frac{\cos u}{\sin u}=\cot u,\qquad\Gamma^1_{22}=-\frac{G_u}{2E}=-\sin u\cos u,$$

其余四个 $\Gamma^1_{11},\Gamma^2_{11},\Gamma^1_{12},\Gamma^2_{22}$ 都是 $0$。

**曲率。** $E=1$，$\sqrt G=\sin u$：

$$K=-\frac{(\sin u)''}{\sin u}=-\frac{-\sin u}{\sin u}=1.$$

**用定理证明中的式子复核。** $\mathbf x_{uu}^\top=0$，$\mathbf x_{uv}^\top=\cot u\,\mathbf x_v$，$|\mathbf x_{uv}^\top|^2=\cot^2u\cdot G=\cos^2u$。又 $G_{uu}=2\cos2u$。

$$LN-M^2=-\tfrac12G_{uu}+|\mathbf x_{uv}^\top|^2=-\cos2u+\cos^2u=\sin^2u,\qquad K=\frac{\sin^2u}{EG-F^2}=1.$$

整个计算没有用到球面在 $\R^3$ 中的方程，也没有用到法向量。

## 例 2：等温坐标下计算悬链面的曲率

悬链面与正螺面在适当的参数下第一基本形式都是 $\dd s^2=\cosh^2v\,(\dd u^2+\dd v^2)$。求它们的 Gauss 曲率。

### 解

这是等温坐标，$\lambda=\cosh^2v$，$\ln\lambda=2\ln\cosh v$。$\lambda$ 与 $u$ 无关，所以

$$\Delta(\ln\lambda)=\frac{\dd^2}{\dd v^2}(2\ln\cosh v)=\frac{\dd}{\dd v}(2\tanh v)=\frac{2}{\cosh^2v}.$$

$$K=-\frac{1}{2\cosh^2v}\cdot\frac{2}{\cosh^2v}=-\frac{1}{\cosh^4v}.$$

两张曲面第一基本形式相同，所以在对应点处都有 $K=-\dfrac{1}{\cosh^4v}$，不必分别去算它们的第二基本形式。作为核对：悬链面是极小曲面，主曲率为 $\pm\dfrac{1}{\cosh^2v}$，乘积正是 $-\dfrac{1}{\cosh^4v}$。

## 例 3：圆锥面可以摊平

半顶角为 $\alpha$ 的圆锥面（去掉顶点）$\mathbf x(u,v)=(u\sin\alpha\cos v,\ u\sin\alpha\sin v,\ u\cos\alpha)$，$u>0$，$0<v<2\pi$。求 $K$，并写出它到平面区域的一个等距。

### 解

$\mathbf x_u=(\sin\alpha\cos v,\sin\alpha\sin v,\cos\alpha)$，$\mathbf x_v=(-u\sin\alpha\sin v,u\sin\alpha\cos v,0)$。

$$E=\sin^2\alpha+\cos^2\alpha=1,\qquad F=0,\qquad G=u^2\sin^2\alpha.$$

$\sqrt G=u\sin\alpha$ 是 $u$ 的一次函数，$(\sqrt G)_{uu}=0$，所以 $K=0$。

$K=0$ 提示它可能与平面等距。直接构造：在平面上取极坐标 $(\rho,\theta)$，令

$$\rho=u,\qquad\theta=v\sin\alpha.$$

平面的度量 $\dd\rho^2+\rho^2\,\dd\theta^2=\dd u^2+u^2\sin^2\alpha\,\dd v^2$，与圆锥面的第一基本形式完全一致。所以这个对应是等距，像是圆心角为 $2\pi\sin\alpha$ 的扇形。这就是把圆锥形纸帽沿一条母线剪开后摊平得到的扇形，圆心角公式也与初等几何一致（底面周长 $2\pi u\sin\alpha$ 除以母线长 $u$）。

# 易错点

- 由“$K$ 是内蕴量”推出“主曲率是内蕴量”。平面卷成圆柱时主曲率由 $(0,0)$ 变为 $\left(0,\frac1a\right)$；只有乘积 $k_1k_2$ 在等距下不变，$k_1,k_2$ 各自以及 $H$ 都会变。
- 把绝妙定理反过来用。“等距 $\Rightarrow$ $K$ 相等”成立；“对应点 $K$ 相等 $\Rightarrow$ 等距”一般不成立，只有 $K$ 为相同常数时才有局部等距。
- 在不满足条件时套用简化公式。$K=-\frac{(\sqrt G)_{uu}}{\sqrt G}$ 要求 $E=1$ 且 $F=0$；$K=-\frac1{2\lambda}\Delta\ln\lambda$ 要求 $E=G$ 且 $F=0$。
- 认为 Christoffel 符号不为零说明曲面是弯的。平面在极坐标下 $\Gamma^1_{22}=-r\ne0$。Christoffel 符号依赖参数化，反映的是坐标曲线的弯曲；曲面是否“内蕴弯曲”要看 $K$。
- 把保角映射当成等距。球极投影保持角度，但不保持长度；它的存在与“球面不能等距摊平”并不矛盾。

# 题库

## [tf] 难度1
若两张曲面之间存在局部等距，则对应点处的 Gauss 曲率相等。

= 对

### 解析
这正是 Gauss 绝妙定理：$K$ 可以只用第一基本形式的系数 $E,F,G$ 及其偏导数表示，而局部等距保持 $E,F,G$，所以保持 $K$。例如平面与圆柱面局部等距，两者的 $K$ 都是 $0$。

## [tf] 难度2
若两张曲面之间存在局部等距，则对应点处平均曲率的绝对值相等。

= 错

### 解析
平均曲率不是内蕴量。平面与半径 $a$ 的圆柱面局部等距（把纸卷成筒），但平面 $H=0$，圆柱面 $|H|=\frac{1}{2a}$。悬链面与正螺面等距且都有 $H=0$，但这并不是等距的一般后果。

## [choice] 难度2
球面的任何一小片都不能保持长度地摊平到平面上，根本原因是

- (x) 球面的 Gauss 曲率为 $\dfrac1{R^2}\ne0$，平面的为 $0$，而等距保持 Gauss 曲率
- ( ) 球面是紧致的，而平面不是
- ( ) 球面的平均曲率不为零，而平面的平均曲率为零
- ( ) 球面不能用单独一个参数片覆盖

### 解析
问题是局部的，“一小片”既不紧也可以用一个参数片覆盖，所以整体性质（紧致性、参数片个数）不是原因。平均曲率不是等距不变量：圆柱面 $H\ne0$ 却可以摊平，所以也不能用 $H$ 来论证。真正的障碍是 Gauss 曲率这个等距不变量在两边取值不同。

## [fill] 难度3
某曲面的第一基本形式为 $\dd s^2=\dd u^2+\sin^2(2u)\,\dd v^2$（$0<u<\frac\pi2$），它的 Gauss 曲率 $K=$ ____

= 4

### 解析
$E=1$，$F=0$，$\sqrt G=\sin2u$。$(\sqrt G)_{uu}=-4\sin2u$，所以 $K=-\dfrac{-4\sin2u}{\sin2u}=4$。这是半径 $\frac12$ 的球面：令 $r=u$ 为到北极的球面距离，半径 $R$ 的球面有 $\dd s^2=\dd r^2+R^2\sin^2\frac rR\,\dd\theta^2$，取 $R=\frac12$、$\theta=2v$ 即得题中的形式。

## [choice] 难度3
平面在极坐标下的第一基本形式为 $\dd s^2=\dd r^2+r^2\,\dd\theta^2$（$u=r$，$v=\theta$）。Christoffel 符号 $\Gamma^1_{22}$ 等于

- (x) $-r$
- ( ) $r$
- ( ) $\dfrac1r$
- ( ) $0$

### 解析
$E=1$，$F=0$，$G=r^2$，$G_u=2r$。$\Gamma^1_{22}=-\dfrac{G_u}{2E}=-r$。它的含义是 $\mathbf x_{\theta\theta}=-r\,\mathbf x_r$：沿圆周的加速度指向圆心。$\dfrac1r$ 是 $\Gamma^2_{12}=\dfrac{G_u}{2G}$。平面是平的，但 Christoffel 符号依赖坐标，在极坐标下并不全为零。

## [multi] 难度3
下列各量中，属于曲面的内蕴量（由第一基本形式决定，在局部等距下不变）的有

- (x) Gauss 曲率 $K$
- (x) 曲面上区域的面积
- (x) 给定参数下的 Christoffel 符号
- ( ) 平均曲率 $H$
- ( ) 两个主曲率 $k_1,k_2$ 各自的值

### 解析
面积由 $\iint\sqrt{EG-F^2}\,\dd u\,\dd v$ 给出；Christoffel 符号由 $E,F,G$ 的一阶偏导数解出；$K$ 是内蕴量是绝妙定理的内容。$H$ 和单个主曲率依赖第二基本形式，平面与圆柱面等距但 $H$ 与主曲率不同。

## [fill] 难度4
在上半平面 $\{(u,v):v>0\}$ 上给定度量 $\dd s^2=\dfrac{\dd u^2+\dd v^2}{v^2}$。按内蕴公式算出的 Gauss 曲率 $K=$ ____

= -1

### 解析
这是等温坐标，$\lambda=\dfrac1{v^2}$，$\ln\lambda=-2\ln v$。$\Delta(\ln\lambda)=\dfrac{\partial^2}{\partial v^2}(-2\ln v)=\dfrac{2}{v^2}$。于是 $K=-\dfrac{1}{2\lambda}\Delta(\ln\lambda)=-\dfrac{v^2}{2}\cdot\dfrac{2}{v^2}=-1$。这就是双曲平面的 Poincaré 上半平面模型，曲率恒为 $-1$。

## [open] 难度4
证明：不存在正则参数曲面片 $\mathbf x(u,v)$，使得它的第一、第二基本形式的系数恒为 $E=G=1$，$F=0$，$L=1$，$M=0$，$N=-1$。

### 解析
假设这样的曲面片存在，用两种方法计算它的 Gauss 曲率。

**由两个基本形式。**

$$K=\frac{LN-M^2}{EG-F^2}=\frac{1\cdot(-1)-0}{1\cdot1-0}=-1.$$

**只由第一基本形式。** $E=1$，$F=0$，$\sqrt G=1$ 为常数，由内蕴公式

$$K=-\frac{(\sqrt G)_{uu}}{\sqrt G}=0.$$

（也可以直接看证明绝妙定理时得到的式子：$E,F,G$ 为常数时所有 Christoffel 符号为零，二阶偏导的切向分量都是零，于是 $LN-M^2=F_{uv}-\frac12E_{vv}-\frac12G_{uu}=0$。）

两个结果矛盾，所以这样的曲面片不存在。

**注** 这说明第一、第二基本形式不能随意搭配，它们受 Gauss 方程约束。$E=G=1,F=0$ 意味着曲面与平面等距，$K$ 必为 $0$，即 $LN-M^2=0$；题中的 $L,N$ 违反了这一条。若改成 $L=1,M=N=0$，则 Gauss 方程和 Codazzi–Mainardi 方程都满足，对应的曲面是单位圆柱面（取指向轴线的法向量）。

## [open] 难度5
设 $S_1$：$\mathbf x(u,v)=(u\cos v,\ u\sin v,\ \ln u)$ 与 $S_2$（正螺面）：$\mathbf y(u,v)=(u\cos v,\ u\sin v,\ v)$，其中 $u>0$。

1. 求两者的第一基本形式，并用内蕴公式证明在参数相同的点处两者的 Gauss 曲率相等。
2. 证明对应 $\mathbf x(u,v)\mapsto\mathbf y(u,v)$ 不是等距。
3. 证明 $S_1$ 的任何开子集到 $S_2$ 都不存在局部等距。

（本题说明绝妙定理的逆命题不成立。）

### 解析
**(1)** 对 $S_1$：$\mathbf x_u=\left(\cos v,\sin v,\frac1u\right)$，$\mathbf x_v=(-u\sin v,u\cos v,0)$，

$$E_1=1+\frac1{u^2},\qquad F_1=0,\qquad G_1=u^2.$$

对 $S_2$：$\mathbf y_u=(\cos v,\sin v,0)$，$\mathbf y_v=(-u\sin v,u\cos v,1)$，

$$E_2=1,\qquad F_2=0,\qquad G_2=1+u^2.$$

$S_1$ 的曲率用正交坐标的公式。$\sqrt{E_1G_1}=\sqrt{u^2+1}$，$(E_1)_v=0$，$(G_1)_u=2u$，

$$\left(\frac{2u}{\sqrt{u^2+1}}\right)_u=\frac{2}{\sqrt{u^2+1}}-\frac{2u^2}{(u^2+1)^{3/2}}=\frac{2}{(u^2+1)^{3/2}},\qquad K_1=-\frac{1}{2\sqrt{u^2+1}}\cdot\frac{2}{(u^2+1)^{3/2}}=-\frac{1}{(1+u^2)^2}.$$

$S_2$ 满足 $E_2=1$，$\sqrt{G_2}=\sqrt{1+u^2}$，$(\sqrt{G_2})_u=\dfrac{u}{\sqrt{1+u^2}}$，$(\sqrt{G_2})_{uu}=\dfrac{1}{(1+u^2)^{3/2}}$，

$$K_2=-\frac{(1+u^2)^{-3/2}}{(1+u^2)^{1/2}}=-\frac{1}{(1+u^2)^2}.$$

所以 $K_1(u,v)=K_2(u,v)$。

**(2)** 等距要求对应的第一基本形式系数相等，但 $E_1=1+\frac1{u^2}\ne1=E_2$。例如 $S_1$ 上的曲线 $v=v_0$，$a\le u\le b$ 长度为 $\int_a^b\sqrt{1+\frac1{u^2}}\,\dd u>b-a$，而它在 $S_2$ 上的对应曲线长度恰为 $b-a$。

**(3)** 反设 $\varphi:V\to S_2$ 是局部等距，$V\subseteq S_1$ 是开集。

等距保持 Gauss 曲率：$K_2(\varphi(p))=K_1(p)$。函数 $t\mapsto-\dfrac{1}{(1+t^2)^2}$ 在 $t>0$ 上严格单调，所以 $\varphi$ 把 $S_1$ 上参数为 $u$ 的点映到 $S_2$ 上参数同为 $u$ 的点。特别地，$\varphi$ 把 $S_1$ 的 $K$ 的等值线（曲线 $u=c$）映入 $S_2$ 的 $K$ 的等值线（曲线 $u=c$）。

在 $V$ 内取一段曲线 $\gamma(t)=\mathbf x(t,v_0)$，$a\le t\le b$。因为 $F_1=0$，$\gamma$ 处处垂直于等值线 $u=c$。等距保持角度，所以 $\varphi\circ\gamma$ 处处垂直于 $S_2$ 上的等值线 $u=c$；又 $F_2=0$，与 $\mathbf y_v$ 垂直的切方向只有 $\mathbf y_u$ 方向，故 $\varphi\circ\gamma$ 是 $S_2$ 的一条 $u$-曲线（$v$ 为常数），并且它连接参数 $u=a$ 与 $u=b$ 的点。它的长度为

$$\int_a^b\sqrt{E_2}\,\dd u=b-a.$$

而 $\gamma$ 的长度为 $\int_a^b\sqrt{1+\frac1{u^2}}\,\dd u>b-a$。等距应当保持曲线长度，矛盾。

**注** 证明的思路是：等距不仅保持 $K$，也保持由 $K$ 内蕴地导出的一切结构（等值线、它们的正交轨线、沿正交轨线的弧长）。$K$ 相等只是等距的必要条件；当 $K$ 不是常数时，还要比较这些导出的量。
