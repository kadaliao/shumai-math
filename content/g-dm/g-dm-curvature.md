---
id: g-dm-curvature
summary: 用协变导数的不可交换性定义 Riemann 曲率，掌握其对称性、Bianchi 恒等式与截面、Ricci、数量曲率。
---

# 直觉

怎样判断自己生活的空间是不是弯的？不许跳出去看。办法之一：拿一个向量，沿一个小回路平行移动一圈，看它回来后有没有转。平面上不会转；球面上会，而且转角正比于回路围住的面积，比例系数就是 Gauss 曲率。**Riemann 曲率张量**把这件事推广到任意维数：$R(X,Y)Z$ 回答“把 $Z$ 沿 $X$、$Y$ 张成的无穷小平行四边形平行移动一圈，它变了多少”。

换一个等价的说法：偏导数可交换，$\partial_i\partial_j=\partial_j\partial_i$；协变导数却不行，$\nabla_i\nabla_jZ-\nabla_j\nabla_iZ$ 一般不为零，这个差就是曲率。它是空间无法被“铺平”的精确障碍：曲率恒为零，当且仅当空间局部等距于欧氏空间。

曲率张量在 $n$ 维有 $n^2(n^2-1)/12$ 个独立分量，信息量很大，于是人们取它的各种“平均”。对每个二维切平面取出一个数——那个方向上的 Gauss 曲率——叫**截面曲率**；把含某个方向的所有平面的截面曲率加起来，得到 **Ricci 曲率**，它控制体积的增长，也是 Einstein 方程里出现的量；再全部加起来就是**数量曲率**。三角形内角和大于 $\pi$（球面）还是小于 $\pi$（双曲面），由截面曲率的符号决定。

# 讲解

## 定义与约定

设 $\nabla$ 是黎曼流形 $(M,g)$ 的 Levi-Civita 联络。**本系列采用的符号约定**（与 John Lee 的教材一致；do Carmo 的 $R$ 与此相差一个负号）：

$$R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z,$$

$$Rm(X,Y,Z,W)=\langle R(X,Y)Z,W\rangle.$$

修正项 $-\nabla_{[X,Y]}Z$ 的作用是使 $R$ 对三个变元都 $C^\infty(M)$-线性（见题库），所以 $R$ 是 $(1,3)$ 型张量场，$Rm$ 是 $(0,4)$ 型张量场。分量约定：

$$R(\partial_i,\partial_j)\partial_k=R_{ijk}{}^l\,\partial_l,\qquad R_{ijkl}=g_{lm}R_{ijk}{}^m=Rm(\partial_i,\partial_j,\partial_k,\partial_l).$$

把 $\nabla_{\partial_j}\partial_k=\Gamma^m_{jk}\partial_m$ 代入定义得

$$R_{ijk}{}^l=\partial_i\Gamma^l_{jk}-\partial_j\Gamma^l_{ik}+\Gamma^m_{jk}\Gamma^l_{im}-\Gamma^m_{ik}\Gamma^l_{jm}.$$

**定理（平坦性判据）** $R\equiv0$ 当且仅当 $M$ 的每点有邻域等距于 $\R^n$ 的开集。

**证明梗概** 欧氏空间在直角坐标下 $\Gamma=0$，故 $R=0$；$R$ 是等距不变量。反之，若 $R=0$，平行移动局部与路径无关，于是把一点处的标准正交基平移开可得平行的标准正交标架 $E_1,\dots,E_n$。由无挠性 $[E_i,E_j]=\nabla_{E_i}E_j-\nabla_{E_j}E_i=0$，两两交换的标架可拉直为坐标向量场 $E_i=\partial_i$，此坐标下 $g_{ij}=\delta_{ij}$。

## 对称性与第一 Bianchi 恒等式

**命题** 对任意向量 $X,Y,Z,W$：

1. $Rm(X,Y,Z,W)=-Rm(Y,X,Z,W)$；
2. $Rm(X,Y,Z,W)=-Rm(X,Y,W,Z)$；
3. $Rm(X,Y,Z,W)=Rm(Z,W,X,Y)$；
4. （第一 Bianchi 恒等式）$R(X,Y)Z+R(Y,Z)X+R(Z,X)Y=0$。

(1) 由定义显然；(2) 来自与度量相容（等价于 $\langle R(X,Y)Z,Z\rangle=0$，对 $XY|Z|^2-YX|Z|^2-[X,Y]|Z|^2=0$ 展开即得）；(4) 来自无挠性与 Jacobi 恒等式；(3) 是 (1)(2)(4) 的代数推论。分量写法：$R_{ijkl}=-R_{jikl}=-R_{ijlk}=R_{klij}$，$R_{ijkl}+R_{jkil}+R_{kijl}=0$。

满足这四条的 $(0,4)$ 张量在 $n$ 维空间中构成 $\dfrac{n^2(n^2-1)}{12}$ 维的线性空间：

| $n$ | 2 | 3 | 4 |
| --- | --- | --- | --- |
| 独立分量数 | 1 | 6 | 20 |

## 截面曲率

设 $\Pi\subset T_pM$ 是二维子空间，$X,Y$ 是它的一组基。**截面曲率**

$$K(\Pi)=K(X,Y)=\frac{Rm(X,Y,Y,X)}{|X|^2|Y|^2-\langle X,Y\rangle^2}$$

与基的选取无关。它的几何意义：$K(\Pi)$ 是由从 $p$ 出发、初速度在 $\Pi$ 内的测地线扫出的曲面在 $p$ 处的 Gauss 曲率。

**命题** 截面曲率决定整个曲率张量：若两个满足上述对称性的张量对所有 $X,Y$ 给出相同的 $Rm(X,Y,Y,X)$，则它们相等。

若所有截面曲率都等于常数 $\kappa$，称 $M$ 具有**常曲率** $\kappa$，此时

$$Rm(X,Y,Z,W)=\kappa\big(\langle X,W\rangle\langle Y,Z\rangle-\langle X,Z\rangle\langle Y,W\rangle\big).$$

三个模型空间：欧氏空间 $\R^n$（$\kappa=0$）、半径 $r$ 的球面 $S^n(r)$（$\kappa=1/r^2$）、双曲空间 $\mathbb{H}^n(r)$（$\kappa=-1/r^2$）。单连通完备的常曲率流形必等距于三者之一（Killing–Hopf 定理）。

**二维共形度量的公式**：若 $g=e^{2u}(\dd x^2+\dd y^2)$，则 Gauss 曲率

$$K=-e^{-2u}\,(u_{xx}+u_{yy}).$$

## Ricci 曲率与数量曲率

**Ricci 曲率**是曲率张量的迹：

$$Ric(Y,Z)=\operatorname{tr}\big(X\mapsto R(X,Y)Z\big)=\sum_{i=1}^nRm(e_i,Y,Z,e_i),\qquad R_{jk}=R_{ijk}{}^i=g^{il}R_{ijkl},$$

其中 $\{e_i\}$ 是标准正交基。由对称性 (3)，$Ric$ 是对称的 $(0,2)$ 张量。对单位向量 $v$，补成标准正交基 $v=e_1,e_2,\dots,e_n$，则

$$Ric(v,v)=\sum_{i=2}^nK(v,e_i),$$

即含 $v$ 的 $n-1$ 个互相垂直的平面的截面曲率之和。**数量曲率**

$$S=\operatorname{tr}_gRic=g^{jk}R_{jk}=\sum_{i\ne j}K(e_i,e_j).$$

常曲率 $\kappa$ 时：$Ric=(n-1)\kappa\,g$，$S=n(n-1)\kappa$。

满足 $Ric=\lambda g$（$\lambda$ 为常数）的度量称为 **Einstein 度量**。常曲率 $\Rightarrow$ Einstein $\Rightarrow$ 常数量曲率，反过来都不成立：$S^2\times S^2$ 是 Einstein 而非常曲率的（例 2），$S^1\times S^2$ 的乘积度量数量曲率为常数而不是 Einstein 的（沿 $S^1$ 方向 $Ric=0$，沿 $S^2$ 方向 $Ric=g$）。

**低维的特殊性**：

- $n=2$：曲率只有一个分量，$Rm$ 由 Gauss 曲率 $K$ 完全决定，$Ric=Kg$，$S=2K$；
- $n=3$：$Rm$ 与 $Ric$ 都有 $6$ 个独立分量，$Rm$ 可由 $Ric$ 代数地表出。特别地，$3$ 维 Einstein 流形具有常截面曲率，Ricci 平坦推出平坦；
- $n\ge4$：$Rm$ 中有 $Ric$ 看不到的部分（Weyl 张量）。存在 Ricci 平坦而不平坦的度量（如 K3 曲面上的 Calabi–Yau 度量）。

## 第二 Bianchi 恒等式与 Schur 引理

**定理（第二 Bianchi 恒等式）**

$$(\nabla_XR)(Y,Z)+(\nabla_YR)(Z,X)+(\nabla_ZR)(X,Y)=0.$$

证明可在一点处取法坐标（该点 $\Gamma=0$），化为偏导数的直接验算。对它缩并两次得到**缩并 Bianchi 恒等式**

$$\operatorname{div}Ric=\tfrac12\,\dd S,\qquad\text{即}\quad\nabla^iR_{ij}=\tfrac12\nabla_jS.$$

等价地，Einstein 张量 $G=Ric-\frac12Sg$ 的散度为零——这是广义相对论中场方程与能量守恒相容的原因。

**定理（Schur 引理）** 设 $M$ 连通，$n=\dim M\ge3$。

- 若 $Ric=\lambda g$，其中 $\lambda$ 是 $M$ 上的函数，则 $\lambda$ 是常数；
- 若每点处的截面曲率与平面的选取无关（$K(\Pi)=f(p)$），则 $f$ 是常数，$M$ 是常曲率的。

二维时结论不成立：任何曲面都满足 $Ric=Kg$，而 $K$ 可以不是常数。

# 例题

## 例 1：双曲上半平面的曲率

对 $\mathbb{H}^2$，$g=\dfrac{\dd x^2+\dd y^2}{y^2}$，用分量公式计算曲率张量，并求 Gauss 曲率。

### 解

**已知的 Christoffel 符号**（上一节例 1）：$\Gamma^x_{xy}=\Gamma^x_{yx}=-\frac1y$，$\Gamma^y_{xx}=\frac1y$，$\Gamma^y_{yy}=-\frac1y$，其余为零。

**算一个分量就够。** 二维只有一个独立分量，取 $R_{xyy}{}^x$。在公式中令 $i=x,j=y,k=y,l=x$：

$$R_{xyy}{}^x=\partial_x\Gamma^x_{yy}-\partial_y\Gamma^x_{xy}+\Gamma^m_{yy}\Gamma^x_{xm}-\Gamma^m_{xy}\Gamma^x_{ym}.$$

逐项：$\partial_x\Gamma^x_{yy}=0$；$\partial_y\Gamma^x_{xy}=\partial_y(-\tfrac1y)=\tfrac1{y^2}$；$\Gamma^m_{yy}\Gamma^x_{xm}$ 中只有 $m=y$ 非零，为 $(-\tfrac1y)(-\tfrac1y)=\tfrac1{y^2}$；$\Gamma^m_{xy}\Gamma^x_{ym}$ 中只有 $m=x$ 非零，为 $(-\tfrac1y)(-\tfrac1y)=\tfrac1{y^2}$。所以

$$R_{xyy}{}^x=0-\frac1{y^2}+\frac1{y^2}-\frac1{y^2}=-\frac1{y^2},\qquad R_{xyyx}=g_{xx}R_{xyy}{}^x=-\frac1{y^4}.$$

**截面曲率。**

$$K=\frac{Rm(\partial_x,\partial_y,\partial_y,\partial_x)}{g_{xx}g_{yy}-g_{xy}^2}=\frac{-1/y^4}{1/y^4}=-1.$$

**用共形公式核对。** $e^{2u}=y^{-2}$，$u=-\ln y$，$u_{xx}+u_{yy}=\frac1{y^2}$，$K=-y^2\cdot\frac1{y^2}=-1$，一致。双曲平面是常曲率 $-1$ 的。

## 例 2：球面与乘积流形

(1) 求半径 $r$ 的球面 $S^n(r)$ 的截面曲率、Ricci 曲率和数量曲率。(2) 求 $S^2\times S^2$（两个单位球面的乘积度量）的 Ricci 曲率与数量曲率，并说明它是 Einstein 的但不是常曲率的。

### 解

**(1)** 任取 $p\in S^n(r)$ 及二维平面 $\Pi\subset T_pS^n$。三维子空间 $\operatorname{span}(p,\Pi)\subset\R^{n+1}$ 与球面的交是一个半径 $r$ 的二维大球面 $\Sigma$，它由从 $p$ 出发、初速度在 $\Pi$ 内的大圆（测地线）扫成。按截面曲率的几何意义，$K(\Pi)$ 等于 $\Sigma$ 的 Gauss 曲率 $1/r^2$。所以 $S^n(r)$ 具有常曲率 $1/r^2$，

$$Ric=\frac{n-1}{r^2}\,g,\qquad S=\frac{n(n-1)}{r^2}.$$

**(2)** 乘积度量的 Levi-Civita 联络是两个因子联络的直和，因此曲率也是直和：记 $X=(X_1,X_2)$ 等，

$$Rm(X,Y,Z,W)=Rm_1(X_1,Y_1,Z_1,W_1)+Rm_2(X_2,Y_2,Z_2,W_2).$$

取标准正交基 $e_1,e_2$（切于第一个因子）、$f_1,f_2$（切于第二个因子）。则 $K(e_1,e_2)=K(f_1,f_2)=1$，而“混合平面”的 $K(e_i,f_j)=0$，因为 $Rm(e_i,f_j,f_j,e_i)$ 的两个分量都含零向量。截面曲率不是常数，所以不是常曲率空间。

Ricci 曲率：$Ric(e_1,e_1)=K(e_1,e_2)+K(e_1,f_1)+K(e_1,f_2)=1+0+0=1$，同理其余对角元都是 $1$，非对角元为零。所以

$$Ric=g,\qquad S=4.$$

$S^2\times S^2$ 是 Einstein 流形（$\lambda=1$），却有截面曲率为零的平面。这说明“Einstein”严格弱于“常曲率”（维数 $\ge4$ 时）。

# 易错点

- 不同教材的符号约定不同。有的书定义 $R(X,Y)Z=\nabla_Y\nabla_XZ-\nabla_X\nabla_YZ+\nabla_{[X,Y]}Z$，有的把 $R_{ijkl}$ 的指标位置排得不一样。检验办法：在你用的约定下，单位球面的截面曲率必须是 $+1$。
- 漏掉 $\nabla_{[X,Y]}Z$ 这一项。没有它，表达式对 $X,Y$ 不是函数线性的，不是张量；只有对坐标向量场（括号为零）才可以省略。
- 认为“Ricci 平坦就是平坦”。这在 $2,3$ 维成立，$4$ 维及更高不成立。同样，“数量曲率为零”远弱于“Ricci 平坦”。
- 把截面曲率公式的分母忘掉。$Rm(X,Y,Y,X)$ 只有在 $X,Y$ 标准正交时才直接等于 $K$；用坐标基 $\partial_x,\partial_y$ 时必须除以 $g_{xx}g_{yy}-g_{xy}^2$。
- 把 Schur 引理用到曲面上。$n=2$ 时 $Ric=Kg$ 自动成立，$K$ 不必为常数；引理需要 $n\ge3$。

# 题库

## [fill] 难度2
半径为 $2$ 的 $3$ 维球面 $S^3(2)$ 的数量曲率是 ____。

= 3/2

### 解析
半径 $r$ 的 $n$ 维球面有常截面曲率 $\kappa=1/r^2$，数量曲率 $S=n(n-1)\kappa$。这里 $n=3$，$\kappa=\frac14$，$S=3\times2\times\frac14=\frac32$。

## [fill] 难度2
$4$ 维黎曼流形的曲率张量 $R_{ijkl}$ 在一点处的独立分量个数是 ____。

= 20

### 解析
计入反对称性、对换对称性和第一 Bianchi 恒等式后，独立分量数为 $\frac{n^2(n^2-1)}{12}$。$n=4$ 时为 $\frac{16\times15}{12}=20$。其中 $10$ 个由 Ricci 张量携带，另外 $10$ 个是 Weyl 张量。

## [tf] 难度2
在 $2$ 维黎曼流形上，$Ric=K\,g$，其中 $K$ 是 Gauss 曲率。

= 对

### 解析
取标准正交基 $e_1,e_2$。$Ric(e_1,e_1)=Rm(e_1,e_1,e_1,e_1)+Rm(e_2,e_1,e_1,e_2)=0+K$，同理 $Ric(e_2,e_2)=K$；$Ric(e_1,e_2)=Rm(e_1,e_1,e_2,e_1)+Rm(e_2,e_1,e_2,e_2)=0$（每项都有一对相同的反对称变元）。所以 $Ric=Kg$，$S=2K$。

## [tf] 难度3
在任意维数下，Ricci 曲率恒为零的黎曼流形一定是平坦的（曲率张量恒为零）。

= 错

### 解析
维数 $2$ 和 $3$ 时成立，因为此时曲率张量由 Ricci 张量完全决定。但 $n\ge4$ 时曲率张量有 Ricci 看不到的 Weyl 部分，存在 Ricci 平坦而不平坦的度量，例如 K3 曲面上的 Calabi–Yau 度量。

## [choice] 难度4
单位圆盘 $\{x^2+y^2<1\}$ 上的度量 $g=\dfrac{\dd x^2+\dd y^2}{(1-x^2-y^2)^2}$ 的 Gauss 曲率是

- ( ) $-1$
- (x) $-4$
- ( ) $-2$
- ( ) $-\dfrac14$

### 解析
写成 $g=e^{2u}(\dd x^2+\dd y^2)$，$u=-\ln(1-r^2)$，$r^2=x^2+y^2$。$u_r=\frac{2r}{1-r^2}$，$u_{rr}=\frac{2+2r^2}{(1-r^2)^2}$，$\Delta u=u_{rr}+\frac1ru_r=\frac{2+2r^2+2(1-r^2)}{(1-r^2)^2}=\frac4{(1-r^2)^2}$。于是 $K=-e^{-2u}\Delta u=-(1-r^2)^2\cdot\frac4{(1-r^2)^2}=-4$。曲率为 $-1$ 的 Poincaré 圆盘度量分子上有因子 $4$；度量缩小为 $\frac14$，曲率放大 $4$ 倍。

## [multi] 难度3
在本文的约定下，下列关于曲率张量分量的恒等式中成立的有

- (x) $R_{ijkl}=-R_{jikl}$
- (x) $R_{ijkl}=R_{klij}$
- (x) $R_{ijkl}+R_{jkil}+R_{kijl}=0$
- ( ) $R_{ijkl}=R_{ikjl}$

### 解析
$R_{ijkl}=-R_{jikl}$ 与 $R_{ijkl}=R_{klij}$ 分别是反对称性与成对交换的对称性，$R_{ijkl}+R_{jkil}+R_{kijl}=0$ 是第一 Bianchi 恒等式（对 $i,j,k$ 轮换求和）。$R_{ijkl}=R_{ikjl}$ 不成立：例如常曲率空间中 $R_{ijkl}=\kappa(g_{il}g_{jk}-g_{ik}g_{jl})$，而 $R_{ikjl}=\kappa(g_{il}g_{kj}-g_{ij}g_{kl})$，两者不同。

## [choice] 难度4
$S^2\times S^2$（两个单位球面的乘积度量）的截面曲率的取值范围是

- (x) 闭区间 $[0,1]$
- ( ) 恒等于 $1$
- ( ) 只取 $0$ 和 $1$ 两个值
- ( ) 闭区间 $[1,2]$

### 解析
对标准正交的 $u=(u_1,u_2)$，$v=(v_1,v_2)$，$K(u,v)=|u_1\wedge v_1|^2+|u_2\wedge v_2|^2$，其中 $|a\wedge b|^2=|a|^2|b|^2-\langle a,b\rangle^2$。因为 $1=|u\wedge v|^2$ 等于这两项再加上“混合分量”的平方，所以 $0\le K\le1$。$K=1$ 在平面切于一个因子时取到，$K=0$ 在 $u$、$v$ 分别切于两个因子时取到；中间值也能取到，例如 $u=\frac{1}{\sqrt2}(e_1,f_1)$，$v=\frac1{\sqrt2}(e_2,f_2)$ 给出 $K=\frac14+\frac14=\frac12$。

## [open] 难度3
证明 $R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z$ 关于 $Z$ 是 $C^\infty(M)$-线性的，即 $R(X,Y)(fZ)=f\,R(X,Y)Z$。

### 解析
用 Leibniz 法则逐项展开。

$$\nabla_X\nabla_Y(fZ)=\nabla_X\big((Yf)Z+f\nabla_YZ\big)=(XYf)Z+(Yf)\nabla_XZ+(Xf)\nabla_YZ+f\nabla_X\nabla_YZ.$$

交换 $X,Y$：

$$\nabla_Y\nabla_X(fZ)=(YXf)Z+(Xf)\nabla_YZ+(Yf)\nabla_XZ+f\nabla_Y\nabla_XZ.$$

又 $\nabla_{[X,Y]}(fZ)=([X,Y]f)Z+f\nabla_{[X,Y]}Z$。三式组合：一阶导数的交叉项 $(Yf)\nabla_XZ+(Xf)\nabla_YZ$ 在前两式之差中抵消；$Z$ 的系数为 $XYf-YXf-[X,Y]f=0$。剩下

$$R(X,Y)(fZ)=f\big(\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z\big)=f\,R(X,Y)Z.$$

可见 $-\nabla_{[X,Y]}Z$ 这一项正是为了抵消 $[X,Y]f$。由张量刻画引理，$R$ 在一点的值只依赖 $X,Y,Z$ 在该点的值。

## [open] 难度4
设 $(M,g)$ 是连通的 $n$ 维黎曼流形，$n\ge3$，并且存在光滑函数 $\lambda$ 使 $Ric=\lambda g$。利用缩并 Bianchi 恒等式 $\nabla^iR_{ij}=\frac12\nabla_jS$ 证明 $\lambda$ 是常数。并说明 $n=2$ 时结论为何不成立。

### 解析
对 $Ric=\lambda g$ 取迹：$S=g^{ij}R_{ij}=\lambda\,g^{ij}g_{ij}=n\lambda$。

计算 $Ric$ 的散度。因为 $\nabla g=0$，

$$\nabla^iR_{ij}=\nabla^i(\lambda g_{ij})=(\nabla^i\lambda)g_{ij}=\nabla_j\lambda.$$

另一方面由缩并 Bianchi 恒等式，

$$\nabla^iR_{ij}=\tfrac12\nabla_jS=\tfrac n2\nabla_j\lambda.$$

两式相减得 $\left(\tfrac n2-1\right)\nabla_j\lambda=0$。当 $n\ge3$ 时 $\tfrac n2-1\ne0$，故 $\dd\lambda=0$；$M$ 连通，所以 $\lambda$ 是常数。

当 $n=2$ 时系数 $\tfrac n2-1=0$，上式不给出任何信息。事实上任何曲面都满足 $Ric=Kg$，而 Gauss 曲率 $K$ 可以随点变化（例如椭球面），所以结论不成立。
