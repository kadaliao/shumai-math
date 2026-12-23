---
id: u-stat-np
summary: Neyman–Pearson 引理：简单假设对简单假设时按似然比定拒绝域的检验功效最大；推广到复合假设得到似然比检验。
---

# 直觉

上一节的检验都是“看着合理”造出来的：检验均值就看 $\bar X$ 偏不偏，$\bar X$ 太大就拒绝。但水平同为 $0.05$ 的拒绝域有无穷多种，凭什么说用 $\bar X$ 的这一种最好？有没有可能换一个拒绝域，第一类错误的概率不变，第二类错误的概率更小？

先看一个最小的例子。$X$ 只取 $1$ 到 $5$ 五个值，原假设和备择假设下的分布列分别是 $f_0$、$f_1$：

| $x$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| --- | --- | --- | --- | --- | --- |
| $f_0(x)$ | $0.02$ | $0.08$ | $0.10$ | $0.30$ | $0.50$ |
| $f_1(x)$ | $0.20$ | $0.40$ | $0.20$ | $0.15$ | $0.05$ |
| $f_1(x)/f_0(x)$ | $10$ | $5$ | $2$ | $0.5$ | $0.1$ |

要求水平 $\alpha=0.10$。拒绝域 $\{3\}$ 和 $\{1,2\}$ 在 $H_0$ 下的概率都是 $0.10$，但 $H_1$ 下的概率（功效）分别是 $0.20$ 和 $0.60$，后者是前者的三倍。

可以把这看成一道购物题：手里有 $\alpha$ 这么多“预算”，把样本点 $x$ 放进拒绝域要花掉 $f_0(x)$ 的预算，换来 $f_1(x)$ 的功效。要让换来的功效最多，当然先买“性价比” $\frac{f_1(x)}{f_0(x)}$ 最高的点，直到预算用完。这个比值就是似然比，“按似然比从大到小装入拒绝域”就是 Neyman–Pearson 引理的全部内容。它把“什么是最好的检验”变成了一个有明确答案的数学问题。

# 讲解

## 问题的提法

先考虑最简单的情形：原假设和备择假设各只含一个分布，

$$H_0:\theta=\theta_0\qquad\text{对}\qquad H_1:\theta=\theta_1,$$

称为**简单假设**。记样本 $x=(x_1,\dots,x_n)$ 在两个假设下的联合密度（或分布列）为 $L_0(x)=\prod f(x_i;\theta_0)$ 和 $L_1(x)=\prod f(x_i;\theta_1)$。一个检验由拒绝域 $W$ 确定：

- 犯第一类错误的概率是 $P_{\theta_0}(X\in W)=\int_WL_0(x)\,\dd x$；
- 功效是 $P_{\theta_1}(X\in W)=\int_WL_1(x)\,\dd x$。

**定义**　若拒绝域 $W^*$ 满足 $P_{\theta_0}(X\in W^*)\le\alpha$，并且对任何满足 $P_{\theta_0}(X\in W)\le\alpha$ 的拒绝域 $W$ 都有 $P_{\theta_1}(X\in W)\le P_{\theta_1}(X\in W^*)$，就称 $W^*$ 对应的检验为水平 $\alpha$ 的**最大功效检验**（MP 检验）。

## Neyman–Pearson 引理

**定理**　设存在常数 $k>0$，使拒绝域

$$W^*=\left\{x:\ L_1(x)\ge k\,L_0(x)\right\}$$

满足 $P_{\theta_0}(X\in W^*)=\alpha$。则 $W^*$ 对应的检验是水平 $\alpha$ 的最大功效检验。

也就是说，当**似然比** $\frac{L_1(x)}{L_0(x)}$ 足够大时拒绝 $H_0$，这样的检验最好。

**证明。** 任取满足 $P_{\theta_0}(X\in W)\le\alpha$ 的拒绝域 $W$。$W^*$ 与 $W$ 的公共部分对两者功效的贡献相同，所以

$$P_{\theta_1}(W^*)-P_{\theta_1}(W)=\int_{W^*\setminus W}L_1\,\dd x-\int_{W\setminus W^*}L_1\,\dd x.$$

在 $W^*\setminus W$ 上，点属于 $W^*$，$L_1\ge kL_0$；在 $W\setminus W^*$ 上，点不属于 $W^*$，$L_1<kL_0$。所以

$$P_{\theta_1}(W^*)-P_{\theta_1}(W)\ge k\left[\int_{W^*\setminus W}L_0\,\dd x-\int_{W\setminus W^*}L_0\,\dd x\right]=k\left[P_{\theta_0}(W^*)-P_{\theta_0}(W)\right]\ge k(\alpha-\alpha)=0.$$

中间的等号是把公共部分 $W^*\cap W$ 上的积分加回去。离散型时把积分换成求和，证明不变。

使用引理时不必真的求出 $k$。通常的做法是把不等式 $\frac{L_1}{L_0}\ge k$ 化简成关于某个简单统计量 $T$ 的不等式（如 $T\ge c$），再由 $T$ 在 $H_0$ 下的分布和 $\alpha$ 定出 $c$。

**正态均值的例子。** 设总体为 $N(\mu,\sigma^2)$，$\sigma$ 已知，检验 $H_0:\mu=\mu_0$ 对 $H_1:\mu=\mu_1$（$\mu_1>\mu_0$）。

$$\frac{L_1}{L_0}=\exp\left\{-\frac{1}{2\sigma^2}\left[\sum(x_i-\mu_1)^2-\sum(x_i-\mu_0)^2\right]\right\}=\exp\left\{\frac{n(\mu_1-\mu_0)}{\sigma^2}\,\bar x-\frac{n(\mu_1^2-\mu_0^2)}{2\sigma^2}\right\}.$$

因为 $\mu_1-\mu_0>0$，它是 $\bar x$ 的增函数，$\frac{L_1}{L_0}\ge k$ 等价于 $\bar x\ge c$。再由 $P_{\mu_0}(\bar X\ge c)=\alpha$ 得 $c=\mu_0+z_{1-\alpha}\frac{\sigma}{\sqrt n}$。上一节的单侧 $z$ 检验不只是合理，而且是最好的。

**关于离散分布。** 离散型时 $P_{\theta_0}(X\in W^*)$ 随 $k$ 跳跃变化，可能取不到恰好等于 $\alpha$ 的值（例 2）。理论上可以在边界点上“随机化”（以一定概率拒绝）来补足；实际应用中通常改用一个能取到的水平。

## 一致最大功效检验

上面例子里的拒绝域 $\bar x\ge\mu_0+z_{1-\alpha}\frac{\sigma}{\sqrt n}$ 完全不依赖 $\mu_1$，只用到了 $\mu_1>\mu_0$。所以同一个检验对每一个 $\mu_1>\mu_0$ 都是最大功效的。

**定义**　对复合备择假设 $H_1:\theta\in\Theta_1$，如果一个水平 $\alpha$ 的检验对每个 $\theta_1\in\Theta_1$ 都是最大功效的，称它为**一致最大功效检验**（UMP 检验）。

于是单侧 $z$ 检验是 $H_0:\mu=\mu_0$ 对 $H_1:\mu>\mu_0$ 的 UMP 检验；又因为它的功效函数关于 $\mu$ 递增，它对 $H_0:\mu\le\mu_0$ 也成立。一般的结论是：如果对任意 $\theta_1>\theta_0$，似然比 $\frac{L(\theta_1;x)}{L(\theta_0;x)}$ 都是同一个统计量 $T(x)$ 的增函数（称为**单调似然比**），那么“$T\ge c$ 时拒绝”就是单侧问题 $H_0:\theta\le\theta_0$ 对 $H_1:\theta>\theta_0$ 的 UMP 检验。二项分布、泊松分布、指数分布、方差已知的正态分布都有这个性质。

**双侧问题一般没有 UMP 检验。** 对 $H_1:\mu\ne\mu_0$：针对 $\mu_1>\mu_0$ 的最大功效检验把拒绝域全放在右尾，针对 $\mu_1<\mu_0$ 的全放在左尾，没有一个拒绝域能同时做到两者。通常的双侧检验把 $\alpha$ 平分到两尾，是一种折中，它对两个方向的备择都有不低于 $\alpha$ 的功效，在具有这种性质的检验中是最优的。

## 似然比检验

对一般的复合假设 $H_0:\theta\in\Theta_0$ 对 $H_1:\theta\in\Theta\setminus\Theta_0$，Neyman–Pearson 引理不能直接用，但它的思想可以推广：比较数据在 $H_0$ 之下“最好的解释”和在整个参数空间上“最好的解释”。

**定义**　

$$\Lambda(x)=\frac{\sup_{\theta\in\Theta_0}L(\theta;x)}{\sup_{\theta\in\Theta}L(\theta;x)}$$

称为（广义）**似然比统计量**。当 $\Lambda(x)\le c$ 时拒绝 $H_0$ 的检验称为**似然比检验**。

分母是无约束的极大似然估计处的似然值，分子是限制在 $\Theta_0$ 内的极大似然估计处的似然值，所以 $0\le\Lambda\le1$。$\Lambda$ 接近 $1$ 说明加上 $H_0$ 的限制几乎不损失对数据的解释力；$\Lambda$ 很小说明 $H_0$ 之内找不到能与数据相容的参数。注意这里 $H_0$ 在分子上，所以是 $\Lambda$ **小**时拒绝；有的教材取倒数作定义，方向相反。

**$t$ 检验是似然比检验。** 设总体为 $N(\mu,\sigma^2)$，两个参数都未知，检验 $H_0:\mu=\mu_0$ 对 $H_1:\mu\ne\mu_0$。

- 无约束时，$\hat\mu=\bar x$，$\hat\sigma^2=\frac1n\sum(x_i-\bar x)^2$，代入得 $\sup_\Theta L=(2\pi\hat\sigma^2)^{-n/2}e^{-n/2}$。
- 在 $H_0$ 下，$\mu=\mu_0$ 固定，$\hat\sigma_0^2=\frac1n\sum(x_i-\mu_0)^2$，$\sup_{\Theta_0}L=(2\pi\hat\sigma_0^2)^{-n/2}e^{-n/2}$。

利用 $\sum(x_i-\mu_0)^2=\sum(x_i-\bar x)^2+n(\bar x-\mu_0)^2$，

$$\Lambda=\left(\frac{\hat\sigma^2}{\hat\sigma_0^2}\right)^{n/2}=\left(1+\frac{n(\bar x-\mu_0)^2}{\sum(x_i-\bar x)^2}\right)^{-n/2}=\left(1+\frac{t^2}{n-1}\right)^{-n/2},$$

其中 $t=\frac{\bar x-\mu_0}{s/\sqrt n}$。$\Lambda$ 是 $|t|$ 的减函数，$\Lambda\le c$ 等价于 $|t|\ge c'$：似然比检验就是双侧 $t$ 检验。用同样的方法也能导出上一节 $\chi^2$ 检验、$F$ 检验的统计量，只是双侧情形下似然比检验的两个临界值，与“两侧各留 $\frac\alpha2$”的取法一般略有不同。

## 似然比统计量的大样本分布

多数问题里 $\Lambda$ 的精确分布求不出来，这时用下面的极限定理。

**定理（Wilks）**　设模型满足正则条件（与极大似然估计渐近正态所需的条件相同），参数空间 $\Theta$ 中有 $k$ 个自由参数，$H_0$ 对它们施加了 $r$ 个独立的约束（即 $\Theta_0$ 中只剩 $k-r$ 个自由参数）。则当 $H_0$ 成立且 $n\to\infty$ 时，

$$-2\ln\Lambda\xrightarrow{d}\chi^2(r).$$

所以大样本时可以在 $-2\ln\Lambda\ge\chi^2_{1-\alpha}(r)$ 时拒绝 $H_0$。自由度是“被 $H_0$ 固定的参数个数”，与样本量无关。

用方差已知的正态总体验证：$H_0:\mu=\mu_0$ 固定了 $1$ 个参数，而

$$-2\ln\Lambda=\frac{1}{\sigma^2}\left[\sum(x_i-\mu_0)^2-\sum(x_i-\bar x)^2\right]=\frac{n(\bar x-\mu_0)^2}{\sigma^2}=Z^2,$$

在 $H_0$ 下精确服从 $\chi^2(1)$。高中的独立性检验也符合这个规律：$2\times2$ 列联表的四个格子概率之和为 $1$，有 $3$ 个自由参数；“独立”的原假设下只需行、列各一个概率，剩 $2$ 个自由参数；相差 $1$，正是卡方统计量的自由度。

# 例题

## 例 1：指数总体的最大功效检验

某种元件的寿命服从 $Exp(\lambda)$，原工艺下 $\lambda_0=0.01$（平均寿命 $100$ 小时）。改进工艺后希望寿命更长。抽取 $n=10$ 个元件，检验 $H_0:\lambda=\lambda_0$ 对 $H_1:\lambda=\lambda_1$（$\lambda_1<\lambda_0$），$\alpha=0.05$。(1) 求最大功效检验的拒绝域；(2) 求 $\lambda_1=0.005$ 时的功效。（$\chi^2_{0.95}(20)=31.41$；自由度为 $20$ 的 $\chi^2$ 变量大于 $15.705$ 的概率为 $0.735$。）

### 解

**(1)** 似然比为

$$\frac{L_1}{L_0}=\frac{\lambda_1^ne^{-\lambda_1\sum x_i}}{\lambda_0^ne^{-\lambda_0\sum x_i}}=\left(\frac{\lambda_1}{\lambda_0}\right)^n\exp\left\{(\lambda_0-\lambda_1)\sum x_i\right\}.$$

因为 $\lambda_0-\lambda_1>0$，它是 $\sum x_i$ 的增函数，所以最大功效检验在 $\sum x_i\ge c$ 时拒绝 $H_0$，与直觉一致：寿命普遍长就认为工艺有改进。

定 $c$ 要用 $H_0$ 下的分布：$2\lambda_0\sum X_i\sim\chi^2(2n)=\chi^2(20)$。由 $P_{\lambda_0}\left(2\lambda_0\sum X_i\ge31.41\right)=0.05$，拒绝域为

$$\sum x_i\ge\frac{31.41}{2\times0.01}=1570.5,\qquad\text{即}\quad\bar x\ge157.05.$$

样本平均寿命要超过 $157$ 小时才算有显著改进。

**(2)** $\lambda=\lambda_1=0.005$ 时，$2\lambda_1\sum X_i\sim\chi^2(20)$，

$$P_{\lambda_1}\left(\sum X_i\ge1570.5\right)=P\left(\chi^2(20)\ge2\times0.005\times1570.5\right)=P\left(\chi^2(20)\ge15.705\right)=0.735.$$

即使平均寿命真的翻了一倍，$10$ 个样品也只有约 $73.5\%$ 的机会检测出来。

拒绝域不依赖 $\lambda_1$ 的具体值，所以这个检验是 $H_0:\lambda=\lambda_0$ 对 $H_1:\lambda<\lambda_0$ 的一致最大功效检验。

## 例 2：离散分布与取不到的水平

设 $X\sim B(10,p)$，检验 $H_0:p=0.5$ 对 $H_1:p=0.8$。求最大功效检验的形式，并说明水平恰为 $0.05$ 的非随机化检验不存在。

### 解

似然比

$$\frac{L_1}{L_0}=\frac{0.8^x\,0.2^{10-x}}{0.5^x\,0.5^{10-x}}=\left(\frac{0.2}{0.5}\right)^{10}4^x$$

是 $x$ 的增函数，所以最大功效检验的拒绝域形如 $\{X\ge c\}$。在 $H_0$ 下，

$$P(X\ge9)=\frac{10+1}{1024}\approx0.0107,\qquad P(X\ge8)=\frac{45+10+1}{1024}\approx0.0547.$$

在形如 $\{X\ge c\}$ 的拒绝域中，可取到的水平从 $0.0107$ 直接跳到 $0.0547$，中间没有 $0.05$。换成别的非随机化拒绝域也凑不出 $0.05$：$H_0$ 下每个事件的概率都是 $\frac{1}{1024}$ 的整数倍，而 $0.05\times1024=51.2$ 不是整数。所以，用形如 $\{X\ge c\}$ 的拒绝域并要求水平不超过 $0.05$，只能取 $\{X\ge9\}$，实际水平仅 $0.0107$，在 $p=0.8$ 处的功效是 $P_{0.8}(X\ge9)\approx0.376$。如果允许水平为 $0.0547$，取 $\{X\ge8\}$，功效升至约 $0.678$。

由 Neyman–Pearson 引理，$\{X\ge9\}$ 是水平 $0.0107$ 的最大功效检验，$\{X\ge8\}$ 是水平 $0.0547$ 的最大功效检验。$0.0547$ 只比 $0.05$ 多出不到 $0.005$，换来的功效却比 $\{X\ge9\}$ 高出约八成，所以对离散数据不必拘泥于 $0.05$，报告实际水平或 $p$ 值更有意义。

## 例 3：泊松总体的似然比检验

设 $X_1,\dots,X_{50}$ 来自 $P(\lambda)$，$\bar x=2.6$。用似然比检验在水平 $0.05$ 下检验 $H_0:\lambda=2$ 对 $H_1:\lambda\ne2$。（$\ln1.3=0.2624$，$\chi^2_{0.95}(1)=3.841$。）

### 解

对数似然为 $\ln L(\lambda)=n\bar x\ln\lambda-n\lambda-\sum\ln x_i!$。无约束的极大似然估计是 $\hat\lambda=\bar x$；$H_0$ 下 $\lambda=\lambda_0$ 没有待估参数。于是

$$-2\ln\Lambda=2\left[\ln L(\bar x)-\ln L(\lambda_0)\right]=2n\left[\bar x\ln\frac{\bar x}{\lambda_0}-(\bar x-\lambda_0)\right].$$

代入 $n=50$，$\bar x=2.6$，$\lambda_0=2$：

$$-2\ln\Lambda=100\left[2.6\times0.2624-0.6\right]=100\times0.0822=8.22.$$

$H_0$ 固定了 $1$ 个参数，由 Wilks 定理，$-2\ln\Lambda$ 近似服从 $\chi^2(1)$。$8.22>3.841$，拒绝 $H_0$。

作为对照，直接用中心极限定理：$H_0$ 下 $\bar X$ 近似服从 $N\left(2,\frac{2}{50}\right)$，$z=\frac{2.6-2}{\sqrt{0.04}}=3.0$，$z^2=9.0$，同样与 $3.841$ 比较。两个统计量数值接近，结论相同；大样本下它们是等价的。

# 易错点

- 把拒绝的方向弄反。Neyman–Pearson 引理里是 $\frac{L_1}{L_0}$ **大**时拒绝；广义似然比 $\Lambda$ 把 $H_0$ 放在分子上，是 $\Lambda$ **小**时拒绝。
- 化简似然比不等式时不看符号。$Exp(\lambda)$ 总体中，备择 $\lambda_1<\lambda_0$ 时在 $\sum x_i$ 大时拒绝，$\lambda_1>\lambda_0$ 时在 $\sum x_i$ 小时拒绝；方向取决于 $\lambda_0-\lambda_1$ 的符号。
- 以为 Neyman–Pearson 引理适用于任何假设。它只处理简单假设对简单假设；推广到单侧复合假设需要单调似然比，双侧问题一般没有一致最大功效检验。
- 把 Wilks 定理的自由度当成样本量或参数总数。自由度是 $H_0$ 施加的约束个数，即两个参数空间的自由参数个数之差。
- 把 $-2\ln\Lambda\sim\chi^2$ 当成精确结论。它一般只是大样本近似，并且需要正则条件；密度非零范围依赖参数（如 $U(0,\theta)$）时结论不成立。

# 题库

## [tf] 难度1
对简单原假设 $H_0:\theta=\theta_0$ 和简单备择假设 $H_1:\theta=\theta_1$，在所有水平不超过 $\alpha$ 的检验中，以“似然比 $\dfrac{L_1}{L_0}\ge k$”为拒绝域且水平恰为 $\alpha$ 的检验功效最大。

= 对

### 解析
这正是 Neyman–Pearson 引理的内容。直观理解：拒绝域里应优先放那些“在 $H_1$ 下出现的可能性相对 $H_0$ 最大”的样本点，这样花同样多的第一类错误概率，换来的功效最多。

## [choice] 难度2
随机变量 $X$ 取值 $1,2,3,4$，在 $H_0$ 下的分布列为 $0.05,\ 0.15,\ 0.2,\ 0.6$，在 $H_1$ 下的分布列为 $0.3,\ 0.3,\ 0.3,\ 0.1$。在水平不超过 $0.2$ 的检验中，功效最大的拒绝域是

- (x) $\{1,2\}$
- ( ) $\{3\}$
- ( ) $\{1\}$
- ( ) $\{4\}$

### 解析
似然比 $\frac{f_1}{f_0}$ 依次为 $6$、$2$、$1.5$、$\frac16$。按似然比从大到小装入拒绝域：先放 $1$，再放 $2$，此时 $H_0$ 下的概率为 $0.05+0.15=0.2$，恰好用完。功效为 $0.3+0.3=0.6$。$\{3\}$ 的水平也是 $0.2$，功效只有 $0.3$；$\{1\}$ 没有用完允许的水平，功效 $0.3$；$\{4\}$ 的水平是 $0.6$，超标。

## [choice] 难度2
设总体为 $N(\mu,\sigma^2)$，$\sigma$ 已知。检验 $H_0:\mu=\mu_0$ 对 $H_1:\mu=\mu_1$，其中 $\mu_1<\mu_0$。最大功效检验的拒绝域形如

- ( ) $\bar x\ge c$
- (x) $\bar x\le c$
- ( ) $\lvert\bar x-\mu_0\rvert\ge c$
- ( ) $\sum(x_i-\bar x)^2\ge c$

### 解析
$\frac{L_1}{L_0}=\exp\left\{\frac{n(\mu_1-\mu_0)}{\sigma^2}\bar x+\text{常数}\right\}$。现在 $\mu_1-\mu_0<0$，似然比是 $\bar x$ 的减函数，似然比大等价于 $\bar x$ 小，所以拒绝域是 $\bar x\le c$。选 $\bar x\ge c$ 是照搬了 $\mu_1>\mu_0$ 的结论；双侧的拒绝域对任何一个具体的 $\mu_1$ 都不是最大功效的。

## [fill] 难度2
设总体为 $N(\mu,\sigma^2)$，两个参数都未知。用似然比检验 $H_0:\mu=0$ 且 $\sigma^2=1$。由 Wilks 定理，$H_0$ 成立时 $-2\ln\Lambda$ 近似服从 $\chi^2(r)$，其中 $r=$ ____

= 2

### 解析
完整的参数空间有 $2$ 个自由参数 $(\mu,\sigma^2)$，$H_0$ 把两个都固定了，剩 $0$ 个自由参数，$r=2-0=2$。如果只检验 $\mu=0$ 而 $\sigma^2$ 仍未知，$r$ 就是 $1$。

## [choice] 难度3
设 $X_1,\dots,X_n$ 来自 $Exp(\lambda)$（密度 $\lambda e^{-\lambda x}$，$x>0$）。检验 $H_0:\lambda=1$ 对 $H_1:\lambda=2$，最大功效检验的拒绝域形如

- ( ) $\sum x_i\ge c$
- (x) $\sum x_i\le c$
- ( ) $x_{(n)}\ge c$
- ( ) $\lvert\bar x-1\rvert\ge c$

### 解析
$\frac{L_1}{L_0}=\frac{2^ne^{-2\sum x_i}}{e^{-\sum x_i}}=2^ne^{-\sum x_i}$，是 $\sum x_i$ 的减函数，似然比大等价于 $\sum x_i$ 小，拒绝域为 $\sum x_i\le c$。直观上：$\lambda$ 是速率，$\lambda$ 越大寿命越短，数据普遍偏小才支持 $\lambda=2$。选 $\sum x_i\ge c$ 是把 $\lambda$ 当成了均值。

## [fill] 难度3
设总体为 $N(\mu,4)$，样本容量 $n=25$，$\bar x=1$。检验 $H_0:\mu=0$ 对 $H_1:\mu\ne0$ 的似然比统计量满足 $-2\ln\Lambda=$ ____

= 6.25

### 解析
方差已知的正态总体有 $-2\ln\Lambda=\frac{n(\bar x-\mu_0)^2}{\sigma^2}=\frac{25\times1}{4}=6.25$，即 $z^2$，其中 $z=\frac{1-0}{2/5}=2.5$。在 $H_0$ 下它精确服从 $\chi^2(1)$，$6.25>3.841$，在水平 $0.05$ 下拒绝。

## [multi] 难度3
下列说法正确的有

- (x) 广义似然比统计量 $\Lambda$ 总满足 $0\le\Lambda\le1$
- (x) 正态总体 $\sigma^2$ 未知时，检验 $H_0:\mu=\mu_0$ 对 $H_1:\mu\ne\mu_0$ 的似然比检验等价于双侧 $t$ 检验
- ( ) 正态总体 $\sigma^2$ 已知时，$H_0:\mu=\mu_0$ 对 $H_1:\mu\ne\mu_0$ 存在一致最大功效检验
- ( ) $\Lambda$ 越接近 $1$，越应当拒绝 $H_0$

### 解析
$0\le\Lambda\le1$，因为分子是在较小的集合 $\Theta_0$ 上取上确界，不会超过分母。$\sigma^2$ 未知时，$\Lambda=\left(1+\frac{t^2}{n-1}\right)^{-n/2}$ 是 $|t|$ 的减函数，$\Lambda$ 小等价于 $|t|$ 大。双侧问题没有一致最大功效检验：对 $\mu_1>\mu_0$ 最优的拒绝域在右尾，对 $\mu_1<\mu_0$ 最优的在左尾，不能兼顾。$\Lambda$ 接近 $1$ 说明 $H_0$ 之内的参数就能很好地解释数据，应当不拒绝；$\Lambda$ 小才拒绝。

## [choice] 难度3
设 $X\sim B(5,p)$，检验 $H_0:p=\dfrac12$ 对 $H_1:p=\dfrac34$，拒绝域取 $\{X=5\}$。这个检验犯第一类错误的概率和在 $p=\dfrac34$ 处的功效分别是

- (x) $\dfrac{1}{32}$ 和 $\dfrac{243}{1024}$
- ( ) $\dfrac{1}{32}$ 和 $\dfrac{1}{1024}$
- ( ) $\dfrac{243}{1024}$ 和 $\dfrac{1}{32}$
- ( ) $\dfrac{6}{32}$ 和 $\dfrac{243}{1024}$

### 解析
第一类错误的概率在 $H_0$ 下计算：$P_{1/2}(X=5)=\left(\frac12\right)^5=\frac{1}{32}$。功效在 $H_1$ 下计算：$P_{3/4}(X=5)=\left(\frac34\right)^5=\frac{243}{1024}\approx0.237$。$\frac{1}{1024}$ 是 $\left(\frac14\right)^5$，用错了成功概率；“$\frac{243}{1024}$ 和 $\frac{1}{32}$”把两者对调了；$\frac{6}{32}$ 是拒绝域 $\{X\ge4\}$ 的水平。

## [tf] 难度3
对任何模型和任何样本量，似然比统计量 $-2\ln\Lambda$ 在 $H_0$ 下都精确服从 $\chi^2$ 分布。

= 错

### 解析
Wilks 定理只是大样本下的极限结论，而且需要正则条件。精确服从 $\chi^2$ 分布的只有个别特殊情形，例如方差已知的正态总体的均值检验（$-2\ln\Lambda=Z^2$）。方差未知时 $-2\ln\Lambda=n\ln\left(1+\frac{t^2}{n-1}\right)$，精确分布由 $t(n-1)$ 决定，只是在 $n$ 大时近似于 $\chi^2(1)$。

## [choice] 难度4
设 $X_1,\dots,X_{20}$ 来自 $P(\lambda)$，$\bar x=1.5$。用似然比检验在水平 $0.05$ 下检验 $H_0:\lambda=1$ 对 $H_1:\lambda\ne1$。已知泊松总体的 $-2\ln\Lambda=2n\left[\bar x\ln\dfrac{\bar x}{\lambda_0}-(\bar x-\lambda_0)\right]$，$\ln1.5=0.4055$，$\chi^2_{0.95}(1)=3.841$，$\chi^2_{0.95}(2)=5.991$。统计量的值和结论是

- (x) $-2\ln\Lambda\approx4.33$，拒绝 $H_0$
- ( ) $-2\ln\Lambda\approx4.33$，不拒绝 $H_0$
- ( ) $-2\ln\Lambda\approx2.16$，不拒绝 $H_0$
- ( ) $-2\ln\Lambda\approx5.00$，拒绝 $H_0$

### 解析
$-2\ln\Lambda=40\left[1.5\times0.4055-0.5\right]=40\times0.1083\approx4.33$。$H_0$ 固定了 $1$ 个参数，与 $\chi^2_{0.95}(1)=3.841$ 比较，$4.33>3.841$，拒绝。“不拒绝”是误用了自由度 $2$ 的临界值 $5.991$；$2.16$ 是漏了系数 $2$（算成了 $-\ln\Lambda$）；$5.00$ 是 $z^2=\frac{(1.5-1)^2}{1/20}$，那是正态近似的统计量，不是似然比统计量。

## [open] 难度4
设 $X_1,\dots,X_n$ 来自 $N(0,\sigma^2)$。检验 $H_0:\sigma^2=\sigma_0^2$ 对 $H_1:\sigma^2=\sigma_1^2$，其中 $\sigma_1^2>\sigma_0^2$。求水平 $\alpha$ 的最大功效检验，并说明它是 $H_0:\sigma^2=\sigma_0^2$ 对 $H_1:\sigma^2>\sigma_0^2$ 的一致最大功效检验。

### 解析
联合密度为 $L(\sigma^2)=(2\pi\sigma^2)^{-n/2}\exp\left(-\frac{1}{2\sigma^2}\sum x_i^2\right)$，所以

$$\frac{L_1}{L_0}=\left(\frac{\sigma_0^2}{\sigma_1^2}\right)^{n/2}\exp\left\{\frac12\left(\frac{1}{\sigma_0^2}-\frac{1}{\sigma_1^2}\right)\sum x_i^2\right\}.$$

因为 $\sigma_1^2>\sigma_0^2$，系数 $\frac{1}{\sigma_0^2}-\frac{1}{\sigma_1^2}>0$，似然比是 $\sum x_i^2$ 的严格增函数。由 Neyman–Pearson 引理，最大功效检验的拒绝域为 $\sum x_i^2\ge c$。

在 $H_0$ 下，$\frac{X_i}{\sigma_0}$ 独立同分布于 $N(0,1)$，所以 $\frac{1}{\sigma_0^2}\sum X_i^2\sim\chi^2(n)$。由 $P_{\sigma_0^2}\left(\sum X_i^2\ge c\right)=\alpha$ 得 $c=\sigma_0^2\,\chi^2_{1-\alpha}(n)$。拒绝域为

$$\frac{1}{\sigma_0^2}\sum_{i=1}^nx_i^2\ge\chi^2_{1-\alpha}(n).$$

因为 $\sum X_i^2$ 是连续型随机变量，水平可以恰好取到 $\alpha$，引理的条件满足。

这个拒绝域只依赖 $\sigma_0^2$ 和 $\alpha$，不依赖 $\sigma_1^2$ 的具体值，只用到了 $\sigma_1^2>\sigma_0^2$。所以它对每一个 $\sigma_1^2>\sigma_0^2$ 都是最大功效的，即是 $H_0:\sigma^2=\sigma_0^2$ 对 $H_1:\sigma^2>\sigma_0^2$ 的一致最大功效检验。这里均值已知为 $0$，所以自由度是 $n$；均值未知时用 $\sum(x_i-\bar x)^2$，自由度为 $n-1$，就是上一节的 $\chi^2$ 检验。

## [open] 难度5
设 $X_1,\dots,X_n$ 来自 $Exp(\lambda)$，检验 $H_0:\lambda=\lambda_0$ 对 $H_1:\lambda\ne\lambda_0$。记 $u=\lambda_0\bar x$。

(1) 证明似然比统计量 $\Lambda=\left(u\,e^{1-u}\right)^n$。
(2) 证明似然比检验的拒绝域形如 $\{u\le a\}\cup\{u\ge b\}$，其中 $a<1<b$ 且 $a\,e^{-a}=b\,e^{-b}$。
(3) 说明怎样由水平 $\alpha$ 确定 $a$、$b$，并写出 $-2\ln\Lambda$ 的表达式。

### 解析
**(1)** $L(\lambda)=\lambda^ne^{-\lambda n\bar x}$。无约束时 $\ln L=n\ln\lambda-\lambda n\bar x$ 在 $\hat\lambda=\frac{1}{\bar x}$ 处最大，$\sup_\Theta L=\bar x^{-n}e^{-n}$。$H_0$ 下 $\sup_{\Theta_0}L=L(\lambda_0)=\lambda_0^ne^{-n\lambda_0\bar x}$。所以

$$\Lambda=\frac{\lambda_0^ne^{-n\lambda_0\bar x}}{\bar x^{-n}e^{-n}}=(\lambda_0\bar x)^ne^{n-n\lambda_0\bar x}=\left(u\,e^{1-u}\right)^n.$$

**(2)** 令 $h(u)=u\,e^{1-u}$（$u>0$），$h'(u)=(1-u)e^{1-u}$。$h$ 在 $(0,1)$ 上严格递增，在 $(1,+\infty)$ 上严格递减，$h(1)=1$ 是最大值，且 $u\to0^+$ 和 $u\to+\infty$ 时 $h(u)\to0$。因此对 $0<c<1$，$\Lambda\le c$ 即 $h(u)\le c^{1/n}$，解集恰为 $\{u\le a\}\cup\{u\ge b\}$，其中 $a<1<b$ 是方程 $h(u)=c^{1/n}$ 的两个根。两个根处 $h$ 的值相等：$a\,e^{1-a}=b\,e^{1-b}$，即 $a\,e^{-a}=b\,e^{-b}$。

含义是：$\bar x$ 比 $H_0$ 下的均值 $\frac{1}{\lambda_0}$ 小得多或大得多时都拒绝，但两个临界点到 $1$ 的距离不相等。

**(3)** 在 $H_0$ 下 $2\lambda_0\sum X_i=2nu\sim\chi^2(2n)$。水平条件是

$$P\left(\chi^2(2n)\le2na\right)+P\left(\chi^2(2n)\ge2nb\right)=\alpha,$$

它与 $a\,e^{-a}=b\,e^{-b}$ 联立，两个方程确定两个未知数 $a$、$b$，一般要数值求解。实际中常用更简便的“等尾”做法，取 $2na=\chi^2_{\alpha/2}(2n)$，$2nb=\chi^2_{1-\alpha/2}(2n)$，它与似然比检验略有不同，但水平同样是 $\alpha$。

由 (1)，

$$-2\ln\Lambda=2n\left(u-1-\ln u\right).$$

$u-1-\ln u\ge0$，等号仅在 $u=1$ 即 $\bar x=\frac{1}{\lambda_0}$ 时成立。$n$ 大时由 Wilks 定理它在 $H_0$ 下近似服从 $\chi^2(1)$，可以直接与 $\chi^2_{1-\alpha}(1)$ 比较，省去解方程。
