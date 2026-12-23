---
id: u-cx-integral
summary: 复函数沿曲线的积分怎么算、何时与路径无关：Cauchy–Goursat 定理说，单连通区域内解析函数沿闭曲线的积分为零。
---

# 直觉

实函数的定积分 $\int_a^b$ 只有一条路可走：沿数轴从 $a$ 到 $b$。到了复平面，从 $a$ 到 $b$ 有无数条路，积分值会不会随路而变？

试两个函数，都从 $0$ 积到 $1+i$。对 $f(z)=\bar z$，沿直线段走，积分是 $1$；先向右再向上走折线，积分是 $1+i$（见例 1），路径不同结果不同。对 $f(z)=z^2$，无论怎么走结果都是 $\dfrac{(1+i)^3}{3}$。差别在于 $z^2$ 解析而 $\bar z$ 不解析。

“与路径无关”换个说法就是“沿闭曲线转一圈积分为零”。这就是 Cauchy 定理的内容：只要函数在闭曲线上和它围住的整块区域里都解析，闭路积分就是零。反过来，如果闭曲线里面藏着函数不解析的点，积分就可能不为零，最简单也最重要的例子是

$$\oint_{|z|=1}\frac{\dd z}{z}=2\pi i.$$

$\dfrac1z$ 在原点处的这个“洞”让积分留下了 $2\pi i$。后面的 Cauchy 积分公式、留数定理，都是从这个 $2\pi i$ 里长出来的。

# 讲解

## 定义与计算

设曲线 $\gamma$ 由 $z=z(t)$（$a\le t\le b$）给出，$z'(t)$ 连续且不为零，这样的曲线称为光滑曲线；有限条光滑曲线首尾相接称为分段光滑曲线，以下所说的“路径”都指这种曲线。设 $f$ 在 $\gamma$ 上连续，定义

$$\int_\gamma f(z)\,\dd z=\int_a^bf\bigl(z(t)\bigr)\,z'(t)\,\dd t.$$

右边是复值函数的定积分，实部、虚部分别积。把 $f=u+iv$，$\dd z=\dd x+i\,\dd y$ 乘开，它就是两个第二类曲线积分：

$$\int_\gamma f\,\dd z=\int_\gamma(u\,\dd x-v\,\dd y)+i\int_\gamma(v\,\dd x+u\,\dd y).$$

因此曲线积分的性质照搬过来：对被积函数线性；路径可以分段相加；把路径反向，积分变号。闭曲线上的积分记作 $\oint$，除非特别说明，方向取**逆时针**（正向）。

> **估值不等式** 若在 $\gamma$ 上 $|f(z)|\le M$，$\gamma$ 的长度为 $L$，则 $\left|\displaystyle\int_\gamma f(z)\,\dd z\right|\le ML$。

它是后面证明“某段弧上的积分趋于零”的基本工具。

## 最重要的一个计算

设 $n$ 是整数，沿圆周 $|z-a|=r$ 逆时针积分。令 $z=a+re^{i\theta}$（$0\le\theta\le2\pi$），$\dd z=ire^{i\theta}\dd\theta$：

$$\oint_{|z-a|=r}(z-a)^n\,\dd z=ir^{n+1}\int_0^{2\pi}e^{i(n+1)\theta}\,\dd\theta=\begin{cases}2\pi i,&n=-1,\\0,&n\ne-1.\end{cases}$$

结果与圆心 $a$、半径 $r$ 都无关。在所有整数次幂里，只有 $-1$ 次幂的积分不为零。

## 原函数

> **定理** 设 $f$ 在区域 $D$ 内连续，并且存在 $D$ 内的解析函数 $F$ 使 $F'=f$（称 $F$ 为 $f$ 的原函数）。则对 $D$ 内任何从 $z_1$ 到 $z_2$ 的路径 $\gamma$，
>
> $$\int_\gamma f(z)\,\dd z=F(z_2)-F(z_1).$$

证明就是链式法则：$\dfrac{\dd}{\dd t}F\bigl(z(t)\bigr)=f\bigl(z(t)\bigr)z'(t)$，再对实部、虚部用 Newton–Leibniz 公式。

于是，**有原函数的函数，积分只依赖端点，沿闭曲线的积分为零**。这解释了上面的计算：$n\ne-1$ 时，$(z-a)^n$ 有原函数 $\dfrac{(z-a)^{n+1}}{n+1}$。同时它也告诉我们：$\dfrac1z$ 在 $\C\setminus\{0\}$ 上**没有**原函数，否则绕原点的积分应当是 $0$ 而不是 $2\pi i$。对数的主值 $\ln z$ 只在割去负实轴的平面上才是 $\dfrac1z$ 的原函数。

## Cauchy–Goursat 定理

> **定理（Cauchy–Goursat）** 设 $f$ 在**单连通**区域 $D$ 内解析，则对 $D$ 内任何闭路径 $\gamma$，
>
> $$\oint_\gamma f(z)\,\dd z=0.$$

常用的等价说法是：若 $f$ 在简单闭曲线 $C$ 上及 $C$ 的内部处处解析，则 $\oint_Cf(z)\,\dd z=0$。

**证明思路。** 如果额外假设 $f'$ 连续，可以直接用 Green 公式。设 $C$ 围成区域 $G$：

$$\oint_C(u\,\dd x-v\,\dd y)=\iint_G(-v_x-u_y)\,\dd x\,\dd y,\qquad\oint_C(v\,\dd x+u\,\dd y)=\iint_G(u_x-v_y)\,\dd x\,\dd y.$$

由 C-R 方程 $u_y=-v_x$，$u_x=v_y$，两个被积函数都恒为零。

Goursat 的贡献是去掉了“$f'$ 连续”的假设，只用可导性。他先对三角形证明：把三角形四等分，其中必有一个小三角形上的积分的模不小于原来的四分之一；不断重复，得到一列套在一起、缩向一点 $z_0$ 的三角形。在 $z_0$ 附近 $f(z)=f(z_0)+f'(z_0)(z-z_0)+o(|z-z_0|)$，前两项有原函数，绕小三角形的积分为零；余项用估值不等式控制，恰好比“四分之一”的速度小得更快，逼出原积分为零。这个改进并非吹毛求疵：正因为定理只需要可导，后面才能反过来**推出**解析函数的导数连续、乃至任意阶可导。

“单连通”不可去掉：$\dfrac1z$ 在圆环 $\dfrac12<|z|<2$ 内解析，绕单位圆的积分却是 $2\pi i$。

## 三个推论

**（一）积分与路径无关。** 在单连通区域 $D$ 内，解析函数从 $z_1$ 到 $z_2$ 的积分只依赖端点。因为两条路径一去一回拼成闭路径，积分之差为零。

**（二）原函数存在。** 在单连通区域 $D$ 内固定 $z_0$，令 $F(z)=\displaystyle\int_{z_0}^zf(\zeta)\,\dd\zeta$（由（一），不必指明路径）。则 $F$ 在 $D$ 内解析，且 $F'=f$。所以单连通区域内解析函数的积分可以像实积分一样用 Newton–Leibniz 公式计算。

**（三）闭路变形原理。** 设 $C$ 是简单闭曲线，$C_1,\dots,C_n$ 是 $C$ 内部的简单闭曲线，它们互不相交、互不包含。如果 $f$ 在 $C$ 与各 $C_k$ 之间的区域及全部边界上解析，那么

$$\oint_Cf(z)\,\dd z=\sum_{k=1}^n\oint_{C_k}f(z)\,\dd z\qquad(\text{全部取逆时针}).$$

```geo
点: o(0,0) a(-1.1,0) b(1.1,0.2)
圆: o 2.6
圆: a 0.55
圆: b 0.55
文字: (2.1,2.1) C
文字: (-1.1,0.85) C1
文字: (1.1,1.05) C2
文字: (-1.1,0) a
文字: (1.1,0.2) b
```

证明的想法是用几条割线把大圈和各小圈连起来，把带洞的区域剪成单连通的，割线上来回各走一次，积分抵消。$n=1$ 时它说的是：只要不越过 $f$ 的奇点，积分路径可以随意变形而不改变积分值。

结合前面的计算，立刻得到一个到处要用的结论：对**任何**简单闭曲线 $C$，

$$\oint_C\frac{\dd z}{z-a}=\begin{cases}2\pi i,&a\text{ 在 }C\text{ 的内部},\\0,&a\text{ 在 }C\text{ 的外部}.\end{cases}$$

# 例题

## 例 1：积分依赖路径的函数

计算 $\displaystyle\int_\gamma\bar z\,\dd z$，其中 $\gamma$ 从 $0$ 到 $1+i$，分别取：（1）直线段；（2）先沿实轴到 $1$，再竖直向上到 $1+i$ 的折线。

### 解

**（1）直线段。** $z=(1+i)t$，$0\le t\le1$，则 $\bar z=(1-i)t$，$\dd z=(1+i)\,\dd t$：

$$\int_0^1(1-i)t\cdot(1+i)\,\dd t=2\int_0^1t\,\dd t=1.$$

**（2）折线。** 第一段 $z=t$（$0\le t\le1$）：$\displaystyle\int_0^1t\,\dd t=\frac12$。第二段 $z=1+it$（$0\le t\le1$），$\bar z=1-it$，$\dd z=i\,\dd t$：

$$\int_0^1(1-it)\,i\,\dd t=\int_0^1(i+t)\,\dd t=i+\frac12.$$

两段相加得 $1+i$。

**结论。** 两条路径的结果 $1$ 与 $1+i$ 不同。这不奇怪：$\bar z$ 处处不解析，Cauchy 定理不适用。

## 例 2：原函数的适用范围

计算 $\displaystyle\int_\gamma\frac{\dd z}{z}$，其中 $\gamma$ 从 $-i$ 到 $i$，分别取：（1）单位圆的右半圆；（2）单位圆的左半圆。

### 解

**（1）右半圆。** 右半圆落在割去负实轴的平面 $\C\setminus(-\infty,0]$ 内，这是单连通区域，主值 $\ln z$ 在其中是 $\dfrac1z$ 的原函数：

$$\int_\gamma\frac{\dd z}{z}=\ln i-\ln(-i)=\frac{\pi}{2}i-\left(-\frac{\pi}{2}i\right)=\pi i.$$

**（2）左半圆。** 这条路径穿过负实轴，主值 $\ln z$ 在那里不连续，不能再用。直接参数化：$z=e^{i\theta}$，$\theta$ 从 $-\dfrac{\pi}{2}$ 减小到 $-\dfrac{3\pi}{2}$（顺时针经过 $-1$），$\dfrac{\dd z}{z}=i\,\dd\theta$：

$$\int_\gamma\frac{\dd z}{z}=i\left(-\frac{3\pi}{2}+\frac{\pi}{2}\right)=-\pi i.$$

**核对。** 右半圆去、左半圆回，拼成逆时针的整个单位圆，积分应为 $\pi i-(-\pi i)=2\pi i$，与已知结果一致。两条路径把原点夹在中间，所以结果不同。

## 例 3：闭路变形

计算 $\displaystyle\oint_{|z|=2}\frac{2z-1}{z^2-z}\,\dd z$。

### 解

**找奇点。** 分母 $z^2-z=z(z-1)$，被积函数在 $z=0$ 和 $z=1$ 处不解析，两点都在圆 $|z|=2$ 内部，不能直接用 Cauchy 定理。

**拆成部分分式。**

$$\frac{2z-1}{z(z-1)}=\frac{(z-1)+z}{z(z-1)}=\frac1z+\frac1{z-1}.$$

**逐项积分。** $0$ 和 $1$ 都在 $|z|=2$ 的内部，由闭路变形原理的推论，

$$\oint_{|z|=2}\frac{\dd z}{z}=2\pi i,\qquad\oint_{|z|=2}\frac{\dd z}{z-1}=2\pi i.$$

所以原积分等于 $4\pi i$。

# 易错点

- 不检查围道内部就用 Cauchy 定理。定理要求函数在闭曲线**内部每一点**都解析，里面有一个奇点就可能不为零。
- 以为“解析就与路径无关”。这要求两条路径之间的区域里函数处处解析；在非单连通区域（如去掉原点的平面）上，$\dfrac1z$ 的积分依赖路径。
- 用主值 $\ln z$ 当 $\dfrac1z$ 的原函数时，路径越过了负实轴。原函数公式只能在原函数解析的区域内使用。
- 估值时把分母放错方向。要让 $\left|\dfrac1{g}\right|$ 有上界，需要 $|g|$ 的**下界**，常用 $|z^2+1|\ge|z|^2-1$。
- 忽略方向。顺时针绕行的积分是逆时针的相反数。

# 题库

## [fill] 难度1
已知 $\displaystyle\oint_{|z|=1}\frac{\dd z}{z}=k\pi i$（逆时针方向），则 $k=$ ____

= 2

### 解析
令 $z=e^{i\theta}$，$\dd z=ie^{i\theta}\dd\theta$，$\dfrac{\dd z}{z}=i\,\dd\theta$，积分为 $\displaystyle\int_0^{2\pi}i\,\dd\theta=2\pi i$，所以 $k=2$。

## [choice] 难度1
$\displaystyle\oint_{|z|=1}z^2\,\dd z$ 等于

- (x) $0$
- ( ) $2\pi i$
- ( ) $\dfrac{2\pi i}{3}$
- ( ) $\dfrac23$

### 解析
$z^2$ 是整函数，由 Cauchy 定理，沿任何闭曲线的积分为零。也可以说它有原函数 $\dfrac{z^3}{3}$，闭曲线的起点与终点相同。只有 $\dfrac1z$ 这样的 $-1$ 次幂才会给出 $2\pi i$。

## [fill] 难度2
$\displaystyle\int_0^{\pi i}e^z\,\dd z=$ ____ （积分沿从 $0$ 到 $\pi i$ 的任意路径）

= -2

### 解析
$e^z$ 是整函数，有原函数 $e^z$，积分与路径无关：$e^{\pi i}-e^0=-1-1=-2$。

## [tf] 难度2
若 $f$ 在区域 $D$ 内解析，则对 $D$ 内任意闭路径 $\gamma$，都有 $\displaystyle\oint_\gamma f(z)\,\dd z=0$。

= 错

### 解析
缺少“$D$ 单连通”的条件。反例：$f(z)=\dfrac1z$ 在 $D=\C\setminus\{0\}$ 内解析，但沿单位圆的积分是 $2\pi i$。

## [tf] 难度2
设 $f$ 在区域 $D$ 内连续，且在 $D$ 内有原函数，则 $f$ 沿 $D$ 内任意闭路径的积分为零。

= 对

### 解析
有原函数 $F$ 时，$\displaystyle\int_\gamma f\,\dd z=F(\text{终点})-F(\text{起点})$。闭路径的起点与终点重合，所以积分为零。这里不需要 $D$ 单连通，条件已经换成了“有原函数”。

## [choice] 难度2
设 $\gamma$ 是上半圆周 $|z|=2$，$\operatorname{Im}z\ge0$。利用 $|z^2+1|\ge|z|^2-1$ 和估值不等式，可得 $\left|\displaystyle\int_\gamma\frac{\dd z}{z^2+1}\right|$ 不超过

- (x) $\dfrac{2\pi}{3}$
- ( ) $\dfrac{2\pi}{5}$
- ( ) $\dfrac{4\pi}{3}$
- ( ) $\dfrac{\pi}{3}$

### 解析
在 $\gamma$ 上 $|z|=2$，$|z^2+1|\ge4-1=3$，所以 $\left|\dfrac1{z^2+1}\right|\le\dfrac13$，取 $M=\dfrac13$。半圆的长度 $L=\pi\cdot2=2\pi$。于是积分的模不超过 $ML=\dfrac{2\pi}{3}$。$\dfrac{2\pi}{5}$ 用的是 $|z^2+1|\le5$，方向反了；$\dfrac{4\pi}{3}$ 用了整个圆周的长度；$\dfrac{\pi}{3}$ 把半圆长度错算成 $\pi$。

## [fill] 难度3
设 $\gamma$ 是从 $0$ 到 $2i$ 的直线段，则 $\displaystyle\int_\gamma\bar z\,\dd z=$ ____

= 2

### 解析
参数化 $z=it$（$0\le t\le2$），则 $\bar z=-it$，$\dd z=i\,\dd t$，$\bar z\,\dd z=(-it)(i)\,\dd t=t\,\dd t$。积分为 $\displaystyle\int_0^2t\,\dd t=2$。$\bar z$ 不解析，不能找原函数，只能参数化。

## [choice] 难度3
$\displaystyle\oint_{|z|=3}\frac{\dd z}{z^2-1}$ 等于

- (x) $0$
- ( ) $2\pi i$
- ( ) $\pi i$
- ( ) $-\pi i$

### 解析
部分分式：$\dfrac1{z^2-1}=\dfrac12\left(\dfrac1{z-1}-\dfrac1{z+1}\right)$。$z=1$ 和 $z=-1$ 都在圆 $|z|=3$ 内部，两项的积分都是 $2\pi i$，所以原积分为 $\dfrac12(2\pi i-2\pi i)=0$。被积函数在围道内有奇点，积分仍然可以为零。如果围道只包住 $z=1$，结果是 $\pi i$；只包住 $z=-1$，结果是 $-\pi i$。

## [multi] 难度3
下列函数中，沿单位圆 $|z|=1$（逆时针）的积分等于零的有

- (x) $e^z$
- (x) $\dfrac1{z^2}$
- ( ) $\dfrac1z$
- (x) $\dfrac1{z-2}$
- ( ) $\bar z$

### 解析
$e^z$ 是整函数，积分为零。$\dfrac1{z^2}$ 在原点不解析，但它在 $\C\setminus\{0\}$ 上有原函数 $-\dfrac1z$，积分为零。$\dfrac1{z-2}$ 的奇点 $2$ 在单位圆外，在圆上及圆内解析，积分为零。$\dfrac1z$ 的积分是 $2\pi i$。在单位圆上 $\bar z=\dfrac1z$，所以 $\bar z$ 的积分也是 $2\pi i$。

## [choice] 难度4
设曲线 $\gamma$ 为 $z=e^{i\theta}$，$\theta$ 从 $0$ 增加到 $3\pi$（从 $1$ 出发沿单位圆逆时针转一圈半，到达 $-1$）。则 $\displaystyle\int_\gamma\frac{\dd z}{z}$ 等于

- (x) $3\pi i$
- ( ) $\pi i$
- ( ) $-\pi i$
- ( ) $2\pi i$

### 解析
$\dfrac{\dd z}{z}=i\,\dd\theta$，积分为 $\displaystyle\int_0^{3\pi}i\,\dd\theta=3\pi i$。它可以拆成“一整圈 $2\pi i$”加“上半圆 $\pi i$”。只看端点、套用主值得 $\ln(-1)-\ln1=\pi i$ 是错的：$\dfrac1z$ 在去心平面上没有单值的原函数，积分值取决于绕原点的圈数。

## [open] 难度4
设 $C$ 是一条分段光滑的简单闭曲线，取逆时针方向，它围成的区域面积为 $A$。证明：$\displaystyle\oint_C\bar z\,\dd z=2iA$。

### 解析
设 $z=x+iy$，则

$$\bar z\,\dd z=(x-iy)(\dd x+i\,\dd y)=(x\,\dd x+y\,\dd y)+i(x\,\dd y-y\,\dd x).$$

**实部。** $x\,\dd x+y\,\dd y=\dd\left(\dfrac{x^2+y^2}{2}\right)$ 是全微分，沿闭曲线的积分为零。

**虚部。** 对 $\displaystyle\oint_C(-y\,\dd x+x\,\dd y)$ 用 Green 公式（$P=-y$，$Q=x$，$Q_x-P_y=2$）：

$$\oint_C(x\,\dd y-y\,\dd x)=\iint_G2\,\dd x\,\dd y=2A,$$

其中 $G$ 是 $C$ 围成的区域。

合起来，$\displaystyle\oint_C\bar z\,\dd z=0+i\cdot2A=2iA$。

这个结果从另一面说明 $\bar z$ 的积分依赖路径；对单位圆，$A=\pi$，给出 $2\pi i$，与“单位圆上 $\bar z=\dfrac1z$”一致。

## [open] 难度5
已知 $\displaystyle\int_{-\infty}^{+\infty}e^{-x^2}\,\dd x=\sqrt\pi$。对实数 $b>0$，沿以 $-R$、$R$、$R+ib$、$-R+ib$ 为顶点的矩形对 $e^{-z^2}$ 应用 Cauchy 定理，证明

$$\int_{-\infty}^{+\infty}e^{-x^2}\cos(2bx)\,\dd x=\sqrt\pi\,e^{-b^2}.$$

### 解析
$e^{-z^2}$ 是整函数，沿矩形边界（逆时针）的积分为零。把四条边的积分分别写出来。

**底边**（从 $-R$ 到 $R$，$z=x$）：$I_1=\displaystyle\int_{-R}^Re^{-x^2}\,\dd x\to\sqrt\pi$（$R\to+\infty$）。

**顶边**（从 $R+ib$ 到 $-R+ib$，$z=x+ib$，$x$ 从 $R$ 到 $-R$）：$-(x+ib)^2=-x^2-2ibx+b^2$，所以

$$I_3=-\int_{-R}^Re^{-x^2+b^2}e^{-2ibx}\,\dd x=-e^{b^2}\int_{-R}^Re^{-x^2}\bigl(\cos2bx-i\sin2bx\bigr)\,\dd x.$$

$e^{-x^2}\sin2bx$ 是奇函数，在对称区间上积分为零，于是 $I_3=-e^{b^2}\displaystyle\int_{-R}^Re^{-x^2}\cos2bx\,\dd x$。

**两条竖边**（$z=\pm R+iy$，$0\le y\le b$）：$\left|e^{-z^2}\right|=e^{-\operatorname{Re}(z^2)}=e^{-R^2+y^2}\le e^{-R^2+b^2}$，边长为 $b$，由估值不等式，每条竖边上积分的模不超过 $b\,e^{b^2}e^{-R^2}\to0$。

**取极限。** 由 $I_1+I_2+I_3+I_4=0$，令 $R\to+\infty$：

$$\sqrt\pi-e^{b^2}\int_{-\infty}^{+\infty}e^{-x^2}\cos2bx\,\dd x=0,$$

即 $\displaystyle\int_{-\infty}^{+\infty}e^{-x^2}\cos(2bx)\,\dd x=\sqrt\pi\,e^{-b^2}$。（左边的反常积分绝对收敛，因为被积函数的绝对值不超过 $e^{-x^2}$。）

这个例子展示了 Cauchy 定理的一种典型用法：把实轴上的积分路径平移到另一条直线上。
