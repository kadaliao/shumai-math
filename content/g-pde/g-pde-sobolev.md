---
id: g-pde-sobolev
summary: 用弱导数定义 Sobolev 空间，掌握嵌入与紧嵌入的指标条件、迹定理和 Poincaré 不等式。
---

# 直觉

求解偏微分方程的现代办法是“先在一个大空间里找到广义解，再证明它其实足够光滑”。经典空间 $C^k$ 不适合第一步：能量 $\int|\nabla u|^2$ 这样的量自然地控制导数的 $L^2$ 范数，而不是上确界范数；而且 $C^k$ 既不是 Hilbert 空间，也没有好的紧性。Sobolev 空间 $W^{k,p}$ 就是“直到 $k$ 阶的弱导数都属于 $L^p$ 的函数”，它是 Banach 空间（$p=2$ 时是 Hilbert 空间），$1<p<\infty$ 时有界序列有弱收敛子列，正好配得上能量方法。

代价是 $W^{k,p}$ 里的函数只在几乎处处意义下确定，逐点性质不再是免费的。整个理论围绕一个问题展开：**用导数的可积性能换来多少函数本身的正则性？** 伸缩 $u(x)\to u(\lambda x)$ 给出唯一可能的答案：$\nabla u\in L^p$ 最多换来 $u\in L^{p^*}$，$\frac{1}{p^*}=\frac1p-\frac1n$——一阶导数“值 $\frac1n$ 个可积性指标”。当 $p>n$ 时指标变负，函数成为 Hölder 连续的。临界情形 $p=n$ 则两头都差一点：$W^{1,n}$ 不含于 $L^\infty$。

第二个问题是边界：$L^p$ 函数在零测集 $\partial\Omega$ 上的取值没有意义，那“$u=0$ 于 $\partial\Omega$”该如何表述？迹定理说，只要有一阶导数在 $L^p$ 里，边界值就可以有界地定义；直观上每次限制到余维 $1$ 的超曲面要付出 $\frac1p$ 阶导数（$p=2$ 时是半阶）。

# 讲解

## 弱导数与 Sobolev 空间

设 $\Omega\subset\R^n$ 是开集，$u,v\in L^1_{\mathrm{loc}}(\Omega)$。称 $v$ 是 $u$ 的 $\alpha$ 阶**弱导数**，记 $v=\partial^\alpha u$，若

$$\int_\Omega u\,\partial^\alpha\varphi\dd x=(-1)^{|\alpha|}\int_\Omega v\,\varphi\dd x\qquad\text{对一切 }\varphi\in C_c^\infty(\Omega).$$

也就是说，分布导数 $\partial^\alpha u$ 恰由局部可积函数给出。对 $k\in\N$、$1\le p\le\infty$，

$$W^{k,p}(\Omega)=\{u\in L^p(\Omega):\ \partial^\alpha u\in L^p(\Omega),\ |\alpha|\le k\},\qquad\|u\|_{W^{k,p}}=\Big(\sum_{|\alpha|\le k}\|\partial^\alpha u\|_p^p\Big)^{1/p}.$$

- $W^{k,p}$ 是 Banach 空间；$H^k=W^{k,2}$ 是 Hilbert 空间；$1<p<\infty$ 时自反。
- $W_0^{k,p}(\Omega)$ 是 $C_c^\infty(\Omega)$ 在 $W^{k,p}$ 中的闭包；$H^{-1}(\Omega)$ 记 $H_0^1(\Omega)$ 的对偶。
- **Meyers–Serrin 定理**：$1\le p<\infty$ 时 $C^\infty(\Omega)\cap W^{k,p}(\Omega)$ 在 $W^{k,p}(\Omega)$ 中稠密；若 $\Omega$ 有界且边界 $C^1$，则 $C^\infty(\overline\Omega)$ 稠密。$p=\infty$ 时不成立。
- 在全空间上 $H^s(\R^n)=\{u\in\mathcal S':(1+|\xi|^2)^{s/2}\hat u\in L^2\}$ 对一切实数 $s$ 有定义，$s=k$ 时与上面的定义一致（范数等价）。
- 一维的特殊性：$u\in W^{1,p}(a,b)$ 当且仅当 $u$（修改零测集后）绝对连续且 $u'\in L^p$。高维时 $W^{1,p}$ 函数可以无界甚至处处不连续。

## Sobolev 嵌入

> **定理（Gagliardo–Nirenberg–Sobolev）** 设 $1\le p<n$，$p^*=\dfrac{np}{n-p}$。存在 $C=C(n,p)$ 使
> $$\|u\|_{L^{p^*}(\R^n)}\le C\|\nabla u\|_{L^p(\R^n)},\qquad u\in C_c^1(\R^n).$$

> **定理（Morrey）** 设 $n<p\le\infty$，$\gamma=1-\dfrac np$。则 $\|u\|_{C^{0,\gamma}(\R^n)}\le C\|u\|_{W^{1,p}(\R^n)}$，即 $W^{1,p}$ 中的函数（修改零测集后）是 $\gamma$ 阶 Hölder 连续的。

**证明梗概** GNS：先证 $p=1$。由 $|u(x)|\le\int_{-\infty}^\infty|\partial_iu|\dd x_i$ 对 $i=1,\dots,n$ 相乘，开 $n-1$ 次方后逐个变量积分并反复用推广的 Hölder 不等式，得 $\|u\|_{n/(n-1)}\le\prod_i\|\partial_iu\|_1^{1/n}$。一般的 $p$ 把 $p=1$ 的结论用于 $|u|^\gamma$，取 $\gamma=\frac{p(n-1)}{n-p}$。Morrey：先证 $\frac{1}{|B_r|}\int_{B_r(x)}|u(y)-u(x)|\dd y\le C\int_{B_r(x)}\frac{|\nabla u(y)|}{|x-y|^{n-1}}\dd y$，再对右边用 Hölder 不等式，$|x-y|^{-(n-1)}\in L^{p'}_{\mathrm{loc}}$ 恰好要求 $p>n$。

对有界的 $C^1$ 区域 $\Omega$（或 $\Omega=\R^n$），经延拓算子得到 $W^{k,p}(\Omega)$ 的一般嵌入：

| 条件 | 结论 |
| --- | --- |
| $kp<n$ | $W^{k,p}\subset L^q$，$\frac1q=\frac1p-\frac kn$ |
| $kp=n$ | $W^{k,p}\subset L^q$ 对一切 $p\le q<\infty$；$p>1$ 时 $\not\subset L^\infty$（$p=1$、$k=n$ 是例外） |
| $kp>n$ | $W^{k,p}\subset C^{m,\gamma}$，$m=k-\lfloor\frac np\rfloor-1$；$\frac np\notin\Z$ 时 $\gamma=\lfloor\frac np\rfloor+1-\frac np$，$\frac np\in\Z$ 时 $\gamma$ 可取任意小于 $1$ 的数 |

$H^s(\R^n)\subset C_0(\R^n)$ 当 $s>\frac n2$；这可由 $\int(1+|\xi|^2)^{-s}\dd\xi<\infty$ 与 Cauchy–Schwarz 不等式一行证出。

**临界情形 $p=n\ge2$**：$u(x)=\ln\ln\big(1+\frac{1}{|x|}\big)$ 属于 $W^{1,n}(B_1)$ 但无界。正确的替代是指数可积性（Trudinger 不等式）或 BMO。$n=1$ 是例外：$W^{1,1}(a,b)\subset C[a,b]$。

## 紧嵌入

> **定理（Rellich–Kondrachov）** 设 $\Omega$ 有界、边界 $C^1$，$1\le p<n$。则对每个 $1\le q<p^*$，嵌入 $W^{1,p}(\Omega)\subset L^q(\Omega)$ 是紧的。$p\ge n$ 时对一切 $q<\infty$ 紧（$p>n$ 时还紧嵌入 $C(\overline\Omega)$）。对 $W_0^{1,p}(\Omega)$，结论不需要边界正则性。

特别地 $H^1(\Omega)\subset L^2(\Omega)$ 紧：$H^1$ 中的有界序列有在 $L^2$ 中强收敛的子列。两个失效机制必须记住：

- **临界指标 $q=p^*$ 处不紧**：伸缩 $u_\lambda(x)=\lambda^{\frac{n-p}{p}}u(\lambda x)$ 保持 $\|\nabla u_\lambda\|_p$ 与 $\|u_\lambda\|_{p^*}$ 不变，$\lambda\to\infty$ 时质量向一点集中（例 3）。
- **无界区域上不紧**：在 $\R^n$ 上平移 $u(\cdot-k e_1)$ 保持一切范数，却在 $L^q$ 中没有收敛子列。

## 迹定理

> **定理** 设 $\Omega$ 有界、边界 $C^1$，$1\le p<\infty$。存在有界线性算子 $T:W^{1,p}(\Omega)\to L^p(\partial\Omega)$ 使得 $Tu=u|_{\partial\Omega}$ 对 $u\in W^{1,p}(\Omega)\cap C(\overline\Omega)$ 成立。并且 $u\in W_0^{1,p}(\Omega)$ 当且仅当 $Tu=0$。

对 $p=2$ 可以精确刻画值域：$T:H^1(\Omega)\to H^{1/2}(\partial\Omega)$ 是满射，有有界的右逆。全空间版本：限制映射 $u\mapsto u(\cdot,0)$ 把 $H^s(\R^n)$ 有界地映到 $H^{s-1/2}(\R^{n-1})$，当且仅当 $s>\frac12$。$L^p(\Omega)$ 上没有迹算子。

## Poincaré 不等式

> **定理** （1）设 $\Omega$ 有界（或只在一个方向上有界），$1\le p<\infty$。则 $\|u\|_{L^p(\Omega)}\le C\|\nabla u\|_{L^p(\Omega)}$ 对一切 $u\in W_0^{1,p}(\Omega)$ 成立。
> （2）（Poincaré–Wirtinger）设 $\Omega$ 有界、连通、边界 $C^1$，$1\le p\le\infty$，$u_\Omega=\frac{1}{|\Omega|}\int_\Omega u$。则 $\|u-u_\Omega\|_{L^p(\Omega)}\le C\|\nabla u\|_{L^p(\Omega)}$ 对一切 $u\in W^{1,p}(\Omega)$ 成立。

没有任何归一化条件时不等式不可能成立：非零常数的梯度为零。（1）用边界条件排除常数，（2）用减去平均值排除常数。于是在 $H_0^1(\Omega)$ 上 $\|\nabla u\|_2$ 是与 $\|u\|_{H^1}$ 等价的范数。对 $p=2$，（1）中的最佳常数是 $\lambda_1^{-1/2}$，$\lambda_1$ 是 Dirichlet–Laplace 算子的第一特征值；在区间 $(0,L)$ 上为 $\frac L\pi$。

# 例题

## 例 1：幂函数何时属于 $W^{1,p}$

设 $B=B(0,1)\subset\R^n$，$a>0$，$u(x)=|x|^{-a}$。对哪些 $a$ 有 $u\in W^{1,p}(B)$？

### 解

**第一步：候选的弱导数。** 在 $x\ne0$ 处 $u$ 光滑，$\partial_iu=-a\,x_i|x|^{-a-2}$，$|\nabla u|=a|x|^{-a-1}$。

**第二步：验证它确实是弱导数。** 对 $\varphi\in C_c^\infty(B)$，在 $B\setminus B_\varepsilon$ 上分部积分：

$$\int_{B\setminus B_\varepsilon}u\,\partial_i\varphi\dd x=-\int_{B\setminus B_\varepsilon}\partial_iu\,\varphi\dd x+\int_{\partial B_\varepsilon}u\varphi\nu_i\dd S.$$

边界项的绝对值不超过 $\|\varphi\|_\infty\varepsilon^{-a}\cdot C\varepsilon^{n-1}\to0$，当且仅当 $a<n-1$；同样的条件保证 $\nabla u\in L^1_{\mathrm{loc}}$。所以 $a+1<n$ 时逐点导数就是弱导数。

**第三步：可积性。** $\int_B|\nabla u|^p\dd x=C\int_0^1r^{-(a+1)p}r^{n-1}\dd r<\infty$ 当且仅当 $(a+1)p<n$。此条件蕴含 $a+1<n$ 与 $u\in L^p$。

**结论：** $u\in W^{1,p}(B)$ 当且仅当 $a<\dfrac{n-p}{p}$。特别地 $p\ge n$ 时任何 $a>0$ 都不行（与 Morrey 定理及临界情形相符）；$p<n$ 时 $W^{1,p}$ 含有在一点（进而在可数稠密集上）爆破的无界函数。

## 例 2：伸缩论证确定 Sobolev 共轭指标

假设存在常数 $C$ 使 $\|u\|_{L^q(\R^n)}\le C\|\nabla u\|_{L^p(\R^n)}$ 对一切 $u\in C_c^\infty(\R^n)$ 成立。证明必有 $\frac1q=\frac1p-\frac1n$。

### 解

固定非零的 $u$，令 $u_\lambda(x)=u(\lambda x)$，$\lambda>0$。换元得

$$\|u_\lambda\|_q=\lambda^{-n/q}\|u\|_q,\qquad\|\nabla u_\lambda\|_p=\lambda^{1-n/p}\|\nabla u\|_p.$$

把不等式用于 $u_\lambda$：$\|u\|_q\le C\lambda^{1-\frac np+\frac nq}\|\nabla u\|_p$ 对一切 $\lambda>0$ 成立。若指数 $1-\frac np+\frac nq\ne0$，令 $\lambda\to0$ 或 $\lambda\to\infty$ 使右边趋于零，推出 $u=0$，矛盾。所以 $1-\frac np+\frac nq=0$，即 $\frac1q=\frac1p-\frac1n$，$q=p^*$。

这种“量纲分析”不能证明不等式，但能在动手证明之前排除所有错误的指标。在有界区域上没有伸缩不变性，所以 $q<p^*$ 的嵌入也成立（由 Hölder 不等式）。

## 例 3：临界嵌入不紧

设 $1\le p<n$，$B=B(0,1)$。证明嵌入 $W_0^{1,p}(B)\subset L^{p^*}(B)$ 不是紧的。

### 解

取非零的 $u\in C_c^\infty(B)$，对 $\lambda\ge1$ 令 $u_\lambda(x)=\lambda^{\frac{n-p}{p}}u(\lambda x)$，其支集含于 $B(0,\frac1\lambda)\subset B$。

**计算三个范数。**

$$\|\nabla u_\lambda\|_p=\lambda^{\frac{n-p}{p}+1-\frac np}\|\nabla u\|_p=\|\nabla u\|_p,\quad\|u_\lambda\|_{p^*}=\lambda^{\frac{n-p}{p}-\frac{n}{p^*}}\|u\|_{p^*}=\|u\|_{p^*},\quad\|u_\lambda\|_p=\lambda^{-1}\|u\|_p.$$

（用到 $\frac{n}{p^*}=\frac{n-p}{p}$。）所以 $\{u_\lambda\}_{\lambda\ge1}$ 在 $W_0^{1,p}(B)$ 中有界。

**没有 $L^{p^*}$ 收敛子列。** 设 $\lambda_k\to\infty$ 且 $u_{\lambda_k}\to v$（在 $L^{p^*}(B)$ 中）。因为 $B$ 有界，也有 $u_{\lambda_k}\to v$（在 $L^p$ 中），而 $\|u_{\lambda_k}\|_p\to0$，故 $v=0$。但 $\|u_{\lambda_k}\|_{p^*}=\|u\|_{p^*}\ne0$，矛盾。

序列 $u_\lambda$ 把固定的 $L^{p^*}$ 质量集中到原点，弱极限为零而范数不减。这种“集中”现象正是临界指数的非线性问题（Yamabe 问题、临界指数的半线性方程）困难的根源。

# 易错点

- 把“几乎处处可导且导数属于 $L^p$”当作属于 $W^{1,p}$。Heaviside 函数、Cantor 函数几乎处处导数为零，但它们的分布导数是测度而不是函数，不属于 $W^{1,1}$。
- 记错临界情形：$n\ge2$ 时 $W^{1,n}\not\subset L^\infty$；只有 $p>n$ 才给出连续性。相应地 $H^1(\R^2)\not\subset L^\infty$，$H^{n/2}(\R^n)\not\subset L^\infty$。
- 以为连续嵌入都是紧的。$W^{1,p}(\Omega)\subset L^{p^*}(\Omega)$ 连续但不紧；$H^1(\R^n)\subset L^2(\R^n)$ 也不紧。
- 对 $W^{1,p}(\Omega)$ 的全体函数使用 Poincaré 不等式 $\|u\|_p\le C\|\nabla u\|_p$。常数函数是反例；必须有零边值或减去平均值。
- 谈论 $L^2(\Omega)$ 函数的边界值。迹算子需要导数的信息；$H^s$ 的函数只有 $s>\frac12$ 时才有迹。

# 题库

## [fill] 难度2
在 $\R^3$ 中取 $p=2$。Sobolev 共轭指标 $p^*=\dfrac{np}{n-p}=$ ____

= 6

### 解析
$p^*=\frac{3\cdot2}{3-2}=6$。因此 $H^1(\R^3)\subset L^6(\R^3)$，这是三维非线性问题里最常用的嵌入；与 $H^1\subset L^2$ 插值得 $H^1(\R^3)\subset L^q$，$2\le q\le6$。

## [choice] 难度3
设 $B$ 是 $\R^3$ 中的单位球，$u(x)=|x|^{-a}$，$a>0$。则 $u\in H^1(B)$ 当且仅当

- (x) $a<\frac12$
- ( ) $a<1$
- ( ) $a<\frac32$
- ( ) $a<\frac52$

### 解析
$|\nabla u|=a|x|^{-a-1}$，$\int_B|\nabla u|^2=C\int_0^1r^{-2a-2}r^2\dd r=C\int_0^1r^{-2a}\dd r$ 有限当且仅当 $a<\frac12$（即 $(a+1)p<n$ 取 $p=2$、$n=3$）。$a<\frac32$ 只是 $u\in L^2(B)$ 的条件；忘记求导使奇性加重一阶是常见错误。

## [multi] 难度3
设 $\Omega\subset\R^3$ 是有界光滑区域。下列嵌入中**紧**的有

- (x) $H^1(\Omega)\subset L^2(\Omega)$
- (x) $H^1(\Omega)\subset L^4(\Omega)$
- ( ) $H^1(\Omega)\subset L^6(\Omega)$
- ( ) $H^1(\Omega)\subset C(\overline\Omega)$

### 解析
$n=3$、$p=2$ 时 $p^*=6$。Rellich–Kondrachov 定理给出 $q<6$ 时嵌入紧，所以到 $L^2$ 与 $L^4$ 的嵌入都是紧的。$q=6$ 时嵌入连续但不紧（伸缩集中的序列是反例）。$H^1(\Omega)$ 根本不含于 $C(\overline\Omega)$：$|x-x_0|^{-1/4}$（$x_0\in\Omega$）属于 $H^1$ 却无界。

## [tf] 难度3
当 $n\ge2$ 时，$W^{1,n}(\R^n)\subset L^\infty(\R^n)$。

= 错

### 解析
这是临界情形。$u(x)=\ln\ln(1+\frac{1}{|x|})$ 乘以截断函数后属于 $W^{1,n}(\R^n)$，但在原点附近无界：$|\nabla u|\approx\frac{1}{|x|\ln(1/|x|)}$，$\int_0^{1/2}\frac{r^{n-1}}{r^n\ln^n(1/r)}\dd r=\int_0^{1/2}\frac{\dd r}{r\ln^n(1/r)}<\infty$（因为 $n\ge2$）。只有 $p>n$ 才能得到有界与连续（Morrey）。$n=1$ 时 $W^{1,1}(\R)\subset L^\infty$ 是例外。

## [tf] 难度2
设 $\Omega$ 是有界光滑区域。存在有界线性算子 $T:L^2(\Omega)\to L^2(\partial\Omega)$，使得 $Tu=u|_{\partial\Omega}$ 对一切 $u\in C(\overline\Omega)$ 成立。

= 错

### 解析
取 $u_k\in C(\overline\Omega)$，在 $\partial\Omega$ 上恒为 $1$，在与边界距离大于 $\frac1k$ 处为 $0$，取值在 $[0,1]$ 中。则 $\|u_k\|_{L^2(\Omega)}\to0$ 而 $\|u_k|_{\partial\Omega}\|_{L^2(\partial\Omega)}=|\partial\Omega|^{1/2}$ 不变，与有界性矛盾。迹算子必须定义在 $W^{1,p}$（或 $H^s$，$s>\frac12$）上。

## [fill] 难度3
由 Morrey 定理，$W^{1,8}(\R^2)$ 中的函数是 $\gamma$ 阶 Hölder 连续的，其中 $\gamma=1-\frac np=$ ____

= 3/4

### 解析
$n=2$，$p=8>n$，$\gamma=1-\frac28=\frac34$。伸缩检验：半范数 $[u]_{C^{0,\gamma}}$ 在 $u(\lambda x)$ 下乘以 $\lambda^\gamma$，$\|\nabla u\|_p$ 乘以 $\lambda^{1-n/p}$，两者相等给出 $\gamma=1-\frac np$。

## [choice] 难度4
在区间 $(0,L)$ 上，使 $\|u\|_{L^2}\le C\|u'\|_{L^2}$ 对一切 $u\in H_0^1(0,L)$ 成立的最小常数 $C$ 是

- (x) $\dfrac{L}{\pi}$
- ( ) $\dfrac{L}{2\pi}$
- ( ) $L$
- ( ) $\dfrac{\pi}{L}$

### 解析
最佳常数满足 $C^{-2}=\inf\frac{\int u'^2}{\int u^2}=\lambda_1$，即 $-u''=\lambda u$、$u(0)=u(L)=0$ 的最小特征值 $\lambda_1=\frac{\pi^2}{L^2}$（特征函数 $\sin\frac{\pi x}{L}$）。所以 $C=\frac L\pi$。$\frac{L}{2\pi}$ 是周期、平均值为零情形的最佳常数（Wirtinger 不等式）；$\frac\pi L$ 量纲不对：常数应与长度成正比。

## [open] 难度4
设 $\Omega\subset\R^n$ 有界、连通、边界 $C^1$。利用 Rellich–Kondrachov 定理证明 Poincaré–Wirtinger 不等式：存在常数 $C$ 使 $\|u-u_\Omega\|_{L^2(\Omega)}\le C\|\nabla u\|_{L^2(\Omega)}$ 对一切 $u\in H^1(\Omega)$ 成立。

### 解析
反证。若不成立，则对每个 $k$ 存在 $u_k\in H^1(\Omega)$ 使 $\|u_k-(u_k)_\Omega\|_2>k\|\nabla u_k\|_2$。令

$$v_k=\frac{u_k-(u_k)_\Omega}{\|u_k-(u_k)_\Omega\|_2},$$

则 $(v_k)_\Omega=0$，$\|v_k\|_2=1$，$\|\nabla v_k\|_2<\frac1k$。

$\{v_k\}$ 在 $H^1(\Omega)$ 中有界。由 Rellich–Kondrachov 定理，存在子列（仍记作 $v_k$）在 $L^2(\Omega)$ 中强收敛到某个 $v$。于是 $\|v\|_2=1$，$v_\Omega=\lim(v_k)_\Omega=0$。

再看梯度：对 $\varphi\in C_c^\infty(\Omega)$，

$$\int_\Omega v\,\partial_i\varphi=\lim_k\int_\Omega v_k\,\partial_i\varphi=-\lim_k\int_\Omega\partial_iv_k\,\varphi=0,$$

因为 $\|\nabla v_k\|_2\to0$。所以 $v\in H^1(\Omega)$ 且 $\nabla v=0$。在连通开集上，弱梯度为零的函数几乎处处等于常数（与磨光核卷积后是梯度为零的光滑函数，局部为常数；再由连通性）。结合 $v_\Omega=0$ 得 $v=0$，与 $\|v\|_2=1$ 矛盾。

论证中三处用到假设：有界加 $C^1$ 边界保证紧嵌入；连通性保证“梯度为零 ⇒ 常数”；减去平均值排除非零常数。这种紧性反证法不给出常数 $C$ 的具体大小。
