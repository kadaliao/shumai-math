---
id: u-fa-spectral
summary: 谱是特征值的推广，分点谱、连续谱、剩余谱三类；自伴算子的谱在实轴上，紧自伴算子可以像对称矩阵那样对角化。
---

# 直觉

对 $n$ 阶矩阵 $A$，说“$\lambda$ 是特征值”和说“$\lambda I-A$ 不可逆”是一回事，因为有限维空间上单射和满射等价。到了无穷维，$\lambda I-T$ 可以是单射却不是满射，“不可逆”的方式多了起来，特征值只是其中一种。

看一个最简单的例子：$L^2[0,1]$ 上“乘以 $t$”的算子 $(Mx)(t)=t\,x(t)$。它有特征值吗？$t\,x(t)=\lambda x(t)$ 要求 $x$ 在 $t\ne\lambda$ 处全为零，这样的 $x$ 是零元素，所以一个特征值也没有。可是取 $\lambda=\frac12$，令 $x$ 集中在 $\frac12$ 附近宽度很小的一段上，$t$ 在那里几乎就是 $\frac12$，于是 $Mx\approx\frac12x$，想要多精确就有多精确。$\frac12$ 虽然不是特征值，却是“差一点就是”的特征值。$[0,1]$ 中每个数都是这样。

把 $\lambda I-T$ 不可逆的全部 $\lambda$ 收集起来，叫做 $T$ 的**谱**。这个词与物理里的光谱确实说的是一件事：氢原子发出的一条条分立的谱线对应特征值，电离后连成一片的光谱对应 $M$ 这样的连续谱。

谱理论最圆满的结果属于自伴算子，也就是对称矩阵在无穷维的化身。如果自伴算子同时还是紧的，它就能完全对角化：存在一组由特征向量组成的标准正交基，算子在每个基向量方向上只做伸缩。实对称矩阵的谱定理几乎一字不改地搬了过来。

# 讲解

谱总在**复数域**上讨论（实空间上的旋转连一个谱点都没有）。本篇中 $X$ 是非零的复 Banach 空间，$H$ 是非零的复 Hilbert 空间，内积对第一个变量线性、对第二个变量共轭线性。

## 谱及其三类划分

**定义** 设 $T\in\mathcal B(X)$。若 $\lambda I-T$ 是双射，称 $\lambda$ 属于**预解集** $\rho(T)$（这时逆算子自动有界，这是逆算子定理）。$\sigma(T)=\C\setminus\rho(T)$ 称为 $T$ 的**谱**。

谱点按 $\lambda I-T$ 失去可逆性的方式分成三类：

| $\lambda I-T$ 是单射吗 | 值域 $\operatorname{ran}(\lambda I-T)$ | $\lambda$ 属于 |
| --- | --- | --- |
| 不是 | 不论 | **点谱** $\sigma_p(T)$，即特征值 |
| 是 | 在 $X$ 中稠密，但不等于 $X$ | **连续谱** $\sigma_c(T)$ |
| 是 | 在 $X$ 中不稠密 | **剩余谱** $\sigma_r(T)$ |

三类互不相交，并起来是整个 $\sigma(T)$。有限维时后两类是空集，谱就是特征值的集合。

> **定理 1** 设 $T\in\mathcal B(X)$。则 $\sigma(T)$ 是 $\C$ 的非空有界闭集，并且 $\sigma(T)\subseteq\{|\lambda|\le\|T\|\}$。

**证明** 有界：若 $|\lambda|>\|T\|$，则 $\lambda I-T=\lambda\bigl(I-\frac T\lambda\bigr)$，$\bigl\|\frac T\lambda\bigr\|<1$，由 Neumann 级数可逆。闭：若 $\lambda_0\in\rho(T)$，记 $R=(\lambda_0I-T)^{-1}$，则 $\lambda I-T=(\lambda_0I-T)\bigl(I+(\lambda-\lambda_0)R\bigr)$，当 $|\lambda-\lambda_0|<\frac1{\|R\|}$ 时可逆，所以 $\rho(T)$ 是开集。非空要用复变函数的 Liouville 定理：假如谱是空集，$\lambda\mapsto f\bigl((\lambda I-T)^{-1}x\bigr)$（$f\in X^*$）就是在无穷远处趋于零的整函数，只能恒为零，由此推出 $(\lambda I-T)^{-1}=0$，矛盾。

**谱半径** $r(T)=\max\{|\lambda|:\lambda\in\sigma(T)\}$ 可以由算子范数算出：

$$r(T)=\lim_{n\to\infty}\|T^n\|^{1/n}\le\|T\|.$$

其中“$\le$”这一半很容易：当 $|\lambda|>\limsup\|T^n\|^{1/n}$ 时，由根值判别法 $\sum_n\frac{\|T^n\|}{|\lambda|^{n+1}}<\infty$，级数 $\sum_n\frac{T^n}{\lambda^{n+1}}$ 就给出 $\lambda I-T$ 的逆。另一半见研究生阶段的“Banach 代数与 Gelfand 理论”。

两件判定谱点类型时的常用工具：

- **用伴随算子看值域。** 对 $T\in\mathcal B(H)$，$\operatorname{ran}(\lambda I-T)^\perp=\ker(\bar\lambda I-T^*)$。所以 $\operatorname{ran}(\lambda I-T)$ 不稠密，当且仅当 $\bar\lambda$ 是 $T^*$ 的特征值。另外 $\lambda\in\sigma(T)$ 当且仅当 $\bar\lambda\in\sigma(T^*)$。
- **近似特征向量。** 若 $\lambda\in\sigma_p(T)\cup\sigma_c(T)$，则存在单位向量 $x_n$ 使 $\|(\lambda I-T)x_n\|\to0$。特征值的情形显然；连续谱的情形，若这样的 $x_n$ 不存在，就有 $c>0$ 使 $\|(\lambda I-T)x\|\ge c\|x\|$，值域因而是闭的，又稠密，只能是整个 $X$，矛盾。反过来，只要有这样的单位向量列，$\lambda$ 就一定在谱中。直觉里“差一点就是特征值”说的就是它。

## 有界自伴算子

设 $T\in\mathcal B(H)$，$T=T^*$，即 $\langle Tx,y\rangle=\langle x,Ty\rangle$ 对一切 $x,y$ 成立。这时 $\langle Tx,x\rangle=\langle x,Tx\rangle=\overline{\langle Tx,x\rangle}$ 总是实数。令

$$m=\inf_{\|x\|=1}\langle Tx,x\rangle,\qquad M=\sup_{\|x\|=1}\langle Tx,x\rangle.$$

> **定理 2** 设 $T$ 是有界自伴算子。则
> 1. $\sigma(T)\subseteq\R$；
> 2. 属于不同特征值的特征向量互相正交；
> 3. $\sigma_r(T)=\varnothing$；
> 4. $\|T\|=\sup_{\|x\|=1}|\langle Tx,x\rangle|$；
> 5. $\sigma(T)\subseteq[m,M]$，并且 $m,M\in\sigma(T)$。

**第 1 条的证明** 设 $\lambda=\alpha+i\beta$，$\beta\ne0$。展开

$$\|(\lambda I-T)x\|^2=\|(\alpha I-T)x\|^2+2\operatorname{Re}\langle(\alpha I-T)x,\,i\beta x\rangle+\beta^2\|x\|^2.$$

中间一项里 $\langle(\alpha I-T)x,i\beta x\rangle=-i\beta\langle(\alpha I-T)x,x\rangle$ 是纯虚数，实部为零，所以

$$\|(\lambda I-T)x\|\ge|\beta|\,\|x\|.$$

由此 $\lambda I-T$ 是单射，并且值域是闭的。把 $\lambda$ 换成 $\bar\lambda$，同样的估计说明 $\bar\lambda I-T$ 也是单射，于是 $\operatorname{ran}(\lambda I-T)^\perp=\ker(\bar\lambda I-T)=\{0\}$，值域稠密。又闭又稠密，值域就是 $H$，$\lambda\in\rho(T)$。

只证明“特征值是实数”是不够的，因为谱里可能根本没有特征值；上面的证明排除的是所有非实的谱点。

**第 2、3 条** 第 2 条与矩阵情形的证明相同。第 3 条：设 $\lambda\in\sigma(T)$，$\lambda$ 是实数。若值域不稠密，则 $\{0\}\ne\operatorname{ran}(\lambda I-T)^\perp=\ker(\lambda I-T)$，$\lambda$ 是特征值，属于点谱而不是剩余谱。

**第 4 条** 记右边为 $N$，$N\le\|T\|$ 由 Cauchy–Schwarz 不等式得到。反过来，用自伴性和平行四边形公式，

$$4\operatorname{Re}\langle Tx,y\rangle=\langle T(x+y),x+y\rangle-\langle T(x-y),x-y\rangle\le N\bigl(\|x+y\|^2+\|x-y\|^2\bigr)=2N\bigl(\|x\|^2+\|y\|^2\bigr).$$

取 $\|x\|=1$，$Tx\ne0$，$y=\frac{Tx}{\|Tx\|}$，得 $4\|Tx\|\le4N$。

**第 5 条** 若实数 $\lambda>M$，则 $\langle(\lambda I-T)x,x\rangle\ge(\lambda-M)\|x\|^2$，所以 $\|(\lambda I-T)x\|\ge(\lambda-M)\|x\|$，与第 1 条同样的论证给出 $\lambda\in\rho(T)$；$\lambda<m$ 同理。端点：$[x,y]=\langle(MI-T)x,y\rangle$ 满足内积的一切条件，只是 $[x,x]$ 可能为零而 $x\ne0$，Cauchy–Schwarz 不等式仍成立，由它得到 $\|(MI-T)x\|^2\le\|MI-T\|\,\langle(MI-T)x,x\rangle$。取单位向量 $x_n$ 使 $\langle Tx_n,x_n\rangle\to M$，右边趋于零，所以 $\|(MI-T)x_n\|\to0$，$M\in\sigma(T)$。对 $-T$ 用这个结论，就得到 $m\in\sigma(T)$。

## 紧算子的谱

对紧算子 $K$ 和 $\lambda\ne0$，$\lambda I-K=\lambda\bigl(I-\frac1\lambda K\bigr)$，Fredholm 理论说它是单射当且仅当是双射。翻译成谱的语言就是：

> **定理 3（Riesz–Schauder）** 设 $X$ 是无穷维 Banach 空间，$K$ 是 $X$ 上的紧算子。则
> 1. $0\in\sigma(K)$；
> 2. $\sigma(K)$ 中每个非零的 $\lambda$ 都是特征值，特征子空间有限维；
> 3. $\sigma(K)$ 至多可数，唯一可能的聚点是 $0$。

第 1 条是因为紧算子没有有界逆。所以紧算子的谱只有两种样子：$\{0\}$ 加上有限个特征值，或者 $\{0\}$ 加上一列趋于 $0$ 的特征值。$0$ 本身可以属于三类谱中的任何一类。

## 紧自伴算子的谱定理

> **定理 4（Hilbert–Schmidt）** 设 $T$ 是 Hilbert 空间 $H$ 上的紧自伴算子。则存在有限个或可数个标准正交的特征向量 $e_1,e_2,\dots$（$T=0$ 时一个也不需要），对应非零实特征值 $\lambda_1,\lambda_2,\dots$，$|\lambda_1|\ge|\lambda_2|\ge\cdots$（个数无限时 $\lambda_n\to0$），使得对一切 $x\in H$
>
> $$Tx=\sum_n\lambda_n\langle x,e_n\rangle e_n.$$
>
> 并且 $H=\ker T\oplus\overline{\operatorname{span}}\{e_n\}$。因此当 $H$ 可分时，再添上 $\ker T$ 的标准正交基，就得到 $H$ 的一组由 $T$ 的特征向量组成的标准正交基。

**证明** 设 $T\ne0$。

*第一步：$\|T\|$ 或 $-\|T\|$ 是特征值。* 由定理 2 第 4 条，存在单位向量 $x_n$ 使 $\langle Tx_n,x_n\rangle\to\lambda$，$|\lambda|=\|T\|$。于是

$$\|Tx_n-\lambda x_n\|^2=\|Tx_n\|^2-2\lambda\langle Tx_n,x_n\rangle+\lambda^2\le2\lambda^2-2\lambda\langle Tx_n,x_n\rangle\to0.$$

到这里只得到近似特征向量。现在用紧性：取子列使 $Tx_n\to y$，则 $\lambda x_n\to y$，$x_n\to\frac y\lambda$。极限 $e=\frac y\lambda$ 是单位向量，由 $T$ 连续 $Te=\lambda e$。

*第二步：逐个剥离。* 取 $\lambda_1=\lambda$，$e_1=e$，$H_1=\{e_1\}^\perp$。若 $x\perp e_1$，则 $\langle Tx,e_1\rangle=\langle x,Te_1\rangle=\lambda_1\langle x,e_1\rangle=0$，所以 $T$ 把 $H_1$ 映进 $H_1$，限制在 $H_1$ 上仍是紧自伴算子。对它重复第一步，得到 $e_2$，$|\lambda_2|=\|T|_{H_1}\|\le|\lambda_1|$。如此继续，若某一步限制后的算子是零，过程终止。否则得到无穷列，由于 $T$ 紧，$|\lambda_n|=\|Te_n\|\to0$。

*第三步：级数收敛到 $Tx$。* $x-\sum_{k\le n}\langle x,e_k\rangle e_k$ 与 $e_1,\dots,e_n$ 都正交，$T$ 在这个正交补上的范数是 $|\lambda_{n+1}|$，所以

$$\Bigl\|Tx-\sum_{k\le n}\lambda_k\langle x,e_k\rangle e_k\Bigr\|\le|\lambda_{n+1}|\,\|x\|\to0.$$

由此还看出：与所有 $e_n$ 正交的 $x$ 满足 $Tx=0$；反过来 $Tx=0$ 时 $\lambda_n\langle x,e_n\rangle=\langle Tx,e_n\rangle=0$。所以 $\ker T=\{e_n\}^\perp$，正交分解成立。

最后一个估计说的其实更多：前 $n$ 项之和是有限秩算子，与 $T$ 按算子范数相差 $|\lambda_{n+1}|$。

**怎么用。** 有了特征展开，关于 $T$ 的问题化为逐个坐标的数的问题。例如 $\lambda\ne0$ 且不是特征值时，方程 $\lambda x-Tx=y$ 的解是

$$x=\frac1\lambda\Bigl(y+\sum_n\frac{\lambda_n}{\lambda-\lambda_n}\langle y,e_n\rangle e_n\Bigr).$$

对称核 $k(t,s)=\overline{k(s,t)}$ 的 $L^2$ 积分算子是紧自伴算子，定理直接适用。许多常微分方程边值问题的解算子正是这种积分算子，并且是单射（$\ker T=\{0\}$），所以它的特征函数系规范化以后就是 $L^2$ 的标准正交基。两端固定的弦 $-u''=f$，$u(0)=u(1)=0$ 给出正弦函数系；Legendre 多项式也可以这样得到，只是相应的微分算子有特征值 $0$，并且在区间端点退化，要先加上一个常数再求逆。

**去掉“紧”以后。** 有界自伴算子可以一个特征向量都没有，$L^2[0,1]$ 上乘以 $t$ 的算子就是例子（见例 1），级数形式的谱定理不再成立。正确的推广是：每个自伴算子都酉等价于某个 $L^2$ 空间上的乘法算子，或者说求和要换成关于“谱测度”的积分。这是研究生阶段“无界算子与谱定理”的内容。

# 例题

## 例 1：乘法算子的谱

在 $L^2[0,1]$ 上令 $(Mx)(t)=t\,x(t)$。求 $\sigma(M)$，并确定每个谱点的类型。

### 解

$M$ 有界，$\|M\|\le1$；乘子 $t$ 是实数，所以 $\langle Mx,y\rangle=\int_0^1t\,x\,\bar y=\langle x,My\rangle$，$M$ 自伴。

**$\lambda\notin[0,1]$ 时在预解集中。** $\lambda I-M$ 是乘以 $\lambda-t$。$|\lambda-t|\ge d=\operatorname{dist}(\lambda,[0,1])>0$，乘以 $\frac1{\lambda-t}$ 是有界算子，就是它的逆。

**$\lambda\in[0,1]$ 时是谱点，并且属于连续谱。**

- 单射：$(\lambda-t)x(t)=0$ a.e. 推出 $x=0$ a.e.，因为 $\lambda-t$ 只在一个点为零。所以 $\lambda$ 不是特征值。
- 不满：若常值函数 $1=(\lambda-t)x(t)$，则 $x(t)=\frac1{\lambda-t}$，它在 $\lambda$ 附近的平方像 $\frac1{(\lambda-t)^2}$，不可积，$x\notin L^2[0,1]$。
- 值域稠密：任取 $y\in L^2[0,1]$，把它在 $|t-\lambda|<\frac1n$ 上改成零，得到 $y_n$。$x_n=\frac{y_n}{\lambda-t}$ 属于 $L^2$，所以 $y_n$ 在值域中；由控制收敛定理 $\|y_n-y\|\to0$。

**结论。** $\sigma(M)=\sigma_c(M)=[0,1]$，$\sigma_p(M)=\sigma_r(M)=\varnothing$。

**验证近似特征向量。** 取 $\lambda=\frac12$，$x_n=\sqrt{\frac n2}\,\mathbf 1_{[\frac12-\frac1n,\frac12+\frac1n]}$（$n\ge2$），$\|x_n\|=1$，而

$$\Bigl\|\Bigl(\frac12I-M\Bigr)x_n\Bigr\|^2=\frac n2\int_{-1/n}^{1/n}u^2\,\dd u=\frac n2\cdot\frac2{3n^3}=\frac1{3n^2}\to0.$$

一般地，在 $L^2[0,1]$ 上乘以 $[0,1]$ 上的连续函数 $\varphi$，所得算子的谱是 $\varphi$ 的值域；$\lambda$ 是特征值当且仅当集合 $\{t:\varphi(t)=\lambda\}$ 的测度为正。

## 例 2：移位算子的谱

在 $\ell^2$ 上，$S(x_1,x_2,\dots)=(0,x_1,x_2,\dots)$ 是右移，$L(x_1,x_2,\dots)=(x_2,x_3,\dots)$ 是左移。求 $\sigma(S)$、$\sigma(L)$ 及各点的类型。

### 解

$L=S^*$，$S=L^*$，$\|S\|=\|L\|=1$，所以两个谱都含于闭圆盘 $|\lambda|\le1$。

**$L$ 的特征值。** $Lx=\lambda x$ 即 $x_{n+1}=\lambda x_n$，所以 $x=x_1(1,\lambda,\lambda^2,\dots)$。它在 $\ell^2$ 中且非零，当且仅当 $|\lambda|<1$。故 $\sigma_p(L)=\{|\lambda|<1\}$。谱是闭集，所以 $\sigma(L)$ 是整个闭圆盘。

**$S$ 没有特征值。** $Sx=\lambda x$ 即 $0=\lambda x_1$，$x_n=\lambda x_{n+1}$。$\lambda=0$ 时各 $x_n=0$；$\lambda\ne0$ 时 $x_1=0$，依次推出 $x_2=x_3=\cdots=0$。

**用伴随确定其余类型。** 由 $\lambda\in\sigma(S)\Leftrightarrow\bar\lambda\in\sigma(L)$，$\sigma(S)$ 也是闭圆盘。

- $|\lambda|<1$：$\bar\lambda$ 是 $S^*=L$ 的特征值，$\operatorname{ran}(\lambda I-S)$ 不稠密，$\lambda\in\sigma_r(S)$。
- $|\lambda|=1$：$\bar\lambda$ 不是 $L$ 的特征值，$\operatorname{ran}(\lambda I-S)$ 稠密，$\lambda\in\sigma_c(S)$。
- $L$ 在 $|\lambda|=1$ 处：$\lambda$ 不是 $L$ 的特征值，$\bar\lambda$ 不是 $L^*=S$ 的特征值，所以 $\lambda\in\sigma_c(L)$。

| 算子 | $\sigma_p$ | $\sigma_c$ | $\sigma_r$ |
| --- | --- | --- | --- |
| 左移 $L$ | $\lvert\lambda\rvert<1$ | $\lvert\lambda\rvert=1$ | 空 |
| 右移 $S$ | 空 | $\lvert\lambda\rvert=1$ | $\lvert\lambda\rvert<1$ |

$S$ 与 $L$ 的谱相同，类型却不同：开圆盘里的点，对 $L$ 是特征值，对 $S$ 是剩余谱。两者都不是自伴的，谱也确实不在实轴上。

## 例 3：Volterra 算子的谱与范数

在 $L^2[0,1]$ 上令 $(Vx)(t)=\int_0^tx(s)\,\dd s$。（1）求 $\sigma(V)$ 并确定谱点的类型；（2）求 $\|V\|$。

### 解

**（1）** $V$ 是以 $k(t,s)=\mathbf 1_{\{s\le t\}}$ 为核的积分算子，$k\in L^2([0,1]^2)$，所以 $V$ 是紧算子。由定理 3，$0\in\sigma(V)$，非零谱点只能是特征值。

*没有非零特征值。* 设 $Vx=\lambda x$，$\lambda\ne0$。$Vx$ 是连续函数，所以 $x=\frac1\lambda Vx$ 可取为连续函数，于是 $Vx$ 可导，$x$ 也可导：$\lambda x'=x$，且 $x(0)=\frac1\lambda(Vx)(0)=0$。解得 $x(t)=x(0)e^{t/\lambda}=0$。

所以 $\sigma(V)=\{0\}$。

*$0$ 的类型。* 若 $Vx=0$，则 $\int_0^tx=0$ 对一切 $t$ 成立，$x=0$ a.e.，$V$ 是单射。值域包含一切满足 $y(0)=0$ 的连续可微函数（$y=Vy'$），它们在 $L^2[0,1]$ 中稠密；值域中的函数都连续，所以不等于全空间。故 $0\in\sigma_c(V)$。

**（2）** 谱里只有 $0$，但 $V\ne0$，可见一般算子的范数不能从谱读出来。对自伴算子却可以，所以转而研究 $V^*V$：

$$\|V\|^2=\sup_{\|x\|=1}\langle Vx,Vx\rangle=\sup_{\|x\|=1}\langle V^*Vx,x\rangle=\|V^*V\|,$$

$V^*V$ 是紧自伴算子，且 $\langle V^*Vx,x\rangle\ge0$，所以 $\|V^*V\|$ 就是它的最大特征值。

*写出 $V^*V$。* 伴随的核是 $\overline{k(s,t)}$，即 $(V^*x)(t)=\int_t^1x(s)\,\dd s$。令 $y=V^*Vx$，则

$$y(t)=\int_t^1(Vx)(s)\,\dd s,\qquad y'(t)=-(Vx)(t),\qquad y''(t)=-x(t),$$

边界条件是 $y(1)=0$，$y'(0)=0$。

*求特征值。* $V^*Vx=\mu x$。$\mu=0$ 时 $\|Vx\|^2=0$，$x=0$，所以 $\mu>0$。这时 $x=\frac y\mu$ 连续，上面的求导都是合法的，代入得 $\mu x''=-x$，$x'(0)=0$，$x(1)=0$。由 $x'(0)=0$ 得 $x=C\cos\omega t$，$\omega=\frac1{\sqrt\mu}$；由 $x(1)=0$ 得 $\cos\omega=0$，$\omega=\bigl(n-\frac12\bigr)\pi$。所以

$$\mu_n=\frac{4}{(2n-1)^2\pi^2},\qquad n=1,2,\dots$$

最大的是 $\mu_1=\frac4{\pi^2}$，因此

$$\|V\|=\sqrt{\mu_1}=\frac2\pi\approx0.637.$$

在 $x(t)=\cos\frac{\pi t}2$ 处取到。验证：$Vx=\frac2\pi\sin\frac{\pi t}2$，而 $\int_0^1\cos^2\frac{\pi t}2\,\dd t=\int_0^1\sin^2\frac{\pi t}2\,\dd t=\frac12$，$\frac{\|Vx\|}{\|x\|}=\frac2\pi$。

# 易错点

- 把谱等同于特征值的集合。无穷维时谱可以完全没有特征值（乘以 $t$ 的算子），甚至对紧算子，$0$ 也可能不是特征值（Volterra 算子）。
- 只证明特征值是实数，就说自伴算子的谱在实轴上。谱里还有连续谱，要用 $\|(\lambda I-T)x\|\ge|\operatorname{Im}\lambda|\,\|x\|$。
- 以为 $\|T\|=\max\{|\lambda|:\lambda\in\sigma(T)\}$ 总成立。它对自伴算子成立，一般只有 $\ge$；Volterra 算子的谱是 $\{0\}$，范数是 $\frac2\pi$。
- 取伴随时忘了共轭。是 $\operatorname{ran}(\lambda I-T)^\perp=\ker(\bar\lambda I-T^*)$，不是 $\ker(\lambda I-T^*)$。
- 对非紧的自伴算子使用 $Tx=\sum\lambda_n\langle x,e_n\rangle e_n$。没有紧性，近似特征向量未必有收敛子列，特征向量可能不存在。
- 判定连续谱时不检查稠密性。“单射而非满射”可能是连续谱，也可能是剩余谱。

# 题库

## [tf] 难度1
设 $T$ 是有限维非零复空间上的线性算子，则 $\sigma(T)$ 恰好是 $T$ 的特征值全体。

= 对

### 解析
有限维空间到自身的线性算子，单射等价于满射。$\lambda I-T$ 不是双射，当且仅当它不是单射，即 $\lambda$ 是特征值。连续谱和剩余谱只在无穷维空间中出现。

## [choice] 难度2
在 $L^2[0,1]$ 上令 $(Tx)(t)=(t^2+1)\,x(t)$。则 $\sigma(T)$ 是

- ( ) $\{1,2\}$
- ( ) $[0,1]$
- (x) $[1,2]$
- ( ) 空集，因为 $T$ 没有特征值

### 解析
乘以连续函数 $\varphi$ 的算子，谱是 $\varphi$ 的值域。$t^2+1$ 在 $[0,1]$ 上取遍 $[1,2]$。$\lambda\in[1,2]$ 时 $\frac1{\lambda-t^2-1}$ 在某点附近平方不可积，$\lambda I-T$ 不是满射。$T$ 确实没有特征值，但谱不等于特征值的集合；有界算子的谱永远非空。$\{1,2\}$ 只取了端点。

## [fill] 难度2
设 $L$ 是 $\ell^2$ 上的左移算子。$x\in\ell^2$ 满足 $Lx=\frac12x$，且 $x_1=1$，则 $\|x\|^2=$ ____

= 4/3

### 解析
$x_{n+1}=\frac12x_n$，所以 $x=\bigl(1,\frac12,\frac14,\dots\bigr)$，$\|x\|^2=\sum_{k\ge0}\frac1{4^k}=\frac1{1-\frac14}=\frac43$。

## [tf] 难度2
非零复 Hilbert 空间上的有界自伴算子至少有一个特征值。

= 错

### 解析
$L^2[0,1]$ 上乘以 $t$ 的算子有界自伴，却没有特征值：$(\lambda-t)x(t)=0$ a.e. 推出 $x=0$。它的谱是 $[0,1]$，全是连续谱。加上“紧”的条件，结论才成立。

## [multi] 难度3
设 $T$ 是复 Hilbert 空间 $H\ne\{0\}$ 上的有界自伴算子。下列结论中必然成立的有

- (x) $\sigma(T)\subseteq\R$
- (x) $T$ 没有剩余谱
- ( ) $\sigma(T)$ 的每个点都是特征值
- (x) $\|T\|=\sup_{\|x\|=1}|\langle Tx,x\rangle|$
- ( ) $0\in\sigma(T)$

### 解析
谱在实轴上、无剩余谱、范数由二次型给出，都是定理 2 的内容。“每个谱点都是特征值”不对，乘以 $t$ 的算子是反例。“$0\in\sigma(T)$”也不对：$T=I$ 时 $\sigma(T)=\{1\}$；它对无穷维空间上的**紧**算子才成立。

## [multi] 难度3
下列集合中，可以是某个无穷维 Banach 空间上紧算子的谱的有

- (x) $\{0\}$
- ( ) $\{1,\frac12,\frac13,\dots\}$
- (x) $\{0\}\cup\{1,\frac12,\frac13,\dots\}$
- ( ) $[0,1]$
- (x) $\{0,1,2\}$

### 解析
无穷维空间上紧算子的谱必含 $0$，至多可数，聚点只可能是 $0$。$\{0\}$ 如 Volterra 算子；$\{0\}\cup\{\frac1n\}$ 如对角算子 $x\mapsto\bigl(\frac{x_n}n\bigr)$；$\{0,1,2\}$ 如 $\ell^2$ 上的 $x\mapsto(x_1,2x_2,0,0,\dots)$。$\{\frac1n\}$ 不含 $0$，也不是闭集。$[0,1]$ 不可数。

## [fill] 难度3
在 $L^2[-1,1]$ 上令 $(Tx)(t)=\int_{-1}^1(1+ts)\,x(s)\,\dd s$。$T$ 的全部非零特征值之和为 ____

= 8/3

### 解析
值域含于 $\operatorname{span}\{1,t\}$，非零特征值的特征函数形如 $a+bt$。$T(1)=\int_{-1}^1(1+ts)\,\dd s=2$，$T(t)=\int_{-1}^1(s+ts^2)\,\dd s=\frac23t$。所以非零特征值是 $2$ 和 $\frac23$，和为 $\frac83$。它等于 $\int_{-1}^1k(t,t)\,\dd t=\int_{-1}^1(1+t^2)\,\dd t$，与矩阵的“特征值之和等于对角线之和”类似。

## [fill] 难度3
在 $L^2[0,1]$ 上令 $(Tx)(t)=\varphi(t)x(t)$，其中 $\varphi(t)=\left|t-\frac14\right|+\left|t-\frac34\right|$。$T$ 恰有一个特征值，它是 ____

= 1/2

### 解析
$\lambda$ 是特征值当且仅当 $\{t:\varphi(t)=\lambda\}$ 的测度为正。$\frac14\le t\le\frac34$ 时 $\varphi(t)=\bigl(t-\frac14\bigr)+\bigl(\frac34-t\bigr)=\frac12$ 是常数；在这段之外 $\varphi$ 是严格单调的一次函数（$t<\frac14$ 时为 $1-2t$，$t>\frac34$ 时为 $2t-1$），每个值只取一次。所以唯一的特征值是 $\frac12$，特征子空间由在 $\bigl[\frac14,\frac34\bigr]$ 之外为零的函数组成，是无穷维的。谱是 $\varphi$ 的值域 $\bigl[\frac12,1\bigr]$。

## [tf] 难度3
若 $\lambda\in\sigma_c(T)$，则存在单位向量列 $(x_n)$，使 $\|Tx_n-\lambda x_n\|\to0$。

= 对

### 解析
否则存在 $c>0$ 使 $\|(\lambda I-T)x\|\ge c\|x\|$ 对一切 $x$ 成立，于是 $\operatorname{ran}(\lambda I-T)$ 是闭的。连续谱的定义说值域稠密，又闭又稠密就是全空间，$\lambda I-T$ 成为双射，与 $\lambda\in\sigma(T)$ 矛盾。这样的 $x_n$ 是“近似特征向量”。

## [choice] 难度4
把 Volterra 算子 $(Vx)(t)=\int_0^tx(s)\,\dd s$ 看作 $C[0,1]$（最大值范数）上的算子。则 $\lambda=0$ 属于 $V$ 的

- ( ) 预解集
- ( ) 点谱
- ( ) 连续谱
- (x) 剩余谱

### 解析
$Vx=0$ 求导得 $x=0$，所以 $V$ 是单射，$0$ 不是特征值。值域中的函数都满足 $y(0)=0$，而 $y\mapsto y(0)$ 在最大值范数下连续，所以值域的闭包也含于 $\{y:y(0)=0\}$，不含常值函数 $1$，值域不稠密，是剩余谱。在 $L^2[0,1]$ 上值域却是稠密的（单点的值不起作用），$0$ 属于连续谱。同一个公式，空间换了，谱点的类型也会变。

## [choice] 难度4
在 $L^2[0,1]$ 上令 $(Kx)(t)=\int_0^1\min(t,s)\,x(s)\,\dd s$。它的最大特征值是

- (x) $\dfrac4{\pi^2}$
- ( ) $\dfrac1{\pi^2}$
- ( ) $\dfrac2\pi$
- ( ) $1$

### 解析
设 $Kx=\mu x$，$\mu\ne0$。$(Kx)(t)=\int_0^ts\,x(s)\,\dd s+t\int_t^1x(s)\,\dd s$，求导得 $(Kx)'(t)=\int_t^1x(s)\,\dd s$，$(Kx)''=-x$。所以 $\mu x''=-x$，边界条件 $x(0)=0$，$x'(1)=0$，解为 $x=\sin\omega t$，$\cos\omega=0$，$\omega=\bigl(n-\frac12\bigr)\pi$，$\mu_n=\frac4{(2n-1)^2\pi^2}$，最大的是 $\frac4{\pi^2}$。$\frac1{\pi^2}$ 是误用了边界条件 $x(0)=x(1)=0$。$\frac2\pi$ 是 $\sqrt{\mu_1}$。答案不可能是 $1$：$\|K\|\le\|\min(t,s)\|_{L^2}=\frac1{\sqrt6}<1$。

## [open] 难度4
设 $U$ 是复 Hilbert 空间 $H\ne\{0\}$ 上的酉算子，即 $U$ 可逆且 $U^{-1}=U^*$。证明 $\sigma(U)\subseteq\{\lambda:|\lambda|=1\}$。

### 解析
**范数。** $\|Ux\|^2=\langle Ux,Ux\rangle=\langle U^*Ux,x\rangle=\|x\|^2$，所以 $\|U\|=1$。同理 $\|U^{-1}\|=\|U^*\|=1$。

**$|\lambda|>1$。** $|\lambda|>\|U\|$，由定理 1，$\lambda\in\rho(U)$。

**$|\lambda|<1$。** 把 $U$ 提出来：

$$\lambda I-U=-U\bigl(I-\lambda U^{-1}\bigr).$$

$\|\lambda U^{-1}\|=|\lambda|<1$，由 Neumann 级数 $I-\lambda U^{-1}$ 可逆，$U$ 也可逆，所以乘积可逆，$\lambda\in\rho(U)$。

于是谱点只能满足 $|\lambda|=1$。对照数的情形：自伴算子好比实数，酉算子好比模为 $1$ 的复数。

注意右移算子 $S$ 也满足 $\|Sx\|=\|x\|$，但它不可逆，不是酉算子，它的谱是整个闭圆盘。

## [open] 难度5
设 $T$ 是可分复 Hilbert 空间 $H$ 上的紧自伴算子，且对一切 $x$ 有 $\langle Tx,x\rangle\ge0$。

（1）证明 $T$ 的特征值都是非负实数。

（2）证明存在紧自伴算子 $B$，满足 $\langle Bx,x\rangle\ge0$ 对一切 $x$ 成立，并且 $B^2=T$。

### 解析
**（1）** 设 $Tx=\lambda x$，$\|x\|=1$，则 $\lambda=\lambda\langle x,x\rangle=\langle Tx,x\rangle\ge0$。

**（2）** 由谱定理，$Tx=\sum_n\lambda_n\langle x,e_n\rangle e_n$，$(e_n)$ 是标准正交列，$\lambda_n>0$，个数无限时 $\lambda_n\to0$。矩阵开平方的办法是对特征值开平方，照搬过来，令

$$Bx=\sum_n\sqrt{\lambda_n}\,\langle x,e_n\rangle e_n.$$

*有定义且有界。* $\sum_n\lambda_n|\langle x,e_n\rangle|^2\le\lambda_{\max}\|x\|^2$（Bessel 不等式），级数在 $H$ 中收敛，$\|B\|\le\sqrt{\lambda_{\max}}$。

*紧。* 只有有限个特征值时 $B$ 是有限秩算子。否则设 $B_N$ 是前 $N$ 项之和，它是有限秩的，$\|B-B_N\|\le\sup_{n>N}\sqrt{\lambda_n}\to0$，紧算子按算子范数的极限仍是紧算子。

*自伴、非负。* $\sqrt{\lambda_n}$ 是实数，所以

$$\langle Bx,y\rangle=\sum_n\sqrt{\lambda_n}\,\langle x,e_n\rangle\overline{\langle y,e_n\rangle}=\langle x,By\rangle,\qquad\langle Bx,x\rangle=\sum_n\sqrt{\lambda_n}\,|\langle x,e_n\rangle|^2\ge0.$$

*平方等于 $T$。* $Be_n=\sqrt{\lambda_n}\,e_n$，由 $B$ 连续，

$$B^2x=\sum_n\sqrt{\lambda_n}\,\langle x,e_n\rangle Be_n=\sum_n\lambda_n\langle x,e_n\rangle e_n=Tx.$$

同样的办法可以对 $\sigma(T)\cup\{0\}$ 上的连续函数 $f$ 定义 $f(T)=\sum_nf(\lambda_n)\langle\cdot,e_n\rangle e_n+f(0)P$（$P$ 是到 $\ker T$ 的正交投影），这就是紧自伴算子的函数演算。
