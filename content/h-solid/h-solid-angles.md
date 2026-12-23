---
id: h-solid-angles
summary: 用“作、证、算”求异面直线所成角、线面角、二面角，用垂线段或等体积法求点到平面的距离。
---

# 直觉

平面上两条相交直线的夹角，拿量角器一量就知道。空间里的“角”却没这么直接：两条异面直线根本不相交；一根竹竿斜插在地里，它与地面“成多少度”；笔记本电脑的屏幕与键盘之间“张开多少度”。这些说法我们都听得懂，可是量角器该往哪儿放？

以笔记本电脑为例。沿着转轴的方向从正侧面看过去，屏幕和键盘各缩成一条线，这两条线的夹角就是开合的角度。换一个角度斜着看，或者随手在屏幕和键盘上各取一条线，量出来的数就不对了。可见关键是选对“截面”：它必须垂直于转轴。

空间角的处理办法是一致的：把它**转化成某个平面内两条相交直线的夹角**，再放进三角形里用勾股定理或余弦定理去算。异面直线靠平移，线面角靠射影，二面角靠垂直于棱的截面。距离也一样，点到平面的距离就是垂线段的长，难处在于找到垂足，或者想办法绕开它。

# 讲解

## 异面直线所成的角

把两条异面直线平移到相交，所得的锐角或直角就是它们所成的角 $\theta$，$0^\circ<\theta\le90^\circ$。

求法分三步：

1. **作**：平移其中一条（或两条），使它们相交。常用的平移手段有三角形的中位线、平行四边形的对边、把图形补成更大的长方体。
2. **证**：说明作出的角（或它的补角）就是所求的角。
3. **算**：把这个角放进三角形，用余弦定理求出余弦值。

如果算出的余弦值是负数，说明三角形里的那个角是钝角，异面直线所成的角是它的补角，余弦值取绝对值。

## 直线与平面所成的角

平面的一条斜线和它在平面上的射影所成的角，叫做这条直线与这个平面所成的角。直线与平面垂直时，规定所成的角是 $90^\circ$；直线与平面平行或在平面内时，规定为 $0^\circ$。所以线面角的范围是 $0^\circ\le\theta\le90^\circ$。

设 $P$ 是斜线上一点，$A$ 是斜足，$PO\perp$ 平面 $\alpha$ 于 $O$，则 $\angle PAO$ 就是线面角，并且

$$\sin\theta=\frac{PO}{PA}=\frac{\text{点 }P\text{ 到平面的距离}}{\text{斜线段 }PA\text{ 的长}}.$$

所以求线面角的关键是**找垂线**。垂足好找时，直接在直角三角形 $PAO$ 里算；垂足不好找时，可以先用别的办法（比如等体积法）求出点到平面的距离，再代入上面的式子，根本不需要知道垂足在哪儿。

线面角还有一个特点：它是斜线与平面内所有直线所成的角中**最小**的一个。

## 二面角

从一条直线出发的两个半平面组成二面角，以棱为 $l$、两个面为 $\alpha$、$\beta$ 的二面角记作 $\alpha\text{-}l\text{-}\beta$；也常用棱上两点和两个面内各一点来记，如二面角 $P\text{-}BD\text{-}A$。

```geo
点: a(2,0) b(7,0) c(9,2) d(4,2) e(2,3.5) f(4,5.5) O(3,1) A(6,1) B(3,3.5)
线段: a-b-c-d-a a-e-f-d O-A O-B
文字: (8,1.6) α
文字: (3.6,4.7) β
文字: (4.4,2.35) l
```

在棱上取一点 $O$，在两个半平面内分别作 $OA\perp l$，$OB\perp l$，$\angle AOB$ 叫二面角的**平面角**。它必须满足三条：顶点在棱上；两条边分别在两个面内；两条边都垂直于棱。由等角定理，平面角的大小与 $O$ 在棱上的位置无关。二面角的范围是 $0^\circ\le\theta\le180^\circ$，可以是钝角。

作平面角的常用方法：

- **定义法**：在棱上找一个合适的点，在两个面内分别作棱的垂线。两个面是有公共底边的等腰三角形时，取底边的中点最方便。
- **三垂线法**：在一个面内取一点 $P$，作 $PO$ 垂直于另一个面，垂足为 $O$；再作 $OH\perp l$ 于 $H$，连接 $PH$。由三垂线定理，$PH\perp l$，所以 $\angle PHO$ 是平面角。
- **射影面积法**：一个面内的图形面积为 $S$，它在另一个面内的射影面积为 $S'$，则锐二面角 $\theta$ 满足 $\cos\theta=\frac{S'}{S}$。两个面的交线没有画出来、平面角不好作时，这个办法很省事。

## 点到平面的距离

过点 $P$ 作平面 $\alpha$ 的垂线，垂足为 $O$，垂线段 $PO$ 的长叫做点 $P$ 到平面 $\alpha$ 的距离。它是 $P$ 与平面内各点连线中最短的。

- **直接法**：作出垂线段。垂线通常借助面面垂直得到：先找一个过 $P$ 且与 $\alpha$ 垂直的平面，在这个平面内作交线的垂线，由面面垂直的性质定理，它就垂直于 $\alpha$。
- **等体积法**：同一个三棱锥，换一个面当底，体积不变。设所求距离为 $d$，它是以 $\alpha$ 内某个三角形为底时的高，由 $\frac13S_{\text{底}}\cdot d=V$ 解出 $d$。好处是不用找垂足。
- **转移法**：直线与平面平行时，直线上各点到平面的距离相等，可以换一个好算的点。

直线与它平行的平面之间的距离、两个平行平面之间的距离，都归结为点到平面的距离。

## 书写的规矩

空间角和距离的解答题，不能只列算式。必须先把角或垂线段**作**出来，再**证**明它就是所求的角或距离（哪条线垂直于哪个面、哪个角是平面角），最后才是**算**。“一作、二证、三算”缺一不可，其中“证”这一步最容易被跳过。

# 例题

## 例 1：异面直线所成的角

长方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，$AB=AD=1$，$AA_1=2$。求异面直线 $A_1B$ 与 $AD_1$ 所成角的余弦值。

```geo
点: A(0,0) B(2.4,0) C(3.24,0.84) D(0.84,0.84) A1(0,4.8) B1(2.4,4.8) C1(3.24,5.64) D1(0.84,5.64)
线段: A-B-B1-A1-A B-C-C1-B1 A1-D1-C1 A1-B B-C1 A1-C1
虚线: A-D-C D-D1 A-D1
```

### 解

**作。** 连接 $BC_1$、$A_1C_1$。

**证。** $AB$ 与 $D_1C_1$ 平行且相等，所以四边形 $ABC_1D_1$ 是平行四边形，$AD_1\parallel BC_1$。于是 $\angle A_1BC_1$（或它的补角）就是 $A_1B$ 与 $AD_1$ 所成的角。

**算。** 在 $\triangle A_1BC_1$ 中，$A_1B=\sqrt{1^2+2^2}=\sqrt5$，$BC_1=\sqrt{1^2+2^2}=\sqrt5$，$A_1C_1=\sqrt{1^2+1^2}=\sqrt2$。由余弦定理，

$$\cos\angle A_1BC_1=\frac{5+5-2}{2\times\sqrt5\times\sqrt5}=\frac45.$$

余弦值为正，$\angle A_1BC_1$ 是锐角，所以所求余弦值为 $\frac45$。

## 例 2：直线与平面所成的角

在正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，求直线 $BC_1$ 与平面 $BB_1D_1D$ 所成的角。

```geo
点: A(0,0) B(4,0) C(5.4,1.4) D(1.4,1.4) A1(0,4) B1(4,4) C1(5.4,5.4) D1(1.4,5.4) O1(2.7,4.7)
线段: A-B-B1-A1-A B-C-C1-B1 A1-D1-C1 B-C1 B1-D1 A1-C1
虚线: A-D-C D-D1 B-D B-O1
```

### 解

$B$ 在平面 $BB_1D_1D$ 内，是斜足。要找射影，需要从 $C_1$ 向这个平面作垂线。

**作。** 连接 $A_1C_1$，交 $B_1D_1$ 于 $O_1$，连接 $BO_1$。

**证。** 正方形 $A_1B_1C_1D_1$ 的对角线互相垂直，所以 $C_1O_1\perp B_1D_1$。又 $BB_1\perp$ 平面 $A_1B_1C_1D_1$，所以 $BB_1\perp C_1O_1$。$B_1D_1$ 与 $BB_1$ 是平面 $BB_1D_1D$ 内的两条相交直线，所以 $C_1O_1\perp$ 平面 $BB_1D_1D$。

于是 $BO_1$ 是 $BC_1$ 在平面 $BB_1D_1D$ 内的射影，$\angle C_1BO_1$ 就是所求的线面角。

**算。** 设正方体的棱长为 $a$，则 $C_1O_1=\frac{\sqrt2}{2}a$，$BC_1=\sqrt2a$。在直角三角形 $C_1O_1B$ 中，

$$\sin\angle C_1BO_1=\frac{C_1O_1}{BC_1}=\frac12,$$

所以 $BC_1$ 与平面 $BB_1D_1D$ 所成的角是 $30^\circ$。

## 例 3：二面角

四棱锥 $P\text{-}ABCD$ 中，底面 $ABCD$ 是边长为 $2$ 的正方形，$PA\perp$ 底面 $ABCD$，$PA=2$。求二面角 $P\text{-}BD\text{-}A$ 的正切值。

```geo
点: A(1.4,1.4) B(0,0) C(4,0) D(5.4,1.4) P(1.4,5.4) O(2.7,0.7) H(2.27,2.27)
线段: P-B-C-D-P P-C
虚线: P-A A-B A-D A-C B-D P-O A-H
```

### 解

二面角的棱是 $BD$，两个面是平面 $PBD$ 和底面。

**作。** 连接 $AC$ 交 $BD$ 于 $O$，连接 $PO$。

**证。** 正方形的对角线互相垂直，$AO\perp BD$。$PA\perp$ 底面，所以 $AO$ 是斜线 $PO$ 在底面内的射影；$BD$ 在底面内且 $BD\perp AO$，由三垂线定理，$BD\perp PO$。

$AO$ 在底面内，$PO$ 在平面 $PBD$ 内，它们都垂直于棱 $BD$，所以 $\angle POA$ 是二面角 $P\text{-}BD\text{-}A$ 的平面角。

**算。** 在直角三角形 $PAO$ 中，$PA=2$，$AO=\frac12AC=\sqrt2$，所以

$$\tan\angle POA=\frac{PA}{AO}=\frac{2}{\sqrt2}=\sqrt2.$$

**用射影面积法检验。** $\triangle PBD$ 在底面内的射影是 $\triangle ABD$，面积为 $2$；$\triangle PBD$ 三边都是 $2\sqrt2$，面积为 $\frac{\sqrt3}{4}\times8=2\sqrt3$。所以 $\cos\theta=\frac{2}{2\sqrt3}=\frac{\sqrt3}{3}$，对应的正切值正是 $\sqrt2$。

## 例 4：点到平面的距离

条件同例 3：四棱锥 $P\text{-}ABCD$ 的底面是边长为 $2$ 的正方形，$PA\perp$ 底面 $ABCD$，$PA=2$。求点 $A$ 到平面 $PBD$ 的距离。

### 解

**方法一：等体积法。** 把三棱锥 $P\text{-}ABD$ 看成以 $\triangle ABD$ 为底、$PA$ 为高：

$$V=\frac13\times\left(\frac12\times2\times2\right)\times2=\frac43.$$

再把它看成以 $\triangle PBD$ 为底、所求距离 $d$ 为高。$PB=PD=BD=2\sqrt2$，$\triangle PBD$ 是等边三角形，面积为 $2\sqrt3$。于是

$$\frac13\times2\sqrt3\times d=\frac43,\qquad d=\frac{2}{\sqrt3}=\frac{2\sqrt3}{3}.$$

**方法二：直接作垂线（见例 3 的图）。** 设 $O$ 是 $AC$ 与 $BD$ 的交点。由例 3，$BD\perp AO$，$BD\perp PO$，所以 $BD\perp$ 平面 $PAO$，从而平面 $PBD\perp$ 平面 $PAO$，交线是 $PO$。

在平面 $PAO$ 内作 $AH\perp PO$ 于 $H$。由面面垂直的性质定理，$AH\perp$ 平面 $PBD$，$AH$ 的长就是所求的距离。

在直角三角形 $PAO$ 中，$PA=2$，$AO=\sqrt2$，$PO=\sqrt6$，斜边上的高

$$AH=\frac{PA\cdot AO}{PO}=\frac{2\sqrt2}{\sqrt6}=\frac{2\sqrt3}{3}.$$

两种方法结果一致。有了这个距离，还能顺手求线面角：$AB$ 与平面 $PBD$ 所成角的正弦值为 $\frac{d}{AB}=\frac{\sqrt3}{3}$。

# 易错点

- 求异面直线所成的角时，在三角形里算出钝角（余弦为负）就直接作答。异面直线所成的角不超过 $90^\circ$，应取补角，余弦值取绝对值。
- 把斜线与平面内随便一条直线的夹角当成线面角。线面角是斜线与它的**射影**所成的角，没有找到垂线就谈不上射影。
- 作二面角的平面角时，两条边没有都垂直于棱。随手连出来的角，即使顶点在棱上、两边在两个面内，也不是平面角。
- 三种角的范围记混：异面直线所成的角在 $(0^\circ,90^\circ]$，线面角在 $[0^\circ,90^\circ]$，二面角在 $[0^\circ,180^\circ]$。只有二面角可以是钝角，要结合图形判断它是锐角还是钝角。
- 等体积法里底面与高不配套：以哪个面为底，高就必须是对面的顶点到这个面的距离。

# 题库

## [choice] 难度1
直线与平面所成的角 $\theta$ 的取值范围是

- ( ) $0^\circ<\theta<90^\circ$
- ( ) $0^\circ<\theta\le90^\circ$
- (x) $0^\circ\le\theta\le90^\circ$
- ( ) $0^\circ\le\theta\le180^\circ$

### 解析
直线与平面平行或直线在平面内时，所成的角规定为 $0^\circ$；垂直时为 $90^\circ$；斜线与平面所成的角是锐角。所以范围是 $0^\circ\le\theta\le90^\circ$。$0^\circ<\theta\le90^\circ$ 是异面直线所成角的范围，$0^\circ\le\theta\le180^\circ$ 是二面角的范围。

## [tf] 难度1
两条异面直线所成的角可以是钝角。

= 错

### 解析
异面直线所成的角定义为平移后两条相交直线所成的**锐角或直角**，范围是 $0^\circ<\theta\le90^\circ$。在三角形中算出钝角时，要取它的补角。

## [tf] 难度1
二面角的平面角的两条边都必须垂直于二面角的棱。

= 对

### 解析
平面角的定义有三个要求：顶点在棱上，两边分别在两个半平面内，两边都垂直于棱。正因为都垂直于棱，它的大小才与顶点的位置无关。

## [fill] 难度2
点 $P$ 在平面 $\alpha$ 外，$P$ 到平面 $\alpha$ 的距离为 $3$。$A$ 是平面 $\alpha$ 内一点，$PA=6$。则直线 $PA$ 与平面 $\alpha$ 所成的角是 ____ 度。

= 30

### 解析
设 $PO\perp\alpha$ 于 $O$，则 $PO=3$，$\angle PAO$ 是线面角。在直角三角形 $PAO$ 中，$\sin\angle PAO=\frac{PO}{PA}=\frac36=\frac12$，所以所成的角是 $30^\circ$。注意对边比斜边是正弦，如果当成余弦会得到 $60^\circ$。

## [choice] 难度2
在正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，体对角线 $AC_1$ 与底面 $ABCD$ 所成角的正切值是

- ( ) $\frac{\sqrt3}{3}$
- (x) $\frac{\sqrt2}{2}$
- ( ) $\sqrt2$
- ( ) $\frac{\sqrt6}{3}$

### 解析
$CC_1\perp$ 底面，所以 $AC$ 是 $AC_1$ 在底面内的射影，$\angle C_1AC$ 是线面角。设棱长为 $1$，$CC_1=1$，$AC=\sqrt2$，$\tan\angle C_1AC=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$。$\frac{\sqrt3}{3}$ 和 $\frac{\sqrt6}{3}$ 分别是这个角的正弦值和余弦值；$\sqrt2$ 是把比值写反了。

## [choice] 难度2
在正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，平面 $ABC_1D_1$ 与底面 $ABCD$ 所成的锐二面角的大小是

- ( ) $30^\circ$
- (x) $45^\circ$
- ( ) $60^\circ$
- ( ) $90^\circ$

### 解析
两个平面的交线是 $AB$。$AB\perp$ 平面 $ADD_1A_1$，所以 $AB\perp AD$，$AB\perp AD_1$。$AD$ 在底面内，$AD_1$ 在平面 $ABC_1D_1$ 内，都垂直于棱 $AB$，所以 $\angle D_1AD$ 是平面角。$ADD_1A_1$ 是正方形，$\angle D_1AD=45^\circ$。

## [choice] 难度3
正四棱锥的底面边长为 $2$，高为 $\sqrt3$，则它的侧面与底面所成的二面角的大小是

- ( ) $30^\circ$
- ( ) $45^\circ$
- (x) $60^\circ$
- ( ) $90^\circ$

### 解析
设顶点为 $P$，底面中心为 $O$，$M$ 是底面一条边 $BC$ 的中点。$PB=PC$，所以 $PM\perp BC$；$OB=OC$，所以 $OM\perp BC$。$\angle PMO$ 是侧面 $PBC$ 与底面所成二面角的平面角。$PO\perp$ 底面，$PO=\sqrt3$，$OM=1$，$\tan\angle PMO=\sqrt3$，所以二面角为 $60^\circ$。注意用的是中心到边的距离 $OM=1$，不是中心到顶点的距离 $\sqrt2$。

## [choice] 难度3
空间四边形 $ABCD$ 中，$AD=BC=2$，$E$、$F$ 分别是 $AB$、$CD$ 的中点，$EF=\sqrt3$。则异面直线 $AD$ 与 $BC$ 所成的角是

- ( ) $30^\circ$
- (x) $60^\circ$
- ( ) $90^\circ$
- ( ) $120^\circ$

### 解析
取 $AC$ 的中点 $G$，连接 $EG$、$FG$。$EG$ 是 $\triangle ABC$ 的中位线，$EG\parallel BC$，$EG=1$；$FG$ 是 $\triangle ACD$ 的中位线，$FG\parallel AD$，$FG=1$。所以 $\angle EGF$ 或它的补角就是 $AD$ 与 $BC$ 所成的角。

在 $\triangle EGF$ 中，$\cos\angle EGF=\frac{1+1-3}{2\times1\times1}=-\frac12$，$\angle EGF=120^\circ$。异面直线所成的角不能是钝角，取补角，得 $60^\circ$。选 $120^\circ$ 就是忘了这一步。

## [choice] 难度3
在正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，$M$、$N$ 分别是 $CD$、$CC_1$ 的中点，则异面直线 $A_1M$ 与 $DN$ 所成的角是

- ( ) $30^\circ$
- ( ) $45^\circ$
- ( ) $60^\circ$
- (x) $90^\circ$

### 解析
先在正方形 $CDD_1C_1$ 内看：直角三角形 $D_1DM$ 与 $DCN$ 中，$D_1D=DC$，$DM=CN$，两个三角形全等，$\angle DD_1M=\angle CDN$。于是 $\angle CDN+\angle D_1MD=\angle DD_1M+\angle D_1MD=90^\circ$，所以 $D_1M\perp DN$。

$A_1D_1\perp$ 平面 $CDD_1C_1$，所以 $D_1M$ 是斜线 $A_1M$ 在这个平面内的射影。$DN$ 在这个平面内且垂直于射影 $D_1M$，由三垂线定理，$DN\perp A_1M$，所成的角是 $90^\circ$。

## [choice] 难度3
正四面体（四个面都是正三角形）相邻两个面所成二面角的余弦值是

- (x) $\frac13$
- ( ) $\frac12$
- ( ) $\frac{\sqrt3}{3}$
- ( ) $\frac23$

### 解析
设正四面体 $ABCD$ 的棱长为 $a$，取 $BC$ 的中点 $M$。$\triangle ABC$、$\triangle DBC$ 都是正三角形，$AM\perp BC$，$DM\perp BC$，所以 $\angle AMD$ 是二面角 $A\text{-}BC\text{-}D$ 的平面角。$AM=DM=\frac{\sqrt3}{2}a$，$AD=a$，由余弦定理

$$\cos\angle AMD=\frac{\frac34a^2+\frac34a^2-a^2}{2\times\frac34a^2}=\frac13.$$

这个角约为 $70.5^\circ$，并不是 $60^\circ$。

## [fill] 难度3
三棱锥 $P\text{-}ABC$ 中，$PA$、$PB$、$PC$ 两两垂直，$PA=PB=3$，$PC=6$。则点 $P$ 到平面 $ABC$ 的距离是 ____

= 2

### 解析
用等体积法。以 $\triangle PAB$ 为底、$PC$ 为高，$V=\frac13\times\left(\frac12\times3\times3\right)\times6=9$。

再算 $\triangle ABC$ 的面积：$AB=3\sqrt2$，$AC=BC=\sqrt{9+36}=3\sqrt5$。等腰三角形 $ABC$ 底边 $AB$ 上的高为 $\sqrt{45-\frac{9}{2}}=\frac{9}{\sqrt2}$，面积为 $\frac12\times3\sqrt2\times\frac{9}{\sqrt2}=\frac{27}{2}$。

设所求距离为 $d$，则 $\frac13\times\frac{27}{2}\times d=9$，解得 $d=2$。

## [multi] 难度3
下列说法正确的有

- (x) 斜线与平面所成的角，是这条斜线与平面内所有直线所成的角中最小的
- ( ) 二面角的平面角的大小，与它的顶点在棱上的位置有关
- (x) 若直线 $l\perp$ 平面 $\alpha$，则 $l$ 与 $\alpha$ 所成的角是 $90^\circ$
- ( ) 若直线 $a$、$b$ 与平面 $\alpha$ 所成的角相等，则 $a\parallel b$

### 解析
“线面角是斜线与平面内所有直线所成角中最小的”是线面角的最小性；直线与平面垂直时所成的角是 $90^\circ$，是定义里的规定。这两个说法正确。

平面角的大小与顶点位置无关：在棱上换一个顶点，新的平面角的两边与原来的两边分别平行且方向相同，由等角定理，两个角相等。与同一个平面所成的角相等的两条直线也不一定平行：圆锥的每一条母线与底面所成的角都相等，但它们相交于顶点。

## [choice] 难度4
在正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，直线 $BB_1$ 与平面 $ACD_1$ 所成角的正弦值是

- ( ) $\frac13$
- (x) $\frac{\sqrt3}{3}$
- ( ) $\frac{\sqrt2}{2}$
- ( ) $\frac{\sqrt6}{3}$

### 解析
$BB_1\parallel DD_1$，所以只需求 $DD_1$ 与平面 $ACD_1$ 所成的角。$D_1$ 在平面内，是斜足；设 $D$ 到平面 $ACD_1$ 的距离为 $d$，则所求正弦值为 $\frac{d}{DD_1}$。

设棱长为 $1$，用等体积法求 $d$。三棱锥 $D_1\text{-}ACD$ 的体积为 $\frac13\times\frac12\times1=\frac16$。$\triangle ACD_1$ 的三边都是面对角线 $\sqrt2$，面积为 $\frac{\sqrt3}{4}\times2=\frac{\sqrt3}{2}$。由 $\frac13\times\frac{\sqrt3}{2}\times d=\frac16$ 得 $d=\frac{\sqrt3}{3}$。

所以正弦值为 $\frac{\sqrt3}{3}$。$\frac{\sqrt6}{3}$ 是这个角的余弦值。这道题的垂足不容易确定，等体积法正好绕开了它。

## [fill] 难度4
二面角 $\alpha\text{-}l\text{-}\beta$ 的大小为 $120^\circ$，$A$、$B$ 是棱 $l$ 上的两点，$AB=1$。线段 $AC$ 在半平面 $\alpha$ 内，线段 $BD$ 在半平面 $\beta$ 内，且 $AC\perp l$，$BD\perp l$，$AC=BD=1$。则 $CD=$ ____

= 2

### 解析
在半平面 $\beta$ 内过 $A$ 作 $AE$，使 $AE$ 与 $BD$ 平行、同向且相等，则四边形 $ABDE$ 是平行四边形（实际上是矩形），$ED\parallel AB$，$ED=AB=1$，$AE=1$。

$AE\perp l$，$AC\perp l$，所以 $\angle CAE$ 是二面角的平面角，$\angle CAE=120^\circ$。在 $\triangle CAE$ 中，由余弦定理

$$CE^2=1+1-2\times1\times1\times\cos120^\circ=3.$$

又 $l\perp AC$，$l\perp AE$，所以 $l\perp$ 平面 $CAE$；$ED\parallel l$，所以 $ED\perp$ 平面 $CAE$，$ED\perp CE$。在直角三角形 $CED$ 中，

$$CD=\sqrt{CE^2+ED^2}=\sqrt{3+1}=2.$$

如果二面角是 $60^\circ$，同样的算法会得到 $\sqrt2$，可见 $\cos120^\circ$ 的负号不能丢。

## [open] 难度4
三棱锥 $P\text{-}ABC$ 中，$PA\perp$ 平面 $ABC$，$AB\perp BC$，$PA=AB=BC=2$。求：

（1）直线 $PC$ 与平面 $PAB$ 所成角的正切值；

（2）点 $A$ 到平面 $PBC$ 的距离；

（3）二面角 $A\text{-}PC\text{-}B$ 的大小。

### 解析
先准备一个结论：$PA\perp$ 平面 $ABC$，所以 $PA\perp BC$；又 $AB\perp BC$，$PA$ 与 $AB$ 相交，所以 $BC\perp$ 平面 $PAB$。

（1）由 $BC\perp$ 平面 $PAB$ 知，$PB$ 是 $PC$ 在平面 $PAB$ 内的射影，$\angle CPB$ 是所求的线面角。$PB=\sqrt{PA^2+AB^2}=2\sqrt2$，$BC=2$，且 $BC\perp PB$，所以

$$\tan\angle CPB=\frac{BC}{PB}=\frac{2}{2\sqrt2}=\frac{\sqrt2}{2}.$$

（2）取 $PB$ 的中点 $H$，连接 $AH$。$PA=AB$，所以 $AH\perp PB$。又 $BC\perp$ 平面 $PAB$，$AH\subset$ 平面 $PAB$，所以 $BC\perp AH$。$PB$ 与 $BC$ 是平面 $PBC$ 内的两条相交直线，所以 $AH\perp$ 平面 $PBC$，$AH$ 的长就是所求距离。

等腰直角三角形 $PAB$ 的斜边 $PB=2\sqrt2$，斜边上的中线 $AH=\sqrt2$。所以点 $A$ 到平面 $PBC$ 的距离为 $\sqrt2$。

（3）用三垂线法。由（2），$AH\perp$ 平面 $PBC$。在平面 $PBC$ 内作 $HK\perp PC$ 于 $K$，连接 $AK$。$HK$ 是斜线 $AK$ 在平面 $PBC$ 内的射影，$PC\perp HK$，由三垂线定理，$PC\perp AK$。

$AK$ 在平面 $APC$ 内，$HK$ 在平面 $BPC$ 内，都垂直于棱 $PC$，所以 $\angle AKH$ 是二面角 $A\text{-}PC\text{-}B$ 的平面角。

在直角三角形 $PAC$ 中，$PA=2$，$AC=2\sqrt2$，$PC=2\sqrt3$，斜边上的高 $AK=\frac{2\times2\sqrt2}{2\sqrt3}=\frac{2\sqrt6}{3}$。

$AH\perp$ 平面 $PBC$，所以 $AH\perp HK$。在直角三角形 $AHK$ 中，

$$\sin\angle AKH=\frac{AH}{AK}=\frac{\sqrt2}{\frac{2\sqrt6}{3}}=\frac{\sqrt3}{2},$$

所以二面角 $A\text{-}PC\text{-}B$ 的大小为 $60^\circ$。

## [open] 难度5
$PO\perp$ 平面 $\alpha$，垂足为 $O$；$A$ 是 $\alpha$ 内不同于 $O$ 的一点；$m$ 是 $\alpha$ 内过点 $A$ 的一条直线，它与直线 $AO$ 所成的角为 $\theta_2$（$0^\circ<\theta_2<90^\circ$）。记斜线 $PA$ 与平面 $\alpha$ 所成的角为 $\theta_1$，$PA$ 与 $m$ 所成的角为 $\theta$。

求证：$\cos\theta=\cos\theta_1\cos\theta_2$，并由此说明 $\theta>\theta_1$。

### 解析
过 $O$ 在平面 $\alpha$ 内作 $OB\perp m$ 于 $B$，连接 $PB$。因为 $0^\circ<\theta_2<90^\circ$，$B$ 与 $A$、$O$ 都不重合，$\triangle OBA$ 是以 $B$ 为直角顶点的直角三角形，$\angle OAB=\theta_2$。

$PO\perp\alpha$，所以 $OB$ 是斜线 $PB$ 在 $\alpha$ 内的射影。$m$ 在 $\alpha$ 内且 $m\perp OB$，由三垂线定理，$m\perp PB$。所以 $\triangle PBA$ 也是以 $B$ 为直角顶点的直角三角形，$\angle PAB$ 是锐角，它就是 $PA$ 与 $m$ 所成的角 $\theta$。

$AO$ 是 $PA$ 在 $\alpha$ 内的射影，$\angle PAO=\theta_1$，$\triangle POA$ 是以 $O$ 为直角顶点的直角三角形。

在这三个直角三角形中分别有

$$\cos\theta=\frac{AB}{PA},\qquad\cos\theta_1=\frac{AO}{PA},\qquad\cos\theta_2=\frac{AB}{AO}.$$

所以

$$\cos\theta_1\cos\theta_2=\frac{AO}{PA}\cdot\frac{AB}{AO}=\frac{AB}{PA}=\cos\theta.$$

因为 $0^\circ<\theta_2<90^\circ$，$0<\cos\theta_2<1$，所以 $\cos\theta<\cos\theta_1$。$\theta$ 与 $\theta_1$ 都是锐角，余弦值越小角越大，因此 $\theta>\theta_1$。

再看 $m\perp AO$ 的情形：由三垂线定理，$m\perp PA$，$\theta=90^\circ$，也大于锐角 $\theta_1$。这说明：斜线与平面内过斜足的其他直线（射影 $AO$ 除外）所成的角，都比线面角大。平面内不过斜足的直线，平移到过斜足后所成的角不变，结论同样成立。所以线面角是斜线与平面内所有直线所成角中最小的。
