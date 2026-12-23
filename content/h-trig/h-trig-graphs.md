---
id: h-trig-graphs
summary: 认识正弦、余弦、正切函数的图象，掌握周期性、奇偶性、单调区间、最值与对称性，并会用整体代换研究复合形式。
---

# 直觉

摩天轮匀速转动时，座舱离地面的高度一会儿升、一会儿降，而且每转一圈就把同样的升降过程重演一遍。潮水涨落、交流电的电压、琴弦的振动、四季的昼长……凡是“周而复始”的现象，背后都是同一种函数。

把单位圆上的点“摊开”就能看到它的样子：横轴记录转过的角 $x$，纵轴记录这时交点的纵坐标 $\sin x$。角从 $0$ 增加到 $2\pi$，纵坐标从 $0$ 升到 $1$、回到 $0$、降到 $-1$、再回到 $0$，画出来是一段波浪；角继续增大，终边又回到老位置，波浪就一模一样地重复下去。

```plot
y = sin(x)
y = cos(x)
x: -6.3, 6.3
y: -1.6, 1.6
点: (1.57, 1) 正弦最高点
点: (0, 1) 余弦最高点
```

图中两条曲线形状完全相同，只是左右错开了 $\frac{\pi}{2}$。研究三角函数的图象，就是把“圆的对称与循环”变成“曲线的对称轴、对称中心与周期”。看懂这张图，后面的性质几乎都可以直接从图上读出来，而不必死记。

# 讲解

## 正弦曲线与余弦曲线

$y=\sin x\ (x\in\R)$ 的图象叫正弦曲线，$y=\cos x\ (x\in\R)$ 的图象叫余弦曲线。画草图用**五点法**，在一个周期 $[0,2\pi]$ 内抓住五个关键点：

| | 起点 | 四分之一处 | 中点 | 四分之三处 | 终点 |
| --- | --- | --- | --- | --- | --- |
| $y=\sin x$ | $(0,0)$ | $\left(\frac{\pi}{2},1\right)$ | $(\pi,0)$ | $\left(\frac{3\pi}{2},-1\right)$ | $(2\pi,0)$ |
| $y=\cos x$ | $(0,1)$ | $\left(\frac{\pi}{2},0\right)$ | $(\pi,-1)$ | $\left(\frac{3\pi}{2},0\right)$ | $(2\pi,1)$ |

由诱导公式 $\cos x=\sin\left(x+\frac{\pi}{2}\right)$，把正弦曲线向左平移 $\frac{\pi}{2}$ 个单位就得到余弦曲线。

## 周期性

如果存在非零常数 $T$，使得对定义域内的每一个 $x$ 都有 $f(x+T)=f(x)$，就称 $f(x)$ 是**周期函数**，$T$ 是它的一个周期；所有正周期中最小的那个叫**最小正周期**。

- $y=\sin x$ 与 $y=\cos x$ 的最小正周期是 $2\pi$；$y=\tan x$ 的最小正周期是 $\pi$。
- $y=A\sin(\omega x+\varphi)$、$y=A\cos(\omega x+\varphi)$（$A\ne0$，$\omega\ne0$）的最小正周期是 $T=\frac{2\pi}{|\omega|}$；$y=A\tan(\omega x+\varphi)$ 的最小正周期是 $T=\frac{\pi}{|\omega|}$。

## 正切曲线

$y=\tan x$ 的定义域是 $\left\{x\mid x\ne\frac{\pi}{2}+k\pi,\ k\in\Z\right\}$。在每个开区间 $\left(-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right)$ 内，它从 $-\infty$ 一路上升到 $+\infty$，直线 $x=\frac{\pi}{2}+k\pi$ 是图象的渐近线。

```plot
y = tan(x)
x: -4.6, 4.6
y: -4, 4
```

## 三个函数的性质对照

下表中 $k\in\Z$。

| 性质 | $y=\sin x$ | $y=\cos x$ | $y=\tan x$ |
| --- | --- | --- | --- |
| 定义域 | $\R$ | $\R$ | $x\ne\frac{\pi}{2}+k\pi$ |
| 值域 | $[-1,1]$ | $[-1,1]$ | $\R$ |
| 最小正周期 | $2\pi$ | $2\pi$ | $\pi$ |
| 奇偶性 | 奇函数 | 偶函数 | 奇函数 |
| 递增区间 | $\left[-\frac{\pi}{2}+2k\pi,\frac{\pi}{2}+2k\pi\right]$ | $[-\pi+2k\pi,2k\pi]$ | $\left(-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right)$ |
| 递减区间 | $\left[\frac{\pi}{2}+2k\pi,\frac{3\pi}{2}+2k\pi\right]$ | $[2k\pi,\pi+2k\pi]$ | 无 |
| 取最大值 | $x=\frac{\pi}{2}+2k\pi$ 时为 $1$ | $x=2k\pi$ 时为 $1$ | 无 |
| 取最小值 | $x=-\frac{\pi}{2}+2k\pi$ 时为 $-1$ | $x=\pi+2k\pi$ 时为 $-1$ | 无 |
| 对称轴 | $x=\frac{\pi}{2}+k\pi$ | $x=k\pi$ | 无 |
| 对称中心 | $(k\pi,0)$ | $\left(\frac{\pi}{2}+k\pi,0\right)$ | $\left(\frac{k\pi}{2},0\right)$ |

记忆的抓手是图象：正弦、余弦曲线的**对称轴经过最高点或最低点**，**对称中心是图象与 $x$ 轴的交点**；相邻两条对称轴相距半个周期，相邻的对称轴与对称中心相距四分之一个周期。正切曲线的对称中心除了零点 $(k\pi,0)$，还包括渐近线与 $x$ 轴的交点 $\left(\frac{\pi}{2}+k\pi,0\right)$，合起来写成 $\left(\frac{k\pi}{2},0\right)$。

## 整体代换：研究 $y=\sin(\omega x+\varphi)$

对于 $y=\sin(\omega x+\varphi)\ (\omega>0)$，把 $\omega x+\varphi$ 看成一个整体 $t$，问题就回到了 $y=\sin t$：

- 求递增区间：解不等式 $-\frac{\pi}{2}+2k\pi\le\omega x+\varphi\le\frac{\pi}{2}+2k\pi$；
- 求对称轴：解方程 $\omega x+\varphi=\frac{\pi}{2}+k\pi$；求对称中心：解 $\omega x+\varphi=k\pi$；
- 求给定区间上的值域：先由 $x$ 的范围求出 $t=\omega x+\varphi$ 的范围，再看 $\sin t$ 在这个范围内的图象。

当 $\omega<0$ 时，$t$ 随 $x$ 增大而减小，单调性会反过来，应先用诱导公式把 $x$ 的系数化为正数再做。

# 例题

## 例 1：用整体代换求周期和单调区间

求函数 $y=\sin\left(2x+\frac{\pi}{3}\right)$ 的最小正周期和单调递增区间。

### 解

最小正周期 $T=\frac{2\pi}{2}=\pi$。

把 $2x+\frac{\pi}{3}$ 看成整体，$y=\sin t$ 的递增区间是 $\left[-\frac{\pi}{2}+2k\pi,\frac{\pi}{2}+2k\pi\right]$，所以令

$$-\frac{\pi}{2}+2k\pi\le2x+\frac{\pi}{3}\le\frac{\pi}{2}+2k\pi,\quad k\in\Z.$$

各项减去 $\frac{\pi}{3}$：$-\frac{5\pi}{6}+2k\pi\le2x\le\frac{\pi}{6}+2k\pi$；再除以 $2$：

$$-\frac{5\pi}{12}+k\pi\le x\le\frac{\pi}{12}+k\pi.$$

所以单调递增区间是 $\left[-\frac{5\pi}{12}+k\pi,\frac{\pi}{12}+k\pi\right]\ (k\in\Z)$。每个区间的长度是 $\frac{\pi}{2}$，恰为半个周期，可以用来检验结果。

## 例 2：利用单调性比较大小

比较下列各组数的大小：（1）$\sin\left(-\frac{\pi}{18}\right)$ 与 $\sin\left(-\frac{\pi}{10}\right)$；（2）$\cos\left(-\frac{23\pi}{5}\right)$ 与 $\cos\left(-\frac{17\pi}{4}\right)$。

### 解

思路：把角化到同一个单调区间内，再用单调性。

（1）$-\frac{\pi}{2}<-\frac{\pi}{10}<-\frac{\pi}{18}<0$，而 $y=\sin x$ 在 $\left[-\frac{\pi}{2},0\right]$ 上单调递增，所以 $\sin\left(-\frac{\pi}{18}\right)>\sin\left(-\frac{\pi}{10}\right)$。

（2）先化简：$\cos\left(-\frac{23\pi}{5}\right)=\cos\frac{23\pi}{5}=\cos\left(4\pi+\frac{3\pi}{5}\right)=\cos\frac{3\pi}{5}$，$\cos\left(-\frac{17\pi}{4}\right)=\cos\frac{17\pi}{4}=\cos\left(4\pi+\frac{\pi}{4}\right)=\cos\frac{\pi}{4}$。

因为 $0<\frac{\pi}{4}<\frac{3\pi}{5}<\pi$，而 $y=\cos x$ 在 $[0,\pi]$ 上单调递减，所以 $\cos\frac{\pi}{4}>\cos\frac{3\pi}{5}$，即 $\cos\left(-\frac{23\pi}{5}\right)<\cos\left(-\frac{17\pi}{4}\right)$。

## 例 3：换元成二次函数求值域

求函数 $y=\cos^2x-\sin x\ (x\in\R)$ 的值域。

### 解

式子里既有余弦又有正弦，先用 $\cos^2x=1-\sin^2x$ 统一成正弦：

$$y=1-\sin^2x-\sin x.$$

令 $t=\sin x$，则 $t\in[-1,1]$，

$$y=-t^2-t+1=-\left(t+\frac12\right)^2+\frac54.$$

这是开口向下的抛物线，对称轴 $t=-\frac12$ 在 $[-1,1]$ 内，所以 $t=-\frac12$ 时 $y$ 取最大值 $\frac54$。两个端点中 $t=1$ 离对称轴更远，$y$ 取最小值 $-1-1+1=-1$。

所以值域是 $\left[-1,\frac54\right]$。换元之后一定要写出新变量的范围，这是此类题的得分点。

# 易错点

- 说“$y=\tan x$ 在定义域内是增函数”。它只在每一个区间 $\left(-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right)$ 内递增，跨区间就不成立：$\frac{\pi}{4}<\frac{3\pi}{4}$，但 $\tan\frac{\pi}{4}=1>\tan\frac{3\pi}{4}=-1$。
- 单调区间漏写 $k\in\Z$，或把正弦、余弦的 $2k\pi$ 与正切的 $k\pi$ 混淆；多个单调区间之间不能用“$\cup$”连接。
- 求 $y=\sin(\omega x+\varphi)$ 的单调区间时，$\omega<0$ 也直接套用，结果把增减区间写反。
- 周期公式漏掉绝对值或记混：正弦、余弦型是 $\frac{2\pi}{|\omega|}$，正切型是 $\frac{\pi}{|\omega|}$。
- 在给定区间上求最值时，直接代入区间端点。应先求出 $\omega x+\varphi$ 的范围，再结合图象判断，最值常常在区间内部取到。

# 题库

## [choice] 难度1
下列直线中，是函数 $y=\cos x$ 图象的对称轴的是

- (x) $x=\pi$
- ( ) $x=\frac{\pi}{2}$
- ( ) $x=\frac{\pi}{4}$
- ( ) $x=\frac{3\pi}{2}$

### 解析
余弦曲线的对称轴经过最高点或最低点，方程是 $x=k\pi\ (k\in\Z)$，取 $k=1$ 得 $x=\pi$（此处 $\cos\pi=-1$，是最低点）。$x=\frac{\pi}{2}$ 和 $x=\frac{3\pi}{2}$ 处函数值为 $0$，对应的是对称中心的横坐标，它们是正弦曲线的对称轴。

## [tf] 难度1
函数 $y=\tan x$ 在它的定义域内是增函数。

= 错

### 解析
正切函数在每一个开区间 $\left(-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right)$ 内都单调递增，但在整个定义域上不是增函数。反例：$\frac{\pi}{4}<\frac{3\pi}{4}$，而 $\tan\frac{\pi}{4}=1>\tan\frac{3\pi}{4}=-1$。

## [choice] 难度2
函数 $f(x)=\sin\left(2x+\frac{\pi}{2}\right)$ 是

- (x) 最小正周期为 $\pi$ 的偶函数
- ( ) 最小正周期为 $\pi$ 的奇函数
- ( ) 最小正周期为 $2\pi$ 的偶函数
- ( ) 最小正周期为 $2\pi$ 的奇函数

### 解析
先用诱导公式化简：$f(x)=\sin\left(2x+\frac{\pi}{2}\right)=\cos2x$。周期 $T=\frac{2\pi}{2}=\pi$；$f(-x)=\cos(-2x)=\cos2x=f(x)$，是偶函数。看到“$\sin$”就认为是奇函数，是没有化简造成的错误。

## [fill] 难度2
函数 $y=3\cos\left(\frac{\pi}{2}x+1\right)$ 的最小正周期是 ____

= 4

### 解析
$T=\frac{2\pi}{|\omega|}=\frac{2\pi}{\frac{\pi}{2}}=4$。周期只与 $x$ 的系数 $\omega$ 有关，与振幅 $3$ 和常数 $1$ 无关。

## [choice] 难度3
函数 $y=\sin\left(2x-\frac{\pi}{6}\right)$ 的单调递增区间是（$k\in\Z$）

- (x) $\left[-\frac{\pi}{6}+k\pi,\frac{\pi}{3}+k\pi\right]$
- ( ) $\left[\frac{\pi}{3}+k\pi,\frac{5\pi}{6}+k\pi\right]$
- ( ) $\left[-\frac{\pi}{3}+2k\pi,\frac{2\pi}{3}+2k\pi\right]$
- ( ) $\left[-\frac{\pi}{3}+k\pi,\frac{\pi}{6}+k\pi\right]$

### 解析
令 $-\frac{\pi}{2}+2k\pi\le2x-\frac{\pi}{6}\le\frac{\pi}{2}+2k\pi$，得 $-\frac{\pi}{3}+2k\pi\le2x\le\frac{2\pi}{3}+2k\pi$，即 $-\frac{\pi}{6}+k\pi\le x\le\frac{\pi}{3}+k\pi$。$\left[\frac{\pi}{3}+k\pi,\frac{5\pi}{6}+k\pi\right]$ 是递减区间；$\left[-\frac{\pi}{3}+2k\pi,\frac{2\pi}{3}+2k\pi\right]$ 是忘了最后除以 $2$；$\left[-\frac{\pi}{3}+k\pi,\frac{\pi}{6}+k\pi\right]$ 是移项时把 $-\frac{\pi}{6}$ 的符号弄错了。

## [multi] 难度3
下列函数中，最小正周期为 $\pi$，且在区间 $\left(0,\frac{\pi}{2}\right)$ 上单调递增的有

- (x) $y=\tan x$
- (x) $y=|\sin x|$
- ( ) $y=\cos2x$
- ( ) $y=\sin2x$

### 解析
$y=\tan x$ 的周期是 $\pi$，在 $\left(0,\frac{\pi}{2}\right)$ 上递增，符合。$y=|\sin x|$ 的图象是把正弦曲线在 $x$ 轴下方的部分翻折上去，周期变为 $\pi$；在 $\left(0,\frac{\pi}{2}\right)$ 上它就是 $\sin x$，递增，符合。$y=\cos2x$ 周期为 $\pi$，但 $x\in\left(0,\frac{\pi}{2}\right)$ 时 $2x\in(0,\pi)$，函数递减。$y=\sin2x$ 周期为 $\pi$，但 $2x\in(0,\pi)$ 时先增后减，不单调。

## [choice] 难度3
函数 $y=\sqrt{2\sin x-1}$ 的定义域是（$k\in\Z$）

- (x) $\left[\frac{\pi}{6}+2k\pi,\frac{5\pi}{6}+2k\pi\right]$
- ( ) $\left[\frac{\pi}{6}+k\pi,\frac{5\pi}{6}+k\pi\right]$
- ( ) $\left[\frac{\pi}{3}+2k\pi,\frac{2\pi}{3}+2k\pi\right]$
- ( ) $\left[-\frac{\pi}{6}+2k\pi,\frac{7\pi}{6}+2k\pi\right]$

### 解析
被开方数非负：$2\sin x-1\ge0$，即 $\sin x\ge\frac12$。在一个周期 $[0,2\pi]$ 内，正弦曲线位于直线 $y=\frac12$ 上方（含交点）的部分对应 $\frac{\pi}{6}\le x\le\frac{5\pi}{6}$，再加上周期 $2k\pi$ 即可。写成 $k\pi$ 是把周期弄错了（例如 $x=\frac{7\pi}{6}$ 时 $\sin x<0$）；$\left[\frac{\pi}{3}+2k\pi,\frac{2\pi}{3}+2k\pi\right]$ 对应的是 $\sin x\ge\frac{\sqrt3}{2}$；$\left[-\frac{\pi}{6}+2k\pi,\frac{7\pi}{6}+2k\pi\right]$ 对应的是 $\sin x\ge-\frac12$。

## [fill] 难度4
函数 $f(x)=\cos^2x+\sin x$ 在区间 $\left[-\frac{\pi}{6},\frac{\pi}{2}\right]$ 上的最大值是 ____

= 5/4

### 解析
$f(x)=1-\sin^2x+\sin x$。令 $t=\sin x$，因为 $y=\sin x$ 在 $\left[-\frac{\pi}{6},\frac{\pi}{2}\right]$ 上递增，所以 $t\in\left[-\frac12,1\right]$。$f=-t^2+t+1=-\left(t-\frac12\right)^2+\frac54$，对称轴 $t=\frac12$ 在范围内，所以最大值是 $\frac54$（此时 $x=\frac{\pi}{6}$）。只代端点会得到 $f\left(-\frac{\pi}{6}\right)=\frac14$ 和 $f\left(\frac{\pi}{2}\right)=1$，从而误以为最大值是 $1$。

## [open] 难度4
已知函数 $f(x)=2\sin\left(\frac{\pi}{3}-2x\right)$。

（1）求 $f(x)$ 的单调递增区间；

（2）求 $f(x)$ 在区间 $\left[0,\frac{\pi}{2}\right]$ 上的值域。

### 解析
$x$ 的系数是负数，先用 $\sin(-\alpha)=-\sin\alpha$ 化正：

$$f(x)=-2\sin\left(2x-\frac{\pi}{3}\right).$$

（1）前面有负号，所以 $f(x)$ 递增等价于 $y=\sin\left(2x-\frac{\pi}{3}\right)$ 递减。令

$$\frac{\pi}{2}+2k\pi\le2x-\frac{\pi}{3}\le\frac{3\pi}{2}+2k\pi,\quad k\in\Z,$$

得 $\frac{5\pi}{6}+2k\pi\le2x\le\frac{11\pi}{6}+2k\pi$，即 $\frac{5\pi}{12}+k\pi\le x\le\frac{11\pi}{12}+k\pi$。

所以 $f(x)$ 的单调递增区间是 $\left[\frac{5\pi}{12}+k\pi,\frac{11\pi}{12}+k\pi\right]\ (k\in\Z)$。

（2）当 $x\in\left[0,\frac{\pi}{2}\right]$ 时，$2x-\frac{\pi}{3}\in\left[-\frac{\pi}{3},\frac{2\pi}{3}\right]$。在这个范围内，$\sin\left(2x-\frac{\pi}{3}\right)$ 的最小值在左端点取到，为 $\sin\left(-\frac{\pi}{3}\right)=-\frac{\sqrt3}{2}$；最大值在 $2x-\frac{\pi}{3}=\frac{\pi}{2}$ 处取到，为 $1$。所以 $\sin\left(2x-\frac{\pi}{3}\right)\in\left[-\frac{\sqrt3}{2},1\right]$。

乘以 $-2$ 后不等号反向：$f(x)\in\left[-2,\sqrt3\right]$。即值域为 $\left[-2,\sqrt3\right]$，其中 $x=0$ 时取最大值 $\sqrt3$，$x=\frac{5\pi}{12}$ 时取最小值 $-2$。

## [open] 难度5
已知 $\omega>0$，函数 $f(x)=\sin\left(\omega x+\frac{\pi}{4}\right)$ 在区间 $\left(\frac{\pi}{2},\pi\right)$ 上单调递减，求 $\omega$ 的取值范围。

### 解析
**整体代换。** 令 $t=\omega x+\frac{\pi}{4}$。因为 $\omega>0$，当 $x\in\left(\frac{\pi}{2},\pi\right)$ 时，$t\in\left(\frac{\omega\pi}{2}+\frac{\pi}{4},\ \omega\pi+\frac{\pi}{4}\right)$，并且 $t$ 随 $x$ 增大而增大。所以 $f(x)$ 在 $\left(\frac{\pi}{2},\pi\right)$ 上递减，等价于 $y=\sin t$ 在上述 $t$ 的区间上递减，也就是这个区间包含在 $y=\sin t$ 的某一个递减区间 $\left[\frac{\pi}{2}+2k\pi,\frac{3\pi}{2}+2k\pi\right]$ 内（$k\in\Z$）：

$$\frac{\omega\pi}{2}+\frac{\pi}{4}\ge\frac{\pi}{2}+2k\pi,\qquad\omega\pi+\frac{\pi}{4}\le\frac{3\pi}{2}+2k\pi.$$

**解不等式组。** 第一个不等式化为 $\omega\ge\frac12+4k$，第二个化为 $\omega\le\frac54+2k$。

**确定 $k$。** 要使解存在，需要 $\frac12+4k\le\frac54+2k$，即 $k\le\frac38$；又 $\omega>0$ 要求 $\frac54+2k>0$，即 $k>-\frac58$。$k$ 是整数，所以只能 $k=0$。

因此 $\frac12\le\omega\le\frac54$，即 $\omega$ 的取值范围是 $\left[\frac12,\frac54\right]$。

检验端点：$\omega=\frac12$ 时 $t\in\left(\frac{\pi}{2},\frac{3\pi}{4}\right)$，$\omega=\frac54$ 时 $t\in\left(\frac{7\pi}{8},\frac{3\pi}{2}\right)$，都落在 $\left[\frac{\pi}{2},\frac{3\pi}{2}\right]$ 内，符合要求。这类题的要点是：单调区间是“包含于”关系，并且要讨论 $k$ 的取值，不能想当然地只取 $k=0$。
