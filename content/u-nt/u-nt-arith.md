---
id: u-nt-arith
summary: 积性函数由素数幂处的值决定；Dirichlet 卷积与 Möbius 反演把“对因数求和”的关系反解出来。
---

# 直觉

把正因数个数 $\tau(n)$ 的前几个值列出来：$1,2,2,3,2,4,2,4,3,4,2,6,\dots$，看上去杂乱无章。但只要注意到 $\tau(12)=6=\tau(4)\tau(3)$、$\tau(10)=4=\tau(2)\tau(5)$，规律就出现了：**在互素的数上，它是“乘”的**。因数和 $\sigma(n)$、Euler 函数 $\varphi(n)$ 也是这样。这类函数只要知道在素数幂处的值，就知道了全部。

另一条线索是 Gauss 恒等式 $\sum_{d\mid n}\varphi(d)=n$：把 $\varphi$ 在 $n$ 的所有因数上加起来，得到一个极简单的函数。数论里大量的函数都是这样“对因数求和”得到的。能不能倒过来——已知和函数，把原来的函数解出来？这就像已知数列的前 $n$ 项和 $S_n$ 求通项 $a_n=S_n-S_{n-1}$，只不过这里“前面的项”不是按大小排，而是按整除关系排。完成这个“差分”的工具就是 Möbius 函数 $\mu$ 和 Möbius 反演公式。

# 讲解

## 数论函数与积性

定义在正整数集上的（实值或复值）函数称为**数论函数**。若 $f$ 不恒为零，且

$$\gcd(m,n)=1\ \Longrightarrow\ f(mn)=f(m)f(n),$$

称 $f$ 为**积性函数**；若对所有 $m,n$ 都有 $f(mn)=f(m)f(n)$，称为**完全积性函数**。

积性函数必有 $f(1)=1$，并且由素数幂处的值完全决定：若 $n=p_1^{a_1}\cdots p_k^{a_k}$，则 $f(n)=f(p_1^{a_1})\cdots f(p_k^{a_k})$。所以**证明两个积性函数相等，只需在素数幂上验证**。

| 函数 | 定义 | 在 $p^a$ 处的值 | 完全积性？ |
| --- | --- | --- | --- |
| $\mathbf 1(n)$ | 恒等于 $1$ | $1$ | 是 |
| $\mathrm{id}(n)$ | $n$ | $p^a$ | 是 |
| $\varepsilon(n)$ | $n=1$ 时为 $1$，否则为 $0$ | $0$（$a\ge1$） | 是 |
| $\tau(n)$ | 正因数个数 | $a+1$ | 否 |
| $\sigma(n)$ | 正因数之和 | $\dfrac{p^{a+1}-1}{p-1}$ | 否 |
| $\varphi(n)$ | Euler 函数 | $p^a-p^{a-1}$ | 否 |
| $\mu(n)$ | Möbius 函数 | $a=1$ 时为 $-1$，$a\ge2$ 时为 $0$ | 否 |

## Möbius 函数

$$\mu(n)=\begin{cases}1,&n=1,\\ (-1)^k,&n\text{ 是 }k\text{ 个不同素数的乘积},\\ 0,&n\text{ 被某个素数的平方整除}.\end{cases}$$

例如 $\mu(6)=1$，$\mu(30)=-1$，$\mu(12)=0$。

**基本性质.** $\displaystyle\sum_{d\mid n}\mu(d)=\varepsilon(n)=\begin{cases}1,&n=1,\\0,&n>1.\end{cases}$

证明：设 $n>1$ 有 $k\ge1$ 个不同的素因数。只有无平方因子的因数 $d$ 才有贡献，这样的 $d$ 由“选哪几个素因数”决定：选 $j$ 个的有 $\binom kj$ 种，各贡献 $(-1)^j$。所以和等于 $\sum_{j=0}^k\binom kj(-1)^j=(1-1)^k=0$。

## Dirichlet 卷积

两个数论函数 $f,g$ 的 **Dirichlet 卷积**定义为

$$(f*g)(n)=\sum_{d\mid n}f(d)\,g\left(\frac nd\right)=\sum_{ab=n}f(a)g(b).$$

- 卷积满足交换律、结合律，$\varepsilon$ 是单位元：$f*\varepsilon=f$。
- **积性函数的卷积仍是积性函数。** 原因：当 $\gcd(m,n)=1$ 时，$mn$ 的每个因数可以唯一地写成 $d_1d_2$（$d_1\mid m$，$d_2\mid n$），求和可以拆成两重。

常见函数之间的关系都可以写成卷积：

| 卷积等式 | 含义 |
| --- | --- |
| $\tau=\mathbf1*\mathbf1$ | $\tau(n)=\sum_{d\mid n}1$ |
| $\sigma=\mathrm{id}*\mathbf1$ | $\sigma(n)=\sum_{d\mid n}d$ |
| $\varphi*\mathbf1=\mathrm{id}$ | $\sum_{d\mid n}\varphi(d)=n$ |
| $\mu*\mathbf1=\varepsilon$ | $\sum_{d\mid n}\mu(d)=\varepsilon(n)$ |

最后一个等式说：**$\mu$ 是 $\mathbf1$ 在卷积意义下的逆元**。

## Möbius 反演公式

**定理.** 对数论函数 $f,F$：

$$F(n)=\sum_{d\mid n}f(d)\ \ (\forall n)\quad\Longleftrightarrow\quad f(n)=\sum_{d\mid n}\mu(d)\,F\left(\frac nd\right)\ \ (\forall n).$$

用卷积写就是 $F=f*\mathbf1\iff f=F*\mu$。证明只有一行：若 $F=f*\mathbf1$，则 $F*\mu=f*(\mathbf1*\mu)=f*\varepsilon=f$；反向同理（两边卷上 $\mathbf1$）。这里不要求 $f$ 是积性函数。

**应用：$\varphi$ 的公式.** 由 $\varphi*\mathbf1=\mathrm{id}$ 反演得 $\varphi=\mathrm{id}*\mu$，即

$$\varphi(n)=\sum_{d\mid n}\mu(d)\frac nd=n\prod_{p\mid n}\left(1-\frac1p\right).$$

后一个等号是把乘积展开（或者：两边都是积性函数，在 $p^a$ 上都等于 $p^a-p^{a-1}$）。

## 完全数

若 $\sigma(n)=2n$（即 $n$ 等于它的所有真因数之和），称 $n$ 为**完全数**，如 $6=1+2+3$，$28=1+2+4+7+14$。

**定理（Euclid–Euler）.** 偶数 $n$ 是完全数 $\iff n=2^{p-1}(2^p-1)$，其中 $2^p-1$ 是素数（Mersenne 素数）。

是否存在奇完全数、偶完全数是否有无穷多个，至今都没有解决。

## 展望

把数论函数 $f$ 编码成 Dirichlet 级数 $\sum_{n\ge1}\frac{f(n)}{n^s}$，卷积恰好对应级数的乘法。$\mathbf1$ 对应 Riemann $\zeta$ 函数 $\zeta(s)=\sum\frac1{n^s}$，于是 $\mu*\mathbf1=\varepsilon$ 就是 $\sum\frac{\mu(n)}{n^s}=\frac{1}{\zeta(s)}$。这是通往解析数论的入口。

# 例题

## 例 1：由标准分解计算函数值

计算 $\tau(360)$、$\sigma(360)$、$\varphi(360)$、$\mu(360)$，并对 $n=12$ 验证 $\sum_{d\mid n}\varphi(d)=n$。

### 解

$360=2^3\times3^2\times5$，各函数都是积性的，分别在 $2^3$、$3^2$、$5$ 上计算再相乘：

$$\tau(360)=(3+1)(2+1)(1+1)=24,$$

$$\sigma(360)=(1+2+4+8)(1+3+9)(1+5)=15\times13\times6=1170,$$

$$\varphi(360)=(8-4)(9-3)(5-1)=4\times6\times4=96.$$

$360$ 被 $2^2$ 整除，有平方因子，所以 $\mu(360)=0$。

$12$ 的因数为 $1,2,3,4,6,12$，$\varphi$ 的值依次为 $1,1,2,2,2,4$，和为 $12$。

## 例 2：用 Möbius 反演计数

长度为 $n$ 的 $0$-$1$ 序列如果不能由一段更短的序列重复若干次得到，就称为“本原的”（例如 $010101$ 由 $01$ 重复三次得到，不是本原的）。求长度为 $6$ 的本原 $0$-$1$ 序列的个数。

### 解

设长度为 $n$ 的本原序列有 $f(n)$ 个。任何长度为 $n$ 的序列都有唯一的最短重复单元，其长度 $d$ 是 $n$ 的因数，且这个单元本身是长度为 $d$ 的本原序列。按 $d$ 分类，全部 $2^n$ 个序列被不重不漏地数了一遍：

$$\sum_{d\mid n}f(d)=2^n.$$

由 Möbius 反演，

$$f(n)=\sum_{d\mid n}\mu(d)\,2^{n/d}.$$

取 $n=6$，$d=1,2,3,6$，$\mu(d)=1,-1,-1,1$：

$$f(6)=2^6-2^3-2^2+2^1=64-8-4+2=54.$$

这其实就是容斥原理：从全部 $64$ 个中去掉周期整除 $3$ 的 $8$ 个、周期整除 $2$ 的 $4$ 个，再补回被去掉两次的 $2$ 个（全 $0$ 与全 $1$）。Möbius 函数的符号自动完成了“加加减减”。

## 例 3：偶完全数的 Euclid 构造

设 $q=2^p-1$ 是素数。证明 $n=2^{p-1}q$ 是完全数。

### 解

$q$ 是奇素数，$\gcd(2^{p-1},q)=1$。由 $\sigma$ 的积性，

$$\sigma(n)=\sigma(2^{p-1})\,\sigma(q)=\left(1+2+\cdots+2^{p-1}\right)(1+q)=(2^p-1)\cdot2^p.$$

而 $2n=2^p q=2^p(2^p-1)$。所以 $\sigma(n)=2n$，$n$ 是完全数。

$p=2,3,5,7$ 时 $2^p-1=3,7,31,127$ 都是素数，得到前四个完全数 $6,28,496,8128$。

# 易错点

- **把积性当成完全积性。** $\tau(4)=3\ne\tau(2)\tau(2)=4$。积性只保证互素时可拆；$\tau,\sigma,\varphi,\mu$ 都不是完全积性的。
- **$\mu$ 的值记错。** 有平方因子时 $\mu(n)=0$（如 $\mu(12)=0$）；$\mu(1)=1$ 而不是 $0$。
- **混淆卷积的单位元。** 单位元是 $\varepsilon$，不是常函数 $\mathbf1$；$f*\mathbf1$ 是“对因数求和”，一般不等于 $f$。
- **反演公式中把 $f$ 与 $F$ 的角色对调。** 由 $F=f*\mathbf1$ 解出的是 $f=F*\mu$；若误写成 $F=f*\mu$ 就错了。至于 $\mu$ 的自变量取 $d$ 还是 $\frac nd$ 则无所谓，因为卷积是对称的。
- **$\sigma(n)$ 是否包含 $n$ 自身。** $\sigma(n)$ 是**所有**正因数之和，包含 $n$。完全数的条件是 $\sigma(n)=2n$，不是 $\sigma(n)=n$。

# 题库

## [fill] 难度1
$\mu(210)=$ ____

= 1

### 解析
$210=2\times3\times5\times7$ 是 $4$ 个不同素数的乘积，没有平方因子，所以 $\mu(210)=(-1)^4=1$。

## [tf] 难度2
因数个数函数 $\tau(n)$ 是完全积性函数。

= 错

### 解析
$\tau$ 是积性函数，但不是完全积性的：$\tau(4)=3$，而 $\tau(2)\tau(2)=4$。只有当 $\gcd(m,n)=1$ 时才有 $\tau(mn)=\tau(m)\tau(n)$。

## [choice] 难度2
记 $\mathbf1$ 为恒等于 $1$ 的函数，$\mathrm{id}(n)=n$。下列 Dirichlet 卷积等式正确的是

- (x) $\varphi*\mathbf1=\mathrm{id}$
- ( ) $\mu*\mathbf1=\mathbf1$
- ( ) $\mathbf1*\mathbf1=\sigma$
- ( ) $\mathrm{id}*\mathbf1=\tau$

### 解析
$\varphi*\mathbf1=\mathrm{id}$ 就是 Gauss 恒等式 $\sum_{d\mid n}\varphi(d)=n$。其余三个：$\mu*\mathbf1=\varepsilon$（单位元，不是 $\mathbf1$）；$\mathbf1*\mathbf1=\tau$（对因数求 $1$ 的和是个数）；$\mathrm{id}*\mathbf1=\sigma$（对因数本身求和）。误以为 $\mathbf1*\mathbf1=\sigma$ 或 $\mathrm{id}*\mathbf1=\tau$，都是把 $\tau$ 与 $\sigma$ 对调了。

## [fill] 难度3
计算：$\displaystyle\sum_{d\mid12}\mu(d)\,\tau\left(\frac{12}{d}\right)=$ ____

= 1

### 解析
直接算：$d=1,2,3,6$ 时 $\mu(d)=1,-1,-1,1$（$d=4,12$ 时为 $0$），对应的 $\tau\left(\frac{12}{d}\right)=\tau(12),\tau(6),\tau(4),\tau(2)=6,4,3,2$，和为 $6-4-3+2=1$。

用反演看更快：$\tau=\mathbf1*\mathbf1$，所以 $\mu*\tau=(\mu*\mathbf1)*\mathbf1=\varepsilon*\mathbf1=\mathbf1$，对任何 $n$ 这个和都等于 $1$。

## [multi] 难度3
下列数论函数中，是积性函数的有

- (x) $f(n)=\mu(n)^2$
- (x) $f(n)=\dfrac{\sigma(n)}{n}$
- (x) $f(n)=\gcd(n,6)$
- ( ) $f(n)=\tau(n)+1$

### 解析
积性函数的乘积、商（分母不为零）仍是积性函数，所以 $\mu^2$ 和 $\frac{\sigma}{\mathrm{id}}$ 是积性的。$\gcd(n,6)$：当 $\gcd(m,n)=1$ 时 $\gcd(mn,6)=\gcd(m,6)\gcd(n,6)$。$\tau(n)+1$ 在 $n=1$ 处取值 $2\ne1$，不可能是积性函数（例如 $f(6)=5\ne f(2)f(3)=9$）。

## [choice] 难度3
$\displaystyle\sum_{d\mid360}\lvert\mu(d)\rvert$ 的值是

- ( ) $3$
- ( ) $6$
- (x) $8$
- ( ) $24$

### 解析
$\lvert\mu(d)\rvert=1$ 当且仅当 $d$ 无平方因子，所以这个和是 $360$ 的无平方因子因数的个数。$360$ 的素因数是 $2,3,5$，无平方因子的因数由“选哪些素数”决定，共 $2^3=8$ 个：$1,2,3,5,6,10,15,30$。$24$ 是全部因数的个数。

## [fill] 难度4
设数论函数 $f$ 满足：对一切正整数 $n$，$\displaystyle\sum_{d\mid n}f(d)=n^2$。则 $f(12)=$ ____

= 96

### 解析
由 Möbius 反演，$f(n)=\sum_{d\mid n}\mu(d)\left(\frac nd\right)^2$。$n=12$ 时有贡献的 $d=1,2,3,6$：

$$f(12)=12^2-6^2-4^2+2^2=144-36-16+4=96.$$

也可以用积性：$f$ 是积性函数，$f(p^a)=p^{2a}-p^{2a-2}$，所以 $f(12)=f(4)f(3)=(16-4)(9-1)=96$。

## [open] 难度3
设 $f$ 是积性函数，$F(n)=\sum_{d\mid n}f(d)$。证明 $F$ 也是积性函数，并由此说明 $\tau$ 与 $\sigma$ 是积性函数。

### 解析
设 $\gcd(m,n)=1$。

**第一步：因数的分解.** $mn$ 的每个正因数 $d$ 可以唯一地写成 $d=d_1d_2$，其中 $d_1\mid m$，$d_2\mid n$：取 $d_1=\gcd(d,m)$，$d_2=\gcd(d,n)$ 即可（看每个素数的指数：$m,n$ 没有公共素因数，$d$ 中属于 $m$ 的素数幂归 $d_1$，属于 $n$ 的归 $d_2$）。反过来，任取 $d_1\mid m$、$d_2\mid n$，乘积 $d_1d_2$ 是 $mn$ 的因数，且 $\gcd(d_1,d_2)=1$。

**第二步：拆和.**

$$F(mn)=\sum_{d\mid mn}f(d)=\sum_{d_1\mid m}\sum_{d_2\mid n}f(d_1d_2)=\sum_{d_1\mid m}\sum_{d_2\mid n}f(d_1)f(d_2)=F(m)F(n),$$

其中第三个等号用了 $f$ 的积性和 $\gcd(d_1,d_2)=1$。又 $F(1)=f(1)=1$，$F$ 不恒为零，所以 $F$ 是积性函数。

**应用.** 取 $f=\mathbf1$（恒为 $1$，显然积性），得 $F=\tau$ 是积性函数；取 $f=\mathrm{id}$，得 $F=\sigma$ 是积性函数。

## [open] 难度5
证明：对任意正整数 $n$，

$$\sum_{d\mid n}\tau(d)^3=\left(\sum_{d\mid n}\tau(d)\right)^2.$$

### 解析
**第一步：两边都是 $n$ 的积性函数.** $\tau$ 是积性函数，所以 $\tau^3$ 也是；由“积性函数对因数求和仍是积性函数”，左边 $L(n)=\sum_{d\mid n}\tau(d)^3$ 是积性的。同理 $G(n)=\sum_{d\mid n}\tau(d)$ 是积性的，它的平方 $R(n)=G(n)^2$ 也是积性的。

**第二步：在素数幂上验证.** 设 $n=p^a$，因数为 $1,p,\dots,p^a$，$\tau(p^j)=j+1$。于是

$$L(p^a)=\sum_{j=0}^{a}(j+1)^3=1^3+2^3+\cdots+(a+1)^3,$$

$$R(p^a)=\left(\sum_{j=0}^{a}(j+1)\right)^2=\bigl(1+2+\cdots+(a+1)\bigr)^2.$$

由熟知的恒等式 $1^3+2^3+\cdots+m^3=\left(\frac{m(m+1)}{2}\right)^2=(1+2+\cdots+m)^2$（取 $m=a+1$），二者相等。

**第三步：结论.** 两个积性函数在所有素数幂上相等，则处处相等。所以等式对一切 $n$ 成立。

（这是 Liouville 的一个恒等式，它把“立方和等于和的平方”从 $1,2,\dots,m$ 推广到了因数格上。）
