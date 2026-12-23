---
id: u-cx-elementary
summary: 把指数、三角、对数、幂函数搬到复平面：指数函数有周期，对数和幂函数因而多值，要靠支割线取单值分支。
---

# 直觉

实数上的 $e^x$、$\sin x$、$\ln x$ 怎样搬到复平面上？原则只有一条：新函数要解析，并且在实轴上和原来的函数一致。

先看指数函数。我们希望 $e^{z+w}=e^ze^w$ 继续成立，于是 $e^{x+iy}=e^x\cdot e^{iy}$，只需决定 $e^{iy}$ 是什么。它应当是一个模为 $1$、随 $y$ 匀速旋转的数，也就是 $\cos y+i\sin y$。这样定义出来的 $e^z$ 确实处处解析，但它带来一个实数世界里没有的现象：$y$ 增加 $2\pi$，$e^{iy}$ 转回原处。**复指数函数是周期函数，周期为 $2\pi i$。**

周期函数没有单值的反函数。方程 $e^w=z$ 只要有一个解，加上 $2\pi i$ 的整数倍就还是解，所以“$z$ 的对数”有无穷多个值。可以这样想象：让 $z$ 绕原点走一圈，它的辐角连续地增加了 $2\pi$，$z$ 回到了出发点，对数的值却多了 $2\pi i$。就像沿着螺旋楼梯走了一圈，在平面图上回到原处，人却到了上一层楼。

要得到老老实实的单值解析函数，就得禁止绕圈：从原点到无穷远剪一刀，把平面剪开。剪在哪里、剪开后取哪一层，就是“支割线”和“单值分支”的内容。根式 $\sqrt z$、一般的幂 $z^\alpha$ 的多值性都来自同一个源头。

# 讲解

## 指数函数

对 $z=x+iy$，定义

$$e^z=e^x(\cos y+i\sin y).$$

它的实部 $u=e^x\cos y$、虚部 $v=e^x\sin y$ 有连续偏导数，且 $u_x=e^x\cos y=v_y$，$u_y=-e^x\sin y=-v_x$，所以 $e^z$ 是整函数，并且 $(e^z)'=u_x+iv_x=e^z$。基本性质：

- **加法定理**：$e^{z+w}=e^ze^w$（由和角公式直接验证）；
- **模与辐角**：$|e^z|=e^{\operatorname{Re}z}$，$\operatorname{Im}z$ 是 $e^z$ 的一个辐角；特别地 $e^z\ne0$；
- **周期性**：$e^{z+2\pi i}=e^z$；并且 $e^z=1$ 当且仅当 $z=2k\pi i$（$k\in\Z$）；
- 取 $z=i\theta$ 就是 Euler 公式 $e^{i\theta}=\cos\theta+i\sin\theta$，它现在是定义的直接推论。

$e^z$ 把每一条宽为 $2\pi$ 的水平带形（如 $-\pi<\operatorname{Im}z\le\pi$）一一地映成 $\C\setminus\{0\}$。当 $z\to\infty$ 时 $e^z$ 没有极限：沿正实轴趋于 $\infty$，沿负实轴趋于 $0$，沿虚轴只是在单位圆上打转。

## 三角函数与双曲函数

由 Euler 公式，实数 $x$ 满足 $\cos x=\dfrac{e^{ix}+e^{-ix}}{2}$，$\sin x=\dfrac{e^{ix}-e^{-ix}}{2i}$。把它们直接当作复变量的定义：

$$\cos z=\frac{e^{iz}+e^{-iz}}{2},\qquad\sin z=\frac{e^{iz}-e^{-iz}}{2i},$$

$$\cosh z=\frac{e^{z}+e^{-z}}{2},\qquad\sinh z=\frac{e^{z}-e^{-z}}{2}.$$

它们都是整函数。**保持不变的**：$(\sin z)'=\cos z$，$(\cos z)'=-\sin z$；$\sin^2z+\cos^2z=1$；和角公式；周期 $2\pi$；$\sin z$ 的零点仍只有 $z=k\pi$，$\cos z$ 的零点仍只有 $z=\dfrac{\pi}{2}+k\pi$。

**不再成立的**：$|\sin z|\le1$ 和 $|\cos z|\le1$。三角函数与双曲函数原来是一回事，

$$\cos(iz)=\cosh z,\qquad\sin(iz)=i\sinh z,$$

所以沿虚轴 $\cos(iy)=\cosh y$ 随 $|y|$ 指数增长。下图画的是沿虚轴 $z=ix$ 的 $|\cos z|=\cosh x$ 与 $|\sin z|=|\sinh x|$。

```plot
y = cosh(x)
y = abs(sinh(x))
x: -3, 3
y: 0, 8
```

一般地，把 $\sin(x+iy)=\sin x\cosh y+i\cos x\sinh y$ 取模平方并化简，得

$$|\sin z|^2=\sin^2x+\sinh^2y,\qquad|\cos z|^2=\cos^2x+\sinh^2y.$$

## 对数函数

设 $z\ne0$。满足 $e^w=z$ 的 $w$ 称为 $z$ 的对数。令 $w=u+iv$，则 $e^u=|z|$，$v$ 是 $z$ 的辐角，所以全部对数为

$$\operatorname{Ln}z=\ln|z|+i\operatorname{Arg}z=\ln|z|+i(\arg z+2k\pi),\qquad k\in\Z.$$

本专题用 $\operatorname{Ln}$ 表示这个**多值**函数，用 $\ln z$ 表示它的**主值**：

$$\ln z=\ln|z|+i\arg z,\qquad-\pi<\arg z\le\pi.$$

对正实数，主值就是原来的实对数。例如 $\ln(-1)=\pi i$，$\ln i=\dfrac{\pi}{2}i$，$\operatorname{Ln}(-1)=(2k+1)\pi i$。负数有对数了，只是不止一个。

主值 $\ln z$ 在负实轴上不连续：从上方靠近 $-1$ 时虚部趋于 $\pi$，从下方靠近时趋于 $-\pi$。把负实轴和原点去掉，在区域 $\C\setminus(-\infty,0]$ 上 $\ln z$ 是解析的，且

$$(\ln z)'=\frac1z.$$

运算律要小心。$\operatorname{Ln}(z_1z_2)=\operatorname{Ln}z_1+\operatorname{Ln}z_2$ 作为集合等式成立；但主值可能差 $2\pi i$，如 $\ln\bigl((-1)(-1)\bigr)=0$，而 $\ln(-1)+\ln(-1)=2\pi i$。

## 幂函数

对 $z\ne0$ 和复数 $\alpha$，定义

$$z^\alpha=e^{\alpha\operatorname{Ln}z},$$

取 $\ln z$ 时得到**主值** $e^{\alpha\ln z}$。把 $\operatorname{Ln}z=\ln z+2k\pi i$ 代入，$z^\alpha=e^{\alpha\ln z}\cdot e^{2k\pi i\alpha}$，取值个数完全由因子 $e^{2k\pi i\alpha}$ 决定：

| $\alpha$ | $z^\alpha$ 的取值个数 | 例子 |
| --- | --- | --- |
| 整数 | $1$ 个，与通常的乘方一致 | $z^3$，$z^{-1}$ |
| 既约分数 $\dfrac pq$（$q\ge2$） | $q$ 个 | $z^{1/2}$ 有 $2$ 个值，即 $\pm\sqrt z$ |
| 无理数或非实数 | 无穷多个 | $i^i$ |

著名的例子：$i^i=e^{i\operatorname{Ln}i}=e^{i\cdot i\left(\frac{\pi}{2}+2k\pi\right)}=e^{-\frac{\pi}{2}-2k\pi}$，全是正实数，主值为 $e^{-\pi/2}\approx0.208$。

## 支点与单值分支

多值的根源在 $\operatorname{Arg}z$。以 $w=\sqrt z=\sqrt{r}\,e^{i\theta/2}$ 为例，让 $z$ 从某点出发，沿绕原点的圆周连续地转一圈回到原处：$\theta$ 增加 $2\pi$，$w$ 的辐角增加 $\pi$，$w$ 变成了 $-w$。对 $\operatorname{Ln}z$，转一圈后值增加 $2\pi i$。

如果让 $z$ 沿着环绕点 $a$ 的充分小的圆周连续变动一圈，多值函数的值不能回到原值，就称 $a$ 是它的**支点**。对 $\infty$，则看充分大的圆周。

- $\sqrt z$ 和 $\operatorname{Ln}z$ 的支点都是 $0$ 和 $\infty$。$\sqrt z$ 转两圈回到原值；$\operatorname{Ln}z$ 永远回不来。
- $\sqrt{z^2-1}=\sqrt{(z-1)(z+1)}$ 的支点是 $\pm1$。绕一个很大的圆周时，$z-1$ 和 $z+1$ 的辐角各增加 $2\pi$，乘积的辐角增加 $4\pi$，开方后增加 $2\pi$，函数值不变，所以 $\infty$ 不是支点。

用一条连接支点的曲线把平面割开，使得 $z$ 无法再单独绕某个支点转圈，这条曲线叫**支割线**。在割开后的区域上，多值函数分解成若干个单值解析函数，每一个叫做一个**单值分支**。例如沿负实轴（连接 $0$ 与 $\infty$）割开：

- $\operatorname{Ln}z$ 有无穷多个分支 $\ln z+2k\pi i$，$k=0$ 的那个就是主值；
- $\sqrt z$ 有两个分支 $\pm\sqrt{r}\,e^{i\theta/2}$（$-\pi<\theta<\pi$）。

每个分支都是解析的，求导公式与实函数相同：$(\operatorname{Ln}z)'=\dfrac1z$，$(z^\alpha)'=\alpha z^{\alpha-1}$（两边取同一分支）。支割线的位置可以自由选择，选法不同，得到的分支也不同（见例 3）。对 $\sqrt{z^2-1}$，割掉线段 $[-1,1]$ 就够了。

# 例题

## 例 1：解方程 $\sin z=2$

求方程 $\sin z=2$ 的全部解。

### 解

实数范围内无解，但复数范围内 $\sin z$ 无界，可能有解。

**化成 $e^{iz}$ 的方程。** $\dfrac{e^{iz}-e^{-iz}}{2i}=2$。令 $t=e^{iz}$，两边乘以 $2it$：

$$t^2-4it-1=0.$$

**解二次方程。** $t=\dfrac{4i\pm\sqrt{-16+4}}{2}=\dfrac{4i\pm2\sqrt3\,i}{2}=(2\pm\sqrt3)\,i$。

**取对数。** $2\pm\sqrt3>0$，所以 $(2\pm\sqrt3)i$ 的模是 $2\pm\sqrt3$，辐角是 $\dfrac{\pi}{2}$：

$$iz=\operatorname{Ln}t=\ln(2\pm\sqrt3)+i\left(\frac{\pi}{2}+2k\pi\right).$$

两边除以 $i$：$z=\dfrac{\pi}{2}+2k\pi-i\ln(2\pm\sqrt3)$。因为 $(2+\sqrt3)(2-\sqrt3)=1$，所以 $\ln(2-\sqrt3)=-\ln(2+\sqrt3)$，全部解为

$$z=\frac{\pi}{2}+2k\pi\pm i\ln(2+\sqrt3),\qquad k\in\Z.$$

**检验。** $\sin\left(\dfrac{\pi}{2}+iy\right)=\cosh y$，而 $\cosh\bigl(\ln(2+\sqrt3)\bigr)=\dfrac{(2+\sqrt3)+(2-\sqrt3)}{2}=2$。

## 例 2：计算 $(1+i)^i$

求 $(1+i)^i$ 的全部值和主值。

### 解

**先求对数。** $|1+i|=\sqrt2$，$\arg(1+i)=\dfrac{\pi}{4}$，所以

$$\operatorname{Ln}(1+i)=\frac12\ln2+i\left(\frac{\pi}{4}+2k\pi\right).$$

**乘以指数 $i$。**

$$i\operatorname{Ln}(1+i)=-\left(\frac{\pi}{4}+2k\pi\right)+\frac{i}{2}\ln2.$$

**取指数。**

$$(1+i)^i=e^{-\frac{\pi}{4}-2k\pi}\left[\cos\left(\frac{\ln2}{2}\right)+i\sin\left(\frac{\ln2}{2}\right)\right],\qquad k\in\Z.$$

这无穷多个值辐角相同，都落在同一条射线上，模成等比数列。主值取 $k=0$：$e^{-\pi/4}\left[\cos\dfrac{\ln2}{2}+i\sin\dfrac{\ln2}{2}\right]$。

## 例 3：分支依赖于割线

（1）沿负实轴割开复平面，取 $\sqrt z$ 满足 $f(1)=1$ 的分支 $f$，求 $f(i)$ 和 $f(-i)$。

（2）改为沿正实轴割开，取 $\sqrt z$ 满足 $g(-1)=i$ 的分支 $g$，求 $g(i)$ 和 $g(-i)$。

### 解

**（1）** 割开负实轴后，辐角可以连续地取在 $-\pi<\theta<\pi$ 内，两个分支是 $\pm\sqrt r\,e^{i\theta/2}$。$z=1$ 时 $\theta=0$，要 $f(1)=1$ 应取正号：$f(z)=\sqrt r\,e^{i\theta/2}$。于是

$$f(i)=e^{i\pi/4}=\frac{\sqrt2}{2}(1+i),\qquad f(-i)=e^{-i\pi/4}=\frac{\sqrt2}{2}(1-i).$$

**（2）** 割开正实轴后，辐角连续地取在 $0<\theta<2\pi$ 内。$z=-1$ 时 $\theta=\pi$，$\sqrt r\,e^{i\theta/2}=e^{i\pi/2}=i$，所以 $g(z)=\sqrt r\,e^{i\theta/2}$（$0<\theta<2\pi$）。$i$ 的辐角是 $\dfrac{\pi}{2}$，$-i$ 的辐角在这个范围里是 $\dfrac{3\pi}{2}$：

$$g(i)=e^{i\pi/4}=\frac{\sqrt2}{2}(1+i),\qquad g(-i)=e^{i3\pi/4}=\frac{\sqrt2}{2}(-1+i).$$

**比较。** 两个分支在上半平面完全相同，在下半平面却相差一个负号：$g(-i)=-f(-i)$。原因是从 $i$ 走到 $-i$，$f$ 只允许从右边绕过原点，$g$ 只允许从左边绕。所以说“$\sqrt z$ 的某个分支”时，必须同时交代割线和一个点上的取值。

# 易错点

- 认为 $|\sin z|\le1$、$|\cos z|\le1$ 对复数仍成立。它们在复平面上无界，所以 $\sin z=2$ 有解。
- 把 $\operatorname{Ln}z$ 当成单值函数，只写主值。解 $e^w=z$ 时必须写出全部的 $2k\pi i$。
- 对主值乱用运算律：$\ln(z_1z_2)=\ln z_1+\ln z_2$、$\ln z^2=2\ln z$、$(z_1z_2)^\alpha=z_1^\alpha z_2^\alpha$ 对主值都可能不成立。
- 认为 $e^z\to\infty$（$z\to\infty$）。$e^z$ 在 $\infty$ 处没有极限，沿不同方向行为完全不同。
- 谈单值分支时不交代支割线。同一个多值函数，割线不同，分支在某些点上的取值可以不同。

# 题库

## [fill] 难度1
$e^{\pi i}=$ ____

= -1

### 解析
由定义，$e^{\pi i}=e^0(\cos\pi+i\sin\pi)=-1$。这就是 Euler 恒等式 $e^{\pi i}+1=0$。

## [choice] 难度1
$\left|e^{3+4i}\right|$ 等于

- (x) $e^3$
- ( ) $e^5$
- ( ) $e^4$
- ( ) $5$

### 解析
$|e^z|=e^{\operatorname{Re}z}$，所以 $\left|e^{3+4i}\right|=e^3$；虚部 $4$ 只影响辐角。$e^5$ 是把 $|e^z|$ 错当成了 $e^{|z|}$，$5$ 是 $|3+4i|$。

## [choice] 难度2
下列各数中，是复指数函数 $e^z$ 的周期的是

- ( ) $2\pi$
- (x) $2\pi i$
- ( ) $\pi i$
- ( ) $1$

### 解析
$e^{z+2\pi i}=e^z\cdot e^{2\pi i}=e^z\cdot1$。而 $e^{\pi i}=-1$，所以 $e^{z+\pi i}=-e^z$，$\pi i$ 不是周期；$e^{2\pi}$ 和 $e^1$ 是不等于 $1$ 的正实数，$2\pi$ 和 $1$ 也不是。$2\pi$ 是 $\sin z$、$\cos z$ 的周期。

## [tf] 难度2
对一切复数 $z$，都有 $|\sin z|\le1$。

= 错

### 解析
取 $z=i$：$\sin i=i\sinh1$，$|\sin i|=\sinh1=\dfrac{e-e^{-1}}{2}\approx1.175>1$。一般地 $|\sin z|^2=\sin^2x+\sinh^2y$，当 $|y|\to\infty$ 时趋于无穷。

## [choice] 难度2
$\operatorname{Ln}(-1)$ 的全部值是（$k$ 取遍所有整数）

- ( ) $2k\pi i$
- (x) $(2k+1)\pi i$
- ( ) 只有 $\pi i$ 一个值
- ( ) 不存在，因为负数没有对数

### 解析
$|-1|=1$，$\operatorname{Arg}(-1)=\pi+2k\pi$，所以 $\operatorname{Ln}(-1)=\ln1+i(\pi+2k\pi)=(2k+1)\pi i$。$\pi i$ 只是主值 $\ln(-1)$。$2k\pi i$ 是 $\operatorname{Ln}1$。在复数范围内，除 $0$ 以外的每个数都有对数。

## [choice] 难度2
幂 $(-1)^{3/4}$ 一共有多少个不同的值？

- ( ) $1$
- ( ) $3$
- (x) $4$
- ( ) 无穷多个

### 解析
指数是既约分数 $\dfrac34$，分母为 $4$，所以有 $4$ 个值。具体地，$(-1)^{3/4}=e^{\frac34(2k+1)\pi i}$，$k=0,1,2,3$ 给出 $e^{3\pi i/4}$、$e^{9\pi i/4}=e^{\pi i/4}$、$e^{15\pi i/4}=e^{-\pi i/4}$、$e^{21\pi i/4}=e^{5\pi i/4}$，$k=4$ 时开始重复。无穷多个值只在指数为无理数或非实数时出现。

## [choice] 难度3
$i^i$ 的主值是

- (x) $e^{-\pi/2}$
- ( ) $e^{\pi/2}$
- ( ) $-1$
- ( ) $\dfrac{\pi}{2}i$

### 解析
主值为 $e^{i\ln i}$。$\ln i=\ln1+i\cdot\dfrac{\pi}{2}=\dfrac{\pi}{2}i$，所以 $i^i=e^{i\cdot\frac{\pi}{2}i}=e^{-\pi/2}$，是一个正实数。$\dfrac{\pi}{2}i$ 是 $\ln i$ 本身；$e^{\pi/2}$ 是把指数的符号弄反了（$i\cdot i=-1$）。

## [multi] 难度3
下列等式中，对一切复数 $z$ 都成立的有

- (x) $\sin^2z+\cos^2z=1$
- (x) $e^{z+2\pi i}=e^z$
- ( ) $|e^z|=e^{|z|}$
- ( ) $|\cos z|\le1$
- (x) $\overline{e^z}=e^{\bar z}$

### 解析
由定义，$\sin^2z+\cos^2z=\dfrac{-(e^{iz}-e^{-iz})^2+(e^{iz}+e^{-iz})^2}{4}=\dfrac{4}{4}=1$。$e^{2\pi i}=1$ 给出周期性。$\overline{e^z}=e^x(\cos y-i\sin y)=e^{x-iy}=e^{\bar z}$。而 $|e^z|=e^{\operatorname{Re}z}$，例如 $z=i$ 时 $|e^i|=1\ne e^1$；$\cos(i)=\cosh1\approx1.54>1$。

## [fill] 难度3
方程 $e^z=1$ 在圆盘 $|z|<10$ 内共有 ____ 个解。

= 3

### 解析
$e^z=1$ 的全部解是 $z=2k\pi i$。要求 $|2k\pi|<10$，即 $|k|<\dfrac{10}{2\pi}\approx1.59$，所以 $k=-1,0,1$，共 $3$ 个解：$0$ 和 $\pm2\pi i$。

## [choice] 难度4
多值函数 $w=\sqrt[3]{z(z-1)}$ 在扩充复平面上的全部支点是

- ( ) 只有 $0$ 和 $1$
- (x) $0$、$1$ 和 $\infty$
- ( ) 只有 $0$ 和 $\infty$
- ( ) 只有 $\infty$

### 解析
让 $z$ 绕 $0$ 的小圆周转一圈：$z$ 的辐角增加 $2\pi$，$z-1$ 的辐角不变，$w$ 的辐角增加 $\dfrac{2\pi}{3}$，$w$ 乘上了 $e^{2\pi i/3}\ne1$，所以 $0$ 是支点；$1$ 同理。让 $z$ 绕包含 $0$ 和 $1$ 的大圆周转一圈：两个因子的辐角各增加 $2\pi$，$w$ 的辐角增加 $\dfrac{4\pi}{3}$，$w$ 乘上了 $e^{4\pi i/3}\ne1$，所以 $\infty$ 也是支点。对比 $\sqrt{z(z-1)}$：绕大圆周时辐角增加 $\dfrac{4\pi}{2}=2\pi$，函数值不变，那里的 $\infty$ 不是支点。

## [tf] 难度4
对任意 $z\ne0$，作为集合有 $\operatorname{Ln}(z^2)=2\operatorname{Ln}z$。

= 错

### 解析
设 $\theta=\arg z$。$\operatorname{Ln}(z^2)=2\ln|z|+i(2\theta+2k\pi)$，而 $2\operatorname{Ln}z=2\ln|z|+i(2\theta+4k\pi)$。后者只是前者的一半：例如 $z=1$ 时，$2\pi i\in\operatorname{Ln}1$，但 $2\operatorname{Ln}1=\{4k\pi i\}$ 不含 $2\pi i$。成立的集合等式是 $\operatorname{Ln}(z_1z_2)=\operatorname{Ln}z_1+\operatorname{Ln}z_2$，其中两个加数可以**各自独立**地取值；$2\operatorname{Ln}z$ 则强迫两次取同一个值。

## [open] 难度4
求方程 $\cos z=0$ 的全部复数解，由此说明 $\cos z$ 没有非实数的零点。

### 解析
由定义，$\cos z=0$ 即 $e^{iz}+e^{-iz}=0$。两边乘以 $e^{iz}$（它不为零）：

$$e^{2iz}=-1.$$

所以 $2iz\in\operatorname{Ln}(-1)$，即 $2iz=(2k+1)\pi i$，

$$z=\frac{\pi}{2}+k\pi,\qquad k\in\Z.$$

以上每一步都可逆，所以这就是全部解。它们都是实数，正是实函数 $\cos x$ 的零点。把 $\cos z$ 推广到复平面并没有带来新的零点。

也可以用模的公式验证：$|\cos z|^2=\cos^2x+\sinh^2y=0$ 当且仅当 $\cos x=0$ 且 $\sinh y=0$，即 $y=0$，$x=\dfrac{\pi}{2}+k\pi$。

## [open] 难度5
证明：不存在定义在 $\C\setminus\{0\}$ 上的**连续**函数 $g$，使得 $e^{g(z)}=z$ 对一切 $z\ne0$ 成立。（也就是说，对数函数在整个去心平面上取不出连续的单值分支。）

### 解析
用反证法。假设这样的 $g$ 存在，考虑它在单位圆上的值：令

$$h(\theta)=g\left(e^{i\theta}\right)-i\theta,\qquad\theta\in[0,2\pi].$$

$h$ 是 $[0,2\pi]$ 上的连续函数。

**$h$ 只能取离散的值。** $e^{h(\theta)}=e^{g(e^{i\theta})}\cdot e^{-i\theta}=e^{i\theta}\cdot e^{-i\theta}=1$，所以对每个 $\theta$，$h(\theta)\in\{2k\pi i:k\in\Z\}$。

**所以 $h$ 是常数。** $\dfrac{h(\theta)}{2\pi i}$ 是区间 $[0,2\pi]$ 上只取整数值的连续实函数，由介值定理它必为常数。于是 $h(0)=h(2\pi)$。

**导出矛盾。** $h(0)=g(1)$，而 $h(2\pi)=g\left(e^{2\pi i}\right)-2\pi i=g(1)-2\pi i$。两者相等给出 $0=-2\pi i$，矛盾。

所以这样的 $g$ 不存在。证明的要点正是“绕原点一圈，辐角必须增加 $2\pi$”；一旦用支割线挡住绕圈的路，矛盾就消失了。
