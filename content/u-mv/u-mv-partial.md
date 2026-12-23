---
id: u-mv-partial
summary: 偏导数与全微分的定义，可微、可偏导、连续三者的关系，偏导连续蕴含可微，以及混合偏导的次序。
---

# 直觉

对一元函数，“可导”与“可微”（能用切线近似）是一回事。对多元函数，这两个概念分家了。

**偏导数**只是把其余变量冻结、沿一个坐标轴方向求导，它只了解函数在“十字形”的两条线上的行为。**可微**则要求在一点附近，曲面能被一张平面（切平面）整体地近似，误差比到该点的距离更高阶，这是对**所有方向同时**提出的要求。

看 $f(x,y)=\sqrt{|xy|}$ 在原点的情形。沿 $x$ 轴和 $y$ 轴切开，截线是平的（$f=0$），两个偏导数都是 $0$；但沿对角线 $y=x$ 切开，截线是 $\dfrac{|t|}{\sqrt2}$（$t$ 是到原点的有向距离），有一个尖角。下图画的就是这两条截线。

```plot
y = abs(x)/1.414
y = 0
x: -1, 1
y: -0.3, 0.9
```

偏导数给出的“候选切平面”是水平面 $z=0$，可它在对角线方向上完全不贴合曲面，所以 $f$ 在原点不可微。更极端的是，多元函数可以在一点两个偏导数都存在，却连连续都不满足。弄清“偏导存在”“连续”“可微”“偏导连续”这四个性质之间谁能推出谁，是本节的核心。

# 讲解

## 偏导数

设 $f$ 在 $(x_0,y_0)$ 的某邻域内有定义。若极限

$$f_x(x_0,y_0)=\frac{\partial f}{\partial x}(x_0,y_0)=\lim_{h\to0}\frac{f(x_0+h,y_0)-f(x_0,y_0)}{h}$$

存在，称它为 $f$ 在该点关于 $x$ 的**偏导数**；$f_y$ 类似。它就是一元函数 $x\mapsto f(x,y_0)$ 在 $x_0$ 处的导数，几何上是曲面 $z=f(x,y)$ 被平面 $y=y_0$ 截得的曲线的切线斜率。

计算时把其余变量当作常数，用一元求导法则；但在分段定义的点处必须回到定义。

**可偏导不能推出连续。** $f(x,y)=\dfrac{xy}{x^2+y^2}$（$f(0,0)=0$）在两条坐标轴上恒为零，所以 $f_x(0,0)=f_y(0,0)=0$；但它在原点没有极限，不连续。

## 全微分

若存在常数 $A,B$ 使得

$$f(x_0+\Delta x,y_0+\Delta y)-f(x_0,y_0)=A\Delta x+B\Delta y+o(\rho),\qquad\rho=\sqrt{\Delta x^2+\Delta y^2}\to0,$$

称 $f$ 在 $(x_0,y_0)$ **可微**，线性部分称为**全微分**，记作 $\dd f=A\,\dd x+B\,\dd y$。

> **定理（可微的必要条件）** 若 $f$ 在 $(x_0,y_0)$ 可微，则 $f$ 在该点连续，两个偏导数都存在，且 $A=f_x(x_0,y_0)$，$B=f_y(x_0,y_0)$。

令 $\Delta y=0$ 即得 $A=f_x$。所以可微时 $\dd f=f_x\,\dd x+f_y\,\dd y$。

**判断可微的标准步骤**：先求出 $f_x(x_0,y_0)$、$f_y(x_0,y_0)$（不存在则不可微），再检验

$$\lim_{\rho\to0}\frac{\Delta f-f_x(x_0,y_0)\Delta x-f_y(x_0,y_0)\Delta y}{\rho}=0$$

是否成立。这是一个**重极限**。

> **定理（可微的充分条件）** 若 $f_x$、$f_y$ 在 $(x_0,y_0)$ 的某邻域内存在，且在点 $(x_0,y_0)$ 处连续，则 $f$ 在该点可微。

**证明思路** 把增量拆成沿两个坐标方向的两段，

$$\Delta f=\bigl[f(x_0+\Delta x,y_0+\Delta y)-f(x_0,y_0+\Delta y)\bigr]+\bigl[f(x_0,y_0+\Delta y)-f(x_0,y_0)\bigr],$$

对每段用一元的 Lagrange 中值定理，得 $\Delta f=f_x(\xi,y_0+\Delta y)\Delta x+f_y(x_0,\eta)\Delta y$；再由偏导数在 $(x_0,y_0)$ 连续，把中间点处的偏导数换成 $(x_0,y_0)$ 处的值，误差为 $o(\rho)$。

## 四个性质的关系

$$\text{偏导数连续}\ \Longrightarrow\ \text{可微}\ \Longrightarrow\ \begin{cases}\text{连续}\\ \text{可偏导}\end{cases}$$

每个箭头都不可逆，“连续”与“可偏导”之间互不蕴含：

| 命题 | 反例（均在原点，并规定 $f(0,0)=0$） |
| --- | --- |
| 可偏导 $\not\Rightarrow$ 连续 | $\dfrac{xy}{x^2+y^2}$ |
| 连续 $\not\Rightarrow$ 可偏导 | $\sqrt{x^2+y^2}$ |
| 连续且可偏导 $\not\Rightarrow$ 可微 | $\sqrt{|xy|}$，或 $\dfrac{x^2y}{x^2+y^2}$ |
| 可微 $\not\Rightarrow$ 偏导数连续 | $(x^2+y^2)\sin\dfrac1{x^2+y^2}$ |

满足“偏导数连续”的函数称为**连续可微**的（$C^1$ 类）。若在某点的一个邻域内，用求导法则算出的偏导数表达式都有意义并且连续，函数在该点附近就是 $C^1$ 的。需要单独检验的有两类点：分段定义的点，以及求导公式失效的点。例如 $\sqrt{x^2+y^2}$、$\sqrt{|xy|}$ 虽然只用一个式子给出，在原点却都不可微。

## 高阶偏导数

对偏导函数再求偏导得到二阶偏导数：

$$f_{xx}=\frac{\partial^2f}{\partial x^2},\qquad f_{xy}=\frac{\partial}{\partial y}\left(\frac{\partial f}{\partial x}\right)=\frac{\partial^2f}{\partial y\,\partial x},\qquad f_{yx}=\frac{\partial}{\partial x}\left(\frac{\partial f}{\partial y}\right),\qquad f_{yy}=\frac{\partial^2f}{\partial y^2}.$$

$f_{xy}$ 与 $f_{yx}$ 称为**混合偏导数**，$f_{xy}$ 表示先对 $x$、后对 $y$ 求导。

> **定理** 若 $f_{xy}$ 与 $f_{yx}$ 都在点 $(x_0,y_0)$ 连续，则 $f_{xy}(x_0,y_0)=f_{yx}(x_0,y_0)$。

连续性条件不能去掉（见例 3）。对 $C^2$ 类函数（所有二阶偏导数连续），混合偏导与求导次序无关；对 $C^k$ 类函数，$k$ 阶以内的混合偏导都可以交换次序。

## 推广到 $n$ 元与向量值函数

$n$ 元函数 $f(x_1,\dots,x_n)$ 在点 $a$ 可微，指 $f(a+h)-f(a)=\sum\limits_{i=1}^nA_ih_i+o(|h|)$，此时 $A_i=\dfrac{\partial f}{\partial x_i}(a)$。对向量值函数 $F=(f_1,\dots,f_m):\R^n\to\R^m$，各分量的偏导数排成的 $m\times n$ 矩阵

$$F'(a)=\left(\frac{\partial f_i}{\partial x_j}(a)\right)$$

称为 **Jacobi 矩阵**，它扮演“导数”的角色：当各分量 $f_i$ 都在 $a$ 可微时，$F(a+h)=F(a)+F'(a)h+o(|h|)$。

# 例题

## 例 1：求偏导数与全微分

设 $z=x^y$（$x>0$），求 $\dfrac{\partial z}{\partial x}$、$\dfrac{\partial z}{\partial y}$ 以及在点 $(1,2)$ 处的全微分。

### 解

**对 $x$ 求偏导**，把 $y$ 当常数，$x^y$ 是幂函数：$\dfrac{\partial z}{\partial x}=yx^{y-1}$。

**对 $y$ 求偏导**，把 $x$ 当常数，$x^y$ 是指数函数：$\dfrac{\partial z}{\partial y}=x^y\ln x$。

两个偏导数在 $x>0$ 上连续，所以 $z$ 可微，$\dd z=yx^{y-1}\,\dd x+x^y\ln x\,\dd y$。

在 $(1,2)$ 处：$z_x=2\cdot1=2$，$z_y=1\cdot\ln1=0$，所以 $\dd z\big|_{(1,2)}=2\,\dd x$。

这给出近似公式 $(1+\Delta x)^{2+\Delta y}\approx1+2\Delta x$：在 $(1,2)$ 附近，指数的小变化对函数值几乎没有影响。

## 例 2：连续、可偏导，但不可微

证明 $f(x,y)=\sqrt{|xy|}$ 在原点连续，两个偏导数存在，但不可微。

### 解

**连续。** $0\le\sqrt{|xy|}\le\sqrt{\dfrac{x^2+y^2}2}\to0=f(0,0)$。

**偏导数。** 在分段点处用定义：$f(h,0)=0$，所以

$$f_x(0,0)=\lim_{h\to0}\frac{f(h,0)-f(0,0)}{h}=0,$$

同理 $f_y(0,0)=0$。

**不可微。** 若可微，全微分只能是 $0\cdot\Delta x+0\cdot\Delta y$，于是需要检验

$$\lim_{\rho\to0}\frac{f(\Delta x,\Delta y)-0-0}{\rho}=\lim_{(\Delta x,\Delta y)\to(0,0)}\frac{\sqrt{|\Delta x\Delta y|}}{\sqrt{\Delta x^2+\Delta y^2}}$$

是否为 $0$。沿 $\Delta y=\Delta x$：比值恒为 $\dfrac{|\Delta x|}{\sqrt2|\Delta x|}=\dfrac1{\sqrt2}\ne0$。所以这个极限不是 $0$，$f$ 在原点不可微。

## 例 3：混合偏导数不相等

设 $f(x,y)=xy\,\dfrac{x^2-y^2}{x^2+y^2}$（$(x,y)\ne(0,0)$），$f(0,0)=0$。求 $f_{xy}(0,0)$ 与 $f_{yx}(0,0)$。

### 解

$f_{xy}(0,0)$ 是 $f_x(0,y)$ 作为 $y$ 的函数在 $y=0$ 处的导数，所以先求 $f_x(0,y)$。

**求 $f_x(0,y)$。** $f(0,y)=0$。对 $y\ne0$，用定义：

$$f_x(0,y)=\lim_{h\to0}\frac{f(h,y)-f(0,y)}{h}=\lim_{h\to0}y\,\frac{h^2-y^2}{h^2+y^2}=-y.$$

又 $f(h,0)=0$，$f_x(0,0)=0$。所以对一切 $y$，$f_x(0,y)=-y$。

**求 $f_{xy}(0,0)$。** $f_{xy}(0,0)=\dfrac{\dd}{\dd y}\bigl(-y\bigr)\Big|_{y=0}=-1$。

**对称地**，$f_y(x,0)=\lim\limits_{k\to0}x\,\dfrac{x^2-k^2}{x^2+k^2}=x$，所以 $f_{yx}(0,0)=1$。

$f_{xy}(0,0)=-1\ne1=f_{yx}(0,0)$。这并不违反定理：可以验证 $f_{xy}$ 在原点不连续。

# 易错点

- 把一元的结论“可导必连续”搬到多元，认为偏导数存在就连续。
- 认为两个偏导数存在就可以写全微分 $f_x\,\dd x+f_y\,\dd y$。只有可微时这个式子才有意义；判断可微必须检验余项除以 $\rho$ 的重极限。
- 在分段点处用求导公式算出偏导函数再“代入”。分段点处的偏导数要用定义。
- 认为混合偏导数总是相等。需要它们连续这一条件。
- 记号 $\dfrac{\partial^2f}{\partial x\,\partial y}$ 的求导次序是先 $y$ 后 $x$（从右往左），与下标记号 $f_{yx}$ 对应，不要弄反。

# 题库

## [fill] 难度1
设 $f(x,y)=x^2y+y^3$，则 $f_x(1,2)=$ ____

= 4

### 解析
把 $y$ 看作常数对 $x$ 求导：$f_x=2xy$，代入 $(1,2)$ 得 $4$。（$y^3$ 不含 $x$，对 $x$ 的偏导为 $0$。）

## [choice] 难度2
函数 $z=\arctan\dfrac yx$（$x\ne0$）的全微分是

- (x) $\dd z=\dfrac{-y\,\dd x+x\,\dd y}{x^2+y^2}$
- ( ) $\dd z=\dfrac{y\,\dd x-x\,\dd y}{x^2+y^2}$
- ( ) $\dd z=\dfrac{x\,\dd x+y\,\dd y}{x^2+y^2}$
- ( ) $\dd z=\dfrac{\dd x+\dd y}{x^2+y^2}$

### 解析
$z_x=\dfrac{1}{1+\frac{y^2}{x^2}}\cdot\left(-\dfrac y{x^2}\right)=\dfrac{-y}{x^2+y^2}$，$z_y=\dfrac1{1+\frac{y^2}{x^2}}\cdot\dfrac1x=\dfrac{x}{x^2+y^2}$。所以 $\dd z=\dfrac{-y\,\dd x+x\,\dd y}{x^2+y^2}$。$\dfrac{y\,\dd x-x\,\dd y}{x^2+y^2}$ 是把两个偏导数的符号都写反了；$\dfrac{x\,\dd x+y\,\dd y}{x^2+y^2}$ 是 $\frac12\ln(x^2+y^2)$ 的全微分。

## [fill] 难度2
设 $f(x,y)=\ln(x+y^2)$，则 $f_{xy}(1,1)=$ ____

= -1/2

### 解析
$f_x=\dfrac1{x+y^2}$，再对 $y$ 求偏导：$f_{xy}=-\dfrac{2y}{(x+y^2)^2}$。代入 $(1,1)$：$-\dfrac2{4}=-\dfrac12$。

## [multi] 难度3
设 $f(x,y)$ 在点 $P$ 的某邻域内有定义。下列推理正确的有

- (x) $f_x,f_y$ 在 $P$ 的邻域内存在且在 $P$ 连续 $\Rightarrow f$ 在 $P$ 可微
- (x) $f$ 在 $P$ 可微 $\Rightarrow f$ 在 $P$ 连续
- (x) $f$ 在 $P$ 可微 $\Rightarrow f_x(P),f_y(P)$ 存在
- ( ) $f_x(P),f_y(P)$ 存在 $\Rightarrow f$ 在 $P$ 连续
- ( ) $f$ 在 $P$ 连续且 $f_x(P),f_y(P)$ 存在 $\Rightarrow f$ 在 $P$ 可微

### 解析
偏导数连续是可微的充分条件，函数连续、偏导数存在都是可微的必要条件。偏导数存在推不出连续，反例是 $\dfrac{xy}{x^2+y^2}$（原点处补充定义为 $0$）：两个偏导数为 $0$，却不连续。连续且偏导数存在也推不出可微，反例是 $\sqrt{|xy|}$：在原点连续、偏导数为 $0$，但沿对角线余项与 $\rho$ 之比为 $\dfrac1{\sqrt2}$，不可微。

## [choice] 难度3
设 $f(x,y)=\dfrac{x^2y}{x^2+y^2}$（$(x,y)\ne(0,0)$），$f(0,0)=0$。则 $f$ 在原点

- (x) 连续，两个偏导数存在，但不可微
- ( ) 连续，但偏导数不存在
- ( ) 可微
- ( ) 两个偏导数存在，但不连续

### 解析
**连续**：$|f|\le|y|\to0$。**偏导数**：$f(h,0)=0$，$f(0,k)=0$，所以 $f_x(0,0)=f_y(0,0)=0$。**可微性**：需要 $\dfrac{f(x,y)}{\sqrt{x^2+y^2}}=\dfrac{x^2y}{(x^2+y^2)^{3/2}}\to0$。沿 $y=x$（$x>0$）：比值为 $\dfrac{x^3}{2\sqrt2x^3}=\dfrac1{2\sqrt2}\ne0$。所以不可微。

## [tf] 难度3
若 $f_{xy}(x_0,y_0)$ 与 $f_{yx}(x_0,y_0)$ 都存在，则它们一定相等。

= 错

### 解析
仅仅存在是不够的，定理要求两个混合偏导数在该点**连续**。反例是 $f(x,y)=xy\,\dfrac{x^2-y^2}{x^2+y^2}$（$f(0,0)=0$）：$f_x(0,y)=-y$，$f_y(x,0)=x$，于是 $f_{xy}(0,0)=-1$，$f_{yx}(0,0)=1$。

## [choice] 难度4
设 $\alpha>0$，$f(x,y)=|xy|^\alpha$。$f$ 在原点可微的充要条件是

- (x) $\alpha>\dfrac12$
- ( ) $\alpha>0$
- ( ) $\alpha\ge\dfrac12$
- ( ) $\alpha>1$

### 解析
$f(0,0)=0$，且 $f$ 在两条坐标轴上恒为 $0$，所以 $f_x(0,0)=f_y(0,0)=0$。可微等价于 $\dfrac{|xy|^\alpha}{\sqrt{x^2+y^2}}\to0$。用极坐标：

$$\frac{|xy|^\alpha}{\sqrt{x^2+y^2}}=r^{2\alpha-1}\,|\cos\theta\sin\theta|^\alpha.$$

当 $\alpha>\frac12$ 时它不超过 $r^{2\alpha-1}\to0$（估计与 $\theta$ 无关），可微。当 $\alpha=\frac12$ 时它等于 $|\cos\theta\sin\theta|^{1/2}$，沿 $\theta=\frac\pi4$ 恒为 $\frac1{\sqrt2}$，不趋于 $0$；当 $\alpha<\frac12$ 时沿 $\theta=\frac\pi4$ 趋于无穷。所以充要条件是 $\alpha>\frac12$，临界值 $\frac12$ 不包含在内（那正是 $\sqrt{|xy|}$）。

## [open] 难度4
设 $f(x,y)=(x^2+y^2)\sin\dfrac1{x^2+y^2}$（$(x,y)\ne(0,0)$），$f(0,0)=0$。证明 $f$ 在原点可微，但 $f_x$ 在原点不连续。

### 解析
**原点处的偏导数。** $f(h,0)=h^2\sin\dfrac1{h^2}$，所以

$$f_x(0,0)=\lim_{h\to0}\frac{h^2\sin\frac1{h^2}}{h}=\lim_{h\to0}h\sin\frac1{h^2}=0,$$

同理 $f_y(0,0)=0$。

**可微。** 记 $\rho=\sqrt{x^2+y^2}$。需要验证 $\dfrac{f(x,y)-0-0\cdot x-0\cdot y}{\rho}\to0$：

$$\left|\frac{f(x,y)}{\rho}\right|=\rho\left|\sin\frac1{\rho^2}\right|\le\rho\to0.$$

所以 $f$ 在原点可微，$\dd f=0$。

**偏导函数。** 在 $(x,y)\ne(0,0)$ 处用求导法则：

$$f_x(x,y)=2x\sin\frac1{x^2+y^2}-\frac{2x}{x^2+y^2}\cos\frac1{x^2+y^2}.$$

**不连续。** 沿 $x$ 轴取点列 $x_k=\dfrac1{\sqrt{2k\pi}}$，$y=0$，则 $\dfrac1{x_k^2}=2k\pi$，

$$f_x(x_k,0)=2x_k\cdot0-\frac2{x_k}\cdot1=-2\sqrt{2k\pi}\to-\infty.$$

$f_x$ 在原点的任何邻域内都无界，不可能在原点连续（$f_x(0,0)=0$）。

这说明“偏导数连续”只是可微的充分条件。

## [open] 难度5
设 $f(x,y)$ 在点 $(x_0,y_0)$ 的某个邻域 $U$ 内处处存在偏导数 $f_x$、$f_y$，且它们在 $U$ 内有界。

（1）证明 $f$ 在 $(x_0,y_0)$ 连续。

（2）举例说明在这些条件下 $f$ 不一定在 $(x_0,y_0)$ 可微。

### 解析
**（1）** 设在 $U$ 内 $|f_x|\le M$，$|f_y|\le M$。取 $(h,k)$ 充分小，使以 $(x_0,y_0)$、$(x_0+h,y_0+k)$ 为对角顶点的矩形含于 $U$。把增量拆成两段：

$$f(x_0+h,y_0+k)-f(x_0,y_0)=\bigl[f(x_0+h,y_0+k)-f(x_0,y_0+k)\bigr]+\bigl[f(x_0,y_0+k)-f(x_0,y_0)\bigr].$$

第一个方括号里只有 $x$ 在变。一元函数 $x\mapsto f(x,y_0+k)$ 在 $x_0$ 与 $x_0+h$ 之间可导（导数就是 $f_x$），由 Lagrange 中值定理，它等于 $f_x(\xi,y_0+k)\,h$，$\xi$ 介于 $x_0$ 与 $x_0+h$ 之间。同理第二个方括号等于 $f_y(x_0,\eta)\,k$。于是

$$|f(x_0+h,y_0+k)-f(x_0,y_0)|\le M|h|+M|k|\to0\quad\bigl((h,k)\to(0,0)\bigr).$$

所以 $f$ 在 $(x_0,y_0)$ 连续。（实际上得到了更强的局部 Lipschitz 估计。）

**（2）** 取 $f(x,y)=\dfrac{x^2y}{x^2+y^2}$（$f(0,0)=0$）。在原点 $f_x=f_y=0$；在其余点

$$f_x=\frac{2xy^3}{(x^2+y^2)^2},\qquad f_y=\frac{x^2(x^2-y^2)}{(x^2+y^2)^2}.$$

用极坐标，$f_x=2\cos\theta\sin^3\theta$，$f_y=\cos^2\theta(\cos^2\theta-\sin^2\theta)$，绝对值分别不超过 $2$ 和 $1$，所以两个偏导数在全平面有界。但沿 $y=x$（$x>0$），$\dfrac{f(x,y)}{\sqrt{x^2+y^2}}=\dfrac1{2\sqrt2}\not\to0$，$f$ 在原点不可微。

对比一元情形：一元函数可导自动连续；多元函数“可偏导”不够，但“偏导数有界”就足以保证连续，“偏导数连续”则保证可微。
