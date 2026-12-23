---
id: u-opt-uncon
summary: 用迭代法求多元函数的最小点：梯度下降只用一阶信息，Newton 法用上曲率，两者的收敛速度相差一个档次。
---

# 直觉

要让多元函数 $f(x)$ 取最小，教科书式的做法是解方程组 $\nabla f(x)=0$。可是实际问题里 $f$ 可能有成千上万个变量，这个方程组是非线性的，根本写不出解的公式。和一元方程求根时一样，出路是迭代：从某个点出发，每次挑一个方向、走一小段，让函数值不断下降。

于是每一步都要回答两个问题：**往哪走**，**走多远**。

最自然的方向是当前位置最陡的下坡方向，也就是负梯度方向，这就是梯度下降法。它每步只需要算一次梯度，便宜、可靠。但如果函数的等高线是又扁又长的椭圆（像一条狭长的山谷），最陡的方向几乎垂直于谷底的走向，迭代点会在两侧谷壁之间来回折返，沿着谷底前进得很慢。

Newton 法多看了一层信息：曲率。它在当前点用一个二次函数去贴合 $f$，然后直接跳到这个二次函数的最低点。山谷再扁，二次函数也“知道”谷底在哪，所以 Newton 法在最小点附近快得惊人，每步有效数字翻倍；代价是每步要算 Hesse 矩阵并解一个线性方程组，而且离最小点远的时候可能乱跳。无约束优化的算法，基本上都是在“每步的代价”和“需要的步数”之间做取舍。

# 讲解

## 最优性条件

考虑 $\min_{x\in\R^n}f(x)$，设 $f$ 二阶连续可微。

- **一阶必要条件**：若 $x^*$ 是局部极小点，则 $\nabla f(x^*)=0$。满足这个方程的点叫驻点。
- **二阶充分条件**：若 $\nabla f(x^*)=0$ 且 $\nabla^2f(x^*)$ 正定，则 $x^*$ 是严格局部极小点。
- 若 $f$ 是凸函数，则 $\nabla f(x^*)=0$ 当且仅当 $x^*$ 是全局最小点。

驻点不一定是极小点（可能是鞍点或极大点），所以算法收敛到驻点之后，是否为极小还要另行判断；只有对凸函数才可以放心。

## 下降方向与步长

迭代格式统一写成

$$x_{k+1}=x_k+\alpha_kd_k,$$

$d_k$ 是搜索方向，$\alpha_k>0$ 是步长。若 $\nabla f(x)^{\mathsf T}d<0$，称 $d$ 是 $f$ 在 $x$ 处的**下降方向**：由 $f(x+\alpha d)=f(x)+\alpha\nabla f(x)^{\mathsf T}d+o(\alpha)$，只要 $\alpha>0$ 足够小就有 $f(x+\alpha d)<f(x)$。

方向定了以后，步长有几种常见取法：

- **固定步长**：始终用同一个 $\alpha$；
- **精确线搜索**：取 $\alpha_k$ 使一元函数 $\varphi(\alpha)=f(x_k+\alpha d_k)$ 在 $\alpha\ge0$ 上最小；
- **回溯线搜索（Armijo 准则）**：从一个初始步长开始，不断乘以缩小因子 $\beta\in(0,1)$，直到满足“充分下降”条件 $f(x_k+\alpha d_k)\le f(x_k)+c\,\alpha\nabla f(x_k)^{\mathsf T}d_k$，其中 $c\in(0,1)$ 是事先取定的常数。

## 梯度下降法

取 $d_k=-\nabla f(x_k)$：

$$x_{k+1}=x_k-\alpha_k\nabla f(x_k).$$

它也叫最速下降法。原因是在所有单位向量 $d$ 中，方向导数 $\nabla f(x)^{\mathsf T}d\ge-\|\nabla f(x)\|$（Cauchy–Schwarz 不等式），等号恰在 $d=-\nabla f(x)/\|\nabla f(x)\|$ 时成立。

**二次函数上的精确分析。** 设 $f(x)=\frac12x^{\mathsf T}Qx-b^{\mathsf T}x$，$Q$ 对称正定，特征值满足 $0<\lambda_{\min}\le\dots\le\lambda_{\max}$。最小点是 $x^*=Q^{-1}b$，梯度可以写成 $\nabla f(x)=Q(x-x^*)$。

用固定步长 $\alpha$ 时，误差满足

$$x_{k+1}-x^*=(I-\alpha Q)(x_k-x^*).$$

在 $Q$ 的特征向量方向上，误差的第 $i$ 个分量每步乘以 $1-\alpha\lambda_i$。因此：

- 对任意初始点都收敛，当且仅当所有 $|1-\alpha\lambda_i|<1$，即 $0<\alpha<\dfrac{2}{\lambda_{\max}}$；
- 每步的压缩比是 $\max\{|1-\alpha\lambda_{\min}|,\ |1-\alpha\lambda_{\max}|\}$，当 $\alpha=\dfrac{2}{\lambda_{\min}+\lambda_{\max}}$ 时最小，等于 $\dfrac{\kappa-1}{\kappa+1}$。

这里 $\kappa=\dfrac{\lambda_{\max}}{\lambda_{\min}}$ 是 $Q$ 的**条件数**，它衡量等高线椭球有多扁。

用精确线搜索时，记 $g_k=\nabla f(x_k)$，步长有显式公式 $\alpha_k=\dfrac{g_k^{\mathsf T}g_k}{g_k^{\mathsf T}Qg_k}$，并且有经典的估计

$$f(x_{k+1})-f^*\le\Big(\frac{\kappa-1}{\kappa+1}\Big)^2\big(f(x_k)-f^*\big).$$

两种步长下结论是一致的：梯度下降是**线性收敛**，误差每步乘以一个小于 $1$ 的常数，而这个常数由条件数决定。$\kappa$ 接近 $1$（等高线接近圆）时收敛很快；$\kappa=100$ 时 $\left(\frac{99}{101}\right)^2\approx0.96$，要把 $f-f^*$ 缩小到百万分之一，大约需要 $350$ 步。

**一般函数。** 设 $\nabla f$ 满足 Lipschitz 条件 $\|\nabla f(x)-\nabla f(y)\|\le L\|x-y\|$（对二阶连续可微的 $f$，只要 $\nabla^2f$ 的特征值的绝对值都不超过 $L$ 即可）。取固定步长 $\alpha=\dfrac1L$，有**下降引理**：

$$f(x_{k+1})\le f(x_k)-\frac{1}{2L}\|\nabla f(x_k)\|^2.$$

所以函数值单调下降；若 $f$ 有下界，把这个不等式逐步相加可知 $\sum_k\|\nabla f(x_k)\|^2<\infty$，从而 $\nabla f(x_k)\to0$。进一步：

- 若 $f$ 是凸函数且有最小点 $x^*$，则 $f(x_k)-f^*\le\dfrac{L\|x_0-x^*\|^2}{2k}$，这是比线性收敛慢的**次线性**速度；
- 若 $f$ 还是 $m$-强凸的（$\nabla^2f(x)-mI$ 处处半正定，$m>0$），则 $f(x_k)-f^*\le\left(1-\dfrac mL\right)^k\big(f(x_0)-f^*\big)$，恢复线性收敛。这里 $\dfrac Lm$ 扮演条件数的角色。

## Newton 法

在 $x_k$ 处把 $f$ 展开到二阶，记 $g_k=\nabla f(x_k)$，$H_k=\nabla^2f(x_k)$：

$$f(x)\approx f(x_k)+g_k^{\mathsf T}(x-x_k)+\tfrac12(x-x_k)^{\mathsf T}H_k(x-x_k).$$

若 $H_k$ 正定，右边这个二次函数的最小点满足 $g_k+H_k(x-x_k)=0$，把它作为下一个迭代点：

$$x_{k+1}=x_k-H_k^{-1}g_k.$$

实际计算时不求逆矩阵，而是解线性方程组 $H_kd_k=-g_k$。这个公式正是把求根的 Newton 法用在方程组 $\nabla f(x)=0$ 上：求根时用切线代替曲线，这里用二次函数代替 $f$，是同一件事。

下图是 $f(x)=x-\ln x$ 和它在 $x_0=0.5$ 处的二次模型。模型的最低点 $x_1=0.75$ 比 $x_0$ 离真正的最小点 $x^*=1$ 近得多。

```plot
y = x - ln(x)
y = 1.193 - (x - 0.5) + 2(x - 0.5)^2
x: 0.1, 2.2
y: 0.8, 2.2
点: (0.5, 1.193) 当前点
点: (0.75, 1.068) 模型最低点
点: (1, 1) 真正的最低点
```

**性质。**

- 对正定二次函数，二次模型就是 $f$ 本身，从任何点出发**一步**到达最小点，与条件数无关。
- **局部二阶收敛。** 设 $\nabla f(x^*)=0$，$\nabla^2f(x^*)$ 正定，且 $\nabla^2f$ 在 $x^*$ 附近满足 Lipschitz 条件。则当 $x_0$ 充分接近 $x^*$ 时，Newton 迭代收敛到 $x^*$，并且存在常数 $C$ 使

$$\|x_{k+1}-x^*\|\le C\|x_k-x^*\|^2.$$

- **代价与风险。** 每步要计算 $n^2$ 个二阶偏导数，并解一个 $n$ 阶线性方程组（约 $n^3$ 量级的运算）。若 $H_k$ 不正定，Newton 方向未必是下降方向，迭代可能走向鞍点或极大点，因为它只是在解 $\nabla f=0$。即使 $f$ 是凸函数，初始点远离最小点时也可能发散（见例 3）。

**补救办法。** 阻尼 Newton 法保留 Newton 方向，但加上线搜索：$x_{k+1}=x_k+\alpha_kd_k$。当 $H_k$ 正定且 $g_k\ne0$ 时，$g_k^{\mathsf T}d_k=-g_k^{\mathsf T}H_k^{-1}g_k<0$，Newton 方向确实是下降方向，线搜索能保证函数值下降。拟 Newton 法（如 BFGS）则只用梯度的变化去逐步近似 Hesse 矩阵，不算二阶导数也能达到超线性收敛。

| | 梯度下降法 | Newton 法 |
| --- | --- | --- |
| 每步用到的信息 | 梯度 | 梯度和 Hesse 矩阵 |
| 每步主要代价 | 一次梯度计算 | 解 $n$ 阶线性方程组 |
| 收敛速度 | 线性，比率取决于条件数 | 最小点附近二阶收敛 |
| 远离最小点时 | 步长合适就稳定下降 | 需要线搜索等保护措施 |

# 例题

## 例 1：固定步长取多大

对 $f(x,y)=\frac12(x^2+9y^2)$ 用固定步长 $\alpha$ 的梯度下降法。（1）$\alpha$ 在什么范围内，从任意初始点出发都收敛？（2）取 $\alpha=0.25$ 会怎样？（3）哪个 $\alpha$ 最好？

### 解

$\nabla f=(x,9y)$，迭代是

$$x_{k+1}=(1-\alpha)x_k,\qquad y_{k+1}=(1-9\alpha)y_k,$$

两个坐标互不影响，各自是等比数列。这里 $Q=\operatorname{diag}(1,9)$，$\lambda_{\min}=1$，$\lambda_{\max}=9$。

（1）需要 $|1-\alpha|<1$ 且 $|1-9\alpha|<1$，即 $0<\alpha<2$ 且 $0<\alpha<\frac29$。所以收敛范围是 $0<\alpha<\frac29$，由最大的特征值决定。

（2）$\alpha=0.25>\frac29$。此时 $x_{k+1}=0.75x_k$ 仍然收敛，但 $y_{k+1}=-1.25y_k$，只要 $y_0\ne0$，$y$ 坐标就正负交替、越跳越远，迭代发散。步长只比上限大了一点点，结果完全不同。

（3）压缩比是 $\max\{|1-\alpha|,|1-9\alpha|\}$。$\alpha$ 较小时 $|1-\alpha|$ 较大，$x$ 方向收敛慢；$\alpha$ 较大时 $|1-9\alpha|$ 较大。两者相等时最好：$1-\alpha=9\alpha-1$，得 $\alpha=\frac15$，压缩比为 $\frac45$，正是 $\dfrac{\kappa-1}{\kappa+1}=\dfrac{9-1}{9+1}$。

陡的方向限制了步长不能大，平的方向又嫌步长太小，这是条件数大时梯度下降变慢的根本原因。

## 例 2：精确线搜索下的锯齿

对同一个函数 $f(x,y)=\frac12(x^2+9y^2)$，从 $(9,1)$ 出发，用精确线搜索的梯度下降法迭代两步，并找出规律。

### 解

设当前点为 $(9c,\ \pm c)$。梯度 $g=(9c,\ \pm9c)$，于是

$$g^{\mathsf T}g=162c^2,\qquad g^{\mathsf T}Qg=(9c)^2+9(9c)^2=810c^2,\qquad\alpha=\frac{162}{810}=\frac15.$$

新的点是

$$\Big(9c-\tfrac15\cdot9c,\ \pm c\mp\tfrac15\cdot9c\Big)=\big(7.2c,\ \mp0.8c\big)=0.8\,(9c,\ \mp c).$$

形状不变，只是缩小到 $0.8$ 倍并且 $y$ 坐标变号。从 $(9,1)$（$c=1$）出发：

$$(9,\ 1)\ \to\ (7.2,\ -0.8)\ \to\ (5.76,\ 0.64)\ \to\ \cdots,\qquad\text{一般地 }(x_k,y_k)=0.8^k\,(9,\ (-1)^k).$$

函数值 $f(x_k,y_k)=\frac12(81+9)\cdot0.64^k=45\times0.64^k$，依次为 $45$、$28.8$、$18.432$，每步恰好乘以 $0.64=\left(\dfrac{9-1}{9+1}\right)^2$，理论估计中的上界在这个例子里取到了等号。

迭代点在 $x$ 轴上下来回折返，这就是“锯齿现象”。即使每一步都沿着当前最陡的方向走到最低，整体上仍然只是线性收敛。相比之下，Newton 法对这个二次函数一步就到原点：$H=\operatorname{diag}(1,9)$，$(9,1)-H^{-1}(9,9)=(9,1)-(9,1)=(0,0)$。

## 例 3：Newton 法的二阶收敛与失效

对 $f(x)=x-\ln x$（$x>0$）用 Newton 法求最小点。分别取 $x_0=0.5$ 和 $x_0=3$。

### 解

$f'(x)=1-\dfrac1x$，$f''(x)=\dfrac{1}{x^2}>0$，所以 $f$ 严格凸，唯一的最小点是 $x^*=1$。Newton 迭代为

$$x_{k+1}=x_k-\frac{f'(x_k)}{f''(x_k)}=x_k-\Big(1-\frac1{x_k}\Big)x_k^2=2x_k-x_k^2.$$

记误差 $e_k=1-x_k$，则

$$e_{k+1}=1-2x_k+x_k^2=(1-x_k)^2=e_k^2.$$

误差每步恰好平方，这是标准的二阶收敛。

**取 $x_0=0.5$：** $e_0=0.5$，此后 $e_k$ 依次为 $0.25$、$0.0625$、$0.0039\cdots$、$0.000015\cdots$，对应

$$x_1=0.75,\quad x_2=0.9375,\quad x_3=0.99609\cdots,\quad x_4=0.999985\cdots.$$

四步之后已有近五位有效数字，再走一步误差就到 $10^{-10}$ 量级。

**取 $x_0=3$：** $x_1=2\times3-9=-3$，跳出了定义域 $x>0$，迭代无法继续。由 $e_{k+1}=e_k^2$ 可知，收敛当且仅当 $|e_0|<1$，即 $0<x_0<2$。

这个例子说明 Newton 法的收敛是局部的：$f$ 虽然严格凸，初始点离最小点稍远就失败了。加上回溯线搜索可以解决：在 $x_0=3$ 处 Newton 方向是 $d=-6$，把步长缩到 $\alpha=\frac14$ 得到 $x_1=1.5$，此时 $f(1.5)\approx1.095<f(3)\approx1.901$，函数值下降了，并且 $x_1$ 已落在 $(0,2)$ 内，此后用完整的 Newton 步即可。

# 易错点

- 认为负梯度方向指向最小点。负梯度只是**当前位置**下降最快的方向，除非等高线是圆（球），它一般不指向最小点，例 2 中的锯齿就是这样来的。
- 步长越大越快。固定步长超过 $\dfrac{2}{\lambda_{\max}}$（或一般情形下相对 $\dfrac1L$ 过大）会导致发散，例 1 中 $0.25$ 与 $\frac29$ 只差一点就从收敛变成发散。
- 认为 Newton 法总是收敛，或者对凸函数总是收敛。它的二阶收敛只在最小点附近成立，远处需要线搜索保护。
- 把 Newton 方向当成必然的下降方向。只有 Hesse 矩阵正定时才是；Hesse 矩阵不定时 Newton 法可能朝鞍点或极大点走。
- 算法停在 $\nabla f\approx0$ 就宣布找到了最小点。驻点可能是鞍点；非凸问题中即使是极小点也只是局部的。

# 题库

## [choice] 难度1
函数 $f(x,y)=x^2+3y^2$ 在点 $(1,1)$ 处的最速下降方向是（不要求单位化）

- (x) $(-2,-6)$
- ( ) $(2,6)$
- ( ) $(-1,-1)$
- ( ) $(-2,-3)$

### 解析
$\nabla f=(2x,6y)$，在 $(1,1)$ 处为 $(2,6)$，最速下降方向是负梯度 $(-2,-6)$。$(2,6)$ 是上升最快的方向。$(-1,-1)$ 指向最小点原点，但那不是最陡的下坡方向：等高线是椭圆时两者并不一致。$(-2,-3)$ 是把 $3y^2$ 的导数错算成了 $3y$。

## [tf] 难度1
若 $\nabla f(x^*)=0$，则 $x^*$ 一定是 $f$ 的局部极小点。

= 错

### 解析
$\nabla f(x^*)=0$ 只是必要条件。例如 $f(x,y)=x^2-y^2$ 在原点梯度为零，但原点是鞍点；$f(x)=-x^2$ 在原点梯度为零，原点是极大点。要断定极小，还需二阶条件（Hesse 矩阵正定）或凸性。

## [fill] 难度2
对 $f(x)=x^2$ 用固定步长 $\alpha=\frac14$ 的梯度下降法，取 $x_0=1$，则 $x_3=$ ____

= 1/8

### 解析
$f'(x)=2x$，迭代为 $x_{k+1}=x_k-\frac14\cdot2x_k=\frac12x_k$。所以 $x_1=\frac12$，$x_2=\frac14$，$x_3=\frac18$。每步误差乘以 $\frac12$，是线性收敛。

## [tf] 难度2
设 $f(x)=\frac12x^{\mathsf T}Qx-b^{\mathsf T}x$，其中 $Q$ 对称正定。那么 Newton 法从任何初始点出发，一步就到达 $f$ 的最小点。

= 对

### 解析
$\nabla f(x)=Qx-b$，$\nabla^2f(x)=Q$。Newton 迭代给出 $x_1=x_0-Q^{-1}(Qx_0-b)=Q^{-1}b$，这正是方程 $Qx=b$ 的解，即最小点，与 $x_0$ 无关。原因是 Newton 法用的二次模型此时就是 $f$ 本身。

## [choice] 难度2
对 $f(x,y)=\frac12(x^2+10y^2)$ 用固定步长 $\alpha$ 的梯度下降法。从任意初始点出发都收敛的充要条件是

- (x) $0<\alpha<\dfrac15$
- ( ) $0<\alpha<2$
- ( ) $0<\alpha<\dfrac1{10}$
- ( ) $0<\alpha<1$

### 解析
迭代是 $x_{k+1}=(1-\alpha)x_k$，$y_{k+1}=(1-10\alpha)y_k$。需要 $|1-\alpha|<1$ 且 $|1-10\alpha|<1$，后者更严，给出 $0<\alpha<\frac{2}{10}=\frac15$。一般结论是 $0<\alpha<\frac{2}{\lambda_{\max}}$。$0<\alpha<2$ 是只看了最小特征值；$\frac1{10}=\frac1{\lambda_{\max}}$ 是一个稳妥的步长，但不是收敛范围的上限。

## [choice] 难度3
对 $f(x,y)=\frac12(x^2+4y^2)$，在点 $(4,1)$ 处沿负梯度方向做精确线搜索，得到的步长 $\alpha$ 是

- (x) $\dfrac25$
- ( ) $\dfrac14$
- ( ) $1$
- ( ) $\dfrac12$

### 解析
梯度 $g=(4,4)$。沿负梯度走到 $(4-4\alpha,\ 1-4\alpha)$，$\varphi(\alpha)=\frac12\big[(4-4\alpha)^2+4(1-4\alpha)^2\big]$，$\varphi'(\alpha)=-4(4-4\alpha)-16(1-4\alpha)=-32+80\alpha$，令其为零得 $\alpha=\frac25$。也可以用公式 $\alpha=\dfrac{g^{\mathsf T}g}{g^{\mathsf T}Qg}=\dfrac{32}{16+64}=\dfrac25$。$\frac14$ 和 $1$ 分别是 $\frac1{\lambda_{\max}}$ 和 $\frac1{\lambda_{\min}}$，精确步长介于两者之间。

## [choice] 难度3
对正定二次函数用精确线搜索的梯度下降法，有估计 $f(x_{k+1})-f^*\le c\,\big(f(x_k)-f^*\big)$，其中 $c=\left(\dfrac{\kappa-1}{\kappa+1}\right)^2$。对 $f(x,y)=\frac12(x^2+9y^2)$，$c$ 等于

- (x) $0.64$
- ( ) $0.8$
- ( ) $\dfrac89$
- ( ) $\dfrac19$

### 解析
$Q=\operatorname{diag}(1,9)$，条件数 $\kappa=\dfrac{9}{1}=9$，$c=\left(\dfrac{8}{10}\right)^2=0.64$。$0.8$ 是忘了平方（它是点到最小点的距离在例 2 中的缩减比）；$\frac89$ 是把公式错记成 $\frac{\kappa-1}{\kappa}$；$\frac19$ 是 $\frac1\kappa$。

## [choice] 难度3
某正定二次函数的条件数 $\kappa=100$，精确线搜索的梯度下降法保证每步把 $f-f^*$ 至少缩小到原来的 $\left(\frac{99}{101}\right)^2\approx0.96$ 倍。按这个保证，要把 $f-f^*$ 缩小到初始值的 $10^{-6}$，需要的步数大约是

- (x) $350$ 步
- ( ) $14$ 步
- ( ) $35$ 步
- ( ) $6$ 步

### 解析
要求 $0.96^k\le10^{-6}$，即 $k\ge\dfrac{\ln10^6}{-\ln0.96}\approx\dfrac{13.8}{0.04}\approx345$，大约 $350$ 步。$14$ 是只算了 $\ln10^6\approx13.8$，忘了除以每步的对数缩减量；$6$ 是把线性收敛当成了每步多一位有效数字。条件数大时梯度下降就是这么慢。

## [fill] 难度3
对 $f(x)=x^4$ 用 Newton 法求最小点，迭代公式可以化简为 $x_{k+1}=c\,x_k$，其中常数 $c=$ ____

= 2/3

### 解析
$f'(x)=4x^3$，$f''(x)=12x^2$，$x_{k+1}=x_k-\dfrac{4x_k^3}{12x_k^2}=x_k-\dfrac13x_k=\dfrac23x_k$。误差每步只乘以 $\frac23$，是线性收敛而不是二阶收敛。原因是最小点 $x^*=0$ 处 $f''(0)=0$，不满足“Hesse 矩阵正定”的条件；这与求根时 Newton 法在重根处退化为线性收敛是同一回事（$f'(x)=4x^3$ 以 $0$ 为三重根）。

## [fill] 难度3
对 $f(x,y)=x^2+xy+2y^2-4x-9y$ 用 Newton 法，从 $(0,0)$ 出发迭代一步到达点 $(x_1,y_1)$，则 $y_1=$ ____

= 2

### 解析
$\nabla f=(2x+y-4,\ x+4y-9)$，$\nabla^2f=\begin{pmatrix}2&1\\1&4\end{pmatrix}$。在 $(0,0)$ 处 $g=(-4,-9)$，解方程组 $2d_1+d_2=4$、$d_1+4d_2=9$ 得 $d=(1,2)$，所以 $(x_1,y_1)=(1,2)$。Hesse 矩阵正定，$f$ 是严格凸二次函数，Newton 法一步到达最小点；可以验证 $\nabla f(1,2)=(0,0)$。

## [multi] 难度3
设 $f$ 二阶连续可微，$\nabla f(x_k)\ne0$。下列说法正确的有

- (x) 梯度下降法每步只需要计算梯度，不需要二阶导数
- (x) 若 $\nabla^2f(x_k)$ 正定，则 Newton 方向 $-[\nabla^2f(x_k)]^{-1}\nabla f(x_k)$ 是下降方向
- ( ) 只要 $\nabla^2f(x_k)$ 可逆，Newton 方向就是下降方向
- ( ) 梯度下降法的收敛快慢与 Hesse 矩阵的条件数无关
- (x) 对正定二次函数，Newton 法的表现与条件数无关

### 解析
记 $g=\nabla f(x_k)$，$H=\nabla^2f(x_k)$。Newton 方向 $d=-H^{-1}g$ 满足 $g^{\mathsf T}d=-g^{\mathsf T}H^{-1}g$，$H$ 正定时它为负，是下降方向；$H$ 只是可逆而不正定时，这个量可以为正，例如 $f(x)=-x^2$ 时 Newton 步直接走向极大点。梯度下降的线性收敛比率由条件数决定，条件数越大越慢。Newton 法对正定二次函数总是一步到位，不受条件数影响。

## [tf] 难度3
用精确线搜索的梯度下降法求可微函数的最小点时，相邻两步的搜索方向互相垂直（设每步的精确步长为正）。

= 对

### 解析
第 $k$ 步的方向是 $d_k=-\nabla f(x_k)$，精确步长 $\alpha_k>0$ 使 $\varphi(\alpha)=f(x_k+\alpha d_k)$ 最小，所以 $\varphi'(\alpha_k)=\nabla f(x_k+\alpha_kd_k)^{\mathsf T}d_k=\nabla f(x_{k+1})^{\mathsf T}d_k=0$。而下一步的方向 $d_{k+1}=-\nabla f(x_{k+1})$，于是 $d_{k+1}^{\mathsf T}d_k=0$。这就是锯齿形路径中每个拐角都是直角的原因。

## [choice] 难度4
函数 $f(x)=\sqrt{1+x^2}$ 在 $\R$ 上严格凸，最小点是 $x^*=0$。对它用不带线搜索的 Newton 法，下列说法正确的是

- (x) 当 $|x_0|<1$ 时收敛到 $0$，当 $|x_0|>1$ 时发散
- ( ) 因为 $f$ 严格凸，从任何初始点出发都收敛到 $0$
- ( ) 从任何 $x_0\ne0$ 出发都发散
- ( ) 当 $|x_0|<1$ 时发散，当 $|x_0|>1$ 时收敛到 $0$

### 解析
$f'(x)=\dfrac{x}{\sqrt{1+x^2}}$，$f''(x)=\dfrac{1}{(1+x^2)^{3/2}}$，所以 $\dfrac{f'(x)}{f''(x)}=x(1+x^2)$，Newton 迭代为 $x_{k+1}=x_k-x_k(1+x_k^2)=-x_k^3$。于是 $|x_{k+1}|=|x_k|^3$：$|x_0|<1$ 时迅速趋于 $0$；$|x_0|>1$ 时绝对值越来越大，发散；$|x_0|=1$ 时在 $\pm1$ 之间跳动。严格凸并不能保证 Newton 法全局收敛，离最小点远时二次模型太不准确，需要加线搜索。

## [open] 难度4
设 $f(x)=\frac12x^{\mathsf T}Qx-b^{\mathsf T}x$，$Q$ 是 $n$ 阶对称正定矩阵，最小与最大特征值分别为 $\lambda_{\min}$、$\lambda_{\max}$。对固定步长的梯度下降法 $x_{k+1}=x_k-\alpha\nabla f(x_k)$，证明：

1. 对任意初始点都收敛到最小点 $x^*$，当且仅当 $0<\alpha<\dfrac{2}{\lambda_{\max}}$；
2. 使压缩比 $\rho(\alpha)=\max_i|1-\alpha\lambda_i|$ 最小的步长是 $\alpha=\dfrac{2}{\lambda_{\min}+\lambda_{\max}}$，此时 $\rho=\dfrac{\kappa-1}{\kappa+1}$，$\kappa=\dfrac{\lambda_{\max}}{\lambda_{\min}}$。

### 解析
最小点满足 $Qx^*=b$，所以 $\nabla f(x)=Qx-b=Q(x-x^*)$。记 $e_k=x_k-x^*$，则

$$e_{k+1}=e_k-\alpha Qe_k=(I-\alpha Q)e_k,\qquad e_k=(I-\alpha Q)^ke_0.$$

$Q$ 对称，有一组标准正交的特征向量 $v_1,\dots,v_n$，对应特征值 $\lambda_1,\dots,\lambda_n$。把 $e_0$ 展开成 $e_0=\sum_ic_iv_i$，则

$$e_k=\sum_i(1-\alpha\lambda_i)^kc_iv_i,\qquad\|e_k\|^2=\sum_i(1-\alpha\lambda_i)^{2k}c_i^2.$$

**1.** 若对所有 $i$ 都有 $|1-\alpha\lambda_i|<1$，则 $\|e_k\|\le\rho(\alpha)^k\|e_0\|\to0$。反过来，若某个 $|1-\alpha\lambda_i|\ge1$，取 $e_0=v_i$，则 $\|e_k\|=|1-\alpha\lambda_i|^k$ 不趋于零。所以对任意初始点收敛，当且仅当对所有 $i$ 有 $-1<1-\alpha\lambda_i<1$，即 $0<\alpha\lambda_i<2$。各 $\lambda_i>0$，这等价于 $\alpha>0$ 且 $\alpha<\dfrac{2}{\lambda_i}$ 对所有 $i$ 成立，即 $0<\alpha<\dfrac{2}{\lambda_{\max}}$。

**2.** 对固定的 $\alpha>0$，$1-\alpha\lambda$ 关于 $\lambda$ 单调递减，所以各 $1-\alpha\lambda_i$ 都落在 $[1-\alpha\lambda_{\max},\ 1-\alpha\lambda_{\min}]$ 中，绝对值的最大值在端点取到：

$$\rho(\alpha)=\max\{|1-\alpha\lambda_{\min}|,\ |1-\alpha\lambda_{\max}|\}.$$

$|1-\alpha\lambda_{\min}|$ 在 $\alpha\le\frac{1}{\lambda_{\min}}$ 时随 $\alpha$ 增大而减小，$|1-\alpha\lambda_{\max}|$ 在 $\alpha\ge\frac1{\lambda_{\max}}$ 时随 $\alpha$ 增大而增大。两者的最大值在它们相等处最小，即

$$1-\alpha\lambda_{\min}=\alpha\lambda_{\max}-1\quad\Longrightarrow\quad\alpha=\frac{2}{\lambda_{\min}+\lambda_{\max}}.$$

此时 $\rho=1-\dfrac{2\lambda_{\min}}{\lambda_{\min}+\lambda_{\max}}=\dfrac{\lambda_{\max}-\lambda_{\min}}{\lambda_{\max}+\lambda_{\min}}=\dfrac{\kappa-1}{\kappa+1}$。

## [open] 难度5
设 $f$ 在 $\R^n$ 上二阶连续可微，且存在常数 $0<m\le L$，使得对任意 $x$ 和任意向量 $v$ 都有 $m\|v\|^2\le v^{\mathsf T}\nabla^2f(x)v\le L\|v\|^2$。设 $f$ 有最小点 $x^*$，$f^*=f(x^*)$。对步长 $\alpha=\frac1L$ 的梯度下降法 $x_{k+1}=x_k-\frac1L\nabla f(x_k)$，证明：

1. $f(x_{k+1})\le f(x_k)-\dfrac{1}{2L}\|\nabla f(x_k)\|^2$；
2. 对任意 $x$，$\|\nabla f(x)\|^2\ge2m\big(f(x)-f^*\big)$；
3. $f(x_k)-f^*\le\left(1-\dfrac mL\right)^k\big(f(x_0)-f^*\big)$。

### 解析
由带 Lagrange 余项的二阶 Taylor 公式，对任意 $x,d$，存在线段 $[x,x+d]$ 上的点 $\xi$，使

$$f(x+d)=f(x)+\nabla f(x)^{\mathsf T}d+\tfrac12d^{\mathsf T}\nabla^2f(\xi)d.$$

结合题设，得到上下两个估计：

$$f(x)+\nabla f(x)^{\mathsf T}d+\tfrac m2\|d\|^2\ \le\ f(x+d)\ \le\ f(x)+\nabla f(x)^{\mathsf T}d+\tfrac L2\|d\|^2.$$

**1.** 在上界中取 $x=x_k$，$d=-\frac1L\nabla f(x_k)$，记 $g=\nabla f(x_k)$：

$$f(x_{k+1})\le f(x_k)-\frac1L\|g\|^2+\frac L2\cdot\frac{1}{L^2}\|g\|^2=f(x_k)-\frac{1}{2L}\|g\|^2.$$

**2.** 在下界中，右边是 $d$ 的二次函数，它在 $d=-\frac1m\nabla f(x)$ 处取最小值 $f(x)-\dfrac{1}{2m}\|\nabla f(x)\|^2$。所以对任意 $d$，

$$f(x+d)\ge f(x)-\frac{1}{2m}\|\nabla f(x)\|^2.$$

取 $d=x^*-x$ 得 $f^*\ge f(x)-\dfrac{1}{2m}\|\nabla f(x)\|^2$，移项即得 $\|\nabla f(x)\|^2\ge2m\big(f(x)-f^*\big)$。

**3.** 把 2 代入 1：

$$f(x_{k+1})-f^*\le f(x_k)-f^*-\frac{1}{2L}\cdot2m\big(f(x_k)-f^*\big)=\Big(1-\frac mL\Big)\big(f(x_k)-f^*\big).$$

因为 $0<m\le L$，$0\le1-\frac mL<1$。对 $k$ 递推即得结论。这说明在强凸且梯度 Lipschitz 的条件下，梯度下降线性收敛，比率由 $\frac Lm$（相当于条件数）控制。
