---
id: g-nt-sieve
summary: 筛法用带截断的容斥估计“筛剩的数”，圆法用指数和的积分数加性方程的解；两者是 Goldbach 型问题的主要工具。
---

# 直觉

素数是用乘法定义的，但数论里最著名的问题偏偏是加法的：有无穷多对孪生素数 $(p,p+2)$ 吗？每个大于 $2$ 的偶数都是两个素数之和吗（Goldbach 猜想）？$\zeta$ 函数擅长处理乘法结构，对这类问题使不上劲。二十世纪发展出两套专门的工具。

**筛法**是 Eratosthenes 筛的定量化。要数 $x$ 以内的素数，就从 $1,\dots,x$ 中划掉 $2$ 的倍数、$3$ 的倍数、$5$ 的倍数……用容斥原理把“剩下多少”写成公式并不难，难的是误差：每一项“$d$ 的倍数有 $x/d$ 个”都有不超过 $1$ 的舍入误差，而容斥有 $2^{\pi(z)}$ 项，误差的总和很快淹没主项。Brun 的发现是：容斥不必做完，在适当的地方截断，可以得到真正的上界和下界，项数却少得多。Selberg 则把“怎样选权重最划算”变成一个二次型的极值问题。

**圆法**走的是傅里叶分析的路。方程 $n=p_1+p_2+p_3$ 的解数可以写成指数和 $S(\alpha)=\sum_pe^{2\pi i\alpha p}$ 的三次方在 $[0,1]$ 上的积分。关键的观察是：$S(\alpha)$ 只在分母很小的有理数附近才大，因为素数在模 $q$ 的各剩余类中均匀分布；在别处，相位互相抵消。于是积分的主要部分来自这些“优弧”，可以算出一个漂亮的主项；其余“劣弧”上的贡献要证明是小的，这是全部困难所在。

# 讲解

## 筛法的基本设置

给定有限整数集（或序列）$\mathcal A$，素数集 $\mathcal P$，参数 $z$。令 $P(z)=\prod_{p<z,\,p\in\mathcal P}p$，**筛函数**为
$$S(\mathcal A,\mathcal P,z)=\#\{a\in\mathcal A:\gcd(a,P(z))=1\}.$$
筛法的输入是“$\mathcal A$ 中 $d$ 的倍数有多少”：
$$\mathcal A_d=\#\{a\in\mathcal A:d\mid a\}=X\,g(d)+r_d,$$
其中 $X\approx|\mathcal A|$，$g$ 是积性的“密度函数”，$r_d$ 是余项。

**Legendre 公式。** 由 $\sum_{d\mid m}\mu(d)=\mathbf 1_{m=1}$，
$$S(\mathcal A,\mathcal P,z)=\sum_{d\mid P(z)}\mu(d)\mathcal A_d=X\prod_{p<z}(1-g(p))+\sum_{d\mid P(z)}\mu(d)r_d.$$
取 $\mathcal A=\{n\le x\}$，$g(d)=\frac1d$，$|r_d|\le1$，$z=\sqrt x$（设 $\sqrt x$ 不是素数），左边是 $\pi(x)-\pi(\sqrt x)+1$。但余项之和可以大到 $2^{\pi(z)}$，只有 $z$ 是 $\log x$ 量级时才可控。而且“主项”本身也不可信：由 Mertens 定理 $\prod_{p<z}(1-\frac1p)\sim\frac{e^{-\gamma}}{\log z}$，取 $z=\sqrt x$ 得 $2e^{-\gamma}\frac{x}{\log x}\approx1.12\frac{x}{\log x}$，与素数定理不符。余项不是可以忽略的小量。

## Brun 筛

把 Möbius 函数的恒等式换成不等式（Bonferroni 不等式）：对任意 $m\ge1$、$k\ge0$，
$$\sum_{\substack{d\mid m\\\omega(d)\le2k+1}}\mu(d)\ \le\ \mathbf 1_{m=1}\ \le\sum_{\substack{d\mid m\\\omega(d)\le2k}}\mu(d),$$
其中 $\omega(d)$ 是素因子个数。只保留素因子少的 $d$，项数大大减少，$z$ 可以从 $\log x$ 量级提高到 $x^{c/\log\log x}$（$c>0$ 是小常数），余项仍然可控；下面定理中的因子 $(\log\log x)^2$ 就是这样来的。Brun 随后又改进了截断方式：把素数按大小分段，对每一段分别限制素因子的个数，这时 $z$ 可以取到 $x$ 的一个小幂次。代价是得到的不再是渐近公式，而是上界和下界。

**定理（Brun，1919）** 记 $\pi_2(x)=\#\{p\le x:p+2\text{ 也是素数}\}$。则 $\pi_2(x)\ll\dfrac{x(\log\log x)^2}{(\log x)^2}$。因此孪生素数的倒数和
$$\sum_{p,\,p+2\text{ 均为素数}}\left(\frac1p+\frac1{p+2}\right)$$
收敛（其值 $\approx1.902$，称为 Brun 常数）。

对比 $\sum_p\frac1p$ 发散：孪生素数即使有无穷多对，也比全体素数稀疏得多。Brun 还用改进后的下界筛证明了：存在无穷多个 $n$ 使 $n$ 与 $n+2$ 都至多有 $9$ 个素因子；每个充分大的偶数是两个这种“殆素数”之和。

## Selberg 筛

Selberg 的上界筛基于一个极简单的不等式：任取实数 $\lambda_d$，$\lambda_1=1$，则
$$\mathbf 1_{\gcd(a,P(z))=1}\le\Big(\sum_{d\mid\gcd(a,P(z))}\lambda_d\Big)^2.$$
（$\gcd=1$ 时右边是 $\lambda_1^2=1$；否则右边是平方，非负。）对 $a\in\mathcal A$ 求和：
$$S(\mathcal A,\mathcal P,z)\le\sum_{d_1,d_2}\lambda_{d_1}\lambda_{d_2}\mathcal A_{[d_1,d_2]}=X\sum_{d_1,d_2}\lambda_{d_1}\lambda_{d_2}\,g([d_1,d_2])+\sum_{d_1,d_2}\lambda_{d_1}\lambda_{d_2}r_{[d_1,d_2]}.$$
限制 $\lambda_d$ 只在 $d<\sqrt D$ 上非零（控制余项），再在约束 $\lambda_1=1$ 下把主项的二次型取到最小。这个极值问题可以显式求解：

**定理（Selberg）** 设对每个 $p\mid P(z)$ 有 $0<g(p)<1$，$h(d)=\prod_{p\mid d}\frac{g(p)}{1-g(p)}$，$G=\sum_{d<\sqrt D,\ d\mid P(z)}h(d)$。则
$$S(\mathcal A,\mathcal P,z)\le\frac XG+\sum_{d<D,\ d\mid P(z)}3^{\omega(d)}|r_d|.$$

典型推论：

- **Brun–Titchmarsh 不等式**：对 $1\le q<x$，$\gcd(a,q)=1$，$\pi(x;q,a)\le\dfrac{2x}{\varphi(q)\log(x/q)}$。它对很大的模 $q$ 也成立，这是目前素数定理型的结果做不到的。
- **孪生素数的上界**：记 $C_2=\prod_{p>2}\left(1-\frac{1}{(p-1)^2}\right)\approx0.66$，猜想的真值是 $2C_2\frac{x}{(\log x)^2}$。只用 Selberg 筛得到的上界是它的 $8$ 倍；对 $\{p+2\}$ 用筛法，并用 Bombieri–Vinogradov 定理控制余项，得到 $\pi_2(x)\le(8+o(1))\,C_2\dfrac{x}{(\log x)^2}$，是猜想值的 $4$ 倍（Bombieri–Davenport，1966）。此后的改进把倍数降到了约 $3.3$，但离 $1$ 仍然很远。

**奇偶性障碍（Selberg）。** 上面的“多出常数倍”不是技术缺陷。经典筛法只使用 $\mathcal A_d$ 的信息，而这类信息无法区分“有奇数个素因子的数”与“有偶数个素因子的数”。所以单靠筛法得不到素数个数的正下界，上界也总差一个常数因子。要突破它必须加入筛法之外的输入。

**陈景润定理（1973）** 每个充分大的偶数都可以写成 $p+P_2$，其中 $p$ 是素数，$P_2$ 是素数或两个素数的乘积。同样，存在无穷多个素数 $p$ 使 $p+2$ 至多有两个素因子。这是在奇偶性障碍之下筛法所能达到的极限。

## Hardy–Littlewood 圆法

记 $e(x)=e^{2\pi ix}$。出发点是正交性
$$\int_0^1e(\alpha m)\,\dd\alpha=\begin{cases}1,&m=0,\\0,&m\in\Z\setminus\{0\}.\end{cases}$$
对三素数问题，令 $S(\alpha)=\sum_{k\le n}\Lambda(k)e(k\alpha)$。则带权的表示数
$$R(n)=\sum_{k_1+k_2+k_3=n}\Lambda(k_1)\Lambda(k_2)\Lambda(k_3)=\int_0^1S(\alpha)^3e(-n\alpha)\,\dd\alpha.$$

**$S(\alpha)$ 在哪里大。** 在有理点 $\alpha=\frac aq$（$\gcd(a,q)=1$）处，把 $k$ 按模 $q$ 的剩余类分组。素数在 $\varphi(q)$ 个互素剩余类中均匀分布，所以
$$S\left(\frac aq\right)\approx\frac{n}{\varphi(q)}\sum_{\substack{b\bmod q\\\gcd(b,q)=1}}e\left(\frac{ab}{q}\right)=\frac{\mu(q)}{\varphi(q)}\,n.$$
$q$ 小时这与平凡上界 $n$ 同阶；$q$ 大时很小。

**优弧与劣弧。** 取 $P=(\log n)^B$。**优弧** $\mathfrak M$ 是所有 $q\le P$ 的 $\frac aq$ 附近小区间的并，**劣弧** $\mathfrak m=[0,1]\setminus\mathfrak M$。

- 优弧上用算术级数的素数定理（Siegel–Walfisz）把 $S(\alpha)$ 换成显式的近似，积分给出主项
$$\int_{\mathfrak M}\approx\frac12\,\mathfrak S(n)\,n^2,\qquad\mathfrak S(n)=\prod_{p\mid n}\left(1-\frac1{(p-1)^2}\right)\prod_{p\nmid n}\left(1+\frac1{(p-1)^3}\right).$$
$\mathfrak S(n)$ 称为**奇异级数**，是各素数处“局部解密度”的乘积；$\frac12n^2$ 来自实数上的体积（奇异积分）。
- 劣弧上，
$$\left|\int_{\mathfrak m}S(\alpha)^3e(-n\alpha)\dd\alpha\right|\le\sup_{\mathfrak m}|S(\alpha)|\cdot\int_0^1|S(\alpha)|^2\dd\alpha.$$
由 Parseval 等式 $\int_0^1|S|^2=\sum_{k\le n}\Lambda(k)^2\le n\log n$；Vinogradov 的核心贡献是对素数上的指数和证明 $\sup_{\mathfrak m}|S(\alpha)|\ll n(\log n)^{-A}$。两者相乘是 $n^2(\log n)^{1-A}$，比主项小。

**定理（Vinogradov，1937）** $R(n)=\frac12\mathfrak S(n)n^2+O\left(n^2(\log n)^{-A}\right)$。$n$ 为奇数时 $\mathfrak S(n)\ge2C_2>1$，所以每个充分大的奇数都是三个素数之和。

Helfgott 在 2013 年把“充分大”降到可以用计算机验证的范围，从而证明了每个大于 $5$ 的奇数都是三个素数之和。

**为什么二素数问题做不动。** 对偶数 $n=p_1+p_2$，表示数是 $\int_0^1S(\alpha)^2e(-n\alpha)\dd\alpha$，期望的主项是 $n$ 的量级。但劣弧上能用的只有 $\int|S|^2\approx n\log n$，这已经不比主项小了；没有多余的一个因子 $S$ 可以用上确界来估计。目前已知的是：例外的偶数很少（不超过 $x$ 的例外个数 $\ll x^{1-\delta}$），以及陈景润定理。

圆法最初是为 Waring 问题（把 $n$ 表成 $s$ 个 $k$ 次幂之和）和分拆数的渐近公式发明的；孪生素数的猜想渐近式 $\pi_2(x)\sim2C_2\frac{x}{(\log x)^2}$ 也来自同样的启发式计算。

# 例题

## 例 1：用 Legendre 公式算 $\pi(100)$

用 $2,3,5,7$ 筛 $\{1,\dots,100\}$，求 $\pi(100)$。

### 解

不超过 $100$ 且不被 $2,3,5,7$ 整除的数，是 $1$ 以及 $(10,100]$ 中的全部素数（合数必有不超过 $\sqrt{100}=10$ 的素因子）。所以
$$\pi(100)-\pi(10)+1=\sum_{d\mid210}\mu(d)\left\lfloor\frac{100}{d}\right\rfloor.$$
按 $d$ 的素因子个数分组：

- $d=1$：$100$；
- 一个素因子：$-(50+33+20+14)=-117$；
- 两个素因子（$d=6,10,14,15,21,35$）：$+(16+10+7+6+4+2)=+45$；
- 三个素因子（$d=30,42,70,105$）：$-(3+2+1+0)=-6$；
- $d=210$：$+0$。

合计 $100-117+45-6=22$。所以 $\pi(100)=22+\pi(10)-1=22+4-1=25$。

这里只有 $16$ 项，误差无关紧要。但筛到 $\sqrt x$ 需要 $2^{\pi(\sqrt x)}$ 项，$x=10^6$ 时已是 $2^{168}$ 项。

## 例 2：奇异级数的局部因子

解释三素数问题的奇异级数 $\mathfrak S(n)$ 在 $p=2$ 处的因子，并说明 $n$ 为偶数时 $\mathfrak S(n)=0$ 的含义。

### 解

$p$ 处的因子度量：方程 $x_1+x_2+x_3\equiv n\pmod p$ 在“$x_i$ 都与 $p$ 互素”的限制下，解数与“随机期望”之比。大素数不被 $p$ 整除，所以它们模 $p$ 只落在非零剩余类中。

取 $p=2$：与 $2$ 互素的剩余类只有 $1$，三个奇数之和 $\equiv1\pmod2$。

- $n$ 为奇数：唯一的组合 $(1,1,1)$ 是解，解数 $1$；随机期望是 $\frac{(p-1)^3}{p}=\frac12$；比值 $2=1+\frac{1}{(2-1)^3}$。
- $n$ 为偶数：没有解，比值 $0=1-\frac{1}{(2-1)^2}$。

所以 $n$ 为偶数时 $\mathfrak S(n)=0$，主项消失。这是“三个奇素数之和不可能是偶数”这个显然事实在公式里的体现：圆法的主项自动记住了所有的同余障碍。

对奇数 $n$，$p=2$ 的因子是 $2$，其余因子至少是 $1-\frac1{(p-1)^2}$，所以 $\mathfrak S(n)\ge2\prod_{p>2}\left(1-\frac{1}{(p-1)^2}\right)=2C_2\approx1.32$，主项确实是 $n^2$ 的量级。

## 例 3：三个素数与两个素数的差别

设 $S(\alpha)=\sum_{k\le n}\Lambda(k)e(k\alpha)$。计算 $\int_0^1|S(\alpha)|^2\dd\alpha$ 的量级，并说明它对劣弧估计意味着什么。

### 解

展开并用正交性：
$$\int_0^1|S(\alpha)|^2\dd\alpha=\sum_{k,l\le n}\Lambda(k)\Lambda(l)\int_0^1e((k-l)\alpha)\dd\alpha=\sum_{k\le n}\Lambda(k)^2\le\log n\cdot\psi(n)\sim n\log n.$$

**三素数。** 劣弧的贡献 $\le\sup_{\mathfrak m}|S|\cdot\int_0^1|S|^2\ll\frac{n}{(\log n)^A}\cdot n\log n=\frac{n^2}{(\log n)^{A-1}}$。主项是 $n^2$ 量级，取 $A>1$ 就够了。

**二素数。** 劣弧的贡献只能用 $\int_{\mathfrak m}|S|^2\le n\log n$ 来控制，而主项（$\Lambda$ 加权后）是 $n$ 量级。上界反而比主项大一个 $\log n$。$L^2$ 范数是等式，没有改进的余地；要证明二元 Goldbach 猜想，必须在劣弧上看到 $S(\alpha)^2e(-n\alpha)$ 的**相位抵消**，而不仅是绝对值小，这超出了现有方法。

# 易错点

- 把 Brun 定理读成“孪生素数有限”。倒数和收敛与有无穷多对并不矛盾（平方数的倒数和也收敛）。孪生素数猜想至今未决。
- 以为筛法的主项 $X\prod(1-g(p))$ 给出渐近公式。筛到 $z=\sqrt x$ 时主项本身就差一个常数因子 $2e^{-\gamma}$；筛法一般只给不等式。
- 混淆 Vinogradov 定理与 Goldbach 猜想。前者是奇数表为**三个**素数之和（已证明）；后者是偶数表为**两个**素数之和（未证明），圆法在劣弧上恰好差一点。
- 认为陈景润定理中的 $P_2$ 一定是两个素数之积。$P_2$ 表示“至多两个素因子”，包括素数本身；定理并没有断言哪一种情形发生。
- 忽略奇异级数。主项不是简单的 $\frac{n^2}{2}$，还要乘上 $\mathfrak S(n)$；它依赖 $n$ 的算术性质，并在有同余障碍时为零。

# 题库

## [fill] 难度2
用容斥原理（Legendre 公式）计算：$1,2,\dots,50$ 中与 $30$ 互素的整数共有 ____ 个。

= 14

### 解析
$\sum_{d\mid30}\mu(d)\lfloor50/d\rfloor=50-(25+16+10)+(8+5+3)-1=14$。它们是 $1,7,11,13,17,19,23,29,31,37,41,43,47,49$。注意 $49=7^2$ 没有被筛掉：只用 $2,3,5$ 筛，筛剩的数未必是素数，因为 $\sqrt{50}>7$。

## [tf] 难度2
Brun 定理表明孪生素数只有有限多对。

= 错

### 解析
Brun 定理说的是孪生素数的倒数和收敛，即孪生素数“稀疏”。收敛的级数可以有无穷多项，所以它不能推出有限性。孪生素数是否有无穷多对仍是未解决的猜想；经同行评议的最好结果是：存在无穷多对相邻素数，其差不超过 $246$（2026 年有预印本给出略小的界）。

## [choice] 难度3
陈景润定理（1973）的内容是

- (x) 每个充分大的偶数都是一个素数与一个至多有两个素因子的数之和
- ( ) 每个充分大的偶数都是两个素数之和
- ( ) 每个充分大的奇数都是三个素数之和
- ( ) 每个充分大的偶数都是两个各有至多 $9$ 个素因子的数之和

### 解析
陈景润定理常记作“$1+2$”。“两个素数之和”是 Goldbach 猜想本身，尚未证明。“奇数是三个素数之和”是 Vinogradov 定理，用的是圆法。“$9+9$”是 Brun 在 1920 年前后用他的筛法得到的最初结果，陈景润定理是这一系列改进的终点。

## [multi] 难度3
下列命题中，截至 2026 年已被证明的有

- (x) 每个大于 $5$ 的奇数都是三个素数之和
- ( ) 每个大于 $2$ 的偶数都是两个素数之和
- (x) 存在无穷多对相邻素数，其差不超过 $246$
- (x) 孪生素数的倒数和收敛

### 解析
“大于 $5$ 的奇数是三个素数之和”是三元 Goldbach 问题：Vinogradov 证明了充分大的情形，Helfgott 于 2013 年完成全部情形。相邻素数之差不超过 $246$ 的结论来自张益唐 2013 年的突破（最初的界是 $7\times10^7$）以及 Maynard、Tao 与 Polymath 计划的改进。孪生素数的倒数和收敛是 Brun 定理。“大于 $2$ 的偶数是两个素数之和”是二元 Goldbach 猜想，仍未解决。

## [fill] 难度3
设 $3\mid n$。三素数问题的奇异级数 $\mathfrak S(n)$ 在 $p=3$ 处的局部因子 $1-\dfrac{1}{(p-1)^2}$ 等于 ____

= 3/4

### 解析
$1-\frac1{(3-1)^2}=\frac34$。直接数：模 $3$ 的非零剩余类是 $1,2$，满足 $x_1+x_2+x_3\equiv0\pmod3$ 的只有 $(1,1,1)$ 和 $(2,2,2)$，共 $2$ 组；随机期望是 $\frac{2^3}{3}=\frac83$；比值 $2\div\frac83=\frac34$。

## [choice] 难度4
圆法能证明三素数定理却证明不了二元 Goldbach 猜想，根本原因是

- (x) 二元情形下劣弧的贡献只能用 $\int_0^1|S|^2\approx n\log n$ 控制，而这不小于主项的量级
- ( ) 二元情形下优弧上的主项恒等于零
- ( ) 二元情形下奇异级数对所有偶数 $n$ 都发散
- ( ) 指数和 $S(\alpha)$ 在分母小的有理点附近太小，无法产生主项

### 解析
三元情形有三个因子 $S$，可以拿出一个取上确界（Vinogradov 估计），其余两个用 Parseval 等式；二元情形只剩 $|S|^2$，Parseval 给出的 $n\log n$ 已经超过期望主项的量级 $n$。优弧上的主项并不为零：对偶数 $n$ 它给出猜想的渐近式 $\mathfrak S_2(n)\,n$，奇异级数收敛且为正。$S(\alpha)$ 在小分母有理点附近恰恰是大的。

## [open] 难度4
设 $\pi_2(x)$ 是不超过 $x$ 的、使 $p+2$ 也是素数的素数 $p$ 的个数。假设存在常数 $C$ 使 $\pi_2(x)\le\dfrac{Cx}{(\log x)^2}$ 对一切 $x\ge3$ 成立。证明 $\sum_{p,\,p+2\text{ 均为素数}}\dfrac1p$ 收敛。

### 解析
若孪生素数只有有限对，结论显然。否则把这些素数从小到大排成 $p_1<p_2<\cdots$（$p_1=3$）。按定义 $\pi_2(p_m)=m$，由假设
$$m=\pi_2(p_m)\le\frac{Cp_m}{(\log p_m)^2},\qquad\text{即}\qquad p_m\ge\frac{m(\log p_m)^2}{C}.$$
因为 $p_m>m$，有 $\log p_m>\log m$，所以对 $m\ge2$
$$\frac1{p_m}\le\frac{C}{m(\log m)^2}.$$
而 $\sum_{m\ge2}\frac{1}{m(\log m)^2}$ 收敛（积分判别法：$\int_2^\infty\frac{\dd t}{t\log^2t}=\frac1{\log2}$）。由比较判别法 $\sum_m\frac1{p_m}$ 收敛。

注：即使只有 Brun 原始的界 $\pi_2(x)\ll\frac{x(\log\log x)^2}{(\log x)^2}$，同样的论证给出 $\frac1{p_m}\ll\frac{(\log\log m)^2}{m(\log m)^2}$，级数仍然收敛。对比素数全体：$\pi(x)\sim\frac x{\log x}$ 给出 $p_m\sim m\log m$，$\sum\frac1{m\log m}$ 发散。分母上多出的一个 $\log$ 正是收敛与发散的分界。

## [open] 难度5
设 $p$ 是素数，$n$ 是整数，$N_p(n)$ 是满足 $x_1+x_2+x_3\equiv n\pmod p$ 的三元组 $(x_1,x_2,x_3)\in(\F_p^\times)^3$ 的个数。用加法特征的正交性证明
$$N_p(n)=\frac{(p-1)^3}{p}\cdot\begin{cases}1-\dfrac{1}{(p-1)^2},&p\mid n,\\ 1+\dfrac{1}{(p-1)^3},&p\nmid n.\end{cases}$$

### 解析
记 $e_p(x)=e^{2\pi ix/p}$。对 $m\in\F_p$，$\frac1p\sum_{t\in\F_p}e_p(tm)$ 在 $m=0$ 时为 $1$，否则为 $0$。取 $m=x_1+x_2+x_3-n$ 并对 $x_i\in\F_p^\times$ 求和：
$$N_p(n)=\frac1p\sum_{t\in\F_p}e_p(-tn)\Big(\sum_{x\ne0}e_p(tx)\Big)^3.$$

**内层和。** $t=0$ 时 $\sum_{x\ne0}1=p-1$。$t\ne0$ 时 $\sum_{x\in\F_p}e_p(tx)=0$，去掉 $x=0$ 的项 $1$，得 $\sum_{x\ne0}e_p(tx)=-1$。于是
$$N_p(n)=\frac1p\Big[(p-1)^3+(-1)^3\sum_{t\ne0}e_p(-tn)\Big]=\frac1p\Big[(p-1)^3-\sum_{t\ne0}e_p(-tn)\Big].$$

**外层和。** 若 $p\mid n$，每项为 $1$，$\sum_{t\ne0}e_p(-tn)=p-1$；若 $p\nmid n$，完整的和为 $0$，去掉 $t=0$ 得 $-1$。

所以
$$N_p(n)=\begin{cases}\dfrac{(p-1)^3-(p-1)}{p}=\dfrac{(p-1)^3}{p}\left(1-\dfrac{1}{(p-1)^2}\right),&p\mid n,\\ \dfrac{(p-1)^3+1}{p}=\dfrac{(p-1)^3}{p}\left(1+\dfrac{1}{(p-1)^3}\right),&p\nmid n.\end{cases}$$

$\frac{(p-1)^3}{p}$ 是“三个随机的非零剩余之和恰为 $n$”的期望个数，括号里的修正因子正是奇异级数 $\mathfrak S(n)$ 在 $p$ 处的 Euler 因子。这个计算是圆法在有限域 $\F_p$ 上的缩影：$t=0$ 对应主项，$t\ne0$ 对应其余频率。
