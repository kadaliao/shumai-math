---
id: h-solid-vecapp
summary: 用方向向量表示直线、法向量表示平面，把平行、垂直、空间角和距离都化成数量积来计算。
---

# 直觉

用综合法求空间角，最费神的是“作”和“证”：垂足落在哪里，平面角的顶点取在哪里，往往要琢磨半天。有的图形里垂足根本不在显眼的位置，辅助线一旦添错，后面全白做。

换一个思路。把一根笔直的杆子**垂直于地面**插好，只要知道杆子指向哪里，就知道地面朝哪个方向倾斜：地面是水平的，还是斜坡，全写在杆子的方向里。也就是说，**一个平面的朝向可以用一个与它垂直的向量来代表**，一条直线的朝向可以用一个沿着它的向量来代表。原来“直线与平面”“平面与平面”的关系，就都变成了“向量与向量”的关系。

而两个向量的关系，上一节已经会算了：平行看坐标是否成比例，垂直看数量积是否为零，夹角套公式。于是立体几何题可以走一条固定的路：建坐标系，写坐标，求向量，做运算，再把结果翻译回几何语言。这条路不需要灵感，但有两个地方必须想清楚：算出来的是**向量**的夹角，它和题目要的线面角、二面角不完全是一回事，差别正好就是最容易丢分的地方。

# 讲解

## 方向向量与法向量

**方向向量**　与直线 $l$ 平行或在 $l$ 上的非零向量，叫做 $l$ 的方向向量。直线上任取两点 $A$、$B$，$\overrightarrow{AB}$ 就是一个方向向量。

**法向量**　如果非零向量 $\boldsymbol n$ 所在的直线垂直于平面 $\alpha$，就称 $\boldsymbol n$ 是平面 $\alpha$ 的法向量。

两者都不唯一：方向向量（法向量）乘任意非零实数，仍然是同一条直线的方向向量（同一个平面的法向量）。所以求出来以后，可以约成最简单的整数坐标再用。

设 $A$ 是平面 $\alpha$ 内的一个定点，$\boldsymbol n$ 是 $\alpha$ 的法向量，那么点 $P$ 在 $\alpha$ 内的充要条件是 $\overrightarrow{AP}\cdot\boldsymbol n=0$。一个点加一个法向量，就完全确定了一个平面。

## 怎样求法向量

由线面垂直的判定定理，$\boldsymbol n$ 只要与平面内两个**不共线**的向量都垂直就够了。步骤是：

1. 在平面内找两个不共线的向量 $\boldsymbol a$、$\boldsymbol b$，写出坐标；
2. 设 $\boldsymbol n=(x,y,z)$，列方程组 $\boldsymbol n\cdot\boldsymbol a=0$，$\boldsymbol n\cdot\boldsymbol b=0$；
3. 两个方程、三个未知数，解不唯一。给其中一个未知数取一个方便的**非零**值，求出另外两个。

例如平面内有 $\boldsymbol a=(1,1,0)$，$\boldsymbol b=(0,2,1)$，方程组为 $x+y=0$，$2y+z=0$，即 $x=-y$，$z=-2y$。令 $y=-1$，得 $\boldsymbol n=(1,-1,2)$。

赋值前先看一眼方程组：如果方程组已经逼出某个未知数等于 $0$（比如 $\boldsymbol a=(1,0,0)$ 时必有 $x=0$），就不能给它赋非零值，要换一个未知数来赋值。求完以后把 $\boldsymbol n$ 代回两个数量积检验，几秒钟就能避免整道题算错。

坐标平面的法向量不用求：$xOy$ 平面的法向量可取 $(0,0,1)$，另外两个同理。如果平面与三条坐标轴分别交于 $(a,0,0)$、$(0,b,0)$、$(0,0,c)$（$abc\ne0$），可以直接取 $\boldsymbol n=\left(\dfrac1a,\dfrac1b,\dfrac1c\right)$，因为它与 $(-a,b,0)$、$(-a,0,c)$ 的数量积都是 $-1+1=0$。

## 证明平行与垂直

设直线 $l_1$、$l_2$ 的方向向量是 $\boldsymbol u_1$、$\boldsymbol u_2$，平面 $\alpha$、$\beta$ 的法向量是 $\boldsymbol n_1$、$\boldsymbol n_2$，其中 $l_1$ 与 $l_2$ 不重合，$\alpha$ 与 $\beta$ 不重合。

| 位置关系 | 向量条件 |
| --- | --- |
| $l_1\parallel l_2$ | $\boldsymbol u_1\parallel\boldsymbol u_2$ |
| $l_1\perp l_2$ | $\boldsymbol u_1\cdot\boldsymbol u_2=0$ |
| $l_1\parallel\alpha$ | $\boldsymbol u_1\cdot\boldsymbol n_1=0$，**且 $l_1$ 不在 $\alpha$ 内** |
| $l_1\perp\alpha$ | $\boldsymbol u_1\parallel\boldsymbol n_1$ |
| $\alpha\parallel\beta$ | $\boldsymbol n_1\parallel\boldsymbol n_2$ |
| $\alpha\perp\beta$ | $\boldsymbol n_1\cdot\boldsymbol n_2=0$ |

容易记混的是涉及一条直线和一个平面的两行：法向量本身垂直于平面，所以线面**平行**对应向量**垂直**，线面**垂直**对应向量**平行**，正好“反过来”。

表中第三行的附加条件不能省。$\boldsymbol u_1\cdot\boldsymbol n_1=0$ 只说明 $l_1$ 的方向与平面平行，直线整个躺在平面内时它也成立。书写时要补一句“$l_1\not\subset\alpha$”。

## 两条直线所成的角

设两条直线所成的角是 $\theta$，方向向量是 $\boldsymbol u$、$\boldsymbol v$。$\langle\boldsymbol u,\boldsymbol v\rangle$ 可能是钝角，而 $0^\circ\le\theta\le90^\circ$（异面时 $\theta>0^\circ$），所以 $\theta$ 等于 $\langle\boldsymbol u,\boldsymbol v\rangle$ 或它的补角，

$$\cos\theta=|\cos\langle\boldsymbol u,\boldsymbol v\rangle|=\frac{|\boldsymbol u\cdot\boldsymbol v|}{|\boldsymbol u||\boldsymbol v|}.$$

## 直线与平面所成的角

设直线 $l$ 与平面 $\alpha$ 所成的角是 $\theta$，方向向量是 $\boldsymbol u$，平面的法向量是 $\boldsymbol n$，则

$$\sin\theta=|\cos\langle\boldsymbol u,\boldsymbol n\rangle|=\frac{|\boldsymbol u\cdot\boldsymbol n|}{|\boldsymbol u||\boldsymbol n|}.$$

左边是**正弦**，右边有**绝对值**，两处都有来历。

```geo
点: A(0,0) o(2.6,0) P(2.6,2.6) e(-1.5,0) f(5,0) k(0,2.6)
线段: e-f A-P
虚线: P-o
箭头: A-P A-k
直角: P-o-A
文字: (0.85,0.35) θ
文字: (0.45,1.3) φ
文字: (-0.4,2.4) n
文字: (1.35,1.95) u
文字: (4.7,0.35) α
```

图是从侧面看过去的样子，平面 $\alpha$ 缩成一条横线，$\theta$ 是直线与它的射影所成的角，$\varphi=\langle\boldsymbol u,\boldsymbol n\rangle$ 是直线与**垂线**所成的角。两者互余：$\theta=90^\circ-\varphi$，所以 $\sin\theta=\cos\varphi$。如果 $\boldsymbol n$ 取了相反的方向，$\varphi$ 就变成钝角，$\theta=\varphi-90^\circ$，$\sin\theta=-\cos\varphi$。线面角在 $0^\circ$ 到 $90^\circ$ 之间，正弦值不为负，两种情形合起来正好是 $\sin\theta=|\cos\varphi|$。

换个角度也能看出这个公式：$\dfrac{|\boldsymbol u\cdot\boldsymbol n|}{|\boldsymbol n|}$ 是 $\boldsymbol u$ 在垂线方向上的投影的长度，相当于“对边”；$|\boldsymbol u|$ 是“斜边”；对边比斜边，当然是正弦。

## 二面角与两个平面的夹角

设二面角 $\alpha\text{-}l\text{-}\beta$ 的大小是 $\theta$，两个面的法向量是 $\boldsymbol n_1$、$\boldsymbol n_2$。法向量可以朝平面的任何一侧，所以 $\theta$ 与 $\langle\boldsymbol n_1,\boldsymbol n_2\rangle$ **相等或互补**：

$$\cos\theta=\pm\frac{\boldsymbol n_1\cdot\boldsymbol n_2}{|\boldsymbol n_1||\boldsymbol n_2|}.$$

取哪个符号，公式自己不会告诉你，必须另作判断。常用的判断方法有三种。

**看图。** 从图形直观判断二面角是锐角还是钝角：锐角时余弦取正，钝角时取负。大多数题目用这个办法就够了，书写时注明“由图可知，二面角是锐角（钝角）”。

**看法向量的指向。** 用垂直于棱的平面去截，二面角的两个面截成两条射线 $OA$、$OB$，$\angle AOB=\theta$。

```geo
点: O(0,0) A(4.4,0) B(2.2,3.81) m(3.2,0) p(3.2,1.5) k(1.6,2.77) q(0.3,3.52)
线段: O-A O-B
箭头: m-p k-q
文字: (0.75,0.4) θ
文字: (3.75,1.2) n1
文字: (0.1,3) n2
```

把 $\overrightarrow{OA}$ 朝着 $OB$ 的方向转 $90^\circ$，得到第一个面的一个法向量，它指向二面角的**内部**；把 $\overrightarrow{OB}$ 也按同样的方向转 $90^\circ$，得到第二个面的一个法向量，它指向二面角的**外部**。两个向量按同一个方向转过相同的角度，夹角不变，所以这时 $\langle\boldsymbol n_1,\boldsymbol n_2\rangle=\theta$。只把其中一个法向量反向，夹角就变成补角。结论是：

- 两个法向量**一个指向内部、一个指向外部**，$\theta=\langle\boldsymbol n_1,\boldsymbol n_2\rangle$；
- 两个法向量**都指向内部或都指向外部**，$\theta=180^\circ-\langle\boldsymbol n_1,\boldsymbol n_2\rangle$。

判断指向很容易：在二面角内部取一点 $Q$（几何体的某个顶点往往就合适），在这个面内取一点 $A$，$\overrightarrow{AQ}\cdot\boldsymbol n>0$ 说明 $\boldsymbol n$ 指向内部，小于 $0$ 说明指向外部。

**绕开法向量。** 在两个半平面内分别取垂直于棱、从棱出发指向面内的向量 $\overrightarrow{OA}$、$\overrightarrow{O'B}$，它们的夹角就是二面角本身，不存在互补的问题。底边上的高、等腰三角形的中线现成时很方便。

还要分清两个说法。两个平面相交形成四个二面角，其中**不大于 $90^\circ$** 的那个，叫做这两个**平面的夹角**。题目问“平面 $\alpha$ 与平面 $\beta$ 的夹角”，直接取绝对值 $\cos\theta=\dfrac{|\boldsymbol n_1\cdot\boldsymbol n_2|}{|\boldsymbol n_1||\boldsymbol n_2|}$，不用判断；问“二面角 $A\text{-}l\text{-}B$”，就必须判断锐钝。

## 距离

**点到平面的距离**　设 $A$ 是平面 $\alpha$ 内任意一点，$\boldsymbol n$ 是法向量，则点 $P$ 到 $\alpha$ 的距离是 $\overrightarrow{AP}$ 在法向量方向上的投影的长度：

$$d=\bigl||\overrightarrow{AP}|\cos\langle\overrightarrow{AP},\boldsymbol n\rangle\bigr|=\frac{|\overrightarrow{AP}\cdot\boldsymbol n|}{|\boldsymbol n|}.$$

垂足在哪里不必知道。$A$ 可以在平面内任选：换成平面内另一点 $B$，$\overrightarrow{BP}\cdot\boldsymbol n=\overrightarrow{BA}\cdot\boldsymbol n+\overrightarrow{AP}\cdot\boldsymbol n$，而 $\overrightarrow{BA}\cdot\boldsymbol n=0$，结果不变。选坐标最简单的那个点就好。分母只有 $|\boldsymbol n|$，没有 $|\overrightarrow{AP}|$，这和夹角公式不同。

直线与它平行的平面之间的距离、两个平行平面之间的距离，都取其中一个点，化为点到平面的距离。

**点到直线的距离**　设 $A$ 是直线 $l$ 上一点，$\boldsymbol u$ 是方向向量。$\overrightarrow{AP}$ 在 $l$ 上的投影的长度是 $\dfrac{|\overrightarrow{AP}\cdot\boldsymbol u|}{|\boldsymbol u|}$，由勾股定理，

$$d=\sqrt{|\overrightarrow{AP}|^2-\left(\frac{\overrightarrow{AP}\cdot\boldsymbol u}{|\boldsymbol u|}\right)^2}.$$

## 解题的完整步骤

1. **建系**：找出（必要时先证明）三条两两垂直且交于一点的直线，说明以谁为原点、以谁为轴；
2. **写坐标**：写出用到的点的坐标，再写向量的坐标；
3. **求法向量**：设、列、赋值、检验；
4. **计算**：代入角或距离的公式；
5. **翻译**：把向量的结果变回几何结论，处理好绝对值、正弦与余弦、锐角与钝角。

# 例题

## 例 1：用向量证明平行与垂直

直三棱柱 $ABC\text{-}A_1B_1C_1$ 中，$AB\perp AC$，$AB=AC=AA_1=2$，$D$ 是 $BC$ 的中点，$E$ 是 $CC_1$ 的中点。求证：

（1）$A_1B\parallel$ 平面 $ADC_1$；（2）$B_1D\perp$ 平面 $ADE$。

```geo
点: A(0,0) B(-1.4,-1.4) C(4,0) A1(0,4) B1(-1.4,2.6) C1(4,4) D(1.3,-0.7) E(4,2)
线段: B-C-C1-A1-B1-B B1-C1 B1-D D-E
虚线: B-A-C A-A1 A-D A-E
```

（图中画出的是第（2）问用到的线段。）

### 解

直三棱柱的侧棱垂直于底面，所以 $AA_1\perp AB$，$AA_1\perp AC$；又 $AB\perp AC$，三条直线两两垂直。以 $A$ 为原点，$AB$、$AC$、$AA_1$ 所在直线分别为 $x$ 轴、$y$ 轴、$z$ 轴建立空间直角坐标系，则

$$A(0,0,0),\ B(2,0,0),\ C(0,2,0),\ A_1(0,0,2),\ B_1(2,0,2),\ C_1(0,2,2),\ D(1,1,0),\ E(0,2,1).$$

（1）$\overrightarrow{AD}=(1,1,0)$，$\overrightarrow{AC_1}=(0,2,2)$。设平面 $ADC_1$ 的法向量为 $\boldsymbol n=(x,y,z)$，则

$$\begin{cases}\boldsymbol n\cdot\overrightarrow{AD}=x+y=0,\\\boldsymbol n\cdot\overrightarrow{AC_1}=2y+2z=0.\end{cases}$$

令 $y=-1$，得 $x=1$，$z=1$，$\boldsymbol n=(1,-1,1)$。

$\overrightarrow{A_1B}=(2,0,-2)$，$\overrightarrow{A_1B}\cdot\boldsymbol n=2+0-2=0$，所以 $\overrightarrow{A_1B}\perp\boldsymbol n$。

还要说明 $A_1B$ 不在平面 $ADC_1$ 内：$\overrightarrow{AB}\cdot\boldsymbol n=2\ne0$，点 $B$ 不在这个平面内。因此 $A_1B\parallel$ 平面 $ADC_1$。

（2）$\overrightarrow{B_1D}=(-1,1,-2)$，$\overrightarrow{AD}=(1,1,0)$，$\overrightarrow{AE}=(0,2,1)$。

$$\overrightarrow{B_1D}\cdot\overrightarrow{AD}=-1+1+0=0,\qquad\overrightarrow{B_1D}\cdot\overrightarrow{AE}=0+2-2=0.$$

所以 $B_1D\perp AD$，$B_1D\perp AE$。$AD$ 与 $AE$ 是平面 $ADE$ 内的两条相交直线，因此 $B_1D\perp$ 平面 $ADE$。

这里没有另外求平面 $ADE$ 的法向量，因为与平面内两个不共线向量都垂直的 $\overrightarrow{B_1D}$ 本身就是一个法向量。

## 例 2：一题求遍三种角和点面距

四棱锥 $P\text{-}ABCD$ 中，$PA\perp$ 底面 $ABCD$，$AD\parallel BC$，$AB\perp AD$，$PA=AB=AD=2$，$BC=1$。求：

（1）异面直线 $PB$ 与 $CD$ 所成角的余弦值；

（2）直线 $PB$ 与平面 $PCD$ 所成角的正弦值；

（3）点 $A$ 到平面 $PCD$ 的距离；

（4）二面角 $B\text{-}PC\text{-}D$ 的大小。

```geo
点: A(0,0) B(-1.4,-1.4) C(0.6,-1.4) D(4,0) P(0,4)
线段: P-B-C-D-P P-C
虚线: P-A A-B A-D
```

### 解

$PA\perp$ 底面，所以 $PA\perp AB$，$PA\perp AD$；又 $AB\perp AD$。以 $A$ 为原点，$AB$、$AD$、$AP$ 所在直线分别为 $x$ 轴、$y$ 轴、$z$ 轴建立空间直角坐标系，则

$$A(0,0,0),\quad B(2,0,0),\quad C(2,1,0),\quad D(0,2,0),\quad P(0,0,2).$$

（1）$\overrightarrow{PB}=(2,0,-2)$，$\overrightarrow{CD}=(-2,1,0)$，$\overrightarrow{PB}\cdot\overrightarrow{CD}=-4$，$|\overrightarrow{PB}|=2\sqrt2$，$|\overrightarrow{CD}|=\sqrt5$。设所成的角为 $\theta_1$，

$$\cos\theta_1=\frac{|-4|}{2\sqrt2\times\sqrt5}=\frac{2}{\sqrt{10}}=\frac{\sqrt{10}}{5}.$$

（2）先求平面 $PCD$ 的法向量。$\overrightarrow{PC}=(2,1,-2)$，$\overrightarrow{CD}=(-2,1,0)$，设 $\boldsymbol n=(x,y,z)$，

$$\begin{cases}2x+y-2z=0,\\-2x+y=0.\end{cases}$$

令 $x=1$，得 $y=2$，$z=2$，$\boldsymbol n=(1,2,2)$，$|\boldsymbol n|=3$。检验：$2+2-4=0$，$-2+2=0$。

$\overrightarrow{PB}\cdot\boldsymbol n=2+0-4=-2$。设线面角为 $\theta_2$，

$$\sin\theta_2=\frac{|\overrightarrow{PB}\cdot\boldsymbol n|}{|\overrightarrow{PB}||\boldsymbol n|}=\frac{2}{2\sqrt2\times3}=\frac{\sqrt2}{6}.$$

（3）$P$ 在平面 $PCD$ 内，$\overrightarrow{PA}=(0,0,-2)$，所以

$$d=\frac{|\overrightarrow{PA}\cdot\boldsymbol n|}{|\boldsymbol n|}=\frac{|-4|}{3}=\frac43.$$

（4）设平面 $PBC$ 的法向量为 $\boldsymbol m=(a,b,c)$。$\overrightarrow{BC}=(0,1,0)$，$\overrightarrow{PB}=(2,0,-2)$，由 $b=0$，$2a-2c=0$，取 $\boldsymbol m=(1,0,1)$。

$$\cos\langle\boldsymbol m,\boldsymbol n\rangle=\frac{1+0+2}{\sqrt2\times3}=\frac{\sqrt2}{2},\qquad\langle\boldsymbol m,\boldsymbol n\rangle=45^\circ.$$

二面角是 $45^\circ$ 还是 $135^\circ$？看指向。底面顶点 $A$ 在二面角 $B\text{-}PC\text{-}D$ 的内部，$P$ 在棱上，

$$\overrightarrow{PA}\cdot\boldsymbol m=-2<0,\qquad\overrightarrow{PA}\cdot\boldsymbol n=-4<0,$$

两个法向量都指向外部，所以二面角与 $\langle\boldsymbol m,\boldsymbol n\rangle$ 互补，二面角 $B\text{-}PC\text{-}D$ 的大小是 $135^\circ$。

**检验。** 在棱 $PC$ 上取两个垂足直接求平面角。$B$ 在 $PC$ 上的垂足 $H$ 满足 $\overrightarrow{PH}=\dfrac{\overrightarrow{PB}\cdot\overrightarrow{PC}}{|\overrightarrow{PC}|^2}\overrightarrow{PC}=\dfrac89\overrightarrow{PC}$，得 $\overrightarrow{HB}=\overrightarrow{PB}-\dfrac89\overrightarrow{PC}=\dfrac29(1,-4,-1)$。同样，$D$ 的垂足 $K$ 满足 $\overrightarrow{PK}=\dfrac69\overrightarrow{PC}$，$\overrightarrow{KD}=(0,2,-2)-\dfrac23(2,1,-2)=\dfrac23(-2,2,-1)$。于是

$$\cos\langle\overrightarrow{HB},\overrightarrow{KD}\rangle=\frac{-2-8+1}{\sqrt{18}\times3}=-\frac{\sqrt2}{2},$$

二面角确实是 $135^\circ$。

## 例 3：先证垂直再建系，由角的大小定点的位置

四棱锥 $P\text{-}ABCD$ 的底面是边长为 $2$ 的正方形，$\triangle PAD$ 是正三角形，平面 $PAD\perp$ 平面 $ABCD$，$E$ 是 $AB$ 的中点。

（1）求证：$DE\perp PC$；

（2）点 $M$ 在棱 $PC$ 上，平面 $MAD$ 与平面 $ABCD$ 的夹角为 $60^\circ$，求 $\dfrac{PM}{PC}$ 的值。

```geo
点: O(0,0) A(-0.7,-0.7) D(0.7,0.7) B(3.3,-0.7) C(4.7,0.7) P(0,3.46) M(1.57,2.54) E(1.3,-0.7)
线段: P-A-B-C-P P-B
虚线: A-D-C P-D P-O D-E M-A M-D
```

### 解

题目没有现成的“墙角”，要先造出来。取 $AD$ 的中点 $O$，连接 $PO$。$\triangle PAD$ 是正三角形，所以 $PO\perp AD$。又平面 $PAD\perp$ 平面 $ABCD$，交线是 $AD$，$PO\subset$ 平面 $PAD$，由面面垂直的性质定理，$PO\perp$ 平面 $ABCD$。

取 $BC$ 的中点 $F$，则 $OF\perp AD$。以 $O$ 为原点，$OA$、$OF$、$OP$ 所在直线分别为 $x$ 轴、$y$ 轴、$z$ 轴建立空间直角坐标系，则

$$A(1,0,0),\ D(-1,0,0),\ B(1,2,0),\ C(-1,2,0),\ P(0,0,\sqrt3),\ E(1,1,0).$$

（1）$\overrightarrow{DE}=(2,1,0)$，$\overrightarrow{PC}=(-1,2,-\sqrt3)$，$\overrightarrow{DE}\cdot\overrightarrow{PC}=-2+2+0=0$，所以 $DE\perp PC$。

（2）点在线段上，就用一个参数表示它。设 $\overrightarrow{PM}=\lambda\overrightarrow{PC}$，$0\le\lambda\le1$，则

$$\overrightarrow{OM}=\overrightarrow{OP}+\lambda\overrightarrow{PC}=\bigl(-\lambda,\ 2\lambda,\ \sqrt3(1-\lambda)\bigr).$$

设平面 $MAD$ 的法向量为 $\boldsymbol n=(x,y,z)$。$\overrightarrow{OA}=(1,0,0)$，由 $\boldsymbol n\cdot\overrightarrow{OA}=0$ 得 $x=0$；由 $\boldsymbol n\cdot\overrightarrow{OM}=0$ 得 $2\lambda y+\sqrt3(1-\lambda)z=0$。取 $\boldsymbol n=\bigl(0,\ \sqrt3(1-\lambda),\ -2\lambda\bigr)$（$\lambda$ 与 $1-\lambda$ 不同时为 $0$，它不是零向量）。

底面的法向量取 $\boldsymbol k=(0,0,1)$。题目说的是“平面的夹角”，取绝对值：

$$\cos60^\circ=\frac{|\boldsymbol n\cdot\boldsymbol k|}{|\boldsymbol n||\boldsymbol k|}=\frac{2\lambda}{\sqrt{3(1-\lambda)^2+4\lambda^2}}=\frac12.$$

两边平方整理得 $16\lambda^2=3(1-\lambda)^2+4\lambda^2$，即 $4\lambda^2=(1-\lambda)^2$。因为 $0\le\lambda\le1$，所以 $2\lambda=1-\lambda$，$\lambda=\dfrac13$。

因此 $\dfrac{PM}{PC}=\dfrac13$。

# 易错点

- 线面角的公式写成余弦。$\dfrac{|\boldsymbol u\cdot\boldsymbol n|}{|\boldsymbol u||\boldsymbol n|}$ 是直线与**法线**夹角的余弦，等于线面角的**正弦**。题目要余弦值时，还要再用 $\cos\theta=\sqrt{1-\sin^2\theta}$ 算一步。
- 把法向量的夹角直接当成二面角。两者可能相等，也可能互补，必须看图或看法向量的指向来判断；只有问“平面与平面的夹角”时才可以直接取绝对值。
- 用 $\boldsymbol u\cdot\boldsymbol n=0$ 证线面平行，却没有说明直线不在平面内。
- 求法向量时取的两个向量共线，方程组实际上只有一个方程，得到的“法向量”是错的；或者给一个必须为 $0$ 的未知数赋了非零值，自己和自己矛盾。
- 点面距公式的分母多写了 $|\overrightarrow{AP}|$，算成了夹角的余弦。距离公式的分母只有 $|\boldsymbol n|$。
- 没有证明三条轴两两垂直就建系。条件给的是面面垂直、等腰三角形时，要先推出线面垂直，坐标才有依据。

# 题库

## [choice] 难度1
直线 $l$ 的一个方向向量是 $\boldsymbol u=(1,-2,3)$，平面 $\alpha$ 的一个法向量是 $\boldsymbol n=(-2,4,-6)$，则

- ( ) $l\parallel\alpha$
- ( ) $l\subset\alpha$
- (x) $l\perp\alpha$
- ( ) $l$ 与 $\alpha$ 相交但不垂直

### 解析
$\boldsymbol n=-2\boldsymbol u$，方向向量与法向量平行，而法向量垂直于平面，所以 $l\perp\alpha$。看到两个向量平行就选 $l\parallel\alpha$，是把“直线与法向量平行”误当成了“直线与平面平行”；线面平行或直线在平面内时，应有 $\boldsymbol u\cdot\boldsymbol n=0$。

## [tf] 难度1
一个平面的法向量是唯一的。

= 错

### 解析
法向量只要求非零且垂直于平面。若 $\boldsymbol n$ 是平面的法向量，$2\boldsymbol n$、$-\boldsymbol n$ 以及任何 $\lambda\boldsymbol n$（$\lambda\ne0$）都是它的法向量，有无数个，它们互相平行。正因为方向可以相反，用法向量求二面角时才需要判断锐角还是钝角。

## [fill] 难度1
两个不重合的平面 $\alpha$、$\beta$ 的法向量分别是 $\boldsymbol n_1=(1,2,-2)$，$\boldsymbol n_2=(-2,-4,k)$。若 $\alpha\parallel\beta$，则 $k=$ ____

= 4

### 解析
$\alpha\parallel\beta$ 时 $\boldsymbol n_1\parallel\boldsymbol n_2$。由 $\boldsymbol n_2=\lambda\boldsymbol n_1$，比较前两个坐标得 $\lambda=-2$，所以 $k=-2\times(-2)=4$。如果用 $\boldsymbol n_1\cdot\boldsymbol n_2=0$ 去算，会得到 $k=-5$，那是 $\alpha\perp\beta$ 的条件。

## [tf] 难度2
若直线 $l$ 的方向向量 $\boldsymbol u$ 与平面 $\alpha$ 的法向量 $\boldsymbol n$ 满足 $\boldsymbol u\cdot\boldsymbol n=0$，则一定有 $l\parallel\alpha$。

= 错

### 解析
$\boldsymbol u\cdot\boldsymbol n=0$ 只说明 $l$ 的方向与 $\alpha$ 平行，$l$ 也可能在平面 $\alpha$ 内。例如 $\alpha$ 是 $xOy$ 平面，$\boldsymbol n=(0,0,1)$，$l$ 是 $x$ 轴，$\boldsymbol u=(1,0,0)$，数量积为 $0$，但 $l\subset\alpha$。要得到 $l\parallel\alpha$，还需说明 $l$ 不在 $\alpha$ 内。

## [choice] 难度2
已知点 $A(1,0,0)$，$B(0,2,0)$，$C(0,0,3)$，则下列向量中是平面 $ABC$ 的法向量的是

- ( ) $(1,2,3)$
- ( ) $(6,3,-2)$
- (x) $(6,3,2)$
- ( ) $(3,2,1)$

### 解析
$\overrightarrow{AB}=(-1,2,0)$，$\overrightarrow{AC}=(-1,0,3)$。设 $\boldsymbol n=(x,y,z)$，由 $-x+2y=0$，$-x+3z=0$，令 $x=6$，得 $y=3$，$z=2$，$\boldsymbol n=(6,3,2)$，它与 $\left(1,\frac12,\frac13\right)$ 平行。$(1,2,3)$ 是把截距直接当成了法向量，它与 $\overrightarrow{AB}$ 的数量积是 $3$；$(3,2,1)$ 与 $\overrightarrow{AB}$ 的数量积是 $1$；$(6,3,-2)$ 与 $\overrightarrow{AC}$ 的数量积是 $-12$，都不垂直。

## [fill] 难度2
直线 $l$ 的方向向量与平面 $\alpha$ 的法向量的夹角是 $150^\circ$，则 $l$ 与 $\alpha$ 所成的角是 ____ 度。

= 60

### 解析
设线面角为 $\theta$，$\sin\theta=|\cos150^\circ|=\frac{\sqrt3}{2}$，又 $0^\circ\le\theta\le90^\circ$，所以 $\theta=60^\circ$。也可以这样想：直线与法线所成的角是 $180^\circ-150^\circ=30^\circ$，线面角是它的余角 $60^\circ$。答 $30^\circ$ 是只取了补角，忘了再取余角。

## [tf] 难度2
设 $\boldsymbol n_1$、$\boldsymbol n_2$ 分别是相交平面 $\alpha$、$\beta$ 的法向量，则平面 $\alpha$ 与平面 $\beta$ 的夹角的余弦值等于 $|\cos\langle\boldsymbol n_1,\boldsymbol n_2\rangle|$。

= 对

### 解析
两个平面的夹角指它们形成的四个二面角中不大于 $90^\circ$ 的那一个。这四个二面角的大小不是 $\langle\boldsymbol n_1,\boldsymbol n_2\rangle$ 就是它的补角，不大于 $90^\circ$ 的那个余弦值非负，所以取绝对值即可。如果问的是指定的“二面角”，它可能是钝角，就不能直接加绝对值。

## [choice] 难度3
二面角 $\alpha\text{-}l\text{-}\beta$ 的两个面的法向量分别是 $\boldsymbol m$、$\boldsymbol n$，且 $\langle\boldsymbol m,\boldsymbol n\rangle=60^\circ$，则二面角 $\alpha\text{-}l\text{-}\beta$ 的大小

- ( ) 一定是 $60^\circ$
- ( ) 一定是 $120^\circ$
- ( ) 是 $30^\circ$ 或 $150^\circ$
- (x) 是 $60^\circ$ 或 $120^\circ$

### 解析
二面角与法向量的夹角相等或互补，取决于两个法向量的指向：一个指向二面角内部、一个指向外部时相等，为 $60^\circ$；都指向内部或都指向外部时互补，为 $120^\circ$。只给法向量的夹角，不足以确定是哪一种。$30^\circ$ 和 $150^\circ$ 是把线面角“取余角”的做法错用到了二面角上。

## [fill] 难度3
平面 $\alpha$ 经过点 $A(1,-1,0)$，它的一个法向量是 $\boldsymbol n=(2,-1,2)$，则点 $P(2,1,3)$ 到平面 $\alpha$ 的距离是 ____

= 2

### 解析
$\overrightarrow{AP}=(1,2,3)$，$\overrightarrow{AP}\cdot\boldsymbol n=2-2+6=6$，$|\boldsymbol n|=\sqrt{4+1+4}=3$，所以 $d=\dfrac{|\overrightarrow{AP}\cdot\boldsymbol n|}{|\boldsymbol n|}=\dfrac63=2$。忘了除以 $|\boldsymbol n|$ 会得到 $6$。

## [choice] 难度3
直三棱柱 $ABC\text{-}A_1B_1C_1$ 中，$AB\perp AC$，$AB=AC=AA_1$，$M$ 是 $BC$ 的中点，$N$ 是 $CC_1$ 的中点，则异面直线 $A_1M$ 与 $BN$ 所成角的余弦值是

- (x) $\frac{\sqrt6}{9}$
- ( ) $-\frac{\sqrt6}{9}$
- ( ) $\frac{5\sqrt3}{9}$
- ( ) $\frac{\sqrt6}{3}$

### 解析
以 $A$ 为原点，$AB$、$AC$、$AA_1$ 所在直线为 $x$、$y$、$z$ 轴建系，设 $AB=2$，则 $B(2,0,0)$，$A_1(0,0,2)$，$M(1,1,0)$，$N(0,2,1)$。

$\overrightarrow{A_1M}=(1,1,-2)$，$\overrightarrow{BN}=(-2,2,1)$，数量积为 $-2+2-2=-2$，模分别是 $\sqrt6$ 和 $3$，所以 $\cos\langle\overrightarrow{A_1M},\overrightarrow{BN}\rangle=-\frac{2}{3\sqrt6}=-\frac{\sqrt6}{9}$。

异面直线所成的角不超过 $90^\circ$，余弦值取绝对值，为 $\frac{\sqrt6}{9}$。$-\frac{\sqrt6}{9}$ 是向量夹角的余弦值；$\frac{5\sqrt3}{9}$ 是这个角的正弦值；$\frac{\sqrt6}{3}$ 是漏除了 $|\overrightarrow{BN}|=3$。

## [choice] 难度3
正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，$E$ 是 $BB_1$ 的中点，则直线 $AB$ 与平面 $AD_1E$ 所成角的正弦值是

- ( ) $\frac{2\sqrt2}{3}$
- (x) $\frac13$
- ( ) $\frac23$
- ( ) $\frac{\sqrt5}{5}$

### 解析
以 $D$ 为原点，$DA$、$DC$、$DD_1$ 所在直线为 $x$、$y$、$z$ 轴建系，设棱长为 $2$，则 $A(2,0,0)$，$B(2,2,0)$，$D_1(0,0,2)$，$E(2,2,1)$。

$\overrightarrow{AD_1}=(-2,0,2)$，$\overrightarrow{AE}=(0,2,1)$。设法向量 $\boldsymbol n=(x,y,z)$，由 $-2x+2z=0$，$2y+z=0$，取 $\boldsymbol n=(2,-1,2)$，$|\boldsymbol n|=3$。

$\overrightarrow{AB}=(0,2,0)$，$\sin\theta=\frac{|-2|}{2\times3}=\frac13$。$\frac{2\sqrt2}{3}$ 是这个角的余弦值；$\frac23$ 是直线 $AA_1$ 与该平面所成角的正弦值；$\frac{\sqrt5}{5}$ 是 $\angle BAE$ 的正弦值，但 $AE$ 不是 $AB$ 在平面 $AD_1E$ 内的射影，$\angle BAE$ 不是线面角。

## [multi] 难度3
设直线 $l_1$、$l_2$ 的方向向量分别是 $\boldsymbol u_1$、$\boldsymbol u_2$，不重合的平面 $\alpha$、$\beta$ 的法向量分别是 $\boldsymbol n_1$、$\boldsymbol n_2$。下列说法正确的有

- (x) 若 $\boldsymbol u_1\cdot\boldsymbol u_2=0$，则 $l_1\perp l_2$
- ( ) 直线 $l_1$ 与平面 $\alpha$ 所成的角一定等于 $90^\circ-\langle\boldsymbol u_1,\boldsymbol n_1\rangle$
- (x) 若 $\boldsymbol n_1\parallel\boldsymbol n_2$，则 $\alpha\parallel\beta$
- ( ) 若 $\alpha$ 与 $\beta$ 相交，则以它们为两个面的二面角一定等于 $\langle\boldsymbol n_1,\boldsymbol n_2\rangle$

### 解析
方向向量的数量积为零，两条直线互相垂直（可能相交，也可能异面），正确。两个不重合的平面有平行的法向量，即都垂直于同一条直线，所以平行，正确。

线面角的说法漏了一种情形：$\langle\boldsymbol u_1,\boldsymbol n_1\rangle$ 是钝角时，$90^\circ-\langle\boldsymbol u_1,\boldsymbol n_1\rangle$ 是负的，正确的关系是 $\sin\theta=|\cos\langle\boldsymbol u_1,\boldsymbol n_1\rangle|$。二面角与法向量的夹角可能相等，也可能互补，“一定等于”是错的。

## [choice] 难度4
正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，二面角 $A_1\text{-}BD\text{-}C$ 的余弦值是

- ( ) $\frac{\sqrt3}{3}$
- (x) $-\frac{\sqrt3}{3}$
- ( ) $-\frac{\sqrt6}{3}$
- ( ) $\frac13$

### 解析
以 $D$ 为原点，$DA$、$DC$、$DD_1$ 所在直线为 $x$、$y$、$z$ 轴建系，设棱长为 $1$，则 $B(1,1,0)$，$A_1(1,0,1)$。平面 $A_1BD$ 内有 $\overrightarrow{DB}=(1,1,0)$，$\overrightarrow{DA_1}=(1,0,1)$，法向量可取 $\boldsymbol m=(1,-1,-1)$；底面的法向量取 $\boldsymbol k=(0,0,1)$。$|\cos\langle\boldsymbol m,\boldsymbol k\rangle|=\frac{1}{\sqrt3}=\frac{\sqrt3}{3}$。

再判断锐钝。设 $O$ 是 $BD$ 的中点，$A_1O\perp BD$，$CO\perp BD$，平面角是 $\angle A_1OC$。$A_1$ 在底面上的射影是 $A$，它与 $C$ 在 $BD$ 的两侧，所以 $\angle A_1OC$ 是钝角，余弦值为 $-\frac{\sqrt3}{3}$。直接计算也一致：$\overrightarrow{OA_1}=\left(\frac12,-\frac12,1\right)$，$\overrightarrow{OC}=\left(-\frac12,\frac12,0\right)$，数量积为 $-\frac12$。

$\frac{\sqrt3}{3}$ 是二面角 $A_1\text{-}BD\text{-}A$ 的余弦值；$\frac13$ 是二面角 $A_1\text{-}BD\text{-}C_1$ 的余弦值；$-\frac{\sqrt6}{3}$ 是把正弦值加了负号。

## [fill] 难度4
长方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，$AB=AD=1$，点 $A$ 到平面 $A_1BD$ 的距离为 $\frac23$，则 $AA_1=$ ____

= 2

### 解析
设 $AA_1=h$（$h>0$）。以 $A$ 为原点，$AB$、$AD$、$AA_1$ 所在直线为 $x$、$y$、$z$ 轴建系，则 $B(1,0,0)$，$D(0,1,0)$，$A_1(0,0,h)$。平面 $A_1BD$ 在三条坐标轴上的截距是 $1$、$1$、$h$，法向量可取 $\boldsymbol n=\left(1,1,\frac1h\right)$（验证：它与 $\overrightarrow{BD}=(-1,1,0)$、$\overrightarrow{BA_1}=(-1,0,h)$ 的数量积都是 $0$）。

$\overrightarrow{AB}\cdot\boldsymbol n=1$，所以 $d=\dfrac{1}{\sqrt{2+\frac{1}{h^2}}}=\dfrac23$，即 $2+\dfrac{1}{h^2}=\dfrac94$，$\dfrac{1}{h^2}=\dfrac14$，$h=2$。

## [open] 难度4
正三棱柱 $ABC\text{-}A_1B_1C_1$（底面是正三角形，侧棱垂直于底面）的各条棱长都是 $2$，$D$ 是 $AC$ 的中点。

（1）求证：$AB_1\parallel$ 平面 $BC_1D$；

（2）求点 $A$ 到平面 $BC_1D$ 的距离；

（3）求平面 $BC_1D$ 与平面 $ABB_1A_1$ 的夹角的余弦值。

### 解析
**建系。** $\triangle ABC$ 是正三角形，$D$ 是 $AC$ 的中点，所以 $BD\perp AC$，$BD=\sqrt3$。取 $A_1C_1$ 的中点 $D_1$，则 $DD_1\parallel AA_1$，所以 $DD_1\perp$ 平面 $ABC$，$DD_1\perp AC$，$DD_1\perp BD$。以 $D$ 为原点，$DA$、$DB$、$DD_1$ 所在直线分别为 $x$ 轴、$y$ 轴、$z$ 轴建立空间直角坐标系，则

$$A(1,0,0),\ B(0,\sqrt3,0),\ A_1(1,0,2),\ B_1(0,\sqrt3,2),\ C_1(-1,0,2).$$

（1）$\overrightarrow{DB}=(0,\sqrt3,0)$，$\overrightarrow{DC_1}=(-1,0,2)$。设平面 $BC_1D$ 的法向量为 $\boldsymbol n=(x,y,z)$，由 $\sqrt3y=0$，$-x+2z=0$，令 $z=1$，得 $\boldsymbol n=(2,0,1)$。

$\overrightarrow{AB_1}=(-1,\sqrt3,2)$，$\overrightarrow{AB_1}\cdot\boldsymbol n=-2+0+2=0$。又 $\overrightarrow{DA}\cdot\boldsymbol n=2\ne0$，点 $A$ 不在平面 $BC_1D$ 内，所以 $AB_1$ 不在平面 $BC_1D$ 内。因此 $AB_1\parallel$ 平面 $BC_1D$。

（2）$\overrightarrow{DA}=(1,0,0)$，所以

$$d=\frac{|\overrightarrow{DA}\cdot\boldsymbol n|}{|\boldsymbol n|}=\frac{2}{\sqrt5}=\frac{2\sqrt5}{5}.$$

由（1），$AB_1$ 与平面平行，这也是直线 $AB_1$ 到平面 $BC_1D$ 的距离。

（3）$\overrightarrow{AB}=(-1,\sqrt3,0)$，$\overrightarrow{AA_1}=(0,0,2)$。设平面 $ABB_1A_1$ 的法向量为 $\boldsymbol m=(a,b,c)$，由 $-a+\sqrt3b=0$，$2c=0$，令 $b=1$，得 $\boldsymbol m=(\sqrt3,1,0)$。

设两个平面的夹角为 $\theta$，

$$\cos\theta=\frac{|\boldsymbol m\cdot\boldsymbol n|}{|\boldsymbol m||\boldsymbol n|}=\frac{2\sqrt3}{2\times\sqrt5}=\frac{\sqrt{15}}{5}.$$

题目问的是平面的夹角，取绝对值即可，不必判断锐钝。

## [open] 难度5
正方体 $ABCD\text{-}A_1B_1C_1D_1$ 的棱长为 $2$，点 $M$ 在棱 $CC_1$ 上（可以与端点重合），$CM=t$。

（1）当 $t$ 为何值时，平面 $A_1BD\perp$ 平面 $MBD$？

（2）求直线 $A_1B$ 与平面 $MBD$ 所成角的取值范围。

### 解析
以 $D$ 为原点，$DA$、$DC$、$DD_1$ 所在直线分别为 $x$ 轴、$y$ 轴、$z$ 轴建立空间直角坐标系，则 $B(2,2,0)$，$A_1(2,0,2)$，$M(0,2,t)$，$0\le t\le2$。

（1）$\overrightarrow{DB}=(2,2,0)$，$\overrightarrow{DA_1}=(2,0,2)$，平面 $A_1BD$ 的法向量可取 $\boldsymbol n_1=(1,-1,-1)$。

设平面 $MBD$ 的法向量为 $\boldsymbol n_2=(x,y,z)$，$\overrightarrow{DM}=(0,2,t)$，由 $2x+2y=0$，$2y+tz=0$，令 $z=2$，得 $y=-t$，$x=t$，$\boldsymbol n_2=(t,-t,2)$。

两个平面垂直等价于 $\boldsymbol n_1\cdot\boldsymbol n_2=t+t-2=0$，即 $t=1$。所以 $M$ 是 $CC_1$ 的中点时，平面 $A_1BD\perp$ 平面 $MBD$。

（2）$\overrightarrow{A_1B}=(0,2,-2)$，$|\overrightarrow{A_1B}|=2\sqrt2$，$\overrightarrow{A_1B}\cdot\boldsymbol n_2=-2t-4$，$|\boldsymbol n_2|=\sqrt{2t^2+4}$。设所成的角为 $\theta$，则

$$\sin\theta=\frac{2t+4}{2\sqrt2\cdot\sqrt{2t^2+4}}=\frac{t+2}{2\sqrt{t^2+2}},\qquad\sin^2\theta=\frac{(t+2)^2}{4(t^2+2)}.$$

令 $s=t+2$，$s\in[2,4]$，则 $t^2+2=s^2-4s+6$，

$$\sin^2\theta=\frac{s^2}{4(s^2-4s+6)}=\frac{1}{4\left(\frac{6}{s^2}-\frac4s+1\right)}.$$

再令 $r=\dfrac1s\in\left[\dfrac14,\dfrac12\right]$，$g(r)=6r^2-4r+1$ 的对称轴是 $r=\dfrac13$，在这个区间内。所以 $g(r)$ 的最小值为 $g\left(\dfrac13\right)=\dfrac13$，最大值在端点取得：$g\left(\dfrac14\right)=\dfrac38$，$g\left(\dfrac12\right)=\dfrac12$，最大值为 $\dfrac12$。

因此 $\sin^2\theta=\dfrac{1}{4g(r)}\in\left[\dfrac12,\dfrac34\right]$，$\sin\theta\in\left[\dfrac{\sqrt2}{2},\dfrac{\sqrt3}{2}\right]$，所成角的取值范围是 $[45^\circ,60^\circ]$。

$\theta=60^\circ$ 时 $r=\dfrac13$，$s=3$，$t=1$，正是（1）中两个平面垂直的位置；$\theta=45^\circ$ 时 $t=0$，$M$ 与 $C$ 重合，平面 $MBD$ 就是底面。这个结果有几何解释：两个平面垂直时，$A_1B$ 在平面 $MBD$ 内的射影就是 $BD$，所成的角是 $\angle A_1BD=60^\circ$；而线面角不会超过直线与平面内任何一条直线所成的角，所以 $60^\circ$ 就是最大值。
