---
id: f-nt-automorphic
summary: 从模形式到 GL_n 的自守表示：阿代尔语言、张量积分解、Satake 参数与自守 L 函数。
---

# 直觉

模形式有一个近乎神奇的性质：把一个 Hecke 特征形式 $f=\sum a_nq^n$ 的系数拼成 Dirichlet 级数 $\sum a_nn^{-s}$，它会自动分解成对素数的 Euler 乘积。上半平面上的一个解析函数，凭什么“知道”素数？答案是 Hecke 算子：对每个素数 $p$ 有一个算子 $T_p$，它们彼此交换，特征形式是它们的公共特征向量。每个素数各管一摊。

既然结构是“逐个素数”的，就应该找一个让每个素数都有自己坐标的舞台。这个舞台就是阿代尔环 $\mathbb A=\R\times\prod_p'\Q_p$。把模形式改写成群 $\operatorname{GL}_2(\mathbb A)$ 上的函数之后，一切都变得透明：$T_p$ 来自 $\operatorname{GL}_2(\Q_p)$ 的作用，权和全纯性来自 $\operatorname{GL}_2(\R)$ 的作用，级来自一个紧子群。一个特征形式生成 $\operatorname{GL}_2(\mathbb A)$ 的一个不可约表示 $\pi$，它分解成各个位上局部表示的张量积 $\pi=\bigotimes_v\pi_v$。Euler 乘积正是这个张量积分解的影子。

可以把这看成非交换的 Fourier 分析。圆周 $\R/\Z$ 上的函数分解成特征 $e^{2\pi inx}$ 的叠加；类似地，空间 $\operatorname{GL}_n(\Q)\backslash\operatorname{GL}_n(\mathbb A)$ 上的函数分解成不可约表示的叠加，这些“基本频率”就是**自守表示**。一旦这样看，$\operatorname{GL}_2$ 没有任何特殊之处：把它换成 $\operatorname{GL}_n$ 乃至任何约化群，定义照搬。这是朗兰兹纲领的“自守一侧”。

# 讲解

## 原型：$\operatorname{GL}_1$

模 $N$ 的 Dirichlet 特征 $\chi$ 可以提升成伊代尔类群的特征 $\omega:\Q^\times\backslash\mathbb A^\times\to\C^\times$：利用分解 $\mathbb A^\times=\Q^\times\times\R_{>0}\times\widehat{\Z}^\times$，让 $\omega$ 在 $\widehat\Z^\times\to(\Z/N)^\times$ 上由 $\chi^{-1}$ 给出，在另两个因子上平凡（取逆是为了让下面的 $\omega_p(p)$ 恰好等于 $\chi(p)$，例 2 会具体算一次）。$\omega$ 分解成局部特征的乘积 $\omega=\prod_v\omega_v$，在 $p\nmid N$ 处 $\omega_p$ 非分歧，由一个非零复数 $\omega_p(p)=\chi(p)$ 决定，$L$ 函数的局部因子就是 $(1-\chi(p)p^{-s})^{-1}$。

Tate 在 1950 年的博士论文里用阿代尔上的调和分析（局部 ζ 积分加上 $\mathbb A$ 上的 Poisson 求和公式）重新证明了这类 $L$ 函数的解析延拓和函数方程。这是整个理论的模板：**整体的解析性质来自局部对象的乘积加上整体的对称性。**

## 把模形式搬到 $\operatorname{GL}_2(\mathbb A)$ 上

设 $f\in S_k(\Gamma_0(N))$。记 $K_0(N)\subset\operatorname{GL}_2(\widehat\Z)$ 为左下角被 $N$ 整除的矩阵构成的子群。强逼近定理给出 $\operatorname{GL}_2(\mathbb A)=\operatorname{GL}_2(\Q)\cdot\operatorname{GL}_2^+(\R)\cdot K_0(N)$。对 $g=\gamma g_\infty\kappa$（三个因子分别取自这三个群），$g_\infty=\begin{pmatrix}a&b\\c&d\end{pmatrix}$，定义

$$\varphi_f(g)=f(g_\infty\cdot i)\,(ci+d)^{-k}\,(\det g_\infty)^{k/2}.$$

$f$ 的模变换性质恰好保证 $\varphi_f$ 定义合理。它在左边被 $\operatorname{GL}_2(\Q)$ 平移不变——这就是“自守”。

| 经典语言 | 阿代尔语言 |
| --- | --- |
| 上半平面 | $\operatorname{GL}_2^+(\R)$ 模去中心和旋转群 $\operatorname{SO}(2)$ |
| 级 $N$ | 紧开子群 $K_0(N)$ 下的不变性 |
| 权 $k\ge2$ 与全纯性 | $\pi_\infty$ 是 $\operatorname{GL}_2(\R)$ 的权 $k$ 离散序列表示 |
| Maass 形式（Laplace 特征函数） | $\pi_\infty$ 是主序列表示 |
| Hecke 算子 $T_p$ | $\operatorname{GL}_2(\Q_p)$ 的球 Hecke 代数的作用 |
| 尖点形式 | 沿幂幺子群的积分为零 |
| Hecke 新形式 | 不可约尖点自守表示 $\pi$（中一个特定的向量） |

## 自守表示

设 $F$ 是数域，$G=\operatorname{GL}_n$，固定中心特征。群 $G(\mathbb A_F)$ 通过右平移作用在尖点形式空间

$$L^2_{\mathrm{cusp}}\left(G(F)\backslash G(\mathbb A_F)\right)$$

上。Gelfand 与 Piatetski-Shapiro 证明：这个空间分解成不可约表示的离散直和，每个的重数有限。其中的不可约成分称为**尖点自守表示**。基本结构定理：

- **张量积定理**（Flath）：$\pi\cong\bigotimes_v'\pi_v$，其中 $\pi_v$ 是 $G(F_v)$ 的不可约表示，除有限个位外都是非分歧的。
- **重数一**（Jacquet–Langlands、Shalika、Piatetski-Shapiro）：对 $\operatorname{GL}_n$，每个尖点自守表示恰好出现一次。
- **强重数一**：$\pi$ 被几乎所有位上的 $\pi_v$ 唯一决定。这是“Hecke 特征形式由几乎所有 $a_p$ 决定”的推广。

$L^2$ 中除了尖点部分，还有连续谱，由 Eisenstein 级数描述。Langlands 在 1960 年代建立了一般约化群的 Eisenstein 级数理论，这是他提出朗兰兹纲领的出发点。

## 非分歧表示与 Satake 参数

$\operatorname{GL}_n(\Q_p)$ 的不可约表示 $\pi_p$ 称为**非分歧**的，如果它含有被 $\operatorname{GL}_n(\Z_p)$ 固定的非零向量。Satake 同构说明，这样的表示由 $n$ 个非零复数的无序组 $\{\alpha_{1,p},\dots,\alpha_{n,p}\}$ 分类，也就是由 $\operatorname{GL}_n(\C)$ 中的一个半单共轭类

$$t_{\pi_p}=\operatorname{diag}(\alpha_{1,p},\dots,\alpha_{n,p})$$

分类。请注意：一个 $p$ 进群的表示，被一个**复**矩阵群中的共轭类所参数化。这个 $\operatorname{GL}_n(\C)$ 是“对偶群”的第一次露面。

对 $n=2$、权 $k$、平凡特征的特征形式 $f$：$\alpha_p+\beta_p=a_p/p^{(k-1)/2}$，$\alpha_p\beta_p=1$。

## 自守 L 函数

**标准 $L$ 函数**：$L(s,\pi)=\prod_vL(s,\pi_v)$，在非分歧素数处

$$L(s,\pi_p)=\det\left(1-t_{\pi_p}p^{-s}\right)^{-1}=\prod_{i=1}^n\frac{1}{1-\alpha_{i,p}p^{-s}}.$$

**定理**（$n=1$：Hecke、Tate；$n=2$：Jacquet–Langlands，1970；一般 $n$：Godement–Jacquet，1972）：设 $\pi$ 是 $\operatorname{GL}_n$ 的尖点自守表示（$n=1$ 时要求它不是 $\lvert\cdot\rvert^{it}$ 这种形式的特征，否则 $L$ 函数是平移后的 $\zeta$，有极点）。补上无穷位的 Γ 因子后，$\Lambda(s,\pi)$ 是整函数，并满足函数方程

$$\Lambda(s,\pi)=\varepsilon(s,\pi)\,\Lambda(1-s,\widetilde\pi),$$

其中 $\widetilde\pi$ 是对偶表示。在这种归一化下对称中心是 $s=\frac12$；它与经典写法差一个平移：$L(s,\pi_f)=L\left(s+\frac{k-1}{2},f\right)$。

更一般地，对 $\operatorname{GL}_n(\C)$ 的任何有限维表示 $r$（如对称幂、外幂），可以定义 $L(s,\pi,r)=\prod_p\det\left(1-r(t_{\pi_p})p^{-s}\right)^{-1}$。Rankin–Selberg 卷积 $L(s,\pi\times\pi')$ 的解析性质已被证明；一般的 $L(s,\pi,r)$ 是否有解析延拓，则是函子性猜想的内容。

**逆定理**（Hecke、Weil、Cogdell–Piatetski-Shapiro）反过来说：一个 Euler 乘积如果连同它的足够多的“扭转”都有好的解析延拓和函数方程，它就来自自守表示。

## 核心猜想与已知结果（截至 2026 年）

| 猜想 | 内容 | 状态 |
| --- | --- | --- |
| 广义 Ramanujan 猜想 | $\operatorname{GL}_n$ 的尖点表示在非分歧素数处 $\lvert\alpha_{i,p}\rvert=1$ | 权不小于 $2$ 的全纯模形式：Deligne（1974）由 Weil 猜想推出；一大类“代数的”高维情形也已知。Maass 形式：未解决，最好的界是 Kim–Sarnak 的 $\lvert\alpha_p\rvert\le p^{7/64}$ |
| Selberg 特征值猜想 | 同余子群的 Maass 形式的 Laplace 特征值 $\lambda\ge\frac14$ | 未解决；Selberg 证明 $\lambda\ge\frac{3}{16}$，Kim–Sarnak 证明 $\lambda\ge\frac{975}{4096}\approx0.238$ |
| 自守 $L$ 函数的黎曼猜想 | $L(s,\pi)$ 的非平凡零点都在 $\operatorname{Re}s=\frac12$ 上 | 一般情形未解决；2026 年末针对 $\zeta$、Dirichlet $L$ 函数、Dedekind ζ 函数、Artin $L$ 函数和 $\Q$ 上椭圆曲线 $L$ 函数的声明及其核对状态，见“黎曼猜想” |
| 函子性 | 见“朗兰兹纲领” | 只知道部分情形 |

Selberg 猜想其实就是无穷位处的 Ramanujan 猜想：两者统一地说成“每个 $\pi_v$ 都是缓增表示”。全纯情形之所以可证，是因为那些 $\pi$ 出现在代数簇的上同调里，可以动用代数几何；Maass 形式没有已知的几何来源，这是它们难以处理的根本原因。

# 例题

## 例 1：Ramanujan Δ 函数在 $p=2,3$ 处的 Satake 参数

$\Delta=q\prod_{n\ge1}(1-q^n)^{24}=\sum\tau(n)q^n$ 是权 $12$、级 $1$ 的尖点形式，$\tau(2)=-24$，$\tau(3)=252$。求它在 $p=2$ 处的 Satake 参数，验证 Ramanujan 猜想在 $p=2,3$ 处成立，并写出 $p=2$ 处的局部 $L$ 因子。

### 解

**第一步，写出方程。** $k=12$，所以 $\alpha_p+\beta_p=\tau(p)/p^{11/2}$，$\alpha_p\beta_p=1$，即 $\alpha_p,\beta_p$ 是 $X^2-\frac{\tau(p)}{p^{11/2}}X+1=0$ 的两根。

**第二步，$p=2$。** $2^{11/2}=32\sqrt2\approx45.25$，$\alpha_2+\beta_2=-\frac{24}{45.25}\approx-0.530$。判别式 $(0.530)^2-4<0$，两根是共轭复数，乘积为 $1$，所以都在单位圆上：$\alpha_2=e^{i\theta_2}$，$2\cos\theta_2\approx-0.530$，$\theta_2\approx105.4^\circ$。

**第三步，Ramanujan 猜想的检验。** $\lvert\alpha_p\rvert=\lvert\beta_p\rvert=1$ 等价于判别式非正，即 $\lvert\tau(p)\rvert\le2p^{11/2}$。

- $p=2$：$24\le2\times45.25=90.5$，成立。
- $p=3$：$3^{11/2}=243\sqrt3\approx420.9$，$252\le841.8$，成立，$\cos\theta_3=\frac{252}{841.8}\approx0.299$。

Ramanujan 在 1916 年猜测这对所有素数成立，Deligne 在 1974 年证明。

**第四步，局部因子。** 经典写法下

$$L_2(\Delta,s)=\frac{1}{1-\tau(2)2^{-s}+2^{11-2s}}=\frac{1}{1+24\cdot2^{-s}+2^{11-2s}}.$$

换成对称中心在 $\frac12$ 的归一化（把 $s$ 换成 $s+\frac{11}{2}$），它就是 $\frac{1}{(1-\alpha_22^{-s})(1-\beta_22^{-s})}=\det\left(1-t_{\pi_2}2^{-s}\right)^{-1}$，其中 $t_{\pi_2}=\operatorname{diag}(e^{i\theta_2},e^{-i\theta_2})$ 是 $\operatorname{SL}_2(\C)$ 里的一个共轭类。

## 例 2：把 Dirichlet 特征看成伊代尔特征

设 $\chi$ 是模 $4$ 的非平凡特征：$\chi(n)=1$（$n\equiv1\bmod4$），$\chi(n)=-1$（$n\equiv3\bmod4$）。它对应的伊代尔类特征 $\omega$ 在 $\widehat\Z^\times=\prod_p\Z_p^\times$ 上只通过 $2$ 进分量起作用：$\omega(u)=\chi(u_2\bmod4)$（$\chi$ 只取 $\pm1$，所以 $\chi^{-1}=\chi$，不必区分）。设 $p$ 是奇素数，$x^{(p)}$ 是在 $p$ 位取 $p$、其余位都取 $1$ 的伊代尔。求 $\omega(x^{(p)})$。

### 解

$x^{(p)}$ 不在 $\R_{>0}\times\widehat\Z^\times$ 里（它在 $p$ 位不是单位），要先用 $\Q^\times$ 的元素把它“拉回去”。把有理数 $p$ 对角嵌入 $\mathbb A^\times$，写

$$x^{(p)}=p\cdot y,\qquad y=p^{-1}x^{(p)}.$$

$y$ 的各个分量是：无穷位 $p^{-1}>0$；$p$ 位 $p^{-1}\cdot p=1$；其余每个有限位 $q\ne p$ 处是 $p^{-1}$，它是 $\Z_q^\times$ 中的单位。所以 $y\in\R_{>0}\times\widehat\Z^\times$。

$\omega$ 在 $\Q^\times$ 上平凡，在 $\R_{>0}$ 上平凡，于是

$$\omega(x^{(p)})=\omega(y)=\chi\left(p^{-1}\bmod4\right)=\chi(p)^{-1}=\chi(p).$$

最后一步用到 $\chi$ 取值 $\pm1$。

**这说明了什么。** $\omega$ 的定义只涉及 $2$ 进分量，但它在 $p$ 位的局部成分 $\omega_p$ 却记住了 $\chi(p)$，也就是 $p$ 模 $4$ 的余数。把不同位联系起来的，是“$\omega$ 在整体元素 $\Q^\times$ 上平凡”这个条件。自守性就是这样把局部数据捆在一起的；$L(s,\chi)=\prod_{p\ne2}(1-\chi(p)p^{-s})^{-1}$ 的局部因子正是由这些 $\omega_p$ 读出来的。

# 易错点

- **混淆自守形式与自守表示。** 自守形式是一个函数；自守表示是它在群作用下生成的整个表示空间。一个新形式对应表示里的一个特定向量。
- **忽略归一化的平移。** 经典的 $L(f,s)$ 对称中心在 $s=\frac k2$，自守归一化的 $L(s,\pi_f)$ 对称中心在 $\frac12$，两者相差 $\frac{k-1}{2}$。比较公式时要先统一。
- **以为 Ramanujan 猜想已经全部解决。** Deligne 的定理只覆盖全纯模形式（及一类有几何来源的高维推广）。Maass 形式的情形，包括 Selberg 的 $\frac14$ 猜想，仍未解决。
- **把 Satake 参数当成一个确定的矩阵。** 它只是一个共轭类（无序的一组数），而且只在非分歧的位上有定义。
- **以为强重数一对所有群都成立。** 它是 $\operatorname{GL}_n$ 的特殊性质。对 $\operatorname{SL}_2$ 它已经失效：两个不同的自守表示可以在几乎所有位上同构（Labesse–Langlands 的“$L$ 不可区分”现象），这正是“内窥”理论的起点。

# 题库

## [choice] 难度1
Hecke 特征形式的 $L$ 函数具有 Euler 乘积，在自守表示的语言里对应的事实是

- ( ) 自守表示总是有限维的
- (x) 自守表示分解成各个位上局部表示的（限制）张量积 $\pi\cong\bigotimes_v'\pi_v$
- ( ) 自守表示在所有位上都是非分歧的
- ( ) 自守表示的中心特征是平凡的

### 解析
张量积定理把整体表示拆成局部表示，$L$ 函数相应地拆成局部因子的乘积。自守表示一般是无限维的；它只在“几乎所有”位上非分歧（有限个例外对应级）；中心特征可以是任意的 Hecke 特征。

## [fill] 难度2
权 $k$、平凡特征的 Hecke 特征形式在素数 $p$ 处的局部 $L$ 因子是 $\left(1-a_pp^{-s}+p^{k-1-2s}\right)^{-1}$。对 Ramanujan 的 $\Delta$ 函数，它是 $\left(1-\tau(p)p^{-s}+p^{m-2s}\right)^{-1}$，其中 $m=$ ____

= 11

### 解析
$\Delta$ 的权是 $k=12$，所以 $m=k-1=11$。这也是 Ramanujan 猜想写成 $\lvert\tau(p)\rvert\le2p^{11/2}$ 的原因：$p^{11/2}=p^{(k-1)/2}$。

## [choice] 难度2
$\operatorname{GL}_n(\Q_p)$ 的非分歧不可约表示由什么参数化？

- ( ) $\operatorname{GL}_n(\Q_p)$ 中的一个共轭类
- (x) $\operatorname{GL}_n(\C)$ 中的一个半单共轭类，即 $n$ 个非零复数的无序组
- ( ) $n$ 个实数的有序组
- ( ) 一个模 $p$ 的 Dirichlet 特征

### 解析
这是 Satake 同构的内容。参数是无序的（共轭类不区分特征值的顺序），而且是复数而非 $p$ 进数——参数所在的群 $\operatorname{GL}_n(\C)$ 是对偶群，不是原来的 $p$ 进群。

## [tf] 难度2
广义 Ramanujan 猜想对 $\operatorname{GL}_2$ 的 Maass 尖点形式已经被完全证明。

= 错

### 解析
已证明的是全纯模形式的情形（Deligne）。对 Maass 形式，目前最好的结果是 Kim 与 Sarnak 的界 $\lvert\alpha_p\rvert\le p^{7/64}$，离猜想的 $\lvert\alpha_p\rvert=1$ 还有距离。

## [fill] 难度3
$\Delta=\sum\tau(n)q^n$ 是权 $12$ 的 Hecke 特征形式，满足 $\tau(p^2)=\tau(p)^2-p^{11}$。已知 $\tau(2)=-24$，则 $\tau(4)=$ ____

= -1472

### 解析
$\tau(4)=\tau(2)^2-2^{11}=576-2048=-1472$。这个递推关系来自局部因子 $\left(1-\tau(p)X+p^{11}X^2\right)^{-1}$ 的幂级数展开（$X=p^{-s}$）：$X^2$ 的系数是 $\tau(p)^2-p^{11}$。

## [choice] 难度3
Godement–Jacquet 定理（1972）的内容是

- ( ) $\operatorname{GL}_n$ 尖点自守表示的 Satake 参数绝对值都等于 $1$
- ( ) $\operatorname{GL}_n$ 尖点自守表示的标准 $L$ 函数的零点都在 $\operatorname{Re}s=\frac12$ 上
- (x) $\operatorname{GL}_n$（$n\ge2$）尖点自守表示的标准 $L$ 函数可以延拓成整函数，并满足联系 $s$ 与 $1-s$ 的函数方程
- ( ) 每个 Artin $L$ 函数都等于某个自守 $L$ 函数

### 解析
Godement–Jacquet 把 Tate 论文的方法从 $\operatorname{GL}_1$ 推广到 $\operatorname{GL}_n$，得到标准 $L$ 函数的解析延拓与函数方程。其余三项分别是广义 Ramanujan 猜想、自守 $L$ 函数的黎曼猜想和朗兰兹互反律猜想，一般情形都没有被证明。

## [multi] 难度3
关于 Ramanujan 猜想，下列说法哪些正确？

- (x) 对 $\Delta$ 函数，它等价于对所有素数 $p$ 有 $\lvert\tau(p)\rvert\le2p^{11/2}$
- (x) 用 Satake 参数表述，它说 $\lvert\alpha_p\rvert=\lvert\beta_p\rvert=1$
- (x) 权不小于 $2$ 的全纯尖点特征形式的情形，由 Deligne 利用 Weil 猜想证明
- ( ) Selberg 的特征值猜想 $\lambda\ge\frac14$ 已由 Kim 与 Sarnak 证明

### 解析
$\alpha_p\beta_p=1$ 且 $\alpha_p+\beta_p=\tau(p)/p^{11/2}$ 为实数，所以两者在单位圆上当且仅当 $\lvert\alpha_p+\beta_p\rvert\le2$，即 $\lvert\tau(p)\rvert\le2p^{11/2}$。Deligne 把全纯情形归结为有限域上代数簇的 Frobenius 特征值估计。Kim–Sarnak 只证明了 $\lambda\ge\frac{975}{4096}$，Selberg 猜想仍未解决。

## [choice] 难度4
在“经典—阿代尔”词典里，权 $k\ge2$ 的全纯 Hecke 新形式对应的自守表示 $\pi$，其无穷位成分 $\pi_\infty$ 是 $\operatorname{GL}_2(\R)$ 的

- ( ) 平凡表示
- ( ) 有限维表示
- ( ) 主序列表示
- (x) 离散序列表示

### 解析
全纯性加上权 $k$ 的变换规律，使 $\varphi_f$ 生成 $\operatorname{GL}_2(\R)$ 的权 $k$ 离散序列表示。主序列表示对应 Maass 形式（Laplace 算子的实解析特征函数）。尖点自守表示的无穷位成分总是无限维的，不会是平凡表示或其他有限维表示。

## [open] 难度4
用自己的话解释：把模形式改写成 $\operatorname{GL}_2(\mathbb A)$ 上的函数、把特征形式换成自守表示，究竟带来了什么好处？至少从“Euler 乘积的来源”“推广到其他群”“猜想的统一表述”三个方面说明。

### 解析
参考回答：

Euler 乘积的来源。经典理论里，$L(f,s)$ 有 Euler 乘积是 Hecke 算子的交换性和乘性关系的推论，看上去像计算的巧合。在阿代尔语言里，素数 $p$ 处的 Hecke 算子就是局部群 $\operatorname{GL}_2(\Q_p)$ 的作用；特征形式生成的不可约表示必然分解为局部表示的张量积 $\pi=\bigotimes_v\pi_v$，$L$ 函数定义为局部因子之积。Euler 乘积成了结构定理的直接体现，级、权、Hecke 特征值分别对应有限个分歧位、无穷位和非分歧位上的局部表示。

推广。上半平面是 $\operatorname{GL}_2(\R)$ 的特殊产物，对一般的群没有现成的类比；而“$G(F)\backslash G(\mathbb A_F)$ 上的函数空间分解成不可约表示”这个提法，对任何数域 $F$ 和任何约化群 $G$ 都有意义。Dirichlet 特征（$\operatorname{GL}_1$）、全纯模形式、Maass 形式、Hilbert 模形式、Siegel 模形式都成了同一个定义的特例。

猜想的统一表述。Ramanujan 猜想（有限位）与 Selberg 特征值猜想（无穷位）在经典语言里是两个不相干的命题，在表示论里是同一句话：每个局部成分 $\pi_v$ 都是缓增表示。非分歧表示由对偶群 $\operatorname{GL}_n(\C)$ 中的共轭类参数化，这直接导向朗兰兹的对偶群、一般的 $L(s,\pi,r)$ 和函子性猜想；“强重数一”则让“自守表示由几乎所有位的局部数据决定”成为与 Galois 表示（由 Frobenius 的迹决定）相匹配的陈述，使互反律猜想得以表述。
