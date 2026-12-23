---
id: u-cx-continuation
summary: 解析延拓若存在就唯一；由此把 Γ 与 ζ 延拓到整个复平面，并弄清 ζ(−1)=−1/12 的真正含义。
---

# 直觉

几何级数 $1+z+z^2+\cdots$ 只在 $|z|<1$ 时收敛，它的和是 $\dfrac1{1-z}$。可是 $\dfrac1{1-z}$ 除了 $z=1$ 以外处处有意义。级数在 $|z|\ge1$ 时发散，并不表示函数在那里出了问题，只表示“用这个级数去看它”的窗口太小。下图中，两条多项式曲线是级数的前 $7$ 项和前 $8$ 项之和，它们在 $(-1,1)$ 内贴着 $\dfrac1{1-x}$，一出这个范围就各奔东西；而函数 $\dfrac1{1-x}$ 本身在 $x<-1$ 处平平稳稳。

```plot
y = 1/(1-x)
y = 1+x+x^2+x^3+x^4+x^5+x^6
y = 1+x+x^2+x^3+x^4+x^5+x^6+x^7
x: -1.8, 0.85
y: -4, 6
```

于是有一个自然的问题：给了一个只在小范围内有定义的解析函数，能不能把它扩充到更大的范围？对实的光滑函数，这个问题没有意思，因为扩充的办法有无穷多种。对解析函数，唯一性定理保证：**要么扩充不了，要么只有一种扩充法**。函数在一小块上的样子，已经决定了它在远处的值。

两个最重要的例子是 $\Gamma$ 函数和 $\zeta$ 函数。$\Gamma$ 用积分定义，只在 $\operatorname{Re}s>0$ 收敛；$\zeta(s)=\sum n^{-s}$ 只在 $\operatorname{Re}s>1$ 收敛。延拓以后，它们几乎在整个复平面上有定义。素数的分布规律，恰恰藏在 $\zeta$ 的级数**不收敛**的那片区域里。流传很广的“$1+2+3+\cdots=-\dfrac1{12}$”，说的也是延拓后的函数值，而不是那个级数的和。

# 讲解

## 解析延拓及其唯一性

设 $f$ 在区域 $D$ 内解析，$G\supset D$ 是更大的区域。如果 $F$ 在 $G$ 内解析，并且在 $D$ 上 $F=f$，就称 $F$ 是 $f$ 到 $G$ 的**解析延拓**。

> **定理 1（延拓的唯一性）** $f$ 到 $G$ 的解析延拓如果存在，就只有一个。

**证明。** 设 $F_1,F_2$ 都是延拓。它们在 $D$ 上相等，$D$ 中当然有收敛到 $D$ 内点的互异点列，由唯一性定理，在整个 $G$ 上 $F_1\equiv F_2$。

允许 $F$ 在 $G$ 内有极点时（除极点外解析的函数称为**亚纯函数**），唯一性照样成立：去掉两个延拓的全部极点，剩下的仍是区域。

两个直接的后果：

- 用什么办法延拓无关紧要。用积分、用级数、用函数方程得到的延拓，在公共区域上一定相等。
- **函数方程的永久性**：一个解析的恒等式若在小范围内成立，延拓之后仍然成立。

**接力延拓与多值性。** 设 $f_1$、$f_2$ 分别在圆盘 $D_1$、$D_2$ 内解析，在 $D_1\cap D_2\ne\varnothing$ 上相等，就可以拼成 $D_1\cup D_2$ 上的一个解析函数。沿一条曲线布置一串首尾相交的圆盘，便能把 $f$ 一路传送过去。但是绕一圈回到出发点时，带回来的未必是原来的函数。以 $\ln z=\ln|z|+i\theta$（$\theta$ 是 $z$ 的辐角，在 $z=1$ 附近取接近 $0$ 的值）为例，沿单位圆逆时针走一圈，辐角连续地增加 $2\pi$，回到 $1$ 时函数值从 $0$ 变成了 $2\pi i$。这不违反唯一性：定理说的是同一个区域 $G$ 上的单值函数，而绕原点一圈的那串圆盘拼不成这样的函数。

> **单值性定理** 设 $G$ 是单连通区域，$f$ 在 $G$ 内某个小圆盘中解析，并且可以沿 $G$ 内每条从该圆盘出发的路径延拓。则这些延拓拼成 $G$ 上的一个单值解析函数。

**有时根本延拓不了。** $f(z)=\sum\limits_{n=0}^\infty z^{2^n}=z+z^2+z^4+z^8+\cdots$ 在 $|z|<1$ 内解析，但越不过单位圆周上的任何一点（见题库）。这时称单位圆是它的**自然边界**。

## $\Gamma$ 函数的延拓

对复数 $s$，约定 $t^{s-1}=e^{(s-1)\ln t}$（$t>0$），其中 $e^{x+iy}=e^x(\cos y+i\sin y)$，于是 $\left|t^{s-1}\right|=t^{\operatorname{Re}s-1}$。所以

$$\Gamma(s)=\int_0^{+\infty}t^{s-1}e^{-t}\,\dd t$$

在 $\operatorname{Re}s>0$ 时绝对收敛。当 $0<a\le\operatorname{Re}s\le b$ 时，被积函数的模不超过 $(t^{a-1}+t^{b-1})e^{-t}$，积分一致收敛；解析函数的内闭一致极限仍解析（用 Morera 定理），所以 $\Gamma$ 在右半平面 $\operatorname{Re}s>0$ 内解析。

分部积分得到函数方程 $\Gamma(s+1)=s\,\Gamma(s)$。**把它倒过来用**：

$$\Gamma(s)=\frac{\Gamma(s+1)}{s}.$$

右边在 $\operatorname{Re}s>-1$、$s\ne0$ 时有意义，这就把 $\Gamma$ 向左延拓了一格。继续做 $n+1$ 次：

$$\Gamma(s)=\frac{\Gamma(s+n+1)}{s(s+1)\cdots(s+n)},\qquad\operatorname{Re}s>-(n+1).$$

$n$ 任意，所以 $\Gamma$ 延拓成整个复平面上的亚纯函数。

> **定理 2** $\Gamma(s)$ 可以延拓为 $\C$ 上的亚纯函数，全部奇点是 $s=0,-1,-2,\dots$，都是 $1$ 阶极点，在 $s=-n$ 处洛朗展开中 $\dfrac1{s+n}$ 的系数（称为**留数**）是
>
> $$\operatorname{Res}_{s=-n}\Gamma=\frac{(-1)^n}{n!}.$$
>
> 除极点外，处处有 $\Gamma(s+1)=s\,\Gamma(s)$。

**留数的计算。** 由上式，

$$\lim_{s\to-n}(s+n)\Gamma(s)=\frac{\Gamma(1)}{(-n)(-n+1)\cdots(-1)}=\frac1{(-1)^nn!}=\frac{(-1)^n}{n!}.$$

换一种办法延拓，能把极点看得更直接。把积分在 $t=1$ 处拆开，在 $(0,1)$ 上把 $e^{-t}$ 展开成级数逐项积分：

$$\Gamma(s)=\sum_{n=0}^\infty\frac{(-1)^n}{n!}\cdot\frac1{s+n}+\int_1^{+\infty}t^{s-1}e^{-t}\,\dd t.$$

后一个积分对一切 $s$ 收敛，是整函数；极点和留数全写在前面的和式里。由唯一性，两种办法得到同一个函数。后面对 $\zeta$ 用的正是这个“拆开积分”的办法。

**余元公式。** 对 $0<s<1$ 有 $\Gamma(s)\Gamma(1-s)=\dfrac{\pi}{\sin\pi s}$（“含参变量积分”一篇给出过）。两边都是亚纯函数，由函数方程的永久性，它对一切非整数的复数 $s$ 成立。右边永不为零，由此推出（题库）：**$\Gamma$ 没有零点，$\dfrac1{\Gamma(s)}$ 是整函数**，零点恰为 $0,-1,-2,\dots$，都是 $1$ 阶。

## $\zeta$ 函数与 Euler 乘积

记 $n^{-s}=e^{-s\ln n}$，则 $|n^{-s}|=n^{-\operatorname{Re}s}$。对 $\operatorname{Re}s>1$ 定义

$$\zeta(s)=\sum_{n=1}^\infty\frac1{n^s}.$$

在 $\operatorname{Re}s\ge a>1$ 上它被 $\sum n^{-a}$ 控制，一致收敛，所以 $\zeta$ 在 $\operatorname{Re}s>1$ 内解析。

> **定理 3（Euler 乘积）** 对 $\operatorname{Re}s>1$，
>
> $$\zeta(s)=\prod_{p\text{ 素数}}\frac1{1-p^{-s}}.$$

**证明。** 每个因子展开成几何级数 $1+p^{-s}+p^{-2s}+\cdots$。把所有 $p\le N$ 的因子相乘，得到一切素因子不超过 $N$ 的正整数 $n$ 的 $n^{-s}$ 之和，由**算术基本定理**每个 $n$ 恰出现一次。不超过 $N$ 的整数都在其中，所以乘积与 $\zeta(s)$ 之差的模不超过 $\sum\limits_{n>N}n^{-\operatorname{Re}s}\to0$。

这个等式一边是全体正整数，一边是全体素数。令 $s\to1^+$，左边趋于 $+\infty$，所以右边不可能只有有限个因子：素数有无穷多个。它还说明 $\operatorname{Re}s>1$ 时 $\zeta(s)\ne0$：令 $\sigma=\operatorname{Re}s$，对每个 $N$ 有 $\prod\limits_{p\le N}|1-p^{-s}|\le\prod\limits_{p\le N}(1+p^{-\sigma})\le\zeta(\sigma)$，取倒数再令 $N\to\infty$，得 $|\zeta(s)|\ge\dfrac1{\zeta(\sigma)}>0$。

## $\zeta$ 的延拓

**先越过 $\operatorname{Re}s=1$。** 拿级数与积分 $\displaystyle\int_1^{+\infty}x^{-s}\,\dd x=\frac1{s-1}$ 逐段比较，对 $\operatorname{Re}s>1$，

$$\zeta(s)-\frac1{s-1}=\sum_{n=1}^\infty\int_n^{n+1}\left(n^{-s}-x^{-s}\right)\dd x.$$

当 $n\le x\le n+1$ 时，$\left|n^{-s}-x^{-s}\right|=\left|\displaystyle\int_n^xs\,u^{-s-1}\,\dd u\right|\le\dfrac{|s|}{n^{\operatorname{Re}s+1}}$，所以右边的级数在 $\operatorname{Re}s>0$ 内就内闭一致收敛，和是解析函数。于是 $\zeta$ 延拓到 $\operatorname{Re}s>0$，只在 $s=1$ 处有一个 $1$ 阶极点，留数为 $1$。

**再到整个平面。** 在 $\Gamma(s)=\displaystyle\int_0^{+\infty}u^{s-1}e^{-u}\,\dd u$ 中令 $u=nt$，得 $\Gamma(s)\,n^{-s}=\displaystyle\int_0^{+\infty}t^{s-1}e^{-nt}\,\dd t$，对 $n$ 求和（$\operatorname{Re}s>1$ 时绝对收敛，可以交换）：

$$\Gamma(s)\zeta(s)=\int_0^{+\infty}\frac{t^{s-1}}{e^t-1}\,\dd t.$$

被积函数的麻烦只在 $t=0$ 附近。写出泰勒展开

$$\frac{t}{e^t-1}=\sum_{n=0}^\infty\frac{B_n}{n!}t^n=1-\frac t2+\frac{t^2}{12}-\frac{t^4}{720}+\cdots\qquad(|t|<2\pi),$$

$B_n$ 叫做 **Bernoulli 数**：$B_0=1$，$B_1=-\dfrac12$，$B_2=\dfrac16$，$B_4=-\dfrac1{30}$；$\dfrac{t}{e^t-1}+\dfrac t2$ 是偶函数，所以 $B_3=B_5=\cdots=0$。把积分在 $t=1$ 处拆开，$(0,1)$ 上逐项积分：

$$\Gamma(s)\zeta(s)=\sum_{n=0}^\infty\frac{B_n}{n!}\cdot\frac1{s+n-1}+\int_1^{+\infty}\frac{t^{s-1}}{e^t-1}\,\dd t.$$

后一个积分是整函数，级数在避开 $1,0,-1,-2,\dots$ 后内闭一致收敛。所以右边是整个平面上的亚纯函数，再除以没有零点的 $\Gamma(s)$，就得到 $\zeta$ 的延拓。

> **定理 4** $\zeta(s)$ 延拓为 $\C$ 上的亚纯函数，唯一的极点是 $s=1$，$1$ 阶，留数为 $1$；并且对 $n=1,2,3,\dots$，
>
> $$\zeta(1-n)=(-1)^{n-1}\frac{B_n}{n}.$$

**证明。** 右边的极点只可能在 $s=1-n$（$n\ge0$），都至多 $1$ 阶。$n=0$ 对应 $s=1$，右边留数为 $B_0=1$，$\Gamma(1)=1$，所以 $\zeta$ 在 $1$ 处留数为 $1$。$n\ge1$ 时，$\Gamma$ 在 $1-n=-(n-1)$ 处也有 $1$ 阶极点，留数为 $\dfrac{(-1)^{n-1}}{(n-1)!}$，两个极点相除抵消，$\zeta$ 在该点解析，值为留数之比 $\dfrac{B_n}{n!}\Big/\dfrac{(-1)^{n-1}}{(n-1)!}=(-1)^{n-1}\dfrac{B_n}n$。

于是

$$\zeta(0)=-\frac12,\qquad\zeta(-1)=-\frac1{12},\qquad\zeta(-3)=\frac1{120},\qquad\zeta(-2)=\zeta(-4)=\zeta(-6)=\cdots=0.$$

## 函数方程与零点

Riemann 发现 $\zeta$ 在 $s$ 与 $1-s$ 处的值有简单的关系：

> **定理 5（函数方程）** $\pi^{-s/2}\,\Gamma\left(\dfrac s2\right)\zeta(s)$ 在 $s\leftrightarrow1-s$ 下不变；等价地
>
> $$\zeta(s)=2^s\pi^{s-1}\sin\frac{\pi s}2\;\Gamma(1-s)\,\zeta(1-s).$$

它的证明要用 Poisson 求和公式，留给研究生阶段的“Riemann $\zeta$ 函数与素数定理”一篇，这里看它的用处。

设 $\operatorname{Re}s<0$，则 $\operatorname{Re}(1-s)>1$，$\Gamma(1-s)$ 和 $\zeta(1-s)$ 都是有限的非零数，所以 $\zeta(s)=0$ 当且仅当 $\sin\dfrac{\pi s}2=0$，即 $s=-2,-4,-6,\dots$。它们称为**平凡零点**。$\operatorname{Re}s>1$ 时没有零点。其余的零点（**非平凡零点**）只能落在**临界带** $0\le\operatorname{Re}s\le1$ 内，由函数方程，它们关于点 $\dfrac12$ 对称。**黎曼猜想**断言非平凡零点的实部都等于 $\dfrac12$；2026 年 11 月公布了一份借助 AI 得到的 Lean 形式化证明，已由第三方独立编译核对，但还没有经过同行评议，详见前沿学段的“黎曼猜想”（f-nt-rh）。

## $\zeta(-1)=-\dfrac1{12}$ 到底说了什么

它说的是：由 $\sum n^{-s}$ 在 $\operatorname{Re}s>1$ 内确定的那个函数，延拓到 $s=-1$ 时取值 $-\dfrac1{12}$。它**没有**说级数 $1+2+3+\cdots$ 收敛，更没有说这个级数的和是负数。$\zeta(s)=\sum n^{-s}$ 这个等式只在 $\operatorname{Re}s>1$ 成立，把 $s=-1$ 代进等式右边是越界使用。同样的越界用在几何级数上，会得到“$1+2+4+8+\cdots=\dfrac1{1-2}=-1$”，问题一目了然。

不过 $-\dfrac1{12}$ 也不是凭空而来。给各项乘上衰减因子 $e^{-n\varepsilon}$（$\varepsilon>0$），级数就收敛了，可以精确求和：

$$\sum_{n=1}^\infty n\,e^{-n\varepsilon}=\frac{e^{-\varepsilon}}{(1-e^{-\varepsilon})^2}=\frac1{\varepsilon^2}-\frac1{12}+\frac{\varepsilon^2}{240}-\cdots$$

$\varepsilon\to0$ 时和趋于 $+\infty$，这与级数发散一致；$-\dfrac1{12}$ 是去掉发散部分 $\dfrac1{\varepsilon^2}$ 之后剩下的常数项。物理中出现这个数时，被丢掉的发散部分都另有交代，不能随便忽略。

# 例题

## 例 1：换一个中心展开，走出原来的圆盘

设 $f(z)=\sum\limits_{n=0}^\infty z^n$（$|z|<1$）。把 $f$ 在 $z=-\dfrac12$ 处重新展开，求新级数的收敛圆盘，并求延拓后的函数在 $z=-\dfrac32$ 处的值。

### 解

**重新展开。** 在 $|z|<1$ 内 $f(z)=\dfrac1{1-z}$。令 $w=z+\dfrac12$，则 $1-z=\dfrac32-w$，

$$f(z)=\frac1{\frac32-w}=\frac23\cdot\frac1{1-\frac{2w}3}=\sum_{n=0}^\infty\left(\frac23\right)^{n+1}\left(z+\frac12\right)^n.$$

**收敛圆盘。** 收敛条件是 $\left|z+\dfrac12\right|<\dfrac32$。$\dfrac32$ 正是中心 $-\dfrac12$ 到奇点 $1$ 的距离。这个圆盘伸到了 $-2$，超出了原来的单位圆盘。两个级数在公共部分相等，拼起来就是 $f$ 的解析延拓。

**求值。** $z=-\dfrac32$ 时 $w=-1$，在新圆盘内：

$$\sum_{n=0}^\infty\left(\frac23\right)^{n+1}(-1)^n=\frac{\frac23}{1+\frac23}=\frac25.$$

它与 $\dfrac1{1-(-\frac32)}=\dfrac25$ 相同，这正是唯一性定理所保证的。而原来的级数 $\sum\left(-\dfrac32\right)^n$ 是发散的。

## 例 2：$\Gamma$ 在负数处的值

求 $\Gamma\left(-\dfrac12\right)$、$\Gamma\left(-\dfrac32\right)$，以及 $\Gamma$ 在 $s=-2$ 处的留数。

### 解

负数处不能用积分（$t=0$ 附近发散），要用倒过来的函数方程 $\Gamma(s)=\dfrac{\Gamma(s+1)}s$，一格一格往右挪，直到进入 $\operatorname{Re}s>0$。已知 $\Gamma\left(\dfrac12\right)=\sqrt\pi$。

$$\Gamma\left(-\frac12\right)=\frac{\Gamma\left(\frac12\right)}{-\frac12}=-2\sqrt\pi,\qquad\Gamma\left(-\frac32\right)=\frac{\Gamma\left(-\frac12\right)}{-\frac32}=\frac43\sqrt\pi.$$

**留数。** 挪三格，$\Gamma(s)=\dfrac{\Gamma(s+3)}{s(s+1)(s+2)}$，所以

$$\lim_{s\to-2}(s+2)\Gamma(s)=\frac{\Gamma(1)}{(-2)(-1)}=\frac12,$$

与公式 $\dfrac{(-1)^2}{2!}$ 一致。

**检验。** 用余元公式：$\Gamma\left(-\dfrac12\right)\Gamma\left(\dfrac32\right)=\dfrac{\pi}{\sin\left(-\frac{\pi}2\right)}=-\pi$，而 $\Gamma\left(\dfrac32\right)=\dfrac{\sqrt\pi}2$，得 $\Gamma\left(-\dfrac12\right)=-2\sqrt\pi$，对得上。

## 例 3：两种办法求 $\zeta(-1)$

（1）用 $\Gamma(s)\zeta(s)$ 的拆分公式求 $\zeta(-1)$ 和 $\zeta(-2)$。（2）用函数方程和 $\zeta(2)=\dfrac{\pi^2}6$ 验证 $\zeta(-1)$。

### 解

**（1）先求 Bernoulli 数。** 需要 $\dfrac t{e^t-1}$ 展开到 $t^3$ 项。$\dfrac{e^t-1}t=1+\dfrac t2+\dfrac{t^2}6+\dfrac{t^3}{24}+\cdots$，设它的倒数为 $1+c_1t+c_2t^2+c_3t^3+\cdots$，乘积等于 $1$，逐次比较系数：

$$c_1=-\frac12,\qquad c_2=-\frac{c_1}2-\frac16=\frac14-\frac16=\frac1{12},\qquad c_3=-\frac{c_2}2-\frac{c_1}6-\frac1{24}=-\frac1{24}+\frac1{12}-\frac1{24}=0.$$

**在 $s=-1$ 附近。** 拆分公式中只有 $n=2$ 的项 $\dfrac{c_2}{s+1}$ 有极点，留数为 $\dfrac1{12}$；$\Gamma$ 在 $-1$ 处的留数为 $\dfrac{(-1)^1}{1!}=-1$。所以

$$\zeta(-1)=\frac{1/12}{-1}=-\frac1{12}.$$

**在 $s=-2$ 附近。** 对应 $n=3$ 的项，$c_3=0$，右边在 $-2$ 处没有极点，是有限值；而 $\Gamma(s)\to\infty$。所以 $\zeta(-2)=0$。这就是平凡零点的来历。

**（2）** 在函数方程中取 $s=-1$：

$$\zeta(-1)=2^{-1}\pi^{-2}\sin\left(-\frac{\pi}2\right)\Gamma(2)\,\zeta(2)=\frac1{2\pi^2}\cdot(-1)\cdot1\cdot\frac{\pi^2}6=-\frac1{12}.$$

两种办法结果一致。

# 易错点

- 把延拓后的值当作原来级数（或积分）的值。$\zeta(-1)=-\dfrac1{12}$ 不是 $1+2+3+\cdots$ 的和，$\Gamma\left(-\dfrac12\right)=-2\sqrt\pi$ 也不是那个发散积分的值。
- 以为解析延拓总能做到。$\sum z^{2^n}$ 以单位圆为自然边界，哪个方向都延拓不出去。
- 忘记唯一性说的是同一区域上的单值函数。沿绕过奇点的闭路延拓一圈，结果可以不同，$\ln z$ 就是例子。
- 说“$\Gamma$ 在负整数处等于零”或“负整数的阶乘是零”。那里是极点，函数值趋于 $\infty$；为零的是 $\dfrac1\Gamma$。
- 在 $\operatorname{Re}s\le1$ 处使用 Euler 乘积来判断零点。乘积公式只在 $\operatorname{Re}s>1$ 成立。
- 认为 $\zeta$ 在正偶数处也因 $\sin\dfrac{\pi s}2=0$ 而为零。那里 $\Gamma(1-s)$ 有极点，两者抵消，$\zeta(2)=\dfrac{\pi^2}6\ne0$。

# 题库

## [fill] 难度1
$f(z)=\sum\limits_{n=0}^\infty z^n$（$|z|<1$）可以解析延拓到 $\C\setminus\{1\}$。延拓后的函数在 $z=3$ 处的值是 ____

= -1/2

### 解析
延拓是 $\dfrac1{1-z}$，在 $z=3$ 处等于 $\dfrac1{1-3}=-\dfrac12$。级数 $1+3+9+\cdots$ 本身发散，这个值不是级数的和。

## [tf] 难度2
因为 $\zeta(-1)=-\dfrac1{12}$，所以级数 $1+2+3+\cdots$ 收敛，和为 $-\dfrac1{12}$。

= 错

### 解析
级数的通项不趋于零，部分和趋于 $+\infty$，它发散。$\zeta(s)=\sum n^{-s}$ 只在 $\operatorname{Re}s>1$ 成立；$-\dfrac1{12}$ 是解析延拓后的函数在 $s=-1$ 处的值，与该点处级数的和是两回事。

## [tf] 难度2
设 $f$ 在区域 $D$ 内解析，区域 $G\supset D$。如果 $f$ 能解析延拓到 $G$，那么延拓后的函数由 $f$ 唯一确定，与用什么方法延拓无关。

= 对

### 解析
两个延拓在 $D$ 上都等于 $f$，由唯一性定理在整个 $G$ 上相等。这正是可以自由选择积分、级数、函数方程等工具来延拓的理由。

## [fill] 难度2
$\Gamma(s)$ 在 $s=-3$ 处的留数是 ____

= -1/6

### 解析
由 $\operatorname{Res}_{s=-n}\Gamma=\dfrac{(-1)^n}{n!}$，$n=3$ 时为 $-\dfrac16$。直接算：$\Gamma(s)=\dfrac{\Gamma(s+4)}{s(s+1)(s+2)(s+3)}$，$(s+3)\Gamma(s)\to\dfrac{\Gamma(1)}{(-3)(-2)(-1)}=-\dfrac16$。

## [choice] 难度2
$\Gamma\left(-\dfrac12\right)$ 等于

- ( ) $-\dfrac{\sqrt\pi}2$
- ( ) $\sqrt\pi$
- (x) $-2\sqrt\pi$
- ( ) 没有定义

### 解析
$\Gamma\left(-\dfrac12\right)=\dfrac{\Gamma\left(\frac12\right)}{-\frac12}=-2\sqrt\pi$。$-\dfrac{\sqrt\pi}2$ 是把除以 $-\dfrac12$ 误做成乘以 $-\dfrac12$。积分在 $s=-\dfrac12$ 处确实发散，但延拓后的 $\Gamma$ 只在 $0,-1,-2,\dots$ 处没有定义。

## [multi] 难度3
关于延拓到整个复平面的 $\Gamma$ 函数，下列说法正确的有

- (x) 它的全部极点是 $0,-1,-2,\dots$，都是 $1$ 阶极点
- ( ) 对一切不是极点的 $s$，都有 $\Gamma(s)=\displaystyle\int_0^{+\infty}t^{s-1}e^{-t}\,\dd t$
- (x) 它没有零点
- (x) 只要 $s$ 和 $s+1$ 都不是极点，就有 $\Gamma(s+1)=s\,\Gamma(s)$
- ( ) 它在每个极点处的留数都是 $1$

### 解析
极点的位置和阶由 $\Gamma(s)=\dfrac{\Gamma(s+n+1)}{s(s+1)\cdots(s+n)}$ 看出。没有零点来自余元公式。函数方程由唯一性保持。积分表示只在 $\operatorname{Re}s>0$ 收敛，对 $\operatorname{Re}s\le0$ 不成立。留数是 $\dfrac{(-1)^n}{n!}$，只有 $s=0$ 处等于 $1$。

## [choice] 难度3
无穷乘积 $\prod\limits_p\left(1-\dfrac1{p^2}\right)$（$p$ 取遍全体素数）等于

- ( ) $\dfrac{\pi^2}6$
- (x) $\dfrac6{\pi^2}$
- ( ) $0$
- ( ) $1-\dfrac{\pi^2}6$

### 解析
由 Euler 乘积，$\zeta(2)=\prod\limits_p\dfrac1{1-p^{-2}}$，所以所求乘积是 $\dfrac1{\zeta(2)}=\dfrac6{\pi^2}\approx0.608$。$\dfrac{\pi^2}6$ 是忘了取倒数，它大于 $1$，不可能是一串小于 $1$ 的正数之积。乘积也不为 $0$，因为 $\sum\dfrac1{p^2}$ 收敛。

## [fill] 难度3
已知 $\dfrac t{e^t-1}=\sum\limits_{n=0}^\infty\dfrac{B_n}{n!}t^n$，$B_4=-\dfrac1{30}$，则 $\zeta(-3)=$ ____

= 1/120

### 解析
由 $\zeta(1-n)=(-1)^{n-1}\dfrac{B_n}n$ 取 $n=4$：$\zeta(-3)=-\dfrac{B_4}4=\dfrac1{120}$。漏掉符号 $(-1)^{n-1}$ 会得到 $-\dfrac1{120}$。

## [choice] 难度3
下列各点中，是 $\zeta(s)$ 的平凡零点的是

- ( ) $s=0$
- ( ) $s=-3$
- ( ) $s=4$
- (x) $s=-4$

### 解析
平凡零点是负偶数 $-2,-4,-6,\dots$。$\zeta(0)=-\dfrac12$，$\zeta(-3)=\dfrac1{120}$。$\zeta(4)=1+\dfrac1{16}+\cdots>1$；在函数方程中 $\sin\dfrac{\pi s}2$ 在 $s=4$ 处虽为零，但 $\Gamma(1-s)$ 有极点，两者抵消。

## [choice] 难度3
从 $z=1$ 附近的 $\ln z$（$\ln1=0$）出发，沿单位圆**顺时针**方向连续延拓一圈回到 $z=1$，得到的函数在 $z=1$ 处的值是

- (x) $-2\pi i$
- ( ) $0$
- ( ) $2\pi i$
- ( ) $-\pi i$

### 解析
$\ln z=\ln|z|+i\theta$，沿单位圆 $|z|=1$，只有辐角在变。顺时针走一圈，$\theta$ 从 $0$ 连续地减少到 $-2\pi$，所以值为 $-2\pi i$。答 $0$ 是以为走一圈必定回到原值；$2\pi i$ 是逆时针的结果；$-\pi i$ 是走半圈到 $-1$ 时的值。

## [fill] 难度4
对 $\operatorname{Re}s>1$ 令 $\eta(s)=1-\dfrac1{2^s}+\dfrac1{3^s}-\dfrac1{4^s}+\cdots$，则 $\eta(s)=(1-2^{1-s})\zeta(s)$。$\eta$ 延拓到整个平面后，$\eta(-1)=$ ____

= 1/4

### 解析
$\operatorname{Re}s>1$ 时 $\zeta(s)-\eta(s)=2\left(\dfrac1{2^s}+\dfrac1{4^s}+\cdots\right)=2^{1-s}\zeta(s)$，即题中的等式，由唯一性它在延拓后仍成立。取 $s=-1$：$\eta(-1)=(1-2^2)\cdot\left(-\dfrac1{12}\right)=\dfrac14$。这与 $1-2x+3x^2-\cdots=\dfrac1{(1+x)^2}$ 在 $x\to1^-$ 时的极限 $\dfrac14$ 相符，尽管 $1-2+3-4+\cdots$ 本身发散。

## [open] 难度4
承认余元公式 $\Gamma(s)\Gamma(1-s)=\dfrac{\pi}{\sin\pi s}$ 对一切非整数 $s$ 成立。证明 $\Gamma$ 没有零点，并且 $\dfrac1{\Gamma(s)}$ 补充定义后是整函数，零点恰为 $0,-1,-2,\dots$，都是 $1$ 阶零点。

### 解析
**没有零点。** 分两种情形。

- $s$ 不是整数。这时 $1-s$ 也不是整数，$\Gamma(s)$、$\Gamma(1-s)$ 都是有限值，乘积 $\dfrac{\pi}{\sin\pi s}\ne0$，所以 $\Gamma(s)\ne0$。
- $s$ 是整数。$s=n\ge1$ 时 $\Gamma(n)=(n-1)!\ne0$；$s\le0$ 时是极点，不是零点。

**倒数是整函数。** 在非极点处 $\Gamma$ 解析且不为零，所以 $\dfrac1\Gamma$ 解析且不为零。在极点 $s=-n$ 处，$\Gamma(s)=\dfrac{g(s)}{s+n}$，$g$ 在 $-n$ 处解析，$g(-n)=\dfrac{(-1)^n}{n!}\ne0$，于是在 $-n$ 附近

$$\frac1{\Gamma(s)}=\frac{s+n}{g(s)},$$

$-n$ 是可去奇点，补充定义值为 $0$ 后解析，而且是 $1$ 阶零点。所以 $\dfrac1\Gamma$ 在整个 $\C$ 上解析，零点恰为 $0,-1,-2,\dots$。

这个事实在延拓 $\zeta$ 时起关键作用：由 $\Gamma(s)\zeta(s)$ 的公式除以 $\Gamma(s)$，不会产生新的极点。

## [open] 难度5
设 $f(z)=\sum\limits_{n=0}^\infty z^{2^n}$，$|z|<1$。证明 $f$ 不能解析延拓到任何包含单位圆周上某一点的区域 $G\supset\{|z|<1\}$。

### 解析
**第一步：在一批特殊点附近 $f$ 无界。** 设 $\omega$ 满足 $\omega^{2^m}=1$（$m$ 是某个非负整数）。取 $z=r\omega$，$0<r<1$。$n\ge m$ 时 $\omega^{2^n}=\left(\omega^{2^m}\right)^{2^{n-m}}=1$，所以

$$f(r\omega)=\sum_{n=0}^{m-1}(r\omega)^{2^n}+\sum_{n=m}^\infty r^{2^n}.$$

第一个和的模不超过 $m$。第二个和的各项为正，对任意正整数 $N$，它不小于前 $N$ 项之和，也就不小于 $N\,r^{2^{m+N-1}}$；令 $r\to1^-$，这个下界趋于 $N$。$N$ 任意，所以第二个和趋于 $+\infty$，从而 $|f(r\omega)|\to+\infty$（$r\to1^-$）。

**第二步：这些点在圆周上稠密。** 对每个 $m$，满足 $\omega^{2^m}=1$ 的点有 $2^m$ 个，把单位圆周等分成 $2^m$ 段。$m$ 足够大时，任何一段圆弧上都有这样的点。

**第三步：矛盾。** 假设 $f$ 能延拓为区域 $G$ 内的解析函数 $F$，$G$ 包含单位圆盘和圆周上的一点 $z_0$。$G$ 是开集，包含以 $z_0$ 为圆心的一个小圆盘，因而包含圆周上 $z_0$ 附近的一段弧。由第二步，这段弧上有某个 $\omega$ 满足 $\omega^{2^m}=1$。$F$ 在 $\omega$ 处连续，所以 $r\to1^-$ 时 $F(r\omega)\to F(\omega)$ 是有限值；但 $F(r\omega)=f(r\omega)$ 的模趋于无穷，矛盾。

所以单位圆周上处处都是障碍，$|z|=1$ 是 $f$ 的自然边界。这与 $\sum z^n$ 形成对比：两者的收敛半径都是 $1$，后者却只在 $z=1$ 一点有障碍。
