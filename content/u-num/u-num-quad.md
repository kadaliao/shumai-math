---
id: u-num-quad
summary: 用函数值的加权和近似定积分：Newton–Cotes 公式、复合公式的误差阶，以及 Gauss 求积。
---

# 直觉

牛顿–莱布尼茨公式把定积分归结为求原函数，可是 $e^{-x^2}$、$\dfrac{\sin x}{x}$ 这些函数的原函数写不成初等函数；更常见的情形是被积函数只有一张数据表，或者是一段程序算出来的，根本没有表达式。这时只能回到定积分的定义去想办法：Riemann 和就是“函数值乘以小区间长度再相加”。数值积分沿用这个形状，把积分近似为函数值的加权和

$$\int_a^bf(x)\,\dd x\approx\sum_{i=0}^{n}A_if(x_i),$$

问题变成：节点 $x_i$ 放在哪里、权 $A_i$ 取多少，才能用尽量少的函数值得到尽量高的精度？

第一种思路很直接：先用插值多项式代替 $f$，再对多项式精确积分。用直线代替就是梯形公式，用抛物线代替就是 Simpson 公式。第二种思路更大胆：既然节点的位置也可以自由选择，那 $n$ 个节点加 $n$ 个权共有 $2n$ 个自由度，应该能让公式对 $1,x,\dots,x^{2n-1}$ 这 $2n$ 个函数全都精确。这就是 Gauss 求积，它用 $2$ 个点就能达到 Simpson 公式 $3$ 个点的精度。

# 讲解

## 插值型求积公式与代数精度

取节点 $x_0,\dots,x_n\in[a,b]$，用 Lagrange 插值多项式 $L_n=\sum f(x_i)l_i$ 代替 $f$ 再积分，得到

$$\int_a^bf(x)\,\dd x\approx\sum_{i=0}^{n}A_if(x_i),\qquad A_i=\int_a^bl_i(x)\,\dd x.$$

这样的公式称为**插值型**求积公式。衡量求积公式好坏的一个简便标准是代数精度。

**定义。** 如果求积公式对 $f(x)=1,x,\dots,x^m$ 都精确成立，而对 $x^{m+1}$ 不精确，就说它的**代数精度**为 $m$。

由积分和求和的线性性，代数精度为 $m$ 的公式对所有次数不超过 $m$ 的多项式都精确。$n+1$ 个节点的插值型公式代数精度至少为 $n$，因为次数不超过 $n$ 的多项式的插值多项式就是它自己。取 $f\equiv1$ 可知，代数精度至少为 $0$ 的公式必有 $\sum A_i=b-a$。

## Newton–Cotes 公式

取等距节点 $x_i=a+ih$，$h=\dfrac{b-a}{n}$，得到 Newton–Cotes 公式。最常用的两个：

**梯形公式**（$n=1$）：

$$\int_a^bf(x)\,\dd x\approx\frac{b-a}{2}\big[f(a)+f(b)\big],\qquad\text{误差}=-\frac{(b-a)^3}{12}f''(\eta).$$

**Simpson 公式**（$n=2$）：

$$\int_a^bf(x)\,\dd x\approx\frac{b-a}{6}\left[f(a)+4f\left(\frac{a+b}{2}\right)+f(b)\right],\qquad\text{误差}=-\frac{(b-a)^5}{2880}f^{(4)}(\eta).$$

其中 $\eta\in(a,b)$，并假定 $f$ 分别有二阶、四阶连续导数。梯形公式的误差是这样来的：由插值余项，$f(x)-L_1(x)=\dfrac{f''(\xi_x)}{2}(x-a)(x-b)$，而 $(x-a)(x-b)$ 在 $[a,b]$ 上不变号，用积分中值定理把 $f''$ 提出来，

$$\int_a^b\frac{f''(\xi_x)}{2}(x-a)(x-b)\,\dd x=\frac{f''(\eta)}{2}\int_a^b(x-a)(x-b)\,\dd x=-\frac{(b-a)^3}{12}f''(\eta).$$

梯形公式的代数精度是 $1$。Simpson 公式由二次插值导出，代数精度却是 $3$ 而不是 $2$：节点关于中点对称，使得三次项的误差恰好抵消。一般地，$n$ 为偶数的 Newton–Cotes 公式代数精度为 $n+1$。

次数能不能一直加高？不能。高次 Newton–Cotes 公式继承了等距节点高次插值的毛病，并且 $n=8$ 时求积系数中就出现了负数（$n\ge10$ 时总有负系数），舍入误差会被放大，数值上不稳定。实用中只用低阶公式。

## 复合求积公式

提高精度的正确做法是把 $[a,b]$ 分成许多小段，每段上用低阶公式，再加起来。设 $h=\dfrac{b-a}{n}$，$x_i=a+ih$，记 $f_i=f(x_i)$。

**复合梯形公式：**

$$T_n=h\left[\frac{f_0}{2}+f_1+f_2+\cdots+f_{n-1}+\frac{f_n}{2}\right],\qquad \int_a^bf\,\dd x-T_n=-\frac{b-a}{12}h^2f''(\eta).$$

**复合 Simpson 公式**（$n$ 为偶数，每两个小区间用一次 Simpson 公式）：

$$S_n=\frac h3\big[f_0+4f_1+2f_2+4f_3+\cdots+2f_{n-2}+4f_{n-1}+f_n\big],\qquad \int_a^bf\,\dd x-S_n=-\frac{b-a}{180}h^4f^{(4)}(\eta).$$

误差分别是 $O(h^2)$ 和 $O(h^4)$：步长减半，复合梯形公式的误差约缩小为 $\dfrac14$，复合 Simpson 公式约缩小为 $\dfrac1{16}$。只要 $f$ 可积，$h\to0$ 时两者都收敛；系数全为正，数值稳定。

**Richardson 外推。** 既然 $I-T_n\approx Ch^2$，$I-T_{2n}\approx C\dfrac{h^2}{4}$，两式联立消去 $C$：

$$I\approx\frac{4T_{2n}-T_n}{3}.$$

算一下就会发现右边恰好是 $S_{2n}$。用两个低精度的结果组合出一个高精度的结果，反复进行下去就是 Romberg 算法。

## Gauss 求积

现在把节点的位置也当作未知量。

**定理。** $n$ 个节点的求积公式 $\int_a^bf\,\dd x\approx\sum_{i=1}^nA_if(x_i)$ 的代数精度至多为 $2n-1$。它达到 $2n-1$，当且仅当公式是插值型的，并且节点多项式 $\omega_n(x)=\prod_{i=1}^n(x-x_i)$ 与所有次数低于 $n$ 的多项式正交：

$$\int_a^b\omega_n(x)\,q(x)\,\dd x=0,\qquad\text{对一切次数}\le n-1\text{ 的多项式 }q.$$

达到最高代数精度的公式称为 **Gauss 求积公式**，其节点称为 Gauss 点。在 $[-1,1]$ 上，满足这种正交性的多项式是 Legendre 多项式 $P_1=x$，$P_2=\dfrac{3x^2-1}{2}$，$P_3=\dfrac{5x^3-3x}{2}$，$\dots$，Gauss 点就是 $P_n$ 的零点：

| 点数 $n$ | 节点 | 权 | 代数精度 |
| --- | --- | --- | --- |
| 1 | $0$ | $2$ | 1 |
| 2 | $\pm\dfrac{1}{\sqrt3}$ | $1,\ 1$ | 3 |
| 3 | $0,\ \pm\sqrt{\dfrac35}$ | $\dfrac89,\ \dfrac59,\ \dfrac59$ | 5 |

一般区间 $[a,b]$ 上的积分用线性变换 $x=\dfrac{a+b}{2}+\dfrac{b-a}{2}t$ 化到 $[-1,1]$：

$$\int_a^bf(x)\,\dd x=\frac{b-a}{2}\int_{-1}^{1}f\left(\frac{a+b}{2}+\frac{b-a}{2}t\right)\dd t.$$

Gauss 公式的权全为正，因而数值稳定，并且对任何连续函数，$n\to\infty$ 时都收敛。它的代价是节点一般为无理数，而且点数增加时旧节点不能重复利用。

# 例题

## 例 1：几种公式的比较

分别用梯形公式、Simpson 公式、两点和三点 Gauss 公式计算 $I=\displaystyle\int_0^1\frac{\dd x}{1+x}=\ln2=0.693147\cdots$。

### 解

记 $f(x)=\dfrac{1}{1+x}$，$f(0)=1$，$f\left(\dfrac12\right)=\dfrac23$，$f(1)=\dfrac12$。

**梯形公式：** $T=\dfrac12\left(1+\dfrac12\right)=0.75$，误差约 $0.057$。

**Simpson 公式：** $S=\dfrac16\left(1+4\cdot\dfrac23+\dfrac12\right)=\dfrac{25}{36}\approx0.694444$，误差约 $1.3\times10^{-3}$。

**Gauss 公式。** 先作变换 $x=\dfrac{1+t}{2}$：

$$I=\frac12\int_{-1}^{1}\frac{\dd t}{1+\frac{1+t}{2}}=\int_{-1}^{1}\frac{\dd t}{3+t}.$$

两点公式：

$$I\approx\frac{1}{3-\frac{1}{\sqrt3}}+\frac{1}{3+\frac{1}{\sqrt3}}=\frac{6}{9-\frac13}=\frac{9}{13}\approx0.692308,$$

误差约 $8.4\times10^{-4}$。三点公式：

$$I\approx\frac59\left(\frac{1}{3-\sqrt{3/5}}+\frac{1}{3+\sqrt{3/5}}\right)+\frac89\cdot\frac13=\frac59\cdot\frac{6}{9-\frac35}+\frac{8}{27}=\frac{131}{189}\approx0.693122,$$

误差约 $2.5\times10^{-5}$。

比较：两点 Gauss 公式只用 $2$ 个函数值，就比用 $3$ 个函数值的 Simpson 公式更准；同样用 $3$ 个函数值，三点 Gauss 公式的误差只有 Simpson 公式的五十分之一。

## 例 2：用代数精度确定求积公式

确定系数 $A$、$B$、$C$，使求积公式 $\displaystyle\int_0^1f(x)\,\dd x\approx Af(0)+Bf(1)+Cf'(0)$ 的代数精度尽可能高，并指出其代数精度。

### 解

有三个待定系数，令公式对 $f=1,x,x^2$ 精确成立。

- $f=1$：左边 $=1$，右边 $=A+B$；
- $f=x$：左边 $=\dfrac12$，右边 $=B+C$（此时 $f'(0)=1$）；
- $f=x^2$：左边 $=\dfrac13$，右边 $=B$（此时 $f'(0)=0$）。

解得 $B=\dfrac13$，$C=\dfrac12-\dfrac13=\dfrac16$，$A=\dfrac23$。

再检验 $f=x^3$：左边 $=\dfrac14$，右边 $=B=\dfrac13$，不相等。所以公式为

$$\int_0^1f(x)\,\dd x\approx\frac23f(0)+\frac13f(1)+\frac16f'(0),$$

代数精度为 $2$。这种“令公式对低次幂函数精确，解方程定系数”的办法叫待定系数法，对含导数值的公式同样适用。

## 例 3：需要分多少段

用复合梯形公式和复合 Simpson 公式计算 $\displaystyle\int_0^1e^x\,\dd x$，要求误差不超过 $\dfrac12\times10^{-4}$，各需要把区间分成多少等份？

### 解

$f(x)=e^x$ 的各阶导数都是 $e^x$，在 $[0,1]$ 上最大值为 $e$。

**复合梯形公式：** 误差的绝对值不超过 $\dfrac{1}{12}h^2e$。令 $\dfrac{e}{12}h^2\le\dfrac12\times10^{-4}$，得 $h\le0.01486$，即 $n=\dfrac1h\ge67.3$，取 $n=68$。

**复合 Simpson 公式：** 误差的绝对值不超过 $\dfrac{1}{180}h^4e$。令 $\dfrac{e}{180}h^4\le\dfrac12\times10^{-4}$，得 $h\le0.2399$，即 $n\ge4.17$；$n$ 必须是偶数，取 $n=6$。

一个要算 $69$ 个函数值，一个只要 $7$ 个。这就是 $O(h^2)$ 与 $O(h^4)$ 的差别。需要注意，这里用的是误差的上界，得到的 $n$ 是“足够”的，未必是“必需”的：实际计算表明复合 Simpson 公式取 $n=4$ 时误差约为 $3.7\times10^{-5}$，已经达到要求。

# 易错点

- 把代数精度和节点个数、插值次数混为一谈。Simpson 公式用二次插值，代数精度却是 $3$；判定代数精度必须逐个检验 $1,x,x^2,\dots$，直到第一个不精确的幂次为止。
- 复合公式的系数写错：复合梯形公式两端的系数是 $\dfrac12$，中间是 $1$；复合 Simpson 公式的系数依次是 $1,4,2,4,\dots,2,4,1$，且小区间个数必须是偶数。
- 以为 Newton–Cotes 公式阶数越高越好。高阶公式会出现负系数，不稳定也不保证收敛；提高精度应当用复合公式或 Gauss 公式。
- 使用 Gauss 公式时忘记把积分区间变换到 $[-1,1]$，或者变换后漏掉因子 $\dfrac{b-a}{2}$。
- 把误差估计式里的 $h$ 弄混。本节复合 Simpson 公式的 $h$ 是小区间长度 $\dfrac{b-a}{n}$；有的教材把两个小区间合成一段来记，公式中的常数会随之不同。

# 题库

## [tf] 难度1
梯形公式 $\displaystyle\int_a^bf(x)\,\dd x\approx\frac{b-a}{2}[f(a)+f(b)]$ 对所有一次多项式 $f$ 都精确成立。

= 对

### 解析
梯形公式是用过两个端点的直线代替 $f$ 再积分。若 $f$ 本身就是一次多项式，这条直线就是 $f$，所以结果精确。从误差公式 $-\dfrac{(b-a)^3}{12}f''(\eta)$ 也能看出：一次多项式的二阶导数为零。它的代数精度恰为 $1$，对 $x^2$ 就不精确了。

## [fill] 难度2
用 Simpson 公式（只用端点和中点三个函数值）计算 $\displaystyle\int_0^2x^4\,\dd x$，得到的近似值是 ____

= 20/3

### 解析
$\dfrac{b-a}{6}\left[f(0)+4f(1)+f(2)\right]=\dfrac26\,(0+4+16)=\dfrac{20}{3}$。精确值是 $\dfrac{32}{5}=6.4$，两者不相等，因为 Simpson 公式的代数精度只有 $3$，对四次多项式不精确。

## [choice] 难度2
下列求积公式中，代数精度最高的是

- ( ) 梯形公式
- ( ) Simpson 公式
- ( ) 两点 Gauss–Legendre 公式
- (x) 三点 Gauss–Legendre 公式

### 解析
梯形公式的代数精度是 $1$；Simpson 公式是 $3$；$n$ 点 Gauss 公式是 $2n-1$，所以两点公式是 $3$，三点公式是 $5$。注意两点 Gauss 公式与 Simpson 公式代数精度相同，但前者少用一个函数值。

## [tf] 难度2
设 $f$ 有连续的二阶导数。复合梯形公式的步长减半后，误差大约缩小为原来的 $\dfrac12$。

= 错

### 解析
复合梯形公式的误差是 $-\dfrac{b-a}{12}h^2f''(\eta)$，与 $h^2$ 成正比，步长减半后误差大约缩小为原来的 $\dfrac14$。缩小为 $\dfrac1{16}$ 的是复合 Simpson 公式（误差为 $O(h^4)$）。

## [fill] 难度3
计算 $\displaystyle\int_0^2x^2\,\dd x$ 时，梯形公式给出 $T_1=4$，把区间二等分的复合梯形公式给出 $T_2=3$。由这两个值作 Richardson 外推，$\dfrac{4T_2-T_1}{3}=$ ____

= 8/3

### 解析
$\dfrac{4\times3-4}{3}=\dfrac83$。这恰好是积分的精确值 $\dfrac{2^3}{3}$。原因是外推值 $\dfrac{4T_2-T_1}{3}$ 就是 Simpson 公式的结果，而 Simpson 公式对次数不超过 $3$ 的多项式精确。

## [choice] 难度3
用两点 Gauss–Legendre 公式 $\displaystyle\int_{-1}^{1}f(x)\,\dd x\approx f\left(-\frac{1}{\sqrt3}\right)+f\left(\frac{1}{\sqrt3}\right)$ 计算 $\displaystyle\int_{-1}^{1}x^4\,\dd x$，得到的近似值是

- (x) $\dfrac29$
- ( ) $\dfrac25$
- ( ) $\dfrac23$
- ( ) $2$

### 解析
$\left(\pm\dfrac{1}{\sqrt3}\right)^4=\dfrac19$，所以近似值为 $\dfrac19+\dfrac19=\dfrac29$。精确值是 $\dfrac25$：两点 Gauss 公式的代数精度是 $3$，对 $x^4$ 不精确。$\dfrac23$ 是 Simpson 公式的结果，$2$ 是梯形公式的结果。

## [multi] 难度3
关于求积公式 $\displaystyle\int_a^bf(x)\,\dd x\approx\sum A_if(x_i)$，下列说法正确的有

- (x) 有 $n$ 个节点的求积公式，代数精度不可能超过 $2n-1$
- (x) Gauss–Legendre 求积公式的系数全为正数
- ( ) Simpson 公式对所有四次多项式精确成立
- (x) 只要代数精度至少为 $0$，系数之和就等于 $b-a$

### 解析
取 $f=\omega_n^2$（节点多项式的平方，次数为 $2n$）：积分为正，求积和为零，所以任何 $n$ 点公式对某个 $2n$ 次多项式不精确。对 Gauss 公式取 $f=l_i^2$（次数 $2n-2$，公式精确）可得 $A_i=\int l_i^2>0$。Simpson 公式代数精度为 $3$，对 $x^4$ 不精确。取 $f\equiv1$ 即得 $\sum A_i=b-a$。

## [fill] 难度4
在求积公式 $\displaystyle\int_0^1f(x)\,\dd x\approx\frac{f(0)+f(1)}{2}+c\,\big[f'(0)-f'(1)\big]$ 中，适当选取常数 $c$ 可以使代数精度达到 $3$。此时 $c=$ ____

= 1/12

### 解析
对 $f=1$ 和 $f=x$，公式对任意 $c$ 都精确（此时 $f'(0)-f'(1)=0$）。令它对 $f=x^2$ 精确：$\dfrac13=\dfrac12+c\,(0-2)$，得 $c=\dfrac1{12}$。再验证 $f=x^3$：右边 $=\dfrac12+\dfrac1{12}(0-3)=\dfrac14$，与左边相等。对 $f=x^4$：右边 $=\dfrac12-\dfrac{4}{12}=\dfrac16\ne\dfrac15$。所以 $c=\dfrac1{12}$ 时代数精度恰为 $3$。这是“带端点导数修正的梯形公式”，修正项正好抵消了梯形公式误差的主要部分。

## [open] 难度5
设 $x_1,\dots,x_n\in[a,b]$ 互不相同，$\omega_n(x)=\prod_{i=1}^n(x-x_i)$，求积公式 $Q(f)=\sum_{i=1}^nA_if(x_i)$ 用来近似 $I(f)=\displaystyle\int_a^bf(x)\,\dd x$。

（1）证明：$Q$ 的代数精度不超过 $2n-1$。

（2）设 $Q$ 是插值型的，且对一切次数不超过 $n-1$ 的多项式 $q$ 都有 $\displaystyle\int_a^b\omega_n(x)q(x)\,\dd x=0$。证明 $Q$ 的代数精度至少为 $2n-1$。

（3）在（2）的条件下证明 $A_i>0$（$i=1,\dots,n$）。

### 解析
（1）取 $f=\omega_n^2$，它是 $2n$ 次多项式。$f\ge0$ 且只在有限个点为零，所以 $I(f)>0$；而 $f(x_i)=0$，所以 $Q(f)=0$。公式对这个 $2n$ 次多项式不精确，故代数精度不超过 $2n-1$。

（2）设 $f$ 是任意次数不超过 $2n-1$ 的多项式。用 $\omega_n$ 去除 $f$：

$$f=q\,\omega_n+r,$$

其中商 $q$ 和余式 $r$ 的次数都不超过 $n-1$。一方面，由正交性条件，

$$I(f)=\int_a^bq\,\omega_n\,\dd x+\int_a^br\,\dd x=I(r).$$

另一方面，$\omega_n(x_i)=0$，所以 $f(x_i)=r(x_i)$，从而 $Q(f)=Q(r)$。而 $Q$ 是 $n$ 个节点的插值型公式，对次数不超过 $n-1$ 的多项式 $r$ 精确：$Q(r)=I(r)$。综合起来 $Q(f)=I(f)$。

（3）取 $f=l_i^2$，其中 $l_i$ 是关于节点 $x_1,\dots,x_n$ 的第 $i$ 个 Lagrange 基函数。$l_i^2$ 的次数为 $2n-2\le2n-1$，由（2）公式对它精确。又 $l_i(x_k)$ 在 $k=i$ 时为 $1$，其余为 $0$，所以

$$A_i=\sum_{k=1}^nA_k\,l_i(x_k)^2=Q(l_i^2)=I(l_i^2)=\int_a^bl_i(x)^2\,\dd x>0.$$

这三条合起来说明：$n$ 点公式的最高代数精度恰为 $2n-1$，达到它的充分条件是“节点多项式与低次多项式正交”，并且这样的公式系数全为正，因而数值稳定。
