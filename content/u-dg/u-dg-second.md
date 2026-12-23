---
id: u-dg-second
summary: 用法向量的变化（Gauss 映射）度量曲面的弯曲：第二基本形式、法曲率、主曲率、Gauss 曲率 K 与平均曲率 H。
---

# 直觉

曲线在一点处只有一个“弯曲程度”。曲面不一样，它在同一点朝不同方向弯得不同。圆柱面沿着母线方向是直的，绕着圆周方向是弯的；薯片（马鞍面）沿一个方向向上翘，沿垂直的方向向下弯；鸡蛋壳朝哪个方向都向同一侧弯。

量化的办法有两种，它们最终是一回事。

**切一刀。** 过曲面上一点，用包含法线的平面去切曲面，截口是一条平面曲线，它的曲率叫做这个方向的**法曲率**。把刀绕法线转一圈，法曲率随方向变化，其中的最大值和最小值叫**主曲率** $k_1,k_2$。

**看法向量怎么转。** 在曲面上移动时，单位法向量 $\mathbf n$ 会跟着转。曲面越弯，$\mathbf n$ 转得越快。平面上 $\mathbf n$ 根本不动。法向量的变化率是切平面上的一个线性变换，它的特征值正是主曲率。

两个主曲率可以组合成两个数：乘积 $K=k_1k_2$（**Gauss 曲率**）和平均值 $H=\frac{k_1+k_2}{2}$（**平均曲率**）。$K$ 的符号直接告诉我们曲面的局部形状：蛋壳处 $K>0$，薯片处 $K<0$，圆柱面上 $K=0$。$H=0$ 的曲面则是肥皂膜的形状。

# 讲解

## Gauss 映射与形状算子

设 $S$ 是正则曲面，$\mathbf n$ 是连续选取的单位法向量场。把 $\mathbf n(p)$ 的起点移到原点，得到映射

$$\mathbf n:S\to S^2,$$

称为 **Gauss 映射**。因为 $\mathbf n\cdot\mathbf n=1$，$\mathbf n$ 沿任何方向的导数都垂直于 $\mathbf n$，即落在切平面 $T_pS$ 中。所以 Gauss 映射的微分是切平面到自身的线性变换。

> **定义** $W_p=-\dd\mathbf n_p:T_pS\to T_pS$ 称为**形状算子**（Weingarten 映射）。在参数化 $\mathbf x(u,v)$ 下，$W(\mathbf x_u)=-\mathbf n_u$，$W(\mathbf x_v)=-\mathbf n_v$。

> **命题** $W_p$ 是自伴的：$\langle Ww_1,w_2\rangle=\langle w_1,Ww_2\rangle$。

**证明** 只需对基向量验证。对 $\mathbf n\cdot\mathbf x_v=0$ 关于 $u$ 求导得 $\mathbf n_u\cdot\mathbf x_v=-\mathbf n\cdot\mathbf x_{uv}$；对 $\mathbf n\cdot\mathbf x_u=0$ 关于 $v$ 求导得 $\mathbf n_v\cdot\mathbf x_u=-\mathbf n\cdot\mathbf x_{uv}$。所以 $\langle W\mathbf x_u,\mathbf x_v\rangle=\mathbf n\cdot\mathbf x_{uv}=\langle\mathbf x_u,W\mathbf x_v\rangle$。

## 第二基本形式

形状算子对应的二次型 $\mathrm{II}(w)=\langle Ww,w\rangle$ 称为**第二基本形式**。对 $w=a\,\mathbf x_u+b\,\mathbf x_v$，

$$\mathrm{II}(w)=L\,a^2+2M\,ab+N\,b^2,\qquad L=\mathbf x_{uu}\cdot\mathbf n,\quad M=\mathbf x_{uv}\cdot\mathbf n,\quad N=\mathbf x_{vv}\cdot\mathbf n.$$

记作 $\mathrm{II}=L\,\dd u^2+2M\,\dd u\,\dd v+N\,\dd v^2$。计算时只需二阶偏导与法向量作内积，不必真的去求 $\mathbf n_u,\mathbf n_v$。

几何意义：曲面上邻近点相对于切平面的“高度”约为 $\frac12\mathrm{II}$。第一基本形式管切平面内的度量，第二基本形式管曲面离开切平面的方式。

## 法曲率

设 $\alpha(s)$ 是曲面上过 $p$ 的弧长参数曲线，$\alpha'(0)=w$。对 $\alpha'\cdot\mathbf n=0$ 求导得

$$\alpha''\cdot\mathbf n=-\alpha'\cdot\frac{\dd\mathbf n}{\dd s}=\langle w,Ww\rangle=\mathrm{II}(w).$$

右端只依赖切方向 $w$，称为该方向的**法曲率** $\kappa_n(w)$。曲面上所有过 $p$ 且切方向相同的曲线，加速度的法向分量都相同（Meusnier 定理）。对未必单位的切向量，

$$\kappa_n=\frac{\mathrm{II}}{\mathrm{I}}=\frac{L\,\dd u^2+2M\,\dd u\,\dd v+N\,\dd v^2}{E\,\dd u^2+2F\,\dd u\,\dd v+G\,\dd v^2}.$$

沿该方向的法截线的曲率就是 $|\kappa_n|$。

## 主曲率、Gauss 曲率与平均曲率

自伴算子 $W_p$ 有两个实特征值 $k_1\ge k_2$ 和互相垂直的单位特征向量 $e_1,e_2$。

- $k_1,k_2$ 称为**主曲率**，是法曲率在所有方向上的最大值和最小值；
- $e_1,e_2$ 的方向称为**主方向**；
- **Euler 公式**：与 $e_1$ 成 $\theta$ 角的方向的法曲率为 $\kappa_n(\theta)=k_1\cos^2\theta+k_2\sin^2\theta$。

> **定义** **Gauss 曲率** $K=\det W=k_1k_2$，**平均曲率** $H=\frac12\operatorname{tr}W=\dfrac{k_1+k_2}{2}$。

$W$ 在基 $\{\mathbf x_u,\mathbf x_v\}$ 下的矩阵是 $\begin{pmatrix}E&F\\F&G\end{pmatrix}^{-1}\begin{pmatrix}L&M\\M&N\end{pmatrix}$，取行列式和迹得到

$$K=\frac{LN-M^2}{EG-F^2},\qquad H=\frac{EN-2FM+GL}{2(EG-F^2)}.$$

主曲率是方程 $k^2-2Hk+K=0$ 的两个根，$k_{1,2}=H\pm\sqrt{H^2-K}$。当 $F=M=0$ 时坐标曲线方向就是主方向，$k_1,k_2$ 是 $\dfrac LE$ 与 $\dfrac NG$。

**定向的影响。** 把 $\mathbf n$ 换成 $-\mathbf n$，$L,M,N$、主曲率和 $H$ 都变号，而 $K=k_1k_2$ 不变。$K$ 是曲面本身的量，$H$ 的符号依赖法向量的选取。

## 点的分类

| 类型 | 条件 | 局部形状 | 例子 |
| --- | --- | --- | --- |
| 椭圆点 | $K>0$ | 曲面在切平面的同一侧，像碗 | 球面、椭球面上的点 |
| 双曲点 | $K<0$ | 曲面穿过切平面，像马鞍 | $z=xy$ 上的点 |
| 抛物点 | $K=0$，$W\ne0$ | 一个主曲率为零 | 圆柱面上的点 |
| 平点 | $W=0$ | 两个主曲率都为零 | 平面上的点 |

$k_1=k_2$ 的点称为**脐点**，在脐点处所有方向的法曲率相同。双曲点处有两个使 $\kappa_n=0$ 的方向，称为**渐近方向**。

## 常用结果

| 曲面 | $K$ | $H$ |
| --- | --- | --- |
| 平面 | $0$ | $0$ |
| 半径 $R$ 的球面 | $\dfrac{1}{R^2}$ | $\pm\dfrac1R$ |
| 半径 $a$ 的圆柱面 | $0$ | $\pm\dfrac{1}{2a}$ |
| 环面（大半径 $R$，小半径 $r$） | $\dfrac{\cos v}{r(R+r\cos v)}$ | 见例 1 |
| 图像 $z=f(x,y)$ | $\dfrac{f_{xx}f_{yy}-f_{xy}^2}{(1+f_x^2+f_y^2)^2}$ | $\dfrac{(1+f_y^2)f_{xx}-2f_xf_yf_{xy}+(1+f_x^2)f_{yy}}{2(1+f_x^2+f_y^2)^{3/2}}$ |

（图像的 $H$ 取向上的法向量 $\mathbf n=\frac{(-f_x,-f_y,1)}{\sqrt{1+f_x^2+f_y^2}}$。）

特别地，在 $f_x=f_y=0$ 的点，$K=f_{xx}f_{yy}-f_{xy}^2$ 是 Hesse 矩阵的行列式，主曲率是 Hesse 矩阵的特征值。任何曲面在一点附近都可以看成切平面上的图像 $z=\frac12(k_1x^2+k_2y^2)+\cdots$，这解释了上表中的“局部形状”，也说明多元函数极值的二阶判别法其实是在看 Gauss 曲率的符号。

## 极小曲面与 $K$ 的几何意义

$H\equiv0$ 的曲面称为**极小曲面**，它们是面积泛函的临界点，肥皂膜就取这种形状。平面、悬链面、正螺面是经典例子。极小曲面上 $k_1=-k_2$，所以 $K\le0$。

Gauss 曲率还可以用 Gauss 映射的面积伸缩率来理解：$\mathbf n_u\times\mathbf n_v=K\,\mathbf x_u\times\mathbf x_v$，因此

$$|K(p)|=\lim_{\Omega\to p}\frac{\mathbf n(\Omega)\text{ 的面积}}{\Omega\text{ 的面积}},$$

$K<0$ 时 Gauss 映射反转定向。这与曲线的曲率是“切向量转角与弧长之比”完全类似。

# 例题

## 例 1：环面的 Gauss 曲率

对环面 $\mathbf x(u,v)=((R+r\cos v)\cos u,\ (R+r\cos v)\sin u,\ r\sin v)$（$R>r>0$），求第二基本形式和 Gauss 曲率，并对点分类。

### 解

记 $w=R+r\cos v>0$。

**一阶量。** $\mathbf x_u=w(-\sin u,\cos u,0)$，$\mathbf x_v=r(-\sin v\cos u,-\sin v\sin u,\cos v)$，所以 $E=w^2$，$F=0$，$G=r^2$。

**法向量。** $\mathbf x_u\times\mathbf x_v=wr\,(\cos u\cos v,\ \sin u\cos v,\ \sin v)$，于是

$$\mathbf n=(\cos u\cos v,\ \sin u\cos v,\ \sin v),$$

这是指向环面外部的法向量。

**二阶量。**

$$\mathbf x_{uu}=w(-\cos u,-\sin u,0),\quad\mathbf x_{uv}=-r\sin v\,(-\sin u,\cos u,0),\quad\mathbf x_{vv}=r(-\cos v\cos u,-\cos v\sin u,-\sin v).$$

与 $\mathbf n$ 作内积：

$$L=-w\cos v=-(R+r\cos v)\cos v,\qquad M=0,\qquad N=-r.$$

**曲率。**

$$K=\frac{LN-M^2}{EG-F^2}=\frac{r(R+r\cos v)\cos v}{r^2(R+r\cos v)^2}=\frac{\cos v}{r(R+r\cos v)}.$$

因为 $F=M=0$，主曲率是 $\dfrac LE=-\dfrac{\cos v}{R+r\cos v}$ 和 $\dfrac NG=-\dfrac1r$，$H=-\dfrac12\left(\dfrac{\cos v}{R+r\cos v}+\dfrac1r\right)$。

**分类。** $K$ 的符号与 $\cos v$ 相同：

- 外侧（$-\frac\pi2<v<\frac\pi2$）：$K>0$，椭圆点；
- 内侧（$\frac\pi2<v<\frac{3\pi}2$）：$K<0$，双曲点；
- 顶圆和底圆（$v=\pm\frac\pi2$）：$K=0$，但 $\frac NG=-\frac1r\ne0$，是抛物点。

例如 $R=2,r=1$ 时，最外圈 $K=\frac13$，最内圈 $K=-1$。环面外侧像球面，内侧像马鞍。

## 例 2：马鞍面 $z=xy$

求曲面 $z=xy$ 的 Gauss 曲率和平均曲率，并求原点处的主曲率、主方向和渐近方向。

### 解

用图像的公式。$f=xy$：$f_x=y$，$f_y=x$，$f_{xx}=f_{yy}=0$，$f_{xy}=1$。

$$K=\frac{0\cdot0-1^2}{(1+x^2+y^2)^2}=-\frac{1}{(1+x^2+y^2)^2},\qquad H=\frac{-2xy}{2(1+x^2+y^2)^{3/2}}=-\frac{xy}{(1+x^2+y^2)^{3/2}}.$$

$K$ 处处为负，每一点都是双曲点；离原点越远，$|K|$ 越小，曲面越“平”。

**在原点。** $K=-1$，$H=0$，主曲率满足 $k^2-2Hk+K=k^2-1=0$，即 $k_1=1$，$k_2=-1$。原点处切平面是 $xy$ 平面，$f_x=f_y=0$，主曲率与主方向就是 Hesse 矩阵 $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ 的特征值与特征向量：$k_1=1$ 对应方向 $(1,1)$，$k_2=-1$ 对应方向 $(1,-1)$。

**渐近方向。** 由 Euler 公式 $\kappa_n(\theta)=\cos^2\theta-\sin^2\theta=\cos2\theta$，$\theta=\pm\frac\pi4$ 时为零。从主方向 $(1,1)$ 转 $\pm45^\circ$ 得到 $x$ 轴和 $y$ 轴方向。这与图形吻合：$x$ 轴和 $y$ 轴本身就躺在曲面 $z=xy$ 上，沿直线走当然没有法向弯曲。

# 易错点

- 认为 $K=0$ 就是“不弯”。圆柱面、圆锥面的 $K=0$，它们在空间里显然是弯的；$K=0$ 只说明至少一个主曲率为零。平点才要求两个主曲率都为零。
- 忽略 $H$ 对法向量选取的依赖。换成反向的法向量，$H$ 和主曲率变号，$K$ 不变。说“球面的平均曲率是 $\frac1R$”时必须指明法向（内法向）。
- 套用 $K=\frac{LN-M^2}{EG-F^2}$ 时分母写成 $EG$，或把 $H$ 的分子写成 $EN+GL$ 而漏掉 $-2FM$。只有 $F=0$ 时才能这样简化。
- 把图像 $z=f(x,y)$ 的 Gauss 曲率当成 $f_{xx}f_{yy}-f_{xy}^2$。这只在 $\nabla f=0$ 的点成立，一般要除以 $(1+f_x^2+f_y^2)^2$。
- 把法曲率与曲线的曲率混为一谈。曲面上曲线的曲率 $\kappa$ 满足 $\kappa_n=\kappa\cos\phi$（$\phi$ 是曲线主法向量与曲面法向量的夹角），只有法截线才有 $\kappa=|\kappa_n|$。

# 题库

## [tf] 难度1
球面上的每一点都是脐点（两个主曲率相等）。

= 对

### 解析
半径 $R$ 的球面取外法向 $\mathbf n=\frac{\mathbf x}{R}$，则 $\dd\mathbf n=\frac1R\,\dd\mathbf x$，形状算子 $W=-\frac1R\,\mathrm{id}$ 是数量变换，两个主曲率都是 $-\frac1R$（取内法向则都是 $\frac1R$）。几何上，过球面一点的每个法截面都截出大圆，各方向的法曲率相同。

## [fill] 难度2
曲面 $z=x^2+3y^2$ 在原点处的 Gauss 曲率 $K=$ ____

= 12

### 解析
原点处 $f_x=f_y=0$，所以 $K=f_{xx}f_{yy}-f_{xy}^2=2\times6-0=12$。Hesse 矩阵 $\begin{pmatrix}2&0\\0&6\end{pmatrix}$ 的特征值 $2$ 和 $6$ 就是两个主曲率，$H=4$。$K>0$，原点是椭圆点，曲面在此处像一只碗。

## [choice] 难度3
曲面 $z=x^2-y^2$ 在原点处的 Gauss 曲率 $K$ 与平均曲率 $H$ 是

- (x) $K=-4$，$H=0$
- ( ) $K=4$，$H=0$
- ( ) $K=0$，$H=2$
- ( ) $K=-1$，$H=0$

### 解析
原点处 $f_x=f_y=0$，$f_{xx}=2$，$f_{yy}=-2$，$f_{xy}=0$。主曲率是 Hesse 矩阵的特征值 $2$ 和 $-2$，$K=2\times(-2)=-4$，$H=\frac{2+(-2)}{2}=0$。原点是双曲点（鞍点）。$K=4$ 是丢了负号；$K=-1$ 是把二阶导数当成了 $\pm1$。

## [fill] 难度3
曲面上某点处，第一、第二基本形式的系数为 $E=2$，$F=1$，$G=2$，$L=1$，$M=0$，$N=1$。该点的平均曲率 $H=$ ____

= 2/3

### 解析
$H=\dfrac{EN-2FM+GL}{2(EG-F^2)}=\dfrac{2\times1-0+2\times1}{2\times(4-1)}=\dfrac46=\dfrac23$。同一点 $K=\dfrac{LN-M^2}{EG-F^2}=\dfrac13$。若误用 $F=0$ 时的简化式 $\frac12\left(\frac LE+\frac NG\right)$ 会得到 $\frac12$，这是错的。也可以直接算矩阵：$\begin{pmatrix}2&1\\1&2\end{pmatrix}^{-1}\begin{pmatrix}1&0\\0&1\end{pmatrix}=\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$，迹的一半是 $\frac23$。

## [tf] 难度3
Gauss 曲率处处为零的曲面一定是平面（或平面的一部分）。

= 错

### 解析
圆柱面的主曲率是 $0$（沿母线）和 $\pm\frac1a$（沿圆周），$K=0$ 但 $H=\pm\frac1{2a}\ne0$，它不是平面。圆锥面（去掉顶点）、切线曲面也都有 $K\equiv0$。$K\equiv0$ 的曲面称为可展曲面；两个主曲率都恒为零（$W\equiv0$）才能推出是平面。

## [multi] 难度3
下列曲面中，平均曲率恒为零（极小曲面）的有

- (x) 平面
- (x) 悬链面 $(\cosh v\cos u,\ \cosh v\sin u,\ v)$
- (x) 正螺面 $(v\cos u,\ v\sin u,\ u)$
- ( ) 圆柱面
- ( ) 球面

### 解析
平面的形状算子为零。悬链面是唯一的非平面旋转极小曲面，它的两个主曲率是 $\pm\frac{1}{\cosh^2v}$。正螺面是唯一的非平面直纹极小曲面：对它 $E=1+v^2$，$F=0$，$G=1$，$L=N=0$，所以 $H=\frac{EN-2FM+GL}{2(EG-F^2)}=0$。圆柱面 $H=\pm\frac{1}{2a}$，球面 $H=\pm\frac1R$，都不为零。

## [choice] 难度4
曲面上某点的主曲率为 $k_1=3$，$k_2=-1$。与 $k_1$ 对应的主方向成 $\dfrac\pi3$ 角的切方向上，法曲率是

- (x) $0$
- ( ) $2$
- ( ) $1$
- ( ) $-1$

### 解析
由 Euler 公式，$\kappa_n=k_1\cos^2\theta+k_2\sin^2\theta=3\times\dfrac14+(-1)\times\dfrac34=0$。这个方向是渐近方向。把 $\cos^2$ 与 $\sin^2$ 弄反会得到 $3\times\frac34-\frac14=2$；$1$ 是平均曲率 $H$，是所有方向法曲率的平均值，不是这个方向的值。

## [open] 难度4
设旋转曲面 $\mathbf x(u,v)=(f(v)\cos u,\ f(v)\sin u,\ g(v))$ 的母线以弧长为参数，即 $f>0$ 且 $f'^2+g'^2=1$。证明它的 Gauss 曲率为 $K=-\dfrac{f''}{f}$，并用单位球面检验。

### 解析
**一阶量。** $\mathbf x_u=(-f\sin u,f\cos u,0)$，$\mathbf x_v=(f'\cos u,f'\sin u,g')$。于是 $E=f^2$，$F=0$，$G=f'^2+g'^2=1$。

**法向量。**

$$\mathbf x_u\times\mathbf x_v=(fg'\cos u,\ fg'\sin u,\ -ff'),\qquad|\mathbf x_u\times\mathbf x_v|=f\sqrt{g'^2+f'^2}=f,$$

所以 $\mathbf n=(g'\cos u,\ g'\sin u,\ -f')$。

**二阶量。** $\mathbf x_{uu}=(-f\cos u,-f\sin u,0)$，$\mathbf x_{uv}=(-f'\sin u,f'\cos u,0)$，$\mathbf x_{vv}=(f''\cos u,f''\sin u,g'')$。

$$L=-fg',\qquad M=0,\qquad N=f''g'-f'g''.$$

**化简。** 对 $f'^2+g'^2=1$ 求导得 $f'f''+g'g''=0$，即 $g'g''=-f'f''$。于是

$$g'N=f''g'^2-f'(g'g'')=f''g'^2+f'^2f''=f''(g'^2+f'^2)=f''.$$

**结论。**

$$K=\frac{LN-M^2}{EG-F^2}=\frac{-fg'\,N}{f^2}=-\frac{g'N}{f}=-\frac{f''}{f}.$$

**检验。** 单位球面的母线是 $f(v)=\cos v$，$g(v)=\sin v$（$-\frac\pi2<v<\frac\pi2$），满足 $f'^2+g'^2=1$。$f''=-\cos v$，$K=-\dfrac{-\cos v}{\cos v}=1$，正确。再如圆柱面 $f\equiv a$，$K=0$。

**注** 公式说明旋转曲面的 Gauss 曲率只取决于母线到轴的距离函数 $f$：$f$ 上凸（$f''<0$）处 $K>0$，下凸处 $K<0$。

## [open] 难度5
设 $S$ 是连通的正则曲面，它的每一点都是脐点。证明 $S$ 落在一个平面或一个球面上。

### 解析
**第一步：局部地，形状算子是常数倍的恒等。** 取一个连通的参数片 $\mathbf x(u,v)$ 和其上的单位法向量 $\mathbf n$。每点都是脐点，即 $W=\lambda\,\mathrm{id}$，其中 $\lambda=H$ 是光滑函数。写成分量：

$$\mathbf n_u=-\lambda\,\mathbf x_u,\qquad\mathbf n_v=-\lambda\,\mathbf x_v.$$

第一式对 $v$ 求导、第二式对 $u$ 求导：

$$\mathbf n_{uv}=-\lambda_v\mathbf x_u-\lambda\mathbf x_{uv},\qquad\mathbf n_{vu}=-\lambda_u\mathbf x_v-\lambda\mathbf x_{vu}.$$

两式相减，利用混合偏导相等，得 $\lambda_v\mathbf x_u-\lambda_u\mathbf x_v=0$。$\mathbf x_u,\mathbf x_v$ 线性无关，所以 $\lambda_u=\lambda_v=0$，$\lambda$ 在这个参数片上是常数。

**第二步：$\lambda=0$ 的参数片落在平面上。** 此时 $\mathbf n_u=\mathbf n_v=0$，$\mathbf n=\mathbf n_0$ 是常向量。$(\mathbf x\cdot\mathbf n_0)_u=\mathbf x_u\cdot\mathbf n_0=0$，同理对 $v$，所以 $\mathbf x\cdot\mathbf n_0$ 是常数，参数片落在以 $\mathbf n_0$ 为法向量的平面上。

**第三步：$\lambda\ne0$ 的参数片落在球面上。** 令 $\mathbf c=\mathbf x+\dfrac1\lambda\mathbf n$。则

$$\mathbf c_u=\mathbf x_u+\frac1\lambda\mathbf n_u=\mathbf x_u-\mathbf x_u=0,\qquad\mathbf c_v=0,$$

$\mathbf c$ 是常向量，且 $|\mathbf x-\mathbf c|=\dfrac{1}{|\lambda|}$。参数片落在以 $\mathbf c$ 为中心、半径 $\dfrac1{|\lambda|}$ 的球面上。

**第四步：从局部到整体。** Gauss 曲率 $K=\lambda^2$ 不依赖法向量的选取，由第一步它在每个参数片上是常数，即局部常值；$S$ 连通，所以 $K$ 在整个 $S$ 上是同一个常数。

- 若 $K=0$：每个参数片落在某个平面上。固定一个参数片所在的平面 $P$，$S$ 中“有一个邻域落在 $P$ 上”的点构成开集；它的补集也是开集（那些点有邻域落在别的平面上，而两个不同的平面不能共有一块曲面片）。由连通性，$S\subseteq P$。
- 若 $K>0$：每个参数片落在半径 $\frac{1}{\sqrt K}$ 的某个球面上。球心 $\mathbf c=\mathbf x+\frac1\lambda\mathbf n$ 与法向量的选取无关（$\mathbf n$ 变号时 $\lambda$ 同时变号），是 $S$ 上局部常值的函数，由连通性为常数。所以 $S$ 落在一个球面上。

**注** 这个定理说明“各方向弯曲程度处处相同”的曲面只有平面和球面。关键一步是由可积条件 $\mathbf n_{uv}=\mathbf n_{vu}$ 推出 $\lambda$ 为常数，这种“对结构方程再求导、比较混合偏导”的手法在曲面论中反复出现。
