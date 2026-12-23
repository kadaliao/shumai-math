---
id: u-prob-expect
summary: 期望是概率加权平均，方差度量波动，协方差与相关系数度量线性关联；掌握期望的线性性与常用概率不等式。
---

# 直觉

一个分布包含的信息很多，实际中常常只想要一两个数来概括：这个随机变量“平均”是多少，它围绕平均值“晃动”得多厉害，两个随机变量是不是“同涨同落”。这三个问题的答案分别是期望、方差、协方差。期望的含义是长期平均：一个赌局重复很多次，每局平均赢多少，就是赢钱数的期望。

期望最有用的性质是**线性性**：$E(X+Y)=EX+EY$，而且**不要求 $X$、$Y$ 独立**。这使得我们可以把一个复杂的随机变量拆成许多简单随机变量的和，逐个求期望再相加。例如 $n$ 个人把帽子混在一起再随机各拿一顶，平均有几个人拿到自己的帽子？直接求“恰有 $k$ 人拿对”的概率很麻烦，但用线性性一行就能算出答案是 $1$，与 $n$ 无关。

另一方面，“平均”也会骗人：$E(X^2)$ 不等于 $(EX)^2$，$E(XY)$ 一般不等于 $EX\cdot EY$，相关系数为零也不代表两个变量没有关系。哪些等式无条件成立、哪些需要独立、哪些根本不成立，是这一节要分清的事。

# 讲解

## 期望的定义

- 离散型：若 $\sum_k|x_k|p_k<\infty$，定义 $EX=\sum_k x_kp_k$；
- 连续型：若 $\int_{-\infty}^{+\infty}|x|f(x)\,\dd x<\infty$，定义 $EX=\int_{-\infty}^{+\infty}xf(x)\,\dd x$。

要求**绝对收敛**是因为期望不应依赖于把取值按什么顺序相加，而条件收敛的级数重排后和会改变。不满足条件时称期望不存在。典型例子是 Cauchy 分布 $f(x)=\frac{1}{\pi(1+x^2)}$：密度关于 $0$ 对称，但 $\int|x|f(x)\,\dd x=+\infty$，它没有期望。

## 随机变量函数的期望

**定理**　设 $Y=g(X)$，则（在右边绝对收敛时）

$$E\,g(X)=\sum_k g(x_k)p_k\quad\text{或}\quad E\,g(X)=\int_{-\infty}^{+\infty}g(x)f(x)\,\dd x.$$

二维情形类似：$E\,g(X,Y)=\iint g(x,y)f(x,y)\,\dd x\,\dd y$。这个定理的意义是：求 $g(X)$ 的期望**不必先求 $g(X)$ 的分布**。

## 期望的性质

1. **线性性**：$E(aX+bY+c)=aEX+bEY+c$，对任意（不必独立的）$X,Y$ 成立；
2. **单调性**：若 $X\le Y$，则 $EX\le EY$；特别地 $|EX|\le E|X|$；
3. 若 $X$、$Y$ **独立**，则 $E(XY)=EX\cdot EY$。

事件 $A$ 的指示变量 $\mathbf 1_A$（$A$ 发生时取 $1$，否则取 $0$）满足 $E\mathbf 1_A=P(A)$。把计数型随机变量写成指示变量之和，再用线性性，是求期望的常用技巧。

对非负随机变量还有“尾概率公式”：取非负整数值时 $EX=\sum_{k=1}^\infty P(X\ge k)$；非负连续型时 $EX=\int_0^{+\infty}P(X>t)\,\dd t$。

## 方差

$$\operatorname{Var}X=E(X-EX)^2=E(X^2)-(EX)^2,$$

其算术平方根 $\sigma_X$ 称为标准差（与 $X$ 同单位）。基本性质：

- $\operatorname{Var}(aX+b)=a^2\operatorname{Var}X$；
- $\operatorname{Var}X=0$ 当且仅当 $X$ 以概率 $1$ 等于常数；
- $\operatorname{Var}(X\pm Y)=\operatorname{Var}X+\operatorname{Var}Y\pm2\operatorname{Cov}(X,Y)$。

## 协方差与相关系数

$$\operatorname{Cov}(X,Y)=E\left[(X-EX)(Y-EY)\right]=E(XY)-EX\cdot EY.$$

协方差是对称、双线性的：$\operatorname{Cov}(aX_1+bX_2,Y)=a\operatorname{Cov}(X_1,Y)+b\operatorname{Cov}(X_2,Y)$，且 $\operatorname{Cov}(X,X)=\operatorname{Var}X$。于是对 $n$ 个随机变量，

$$\operatorname{Var}\left(\sum_{i=1}^nX_i\right)=\sum_{i=1}^n\operatorname{Var}X_i+2\sum_{i<j}\operatorname{Cov}(X_i,X_j).$$

协方差的大小依赖于单位，把它标准化就得到**相关系数**（设两个方差都为正）：

$$\rho_{XY}=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}.$$

**定理**　$|\rho_{XY}|\le1$；$|\rho_{XY}|=1$ 当且仅当存在常数 $a\ne0$ 和 $b$ 使 $P(Y=aX+b)=1$。

证明思路：对任意实数 $t$，$0\le\operatorname{Var}(Y-tX)=\operatorname{Var}Y-2t\operatorname{Cov}(X,Y)+t^2\operatorname{Var}X$。右边是关于 $t$ 的非负二次函数，判别式不大于零，即 $\operatorname{Cov}(X,Y)^2\le\operatorname{Var}X\operatorname{Var}Y$。

相关系数度量的是**线性**关联的强度。用 $X$ 的线性函数 $a+bX$ 预测 $Y$，均方误差 $E(Y-a-bX)^2$ 的最小值是 $\operatorname{Var}Y\,(1-\rho^2)$：$|\rho|$ 越接近 $1$，线性预测越准。

## 独立与不相关

$\rho_{XY}=0$ 称为**不相关**，它等价于 $\operatorname{Cov}(X,Y)=0$、$E(XY)=EX\cdot EY$、$\operatorname{Var}(X+Y)=\operatorname{Var}X+\operatorname{Var}Y$。

$$\text{独立}\ \Longrightarrow\ \text{不相关},\qquad\text{不相关}\ \not\Longrightarrow\ \text{独立}.$$

不相关只是“没有线性关系”，$X$ 与 $Y$ 仍可以有很强的非线性关系（例 2）。一个重要的例外：若 $(X,Y)$ 服从二维正态分布 $N(\mu_1,\mu_2,\sigma_1^2,\sigma_2^2,\rho)$，可以算出参数 $\rho$ 恰好是相关系数，这时不相关与独立等价。

## 常用不等式

- **Markov 不等式**：若 $X\ge0$，$a>0$，则 $P(X\ge a)\le\dfrac{EX}{a}$。证明：$a\mathbf 1_{\{X\ge a\}}\le X$，两边取期望。
- **Chebyshev 不等式**：设 $EX=\mu$，$\operatorname{Var}X=\sigma^2$，则对任意 $\varepsilon>0$，$P(|X-\mu|\ge\varepsilon)\le\dfrac{\sigma^2}{\varepsilon^2}$。对 $(X-\mu)^2$ 用 Markov 不等式即得。它不依赖分布的具体形式，所以给出的界通常比较粗。
- **Cauchy–Schwarz 不等式**：$\left[E(XY)\right]^2\le E(X^2)\,E(Y^2)$。
- **Jensen 不等式**：若 $g$ 是凸函数，则 $g(EX)\le E\,g(X)$。例如 $(EX)^2\le E(X^2)$，$E|X|\le\sqrt{E(X^2)}$。

# 例题

## 例 1：指示变量法——帽子配对问题

$n$（$n\ge2$）个人各有一顶帽子，混在一起后每人随机拿一顶（所有 $n!$ 种分法等可能）。记 $X$ 为拿到自己帽子的人数，求 $EX$ 和 $\operatorname{Var}X$。

### 解

令 $X_i=1$ 表示第 $i$ 个人拿到自己的帽子，否则 $X_i=0$，则 $X=X_1+\dots+X_n$。

**期望。** 由对称性 $P(X_i=1)=\frac1n$，所以 $EX_i=\frac1n$。由线性性（$X_i$ 之间并不独立，但不影响），

$$EX=n\cdot\frac1n=1.$$

**方差。** $\operatorname{Var}X_i=\frac1n\left(1-\frac1n\right)=\frac{n-1}{n^2}$。对 $i\ne j$，$X_iX_j=1$ 表示两人都拿对，$E(X_iX_j)=\frac1n\cdot\frac1{n-1}$，所以

$$\operatorname{Cov}(X_i,X_j)=\frac{1}{n(n-1)}-\frac1{n^2}=\frac{1}{n^2(n-1)}.$$

共有 $\frac{n(n-1)}{2}$ 对 $i<j$，于是

$$\operatorname{Var}X=n\cdot\frac{n-1}{n^2}+2\cdot\frac{n(n-1)}{2}\cdot\frac{1}{n^2(n-1)}=\frac{n-1}{n}+\frac1n=1.$$

期望和方差都是 $1$，与 $n$ 无关。

## 例 2：不相关但不独立

设 $X\sim U(-1,1)$，$Y=X^2$。证明 $X$ 与 $Y$ 不相关，但不独立。

### 解

**不相关。** $X$ 的密度 $\frac12$ 关于 $0$ 对称，奇函数的期望为零：$EX=0$，$E(XY)=E(X^3)=\int_{-1}^1\frac{x^3}{2}\,\dd x=0$。所以 $\operatorname{Cov}(X,Y)=E(XY)-EX\cdot EY=0$。

**不独立。** $Y$ 完全由 $X$ 决定，直观上当然不独立。严格验证：取事件 $\left\{X>\frac12\right\}$ 和 $\left\{Y<\frac14\right\}=\left\{|X|<\frac12\right\}$，它们不能同时发生，$P\left(X>\frac12,Y<\frac14\right)=0$；但 $P\left(X>\frac12\right)P\left(Y<\frac14\right)=\frac14\cdot\frac12=\frac18\ne0$。

$Y=X^2$ 是完全确定的函数关系，相关系数却是 $0$：相关系数只能察觉线性趋势，抛物线左右对称，线性趋势正好抵消。

## 例 3：由联合密度求相关系数

设 $(X,Y)$ 的联合密度为 $f(x,y)=x+y$（$0<x<1$，$0<y<1$）。求 $\rho_{XY}$。

### 解

密度关于 $x$、$y$ 对称，$X$ 与 $Y$ 同分布，只需算 $X$ 的各阶矩。$X$ 的边缘密度是 $f_X(x)=\int_0^1(x+y)\,\dd y=x+\frac12$。

$$EX=\int_0^1x\left(x+\tfrac12\right)\dd x=\frac13+\frac14=\frac7{12},\qquad E(X^2)=\int_0^1x^2\left(x+\tfrac12\right)\dd x=\frac14+\frac16=\frac5{12}.$$

$$\operatorname{Var}X=\frac5{12}-\frac{49}{144}=\frac{11}{144}.$$

$$E(XY)=\int_0^1\int_0^1xy(x+y)\,\dd x\,\dd y=\frac13\cdot\frac12+\frac12\cdot\frac13=\frac13.$$

所以 $\operatorname{Cov}(X,Y)=\frac13-\frac{49}{144}=-\frac1{144}$，

$$\rho_{XY}=\frac{-1/144}{11/144}=-\frac1{11}.$$

相关系数为负但很接近零：$X$ 大时 $Y$ 略微偏小。

# 易错点

- 不检查期望是否存在。Cauchy 分布关于 $0$ 对称，但期望不存在，更不能说“期望是 $0$”。
- 混淆哪些公式需要独立。$E(X+Y)=EX+EY$ 无条件成立；$E(XY)=EX\cdot EY$ 和 $\operatorname{Var}(X+Y)=\operatorname{Var}X+\operatorname{Var}Y$ 需要独立（或至少不相关）。
- 方差的运算写错：$\operatorname{Var}(aX)=a^2\operatorname{Var}X$ 而不是 $a\operatorname{Var}X$；独立时 $\operatorname{Var}(X-Y)=\operatorname{Var}X+\operatorname{Var}Y$，是相加而不是相减。
- 把期望“代进”非线性函数：一般 $E\,g(X)\ne g(EX)$，例如 $E\left(\frac1X\right)\ne\frac1{EX}$，$E(X^2)\ne(EX)^2$。
- 把“不相关”读成“没有关系”。$\rho=0$ 只说明没有线性关系；只有在二维正态等特殊情形下才等价于独立。

# 题库

## [tf] 难度1
若 $\operatorname{Cov}(X,Y)=0$，则 $X$ 与 $Y$ 相互独立。

= 错

### 解析
协方差为零只是不相关。例如 $X\sim U(-1,1)$，$Y=X^2$，则 $\operatorname{Cov}(X,Y)=E(X^3)-EX\cdot E(X^2)=0$，但 $Y$ 由 $X$ 完全决定，不独立。反方向“独立推出协方差为零”才是对的。

## [fill] 难度2
已知 $\operatorname{Var}X=4$，$\operatorname{Var}Y=9$，相关系数 $\rho_{XY}=-\frac12$，则 $\operatorname{Var}(2X-Y)=$ ____

= 37

### 解析
$\operatorname{Cov}(X,Y)=\rho\sigma_X\sigma_Y=-\frac12\times2\times3=-3$。于是 $\operatorname{Var}(2X-Y)=4\operatorname{Var}X+\operatorname{Var}Y-2\cdot2\operatorname{Cov}(X,Y)=16+9+12=37$。常见错误是把交叉项的符号弄反得到 $13$，或者忘了交叉项得到 $25$。

## [choice] 难度2
设随机变量 $X$ 的密度为 $f(x)=2x$（$0<x<1$），其余地方为 $0$。则 $\operatorname{Var}X$ 等于

- (x) $\dfrac1{18}$
- ( ) $\dfrac1{12}$
- ( ) $\dfrac12$
- ( ) $\dfrac23$

### 解析
$EX=\int_0^12x^2\,\dd x=\frac23$，$E(X^2)=\int_0^12x^3\,\dd x=\frac12$，所以 $\operatorname{Var}X=\frac12-\frac49=\frac1{18}$。$\frac23$ 是期望，$\frac12$ 是 $E(X^2)$（忘了减去期望的平方），$\frac1{12}$ 是 $U(0,1)$ 的方差。

## [fill] 难度3
把 $3$ 个球独立地、等可能地放入 $3$ 个盒子，则空盒个数的期望是 ____

= 8/9

### 解析
设 $X_i$ 是第 $i$ 个盒子为空的指示变量。每个球不落入该盒的概率是 $\frac23$，所以 $EX_i=\left(\frac23\right)^3=\frac8{27}$。由线性性，空盒数的期望为 $3\times\frac8{27}=\frac89$。三个指示变量并不独立，但线性性不需要独立。

## [choice] 难度3
已知随机变量 $X$ 的期望为 $50$，方差为 $25$，分布未知。仅由 Chebyshev 不等式可以断定 $P(40<X<60)$

- (x) 不小于 $\dfrac34$
- ( ) 不大于 $\dfrac14$
- ( ) 不大于 $\dfrac34$
- ( ) 约等于 $0.9545$

### 解析
$P(|X-50|\ge10)\le\frac{25}{10^2}=\frac14$，所以 $P(40<X<60)=1-P(|X-50|\ge10)\ge\frac34$。$\frac14$ 是区间**外**概率的上界，不是区间内概率的上界；“不大于 $\frac34$”把不等号的方向弄反了（这个概率完全可以等于 $1$）；$0.9545$ 是假设 $X$ 服从正态分布时的值，而题目没有给出分布。

## [multi] 难度3
设 $X$、$Y$ 的方差都存在且为正。下列说法中正确的有

- (x) 若 $X$ 与 $Y$ 独立，则 $\operatorname{Var}(X-Y)=\operatorname{Var}X+\operatorname{Var}Y$
- (x) $|\rho_{XY}|=1$ 当且仅当存在常数 $a\ne0$、$b$ 使 $P(Y=aX+b)=1$
- (x) 若 $(X,Y)$ 服从二维正态分布，则 $X$ 与 $Y$ 不相关等价于相互独立
- ( ) 若 $\rho_{XY}=0$，则 $Y$ 不可能是 $X$ 的函数

### 解析
独立时协方差为零，所以 $\operatorname{Var}(X-Y)=\operatorname{Var}X+\operatorname{Var}Y-0$。“$|\rho_{XY}|=1$ 当且仅当 $Y$ 以概率 $1$ 等于 $aX+b$（$a\ne0$）”是相关系数的基本定理。“不相关等价于独立”是二维正态分布特有的性质。“$\rho_{XY}=0$ 时 $Y$ 不可能是 $X$ 的函数”是错的：$X\sim U(-1,1)$、$Y=X^2$ 时 $\rho=0$，而 $Y$ 正是 $X$ 的函数，只不过不是线性函数。

## [fill] 难度4
设 $X$ 与 $Y$ 相互独立，都服从 $U(0,1)$，则 $E|X-Y|=$ ____

= 1/3

### 解析
用二维期望公式并利用对称性（区域 $y<x$ 与 $y>x$ 贡献相同）：

$$E|X-Y|=2\int_0^1\int_0^x(x-y)\,\dd y\,\dd x=2\int_0^1\frac{x^2}{2}\,\dd x=\frac13.$$

注意不能写成 $|EX-EY|=0$：绝对值不是线性函数。

## [open] 难度4
设随机变量 $X$、$Y$ 的方差都存在且为正。证明：

(1) $|\rho_{XY}|\le1$；

(2) 若 $|\rho_{XY}|=1$，则存在常数 $a\ne0$、$b$，使 $P(Y=aX+b)=1$。

### 解析
**(1)** 对任意实数 $t$，方差非负：

$$0\le\operatorname{Var}(Y-tX)=\operatorname{Var}Y-2t\operatorname{Cov}(X,Y)+t^2\operatorname{Var}X.$$

右边是 $t$ 的二次函数（二次项系数 $\operatorname{Var}X>0$），恒非负，所以判别式

$$4\operatorname{Cov}(X,Y)^2-4\operatorname{Var}X\operatorname{Var}Y\le0,$$

即 $\operatorname{Cov}(X,Y)^2\le\operatorname{Var}X\operatorname{Var}Y$，两边除以 $\operatorname{Var}X\operatorname{Var}Y$ 得 $\rho_{XY}^2\le1$。

**(2)** $|\rho_{XY}|=1$ 时判别式为零，二次函数有唯一实根 $t_0=\dfrac{\operatorname{Cov}(X,Y)}{\operatorname{Var}X}$，即 $\operatorname{Var}(Y-t_0X)=0$。方差为零的随机变量以概率 $1$ 等于常数，记这个常数为 $b$，则 $P(Y=t_0X+b)=1$。取 $a=t_0$；因为 $\operatorname{Cov}(X,Y)=\pm\sigma_X\sigma_Y\ne0$，所以 $a\ne0$，并且 $a$ 与 $\rho_{XY}$ 同号。

## [open] 难度5
设随机变量 $X$ 的方差存在。

(1) 证明：对任意实数 $c$，$E(X-c)^2\ge\operatorname{Var}X$，等号当且仅当 $c=EX$ 时成立。

(2) 设 $m$ 是 $X$ 的一个中位数，即 $P(X\le m)\ge\frac12$ 且 $P(X\ge m)\ge\frac12$。证明：对任意实数 $c$，$E|X-c|\ge E|X-m|$。

### 解析
**(1)** 记 $\mu=EX$。把 $X-c$ 拆成 $(X-\mu)+(\mu-c)$ 并展开：

$$E(X-c)^2=E(X-\mu)^2+2(\mu-c)E(X-\mu)+(\mu-c)^2=\operatorname{Var}X+(\mu-c)^2,$$

因为 $E(X-\mu)=0$。所以 $E(X-c)^2\ge\operatorname{Var}X$，等号当且仅当 $c=\mu$。

**(2)** 先设 $c>m$。逐点比较 $|X-c|$ 与 $|X-m|$：

- 当 $X\le m$ 时，$|X-c|-|X-m|=(c-X)-(m-X)=c-m$；
- 当 $X>m$ 时，由三角不等式 $|X-m|\le|X-c|+|c-m|$，得 $|X-c|-|X-m|\ge-(c-m)$。

合起来，$|X-c|-|X-m|\ge(c-m)\left(\mathbf 1_{\{X\le m\}}-\mathbf 1_{\{X>m\}}\right)$。取期望：

$$E|X-c|-E|X-m|\ge(c-m)\left[P(X\le m)-P(X>m)\right]\ge0,$$

最后一步用到 $P(X\le m)\ge\frac12\ge P(X>m)$。

$c<m$ 时完全对称：当 $X\ge m$ 时差值等于 $m-c$，当 $X<m$ 时差值不小于 $-(m-c)$，于是 $E|X-c|-E|X-m|\ge(m-c)\left[P(X\ge m)-P(X<m)\right]\ge0$。

结论：在“平方损失”下最好的常数预测是期望，在“绝对损失”下最好的常数预测是中位数。这是统计中均值与中位数两种“中心”的由来。
