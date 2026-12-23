---
id: u-dg-surfaces
summary: 正则曲面用参数化描述；切平面上的内积写成第一基本形式 E、F、G，用它计算曲面上的长度、角度和面积。
---

# 直觉

地球仪上画着经线和纬线，每个地点由两个数（纬度和经度）确定。这就是曲面的**参数化**：用平面上的一块区域给曲面“编号”。但编号会歪曲距离。经度同样相差 $1^\circ$，在赤道上是一百多公里，在北极圈附近只剩四十多公里；而纬度相差 $1^\circ$，在哪里都差不多一样长。

所以想在地图上量出真实的长度，每个地点都需要一份“比例尺说明”：沿第一个坐标方向走一小步实际有多长，沿第二个方向走一小步有多长，以及这两个方向实际上夹多大的角。这三项信息恰好是三个函数 $E,F,G$，合在一起叫做**第一基本形式**。

有了它，生活在曲面上、从不离开曲面的“二维生物”就可以做全部的测量：任何曲线的长度、任何两个方向的夹角、任何区域的面积。它不需要知道曲面在三维空间里是什么样子。把一张纸卷成圆筒，纸上所有的长度和角度都没变，纸上的生物察觉不到任何区别。这类“只依赖第一基本形式”的性质构成曲面的**内蕴几何**，是整个微分几何的主线。

# 讲解

## 正则曲面

**参数曲面片**是光滑映射 $\mathbf x:U\to\R^3$，$U\subseteq\R^2$ 是开集，$(u,v)\mapsto\mathbf x(u,v)$。记 $\mathbf x_u=\dfrac{\partial\mathbf x}{\partial u}$，$\mathbf x_v=\dfrac{\partial\mathbf x}{\partial v}$。若处处

$$\mathbf x_u\times\mathbf x_v\ne0$$

（即 $\mathbf x_u,\mathbf x_v$ 线性无关），称 $\mathbf x$ **正则**。固定 $v$ 让 $u$ 变化得到 **$u$-曲线**，$\mathbf x_u$ 是它的速度向量；$v$-曲线同理。正则性说的是这两族坐标曲线处处横截，不会退化。

$\R^3$ 的子集 $S$ 称为**正则曲面**，如果 $S$ 的每个点都有一个邻域能被某个正则参数曲面片一一地、双向连续地覆盖。一张曲面通常需要多个参数片才能盖满（球面至少两片）。

得到正则曲面的两种常用途径：

- **函数图像**：$z=f(x,y)$ 可参数化为 $\mathbf x(u,v)=(u,v,f(u,v))$，此时 $\mathbf x_u\times\mathbf x_v=(-f_u,-f_v,1)\ne0$，总是正则的。
- **水平集**：若 $F:\R^3\to\R$ 光滑，在 $S=\{F=c\}$ 上处处 $\nabla F\ne0$，则 $S$ 是正则曲面。理由是隐函数定理：在 $F_z\ne0$ 的点附近，$S$ 是某个函数 $z=f(x,y)$ 的图像。球面 $x^2+y^2+z^2=R^2$、椭球面、环面都属于这种情形；圆锥面 $z^2=x^2+y^2$ 在顶点处 $\nabla F=0$，顶点不是正则点。

**旋转曲面**：把 $xz$ 平面上的曲线 $(f(v),g(v))$（$f>0$）绕 $z$ 轴旋转，

$$\mathbf x(u,v)=(f(v)\cos u,\ f(v)\sin u,\ g(v)).$$

$v$-曲线是**经线**（母线），$u$-曲线是**纬线**（平行圆）。

## 切平面与法向量

曲面上过点 $p$ 的曲线可写成 $\alpha(t)=\mathbf x(u(t),v(t))$，由链式法则

$$\alpha'=u'\,\mathbf x_u+v'\,\mathbf x_v.$$

所以曲面在 $p$ 点的全体切向量构成二维线性空间 $T_pS=\operatorname{span}\{\mathbf x_u,\mathbf x_v\}$，称为**切平面**。单位法向量是

$$\mathbf n=\frac{\mathbf x_u\times\mathbf x_v}{|\mathbf x_u\times\mathbf x_v|}.$$

对水平集 $\{F=c\}$，梯度 $\nabla F$ 就是法向量。

## 第一基本形式

把 $\R^3$ 的内积限制在切平面上。对切向量 $w=a\,\mathbf x_u+b\,\mathbf x_v$，

$$|w|^2=E\,a^2+2F\,ab+G\,b^2,\qquad E=\mathbf x_u\cdot\mathbf x_u,\quad F=\mathbf x_u\cdot\mathbf x_v,\quad G=\mathbf x_v\cdot\mathbf x_v.$$

这个关于 $(a,b)$ 的二次型称为**第一基本形式**，习惯上写成

$$\mathrm{I}=\dd s^2=E\,\dd u^2+2F\,\dd u\,\dd v+G\,\dd v^2.$$

它的矩阵 $\begin{pmatrix}E&F\\F&G\end{pmatrix}$ 是正定的，并且由 Lagrange 恒等式

$$EG-F^2=|\mathbf x_u|^2|\mathbf x_v|^2-(\mathbf x_u\cdot\mathbf x_v)^2=|\mathbf x_u\times\mathbf x_v|^2>0.$$

## 长度、角度与面积

- **长度**：曲线 $\alpha(t)=\mathbf x(u(t),v(t))$，$a\le t\le b$ 的长度为
$$L=\int_a^b\sqrt{E\,u'^2+2F\,u'v'+G\,v'^2}\ \dd t.$$
- **角度**：切向量 $w_1=a_1\mathbf x_u+b_1\mathbf x_v$ 与 $w_2=a_2\mathbf x_u+b_2\mathbf x_v$ 的夹角满足
$$\cos\theta=\frac{E\,a_1a_2+F\,(a_1b_2+a_2b_1)+G\,b_1b_2}{|w_1|\,|w_2|}.$$
特别地，两族坐标曲线的夹角满足 $\cos\theta=\dfrac{F}{\sqrt{EG}}$；坐标曲线处处正交当且仅当 $F=0$。
- **面积**：参数区域 $D$ 对应的曲面片面积为
$$A=\iint_D\sqrt{EG-F^2}\ \dd u\,\dd v.$$

这三个量都不依赖参数化的选取：换参数时 $E,F,G$ 会变，但积分的结果不变。

## 常见曲面的第一基本形式

| 曲面 | 参数化 | $E$ | $F$ | $G$ |
| --- | --- | --- | --- | --- |
| 平面（直角坐标） | $(u,v,0)$ | $1$ | $0$ | $1$ |
| 平面（极坐标 $u=r$，$v=\theta$） | $(r\cos\theta,r\sin\theta,0)$ | $1$ | $0$ | $r^2$ |
| 圆柱面 | $(a\cos u,a\sin u,v)$ | $a^2$ | $0$ | $1$ |
| 球面（$u=\theta$，$v=\varphi$） | $(R\sin\theta\cos\varphi,R\sin\theta\sin\varphi,R\cos\theta)$ | $R^2$ | $0$ | $R^2\sin^2\theta$ |
| 旋转曲面 | $(f(v)\cos u,f(v)\sin u,g(v))$ | $f^2$ | $0$ | $f'^2+g'^2$ |
| 函数图像 | $(u,v,f(u,v))$ | $1+f_u^2$ | $f_uf_v$ | $1+f_v^2$ |

对函数图像，$EG-F^2=1+f_u^2+f_v^2$，面积公式就是多元微积分中的 $\iint\sqrt{1+f_x^2+f_y^2}\,\dd x\,\dd y$。

## 等距与内蕴几何

两张曲面之间的光滑映射若保持所有曲线的长度，称为**局部等距**。用参数表示：若 $\mathbf x(u,v)$ 与 $\mathbf y(u,v)$ 定义在同一参数区域上且 $E,F,G$ 对应相等，则 $\mathbf x(u,v)\mapsto\mathbf y(u,v)$ 是局部等距。

圆柱面若参数化为 $\left(a\cos\frac ua,a\sin\frac ua,v\right)$，则 $E=1,F=0,G=1$，与平面完全相同：圆柱面与平面局部等距，这就是“把纸卷成筒”。

只由第一基本形式决定的量称为**内蕴量**。长度、角度、面积是内蕴的；曲面在空间中“看起来”的弯曲方式则不是。更弱一些，若两个参数化的第一基本形式只差一个正的函数因子（例如 $E=G$，$F=0$ 的参数化与平面相比），对应映射保持角度，称为**保角**（共形）的。制图学中的球极投影和 Mercator 投影都是保角映射。

# 例题

## 例 1：球面的第一基本形式

对半径 $R$ 的球面 $\mathbf x(\theta,\varphi)=(R\sin\theta\cos\varphi,\ R\sin\theta\sin\varphi,\ R\cos\theta)$（$0<\theta<\pi$，$0<\varphi<2\pi$），求第一基本形式、球面面积，以及余纬 $\theta=\theta_0$ 的纬线圆的长度。

### 解

**求偏导。**

$$\mathbf x_\theta=(R\cos\theta\cos\varphi,\ R\cos\theta\sin\varphi,\ -R\sin\theta),\qquad\mathbf x_\varphi=(-R\sin\theta\sin\varphi,\ R\sin\theta\cos\varphi,\ 0).$$

**求系数。**

$$E=R^2(\cos^2\theta+\sin^2\theta)=R^2,\qquad F=0,\qquad G=R^2\sin^2\theta.$$

所以 $\dd s^2=R^2\,\dd\theta^2+R^2\sin^2\theta\,\dd\varphi^2$。$F=0$ 说明经线与纬线处处正交。

**面积。** $\sqrt{EG-F^2}=R^2\sin\theta$（$0<\theta<\pi$ 时 $\sin\theta>0$），

$$A=\int_0^{2\pi}\!\!\int_0^\pi R^2\sin\theta\,\dd\theta\,\dd\varphi=2\pi R^2\cdot2=4\pi R^2.$$

参数片漏掉了一条经线和两个极点，它们面积为零，不影响结果。

**纬线圆。** 在曲线 $\theta=\theta_0$、$\varphi=t$（$0\le t\le2\pi$）上，$\theta'=0$，$\varphi'=1$，

$$L=\int_0^{2\pi}\sqrt{G}\,\dd t=2\pi R\sin\theta_0.$$

这正是“经度 $1^\circ$ 在高纬度变短”的定量表达：$\sqrt G=R\sin\theta$ 是经度方向的比例尺，$\sqrt E=R$ 是纬度方向的比例尺。

## 例 2：环面的面积

环面 $\mathbf x(u,v)=((R+r\cos v)\cos u,\ (R+r\cos v)\sin u,\ r\sin v)$（$R>r>0$，$0\le u,v\le2\pi$）。求第一基本形式和总面积。

### 解

它是旋转曲面，母线是圆 $f(v)=R+r\cos v$，$g(v)=r\sin v$。套用旋转曲面的公式：

$$E=f^2=(R+r\cos v)^2,\qquad F=0,\qquad G=f'^2+g'^2=r^2\sin^2v+r^2\cos^2v=r^2.$$

面积元 $\sqrt{EG-F^2}=r(R+r\cos v)$（因 $R>r$，括号内为正）。

$$A=\int_0^{2\pi}\!\!\int_0^{2\pi}r(R+r\cos v)\,\dd v\,\dd u=2\pi\cdot r\cdot2\pi R=4\pi^2Rr,$$

其中 $\int_0^{2\pi}\cos v\,\dd v=0$。结果等于母线圆的周长 $2\pi r$ 乘以圆心走过的路程 $2\pi R$。外侧（$\cos v>0$）的面积元比内侧大，但两者的偏差恰好抵消。

## 例 3：悬链面与正螺面局部等距

验证悬链面 $\mathbf x(u,v)=(\cosh v\cos u,\ \cosh v\sin u,\ v)$ 与正螺面 $\mathbf y(u,v)=(\sinh v\cos u,\ \sinh v\sin u,\ u)$ 有相同的第一基本形式。

### 解

**悬链面。** $\mathbf x_u=(-\cosh v\sin u,\ \cosh v\cos u,\ 0)$，$\mathbf x_v=(\sinh v\cos u,\ \sinh v\sin u,\ 1)$。

$$E=\cosh^2v,\qquad F=0,\qquad G=\sinh^2v+1=\cosh^2v.$$

**正螺面。** $\mathbf y_u=(-\sinh v\sin u,\ \sinh v\cos u,\ 1)$，$\mathbf y_v=(\cosh v\cos u,\ \cosh v\sin u,\ 0)$。

$$E=\sinh^2v+1=\cosh^2v,\qquad F=-\sinh v\cosh v\sin u\cos u+\sinh v\cosh v\cos u\sin u=0,\qquad G=\cosh^2v.$$

两者的第一基本形式都是 $\cosh^2v\,(\dd u^2+\dd v^2)$。所以 $\mathbf x(u,v)\mapsto\mathbf y(u,v)$ 是局部等距：可以把悬链面（剪开一条经线后）不拉伸、不撕裂地弯成正螺面。两张曲面在空间里的样子截然不同（一个是旋转曲面，一个像旋转楼梯），曲面上的生物却无法区分它们。

# 易错点

- 把参数化的退化当成曲面的奇点。球坐标在两极 $\mathbf x_\varphi=0$，不满足正则条件，但球面在极点处完全光滑，换一个参数片即可。圆锥的顶点则是真正的奇点，任何参数化都救不了。
- 计算面积时漏掉根号或写成 $\sqrt{EG}$。面积元是 $\sqrt{EG-F^2}$，只有 $F=0$ 时才等于 $\sqrt{EG}$。
- 认为坐标曲线总是互相垂直。夹角由 $\cos\theta=\frac{F}{\sqrt{EG}}$ 决定，$F\ne0$ 时不垂直（例如 $z=xy$ 的图像）。
- 把 $E,F,G$ 当成曲面的不变量。它们依赖参数化；不变的是由它们算出的长度、角度、面积。圆柱面的两种参数化分别给出 $E=a^2$ 和 $E=1$。
- 认为第一基本形式相同的曲面形状相同。平面与圆柱面、悬链面与正螺面第一基本形式相同，在空间中的形状却不同；第一基本形式只记录内蕴几何。

# 题库

## [fill] 难度1
圆柱面 $\mathbf x(u,v)=(2\cos u,\ 2\sin u,\ v)$ 的第一基本形式系数 $E=$ ____

= 4

### 解析
$\mathbf x_u=(-2\sin u,2\cos u,0)$，$E=\mathbf x_u\cdot\mathbf x_u=4\sin^2u+4\cos^2u=4$。另外 $\mathbf x_v=(0,0,1)$，$F=0$，$G=1$。$\sqrt E=2$ 表示参数 $u$ 增加 $1$ 时，沿圆周实际走过的弧长是 $2$。

## [choice] 难度2
正螺面 $\mathbf x(u,v)=(v\cos u,\ v\sin u,\ u)$ 的第一基本形式是

- (x) $(1+v^2)\,\dd u^2+\dd v^2$
- ( ) $v^2\,\dd u^2+\dd v^2$
- ( ) $\dd u^2+(1+v^2)\,\dd v^2$
- ( ) $(1+v^2)(\dd u^2+\dd v^2)$

### 解析
$\mathbf x_u=(-v\sin u,v\cos u,1)$，$\mathbf x_v=(\cos u,\sin u,0)$。$E=v^2+1$，$F=-v\sin u\cos u+v\cos u\sin u=0$，$G=1$。漏掉 $\mathbf x_u$ 的 $z$ 分量会得到 $v^2\,\dd u^2+\dd v^2$，那是平面极坐标的第一基本形式；$\dd u^2+(1+v^2)\,\dd v^2$ 把 $E$ 与 $G$ 写反了。

## [fill] 难度2
旋转抛物面 $\mathbf x(u,v)=(u,\ v,\ u^2+v^2)$ 在 $(u,v)=(1,1)$ 处，面积元的系数 $\sqrt{EG-F^2}=$ ____

= 3

### 解析
对函数图像 $z=f(u,v)$，$EG-F^2=1+f_u^2+f_v^2$。这里 $f_u=2u$，$f_v=2v$，在 $(1,1)$ 处 $EG-F^2=1+4+4=9$，开方得 $3$。逐项验证：$E=1+4u^2=5$，$G=1+4v^2=5$，$F=4uv=4$，$EG-F^2=25-16=9$。

## [tf] 难度2
参数化 $\mathbf x(u,v)=(u\cos v,\ u\sin v,\ u)$ 在 $u=0$ 处满足正则性条件 $\mathbf x_u\times\mathbf x_v\ne0$。

= 错

### 解析
$\mathbf x_v=(-u\sin v,u\cos v,0)$，在 $u=0$ 时 $\mathbf x_v=0$，向量积为零。这是圆锥面 $z^2=x^2+y^2$ 的参数化，$u=0$ 对应顶点。顶点是圆锥面真正的奇点（那里没有切平面），不是换参数能消除的。

## [choice] 难度3
曲面 $\mathbf x(u,v)=(u,\ v,\ uv)$ 在 $(u,v)=(1,1)$ 处，$u$-曲线与 $v$-曲线的夹角是

- ( ) $\dfrac\pi2$
- (x) $\dfrac\pi3$
- ( ) $\dfrac\pi4$
- ( ) $\dfrac\pi6$

### 解析
$\mathbf x_u=(1,0,v)$，$\mathbf x_v=(0,1,u)$，$E=1+v^2$，$F=uv$，$G=1+u^2$。在 $(1,1)$ 处 $E=G=2$，$F=1$，$\cos\theta=\dfrac{F}{\sqrt{EG}}=\dfrac12$，$\theta=\dfrac\pi3$。在参数平面上两族坐标线垂直，但搬到曲面上以后夹角由 $F$ 决定；只有 $F=0$ 时才是 $\dfrac\pi2$。

## [fill] 难度3
在正螺面 $\mathbf x(u,v)=(v\cos u,\ v\sin u,\ u)$ 上，曲线 $v=\sqrt3$，$0\le u\le2$ 的长度是 ____

= 4

### 解析
正螺面的第一基本形式是 $(1+v^2)\,\dd u^2+\dd v^2$。沿曲线 $v=\sqrt3$ 有 $v'=0$，取 $u=t$，$u'=1$，被积函数为 $\sqrt{E}=\sqrt{1+3}=2$，长度 $=\int_0^22\,\dd t=4$。这条曲线是半径 $\sqrt3$、螺距参数 $1$ 的圆柱螺旋线，速率 $\sqrt{3+1}=2$，结果一致。

## [multi] 难度3
下列各项中，完全由曲面的第一基本形式决定（即属于内蕴量）的有

- (x) 曲面上曲线的长度
- (x) 曲面上两个切向量的夹角
- (x) 曲面上区域的面积
- ( ) 曲面在空间中的弯曲方式（例如它是平面还是圆柱面）

### 解析
长度、角度、面积的公式里只出现 $E,F,G$。平面与圆柱面（适当参数化后）有完全相同的第一基本形式 $\dd u^2+\dd v^2$，却在空间中形状不同，所以“是平面还是圆柱面”不能由第一基本形式判断，它需要下一讲的第二基本形式。

## [choice] 难度4
旋转抛物面 $z=x^2+y^2$ 位于平面 $z=2$ 下方的部分的面积是

- ( ) $2\pi$
- (x) $\dfrac{13\pi}{3}$
- ( ) $\dfrac{26\pi}{3}$
- ( ) $6\pi$

### 解析
面积元 $\sqrt{1+4x^2+4y^2}$，积分区域是圆盘 $x^2+y^2\le2$。用极坐标：

$$A=\int_0^{2\pi}\!\!\int_0^{\sqrt2}\sqrt{1+4r^2}\ r\,\dd r\,\dd\theta=2\pi\cdot\left[\frac{(1+4r^2)^{3/2}}{12}\right]_0^{\sqrt2}=2\pi\cdot\frac{27-1}{12}=\frac{13\pi}{3}.$$

$2\pi$ 是投影圆盘的面积（漏了面积元）；$\dfrac{26\pi}{3}$ 是把原函数的系数 $\frac1{12}$ 错写成 $\frac16$；$6\pi$ 是用面积元的最大值 $3$ 乘以圆盘面积。

## [open] 难度4
设 $\mathbf x(u,v)=\left(\dfrac{2u}{1+u^2+v^2},\ \dfrac{2v}{1+u^2+v^2},\ \dfrac{u^2+v^2-1}{1+u^2+v^2}\right)$，$(u,v)\in\R^2$（球极投影的逆映射）。证明：

1. $\mathbf x(u,v)$ 落在单位球面上；
2. 第一基本形式为 $E=G=\dfrac{4}{(1+u^2+v^2)^2}$，$F=0$；
3. 映射 $(u,v)\mapsto\mathbf x(u,v)$ 保持角度：平面上两个向量的夹角等于它们在球面上对应切向量的夹角。

### 解析
记 $D=1+u^2+v^2$，$\rho^2=u^2+v^2$。

**(1)** $|\mathbf x|^2=\dfrac{4u^2+4v^2+(\rho^2-1)^2}{D^2}=\dfrac{\rho^4+2\rho^2+1}{D^2}=\dfrac{(\rho^2+1)^2}{D^2}=1$。

**(2)** 把第三个分量写成 $1-\dfrac2D$，利用 $D_u=2u$：

$$\mathbf x_u=\frac{1}{D^2}\bigl(2D-4u^2,\ -4uv,\ 4u\bigr).$$

于是

$$E=\frac{(2D-4u^2)^2+16u^2v^2+16u^2}{D^4}=\frac{4D^2-16Du^2+16u^2(u^2+v^2+1)}{D^4}=\frac{4D^2}{D^4}=\frac{4}{D^2}.$$

由 $u,v$ 的对称性，$\mathbf x_v=\dfrac{1}{D^2}\bigl(-4uv,\ 2D-4v^2,\ 4v\bigr)$，$G=\dfrac{4}{D^2}$。再算

$$F=\frac{-4uv(2D-4u^2)-4uv(2D-4v^2)+16uv}{D^4}=\frac{-16uvD+16uv(u^2+v^2+1)}{D^4}=0.$$

**(3)** 记 $\lambda=\dfrac{4}{D^2}>0$。平面向量 $(a_1,b_1)$、$(a_2,b_2)$ 对应切向量 $w_i=a_i\mathbf x_u+b_i\mathbf x_v$。由 $E=G=\lambda$、$F=0$，

$$w_1\cdot w_2=\lambda(a_1a_2+b_1b_2),\qquad|w_i|=\sqrt\lambda\,\sqrt{a_i^2+b_i^2}.$$

所以

$$\cos\angle(w_1,w_2)=\frac{\lambda(a_1a_2+b_1b_2)}{\lambda\sqrt{a_1^2+b_1^2}\sqrt{a_2^2+b_2^2}}=\cos\angle\bigl((a_1,b_1),(a_2,b_2)\bigr).$$

因子 $\lambda$ 在分子分母中约去，角度不变。

**注** 长度被放缩了 $\sqrt\lambda=\dfrac{2}{1+u^2+v^2}$ 倍，且放缩倍数与方向无关，这正是保角映射的特征。它不是等距：平面上远离原点的大片区域被压缩到北极附近的小区域里。事实上球面的任何一小片都不可能等距地摊平，原因要等到 Gauss 绝妙定理才能说清。
