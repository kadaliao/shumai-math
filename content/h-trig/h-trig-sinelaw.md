---
id: h-trig-sinelaw
summary: 三角形各边与其对角正弦之比相等且等于外接圆直径；用它解三角形、判断解的个数并计算面积。
---

# 直觉

“大边对大角”是初中就知道的事实，可它只说了谁大谁小，没有说大多少。边和角之间到底是什么数量关系？是不是边长与角度成正比？拿含 $30^\circ$ 的直角三角板试一下：三个角之比是 $30^\circ:60^\circ:90^\circ=1:2:3$，三边之比却是 $1:\sqrt3:2$，并不成正比。但如果把角换成它的**正弦**：$\sin30^\circ:\sin60^\circ:\sin90^\circ=\frac12:\frac{\sqrt3}{2}:1=1:\sqrt3:2$，竟然和三边之比完全一致。

这不是巧合，而是对任意三角形都成立的规律，叫做正弦定理。它的用处很实际：隔着一条河，对岸的点走不过去，但只要在岸这边量出一段距离，再测出两个角，就能算出对岸那一点到我们的距离——三角形的六个元素（三边三角）中，知道了合适的三个，其余的都可以算出来，这就是“解三角形”。

初中只会解直角三角形；正弦定理是把这件事推广到任意三角形的第一个工具。

# 讲解

约定：在 $\triangle ABC$ 中，角 $A$、$B$、$C$ 所对的边分别记为 $a$、$b$、$c$，外接圆半径记为 $R$。

## 定理

$$\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}=2R.$$

即：三角形各边与它所对角的正弦之比相等，这个比值等于外接圆的直径。

## 为什么成立

**作高。** 过点 $C$ 作 $AB$ 边上的高 $CD$。当 $A$、$B$ 都是锐角时，在直角三角形 $ACD$ 中 $CD=b\sin A$，在直角三角形 $BCD$ 中 $CD=a\sin B$，所以 $b\sin A=a\sin B$，即 $\frac{a}{\sin A}=\frac{b}{\sin B}$。当 $A$ 是钝角时，垂足 $D$ 落在 $BA$ 的延长线上，$CD=b\sin(180^\circ-A)$；由单位圆定义，$180^\circ-A$ 与 $A$ 的终边关于 $y$ 轴对称，交点纵坐标相同，所以 $\sin(180^\circ-A)=\sin A$，结论不变。同理可得 $\frac{b}{\sin B}=\frac{c}{\sin C}$。

**为什么等于 $2R$。** 过点 $B$ 作外接圆的直径 $BD$，连接 $CD$。直径所对的圆周角是直角，所以 $\angle BCD=90^\circ$。当 $A$ 是锐角时，$\angle D$ 与 $\angle A$ 是同一条弧 $BC$ 所对的圆周角，$\angle D=\angle A$，于是在直角三角形 $BCD$ 中 $a=BC=BD\sin D=2R\sin A$。当 $A$ 是钝角时 $\angle D=180^\circ-A$，正弦值相同；当 $A$ 是直角时 $a$ 本身就是直径。总之 $a=2R\sin A$。

## 常用变形

- **边化角**：$a=2R\sin A$，$b=2R\sin B$，$c=2R\sin C$；
- **角化边**：$\sin A=\frac{a}{2R}$，$\sin B=\frac{b}{2R}$，$\sin C=\frac{c}{2R}$；
- **比例形式**：$a:b:c=\sin A:\sin B:\sin C$；
- **大小关系**：在三角形中，$A>B\iff a>b\iff\sin A>\sin B$。

当一个等式两边关于边（或关于角的正弦）是齐次的，就可以用前两条把边全部换成角的正弦，或者反过来，公因子 $2R$ 会约掉。

## 能解哪两类三角形

1. **已知两角和任意一边**：第三个角由内角和得到，再用定理求另外两边。解唯一。
2. **已知两边和其中一边的对角**：先用定理求另一边对角的正弦，再定角。这时**解的个数不确定**，需要讨论。

## 解的个数

已知 $a$、$b$ 和角 $A$，求 $B$。固定角 $A$ 和边 $AC=b$，点 $C$ 到 $A$ 的另一边所在射线的距离是 $b\sin A$。以 $C$ 为圆心、$a$ 为半径画圆，圆与这条射线有几个交点（不含点 $A$），三角形就有几个解。

```geo
点: A(0,0) C(3.46,2) B1(1.96,0) B2(4.96,0) d(3.46,0) x(6.6,0)
线段: A-x A-C C-B1
虚线: C-B2 C-d
直角: C-d-A
圆: C 2.5
文字: (1.5,1.3) b
文字: (2.4,1.05) a
文字: (4.55,1.05) a
```

| 条件 | $A$ 为锐角 | $A$ 为直角或钝角 |
| --- | --- | --- |
| $a<b\sin A$ | 无解 | 无解 |
| $a=b\sin A$ | 一解（直角三角形） | 无解 |
| $b\sin A<a<b$ | **两解** | 无解 |
| $a=b$ | 一解 | 无解 |
| $a>b$ | 一解 | 一解 |

实际做题不必背表。先看角 $A$：若 $A$ 是直角或钝角，它只能是最大角，所以只有 $a>b$ 时才有解，这时 $B$ 是锐角，恰有一解。若 $A$ 是锐角，由 $\sin B=\frac{b\sin A}{a}$ 算出正弦值：大于 $1$ 则无解；等于 $1$ 则 $B=90^\circ$；小于 $1$ 时，在 $(0^\circ,180^\circ)$ 内正弦值相同的角有一锐一钝两个（互补），再用“大边对大角”筛选：若 $b>a$，则 $B>A$，两个值都成立；若 $b\le a$，则 $B\le A$，$B$ 只能取锐角。

## 面积公式

以 $a$ 为底，高为 $b\sin C$，所以

$$S=\frac12ab\sin C=\frac12bc\sin A=\frac12ac\sin B.$$

即面积等于**两边与夹角正弦乘积的一半**。再把 $\sin C=\frac{c}{2R}$ 代入，还能得到 $S=\frac{abc}{4R}$。

# 例题

## 例 1：已知两角一边

在 $\triangle ABC$ 中，$A=45^\circ$，$B=60^\circ$，$a=2$。求 $b$ 和外接圆半径 $R$。

### 解

已知 $a$ 和它的对角 $A$，比值 $\frac{a}{\sin A}$ 就确定了：

$$\frac{a}{\sin A}=\frac{2}{\frac{\sqrt2}{2}}=2\sqrt2.$$

由 $\frac{b}{\sin B}=\frac{a}{\sin A}$ 得 $b=2\sqrt2\sin60^\circ=2\sqrt2\times\frac{\sqrt3}{2}=\sqrt6$。

又 $2R=\frac{a}{\sin A}=2\sqrt2$，所以 $R=\sqrt2$。

检验：$B>A$，应有 $b>a$，而 $\sqrt6\approx2.45>2$，合理。

## 例 2：已知两边和一边的对角，出现两解

在 $\triangle ABC$ 中，$b=2$，$c=2\sqrt3$，$B=30^\circ$。解这个三角形，并求它的面积。

### 解

**求 $\sin C$。** 由 $\frac{c}{\sin C}=\frac{b}{\sin B}$ 得

$$\sin C=\frac{c\sin B}{b}=\frac{2\sqrt3\times\frac12}{2}=\frac{\sqrt3}{2}.$$

**定角。** 在 $(0^\circ,180^\circ)$ 内，$C=60^\circ$ 或 $C=120^\circ$。因为 $c>b$，所以 $C>B=30^\circ$，两个值都满足，三角形有两解。

**分别求解。**

- 当 $C=60^\circ$ 时，$A=180^\circ-30^\circ-60^\circ=90^\circ$，$a=\frac{b\sin A}{\sin B}=\frac{2\times1}{\frac12}=4$，面积 $S=\frac12bc\sin A=\frac12\times2\times2\sqrt3\times1=2\sqrt3$。
- 当 $C=120^\circ$ 时，$A=180^\circ-30^\circ-120^\circ=30^\circ$，$A=B$，所以 $a=b=2$，面积 $S=\frac12bc\sin A=\frac12\times2\times2\sqrt3\times\frac12=\sqrt3$。

两个三角形都符合题意，答案要写全。

## 例 3：边角互化判断形状

在 $\triangle ABC$ 中，已知 $b\sin B=c\sin C$，且 $\sin^2A=\sin^2B+\sin^2C$。判断 $\triangle ABC$ 的形状。

### 解

两个条件都是“齐次”的，用 $\sin A=\frac{a}{2R}$ 等把角的正弦全部换成边。

第一个条件：$b\cdot\frac{b}{2R}=c\cdot\frac{c}{2R}$，即 $b^2=c^2$，所以 $b=c$。

第二个条件：$\frac{a^2}{4R^2}=\frac{b^2}{4R^2}+\frac{c^2}{4R^2}$，即 $a^2=b^2+c^2$，由勾股定理的逆定理，$A=90^\circ$。

所以 $\triangle ABC$ 是等腰直角三角形（$A$ 为直角，$b=c$）。

# 易错点

- 已知两边和一边的对角时，求出 $\sin B=\frac{\sqrt3}{2}$ 就只写 $B=60^\circ$，漏掉 $120^\circ$；或者反过来，不用“大边对大角”检验，多写了一个不存在的解。
- 认为边长之比等于角度之比。正确的是 $a:b:c=\sin A:\sin B:\sin C$。
- 面积公式用错了角：$S=\frac12ab\sin C$ 中的角必须是 $a$、$b$ 两边的**夹角**。
- 把比值记成外接圆半径。$\frac{a}{\sin A}$ 等于直径 $2R$，不是 $R$。
- 边角互化时只换一部分。例如把 $a\sin B=b\sin A$ 中的 $a$ 换成 $\sin A$，$b$ 却保留，等式就不再成立；必须等式两边齐次地同时换。

# 题库

## [choice] 难度1
在 $\triangle ABC$ 中，$A=30^\circ$，$B=45^\circ$，$a=2$，则 $b$ 等于

- (x) $2\sqrt2$
- ( ) $\sqrt2$
- ( ) $2\sqrt3$
- ( ) $4$

### 解析
由正弦定理，$b=\frac{a\sin B}{\sin A}=\frac{2\times\frac{\sqrt2}{2}}{\frac12}=2\sqrt2$。得到 $\sqrt2$ 是把比例写反了（算成了 $\frac{a\sin A}{\sin B}$）；$4$ 是 $\frac{a}{\sin A}$，即外接圆直径。

## [fill] 难度1
在 $\triangle ABC$ 中，$a=3$，$A=30^\circ$，则 $\triangle ABC$ 的外接圆半径为 ____

= 3

### 解析
$2R=\frac{a}{\sin A}=\frac{3}{\frac12}=6$，所以 $R=3$。注意比值是直径，要再除以 $2$。

## [tf] 难度1
在 $\triangle ABC$ 中，三边之比等于它们所对的角之比，即 $a:b:c=A:B:C$。

= 错

### 解析
三边之比等于对角的**正弦**之比：$a:b:c=\sin A:\sin B:\sin C$。反例：三个角为 $30^\circ$、$60^\circ$、$90^\circ$ 的三角形，角之比是 $1:2:3$，而三边之比是 $1:\sqrt3:2$。

## [tf] 难度2
在 $\triangle ABC$ 中，若 $\sin A>\sin B$，则 $A>B$。

= 对

### 解析
由正弦定理 $\sin A=\frac{a}{2R}$，$\sin B=\frac{b}{2R}$，所以 $\sin A>\sin B\iff a>b$；再由“大边对大角”，$a>b\iff A>B$。注意这个结论只在三角形内成立，对一般的角不对（如 $\sin30^\circ>\sin170^\circ$）。

## [fill] 难度2
在 $\triangle ABC$ 中，$a=4$，$b=5$，$C=30^\circ$，则 $\triangle ABC$ 的面积为 ____

= 5

### 解析
$C$ 是 $a$、$b$ 两边的夹角，$S=\frac12ab\sin C=\frac12\times4\times5\times\frac12=5$。

## [choice] 难度3
在 $\triangle ABC$ 中，$A=30^\circ$，$b=4$。下列 $a$ 的取值中，使这样的三角形有两个解的是

- (x) $a=3$
- ( ) $a=2$
- ( ) $a=5$
- ( ) $a=1$

### 解析
$b\sin A=4\times\frac12=2$。$A$ 为锐角时，有两解的条件是 $b\sin A<a<b$，即 $2<a<4$，只有 $a=3$ 符合。$a=2=b\sin A$ 时恰有一解（$B=90^\circ$）；$a=5>b$ 时 $B<A$，$B$ 只能是锐角，一解；$a=1<b\sin A$ 时 $\sin B=2>1$，无解。

## [multi] 难度3
在 $\triangle ABC$ 中，下列结论正确的有

- (x) 若 $A>B$，则 $\sin A>\sin B$
- (x) $\dfrac{a}{\sin A}=\dfrac{b+c}{\sin B+\sin C}$
- ( ) 若 $\sin2A=\sin2B$，则 $\triangle ABC$ 一定是等腰三角形
- ( ) 已知 $a$、$b$ 和角 $A$ 的大小，则 $\triangle ABC$ 唯一确定

### 解析
“若 $A>B$，则 $\sin A>\sin B$”：$A>B\Rightarrow a>b\Rightarrow2R\sin A>2R\sin B$，正确。含 $b+c$ 的比例式：$b+c=2R(\sin B+\sin C)$，所以 $\frac{b+c}{\sin B+\sin C}=2R=\frac{a}{\sin A}$，正确。“若 $\sin2A=\sin2B$，则一定是等腰三角形”：取 $A=30^\circ$，$B=60^\circ$，则 $\sin60^\circ=\sin120^\circ$，条件成立，但三角形是直角三角形而不是等腰三角形，错误。“已知 $a$、$b$ 和角 $A$，三角形唯一确定”：已知两边和其中一边的对角，三角形可能有两解、一解或无解，错误。

## [choice] 难度4
在 $\triangle ABC$ 中，$a=x$，$b=2$，$B=45^\circ$。若这样的三角形有两个解，则 $x$ 的取值范围是

- (x) $\left(2,2\sqrt2\right)$
- ( ) $\left(0,2\right)$
- ( ) $\left(2\sqrt2,+\infty\right)$
- ( ) $\left(\sqrt2,2\sqrt2\right)$

### 解析
这里已知的对角是 $B$，它的对边是 $b=2$，另一条已知边是 $a=x$。$B$ 为锐角时有两解的条件是 $a\sin B<b<a$，即 $\frac{\sqrt2}{2}x<2<x$，解得 $2<x<2\sqrt2$。也可以这样想：$\sin A=\frac{x\sin45^\circ}{2}=\frac{\sqrt2x}{4}$，要 $A$ 有一锐一钝两个值，需要 $\sin A<1$（得 $x<2\sqrt2$）且 $a>b$（得 $x>2$，否则 $A\le B$ 只能取锐角）。把 $a$、$b$ 的角色弄反是常见错误。

## [open] 难度4
为了测量河的宽度，在河岸的一侧选取相距 $100\ \text{m}$ 的两点 $B$、$C$，对岸岸边有一棵树 $A$（两岸可视为平行直线）。测得 $\angle ABC=120^\circ$，$\angle ACB=30^\circ$。

（1）求 $AB$ 和 $AC$ 的长；

（2）求河的宽度。

### 解析
（1）$\angle BAC=180^\circ-120^\circ-30^\circ=30^\circ$。已知边 $BC=100$ 的对角是 $\angle BAC=30^\circ$，由正弦定理

$$\frac{AB}{\sin\angle ACB}=\frac{AC}{\sin\angle ABC}=\frac{BC}{\sin\angle BAC}=\frac{100}{\frac12}=200.$$

所以 $AB=200\sin30^\circ=100\ \text{m}$，$AC=200\sin120^\circ=200\times\frac{\sqrt3}{2}=100\sqrt3\ \text{m}$。

（2）河宽就是点 $A$ 到直线 $BC$ 的距离 $h$。在以 $AC$ 为斜边的直角三角形中，

$$h=AC\sin\angle ACB=100\sqrt3\times\frac12=50\sqrt3\approx86.6\ \text{m}.$$

也可以用面积验证：$S=\frac12\cdot BC\cdot AB\cdot\sin120^\circ=\frac12\times100\times100\times\frac{\sqrt3}{2}=2500\sqrt3$，又 $S=\frac12\cdot BC\cdot h=50h$，得 $h=50\sqrt3$，一致。

## [open] 难度5
在 $\triangle ABC$ 中，$AD$ 是 $\angle BAC$ 的平分线，点 $D$ 在边 $BC$ 上。

（1）用正弦定理证明：$\dfrac{BD}{DC}=\dfrac{AB}{AC}$；

（2）若 $AB=3$，$AC=6$，$\angle BAC=120^\circ$，求 $AD$ 的长。

### 解析
（1）设 $\angle BAD=\angle CAD=\theta$。在 $\triangle ABD$ 和 $\triangle ACD$ 中分别用正弦定理：

$$\frac{BD}{\sin\theta}=\frac{AB}{\sin\angle ADB},\qquad\frac{DC}{\sin\theta}=\frac{AC}{\sin\angle ADC}.$$

因为 $\angle ADB+\angle ADC=180^\circ$，互补的两个角正弦相等，$\sin\angle ADB=\sin\angle ADC$。把两式相除：

$$\frac{BD}{DC}=\frac{AB}{AC}.$$

这就是三角形的内角平分线定理。

（2）用面积来算最简便：$\triangle ABD$ 与 $\triangle ACD$ 的面积之和等于 $\triangle ABC$ 的面积，而 $\angle BAD=\angle CAD=60^\circ$。设 $AD=x$，则

$$\frac12\cdot3\cdot x\cdot\sin60^\circ+\frac12\cdot6\cdot x\cdot\sin60^\circ=\frac12\cdot3\cdot6\cdot\sin120^\circ.$$

因为 $\sin60^\circ=\sin120^\circ=\frac{\sqrt3}{2}$，两边约去 $\frac12\cdot\frac{\sqrt3}{2}$，得 $3x+6x=18$，所以 $x=2$，即 $AD=2$。

“把大三角形的面积拆成两个小三角形的面积之和”是处理角平分线长度的通用方法。
