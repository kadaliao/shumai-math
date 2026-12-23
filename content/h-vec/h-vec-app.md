---
id: h-vec-app
summary: 把几何关系翻译成向量等式来证明平行、垂直并计算长度和夹角，掌握极化恒等式，用向量处理力、速度与功。
---

# 直觉

平面几何的证明常常要靠“灵光一闪”地添辅助线，想得到就简单，想不到就寸步难行。向量提供了另一条路：把图形里的线段都看成向量，平行、垂直、长度、夹角各自对应一种向量运算，于是“证明”变成了“计算”。不需要巧妙的辅助线，只需要按部就班地算。

举个例子：菱形的对角线为什么互相垂直？设菱形的两条邻边是向量 $\boldsymbol a$、$\boldsymbol b$，两条对角线就是 $\boldsymbol a+\boldsymbol b$ 和 $\boldsymbol a-\boldsymbol b$。它们的数量积是 $(\boldsymbol a+\boldsymbol b)\cdot(\boldsymbol a-\boldsymbol b)=|\boldsymbol a|^2-|\boldsymbol b|^2$，而菱形的邻边相等，所以结果是 $0$——垂直。一行算式，就把“四边相等”翻译成了“对角线垂直”。

向量本来就是从物理里抽象出来的，回到物理当然得心应手：几个力的合成是向量加法，“物体静止不动”是合力为零向量，力做的功是数量积。两个人合提一桶水，为什么两臂张得越开越费力？写出向量等式，答案自己就出来了。

# 讲解

## 向量法解几何题的“三步曲”

1. **化**：选择基底或建立坐标系，用向量表示问题中的点、线段，把几何关系写成向量关系；
2. **算**：进行向量运算（线性运算、数量积）；
3. **译**：把运算结果翻译回几何结论。

几何语言与向量语言的对照：

| 几何关系 | 向量表示 | 坐标表示 |
| --- | --- | --- |
| 平行、三点共线 | $\boldsymbol a=\lambda\boldsymbol b$ | $x_1y_2-x_2y_1=0$ |
| 垂直 | $\boldsymbol a\cdot\boldsymbol b=0$ | $x_1x_2+y_1y_2=0$ |
| 线段长度 | $\lvert\boldsymbol a\rvert=\sqrt{\boldsymbol a^2}$ | $\sqrt{x^2+y^2}$ |
| 夹角 | $\cos\theta=\dfrac{\boldsymbol a\cdot\boldsymbol b}{\lvert\boldsymbol a\rvert\lvert\boldsymbol b\rvert}$ | 代入坐标公式 |
| 中点 | $\overrightarrow{OM}=\frac12\left(\overrightarrow{OA}+\overrightarrow{OB}\right)$ | 中点坐标公式 |

**两条路线**：

- **基底法**：选两个不共线、且模和夹角已知的向量作基底，把其他向量都用它们表示。适合边长、夹角已知的三角形和平行四边形。
- **坐标法**：建立直角坐标系，把点写成坐标。适合有直角的图形（矩形、正方形、直角三角形、等腰三角形的底边与高）。

## 几个经典结论的向量证明

**平行四边形的对角线。** 设邻边 $\overrightarrow{AB}=\boldsymbol a$，$\overrightarrow{AD}=\boldsymbol b$，则 $\overrightarrow{AC}=\boldsymbol a+\boldsymbol b$，$\overrightarrow{DB}=\boldsymbol a-\boldsymbol b$。

$$|\boldsymbol a+\boldsymbol b|^2+|\boldsymbol a-\boldsymbol b|^2=(\boldsymbol a^2+2\boldsymbol a\cdot\boldsymbol b+\boldsymbol b^2)+(\boldsymbol a^2-2\boldsymbol a\cdot\boldsymbol b+\boldsymbol b^2)=2\left(|\boldsymbol a|^2+|\boldsymbol b|^2\right).$$

即平行四边形两条对角线的平方和等于四条边的平方和。同样地，$|\boldsymbol a+\boldsymbol b|=|\boldsymbol a-\boldsymbol b|\iff\boldsymbol a\cdot\boldsymbol b=0$：对角线相等的平行四边形是矩形。

**余弦定理。** 在 $\triangle ABC$ 中，$\overrightarrow{BC}=\overrightarrow{AC}-\overrightarrow{AB}$，两边平方：

$$a^2=\overrightarrow{BC}^2=\overrightarrow{AC}^2-2\overrightarrow{AC}\cdot\overrightarrow{AB}+\overrightarrow{AB}^2=b^2+c^2-2bc\cos A.$$

把一个向量等式“平方”，是从向量关系得到长度关系的基本手法。

## 极化恒等式

把上面两个平方式相减而不是相加：

$$\boldsymbol a\cdot\boldsymbol b=\frac14\left[(\boldsymbol a+\boldsymbol b)^2-(\boldsymbol a-\boldsymbol b)^2\right].$$

它说明数量积可以完全由“和的长度”与“差的长度”决定。在三角形里它有一个特别好用的形式：设 $M$ 是 $BC$ 的中点，则

$$\overrightarrow{AB}\cdot\overrightarrow{AC}=|AM|^2-|BM|^2=|AM|^2-\frac14|BC|^2.$$

```geo
点: A(1.2,3) B(0,0) C(5,0) M(2.5,0)
线段: A-B-C-A
虚线: A-M
```

推导很短：$\overrightarrow{AB}=\overrightarrow{AM}+\overrightarrow{MB}$，$\overrightarrow{AC}=\overrightarrow{AM}+\overrightarrow{MC}=\overrightarrow{AM}-\overrightarrow{MB}$，相乘得 $\overrightarrow{AM}^2-\overrightarrow{MB}^2$。

**用法**：当两个向量“共起点”、它们终点连成的线段长度固定时，数量积只取决于起点到这条线段中点的距离。于是求数量积的最值就变成了求一个点到定点距离的最值。

## 物理中的应用

- **力的合成与平衡**：几个力同时作用的效果等于它们的和向量（合力）；物体处于平衡状态，则合力为零向量，$\boldsymbol F_1+\boldsymbol F_2+\cdots+\boldsymbol F_n=\boldsymbol 0$。
- **速度的合成**：船在流水中的实际速度等于“船在静水中的速度”与“水流速度”的和向量。
- **功**：力 $\boldsymbol F$ 使物体产生位移 $\boldsymbol s$，所做的功 $W=\boldsymbol F\cdot\boldsymbol s=|\boldsymbol F||\boldsymbol s|\cos\theta$。合力做的功等于各个力做功之和，这正是数量积的分配律。

解物理题时，先把物理量写成向量，再把题目的条件写成向量等式，最后通过平方或数量积化成数量关系。

# 例题

## 例 1：基底法求对角线的长

在平行四边形 $ABCD$ 中，$AB=2$，$AD=1$，$\angle BAD=60^\circ$。求两条对角线 $AC$、$BD$ 的长。

### 解

取基底 $\overrightarrow{AB}=\boldsymbol a$，$\overrightarrow{AD}=\boldsymbol b$，则 $|\boldsymbol a|=2$，$|\boldsymbol b|=1$，$\boldsymbol a\cdot\boldsymbol b=2\times1\times\cos60^\circ=1$。

对角线 $\overrightarrow{AC}=\boldsymbol a+\boldsymbol b$，$\overrightarrow{BD}=\boldsymbol b-\boldsymbol a$。先平方再开方：

$$|\overrightarrow{AC}|^2=\boldsymbol a^2+2\boldsymbol a\cdot\boldsymbol b+\boldsymbol b^2=4+2+1=7,\qquad|\overrightarrow{BD}|^2=\boldsymbol a^2-2\boldsymbol a\cdot\boldsymbol b+\boldsymbol b^2=4-2+1=3.$$

所以 $AC=\sqrt7$，$BD=\sqrt3$。

检验：$AC^2+BD^2=10=2(2^2+1^2)$，符合“对角线平方和等于四边平方和”。

## 例 2：证明垂直

在正方形 $ABCD$ 中，$E$、$F$ 分别是 $AB$、$BC$ 的中点。求证：$AF\perp DE$。

### 解

**坐标法。** 设正方形的边长为 $2$，以 $A$ 为原点，$AB$、$AD$ 所在直线为 $x$ 轴、$y$ 轴建立坐标系，则 $A(0,0)$，$B(2,0)$，$C(2,2)$，$D(0,2)$，$E(1,0)$，$F(2,1)$。

$$\overrightarrow{AF}=(2,1),\qquad\overrightarrow{DE}=(1,-2),\qquad\overrightarrow{AF}\cdot\overrightarrow{DE}=2\times1+1\times(-2)=0.$$

所以 $\overrightarrow{AF}\perp\overrightarrow{DE}$，即 $AF\perp DE$。

**基底法。** 设 $\overrightarrow{AB}=\boldsymbol a$，$\overrightarrow{AD}=\boldsymbol b$，则 $|\boldsymbol a|=|\boldsymbol b|$，$\boldsymbol a\cdot\boldsymbol b=0$。

$$\overrightarrow{AF}=\boldsymbol a+\frac12\boldsymbol b,\qquad\overrightarrow{DE}=\overrightarrow{AE}-\overrightarrow{AD}=\frac12\boldsymbol a-\boldsymbol b.$$

$$\overrightarrow{AF}\cdot\overrightarrow{DE}=\frac12\boldsymbol a^2-\boldsymbol a\cdot\boldsymbol b+\frac14\boldsymbol a\cdot\boldsymbol b-\frac12\boldsymbol b^2=\frac12\left(|\boldsymbol a|^2-|\boldsymbol b|^2\right)=0.$$

两种方法都把“垂直”归结为“数量积为零”，全程没有添加辅助线。

## 例 3：极化恒等式求数量积的范围

已知正方形 $ABCD$ 的边长为 $2$，点 $P$ 在正方形的四条边上运动。求 $\overrightarrow{PA}\cdot\overrightarrow{PB}$ 的取值范围。

### 解

$\overrightarrow{PA}$、$\overrightarrow{PB}$ 共起点 $P$，终点连成的线段 $AB$ 长度固定为 $2$。取 $AB$ 的中点 $M$，由极化恒等式

$$\overrightarrow{PA}\cdot\overrightarrow{PB}=|PM|^2-|AM|^2=|PM|^2-1.$$

问题变成：$P$ 在正方形的边上运动时，求 $|PM|$ 的范围。

- $P$ 与 $M$ 重合时 $|PM|=0$ 最小；
- 离 $M$ 最远的点是顶点 $C$、$D$，此时 $|PM|=\sqrt{1^2+2^2}=\sqrt5$。

$P$ 沿着边连续运动，$|PM|$ 取遍 $[0,\sqrt5]$，所以 $|PM|^2\in[0,5]$，$\overrightarrow{PA}\cdot\overrightarrow{PB}\in[-1,4]$。

如果不用极化恒等式，就要建系后对四条边分别讨论，计算量大得多。

## 例 4：两臂张开越大越费力

两个人共提一个重力大小为 $G$ 的水桶，两人拉力的大小相等，都是 $F$，两个拉力的夹角为 $\theta$（$0\le\theta<\pi$）。水桶保持静止。把 $F$ 用 $G$ 和 $\theta$ 表示，并说明 $\theta$ 增大时 $F$ 怎样变化。

### 解

设两个拉力为 $\boldsymbol F_1$、$\boldsymbol F_2$，重力为 $\boldsymbol G$。水桶静止，合力为零：$\boldsymbol F_1+\boldsymbol F_2+\boldsymbol G=\boldsymbol 0$，即 $\boldsymbol F_1+\boldsymbol F_2=-\boldsymbol G$。

两边取模再平方：$|\boldsymbol F_1+\boldsymbol F_2|^2=|\boldsymbol G|^2$，即

$$\boldsymbol F_1^2+2\boldsymbol F_1\cdot\boldsymbol F_2+\boldsymbol F_2^2=F^2+2F^2\cos\theta+F^2=G^2.$$

所以

$$F=\frac{G}{\sqrt{2(1+\cos\theta)}}.$$

当 $\theta$ 从 $0$ 增大到接近 $\pi$ 时，$\cos\theta$ 从 $1$ 减小到接近 $-1$，分母越来越小，$F$ 越来越大：

- $\theta=0$（两臂并拢竖直向上）时，$F=\frac{G}{2}$，最省力；
- $\theta=\frac{\pi}{2}$ 时，$F=\frac{G}{\sqrt2}\approx0.71G$；
- $\theta=\frac{2\pi}{3}$ 时，$F=G$，每个人用的力都和独自提一桶水一样大。

# 易错点

- 证明线段平行时，只证了向量共线就下结论。$\overrightarrow{AB}=\lambda\overrightarrow{CD}$ 只说明两向量共线，还要说明四点不在同一直线上，才能得到 $AB\parallel CD$。
- 把三角形内角与向量夹角混为一谈。$\overrightarrow{AB}\cdot\overrightarrow{BC}>0$ 说明的是 $\pi-B$ 为锐角，即角 $B$ 是**钝角**。
- 由一个角是锐角就断定是锐角三角形。$\overrightarrow{AB}\cdot\overrightarrow{AC}>0$ 只说明角 $A$ 是锐角。
- 用极化恒等式时取错中点。$\overrightarrow{PA}\cdot\overrightarrow{PB}=|PM|^2-|AM|^2$ 中的 $M$ 是两个**终点**连线 $AB$ 的中点，减去的是 $AB$ 一半的平方。
- 物理题里直接把力的大小相加。只有同向的力才能把大小相加，一般情况下必须按向量合成（平方后含 $2|\boldsymbol F_1||\boldsymbol F_2|\cos\theta$ 项）。

# 题库

## [fill] 难度1
一个物体在力 $\boldsymbol F=(2,3)$ 的作用下产生位移 $\boldsymbol s=(4,-1)$（力的单位：N，位移的单位：m），则力 $\boldsymbol F$ 所做的功为 ____ J。

= 5

### 解析
功等于力与位移的数量积：$W=\boldsymbol F\cdot\boldsymbol s=2\times4+3\times(-1)=5$。

## [choice] 难度2
在四边形 $ABCD$ 中，若 $\overrightarrow{AB}=\overrightarrow{DC}$，且 $\overrightarrow{AC}\cdot\overrightarrow{BD}=0$，则四边形 $ABCD$ 一定是

- (x) 菱形
- ( ) 矩形
- ( ) 正方形
- ( ) 梯形

### 解析
$\overrightarrow{AB}=\overrightarrow{DC}$ 说明 $AB$ 与 $DC$ 平行且相等，四边形是平行四边形；$\overrightarrow{AC}\cdot\overrightarrow{BD}=0$ 说明两条对角线互相垂直。对角线互相垂直的平行四边形是菱形。它不一定是正方形（邻边不一定垂直），矩形对应的条件是对角线相等。

## [tf] 难度2
在 $\triangle ABC$ 中，若 $\overrightarrow{AB}\cdot\overrightarrow{AC}>0$，则 $\triangle ABC$ 是锐角三角形。

= 错

### 解析
$\overrightarrow{AB}\cdot\overrightarrow{AC}=|\overrightarrow{AB}||\overrightarrow{AC}|\cos A>0$ 只说明角 $A$ 是锐角，$B$ 或 $C$ 仍可以是直角或钝角。例如 $A=30^\circ$，$B=120^\circ$，$C=30^\circ$ 的三角形满足条件，却是钝角三角形。

## [fill] 难度2
在 $\triangle ABC$ 中，$BC=6$，$M$ 是 $BC$ 的中点，$AM=5$，则 $\overrightarrow{AB}\cdot\overrightarrow{AC}=$ ____

= 16

### 解析
由极化恒等式，$\overrightarrow{AB}\cdot\overrightarrow{AC}=|AM|^2-|BM|^2=25-9=16$。也可以直接推：$\overrightarrow{AB}=\overrightarrow{AM}+\overrightarrow{MB}$，$\overrightarrow{AC}=\overrightarrow{AM}-\overrightarrow{MB}$，相乘得 $\overrightarrow{AM}^2-\overrightarrow{MB}^2$。

## [fill] 难度2
两个力 $\boldsymbol F_1$、$\boldsymbol F_2$ 作用于同一点，大小分别为 $3\ \text{N}$ 和 $5\ \text{N}$，夹角为 $60^\circ$，则它们的合力的大小为 ____ N。

= 7

### 解析
$|\boldsymbol F_1+\boldsymbol F_2|^2=\boldsymbol F_1^2+2\boldsymbol F_1\cdot\boldsymbol F_2+\boldsymbol F_2^2=9+2\times3\times5\times\cos60^\circ+25=9+15+25=49$，所以合力大小为 $7\ \text{N}$。直接相加得到 $8$ 是错的，那只在两力同向时成立。

## [choice] 难度3
已知 $O$ 是 $\triangle ABC$ 所在平面内一点，且 $\overrightarrow{OA}\cdot\overrightarrow{OB}=\overrightarrow{OB}\cdot\overrightarrow{OC}=\overrightarrow{OC}\cdot\overrightarrow{OA}$，则点 $O$ 是 $\triangle ABC$ 的

- (x) 垂心（三条高的交点）
- ( ) 重心（三条中线的交点）
- ( ) 外心（三边垂直平分线的交点）
- ( ) 内心（三条角平分线的交点）

### 解析
由 $\overrightarrow{OA}\cdot\overrightarrow{OB}=\overrightarrow{OB}\cdot\overrightarrow{OC}$ 移项得 $\overrightarrow{OB}\cdot\left(\overrightarrow{OA}-\overrightarrow{OC}\right)=0$，即 $\overrightarrow{OB}\cdot\overrightarrow{CA}=0$，所以 $OB\perp AC$，点 $O$ 在 $AC$ 边的高上。同理 $OC\perp AB$，$OA\perp BC$。所以 $O$ 是三条高的交点，即垂心。对比：重心满足 $\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}=\boldsymbol 0$，外心满足 $|\overrightarrow{OA}|=|\overrightarrow{OB}|=|\overrightarrow{OC}|$。

## [multi] 难度4
下列命题中，正确的有

- (x) 若非零向量 $\boldsymbol a$、$\boldsymbol b$ 满足 $|\boldsymbol a+\boldsymbol b|=|\boldsymbol a-\boldsymbol b|$，则 $\boldsymbol a\perp\boldsymbol b$
- (x) 在平行四边形 $ABCD$ 中，$|\overrightarrow{AC}|^2+|\overrightarrow{BD}|^2=2\left(|\overrightarrow{AB}|^2+|\overrightarrow{AD}|^2\right)$
- ( ) 在 $\triangle ABC$ 中，若 $\left(\overrightarrow{AB}+\overrightarrow{AC}\right)\cdot\overrightarrow{BC}=0$，则 $\triangle ABC$ 是等边三角形
- (x) 在 $\triangle ABC$ 中，若 $\overrightarrow{AB}\cdot\overrightarrow{AC}=|\overrightarrow{AC}|^2$，则 $\triangle ABC$ 是直角三角形

### 解析
由 $|\boldsymbol a+\boldsymbol b|=|\boldsymbol a-\boldsymbol b|$ 推垂直：两边平方得 $\boldsymbol a^2+2\boldsymbol a\cdot\boldsymbol b+\boldsymbol b^2=\boldsymbol a^2-2\boldsymbol a\cdot\boldsymbol b+\boldsymbol b^2$，所以 $\boldsymbol a\cdot\boldsymbol b=0$，正确。平行四边形中的等式：就是“对角线平方和等于四边平方和”，正确。由 $\left(\overrightarrow{AB}+\overrightarrow{AC}\right)\cdot\overrightarrow{BC}=0$ 推等边：$\overrightarrow{BC}=\overrightarrow{AC}-\overrightarrow{AB}$，所以 $\left(\overrightarrow{AB}+\overrightarrow{AC}\right)\cdot\left(\overrightarrow{AC}-\overrightarrow{AB}\right)=|\overrightarrow{AC}|^2-|\overrightarrow{AB}|^2=0$，只能得到 $AB=AC$，是等腰三角形，不一定等边，错误。由 $\overrightarrow{AB}\cdot\overrightarrow{AC}=|\overrightarrow{AC}|^2$ 推直角三角形：移项得 $\overrightarrow{AC}\cdot\left(\overrightarrow{AB}-\overrightarrow{AC}\right)=\overrightarrow{AC}\cdot\overrightarrow{CB}=0$，所以 $AC\perp CB$，$C=90^\circ$，正确。

## [choice] 难度4
已知正方形 $ABCD$ 的边长为 $4$，圆 $O$ 是它的内切圆，$MN$ 是圆 $O$ 的一条直径，点 $P$ 在正方形 $ABCD$ 的边上运动，则 $\overrightarrow{PM}\cdot\overrightarrow{PN}$ 的取值范围是

- (x) $[0,4]$
- ( ) $[-4,0]$
- ( ) $[0,2]$
- ( ) $[4,8]$

### 解析
内切圆的圆心 $O$ 是正方形的中心，半径为 $2$，$O$ 是 $MN$ 的中点。由极化恒等式，$\overrightarrow{PM}\cdot\overrightarrow{PN}=|PO|^2-|OM|^2=|PO|^2-4$，与直径 $MN$ 的方向无关。$P$ 在正方形的边上时，$|PO|$ 的最小值是中心到边的距离 $2$（$P$ 为边的中点），最大值是中心到顶点的距离 $2\sqrt2$。所以 $|PO|^2\in[4,8]$，$\overrightarrow{PM}\cdot\overrightarrow{PN}\in[0,4]$。$[4,8]$ 是忘了减去 $|OM|^2$。

## [open] 难度4
用向量方法证明：三角形的三条高交于一点。

### 解析
设 $\triangle ABC$ 中，$BC$ 边上的高与 $CA$ 边上的高交于点 $H$。只需证明 $CH\perp AB$，那么 $AB$ 边上的高也经过 $H$。

已知条件翻译成向量：$AH\perp BC$，$BH\perp CA$，即

$$\overrightarrow{HA}\cdot\overrightarrow{BC}=0,\qquad\overrightarrow{HB}\cdot\overrightarrow{CA}=0.$$

把 $\overrightarrow{BC}$、$\overrightarrow{CA}$ 都用以 $H$ 为起点的向量表示：$\overrightarrow{BC}=\overrightarrow{HC}-\overrightarrow{HB}$，$\overrightarrow{CA}=\overrightarrow{HA}-\overrightarrow{HC}$。代入：

$$\overrightarrow{HA}\cdot\overrightarrow{HC}-\overrightarrow{HA}\cdot\overrightarrow{HB}=0,\qquad\overrightarrow{HB}\cdot\overrightarrow{HA}-\overrightarrow{HB}\cdot\overrightarrow{HC}=0.$$

两式相加，$\overrightarrow{HA}\cdot\overrightarrow{HB}$ 抵消，得

$$\overrightarrow{HA}\cdot\overrightarrow{HC}-\overrightarrow{HB}\cdot\overrightarrow{HC}=0,\qquad\text{即}\quad\overrightarrow{HC}\cdot\left(\overrightarrow{HA}-\overrightarrow{HB}\right)=\overrightarrow{HC}\cdot\overrightarrow{BA}=0.$$

所以 $HC\perp AB$（若 $H$ 与 $C$ 重合，结论显然成立），$AB$ 边上的高也经过点 $H$。因此三条高交于一点。

## [open] 难度5
在 $\triangle ABC$ 中，$AB=2$，$AC=3$，$\angle BAC=60^\circ$，$O$ 是 $\triangle ABC$ 的外心（三边垂直平分线的交点）。

（1）证明：$\overrightarrow{AO}\cdot\overrightarrow{AB}=\frac12|\overrightarrow{AB}|^2$；

（2）求 $\overrightarrow{AO}\cdot\overrightarrow{BC}$ 的值；

（3）若 $\overrightarrow{AO}=x\overrightarrow{AB}+y\overrightarrow{AC}$，求实数 $x$、$y$ 的值。

### 解析
（1）设 $D$ 是 $AB$ 的中点。外心 $O$ 在 $AB$ 的垂直平分线上，所以 $OD\perp AB$，即 $\overrightarrow{DO}\cdot\overrightarrow{AB}=0$。于是

$$\overrightarrow{AO}\cdot\overrightarrow{AB}=\left(\overrightarrow{AD}+\overrightarrow{DO}\right)\cdot\overrightarrow{AB}=\overrightarrow{AD}\cdot\overrightarrow{AB}+0=\frac12\overrightarrow{AB}\cdot\overrightarrow{AB}=\frac12|\overrightarrow{AB}|^2.$$

几何意义：$\overrightarrow{AO}$ 在 $\overrightarrow{AB}$ 上的投影向量恰好是 $\overrightarrow{AD}$。同理 $\overrightarrow{AO}\cdot\overrightarrow{AC}=\frac12|\overrightarrow{AC}|^2$。

（2）由（1），$\overrightarrow{AO}\cdot\overrightarrow{AB}=\frac12\times4=2$，$\overrightarrow{AO}\cdot\overrightarrow{AC}=\frac12\times9=\frac92$。所以

$$\overrightarrow{AO}\cdot\overrightarrow{BC}=\overrightarrow{AO}\cdot\left(\overrightarrow{AC}-\overrightarrow{AB}\right)=\frac92-2=\frac52.$$

（3）先算 $\overrightarrow{AB}\cdot\overrightarrow{AC}=2\times3\times\cos60^\circ=3$。在 $\overrightarrow{AO}=x\overrightarrow{AB}+y\overrightarrow{AC}$ 两边分别与 $\overrightarrow{AB}$、$\overrightarrow{AC}$ 作数量积：

$$\overrightarrow{AO}\cdot\overrightarrow{AB}=x\overrightarrow{AB}^2+y\overrightarrow{AC}\cdot\overrightarrow{AB}\ \Longrightarrow\ 2=4x+3y,$$

$$\overrightarrow{AO}\cdot\overrightarrow{AC}=x\overrightarrow{AB}\cdot\overrightarrow{AC}+y\overrightarrow{AC}^2\ \Longrightarrow\ \frac92=3x+9y.$$

第一式乘 $3$ 得 $12x+9y=6$，减去第二式得 $9x=\frac32$，$x=\frac16$；代回得 $3y=2-\frac23=\frac43$，$y=\frac49$。

所以 $x=\frac16$，$y=\frac49$。

“在向量等式两边同时与某个向量作数量积”，是把一个向量方程变成数量方程的常用手段。
