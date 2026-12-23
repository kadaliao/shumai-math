---
id: u-prob-charfn
summary: 矩母函数与特征函数把分布编码成函数：求矩、处理独立和、证明极限定理，都依靠唯一性定理与连续性定理。
---

# 直觉

求独立随机变量之和 $X+Y$ 的密度，要算积分 $\int f_X(x)f_Y(z-x)\,\dd x$（称为卷积）。两个变量还好，$n$ 个变量相加就要做 $n-1$ 次这样的积分，几乎没法直接算。数学里对付卷积的标准办法是做一个“变换”，把卷积变成乘法——就像对数把乘法变成加法。对随机变量，这个变换就是取 $e^{tX}$ 的期望：若 $X$、$Y$ 独立，则 $E e^{t(X+Y)}=E e^{tX}\cdot E e^{tY}$，和的问题变成了乘积。

函数 $M(t)=Ee^{tX}$ 还有一个好处。把 $e^{tX}$ 展开成 $1+tX+\frac{t^2X^2}{2!}+\cdots$ 再取期望，$t^k$ 的系数正是 $\frac{E X^k}{k!}$：所有的矩都被打包进了一个函数，所以它叫**矩母函数**。它的缺点是 $e^{tX}$ 可能太大，期望是无穷。

补救的办法是把实数 $t$ 换成纯虚数 $\mathrm it$：$\left|e^{\mathrm itX}\right|=1$，期望永远存在。这样得到的 $\varphi(t)=Ee^{\mathrm itX}$ 叫**特征函数**，对连续型随机变量来说它就是密度的 Fourier 变换。它与分布一一对应（唯一性定理），并且“分布收敛”等价于“特征函数收敛”（连续性定理）。后面的中心极限定理就是靠这两条证明的。

# 讲解

## 矩母函数

随机变量 $X$ 的**矩母函数**定义为

$$M_X(t)=E\,e^{tX},$$

定义域是使这个期望有限的 $t$。若 $M_X$ 在 $0$ 的某个邻域 $(-h,h)$ 内有限，就说 $X$ 的矩母函数存在。此时有：

1. **生成矩**：$X$ 的各阶矩都存在，且 $M_X^{(k)}(0)=E X^k$；
2. **线性变换**：$M_{aX+b}(t)=e^{bt}M_X(at)$；
3. **独立和**：若 $X$、$Y$ 独立，则 $M_{X+Y}(t)=M_X(t)M_Y(t)$；
4. **唯一性**：若 $M_X(t)=M_Y(t)$ 在 $0$ 的某个邻域内成立，则 $X$ 与 $Y$ 同分布。

局限在于它可能不存在：Cauchy 分布连期望都没有；对数正态分布（$X=e^Z$，$Z\sim N(0,1)$）各阶矩 $EX^k=e^{k^2/2}$ 都有限，但对任何 $t>0$ 都有 $Ee^{tX}=+\infty$。

## 特征函数

$X$ 的**特征函数**定义为

$$\varphi_X(t)=E\,e^{\mathrm itX}=E\cos(tX)+\mathrm i\,E\sin(tX),\quad t\in\R.$$

连续型时 $\varphi_X(t)=\int_{-\infty}^{+\infty}e^{\mathrm itx}f(x)\,\dd x$。当矩母函数存在时，形式上 $\varphi_X(t)=M_X(\mathrm it)$。基本性质：

1. $\varphi(0)=1$，$|\varphi(t)|\le1$，$\varphi(-t)=\overline{\varphi(t)}$；
2. $\varphi$ 在 $\R$ 上一致连续；
3. $\varphi_{aX+b}(t)=e^{\mathrm ibt}\varphi_X(at)$；
4. 若 $X$、$Y$ 独立，则 $\varphi_{X+Y}(t)=\varphi_X(t)\varphi_Y(t)$；
5. 若 $E|X|^k<\infty$，则 $\varphi$ 有 $k$ 阶连续导数，$\varphi^{(k)}(0)=\mathrm i^kE X^k$，并且在 $t\to0$ 时

$$\varphi(t)=\sum_{j=0}^k\frac{(\mathrm it)^j}{j!}E X^j+o(t^k);$$

6. $\varphi$ 取实值当且仅当 $X$ 与 $-X$ 同分布（分布关于 $0$ 对称）。

性质 1 说明并非任何函数都能当特征函数：必须在 $0$ 处取 $1$，模不超过 $1$。性质 5 中 $k=2$ 的展开式 $\varphi(t)=1+\mathrm it\,EX-\frac{t^2}{2}E X^2+o(t^2)$ 是证明中心极限定理的关键。

## 常见分布的矩母函数与特征函数

| 分布 | 矩母函数 $M(t)$ | 特征函数 $\varphi(t)$ |
| --- | --- | --- |
| 常数 $c$ | $e^{ct}$ | $e^{\mathrm ict}$ |
| $B(n,p)$，$q=1-p$ | $(pe^t+q)^n$ | $(pe^{\mathrm it}+q)^n$ |
| $P(\lambda)$ | $\exp\left(\lambda(e^t-1)\right)$ | $\exp\left(\lambda(e^{\mathrm it}-1)\right)$ |
| $Exp(\lambda)$ | $\dfrac{\lambda}{\lambda-t}$（$t<\lambda$） | $\dfrac{\lambda}{\lambda-\mathrm it}$ |
| $\Gamma(\alpha,\lambda)$ | $\left(\dfrac{\lambda}{\lambda-t}\right)^\alpha$（$t<\lambda$） | $\left(1-\dfrac{\mathrm it}{\lambda}\right)^{-\alpha}$ |
| $N(\mu,\sigma^2)$ | $\exp\left(\mu t+\frac{\sigma^2t^2}{2}\right)$ | $\exp\left(\mathrm i\mu t-\frac{\sigma^2t^2}{2}\right)$ |
| Cauchy，密度 $\frac{1}{\pi(1+x^2)}$ | 不存在 | $e^{-\lvert t\rvert}$ |

## 唯一性定理与逆转公式

**唯一性定理**　若 $\varphi_X(t)=\varphi_Y(t)$ 对一切 $t$ 成立，则 $X$ 与 $Y$ 同分布。

也就是说，分布函数与特征函数互相唯一决定。当 $\int_{-\infty}^{+\infty}|\varphi(t)|\,\dd t<\infty$ 时，还可以把密度明确写出来（Fourier 逆变换）：

$$f(x)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}e^{-\mathrm itx}\varphi(t)\,\dd t.$$

唯一性定理的典型用法是“认分布”：算出某个随机变量的特征函数，发现它和表中某个分布的一样，就可以断定它服从那个分布。正态分布、泊松分布、Γ 分布的可加性（独立的同类变量之和仍属同类），用这个办法都只需一行（见例 2）。

## 连续性定理

称随机变量列 $X_n$ **依分布收敛**于 $X$，如果它们的分布函数满足 $F_n(x)\to F(x)$ 在 $F$ 的每个连续点 $x$ 处成立（“收敛性与大数定律”一节详细讨论这个概念）。

**连续性定理**（Lévy）　$X_n$ 依分布收敛于 $X$，当且仅当对每个 $t$ 有 $\varphi_{X_n}(t)\to\varphi_X(t)$。更一般地，若 $\varphi_{X_n}(t)$ 逐点收敛到某个函数 $g(t)$，且 $g$ 在 $t=0$ 处连续，则 $g$ 是某个分布的特征函数，$X_n$ 依分布收敛到该分布。

“在 $0$ 处连续”不能省：$X_n\sim N(0,n)$ 的特征函数 $e^{-nt^2/2}$ 逐点收敛到一个在 $0$ 处间断的函数（$t=0$ 时为 $1$，其余为 $0$），而 $X_n$ 的概率向两侧无限散开，并不依分布收敛。

# 例题

## 例 1：用矩母函数求 Γ 分布的期望与方差

设 $X\sim\Gamma(\alpha,\lambda)$，求 $M_X(t)$，并由此求 $EX$ 和 $\operatorname{Var}X$。

### 解

**求矩母函数。** 对 $t<\lambda$，

$$M_X(t)=\int_0^{+\infty}e^{tx}\frac{\lambda^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\lambda x}\,\dd x=\frac{\lambda^\alpha}{(\lambda-t)^\alpha}\int_0^{+\infty}\frac{(\lambda-t)^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-(\lambda-t)x}\,\dd x=\left(\frac{\lambda}{\lambda-t}\right)^\alpha,$$

最后一个积分是 $\Gamma(\alpha,\lambda-t)$ 的密度的积分，等于 $1$。这种“凑成另一个密度”的手法很常用。

**求导。** 写成 $M_X(t)=\left(1-\frac t\lambda\right)^{-\alpha}$：

$$M_X'(t)=\frac\alpha\lambda\left(1-\frac t\lambda\right)^{-\alpha-1},\qquad M_X''(t)=\frac{\alpha(\alpha+1)}{\lambda^2}\left(1-\frac t\lambda\right)^{-\alpha-2}.$$

所以 $EX=M_X'(0)=\frac\alpha\lambda$，$E X^2=M_X''(0)=\frac{\alpha(\alpha+1)}{\lambda^2}$，

$$\operatorname{Var}X=\frac{\alpha(\alpha+1)}{\lambda^2}-\frac{\alpha^2}{\lambda^2}=\frac{\alpha}{\lambda^2}.$$

## 例 2：用特征函数证明正态分布的可加性

设 $X_1,\dots,X_n$ 相互独立，$X_k\sim N(\mu_k,\sigma_k^2)$，$a_1,\dots,a_n$ 是不全为零的常数。求 $Y=\sum_{k=1}^na_kX_k$ 的分布。

### 解

由线性变换性质，$a_kX_k$ 的特征函数是 $\varphi_{X_k}(a_kt)=\exp\left(\mathrm ia_k\mu_kt-\frac{a_k^2\sigma_k^2t^2}{2}\right)$。各项独立，特征函数相乘：

$$\varphi_Y(t)=\prod_{k=1}^n\exp\left(\mathrm ia_k\mu_kt-\frac{a_k^2\sigma_k^2t^2}{2}\right)=\exp\left(\mathrm it\sum_ka_k\mu_k-\frac{t^2}{2}\sum_ka_k^2\sigma_k^2\right).$$

这正是 $N\left(\sum_ka_k\mu_k,\ \sum_ka_k^2\sigma_k^2\right)$ 的特征函数。由唯一性定理，$Y$ 服从这个正态分布。特别地，独立同分布 $N(\mu,\sigma^2)$ 样本的均值 $\bar X\sim N\left(\mu,\frac{\sigma^2}{n}\right)$。

## 例 3：用连续性定理证明泊松定理

设 $X_n\sim B(n,p_n)$，$np_n\to\lambda>0$。证明 $X_n$ 依分布收敛于 $P(\lambda)$。

### 解

$X_n$ 的特征函数为

$$\varphi_n(t)=\left(1+p_n(e^{\mathrm it}-1)\right)^n=\left(1+\frac{z_n}{n}\right)^n,\qquad z_n=np_n\left(e^{\mathrm it}-1\right).$$

固定 $t$，$z_n\to z=\lambda(e^{\mathrm it}-1)$。对收敛的复数列 $z_n\to z$ 有 $\left(1+\frac{z_n}{n}\right)^n\to e^z$，所以

$$\varphi_n(t)\to\exp\left(\lambda(e^{\mathrm it}-1)\right),$$

右边是 $P(\lambda)$ 的特征函数。由连续性定理，$X_n$ 依分布收敛于 $P(\lambda)$。对比“常见分布”一节里逐项估计组合数的证明，这里完全不需要处理组合数。

## 例 4：Cauchy 分布的样本均值

设 $X_1,\dots,X_n$ 独立，都服从 Cauchy 分布（特征函数为 $e^{-|t|}$）。求样本均值 $\bar X=\frac1n\sum_{k=1}^nX_k$ 的分布。

### 解

$\sum X_k$ 的特征函数是 $\left(e^{-|t|}\right)^n=e^{-n|t|}$。再由线性变换性质（$a=\frac1n$），

$$\varphi_{\bar X}(t)=\exp\left(-n\left|\frac tn\right|\right)=e^{-|t|}.$$

由唯一性定理，$\bar X$ 仍服从同一个 Cauchy 分布：无论平均多少个观测，样本均值的波动都和单个观测一样大。这与“多次测量取平均会更准”的经验相反，原因是 Cauchy 分布没有期望；它也说明大数定律中“期望存在”的条件不可缺少。

# 易错点

- 把“各阶矩都存在”当成“矩母函数存在”。矩母函数存在要求 $Ee^{tX}$ 在 $0$ 的一个邻域内有限，这比各阶矩有限更强（对数正态分布是反例）。
- 不独立就把特征函数相乘。$\varphi_{X+Y}=\varphi_X\varphi_Y$ 需要独立；反过来，这个等式成立也推不出独立（取 $X=Y$ 服从 Cauchy 分布，$\varphi_{2X}(t)=e^{-2|t|}=\varphi_X(t)^2$）。
- 线性变换公式记错：$\varphi_{aX+b}(t)=e^{\mathrm ibt}\varphi_X(at)$，是把 $a$ 乘进自变量，不是乘在函数外面。
- 用特征函数求矩时漏掉 $\mathrm i$ 的幂：$EX=\frac{\varphi'(0)}{\mathrm i}$，$E X^2=-\varphi''(0)$。
- 用连续性定理时不检查极限函数是不是特征函数（至少要在 $0$ 处连续）。特征函数逐点收敛到一个在 $0$ 处间断的函数，说明概率“逃到了无穷远”，没有极限分布。

# 题库

## [tf] 难度1
任何随机变量的特征函数都存在；而矩母函数可能不存在（在 $0$ 的任何邻域内都不是处处有限）。

= 对

### 解析
$\left|e^{\mathrm itX}\right|=1$，所以 $Ee^{\mathrm itX}$ 对任何分布、任何实数 $t$ 都有定义。$Ee^{tX}$ 则可能是无穷：例如 Cauchy 分布，对任何 $t\ne0$ 都有 $Ee^{tX}=+\infty$。

## [choice] 难度1
标准正态分布 $N(0,1)$ 的特征函数是

- (x) $e^{-t^2/2}$
- ( ) $e^{t^2/2}$
- ( ) $e^{-t^2}$
- ( ) $e^{-|t|}$

### 解析
$N(\mu,\sigma^2)$ 的特征函数是 $\exp\left(\mathrm i\mu t-\frac{\sigma^2t^2}{2}\right)$，取 $\mu=0$，$\sigma=1$ 得 $e^{-t^2/2}$。$e^{t^2/2}$ 是矩母函数（它无界，不可能是特征函数）；$e^{-t^2}$ 是 $N(0,2)$ 的特征函数；$e^{-|t|}$ 是 Cauchy 分布的特征函数。

## [fill] 难度2
设随机变量 $X$ 的矩母函数为 $M_X(t)=(1-2t)^{-3}$（$t<\frac12$），则 $EX=$ ____

= 6

### 解析
$M_X'(t)=(-3)(-2)(1-2t)^{-4}=6(1-2t)^{-4}$，所以 $EX=M_X'(0)=6$。也可以认出这是 $\Gamma\left(3,\frac12\right)$ 的矩母函数 $\left(\frac{\lambda}{\lambda-t}\right)^\alpha$，期望为 $\frac\alpha\lambda=6$。

## [choice] 难度3
设 $X$ 与 $Y$ 相互独立，特征函数分别为 $\varphi_X$、$\varphi_Y$。对任意这样的 $X$、$Y$，$X-Y$ 的特征函数都等于

- ( ) $\varphi_X(t)\varphi_Y(t)$
- (x) $\varphi_X(t)\varphi_Y(-t)$
- ( ) $\varphi_X(t)-\varphi_Y(t)$
- ( ) $\dfrac{\varphi_X(t)}{\varphi_Y(t)}$

### 解析
$-Y$ 的特征函数是 $Ee^{\mathrm it(-Y)}=\varphi_Y(-t)$。$X$ 与 $-Y$ 独立，所以 $\varphi_{X-Y}(t)=\varphi_X(t)\varphi_Y(-t)=\varphi_X(t)\overline{\varphi_Y(t)}$。$\varphi_X(t)\varphi_Y(t)$ 是 $X+Y$ 的特征函数，只有当 $Y$ 的分布关于 $0$ 对称时两者才相同。特别地，若 $X$、$Y$ 独立同分布，则 $X-Y$ 的特征函数是 $|\varphi_X(t)|^2$。

## [multi] 难度3
下列函数中，可以作为某个随机变量的特征函数的有

- (x) $\cos t$
- (x) $\dfrac{1}{1+t^2}$
- ( ) $\sin t$
- ( ) $2\cos t-1$

### 解析
$\cos t=\frac12e^{\mathrm it}+\frac12e^{-\mathrm it}$ 是以概率各 $\frac12$ 取 $\pm1$ 的随机变量的特征函数。$\frac{1}{1+t^2}$ 是密度为 $\frac12e^{-|x|}$ 的分布的特征函数：$\int_{-\infty}^{+\infty}\frac12e^{-|x|}e^{\mathrm itx}\,\dd x=\frac12\left(\frac{1}{1-\mathrm it}+\frac{1}{1+\mathrm it}\right)=\frac{1}{1+t^2}$。$\sin t$ 在 $0$ 处取 $0$ 而不是 $1$；$2\cos t-1$ 在 $t=\pi$ 处等于 $-3$，模超过了 $1$。

## [fill] 难度3
设随机变量 $X$ 的特征函数为 $\varphi(t)=\frac13+\frac23\cos t$，则 $\operatorname{Var}X=$ ____

= 2/3

### 解析
方法一：$\varphi(t)=\frac13+\frac13e^{\mathrm it}+\frac13e^{-\mathrm it}$，由唯一性定理，$X$ 以概率各 $\frac13$ 取 $-1,0,1$。于是 $EX=0$，$E X^2=\frac23$，$\operatorname{Var}X=\frac23$。方法二：$\varphi'(0)=0$，$\varphi''(t)=-\frac23\cos t$，$E X^2=-\varphi''(0)=\frac23$。

## [tf] 难度4
若随机变量 $X$ 的各阶矩 $E|X|^k$（$k=1,2,\dots$）都有限，则 $X$ 的矩母函数 $Ee^{tX}$ 一定在 $0$ 的某个邻域内有限。

= 错

### 解析
反例是对数正态分布：$X=e^Z$，$Z\sim N(0,1)$。$E X^k=Ee^{kZ}=e^{k^2/2}$ 对每个 $k$ 都有限；但对任意 $t>0$，$Ee^{tX}=\int\frac{1}{\sqrt{2\pi}}\exp\left(te^z-\frac{z^2}{2}\right)\dd z=+\infty$，因为 $z\to+\infty$ 时 $te^z$ 的增长远快于 $\frac{z^2}{2}$。矩的增长速度太快时，$\sum\frac{t^k}{k!}EX^k$ 发散。

## [open] 难度4
设 $X_1,\dots,X_n$ 相互独立，都服从 $Exp(\lambda)$。

(1) 直接计算 $Exp(\lambda)$ 与 $\Gamma(n,\lambda)$（$n$ 为正整数）的矩母函数；

(2) 用矩母函数证明 $S_n=X_1+\dots+X_n\sim\Gamma(n,\lambda)$。

### 解析
**(1)** 对 $t<\lambda$，

$$M_{X_1}(t)=\int_0^{+\infty}e^{tx}\lambda e^{-\lambda x}\,\dd x=\lambda\int_0^{+\infty}e^{-(\lambda-t)x}\,\dd x=\frac{\lambda}{\lambda-t}.$$

设 $Y\sim\Gamma(n,\lambda)$，密度为 $\frac{\lambda^n}{(n-1)!}y^{n-1}e^{-\lambda y}$。对 $t<\lambda$，

$$M_Y(t)=\frac{\lambda^n}{(n-1)!}\int_0^{+\infty}y^{n-1}e^{-(\lambda-t)y}\,\dd y=\frac{\lambda^n}{(n-1)!}\cdot\frac{(n-1)!}{(\lambda-t)^n}=\left(\frac{\lambda}{\lambda-t}\right)^n,$$

其中用到 $\int_0^{+\infty}y^{n-1}e^{-cy}\,\dd y=\frac{(n-1)!}{c^n}$（$c>0$）。

**(2)** 由独立性，

$$M_{S_n}(t)=\prod_{k=1}^nM_{X_k}(t)=\left(\frac{\lambda}{\lambda-t}\right)^n,\quad t<\lambda.$$

它与 $\Gamma(n,\lambda)$ 的矩母函数在 $0$ 的邻域 $(-\lambda,\lambda)$ 内相等。由矩母函数的唯一性，$S_n\sim\Gamma(n,\lambda)$。

## [open] 难度5
证明函数 $g(t)=e^{-t^4}$ 不是任何随机变量的特征函数。

（提示：假设它是 $X$ 的特征函数，考察 $\dfrac{1-g(t)}{t^2}$ 在 $t\to0$ 时的极限，并利用不等式 $\cos u\le1-\dfrac{u^2}{2}+\dfrac{u^4}{24}$。）

### 解析
用反证法。设 $g$ 是随机变量 $X$ 的特征函数。$g$ 取实值，所以 $g(t)=E\cos(tX)$，于是对 $t\ne0$，

$$\frac{1-g(t)}{t^2}=E\left[\frac{1-\cos(tX)}{t^2}\right].$$

**下界。** 由提示中的不等式，$\frac{1-\cos(tx)}{t^2}\ge\frac{x^2}{2}-\frac{t^2x^4}{24}$。固定 $M>0$。被取期望的量非负，把它限制在事件 $\{|X|\le M\}$ 上只会变小，所以

$$\frac{1-g(t)}{t^2}\ge E\left[\frac{1-\cos(tX)}{t^2}\mathbf 1_{\{|X|\le M\}}\right]\ge\frac12E\left[X^2\mathbf 1_{\{|X|\le M\}}\right]-\frac{t^2M^4}{24}.$$

**上界。** 由 $1-e^{-s}\le s$（$s\ge0$），$\frac{1-g(t)}{t^2}=\frac{1-e^{-t^4}}{t^2}\le t^2$。

**取极限。** 合并得 $\frac12E\left[X^2\mathbf 1_{\{|X|\le M\}}\right]\le t^2+\frac{t^2M^4}{24}$。令 $t\to0$，得 $E\left[X^2\mathbf 1_{\{|X|\le M\}}\right]=0$。非负随机变量期望为零，则它以概率 $1$ 为零，即 $P(0<|X|\le M)=0$。$M$ 是任意的，令 $M=1,2,3,\dots$ 并用概率的连续性，得 $P(X\ne0)=0$。

于是 $X$ 以概率 $1$ 等于 $0$，特征函数应恒等于 $1$，这与 $g(1)=e^{-1}\ne1$ 矛盾。

这个论证的实质是：$g''(0)=0$ 意味着 $E X^2=0$。一般地，特征函数在原点附近不能比 $1-ct^2$ “更平”，除非分布退化为常数。
