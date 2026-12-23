---
id: g-at-cohomology
summary: 对链复形取对偶得到上同调，万有系数定理用同调把它算出；杯积使它成为环，能区分同调相同的空间。
---

# 直觉

把奇异链复形的每一项换成它到系数群的同态群，箭头全部反向，得到的同调叫上同调。单看群，这并没有带来新信息：万有系数定理说，上同调群完全由同调群决定，只是挠部分错开了一位。那为什么还要它？

因为上同调类可以**相乘**。上链是“定义在单形上的函数”，两个函数可以逐点相乘；链是单形的形式和，没有自然的乘法。更本质的解释是对角映射 $\Delta\colon X\to X\times X$：上同调是反变的，$\Delta^*$ 把 $X\times X$ 上的类拉回到 $X$ 上，于是两个类的“外积”可以拉回成一个类；同调是协变的，$\Delta_*$ 的方向反了，给不出乘法。

这个乘法（杯积）使 $H^*(X)$ 成为一个分次环，而环比群精细得多。$\C P^2$ 与 $S^2\vee S^4$ 的同调群、上同调群逐次相同，但前者 $H^2$ 的生成元平方后生成 $H^4$，后者平方为零，所以它们不同伦等价。类似地，环面上两个一维类的杯积非零，记录了“经线与纬线交于一点”这个几何事实。

# 讲解

## 上同调群

设 $G$ 是阿贝尔群。令 $C^n(X;G)=\operatorname{Hom}(C_n(X),G)$，其元素称为奇异上链，就是给每个奇异 $n$ 维单形指定 $G$ 中一个值的函数。**上边缘** $\delta\colon C^n\to C^{n+1}$ 定义为 $\delta\varphi=\varphi\circ\partial$，即

$$(\delta\varphi)(\sigma)=\sum_{i=0}^{n+1}(-1)^i\varphi\big(\sigma|_{[v_0,\dots,\widehat{v_i},\dots,v_{n+1}]}\big).$$

$\delta\delta=0$，上同调群定义为 $H^n(X;G)=\ker\delta/\operatorname{im}\delta$。上闭链是“在边缘上取值为零”的函数，上边缘是形如 $\varphi\circ\partial$ 的函数。

连续映射 $f\colon X\to Y$ 诱导 $f^*\colon H^n(Y;G)\to H^n(X;G)$，方向与 $f$ **相反**。同调的整套性质都有对应版本：同伦的映射诱导相同的 $f^*$；空间对有长正合列，连接同态 $\delta\colon H^n(A;G)\to H^{n+1}(X,A;G)$ **升**一次；切除定理与 Mayer–Vietoris 序列成立（箭头反向）；CW 复形可用胞腔上链复形计算。

类似地，带系数的同调定义为 $H_n(X;G)=H_n(C_\bullet(X)\otimes G)$。

## 万有系数定理

**定理（上同调）.** 对任意空间 $X$ 和阿贝尔群 $G$，有自然的短正合列

$$0\to\operatorname{Ext}(H_{n-1}(X),G)\to H^n(X;G)\xrightarrow{\ h\ }\operatorname{Hom}(H_n(X),G)\to0,$$

它分裂，但分裂不是自然的。这里 $h$ 把上闭链 $\varphi$ 的类映为同态 $[z]\mapsto\varphi(z)$。

**定理（同调）.** 有自然的、（非自然地）分裂的短正合列

$$0\to H_n(X)\otimes G\to H_n(X;G)\to\operatorname{Tor}(H_{n-1}(X),G)\to0.$$

**证明梗概.** $C_n$ 是自由阿贝尔群，它的子群 $Z_n$（闭链）、$B_n$（边缘）也自由，所以 $0\to Z_n\to C_n\to B_{n-1}\to0$ 分裂，作用 $\operatorname{Hom}(-,G)$ 后仍正合。把它们看成上链复形的短正合列（$Z_\bullet$、$B_\bullet$ 的微分为零），长正合列的连接同态恰是限制映射 $\operatorname{Hom}(Z_n,G)\to\operatorname{Hom}(B_n,G)$。而 $0\to B_n\to Z_n\to H_n\to0$ 是 $H_n$ 的自由分解，所以这个限制映射的核是 $\operatorname{Hom}(H_n,G)$，余核是 $\operatorname{Ext}(H_n,G)$。把长正合列断开即得结论。

**推论.** 若 $H_n(X)$、$H_{n-1}(X)$ 有限生成，$H_n(X)\cong\Z^{b_n}\oplus T_n$（$T_n$ 是挠子群），则

$$H^n(X;\Z)\cong\Z^{b_n}\oplus T_{n-1}.$$

自由部分留在原处，挠部分上移一位。若系数是域 $F$，则 $H^n(X;F)\cong\operatorname{Hom}_F(H_n(X;F),F)$，上同调就是同调的对偶空间。

例如 $\R P^2$ 的同调是 $\Z,\ \Z/2,\ 0$，所以整系数上同调是 $H^0=\Z$，$H^1=0$，$H^2=\Z/2$；而 $H^k(\R P^2;\Z/2)\cong\Z/2$（$k=0,1,2$）。

## 杯积

设 $R$ 是交换环。对 $\varphi\in C^k(X;R)$、$\psi\in C^l(X;R)$，定义 $\varphi\smile\psi\in C^{k+l}(X;R)$：

$$(\varphi\smile\psi)(\sigma)=\varphi\big(\sigma|_{[v_0,\dots,v_k]}\big)\cdot\psi\big(\sigma|_{[v_k,\dots,v_{k+l}]}\big),$$

即 $\varphi$ 吃掉“前面”、$\psi$ 吃掉“后面”。它满足 Leibniz 公式

$$\delta(\varphi\smile\psi)=\delta\varphi\smile\psi+(-1)^k\varphi\smile\delta\psi,$$

所以上闭链之积仍是上闭链，上闭链与上边缘之积是上边缘，杯积下降为

$$\smile\colon H^k(X;R)\times H^l(X;R)\to H^{k+l}(X;R).$$

**定理.** 杯积是结合的、双线性的，有单位元 $1\in H^0(X;R)$（取常值 $1$ 的上链），并且**分次交换**：

$$\alpha\smile\beta=(-1)^{kl}\beta\smile\alpha\qquad(\alpha\in H^k,\ \beta\in H^l).$$

对连续映射 $f$ 有 $f^*(\alpha\smile\beta)=f^*\alpha\smile f^*\beta$。于是 $H^*(X;R)=\bigoplus_nH^n(X;R)$ 是分次交换环，$f^*$ 是环同态；同伦等价的空间有同构的上同调环。

分次交换性在上链层面并不成立，只在取上同调之后成立，证明需要构造一个链同伦。它的一个直接后果：奇数次的类满足 $2\alpha^2=0$。

**相对形式.** 若 $A,B\subseteq X$ 是开集（或 CW 复形的子复形），有 $H^k(X,A;R)\times H^l(X,B;R)\to H^{k+l}(X,A\cup B;R)$。由此可知：若 $X$ 能被两个可缩的开集覆盖，则正次数的类之间的杯积全为零（证明见题库中的解答题）。

## 上同调环的例子

| 空间 | 上同调环 |
| --- | --- |
| $S^n$ | $\Z[\alpha]/(\alpha^2)$，$\alpha$ 的次数为 $n$ |
| $T^2$ | $H^1$ 有基 $\alpha,\beta$；$\alpha^2=\beta^2=0$，$\alpha\beta=-\beta\alpha$ 生成 $H^2$ |
| $T^n$ | $n$ 个一次生成元上的外代数 $\Lambda_\Z[\alpha_1,\dots,\alpha_n]$ |
| 亏格 $g$ 的可定向闭曲面 | $H^1$ 有基 $\alpha_i,\beta_i$；$\alpha_i\beta_j=\delta_{ij}\gamma$，$\alpha_i\alpha_j=\beta_i\beta_j=0$，$\gamma$ 生成 $H^2$ |
| $\C P^n$ | $\Z[\alpha]/(\alpha^{n+1})$，$\alpha$ 的次数为 $2$ |
| $\R P^n$（系数 $\Z/2$） | $(\Z/2)[\alpha]/(\alpha^{n+1})$，$\alpha$ 的次数为 $1$ |
| $X\vee Y$ | 来自 $X$ 的正次数类与来自 $Y$ 的正次数类之积为零 |

## Künneth 公式

对 $a\in H^k(X;R)$、$b\in H^l(Y;R)$，用两个投影 $p_1,p_2$ 定义**叉积** $a\times b=p_1^*a\smile p_2^*b\in H^{k+l}(X\times Y;R)$。杯积可由它恢复：$\alpha\smile\beta=\Delta^*(\alpha\times\beta)$。

**定理（同调的 Künneth 公式）.** 对任意空间 $X,Y$，有自然的、（非自然地）分裂的短正合列

$$0\to\bigoplus_{i+j=n}H_i(X)\otimes H_j(Y)\to H_n(X\times Y)\to\bigoplus_{i+j=n-1}\operatorname{Tor}(H_i(X),H_j(Y))\to0.$$

系数取域 $F$ 时没有 $\operatorname{Tor}$ 项：$H_n(X\times Y;F)\cong\bigoplus_{i+j=n}H_i(X;F)\otimes_FH_j(Y;F)$。

**定理（上同调环的 Künneth 公式）.** 设 $X,Y$ 是 CW 复形，且每个 $H^k(Y;R)$ 都是有限生成的自由 $R$-模。则叉积

$$H^*(X;R)\otimes_RH^*(Y;R)\to H^*(X\times Y;R)$$

是分次环的同构，左边的乘法是 $(a\otimes b)(c\otimes d)=(-1)^{|b||c|}ac\otimes bd$。

例如 $H^*(S^2\times S^2;\Z)=\Z[a,b]/(a^2,b^2)$，$H^*(T^n)$ 是外代数，都由此得到。

# 例题

## 例 1：用万有系数定理算 $\R P^3$ 的上同调

已知 $H_k(\R P^3)$ 依次为 $\Z,\ \Z/2,\ 0,\ \Z$（$k=0,1,2,3$）。求 $H^k(\R P^3;\Z)$ 与 $H^k(\R P^3;\Z/2)$。

### 解

需要的代数事实：$\operatorname{Hom}(\Z,G)=G$，$\operatorname{Hom}(\Z/2,\Z)=0$，$\operatorname{Hom}(\Z/2,\Z/2)=\Z/2$；$\operatorname{Ext}(\Z,G)=0$，$\operatorname{Ext}(\Z/2,G)=G/2G$。

**整系数.** $H^n\cong\operatorname{Hom}(H_n,\Z)\oplus\operatorname{Ext}(H_{n-1},\Z)$：

- $H^0=\operatorname{Hom}(\Z,\Z)=\Z$；
- $H^1=\operatorname{Hom}(\Z/2,\Z)\oplus\operatorname{Ext}(\Z,\Z)=0$；
- $H^2=\operatorname{Hom}(0,\Z)\oplus\operatorname{Ext}(\Z/2,\Z)=\Z/2$；
- $H^3=\operatorname{Hom}(\Z,\Z)\oplus\operatorname{Ext}(0,\Z)=\Z$。

与同调 $\Z,\Z/2,0,\Z$ 相比，挠 $\Z/2$ 从第 $1$ 位移到了第 $2$ 位。

**$\Z/2$ 系数.**

- $H^0=\Z/2$；
- $H^1=\operatorname{Hom}(\Z/2,\Z/2)\oplus\operatorname{Ext}(\Z,\Z/2)=\Z/2$；
- $H^2=\operatorname{Hom}(0,\Z/2)\oplus\operatorname{Ext}(\Z/2,\Z/2)=\Z/2$；
- $H^3=\operatorname{Hom}(\Z,\Z/2)\oplus\operatorname{Ext}(0,\Z/2)=\Z/2$。

每个次数都是 $\Z/2$，与环结构 $(\Z/2)[\alpha]/(\alpha^4)$ 相符。注意 $H^2(\R P^3;\Z/2)$ 完全来自 $\operatorname{Ext}$ 项：$H_2(\R P^3)=0$，但 $H^2(\R P^3;\Z/2)\ne0$。

## 例 2：$\C P^2$ 与 $S^2\vee S^4$ 不同伦等价

两个空间都有胞腔结构 $e^0\cup e^2\cup e^4$，同调群都是 $\Z,0,\Z,0,\Z$。证明它们不同伦等价。

### 解

由万有系数定理，两者的整系数上同调群也相同：次数 $0,2,4$ 处为 $\Z$。区别在乘法。

**$\C P^2$.** $H^*(\C P^2;\Z)=\Z[\alpha]/(\alpha^3)$，$\alpha\in H^2$ 是生成元，$\alpha^2$ 生成 $H^4$，特别地 $\alpha^2\ne0$。

**$S^2\vee S^4$.** 令 $r\colon S^2\vee S^4\to S^2$ 为把 $S^4$ 捏到楔和点的收缩，$i\colon S^2\to S^2\vee S^4$ 为包含映射，$r\circ i=\mathrm{id}$。取 $H^2(S^2)$ 的生成元 $u$，令 $a=r^*u$。因为 $i^*a=u$，而 $i^*\colon H^2(S^2\vee S^4)\to H^2(S^2)$ 是 $\Z\to\Z$ 的同构（楔和的上同调是直和），所以 $a$ 是 $H^2(S^2\vee S^4)$ 的生成元。于是

$$a^2=r^*(u)\smile r^*(u)=r^*(u^2)=0,$$

因为 $u^2\in H^4(S^2)=0$。

**比较.** 假设有同伦等价 $f\colon\C P^2\to S^2\vee S^4$，则 $f^*$ 是环同构，$f^*a=\pm\alpha$，从而 $f^*(a^2)=\alpha^2\ne0$；但 $a^2=0$，矛盾。

几何上，两个空间的差别在于 $4$ 维胞腔的粘贴映射 $S^3\to S^2$：$S^2\vee S^4$ 用的是常值映射，$\C P^2$ 用的是 Hopf 映射。上面的论证因此也证明了 Hopf 映射不同伦于常值映射。

## 例 3：带挠的 Künneth 公式

求 $H_n(\R P^2\times\R P^2;\Z)$。

### 解

$H_i(\R P^2)$ 依次为 $\Z,\ \Z/2,\ 0$（$i=0,1,2$）。需要 $\Z\otimes A=A$，$\Z/2\otimes\Z/2=\Z/2$，$\operatorname{Tor}(\Z,A)=0$，$\operatorname{Tor}(\Z/2,\Z/2)=\Z/2$。

| $n$ | 张量项 $\bigoplus_{i+j=n}H_i\otimes H_j$ | $\operatorname{Tor}$ 项（$i+j=n-1$） | $H_n$ |
| --- | --- | --- | --- |
| $0$ | $\Z\otimes\Z=\Z$ | 无 | $\Z$ |
| $1$ | $\Z\otimes\Z/2\ \oplus\ \Z/2\otimes\Z=(\Z/2)^2$ | $\operatorname{Tor}(\Z,\Z)=0$ | $(\Z/2)^2$ |
| $2$ | $\Z/2\otimes\Z/2=\Z/2$ | $\operatorname{Tor}(\Z,\Z/2)\oplus\operatorname{Tor}(\Z/2,\Z)=0$ | $\Z/2$ |
| $3$ | $0$ | $\operatorname{Tor}(\Z/2,\Z/2)=\Z/2$ | $\Z/2$ |
| $4$ | $0$ | $0$ | $0$ |

第 $3$ 行最值得注意：$\R P^2$ 没有 $2$ 维以上的同调，张量项全为零，$H_3(\R P^2\times\R P^2)\cong\Z/2$ 整个来自 $\operatorname{Tor}(H_1,H_1)$。只把同调群“逐次张量”会漏掉它。$H_4=0$ 也与事实相符：$\R P^2\times\R P^2$ 是不可定向的闭 $4$ 维流形。

# 易错点

- 把 $H^n(X;\Z)$ 当成 $\operatorname{Hom}(H_n(X),\Z)$。漏掉 $\operatorname{Ext}$ 项就丢了挠：$H_2(\R P^2)=0$，但 $H^2(\R P^2;\Z)\cong\Z/2$。
- 把诱导映射的方向写反。$f\colon X\to Y$ 给出 $f^*\colon H^n(Y)\to H^n(X)$；长正合列里的连接同态升一次而不是降一次。
- 以为奇数次的类平方一定为零。分次交换性只给出 $2\alpha^2=0$；在 $\Z/2$ 系数下这没有任何约束，$\R P^2$ 的一次生成元平方就不为零。
- 用 Künneth 公式时只写张量项，或者不验证自由性就断言 $H^*(X\times Y)\cong H^*(X)\otimes H^*(Y)$。有挠时必须计入 $\operatorname{Tor}$ 项。
- 认为上同调群同构就说明不了任何区别。群相同而环不同的空间不同伦等价；比较空间时要把乘法结构也算上。

# 题库

## [choice] 难度1
连续映射 $f\colon X\to Y$ 在上同调上诱导的同态是

- ( ) $f^*\colon H^n(X;G)\to H^n(Y;G)$
- (x) $f^*\colon H^n(Y;G)\to H^n(X;G)$
- ( ) $f^*\colon H^n(X;G)\to H^{n+1}(Y;G)$
- ( ) $f^*\colon H^n(Y;G)\to H^{n-1}(X;G)$

### 解析
上链是链上的函数，$Y$ 上的上链 $\varphi$ 通过 $\varphi\circ f_\#$ 拉回成 $X$ 上的上链，所以上同调是反变函子，方向与 $f$ 相反，次数不变。

## [fill] 难度2
已知 $H_0(\R P^2)\cong\Z$，$H_1(\R P^2)\cong\Z/2$，$H_2(\R P^2)=0$。则 $H^2(\R P^2;\Z)$ 的阶是 ____。

= 2

### 解析
由万有系数定理，$H^2(\R P^2;\Z)\cong\operatorname{Hom}(H_2,\Z)\oplus\operatorname{Ext}(H_1,\Z)=0\oplus\operatorname{Ext}(\Z/2,\Z)=\Z/2$，阶为 $2$。只看 $\operatorname{Hom}(H_2,\Z)$ 会得到错误的零群。

## [choice] 难度2
设空间 $X$ 满足 $H_1(X)\cong\Z/3$，$H_2(X)\cong\Z$。则 $H^2(X;\Z)$ 同构于

- ( ) $\Z$
- (x) $\Z\oplus\Z/3$
- ( ) $\Z/3$
- ( ) $0$

### 解析
$H^2(X;\Z)\cong\operatorname{Hom}(H_2(X),\Z)\oplus\operatorname{Ext}(H_1(X),\Z)=\operatorname{Hom}(\Z,\Z)\oplus\operatorname{Ext}(\Z/3,\Z)=\Z\oplus\Z/3$。自由部分来自同次数的同调，挠部分来自低一次的同调。答 $\Z$ 是漏了 $\operatorname{Ext}$ 项。

## [tf] 难度2
对任意空间 $X$ 和任意 $\alpha\in H^3(X;\Z)$，都有 $2(\alpha\smile\alpha)=0$。

= 对

### 解析
由分次交换性，$\alpha\smile\alpha=(-1)^{3\cdot3}\alpha\smile\alpha=-\alpha\smile\alpha$，移项即得 $2\alpha^2=0$。对所有奇数次的类都成立。但不能进一步断言 $\alpha^2=0$：$H^6$ 中可能有 $2$ 阶元。

## [tf] 难度2
$\C P^2$ 与 $S^2\vee S^4$ 的整系数上同调环同构。

= 错

### 解析
两者的上同调**群**逐次同构（次数 $0,2,4$ 处为 $\Z$），但环不同构：$\C P^2$ 中二次生成元的平方生成 $H^4$；$S^2\vee S^4$ 中二次生成元是从 $S^2$ 拉回的，平方落在 $H^4(S^2)=0$ 的像里，为零。环同构必须把生成元映到生成元（差一个符号），不可能把非零的平方映成零。

## [fill] 难度3
$4$ 维环面 $T^4=S^1\times S^1\times S^1\times S^1$ 的上同调群 $H^2(T^4;\Z)$ 的秩是 ____。

= 6

### 解析
由 Künneth 公式，$H^*(T^4;\Z)$ 是四个一次生成元 $\alpha_1,\dots,\alpha_4$ 上的外代数，$H^2$ 的基是 $\alpha_i\alpha_j$（$i<j$），共 $\binom42=6$ 个。一般地 $H^k(T^n)$ 的秩是 $\binom nk$。

## [choice] 难度3
$H_2(S^1\times\R P^2;\Z)$ 同构于

- ( ) $0$
- (x) $\Z/2$
- ( ) $\Z$
- ( ) $\Z\oplus\Z/2$

### 解析
$H_*(S^1)$ 在次数 $0,1$ 处为 $\Z$；$H_*(\R P^2)$ 为 $\Z,\Z/2,0$。张量项（$i+j=2$）：$H_1(S^1)\otimes H_1(\R P^2)=\Z/2$，$H_0(S^1)\otimes H_2(\R P^2)=0$。$\operatorname{Tor}$ 项（$i+j=1$）：$\operatorname{Tor}(\Z,\Z/2)$ 与 $\operatorname{Tor}(\Z,\Z)$ 都是零。所以 $H_2\cong\Z/2$，它由“$S^1$ 乘上 $\R P^2$ 里那条不可定向的圈”给出。

## [multi] 难度3
下列说法正确的有

- (x) $H^*(\C P^3;\Z)\cong\Z[\alpha]/(\alpha^4)$，其中 $\alpha$ 的次数为 $2$
- (x) 在 $H^*(\R P^2;\Z/2)$ 中，$H^1$ 的生成元的平方不为零
- ( ) 在 $H^*(S^2\times S^2;\Z)$ 中，$H^2$ 的每个元素的平方都是零
- (x) 在 $H^*(T^2;\Z)$ 中，$H^1$ 的每个元素的平方都是零
- ( ) 对任意空间 $X$ 都有 $H^n(X;\Z)\cong\operatorname{Hom}(H_n(X),\Z)$

### 解析
$\C P^3$ 的截断多项式环和 $\R P^2$ 的 $(\Z/2)[\alpha]/(\alpha^3)$（其中 $\alpha^2\ne0$）都是标准结果。关于 $S^2\times S^2$ 的说法错：$H^2(S^2\times S^2)$ 有基 $a,b$，$a^2=b^2=0$，但偶数次的类互相交换，$(a+b)^2=2ab\ne0$。关于 $T^2$ 的说法对：$(m\alpha+n\beta)^2=m^2\alpha^2+mn(\alpha\beta+\beta\alpha)+n^2\beta^2=0$，因为 $\alpha^2=\beta^2=0$ 且 $\alpha\beta=-\beta\alpha$。“$H^n(X;\Z)\cong\operatorname{Hom}(H_n(X),\Z)$”漏了 $\operatorname{Ext}(H_{n-1}(X),\Z)$，$\R P^2$ 的 $H^2$ 就是反例。

## [choice] 难度4
$H_3(\R P^3\times\R P^3;\Z)$ 同构于

- ( ) $\Z^2$
- (x) $\Z^2\oplus\Z/2$
- ( ) $\Z^2\oplus(\Z/2)^2$
- ( ) $\Z/2$

### 解析
$H_*(\R P^3)$ 为 $\Z,\Z/2,0,\Z$。张量项（$i+j=3$）：$H_0\otimes H_3\oplus H_3\otimes H_0=\Z^2$，而 $H_1\otimes H_2=H_2\otimes H_1=0$。$\operatorname{Tor}$ 项（$i+j=2$）：$\operatorname{Tor}(H_1,H_1)=\operatorname{Tor}(\Z/2,\Z/2)=\Z/2$，其余含 $H_2=0$ 或自由群，为零。所以 $H_3\cong\Z^2\oplus\Z/2$。答 $\Z^2$ 是漏了 $\operatorname{Tor}$ 项。

## [choice] 难度4
下列哪一对空间的整系数上同调群在每个次数都同构，但上同调环不同构？

- (x) $\C P^3$ 与 $S^2\times S^4$
- ( ) $\C P^2$ 与 $S^2\times S^2$
- ( ) $S^3$ 与 $\R P^3$
- ( ) $\R P^2$ 与 $S^1\vee S^2$

### 解析
$\C P^3$ 与 $S^2\times S^4$ 的上同调群都是在次数 $0,2,4,6$ 处为 $\Z$。但 $\C P^3$ 的二次生成元 $\alpha$ 满足 $\alpha^3\ne0$；$S^2\times S^4$ 的二次生成元 $a$ 是从 $S^2$ 拉回的，$a^2=0$。其余三对连群都不同：$H^2(\C P^2)=\Z$ 而 $H^2(S^2\times S^2)=\Z^2$；$H^2(\R P^3)=\Z/2$ 而 $H^2(S^3)=0$；$H^1(\R P^2)=0$ 而 $H^1(S^1\vee S^2)=\Z$。

## [open] 难度4
设 $i\colon\R P^2\to\R P^3$ 是标准的包含映射。用 $\Z/2$ 系数的上同调环证明：不存在连续映射 $r\colon\R P^3\to\R P^2$ 使 $r\circ i=\mathrm{id}$。

### 解析
记 $H^*(\R P^3;\Z/2)=(\Z/2)[\alpha]/(\alpha^4)$，$H^*(\R P^2;\Z/2)=(\Z/2)[a]/(a^3)$，$\alpha$、$a$ 的次数都是 $1$。

假设这样的 $r$ 存在。由 $r\circ i=\mathrm{id}$ 得 $i^*\circ r^*=\mathrm{id}$ 作用在 $H^*(\R P^2;\Z/2)$ 上，所以 $r^*$ 是单射。于是 $r^*(a)\in H^1(\R P^3;\Z/2)=\{0,\alpha\}$ 不为零，只能是 $r^*(a)=\alpha$。

$r^*$ 是环同态，所以

$$\alpha^3=r^*(a)^3=r^*(a^3)=r^*(0)=0.$$

但 $\alpha^3$ 是 $H^3(\R P^3;\Z/2)\cong\Z/2$ 的生成元，不为零。矛盾。

（只看同调群或上同调群得不到矛盾，障碍完全来自乘法：$\R P^2$ 里 $a^3=0$，$\R P^3$ 里 $\alpha^3\ne0$。）

## [open] 难度5
设 $X=A\cup B$，其中 $A$、$B$ 是可缩的开集。利用相对杯积 $H^k(X,A)\times H^l(X,B)\to H^{k+l}(X,A\cup B)$（它与绝对杯积相容）证明：对任意 $k,l\ge1$ 和 $\alpha\in H^k(X;R)$、$\beta\in H^l(X;R)$，都有 $\alpha\smile\beta=0$。并由此说明环面 $T^2$ 不能被两个可缩的开集覆盖。

### 解析
**提升到相对类.** 空间对 $(X,A)$ 的长正合列中有 $H^k(X,A)\xrightarrow{j_A^*}H^k(X)\to H^k(A)$。$A$ 可缩且 $k\ge1$，所以 $H^k(A)=0$，$j_A^*$ 是满射：存在 $\tilde\alpha\in H^k(X,A)$ 使 $j_A^*\tilde\alpha=\alpha$。同理存在 $\tilde\beta\in H^l(X,B)$ 使 $j_B^*\tilde\beta=\beta$。

**在相对群里相乘.** $\tilde\alpha\smile\tilde\beta\in H^{k+l}(X,A\cup B)=H^{k+l}(X,X)$。而 $C_\bullet(X,X)=0$，所以 $H^{k+l}(X,X)=0$，$\tilde\alpha\smile\tilde\beta=0$。

**回到绝对类.** 相容性是说 $H^{k+l}(X,A\cup B)\to H^{k+l}(X)$ 把 $\tilde\alpha\smile\tilde\beta$ 映为 $j_A^*\tilde\alpha\smile j_B^*\tilde\beta=\alpha\smile\beta$。所以 $\alpha\smile\beta=0$。

直观地说：$\alpha$ 可以用在 $A$ 中的单形上取零值的上闭链代表，$\beta$ 可以用在 $B$ 中的单形上取零值的上闭链代表；乘积在所有“小单形”上为零，而细分后小单形就够用了。

**应用于环面.** $H^*(T^2;\Z)$ 中一次生成元满足 $\alpha\smile\beta\ne0$（它生成 $H^2$）。若 $T^2$ 能被两个可缩开集覆盖，这个积应当为零，矛盾。所以 $T^2$ 至少需要三个可缩开集才能覆盖。同理 $\C P^2$ 中 $\alpha^2\ne0$，它也不能被两个可缩开集覆盖；而球面可以，这与 $H^*(S^n)$ 中正次数的积全为零相符。
