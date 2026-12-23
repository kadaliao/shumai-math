---
id: u-stat-regress
summary: 线性回归模型：最小二乘估计及其性质、Gauss–Markov 定理、回归系数与回归方程的显著性检验。
---

# 直觉

高中已经会用最小二乘法给一组成对数据配一条回归直线。比如五个点 $(1,2),(2,4),(3,5),(4,4),(5,5)$，配出来是 $\hat y=2.2+0.6x$。

```plot
y = 2.2 + 0.6x
x: 0, 6
y: 0, 7
点: (1, 2)
点: (2, 4)
点: (3, 5)
点: (4, 4)
点: (5, 5)
```

当时留下了几个没有回答的问题。斜率 $0.6$ 是从这五个点算出来的，再测五个点，斜率会变成多少？只有五个点、又这么散，能不能断定 $y$ 真的随 $x$ 增长，会不会其实毫无关系，$0.6$ 只是碰巧？还有，为什么是让偏差的**平方和**最小，而不是别的准则？

要回答这些，光有“配直线”的算法不够，得给数据一个概率模型：$y$ 等于 $x$ 的线性函数加上随机误差。有了模型，斜率的估计就成了一个有分布的随机变量，可以算它的标准差、做假设检验；“最小二乘为什么好”也有了明确的答案，这就是 Gauss–Markov 定理。

几何上还有一个统一的看法：把 $n$ 个观测值看成 $\R^n$ 中的一个向量 $y$，所有可能的拟合值构成一个子空间，最小二乘拟合就是 $y$ 在这个子空间上的正交投影，残差是垂直于子空间的那一部分。下面所有的公式都是这幅图的代数表达。

# 讲解

## 模型与假设

设因变量 $y$ 与 $p-1$ 个自变量有关，第 $i$ 次观测满足

$$y_i=\beta_0+\beta_1x_{i1}+\dots+\beta_{p-1}x_{i,p-1}+\varepsilon_i,\quad i=1,\dots,n.$$

写成矩阵形式：

$$y=X\beta+\varepsilon,$$

其中 $y\in\R^n$ 是观测向量，$X$ 是 $n\times p$ 的**设计矩阵**（第一列全为 $1$，对应截距），$\beta=(\beta_0,\dots,\beta_{p-1})^{\mathsf T}$ 是未知的回归系数，$\varepsilon$ 是随机误差向量。$p=2$ 时就是一元线性回归 $y_i=\beta_0+\beta_1x_i+\varepsilon_i$。

对随机向量 $y$，$Ey$ 表示各分量期望组成的向量，$\operatorname{Cov}(y)$ 表示以 $\operatorname{Cov}(y_i,y_j)$ 为 $(i,j)$ 元的矩阵。对常数矩阵 $A$ 有 $E(Ay)=A\,Ey$，$\operatorname{Cov}(Ay)=A\operatorname{Cov}(y)A^{\mathsf T}$。

基本假设分三层：

1. $X$ 是非随机的，列满秩：$\operatorname{rank}X=p$（要求 $n>p$）；
2. $E\varepsilon=0$，$\operatorname{Cov}(\varepsilon)=\sigma^2I_n$，即各误差期望为零、方差相同、互不相关（Gauss–Markov 条件）；
3. $\varepsilon_1,\dots,\varepsilon_n$ 独立同分布于 $N(0,\sigma^2)$（正态假设，只在做检验和区间估计时需要）。

“线性”指的是对**参数** $\beta$ 线性。$y=\beta_0+\beta_1x+\beta_2x^2+\varepsilon$ 也是线性回归模型，把 $x^2$ 当作第二个自变量即可。

## 最小二乘估计

最小二乘估计 $\hat\beta$ 是使残差平方和

$$Q(\beta)=\lVert y-X\beta\rVert^2=\sum_{i=1}^n\left(y_i-\beta_0-\beta_1x_{i1}-\dots-\beta_{p-1}x_{i,p-1}\right)^2$$

最小的 $\beta$。由线性代数中最小二乘问题的结论，它满足**正规方程**

$$X^{\mathsf T}X\hat\beta=X^{\mathsf T}y,$$

$X$ 列满秩时 $X^{\mathsf T}X$ 可逆，

$$\hat\beta=(X^{\mathsf T}X)^{-1}X^{\mathsf T}y.$$

**几何意义。** 拟合值 $\hat y=X\hat\beta=Hy$，其中

$$H=X(X^{\mathsf T}X)^{-1}X^{\mathsf T}$$

是到 $X$ 的列空间上的正交投影矩阵（帽子矩阵），满足 $H^{\mathsf T}=H$，$H^2=H$，$\operatorname{tr}H=p$。残差向量 $e=y-\hat y=(I-H)y$ 与列空间正交：$X^{\mathsf T}e=0$。因为 $X$ 的第一列全为 $1$，这包含了 $\sum e_i=0$；其余各列给出 $\sum_ix_{ij}e_i=0$。

**一元情形。** 记 $S_{xx}=\sum(x_i-\bar x)^2$，$S_{xy}=\sum(x_i-\bar x)(y_i-\bar y)$，解正规方程得到高中熟悉的公式

$$\hat\beta_1=\frac{S_{xy}}{S_{xx}},\qquad\hat\beta_0=\bar y-\hat\beta_1\bar x.$$

在正态假设下，似然函数是 $(2\pi\sigma^2)^{-n/2}\exp\left(-\frac{Q(\beta)}{2\sigma^2}\right)$，使似然最大等价于使 $Q(\beta)$ 最小，所以最小二乘估计就是 $\beta$ 的极大似然估计。

## 估计量的性质与 Gauss–Markov 定理

把 $y=X\beta+\varepsilon$ 代入：

$$\hat\beta=(X^{\mathsf T}X)^{-1}X^{\mathsf T}(X\beta+\varepsilon)=\beta+(X^{\mathsf T}X)^{-1}X^{\mathsf T}\varepsilon.$$

在假设 1、2 下立刻得到

$$E\hat\beta=\beta,\qquad\operatorname{Cov}(\hat\beta)=(X^{\mathsf T}X)^{-1}X^{\mathsf T}\cdot\sigma^2I\cdot X(X^{\mathsf T}X)^{-1}=\sigma^2(X^{\mathsf T}X)^{-1}.$$

一元情形下，$\operatorname{Var}\hat\beta_1=\dfrac{\sigma^2}{S_{xx}}$，$\operatorname{Var}\hat\beta_0=\sigma^2\left(\dfrac1n+\dfrac{\bar x^2}{S_{xx}}\right)$。自变量取值越分散（$S_{xx}$ 越大），斜率估计得越准。

$\hat\beta$ 是 $y$ 的线性函数，并且无偏。这样的估计量很多（见例 2），最小二乘估计在其中最好：

**定理（Gauss–Markov）**　在假设 1、2 下，对任意 $c\in\R^p$，$c^{\mathsf T}\hat\beta$ 是 $c^{\mathsf T}\beta$ 的**最佳线性无偏估计**：在所有形如 $a^{\mathsf T}y$ 的无偏估计中，它的方差最小。

**证明。** 设 $a^{\mathsf T}y$ 是 $c^{\mathsf T}\beta$ 的无偏估计：$E(a^{\mathsf T}y)=a^{\mathsf T}X\beta=c^{\mathsf T}\beta$ 对一切 $\beta$ 成立，所以 $X^{\mathsf T}a=c$。令 $a_0=X(X^{\mathsf T}X)^{-1}c$，则 $a_0^{\mathsf T}y=c^{\mathsf T}\hat\beta$。记 $d=a-a_0$，有

$$X^{\mathsf T}d=X^{\mathsf T}a-X^{\mathsf T}X(X^{\mathsf T}X)^{-1}c=c-c=0,$$

于是 $a_0^{\mathsf T}d=c^{\mathsf T}(X^{\mathsf T}X)^{-1}X^{\mathsf T}d=0$，$a_0$ 与 $d$ 正交。由 $\operatorname{Var}(a^{\mathsf T}y)=a^{\mathsf T}(\sigma^2I)a=\sigma^2\lVert a\rVert^2$ 和勾股定理，

$$\operatorname{Var}(a^{\mathsf T}y)=\sigma^2\left(\lVert a_0\rVert^2+\lVert d\rVert^2\right)\ge\sigma^2\lVert a_0\rVert^2=\operatorname{Var}(c^{\mathsf T}\hat\beta),$$

等号当且仅当 $d=0$ 时成立。

定理不需要正态假设，但“最佳”有两个限定：线性、无偏。误差分布尾部很厚时，非线性的估计可能更好；放弃无偏性，也可能换来更小的均方误差。

## $\sigma^2$ 的估计

残差平方和记作 $SSE=\lVert e\rVert^2=\sum(y_i-\hat y_i)^2$。因为 $(I-H)X=0$，残差只与误差有关：$e=(I-H)y=(I-H)\varepsilon$。$I-H$ 也是对称幂等矩阵，所以 $SSE=\varepsilon^{\mathsf T}(I-H)\varepsilon$，取期望（细节见题库最后一题）：

$$E(SSE)=\sigma^2\operatorname{tr}(I-H)=(n-p)\sigma^2.$$

于是

$$\hat\sigma^2=\frac{SSE}{n-p}$$

是 $\sigma^2$ 的无偏估计。分母 $n-p$ 是残差所在空间的维数：估计了 $p$ 个系数，就用掉 $p$ 个自由度。一元回归时是 $n-2$；$p=1$（只有截距）时回到样本方差的 $n-1$。

## 正态假设下的分布

**定理**　在假设 1、3 下：

1. $\hat\beta$ 服从正态分布，$\hat\beta_j\sim N(\beta_j,\sigma^2c_{jj})$，其中 $c_{jj}$ 是 $(X^{\mathsf T}X)^{-1}$ 的第 $j$ 个对角元；
2. $\dfrac{SSE}{\sigma^2}\sim\chi^2(n-p)$；
3. $\hat\beta$ 与 $SSE$ 相互独立。

这是正态总体抽样分布定理（$\bar X$ 与 $S^2$ 的分布及独立性）的推广，证明思路也一样：取 $\R^n$ 的一组标准正交基，使前 $p$ 个向量张成 $X$ 的列空间；$\varepsilon$ 在这组基下的坐标仍是独立的 $N(0,\sigma^2)$ 变量，$\hat\beta$ 只依赖前 $p$ 个坐标，$SSE$ 是后 $n-p$ 个坐标的平方和。

## 显著性检验

**单个系数的 $t$ 检验。** 检验 $H_0:\beta_j=0$（第 $j$ 个自变量在模型中不起作用）。由上面的定理，

$$t_j=\frac{\hat\beta_j}{\hat\sigma\sqrt{c_{jj}}}$$

在 $H_0$ 下服从 $t(n-p)$，$|t_j|\ge t_{1-\alpha/2}(n-p)$ 时拒绝。分母 $\hat\sigma\sqrt{c_{jj}}$ 称为 $\hat\beta_j$ 的标准误。相应地，$\beta_j$ 的置信区间是 $\hat\beta_j\pm t_{1-\alpha/2}(n-p)\,\hat\sigma\sqrt{c_{jj}}$。一元回归中检验斜率用

$$t=\frac{\hat\beta_1}{\hat\sigma/\sqrt{S_{xx}}}\sim t(n-2).$$

**回归方程的 $F$ 检验。** 模型含截距时，总平方和可以分解：

$$\underbrace{\sum(y_i-\bar y)^2}_{SST}=\underbrace{\sum(\hat y_i-\bar y)^2}_{SSR}+\underbrace{\sum(y_i-\hat y_i)^2}_{SSE}.$$

这是勾股定理：$\hat y-\bar y\mathbf 1$ 在列空间里，$e$ 与列空间正交。三项的自由度分别是 $n-1$、$p-1$、$n-p$。检验 $H_0:\beta_1=\dots=\beta_{p-1}=0$（所有自变量都不起作用）用

$$F=\frac{SSR/(p-1)}{SSE/(n-p)},$$

$H_0$ 下服从 $F(p-1,n-p)$，$F\ge F_{1-\alpha}(p-1,n-p)$ 时拒绝。

$R^2=\dfrac{SSR}{SST}=1-\dfrac{SSE}{SST}$ 称为**决定系数**，表示 $y$ 的波动中被回归解释的比例。一元回归中 $SSR=\hat\beta_1^2S_{xx}$，$R^2$ 等于相关系数的平方，并且 $F=t^2$，两个检验等价。

# 例题

## 例 1：一元回归的完整分析

对直觉部分的五个点 $(1,2),(2,4),(3,5),(4,4),(5,5)$，在一元线性回归模型和正态假设下：(1) 求回归直线；(2) 估计 $\sigma^2$；(3) 在水平 $0.05$ 下检验 $H_0:\beta_1=0$，并求 $\beta_1$ 的置信水平 $0.95$ 的置信区间；(4) 求 $R^2$。（$t_{0.975}(3)=3.182$。）

### 解

**(1)** $\bar x=3$，$\bar y=4$。

$$S_{xx}=4+1+0+1+4=10,\qquad S_{xy}=(-2)(-2)+(-1)(0)+0\cdot1+1\cdot0+2\cdot1=6.$$

$\hat\beta_1=\frac{6}{10}=0.6$，$\hat\beta_0=4-0.6\times3=2.2$，回归直线为 $\hat y=2.2+0.6x$。

**(2)** 拟合值为 $2.8,\ 3.4,\ 4.0,\ 4.6,\ 5.2$，残差为 $-0.8,\ 0.6,\ 1.0,\ -0.6,\ -0.2$（和为 $0$，可作检查）。

$$SSE=0.64+0.36+1.00+0.36+0.04=2.4,\qquad\hat\sigma^2=\frac{2.4}{5-2}=0.8.$$

**(3)** 斜率的标准误为 $\frac{\hat\sigma}{\sqrt{S_{xx}}}=\sqrt{\frac{0.8}{10}}=0.283$，

$$t=\frac{0.6}{0.283}=2.12<t_{0.975}(3)=3.182.$$

不拒绝 $H_0$：在水平 $0.05$ 下，这五个点不足以说明 $y$ 与 $x$ 有线性关系。置信区间为 $0.6\pm3.182\times0.283=[-0.30,\ 1.50]$，包含 $0$，与检验结论一致。

**(4)** $SST=4+0+1+0+1=6$，$SSR=SST-SSE=3.6$（也等于 $\hat\beta_1^2S_{xx}=0.36\times10$），$R^2=\frac{3.6}{6}=0.6$。$F=\frac{3.6/1}{2.4/3}=4.5=t^2$。

回归解释了 $60\%$ 的波动，斜率的估计值也不小，却不显著。原因是只有 $5$ 个点、$3$ 个自由度，$\hat\sigma^2$ 很不可靠，临界值高达 $3.182$。这回答了开头的问题：仅凭这五个点，还不能排除“$0.6$ 只是碰巧”。

## 例 2：Gauss–Markov 定理在说什么

仍取 $x_i=i$（$i=1,\dots,5$），模型 $y_i=\beta_0+\beta_1x_i+\varepsilon_i$ 满足 Gauss–Markov 条件。考虑斜率的三个估计：

$$\hat\beta_1=\frac{S_{xy}}{S_{xx}},\qquad\tilde\beta_1=\frac{y_5-y_1}{4},\qquad\check\beta_1=\frac{\frac12(y_4+y_5)-\frac12(y_1+y_2)}{3}.$$

验证它们都是线性无偏估计，并比较方差。

### 解

三个估计都是 $y_1,\dots,y_5$ 的线性组合。

**无偏性。** $Ey_i=\beta_0+\beta_1i$。$E\tilde\beta_1=\frac{(\beta_0+5\beta_1)-(\beta_0+\beta_1)}{4}=\beta_1$。$\frac12(y_4+y_5)$ 的期望是 $\beta_0+4.5\beta_1$，$\frac12(y_1+y_2)$ 的期望是 $\beta_0+1.5\beta_1$，相减除以 $3$ 得 $E\check\beta_1=\beta_1$。$\hat\beta_1$ 的无偏性已在讲解中证明。

**方差。** 各 $y_i$ 互不相关、方差为 $\sigma^2$，线性组合 $\sum a_iy_i$ 的方差是 $\sigma^2\sum a_i^2$。

- $\tilde\beta_1$：系数为 $-\frac14,0,0,0,\frac14$，方差为 $\frac{2}{16}\sigma^2=\frac{\sigma^2}{8}$。
- $\check\beta_1$：系数为 $-\frac16,-\frac16,0,\frac16,\frac16$，方差为 $\frac{4}{36}\sigma^2=\frac{\sigma^2}{9}$。
- $\hat\beta_1$：$\frac{\sigma^2}{S_{xx}}=\frac{\sigma^2}{10}$。

$\frac{\sigma^2}{10}<\frac{\sigma^2}{9}<\frac{\sigma^2}{8}$。只连首尾两点浪费了中间的数据；用两端各两个点的平均好一些；最小二乘估计的系数是 $\frac{x_i-\bar x}{S_{xx}}$，即 $-0.2,-0.1,0,0.1,0.2$，给离中心远的点更大的权重，方差最小。Gauss–Markov 定理保证了再怎么设计线性无偏估计，方差也不会低于 $\frac{\sigma^2}{10}$。

## 例 3：多元回归的 $F$ 检验与 $t$ 检验

用 $n=20$ 组数据拟合含两个自变量的模型 $y=\beta_0+\beta_1x_1+\beta_2x_2+\varepsilon$，得 $SST=200$，$SSE=68$；又知 $\hat\beta_2=1.2$，其标准误为 $0.8$。在水平 $0.05$ 下：(1) 检验回归方程是否显著；(2) 检验 $H_0:\beta_2=0$。（$F_{0.95}(2,17)=3.59$，$t_{0.975}(17)=2.110$。）

### 解

$p=3$，残差自由度 $n-p=17$。

**(1)** $SSR=200-68=132$，

$$F=\frac{SSR/(p-1)}{SSE/(n-p)}=\frac{132/2}{68/17}=\frac{66}{4}=16.5>3.59.$$

拒绝 $H_0:\beta_1=\beta_2=0$，回归方程显著。$R^2=\frac{132}{200}=0.66$。

**(2)** $t=\frac{1.2}{0.8}=1.5<2.110$，不拒绝 $H_0:\beta_2=0$。

两个结论不矛盾。$F$ 检验说的是“两个自变量合起来有解释力”；$t$ 检验说的是“在模型里已经有 $x_1$ 的情况下，再加上 $x_2$ 没有显著的额外贡献”。每个系数的 $t$ 检验都是在其他自变量保留在模型中的前提下做的。

# 易错点

- 估计 $\sigma^2$ 时除以 $n$。无偏估计是 $\frac{SSE}{n-p}$，一元回归为 $\frac{SSE}{n-2}$；相应的 $t$ 分布自由度也是 $n-p$。
- 把“线性模型”理解成“$y$ 是 $x$ 的一次函数”。线性是对参数而言，含 $x^2$、$\ln x$ 等项的模型仍是线性回归。
- 夸大 Gauss–Markov 定理。它不需要正态假设，但只在“线性无偏估计”中比较；误差方差不相等或相关时，结论一般不再成立。
- 混淆哪些结论需要正态假设。无偏性、协方差公式、Gauss–Markov 定理只需假设 1、2；$t$ 检验、$F$ 检验的精确分布需要正态假设。
- 把“回归显著”当成因果关系，或在数据范围之外任意外推。显著性检验只说明在模型假设下线性关联不为零。
- 模型不含截距时仍用 $SST=SSR+SSE$ 和 $R^2$ 的公式。这个分解依赖于全 $1$ 向量在 $X$ 的列空间里。

# 题库

## [tf] 难度1
模型 $y=\beta_0+\beta_1x+\beta_2x^2+\varepsilon$ 含有 $x^2$ 项，所以它不是线性回归模型。

= 错

### 解析
线性回归的“线性”指对参数 $\beta_0,\beta_1,\beta_2$ 线性。把 $x$ 和 $x^2$ 看作两个自变量，设计矩阵的三列是 $1$、$x_i$、$x_i^2$，模型仍是 $y=X\beta+\varepsilon$ 的形式，最小二乘公式照常适用。

## [choice] 难度1
线性回归模型 $y=X\beta+\varepsilon$ 中，最小二乘估计 $\hat\beta$ 满足的正规方程是

- (x) $X^{\mathsf T}X\hat\beta=X^{\mathsf T}y$
- ( ) $XX^{\mathsf T}\hat\beta=Xy$
- ( ) $X\hat\beta=y$
- ( ) $X^{\mathsf T}X\hat\beta=y$

### 解析
残差 $y-X\hat\beta$ 要与 $X$ 的每一列正交：$X^{\mathsf T}(y-X\hat\beta)=0$，即 $X^{\mathsf T}X\hat\beta=X^{\mathsf T}y$。$X\hat\beta=y$ 是 $n$ 个方程、$p$ 个未知数的超定方程组，一般无解，最小二乘正是为此而设。另外两个式子连矩阵的阶数都对不上。

## [fill] 难度2
一元线性回归中，$\bar x=2$，$\bar y=5$，$S_{xx}=10$，$S_{xy}=15$。回归直线的截距 $\hat\beta_0=$ ____

= 2

### 解析
$\hat\beta_1=\frac{S_{xy}}{S_{xx}}=1.5$，$\hat\beta_0=\bar y-\hat\beta_1\bar x=5-1.5\times2=2$。回归直线总经过点 $(\bar x,\bar y)$。

## [fill] 难度2
用 $n=12$ 组数据拟合一元线性回归，残差平方和 $SSE=25$。$\sigma^2$ 的无偏估计值为 ____

= 2.5

### 解析
一元回归有两个系数，$\hat\sigma^2=\frac{SSE}{n-2}=\frac{25}{10}=2.5$。除以 $12$ 或 $11$ 都会低估 $\sigma^2$。

## [choice] 难度2
在 Gauss–Markov 条件下，最小二乘估计 $\hat\beta$ 的协方差矩阵是

- ( ) $\sigma^2X^{\mathsf T}X$
- (x) $\sigma^2(X^{\mathsf T}X)^{-1}$
- ( ) $\sigma^2(XX^{\mathsf T})^{-1}$
- ( ) $\sigma^2I_p$

### 解析
$\hat\beta=\beta+(X^{\mathsf T}X)^{-1}X^{\mathsf T}\varepsilon$，所以 $\operatorname{Cov}(\hat\beta)=(X^{\mathsf T}X)^{-1}X^{\mathsf T}(\sigma^2I)X(X^{\mathsf T}X)^{-1}=\sigma^2(X^{\mathsf T}X)^{-1}$。$X^{\mathsf T}X$ 越“大”（数据越多、自变量越分散），估计的方差越小，所以出现的是逆矩阵。$XX^{\mathsf T}$ 是 $n\times n$ 矩阵，$n>p$ 时不可逆。

## [choice] 难度3
用 $n=18$ 组数据拟合一元线性回归，得 $\hat\beta_1=2.4$，$\hat\sigma^2=4$，$S_{xx}=25$。检验 $H_0:\beta_1=0$ 的 $t$ 统计量的值和自由度是

- (x) $t=6.0$，自由度 $16$
- ( ) $t=6.0$，自由度 $17$
- ( ) $t=3.0$，自由度 $16$
- ( ) $t=1.2$，自由度 $16$

### 解析
斜率的标准误是 $\frac{\hat\sigma}{\sqrt{S_{xx}}}=\frac25=0.4$，$t=\frac{2.4}{0.4}=6.0$，自由度 $n-2=16$。自由度 $17$ 是按 $n-1$ 算的；$t=3.0$ 是把 $\hat\sigma^2=4$ 当成了 $\hat\sigma$；$t=1.2$ 是只除以 $\hat\sigma$，漏了 $\sqrt{S_{xx}}$。

## [multi] 难度3
关于 Gauss–Markov 定理，下列说法正确的有

- (x) 定理不要求误差服从正态分布
- (x) 定理的结论是：在所有线性无偏估计中，最小二乘估计的方差最小
- ( ) 定理的结论是：在所有无偏估计（包括非线性的）中，最小二乘估计的方差最小
- ( ) 各误差 $\varepsilon_i$ 的方差互不相等时，定理的结论仍然成立

### 解析
定理的条件是误差期望为零、方差相等、互不相关，不涉及分布的形状。结论限定在线性无偏估计的范围内；不加“线性”二字就超出了定理的保证。方差不相等时，普通最小二乘估计仍无偏，但一般不再是方差最小的线性无偏估计，应按方差的倒数加权。

## [choice] 难度3
线性回归中 $n=10$，设计矩阵 $X$ 有 $p=3$ 列且列满秩，$H=X(X^{\mathsf T}X)^{-1}X^{\mathsf T}$。则 $\operatorname{tr}(I_{10}-H)$ 等于

- ( ) $3$
- (x) $7$
- ( ) $10$
- ( ) $13$

### 解析
$\operatorname{tr}H=\operatorname{tr}\left((X^{\mathsf T}X)^{-1}X^{\mathsf T}X\right)=\operatorname{tr}I_3=3$，所以 $\operatorname{tr}(I-H)=10-3=7$。这就是残差的自由度 $n-p$，也是 $E(SSE)=(n-p)\sigma^2$ 中的系数。

## [fill] 难度3
用 $n=22$ 组数据拟合一元线性回归，$SST=120$，决定系数 $R^2=0.75$。检验回归方程显著性的 $F$ 统计量的值为 ____

= 60

### 解析
$SSR=0.75\times120=90$，$SSE=30$。$F=\frac{SSR/1}{SSE/(n-2)}=\frac{90}{30/20}=60$。也可以直接用 $F=\frac{R^2}{1-R^2}(n-2)=3\times20$。

## [tf] 难度3
在含截距的一元线性回归中，检验 $H_0:\beta_1=0$ 的 $F$ 统计量等于相应 $t$ 统计量的平方。

= 对

### 解析
$SSR=\hat\beta_1^2S_{xx}$，所以 $F=\frac{SSR}{SSE/(n-2)}=\frac{\hat\beta_1^2S_{xx}}{\hat\sigma^2}=\left(\frac{\hat\beta_1}{\hat\sigma/\sqrt{S_{xx}}}\right)^2=t^2$。分布上也吻合：$t(n-2)$ 变量的平方服从 $F(1,n-2)$。所以一元回归里两个检验完全等价；自变量多于一个时，$F$ 检验针对全体系数，与单个系数的 $t$ 检验不再是一回事。

## [choice] 难度4
一元线性回归 $y_i=\beta_0+\beta_1x_i+\varepsilon_i$ 满足 Gauss–Markov 条件，三个观测点为 $x=-1,\ 0,\ 1$。用 $\hat\beta_0+2\hat\beta_1$ 估计 $x=2$ 处的平均响应 $\beta_0+2\beta_1$，它的方差是

- ( ) $\dfrac{\sigma^2}{3}$
- ( ) $\dfrac{5\sigma^2}{6}$
- ( ) $\dfrac{4\sigma^2}{3}$
- (x) $\dfrac{7\sigma^2}{3}$

### 解析
$X^{\mathsf T}X=\begin{pmatrix}3&0\\0&2\end{pmatrix}$，所以 $\operatorname{Var}\hat\beta_0=\frac{\sigma^2}{3}$，$\operatorname{Var}\hat\beta_1=\frac{\sigma^2}{2}$，两者不相关。于是 $\operatorname{Var}(\hat\beta_0+2\hat\beta_1)=\frac{\sigma^2}{3}+4\cdot\frac{\sigma^2}{2}=\frac{7\sigma^2}{3}$。$\frac{\sigma^2}{3}$ 只算了截距的方差；$\frac{5\sigma^2}{6}$ 忘了乘系数 $2$ 的平方；$\frac{4\sigma^2}{3}$ 只乘了 $2$ 没有平方。在数据范围（$[-1,1]$）之外的 $x=2$ 处，方差是中心处的 $7$ 倍：外推的不确定性增长得很快。

## [open] 难度4
设一元线性回归 $y_i=\beta_0+\beta_1x_i+\varepsilon_i$ 满足 Gauss–Markov 条件，$S_{xx}>0$。不用矩阵，直接证明：在 $\beta_1$ 的所有线性无偏估计 $\sum a_iy_i$ 中，最小二乘估计 $\hat\beta_1=\dfrac{S_{xy}}{S_{xx}}$ 的方差最小。

### 解析
**无偏的条件。** $E\sum a_iy_i=\beta_0\sum a_i+\beta_1\sum a_ix_i$。要它对一切 $\beta_0,\beta_1$ 都等于 $\beta_1$，当且仅当

$$\sum a_i=0,\qquad\sum a_ix_i=1.$$

**方差。** 各 $y_i$ 互不相关、方差为 $\sigma^2$，所以 $\operatorname{Var}\sum a_iy_i=\sigma^2\sum a_i^2$。问题变成：在上面两个约束下使 $\sum a_i^2$ 最小。

**用 Cauchy–Schwarz 不等式。** 由 $\sum a_i=0$，

$$1=\sum a_ix_i=\sum a_i(x_i-\bar x)\le\sqrt{\sum a_i^2}\cdot\sqrt{\sum(x_i-\bar x)^2}=\sqrt{\sum a_i^2}\cdot\sqrt{S_{xx}}.$$

所以 $\sum a_i^2\ge\frac{1}{S_{xx}}$，任何线性无偏估计的方差不小于 $\frac{\sigma^2}{S_{xx}}$。等号成立当且仅当 $a_i$ 与 $x_i-\bar x$ 成比例；结合 $\sum a_ix_i=1$ 得 $a_i=\frac{x_i-\bar x}{S_{xx}}$。

**这正是最小二乘估计。** $\hat\beta_1=\frac{S_{xy}}{S_{xx}}=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{S_{xx}}=\sum\frac{x_i-\bar x}{S_{xx}}y_i$（因为 $\sum(x_i-\bar x)\bar y=0$），系数恰为上面的 $a_i$。它满足两个约束，方差为 $\frac{\sigma^2}{S_{xx}}$，达到下界。

## [open] 难度5
设线性回归模型 $y=X\beta+\varepsilon$ 满足 Gauss–Markov 条件，$X$ 为 $n\times p$ 列满秩矩阵，$H=X(X^{\mathsf T}X)^{-1}X^{\mathsf T}$。证明：

(1) $H$ 对称、幂等，且 $\operatorname{tr}H=p$；
(2) 残差向量 $e=(I-H)\varepsilon$；
(3) 对任意 $n$ 阶对称矩阵 $A$，$E\left(\varepsilon^{\mathsf T}A\varepsilon\right)=\sigma^2\operatorname{tr}A$；
(4) $E(SSE)=(n-p)\sigma^2$。

### 解析
**(1)** $X^{\mathsf T}X$ 对称，其逆也对称，所以 $H^{\mathsf T}=X\left[(X^{\mathsf T}X)^{-1}\right]^{\mathsf T}X^{\mathsf T}=H$。

$$H^2=X(X^{\mathsf T}X)^{-1}\underbrace{X^{\mathsf T}X(X^{\mathsf T}X)^{-1}}_{I_p}X^{\mathsf T}=H.$$

利用 $\operatorname{tr}(AB)=\operatorname{tr}(BA)$：$\operatorname{tr}H=\operatorname{tr}\left((X^{\mathsf T}X)^{-1}X^{\mathsf T}X\right)=\operatorname{tr}I_p=p$。

**(2)** $HX=X(X^{\mathsf T}X)^{-1}X^{\mathsf T}X=X$，所以 $(I-H)X=0$。于是

$$e=y-Hy=(I-H)(X\beta+\varepsilon)=(I-H)\varepsilon.$$

**(3)** $\varepsilon^{\mathsf T}A\varepsilon=\sum_{i,j}a_{ij}\varepsilon_i\varepsilon_j$。由 $E\varepsilon=0$、$\operatorname{Cov}(\varepsilon)=\sigma^2I$ 知 $E(\varepsilon_i\varepsilon_j)$ 在 $i=j$ 时为 $\sigma^2$，$i\ne j$ 时为 $0$。所以

$$E\left(\varepsilon^{\mathsf T}A\varepsilon\right)=\sum_{i}a_{ii}\sigma^2=\sigma^2\operatorname{tr}A.$$

**(4)** 由 (1)，$I-H$ 也对称且幂等：$(I-H)^2=I-2H+H^2=I-H$。由 (2)，

$$SSE=e^{\mathsf T}e=\varepsilon^{\mathsf T}(I-H)^{\mathsf T}(I-H)\varepsilon=\varepsilon^{\mathsf T}(I-H)\varepsilon.$$

再由 (3) 和 (1)，

$$E(SSE)=\sigma^2\operatorname{tr}(I-H)=\sigma^2(n-p).$$

整个证明没有用到正态假设，所以 $\hat\sigma^2=\frac{SSE}{n-p}$ 的无偏性只需要 Gauss–Markov 条件。取 $p=1$、$X$ 为全 $1$ 的列向量，$H$ 的每个元素都是 $\frac1n$，$SSE=\sum(y_i-\bar y)^2$，结论就是 $ES^2=\sigma^2$。
