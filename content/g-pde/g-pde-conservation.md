---
id: g-pde-conservation
summary: 标量守恒律中特征线相交形成激波；用弱解、Rankine–Hugoniot 条件与熵条件选出物理解。
---

# 直觉

设 $u(x,t)$ 是某种守恒量的线密度（车流密度、气体质量），$F(u)$ 是通量。区间 $[a,b]$ 内的总量只能通过两端流进流出：$\frac{\dd}{\dd t}\int_a^bu\dd x=F(u(a,t))-F(u(b,t))$。对光滑的 $u$ 这等价于**守恒律** $u_t+F(u)_x=0$。它看上去只是一阶方程，可以用特征线求解：$u$ 沿直线 $\dot x=F'(u)$ 为常数。

麻烦在于波速 $F'(u)$ 依赖于解本身。以 Burgers 方程 $u_t+uu_x=0$ 为例：$u$ 大的地方跑得快，会追上前面 $u$ 小的地方，波形越来越陡，在有限时间内斜率变成无穷——特征线相交了，交点处 $u$ 被要求同时取两个不同的值。无论初值多么光滑，古典解都只能存在到这一刻。但物理过程并不会停止：气体中出现的是**激波**，一个以确定速度运动的间断。

于是必须接受不连续的解，这通过把方程理解为分布意义下的（弱解）来实现；间断的运动速度由守恒本身决定（Rankine–Hugoniot 条件）。可是新的问题随之而来：弱解太多了，同一个初值可以有无穷多个弱解。需要一个额外的判据挑出物理上正确的那个，这就是**熵条件**——它相当于热力学第二定律，或者说“解应当是带微小粘性的方程在粘性趋于零时的极限”。弱解加熵条件，才构成一个适定的理论。

# 讲解

## 特征线与破裂时间

考虑 $u_t+F(u)_x=0$，$u(x,0)=g(x)$，$F$ 光滑。对光滑解，方程即 $u_t+F'(u)u_x=0$，$u$ 沿特征线

$$x=x_0+t\,F'(g(x_0))$$

取常值 $g(x_0)$，解由隐式关系 $u=g(x-tF'(u))$ 给出。对 $x$ 求导（$x_0$ 看成 $x$ 的函数，$\frac{\partial x}{\partial x_0}=1+t\frac{\dd}{\dd x_0}F'(g(x_0))$）：

$$u_x=\frac{g'(x_0)}{1+t\,\frac{\dd}{\dd x_0}F'(g(x_0))}.$$

所以若 $x_0\mapsto F'(g(x_0))$ 不减，光滑解整体存在；否则在

$$T^*=\frac{-1}{\min_{x_0}\frac{\dd}{\dd x_0}F'(g(x_0))}$$

时刻梯度爆破。对 Burgers 方程（$F=\frac{u^2}{2}$），$T^*=-1/\min g'$。若 $F''>0$，任何光滑、紧支、不恒为零的初值都必然破裂（$g'$ 总在某处为负）。

## 弱解与 Rankine–Hugoniot 条件

> **定义** 称 $u\in L^\infty(\R\times(0,\infty))$ 是**弱解**（积分解），若对一切 $\varphi\in C_c^\infty(\R\times[0,\infty))$
> $$\int_0^\infty\!\!\int_\R\big(u\,\varphi_t+F(u)\,\varphi_x\big)\dd x\,\dd t+\int_\R g(x)\varphi(x,0)\dd x=0.$$

> **命题（Rankine–Hugoniot）** 设 $u$ 在光滑曲线 $x=s(t)$ 两侧分别是古典解，沿曲线有左右极限 $u_l,u_r$。则 $u$ 是弱解当且仅当
> $$\dot s=\frac{F(u_l)-F(u_r)}{u_l-u_r},\qquad\text{即}\quad[F(u)]=\dot s\,[u].$$

激波速度是割线斜率，介于 $F'(u_l)$ 与 $F'(u_r)$ 之间（$F$ 凸时）。对 Burgers 方程 $\dot s=\frac{u_l+u_r}{2}$。注意这个条件依赖于**守恒形式**：对光滑解等价的两个方程可以有不同的弱解（例 3），哪个量守恒必须由物理决定。

## 非唯一性与熵条件

Burgers 方程取初值 $g=0$（$x<0$）、$g=1$（$x>0$）。下面两个都是弱解：

- 激波：$u=0$（$x<\frac t2$），$u=1$（$x>\frac t2$）；
- 稀疏波：$u=0$（$x<0$），$u=\frac xt$（$0<x<t$），$u=1$（$x>t$）。

需要判据排除第一个。对分片光滑的解与严格凸的 $F$，下面几种表述等价：

- **Lax 条件**：$F'(u_l)>\dot s>F'(u_r)$。特征线从两侧**撞入**激波，信息在激波处消失而不是凭空产生。$F''>0$ 时即 $u_l>u_r$。
- **Oleinik 单侧条件**（$F$ 一致凸）：存在常数 $C$ 使 $u(x+z,t)-u(x,t)\le\frac Ctz$ 对一切 $t>0$、$z>0$ 成立。解只能向下跳。对 Burgers 方程 $C=1$。
- **熵不等式**：称 $(\eta,q)$ 为熵对，若 $\eta$ 凸且 $q'=\eta'F'$。要求对一切熵对在分布意义下
$$\eta(u)_t+q(u)_x\le0.$$
光滑解处等号成立；$\eta$ 严格凸时，激波处严格耗散。Kruzhkov 的形式取遍 $\eta(u)=|u-k|$、$q(u)=\operatorname{sgn}(u-k)(F(u)-F(k))$，$k\in\R$，对一般的（不必凸的）$F$ 都适用。
- **粘性消失**：$u=\lim_{\varepsilon\to0}u^\varepsilon$，$u^\varepsilon_t+F(u^\varepsilon)_x=\varepsilon u^\varepsilon_{xx}$。把粘性方程乘以 $\eta'(u^\varepsilon)$ 得 $\eta(u^\varepsilon)_t+q(u^\varepsilon)_x=\varepsilon\eta(u^\varepsilon)_{xx}-\varepsilon\eta''(u^\varepsilon)(u^\varepsilon_x)^2\le\varepsilon\eta(u^\varepsilon)_{xx}$，令 $\varepsilon\to0$ 即得熵不等式。

对不凸的 $F$，Lax 条件要加强为 Oleinik 弦条件：在 $u_l$ 与 $u_r$ 之间，$u_l>u_r$ 时 $F$ 的图像不高于连接两端点的弦，$u_l<u_r$ 时不低于弦。

> **定理（Kruzhkov）** 设 $F$ 局部 Lipschitz，$g\in L^\infty(\R)$。则存在唯一的熵解 $u$。并且若 $u,v$ 是初值为 $g,h$ 的熵解，则
> 1. （$L^1$ 压缩）$\|u(t)-v(t)\|_{L^1}\le\|g-h\|_{L^1}$；
> 2. （保序与极值原理）$g\le h$ 蕴含 $u\le v$；$\inf g\le u\le\sup g$；
> 3. （全变差不增）$\operatorname{TV}(u(t))\le\operatorname{TV}(g)$。

对一致凸的 $F$，熵解还有显式的 Lax–Oleinik 公式（通过 Hamilton–Jacobi 方程 $w_t+F(w_x)=0$ 的 Hopf–Lax 公式，$u=w_x$）。

## Riemann 问题

初值 $g=u_l$（$x<0$）、$g=u_r$（$x>0$）。方程与初值在 $(x,t)\mapsto(\lambda x,\lambda t)$ 下不变，由唯一性熵解必是自相似的：$u=v(x/t)$。设 $F$ 一致凸，$G=(F')^{-1}$。

- **$u_l>u_r$：激波。** $u=u_l$（$x<\sigma t$），$u=u_r$（$x>\sigma t$），$\sigma=\dfrac{F(u_l)-F(u_r)}{u_l-u_r}$。
- **$u_l<u_r$：稀疏波。** $u=u_l$（$x<F'(u_l)t$），$u=G(x/t)$（$F'(u_l)t<x<F'(u_r)t$），$u=u_r$（$x>F'(u_r)t$）。

对 Burgers 方程 $G(\xi)=\xi$，稀疏波就是 $u=\frac xt$。若 $F$ 是凹的（如车流模型 $F(u)=u(1-u)$），两种情形互换：$u_l<u_r$ 给出激波。

## 长时间行为与方程组

对一致凸的 $F$ 与紧支初值，熵解按 $|u(x,t)|\le Ct^{-1/2}$ 衰减，并在 $L^1$ 中趋于一个由两个不变量决定的 N 形波。衰减来自激波处的熵耗散：与线性输运方程不同，守恒律的演化是不可逆的，不同的初值可以在有限时间后变成同一个解。

对方程组 $u_t+F(u)_x=0$（$u\in\R^m$，$DF$ 有 $m$ 个不同的实特征值，且每一族特征场或者真正非线性、或者线性退化），左右状态充分接近时，Riemann 问题的解由至多 $m$ 族基本波（激波、稀疏波、接触间断）拼成（Lax）；小全变差初值的整体弱解由 Glimm 的随机选取格式得到。多个空间维数的方程组的一般适定性理论至今仍不完整。

# 例题

## 例 1：从光滑波形到激波

对 Burgers 方程取初值 $g(x)=1$（$x\le0$），$g(x)=1-x$（$0\le x\le1$），$g(x)=0$（$x\ge1$）。求熵解。

### 解

**破裂时间。** $g'=-1$ 于 $(0,1)$，$T^*=-1/\min g'=1$。

**$0\le t<1$：特征线法。** 从 $x_0\le0$ 出发的特征线是 $x=x_0+t$，其上 $u=1$；从 $x_0\ge1$ 出发的是竖直线，其上 $u=0$；从 $x_0\in[0,1]$ 出发的是 $x=x_0+(1-x_0)t$，解出 $x_0=\frac{x-t}{1-t}$，$u=1-x_0=\frac{1-x}{1-t}$。所以

$$u(x,t)=\begin{cases}1,&x\le t,\\ \dfrac{1-x}{1-t},&t\le x\le1,\\ 0,&x\ge1.\end{cases}$$

下图是 $t=0$、$t=0.5$、$t=0.9$ 时的波形：斜坡越来越陡。

```plot
y = min(1, max(0, 1 - x))
y = min(1, max(0, 2 - 2x))
y = min(1, max(0, 10 - 10x))
x: -0.5, 1.5
y: -0.2, 1.3
```

**$t=1$。** 从 $[0,1]$ 出发的所有特征线同时到达点 $(1,1)$，斜坡变成竖直的间断。

**$t\ge1$：激波。** 间断左侧 $u_l=1$，右侧 $u_r=0$，满足 $u_l>u_r$。由 Rankine–Hugoniot 条件 $\dot s=\frac{1+0}{2}=\frac12$，$s(1)=1$，故 $s(t)=\frac{1+t}{2}$：

$$u(x,t)=1\ \Big(x<\tfrac{1+t}{2}\Big),\qquad u(x,t)=0\ \Big(x>\tfrac{1+t}{2}\Big).$$

激波速度 $\frac12$ 介于两侧特征速度 $1$ 与 $0$ 之间，特征线从两侧撞入激波，Lax 条件成立。

## 例 2：稀疏波追上激波

对 Burgers 方程取初值 $g=\mathbf 1_{[0,1]}$。求所有时刻的熵解，并讨论其衰减。

### 解

**局部分析。** 在 $x=0$ 处 $u_l=0<u_r=1$，产生稀疏波 $u=\frac xt$（$0<x<t$）。在 $x=1$ 处 $u_l=1>u_r=0$，产生速度为 $\frac12$ 的激波 $s(t)=1+\frac t2$。

**$0<t\le2$。** 稀疏波的前沿 $x=t$ 尚未追上激波（$t<1+\frac t2$ 即 $t<2$）：

$$u=0\ (x<0),\quad u=\frac xt\ (0<x<t),\quad u=1\ \Big(t<x<1+\frac t2\Big),\quad u=0\ \Big(x>1+\frac t2\Big).$$

**$t=2$。** 前沿在 $x=2$ 追上激波，平台 $u=1$ 消失。

**$t\ge2$。** 激波左侧的状态变成稀疏波的值 $u_l=\frac{s}{t}$，右侧 $u_r=0$。Rankine–Hugoniot 条件成为常微分方程

$$\dot s=\frac{s}{2t},\qquad s(2)=2\quad\Longrightarrow\quad s(t)=\sqrt{2t}.$$

所以 $u=\frac xt$（$0<x<\sqrt{2t}$），其余为 $0$。

**核对与结论。**

- 质量守恒：$t\le2$ 时 $\int u\dd x=\frac t2+(1+\frac t2-t)=1$；$t\ge2$ 时 $\int_0^{\sqrt{2t}}\frac xt\dd x=\frac{2t}{2t}=1$。
- 衰减：$t\ge2$ 时 $\max u=\frac{s}{t}=\sqrt{2/t}$，支集宽度 $\sqrt{2t}$。解以 $t^{-1/2}$ 的速率衰减并展宽成三角形波，这与一般定理一致。
- 不可逆性：$t\ge2$ 的解只记得总质量 $1$，初值的形状信息已在激波处丢失。

## 例 3：守恒形式决定激波速度

对光滑解，Burgers 方程 $u_t+(\frac{u^2}{2})_x=0$ 乘以 $u$ 后等价于 $(\frac{u^2}{2})_t+(\frac{u^3}{3})_x=0$。比较两者对间断 $u_l=1$、$u_r=0$ 给出的激波速度。

### 解

第一个方程：守恒量 $u$，通量 $\frac{u^2}{2}$，$\dot s=\frac{\frac12-0}{1-0}=\frac12$。

第二个方程：守恒量 $w=\frac{u^2}{2}$，通量 $\frac{u^3}{3}$，Rankine–Hugoniot 条件给出 $\dot s=\frac{\frac13-0}{\frac12-0}=\frac23$。

两个速度不同。乘以 $u$ 这一步用到了链式法则，它对不连续的函数不成立。因此“$u_t+uu_x=0$ 的弱解”这种说法没有意义，必须指明哪个量守恒。实际上对 Burgers 方程的熵解，$\int u^2$ 并不守恒，而是在激波处严格减少（见题库）。

# 易错点

- 认为初值光滑且小，解就整体光滑。对凸通量，只要 $g'$ 某处为负就会在 $T^*=-1/\min\frac{\dd}{\dd x_0}F'(g)$ 破裂，与初值的大小无关（小只是让破裂晚一些）。
- 只验证 Rankine–Hugoniot 条件就断言得到了“解”。满足该条件的间断只是弱解；还要检查熵条件，否则可能选中非物理的膨胀激波。
- 对非守恒形式的方程使用 Rankine–Hugoniot 条件，或对守恒律做非线性变量替换后再求弱解。弱解依赖于守恒形式。
- 在 $u_l<u_r$（凸通量）时用激波连接。此时特征线向两侧散开，中间的扇形区域应由稀疏波填充。
- 把凸通量的结论照搬到凹通量。$F$ 凹时熵激波满足 $u_l<u_r$；记 Lax 条件 $F'(u_l)>\dot s>F'(u_r)$ 比记 $u_l$ 与 $u_r$ 的大小关系可靠。

# 题库

## [fill] 难度2
对 Burgers 方程 $u_t+\big(\frac{u^2}{2}\big)_x=0$，连接左状态 $u_l=3$ 与右状态 $u_r=1$ 的激波速度为 ____

= 2

### 解析
Rankine–Hugoniot 条件：$\dot s=\frac{F(u_l)-F(u_r)}{u_l-u_r}=\frac{\frac92-\frac12}{3-1}=2$，即两侧状态的平均值 $\frac{u_l+u_r}{2}$。因为 $u_l>u_r$，这是熵激波。

## [fill] 难度3
对 Burgers 方程取初值 $g(x)=-\arctan(2x)$。古典解的破裂时间 $T^*=$ ____

= 1/2

### 解析
$g'(x)=-\frac{2}{1+4x^2}$，在 $x=0$ 处取最小值 $-2$。$T^*=-\frac{1}{\min g'}=\frac12$。破裂首先发生在从 $x_0=0$ 出发的特征线上（那里初始波形最陡地下降）。

## [choice] 难度3
Burgers 方程的 Riemann 问题：$u_l=-1$（$x<0$），$u_r=1$（$x>0$）。熵解是

- (x) $u=-1$（$x<-t$），$u=\frac xt$（$-t<x<t$），$u=1$（$x>t$）
- ( ) $u=-1$（$x<0$），$u=1$（$x>0$），即位于 $x=0$ 的静止间断
- ( ) $u=-1$（$x<t$），$u=1$（$x>t$），即以速度 $1$ 运动的激波
- ( ) $u=-1$（$x<-t$），$u=0$（$-t<x<t$），$u=1$（$x>t$）

### 解析
$u_l<u_r$ 且通量凸，特征线 $x=x_0-t$（左）与 $x=x_0+t$（右）散开，中间的扇形由稀疏波 $u=\frac xt$ 填充。静止间断满足 Rankine–Hugoniot 条件（$\dot s=\frac{-1+1}{2}=0$），是弱解，但 $u_l<u_r$ 违反熵条件。速度为 $1$ 的间断不满足 Rankine–Hugoniot 条件。中间取 $u=0$ 的那个函数，两个间断的速度应为 $\mp\frac12$ 而不是 $\mp1$，也不是弱解。

## [choice] 难度4
车流模型 $u_t+\big(u(1-u)\big)_x=0$（$u$ 为归一化的车流密度）。Riemann 初值 $u_l=0.2$（$x<0$），$u_r=0.8$（$x>0$）。熵解是

- (x) 位于 $x=0$ 的静止激波：$u=0.2$（$x<0$），$u=0.8$（$x>0$）
- ( ) 稀疏波：在扇形 $-0.6t<x<0.6t$ 内从 $0.2$ 连续过渡到 $0.8$
- ( ) 以速度 $0.6$ 向右运动的激波
- ( ) 以速度 $-0.6$ 向左运动的激波

### 解析
$F(u)=u-u^2$ 是凹的，$F'(u)=1-2u$。左侧特征速度 $F'(0.2)=0.6$，右侧 $F'(0.8)=-0.6$：特征线相向而行，必须用激波连接。Rankine–Hugoniot 速度 $\dot s=\frac{F(0.2)-F(0.8)}{0.2-0.8}=\frac{0.16-0.16}{-0.6}=0$，Lax 条件 $0.6>0>-0.6$ 成立。物理图像：稀疏的车流撞上拥堵的车流，堵车的尾部恰好不动。稀疏波出现在 $u_l>u_r$（绿灯放行）的情形。

## [multi] 难度3
关于标量守恒律 $u_t+F(u)_x=0$（$F$ 光滑）的初值问题，下列说法正确的有

- (x) 对有界可测初值，熵解存在且唯一
- (x) 两个熵解之差的 $L^1$ 范数关于时间不增
- ( ) 即使不加熵条件，弱解也是唯一的
- ( ) 对 Burgers 方程，光滑、紧支且不恒为零的初值产生整体光滑解

### 解析
熵解的存在唯一性与 $L^1$ 压缩性就是 Kruzhkov 定理。“不加熵条件弱解也唯一”错：Riemann 初值 $u_l=0$、$u_r=1$ 的 Burgers 方程同时有激波型与稀疏波型的弱解（实际上有无穷多个）。“光滑紧支初值产生整体光滑解”错：这样的 $g$ 必有 $g'<0$ 之处，古典解在 $T^*=-1/\min g'<\infty$ 破裂。

## [fill] 难度3
对 Burgers 方程取初值 $g=2\cdot\mathbf 1_{[0,1]}$。从 $x=0$ 发出的稀疏波的前沿在时刻 $t=$ ____ 追上从 $x=1$ 发出的激波。

= 1

### 解析
稀疏波 $u=\frac xt$ 充满 $0<x<2t$，前沿位置 $x=2t$（以特征速度 $u=2$ 运动）。激波连接 $u_l=2$ 与 $u_r=0$，速度 $1$，位置 $x=1+t$。令 $2t=1+t$ 得 $t=1$。此后 $\dot s=\frac{s}{2t}$，$s(1)=2$，$s=2\sqrt t$；可用质量守恒 $\frac{s^2}{2t}=2$ 核对。

## [open] 难度4
设 $u$ 在曲线 $C:x=s(t)$ 的左右两侧分别是 $u_t+F(u)_x=0$ 的 $C^1$ 古典解，且沿 $C$ 有连续的左右极限 $u_l$、$u_r$。证明：若 $u$ 是弱解，则沿 $C$ 成立 $F(u_l)-F(u_r)=\dot s\,(u_l-u_r)$。

### 解析
取 $(x,t)$ 平面上位于 $t>0$ 内、与 $C$ 相交的开集 $V$，记 $V_l=V\cap\{x<s(t)\}$，$V_r=V\cap\{x>s(t)\}$。对支在 $V$ 内的试验函数 $\varphi$，弱解的定义给出

$$0=\iint_{V_l}\big(u\varphi_t+F(u)\varphi_x\big)\dd x\,\dd t+\iint_{V_r}\big(u\varphi_t+F(u)\varphi_x\big)\dd x\,\dd t.$$

在 $V_l$ 上 $u$ 光滑，用散度定理（向量场 $(F(u)\varphi,u\varphi)$，变量 $(x,t)$）。设 $\nu=(\nu^1,\nu^2)$ 是 $C$ 上从 $V_l$ 指向 $V_r$ 的单位法向量，$\varphi$ 在 $\partial V$ 上为零：

$$\iint_{V_l}\big(u\varphi_t+F(u)\varphi_x\big)=-\iint_{V_l}\big(u_t+F(u)_x\big)\varphi+\int_C\big(F(u_l)\nu^1+u_l\nu^2\big)\varphi\dd\ell=\int_C\big(F(u_l)\nu^1+u_l\nu^2\big)\varphi\dd\ell,$$

因为在 $V_l$ 内 $u_t+F(u)_x=0$。同理，$V_r$ 的外法向是 $-\nu$：

$$\iint_{V_r}\big(u\varphi_t+F(u)\varphi_x\big)=-\int_C\big(F(u_r)\nu^1+u_r\nu^2\big)\varphi\dd\ell.$$

相加：

$$\int_C\Big[\big(F(u_l)-F(u_r)\big)\nu^1+(u_l-u_r)\nu^2\Big]\varphi\dd\ell=0.$$

$\varphi$ 任意，故方括号沿 $C$ 恒为零。曲线 $x=s(t)$ 的切向量是 $(\dot s,1)$，指向右侧的法向量是 $\nu=\frac{(1,-\dot s)}{\sqrt{1+\dot s^2}}$。代入即得 $F(u_l)-F(u_r)=\dot s(u_l-u_r)$。

也可以直接由积分形式的守恒看出：取 $a<s(t)<b$，$\frac{\dd}{\dd t}\big(\int_a^{s}u+\int_s^bu\big)=\dot s(u_l-u_r)-[F(u_l)-F(u(a))]-[F(u(b))-F(u_r)]$，令它等于 $F(u(a))-F(u(b))$ 得同一结论。

## [open] 难度5
对 Burgers 方程取熵对 $\eta(u)=u^2$，$q(u)=\frac23u^3$。
（1）验证 $q'=\eta'F'$，并说明对分片光滑的弱解，熵不等式 $\eta(u)_t+q(u)_x\le0$ 在间断 $x=s(t)$ 上等价于 $\big(q(u_r)-q(u_l)\big)-\dot s\big(\eta(u_r)-\eta(u_l)\big)\le0$。
（2）证明该式等价于 $u_l\ge u_r$，并求出间断处的“能量耗散率”。
（3）对例 2 的解在 $t>2$ 时直接验证 $\frac{\dd}{\dd t}\int u^2\dd x$ 与（2）一致。

### 解析
**（1）** $F=\frac{u^2}{2}$，$\eta'F'=2u\cdot u=2u^2=q'$。在光滑区域，方程乘以 $\eta'(u)$ 得 $\eta(u)_t+q(u)_x=0$。在间断附近，分片光滑函数 $\eta(u)$ 的分布导数除了逐点导数外还有集中在曲线上的部分：一个沿 $x=s(t)$ 的跳跃 $[\eta]=\eta(u_r)-\eta(u_l)$ 对 $\partial_x$ 贡献 $[\eta]\delta_{x=s(t)}$，对 $\partial_t$ 贡献 $-\dot s[\eta]\delta_{x=s(t)}$（就像 $H(x-st)$ 的两个偏导数）。于是

$$\eta(u)_t+q(u)_x=\Big([q]-\dot s[\eta]\Big)\delta_{x=s(t)},$$

它非正当且仅当 $[q]-\dot s[\eta]\le0$。

**（2）** 代入 $\dot s=\frac{u_l+u_r}{2}$：

$$[q]-\dot s[\eta]=\frac23(u_r^3-u_l^3)-\frac{u_l+u_r}{2}(u_r^2-u_l^2)=(u_r-u_l)\Big[\frac23(u_r^2+u_ru_l+u_l^2)-\frac12(u_l+u_r)^2\Big].$$

方括号等于 $\frac{4(u_r^2+u_ru_l+u_l^2)-3(u_l^2+2u_lu_r+u_r^2)}{6}=\frac{(u_r-u_l)^2}{6}$。所以

$$[q]-\dot s[\eta]=\frac{(u_r-u_l)^3}{6}=-\frac{(u_l-u_r)^3}{6}.$$

它非正当且仅当 $u_l\ge u_r$，与 Lax 条件一致。对在无穷远处为零的解积分得 $\frac{\dd}{\dd t}\int u^2\dd x=-\sum\frac{(u_l-u_r)^3}{6}$（对所有激波求和）：耗散率是跳跃的三次方的六分之一。

**（3）** $t>2$ 时 $u=\frac xt$ 于 $(0,s)$，$s=\sqrt{2t}$。$\int u^2\dd x=\frac{s^3}{3t^2}=\frac{(2t)^{3/2}}{3t^2}=\frac{2\sqrt2}{3}t^{-1/2}$，导数为 $-\frac{\sqrt2}{3}t^{-3/2}$。另一方面唯一的激波处 $u_l=\frac st=\sqrt{2/t}$，$u_r=0$（$x=0$ 处解连续，无耗散），$-\frac{(u_l-u_r)^3}{6}=-\frac{(2/t)^{3/2}}{6}=-\frac{\sqrt2}{3}t^{-3/2}$。两者相等。
