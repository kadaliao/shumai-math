---
id: u-stat-sample
summary: 统计量与抽样分布：样本均值与样本方差的性质，$\chi^2$、$t$、$F$ 三大分布，正态总体的抽样分布定理。
---

# 直觉

一家工厂每天生产上万袋食盐，标称每袋 $500$ 克。质检员不可能把每一袋都称一遍，只能随机抽 $16$ 袋，算出平均重量 $498.2$ 克。这个数是“全部食盐平均多重”的线索，可是再抽 $16$ 袋，平均数多半会变成 $500.9$ 或 $497.5$。由样本算出来的数，本身是随机的。

所以单看 $498.2$ 没法下结论，还得知道“平均数在一次次抽样之间会晃动多大”。如果晃动的典型幅度是 $3$ 克，那么比 $500$ 少 $1.8$ 克再平常不过；如果只有 $0.5$ 克，少 $1.8$ 克就很可疑。描述这种晃动的，是样本均值作为随机变量的分布，叫**抽样分布**。统计推断的每一步都要靠它。

中心极限定理已经给出一个答案：$\frac{\bar X-\mu}{\sigma/\sqrt n}$ 近似服从 $N(0,1)$。麻烦在于总体标准差 $\sigma$ 通常也不知道，只能用样本标准差 $S$ 顶替。顶替之后，这个比值就不再服从正态分布了：分母多了一份随机性，出现大值的机会变多。下图里最高最瘦的是标准正态密度，另外两条是用 $S$ 顶替后在 $n=4$ 和 $n=2$ 时的密度（自由度为 $3$ 和 $1$ 的 $t$ 分布），尾巴明显更厚。样本越小，差别越大。

```plot
y = exp(-x^2/2)/sqrt(2pi)
y = 2/(pi*sqrt(3)*(1+x^2/3)^2)
y = 1/(pi*(1+x^2))
x: -5, 5
y: 0, 0.45
```

# 讲解

## 总体、样本与统计量

统计里把研究对象的某个数量指标看成随机变量 $X$，它的分布 $F$ 称为**总体**。从总体中独立地观测 $n$ 次，得到相互独立、都与 $X$ 同分布的 $X_1,\dots,X_n$，称为容量为 $n$ 的（简单随机）**样本**；观测之后得到的具体数值 $x_1,\dots,x_n$ 称为样本观测值。

**定义**　样本的函数 $T=T(X_1,\dots,X_n)$ 如果不含任何未知参数，就称为**统计量**。统计量的分布称为**抽样分布**。

“不含未知参数”是为了保证拿到数据就能把它算出来。当 $\mu$ 未知时，$\bar X$ 是统计量，$\bar X-\mu$ 不是。最常用的两个统计量是

$$\bar X=\frac1n\sum_{i=1}^nX_i,\qquad S^2=\frac{1}{n-1}\sum_{i=1}^n(X_i-\bar X)^2,$$

分别称为**样本均值**和**样本方差**，$S=\sqrt{S^2}$ 称为样本标准差。计算时常用恒等式 $\sum(X_i-\bar X)^2=\sum X_i^2-n\bar X^2$。

## 样本均值与样本方差的期望和方差

**定理 1**　设总体的期望为 $\mu$、方差为 $\sigma^2$（不要求是正态总体），则

$$E\bar X=\mu,\qquad\operatorname{Var}\bar X=\frac{\sigma^2}{n},\qquad ES^2=\sigma^2.$$

前两条由期望的线性性和独立变量方差的可加性直接得到。第三条的关键是恒等式

$$\sum_{i=1}^n(X_i-\bar X)^2=\sum_{i=1}^n(X_i-\mu)^2-n(\bar X-\mu)^2,$$

把 $X_i-\bar X$ 写成 $(X_i-\mu)-(\bar X-\mu)$ 再展开即得。两边取期望：

$$E\sum_{i=1}^n(X_i-\bar X)^2=n\sigma^2-n\cdot\frac{\sigma^2}{n}=(n-1)\sigma^2.$$

所以要除以 $n-1$ 才能“平均起来恰好等于 $\sigma^2$”。原因从恒等式里看得很清楚：数据到自己的均值 $\bar X$ 的偏差平方和，总比到真正的中心 $\mu$ 的偏差平方和小一点，除以 $n$ 会系统性地低估 $\sigma^2$。另一个角度是 $n$ 个偏差 $X_i-\bar X$ 之和恒为 $0$，其中只有 $n-1$ 个可以自由变动，这个 $n-1$ 称为**自由度**。

## 三大抽样分布

下面三个分布都由标准正态变量构造出来。本课程的分位数一律指**下侧**分位数：$z_p$、$\chi^2_p(n)$、$t_p(n)$、$F_p(m,n)$ 分别表示相应分布的 $p$ 分位数，即分布函数在该点的值为 $p$。例如 $z_{0.975}=1.96$。

**$\chi^2$ 分布**　设 $Z_1,\dots,Z_n$ 相互独立，都服从 $N(0,1)$，则

$$\chi^2=Z_1^2+Z_2^2+\dots+Z_n^2$$

的分布称为自由度为 $n$ 的 $\chi^2$ 分布，记作 $\chi^2(n)$。它就是 $\Gamma\left(\frac n2,\frac12\right)$ 分布，只取正值，向右拖尾。

- 由 $EZ^2=1$、$EZ^4=3$ 得 $\operatorname{Var}Z^2=2$，所以 $E\chi^2=n$，$\operatorname{Var}\chi^2=2n$。
- 可加性：若 $X\sim\chi^2(m)$，$Y\sim\chi^2(n)$ 且独立，则 $X+Y\sim\chi^2(m+n)$。

下图是自由度为 $2$、$4$、$6$ 的 $\chi^2$ 密度，自由度越大，峰越靠右、越平缓。

```plot
y = exp(-x/2)/2
y = x*exp(-x/2)/4
y = x^2*exp(-x/2)/16
x: 0, 16
y: 0, 0.55
```

**$t$ 分布**　设 $X\sim N(0,1)$，$Y\sim\chi^2(n)$，且 $X$ 与 $Y$ 独立，则

$$T=\frac{X}{\sqrt{Y/n}}$$

的分布称为自由度为 $n$ 的 $t$ 分布，记作 $t(n)$。它的密度是

$$f(x)=\frac{\Gamma\left(\frac{n+1}{2}\right)}{\sqrt{n\pi}\,\Gamma\left(\frac n2\right)}\left(1+\frac{x^2}{n}\right)^{-\frac{n+1}{2}},\quad x\in\R.$$

- 密度关于 $0$ 对称，所以 $t_p(n)=-t_{1-p}(n)$。
- 尾部按幂函数衰减，比正态分布厚。$n=1$ 时就是 Cauchy 分布，连期望都没有；$n\ge2$ 时 $ET=0$；$n\ge3$ 时 $\operatorname{Var}T=\frac{n}{n-2}>1$。
- $n\to\infty$ 时，由大数定律 $\frac Yn\to1$，$t(n)$ 趋于 $N(0,1)$。$t_{0.975}(n)$ 在 $n=3,10,30$ 时分别是 $3.182$、$2.228$、$2.042$，逐渐靠近 $1.96$。

**$F$ 分布**　设 $X\sim\chi^2(m)$，$Y\sim\chi^2(n)$，且 $X$ 与 $Y$ 独立，则

$$F=\frac{X/m}{Y/n}$$

的分布称为自由度为 $(m,n)$ 的 $F$ 分布，记作 $F(m,n)$，$m$、$n$ 分别叫第一（分子）、第二（分母）自由度。

- 由定义立即看出：若 $F\sim F(m,n)$，则 $\frac1F\sim F(n,m)$。于是 $F_p(m,n)=\dfrac{1}{F_{1-p}(n,m)}$，分位数表只需列出 $p$ 接近 $1$ 的一半。
- 若 $T\sim t(n)$，则 $T^2=\dfrac{X^2/1}{Y/n}\sim F(1,n)$。

| 分布 | 构造 | 取值范围 | 主要用途 |
| --- | --- | --- | --- |
| $\chi^2(n)$ | $n$ 个独立标准正态变量的平方和 | $(0,+\infty)$ | 关于方差的推断 |
| $t(n)$ | 标准正态 $\big/\sqrt{\chi^2(n)/n}$，分子分母独立 | $\R$ | $\sigma$ 未知时关于均值的推断 |
| $F(m,n)$ | 两个独立 $\chi^2$ 变量各除以自由度后相除 | $(0,+\infty)$ | 比较两个方差、方差分析 |

## 正态总体的抽样分布定理

**定理 2**　设 $X_1,\dots,X_n$（$n\ge2$）是来自正态总体 $N(\mu,\sigma^2)$ 的样本，则

1. $\bar X\sim N\left(\mu,\dfrac{\sigma^2}{n}\right)$；
2. $\dfrac{(n-1)S^2}{\sigma^2}=\dfrac{1}{\sigma^2}\displaystyle\sum_{i=1}^n(X_i-\bar X)^2\sim\chi^2(n-1)$；
3. $\bar X$ 与 $S^2$ 相互独立；
4. $\dfrac{\bar X-\mu}{S/\sqrt n}\sim t(n-1)$。

第 1 条是因为独立正态变量的线性组合仍是正态变量。第 4 条是前三条的推论：

$$\frac{\bar X-\mu}{S/\sqrt n}=\frac{\dfrac{\bar X-\mu}{\sigma/\sqrt n}}{\sqrt{\dfrac{(n-1)S^2}{\sigma^2}\Big/(n-1)}},$$

分子服从 $N(0,1)$，分母根号里是 $\chi^2(n-1)$ 变量除以自由度，分子分母独立，正好符合 $t(n-1)$ 的构造。未知的 $\sigma$ 在分子分母里消掉了，这是 $t$ 分布有用的原因。

**第 2、3 条的证明思路。** 先看 $n=2$：$\bar X=\frac{X_1+X_2}{2}$，$S^2=\frac{(X_1-X_2)^2}{2}$。$(X_1+X_2,\ X_1-X_2)$ 是独立正态变量的可逆线性变换，服从二维正态分布，且

$$\operatorname{Cov}(X_1+X_2,\ X_1-X_2)=\operatorname{Var}X_1-\operatorname{Var}X_2=0.$$

二维正态变量不相关就独立，所以 $\bar X$ 与 $S^2$ 独立；又 $\frac{X_1-X_2}{\sqrt2\,\sigma}\sim N(0,1)$，所以 $\frac{S^2}{\sigma^2}\sim\chi^2(1)$。一般的 $n$ 用同样的想法：对 $(X_1-\mu,\dots,X_n-\mu)$ 做一个第一行为 $\left(\frac{1}{\sqrt n},\dots,\frac{1}{\sqrt n}\right)$ 的正交变换，得到的 $Y_1,\dots,Y_n$ 仍独立同分布于 $N(0,\sigma^2)$，其中 $Y_1=\sqrt n(\bar X-\mu)$，而 $\sum(X_i-\bar X)^2=Y_2^2+\dots+Y_n^2$。$\bar X$ 只依赖 $Y_1$，$S^2$ 只依赖其余 $n-1$ 个，独立性和自由度 $n-1$ 同时得到（题库最后一题对 $n=3$ 写出了全部细节）。

**两个正态总体。** 设 $X_1,\dots,X_m$ 来自 $N(\mu_1,\sigma_1^2)$，$Y_1,\dots,Y_n$ 来自 $N(\mu_2,\sigma_2^2)$，两个样本独立，样本方差分别为 $S_1^2$、$S_2^2$，则

$$\frac{S_1^2/\sigma_1^2}{S_2^2/\sigma_2^2}\sim F(m-1,n-1).$$

## 总体不是正态时

定理 1 对任何方差有限的总体都成立。定理 2 则是正态总体特有的精确结论，其中“$\bar X$ 与 $S^2$ 独立”甚至只有正态总体才具备。对一般总体，只能退而求其次用极限定理：$n$ 很大时 $\frac{\bar X-\mu}{S/\sqrt n}$ 近似服从 $N(0,1)$。小样本而总体又明显不是正态时，套用 $t$、$\chi^2$ 的结论没有保证。

# 例题

## 例 1：正态总体下的概率计算

设 $X_1,\dots,X_{16}$ 是来自 $N(\mu,4)$ 的样本。(1) 求 $P(|\bar X-\mu|<1)$；(2) 求常数 $c$，使 $P(S^2>c)=0.05$。已知 $\Phi(2)=0.9772$，$\chi^2_{0.95}(15)=25.00$。

### 解

**(1)** $\bar X\sim N\left(\mu,\frac{4}{16}\right)$，标准差为 $\frac{2}{\sqrt{16}}=0.5$。标准化：

$$P(|\bar X-\mu|<1)=P\left(\left|\frac{\bar X-\mu}{0.5}\right|<2\right)=2\Phi(2)-1=0.9544.$$

单个观测落在 $\mu\pm1$ 内的概率只有 $2\Phi(0.5)-1\approx0.38$，$16$ 个的平均则有 $95\%$ 的把握。

**(2)** 由定理 2，$\frac{(n-1)S^2}{\sigma^2}=\frac{15S^2}{4}\sim\chi^2(15)$。于是

$$P(S^2>c)=P\left(\frac{15S^2}{4}>\frac{15c}{4}\right)=0.05,$$

右边要求 $\frac{15c}{4}$ 是 $\chi^2(15)$ 的 $0.95$ 分位数：$\frac{15c}{4}=25.00$，$c\approx6.67$。总体方差是 $4$，但 $16$ 个数据的样本方差仍有 $5\%$ 的可能超过 $6.67$：方差比均值难估得多。

## 例 2：认出分布

设 $X_1,X_2,X_3,X_4$ 是来自 $N(0,\sigma^2)$ 的样本。求下列统计量的分布：

$$U=\frac{X_1+X_2}{\sqrt{X_3^2+X_4^2}},\qquad V=\frac{(X_1-X_2)^2}{(X_3+X_4)^2}.$$

### 解

思路是把每一块先标准化，再对照三大分布的构造。

**$U$ 的分布。** $X_1+X_2\sim N(0,2\sigma^2)$，所以 $\frac{X_1+X_2}{\sqrt2\,\sigma}\sim N(0,1)$。$\frac{X_3^2+X_4^2}{\sigma^2}$ 是两个独立标准正态变量的平方和，服从 $\chi^2(2)$。分子只含 $X_1,X_2$，分母只含 $X_3,X_4$，两者独立。按 $t$ 分布的构造，

$$\frac{\dfrac{X_1+X_2}{\sqrt2\,\sigma}}{\sqrt{\dfrac{X_3^2+X_4^2}{\sigma^2}\Big/2}}=\frac{X_1+X_2}{\sqrt{X_3^2+X_4^2}}=U\sim t(2).$$

**$V$ 的分布。** $\frac{X_1-X_2}{\sqrt2\,\sigma}$ 与 $\frac{X_3+X_4}{\sqrt2\,\sigma}$ 都服从 $N(0,1)$ 且独立，它们的平方是两个独立的 $\chi^2(1)$ 变量，自由度都是 $1$，相除得

$$V=\frac{(X_1-X_2)^2/(2\sigma^2)}{(X_3+X_4)^2/(2\sigma^2)}\sim F(1,1).$$

两个结果都不含 $\sigma$。构造 $t$、$F$ 统计量的要领就是让未知的尺度参数在比值中消掉。

## 例 3：样本方差的波动

设 $X_1,\dots,X_n$ 来自 $N(\mu,\sigma^2)$。求 $\operatorname{Var}S^2$ 和 $E(\bar XS^2)$。

### 解

记 $W=\frac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$，则 $EW=n-1$，$\operatorname{Var}W=2(n-1)$。由 $S^2=\frac{\sigma^2}{n-1}W$，

$$\operatorname{Var}S^2=\frac{\sigma^4}{(n-1)^2}\cdot2(n-1)=\frac{2\sigma^4}{n-1}.$$

顺带验证了 $ES^2=\frac{\sigma^2}{n-1}\cdot(n-1)=\sigma^2$。$S^2$ 的标准差与它的期望之比是 $\sqrt{\frac{2}{n-1}}$，$n=9$ 时是 $50\%$，$n=51$ 时仍有 $20\%$。

因为 $\bar X$ 与 $S^2$ 独立，乘积的期望等于期望的乘积：

$$E(\bar XS^2)=E\bar X\cdot ES^2=\mu\sigma^2.$$

第二问如果没有独立性，就得展开一个三次多项式逐项计算。

# 易错点

- 把含未知参数的量当成统计量。$\mu$ 未知时 $\frac{\bar X-\mu}{S/\sqrt n}$ 不是统计量，尽管它的分布 $t(n-1)$ 完全已知；这类量在区间估计里叫枢轴量。
- 自由度差 $1$。$\frac{1}{\sigma^2}\sum(X_i-\mu)^2\sim\chi^2(n)$，而 $\frac{1}{\sigma^2}\sum(X_i-\bar X)^2\sim\chi^2(n-1)$：用 $\bar X$ 代替 $\mu$ 要付出一个自由度。
- 构造 $t$、$F$ 变量时忘了“除以自由度”或忘了检查分子分母独立。$\frac{X_1}{\sqrt{X_2^2+X_3^2}}$ 不服从 $t(2)$，要乘 $\sqrt2$ 才是。
- 混用两种分位数约定。本课程用下侧分位数（$z_{0.975}=1.96$）；不少教材用上侧分位数，把同一个数记作 $z_{0.025}$。查表前先看清表头。
- 把定理 2 当成对任何总体都成立。$\chi^2$、$t$、$F$ 的精确结论以及 $\bar X$ 与 $S^2$ 的独立性都依赖总体是正态的；对任何总体都成立的只有定理 1。

# 题库

## [tf] 难度1
设总体为 $N(\mu,\sigma^2)$，其中 $\sigma$ 已知、$\mu$ 未知，$X_1,\dots,X_n$ 是样本。则 $\dfrac{\bar X-\mu}{\sigma/\sqrt n}$ 是统计量。

= 错

### 解析
统计量不能含未知参数。这里 $\mu$ 未知，拿到数据也算不出 $\frac{\bar X-\mu}{\sigma/\sqrt n}$ 的值，所以它不是统计量。它的分布是 $N(0,1)$，完全已知，但“分布已知”和“是统计量”是两回事。

## [choice] 难度1
设 $X_1,\dots,X_n$ 来自正态总体 $N(\mu,\sigma^2)$，$S^2$ 是样本方差。则 $\dfrac{(n-1)S^2}{\sigma^2}$ 服从

- (x) $\chi^2(n-1)$
- ( ) $\chi^2(n)$
- ( ) $t(n-1)$
- ( ) $N(0,1)$

### 解析
这是正态总体抽样分布定理中关于样本方差的结论。$n$ 个偏差 $X_i-\bar X$ 满足一个线性约束（和为零），所以自由度是 $n-1$ 而不是 $n$；把 $\bar X$ 换成 $\mu$ 才是 $\chi^2(n)$。

## [fill] 难度2
设 $X_1,\dots,X_5$ 相互独立，都服从 $N(0,1)$，$Y=X_1^2+\dots+X_5^2$。则 $\operatorname{Var}Y=$ ____

= 10

### 解析
$Y\sim\chi^2(5)$，$\chi^2(n)$ 的方差是 $2n$，所以 $\operatorname{Var}Y=10$。也可以直接算：$\operatorname{Var}X_i^2=EX_i^4-(EX_i^2)^2=3-1=2$，五项独立相加得 $10$。答成 $5$ 是把期望当成了方差。

## [choice] 难度2
设 $T\sim t(n)$，则 $T^2$ 服从

- ( ) $\chi^2(1)$
- ( ) $\chi^2(n)$
- (x) $F(1,n)$
- ( ) $F(n,1)$

### 解析
$T=\frac{X}{\sqrt{Y/n}}$，其中 $X\sim N(0,1)$，$Y\sim\chi^2(n)$，独立。于是 $T^2=\frac{X^2/1}{Y/n}$，分子 $X^2\sim\chi^2(1)$，符合 $F(1,n)$ 的构造。$F(n,1)$ 是 $\frac{1}{T^2}$ 的分布；$\chi^2(1)$ 只是分子 $X^2$ 的分布。

## [fill] 难度2
总体方差为 $12$，从中抽取容量为 $4$ 的样本 $X_1,\dots,X_4$。则 $E\left[\sum_{i=1}^4(X_i-\bar X)^2\right]=$ ____

= 36

### 解析
$\sum(X_i-\bar X)^2=(n-1)S^2$，而 $ES^2=\sigma^2$ 对任何总体都成立，所以期望是 $(n-1)\sigma^2=3\times12=36$。答成 $48$ 是按 $n\sigma^2$ 算的，那是 $E\sum(X_i-\mu)^2$。

## [choice] 难度3
已知 $F_{0.95}(3,8)=4.07$，$F_{0.95}(8,3)=8.85$（下侧分位数）。则 $F_{0.05}(8,3)$ 约等于

- (x) $0.246$
- ( ) $0.113$
- ( ) $4.07$
- ( ) $-8.85$

### 解析
若 $F\sim F(8,3)$，则 $\frac1F\sim F(3,8)$，所以 $F_{0.05}(8,3)=\frac{1}{F_{0.95}(3,8)}=\frac{1}{4.07}\approx0.246$：取倒数时两个自由度要交换，$p$ 要换成 $1-p$。$0.113=\frac{1}{8.85}$ 忘了交换自由度，它其实是 $F_{0.05}(3,8)$。$F$ 分布只取正值，分位数不可能是负的，$-8.85$ 是照搬了 $t$ 分布的对称性。

## [multi] 难度3
设 $X_1,\dots,X_n$（$n\ge2$）是来自正态总体 $N(\mu,\sigma^2)$ 的样本。下列结论正确的有

- (x) $\bar X$ 与 $S^2$ 相互独立
- (x) $\dfrac{\sqrt n(\bar X-\mu)}{S}\sim t(n-1)$
- ( ) $\dfrac{1}{\sigma^2}\displaystyle\sum_{i=1}^n(X_i-\bar X)^2\sim\chi^2(n)$
- (x) $\dfrac{1}{\sigma^2}\displaystyle\sum_{i=1}^n(X_i-\mu)^2\sim\chi^2(n)$

### 解析
“$\bar X$ 与 $S^2$ 独立”和“$\frac{\sqrt n(\bar X-\mu)}{S}\sim t(n-1)$”是抽样分布定理的内容。用 $\mu$ 作中心时，$\frac{X_i-\mu}{\sigma}$ 是 $n$ 个独立的标准正态变量，平方和 $\frac{1}{\sigma^2}\sum(X_i-\mu)^2$ 服从 $\chi^2(n)$。把 $\mu$ 换成 $\bar X$ 后自由度少 $1$，$\frac{1}{\sigma^2}\sum(X_i-\bar X)^2$ 服从的是 $\chi^2(n-1)$，不是 $\chi^2(n)$。

## [choice] 难度3
设 $X_1,X_2,X_3$ 相互独立，都服从 $N(0,1)$。要使 $c\cdot\dfrac{X_1}{\sqrt{X_2^2+X_3^2}}$ 服从 $t(2)$，常数 $c$ 应取

- ( ) $1$
- (x) $\sqrt2$
- ( ) $\dfrac{1}{\sqrt2}$
- ( ) $2$

### 解析
$X_2^2+X_3^2\sim\chi^2(2)$，$t(2)$ 的构造是 $\frac{X_1}{\sqrt{(X_2^2+X_3^2)/2}}=\sqrt2\cdot\frac{X_1}{\sqrt{X_2^2+X_3^2}}$，所以 $c=\sqrt2$。取 $c=1$ 是忘了把 $\chi^2$ 变量除以自由度；$\frac{1}{\sqrt2}$ 是把自由度乘到了根号里面。

## [tf] 难度3
对任何方差有限的总体，样本均值 $\bar X$ 与样本方差 $S^2$ 都相互独立。

= 错

### 解析
独立性是正态总体特有的。反例：总体为取 $0$、$1$ 各以概率 $\frac12$ 的两点分布，$n=2$。此时 $S^2=\frac{(X_1-X_2)^2}{2}$，$S^2>0$ 当且仅当两次观测不同，也就是当且仅当 $\bar X=\frac12$。知道了 $\bar X$ 就完全知道 $S^2$ 是否为零，两者显然不独立。

## [choice] 难度4
设 $X_1,\dots,X_n,X_{n+1}$（$n\ge2$）相互独立，都服从 $N(\mu,\sigma^2)$。记 $\bar X_n$、$S_n$ 为前 $n$ 个变量的样本均值和样本标准差。要使 $c\cdot\dfrac{X_{n+1}-\bar X_n}{S_n}$ 服从 $t(n-1)$，常数 $c$ 应取

- ( ) $1$
- ( ) $\sqrt n$
- ( ) $\sqrt{\dfrac{n+1}{n}}$
- (x) $\sqrt{\dfrac{n}{n+1}}$

### 解析
$X_{n+1}$ 与 $\bar X_n$ 独立，$X_{n+1}-\bar X_n\sim N\left(0,\sigma^2+\frac{\sigma^2}{n}\right)=N\left(0,\frac{n+1}{n}\sigma^2\right)$，标准化后 $\sqrt{\frac{n}{n+1}}\cdot\frac{X_{n+1}-\bar X_n}{\sigma}\sim N(0,1)$。又 $\frac{(n-1)S_n^2}{\sigma^2}\sim\chi^2(n-1)$，且 $S_n^2$ 与 $\bar X_n$、$X_{n+1}$ 都独立。按 $t$ 分布的构造，

$$\frac{\sqrt{\frac{n}{n+1}}\,(X_{n+1}-\bar X_n)/\sigma}{S_n/\sigma}=\sqrt{\frac{n}{n+1}}\cdot\frac{X_{n+1}-\bar X_n}{S_n}\sim t(n-1).$$

取 $\sqrt n$ 是把 $X_{n+1}-\bar X_n$ 的方差错当成 $\frac{\sigma^2}{n}$，漏掉了 $X_{n+1}$ 自身的方差。这个结果是“预测下一个观测”的基础。

## [open] 难度4
设 $T\sim t(n)$。证明：$n\ge3$ 时 $\operatorname{Var}T=\dfrac{n}{n-2}$；并说明 $n=2$ 时 $T$ 的方差不存在（为无穷）。

### 解析
按定义写 $T=\frac{X}{\sqrt{Y/n}}$，$X\sim N(0,1)$，$Y\sim\chi^2(n)$，$X$ 与 $Y$ 独立。$T$ 的分布关于 $0$ 对称，只要 $ET^2$ 有限就有 $ET=0$，于是 $\operatorname{Var}T=ET^2$。由独立性，

$$ET^2=E\left(X^2\cdot\frac nY\right)=n\,EX^2\cdot E\left(\frac1Y\right)=n\,E\left(\frac1Y\right).$$

$Y$ 的密度是 $\frac{(1/2)^{n/2}}{\Gamma(n/2)}y^{\frac n2-1}e^{-y/2}$（$y>0$），所以

$$E\left(\frac1Y\right)=\frac{(1/2)^{n/2}}{\Gamma(n/2)}\int_0^{+\infty}y^{\frac n2-2}e^{-y/2}\,\dd y.$$

当 $n\ge3$ 时指数 $\frac n2-2>-1$，积分收敛，等于 $\frac{\Gamma\left(\frac n2-1\right)}{(1/2)^{n/2-1}}$。代入并利用 $\Gamma\left(\frac n2\right)=\left(\frac n2-1\right)\Gamma\left(\frac n2-1\right)$：

$$E\left(\frac1Y\right)=\frac12\cdot\frac{1}{\frac n2-1}=\frac{1}{n-2},\qquad\operatorname{Var}T=\frac{n}{n-2}.$$

当 $n=2$ 时被积函数是 $y^{-1}e^{-y/2}$，在 $y\to0^+$ 处像 $\frac1y$ 一样不可积，$E\left(\frac1Y\right)=+\infty$，于是 $ET^2=+\infty$，方差不存在。直观地说，分母 $\sqrt{Y/n}$ 有不小的机会非常接近 $0$，把 $T$ 甩到很远的地方，这就是 $t$ 分布厚尾的来源。

## [open] 难度5
设 $X_1,X_2,X_3$ 是来自 $N(\mu,\sigma^2)$ 的样本。令 $Z_i=X_i-\mu$，

$$Y_1=\frac{Z_1+Z_2+Z_3}{\sqrt3},\qquad Y_2=\frac{Z_1-Z_2}{\sqrt2},\qquad Y_3=\frac{Z_1+Z_2-2Z_3}{\sqrt6}.$$

(1) 证明 $Y_1,Y_2,Y_3$ 相互独立，都服从 $N(0,\sigma^2)$。
(2) 证明 $\sum_{i=1}^3(X_i-\bar X)^2=Y_2^2+Y_3^2$。
(3) 由此推出 $\bar X$ 与 $S^2$ 独立，且 $\dfrac{2S^2}{\sigma^2}\sim\chi^2(2)$。

### 解析
**(1)** 变换 $(z_1,z_2,z_3)\mapsto(y_1,y_2,y_3)$ 是线性的，系数矩阵的三行

$$\frac{1}{\sqrt3}(1,1,1),\qquad\frac{1}{\sqrt2}(1,-1,0),\qquad\frac{1}{\sqrt6}(1,1,-2)$$

长度都是 $1$ 且两两正交（逐对算内积：$1-1+0=0$，$1+1-2=0$，$1-1+0=0$）。所以这是正交变换：它可逆，Jacobi 行列式的绝对值为 $1$，并且保持平方和，$y_1^2+y_2^2+y_3^2=z_1^2+z_2^2+z_3^2$。

$Z_1,Z_2,Z_3$ 独立同分布于 $N(0,\sigma^2)$，联合密度为 $(2\pi\sigma^2)^{-3/2}\exp\left(-\frac{z_1^2+z_2^2+z_3^2}{2\sigma^2}\right)$。由变量变换公式，$(Y_1,Y_2,Y_3)$ 的联合密度为

$$(2\pi\sigma^2)^{-3/2}\exp\left(-\frac{y_1^2+y_2^2+y_3^2}{2\sigma^2}\right)=\prod_{k=1}^3\frac{1}{\sqrt{2\pi}\,\sigma}e^{-y_k^2/(2\sigma^2)}.$$

它分解成三个 $N(0,\sigma^2)$ 密度的乘积，所以 $Y_1,Y_2,Y_3$ 相互独立，都服从 $N(0,\sigma^2)$。

**(2)** 注意 $Y_1=\sqrt3(\bar X-\mu)$，且 $X_i-\bar X=Z_i-\bar Z$。于是

$$\sum_{i=1}^3(X_i-\bar X)^2=\sum_{i=1}^3Z_i^2-3\bar Z^2=\left(Y_1^2+Y_2^2+Y_3^2\right)-Y_1^2=Y_2^2+Y_3^2.$$

**(3)** $\bar X=\mu+\frac{Y_1}{\sqrt3}$ 只是 $Y_1$ 的函数，$S^2=\frac12\left(Y_2^2+Y_3^2\right)$ 只是 $(Y_2,Y_3)$ 的函数。$Y_1$ 与 $(Y_2,Y_3)$ 独立，所以 $\bar X$ 与 $S^2$ 独立。又

$$\frac{2S^2}{\sigma^2}=\left(\frac{Y_2}{\sigma}\right)^2+\left(\frac{Y_3}{\sigma}\right)^2$$

是两个独立标准正态变量的平方和，服从 $\chi^2(2)$，即 $\frac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$ 在 $n=3$ 时的情形。对一般的 $n$，把第一行取为 $\frac{1}{\sqrt n}(1,\dots,1)$、其余各行补成正交矩阵，论证一字不改。
