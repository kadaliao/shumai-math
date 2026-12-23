---
id: h-trig-def
summary: 用单位圆上点的坐标定义任意角的正弦、余弦、正切，掌握符号规律与同角三角函数的基本关系。
---

# 直觉

初中学的 $\sin A=\frac{\text{对边}}{\text{斜边}}$ 离不开直角三角形，所以角只能是锐角。可是角已经推广成了任意角：$150^\circ$、$-\frac{\pi}{3}$、$\frac{7\pi}{2}$ 都放不进直角三角形，它们的“正弦”该是什么？

想象一座半径为 $1$ 的摩天轮，轮轴在原点，座舱从最右端 $(1,0)$ 出发逆时针转动。转过角 $\alpha$ 之后，座舱的位置完全由 $\alpha$ 决定：它的**纵坐标**告诉我们座舱比轮轴高多少，**横坐标**告诉我们它偏右多少。当 $\alpha$ 是锐角时，画出直角三角形就能看出，纵坐标正好是 $\sin\alpha$，横坐标正好是 $\cos\alpha$。

```geo
点: O(0,0) P(-0.6,0.8) M(-0.6,0) A(1,0) xa(-1.45,0) xb(1.5,0) ya(0,-1.3) yb(0,1.35)
圆: O 1
箭头: xa-xb ya-yb
线段: O-P
虚线: P-M
直角: P-M-O
文字: (1.5,-0.14) x
文字: (0.12,1.35) y
文字: (-1.35,0.98) (cos α, sin α)
```

于是干脆反过来，把这件事当作定义：不管 $\alpha$ 转到哪里，都用终边与单位圆交点的纵坐标、横坐标作为它的正弦、余弦。这样定义的三角函数对任意角都有意义，而且天然带着正负号——座舱转到轮轴下方，高度自然是负的。

# 讲解

## 单位圆定义

设角 $\alpha$ 的顶点在原点，始边与 $x$ 轴的非负半轴重合，终边与单位圆（圆心在原点、半径为 $1$ 的圆）交于点 $P(x,y)$。规定

$$\sin\alpha=y,\qquad\cos\alpha=x,\qquad\tan\alpha=\frac{y}{x}\ (x\ne0).$$

对每一个确定的角 $\alpha$，点 $P$ 唯一确定，所以这三个值都是 $\alpha$ 的函数，统称**三角函数**。

- 正弦、余弦对任意角都有定义，并且 $-1\le\sin\alpha\le1$，$-1\le\cos\alpha\le1$；
- 正切要求 $x\ne0$，即终边不在 $y$ 轴上，所以 $\alpha\ne\frac{\pi}{2}+k\pi\ (k\in\Z)$。

## 用终边上任意一点来算

如果已知终边上的点不在单位圆上怎么办？设 $P(x,y)$ 是角 $\alpha$ 终边上异于原点的任意一点，它到原点的距离 $r=\sqrt{x^2+y^2}>0$。由相似三角形，点 $\left(\frac{x}{r},\frac{y}{r}\right)$ 就是终边与单位圆的交点，所以

$$\sin\alpha=\frac{y}{r},\qquad\cos\alpha=\frac{x}{r},\qquad\tan\alpha=\frac{y}{x}\ (x\ne0).$$

这些比值与点 $P$ 在终边上的位置无关。当 $\alpha$ 是锐角时，它们正好是初中的“对边比斜边、邻边比斜边、对边比邻边”，新定义把旧定义包含在内。

## 特殊角的三角函数值

| $\alpha$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\pi$ | $\frac{3\pi}{2}$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $\sin\alpha$ | $0$ | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ | $1$ | $0$ | $-1$ |
| $\cos\alpha$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | $0$ | $-1$ | $0$ |
| $\tan\alpha$ | $0$ | $\frac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | 不存在 | $0$ | 不存在 |

轴线角的值直接看交点坐标：$\frac{\pi}{2}$ 对应点 $(0,1)$，$\pi$ 对应点 $(-1,0)$，$\frac{3\pi}{2}$ 对应点 $(0,-1)$。

## 符号规律

三角函数值的正负由点 $P$ 的坐标符号决定：正弦看 $y$，余弦看 $x$，正切看 $x$、$y$ 是否同号。

| 象限 | $\sin\alpha$ | $\cos\alpha$ | $\tan\alpha$ |
| --- | --- | --- | --- |
| 第一象限 | $+$ | $+$ | $+$ |
| 第二象限 | $+$ | $-$ | $-$ |
| 第三象限 | $-$ | $-$ | $+$ |
| 第四象限 | $-$ | $+$ | $-$ |

口诀：**一全正，二正弦，三正切，四余弦**（说的是各象限里取正值的函数）。

终边相同的角与单位圆交于同一点，所以同名三角函数值相等（诱导公式一）：

$$\sin(\alpha+2k\pi)=\sin\alpha,\quad\cos(\alpha+2k\pi)=\cos\alpha,\quad\tan(\alpha+2k\pi)=\tan\alpha\quad(k\in\Z).$$

## 同角三角函数的基本关系

点 $P(x,y)$ 在单位圆上，所以 $x^2+y^2=1$；又 $\tan\alpha=\frac{y}{x}$。把坐标换回三角函数，就得到两个基本关系：

$$\sin^2\alpha+\cos^2\alpha=1,\qquad\tan\alpha=\frac{\sin\alpha}{\cos\alpha}\ \left(\alpha\ne\frac{\pi}{2}+k\pi,\ k\in\Z\right).$$

“同角”是关键：$\sin^2\alpha+\cos^2\beta$ 一般不等于 $1$。这两个关系有三类常见用法。

- **知一求二**：已知 $\sin\alpha$、$\cos\alpha$、$\tan\alpha$ 中的一个，求另外两个。用平方关系开方时会出现正负号，必须先由象限确定符号；象限不确定就要分类讨论。
- **弦化切**：分子分母都是关于 $\sin\alpha$、$\cos\alpha$ 的齐次式时，同除以 $\cos\alpha$ 的相应次幂，化成只含 $\tan\alpha$ 的式子。对二次整式，可以先除以 $1=\sin^2\alpha+\cos^2\alpha$ 再弦化切。
- **和、差、积互化**：由 $(\sin\alpha\pm\cos\alpha)^2=1\pm2\sin\alpha\cos\alpha$，在 $\sin\alpha+\cos\alpha$、$\sin\alpha-\cos\alpha$、$\sin\alpha\cos\alpha$ 三者中知道一个就能求另外两个（同样要注意符号）。

# 例题

## 例 1：由终边上一点求三角函数值

已知角 $\alpha$ 的终边经过点 $P(-3,4)$，求 $\sin\alpha$、$\cos\alpha$、$\tan\alpha$。

### 解

点 $P$ 不在单位圆上，先求它到原点的距离：$r=\sqrt{(-3)^2+4^2}=5$。于是

$$\sin\alpha=\frac{y}{r}=\frac45,\qquad\cos\alpha=\frac{x}{r}=-\frac35,\qquad\tan\alpha=\frac{y}{x}=-\frac43.$$

检查符号：$P$ 在第二象限，正弦为正、余弦和正切为负，与“二正弦”一致。

## 例 2：知一求二，象限未定要讨论

已知 $\cos\alpha=-\frac{5}{13}$，求 $\sin\alpha$ 和 $\tan\alpha$。

### 解

$\cos\alpha<0$ 且 $\cos\alpha\ne-1$，所以 $\alpha$ 是第二或第三象限角。由平方关系，

$$\sin^2\alpha=1-\cos^2\alpha=1-\frac{25}{169}=\frac{144}{169}.$$

开方时符号取决于象限：

- 若 $\alpha$ 是第二象限角，则 $\sin\alpha>0$，$\sin\alpha=\frac{12}{13}$，$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}=-\frac{12}{5}$；
- 若 $\alpha$ 是第三象限角，则 $\sin\alpha<0$，$\sin\alpha=-\frac{12}{13}$，$\tan\alpha=\frac{12}{5}$。

题目没有给出象限，两种情况都要写出来。

## 例 3：齐次式弦化切

已知 $\tan\alpha=2$，求下列各式的值：（1）$\frac{\sin\alpha+\cos\alpha}{\sin\alpha-\cos\alpha}$；（2）$\sin\alpha\cos\alpha$。

### 解

（1）分子分母都是 $\sin\alpha$、$\cos\alpha$ 的一次齐次式。因为 $\tan\alpha$ 存在，$\cos\alpha\ne0$，分子分母同除以 $\cos\alpha$：

$$\frac{\sin\alpha+\cos\alpha}{\sin\alpha-\cos\alpha}=\frac{\tan\alpha+1}{\tan\alpha-1}=\frac{2+1}{2-1}=3.$$

（2）这是二次式，但没有分母。把它看成分母为 $1$，再把 $1$ 换成 $\sin^2\alpha+\cos^2\alpha$，就成了二次齐次分式，分子分母同除以 $\cos^2\alpha$：

$$\sin\alpha\cos\alpha=\frac{\sin\alpha\cos\alpha}{\sin^2\alpha+\cos^2\alpha}=\frac{\tan\alpha}{\tan^2\alpha+1}=\frac{2}{4+1}=\frac25.$$

这种做法不必求出 $\sin\alpha$、$\cos\alpha$，也就避开了象限讨论。

# 易错点

- 终边上的点不在单位圆上时，直接把坐标当成三角函数值。经过点 $(-3,4)$ 的角，$\sin\alpha$ 是 $\frac45$ 而不是 $4$，必须除以 $r$。
- 点的坐标含参数（如 $P(-3a,4a)$）时默认 $a>0$。$r=\sqrt{9a^2+16a^2}=5|a|$，要按 $a$ 的正负分类。
- 由平方关系开方时不看象限，随手取正号；或者象限不确定时只写一种情况。
- 认为“$\sin\alpha>0$ 就说明 $\alpha$ 在第一或第二象限”，漏掉终边在 $y$ 轴非负半轴上的情况（如 $\alpha=\frac{\pi}{2}$）。
- 弦化切时分子分母次数不齐就硬除。只有齐次式才能同除以 $\cos\alpha$ 的幂；$\sin^2\alpha+2$ 这样的式子要先把 $2$ 写成 $2(\sin^2\alpha+\cos^2\alpha)$。

# 题库

## [choice] 难度1
已知角 $\alpha$ 的终边经过点 $P(4,-3)$，则 $\cos\alpha$ 等于

- (x) $\frac45$
- ( ) $-\frac35$
- ( ) $-\frac34$
- ( ) $-\frac45$

### 解析
$r=\sqrt{4^2+(-3)^2}=5$，$\cos\alpha=\frac{x}{r}=\frac45$。$-\frac35$ 是 $\sin\alpha=\frac{y}{r}$，$-\frac34$ 是 $\tan\alpha=\frac{y}{x}$。点 $P$ 在第四象限，余弦为正。

## [tf] 难度1
若 $\sin\alpha>0$，则 $\alpha$ 一定是第一象限角或第二象限角。

= 错

### 解析
$\sin\alpha>0$ 说明终边与单位圆交点的纵坐标为正，终边可以在第一象限、第二象限，也可以在 $y$ 轴的非负半轴上。例如 $\alpha=\frac{\pi}{2}$ 时 $\sin\alpha=1>0$，但它不属于任何象限。

## [choice] 难度2
若 $\sin\alpha<0$ 且 $\tan\alpha>0$，则 $\alpha$ 是

- ( ) 第一象限角
- ( ) 第二象限角
- (x) 第三象限角
- ( ) 第四象限角

### 解析
$\tan\alpha>0$ 说明终边在第一或第三象限（正切存在，终边不在 $y$ 轴上；正切不为零，终边不在 $x$ 轴上）；$\sin\alpha<0$ 说明终边在 $x$ 轴下方。两者同时成立，只能是第三象限。

## [fill] 难度2
已知 $\alpha$ 是第二象限角，且 $\sin\alpha=\frac{5}{13}$，则 $\tan\alpha=$ ____

= -5/12

### 解析
$\cos^2\alpha=1-\frac{25}{169}=\frac{144}{169}$。$\alpha$ 是第二象限角，余弦为负，所以 $\cos\alpha=-\frac{12}{13}$，$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}=\frac{5}{13}\div\left(-\frac{12}{13}\right)=-\frac{5}{12}$。漏掉负号是最常见的错误。

## [choice] 难度3
已知角 $\alpha$ 的终边经过点 $P(m,-3)$，且 $\cos\alpha=-\frac45$，则 $m$ 的值为

- (x) $-4$
- ( ) $4$
- ( ) $\pm4$
- ( ) $-\frac{12}{5}$

### 解析
$r=\sqrt{m^2+9}$，由定义 $\cos\alpha=\frac{m}{\sqrt{m^2+9}}=-\frac45$。等式右边为负，而分母为正，所以 $m<0$。两边平方得 $25m^2=16(m^2+9)$，即 $m^2=16$，结合 $m<0$ 得 $m=-4$。平方会产生增根，只有先判断 $m$ 的符号才能舍去 $m=4$。

## [fill] 难度3
已知 $\tan\alpha=3$，则 $\sin^2\alpha-\sin\alpha\cos\alpha=$ ____

= 3/5

### 解析
把原式看成分母为 $1=\sin^2\alpha+\cos^2\alpha$ 的分式，分子分母同除以 $\cos^2\alpha$：

$$\sin^2\alpha-\sin\alpha\cos\alpha=\frac{\sin^2\alpha-\sin\alpha\cos\alpha}{\sin^2\alpha+\cos^2\alpha}=\frac{\tan^2\alpha-\tan\alpha}{\tan^2\alpha+1}=\frac{9-3}{9+1}=\frac35.$$

## [multi] 难度3
下列各式中，成立的有（角的单位均为弧度）

- (x) $\sin2>0$
- (x) $\cos3<0$
- ( ) $\tan4<0$
- ( ) $\cos5<0$

### 解析
关键是判断角所在的象限，用 $\frac{\pi}{2}\approx1.57$，$\pi\approx3.14$，$\frac{3\pi}{2}\approx4.71$，$2\pi\approx6.28$ 作标尺。$2$ 和 $3$ 都在 $\left(\frac{\pi}{2},\pi\right)$ 内，是第二象限角，所以 $\sin2>0$ 和 $\cos3<0$ 都成立。$4\in\left(\pi,\frac{3\pi}{2}\right)$ 是第三象限角，$\tan4>0$；$5\in\left(\frac{3\pi}{2},2\pi\right)$ 是第四象限角，$\cos5>0$，所以 $\tan4<0$ 和 $\cos5<0$ 都不成立。

## [choice] 难度4
已知 $\sin\theta+\cos\theta=\frac15$，$\theta\in(0,\pi)$，则 $\tan\theta$ 等于

- (x) $-\frac43$
- ( ) $-\frac34$
- ( ) $\frac43$
- ( ) $\frac34$

### 解析
两边平方：$1+2\sin\theta\cos\theta=\frac{1}{25}$，所以 $\sin\theta\cos\theta=-\frac{12}{25}<0$。因为 $\theta\in(0,\pi)$ 时 $\sin\theta>0$，所以 $\cos\theta<0$，从而 $\sin\theta-\cos\theta>0$。又 $(\sin\theta-\cos\theta)^2=1-2\sin\theta\cos\theta=\frac{49}{25}$，故 $\sin\theta-\cos\theta=\frac75$。与已知联立解得 $\sin\theta=\frac45$，$\cos\theta=-\frac35$，$\tan\theta=-\frac43$。若把 $\sin\theta$ 与 $\cos\theta$ 的值弄反会得到 $-\frac34$；不判断符号则可能得到正值。

## [open] 难度4
证明：当 $\cos\alpha\ne0$ 时，$\dfrac{\cos\alpha}{1-\sin\alpha}=\dfrac{1+\sin\alpha}{\cos\alpha}$。

### 解析
先确认两边都有意义：$\cos\alpha\ne0$ 时 $\sin\alpha\ne\pm1$，所以 $1-\sin\alpha\ne0$，两个分母都不为零。

证法一（作差）：

$$\frac{\cos\alpha}{1-\sin\alpha}-\frac{1+\sin\alpha}{\cos\alpha}=\frac{\cos^2\alpha-(1+\sin\alpha)(1-\sin\alpha)}{(1-\sin\alpha)\cos\alpha}=\frac{\cos^2\alpha-(1-\sin^2\alpha)}{(1-\sin\alpha)\cos\alpha}=0,$$

最后一步用了 $1-\sin^2\alpha=\cos^2\alpha$。所以两边相等。

证法二（从左到右）：左边分子分母同乘 $1+\sin\alpha$（它不为零），

$$\frac{\cos\alpha}{1-\sin\alpha}=\frac{\cos\alpha(1+\sin\alpha)}{1-\sin^2\alpha}=\frac{\cos\alpha(1+\sin\alpha)}{\cos^2\alpha}=\frac{1+\sin\alpha}{\cos\alpha}.$$

证明三角恒等式的基本思路就是：由繁到简，或者作差化零，核心工具是平方关系。

## [open] 难度5
已知 $\sin\theta$、$\cos\theta$ 是关于 $x$ 的方程 $x^2-ax+a=0\ (a\in\R)$ 的两个实数根。

（1）求 $a$ 的值；

（2）求 $\sin^3\theta+\cos^3\theta$ 的值。

### 解析
（1）由韦达定理，$\sin\theta+\cos\theta=a$，$\sin\theta\cos\theta=a$。把第一个式子平方，利用 $\sin^2\theta+\cos^2\theta=1$：

$$a^2=1+2\sin\theta\cos\theta=1+2a,$$

即 $a^2-2a-1=0$，解得 $a=1\pm\sqrt2$。

方程有两个实根，还必须满足判别式 $\Delta=a^2-4a\ge0$，即 $a\le0$ 或 $a\ge4$。$1+\sqrt2\approx2.41$ 不满足，舍去；$1-\sqrt2\approx-0.41$ 满足。所以 $a=1-\sqrt2$。

（验证合理性：此时两根之和、两根之积都是 $1-\sqrt2$，由 $\Delta>0$ 知两根为实数，且两根的平方和为 $a^2-2a=1$，所以它们确实可以同时是某个角的正弦和余弦。）

（2）用立方和公式，并注意 $a^2=2a+1$：

$$\sin^3\theta+\cos^3\theta=(\sin\theta+\cos\theta)(\sin^2\theta-\sin\theta\cos\theta+\cos^2\theta)=a(1-a)=a-a^2=a-(2a+1)=-a-1.$$

代入 $a=1-\sqrt2$，得 $\sin^3\theta+\cos^3\theta=\sqrt2-2$。

本题的陷阱在第（1）问：只用平方关系会得到两个 $a$，必须用判别式（或 $|\sin\theta\cos\theta|\le\frac12$）检验，舍去 $1+\sqrt2$。
