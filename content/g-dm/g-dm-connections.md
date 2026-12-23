---
id: g-dm-connections
summary: 在主丛上定义联络与曲率形式，并用 Chern–Weil 理论把曲率的不变多项式变成与联络无关的示性类。
---

# 直觉

Levi-Civita 联络回答的是“怎样比较不同点的切向量”。但几何和物理里需要比较的东西远不止切向量：电子波函数的相位、夸克的“颜色”、一个向量丛里的纤维。它们的共同点是：每一点都有一份“内部空间”，各点的内部空间彼此同构，却没有天然的对应方式——对应方式可以相差一个对称群 $G$ 的元素。**主丛**把“每点处所有可能的参照系”打包在一起（$G$ 在其上自由作用），**联络**则规定沿着底流形移动时参照系怎样跟着走。

取定局部参照系后，联络变成一个取值于 Lie 代数的 $1$-形式 $A$——物理学家的规范势；换参照系对应规范变换 $A\mapsto g^{-1}Ag+g^{-1}\dd g$。沿小回路平行移动一圈回不到原处的程度是**曲率** $F=\dd A+A\wedge A$——规范场强。$G=U(1)$ 时这就是电磁学，$A$ 是电磁势，$F$ 是电磁场；$G=SU(2),SU(3)$ 时是 Yang–Mills 理论；标架丛上取 $G=O(n)$ 则回到黎曼几何。

曲率依赖联络的选取，但 Chern 与 Weil 发现了一件奇妙的事：把曲率代入 $G$-不变的多项式（如 $\operatorname{tr}F$、$\operatorname{tr}F^2$、$\det$），得到的是闭形式，而且它的上同调类**与联络无关**，只依赖丛的拓扑。这样，“丛拧了多少圈”这样的整体拓扑量，可以用曲率的积分算出来。Gauss–Bonnet 公式 $\int K\,\dd A=2\pi\chi$ 是最早的例子：左边是曲率，右边是拓扑。

# 讲解

约定：$G$ 是 Lie 群，$\mathfrak g$ 是其 Lie 代数；为书写方便，公式按矩阵群来写（$\mathrm{Ad}_gX=gXg^{-1}$）。黎曼曲率的约定同前：$R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z$。

## 主丛

**定义** 流形 $M$ 上的**主 $G$-丛**是光滑流形 $P$、光滑满射 $\pi:P\to M$ 和 $G$ 在 $P$ 上的光滑**右作用**，满足：作用保持纤维，在每根纤维上自由且可迁；并且局部平凡：每点有邻域 $U$ 和 $G$-等变的微分同胚 $\pi^{-1}(U)\cong U\times G$（$G$ 在右边以右乘作用）。

每根纤维都微分同胚于 $G$，但没有指定的单位元。局部截面 $s_\alpha:U_\alpha\to P$ 等价于局部平凡化；两个局部截面相差一个**转移函数** $g_{\alpha\beta}:U_\alpha\cap U_\beta\to G$，$s_\beta=s_\alpha\,g_{\alpha\beta}$，满足余圈条件。主丛平凡当且仅当有整体截面。

| 主丛 | 结构群 | 说明 |
| --- | --- | --- |
| 标架丛 $\mathrm{Fr}(E)$ | $GL(k,\R)$ | 纤维是 $E_x$ 的全体基 |
| 正交标架丛 | $O(n)$ | 黎曼流形切空间的标准正交基 |
| Hopf 丛 $S^3\to S^2$ | $U(1)$ | $S^3\subset\C^2$，$U(1)$ 以数乘作用，$S^2=\mathbb{CP}^1$ |
| $G\to G/H$ | $H$ | 齐性空间 |
| 万有覆叠 $\tilde M\to M$ | $\pi_1(M)$（离散） | |

**配丛（相伴丛）** 给定表示 $\rho:G\to GL(V)$，

$$E=P\times_\rho V=(P\times V)\big/\big((p,v)\sim(pg,\rho(g)^{-1}v)\big)$$

是 $M$ 上以 $V$ 为纤维的向量丛。向量丛与主丛由此互相转化：$E=\mathrm{Fr}(E)\times_{GL(k)}\R^k$。取 $\rho=\mathrm{Ad}$ 得到伴随丛 $\operatorname{ad}P=P\times_{\mathrm{Ad}}\mathfrak g$。

## 联络

$P$ 上每点有天然的**竖直子空间** $V_p=\ker\dd\pi_p$。对 $\xi\in\mathfrak g$，基本向量场 $\xi_P(p)=\frac{\dd}{\dd t}\big|_{0}\,p\exp(t\xi)$ 给出同构 $\mathfrak g\cong V_p$。但“水平方向”没有天然的选择。

**定义** $P$ 上的**联络**是一个光滑分布 $H\subset TP$（水平分布），满足 $T_pP=V_p\oplus H_p$，且 $G$-不变：$\dd R_g(H_p)=H_{pg}$。

等价地，联络由**联络形式** $\omega\in\Omega^1(P;\mathfrak g)$ 给出（$H=\ker\omega$），它满足

1. $\omega(\xi_P)=\xi$（在竖直方向上是恒等）；
2. $R_g^*\omega=\mathrm{Ad}_{g^{-1}}\omega$（等变性）。

有了联络，底流形上的曲线可以唯一地水平提升到 $P$ 中，这就是**平行移动**；沿闭曲线提升一周，终点与起点相差一个群元素，即和乐。

**局部表示（规范势）** 取局部截面 $s_\alpha$，令 $A_\alpha=s_\alpha^*\omega\in\Omega^1(U_\alpha;\mathfrak g)$。若 $s_\beta=s_\alpha g$，则

$$A_\beta=g^{-1}A_\alpha g+g^{-1}\dd g.$$

这就是**规范变换**公式。非齐次项 $g^{-1}\dd g$ 说明 $A$ 不是张量性的对象（对比 Christoffel 符号）；但两个联络之差 $a=A'-A$ 按 $a\mapsto g^{-1}ag$ 变换，是整体定义的 $\Omega^1(M;\operatorname{ad}P)$ 中的元素。联络全体是仿射空间，任何主丛上都存在联络（单位分解）。

**向量丛上的协变导数** 在配丛 $E=P\times_\rho V$ 上，联络诱导 $\nabla:\Gamma(E)\to\Omega^1(M;E)$。在局部标架下截面是向量值函数 $u$，$\nabla u=\dd u+Au$（$A$ 经 $\rho$ 作用）。线丛的张量积与对偶：$L_1\otimes L_2$ 上的诱导联络是 $A_1+A_2$，$L^*$ 上是 $-A$。Levi-Civita 联络是正交标架丛上的一个联络，$A$ 的分量就是标架下的联络系数。

## 曲率

**定义** 联络 $\omega$ 的**曲率形式**为

$$\Omega=\dd\omega+\tfrac12[\omega,\omega]\in\Omega^2(P;\mathfrak g),\qquad\text{矩阵群时}\quad\Omega=\dd\omega+\omega\wedge\omega.$$

（Cartan 结构方程。）它是水平的（代入竖直向量得零）且等变（$R_g^*\Omega=\mathrm{Ad}_{g^{-1}}\Omega$），因此下降为 $F\in\Omega^2(M;\operatorname{ad}P)$。在局部截面下

$$F_\alpha=\dd A_\alpha+A_\alpha\wedge A_\alpha,\qquad F_\beta=g^{-1}F_\alpha\,g.$$

与规范势不同，场强是**齐次**变换的。几何意义：

- 对水平向量场 $X,Y$，$\Omega(X,Y)=-\omega([X,Y])$：曲率度量水平分布不对合的程度。由 Frobenius 定理，**$\Omega=0$ 当且仅当水平分布可积**，即局部存在平行截面（平坦联络）。
- 在配向量丛上，$F(X,Y)=\nabla_X\nabla_Y-\nabla_Y\nabla_X-\nabla_{[X,Y]}$。对切丛的 Levi-Civita 联络，这正是 Riemann 曲率 $R(X,Y)$：若 $\nabla e_j=\omega^i{}_j\,e_i$，则 $\Omega^i{}_j=\dd\omega^i{}_j+\omega^i{}_k\wedge\omega^k{}_j$，且 $R(X,Y)e_j=\Omega^i{}_j(X,Y)\,e_i$。

**Bianchi 恒等式** $\dd\Omega=[\Omega,\omega]$，局部即

$$\dd F+A\wedge F-F\wedge A=0\qquad(\text{记作 }\dd_AF=0).$$

阿贝尔情形（$G=U(1)$）：$A\wedge A=0$，$F=\dd A$，$\dd F=0$，规范变换 $A\mapsto A+g^{-1}\dd g$ 不改变 $F$——这是 Maxwell 理论。

## Chern–Weil 理论

$\mathfrak g$ 上的 $k$ 次**不变多项式**是多项式函数 $P:\mathfrak g\to\C$，满足 $P(\mathrm{Ad}_gX)=P(X)$。对 $\mathfrak{gl}(n,\C)$，它们由 $\operatorname{tr}(X^k)$ 生成，或等价地由特征多项式 $\det(I+tX)$ 的系数生成。

把 $F$ 代入 $P$（偶数次形式的楔积可交换，代入有意义）得到 $P(F_\alpha)\in\Omega^{2k}(U_\alpha)$；因 $F_\beta=g^{-1}F_\alpha g$ 且 $P$ 不变，各片拼成整体的 $P(F)\in\Omega^{2k}(M)$。

**定理（Chern–Weil）**

1. $P(F)$ 是闭形式；
2. 上同调类 $[P(F)]\in H^{2k}_{\mathrm{dR}}(M)$ 不依赖联络的选取，只依赖主丛 $P$ 的同构类；
3. $P\mapsto[P(F)]$ 是从不变多项式环到 $H^*(M)$ 的环同态，且与拉回相容。

**证明梗概** 以 $P=\operatorname{tr}(X^k)$ 为例。(1) 用 Bianchi 恒等式和迹的（分次）轮换性：$\dd\operatorname{tr}(F^k)=k\operatorname{tr}(\dd F\wedge F^{k-1})=k\operatorname{tr}\big((F\wedge A-A\wedge F)\wedge F^{k-1}\big)=0$。(2) 设 $A_0,A_1$ 是两个联络，$a=A_1-A_0$ 是整体的 $\operatorname{ad}P$-值 $1$-形式，$A_t=A_0+ta$。则 $\frac{\dd}{\dd t}F_t=\dd_{A_t}a$，于是

$$\frac{\dd}{\dd t}\operatorname{tr}(F_t^k)=k\operatorname{tr}\big(\dd_{A_t}a\wedge F_t^{k-1}\big)=k\,\dd\operatorname{tr}\big(a\wedge F_t^{k-1}\big).$$

对 $t$ 积分：$\operatorname{tr}(F_1^k)-\operatorname{tr}(F_0^k)=\dd\Big(k\int_0^1\operatorname{tr}(a\wedge F_t^{k-1})\,\dd t\Big)$，右边是整体定义的恰当形式（越渡形式，Chern–Simons 形式的来源）。

## 示性类的曲率表示

| 示性类 | 丛 | 曲率表示 |
| --- | --- | --- |
| 全 Chern 类 $c(E)=1+c_1+c_2+\cdots$ | 复向量丛 | $\det\!\Big(I+\dfrac{i}{2\pi}F\Big)$ |
| $c_1(E)$ | | $\dfrac{i}{2\pi}\operatorname{tr}F$ |
| $c_2(E)$ | | $\dfrac{1}{8\pi^2}\big(\operatorname{tr}(F\wedge F)-\operatorname{tr}F\wedge\operatorname{tr}F\big)$ |
| 第一 Pontryagin 类 $p_1(E)$ | 实向量丛 | $-\dfrac{1}{8\pi^2}\operatorname{tr}(F\wedge F)$ |
| Euler 类 $e(E)$ | 定向实丛，秩 $2m$ | $\operatorname{Pf}\!\Big(\dfrac{F}{2\pi}\Big)$ |

要点：

- 归一化常数的作用是使这些类成为**整**上同调类：例如对闭定向曲面 $\Sigma$ 上的复线丛 $L$，$\int_\Sigma c_1(L)\in\Z$，称为 $L$ 的次数。
- 线丛的 $c_1$ 关于张量积可加：$c_1(L_1\otimes L_2)=c_1(L_1)+c_1(L_2)$，$c_1(L^*)=-c_1(L)$。
- 定向黎曼曲面的切丛：$e(T\Sigma)=c_1(T\Sigma)=\dfrac{K}{2\pi}\,\dd A$。**Gauss–Bonnet–Chern 定理**：紧致定向偶数维黎曼流形满足 $\int_Me(TM)=\chi(M)$。
- **容许平坦联络的丛，所有实系数的 Chern–Weil 示性类为零**（取 $F=0$ 计算）。反过来，示性类非零是丛非平凡、不容许平坦联络的障碍。这里的联络必须是相应结构群的联络：Pfaff 式只是 $\mathfrak{so}(2m)$ 上的不变多项式，所以 Euler 类要用与纤维度量相容的联络来算；确有定向平面丛带着不保度量的平坦联络而 Euler 类非零（Milnor）。
- 物理对应：$U(1)$ 丛的 $\int c_1$ 是磁单极的磁荷（Dirac 量子化）；$4$ 维流形上 $SU(2)$ 丛的 $\int c_2$ 是瞬子数。

# 例题

## 例 1：$\mathbb{CP}^1$ 上重言线丛的第一 Chern 数

重言线丛 $L\to\mathbb{CP}^1$ 在点 $[z_0:z_1]$ 上的纤维是 $\C^2$ 中的直线 $\C\cdot(z_0,z_1)$。用 $\C^2$ 的标准 Hermite 内积诱导联络，计算 $\int_{\mathbb{CP}^1}c_1(L)$。

### 解

**局部标架。** 在 $U_0=\{[1:z]\}\cong\C$ 上取处处非零的截面 $s(z)=(1,z)$，$|s|^2=1+|z|^2$。

**联络。** $L$ 是平凡丛 $\mathbb{CP}^1\times\C^2$ 的子丛，自然的联络是“先求导，再正交投影回 $L$”（与子流形的 Levi-Civita 联络同理）。$\dd s=(0,\dd z)$，在 $s$ 上的投影为

$$\nabla s=\frac{\langle\dd s,s\rangle}{\langle s,s\rangle}\,s=\frac{\bar z\,\dd z}{1+|z|^2}\,s,\qquad\text{即}\quad A=\frac{\bar z\,\dd z}{1+|z|^2}.$$

（内积对第一个变元线性：$\langle(0,\dd z),(1,z)\rangle=\bar z\,\dd z$。）

**曲率。** 线丛的 $A\wedge A=0$，$F=\dd A$。$A$ 的系数对 $z$ 求导的部分与 $\dd z$ 楔积为零，只剩对 $\bar z$ 的导数：

$$\frac{\partial}{\partial\bar z}\frac{\bar z}{1+z\bar z}=\frac{(1+z\bar z)-\bar z\,z}{(1+z\bar z)^2}=\frac1{(1+|z|^2)^2},\qquad F=\frac{\dd\bar z\wedge\dd z}{(1+|z|^2)^2}.$$

**Chern 形式。** 令 $z=x+iy$，$\dd\bar z\wedge\dd z=(\dd x-i\,\dd y)\wedge(\dd x+i\,\dd y)=2i\,\dd x\wedge\dd y$。于是

$$c_1(L)=\frac{i}{2\pi}F=-\frac1\pi\cdot\frac{\dd x\wedge\dd y}{(1+x^2+y^2)^2}.$$

**积分。** $U_0$ 只比 $\mathbb{CP}^1$ 少一个点，用极坐标：

$$\int_{\mathbb{CP}^1}c_1(L)=-\frac1\pi\int_0^{2\pi}\!\!\int_0^\infty\frac{r\,\dd r\,\dd\theta}{(1+r^2)^2}=-\frac1\pi\cdot2\pi\cdot\frac12=-1.$$

结果是整数，且不为零：重言线丛非平凡，也不容许平坦联络。它的对偶丛 $\mathcal O(1)$ 的第一 Chern 数是 $+1$。

## 例 2：球面切丛的 Euler 数

用曲率计算 $\int_{S^2}e(TS^2)$，并由此说明 $S^2$ 上没有处处非零的切向量场。

### 解

**曲率形式。** 取单位球面的标准度量和局部正定向标准正交标架 $e_1,e_2$。$\Omega^1{}_2(e_1,e_2)=\langle R(e_1,e_2)e_2,e_1\rangle=Rm(e_1,e_2,e_2,e_1)=K$，所以 $\Omega^1{}_2=K\,\dd A$，曲率矩阵为 $F=\begin{pmatrix}0&K\,\dd A\\-K\,\dd A&0\end{pmatrix}$。

**Euler 形式。** $2\times2$ 反对称矩阵 $\begin{pmatrix}0&a\\-a&0\end{pmatrix}$ 的 Pfaff 式是 $a$，故 $e(TS^2)=\dfrac{K}{2\pi}\,\dd A$。

**积分。** $K\equiv1$，面积 $4\pi$：$\int_{S^2}e(TS^2)=\dfrac{4\pi}{2\pi}=2=\chi(S^2)$。

**推论。** 若 $S^2$ 上有处处非零的向量场 $v$，把它单位化并逆时针旋转 $90^\circ$ 得到整体的标准正交标架，$TS^2$ 平凡。平凡丛有平坦联络（令整体标架平行），用它算出的 Euler 形式为零；而由 Chern–Weil 定理，Euler 类与联络无关，于是 $\int e=0\ne2$，矛盾。这就是毛球定理的一个曲率证明。

## 例 3：验证场强的规范协变性

设 $A'=g^{-1}Ag+g^{-1}\dd g$，$F=\dd A+A\wedge A$。直接验证 $F'=\dd A'+A'\wedge A'=g^{-1}Fg$。

### 解

用 $\dd(g^{-1})=-g^{-1}\,\dd g\,g^{-1}$，并注意 $1$-形式越过 $\dd$ 时变号：

$$\dd A'=-g^{-1}\dd g\,g^{-1}\wedge Ag+g^{-1}\,\dd A\,g-g^{-1}A\wedge\dd g-g^{-1}\dd g\,g^{-1}\wedge\dd g.$$

$$A'\wedge A'=g^{-1}A\wedge Ag+g^{-1}A\wedge\dd g+g^{-1}\dd g\,g^{-1}\wedge Ag+g^{-1}\dd g\,g^{-1}\wedge\dd g.$$

相加：含 $\dd g\,g^{-1}\wedge Ag$ 的两项抵消，含 $A\wedge\dd g$ 的两项抵消，含 $\dd g\,g^{-1}\wedge\dd g$ 的两项抵消，剩下

$$F'=g^{-1}(\dd A+A\wedge A)g=g^{-1}Fg.$$

可见 $\dd A$ 单独不协变，必须加上 $A\wedge A$；非阿贝尔规范场的自相互作用即源于此。

# 易错点

- 认为规范势 $A$ 像张量一样变换。$A\mapsto g^{-1}Ag+g^{-1}\dd g$ 有非齐次项，$A$ 在一点为零没有不变意义；齐次变换的是曲率 $F$ 和两个联络之差。
- 在非阿贝尔情形把曲率写成 $F=\dd A$。只有 $G$ 可交换时 $A\wedge A=0$；一般必须是 $\dd A+A\wedge A$，Bianchi 恒等式也是 $\dd F+[A,F]=0$ 而不是 $\dd F=0$。
- 认为 $P(F)$ 这个微分形式与联络无关。与联络无关的只是它的**上同调类**；换联络，形式本身改变一个恰当形式。
- 混淆“丛平凡”“联络平坦”“示性类为零”。平凡丛上可以有弯曲的联络；平坦联络的存在推出实示性类为零，但平坦丛不一定平凡（和乐可以非平凡）。
- 符号和归一化因子记错。$c_1=\frac{i}{2\pi}\operatorname{tr}F$ 中的 $i$ 来自酉联络的曲率取值于反 Hermite 矩阵；检验标准是 $\int_{\mathbb{CP}^1}c_1(T\mathbb{CP}^1)=+2$。

# 题库

## [choice] 难度2
设规范变换 $A'=g^{-1}Ag+g^{-1}\dd g$。曲率 $F=\dd A+A\wedge A$ 相应地变为

- (x) $F'=g^{-1}Fg$
- ( ) $F'=g^{-1}Fg+g^{-1}\dd g$
- ( ) $F'=F+\dd(g^{-1}\dd g)$
- ( ) 对任何结构群都有 $F'=F$

### 解析
直接计算（例 3）可知所有含 $\dd g$ 的项相互抵消，$F'=g^{-1}Fg$：曲率按伴随表示齐次地变换。$F'=F$ 只在阿贝尔群（如 $U(1)$）时成立；带 $g^{-1}\dd g$ 的非齐次项是规范势而非场强的变换特征。

## [tf] 难度2
若复向量丛 $E$ 容许一个平坦联络（曲率恒为零），则它的所有 Chern 类 $c_k(E)$（$k\ge1$）在实系数上同调 $H^{2k}_{\mathrm{dR}}(M)$ 中都为零。

= 对

### 解析
Chern–Weil 定理说 $c_k(E)$ 的 de Rham 类可用**任意**联络的曲率计算。取平坦联络，$F=0$，$\det(I+\frac{i}{2\pi}F)=1$，所有高次项为零。注意结论只对实系数成立：平坦丛的整系数 Chern 类可以是非零的挠元。

## [tf] 难度3
设 $P$ 是不变多项式。对同一个主丛上的两个不同联络，微分形式 $P(F)$ 与 $P(F')$ 必定逐点相等。

= 错

### 解析
相等的只是上同调类：$P(F')-P(F)=\dd(\text{越渡形式})$。例如球面 $S^2$ 的切丛上，不同的黎曼度量给出不同的 Gauss 曲率函数 $K$，Euler 形式 $\frac K{2\pi}\dd A$ 逐点不同，但积分总是 $2$。

## [fill] 难度3
把 $\mathbb{CP}^1\cong S^2$ 的切丛看作复线丛，则 $\displaystyle\int_{\mathbb{CP}^1}c_1(T\mathbb{CP}^1)=$ ____。

= 2

### 解析
定向曲面切丛作为复线丛的 $c_1$ 等于 Euler 类，曲率表示为 $\frac K{2\pi}\dd A$。由 Gauss–Bonnet 定理 $\int\frac K{2\pi}\dd A=\chi(S^2)=2$。用标准度量直接算：$K=1$，面积 $4\pi$，$\frac{4\pi}{2\pi}=2$。

## [fill] 难度3
设 $H\to\mathbb{CP}^1$ 是重言线丛的对偶丛，已知 $\int_{\mathbb{CP}^1}c_1(H)=1$。则 $\displaystyle\int_{\mathbb{CP}^1}c_1\big(H^{\otimes3}\otimes(H^*)^{\otimes5}\big)=$ ____。

= -2

### 解析
线丛张量积上的诱导联络是各因子联络形式之和，对偶丛上是相反数，所以曲率相加、$c_1$ 可加：$c_1(L_1\otimes L_2)=c_1(L_1)+c_1(L_2)$，$c_1(L^*)=-c_1(L)$。于是所求为 $3\times1+5\times(-1)=-2$。事实上 $H^{\otimes3}\otimes(H^*)^{\otimes5}\cong(H^*)^{\otimes2}$。

## [choice] 难度3
设 $A$ 是矩阵值联络 $1$-形式，$F=\dd A+A\wedge A$。Bianchi 恒等式是

- (x) $\dd F+A\wedge F-F\wedge A=0$
- ( ) $\dd F=0$
- ( ) $\dd F+A\wedge F+F\wedge A=0$
- ( ) $\dd F+F\wedge F=0$

### 解析
$\dd F=\dd A\wedge A-A\wedge\dd A$。把 $\dd A=F-A\wedge A$ 代入：$\dd F=(F-A\wedge A)\wedge A-A\wedge(F-A\wedge A)=F\wedge A-A\wedge F$（三次项 $A\wedge A\wedge A$ 抵消）。即 $\dd F+A\wedge F-F\wedge A=0$。$\dd F=0$ 只在阿贝尔情形成立。

## [multi] 难度4
下列 $\mathfrak{gl}(n,\C)$（$n\ge2$）上的多项式函数中，在共轭作用 $X\mapsto gXg^{-1}$ 下不变的有

- (x) $\operatorname{tr}(X^2)$
- (x) $\det X$
- (x) $(\operatorname{tr}X)^3$
- ( ) 左上角元素 $X_{11}$
- ( ) 所有元素的平方和 $\sum_{i,j}X_{ij}^2$

### 解析
迹与行列式在共轭下不变，$\operatorname{tr}(gX^2g^{-1})=\operatorname{tr}(X^2)$，它们的多项式也不变。单个矩阵元显然会被共轭改变。$\sum X_{ij}^2=\operatorname{tr}(XX^{\mathsf T})$ 只在正交共轭下不变：取 $X=E_{12}$，$g=\operatorname{diag}(2,1,\dots,1)$，则 $gXg^{-1}=2E_{12}$，平方和从 $1$ 变成 $4$。只有不变多项式代入曲率才能得到整体定义的形式。

## [open] 难度4
设 $L\to M$ 是复线丛，$\nabla$ 是其上的联络。(1) 证明曲率 $F$ 是整体定义的闭 $2$-形式；(2) 证明 $\big[\tfrac{i}{2\pi}F\big]\in H^2_{\mathrm{dR}}(M;\C)$ 与联络的选取无关。

### 解析
**(1)** 在开集 $U$ 上取处处非零的局部截面 $s$，记 $\nabla s=A\,s$，$A\in\Omega^1(U;\C)$。线丛情形 $A\wedge A=0$，曲率 $F|_U=\dd A$。换另一个局部截面 $s'=gs$，$g:U\cap U'\to\C^*$，则

$$\nabla s'=\dd g\,s+g\,As=(A+g^{-1}\dd g)\,s',$$

即 $A'=A+g^{-1}\dd g$。于是 $\dd A'=\dd A+\dd(g^{-1}\dd g)=\dd A$，因为 $g^{-1}\dd g$ 局部等于 $\dd(\log g)$，是闭的（直接算：$\dd(g^{-1}\dd g)=-g^{-2}\dd g\wedge\dd g=0$）。所以各片上的 $\dd A$ 在交集上一致，拼成整体的 $2$-形式 $F$。它局部恰当，故 $\dd F=0$。

**(2)** 设 $\nabla'$ 是另一个联络。对函数 $f$ 和截面 $u$，

$$(\nabla'-\nabla)(fu)=\dd f\,u+f\nabla'u-\dd f\,u-f\nabla u=f(\nabla'-\nabla)u,$$

所以 $\nabla'-\nabla$ 是 $C^\infty(M)$-线性的，由一个 $\operatorname{End}(L)$-值 $1$-形式给出。而 $\operatorname{End}(L)=L\otimes L^*$ 是平凡线丛，故 $\nabla'-\nabla=a$，$a\in\Omega^1(M;\C)$ 是**整体**的 $1$-形式。在任一局部标架下 $A'=A+a$，$F'=\dd A'=F+\dd a$。于是

$$\tfrac{i}{2\pi}F'-\tfrac{i}{2\pi}F=\dd\big(\tfrac{i}{2\pi}a\big)$$

是恰当形式，两个上同调类相同。这个类就是 $c_1(L)$。

## [open] 难度5
设 $A$ 是矩阵值 $1$-形式，$F=\dd A+A\wedge A$，已知 Bianchi 恒等式 $\dd F=F\wedge A-A\wedge F$。证明对每个 $k\ge1$，$\dd\operatorname{tr}(F^k)=0$，其中 $F^k=F\wedge\cdots\wedge F$。

### 解析
**分次轮换性。** 设 $\alpha,\beta$ 是矩阵值的 $p$-形式与 $q$-形式，则

$$\operatorname{tr}(\alpha\wedge\beta)=\sum_{i,j}\alpha_{ij}\wedge\beta_{ji}=(-1)^{pq}\sum_{i,j}\beta_{ji}\wedge\alpha_{ij}=(-1)^{pq}\operatorname{tr}(\beta\wedge\alpha).$$

特别地，若 $\alpha$ 是偶数次的，则 $\operatorname{tr}(\alpha\wedge\beta)=\operatorname{tr}(\beta\wedge\alpha)$。

**求导。** $F$ 是 $2$-形式，由 Leibniz 法则（越过偶数次形式不产生符号）

$$\dd\operatorname{tr}(F^k)=\sum_{j=1}^k\operatorname{tr}\big(F^{j-1}\wedge\dd F\wedge F^{k-j}\big).$$

对每一项取 $\alpha=F^{j-1}$（偶数次）用轮换性，把它移到最右边：$\operatorname{tr}(F^{j-1}\wedge\dd F\wedge F^{k-j})=\operatorname{tr}(\dd F\wedge F^{k-1})$。所以

$$\dd\operatorname{tr}(F^k)=k\operatorname{tr}\big(\dd F\wedge F^{k-1}\big).$$

**代入 Bianchi 恒等式。**

$$\operatorname{tr}(\dd F\wedge F^{k-1})=\operatorname{tr}(F\wedge A\wedge F^{k-1})-\operatorname{tr}(A\wedge F^{k}).$$

对第一项取 $\alpha=F$（$2$ 次），$\beta=A\wedge F^{k-1}$ 用轮换性：$\operatorname{tr}(F\wedge A\wedge F^{k-1})=\operatorname{tr}(A\wedge F^{k-1}\wedge F)=\operatorname{tr}(A\wedge F^k)$。两项相消，得 $\dd\operatorname{tr}(F^k)=0$。

由于 $\operatorname{tr}(F^k)$ 在规范变换 $F\mapsto g^{-1}Fg$ 下不变，它是整体定义的闭 $2k$-形式；Chern 类的曲率表示都是这些形式的多项式组合。
