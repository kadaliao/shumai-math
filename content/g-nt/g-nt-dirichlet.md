---
id: g-nt-dirichlet
summary: 用 Dirichlet 特征筛出同余类，由 $L(1,\chi)\ne0$ 证明算术级数中有无穷多素数。
---

# 直觉

Euclid 证明了素数有无穷多个。Euler 给了一个分析的证明：由 $\zeta(s)=\prod_p(1-p^{-s})^{-1}$ 取对数，$\sum_pp^{-s}\approx\log\zeta(s)$，而 $s\to1^+$ 时 $\zeta(s)\to\infty$，所以 $\sum_p\frac1p$ 发散，素数不仅无穷多，而且“相当多”。

现在问：形如 $4k+1$ 的素数有无穷多个吗？$4k+3$ 的呢？一般地，$\gcd(a,q)=1$ 时算术级数 $a,a+q,a+2q,\dots$ 里是否总有无穷多个素数？要模仿 Euler 的证明，需要从全体素数中把“$p\equiv a\pmod q$”的那部分筛出来。Dirichlet 的想法是对有限阿贝尔群 $(\Z/q)^\times$ 做傅里叶分析：指示函数 $\mathbf 1_{n\equiv a}$ 可以写成若干个**乘性**函数（特征）的线性组合，而乘性函数配上 Euler 乘积正好合用。

每个特征 $\chi$ 给出一个 $L$ 函数 $L(s,\chi)$，扮演 $\zeta$ 的角色。主特征的 $L$ 函数在 $s=1$ 有极点，提供发散；其余特征的 $L$ 函数在 $s=1$ 收敛到有限值。整个证明的成败系于一点：这些有限值 $L(1,\chi)$ 不能是 $0$，否则它的对数会是 $-\infty$，把主特征带来的发散抵消掉。对模 $4$ 的非主特征，$L(1,\chi)=1-\frac13+\frac15-\cdots=\frac\pi4$，显然非零；一般情形的非零性是整个理论最深的一步。

# 讲解

## Dirichlet 特征

模 $q$ 的 **Dirichlet 特征**是群同态 $\chi:(\Z/q\Z)^\times\to\C^\times$，并按
$$\chi(n)=\begin{cases}\chi(n\bmod q),&\gcd(n,q)=1,\\0,&\gcd(n,q)>1\end{cases}$$
延拓为 $\Z$ 上的函数。它是完全积性的、以 $q$ 为周期的，取值为 $0$ 或 $\varphi(q)$ 次单位根。恒等于 $1$（在与 $q$ 互素的 $n$ 上）的特征称为**主特征** $\chi_0$。

全体模 $q$ 特征在逐点乘法下构成群。由有限阿贝尔群的结构定理，它与 $(\Z/q)^\times$ 同构，特别地恰有 $\varphi(q)$ 个特征。

**正交关系**
$$\sum_{n\bmod q}\chi(n)=\begin{cases}\varphi(q),&\chi=\chi_0\\0,&\chi\ne\chi_0\end{cases}\qquad\sum_{\chi\bmod q}\chi(n)=\begin{cases}\varphi(q),&n\equiv1\pmod q\\0,&\text{其他}\end{cases}$$
由第二式，对 $\gcd(a,q)=1$ 有**筛选公式**
$$\frac1{\varphi(q)}\sum_{\chi\bmod q}\overline{\chi(a)}\,\chi(n)=\begin{cases}1,&n\equiv a\pmod q,\\0,&\text{其他}.\end{cases}$$

例：$(\Z/5)^\times$ 由 $2$ 生成，特征由 $\chi(2)\in\{1,i,-1,-i\}$ 决定。

| $n$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- |
| $\chi_0$ | $1$ | $1$ | $1$ | $1$ |
| $\chi_1$ | $1$ | $i$ | $-i$ | $-1$ |
| $\chi_2$ | $1$ | $-1$ | $-1$ | $1$ |
| $\chi_3$ | $1$ | $-i$ | $i$ | $-1$ |

其中 $\chi_2$ 是 Legendre 符号 $\left(\frac n5\right)$，是**实特征**；$\chi_1,\chi_3=\overline{\chi_1}$ 是**复特征**。

## Dirichlet $L$ 函数

$$L(s,\chi)=\sum_{n=1}^\infty\frac{\chi(n)}{n^s}=\prod_p\left(1-\frac{\chi(p)}{p^s}\right)^{-1},\qquad\operatorname{Re}s>1.$$
Euler 乘积来自 $\chi$ 的完全积性与算术基本定理。

- **主特征**：$L(s,\chi_0)=\zeta(s)\prod_{p\mid q}(1-p^{-s})$，在 $s=1$ 有单极点，留数为 $\prod_{p\mid q}(1-\frac1p)=\frac{\varphi(q)}{q}$。
- **非主特征**：由正交关系，$\chi$ 在任一完整周期上求和为 $0$，所以部分和 $\left|\sum_{n\le x}\chi(n)\right|\le\varphi(q)$ 有界。分部求和表明级数在 $\operatorname{Re}s>0$ 收敛，$L(s,\chi)$ 在这个半平面全纯。特别地 $L(1,\chi)=\sum\frac{\chi(n)}{n}$ 是一个有限的数。

## 核心：$L(1,\chi)\ne0$

**定理** 对任意非主特征 $\chi$，$L(1,\chi)\ne0$。

*证明梗概*：

**第一步。** 令 $F(s)=\prod_{\chi\bmod q}L(s,\chi)$。对实数 $s>1$，对 Euler 乘积取对数并用正交关系：
$$\log F(s)=\sum_p\sum_{m\ge1}\frac{1}{mp^{ms}}\sum_\chi\chi(p^m)=\varphi(q)\sum_{p^m\equiv1\,(q)}\frac1{mp^{ms}}\ge0,$$
所以 $F(s)\ge1$。

**第二步（复特征）。** 若复特征 $\chi$ 使 $L(1,\chi)=0$，则 $L(1,\overline\chi)=\overline{L(1,\chi)}=0$，且 $\overline\chi\ne\chi$。$F$ 在 $s=1$ 处只有一个单极点（来自 $\chi_0$），却至少有两个零点因子，于是 $s\to1^+$ 时 $F(s)\to0$，与 $F\ge1$ 矛盾。

**第三步（实特征）。** 这是难点，上面的论证只差一点：一个零点恰好抵消极点，没有矛盾。改为考虑 $\zeta(s)L(s,\chi)=\sum a_nn^{-s}$，其中 $a_n=\sum_{d\mid n}\chi(d)\ge0$，且 $a_{m^2}\ge1$。若 $L(1,\chi)=0$，这个函数在 $\operatorname{Re}s>0$ 全纯；Landau 关于非负系数 Dirichlet 级数的定理说此时级数在 $\operatorname{Re}s>0$ 收敛。但在 $s=\frac12$ 处 $\sum a_nn^{-1/2}\ge\sum_m\frac1m=\infty$，矛盾。

（另一条路是后面要学的解析类数公式：对实本原特征，$L(1,\chi)$ 等于某个二次域的类数乘上正的常数。）

## Dirichlet 定理

**定理（Dirichlet，1837）** 设 $\gcd(a,q)=1$。则存在无穷多个素数 $p\equiv a\pmod q$。更精确地，当 $s\to1^+$ 时
$$\sum_{p\equiv a\,(q)}\frac1{p^s}=\frac1{\varphi(q)}\log\frac1{s-1}+O(1).$$

*证明*：对 $s>1$，$\log L(s,\chi)=\sum_p\chi(p)p^{-s}+R_\chi(s)$，其中 $|R_\chi(s)|\le\sum_p\sum_{m\ge2}\frac1{mp^{m}}\le\sum_p\frac{1}{p(p-1)}\le1$。用筛选公式：
$$\sum_{p\equiv a\,(q)}\frac1{p^s}=\frac1{\varphi(q)}\sum_\chi\overline{\chi(a)}\sum_p\frac{\chi(p)}{p^s}=\frac1{\varphi(q)}\sum_\chi\overline{\chi(a)}\log L(s,\chi)+O(1).$$
$\chi=\chi_0$ 的一项是 $\log L(s,\chi_0)=\log\frac1{s-1}+O(1)$；对 $\chi\ne\chi_0$，$L(s,\chi)\to L(1,\chi)\ne0$，所以 $\log L(s,\chi)$ 有界。左边因此趋于无穷，不可能只有有限项。

这个渐近式说明：$\varphi(q)$ 个互素剩余类中的素数是“均匀分布”的，每类的 **Dirichlet 密度**都是 $\frac1{\varphi(q)}$。把密度换成自然密度（$\pi(x;q,a)\sim\frac{1}{\varphi(q)}\frac{x}{\log x}$）是算术级数的素数定理，需要 $L(s,\chi)$ 在直线 $\operatorname{Re}s=1$ 上的非零性。

## 几个特殊值

| 特征 | $L(1,\chi)$ |
| --- | --- |
| 模 $4$ 的非主特征 $\chi_{-4}$ | $1-\frac13+\frac15-\cdots=\dfrac\pi4$ |
| 模 $3$ 的非主特征 $\chi_{-3}$ | $1-\frac12+\frac14-\frac15+\cdots=\dfrac{\pi}{3\sqrt3}$ |
| 模 $8$ 的特征 $\chi_8=\left(\frac2\cdot\right)$ | $\dfrac{\log(1+\sqrt2)}{\sqrt2}$ |
| 模 $5$ 的 Legendre 符号 | $\dfrac{2}{\sqrt5}\log\dfrac{1+\sqrt5}{2}$ |

奇特征（$\chi(-1)=-1$）给出 $\pi$ 的代数倍数，偶特征给出单位的对数。这个现象的解释在解析类数公式中。

# 例题

## 例 1：用特征筛出一个剩余类

把函数 $\mathbf 1_{n\equiv2\,(5)}$ 写成模 $5$ 特征的线性组合，并验证。

### 解

由筛选公式，$\mathbf 1_{n\equiv2}=\frac14\sum_\chi\overline{\chi(2)}\chi(n)$。查表：$\chi_0(2)=1$，$\chi_1(2)=i$，$\chi_2(2)=-1$，$\chi_3(2)=-i$，取共轭得系数 $1,-i,-1,i$：
$$\mathbf 1_{n\equiv2\,(5)}=\frac14\big(\chi_0(n)-i\chi_1(n)-\chi_2(n)+i\chi_3(n)\big).$$

验证：

- $n=2$：$\frac14(1-i\cdot i-(-1)+i\cdot(-i))=\frac14(1+1+1+1)=1$；
- $n=1$：$\frac14(1-i-1+i)=0$；
- $n=3$：$\frac14(1-i(-i)+1+i\cdot i)=\frac14(1-1+1-1)=0$；
- $n=4$：$\frac14(1+i-1-i)=0$；
- $5\mid n$ 时各项都是 $0$。

## 例 2：模 $4$ 的 Dirichlet 定理

证明形如 $4k+1$ 与 $4k+3$ 的素数都有无穷多个，并且两类“一样多”。

### 解

模 $4$ 有两个特征：$\chi_0$ 与 $\chi_{-4}$（$\chi_{-4}(n)=1,-1$ 分别对应 $n\equiv1,3\pmod4$）。对奇素数 $p$，$\frac{1\pm\chi_{-4}(p)}{2}$ 分别是 $p\equiv1$ 与 $p\equiv3$ 的指示函数，所以对 $s>1$：
$$\sum_{p\equiv1\,(4)}\frac1{p^s}=\frac12\left(\sum_{p>2}\frac1{p^s}+\sum_p\frac{\chi_{-4}(p)}{p^s}\right),\qquad\sum_{p\equiv3\,(4)}\frac1{p^s}=\frac12\left(\sum_{p>2}\frac1{p^s}-\sum_p\frac{\chi_{-4}(p)}{p^s}\right).$$

第一个和：$\sum_pp^{-s}=\log\zeta(s)+O(1)=\log\frac1{s-1}+O(1)$。

第二个和：$\sum_p\chi_{-4}(p)p^{-s}=\log L(s,\chi_{-4})+O(1)$。$L(s,\chi_{-4})$ 在 $s=1$ 连续，且
$$L(1,\chi_{-4})=1-\frac13+\frac15-\cdots=\int_0^1\frac{\dd x}{1+x^2}=\frac\pi4\ne0,$$
所以这个和在 $s\to1^+$ 时有界。

因此两个和都等于 $\frac12\log\frac1{s-1}+O(1)$，都发散，两类素数都有无穷多个，Dirichlet 密度各为 $\frac12$。

## 例 3：计算 $L(1,\chi_{-3})$

设 $\chi_{-3}$ 是模 $3$ 的非主特征。证明 $L(1,\chi_{-3})=\dfrac{\pi}{3\sqrt3}$。

### 解

$\chi_{-3}(n)=1,-1,0$ 对应 $n\equiv1,2,0\pmod3$，所以
$$L(1,\chi_{-3})=\sum_{k\ge0}\left(\frac1{3k+1}-\frac1{3k+2}\right)=\sum_{k\ge0}\int_0^1\left(x^{3k}-x^{3k+1}\right)\dd x=\int_0^1\frac{1-x}{1-x^3}\,\dd x=\int_0^1\frac{\dd x}{1+x+x^2}.$$
（求和与积分交换：被积函数非负，用单调收敛定理。）配方 $1+x+x^2=\left(x+\frac12\right)^2+\frac34$：
$$\int_0^1\frac{\dd x}{1+x+x^2}=\frac{2}{\sqrt3}\left[\arctan\frac{2x+1}{\sqrt3}\right]_0^1=\frac2{\sqrt3}\left(\frac\pi3-\frac\pi6\right)=\frac{\pi}{3\sqrt3}\approx0.6046.$$

# 易错点

- 忘记特征在与 $q$ 不互素的整数上取值为 $0$。于是主特征 $\chi_0$ 不是常数函数 $1$，$L(s,\chi_0)$ 也不等于 $\zeta(s)$，而是少了 $p\mid q$ 的 Euler 因子。
- 认为非主特征的 $L$ 级数在 $s=1$ 处绝对收敛。它只是条件收敛（靠 $\chi$ 的抵消），绝对收敛域仍是 $\operatorname{Re}s>1$，Euler 乘积也只在那里绝对收敛，不能随意拿到 $\operatorname{Re}s\le1$ 去用。
- 把“$L(1,\chi)\ne0$”当成显然的事实。复特征的情形是软论证，实特征的情形才是真正的难点；后来的 Siegel 零点问题正是这一困难的定量版本。
- 把 Dirichlet 密度与自然密度混同。定理的经典证明给出的是 $\sum p^{-s}$ 的渐近，推出无穷多个素数和 Dirichlet 密度；自然密度需要更强的素数定理型论证。
- 正交关系用错求和对象：一个是固定 $\chi$ 对 $n$ 求和，另一个是固定 $n$ 对 $\chi$ 求和。筛选公式里要取共轭 $\overline{\chi(a)}$。

# 题库

## [tf] 难度2
设 $\chi$ 是模 $q$ 的非主特征，则 $L(s,\chi)$ 在 $s=1$ 处有极点。

= 错

### 解析
非主特征的部分和 $\sum_{n\le x}\chi(n)$ 有界，由分部求和，$L(s,\chi)$ 的级数在 $\operatorname{Re}s>0$ 收敛并全纯，$s=1$ 是正则点。只有主特征的 $L(s,\chi_0)=\zeta(s)\prod_{p\mid q}(1-p^{-s})$ 在 $s=1$ 有单极点。

## [fill] 难度2
对模 $7$ 的全部 $6$ 个 Dirichlet 特征求和：$\displaystyle\sum_{\chi\bmod7}\chi(8)=$ ____

= 6

### 解析
$8\equiv1\pmod7$，所以每个特征都有 $\chi(8)=\chi(1)=1$，和为特征的个数 $\varphi(7)=6$。这是第二正交关系中 $n\equiv1$ 的情形；若把 $8$ 换成任何不同余于 $1$ 的数，和为 $0$。

## [choice] 难度2
设 $\chi_{-4}$ 是模 $4$ 的非主特征。则 $L(1,\chi_{-4})$ 等于

- (x) $\dfrac\pi4$
- ( ) $\dfrac\pi2$
- ( ) $\log2$
- ( ) $\dfrac{\pi^2}{8}$

### 解析
$L(1,\chi_{-4})=1-\frac13+\frac15-\frac17+\cdots=\arctan1=\frac\pi4$（Leibniz 级数）。$\log2=1-\frac12+\frac13-\cdots$ 的符号不是模 $4$ 的特征；$\frac{\pi^2}{8}=\sum\frac{1}{(2k+1)^2}$ 是 $L(2,\chi_0)$。

## [multi] 难度3
设 $\chi_1$ 是模 $5$ 的特征，满足 $\chi_1(2)=i$。下列等式或说法正确的有

- (x) $\chi_1(4)=-1$
- (x) $\chi_1(3)=-i$
- ( ) $\chi_1$ 是实特征
- (x) $\chi_1^2$ 是 Legendre 符号 $\left(\frac{\cdot}{5}\right)$

### 解析
$4=2^2$，$\chi_1(4)=i^2=-1$。$3\equiv2^3\pmod5$，$\chi_1(3)=i^3=-i$。$\chi_1$ 取到非实值 $i$，不是实特征。$\chi_1^2(2)=-1$，它是 $4$ 阶循环群上的 $2$ 阶特征，即唯一的非平凡实特征，也就是 Legendre 符号（$2$ 是模 $5$ 的非剩余）。

## [fill] 难度3
设 $\chi_0$ 是模 $6$ 的主特征。$L(s,\chi_0)$ 在 $s=1$ 处的留数是 ____

= 1/3

### 解析
$L(s,\chi_0)=\zeta(s)(1-2^{-s})(1-3^{-s})$。$\zeta(s)$ 在 $s=1$ 的留数为 $1$，所以所求留数是 $(1-\frac12)(1-\frac13)=\frac13=\frac{\varphi(6)}{6}$。

## [tf] 难度3
设 $\gcd(a,q)=1$。模 $q$ 余 $a$ 的素数的 Dirichlet 密度是 $\dfrac{1}{\varphi(q)}$，与 $a$ 无关。

= 对

### 解析
由 $\sum_{p\equiv a}p^{-s}=\frac{1}{\varphi(q)}\log\frac{1}{s-1}+O(1)$ 与 $\sum_pp^{-s}=\log\frac{1}{s-1}+O(1)$ 相除取极限即得。主项只来自主特征，而主特征在筛选公式中的系数 $\overline{\chi_0(a)}=1$ 与 $a$ 无关，所以素数在各互素剩余类中均匀分布。

## [open] 难度4
证明 Dirichlet 特征的两个正交关系：（1）$\chi\ne\chi_0$ 时 $\sum_{n\bmod q}\chi(n)=0$；（2）$\gcd(n,q)=1$ 且 $n\not\equiv1\pmod q$ 时 $\sum_{\chi\bmod q}\chi(n)=0$。

### 解析
记 $G=(\Z/q)^\times$。

**（1）** 因为 $\chi\ne\chi_0$，存在 $b\in G$ 使 $\chi(b)\ne1$。当 $n$ 遍历 $G$ 时 $bn$ 也遍历 $G$，所以
$$S=\sum_{n\in G}\chi(n)=\sum_{n\in G}\chi(bn)=\chi(b)\sum_{n\in G}\chi(n)=\chi(b)S.$$
由 $(1-\chi(b))S=0$ 且 $\chi(b)\ne1$ 得 $S=0$。（与 $q$ 不互素的 $n$ 贡献 $0$。）

**（2）** 关键是找到一个特征 $\psi$ 使 $\psi(n)\ne1$。由有限阿贝尔群的结构定理，$G=C_1\times\cdots\times C_r$，$C_j=\langle g_j\rangle$ 是 $k_j$ 阶循环群。写 $n=g_1^{e_1}\cdots g_r^{e_r}$；因为 $n\ne1$，存在 $j$ 使 $k_j\nmid e_j$。定义 $\psi$：$\psi(g_j)=e^{2\pi i/k_j}$，$\psi(g_l)=1$（$l\ne j$）。这是良定义的同态，且 $\psi(n)=e^{2\pi ie_j/k_j}\ne1$。

当 $\chi$ 遍历特征群时 $\psi\chi$ 也遍历特征群，于是
$$T=\sum_\chi\chi(n)=\sum_\chi(\psi\chi)(n)=\psi(n)T,$$
同样推出 $T=0$。

补充：$n\equiv1$ 时每项为 $1$，和为特征个数。$k$ 阶循环群恰有 $k$ 个特征（生成元可送到任一 $k$ 次单位根），直积的特征是各因子特征的乘积，所以特征个数为 $\prod k_j=|G|=\varphi(q)$。

## [open] 难度5
设 $F(s)=\prod_{\chi\bmod q}L(s,\chi)$。（1）证明对实数 $s>1$ 有 $F(s)\ge1$；（2）由此证明：若 $\chi$ 是复特征（即 $\chi\ne\overline\chi$），则 $L(1,\chi)\ne0$；（3）说明这个论证为什么对实特征失效。

### 解析
**（1）** 对 $s>1$ 与每个素数 $p$，$|\chi(p)p^{-s}|<1$，用 $-\log(1-z)=\sum_{m\ge1}\frac{z^m}{m}$ 定义
$$\ell(s,\chi)=\sum_p\sum_{m\ge1}\frac{\chi(p^m)}{mp^{ms}},$$
它绝对收敛，且 $e^{\ell(s,\chi)}=\prod_p(1-\chi(p)p^{-s})^{-1}=L(s,\chi)$。对 $\chi$ 求和并交换求和次序，用第二正交关系：
$$\sum_\chi\ell(s,\chi)=\sum_p\sum_{m\ge1}\frac{1}{mp^{ms}}\sum_\chi\chi(p^m)=\varphi(q)\sum_{\substack{p,\,m\\p^m\equiv1\,(q)}}\frac1{mp^{ms}}\ge0.$$
所以 $F(s)=\exp\left(\sum_\chi\ell(s,\chi)\right)\ge1$。

**（2）** 设复特征 $\chi_1$ 使 $L(1,\chi_1)=0$。对实数 $s$ 有 $L(s,\overline{\chi_1})=\overline{L(s,\chi_1)}$，所以 $L(1,\overline{\chi_1})=0$，而 $\overline{\chi_1}\ne\chi_1$ 是另一个因子。在 $s=1$ 附近：

- $L(s,\chi_0)$ 有单极点，$L(s,\chi_0)=O\left(\frac{1}{s-1}\right)$；
- $L(s,\chi_1)$ 与 $L(s,\overline{\chi_1})$ 在 $s=1$ 全纯且取值为 $0$，各为 $O(s-1)$；
- 其余非主特征的因子在 $s=1$ 全纯，有界。

相乘得 $F(s)=O(s-1)\to0$（$s\to1^+$），与 $F(s)\ge1$ 矛盾。

**（3）** 若 $\chi_1$ 是实特征，$\overline{\chi_1}=\chi_1$，只有一个因子在 $s=1$ 为零，恰好抵消 $L(s,\chi_0)$ 的单极点，$F(s)$ 在 $s\to1^+$ 时只是有界，与 $F\ge1$ 不矛盾。所以实特征需要另外的论证（Landau 定理，或类数公式）。
