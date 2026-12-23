---
id: h-vec-dot
summary: 数量积把两个向量“乘”成一个数，用它统一处理长度、夹角、垂直和投影，并有简洁的坐标公式。
---

# 直觉

用绳子斜着拉一只箱子在水平地面上前进。物理课告诉我们，力 $\boldsymbol F$ 做的功是 $W=|\boldsymbol F||\boldsymbol s|\cos\theta$，其中 $\theta$ 是力与位移的夹角。为什么要乘 $\cos\theta$？因为只有力在前进方向上的那一部分才对“前进”有贡献：力与位移同向时全部有效；夹角越大，有效的部分越少；垂直时一点功也不做；方向相反时做负功。

这里出现了一种新的运算：两个向量（力和位移）“乘”在一起，结果却是一个**数**（功）。这个数衡量的是“两个向量在多大程度上朝着同一个方向”，以及它们的大小。

```geo
点: O(0,0) A(5,0) B(3,2.4) B1(3,0)
箭头: O-A O-B
虚线: B-B1
直角: B-B1-O
文字: (4.2,-0.3) a
文字: (1.3,1.4) b
文字: (1.5,-0.3) |b|cos θ
```

把它抽象出来就是数量积。它之所以重要，是因为长度和角度这两个最基本的几何量都藏在里面：一个向量与自己的数量积给出长度的平方，两个向量的数量积除以长度之积给出夹角的余弦。更妙的是，在坐标下它只是“对应坐标相乘再相加”，于是垂直、夹角、距离这些几何问题，都变成了简单的代数计算。

# 讲解

## 向量的夹角

把两个非零向量 $\boldsymbol a$、$\boldsymbol b$ 平移到**同一起点** $O$，作 $\overrightarrow{OA}=\boldsymbol a$，$\overrightarrow{OB}=\boldsymbol b$，则 $\angle AOB=\theta$ 叫做 $\boldsymbol a$ 与 $\boldsymbol b$ 的夹角，范围是 $0\le\theta\le\pi$。

- $\theta=0$：同向；$\theta=\pi$：反向；$\theta=\frac{\pi}{2}$：垂直，记作 $\boldsymbol a\perp\boldsymbol b$。
- 必须共起点。等边三角形 $ABC$ 中，$\overrightarrow{AB}$ 与 $\overrightarrow{AC}$ 的夹角是 $60^\circ$，但 $\overrightarrow{AB}$ 与 $\overrightarrow{BC}$ 的夹角是 $120^\circ$（把 $\overrightarrow{BC}$ 平移到以 $A$ 为起点再看）。

## 定义

$$\boldsymbol a\cdot\boldsymbol b=|\boldsymbol a||\boldsymbol b|\cos\theta.$$

规定零向量与任一向量的数量积为 $0$。数量积是一个**数**，它的正负由夹角决定：锐角（或同向）时为正，直角时为零，钝角（或反向）时为负。中间的点“$\cdot$”不能省略，也不能写成“$\times$”。

## 投影

设 $\boldsymbol a$、$\boldsymbol b$ 的夹角为 $\theta$，把它们平移到同一起点 $O$。过 $\boldsymbol b$ 的终点向 $\boldsymbol a$ 所在直线作垂线，从 $O$ 指向垂足的向量叫做 $\boldsymbol b$ 在 $\boldsymbol a$ 上的**投影向量**，它等于

$$|\boldsymbol b|\cos\theta\cdot\frac{\boldsymbol a}{|\boldsymbol a|}=\frac{\boldsymbol a\cdot\boldsymbol b}{|\boldsymbol a|^2}\,\boldsymbol a.$$

其中的数 $|\boldsymbol b|\cos\theta=\frac{\boldsymbol a\cdot\boldsymbol b}{|\boldsymbol a|}$ 可正可负，表示投影的“带符号的长度”。于是数量积有了几何意义：

$$\boldsymbol a\cdot\boldsymbol b=|\boldsymbol a|\times(\boldsymbol b\text{ 在 }\boldsymbol a\text{ 方向上投影的带符号长度}).$$

这在图形题里很好用：只要知道一个向量在另一个向量方向上的“影子”有多长，数量积就出来了。

## 性质

对非零向量 $\boldsymbol a$、$\boldsymbol b$：

- **求模**：$\boldsymbol a\cdot\boldsymbol a=|\boldsymbol a|^2$，简记为 $\boldsymbol a^2=|\boldsymbol a|^2$，所以 $|\boldsymbol a|=\sqrt{\boldsymbol a\cdot\boldsymbol a}$；
- **判垂直**：$\boldsymbol a\perp\boldsymbol b\iff\boldsymbol a\cdot\boldsymbol b=0$；
- **求夹角**：$\cos\theta=\frac{\boldsymbol a\cdot\boldsymbol b}{|\boldsymbol a||\boldsymbol b|}$；
- **不等式**：$|\boldsymbol a\cdot\boldsymbol b|\le|\boldsymbol a||\boldsymbol b|$，等号当且仅当两向量共线时成立。

## 运算律

- 交换律：$\boldsymbol a\cdot\boldsymbol b=\boldsymbol b\cdot\boldsymbol a$；
- 与数乘结合：$(\lambda\boldsymbol a)\cdot\boldsymbol b=\lambda(\boldsymbol a\cdot\boldsymbol b)=\boldsymbol a\cdot(\lambda\boldsymbol b)$；
- 分配律：$(\boldsymbol a+\boldsymbol b)\cdot\boldsymbol c=\boldsymbol a\cdot\boldsymbol c+\boldsymbol b\cdot\boldsymbol c$。

有了这三条，多项式的乘法公式照样成立：

$$(\boldsymbol a\pm\boldsymbol b)^2=\boldsymbol a^2\pm2\boldsymbol a\cdot\boldsymbol b+\boldsymbol b^2,\qquad(\boldsymbol a+\boldsymbol b)\cdot(\boldsymbol a-\boldsymbol b)=\boldsymbol a^2-\boldsymbol b^2.$$

求 $|\boldsymbol a+\boldsymbol b|$ 这类模长的通法就是“**先平方，再开方**”。

但有三条数的运算规律在这里**不成立**：

- 没有结合律：$(\boldsymbol a\cdot\boldsymbol b)\boldsymbol c$ 是与 $\boldsymbol c$ 共线的向量，$\boldsymbol a(\boldsymbol b\cdot\boldsymbol c)$ 是与 $\boldsymbol a$ 共线的向量，一般不相等；
- 没有消去律：由 $\boldsymbol a\cdot\boldsymbol b=\boldsymbol a\cdot\boldsymbol c$（$\boldsymbol a\ne\boldsymbol 0$）只能得到 $\boldsymbol a\perp(\boldsymbol b-\boldsymbol c)$，推不出 $\boldsymbol b=\boldsymbol c$；
- 由 $\boldsymbol a\cdot\boldsymbol b=0$ 推不出 $\boldsymbol a=\boldsymbol 0$ 或 $\boldsymbol b=\boldsymbol 0$，两个非零向量垂直时数量积也是 $0$。

## 坐标公式

设 $\boldsymbol a=(x_1,y_1)$，$\boldsymbol b=(x_2,y_2)$。因为 $\boldsymbol i\cdot\boldsymbol i=\boldsymbol j\cdot\boldsymbol j=1$，$\boldsymbol i\cdot\boldsymbol j=0$，把 $(x_1\boldsymbol i+y_1\boldsymbol j)\cdot(x_2\boldsymbol i+y_2\boldsymbol j)$ 用分配律展开，得到

$$\boldsymbol a\cdot\boldsymbol b=x_1x_2+y_1y_2.$$

由此：

| 问题 | 坐标表示 |
| --- | --- |
| 模 | $\lvert\boldsymbol a\rvert=\sqrt{x_1^2+y_1^2}$ |
| 夹角 | $\cos\theta=\dfrac{x_1x_2+y_1y_2}{\sqrt{x_1^2+y_1^2}\sqrt{x_2^2+y_2^2}}$ |
| 垂直 | $\boldsymbol a\perp\boldsymbol b\iff x_1x_2+y_1y_2=0$ |
| 平行（对比） | $\boldsymbol a\parallel\boldsymbol b\iff x_1y_2-x_2y_1=0$ |

处理图形中的数量积有三条路：用定义（找模和夹角）、用基底（把所有向量用两个已知模和夹角的向量表示）、建立坐标系（把图形放进坐标系用坐标算）。图形中有直角时，建系往往最省事。

# 例题

## 例 1：由数量积的运算求夹角和模

已知 $|\boldsymbol a|=4$，$|\boldsymbol b|=3$，$(2\boldsymbol a-3\boldsymbol b)\cdot(2\boldsymbol a+\boldsymbol b)=61$。

（1）求 $\boldsymbol a$ 与 $\boldsymbol b$ 的夹角 $\theta$；（2）求 $|\boldsymbol a+\boldsymbol b|$。

### 解

（1）像多项式一样展开左边：

$$(2\boldsymbol a-3\boldsymbol b)\cdot(2\boldsymbol a+\boldsymbol b)=4\boldsymbol a^2-4\boldsymbol a\cdot\boldsymbol b-3\boldsymbol b^2=4\times16-4\boldsymbol a\cdot\boldsymbol b-3\times9=37-4\boldsymbol a\cdot\boldsymbol b.$$

由 $37-4\boldsymbol a\cdot\boldsymbol b=61$ 得 $\boldsymbol a\cdot\boldsymbol b=-6$。于是

$$\cos\theta=\frac{\boldsymbol a\cdot\boldsymbol b}{|\boldsymbol a||\boldsymbol b|}=\frac{-6}{4\times3}=-\frac12.$$

因为 $0\le\theta\le\pi$，所以 $\theta=\frac{2\pi}{3}$。

（2）先平方再开方：

$$|\boldsymbol a+\boldsymbol b|^2=\boldsymbol a^2+2\boldsymbol a\cdot\boldsymbol b+\boldsymbol b^2=16-12+9=13,$$

所以 $|\boldsymbol a+\boldsymbol b|=\sqrt{13}$。

## 例 2：坐标运算

已知 $\boldsymbol a=(3,-1)$，$\boldsymbol b=(1,-2)$。

（1）求 $\boldsymbol a$ 与 $\boldsymbol b$ 的夹角；（2）若 $(\boldsymbol a+k\boldsymbol b)\perp\boldsymbol a$，求实数 $k$。

### 解

（1）$\boldsymbol a\cdot\boldsymbol b=3\times1+(-1)\times(-2)=5$，$|\boldsymbol a|=\sqrt{9+1}=\sqrt{10}$，$|\boldsymbol b|=\sqrt{1+4}=\sqrt5$。

$$\cos\theta=\frac{5}{\sqrt{10}\times\sqrt5}=\frac{5}{5\sqrt2}=\frac{\sqrt2}{2},$$

又 $0\le\theta\le\pi$，所以 $\theta=\frac{\pi}{4}$。

（2）垂直等价于数量积为零：

$$(\boldsymbol a+k\boldsymbol b)\cdot\boldsymbol a=\boldsymbol a^2+k\,\boldsymbol a\cdot\boldsymbol b=10+5k=0,$$

解得 $k=-2$。检验：$\boldsymbol a-2\boldsymbol b=(1,3)$，$(1,3)\cdot(3,-1)=3-3=0$，正确。

## 例 3：图形中的数量积

等边三角形 $ABC$ 的边长为 $2$，$D$ 是 $BC$ 的中点。求：（1）$\overrightarrow{AB}\cdot\overrightarrow{BC}$；（2）$\overrightarrow{AD}\cdot\overrightarrow{AB}$。

### 解

（1）$\overrightarrow{AB}$ 与 $\overrightarrow{BC}$ 不共起点，它们的夹角不是 $\angle B=60^\circ$，而是它的补角 $120^\circ$：

$$\overrightarrow{AB}\cdot\overrightarrow{BC}=2\times2\times\cos120^\circ=-2.$$

也可以先把 $\overrightarrow{AB}$ 改写成共起点的形式：$\overrightarrow{AB}\cdot\overrightarrow{BC}=-\overrightarrow{BA}\cdot\overrightarrow{BC}=-2\times2\times\cos60^\circ=-2$。

（2）方法一（基底）：$\overrightarrow{AD}=\frac12\left(\overrightarrow{AB}+\overrightarrow{AC}\right)$，而 $\overrightarrow{AB}^2=4$，$\overrightarrow{AB}\cdot\overrightarrow{AC}=2\times2\times\cos60^\circ=2$，所以

$$\overrightarrow{AD}\cdot\overrightarrow{AB}=\frac12\left(\overrightarrow{AB}^2+\overrightarrow{AC}\cdot\overrightarrow{AB}\right)=\frac12(4+2)=3.$$

方法二（投影）：等边三角形中 $AD\perp BC$，所以 $\overrightarrow{AB}$ 在 $\overrightarrow{AD}$ 上的投影向量就是 $\overrightarrow{AD}$ 本身，$\overrightarrow{AD}\cdot\overrightarrow{AB}=|\overrightarrow{AD}|^2=(\sqrt3)^2=3$。

# 易错点

- 求夹角时不共起点。三角形 $ABC$ 中 $\overrightarrow{AB}$ 与 $\overrightarrow{BC}$ 的夹角是 $\pi-B$，不是 $B$。
- 把数量积当成数的乘法，使用消去律或结合律：由 $\boldsymbol a\cdot\boldsymbol b=\boldsymbol a\cdot\boldsymbol c$ 约去 $\boldsymbol a$，或认为 $(\boldsymbol a\cdot\boldsymbol b)\boldsymbol c=\boldsymbol a(\boldsymbol b\cdot\boldsymbol c)$。
- 认为“$\boldsymbol a\cdot\boldsymbol b>0$ 等价于夹角为锐角”。$\boldsymbol a\cdot\boldsymbol b>0$ 还包括同向（夹角为 $0$）；同理 $\boldsymbol a\cdot\boldsymbol b<0$ 还包括反向。求“夹角为锐角时参数的范围”要排除共线同向的情况。
- 求模时忘记开方，把 $|\boldsymbol a+\boldsymbol b|^2$ 的值当成 $|\boldsymbol a+\boldsymbol b|$；或者把 $|\boldsymbol a+\boldsymbol b|$ 直接写成 $|\boldsymbol a|+|\boldsymbol b|$。
- 平行与垂直的坐标条件记混：垂直是“对应相乘和为零” $x_1x_2+y_1y_2=0$，平行是“交叉相乘差为零” $x_1y_2-x_2y_1=0$。

# 题库

## [fill] 难度1
已知 $|\boldsymbol a|=2$，$|\boldsymbol b|=5$，$\boldsymbol a$ 与 $\boldsymbol b$ 的夹角为 $60^\circ$，则 $\boldsymbol a\cdot\boldsymbol b=$ ____

= 5

### 解析
$\boldsymbol a\cdot\boldsymbol b=|\boldsymbol a||\boldsymbol b|\cos60^\circ=2\times5\times\frac12=5$。

## [tf] 难度1
若 $\boldsymbol a\cdot\boldsymbol b=0$，则 $\boldsymbol a=\boldsymbol 0$ 或 $\boldsymbol b=\boldsymbol 0$。

= 错

### 解析
两个非零向量互相垂直时，$\cos\theta=0$，数量积也等于 $0$。例如 $\boldsymbol a=(1,0)$，$\boldsymbol b=(0,1)$，$\boldsymbol a\cdot\boldsymbol b=0$，但它们都不是零向量。这是数量积与数的乘法的重要区别。

## [fill] 难度2
已知向量 $\boldsymbol a=(1,2)$，$\boldsymbol b=(x,-1)$，且 $\boldsymbol a\perp\boldsymbol b$，则 $x=$ ____

= 2

### 解析
垂直等价于数量积为零：$\boldsymbol a\cdot\boldsymbol b=1\cdot x+2\times(-1)=x-2=0$，所以 $x=2$。如果误用平行的条件 $1\times(-1)-2x=0$，会得到 $x=-\frac12$。

## [tf] 难度2
对任意向量 $\boldsymbol a$、$\boldsymbol b$、$\boldsymbol c$，都有 $(\boldsymbol a\cdot\boldsymbol b)\boldsymbol c=\boldsymbol a(\boldsymbol b\cdot\boldsymbol c)$。

= 错

### 解析
$\boldsymbol a\cdot\boldsymbol b$ 是一个数，所以左边是与 $\boldsymbol c$ 共线的向量；同理右边是与 $\boldsymbol a$ 共线的向量。当 $\boldsymbol a$、$\boldsymbol c$ 不共线时两边一般不相等。反例：$\boldsymbol a=(1,0)$，$\boldsymbol b=(1,1)$，$\boldsymbol c=(0,1)$，左边 $=1\cdot\boldsymbol c=(0,1)$，右边 $=\boldsymbol a\cdot1=(1,0)$。数量积不满足结合律。

## [choice] 难度3
在 $\text{Rt}\triangle ABC$ 中，$\angle C=90^\circ$，$AC=4$，则 $\overrightarrow{AB}\cdot\overrightarrow{AC}$ 等于

- (x) $16$
- ( ) $-16$
- ( ) $8$
- ( ) 条件不足，无法确定

### 解析
$\overrightarrow{AB}\cdot\overrightarrow{AC}=|\overrightarrow{AB}||\overrightarrow{AC}|\cos A$。在直角三角形中 $|\overrightarrow{AB}|\cos A=|\overrightarrow{AC}|$（斜边在直角边上的投影就是这条直角边），所以 $\overrightarrow{AB}\cdot\overrightarrow{AC}=|\overrightarrow{AC}|^2=16$。虽然 $BC$ 的长度未知，结果却是确定的。也可以这样算：$\overrightarrow{AB}=\overrightarrow{AC}+\overrightarrow{CB}$，而 $\overrightarrow{CB}\cdot\overrightarrow{AC}=0$，所以 $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overrightarrow{AC}^2=16$。

## [choice] 难度3
已知非零向量 $\boldsymbol a$、$\boldsymbol b$ 满足 $|\boldsymbol a|=|\boldsymbol b|$，且 $\boldsymbol a\perp(\boldsymbol a-2\boldsymbol b)$，则 $\boldsymbol a$ 与 $\boldsymbol b$ 的夹角为

- (x) $\frac{\pi}{3}$
- ( ) $\frac{\pi}{6}$
- ( ) $\frac{2\pi}{3}$
- ( ) $\frac{\pi}{4}$

### 解析
由 $\boldsymbol a\cdot(\boldsymbol a-2\boldsymbol b)=0$ 得 $\boldsymbol a^2=2\boldsymbol a\cdot\boldsymbol b$，即 $\boldsymbol a\cdot\boldsymbol b=\frac12|\boldsymbol a|^2$。所以 $\cos\theta=\frac{\boldsymbol a\cdot\boldsymbol b}{|\boldsymbol a||\boldsymbol b|}=\frac{\frac12|\boldsymbol a|^2}{|\boldsymbol a|^2}=\frac12$，又 $0\le\theta\le\pi$，故 $\theta=\frac{\pi}{3}$。

## [multi] 难度3
已知向量 $\boldsymbol a=(2,1)$，$\boldsymbol b=(1,-2)$，$\boldsymbol c=(3,-1)$。下列结论正确的有

- (x) $\boldsymbol a\perp\boldsymbol b$
- (x) $|\boldsymbol a+\boldsymbol b|=|\boldsymbol a-\boldsymbol b|$
- ( ) $\boldsymbol a$ 与 $\boldsymbol c$ 的夹角为 $\frac{\pi}{3}$
- (x) $\boldsymbol c$ 在 $\boldsymbol a$ 上的投影向量等于 $\boldsymbol a$

### 解析
$\boldsymbol a\perp\boldsymbol b$：$\boldsymbol a\cdot\boldsymbol b=2-2=0$，垂直，正确。$|\boldsymbol a+\boldsymbol b|=|\boldsymbol a-\boldsymbol b|$：$\boldsymbol a+\boldsymbol b=(3,-1)$，$\boldsymbol a-\boldsymbol b=(1,3)$，模都是 $\sqrt{10}$，正确（两向量垂直时，以它们为邻边的平行四边形是矩形，对角线相等）。$\boldsymbol a$ 与 $\boldsymbol c$ 的夹角：$\boldsymbol a\cdot\boldsymbol c=6-1=5$，$\cos\theta=\frac{5}{\sqrt5\times\sqrt{10}}=\frac{\sqrt2}{2}$，夹角是 $\frac{\pi}{4}$ 而不是 $\frac{\pi}{3}$，错误。$\boldsymbol c$ 在 $\boldsymbol a$ 上的投影向量：投影向量为 $\frac{\boldsymbol a\cdot\boldsymbol c}{|\boldsymbol a|^2}\boldsymbol a=\frac55\boldsymbol a=\boldsymbol a$，正确。

## [choice] 难度4
已知 $\boldsymbol a$、$\boldsymbol b$ 是夹角为 $60^\circ$ 的两个单位向量，则 $|\boldsymbol a+t\boldsymbol b|\ (t\in\R)$ 的最小值是

- (x) $\frac{\sqrt3}{2}$
- ( ) $\frac34$
- ( ) $1$
- ( ) $\frac12$

### 解析
$\boldsymbol a\cdot\boldsymbol b=1\times1\times\cos60^\circ=\frac12$。平方：$|\boldsymbol a+t\boldsymbol b|^2=\boldsymbol a^2+2t\,\boldsymbol a\cdot\boldsymbol b+t^2\boldsymbol b^2=t^2+t+1=\left(t+\frac12\right)^2+\frac34$。当 $t=-\frac12$ 时取最小值 $\frac34$，所以 $|\boldsymbol a+t\boldsymbol b|$ 的最小值是 $\sqrt{\frac34}=\frac{\sqrt3}{2}$。选 $\frac34$ 是忘了开方。几何上，这个最小值就是 $\boldsymbol a$ 的终点到 $\boldsymbol b$ 所在直线的距离 $\sin60^\circ$。

## [open] 难度4
在矩形 $ABCD$ 中，$AB=4$，$AD=2$，$E$ 是 $BC$ 的中点，点 $F$ 在边 $CD$ 上，且 $\overrightarrow{AB}\cdot\overrightarrow{AF}=4$。

（1）求 $\overrightarrow{AE}\cdot\overrightarrow{BF}$ 的值；

（2）若 $P$ 是边 $CD$ 上的动点，求 $\overrightarrow{PA}\cdot\overrightarrow{PB}$ 的取值范围。

### 解析
图形是矩形，建立坐标系最方便。以 $A$ 为原点，$AB$、$AD$ 所在直线分别为 $x$ 轴、$y$ 轴，则 $A(0,0)$，$B(4,0)$，$C(4,2)$，$D(0,2)$，$E(4,1)$。

（1）点 $F$ 在边 $CD$ 上，设 $F(x,2)$（$0\le x\le4$）。$\overrightarrow{AB}=(4,0)$，$\overrightarrow{AF}=(x,2)$，由 $\overrightarrow{AB}\cdot\overrightarrow{AF}=4x=4$ 得 $x=1$，即 $F(1,2)$。

于是 $\overrightarrow{AE}=(4,1)$，$\overrightarrow{BF}=(1-4,\ 2-0)=(-3,2)$，

$$\overrightarrow{AE}\cdot\overrightarrow{BF}=4\times(-3)+1\times2=-10.$$

（2）设 $P(t,2)$，$0\le t\le4$。则 $\overrightarrow{PA}=(-t,-2)$，$\overrightarrow{PB}=(4-t,-2)$，

$$\overrightarrow{PA}\cdot\overrightarrow{PB}=-t(4-t)+4=t^2-4t+4=(t-2)^2.$$

当 $t=2$ 时取最小值 $0$；当 $t=0$ 或 $t=4$ 时取最大值 $4$。所以 $\overrightarrow{PA}\cdot\overrightarrow{PB}$ 的取值范围是 $[0,4]$。

（$t=2$ 时数量积为 $0$，说明此时 $PA\perp PB$：$P$ 是 $CD$ 的中点，它到 $AB$ 中点的距离为 $2$，恰好等于 $AB$ 的一半，所以 $P$ 在以 $AB$ 为直径的圆上。）

## [open] 难度5
已知向量 $\boldsymbol a$、$\boldsymbol b$ 满足 $|\boldsymbol a|=1$，$|\boldsymbol b|=3$。求 $|\boldsymbol a+\boldsymbol b|+|\boldsymbol a-\boldsymbol b|$ 的最大值和最小值。

### 解析
设 $\boldsymbol a$ 与 $\boldsymbol b$ 的夹角为 $\theta$（$0\le\theta\le\pi$），则 $\boldsymbol a\cdot\boldsymbol b=3\cos\theta$。

**第一步，分别平方。**

$$|\boldsymbol a+\boldsymbol b|^2=1+6\cos\theta+9=10+6\cos\theta,\qquad|\boldsymbol a-\boldsymbol b|^2=10-6\cos\theta.$$

两式相加得 $|\boldsymbol a+\boldsymbol b|^2+|\boldsymbol a-\boldsymbol b|^2=20$，是一个定值（平行四边形两条对角线的平方和等于四条边的平方和）。

**第二步，把所求的和平方。** 记 $y=|\boldsymbol a+\boldsymbol b|+|\boldsymbol a-\boldsymbol b|$，则 $y>0$，且

$$y^2=20+2\sqrt{(10+6\cos\theta)(10-6\cos\theta)}=20+2\sqrt{100-36\cos^2\theta}.$$

**第三步，求范围。** 因为 $0\le\cos^2\theta\le1$，所以 $64\le100-36\cos^2\theta\le100$，$8\le\sqrt{100-36\cos^2\theta}\le10$，于是

$$36\le y^2\le40,\qquad6\le y\le2\sqrt{10}.$$

- 当 $\cos\theta=0$，即 $\boldsymbol a\perp\boldsymbol b$ 时，$y$ 取最大值 $2\sqrt{10}$（此时 $|\boldsymbol a+\boldsymbol b|=|\boldsymbol a-\boldsymbol b|=\sqrt{10}$）；
- 当 $\cos^2\theta=1$，即 $\boldsymbol a$ 与 $\boldsymbol b$ 共线时，$y$ 取最小值 $6$（此时两个模分别是 $4$ 和 $2$）。

所以最大值是 $2\sqrt{10}$，最小值是 $6$。

本题的关键是发现“平方和为定值”，从而把问题转化为求乘积 $|\boldsymbol a+\boldsymbol b|\cdot|\boldsymbol a-\boldsymbol b|$ 的范围。
