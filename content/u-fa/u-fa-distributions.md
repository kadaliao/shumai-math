---
id: u-fa-distributions
summary: 把函数看成作用在试验函数上的泛函，δ 就有了严格含义，任何分布都能求导；Fourier 变换在 L² 上保持范数。
---

# 直觉

用锤子敲一下钉子，力的作用时间极短，峰值极大，而总冲量是确定的。物理学家用“$\delta$ 函数”描述它：$x\ne0$ 时 $\delta(x)=0$，$\delta(0)=+\infty$，并且 $\int\delta=1$。按 Lebesgue 积分，这样的函数不存在：几乎处处为零的函数，积分只能是 $0$。可是用它算出来的结果总是对的，说明其中有真实的东西，只是说法不对。

换个角度看。测一根导线上某点的温度，温度计总有一定尺寸，读到的不是点值 $f(x)$，而是一个加权平均 $\int f\varphi$，$\varphi$ 由仪器决定。如果对**每一种**仪器 $\varphi$ 都知道读数，$f$ 就完全确定了。所以不妨把“函数”理解成一条规则：输入 $\varphi$，输出读数。这样一来，$\delta$ 一点也不神秘，它就是“输入 $\varphi$，输出 $\varphi(0)$”这条规则。下图中的高斯函数越来越窄、越来越高，面积始终为 $1$，它们给出的读数 $\int f_j\varphi$ 正是越来越接近 $\varphi(0)$。

```plot
y = exp(-3.1416*x^2)
y = 2*exp(-12.566*x^2)
y = 4*exp(-50.265*x^2)
x: -1.5, 1.5
y: -0.3, 4.3
```

这个观点最大的收获是**什么都可以求导**。对光滑函数，分部积分把导数从 $f$ 转移到 $\varphi$ 上：$\int f'\varphi=-\int f\varphi'$。右边根本不要求 $f$ 可导，那就拿它当 $f'$ 的定义。跳跃函数于是有了导数，导数里会出现 $\delta$；微分方程的解也可以带尖点、带间断。

同样的转移办法用在 Fourier 变换上，常数、$\delta$、三角函数这些原本积不出来的对象都有了 Fourier 变换。

# 讲解

函数都取复值。为了少写指标，下面在 $\R$ 上讲，$\R^n$ 上把导数换成偏导数即可，道理相同。

## 试验函数与分布

$C_c^\infty(\R)$ 是有紧支集的无穷次可微函数全体，其中的函数叫**试验函数**。它们确实存在，例如

$$\varphi(x)=\begin{cases}e^{-1/(1-x^2)},&|x|<1,\\0,&|x|\ge1.\end{cases}$$

规定 $\varphi_j\to\varphi$ 是指：所有 $\varphi_j$ 的支集含于同一个有界区间，并且各阶导数 $\varphi_j^{(k)}$ 都一致收敛到 $\varphi^{(k)}$。

> **定义** 设 $u$ 是 $C_c^\infty(\R)$ 上的线性泛函，它在 $\varphi$ 处的值记为 $\langle u,\varphi\rangle$。如果 $\varphi_j\to\varphi$ 时总有 $\langle u,\varphi_j\rangle\to\langle u,\varphi\rangle$，就称 $u$ 为**分布**（或**广义函数**）。分布全体记为 $\mathcal D'(\R)$。

这里的 $\langle u,\varphi\rangle$ 对两个变量都是线性的，**没有共轭**，不要与 Hilbert 空间的内积混淆。

**函数是分布。** 若 $f$ 在每个有界区间上 Lebesgue 可积（称为**局部可积**，记 $f\in L^1_{\mathrm{loc}}$），令

$$\langle f,\varphi\rangle=\int_{\R}f(x)\varphi(x)\,\dd x,$$

它是一个分布。而且不同的函数给出不同的分布：

> **引理（变分法基本引理）** 若 $f\in L^1_{\mathrm{loc}}$，并且对一切 $\varphi\in C_c^\infty(\R)$ 有 $\int f\varphi=0$，则 $f=0$ a.e.

这个引理对开区间上的函数和支集在该区间内的试验函数同样成立。

**$\delta$ 是分布，但不是函数。** 定义 $\langle\delta,\varphi\rangle=\varphi(0)$。它显然线性、连续。假如有 $f\in L^1_{\mathrm{loc}}$ 使 $\int f\varphi=\varphi(0)$ 对一切 $\varphi$ 成立，先取支集在 $(0,+\infty)$ 或 $(-\infty,0)$ 内的 $\varphi$，由引理得 $f$ 在 $x\ne0$ 处几乎处处为零，于是 $\int f\varphi$ 恒为 $0$，与 $\varphi(0)$ 可以不为零矛盾。

**收敛。** $u_j\to u$（分布意义）是指对每个试验函数 $\langle u_j,\varphi\rangle\to\langle u,\varphi\rangle$，与弱\*收敛是同一个想法。

> **定理 1** 设 $\rho\in L^1(\R)$，$\int\rho=1$，$\rho_\varepsilon(x)=\dfrac1\varepsilon\rho\left(\dfrac x\varepsilon\right)$。则 $\varepsilon\to0^+$ 时 $\rho_\varepsilon\to\delta$。

**证明** 换元 $x=\varepsilon t$，$\int\rho_\varepsilon(x)\varphi(x)\,\dd x=\int\rho(t)\varphi(\varepsilon t)\,\dd t$。被积函数被 $\|\varphi\|_\infty|\rho(t)|$ 控制，逐点趋于 $\rho(t)\varphi(0)$，由控制收敛定理积分趋于 $\varphi(0)$。

$\rho$ 的形状无关紧要，高斯函数、方波都可以，要紧的是面积为 $1$ 并且向一点集中。

## 分布的导数

> **定义** 分布 $u$ 的导数 $u'$ 是由 $\langle u',\varphi\rangle=-\langle u,\varphi'\rangle$ 定义的分布。一般地 $\langle u^{(k)},\varphi\rangle=(-1)^k\langle u,\varphi^{(k)}\rangle$。

$\varphi'$ 仍是试验函数，$\varphi_j\to\varphi$ 推出 $\varphi_j'\to\varphi'$，所以右边总有意义。**每个分布都有任意阶导数。** 若 $f$ 连续可微，分布导数就是通常的导数（分部积分，$\varphi$ 有紧支集所以没有边界项）。求导还与极限自由交换：$u_j\to u$ 推出 $u_j'\to u'$，因为 $\langle u_j',\varphi\rangle=-\langle u_j,\varphi'\rangle\to-\langle u,\varphi'\rangle$。经典分析里这是需要一致收敛条件的。

**阶梯函数。** 设 $H=\mathbf 1_{(0,+\infty)}$（Heaviside 函数）。

$$\langle H',\varphi\rangle=-\int_0^{+\infty}\varphi'(x)\,\dd x=\varphi(0),\qquad\text{即}\quad H'=\delta.$$

$H$ 的经典导数在 $x\ne0$ 处为零，把跳跃完全丢掉了；分布导数把它记在 $\delta$ 里。一般地：

> **定理 2** 设 $f$ 除有限个点 $a_1,\dots,a_m$ 外连续可微，在每个 $a_k$ 处 $f$ 和 $f'$ 的左右极限都存在且有限。记 $[f]_k=f(a_k+)-f(a_k-)$ 为跳跃量，$\{f'\}$ 为在其余点处的经典导数。则分布意义下
>
> $$f'=\{f'\}+\sum_{k=1}^m[f]_k\,\delta_{a_k},\qquad\langle\delta_a,\varphi\rangle=\varphi(a).$$

证明是在每段上分部积分，边界项合起来就是跳跃量乘以 $\varphi(a_k)$。例如 $|x|'=\operatorname{sgn}x$，$\operatorname{sgn}$ 在 $0$ 处跳跃 $2$，所以 $|x|''=2\delta$。

**乘以光滑函数。** 对 $a\in C^\infty(\R)$ 定义 $\langle au,\varphi\rangle=\langle u,a\varphi\rangle$，乘积求导法则 $(au)'=a'u+au'$ 照样成立。由定义

$$a\,\delta=a(0)\,\delta,\qquad\text{特别地}\ x\,\delta=0;\qquad x\,\delta'=-\delta.$$

后一式：$\langle x\delta',\varphi\rangle=\langle\delta',x\varphi\rangle=-(x\varphi)'(0)=-\varphi(0)$。

两个任意的分布之间却**没有**一般的乘法，$\delta^2$ 没有意义。这是分布理论的界限：它是线性理论，处理非线性方程时要格外小心。

**导数为零的分布是常数。** 若 $u'=0$，则 $u$ 是常值函数（证明见题库）。所以在分布的世界里，“原函数相差一个常数”依然成立，这一点比“几乎处处导数为零”可靠得多。

## 弱导数

> **定义** 设 $f,g\in L^1_{\mathrm{loc}}$。若对一切 $\varphi\in C_c^\infty(\R)$ 有
>
> $$\int f\varphi'\,\dd x=-\int g\varphi\,\dd x,$$
>
> 就称 $g$ 是 $f$ 的**弱导数**。

也就是说，$f$ 的分布导数恰好是一个局部可积函数。由基本引理，弱导数在几乎处处相等的意义下唯一。

- $|x|$ 的弱导数是 $\operatorname{sgn}x$。连续且分段连续可微（导数在分点处有有限的左右极限）的函数都有弱导数，就是分段的经典导数，因为没有跳跃。
- $H$ **没有**弱导数：它的分布导数是 $\delta$，不是函数。尽管 $H$ 在 $x\ne0$ 处的经典导数存在且为零。

第二个例子说明，“几乎处处可导，导数是 $g$”不能代替弱导数。连续性也救不了：Cantor 函数连续、单调地从 $0$ 升到 $1$，几乎处处导数为 $0$，可是它的分布导数不是 $0$，否则它就是常数了。弱导数记住了函数的全部增量，几乎处处的导数可能漏掉一部分。一元函数有弱导数，当且仅当它几乎处处等于一个在每个有界区间上绝对连续的函数（即等于自己导数的不定积分的函数）。

弱导数的用处在于完备性。$C^1$ 函数按“函数与导数的 $L^2$ 范数”取极限会跑出 $C^1$，而 $f$ 与弱导数都属于 $L^2$ 的函数构成 Hilbert 空间。Riesz 表示、弱收敛这些工具因此可以用在微分方程上，先求“弱解”，再证明它光滑。这就是研究生阶段的“Sobolev 空间”。

## Schwartz 函数的 Fourier 变换

**约定。** 本篇采用（与研究生阶段的“Fourier 变换与 Schwartz 空间”一致）

$$\hat f(\xi)=\int_{\R}f(x)e^{-2\pi ix\xi}\,\dd x.$$

$2\pi$ 放在指数上，好处是反演公式和 Plancherel 等式前面都没有系数。别的书把 $\hat f$ 定义为 $\int f(x)e^{-ix\xi}\,\dd x$，或者再乘 $\frac1{\sqrt{2\pi}}$，公式中的常数要相应改动。

$f\in L^1$ 时积分绝对收敛，$|\hat f(\xi)|\le\|f\|_1$。为了自由地求导、交换积分次序，先限制在更好的函数类上：

$$\mathcal S(\R)=\bigl\{f\in C^\infty(\R):\ \sup_x|x^mf^{(k)}(x)|<\infty\ \text{对一切}\ m,k\ge0\bigr\},$$

称为 **Schwartz 空间**，即各阶导数都比任何负幂衰减得更快的函数。$C_c^\infty\subset\mathcal S\subset L^1\cap L^2$，$e^{-\pi x^2}\in\mathcal S$。对 $f\in\mathcal S$，直接计算得到（$\lambda>0$）：

| 函数 | Fourier 变换 |
| --- | --- |
| $f'(x)$ | $2\pi i\xi\,\hat f(\xi)$ |
| $-2\pi ix\,f(x)$ | $\hat f\,'(\xi)$ |
| $f(x-h)$ | $e^{-2\pi ih\xi}\hat f(\xi)$ |
| $f(\lambda x)$ | $\frac1\lambda\hat f\left(\frac\xi\lambda\right)$ |
| $e^{-\pi x^2}$ | $e^{-\pi\xi^2}$ |

前两行说明求导与乘以自变量互相交换：$f$ 越光滑，$\hat f$ 衰减越快；$f$ 衰减越快，$\hat f$ 越光滑。所以 $f\in\mathcal S$ 时 $\hat f\in\mathcal S$。最后一行：$g=e^{-\pi x^2}$ 满足 $g'=-2\pi xg$，两边取变换得 $2\pi i\xi\hat g=\frac1i\hat g\,'$，即 $\hat g\,'=-2\pi\xi\hat g$，又 $\hat g(0)=\int g=1$，所以 $\hat g=e^{-\pi\xi^2}$。

> **定理 3（反演公式）** 对 $f\in\mathcal S(\R)$，$f(x)=\displaystyle\int_{\R}\hat f(\xi)e^{2\pi ix\xi}\,\dd\xi$。

**证明** 对 $f,g\in\mathcal S$，二重积分 $\iint f(x)g(\xi)e^{-2\pi ix\xi}\,\dd x\,\dd\xi$ 绝对收敛，按两种次序计算得**乘法公式**

$$\int\hat f\,g=\int f\,\hat g.$$

取 $g(\xi)=e^{-\pi\varepsilon^2\xi^2}$，$\hat g(x)=\frac1\varepsilon e^{-\pi x^2/\varepsilon^2}$。令 $\varepsilon\to0$，左边由控制收敛定理趋于 $\int\hat f$，右边由定理 1 的证明趋于 $f(0)$。所以 $f(0)=\int\hat f(\xi)\,\dd\xi$。对平移后的函数 $f(\cdot+x)$（变换为 $e^{2\pi ix\xi}\hat f(\xi)$）用这个结果，就是反演公式。

## Plancherel 定理

> **定理 4（Plancherel）** 对 $f,g\in\mathcal S(\R)$，
>
> $$\int f\,\bar g\,\dd x=\int\hat f\,\overline{\hat g}\,\dd\xi,\qquad\text{特别地}\ \|\hat f\|_2=\|f\|_2.$$
>
> 因此 $f\mapsto\hat f$ 唯一地延拓为 $L^2(\R)$ 上的酉算子（保持内积的双射）。

**证明** 令 $h=\overline{\hat g}$。由反演公式，$\hat h(x)=\int\overline{\hat g(\xi)}\,e^{-2\pi ix\xi}\,\dd\xi=\overline{\int\hat g(\xi)e^{2\pi ix\xi}\,\dd\xi}=\overline{g(x)}$。代入乘法公式 $\int f\hat h=\int\hat fh$ 即得等式。

延拓用稠密性：$\mathcal S$ 在 $L^2$ 中稠密。对 $f\in L^2$ 取 $f_j\in\mathcal S$，$f_j\to f$，则 $\|\hat f_j-\hat f_k\|_2=\|f_j-f_k\|_2\to0$，由 $L^2$ 完备，$\hat f_j$ 有极限，记为 $\hat f$，它与 $f_j$ 的取法无关，范数等式保持。逆变换同样延拓，所以是双射。

这是 Parseval 等式的连续版本：信号的总能量等于各频率能量之和。使用时注意两点：

- $f\in L^1\cap L^2$ 时，延拓得到的 $\hat f$ 与积分公式一致（a.e.）。
- $f\in L^2$ 但 $f\notin L^1$ 时，积分 $\int f(x)e^{-2\pi ix\xi}\,\dd x$ 不绝对收敛，$\hat f$ 要理解为 $\int_{-R}^Rf(x)e^{-2\pi ix\xi}\,\dd x$ 当 $R\to\infty$ 时在 $L^2$ 中的极限。

## 缓增分布的 Fourier 变换

乘法公式 $\int\hat f\varphi=\int f\hat\varphi$ 提示：对分布 $u$，应当规定 $\langle\hat u,\varphi\rangle=\langle u,\hat\varphi\rangle$。但 $\varphi\in C_c^\infty$ 且不恒为零时，$\hat\varphi$ 不会有紧支集，$\langle u,\hat\varphi\rangle$ 未必有意义。补救办法是把试验函数类换成被 Fourier 变换保持的 $\mathcal S$。

> **定义** $\mathcal S(\R)$ 上的连续线性泛函称为**缓增分布**，全体记为 $\mathcal S'(\R)$（$\varphi_j\to\varphi$ 指每个 $\sup_x|x^m(\varphi_j-\varphi)^{(k)}(x)|\to0$）。对 $u\in\mathcal S'$ 定义 $\langle\hat u,\varphi\rangle=\langle u,\hat\varphi\rangle$，$\varphi\in\mathcal S$。

$L^p$ 函数、增长不超过多项式的局部可积函数、$\delta$ 及其导数都是缓增分布；$e^{x^2}$ 不是，它与 $e^{-x^2}\in\mathcal S$ 配对时积分发散。表中关于求导、平移的公式对缓增分布都成立。基本的例子：

$$\hat\delta=1,\qquad\hat1=\delta,\qquad\widehat{\delta_a}=e^{-2\pi ia\xi},\qquad\widehat{e^{2\pi iax}}=\delta_a,\qquad\widehat{\delta'}=2\pi i\xi.$$

第一式：$\langle\hat\delta,\varphi\rangle=\hat\varphi(0)=\int\varphi=\langle1,\varphi\rangle$。第二式：$\langle\hat1,\varphi\rangle=\int\hat\varphi=\varphi(0)$，这就是反演公式。它们的意思很直观：瞬时脉冲均匀地含有一切频率；而纯粹的单频振动 $e^{2\pi iax}$，频谱集中在一点 $a$。

# 例题

## 例 1：带尖点的函数求两次导数

设 $f(x)=e^{-|x|}$。求分布导数 $f'$、$f''$，并由此写出方程 $-u''+u=\delta$ 的一个解。

### 解

$f$ 连续，$x\ne0$ 时经典导数是 $-\operatorname{sgn}(x)\,e^{-|x|}$。$f$ 在 $0$ 处没有跳跃，由定理 2

$$f'(x)=-\operatorname{sgn}(x)\,e^{-|x|}.$$

$f'$ 在 $0$ 处从左极限 $1$ 变到右极限 $-1$，跳跃量为 $-2$；$x\ne0$ 时 $(f')'=e^{-|x|}$。所以

$$f''=e^{-|x|}-2\delta,\qquad\text{即}\quad-f''+f=2\delta.$$

取 $u=\frac12e^{-|x|}$，就有 $-u''+u=\delta$。

**直接用定义检验 $f''$。** 对试验函数 $\varphi$，在 $(0,+\infty)$ 上分部积分两次：

$$\int_0^{+\infty}e^{-x}\varphi''\,\dd x=-\varphi'(0)+\int_0^{+\infty}e^{-x}\varphi'\,\dd x=-\varphi'(0)-\varphi(0)+\int_0^{+\infty}e^{-x}\varphi\,\dd x.$$

在 $(-\infty,0)$ 上同样得 $\varphi'(0)-\varphi(0)+\int_{-\infty}^0e^{x}\varphi\,\dd x$。相加，$\langle f'',\varphi\rangle=\int f\varphi''=\int e^{-|x|}\varphi\,\dd x-2\varphi(0)$，一致。

如果只看 $x\ne0$ 处的经典导数，会误以为 $f''=f$，丢掉了尖点处的 $-2\delta$。

## 例 2：$\ln|x|$ 的导数与主值

$\frac1x$ 在 $0$ 附近不可积，不能直接当作分布。求 $\ln|x|$ 的分布导数 $u$，并证明 $x\,u=1$。

### 解

$\ln|x|$ 在 $0$ 附近可积，所以是局部可积函数，有分布导数。按定义

$$\langle u,\varphi\rangle=-\int_{\R}\ln|x|\,\varphi'(x)\,\dd x=-\lim_{\varepsilon\to0^+}\int_{|x|>\varepsilon}\ln|x|\,\varphi'(x)\,\dd x.$$

在 $(\varepsilon,+\infty)$ 和 $(-\infty,-\varepsilon)$ 上分别分部积分：

$$-\int_{|x|>\varepsilon}\ln|x|\,\varphi'\,\dd x=\ln\varepsilon\,\bigl(\varphi(\varepsilon)-\varphi(-\varepsilon)\bigr)+\int_{|x|>\varepsilon}\frac{\varphi(x)}x\,\dd x.$$

由中值定理，对实值 $\varphi$ 有 $|\varphi(\varepsilon)-\varphi(-\varepsilon)|\le2\varepsilon\sup|\varphi'|$（复值时对实部、虚部分别估计），而 $\varepsilon\ln\varepsilon\to0$，边界项消失。所以

$$\langle u,\varphi\rangle=\lim_{\varepsilon\to0^+}\int_{|x|>\varepsilon}\frac{\varphi(x)}x\,\dd x.$$

这个分布称为 $\frac1x$ 的**主值**，记为 $\mathrm{p.v.}\frac1x$。极限存在，是因为左右两边的发散部分对称抵消。

**$x\,u=1$。** $\langle xu,\varphi\rangle=\langle u,x\varphi\rangle=\lim\limits_{\varepsilon\to0^+}\int_{|x|>\varepsilon}\varphi(x)\,\dd x=\int\varphi=\langle1,\varphi\rangle$。

但方程 $xu=1$ 的解不止这一个：因为 $x\delta=0$，$\mathrm{p.v.}\frac1x+c\,\delta$ 都是解。在分布中“两边除以 $x$”会多出一个 $\delta$ 的倍数。

## 例 3：用 Plancherel 定理算积分

设 $f=\mathbf 1_{[-\frac12,\frac12]}$，$g(x)=\max(1-|x|,0)$。已知 $\hat g=\bigl(\hat f\bigr)^2$。求 $\hat f$，并计算

$$I_1=\int_{\R}\left(\frac{\sin\pi\xi}{\pi\xi}\right)^2\dd\xi,\qquad I_2=\int_{\R}\left(\frac{\sin\pi\xi}{\pi\xi}\right)^4\dd\xi.$$

### 解

**求 $\hat f$。** $\xi\ne0$ 时

$$\hat f(\xi)=\int_{-1/2}^{1/2}e^{-2\pi ix\xi}\,\dd x=\frac{e^{\pi i\xi}-e^{-\pi i\xi}}{2\pi i\xi}=\frac{\sin\pi\xi}{\pi\xi},\qquad\hat f(0)=1.$$

**$I_1$。** $f\in L^1\cap L^2$，由 Plancherel 定理

$$I_1=\|\hat f\|_2^2=\|f\|_2^2=\int_{-1/2}^{1/2}1\,\dd x=1.$$

**$I_2$。** $\hat g(\xi)=\left(\frac{\sin\pi\xi}{\pi\xi}\right)^2$，所以

$$I_2=\|\hat g\|_2^2=\|g\|_2^2=2\int_0^1(1-x)^2\,\dd x=\frac23.$$

**换成常见形式。** 令 $t=\pi\xi$，得 $\int_{\R}\left(\frac{\sin t}t\right)^2\dd t=\pi$，$\int_{\R}\left(\frac{\sin t}t\right)^4\dd t=\frac{2\pi}3$。

**观察。** $f$ 有跳跃，$\hat f$ 只像 $\frac1{|\xi|}$ 那样衰减，不属于 $L^1$，反演公式不能按绝对收敛的积分理解，要用 $L^2$ 意义的极限。$g$ 连续、有尖点，$\hat g$ 像 $\frac1{\xi^2}$ 那样衰减，属于 $L^1$。光滑一分，频率端就多衰减一阶。

**补：$\hat g=(\hat f)^2$ 的验证。** 由定理 2，$g'=\mathbf 1_{(-1,0)}-\mathbf 1_{(0,1)}$，它的变换是 $\bigl(e^{\pi i\xi}-e^{-\pi i\xi}\bigr)\hat f(\xi)=2i\sin\pi\xi\cdot\hat f(\xi)$（平移公式）。又 $\widehat{g'}=2\pi i\xi\,\hat g$，两式相除即得。

# 易错点

- 把 $\delta$ 当作函数，去谈“$\delta(0)=\infty$”或计算 $\delta^2$。有意义的只有它对试验函数的作用 $\langle\delta,\varphi\rangle=\varphi(0)$，以及由此定义的运算。
- 求分布导数时漏掉跳跃。经典导数在间断点处没有定义，那里要补上“跳跃量乘 $\delta$”；对二阶导数，还要看一阶导数的跳跃。
- 用几乎处处的导数代替弱导数。$H$ 和 Cantor 函数的几乎处处导数都是 $0$，但它们都没有弱导数。
- 忘记负号：$\langle u',\varphi\rangle=-\langle u,\varphi'\rangle$，所以 $\langle\delta',\varphi\rangle=-\varphi'(0)$。
- 混用不同的 Fourier 变换约定。从别处抄来的公式先核对指数里有没有 $2\pi$：本篇的约定下 $\widehat{f'}=2\pi i\xi\hat f$，换成 $e^{-ix\xi}$ 的约定就是 $i\xi\hat f$。
- 对一般的 $f\in L^2$ 逐点地写 $\hat f(\xi)=\int f(x)e^{-2\pi ix\xi}\,\dd x$。积分可能不绝对收敛，$\hat f$ 只在几乎处处的意义下有定义。

# 题库

## [fill] 难度1
试验函数 $\varphi$ 在 $x=0$ 附近等于 $3+5x-x^2$。则 $\langle\delta',\varphi\rangle=$ ____

= -5

### 解析
$\langle\delta',\varphi\rangle=-\langle\delta,\varphi'\rangle=-\varphi'(0)=-5$。漏掉负号会得到 $5$；$3$ 是 $\langle\delta,\varphi\rangle$ 的值。

## [tf] 难度1
存在局部可积函数 $f$，使 $\int_{\R}f\varphi\,\dd x=\varphi(0)$ 对一切 $\varphi\in C_c^\infty(\R)$ 成立。

= 错

### 解析
取支集不含 $0$ 的 $\varphi$，由变分法基本引理得 $f$ 在 $x\ne0$ 处几乎处处为零，所以 $f=0$ a.e.，$\int f\varphi$ 恒为 $0$，与右边 $\varphi(0)$ 可以不为零矛盾。$\delta$ 是分布，但不能由函数给出。

## [choice] 难度2
分布意义下，$|x|$ 的二阶导数是

- ( ) $0$
- ( ) $\delta$
- (x) $2\delta$
- ( ) $\operatorname{sgn}x$

### 解析
$|x|'=\operatorname{sgn}x$，它在 $0$ 处从 $-1$ 跳到 $1$，跳跃量为 $2$，其余地方导数为零，所以 $|x|''=2\delta$。答 $0$ 是只看了 $x\ne0$ 处的经典导数；答 $\delta$ 是把跳跃量误作 $1$；$\operatorname{sgn}x$ 是一阶导数。

## [tf] 难度2
每个分布都有任意阶的分布导数。

= 对

### 解析
$\langle u^{(k)},\varphi\rangle=(-1)^k\langle u,\varphi^{(k)}\rangle$，$\varphi^{(k)}$ 仍是试验函数，右边总有意义，并且对 $\varphi$ 线性、连续。求导的负担全部转移给了无穷次可微的 $\varphi$。但导数可能不再是函数。

## [choice] 难度2
下列函数列中，当 $j\to\infty$ 时在分布意义下收敛到 $\delta$ 的是

- ( ) $f_j=\mathbf 1_{[0,1/j]}$
- ( ) $f_j=\sin(jx)$
- ( ) $f_j=j^2\,\mathbf 1_{[0,1/j]}$
- (x) $f_j=j\,\mathbf 1_{[0,1/j]}$

### 解析
$j\,\mathbf 1_{[0,1/j]}$ 是 $\rho=\mathbf 1_{[0,1]}$ 的伸缩 $\frac1\varepsilon\rho\left(\frac x\varepsilon\right)$（$\varepsilon=\frac1j$），面积为 $1$，趋于 $\delta$。$\mathbf 1_{[0,1/j]}$ 的面积趋于 $0$，极限是 $0$。$j^2\,\mathbf 1_{[0,1/j]}$ 的面积是 $j$，当 $\varphi(0)\ne0$ 时 $\int f_j\varphi$ 趋于无穷，不收敛。$\sin(jx)$ 越振越快，分部积分得 $\int\sin(jx)\varphi=\frac1j\int\cos(jx)\varphi'\to0$，极限是 $0$。

## [fill] 难度3
$x^2\,\delta''=c\,\delta$，其中常数 $c=$ ____

= 2

### 解析
$\langle x^2\delta'',\varphi\rangle=\langle\delta'',x^2\varphi\rangle=(x^2\varphi)''(0)$。$(x^2\varphi)''=2\varphi+4x\varphi'+x^2\varphi''$，在 $0$ 处等于 $2\varphi(0)$，所以 $x^2\delta''=2\delta$。

## [choice] 难度3
关于 Heaviside 函数 $H=\mathbf 1_{(0,+\infty)}$，正确的说法是

- (x) 它的分布导数是 $\delta$，因此它没有（局部可积函数意义下的）弱导数
- ( ) 它几乎处处可导且导数为 $0$，所以弱导数是 $0$
- ( ) 它在 $0$ 处不连续，所以没有分布导数
- ( ) 它的弱导数是局部可积函数 $\delta$

### 解析
$\langle H',\varphi\rangle=-\int_0^{+\infty}\varphi'=\varphi(0)$，$H'=\delta$。弱导数要求分布导数由局部可积函数给出，而 $\delta$ 不是函数，所以弱导数不存在。若弱导数为 $0$，就有 $\int H\varphi'=0$ 对一切 $\varphi$ 成立，但左边等于 $-\varphi(0)$。分布导数对任何局部可积函数都存在，不需要连续。

## [multi] 难度3
下列函数中，在 $\R$ 上有弱导数（局部可积）的有

- (x) $\max(x,0)$
- ( ) $\operatorname{sgn}x$
- (x) $\sqrt{|x|}$
- ( ) $\ln|x|$
- (x) $|\sin x|$

### 解析
$\max(x,0)$ 和 $|\sin x|$ 连续且分段光滑，弱导数是分段的经典导数。$\sqrt{|x|}$ 在 $x\ne0$ 处的导数是 $\frac{\operatorname{sgn}x}{2\sqrt{|x|}}$，在 $0$ 附近可积；$\sqrt{|x|}$ 又连续，在 $|x|>\varepsilon$ 上分部积分再令 $\varepsilon\to0$，边界项 $\sqrt\varepsilon\,(\varphi(-\varepsilon)-\varphi(\varepsilon))\to0$，所以它就是弱导数。$\operatorname{sgn}x$ 的分布导数是 $2\delta$，不是函数。$\ln|x|$ 本身局部可积，分布导数是 $\mathrm{p.v.}\frac1x$；若它等于局部可积函数 $g$，则在 $x\ne0$ 处 $g=\frac1x$ a.e.，而 $\frac1x$ 在 $0$ 附近不可积，矛盾。

## [choice] 难度3
按约定 $\hat f(\xi)=\int f(x)e^{-2\pi ix\xi}\,\dd x$，$f=\mathbf 1_{[-1,1]}$ 的 Fourier 变换（$\xi\ne0$）是

- ( ) $\dfrac{\sin\pi\xi}{\pi\xi}$
- (x) $\dfrac{\sin2\pi\xi}{\pi\xi}$
- ( ) $\dfrac{2\sin\xi}{\xi}$
- ( ) $\dfrac{\sin2\pi\xi}{2\pi\xi}$

### 解析
$\int_{-1}^1e^{-2\pi ix\xi}\,\dd x=\frac{e^{2\pi i\xi}-e^{-2\pi i\xi}}{2\pi i\xi}=\frac{\sin2\pi\xi}{\pi\xi}$。$\xi\to0$ 时它趋于 $2$，等于 $\int f$，可作检验；$\frac{\sin\pi\xi}{\pi\xi}$ 和 $\frac{\sin2\pi\xi}{2\pi\xi}$ 在 $0$ 处的极限是 $1$，都不对，前者是 $\mathbf 1_{[-\frac12,\frac12]}$ 的变换。$\frac{2\sin\xi}\xi$ 是按约定 $\int f(x)e^{-ix\xi}\,\dd x$ 算出来的。

## [tf] 难度3
对每个 $f\in L^2(\R)$ 和每个 $\xi\in\R$，积分 $\int_{\R}f(x)e^{-2\pi ix\xi}\,\dd x$ 都绝对收敛，它就是 $\hat f(\xi)$。

= 错

### 解析
$|f(x)e^{-2\pi ix\xi}|=|f(x)|$，绝对收敛等价于 $f\in L^1$。$f(x)=\frac1{1+|x|}$ 属于 $L^2$ 而不属于 $L^1$。对这样的 $f$，$\hat f$ 由稠密性延拓得到，是 $\int_{-R}^Rf(x)e^{-2\pi ix\xi}\,\dd x$ 在 $L^2$ 中的极限，只在几乎处处的意义下有定义。

## [fill] 难度4
设 $g(x)=\max(1-|x|,0)$，$\hat g(\xi)=\int g(x)e^{-2\pi ix\xi}\,\dd x$。则 $\displaystyle\int_{\R}4\pi^2\xi^2\,|\hat g(\xi)|^2\,\dd\xi=$ ____

= 2

### 解析
$g$ 的弱导数是 $g'=\mathbf 1_{(-1,0)}-\mathbf 1_{(0,1)}\in L^1\cap L^2$，$\widehat{g'}=2\pi i\xi\,\hat g$，所以被积函数等于 $|\widehat{g'}|^2$。由 Plancherel 定理，积分等于 $\|g'\|_2^2=\int_{-1}^11\,\dd x=2$。

## [multi] 难度4
按约定 $\hat f(\xi)=\int f(x)e^{-2\pi ix\xi}\,\dd x$，下列说法正确的有

- (x) $\hat\delta=1$
- (x) $\cos2\pi x$ 的 Fourier 变换是 $\frac12(\delta_1+\delta_{-1})$
- ( ) $e^{x^2}$ 是缓增分布
- (x) 若 $f\in L^2(\R)$ 且 $\hat f=0$ a.e.，则 $f=0$ a.e.
- ( ) 若 $f\in L^2(\R)$，则 $\hat f$ 一定几乎处处等于一个连续函数

### 解析
$\langle\hat\delta,\varphi\rangle=\hat\varphi(0)=\int\varphi$，所以 $\hat\delta=1$。$\cos2\pi x=\frac12\bigl(e^{2\pi ix}+e^{-2\pi ix}\bigr)$，由 $\widehat{e^{2\pi iax}}=\delta_a$ 得第二式。$\|f\|_2=\|\hat f\|_2=0$ 推出 $f=0$ a.e.。$e^{x^2}$ 与 $e^{-x^2}\in\mathcal S$ 配对时积分发散，它是分布但不是缓增分布。$\hat f$ 连续是 $f\in L^1$ 时的性质；Fourier 变换是 $L^2$ 到自身的满射，$\mathbf 1_{[0,1]}$ 也是某个 $L^2$ 函数的变换，它不几乎处处等于连续函数。

## [open] 难度4
设 $u\in\mathcal D'(\R)$ 满足 $u'=0$。证明 $u$ 是常值函数，即存在常数 $c$ 使 $\langle u,\varphi\rangle=c\int_{\R}\varphi\,\dd x$ 对一切试验函数 $\varphi$ 成立。

### 解析
**翻译条件。** $u'=0$ 就是 $\langle u,\psi'\rangle=0$ 对一切试验函数 $\psi$ 成立。所以要弄清哪些试验函数是另一个试验函数的导数。

**第一步。** 试验函数 $\eta$ 等于某个试验函数的导数，当且仅当 $\int\eta=0$。若 $\eta=\psi'$，$\psi$ 有紧支集，则 $\int\eta=0$。反过来，设 $\int\eta=0$，$\eta$ 的支集含于 $[-R,R]$，令 $\psi(x)=\int_{-\infty}^x\eta(t)\,\dd t$。$\psi$ 无穷次可微，$\psi'=\eta$；$x<-R$ 时 $\psi(x)=0$，$x>R$ 时 $\psi(x)=\int\eta=0$，所以 $\psi$ 有紧支集。

**第二步。** 固定一个试验函数 $\varphi_0$，$\int\varphi_0=1$。对任意试验函数 $\varphi$，令

$$\eta=\varphi-\Bigl(\int\varphi\Bigr)\varphi_0.$$

则 $\int\eta=0$，由第一步 $\eta=\psi'$，所以 $\langle u,\eta\rangle=0$，即

$$\langle u,\varphi\rangle=\Bigl(\int\varphi\Bigr)\langle u,\varphi_0\rangle.$$

取 $c=\langle u,\varphi_0\rangle$，它不依赖于 $\varphi$，结论成立。

由此可知，Cantor 函数的分布导数不会是 $0$：它虽然几乎处处导数为零，却不是常数。

## [open] 难度5
（1）求 $e^{-2\pi|x|}$ 的 Fourier 变换。

（2）设 $f\in L^2(\R)$。证明方程 $-u''+4\pi^2u=f$ 在 $L^2(\R)$ 中恰有一个分布意义下的解，并且 $\|u\|_2\le\dfrac1{4\pi^2}\|f\|_2$，$\|u''\|_2\le\|f\|_2$。

（3）写出 $f=\delta$ 时的一个解。

### 解析
**（1）** 把积分分成两半：

$$\int_0^{+\infty}e^{-2\pi x-2\pi ix\xi}\,\dd x+\int_{-\infty}^0e^{2\pi x-2\pi ix\xi}\,\dd x=\frac1{2\pi(1+i\xi)}+\frac1{2\pi(1-i\xi)}=\frac1{\pi(1+\xi^2)}.$$

**（2）** $L^2$ 函数是缓增分布，Fourier 变换把求导变成乘以 $2\pi i\xi$，两次求导变成乘以 $-4\pi^2\xi^2$。所以对 $u\in L^2$，方程等价于

$$4\pi^2(1+\xi^2)\,\hat u(\xi)=\hat f(\xi),\qquad\text{即}\quad\hat u(\xi)=\frac{\hat f(\xi)}{4\pi^2(1+\xi^2)}\quad\text{a.e.}$$

*唯一性。* $\hat u$ 由 $f$ 确定，Fourier 变换在 $L^2$ 上是单射，所以 $u$ 至多一个。

*存在性。* 上式右边的模不超过 $\frac1{4\pi^2}|\hat f|$，属于 $L^2$。Fourier 变换是 $L^2$ 到自身的满射，所以有 $u\in L^2$ 以它为变换，$u$ 满足方程。

*估计。* 由 Plancherel 定理，

$$\|u\|_2=\|\hat u\|_2\le\frac1{4\pi^2}\|\hat f\|_2=\frac1{4\pi^2}\|f\|_2,\qquad\|u''\|_2=\|4\pi^2\xi^2\hat u\|_2=\left\|\frac{\xi^2}{1+\xi^2}\hat f\right\|_2\le\|f\|_2.$$

$f$ 只是平方可积，解却自动有两阶属于 $L^2$ 的弱导数，这是椭圆方程“提高光滑性”的最简单例子。

**（3）** $\hat\delta=1$，所以 $\hat u=\dfrac1{4\pi^2(1+\xi^2)}=\dfrac1{4\pi}\cdot\dfrac1{\pi(1+\xi^2)}$，由（1）

$$u(x)=\frac1{4\pi}e^{-2\pi|x|}.$$

**检验。** $x\ne0$ 时 $u''=4\pi^2u$；$u'$ 在 $0$ 处从 $\frac12$ 跳到 $-\frac12$，跳跃量为 $-1$，所以 $u''=4\pi^2u-\delta$，即 $-u''+4\pi^2u=\delta$。
