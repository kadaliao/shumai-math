---
id: h-solid-perp
summary: 掌握线面垂直、面面垂直的判定与性质和三垂线定理，会在线线、线面、面面垂直之间互相转化。
---

# 直觉

操场上的旗杆应该与地面垂直。怎么检查它立得直不直？站在正前方看，旗杆不向左右歪；再绕到侧面看，旗杆也不向前后歪。只从一个方向看是不够的：旗杆可能正朝着你倾斜，从你的位置看上去仍然是“直”的。两个方向都不歪，才是真的直。

再做一个折纸实验：拿一张三角形纸片 $ABC$，过顶点 $A$ 折出一条折痕 $AD$（$D$ 在边 $BC$ 上），然后把纸片立在桌面上，让 $BD$、$DC$ 两段都贴着桌面。试几次就会发现，只有当折痕 $AD$ 是 $BC$ 边上的高时，折痕才与桌面垂直。这时 $AD\perp BD$，$AD\perp DC$，而 $BD$、$DC$ 是桌面内的两条相交直线。

按定义，直线与平面垂直是指它和平面内的**每一条**直线都垂直，这有无数条，没法逐一检查。上面两件事说的是同一个道理：只要与平面内两条**相交**直线垂直就够了。垂直关系和平行关系一样，也是在线线、线面、面面之间来回转化的。

# 讲解

## 直线与平面垂直

空间中两条直线所成的角是直角时，就说它们互相垂直，不管它们相交还是异面。

**定义**　如果直线 $l$ 与平面 $\alpha$ 内的任意一条直线都垂直，就说直线 $l$ 与平面 $\alpha$ 垂直，记作 $l\perp\alpha$。$l$ 叫平面 $\alpha$ 的垂线，它们唯一的公共点叫垂足。

定义反过来用，就是最常用的一条性质：

$$l\perp\alpha,\quad a\subset\alpha\ \Longrightarrow\ l\perp a.$$

**判定定理**　如果一条直线与一个平面内的两条相交直线垂直，那么该直线与此平面垂直。

$$l\perp a,\quad l\perp b,\quad a\subset\alpha,\quad b\subset\alpha,\quad a\cap b=P\ \Longrightarrow\ l\perp\alpha.$$

“相交”不能少。如果 $a\parallel b$，那么与 $a$ 垂直的直线自动与 $b$ 垂直，第二个条件没有提供新的信息，$l$ 完全可以斜着甚至躺在平面内。这个定理的严格证明等学了空间向量会很简洁：平面内任何一条直线的方向都可以用 $a$、$b$ 的方向“组合”出来。

**性质定理**　垂直于同一个平面的两条直线平行。

$$a\perp\alpha,\quad b\perp\alpha\ \Longrightarrow\ a\parallel b.$$

还有几条常用的结论：

- 两条平行直线中的一条垂直于一个平面，另一条也垂直于这个平面；
- 一条直线垂直于两个平行平面中的一个，也垂直于另一个；
- 过一点有且只有一条直线与已知平面垂直。

## 斜线、射影与三垂线定理

过平面 $\alpha$ 外一点 $P$ 向平面引垂线，垂足为 $O$，线段 $PO$ 叫垂线段，它的长就是点 $P$ 到平面 $\alpha$ 的距离。过 $P$ 再引一条与平面相交但不垂直的直线，交平面于 $A$，直线 $PA$ 叫平面的**斜线**，$A$ 叫斜足，直线 $OA$ 叫斜线 $PA$ 在平面 $\alpha$ 内的**射影**。

```geo
点: p(0,0) q(7.5,0) r(8.91,1.41) s(1.41,1.41) P(2.88,4.08) O(2.88,0.88) A(5.35,0.35) m(4.67,0.07) n(6.38,0.78)
线段: p-q-r-s-p P-O P-A O-A m-n
直角: P-O-A
直角: O-A-n
文字: (6.7,0.95) a
文字: (0.9,0.3) α
```

**三垂线定理**　平面内的一条直线，如果与这个平面的一条斜线在该平面内的射影垂直，那么它也与这条斜线垂直。

$$PO\perp\alpha,\quad a\subset\alpha,\quad a\perp OA\ \Longrightarrow\ a\perp PA.$$

证明只有三步：$PO\perp\alpha$，$a\subset\alpha$，所以 $PO\perp a$；又 $a\perp OA$，而 $PO$ 与 $OA$ 相交于 $O$，所以 $a\perp$ 平面 $POA$；$PA$ 在平面 $POA$ 内，所以 $a\perp PA$。

**逆定理**　平面内的一条直线，如果与这个平面的一条斜线垂直，那么它也与这条斜线的射影垂直。（证明完全类似。）

名字里的“三垂线”指的是三个垂直关系：垂线 $PO\perp\alpha$，直线 $a\perp$ 射影 $OA$，直线 $a\perp$ 斜线 $PA$。它的用处是把空间里一条“斜着的线”的垂直问题，搬到平面内去判断。例如正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，体对角线 $A_1C$ 在底面内的射影是 $AC$，而 $BD\perp AC$，所以 $BD\perp A_1C$。

使用时要认准三样东西：哪个平面、斜线在这个平面内的射影是谁、那条直线是否在这个平面内。

## 平面与平面垂直

从一条直线出发的两个半平面所组成的图形叫**二面角**，这条直线叫二面角的棱。在棱上任取一点，在两个半平面内分别作垂直于棱的射线，这两条射线所成的角叫二面角的**平面角**。平面角是直角的二面角叫直二面角。（二面角大小的计算放在下一个知识点。）

**定义**　两个平面相交，如果它们所成的二面角是直二面角，就说这两个平面互相垂直，记作 $\alpha\perp\beta$。

**判定定理**　如果一个平面过另一个平面的垂线，那么这两个平面垂直。

$$l\perp\alpha,\quad l\subset\beta\ \Longrightarrow\ \alpha\perp\beta.$$

砌墙时用铅垂线来校正，就是让墙面经过地面的垂线。要证面面垂直，就在其中一个平面内找另一个平面的垂线。

**性质定理**　两个平面垂直，如果一个平面内有一条直线垂直于这两个平面的交线，那么这条直线与另一个平面垂直。

$$\alpha\perp\beta,\quad \alpha\cap\beta=l,\quad a\subset\alpha,\quad a\perp l\ \Longrightarrow\ a\perp\beta.$$

题目里一旦出现“平面 $\alpha\perp$ 平面 $\beta$”，通常的处理就是：在一个平面内作（或找）交线的垂线，立刻得到一条线面垂直。注意两个条件：直线在其中一个平面**内**，并且垂直于**交线**。

## 三种垂直的转化

$$\text{线线垂直}\ \rightleftarrows\ \text{线面垂直}\ \rightleftarrows\ \text{面面垂直}$$

| 从 | 到 | 依据 |
| --- | --- | --- |
| 线线垂直 | 线面垂直 | 线面垂直的判定定理（两条相交直线） |
| 线面垂直 | 线线垂直 | 线面垂直的定义 |
| 线面垂直 | 面面垂直 | 面面垂直的判定定理 |
| 面面垂直 | 线面垂直 | 面面垂直的性质定理（面内垂直于交线） |

线面垂直是枢纽：证线线垂直，常常先证其中一条垂直于另一条所在的某个平面；证面面垂直，也要先找到一条线面垂直。

## 最初的线线垂直从哪里来

一连串推理总要有起点。常见的来源有：

- **平面图形里的垂直**：等腰三角形底边上的中线（三线合一）；菱形、正方形的对角线；矩形的邻边；三边满足勾股定理的逆定理；直径所对的圆周角。
- **已知的线面垂直**：题目给出“$PA\perp$ 底面”，$PA$ 就垂直于底面内的所有直线。
- **平行线的传递**：$a\perp b$，$b\parallel c$，则 $a\perp c$。

# 例题

## 例 1：线线垂直与线面垂直的转化

四棱锥 $P\text{-}ABCD$ 中，底面 $ABCD$ 是正方形，$PA\perp$ 底面 $ABCD$。求证：$BD\perp PC$。

```geo
点: A(1.4,1.4) B(0,0) C(4,0) D(5.4,1.4) P(1.4,5.2)
线段: P-B-C-D-P P-C
虚线: P-A A-B A-D A-C B-D
```

### 解

$BD$ 与 $PC$ 是异面直线，直接证垂直无从下手。把目标换成：证明 $BD$ 垂直于 $PC$ 所在的某个平面。$PC$ 在平面 $PAC$ 内，就证 $BD\perp$ 平面 $PAC$。

因为 $PA\perp$ 底面 $ABCD$，$BD\subset$ 底面 $ABCD$，所以 $PA\perp BD$。

因为 $ABCD$ 是正方形，所以 $AC\perp BD$。

$PA$ 与 $AC$ 是平面 $PAC$ 内的两条相交直线（交于 $A$），所以 $BD\perp$ 平面 $PAC$。

又 $PC\subset$ 平面 $PAC$，所以 $BD\perp PC$。

**用三垂线定理看**：$PA\perp$ 底面，所以 $PC$ 是底面的斜线，$AC$ 是它在底面内的射影。$BD$ 在底面内且 $BD\perp AC$，所以 $BD\perp PC$。上面的证明其实就是把三垂线定理的证明重写了一遍。

## 例 2：用三垂线定理证明线面垂直

在正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，求证：$A_1C\perp$ 平面 $BDC_1$。

```geo
点: A(0,0) B(4,0) C(5.4,1.4) D(1.4,1.4) A1(0,4) B1(4,4) C1(5.4,5.4) D1(1.4,5.4)
线段: A-B-B1-A1-A B-C-C1-B1 A1-D1-C1 B-C1
虚线: A-D-C D-D1 A1-C B-D D-C1 A-C B1-C
```

### 解

要在平面 $BDC_1$ 内找两条相交直线都与 $A_1C$ 垂直。取 $BD$ 和 $BC_1$。

**$A_1C\perp BD$。** $AA_1\perp$ 底面 $ABCD$，所以 $AC$ 是斜线 $A_1C$ 在底面内的射影。$BD$ 在底面内，且正方形的对角线互相垂直，$BD\perp AC$。由三垂线定理，$BD\perp A_1C$。

**$A_1C\perp BC_1$。** $A_1B_1\perp$ 平面 $BCC_1B_1$，所以 $B_1C$ 是斜线 $A_1C$ 在平面 $BCC_1B_1$ 内的射影。$BC_1$ 在这个平面内，且 $BC_1\perp B_1C$（正方形 $BCC_1B_1$ 的对角线）。由三垂线定理，$BC_1\perp A_1C$。

$BD$ 与 $BC_1$ 是平面 $BDC_1$ 内的两条相交直线，所以 $A_1C\perp$ 平面 $BDC_1$。

同一条斜线 $A_1C$，换一个平面就有不同的射影，三垂线定理可以反复使用。

## 例 3：证明面面垂直

$AB$ 是圆 $O$ 的直径，$C$ 是圆周上不同于 $A$、$B$ 的一点，$PA$ 垂直于圆 $O$ 所在的平面。求证：平面 $PAC\perp$ 平面 $PBC$。

```geo
点: P(0,4.2) A(0,1) B(5,1) C(3.5,0)
线段: P-A-C-B-P P-C
虚线: A-B
```

### 解

要证面面垂直，就在一个平面内找另一个平面的垂线。两个平面的交线是 $PC$，观察图形，$BC$ 有希望垂直于平面 $PAC$。

因为 $AB$ 是圆的直径，$C$ 在圆周上，所以 $\angle ACB=90^\circ$，即 $BC\perp AC$。

因为 $PA\perp$ 平面 $ABC$，$BC\subset$ 平面 $ABC$，所以 $PA\perp BC$。

$AC$ 与 $PA$ 是平面 $PAC$ 内的两条相交直线，所以 $BC\perp$ 平面 $PAC$。

又 $BC\subset$ 平面 $PBC$，所以平面 $PBC\perp$ 平面 $PAC$。

顺便可以看到：$BC\perp$ 平面 $PAC$ 还给出 $BC\perp PC$，所以三棱锥 $P\text{-}ABC$ 的四个面全是直角三角形。

## 例 4：面面垂直的性质

四棱锥 $P\text{-}ABCD$ 中，底面 $ABCD$ 是边长为 $2$ 的正方形，侧面 $PAD$ 是正三角形，且平面 $PAD\perp$ 平面 $ABCD$。$E$ 是 $AD$ 的中点。

（1）求证：$PE\perp$ 平面 $ABCD$；（2）求 $PB$ 的长；（3）求证：平面 $PAB\perp$ 平面 $PAD$。

```geo
点: A(0,0) B(4,0) C(5.4,1.4) D(1.4,1.4) P(0.7,4.16) E(0.7,0.7)
线段: P-A-B-C-P P-B
虚线: A-D-C P-D P-E E-B
直角: P-E-D
```

### 解

（1）$\triangle PAD$ 是正三角形，$E$ 是 $AD$ 的中点，所以 $PE\perp AD$。

平面 $PAD\perp$ 平面 $ABCD$，交线是 $AD$；$PE$ 在平面 $PAD$ 内，且垂直于交线 $AD$。由面面垂直的性质定理，$PE\perp$ 平面 $ABCD$。

（2）连接 $EB$。由（1），$PE\perp EB$，所以 $\triangle PEB$ 是直角三角形。

正三角形 $PAD$ 的边长为 $2$，高 $PE=\sqrt3$。在直角三角形 $ABE$ 中，$AE=1$，$AB=2$，$EB=\sqrt{1+4}=\sqrt5$。所以

$$PB=\sqrt{PE^2+EB^2}=\sqrt{3+5}=2\sqrt2.$$

（3）平面 $PAD\perp$ 平面 $ABCD$，交线是 $AD$；$AB$ 在平面 $ABCD$ 内，且 $AB\perp AD$。由面面垂直的性质定理，$AB\perp$ 平面 $PAD$。

又 $AB\subset$ 平面 $PAB$，所以平面 $PAB\perp$ 平面 $PAD$。

同一个面面垂直的条件，在两个平面内各用一次性质定理，分别得到了 $PE\perp$ 底面和 $AB\perp$ 侧面。

# 易错点

- 证线面垂直时，只证了直线与平面内的一条直线垂直，或者证了与两条**平行**直线垂直。判定定理要的是两条相交直线，书写时要写明“相交”。
- 以为“垂直于平面内的无数条直线”就是垂直于平面。平面内与某条直线平行的直线有无数条，一条斜线完全可以同时垂直于它们。
- 用面面垂直的性质定理时丢条件。$\alpha\perp\beta$ 并不表示 $\alpha$ 内的每一条直线都垂直于 $\beta$；必须是 $\alpha$ 内垂直于**交线**的直线才行。
- 把平面几何的结论直接搬到空间。“垂直于同一条直线的两条直线平行”“垂直于同一个平面的两个平面平行”在空间里都不成立，看看墙角就知道。
- 用三垂线定理时找错射影，或者忽略了“那条直线必须在平面内”这个前提。先确定垂线和垂足，再确定射影。

# 题库

## [tf] 难度1
如果一条直线垂直于一个平面内的无数条直线，那么这条直线垂直于这个平面。

= 错

### 解析
如果这无数条直线互相平行，就推不出线面垂直。例如正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，$A_1B$ 与底面内所有平行于 $AD$ 的直线都垂直（因为 $AD\perp$ 平面 $ABB_1A_1$），但 $A_1B$ 与底面并不垂直。判定定理要求的是两条**相交**直线。

## [tf] 难度1
垂直于同一个平面的两条直线互相平行。

= 对

### 解析
这是线面垂直的性质定理：$a\perp\alpha$，$b\perp\alpha\Rightarrow a\parallel b$。比如教室里的几根立柱都垂直于地面，它们互相平行。

## [choice] 难度2
已知直线 $l$ 与 $\triangle ABC$ 的两边 $AB$、$AC$ 都垂直，则直线 $l$ 与边 $BC$ 所在的直线

- (x) 一定垂直
- ( ) 一定平行
- ( ) 一定异面
- ( ) 可能垂直，也可能不垂直

### 解析
$AB$、$AC$ 是平面 $ABC$ 内的两条相交直线，$l$ 与它们都垂直，所以 $l\perp$ 平面 $ABC$。$BC$ 在平面 $ABC$ 内，由线面垂直的定义，$l\perp BC$。它们可能相交（$l$ 的垂足恰在直线 $BC$ 上），也可能异面，所以“一定异面”不对。

## [tf] 难度2
垂直于同一个平面的两个平面互相平行。

= 错

### 解析
教室里相邻的两面墙都垂直于地面，但它们相交。垂直于同一个平面的两个平面可以平行，也可以相交。

## [choice] 难度2
在三棱锥 $P\text{-}ABC$ 中，$PA\perp$ 平面 $ABC$，$AB\perp BC$，则这个三棱锥的四个面中，直角三角形的个数是

- ( ) $1$
- ( ) $2$
- ( ) $3$
- (x) $4$

### 解析
$PA\perp$ 平面 $ABC$，所以 $PA\perp AB$，$PA\perp AC$，$\triangle PAB$、$\triangle PAC$ 是直角三角形。$AB\perp BC$，$\triangle ABC$ 是直角三角形。又 $BC\perp AB$，$BC\perp PA$，所以 $BC\perp$ 平面 $PAB$，从而 $BC\perp PB$，$\triangle PBC$ 也是直角三角形。四个面都是直角三角形，其中 $\triangle PBC$ 最容易漏。

## [multi] 难度3
设 $m$、$n$ 是两条不同的直线，$\alpha$、$\beta$ 是两个不同的平面。下列命题正确的有

- (x) 若 $m\perp\alpha$，$n\parallel\alpha$，则 $m\perp n$
- (x) 若 $m\perp\alpha$，$m\subset\beta$，则 $\alpha\perp\beta$
- ( ) 若 $\alpha\perp\beta$，$m\subset\alpha$，则 $m\perp\beta$
- ( ) 若 $m\perp n$，$n\subset\alpha$，则 $m\perp\alpha$

### 解析
“$m\perp\alpha$，$n\parallel\alpha$，则 $m\perp n$”正确：过 $n$ 作平面与 $\alpha$ 相交于直线 $n'$，则 $n\parallel n'$；$m\perp\alpha$，所以 $m\perp n'$，从而 $m\perp n$。“$m\perp\alpha$，$m\subset\beta$，则 $\alpha\perp\beta$”就是面面垂直的判定定理。

“$\alpha\perp\beta$，$m\subset\alpha$，则 $m\perp\beta$”不对：$\alpha$ 内只有垂直于交线的直线才垂直于 $\beta$，比如交线本身就在 $\alpha$ 内，它却在 $\beta$ 内。“$m\perp n$，$n\subset\alpha$，则 $m\perp\alpha$”也不对：只与平面内的一条直线垂直，不能推出线面垂直。

## [multi] 难度3
在四棱锥 $P\text{-}ABCD$ 中，底面 $ABCD$ 是矩形（长与宽不相等），$PA\perp$ 底面 $ABCD$。下列结论正确的有

- (x) 平面 $PAB\perp$ 平面 $PAD$
- (x) 平面 $PAB\perp$ 平面 $PBC$
- (x) 平面 $PCD\perp$ 平面 $PAD$
- ( ) 平面 $PAC\perp$ 平面 $PBD$

### 解析
$AB\perp AD$，$AB\perp PA$，所以 $AB\perp$ 平面 $PAD$，过 $AB$ 的平面 $PAB$ 垂直于平面 $PAD$。$BC\perp AB$，$BC\perp PA$，所以 $BC\perp$ 平面 $PAB$，过 $BC$ 的平面 $PBC$ 垂直于平面 $PAB$。$CD\perp AD$，$CD\perp PA$，所以 $CD\perp$ 平面 $PAD$，过 $CD$ 的平面 $PCD$ 垂直于平面 $PAD$。

“平面 $PAC\perp$ 平面 $PBD$”不成立。因为 $PA\perp$ 底面，平面 $PAC$ 过 $PA$，所以平面 $PAC\perp$ 底面 $ABCD$。假如平面 $PBD$ 也垂直于平面 $PAC$，那么底面和平面 $PBD$ 都垂直于平面 $PAC$，它们的交线 $BD$ 就垂直于平面 $PAC$（两个相交平面都垂直于同一个平面时，它们的交线也垂直于这个平面），于是 $BD\perp AC$。但长与宽不相等的矩形，对角线并不垂直，矛盾。（底面是正方形时这个结论才成立。）

## [choice] 难度3
在正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，下列直线与体对角线 $BD_1$ 垂直的是

- (x) $AC$
- ( ) $AD_1$
- ( ) $A_1B$
- ( ) $BC_1$

### 解析
$DD_1\perp$ 底面 $ABCD$，所以 $BD$ 是斜线 $BD_1$ 在底面内的射影。$AC$ 在底面内且 $AC\perp BD$，由三垂线定理，$AC\perp BD_1$。

其余三条都与 $BD_1$ 相交，但夹角是锐角。$\triangle ABD_1$ 中 $AB\perp AD_1$（因为 $AB\perp$ 平面 $ADD_1A_1$），直角在 $A$，所以 $\angle AD_1B$ 是锐角，$AD_1$ 与 $BD_1$ 不垂直；同理 $\triangle BC_1D_1$ 中直角在 $C_1$，$\angle C_1BD_1$ 是锐角；$\triangle A_1BD_1$ 中直角在 $A_1$，$\angle A_1BD_1$ 是锐角。

## [fill] 难度3
在三棱锥 $P\text{-}ABC$ 中，$PA\perp$ 平面 $ABC$，$AB\perp BC$，$PA=3$，$AB=4$，$BC=12$，则 $PC=$ ____

= 13

### 解析
$PA\perp$ 平面 $ABC$，所以 $PA\perp AB$，$PB=\sqrt{3^2+4^2}=5$。又 $BC\perp AB$，$BC\perp PA$，所以 $BC\perp$ 平面 $PAB$，$BC\perp PB$。在直角三角形 $PBC$ 中，$PC=\sqrt{5^2+12^2}=13$。

也可以先算 $AC^2=16+144=160$，再由 $PA\perp AC$ 得 $PC=\sqrt{9+160}=13$。

## [fill] 难度3
把边长为 $2$ 的正方形 $ABCD$ 沿对角线 $AC$ 折起，使平面 $ABC\perp$ 平面 $ACD$。折起后 $B$、$D$ 两点之间的距离是 ____

= 2

### 解析
设 $O$ 是 $AC$ 的中点。折起前后都有 $BO\perp AC$，$DO\perp AC$，且 $BO=DO=\sqrt2$。

折起后平面 $ABC\perp$ 平面 $ACD$，交线为 $AC$，$BO$ 在平面 $ABC$ 内且垂直于交线，所以 $BO\perp$ 平面 $ACD$，从而 $BO\perp OD$。于是

$$BD=\sqrt{BO^2+OD^2}=\sqrt{2+2}=2.$$

如果仍按折起前的平面图形来算，会得到对角线长 $2\sqrt2$，那是没折时的距离。

## [choice] 难度4
在正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，点 $P$ 在侧面 $BCC_1B_1$（包括边界）上运动，并且始终保持 $AP\perp BD_1$，则点 $P$ 的轨迹是

- (x) 线段 $B_1C$
- ( ) 线段 $BC_1$
- ( ) 线段 $BC$
- ( ) $BB_1$ 的中点与 $CC_1$ 的中点的连线段

### 解析
先找出过 $A$ 且与 $BD_1$ 垂直的所有直线。由三垂线定理，$AC\perp BD_1$（射影 $BD\perp AC$），$AB_1\perp BD_1$（$BD_1$ 在平面 $ABB_1A_1$ 内的射影是 $A_1B$，而 $AB_1\perp A_1B$）。所以 $BD_1\perp$ 平面 $AB_1C$。

过点 $A$ 且与 $BD_1$ 垂直的直线都在平面 $AB_1C$ 内，所以 $AP\perp BD_1$ 等价于 $P$ 在平面 $AB_1C$ 内。$P$ 又在侧面 $BCC_1B_1$ 上，两个平面的交线是 $B_1C$，因此轨迹是线段 $B_1C$。

选线段 $BC_1$ 是把另一条面对角线弄混了：$C_1$ 不在平面 $AB_1C$ 内，$AC_1$ 与 $BD_1$ 是两条体对角线，并不垂直。

## [fill] 难度4
矩形 $ABCD$ 中，$AB=1$，$BC=a$，$PA\perp$ 平面 $ABCD$。若在边 $BC$ 上有且只有一个点 $Q$ 满足 $PQ\perp QD$，则 $a=$ ____

= 2

### 解析
$PA\perp$ 平面 $ABCD$，所以 $AQ$ 是斜线 $PQ$ 在平面 $ABCD$ 内的射影，$QD$ 在这个平面内。由三垂线定理及其逆定理，$PQ\perp QD$ 等价于 $AQ\perp QD$，即 $\angle AQD=90^\circ$。

这样问题就回到了平面内：$\angle AQD=90^\circ$ 说明 $Q$ 在以 $AD$ 为直径的圆上。这个圆的圆心是 $AD$ 的中点，半径为 $\frac a2$，圆心到直线 $BC$ 的距离等于 $AB=1$。边 $BC$ 上恰有一个这样的点，说明圆与 $BC$ 相切，$\frac a2=1$，$a=2$。

也可以设 $BQ=t$，由 $AQ^2+QD^2=AD^2$ 得 $t^2-at+1=0$，方程有唯一解时 $a^2-4=0$，$a=2$。

## [open] 难度3
在三棱锥 $A\text{-}BCD$ 中，$AB=AD$，$CB=CD$。求证：$AC\perp BD$。

### 解析
取 $BD$ 的中点 $O$，连接 $AO$、$CO$。

因为 $AB=AD$，$O$ 是 $BD$ 的中点，所以 $AO\perp BD$（等腰三角形三线合一）。同理，由 $CB=CD$ 得 $CO\perp BD$。

$AO$ 与 $CO$ 是平面 $AOC$ 内的两条相交直线，所以 $BD\perp$ 平面 $AOC$。

又 $AC\subset$ 平面 $AOC$，所以 $BD\perp AC$。

$AC$ 与 $BD$ 是异面直线，证它们垂直的办法是：证明其中一条垂直于另一条所在的一个平面。

## [open] 难度4
四棱锥 $P\text{-}ABCD$ 中，底面 $ABCD$ 是矩形，$PA\perp$ 底面 $ABCD$，$PA=AD$，$E$ 是 $PD$ 的中点。求证：（1）$CD\perp$ 平面 $PAD$；（2）$AE\perp PC$。

### 解析
（1）因为 $PA\perp$ 底面 $ABCD$，$CD\subset$ 底面 $ABCD$，所以 $PA\perp CD$。

因为 $ABCD$ 是矩形，所以 $AD\perp CD$。

$PA$ 与 $AD$ 是平面 $PAD$ 内的两条相交直线，所以 $CD\perp$ 平面 $PAD$。

（2）$AE$ 与 $PC$ 是异面直线，转而证明 $AE$ 垂直于 $PC$ 所在的平面 $PCD$。

由（1），$CD\perp$ 平面 $PAD$，而 $AE\subset$ 平面 $PAD$，所以 $CD\perp AE$。

在 $\triangle PAD$ 中，$PA=AD$，$E$ 是 $PD$ 的中点，所以 $AE\perp PD$。

$CD$ 与 $PD$ 是平面 $PCD$ 内的两条相交直线，所以 $AE\perp$ 平面 $PCD$。

又 $PC\subset$ 平面 $PCD$，所以 $AE\perp PC$。

## [open] 难度5
已知平面 $\alpha$、$\beta$ 都与平面 $\gamma$ 垂直，且 $\alpha\cap\beta=l$。求证：$l\perp\gamma$。

### 解析
设 $\alpha\cap\gamma=a$，$\beta\cap\gamma=b$。思路是在 $\gamma$ 内造出两条相交直线，使它们都与 $l$ 垂直。

在平面 $\gamma$ 内取一点 $P$，使 $P$ 既不在 $a$ 上也不在 $b$ 上。在 $\gamma$ 内过 $P$ 作 $PM\perp a$ 于 $M$，作 $PN\perp b$ 于 $N$。

因为 $\gamma\perp\alpha$，交线为 $a$，$PM$ 在 $\gamma$ 内且垂直于交线 $a$，由面面垂直的性质定理，$PM\perp\alpha$。而 $l\subset\alpha$，所以 $PM\perp l$。

同理 $PN\perp\beta$，$l\subset\beta$，所以 $PN\perp l$。

$PM$ 与 $PN$ 都过点 $P$。它们不是同一条直线：否则这条直线同时垂直于 $\alpha$ 和 $\beta$，那么 $\alpha$ 与 $\beta$ 平行或重合，与 $\alpha\cap\beta=l$ 矛盾。所以 $PM$、$PN$ 是 $\gamma$ 内的两条相交直线。

$l$ 与 $\gamma$ 内的两条相交直线 $PM$、$PN$ 都垂直，所以 $l\perp\gamma$。
