---
id: h-trig-sinusoid
summary: 理解 A、ω、φ 对正弦型函数图象的影响，掌握平移伸缩变换的两种顺序，并会由图象或性质求解析式。
---

# 直觉

家用交流电的电流可以写成 $i=5\sin\left(100\pi t+\frac{\pi}{3}\right)$，弹簧振子离开平衡位置的位移、摩天轮座舱的高度也都是这种样子。它们和最朴素的 $y=\sin x$ 相比多了三个数：前面的系数、$x$ 的系数、括号里加的常数。这三个数各管什么？

还是用摩天轮来想。轮子的**半径**越大，座舱升得越高、降得越低——这是 $A$；轮子**转得越快**，同样的时间里起伏的次数越多——这是 $\omega$；开始计时的时候座舱**已经在什么位置**——这是 $\varphi$。高矮、快慢、起点，三件事互不干扰，分别对应图象的纵向伸缩、横向伸缩和左右平移。

```plot
y = sin(x)
y = sin(x + pi/3)
y = sin(2x + pi/3)
y = 3sin(2x + pi/3)
x: -3.5, 6.5
y: -3.4, 3.4
```

上图从 $y=\sin x$ 出发，依次得到 $y=\sin\left(x+\frac{\pi}{3}\right)$（向左平移）、$y=\sin\left(2x+\frac{\pi}{3}\right)$（横向压缩一半）、$y=3\sin\left(2x+\frac{\pi}{3}\right)$（纵向拉伸三倍）。本节要做的，就是把这三步变换以及它们的先后顺序彻底弄清楚，并且学会反过来：看到一段图象，读出 $A$、$\omega$、$\varphi$。

# 讲解

## 各参数的名称

对于 $y=A\sin(\omega x+\varphi)$（$A>0$，$\omega>0$）：

| 量 | 名称 | 含义 |
| --- | --- | --- |
| $A$ | 振幅 | 离开平衡位置的最大距离，值域为 $[-A,A]$ |
| $T=\frac{2\pi}{\omega}$ | 周期 | 完成一次往复所需的“时间” |
| $f=\frac{1}{T}=\frac{\omega}{2\pi}$ | 频率 | 单位“时间”内往复的次数 |
| $\omega x+\varphi$ | 相位 | 决定此刻处在一个周期中的哪个位置 |
| $\varphi$ | 初相 | $x=0$ 时的相位 |

## 三种基本变换

- **$\varphi$ 管左右平移**：把 $y=\sin x$ 的图象向左（$\varphi>0$）或向右（$\varphi<0$）平移 $|\varphi|$ 个单位，得到 $y=\sin(x+\varphi)$。口诀“左加右减”。
- **$\omega$ 管横向伸缩**：把图象上所有点的横坐标变为原来的 $\frac{1}{\omega}$ 倍（纵坐标不变），$x$ 就换成 $\omega x$。$\omega>1$ 时是缩短，$0<\omega<1$ 时是伸长。
- **$A$ 管纵向伸缩**：把图象上所有点的纵坐标变为原来的 $A$ 倍（横坐标不变）。

为什么横坐标乘的是 $\frac{1}{\omega}$ 而不是 $\omega$？以 $y=\sin2x$ 为例：要让 $2x$ 走完 $0\sim2\pi$，$x$ 只需走 $0\sim\pi$，同样的波形被挤进了一半的宽度。

## 两种顺序，平移量不同

从 $y=\sin x$ 到 $y=A\sin(\omega x+\varphi)$ 有两条常用路线（最后一步都是纵坐标变为原来的 $A$ 倍）：

| 路线 | 第一步 | 第二步 |
| --- | --- | --- |
| 先平移后伸缩 | 平移 $\lvert\varphi\rvert$ 个单位，得 $y=\sin(x+\varphi)$ | 横坐标变为原来的 $\frac{1}{\omega}$ 倍，得 $y=\sin(\omega x+\varphi)$ |
| 先伸缩后平移 | 横坐标变为原来的 $\frac{1}{\omega}$ 倍，得 $y=\sin\omega x$ | 平移 $\frac{\lvert\varphi\rvert}{\omega}$ 个单位，得 $y=\sin(\omega x+\varphi)$ |

第二条路线的平移量为什么变成了 $\frac{|\varphi|}{\omega}$？因为**平移和伸缩都是只对 $x$ 本身做的**。把 $y=\sin\omega x$ 向左平移 $m$ 个单位，是把 $x$ 换成 $x+m$，得到 $y=\sin\omega(x+m)=\sin(\omega x+\omega m)$；要让 $\omega m=\varphi$，就得 $m=\frac{\varphi}{\omega}$。做题时把解析式写成 $y=A\sin\omega\left(x+\frac{\varphi}{\omega}\right)$ 的形式，平移量一目了然。

## 五点法作图

令相位 $\omega x+\varphi$ 依次取 $0$、$\frac{\pi}{2}$、$\pi$、$\frac{3\pi}{2}$、$2\pi$，解出对应的 $x$，得到一个周期内的五个关键点（零点、最高点、零点、最低点、零点），描点连线即可。

## 由图象或性质求解析式

对 $y=A\sin(\omega x+\varphi)+B$（$A>0$，$\omega>0$）：

- **定 $A$、$B$**：$A=\frac{y_{\max}-y_{\min}}{2}$，$B=\frac{y_{\max}+y_{\min}}{2}$。
- **定 $\omega$**：先从图上读出周期，再用 $\omega=\frac{2\pi}{T}$。相邻最高点与最低点的横向距离是 $\frac{T}{2}$；相邻的最值点与平衡点（图象与平衡位置所在直线 $y=B$ 的交点，$B=0$ 时就是零点）的横向距离是 $\frac{T}{4}$；相邻两条对称轴的距离是 $\frac{T}{2}$。
- **定 $\varphi$**：代入一个已知点。**优先代最高点或最低点**（最高点处 $\omega x+\varphi=\frac{\pi}{2}+2k\pi$）。如果代平衡点（$B=0$ 时即零点），必须分清它在上升段（$\omega x+\varphi=2k\pi$）还是下降段（$\omega x+\varphi=\pi+2k\pi$），否则会多出错解。最后用题目给的 $\varphi$ 的范围确定 $k$。

## 对称性与奇偶性

用整体代换：对称轴由 $\omega x+\varphi=\frac{\pi}{2}+k\pi$ 解出，对称中心的横坐标由 $\omega x+\varphi=k\pi$ 解出（$k\in\Z$）。特别地，$y=A\sin(\omega x+\varphi)$ 是奇函数当且仅当 $\varphi=k\pi$；是偶函数当且仅当 $\varphi=\frac{\pi}{2}+k\pi$。

# 例题

## 例 1：同一个目标，两条变换路线

说明怎样由 $y=\sin x$ 的图象得到 $y=3\sin\left(2x+\frac{\pi}{3}\right)$ 的图象。

### 解

**路线一（先平移后伸缩）。**

1. 把 $y=\sin x$ 的图象向左平移 $\frac{\pi}{3}$ 个单位，得到 $y=\sin\left(x+\frac{\pi}{3}\right)$；
2. 把所得图象上各点的横坐标缩短到原来的 $\frac12$（纵坐标不变），得到 $y=\sin\left(2x+\frac{\pi}{3}\right)$；
3. 把所得图象上各点的纵坐标伸长到原来的 $3$ 倍（横坐标不变），得到 $y=3\sin\left(2x+\frac{\pi}{3}\right)$。

**路线二（先伸缩后平移）。**

1. 把 $y=\sin x$ 图象上各点的横坐标缩短到原来的 $\frac12$，得到 $y=\sin2x$；
2. 因为 $2x+\frac{\pi}{3}=2\left(x+\frac{\pi}{6}\right)$，所以把所得图象向左平移 $\frac{\pi}{6}$ 个单位，得到 $y=\sin\left(2x+\frac{\pi}{3}\right)$；
3. 纵坐标伸长到原来的 $3$ 倍。

两条路线的平移量一个是 $\frac{\pi}{3}$，一个是 $\frac{\pi}{6}$，差别就在于平移时 $x$ 的系数是 $1$ 还是 $2$。

## 例 2：由图象上的关键点求解析式

函数 $f(x)=A\sin(\omega x+\varphi)$（$A>0$，$\omega>0$，$|\varphi|<\frac{\pi}{2}$）的图象上，一个最高点是 $\left(\frac{\pi}{12},2\right)$，与它相邻的一个最低点是 $\left(\frac{7\pi}{12},-2\right)$。求 $f(x)$ 的解析式。

```plot
y = 2sin(2x + pi/3)
x: -1.2, 3.6
y: -2.6, 2.6
点: (0.262, 2) 最高点
点: (1.833, -2) 最低点
```

### 解

**定 $A$。** 最大值是 $2$，最小值是 $-2$，所以 $A=2$。

**定 $\omega$。** 相邻的最高点与最低点横坐标之差是半个周期：$\frac{T}{2}=\frac{7\pi}{12}-\frac{\pi}{12}=\frac{\pi}{2}$，所以 $T=\pi$，$\omega=\frac{2\pi}{T}=2$。

**定 $\varphi$。** 代入最高点：$2\times\frac{\pi}{12}+\varphi=\frac{\pi}{2}+2k\pi$，得 $\varphi=\frac{\pi}{3}+2k\pi\ (k\in\Z)$。因为 $|\varphi|<\frac{\pi}{2}$，所以 $\varphi=\frac{\pi}{3}$。

因此 $f(x)=2\sin\left(2x+\frac{\pi}{3}\right)$。检验最低点：$2\times\frac{7\pi}{12}+\frac{\pi}{3}=\frac{3\pi}{2}$，$\sin\frac{3\pi}{2}=-1$，吻合。

## 例 3：平移后成为偶函数

把函数 $f(x)=\sin\left(2x+\frac{\pi}{3}\right)$ 的图象向右平移 $m\ (m>0)$ 个单位，所得图象关于 $y$ 轴对称，求 $m$ 的最小值。

### 解

向右平移 $m$ 个单位，把 $x$ 换成 $x-m$：

$$g(x)=\sin\left[2(x-m)+\frac{\pi}{3}\right]=\sin\left(2x-2m+\frac{\pi}{3}\right).$$

图象关于 $y$ 轴对称，即 $g(x)$ 是偶函数，这要求 $x=0$ 是对称轴，也就是 $x=0$ 时相位等于 $\frac{\pi}{2}+k\pi$：

$$-2m+\frac{\pi}{3}=\frac{\pi}{2}+k\pi\quad\Longrightarrow\quad m=-\frac{\pi}{12}-\frac{k\pi}{2},\quad k\in\Z.$$

要求 $m>0$：$k=0$ 时 $m=-\frac{\pi}{12}$ 不合；$k=-1$ 时 $m=\frac{5\pi}{12}$；$k$ 更小时 $m$ 更大。所以 $m$ 的最小值是 $\frac{5\pi}{12}$。

检验：$g(x)=\sin\left(2x-\frac{5\pi}{6}+\frac{\pi}{3}\right)=\sin\left(2x-\frac{\pi}{2}\right)=-\cos2x$，确实是偶函数。

# 易错点

- 先伸缩后平移时平移量不除以 $\omega$。由 $y=\sin2x$ 得到 $y=\sin\left(2x+\frac{\pi}{3}\right)$，应向左平移 $\frac{\pi}{6}$，而不是 $\frac{\pi}{3}$。
- 把横向伸缩的倍数弄反。$y=\sin x\to y=\sin2x$ 是横坐标**缩短**到原来的 $\frac12$，不是伸长到 $2$ 倍。
- 平移方向弄反，或者没有看清“谁变成谁”。题目问“由 $y=\sin2x$ 得到 $y=\sin\left(2x-\frac{\pi}{3}\right)$”与“由 $y=\sin\left(2x-\frac{\pi}{3}\right)$ 得到 $y=\sin2x$”，方向正好相反。
- 求 $\varphi$ 时代入零点却不区分上升零点与下降零点，得到多余的解；或者忘了用 $\varphi$ 的范围筛选 $k$。
- 把“相邻两条对称轴的距离”“相邻最高点与最低点的横向距离”当成一个周期，其实它们都是半个周期。

# 题库

## [choice] 难度1
函数 $y=3\sin\left(2x+\frac{\pi}{4}\right)$ 的振幅、最小正周期、初相依次是

- (x) $3$，$\pi$，$\frac{\pi}{4}$
- ( ) $3$，$2\pi$，$\frac{\pi}{4}$
- ( ) $3$，$\pi$，$\frac{\pi}{8}$
- ( ) $6$，$\pi$，$\frac{\pi}{4}$

### 解析
振幅 $A=3$；周期 $T=\frac{2\pi}{\omega}=\frac{2\pi}{2}=\pi$；初相是 $x=0$ 时的相位，即 $\varphi=\frac{\pi}{4}$。把初相写成 $\frac{\pi}{8}$ 是和“先伸缩后平移时的平移量 $\frac{\varphi}{\omega}$”弄混了；$6$ 是最大值与最小值之差，不是振幅。

## [tf] 难度2
把函数 $y=\sin2x$ 的图象向左平移 $\frac{\pi}{3}$ 个单位，得到函数 $y=\sin\left(2x+\frac{\pi}{3}\right)$ 的图象。

= 错

### 解析
向左平移 $\frac{\pi}{3}$ 个单位是把 $x$ 换成 $x+\frac{\pi}{3}$，得到 $y=\sin2\left(x+\frac{\pi}{3}\right)=\sin\left(2x+\frac{2\pi}{3}\right)$。要得到 $y=\sin\left(2x+\frac{\pi}{3}\right)=\sin2\left(x+\frac{\pi}{6}\right)$，只需向左平移 $\frac{\pi}{6}$ 个单位。

## [choice] 难度2
为了得到函数 $y=\sin\left(2x-\frac{\pi}{3}\right)$ 的图象，只需把函数 $y=\sin2x$ 的图象

- (x) 向右平移 $\frac{\pi}{6}$ 个单位
- ( ) 向右平移 $\frac{\pi}{3}$ 个单位
- ( ) 向左平移 $\frac{\pi}{6}$ 个单位
- ( ) 向左平移 $\frac{\pi}{3}$ 个单位

### 解析
$y=\sin\left(2x-\frac{\pi}{3}\right)=\sin2\left(x-\frac{\pi}{6}\right)$，是把 $y=\sin2x$ 中的 $x$ 换成了 $x-\frac{\pi}{6}$，所以向右平移 $\frac{\pi}{6}$ 个单位。选“向右平移 $\frac{\pi}{3}$”是没有把系数 $2$ 提出来。

## [choice] 难度3
函数 $f(x)=A\sin(\omega x+\varphi)$（$A>0$，$\omega>0$，$|\varphi|<\frac{\pi}{2}$）的图象在 $y$ 轴右侧的第一个最高点是 $\left(\frac{\pi}{6},2\right)$，在这个最高点右侧与 $x$ 轴的第一个交点是 $\left(\frac{5\pi}{12},0\right)$，则 $f(x)$ 的解析式是

- (x) $f(x)=2\sin\left(2x+\frac{\pi}{6}\right)$
- ( ) $f(x)=2\sin\left(2x+\frac{\pi}{3}\right)$
- ( ) $f(x)=2\sin\left(x+\frac{\pi}{3}\right)$
- ( ) $f(x)=2\sin\left(2x-\frac{\pi}{6}\right)$

### 解析
最大值为 $2$，所以 $A=2$。最高点与它右侧相邻零点的横向距离是四分之一个周期：$\frac{T}{4}=\frac{5\pi}{12}-\frac{\pi}{6}=\frac{\pi}{4}$，所以 $T=\pi$，$\omega=2$。代入最高点：$2\times\frac{\pi}{6}+\varphi=\frac{\pi}{2}+2k\pi$，结合 $|\varphi|<\frac{\pi}{2}$ 得 $\varphi=\frac{\pi}{6}$。检验零点：$2\times\frac{5\pi}{12}+\frac{\pi}{6}=\pi$，$\sin\pi=0$。若把 $\frac{\pi}{4}$ 当成半个周期会得到 $\omega=4$；$2\sin\left(x+\frac{\pi}{3}\right)$ 虽然也在 $x=\frac{\pi}{6}$ 处取最大值，但它的下一个零点在 $x=\frac{2\pi}{3}$，不符合。

## [choice] 难度3
把函数 $y=\sin\left(x+\frac{\pi}{6}\right)$ 图象上各点的横坐标缩短到原来的 $\frac12$（纵坐标不变），再把所得图象向右平移 $\frac{\pi}{3}$ 个单位，得到的图象对应的函数是

- (x) $y=-\cos2x$
- ( ) $y=\sin\left(2x-\frac{\pi}{6}\right)$
- ( ) $y=\cos2x$
- ( ) $y=\sin\frac{x}{2}$

### 解析
第一步，横坐标缩短到原来的 $\frac12$，把 $x$ 换成 $2x$：$y=\sin\left(2x+\frac{\pi}{6}\right)$。第二步，向右平移 $\frac{\pi}{3}$，把 $x$ 换成 $x-\frac{\pi}{3}$：$y=\sin\left[2\left(x-\frac{\pi}{3}\right)+\frac{\pi}{6}\right]=\sin\left(2x-\frac{\pi}{2}\right)=-\cos2x$。得到 $\sin\left(2x-\frac{\pi}{6}\right)$ 是平移时直接在括号里减 $\frac{\pi}{3}$，没有乘系数 $2$；得到 $\sin\frac{x}{2}$ 是把“缩短”做成了“伸长”。

## [fill] 难度3
函数 $f(x)=3\sin\left(2x-\frac{\pi}{6}\right)+1$ 在区间 $\left[0,\frac{\pi}{2}\right]$ 上的最小值是 ____

= -1/2

### 解析
当 $x\in\left[0,\frac{\pi}{2}\right]$ 时，$2x-\frac{\pi}{6}\in\left[-\frac{\pi}{6},\frac{5\pi}{6}\right]$。在这个范围内，$\sin\left(2x-\frac{\pi}{6}\right)$ 的最小值在左端点取得，为 $\sin\left(-\frac{\pi}{6}\right)=-\frac12$（右端点处为 $\frac12$）。所以 $f(x)$ 的最小值是 $3\times\left(-\frac12\right)+1=-\frac12$。误以为正弦一定能取到 $-1$，会得到错误答案 $-2$。

## [multi] 难度3
已知函数 $f(x)=2\sin\left(2x-\frac{\pi}{6}\right)$，下列结论正确的有

- (x) $f(x)$ 的最小正周期为 $\pi$
- (x) $f(x)$ 的图象关于直线 $x=\frac{\pi}{3}$ 对称
- ( ) $f(x)$ 的图象关于点 $\left(\frac{\pi}{6},0\right)$ 对称
- (x) $f(x)$ 在区间 $\left[0,\frac{\pi}{3}\right]$ 上单调递增

### 解析
周期 $T=\frac{2\pi}{2}=\pi$，正确。$x=\frac{\pi}{3}$ 时相位 $2\times\frac{\pi}{3}-\frac{\pi}{6}=\frac{\pi}{2}$，函数取最大值，所以 $x=\frac{\pi}{3}$ 是对称轴，正确。$x=\frac{\pi}{6}$ 时相位为 $\frac{\pi}{6}$，$f\left(\frac{\pi}{6}\right)=1\ne0$，所以 $\left(\frac{\pi}{6},0\right)$ 不是对称中心（对称中心是 $\left(\frac{\pi}{12}+\frac{k\pi}{2},0\right)$），错误。$x\in\left[0,\frac{\pi}{3}\right]$ 时相位 $2x-\frac{\pi}{6}\in\left[-\frac{\pi}{6},\frac{\pi}{2}\right]$，包含在 $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]$ 内，函数单调递增，正确。

## [open] 难度4
某摩天轮的半径为 $40\ \text{m}$，最低点距地面 $10\ \text{m}$，摩天轮按逆时针方向匀速转动，每 $12\ \text{min}$ 转一圈。游客从最低点处登上座舱并开始计时。

（1）求游客距地面的高度 $h$（单位：m）关于时间 $t$（单位：min）的函数解析式；

（2）在摩天轮转动的第一圈内，游客距地面的高度不低于 $70\ \text{m}$ 的时间有多长？

### 解析
（1）摩天轮中心距地面 $10+40=50\ \text{m}$。设 $h=A\sin(\omega t+\varphi)+B$（$A>0$，$\omega>0$）。

- 最高 $90\ \text{m}$，最低 $10\ \text{m}$，所以 $A=\frac{90-10}{2}=40$，$B=\frac{90+10}{2}=50$；
- 周期 $T=12$，所以 $\omega=\frac{2\pi}{12}=\frac{\pi}{6}$；
- $t=0$ 时在最低点，$\sin\varphi=-1$，可取 $\varphi=-\frac{\pi}{2}$。

所以 $h=40\sin\left(\frac{\pi}{6}t-\frac{\pi}{2}\right)+50$，也可以写成 $h=50-40\cos\frac{\pi}{6}t\ (t\ge0)$。

（2）解不等式 $50-40\cos\frac{\pi}{6}t\ge70$，即 $\cos\frac{\pi}{6}t\le-\frac12$。

第一圈内 $0\le t\le12$，$\frac{\pi}{6}t\in[0,2\pi]$。在 $[0,2\pi]$ 上，$\cos\theta\le-\frac12$ 的解是 $\frac{2\pi}{3}\le\theta\le\frac{4\pi}{3}$，所以 $\frac{2\pi}{3}\le\frac{\pi}{6}t\le\frac{4\pi}{3}$，解得 $4\le t\le8$。

因此第一圈内有 $8-4=4\ \text{min}$ 的时间高度不低于 $70\ \text{m}$。

## [open] 难度4
已知函数 $f(x)=A\sin(\omega x+\varphi)$（$A>0$，$\omega>0$，$|\varphi|<\frac{\pi}{2}$）的最小正周期为 $\pi$，且图象上的一个最高点为 $\left(\frac{\pi}{6},2\right)$。

（1）求 $f(x)$ 的解析式；

（2）求 $f(x)$ 的单调递增区间；

（3）若关于 $x$ 的方程 $f(x)=m$ 在区间 $\left[0,\frac{\pi}{2}\right]$ 上有两个不相等的实数根 $x_1$、$x_2$，求 $m$ 的取值范围和 $x_1+x_2$ 的值。

### 解析
（1）最高点的纵坐标是 $2$，所以 $A=2$；$T=\pi$，所以 $\omega=2$。代入最高点：$2\times\frac{\pi}{6}+\varphi=\frac{\pi}{2}+2k\pi$，$\varphi=\frac{\pi}{6}+2k\pi$，由 $|\varphi|<\frac{\pi}{2}$ 得 $\varphi=\frac{\pi}{6}$。所以 $f(x)=2\sin\left(2x+\frac{\pi}{6}\right)$。

（2）令 $-\frac{\pi}{2}+2k\pi\le2x+\frac{\pi}{6}\le\frac{\pi}{2}+2k\pi$，解得 $-\frac{\pi}{3}+k\pi\le x\le\frac{\pi}{6}+k\pi$。单调递增区间为 $\left[-\frac{\pi}{3}+k\pi,\frac{\pi}{6}+k\pi\right]\ (k\in\Z)$。

（3）令 $t=2x+\frac{\pi}{6}$，当 $x\in\left[0,\frac{\pi}{2}\right]$ 时 $t\in\left[\frac{\pi}{6},\frac{7\pi}{6}\right]$，且 $x$ 与 $t$ 一一对应。问题转化为：直线 $y=m$ 与曲线 $y=2\sin t$（$\frac{\pi}{6}\le t\le\frac{7\pi}{6}$）有两个交点。

这段曲线从 $t=\frac{\pi}{6}$ 处的 $y=1$ 上升到 $t=\frac{\pi}{2}$ 处的最大值 $2$，再下降到 $t=\frac{7\pi}{6}$ 处的 $y=-1$。

- $1\le m<2$ 时，上升段和下降段各有一个交点，共两个（$m=1$ 时两个交点是 $t=\frac{\pi}{6}$ 和 $t=\frac{5\pi}{6}$，都在范围内）；
- $m=2$ 时只有一个交点；$-1\le m<1$ 时只有下降段上的一个交点；其余情况没有交点。

所以 $m$ 的取值范围是 $[1,2)$。

此时两个交点关于直线 $t=\frac{\pi}{2}$ 对称，$t_1+t_2=\pi$，即 $\left(2x_1+\frac{\pi}{6}\right)+\left(2x_2+\frac{\pi}{6}\right)=\pi$，所以 $x_1+x_2=\frac{\pi}{3}$。

## [choice] 难度5
已知函数 $f(x)=\sin\left(\omega x+\frac{\pi}{3}\right)\ (\omega>0)$ 在区间 $[0,\pi]$ 上恰好有 $3$ 个零点，则 $\omega$ 的取值范围是

- (x) $\left[\frac83,\frac{11}{3}\right)$
- ( ) $\left(\frac83,\frac{11}{3}\right]$
- ( ) $\left[\frac83,\frac{11}{3}\right]$
- ( ) $\left[\frac53,\frac83\right)$

### 解析
令 $t=\omega x+\frac{\pi}{3}$，当 $x\in[0,\pi]$ 时，$t\in\left[\frac{\pi}{3},\omega\pi+\frac{\pi}{3}\right]$。$y=\sin t$ 的零点是 $t=k\pi$，从 $\frac{\pi}{3}$ 往右数依次是 $\pi$、$2\pi$、$3\pi$、$4\pi$、……。恰有 $3$ 个零点，意味着区间右端点要“够得着 $3\pi$，但够不着 $4\pi$”：

$$3\pi\le\omega\pi+\frac{\pi}{3}<4\pi\quad\Longrightarrow\quad\frac83\le\omega<\frac{11}{3}.$$

端点是这道题的关键：$\omega=\frac83$ 时右端点恰为 $3\pi$，零点 $3\pi$ 刚好取到，符合；$\omega=\frac{11}{3}$ 时右端点为 $4\pi$，多出零点 $4\pi$，不符合。$\left[\frac53,\frac83\right)$ 对应的是恰有 $2$ 个零点的情形。
