---
id: u-prob-condexp
summary: 条件期望 $E(Y\mid X)$ 是 $X$ 的函数；掌握全期望公式与全方差公式，理解它是均方意义下的最佳预测。
---

# 直觉

已知一个人身高 $180$ 厘米，让你猜他的体重，最自然的答案是“所有身高 $180$ 厘米的人的平均体重”。这个平均值就是条件期望 $E(Y\mid X=180)$。换一个身高，答案也跟着变，所以它是身高 $x$ 的函数；把 $x$ 换成随机的身高 $X$，就得到一个随机变量 $E(Y\mid X)$。

条件期望的第一个用处是“分情况求平均”。全年级的平均分等于各班平均分按人数加权的平均；同样，$Y$ 的期望等于“先固定 $X$ 求平均，再对 $X$ 求平均”，即 $EY=E[E(Y\mid X)]$。许多直接算很麻烦的期望，一取条件就变得简单。比如先掷一颗骰子得到点数 $N$，再掷 $N$ 枚硬币，问正面数的期望：给定 $N=n$ 时期望显然是 $\frac n2$，再对 $N$ 平均，得 $\frac12EN=\frac74$，完全不用求正面数的分布。

第二个用处是预测。如果只能用 $X$ 的函数去猜 $Y$，并希望平均平方误差最小，那么最好的猜法恰好就是 $E(Y\mid X)$。回归分析、滤波、机器学习里的“回归函数”，说的都是这个对象。

# 讲解

## 条件期望的定义

设 $(X,Y)$ 是二维随机变量，$E|Y|<\infty$。

- 离散型：$E(Y\mid X=x)=\sum_yy\,P(Y=y\mid X=x)$；
- 连续型：$E(Y\mid X=x)=\int_{-\infty}^{+\infty}y\,f_{Y\mid X}(y\mid x)\,\dd y$。

也就是用条件分布代替原分布求期望。它是 $x$ 的函数，记作 $g(x)=E(Y\mid X=x)$，称为 $Y$ 关于 $X$ 的**回归函数**。把 $X$ 代入 $g$ 得到的随机变量

$$E(Y\mid X)=g(X)$$

称为 $Y$ 关于 $X$ 的**条件期望**。务必区分：$E(Y\mid X=x)$ 是一个数（依赖于 $x$），$E(Y\mid X)$ 是一个随机变量（$X$ 的函数），$EY$ 是一个常数。

对 $Y$ 的函数同样有 $E[h(Y)\mid X=x]=\int h(y)f_{Y\mid X}(y\mid x)\,\dd y$。

## 基本性质

1. **线性性**：$E(aY_1+bY_2\mid X)=aE(Y_1\mid X)+bE(Y_2\mid X)$；
2. **已知量可以提出**：$E[h(X)Y\mid X]=h(X)\,E(Y\mid X)$。给定 $X$ 后，$h(X)$ 就是常数；
3. **独立时退化**：若 $X$、$Y$ 独立，则 $E(Y\mid X)=EY$；
4. **全期望公式**（重期望公式）：$E\left[E(Y\mid X)\right]=EY$；
5. **塔性质**：$E\left[E(Y\mid X,Z)\mid X\right]=E(Y\mid X)$。

全期望公式的证明（连续型）：

$$E[g(X)]=\int g(x)f_X(x)\,\dd x=\iint y\,f_{Y\mid X}(y\mid x)f_X(x)\,\dd y\,\dd x=\iint y\,f(x,y)\,\dd x\,\dd y=EY.$$

$X$ 是离散型时它写成 $EY=\sum_iE(Y\mid X=x_i)P(X=x_i)$；更一般地，对样本空间的一个划分 $A_1,A_2,\dots$ 有 $EY=\sum_iE(Y\mid A_i)P(A_i)$。取 $Y$ 为事件 $B$ 的指示变量，就回到全概率公式。

## 条件方差与全方差公式

**条件方差**定义为

$$\operatorname{Var}(Y\mid X)=E\left[\left(Y-E(Y\mid X)\right)^2\mid X\right]=E(Y^2\mid X)-\left[E(Y\mid X)\right]^2.$$

**全方差公式**：

$$\operatorname{Var}Y=E\left[\operatorname{Var}(Y\mid X)\right]+\operatorname{Var}\left[E(Y\mid X)\right].$$

第一项是“给定 $X$ 后 $Y$ 仍有的波动”的平均（组内方差），第二项是“条件均值随 $X$ 变化”造成的波动（组间方差）。两项都非负，所以 $\operatorname{Var}[E(Y\mid X)]\le\operatorname{Var}Y$：取条件期望是一种“平滑”，方差只会变小。

## 条件期望是最佳预测

**定理**　设 $EY^2<\infty$。对任意函数 $h$（使 $E\,h(X)^2<\infty$），

$$E\left(Y-h(X)\right)^2\ge E\left(Y-E(Y\mid X)\right)^2,$$

等号当且仅当 $h(X)=E(Y\mid X)$（以概率 $1$）时成立。

证明：记 $g(X)=E(Y\mid X)$，把误差拆成 $Y-h(X)=\left(Y-g(X)\right)+\left(g(X)-h(X)\right)$。平方展开后的交叉项为零，因为先对 $X$ 取条件，

$$E\left[\left(Y-g(X)\right)\left(g(X)-h(X)\right)\right]=E\left\{\left(g(X)-h(X)\right)E\left[Y-g(X)\mid X\right]\right\}=0.$$

所以 $E(Y-h(X))^2=E(Y-g(X))^2+E(g(X)-h(X))^2$，第二项非负。

证明中用到的事实 $E\left[\left(Y-E(Y\mid X)\right)h(X)\right]=0$ 称为**正交性**：预测误差与 $X$ 的任何函数都不相关。几何上，$E(Y\mid X)$ 是 $Y$ 向“$X$ 的所有函数”这个空间的正交投影。

一般情况下回归函数 $g(x)$ 不是线性的，它比最佳线性预测 $a+bX$ 更好。但若 $(X,Y)$ 服从二维正态分布 $N(\mu_1,\mu_2,\sigma_1^2,\sigma_2^2,\rho)$，则

$$E(Y\mid X)=\mu_2+\rho\frac{\sigma_2}{\sigma_1}(X-\mu_1),\qquad\operatorname{Var}(Y\mid X)=\sigma_2^2(1-\rho^2),$$

回归函数恰好是直线，条件方差是常数。这是线性回归模型的原型。

## 两个常用技巧

**随机个随机变量之和。** 设 $X_1,X_2,\dots$ 独立同分布，$N$ 取非负整数值且与它们独立，$S=\sum_{i=1}^NX_i$。对 $N$ 取条件：$E(S\mid N)=N\cdot EX_1$，$\operatorname{Var}(S\mid N)=N\operatorname{Var}X_1$，于是

$$ES=EN\cdot EX_1,\qquad\operatorname{Var}S=EN\cdot\operatorname{Var}X_1+\operatorname{Var}N\cdot(EX_1)^2.$$

**一步分析法。** 对一个逐步进行的随机过程，按“第一步发生了什么”取条件，常常能得到关于所求期望的方程（例 3）。

# 例题

## 例 1：由联合密度求条件期望

设 $(X,Y)$ 的联合密度为 $f(x,y)=e^{-y}$（$0<x<y$）。求 $E(X\mid Y)$ 和 $E(Y\mid X)$，并用全期望公式和全方差公式验证 $EY=2$、$\operatorname{Var}Y=2$。

### 解

边缘密度为 $f_X(x)=e^{-x}$（$x>0$），$f_Y(y)=ye^{-y}$（$y>0$）。

**$E(X\mid Y)$。** $f_{X\mid Y}(x\mid y)=\frac{e^{-y}}{ye^{-y}}=\frac1y$（$0<x<y$），给定 $Y=y$ 时 $X\sim U(0,y)$，所以 $E(X\mid Y=y)=\frac y2$，即 $E(X\mid Y)=\frac Y2$。

**$E(Y\mid X)$。** $f_{Y\mid X}(y\mid x)=\frac{e^{-y}}{e^{-x}}=e^{-(y-x)}$（$y>x$），给定 $X=x$ 时 $Y-x\sim Exp(1)$，所以 $E(Y\mid X=x)=x+1$，$\operatorname{Var}(Y\mid X=x)=1$，即

$$E(Y\mid X)=X+1,\qquad\operatorname{Var}(Y\mid X)=1.$$

**验证。** $X\sim Exp(1)$，$EX=1$，$\operatorname{Var}X=1$。于是

$$EY=E[X+1]=2,\qquad\operatorname{Var}Y=E[1]+\operatorname{Var}(X+1)=1+1=2.$$

这与 $Y\sim\Gamma(2,1)$ 的期望 $\frac\alpha\lambda=2$、方差 $\frac{\alpha}{\lambda^2}=2$ 一致。

## 例 2：随机和

某商店一天的顾客数 $N\sim P(50)$，每位顾客的消费额（元）独立同分布，期望为 $40$，标准差为 $30$，且与 $N$ 独立。求一天营业额 $S$ 的期望和标准差。

### 解

泊松分布的期望和方差都是 $50$。由随机和公式，

$$ES=EN\cdot EX_1=50\times40=2000,$$

$$\operatorname{Var}S=EN\cdot\operatorname{Var}X_1+\operatorname{Var}N\cdot(EX_1)^2=50\times900+50\times1600=125000.$$

标准差为 $\sqrt{125000}\approx353.6$ 元。方差的两项分别来自“每人花多少不确定”和“来多少人不确定”；如果只算第一项，标准差会被低估成 $\sqrt{45000}\approx212$ 元。

## 例 3：一步分析法

反复掷一枚均匀硬币，直到连续出现两次正面为止。求所需投掷次数的期望。

### 解

设所求期望为 $m$。按开头的结果分三种情况取条件：

- 第一次是反面（概率 $\frac12$）：白掷了 $1$ 次，一切重新开始，条件期望为 $1+m$；
- 第一次正面、第二次反面（概率 $\frac14$）：白掷了 $2$ 次，重新开始，条件期望为 $2+m$；
- 前两次都是正面（概率 $\frac14$）：共掷 $2$ 次结束。

由全期望公式，

$$m=\frac12(1+m)+\frac14(2+m)+\frac14\cdot2=\frac32+\frac34m,$$

解得 $m=6$。“重新开始”之所以成立，是因为各次投掷独立，失败之后的过程与原过程有相同的概率规律。

# 易错点

- 把 $E(Y\mid X)$ 当成常数。它是 $X$ 的函数，是随机变量；只有 $E(Y\mid X=x)$ 才是（依赖 $x$ 的）数。
- 全方差公式漏掉一项，写成 $\operatorname{Var}Y=E[\operatorname{Var}(Y\mid X)]$。条件均值本身的波动 $\operatorname{Var}[E(Y\mid X)]$ 不能丢。
- 随机和的方差只写 $EN\cdot\operatorname{Var}X_1$，漏掉 $\operatorname{Var}N\cdot(EX_1)^2$；或者把 $S$ 当成 $N\cdot X_1$（那是同一个 $X_1$ 重复 $N$ 次，不是 $N$ 个独立变量之和）。
- 认为 $E(Y\mid X)=EY$ 就说明 $X$、$Y$ 独立。这只说明 $X$ 对预测 $Y$ 的**均值**没有帮助，$Y$ 的波动大小仍可以依赖 $X$。
- 提出“已知量”时提错：$E(XY\mid X)=X\,E(Y\mid X)$，不是 $EX\cdot E(Y\mid X)$。

# 题库

## [tf] 难度1
$E(Y\mid X=x)$ 是一个依赖于 $x$ 的数，而 $E(Y\mid X)$ 是 $X$ 的函数，因而是一个随机变量。

= 对

### 解析
这正是定义：先对每个 $x$ 算出条件分布下的期望 $g(x)=E(Y\mid X=x)$，再把随机变量 $X$ 代入，$E(Y\mid X)=g(X)$。例如 $E(Y\mid X=x)=x+1$ 时，$E(Y\mid X)=X+1$。

## [choice] 难度2
设 $X$ 与 $Y$ 相互独立，期望都存在。则 $E(XY\mid X)$ 等于

- ( ) $EX\cdot EY$
- (x) $X\cdot EY$
- ( ) $XY$
- ( ) $EX\cdot Y$

### 解析
给定 $X$ 时 $X$ 是已知量，可以提出：$E(XY\mid X)=X\,E(Y\mid X)$。又因 $X$、$Y$ 独立，$E(Y\mid X)=EY$。所以结果是 $X\cdot EY$，它仍是随机变量。$EX\cdot EY$ 是无条件期望 $E(XY)$，正是 $X\cdot EY$ 再取一次期望的结果。

## [fill] 难度2
先掷一颗均匀骰子，得到点数 $N$；再掷 $N$ 枚均匀硬币，记正面数为 $Y$。则 $EY=$ ____

= 7/4

### 解析
给定 $N=n$ 时 $Y\sim B\left(n,\frac12\right)$，$E(Y\mid N)=\frac N2$。由全期望公式，$EY=\frac12EN=\frac12\times\frac72=\frac74$。

## [fill] 难度3
先掷一颗均匀骰子，得到点数 $N$（已知 $\operatorname{Var}N=\frac{35}{12}$）；再掷 $N$ 枚均匀硬币，记正面数为 $Y$。则 $\operatorname{Var}Y=$ ____

= 77/48

### 解析
给定 $N$ 时 $Y\sim B\left(N,\frac12\right)$：$E(Y\mid N)=\frac N2$，$\operatorname{Var}(Y\mid N)=\frac N4$。由全方差公式，

$$\operatorname{Var}Y=E\left[\frac N4\right]+\operatorname{Var}\left[\frac N2\right]=\frac14\cdot\frac72+\frac14\cdot\frac{35}{12}=\frac{42}{48}+\frac{35}{48}=\frac{77}{48}.$$

只算第一项会得到 $\frac78$，漏掉了“$N$ 不确定”带来的波动。

## [multi] 难度3
设 $EY^2<\infty$。下列等式或不等式中，对任意随机变量 $X$ 都成立的有

- (x) $E\left[E(Y\mid X)\right]=EY$
- (x) $E\left[g(X)Y\mid X\right]=g(X)\,E(Y\mid X)$
- (x) $\operatorname{Var}Y\ge\operatorname{Var}\left[E(Y\mid X)\right]$
- ( ) $\operatorname{Var}Y=E\left[\operatorname{Var}(Y\mid X)\right]$

### 解析
$E\left[E(Y\mid X)\right]=EY$ 是全期望公式，$E\left[g(X)Y\mid X\right]=g(X)\,E(Y\mid X)$ 是“已知量可提出”。由全方差公式 $\operatorname{Var}Y=E[\operatorname{Var}(Y\mid X)]+\operatorname{Var}[E(Y\mid X)]$，两项都非负，所以 $\operatorname{Var}Y\ge\operatorname{Var}[E(Y\mid X)]$ 成立；而等式 $\operatorname{Var}Y=E[\operatorname{Var}(Y\mid X)]$ 漏掉了 $\operatorname{Var}[E(Y\mid X)]$，只有当条件期望（以概率 $1$）是常数时才成立。

## [tf] 难度3
若 $E(Y\mid X)=EY$（即条件期望是常数），则 $X$ 与 $Y$ 相互独立。

= 错

### 解析
反例：$X\sim N(0,1)$，$\varepsilon$ 以概率各 $\frac12$ 取 $\pm1$ 且与 $X$ 独立，令 $Y=\varepsilon X$。则 $E(Y\mid X)=X\cdot E\varepsilon=0=EY$；但 $|Y|=|X|$，$Y$ 的大小完全由 $X$ 决定，不独立。$E(Y\mid X)=EY$ 介于“不相关”与“独立”之间：独立 $\Rightarrow$ 条件期望为常数 $\Rightarrow$ 不相关，两个箭头都不可逆。

## [choice] 难度4
一名矿工被困在有三扇门的矿井里。第一扇门通向一条隧道，走 $2$ 小时可到达安全区；第二扇门通向的隧道走 $3$ 小时后回到原地；第三扇门通向的隧道走 $5$ 小时后回到原地。矿工每次都等可能地从三扇门中任选一扇（不记得以前选过什么）。他到达安全区所需时间的期望是

- ( ) $\dfrac{10}{3}$ 小时
- ( ) $6$ 小时
- (x) $10$ 小时
- ( ) $15$ 小时

### 解析
设期望为 $m$，对第一次的选择取条件。选第一扇门：用时 $2$；选第二扇门：花 $3$ 小时后回到原地，之后的期望仍是 $m$，共 $3+m$；选第三扇门：$5+m$。由全期望公式，

$$m=\frac13\cdot2+\frac13(3+m)+\frac13(5+m)=\frac{10}{3}+\frac23m,$$

解得 $m=10$。$\frac{10}{3}$ 只是三段时间的平均，忽略了回到原地后还要继续走。

## [open] 难度4
设 $EY^2<\infty$。证明全方差公式：

$$\operatorname{Var}Y=E\left[\operatorname{Var}(Y\mid X)\right]+\operatorname{Var}\left[E(Y\mid X)\right].$$

### 解析
记 $g(X)=E(Y\mid X)$。由全期望公式，$E\,g(X)=EY$。

**第一项。** 条件方差 $\operatorname{Var}(Y\mid X)=E(Y^2\mid X)-g(X)^2$。取期望并对 $Y^2$ 用全期望公式：

$$E\left[\operatorname{Var}(Y\mid X)\right]=E\left[E(Y^2\mid X)\right]-E\left[g(X)^2\right]=E(Y^2)-E\left[g(X)^2\right].$$

**第二项。** 按方差的定义，

$$\operatorname{Var}\left[g(X)\right]=E\left[g(X)^2\right]-\left(E\,g(X)\right)^2=E\left[g(X)^2\right]-(EY)^2.$$

**相加。** $E\left[g(X)^2\right]$ 一正一负抵消，

$$E\left[\operatorname{Var}(Y\mid X)\right]+\operatorname{Var}\left[E(Y\mid X)\right]=E(Y^2)-(EY)^2=\operatorname{Var}Y.$$

（$E\,g(X)^2<\infty$ 由 Jensen 不等式 $g(X)^2\le E(Y^2\mid X)$ 保证。）

## [open] 难度5
设 $X$、$Y$ 独立同分布。

(1) 若 $E|X|<\infty$，证明 $E(X\mid X+Y)=\dfrac{X+Y}{2}$。

(2) 若 $X$、$Y$ 都服从 $N(0,1)$，求 $E(X^2\mid X+Y)$。

### 解析
**(1)** 记 $S=X+Y$。因为 $X$、$Y$ 独立同分布，$(X,Y)$ 与 $(Y,X)$ 有相同的联合分布，所以 $(X,S)$ 与 $(Y,S)$ 也有相同的联合分布，从而回归函数相同：$E(X\mid S)=E(Y\mid S)$。另一方面，由线性性和“已知量可提出”，

$$E(X\mid S)+E(Y\mid S)=E(S\mid S)=S.$$

所以 $E(X\mid S)=\frac S2$。

**(2)** 令 $S=X+Y$，$D=X-Y$，先说明 $S$ 与 $D$ 独立。对任意平面区域 $A$，$P((S,D)\in A)$ 等于 $\frac{1}{2\pi}e^{-(x^2+y^2)/2}$ 在 $\{(x,y):(x+y,x-y)\in A\}$ 上的二重积分。作换元 $x=\frac{s+d}{2}$，$y=\frac{s-d}{2}$（Jacobi 行列式的绝对值为 $\frac12$，且 $x^2+y^2=\frac{s^2+d^2}{2}$），它化为 $A$ 上的积分，被积函数为

$$\frac{1}{4\pi}e^{-(s^2+d^2)/4}=\frac{1}{2\sqrt\pi}e^{-s^2/4}\cdot\frac{1}{2\sqrt\pi}e^{-d^2/4}.$$

这就是 $(S,D)$ 的联合密度，它是两个 $N(0,2)$ 密度的乘积，所以 $S$ 与 $D$ 独立，且 $D\sim N(0,2)$。

由 $X=\frac{S+D}{2}$，$X^2=\frac{S^2+2SD+D^2}{4}$。给定 $S$ 时 $S$ 是已知量，$D$ 与 $S$ 独立：

$$E(X^2\mid S)=\frac{S^2}{4}+\frac S2E(D)+\frac{E(D^2)}{4}=\frac{S^2}{4}+0+\frac24=\frac{(X+Y)^2}{4}+\frac12.$$

检验：对它再取期望得 $\frac{ES^2}{4}+\frac12=\frac24+\frac12=1=EX^2$，符合全期望公式。顺带得到 $\operatorname{Var}(X\mid S)=E(X^2\mid S)-\left(\frac S2\right)^2=\frac12$，是与 $S$ 无关的常数，与二维正态分布的条件方差公式 $\sigma^2(1-\rho^2)=1-\frac12$ 一致。
