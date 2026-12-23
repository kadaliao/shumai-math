---
id: m-geo-trig
summary: 在直角三角形中用边的比定义锐角的正弦、余弦、正切，熟记三个特殊角的函数值并会计算。
---

# 直觉

两段楼梯，哪一段更陡？只比高度不行，只比水平长度也不行，要看“每向前走一步，升高多少”，也就是**高度与水平长度的比**。这个比越大，楼梯越陡，楼梯与地面的夹角也越大。

把这个想法放进直角三角形：一个锐角的大小固定了，三角形可大可小，但所有这样的直角三角形都**相似**（两角分别相等），所以它们的边与边的**比值**都一样。也就是说，“对边比斜边”“邻边比斜边”“对边比邻边”这三个比，只由角的大小决定，与三角形画多大无关。

角度定了，比值就唯一确定——这正是函数的意思。这三个比分别叫做这个锐角的正弦、余弦、正切。有了它们，直角三角形中的“角”和“边”就能互相换算：以前知道两条边才能求第三条边，现在知道一条边和一个锐角，就能求出其余的边。

# 讲解

## 定义

在 $\mathrm{Rt}\triangle ABC$ 中，$\angle C=90^\circ$，$\angle A$、$\angle B$、$\angle C$ 的对边分别为 $a$、$b$、$c$。

```geo
点: A(0,0) C(4,0) B(4,3)
线段: A-C-B-A
直角: A-C-B
文字: (1.5,1.8) 斜边 c
文字: (5,1.5) 对边 a
文字: (2,-0.5) 邻边 b
```

$$\sin A=\frac{\angle A\text{ 的对边}}{\text{斜边}}=\frac ac,\qquad\cos A=\frac{\angle A\text{ 的邻边}}{\text{斜边}}=\frac bc,\qquad\tan A=\frac{\angle A\text{ 的对边}}{\angle A\text{ 的邻边}}=\frac ab.$$

锐角 $A$ 的正弦、余弦、正切统称为 $\angle A$ 的**锐角三角函数**。

几点说明：

- $\sin A$ 是一个完整的记号，表示一个**比值**（没有单位），不是 $\sin$ 乘 $A$；
- “对边”“邻边”是相对于某个锐角说的：$\angle A$ 的对边是 $\angle B$ 的邻边；
- 比值只与角的大小有关，与三角形的大小无关（因为相似三角形对应边成比例）。

## 特殊角的三角函数值

| | $30^\circ$ | $45^\circ$ | $60^\circ$ |
| --- | --- | --- | --- |
| $\sin\alpha$ | $\dfrac12$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt3}{2}$ |
| $\cos\alpha$ | $\dfrac{\sqrt3}{2}$ | $\dfrac{\sqrt2}{2}$ | $\dfrac12$ |
| $\tan\alpha$ | $\dfrac{\sqrt3}{3}$ | $1$ | $\sqrt3$ |

这张表不用死背，可以从两个三角形里“读”出来：

- 含 $30^\circ$ 角的直角三角形，三边的比是 $1:\sqrt3:2$（$30^\circ$ 的对边 $:$ $60^\circ$ 的对边 $:$ 斜边）；
- 等腰直角三角形，三边的比是 $1:1:\sqrt2$。

记忆小窍门：正弦值依次是 $\dfrac{\sqrt1}{2}$、$\dfrac{\sqrt2}{2}$、$\dfrac{\sqrt3}{2}$，余弦值把顺序倒过来。

## 基本性质

设 $\angle A$ 是锐角。

- **取值范围**：直角边小于斜边，所以 $0<\sin A<1$，$0<\cos A<1$；$\tan A>0$，可以大于 $1$。
- **增减性**：角越大，正弦值越大，正切值越大，余弦值越小。
- **互余两角的关系**：$\sin A=\cos(90^\circ-A)$，$\cos A=\sin(90^\circ-A)$。因为 $\angle A$ 的对边就是 $\angle B$ 的邻边。
- **同角关系**：$\sin^2A+\cos^2A=1$，$\tan A=\dfrac{\sin A}{\cos A}$。前者来自勾股定理：$\left(\dfrac ac\right)^2+\left(\dfrac bc\right)^2=\dfrac{a^2+b^2}{c^2}=1$。

其中 $\sin^2A$ 表示 $(\sin A)^2$。

## 求三角函数值的常用方法

1. **直接用定义**：知道两边，先用勾股定理求第三边，再写比值。
2. **设参数**：已知一个三角函数值（一个比），设出两条边（如 $3k$、$5k$），用勾股定理表示第三边，$k$ 在求比值时会约掉。
3. **构造直角三角形**：角不在直角三角形中时，作高把它放进直角三角形。

# 例题

## 例 1：用定义求值

在 $\mathrm{Rt}\triangle ABC$ 中，$\angle C=90^\circ$，$AC=3$，$BC=4$，求 $\angle A$ 的三个三角函数值。

### 解

先求斜边：$AB=\sqrt{AC^2+BC^2}=\sqrt{9+16}=5$。

对 $\angle A$ 来说，对边是 $BC=4$，邻边是 $AC=3$，斜边是 $AB=5$，所以

$$\sin A=\frac{BC}{AB}=\frac45,\qquad\cos A=\frac{AC}{AB}=\frac35,\qquad\tan A=\frac{BC}{AC}=\frac43.$$

## 例 2：知一求二

在 $\mathrm{Rt}\triangle ABC$ 中，$\angle C=90^\circ$，$\sin A=\dfrac35$，求 $\cos A$ 和 $\tan A$ 的值。

### 解

$\sin A=\dfrac{BC}{AB}=\dfrac35$ 只告诉我们两边的比，不知道具体长度，所以设参数。

设 $BC=3k$，$AB=5k$（$k>0$），由勾股定理

$$AC=\sqrt{AB^2-BC^2}=\sqrt{25k^2-9k^2}=4k.$$

所以 $\cos A=\dfrac{AC}{AB}=\dfrac{4k}{5k}=\dfrac45$，$\tan A=\dfrac{BC}{AC}=\dfrac{3k}{4k}=\dfrac34$。

也可以用同角关系：$\cos A=\sqrt{1-\sin^2A}=\sqrt{1-\dfrac{9}{25}}=\dfrac45$（锐角的余弦为正），$\tan A=\dfrac{\sin A}{\cos A}=\dfrac34$。

## 例 3：特殊角的混合运算

计算：$2\sin30^\circ+\sqrt2\cos45^\circ-\sqrt3\tan30^\circ$。

### 解

把特殊角的函数值代入，再按实数运算法则计算：

$$\begin{aligned}\text{原式}&=2\times\frac12+\sqrt2\times\frac{\sqrt2}{2}-\sqrt3\times\frac{\sqrt3}{3}\\&=1+1-1\\&=1.\end{aligned}$$

## 例 4：不在直角三角形中的角

如图，在 $\triangle ABC$ 中，$AB=AC=5$，$BC=6$，求 $\sin B$ 的值。

```geo
点: A(3,4) B(0,0) C(6,0) D(3,0)
线段: A-B-C-A
虚线: A-D
直角: A-D-C
```

### 解

$\triangle ABC$ 不是直角三角形，不能直接写 $\sin B$，要先把 $\angle B$ 放进一个直角三角形。

过点 $A$ 作 $AD\perp BC$ 于点 $D$。因为 $AB=AC$，所以 $BD=\frac12BC=3$（三线合一）。

在 $\mathrm{Rt}\triangle ABD$ 中，$AD=\sqrt{AB^2-BD^2}=\sqrt{25-9}=4$，所以

$$\sin B=\frac{AD}{AB}=\frac45.$$

# 易错点

- 对边、邻边找错。先确定是哪个角，再看哪条直角边“正对着”它；$\sin A$ 与 $\sin B$ 用的对边不同。
- 在非直角三角形中直接套定义。三角函数的定义只能在**直角三角形**中使用，否则要先作高。
- 认为三角形的边扩大若干倍，三角函数值也跟着扩大。比值只与角的大小有关。
- 特殊角的值记混，尤其是 $\sin30^\circ=\dfrac12$ 与 $\cos30^\circ=\dfrac{\sqrt3}{2}$、$\tan30^\circ=\dfrac{\sqrt3}{3}$ 与 $\tan60^\circ=\sqrt3$。
- 以为 $\sin(\alpha+\beta)=\sin\alpha+\sin\beta$ 或 $\sin60^\circ=2\sin30^\circ$。三角函数不能这样“拆括号”。

# 题库

## [choice] 难度1
在 $\mathrm{Rt}\triangle ABC$ 中，$\angle C=90^\circ$，$AB=13$，$BC=5$，则 $\sin A$ 的值是

- (x) $\dfrac{5}{13}$
- ( ) $\dfrac{12}{13}$
- ( ) $\dfrac{5}{12}$
- ( ) $\dfrac{13}{5}$

### 解析
$\angle A$ 的对边是 $BC=5$，斜边是 $AB=13$，所以 $\sin A=\dfrac{5}{13}$。$\dfrac{12}{13}$ 是 $\cos A$（邻边 $AC=12$），$\dfrac{5}{12}$ 是 $\tan A$；$\dfrac{13}{5}$ 大于 $1$，不可能是正弦值。

## [fill] 难度1
计算：$\sin30^\circ+\cos60^\circ=$ ____

= 1

### 解析
$\sin30^\circ=\dfrac12$，$\cos60^\circ=\dfrac12$，和为 $1$。这两个值相等并不是巧合：$30^\circ$ 与 $60^\circ$ 互余，$\sin30^\circ=\cos(90^\circ-30^\circ)=\cos60^\circ$。

## [tf] 难度1
把一个直角三角形的各边都扩大为原来的 $2$ 倍，锐角 $A$ 的正弦值也扩大为原来的 $2$ 倍。

= 错

### 解析
各边都扩大为 $2$ 倍后，新三角形与原三角形相似，$\angle A$ 的大小不变，对边与斜边的比 $\dfrac{2a}{2c}=\dfrac ac$ 也不变。三角函数值只由角的大小决定。

## [choice] 难度2
已知 $\angle A$ 是锐角，且 $\cos A=\dfrac12$，则 $\angle A$ 等于

- ( ) $30^\circ$
- ( ) $45^\circ$
- (x) $60^\circ$
- ( ) $75^\circ$

### 解析
$\cos60^\circ=\dfrac12$，而锐角的余弦值随角的增大而减小，不同的锐角余弦值不同，所以 $\angle A=60^\circ$。选 $30^\circ$ 是把 $\cos A=\dfrac12$ 与 $\sin30^\circ=\dfrac12$ 记混了。

## [choice] 难度3
已知 $\angle A$ 是锐角，$\sin A=\dfrac{5}{13}$，则 $\tan A$ 的值是

- (x) $\dfrac{5}{12}$
- ( ) $\dfrac{12}{5}$
- ( ) $\dfrac{12}{13}$
- ( ) $\dfrac{5}{13}$

### 解析
把 $\angle A$ 放在 $\angle C=90^\circ$ 的直角三角形中，设对边 $BC=5k$，斜边 $AB=13k$，则邻边 $AC=\sqrt{169k^2-25k^2}=12k$，所以 $\tan A=\dfrac{5k}{12k}=\dfrac{5}{12}$。$\dfrac{12}{13}$ 是 $\cos A$，$\dfrac{12}{5}$ 是把正切的分子分母写反了。

## [multi] 难度3
设 $\angle A$ 是锐角，下列结论正确的有

- (x) $\sin A=\cos(90^\circ-A)$
- (x) $\sin^2A+\cos^2A=1$
- ( ) $\sin A$ 的值随 $\angle A$ 的增大而减小
- (x) $\tan A=\dfrac{\sin A}{\cos A}$
- ( ) $\sin60^\circ=2\sin30^\circ$

### 解析
在 $\angle C=90^\circ$ 的直角三角形中，$\sin A=\dfrac ac=\cos B=\cos(90^\circ-A)$；$\sin^2A+\cos^2A=\dfrac{a^2+b^2}{c^2}=1$；$\dfrac{\sin A}{\cos A}=\dfrac ac\div\dfrac bc=\dfrac ab=\tan A$。正弦值随锐角的增大而**增大**（余弦值才减小）。$\sin60^\circ=\dfrac{\sqrt3}{2}$，而 $2\sin30^\circ=1$，两者不相等。

## [choice] 难度3
下列大小关系中，正确的是

- (x) $\cos50^\circ<\sin50^\circ<\tan50^\circ$
- ( ) $\sin50^\circ<\cos50^\circ<\tan50^\circ$
- ( ) $\tan50^\circ<\sin50^\circ<\cos50^\circ$
- ( ) $\cos50^\circ<\tan50^\circ<\sin50^\circ$

### 解析
把它们化成容易比较的形式。$\cos50^\circ=\sin40^\circ$，正弦值随角增大而增大，所以 $\sin40^\circ<\sin50^\circ$，即 $\cos50^\circ<\sin50^\circ$。又 $\sin50^\circ<1$，而 $\tan50^\circ>\tan45^\circ=1$，所以 $\sin50^\circ<\tan50^\circ$。综上 $\cos50^\circ<\sin50^\circ<\tan50^\circ$。

## [choice] 难度4
如图，在 $\triangle ABC$ 中，$\angle B=30^\circ$，$\angle C=45^\circ$，$AB=8$，则 $AC$ 的长是

```geo
点: A(6.93,4) B(0,0) C(10.93,0) D(6.93,0)
线段: A-B-C-A
虚线: A-D
直角: A-D-C
```

- ( ) $4$
- (x) $4\sqrt2$
- ( ) $4\sqrt3$
- ( ) $8\sqrt2$

### 解析
过点 $A$ 作 $AD\perp BC$ 于点 $D$。在 $\mathrm{Rt}\triangle ABD$ 中，$\sin B=\dfrac{AD}{AB}$，所以 $AD=AB\cdot\sin30^\circ=8\times\dfrac12=4$。在 $\mathrm{Rt}\triangle ACD$ 中，$\sin C=\dfrac{AD}{AC}$，所以 $AC=\dfrac{AD}{\sin45^\circ}=4\div\dfrac{\sqrt2}{2}=4\sqrt2$。高 $AD$ 是两个直角三角形的公共边，起“桥梁”作用。$4$ 是 $AD$ 的长，$4\sqrt3$ 是 $BD$ 的长。

## [open] 难度4
（1）在 $\mathrm{Rt}\triangle ABC$ 中，$\angle C=90^\circ$，证明：$\sin^2A+\cos^2A=1$。

（2）已知 $\angle A$ 是锐角，且 $\sin A+\cos A=\dfrac75$，求 $\sin A\cdot\cos A$ 的值。

### 解析
（1）证明：设 $\angle A$、$\angle B$、$\angle C$ 的对边分别为 $a$、$b$、$c$。由定义，$\sin A=\dfrac ac$，$\cos A=\dfrac bc$。因为 $\angle C=90^\circ$，由勾股定理 $a^2+b^2=c^2$，所以

$$\sin^2A+\cos^2A=\frac{a^2}{c^2}+\frac{b^2}{c^2}=\frac{a^2+b^2}{c^2}=\frac{c^2}{c^2}=1.$$

（2）把已知等式两边平方：

$$(\sin A+\cos A)^2=\sin^2A+2\sin A\cos A+\cos^2A=\frac{49}{25}.$$

由（1），$\sin^2A+\cos^2A=1$，所以 $1+2\sin A\cos A=\dfrac{49}{25}$，

$$\sin A\cos A=\frac12\left(\frac{49}{25}-1\right)=\frac{12}{25}.$$

（事实上，这时 $\sin A$、$\cos A$ 一个是 $\dfrac35$、一个是 $\dfrac45$，对应三边之比为 $3:4:5$ 的直角三角形。）

## [open] 难度5
$15^\circ$ 不是特殊角，但可以借助含 $30^\circ$ 角的直角三角形求出 $\tan15^\circ$ 的准确值。如图，在 $\mathrm{Rt}\triangle ABC$ 中，$\angle C=90^\circ$，$\angle ABC=30^\circ$，延长 $CB$ 到点 $D$，使 $BD=AB$，连接 $AD$。请利用这个图形求 $\tan15^\circ$ 的值。

```geo
点: A(0,2) C(0,0) B(3.46,0) D(7.46,0)
线段: A-C C-D A-B A-D
直角: A-C-B
```

### 解析
**先说明 $\angle D=15^\circ$。** 因为 $BD=AB$，所以 $\angle D=\angle BAD$（等边对等角）。又 $\angle ABC$ 是 $\triangle ABD$ 的外角，所以 $\angle ABC=\angle D+\angle BAD=2\angle D$，于是 $\angle D=\dfrac12\times30^\circ=15^\circ$。

**再求各边的长。** 设 $AC=1$。在 $\mathrm{Rt}\triangle ABC$ 中，$\angle ABC=30^\circ$，所以 $AB=2AC=2$，$BC=\sqrt{AB^2-AC^2}=\sqrt3$。

于是 $BD=AB=2$，$CD=CB+BD=\sqrt3+2$。

**最后在 $\mathrm{Rt}\triangle ACD$ 中用定义。**

$$\tan15^\circ=\tan D=\frac{AC}{CD}=\frac{1}{2+\sqrt3}=\frac{2-\sqrt3}{(2+\sqrt3)(2-\sqrt3)}=2-\sqrt3.$$

所以 $\tan15^\circ=2-\sqrt3\approx0.268$。用同样的“构造等腰三角形得到半角”的方法，还可以由 $45^\circ$ 求出 $\tan22.5^\circ=\sqrt2-1$。
