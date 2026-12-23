---
id: g-nt-hecke
summary: Hecke 算子在模形式空间上交换并可同时对角化；特征形式的系数是积性的，$L$ 函数有 Euler 乘积与函数方程。
---

# 直觉

1916 年 Ramanujan 手算了 $\Delta=q\prod(1-q^n)^{24}=\sum\tau(n)q^n$ 的前几十个系数，注意到三件怪事：

- $\tau(mn)=\tau(m)\tau(n)$，只要 $\gcd(m,n)=1$。例如 $\tau(6)=-6048=(-24)\cdot252=\tau(2)\tau(3)$；
- $\tau(p^{2})=\tau(p)^2-p^{11}$，更一般地 $\tau(p^{r+1})=\tau(p)\tau(p^r)-p^{11}\tau(p^{r-1})$；
- $|\tau(p)|\le2p^{11/2}$。

一个无穷乘积展开出来的系数凭什么是积性的？Mordell 次年给出了解释，Hecke 在二十年后把它发展成一般理论。想法是：权 $k$ 的模形式空间上有一族天然的线性算子 $T_n$（“对指数为 $n$ 的子格求平均”），这些算子彼此交换，而且它们之间的乘法关系正好是上面两条规律的样子。$\Delta$ 所在的空间 $S_{12}$ 只有一维，所以 $\Delta$ 不得不是所有 $T_n$ 的公共特征向量，特征值恰好就是 $\tau(n)$。算子的关系于是变成了系数的关系。

积性函数对应 Euler 乘积。所以特征形式的 Dirichlet 级数 $L(f,s)=\sum a_nn^{-s}$ 像 $\zeta$ 函数一样有 Euler 乘积，只是每个因子是 $p^{-s}$ 的二次式；模变换 $\tau\mapsto-1/\tau$ 则给出函数方程。模形式由此成为“二次 Euler 乘积的 $L$ 函数”的来源。第三条规律深得多，1974 年才由 Deligne 作为 Weil 猜想的推论证明。

# 讲解

## Hecke 算子

把权 $k$ 的模形式看作格的函数 $F$（$F(\lambda\Lambda)=\lambda^{-k}F(\Lambda)$）。对正整数 $n$ 定义
$$(T_nF)(\Lambda)=n^{k-1}\sum_{[\Lambda:\Lambda']=n}F(\Lambda'),$$
求和遍历 $\Lambda$ 的全部指数为 $n$ 的子格。$\Z\tau+\Z$ 的指数 $n$ 子格由矩阵 $\begin{pmatrix}a&b\\0&d\end{pmatrix}$（$ad=n$，$0\le b<d$）唯一给出，于是
$$(T_nf)(\tau)=n^{k-1}\sum_{ad=n}\ \sum_{b=0}^{d-1}d^{-k}f\left(\frac{a\tau+b}{d}\right).$$
$T_n$ 把 $M_k$ 映到 $M_k$，把 $S_k$ 映到 $S_k$。

**在 $q$-展开上的作用。** 若 $f=\sum_{m\ge0}a_mq^m$，则
$$T_nf=\sum_{m\ge0}\Big(\sum_{d\mid\gcd(m,n)}d^{k-1}a_{mn/d^2}\Big)q^m.$$
对素数 $p$：$a_m(T_pf)=a_{pm}+p^{k-1}a_{m/p}$（$p\nmid m$ 时约定 $a_{m/p}=0$）。两个常用的特例：
$$a_1(T_nf)=a_n(f),\qquad a_0(T_nf)=\sigma_{k-1}(n)\,a_0(f).$$

**Hecke 代数的关系。**

- $\gcd(m,n)=1$ 时 $T_mT_n=T_{mn}$；
- $T_{p^{r+1}}=T_pT_{p^r}-p^{k-1}T_{p^{r-1}}$；
- 一般地 $T_mT_n=\sum_{d\mid\gcd(m,n)}d^{k-1}T_{mn/d^2}$。特别地所有 $T_n$ 两两交换。

这些关系可以打包成一个形式恒等式：$\displaystyle\sum_{n\ge1}T_nn^{-s}=\prod_p\left(1-T_pp^{-s}+p^{k-1-2s}\right)^{-1}$。

## Hecke 特征形式

若非零的 $f\in M_k$ 是所有 $T_n$ 的公共特征向量，$T_nf=\lambda_nf$，称 $f$ 为 **Hecke 特征形式**。由 $a_1(T_nf)=a_n(f)$ 得
$$a_n=\lambda_na_1.$$
所以 $a_1\ne0$（$k>0$ 时，否则所有 $a_n$（$n\ge1$）为零，$f$ 是常数）。规范化为 $a_1=1$ 后，**Fourier 系数就是 Hecke 特征值**。代数关系于是变成系数的关系：
$$a_{mn}=a_ma_n\ (\gcd(m,n)=1),\qquad a_{p^{r+1}}=a_pa_{p^r}-p^{k-1}a_{p^{r-1}}.$$

**特征形式存在吗？** 在 $S_k$ 上有 **Petersson 内积**
$$\langle f,g\rangle=\int_{\mathcal F}f(\tau)\overline{g(\tau)}\,y^k\,\frac{\dd x\,\dd y}{y^2},\qquad\tau=x+iy,$$
而每个 $T_n$ 关于它是自伴的。一族交换的自伴算子可以同时对角化，所以：

**定理** $S_k$ 有一组由规范化 Hecke 特征形式构成的正交基；特征值都是实数（实际上是全实的代数整数）。不同的规范化特征形式特征值组不同（重数一）。

例子：

- $S_{12}=\C\Delta$ 一维，$\Delta$ 必为特征形式，$T_n\Delta=\tau(n)\Delta$。这就证明了 Ramanujan 的前两条规律。同理 $k=16,18,20,22,26$ 时 $S_k$ 一维，$\Delta E_4,\Delta E_6,\Delta E_8,\Delta E_{10},\Delta E_{14}$ 都是整系数特征形式。
- Eisenstein 级数是特征形式：$T_nE_k=\sigma_{k-1}(n)E_k$。规范化的形式是 $-\frac{B_k}{2k}+\sum\sigma_{k-1}(n)q^n$。
- $\dim S_{24}=2$，两个特征形式的系数不再是有理数，而落在二次域 $\Q(\sqrt{144169})$ 中：$T_2$ 的特征值是 $540\pm12\sqrt{144169}$。

## $L$ 函数：Euler 乘积

对 $f=\sum a_nq^n\in S_k$ 定义 $L(f,s)=\sum_{n\ge1}a_nn^{-s}$。尖形式满足 **Hecke 估计** $a_n=O(n^{k/2})$（因为 $|f(\tau)|y^{k/2}$ 在 $\mathbb H$ 上有界），所以级数在 $\operatorname{Re}s>\frac k2+1$ 绝对收敛。

**定理（Hecke）** $f\in S_k$ 是规范化 Hecke 特征形式，当且仅当
$$L(f,s)=\prod_p\frac{1}{1-a_pp^{-s}+p^{k-1-2s}}.$$

积性给出 $L(f,s)=\prod_p\sum_ra_{p^r}p^{-rs}$，而递推 $a_{p^{r+1}}=a_pa_{p^r}-p^{k-1}a_{p^{r-1}}$ 正好说明 $\sum_ra_{p^r}X^r=(1-a_pX+p^{k-1}X^2)^{-1}$。

对 Eisenstein 级数，$\sum\sigma_{k-1}(n)n^{-s}=\zeta(s)\zeta(s-k+1)$，Euler 因子 $1-(1+p^{k-1})X+p^{k-1}X^2=(1-X)(1-p^{k-1}X)$ 分解成两个一次式；尖形式的因子则是“真正的”二次式。

## $L$ 函数：函数方程

**定理（Hecke）** 设 $f\in S_k$。完备化的 $L$ 函数
$$\Lambda(f,s)=(2\pi)^{-s}\Gamma(s)L(f,s)=\int_0^\infty f(iy)\,y^{s}\,\frac{\dd y}{y}$$
延拓为整函数，并满足
$$\Lambda(f,s)=(-1)^{k/2}\Lambda(f,k-s).$$

证明是 Riemann 对 $\zeta$ 所用方法的翻版：Mellin 变换把 $q$-展开变成 Dirichlet 级数，把模变换 $f(i/y)=(iy)^kf(iy)$ 变成 $s\leftrightarrow k-s$ 的对称性（完整推导见题库）。Hecke 还证明了逆定理：在适当的增长条件下，完备化后是整函数且满足这种函数方程的 Dirichlet 级数必来自 $\mathrm{SL}_2(\Z)$ 的尖形式。

## Ramanujan–Petersson 猜想

**定理（Deligne，1974）** 设 $f\in S_k$ 是规范化特征形式。则对每个素数 $p$，
$$|a_p|\le2p^{(k-1)/2}.$$
等价地，$1-a_pX+p^{k-1}X^2$ 的两个根互为共轭复数，可写 $a_p=2p^{(k-1)/2}\cos\theta_p$。这比 Hecke 估计 $O(p^{k/2})$ 强了 $p^{1/2}$，已是最优的。证明把 $a_p$ 实现为某个代数簇的 $\ell$ 进上同调上 Frobenius 的迹，再用 Weil 猜想（有限域上的 Riemann 猜想）。角度 $\theta_p$ 的分布服从 Sato–Tate 律，也已被证明。

Hecke 理论推广到同余子群 $\Gamma_0(N)$ 之后，权 $2$ 的特征形式与 $\Q$ 上的椭圆曲线通过 $L$ 函数对应起来（模性定理），这是 Fermat 大定理证明的核心。

# 例题

## 例 1：用 Hecke 关系算 $\tau(n)$

已知 $\tau(2)=-24$，$\tau(3)=252$。求 $\tau(4),\tau(6),\tau(8),\tau(9)$。

### 解

$\Delta$ 是权 $12$ 的规范化特征形式，$p^{k-1}=p^{11}$，$2^{11}=2048$，$3^{11}=177147$。

- $\tau(4)=\tau(2)^2-2^{11}\tau(1)=576-2048=-1472$；
- $\tau(6)=\tau(2)\tau(3)=-24\cdot252=-6048$；
- $\tau(8)=\tau(2)\tau(4)-2^{11}\tau(2)=(-24)(-1472)+2048\cdot24=35328+49152=84480$；
- $\tau(9)=\tau(3)^2-3^{11}=63504-177147=-113643$。

与直接展开 $q\prod(1-q^n)^{24}=q-24q^2+252q^3-1472q^4+4830q^5-6048q^6-16744q^7+84480q^8-113643q^9+\cdots$ 一致。注意 $\tau(4)\ne\tau(2)^2$：$\tau$ 是积性的，但不是完全积性的。

## 例 2：Eisenstein 级数是特征形式

用 $a_m(T_pf)=a_{pm}+p^{k-1}a_{m/p}$ 证明：$G=c+\sum_{n\ge1}\sigma_{k-1}(n)q^n$（$c$ 为常数项）满足 $T_pG=(1+p^{k-1})G$。

### 解

记 $P=p^{k-1}$，$\sigma=\sigma_{k-1}$。要验证每个系数都乘了 $1+P$。

**常数项。** $a_0(T_pG)=\sigma(p)\,c=(1+P)c$。

**$p\nmid m$。** $a_m(T_pG)=\sigma(pm)=\sigma(p)\sigma(m)=(1+P)\sigma(m)$，用到 $\sigma$ 的积性。

**$p\mid m$。** 写 $m=p^rm'$，$p\nmid m'$，$r\ge1$。由积性只需比较 $p$ 部分，$\sigma(p^j)=1+P+\cdots+P^j$：
$$\sigma(p^{r+1})+P\sigma(p^{r-1})=(1+P+\cdots+P^{r+1})+(P+P^2+\cdots+P^r),$$
$$(1+P)\sigma(p^r)=(1+P+\cdots+P^r)+(P+P^2+\cdots+P^{r+1}).$$
两式都等于 $1+2(P+\cdots+P^r)+P^{r+1}$，相等。所以 $a_m(T_pG)=(1+P)\sigma(m)$。

综上 $T_pG=\sigma_{k-1}(p)G$。相应的 Euler 因子 $1-(1+P)X+PX^2=(1-X)(1-PX)$ 说明 $L(G,s)=\zeta(s)\zeta(s-k+1)$。

## 例 3：$p=2$ 处的 Euler 因子与 Deligne 界

写出 $L(\Delta,s)$ 在 $p=2$ 处的 Euler 因子，验证 Deligne 界并求 $\cos\theta_2$。

### 解

因子是 $\left(1-\tau(2)2^{-s}+2^{11-2s}\right)^{-1}=\left(1+24\cdot2^{-s}+2048\cdot2^{-2s}\right)^{-1}$。

令 $X=2^{-s}$，考察二次式 $1+24X+2048X^2$。判别式 $24^2-4\cdot2048=576-8192<0$，两根是共轭复数 $\alpha,\bar\alpha$，$|\alpha|^2=\frac1{2048}$，即 $|\alpha|=2^{-11/2}$。这正是 Deligne 定理所说的情形。

Deligne 界：$2\cdot2^{11/2}=2\cdot32\sqrt2\approx90.5$，而 $|\tau(2)|=24$，满足。$\cos\theta_2=\dfrac{\tau(2)}{2\cdot2^{11/2}}=\dfrac{-24}{64\sqrt2}\approx-0.265$。

对比 Hecke 估计给出的量级 $2^{12/2}=64$：对单个小素数看不出差别，但 Deligne 界的指数 $\frac{11}{2}$ 对所有素数一致成立，是最优的。

# 易错点

- 把积性当成完全积性。$a_{mn}=a_ma_n$ 只在 $\gcd(m,n)=1$ 时成立；素数幂处要用二阶递推，$a_{p^2}=a_p^2-p^{k-1}$。
- Euler 因子中的指数写错。二次项是 $p^{k-1-2s}$，其中 $k-1$ 来自 $T_n$ 定义里的规范化因子 $n^{k-1}$；写成 $p^{k-2s}$ 或 $p^{-2s}$ 都不对。
- 认为任何模形式的 $L$ 函数都有 Euler 乘积。只有（规范化的）Hecke 特征形式才有；两个不同特征形式之和就没有。
- 函数方程的对称中心是 $s=\frac k2$（$s\leftrightarrow k-s$），不是 $\frac12$。符号是 $(-1)^{k/2}$；当它等于 $-1$ 时（如 $k=18$）立刻得到 $L(f,\frac k2)=0$。
- 以为特征形式的系数总是整数。一维的 $S_k$ 中确实如此，但 $\dim S_k\ge2$ 时系数一般落在次数为 $\dim S_k$ 的数域里。

# 题库

## [fill] 难度1
已知 $\tau(2)=-24$，$\tau(3)=252$。则 $\tau(6)=$ ____

= -6048

### 解析
$\Delta$ 是 Hecke 特征形式，$\gcd(2,3)=1$，所以 $\tau(6)=\tau(2)\tau(3)=-24\times252=-6048$。

## [tf] 难度2
Ramanujan 函数 $\tau$ 是完全积性的：对任意正整数 $m,n$ 都有 $\tau(mn)=\tau(m)\tau(n)$。

= 错

### 解析
只有 $\gcd(m,n)=1$ 时才成立。反例：$\tau(4)=\tau(2)^2-2^{11}=576-2048=-1472\ne576=\tau(2)^2$。素数幂处的值由二阶递推 $\tau(p^{r+1})=\tau(p)\tau(p^r)-p^{11}\tau(p^{r-1})$ 决定。

## [choice] 难度2
$L(\Delta,s)=\sum\tau(n)n^{-s}$ 在素数 $p$ 处的 Euler 因子是

- (x) $\left(1-\tau(p)p^{-s}+p^{11-2s}\right)^{-1}$
- ( ) $\left(1-\tau(p)p^{-s}\right)^{-1}$
- ( ) $\left(1-\tau(p)p^{-s}+p^{12-2s}\right)^{-1}$
- ( ) $\left(1-\tau(p)p^{-s}+p^{-2s}\right)^{-1}$

### 解析
权 $k$ 的规范化特征形式的因子是 $(1-a_pp^{-s}+p^{k-1-2s})^{-1}$，$k=12$ 时二次项是 $p^{11-2s}$。只有一次项的因子对应完全积性函数，而 $\tau$ 不是；$p^{12-2s}$ 把 $k-1$ 误写成了 $k$。

## [choice] 难度3
设 $k\ge4$ 为偶数，$p$ 为素数。Hecke 算子 $T_p$ 在 Eisenstein 级数 $E_k$ 上的特征值是

- (x) $1+p^{k-1}$
- ( ) $p^{k-1}$
- ( ) $1+p^{k}$
- ( ) $1+p$

### 解析
$T_nE_k=\sigma_{k-1}(n)E_k$，而 $\sigma_{k-1}(p)=1+p^{k-1}$。也可从常数项直接看出：$a_0(T_pf)=\sigma_{k-1}(p)a_0(f)$，$E_k$ 的常数项非零，特征值只能是 $\sigma_{k-1}(p)$。

## [multi] 难度3
设 $f=\sum_{n\ge1}a_nq^n\in S_k$ 是规范化的 Hecke 特征形式。下列说法正确的有

- (x) $a_1=1$，且对一切 $n$ 有 $T_nf=a_nf$
- ( ) 对任意正整数 $m,n$ 都有 $a_{mn}=a_ma_n$
- (x) 对每个素数 $p$，$a_{p^2}=a_p^2-p^{k-1}$
- (x) 所有 $a_n$ 都是实数

### 解析
由 $a_1(T_nf)=a_n(f)$ 与 $T_nf=\lambda_nf$ 得 $\lambda_n=a_n$，所以 $T_nf=a_nf$。$a_{p^2}=a_p^2-p^{k-1}$ 是递推在 $r=1$ 的情形（$a_{p^0}=a_1=1$）。$T_n$ 关于 Petersson 内积自伴，特征值为实数，所以 $a_n$ 都是实数。“对任意 $m,n$ 都有 $a_{mn}=a_ma_n$”是错的：积性只对互素的 $m,n$ 成立，$a_{p^2}=a_p^2-p^{k-1}\ne a_p^2$ 就是反例。

## [fill] 难度3
$S_{16}$ 是一维的，由 $f=\Delta E_4=q+216q^2-3348q^3+a_4q^4+\cdots$ 张成。则 $a_4=$ ____

= 13888

### 解析
一维空间中的非零元必是 Hecke 特征形式，且 $a_1=1$，所以 $a_4=a_2^2-2^{k-1}=216^2-2^{15}=46656-32768=13888$。也可以把 $\Delta=q-24q^2+252q^3-1472q^4+\cdots$ 与 $E_4=1+240q+2160q^2+6720q^3+\cdots$ 直接相乘验证：$6720-24\cdot2160+252\cdot240-1472=13888$。

## [open] 难度4
设 $f=\sum_{n\ge0}a_nq^n\in M_k$（$k>0$）是 Hecke 特征形式，$T_nf=\lambda_nf$。利用 $a_1(T_nf)=a_n(f)$ 与关系式 $T_mT_n=T_{mn}$（$\gcd(m,n)=1$）、$T_pT_{p^r}=T_{p^{r+1}}+p^{k-1}T_{p^{r-1}}$ 证明：（1）$a_1\ne0$；（2）规范化 $a_1=1$ 后 $a_n=\lambda_n$；（3）$a_{mn}=a_ma_n$（$\gcd(m,n)=1$），$a_pa_{p^r}=a_{p^{r+1}}+p^{k-1}a_{p^{r-1}}$。

### 解析
**（1）与（2）。** 对 $T_nf=\lambda_nf$ 两边取 $q^1$ 的系数：左边是 $a_1(T_nf)=a_n$，右边是 $\lambda_na_1$。所以
$$a_n=\lambda_na_1\qquad(n\ge1).$$
若 $a_1=0$，则所有 $a_n=0$（$n\ge1$），$f=a_0$ 是常数；但非零常数不满足权 $k>0$ 的变换律（$f(-1/\tau)=\tau^kf(\tau)$ 要求 $a_0=\tau^ka_0$），所以 $f=0$，与特征形式非零矛盾。故 $a_1\ne0$。除以 $a_1$ 后 $a_1=1$，$a_n=\lambda_n$。

**（3）。** 算子等式作用在特征向量 $f$ 上变成特征值的等式。$\gcd(m,n)=1$ 时
$$\lambda_{mn}f=T_{mn}f=T_mT_nf=\lambda_m\lambda_nf,$$
$f\ne0$，所以 $\lambda_{mn}=\lambda_m\lambda_n$，即 $a_{mn}=a_ma_n$。同理由 $T_pT_{p^r}=T_{p^{r+1}}+p^{k-1}T_{p^{r-1}}$ 得
$$\lambda_p\lambda_{p^r}=\lambda_{p^{r+1}}+p^{k-1}\lambda_{p^{r-1}},$$
即 $a_pa_{p^r}=a_{p^{r+1}}+p^{k-1}a_{p^{r-1}}$。

这说明：系数的算术性质完全来自 Hecke 代数的结构，与具体是哪个特征形式无关。

## [open] 难度5
设 $f=\sum_{n\ge1}a_nq^n\in S_k$，已知 $a_n=O(n^{k/2})$。证明 $\Lambda(f,s)=(2\pi)^{-s}\Gamma(s)L(f,s)$ 延拓为整函数，且 $\Lambda(f,s)=(-1)^{k/2}\Lambda(f,k-s)$。

### 解析
**第一步：Mellin 变换。** 对 $\operatorname{Re}s>\frac k2+1$，逐项积分（由绝对收敛保证）：
$$\int_0^\infty f(iy)y^{s}\frac{\dd y}{y}=\sum_{n\ge1}a_n\int_0^\infty e^{-2\pi ny}y^{s}\frac{\dd y}{y}=\sum_{n\ge1}a_n(2\pi n)^{-s}\Gamma(s)=\Lambda(f,s).$$

**第二步：$f(iy)$ 的衰减。** $f$ 是尖形式，$|f(iy)|\le Ce^{-2\pi y}$（$y\ge1$）。

**第三步：用模变换折叠积分。** 在 $f(-1/\tau)=\tau^kf(\tau)$ 中取 $\tau=iy$：$-1/(iy)=i/y$，所以
$$f(i/y)=(iy)^kf(iy)=i^ky^kf(iy).$$
把积分拆成 $\int_1^\infty+\int_0^1$，在后者中令 $y=1/u$：
$$\int_0^1f(iy)y^{s}\frac{\dd y}{y}=\int_1^\infty f(i/u)u^{-s}\frac{\dd u}{u}=i^k\int_1^\infty f(iu)u^{k-s}\frac{\dd u}{u}.$$
于是
$$\Lambda(f,s)=\int_1^\infty f(iy)\left(y^{s}+i^ky^{k-s}\right)\frac{\dd y}{y}.$$

**第四步：结论。** 由第二步，右边的积分对一切 $s\in\C$ 收敛并全纯，所以 $\Lambda(f,s)$ 延拓为整函数。把 $s$ 换成 $k-s$：
$$\Lambda(f,k-s)=\int_1^\infty f(iy)\left(y^{k-s}+i^ky^{s}\right)\frac{\dd y}{y}=i^k\int_1^\infty f(iy)\left(i^{-k}y^{k-s}+y^{s}\right)\frac{\dd y}{y}.$$
$k$ 为偶数，$i^{-k}=i^k=(-1)^{k/2}$，所以 $\Lambda(f,k-s)=(-1)^{k/2}\Lambda(f,s)$，即 $\Lambda(f,s)=(-1)^{k/2}\Lambda(f,k-s)$。

因为 $\Gamma(s)$ 没有零点，$L(f,s)=(2\pi)^s\Lambda(f,s)/\Gamma(s)$ 也是整函数。
