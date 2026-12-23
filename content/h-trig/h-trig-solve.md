---
id: h-trig-solve
summary: 综合运用正弦定理、余弦定理和三角恒等变换：边角互化求角，求面积、周长的最值与范围，解决测量问题。
---

# 直觉

单独看，正弦定理和余弦定理各只有一行公式。但真实的问题很少直接告诉你“两角一边”或“两边夹角”，而是给出一个边和角混在一起的等式，比如 $(2b-c)\cos A=a\cos C$，或者一堆在不同位置测得的角度。这时要做的是三件事：**把条件翻译成同一种语言**（全是角或全是边），**认出隐藏的特殊角**，**把要求的量表示成一个变量的函数**。

测量是解三角形最古老的用途。珠穆朗玛峰的顶端没法用尺子去量，河对岸的两座塔之间也没法拉皮尺，但人站在够得着的地方，量一段基线、测几个角，就能把够不着的长度算出来。从古代的测地、航海到今天的卫星定位，背后都是“在三角形里用已知元素求未知元素”。

高考里的解三角形大题几乎都遵循同一个流程：第一问边角互化求出一个角，第二问围绕这个角求面积、周长或它们的取值范围。本节把这个流程里的每一环讲清楚。

# 讲解

## 工具箱

在 $\triangle ABC$ 中（$a$、$b$、$c$ 分别是角 $A$、$B$、$C$ 的对边，$R$ 是外接圆半径）：

| 工具 | 内容 |
| --- | --- |
| 内角和 | $A+B+C=\pi$，所以 $\sin(A+B)=\sin C$，$\cos(A+B)=-\cos C$ |
| 正弦定理 | $\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}=2R$ |
| 余弦定理 | $a^2=b^2+c^2-2bc\cos A$，$\cos A=\frac{b^2+c^2-a^2}{2bc}$ |
| 面积公式 | $S=\frac12ab\sin C=\frac12bc\sin A=\frac12ac\sin B$ |
| 射影定理 | $a=b\cos C+c\cos B$（另两个类似） |

射影定理的来历：$\sin A=\sin(B+C)=\sin B\cos C+\cos B\sin C$，两边乘 $2R$ 即得。它说明“$\sin C=\sin(A+B)$ 再展开”是化简的关键一步。

## 边角互化怎么选

- **等式两边关于边是齐次的**（每一项里边的次数相同），或者出现 $a\cos B$、$b\sin A$ 这类“边乘角的三角函数”：用正弦定理把边换成角的正弦（$a\to\sin A$ 等，$2R$ 约掉），然后用 $\sin C=\sin(A+B)$ 展开、合并。
- **出现 $a^2+b^2-c^2$、$ab$ 这类边的二次式**：用余弦定理，凑出 $\cos C=\frac{a^2+b^2-c^2}{2ab}$。
- 化到最后通常得到 $\cos A=\frac12$、$\tan B=\sqrt3$ 这类式子，结合角的范围 $(0,\pi)$ 确定角。约去 $\sin A$ 等因式之前，要说明它在三角形内不为零。

## 最值与范围的两种通法

设已知一个角 $A$ 和它的对边 $a$（这是最常见的情形）。

**方法一：余弦定理加不等式。** 由 $(b-c)^2\ge0$ 得两个常用不等式

$$b^2+c^2\ge2bc,\qquad bc\le\left(\frac{b+c}{2}\right)^2,$$

等号都在 $b=c$ 时成立。把 $a^2=b^2+c^2-2bc\cos A$ 看成 $b$、$c$ 满足的约束：

- 求面积最大值：用 $b^2+c^2\ge2bc$ 得到 $bc$ 的上界；
- 求周长最大值：配方成 $a^2=(b+c)^2-2bc(1+\cos A)$，再用 $bc\le\left(\frac{b+c}{2}\right)^2$ 得到 $b+c$ 的上界；下界来自“两边之和大于第三边”：$b+c>a$。

**方法二：化成一个角的三角函数。** 由正弦定理 $b=2R\sin B$，$c=2R\sin C$，而 $C=\pi-A-B$，于是 $b+c$、$bc$、面积等都能写成 $B$ 的函数，再用和差角公式、辅助角公式化成 $M\sin(\omega B+\varphi)+N$ 的形式，最后根据 $B$ 的取值范围求值域。

两种方法的分工：方法一快，但只能处理“任意三角形”的最值；一旦题目加了**锐角三角形**之类的限制，$B$ 的范围变窄，端点取不到，就必须用方法二，并且仔细写出角的范围。锐角三角形要求三个角都小于 $\frac{\pi}{2}$，例如 $A=\frac{\pi}{3}$ 时，$0<B<\frac{\pi}{2}$ 且 $0<\frac{2\pi}{3}-B<\frac{\pi}{2}$，所以 $\frac{\pi}{6}<B<\frac{\pi}{2}$。

## 测量问题

常用术语：

- **仰角、俯角**：视线与水平线的夹角，视线在水平线上方叫仰角，在下方叫俯角；
- **方位角**：从正北方向顺时针转到目标方向的水平角；
- **方向角**：如“北偏东 $30^\circ$”，表示从正北向东偏转 $30^\circ$。

解题步骤：读题画出示意图 $\to$ 把已知量和所求量归入一个或几个三角形 $\to$ 判断每个三角形已知什么、该用哪个定理 $\to$ 逐个求解 $\to$ 回到实际问题作答。所求的量不在一个可解的三角形中时，先在别的三角形里求出公共边，一步步“搭桥”。

# 例题

## 例 1：边化角求角

在 $\triangle ABC$ 中，已知 $(2b-c)\cos A=a\cos C$，求角 $A$。

### 解

等式每一项都含一条边的一次，是齐次的，用正弦定理把边换成角的正弦：

$$(2\sin B-\sin C)\cos A=\sin A\cos C.$$

移项，把含 $A$、$C$ 的项凑成和角公式：

$$2\sin B\cos A=\sin A\cos C+\cos A\sin C=\sin(A+C).$$

因为 $A+C=\pi-B$，所以 $\sin(A+C)=\sin B$，于是 $2\sin B\cos A=\sin B$。

在三角形中 $\sin B\ne0$，约去得 $\cos A=\frac12$。又 $0<A<\pi$，所以 $A=\frac{\pi}{3}$。

## 例 2：已知一角及对边，求面积和周长的最值

在 $\triangle ABC$ 中，$A=\frac{\pi}{3}$，$a=2$。（1）求面积的最大值；（2）求周长的取值范围。

### 解

由余弦定理，$b$、$c$ 满足

$$4=b^2+c^2-2bc\cos\frac{\pi}{3}=b^2+c^2-bc.$$

（1）因为 $b^2+c^2\ge2bc$，所以 $4=b^2+c^2-bc\ge2bc-bc=bc$，即 $bc\le4$，当且仅当 $b=c=2$ 时取等号。于是

$$S=\frac12bc\sin A=\frac{\sqrt3}{4}bc\le\sqrt3,$$

面积的最大值是 $\sqrt3$（此时三角形是等边三角形）。

（2）把约束配方成含 $b+c$ 的形式：$4=(b+c)^2-3bc$。因为 $bc\le\left(\frac{b+c}{2}\right)^2$，所以

$$4=(b+c)^2-3bc\ge(b+c)^2-\frac34(b+c)^2=\frac14(b+c)^2,$$

即 $(b+c)^2\le16$，$b+c\le4$，当且仅当 $b=c=2$ 时取等号。又三角形两边之和大于第三边，$b+c>a=2$。

所以 $2<b+c\le4$，周长 $a+b+c$ 的取值范围是 $(4,6]$。

## 例 3：锐角三角形中的取值范围

在锐角 $\triangle ABC$ 中，$A=\frac{\pi}{3}$，$a=\sqrt3$，求 $b+c$ 的取值范围。

### 解

有“锐角三角形”的限制，用函数的方法。

**第一步，用正弦定理把边化成角。** $2R=\frac{a}{\sin A}=\frac{\sqrt3}{\frac{\sqrt3}{2}}=2$，所以 $b=2\sin B$，$c=2\sin C=2\sin\left(\frac{2\pi}{3}-B\right)$。

**第二步，化成一个角的一个三角函数。**

$$\begin{aligned}b+c&=2\sin B+2\left(\frac{\sqrt3}{2}\cos B+\frac12\sin B\right)\\&=3\sin B+\sqrt3\cos B\\&=2\sqrt3\sin\left(B+\frac{\pi}{6}\right).\end{aligned}$$

**第三步，确定角的范围。** 锐角三角形要求 $0<B<\frac{\pi}{2}$ 且 $0<C=\frac{2\pi}{3}-B<\frac{\pi}{2}$，所以 $\frac{\pi}{6}<B<\frac{\pi}{2}$，从而 $\frac{\pi}{3}<B+\frac{\pi}{6}<\frac{2\pi}{3}$。

**第四步，求值域。** 当 $B+\frac{\pi}{6}\in\left(\frac{\pi}{3},\frac{2\pi}{3}\right)$ 时，$\sin\left(B+\frac{\pi}{6}\right)\in\left(\frac{\sqrt3}{2},1\right]$（在 $\frac{\pi}{2}$ 处取到最大值 $1$，两个端点处的值 $\frac{\sqrt3}{2}$ 取不到）。

所以 $b+c\in\left(3,2\sqrt3\right]$。

对比例 2 的方法：如果没有“锐角”的限制，$B\in\left(0,\frac{2\pi}{3}\right)$，下界会是 $\sqrt3$ 而不是 $3$。限制条件改变的正是角的范围。

## 例 4：测量不可到达的两点间的距离

$A$、$B$ 两点都在河的对岸，无法直接到达。在河的这一侧选取相距 $100\ \text{m}$ 的两点 $C$、$D$（$A$、$B$ 在直线 $CD$ 的同侧），测得 $\angle ACD=60^\circ$，$\angle ADC=60^\circ$，$\angle BCD=30^\circ$，$\angle BDC=120^\circ$。求 $A$、$B$ 两点间的距离。

```geo
点: C(0,0) D(4,0) A(2,3.46) B(6,3.46)
线段: C-D C-A D-A C-B D-B
虚线: A-B
文字: (2,-0.35) 100 m
```

### 解

$AB$ 所在的 $\triangle ABC$ 中，目前只知道 $\angle ACB=\angle ACD-\angle BCD=60^\circ-30^\circ=30^\circ$，还缺 $AC$、$BC$ 两条边，需要先在别的三角形里求出来。

**在 $\triangle ACD$ 中求 $AC$。** $\angle ACD=\angle ADC=60^\circ$，所以 $\triangle ACD$ 是等边三角形，$AC=CD=100$。

**在 $\triangle BCD$ 中求 $BC$。** $\angle CBD=180^\circ-30^\circ-120^\circ=30^\circ$。由正弦定理，

$$\frac{BC}{\sin\angle BDC}=\frac{CD}{\sin\angle CBD},\qquad BC=\frac{100\sin120^\circ}{\sin30^\circ}=100\sqrt3.$$

**在 $\triangle ABC$ 中求 $AB$。** 已知两边及夹角，用余弦定理：

$$AB^2=AC^2+BC^2-2\cdot AC\cdot BC\cdot\cos30^\circ=10000+30000-2\times100\times100\sqrt3\times\frac{\sqrt3}{2}=10000.$$

所以 $AB=100\ \text{m}$。

# 易错点

- 边化角时约去 $\sin A$、$\cos A$ 之类的因式却不说明它不为零。$\sin A$ 在三角形内一定不为零，可以约；$\cos A$ 可能为零，不能随手约，应移项后提公因式。
- 由 $\sin2A=\sin2B$ 只得出 $A=B$，漏掉 $2A+2B=\pi$；由 $\sin A=\frac12$ 只写 $A=\frac{\pi}{6}$，漏掉 $\frac{5\pi}{6}$（或不检验是否应当舍去）。
- 求周长范围时只求了上界，忘了下界 $b+c>a$；或者取等条件 $b=c$ 没有检验。
- “锐角三角形”只限制了一个角。三个角都要小于 $\frac{\pi}{2}$，例如 $A=\frac{\pi}{3}$ 时 $B$ 的范围是 $\left(\frac{\pi}{6},\frac{\pi}{2}\right)$，不是 $\left(0,\frac{\pi}{2}\right)$。
- 测量题里把仰角、俯角画成与竖直线的夹角，或把方位角的起始方向（正北）、旋转方向（顺时针）弄错。

# 题库

## [fill] 难度1
在 $\triangle ABC$ 中，$a=3$，$b=5$，$\sin A=\frac13$，则 $\sin B=$ ____

= 5/9

### 解析
由正弦定理 $\frac{a}{\sin A}=\frac{b}{\sin B}$，得 $\sin B=\frac{b\sin A}{a}=\frac{5\times\frac13}{3}=\frac59$。

## [tf] 难度2
在 $\triangle ABC$ 中，若 $a\cos B=b\cos A$，则 $\triangle ABC$ 是等腰三角形。

= 对

### 解析
边化角：$\sin A\cos B=\sin B\cos A$，移项得 $\sin A\cos B-\cos A\sin B=\sin(A-B)=0$。因为 $-\pi<A-B<\pi$，所以 $A-B=0$，即 $A=B$，三角形是等腰三角形。注意它与“$a\cos A=b\cos B$”（等腰或直角）是两个不同的条件。

## [choice] 难度2
在 $\triangle ABC$ 中，若 $b\sin A=\sqrt3a\cos B$，则角 $B$ 等于

- (x) $\frac{\pi}{3}$
- ( ) $\frac{\pi}{6}$
- ( ) $\frac{2\pi}{3}$
- ( ) $\frac{\pi}{4}$

### 解析
边化角：$\sin B\sin A=\sqrt3\sin A\cos B$。三角形中 $\sin A\ne0$，约去得 $\sin B=\sqrt3\cos B$，即 $\tan B=\sqrt3$。又 $0<B<\pi$，所以 $B=\frac{\pi}{3}$。得到 $\frac{\pi}{6}$ 是把 $\tan B=\sqrt3$ 错记成了 $\tan B=\frac{\sqrt3}{3}$。

## [choice] 难度2
海上有 $A$、$B$ 两个小岛相距 $10$ 海里，从 $A$ 岛望 $C$ 岛和 $B$ 岛成 $60^\circ$ 的视角，从 $B$ 岛望 $C$ 岛和 $A$ 岛成 $75^\circ$ 的视角，则 $B$、$C$ 两岛之间的距离是

- (x) $5\sqrt6$ 海里
- ( ) $10\sqrt3$ 海里
- ( ) $\frac{10\sqrt6}{3}$ 海里
- ( ) $5\sqrt2$ 海里

### 解析
在 $\triangle ABC$ 中，$A=60^\circ$，$B=75^\circ$，所以 $C=45^\circ$，已知边 $AB=10$ 的对角是 $C$。由正弦定理 $\frac{BC}{\sin A}=\frac{AB}{\sin C}$，$BC=\frac{10\sin60^\circ}{\sin45^\circ}=\frac{10\times\frac{\sqrt3}{2}}{\frac{\sqrt2}{2}}=5\sqrt6$。$\frac{10\sqrt6}{3}$ 是把比例式中的两个正弦写反了。

## [choice] 难度3
在 $\triangle ABC$ 中，若 $\sin A:\sin B:\sin C=3:5:7$，则这个三角形的最大内角是

- (x) $120^\circ$
- ( ) $150^\circ$
- ( ) $135^\circ$
- ( ) $90^\circ$

### 解析
由正弦定理，$a:b:c=\sin A:\sin B:\sin C=3:5:7$。设 $a=3k$，$b=5k$，$c=7k$（$k>0$），最大边 $c$ 对最大角 $C$：$\cos C=\frac{9k^2+25k^2-49k^2}{2\times3k\times5k}=\frac{-15}{30}=-\frac12$，所以 $C=120^\circ$。先角化边、再用余弦定理，是处理“正弦之比”的标准做法。

## [choice] 难度3
在 $\triangle ABC$ 中，$A=\frac{2\pi}{3}$，$a=7$，$b+c=8$，则 $\triangle ABC$ 的面积为

- (x) $\frac{15\sqrt3}{4}$
- ( ) $\frac{15\sqrt3}{2}$
- ( ) $\frac{5\sqrt3}{4}$
- ( ) $\frac{15}{4}$

### 解析
由余弦定理 $a^2=b^2+c^2-2bc\cos\frac{2\pi}{3}=b^2+c^2+bc=(b+c)^2-bc$，即 $49=64-bc$，$bc=15$。面积 $S=\frac12bc\sin A=\frac12\times15\times\frac{\sqrt3}{2}=\frac{15\sqrt3}{4}$。如果误按 $A=\frac{\pi}{3}$ 配方成 $(b+c)^2-3bc$，会得到 $bc=5$ 和 $\frac{5\sqrt3}{4}$；忘记乘 $\frac12$ 会得到 $\frac{15\sqrt3}{2}$。本题不需要分别求出 $b$、$c$，“整体求 $bc$”是关键。

## [multi] 难度4
在 $\triangle ABC$ 中，下列命题正确的有

- (x) 若 $\sin^2A+\sin^2B<\sin^2C$，则 $\triangle ABC$ 是钝角三角形
- (x) 若 $A>B$，则 $\cos A<\cos B$
- ( ) 若 $a\cos A=b\cos B$，则 $\triangle ABC$ 是等腰三角形
- (x) 若 $\triangle ABC$ 是锐角三角形，则 $\sin A>\cos B$

### 解析
由 $\sin^2A+\sin^2B<\sin^2C$：角化边得 $a^2+b^2<c^2$，$\cos C<0$，$C$ 为钝角，是钝角三角形，正确。由 $A>B$ 推 $\cos A<\cos B$：$A$、$B$ 都在 $(0,\pi)$ 内，角从 $0$ 增大到 $\pi$ 时，终边与单位圆交点的横坐标从 $1$ 一直减小到 $-1$，即余弦在 $(0,\pi)$ 上递减，所以 $A>B$ 时 $\cos A<\cos B$，正确。由 $a\cos A=b\cos B$ 推等腰：边化角得 $\sin A\cos A=\sin B\cos B$，即 $\sin2A=\sin2B$，所以 $2A=2B$ 或 $2A+2B=\pi$，三角形是等腰三角形**或**直角三角形（如 $A=30^\circ$，$B=60^\circ$ 满足条件却不等腰），错误。关于 $\sin A>\cos B$：锐角三角形中 $C<\frac{\pi}{2}$，所以 $A+B>\frac{\pi}{2}$，$A>\frac{\pi}{2}-B$，两边都是锐角，而正弦在 $\left(0,\frac{\pi}{2}\right)$ 上递增，故 $\sin A>\sin\left(\frac{\pi}{2}-B\right)=\cos B$，正确。

## [fill] 难度4
在 $\triangle ABC$ 中，$C=\frac{2\pi}{3}$，$c=2\sqrt3$，则 $a+b$ 的最大值是 ____

= 4

### 解析
由余弦定理，$12=a^2+b^2-2ab\cos\frac{2\pi}{3}=a^2+b^2+ab=(a+b)^2-ab$。因为 $ab\le\left(\frac{a+b}{2}\right)^2$，所以 $12\ge(a+b)^2-\frac14(a+b)^2=\frac34(a+b)^2$，即 $(a+b)^2\le16$，$a+b\le4$。当 $a=b=2$ 时，$a^2+b^2+ab=12$ 成立，等号可以取到，所以最大值是 $4$。

## [open] 难度4
在 $\triangle ABC$ 中，角 $A$、$B$、$C$ 的对边分别为 $a$、$b$、$c$，已知 $2c\cos C=a\cos B+b\cos A$。

（1）求角 $C$；

（2）若 $c=\sqrt{13}$，$\triangle ABC$ 的面积为 $3\sqrt3$，求 $\triangle ABC$ 的周长。

### 解析
（1）用正弦定理边化角：

$$2\sin C\cos C=\sin A\cos B+\sin B\cos A=\sin(A+B)=\sin C.$$

三角形中 $\sin C\ne0$，所以 $\cos C=\frac12$。又 $0<C<\pi$，故 $C=\frac{\pi}{3}$。

（2）由面积公式 $S=\frac12ab\sin C=\frac{\sqrt3}{4}ab=3\sqrt3$，得 $ab=12$。

由余弦定理 $c^2=a^2+b^2-2ab\cos C=a^2+b^2-ab=(a+b)^2-3ab$，代入 $c^2=13$，$ab=12$：

$$13=(a+b)^2-36,\qquad(a+b)^2=49,\qquad a+b=7.$$

所以周长为 $a+b+c=7+\sqrt{13}$。

（检验：$a+b=7$、$ab=12$ 对应 $a$、$b$ 为 $3$ 和 $4$，此时 $a^2+b^2-ab=9+16-12=13$，吻合。）求周长时不必分别求出 $a$、$b$，把 $a+b$ 当作整体即可。

## [open] 难度5
在锐角 $\triangle ABC$ 中，角 $A$、$B$、$C$ 的对边分别为 $a$、$b$、$c$，已知 $a\cos C+\frac12c=b$。

（1）求角 $A$；

（2）若 $b=2$，求 $\triangle ABC$ 面积的取值范围。

### 解析
（1）边化角：$\sin A\cos C+\frac12\sin C=\sin B$。把 $\sin B=\sin(A+C)=\sin A\cos C+\cos A\sin C$ 代入，两边消去 $\sin A\cos C$：

$$\frac12\sin C=\cos A\sin C.$$

$\sin C\ne0$，所以 $\cos A=\frac12$，又 $0<A<\pi$，故 $A=\frac{\pi}{3}$。

（2）**把面积表示成一个变量的函数。** $S=\frac12bc\sin A=\frac12\times2\times c\times\frac{\sqrt3}{2}=\frac{\sqrt3}{2}c$，只需求 $c$ 的范围。

由正弦定理 $c=\frac{b\sin C}{\sin B}=\frac{2\sin C}{\sin B}$，而 $C=\frac{2\pi}{3}-B$，$\sin C=\frac{\sqrt3}{2}\cos B+\frac12\sin B$，所以

$$c=\frac{\sqrt3\cos B+\sin B}{\sin B}=\frac{\sqrt3}{\tan B}+1.$$

**确定 $B$ 的范围。** 锐角三角形要求 $0<B<\frac{\pi}{2}$ 且 $0<C=\frac{2\pi}{3}-B<\frac{\pi}{2}$，所以 $\frac{\pi}{6}<B<\frac{\pi}{2}$。

**求值域。** $B\in\left(\frac{\pi}{6},\frac{\pi}{2}\right)$ 时，$\tan B$ 从 $\frac{\sqrt3}{3}$ 递增到正无穷（两端都取不到），所以 $\tan B>\frac{\sqrt3}{3}$，$0<\frac{1}{\tan B}<\sqrt3$，$0<\frac{\sqrt3}{\tan B}<3$，从而 $1<c<4$。

因此 $S=\frac{\sqrt3}{2}c\in\left(\frac{\sqrt3}{2},2\sqrt3\right)$。

（几何解释：固定 $A=\frac{\pi}{3}$ 和 $b=AC=2$，点 $B$ 在射线上移动。$C=\frac{\pi}{2}$ 时 $c=\frac{b}{\cos A}=4$；$B=\frac{\pi}{2}$ 时 $c=b\cos A=1$。锐角三角形正好夹在这两个直角三角形之间，且两个端点都取不到。）如果忽略“锐角”这个条件，会误以为 $c$ 可以取任意正数。
