---
id: h-solid-parallel
summary: 掌握线面平行、面面平行的判定定理与性质定理，学会在线线、线面、面面平行之间互相转化。
---

# 直觉

推开教室的门，门扇绕着门轴转动。门半开着的时候，门扇外侧那条竖直的边悬在墙面之外，但它始终和门轴平行，而门轴在墙面内，所以这条边与墙面平行，上下延长多远也碰不到墙。这里我们并没有去检查“这条边与墙面有没有公共点”，只是看到它与墙面内的一条直线平行，就断定了它与整个墙面平行。

直线与平面平行、平面与平面平行，按定义都是“没有公共点”。可是直线和平面都无限延伸，没有公共点这件事没法直接验证。立体几何的办法是**降维**：把面面平行归结为线面平行，把线面平行归结为线线平行，而线线平行是平面几何里熟悉的东西。

木工检查桌面是否水平时，把水平仪在桌面上交叉放两次。只放一次不行，因为桌面可能沿另一个方向倾斜；两个相交的方向都水平，整个桌面才水平。这正是面面平行判定定理的样子。

# 讲解

## 直线与平面平行的判定

**判定定理**　如果平面外一条直线与此平面内的一条直线平行，那么该直线与此平面平行。

$$a\not\subset\alpha,\quad b\subset\alpha,\quad a\parallel b\ \Longrightarrow\ a\parallel\alpha.$$

```geo
点: p(0,0) q(5.5,0) r(7,2) s(1.5,2) m(1.8,0.9) n(5.4,0.9) u(1.8,3.2) v(5.4,3.2)
线段: p-q-r-s-p m-n u-v
文字: (5.8,3.2) a
文字: (5.8,0.9) b
文字: (0.9,0.35) α
```

三个条件缺一不可，尤其是“$a$ 在平面外”：如果 $a$ 本身就在 $\alpha$ 内，它当然也能与 $\alpha$ 内的某条直线平行，但 $a$ 与 $\alpha$ 不平行。

为什么成立？$a\parallel b$，它们确定一个平面 $\beta$，$\beta$ 与 $\alpha$ 的交线就是 $b$。假如 $a$ 与 $\alpha$ 有公共点 $P$，那么 $P$ 既在 $\beta$ 内又在 $\alpha$ 内，只能在交线 $b$ 上，于是 $a$ 与 $b$ 相交于 $P$，与 $a\parallel b$ 矛盾。

用起来就一句话：**要证线面平行，先在平面内找一条与它平行的直线。**

## 直线与平面平行的性质

**性质定理**　一条直线与一个平面平行，如果过该直线的平面与此平面相交，那么该直线与交线平行。

$$a\parallel\alpha,\quad a\subset\beta,\quad \alpha\cap\beta=b\ \Longrightarrow\ a\parallel b.$$

为什么成立？$a$ 与 $\alpha$ 没有公共点，而 $b$ 在 $\alpha$ 内，所以 $a$ 与 $b$ 没有公共点；$a$、$b$ 又同在 $\beta$ 内，同一平面内没有公共点的两条直线平行。

要小心的是：$a\parallel\alpha$ 并不意味着 $a$ 与 $\alpha$ 内的所有直线都平行。$\alpha$ 内与 $a$ 平行的只是一族互相平行的直线，其余的直线都与 $a$ 异面。性质定理告诉我们怎样把那条平行线“找出来”：过 $a$ 作一个平面去截 $\alpha$，交线就是。

## 平面与平面平行的判定

**判定定理**　如果一个平面内的两条相交直线与另一个平面平行，那么这两个平面平行。

$$a\subset\alpha,\quad b\subset\alpha,\quad a\cap b=P,\quad a\parallel\beta,\quad b\parallel\beta\ \Longrightarrow\ \alpha\parallel\beta.$$

“相交”两个字是关键。如果 $\alpha$ 与 $\beta$ 相交于直线 $l$，那么 $\alpha$ 内所有与 $l$ 平行的直线都平行于 $\beta$，这样的直线有无数条，可是它们彼此平行，说明不了问题。

证明思路（反证法）：假如 $\alpha$ 与 $\beta$ 相交于直线 $c$。由 $a\parallel\beta$，$a\subset\alpha$，根据线面平行的性质定理，$a\parallel c$；同理 $b\parallel c$。于是 $a\parallel b$，与 $a$、$b$ 相交矛盾。

**常用推论**　如果一个平面内的两条相交直线分别平行于另一个平面内的两条直线，那么这两个平面平行。

## 平面与平面平行的性质

设 $\alpha\parallel\beta$，则：

- **性质定理**：如果第三个平面 $\gamma$ 与它们都相交，$\gamma\cap\alpha=a$，$\gamma\cap\beta=b$，那么 $a\parallel b$。（$a$、$b$ 同在 $\gamma$ 内，又分别在没有公共点的两个平面内，所以没有公共点。）
- $\alpha$ 内的任何一条直线都与 $\beta$ 平行：$a\subset\alpha\Rightarrow a\parallel\beta$。这是由面面平行得到线面平行的捷径。
- 夹在两个平行平面之间的平行线段长度相等。
- 平行于同一个平面的两个平面互相平行。

## 三种平行的转化

$$\text{线线平行}\ \rightleftarrows\ \text{线面平行}\ \rightleftarrows\ \text{面面平行}$$

| 从 | 到 | 依据 |
| --- | --- | --- |
| 线线平行 | 线面平行 | 线面平行的判定定理 |
| 线面平行 | 线线平行 | 线面平行的性质定理（作辅助平面找交线） |
| 线面平行 | 面面平行 | 面面平行的判定定理（两条相交直线） |
| 面面平行 | 线面平行 | 一个平面内的直线平行于另一个平面 |
| 面面平行 | 线线平行 | 面面平行的性质定理（第三个平面去截） |

判定定理是“由低维推高维”，性质定理是“由高维回到低维”。证明题里往往来回走好几趟。

## 怎样找到那条平行线

证线面平行，难点在于平面内那条直线在哪儿。常用的来源有三个：

- **中位线**：题目里出现中点时，再找一个中点，连成三角形的中位线。
- **平行四边形**：证明一组对边平行且相等，得到平行四边形，另一组对边就平行。
- **面面平行**：先证过这条直线的某个平面与已知平面平行，再用“面内的直线平行于另一个面”。

# 例题

## 例 1：中位线法

四棱锥 $P\text{-}ABCD$ 的底面 $ABCD$ 是平行四边形，$E$ 是侧棱 $PD$ 的中点。求证：$PB\parallel$ 平面 $ACE$。

```geo
点: A(1.2,1.2) B(0,0) C(4,0) D(5.2,1.2) P(2.2,4.5) E(3.7,2.85) O(2.6,0.6)
线段: P-B-C-D-P P-C C-E
虚线: B-A-D P-A A-C B-D A-E O-E
```

### 解

要在平面 $ACE$ 内找一条与 $PB$ 平行的直线。已知 $E$ 是 $PD$ 的中点，$PB$、$PD$ 在同一个三角形 $PBD$ 里，再有一个 $BD$ 的中点，就能连出中位线。

连接 $BD$，交 $AC$ 于点 $O$，连接 $OE$。因为 $ABCD$ 是平行四边形，对角线互相平分，所以 $O$ 是 $BD$ 的中点。

在 $\triangle PBD$ 中，$O$、$E$ 分别是 $BD$、$PD$ 的中点，所以 $OE\parallel PB$。

又 $OE\subset$ 平面 $ACE$，$PB\not\subset$ 平面 $ACE$，所以 $PB\parallel$ 平面 $ACE$。

最后一步的三个条件（线线平行、一条在面内、一条在面外）都要写出来，缺了“$PB\not\subset$ 平面 $ACE$”，推理就不完整。

## 例 2：平行四边形法

四棱锥 $P\text{-}ABCD$ 的底面 $ABCD$ 是平行四边形，$M$、$N$ 分别是 $AB$、$PC$ 的中点。求证：$MN\parallel$ 平面 $PAD$。

```geo
点: A(1.2,1.2) B(0,0) C(4,0) D(5.2,1.2) P(2.2,4.5) M(0.6,0.6) N(3.1,2.25) Q(3.7,2.85)
线段: P-B-C-D-P P-C N-Q
虚线: B-A-D P-A M-N A-Q
```

### 解

$M$、$N$ 两个中点不在同一个三角形里，连不成中位线。换一个思路：把 $MN$ 平移到平面 $PAD$ 内去，也就是构造一个以 $MN$ 为一边的平行四边形。

取 $PD$ 的中点 $Q$，连接 $NQ$、$AQ$。

在 $\triangle PCD$ 中，$N$、$Q$ 分别是 $PC$、$PD$ 的中点，所以 $NQ\parallel CD$ 且 $NQ=\frac12CD$。

又 $ABCD$ 是平行四边形，$M$ 是 $AB$ 的中点，所以 $AM\parallel CD$ 且 $AM=\frac12AB=\frac12CD$。

于是 $NQ\parallel AM$ 且 $NQ=AM$，四边形 $AMNQ$ 是平行四边形，$MN\parallel AQ$。

又 $AQ\subset$ 平面 $PAD$，$MN\not\subset$ 平面 $PAD$，所以 $MN\parallel$ 平面 $PAD$。

**另一种证法（经过面面平行）**：取 $CD$ 的中点 $R$，则 $NR\parallel PD$，$MR\parallel AD$，可得平面 $MNR\parallel$ 平面 $PAD$，而 $MN\subset$ 平面 $MNR$，所以 $MN\parallel$ 平面 $PAD$。

## 例 3：证明面面平行

在正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，求证：平面 $AB_1D_1\parallel$ 平面 $C_1BD$。

```geo
点: A(0,0) B(4,0) C(5.4,1.4) D(1.4,1.4) A1(0,4) B1(4,4) C1(5.4,5.4) D1(1.4,5.4)
线段: A-B-B1-A1-A B-C-C1-B1 A1-D1-C1 A-B1-D1 B-C1
虚线: A-D-C D-D1 A-D1 B-D-C1
```

### 解

在平面 $AB_1D_1$ 内找两条相交直线，证明它们都平行于平面 $C_1BD$。

**第一条：$B_1D_1$。** $BB_1$ 与 $DD_1$ 平行且相等，所以 $BB_1D_1D$ 是平行四边形，$B_1D_1\parallel BD$。又 $BD\subset$ 平面 $C_1BD$，$B_1D_1\not\subset$ 平面 $C_1BD$，所以 $B_1D_1\parallel$ 平面 $C_1BD$。

**第二条：$AD_1$。** $AB$ 与 $D_1C_1$ 平行且相等（它们都与 $DC$ 平行且相等），所以 $ABC_1D_1$ 是平行四边形，$AD_1\parallel BC_1$。又 $BC_1\subset$ 平面 $C_1BD$，$AD_1\not\subset$ 平面 $C_1BD$，所以 $AD_1\parallel$ 平面 $C_1BD$。

$B_1D_1$ 与 $AD_1$ 是平面 $AB_1D_1$ 内的两条相交直线（交于 $D_1$），所以平面 $AB_1D_1\parallel$ 平面 $C_1BD$。

## 例 4：性质定理，由线面平行得线线平行

四棱锥 $P\text{-}ABCD$ 的底面 $ABCD$ 是平行四边形，平面 $PAB$ 与平面 $PCD$ 的交线为 $l$。求证：$l\parallel AB$。

### 解

两个平面有公共点 $P$，所以确实相交于一条过 $P$ 的直线 $l$，但 $l$ 在图上没有现成地画出来，没法直接和 $AB$ 比较。这种“交线”问题正是性质定理的用武之地。

因为 $ABCD$ 是平行四边形，所以 $AB\parallel CD$。又 $CD\subset$ 平面 $PCD$，$AB\not\subset$ 平面 $PCD$，所以 $AB\parallel$ 平面 $PCD$。

现在 $AB\parallel$ 平面 $PCD$，$AB\subset$ 平面 $PAB$，平面 $PAB\cap$ 平面 $PCD=l$，由线面平行的性质定理，$AB\parallel l$。

这道题走了“线线平行 $\to$ 线面平行 $\to$ 线线平行”一个来回。

# 易错点

- 用线面平行的判定定理时漏掉“直线在平面外”。只说“$a\parallel b$，$b\subset\alpha$”，推不出 $a\parallel\alpha$，因为 $a$ 可能就在 $\alpha$ 内。
- 认为 $a\parallel\alpha$ 时，$a$ 与 $\alpha$ 内的所有直线都平行。实际上 $a$ 与 $\alpha$ 内的直线只有平行和异面两种关系，绝大多数是异面。
- 用面面平行的判定定理时漏掉“相交”。一个平面内有两条（甚至无数条）直线平行于另一个平面，如果这些直线互相平行，两个平面仍可能相交。
- 认为 $\alpha\parallel\beta$ 时，$\alpha$ 内的直线与 $\beta$ 内的直线都平行。它们没有公共点，可能平行也可能异面；只有被同一个平面截出来的两条交线才一定平行。
- 认为平行于同一个平面的两条直线平行。这两条直线可以平行、相交或异面。

# 题库

## [tf] 难度1
如果一条直线与一个平面内的一条直线平行，那么这条直线与这个平面平行。

= 错

### 解析
这条直线可能就在这个平面内。线面平行的判定定理要求直线在平面**外**：$a\not\subset\alpha$，$b\subset\alpha$，$a\parallel b$，三个条件齐了才能得到 $a\parallel\alpha$。

## [tf] 难度1
若平面 $\alpha\parallel\beta$，直线 $a\subset\alpha$，则 $a\parallel\beta$。

= 对

### 解析
$\alpha$ 与 $\beta$ 没有公共点，$a$ 在 $\alpha$ 内，所以 $a$ 与 $\beta$ 也没有公共点，即 $a\parallel\beta$。这是由面面平行推出线面平行的常用结论。

## [choice] 难度2
若直线 $a\parallel$ 平面 $\alpha$，直线 $b\subset\alpha$，则 $a$ 与 $b$ 的位置关系是

- ( ) 平行
- ( ) 异面
- (x) 平行或异面
- ( ) 平行、相交或异面

### 解析
$a$ 与 $\alpha$ 没有公共点，$b$ 在 $\alpha$ 内，所以 $a$ 与 $b$ 没有公共点，不可能相交。没有公共点的两条直线，共面时平行，不共面时异面，两种情况都可能出现。

## [tf] 难度2
若直线 $a\parallel$ 平面 $\alpha$，则 $a$ 平行于平面 $\alpha$ 内的任意一条直线。

= 错

### 解析
$a$ 只与 $\alpha$ 内的一族互相平行的直线平行，与 $\alpha$ 内其余的直线都是异面的。例如正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，$A_1B_1\parallel$ 平面 $ABCD$，但 $A_1B_1$ 与底面内的 $BC$ 是异面直线。

## [choice] 难度2
在正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，$E$ 是棱 $DD_1$ 的中点，则直线 $BD_1$ 与平面 $ACE$ 的位置关系是

- (x) 平行
- ( ) 相交
- ( ) 直线在平面内
- ( ) 无法确定

### 解析
连接 $BD$ 交 $AC$ 于 $O$，则 $O$ 是 $BD$ 的中点。在 $\triangle BDD_1$ 中，$O$、$E$ 分别是 $BD$、$DD_1$ 的中点，所以 $OE\parallel BD_1$。又 $OE\subset$ 平面 $ACE$，$BD_1\not\subset$ 平面 $ACE$，所以 $BD_1\parallel$ 平面 $ACE$。

## [choice] 难度3
下列条件中，能推出平面 $\alpha\parallel\beta$ 的是

- ( ) $\alpha$ 内有无数条直线都与 $\beta$ 平行
- ( ) $\alpha$、$\beta$ 都与同一条直线平行
- ( ) $\alpha$ 内有两条直线分别与 $\beta$ 内的两条直线平行
- (x) $\alpha$ 内有两条相交直线都与 $\beta$ 平行

### 解析
“$\alpha$ 内有两条相交直线都与 $\beta$ 平行”就是面面平行的判定定理。其余三个条件都可以用“$\alpha$ 与 $\beta$ 相交于直线 $l$”举出反例：$\alpha$ 内与 $l$ 平行的无数条直线都平行于 $\beta$；$\alpha$、$\beta$ 外任何一条与 $l$ 平行的直线，同时平行于 $\alpha$ 和 $\beta$；在 $\alpha$、$\beta$ 内各取两条与 $l$ 平行的直线，它们也分别平行。问题都出在这些直线彼此平行，没有“相交”这个条件。

## [choice] 难度3
已知直线 $a\parallel$ 平面 $\alpha$，$P$ 是平面 $\alpha$ 内的一点，那么过点 $P$ 且与 $a$ 平行的直线

- ( ) 只有一条，不在平面 $\alpha$ 内
- (x) 只有一条，且在平面 $\alpha$ 内
- ( ) 有无数条，不一定在平面 $\alpha$ 内
- ( ) 有无数条，一定在平面 $\alpha$ 内

### 解析
过直线外一点与已知直线平行的直线有且只有一条，所以只有一条。直线 $a$ 和点 $P$ 确定一个平面 $\beta$，$\beta$ 与 $\alpha$ 有公共点 $P$，相交于一条过 $P$ 的直线 $b$。由线面平行的性质定理，$a\parallel b$。所以这条唯一的平行线就是 $b$，它在 $\alpha$ 内。

## [multi] 难度3
在正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，下列直线与平面 $A_1BD$ 平行的有

- (x) $B_1D_1$
- (x) $CD_1$
- (x) $B_1C$
- ( ) $AC_1$

### 解析
$B_1D_1\parallel BD$，$CD_1\parallel BA_1$（$BC$ 与 $A_1D_1$ 平行且相等，$BCD_1A_1$ 是平行四边形），$B_1C\parallel A_1D$（$A_1B_1$ 与 $DC$ 平行且相等，$A_1B_1CD$ 是平行四边形）。这三条直线都不在平面 $A_1BD$ 内，又各与平面内的一条直线平行，所以都平行于平面 $A_1BD$。事实上这三条直线构成的平面 $CB_1D_1$ 与平面 $A_1BD$ 平行。

$AC_1$ 是体对角线，端点 $A$ 和 $C_1$ 在平面 $A_1BD$ 的两侧，它与平面 $A_1BD$ 相交。

## [multi] 难度3
设 $m$、$n$ 是两条不同的直线，$\alpha$、$\beta$ 是两个不同的平面。下列命题正确的有

- (x) 若 $\alpha\parallel\beta$，$m\subset\alpha$，则 $m\parallel\beta$
- ( ) 若 $m\parallel\alpha$，$n\parallel\alpha$，则 $m\parallel n$
- ( ) 若 $m\parallel n$，$n\subset\alpha$，则 $m\parallel\alpha$
- (x) 若 $m\parallel\alpha$，$m\subset\beta$，$\alpha\cap\beta=n$，则 $m\parallel n$

### 解析
“$\alpha\parallel\beta$，$m\subset\alpha$，则 $m\parallel\beta$”是面面平行的性质；“$m\parallel\alpha$，$m\subset\beta$，$\alpha\cap\beta=n$，则 $m\parallel n$”是线面平行的性质定理。这两个命题正确。

“$m\parallel\alpha$，$n\parallel\alpha$，则 $m\parallel n$”不对：平行于同一个平面的两条直线可以平行、相交或异面，比如正方体顶面内的任意两条直线都平行于底面。“$m\parallel n$，$n\subset\alpha$，则 $m\parallel\alpha$”也不对：漏了 $m\not\subset\alpha$，$m$ 可能在 $\alpha$ 内。

## [fill] 难度3
平面 $\alpha\parallel\beta$。从点 $P$ 出发的两条射线先后穿过 $\alpha$、$\beta$：第一条依次交 $\alpha$、$\beta$ 于点 $A$、$B$，第二条依次交 $\alpha$、$\beta$ 于点 $C$、$D$。已知 $PA=4$，$AB=2$，$AC=4$，则 $BD=$ ____

= 6

### 解析
两条相交直线 $PB$、$PD$ 确定一个平面 $\gamma$，它与 $\alpha$ 的交线是 $AC$，与 $\beta$ 的交线是 $BD$。由面面平行的性质定理，$AC\parallel BD$。于是 $\triangle PAC\sim\triangle PBD$，

$$\frac{AC}{BD}=\frac{PA}{PB}=\frac{4}{4+2}=\frac23,$$

所以 $BD=4\times\frac32=6$。注意比例里用的是 $PB=6$，不是 $AB=2$。

## [fill] 难度4
在四面体 $ABCD$ 中，$AB=CD=6$。一个平面分别与棱 $AC$、$BC$、$BD$、$AD$ 交于点 $E$、$F$、$G$、$H$，并且 $AB$ 和 $CD$ 都与这个平面平行。则四边形 $EFGH$ 的周长是 ____

= 12

### 解析
$AB\parallel$ 平面 $EFGH$，平面 $ABC$ 过 $AB$ 且与平面 $EFGH$ 交于 $EF$，由线面平行的性质定理，$EF\parallel AB$；同理 $HG\parallel AB$，$EH\parallel CD$，$FG\parallel CD$。所以 $EFGH$ 是平行四边形。

设 $\frac{CE}{CA}=t$。在 $\triangle CAB$ 中，$EF\parallel AB$，所以 $EF=t\cdot AB=6t$。在 $\triangle ACD$ 中，$EH\parallel CD$，$\frac{EH}{CD}=\frac{AE}{AC}=1-t$，所以 $EH=6(1-t)$。

周长 $=2(EF+EH)=2\left[6t+6(1-t)\right]=12$，与截面的位置无关。

## [fill] 难度4
在三棱柱 $ABC\text{-}A_1B_1C_1$ 中，点 $D$ 在棱 $BC$ 上。若 $A_1B\parallel$ 平面 $AC_1D$，则 $\frac{BD}{BC}=$ ____

= 1/2

### 解析
连接 $A_1C$，交 $AC_1$ 于点 $O$。侧面 $ACC_1A_1$ 是平行四边形，所以 $O$ 是 $A_1C$ 的中点。

平面 $A_1BC$ 过直线 $A_1B$，它与平面 $AC_1D$ 有公共点 $O$ 和 $D$，交线是 $OD$。因为 $A_1B\parallel$ 平面 $AC_1D$，由线面平行的性质定理，$A_1B\parallel OD$。

在 $\triangle A_1BC$ 中，$O$ 是 $A_1C$ 的中点，$OD\parallel A_1B$，所以 $D$ 是 $BC$ 的中点，$\frac{BD}{BC}=\frac12$。

## [open] 难度3
在三棱柱 $ABC\text{-}A_1B_1C_1$ 中，$D$、$E$ 分别是 $BC$、$A_1C_1$ 的中点。求证：$DE\parallel$ 平面 $ABB_1A_1$。

### 解析
取 $AB$ 的中点 $F$，连接 $DF$、$A_1F$。

在 $\triangle ABC$ 中，$D$、$F$ 分别是 $BC$、$AB$ 的中点，所以 $DF\parallel AC$ 且 $DF=\frac12AC$。

三棱柱的侧面 $ACC_1A_1$ 是平行四边形，所以 $A_1C_1\parallel AC$ 且 $A_1C_1=AC$。$E$ 是 $A_1C_1$ 的中点，所以 $A_1E\parallel AC$ 且 $A_1E=\frac12AC$。

于是 $DF\parallel A_1E$ 且 $DF=A_1E$，四边形 $A_1FDE$ 是平行四边形，$DE\parallel A_1F$。

又 $A_1F\subset$ 平面 $ABB_1A_1$，$DE\not\subset$ 平面 $ABB_1A_1$，所以 $DE\parallel$ 平面 $ABB_1A_1$。

## [open] 难度4
在正方体 $ABCD\text{-}A_1B_1C_1D_1$ 中，$M$、$N$、$P$ 分别是棱 $CC_1$、$B_1C_1$、$C_1D_1$ 的中点。求证：平面 $MNP\parallel$ 平面 $A_1BD$。

### 解析
在平面 $MNP$ 内找两条相交直线，证明它们都平行于平面 $A_1BD$。

**$NP\parallel$ 平面 $A_1BD$。** 在 $\triangle B_1C_1D_1$ 中，$N$、$P$ 分别是 $B_1C_1$、$C_1D_1$ 的中点，所以 $NP\parallel B_1D_1$。又 $BB_1$ 与 $DD_1$ 平行且相等，$BB_1D_1D$ 是平行四边形，$B_1D_1\parallel BD$。所以 $NP\parallel BD$。而 $BD\subset$ 平面 $A_1BD$，$NP\not\subset$ 平面 $A_1BD$，所以 $NP\parallel$ 平面 $A_1BD$。

**$MN\parallel$ 平面 $A_1BD$。** 在 $\triangle B_1C_1C$ 中，$M$、$N$ 分别是 $CC_1$、$B_1C_1$ 的中点，所以 $MN\parallel B_1C$。又 $A_1B_1$ 与 $DC$ 平行且相等（都与 $AB$ 平行且相等），$A_1B_1CD$ 是平行四边形，$B_1C\parallel A_1D$。所以 $MN\parallel A_1D$。而 $A_1D\subset$ 平面 $A_1BD$，$MN\not\subset$ 平面 $A_1BD$，所以 $MN\parallel$ 平面 $A_1BD$。

$MN$ 与 $NP$ 是平面 $MNP$ 内的两条相交直线（交于 $N$），所以平面 $MNP\parallel$ 平面 $A_1BD$。

## [open] 难度5
已知 $a$、$b$ 是两条异面直线，$a\subset\alpha$，$b\subset\beta$，且 $a\parallel\beta$，$b\parallel\alpha$。求证：$\alpha\parallel\beta$。

### 解析
面面平行的判定定理需要同一个平面内的两条**相交**直线，而 $a$、$b$ 分别在两个平面内。办法是把 $a$ 平移到 $\beta$ 内。

在直线 $b$ 上任取一点 $P$。因为 $a$、$b$ 异面，$P\notin a$，直线 $a$ 与点 $P$ 确定一个平面 $\gamma$。

$\gamma$ 与 $\beta$ 有公共点 $P$，所以相交于一条过 $P$ 的直线，记作 $a'$。由 $a\parallel\beta$，$a\subset\gamma$，$\gamma\cap\beta=a'$，根据线面平行的性质定理，$a\parallel a'$。

下面说明 $a'$ 与 $b$ 是 $\beta$ 内的两条相交直线，并且都平行于 $\alpha$。

- $a'$ 与 $b$ 都在 $\beta$ 内，都过点 $P$。它们不是同一条直线：否则 $a\parallel b$，与 $a$、$b$ 异面矛盾。所以 $a'$ 与 $b$ 相交于 $P$。
- $b\parallel\alpha$ 是已知条件。
- 因为 $b\parallel\alpha$，$b$ 上的点 $P$ 不在 $\alpha$ 内，所以 $a'\not\subset\alpha$。又 $a'\parallel a$，$a\subset\alpha$，由线面平行的判定定理，$a'\parallel\alpha$。

$\beta$ 内的两条相交直线 $a'$、$b$ 都与 $\alpha$ 平行，所以 $\beta\parallel\alpha$。
