---
id: m-geo-solvetri
summary: 由直角三角形的已知边角求出其余边角，并用它解决仰角俯角、坡度、方位角等测量问题。
---

# 直觉

站在地面上，怎样知道远处一座塔有多高？塔顶够不着，卷尺用不上。但有两样东西是好量的：你到塔底的水平距离，和你抬头看塔顶时视线与水平线的夹角。塔、地面、视线正好围成一个直角三角形——知道一条直角边和一个锐角，另一条直角边（塔高）用正切一算就出来了。

这就是“解直角三角形”：直角三角形除直角外还有三条边、两个锐角共五个元素，只要知道其中**两个（至少有一条边）**，就能把其余三个全部求出来。工具只有三样：勾股定理管三条边，两锐角互余管两个角，锐角三角函数把边和角联系起来。

实际问题千变万化——测楼高、算坡长、定航向——但做法始终是同一个套路：**画图，找（或作）直角三角形，把已知量和未知量放进同一个直角三角形里，选一个合适的三角函数列式。**

# 讲解

## 解直角三角形的依据

在 $\mathrm{Rt}\triangle ABC$ 中，$\angle C=90^\circ$，三边为 $a$、$b$、$c$：

- 三边之间：$a^2+b^2=c^2$；
- 两锐角之间：$\angle A+\angle B=90^\circ$；
- 边角之间：$\sin A=\dfrac ac$，$\cos A=\dfrac bc$，$\tan A=\dfrac ab$。

由直角三角形中的已知元素求出其余未知元素的过程，叫做**解直角三角形**。

## 四种基本类型

| 已知 | 解法 |
| --- | --- |
| 斜边 $c$ 和锐角 $A$ | $\angle B=90^\circ-\angle A$，$a=c\sin A$，$b=c\cos A$ |
| 直角边 $a$ 和锐角 $A$ | $\angle B=90^\circ-\angle A$，$c=\dfrac{a}{\sin A}$，$b=\dfrac{a}{\tan A}$ |
| 两条直角边 $a$、$b$ | $c=\sqrt{a^2+b^2}$，由 $\tan A=\dfrac ab$ 求 $\angle A$ |
| 斜边 $c$ 和直角边 $a$ | $b=\sqrt{c^2-a^2}$，由 $\sin A=\dfrac ac$ 求 $\angle A$ |

选择关系式的口诀：**有斜（边）用弦，无斜用切；宁乘勿除；取原避中**（尽量用题目给的原始数据，少用中间算出来的近似值）。只知道两个锐角是解不出来的，因为相似的直角三角形有无数个。

## 测量中的常用术语

- **仰角、俯角**：视线与**水平线**所成的角。视线在水平线上方叫仰角，在下方叫俯角。
- **坡度（坡比）**：坡面的铅直高度 $h$ 与水平宽度 $l$ 的比，$i=\dfrac hl$，常写成 $1:m$ 的形式。坡面与水平面的夹角 $\alpha$ 叫坡角，$i=\tan\alpha$。坡度越大，坡越陡。
- **方位角**：如“北偏东 $60^\circ$”，表示从正北方向向东偏转 $60^\circ$。画图时先在观测点画出“上北下南、左西右东”的方向线。

## 不是直角三角形怎么办

实际问题中的三角形常常不是直角三角形，办法是**作高**，把它分成两个直角三角形。作高时不要破坏已知的特殊角。常见两种图形：

- **“背靠背”型**：两个直角三角形在公共高的两侧，底边相加。
- **“母子”型**：两个直角三角形在公共高的同侧，底边相减。

公共的高是连接两个直角三角形的桥梁，通常设它为 $x$，用 $x$ 表示两条底边，再根据底边的和或差列方程。

## 解题步骤

1. 审题，画出示意图，把实际问题转化为几何问题；
2. 找出或构造直角三角形，标明已知量和未知量；
3. 选择合适的边角关系列式（或列方程）；
4. 计算，按要求取近似值，写出答案并带上单位。

# 例题

## 例 1：解直角三角形

在 $\mathrm{Rt}\triangle ABC$ 中，$\angle C=90^\circ$，$\angle A=30^\circ$，斜边 $AB=8$。解这个直角三角形。

### 解

“解直角三角形”就是求出所有未知的边和角：$\angle B$、$BC$、$AC$。

$\angle B=90^\circ-\angle A=60^\circ$。

已知斜边求对边，用正弦：$BC=AB\cdot\sin A=8\times\dfrac12=4$。

已知斜边求邻边，用余弦：$AC=AB\cdot\cos A=8\times\dfrac{\sqrt3}{2}=4\sqrt3$。

## 例 2：两次测仰角（“母子”型）

如图，为了测量塔 $CD$ 的高度，在地面上的点 $A$ 处测得塔顶 $C$ 的仰角为 $30^\circ$，沿 $AD$ 方向向塔前进 $40\ \text{m}$ 到达点 $B$，测得塔顶 $C$ 的仰角为 $60^\circ$。点 $A$、$B$、$D$ 在同一条水平直线上，$CD\perp AD$。求塔高 $CD$（结果保留根号）。

```geo
点: A(0,0) B(4,0) D(6,0) C(6,3.46)
线段: A-D D-C A-C B-C
直角: A-D-C
```

### 解

$CD$ 是 $\mathrm{Rt}\triangle ACD$ 和 $\mathrm{Rt}\triangle BCD$ 的公共直角边，设 $CD=x\ \text{m}$。

在 $\mathrm{Rt}\triangle ACD$ 中，$\tan30^\circ=\dfrac{CD}{AD}$，所以 $AD=\dfrac{x}{\tan30^\circ}=\sqrt3x$。

在 $\mathrm{Rt}\triangle BCD$ 中，$\tan60^\circ=\dfrac{CD}{BD}$，所以 $BD=\dfrac{x}{\tan60^\circ}=\dfrac{\sqrt3}{3}x$。

因为 $AD-BD=AB=40$，所以

$$\sqrt3x-\frac{\sqrt3}{3}x=40,\qquad\frac{2\sqrt3}{3}x=40,\qquad x=20\sqrt3.$$

所以塔高 $CD=20\sqrt3\ \text{m}$（约 $34.6\ \text{m}$）。

另解：$\angle ACB=\angle CBD-\angle A=60^\circ-30^\circ=30^\circ=\angle A$，所以 $BC=AB=40$，$CD=BC\cdot\sin60^\circ=20\sqrt3$。

## 例 3：坡度

如图，一段斜坡 $AB$ 的坡度 $i=1:2.4$，坡长 $AB=13\ \text{m}$。求坡顶 $B$ 离地面的高度 $BC$。

```geo
点: A(0,0) C(12,0) B(12,5)
线段: A-C-B-A
直角: A-C-B
```

### 解

坡度是铅直高度与水平宽度的比，即 $\dfrac{BC}{AC}=\dfrac{1}{2.4}$。只知道比，就设参数。

设 $BC=x\ \text{m}$，则 $AC=2.4x\ \text{m}$。在 $\mathrm{Rt}\triangle ABC$ 中，由勾股定理

$$x^2+(2.4x)^2=13^2,\qquad 6.76x^2=169,\qquad x^2=25,\qquad x=5.$$

所以坡顶离地面的高度是 $5\ \text{m}$（水平宽度为 $12\ \text{m}$）。

注意坡度不是高度与坡长的比。把 $1:2.4$ 当成 $\dfrac{BC}{AB}$ 是这类题最常见的错误。

# 易错点

- 把仰角、俯角画成视线与**铅垂线**的夹角。它们都是视线与水平线的夹角；从 $A$ 看 $B$ 的仰角等于从 $B$ 看 $A$ 的俯角（内错角）。
- 把坡度当成“高度比坡长”，或者把坡度当成坡角。$i=\dfrac hl=\tan\alpha$，是铅直高度与**水平宽度**的比。
- 方位角的起始方向弄错。“北偏东 $60^\circ$”是从正北向东转 $60^\circ$，与正东方向的夹角是 $30^\circ$。
- 忘记加上测角仪或人眼的高度。
- 作高时把已知的特殊角分开了。应让 $30^\circ$、$45^\circ$、$60^\circ$ 这些角完整地留在直角三角形里。

# 题库

## [choice] 难度1
在 $\mathrm{Rt}\triangle ABC$ 中，$\angle C=90^\circ$，$\angle A=30^\circ$，$BC=3$，则斜边 $AB$ 的长是

- ( ) $1.5$
- ( ) $3\sqrt3$
- (x) $6$
- ( ) $3\sqrt2$

### 解析
$\sin A=\dfrac{BC}{AB}$，所以 $AB=\dfrac{BC}{\sin30^\circ}=3\div\dfrac12=6$。也就是“$30^\circ$ 角所对的直角边等于斜边的一半”。$3\sqrt3$ 是另一条直角边 $AC$ 的长。

## [fill] 难度1
一段斜坡的坡度 $i=1:2$，沿这段斜坡前进，水平方向每前进 $10\ \text{m}$，铅直方向升高 ____ m。

= 5

### 解析
坡度是铅直高度与水平宽度的比：$\dfrac{h}{10}=\dfrac12$，所以 $h=5$。

## [tf] 难度2
坡度 $i=1:\sqrt3$ 的斜坡，坡角是 $60^\circ$。

= 错

### 解析
坡度等于坡角的正切：$\tan\alpha=\dfrac{1}{\sqrt3}=\dfrac{\sqrt3}{3}$，所以 $\alpha=30^\circ$。坡角 $60^\circ$ 对应的坡度是 $\sqrt3:1$，比它陡得多。

## [choice] 难度2
从高 $30\ \text{m}$ 的楼顶 $A$ 处看地面上的点 $B$，俯角为 $30^\circ$，则点 $B$ 到楼底的水平距离是

- ( ) $15\ \text{m}$
- ( ) $10\sqrt3\ \text{m}$
- (x) $30\sqrt3\ \text{m}$
- ( ) $60\ \text{m}$

### 解析
设楼底为 $C$。俯角是视线 $AB$ 与过点 $A$ 的水平线的夹角，它与 $\angle ABC$ 是内错角，所以 $\angle ABC=30^\circ$。在 $\mathrm{Rt}\triangle ABC$ 中，$\tan30^\circ=\dfrac{AC}{BC}$，所以 $BC=\dfrac{30}{\tan30^\circ}=30\sqrt3\ \text{m}$。$10\sqrt3$ 是把俯角当成了 $\angle BAC$；$60$ 是视线 $AB$ 的长。

## [choice] 难度3
小明站在距旗杆底部 $20\ \text{m}$ 的地方，用高 $1.5\ \text{m}$ 的测角仪测得旗杆顶端的仰角为 $45^\circ$，则旗杆的高度是

- ( ) $18.5\ \text{m}$
- ( ) $20\ \text{m}$
- (x) $21.5\ \text{m}$
- ( ) $20\sqrt2\ \text{m}$

### 解析
过测角仪的观测点作水平线，旗杆顶端高出这条水平线的部分为 $20\times\tan45^\circ=20\ \text{m}$，再加上测角仪的高度 $1.5\ \text{m}$，旗杆高 $21.5\ \text{m}$。选 $20$ 是忘了加测角仪的高度；选 $18.5$ 是把它减掉了。

## [choice] 难度3
如图，无人机悬停在点 $C$ 处，距地面的高度 $CD=100\ \text{m}$。地面上 $A$、$B$ 两点与点 $D$ 在同一条直线上，且分别位于点 $D$ 的两侧。从点 $C$ 测得点 $A$ 的俯角为 $30^\circ$，点 $B$ 的俯角为 $45^\circ$，则 $A$、$B$ 两点间的距离是

```geo
点: A(0,0) D(3.46,0) B(5.46,0) C(3.46,2) e(0.4,2) f(6.2,2)
线段: A-B A-C C-B
虚线: C-D e-f
直角: A-D-C
```

- (x) $100(\sqrt3+1)\ \text{m}$
- ( ) $100(\sqrt3-1)\ \text{m}$
- ( ) $200\ \text{m}$
- ( ) $100\sqrt3\ \text{m}$

### 解析
俯角与地面上的角是内错角，所以 $\angle A=30^\circ$，$\angle B=45^\circ$。在 $\mathrm{Rt}\triangle ACD$ 中，$AD=\dfrac{CD}{\tan30^\circ}=100\sqrt3$；在 $\mathrm{Rt}\triangle BCD$ 中，$BD=\dfrac{CD}{\tan45^\circ}=100$。$A$、$B$ 在 $D$ 的两侧，所以 $AB=AD+BD=100(\sqrt3+1)\ \text{m}$。如果 $A$、$B$ 在 $D$ 的同侧，才是相减得 $100(\sqrt3-1)$。

## [fill] 难度3
一架长 $5\ \text{m}$ 的梯子斜靠在竖直的墙上，梯子与水平地面的夹角为 $37^\circ$，则梯子顶端距地面约 ____ m。（参考数据：$\sin37^\circ\approx0.60$，$\cos37^\circ\approx0.80$，$\tan37^\circ\approx0.75$）

= 3

### 解析
梯子是斜边，顶端的高度是 $37^\circ$ 角的对边，“有斜用弦”：高度 $=5\times\sin37^\circ\approx5\times0.60=3\ \text{m}$。如果用了 $\cos37^\circ$，得到的 $4\ \text{m}$ 是梯子底端到墙的距离。

## [choice] 难度4
如图，一艘船由西向东航行，在 $A$ 处测得小岛 $C$ 在北偏东 $60^\circ$ 方向；继续向东航行 $20$ 海里到达 $B$ 处，测得小岛 $C$ 在北偏东 $30^\circ$ 方向。则小岛 $C$ 到航线 $AB$ 的距离是

```geo
点: A(0,0) B(4,0) D(6,0) C(6,3.46) m(0,2.2) n(4,2.2)
线段: A-D A-C B-C
虚线: C-D
箭头: A-m B-n
直角: B-D-C
文字: (0,2.5) 北
文字: (4,2.5) 北
```

- ( ) $10$ 海里
- (x) $10\sqrt3$ 海里
- ( ) $20$ 海里
- ( ) $20\sqrt3$ 海里

### 解析
过点 $C$ 作 $CD\perp AB$，交 $AB$ 的延长线于点 $D$。北偏东 $60^\circ$ 说明 $\angle CAD=90^\circ-60^\circ=30^\circ$；北偏东 $30^\circ$ 说明 $\angle CBD=90^\circ-30^\circ=60^\circ$。因为 $\angle CBD$ 是 $\triangle ABC$ 的外角，所以 $\angle ACB=60^\circ-30^\circ=30^\circ=\angle CAB$，于是 $BC=AB=20$。在 $\mathrm{Rt}\triangle BCD$ 中，$CD=BC\cdot\sin60^\circ=20\times\dfrac{\sqrt3}{2}=10\sqrt3$ 海里。选 $10$ 是求了 $BD$；选 $20$ 是把 $BC$ 当成了距离。

## [open] 难度4
如图，在地面上的点 $A$ 处测得楼顶 $C$ 的仰角为 $37^\circ$，沿 $AD$ 方向向楼前进 $10\ \text{m}$ 到达点 $B$，测得楼顶 $C$ 的仰角为 $45^\circ$。点 $A$、$B$、$D$ 在同一条水平直线上，$CD\perp AD$。求楼高 $CD$。（参考数据：$\sin37^\circ\approx0.60$，$\cos37^\circ\approx0.80$，$\tan37^\circ\approx0.75$）

```geo
点: A(0,0) B(1,0) D(4,0) C(4,3)
线段: A-D D-C A-C B-C
直角: A-D-C
```

### 解析
设 $CD=x\ \text{m}$。

在 $\mathrm{Rt}\triangle BCD$ 中，$\angle CBD=45^\circ$，所以 $BD=CD=x$。

在 $\mathrm{Rt}\triangle ACD$ 中，$\tan37^\circ=\dfrac{CD}{AD}$，所以 $AD=\dfrac{x}{\tan37^\circ}\approx\dfrac{x}{0.75}=\dfrac43x$。

因为 $AD-BD=AB=10$，所以

$$\frac43x-x=10,\qquad\frac13x=10,\qquad x=30.$$

答：楼高 $CD$ 约为 $30\ \text{m}$。

这是“母子”型：两个直角三角形共用高 $CD$，在高的同侧，底边相减等于已知的 $AB$。

## [open] 难度5
如图，斜坡 $AB$ 的坡度 $i=1:2.4$，坡长 $AB=13\ \text{m}$，坡顶 $B$ 处连着一个水平平台 $BC$，平台上有一幢楼 $CD$，$CD\perp BC$。在坡底 $A$ 处测得楼顶 $D$ 的仰角为 $37^\circ$，在坡顶 $B$ 处测得楼顶 $D$ 的仰角为 $45^\circ$。点 $A$、$B$、$C$、$D$ 在同一竖直平面内。求楼高 $CD$。（参考数据：$\sin37^\circ\approx0.60$，$\cos37^\circ\approx0.80$，$\tan37^\circ\approx0.75$）

```geo
点: A(0,0) E(3,0) B(3,1.25) C(7,1.25) D(7,5.25) F(7,0)
线段: A-B B-C C-D
虚线: A-F B-E C-F A-D B-D
直角: A-E-B
直角: A-F-C
```

### 解析
过点 $B$ 作 $BE$ 垂直于过点 $A$ 的水平线，垂足为 $E$；延长 $DC$ 交这条水平线于点 $F$，则四边形 $BEFC$ 是矩形。

**第一步，由坡度求 $BE$、$AE$。** 因为 $i=\dfrac{BE}{AE}=\dfrac{1}{2.4}$，设 $BE=k$，$AE=2.4k$，由勾股定理 $k^2+(2.4k)^2=13^2$，解得 $k=5$。所以 $BE=5$，$AE=12$。

**第二步，设未知数。** 设 $CD=x\ \text{m}$。在 $\mathrm{Rt}\triangle BCD$ 中，$\angle DBC=45^\circ$，所以 $BC=CD=x$。

于是 $EF=BC=x$，$CF=BE=5$，$AF=AE+EF=12+x$，$DF=DC+CF=x+5$。

**第三步，在 $\mathrm{Rt}\triangle AFD$ 中列方程。** $\tan37^\circ=\dfrac{DF}{AF}$，即

$$\frac{x+5}{12+x}\approx0.75.$$

去分母得 $x+5=9+0.75x$，$0.25x=4$，$x=16$。

答：楼高 $CD$ 约为 $16\ \text{m}$。

检验：从 $A$ 看，高度差 $21$，水平距离 $28$，$\dfrac{21}{28}=0.75$；从 $B$ 看，高度差 $16$，水平距离 $16$，仰角 $45^\circ$，都符合。
