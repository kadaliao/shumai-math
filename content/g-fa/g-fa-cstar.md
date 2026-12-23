---
id: g-fa-cstar
summary: 满足 $\|a^*a\|=\|a\|^2$ 的对合 Banach 代数：交换时是 $C(X)$，一般时是算子代数。
---

# 直觉

Banach 代数的 Gelfand 变换会丢信息：$\|\hat a\|_\infty$ 只等于谱半径，拟幂零元全被送到 $0$。可是有两类代数没有这个毛病。在 $C(X)$ 里范数就是谱半径；在 $B(H)$ 里，自伴算子的范数也等于谱半径。这两类代数有一个共同点：除了加法和乘法，还有一个“取共轭”的运算（函数的复共轭、算子的伴随），并且范数与它之间满足 $\|a^*a\|=\|a\|^2$。把这一条等式当作公理，就得到 C\*-代数。

这条公理看上去只是技术条件，后果却很重。范数被代数结构完全决定：$\|a\|^2$ 等于 $a^*a$ 的谱半径，所以一个 \*-代数上至多有一个 C\*-范数，\*-同态自动连续。交换的 C\*-代数恰好是各个 $C(X)$，于是“紧 Hausdorff 空间”与“交换含幺 C\*-代数”成了同一件事的两种说法；非交换的 C\*-代数可以看成“非交换空间上的连续函数代数”。

对正规元还能做一件线性代数里很熟悉的事。正规矩阵可以酉对角化，$a=U\,\mathrm{diag}(\lambda_1,\dots,\lambda_n)\,U^*$，于是对任意函数 $f$ 可以定义 $f(a)=U\,\mathrm{diag}(f(\lambda_1),\dots,f(\lambda_n))\,U^*$：开平方、取绝对值、取正部都有了意义。在 C\*-代数里没有基也没有对角化，但连续函数演算给出同样的结论：对正规元 $a$ 和 $\sigma(a)$ 上的任意连续函数 $f$，$f(a)$ 有唯一合理的定义。最后，GNS 构造说明抽象的 C\*-代数并不抽象：每一个都能具体地实现为某个 Hilbert 空间上的一族有界算子。

# 讲解

本篇中 Hilbert 空间的内积 $\langle\xi,\eta\rangle$ 约定对第一个变量线性。

## 定义与例子

**\*-代数**是带有对合 $a\mapsto a^*$ 的复代数：对合共轭线性，且 $(ab)^*=b^*a^*$，$a^{**}=a$。**C\*-代数**是带对合的 Banach 代数 $A$，满足 **C\*-恒等式**

$$\|a^*a\|=\|a\|^2\qquad(a\in A).$$

由 $\|a\|^2=\|a^*a\|\le\|a^*\|\|a\|$ 得 $\|a\|\le\|a^*\|$，再对 $a^*$ 用一次，得到 $\|a^*\|=\|a\|$。

| 例子 | 对合 | 说明 |
| --- | --- | --- |
| $C(X)$，$X$ 紧 Hausdorff | 复共轭 | 交换、含幺 |
| $C_0(X)$，$X$ 局部紧 Hausdorff | 复共轭 | 交换；$X$ 非紧时不含幺 |
| $B(H)$，特别地 $M_n(\C)$ | 伴随算子 | $\|T^*T\|=\|T\|^2$ 是 Hilbert 空间的基本事实 |
| 紧算子全体 $K(H)$ | 伴随算子 | $B(H)$ 的闭理想；$\dim H=\infty$ 时不含幺 |
| $B(H)$ 的任何按范数闭的 \*-子代数 | 伴随算子 | 后面会看到，这已经是全部例子 |

反例：$\ell^1(\Z)$ 配上 $(a^*)_n=\overline{a_{-n}}$ 是对合等距的 Banach \*-代数，但不是 C\*-代数。取 $a=\delta_0+\delta_1-\delta_2$，算得 $a^**a=3\delta_0-\delta_2-\delta_{-2}$，范数是 $5$，而 $\|a\|^2=9$。

几类特殊元素：**自伴**（$a=a^*$）、**正规**（$a^*a=aa^*$）、**酉**（$u^*u=uu^*=1$）、**投影**（$p=p^*=p^2$）。每个元素可唯一写成 $a=x+iy$，其中 $x=\frac{a+a^*}{2}$、$y=\frac{a-a^*}{2i}$ 自伴。下面除特别说明外，C\*-代数都含幺。

## 范数由代数结构决定

**命题 1** 设 $A$ 是含幺 C\*-代数。

1. 若 $a$ 正规，则 $r(a)=\|a\|$。
2. 对任意 $a$，$\|a\|=\sqrt{r(a^*a)}$。
3. 自伴元的谱含于 $\R$，酉元的谱含于单位圆周 $\mathbb T$。
4. C\*-代数之间保持单位元的 \*-同态 $\pi:A\to B$ 自动满足 $\|\pi(a)\|\le\|a\|$。

证明梗概：(1) 若 $a$ 自伴，$\|a^2\|=\|a^*a\|=\|a\|^2$，归纳得 $\|a^{2^k}\|=\|a\|^{2^k}$，由谱半径公式 $r(a)=\|a\|$。若 $a$ 正规，$\|a^2\|^2=\|(a^2)^*a^2\|=\|(a^*a)^2\|=\|a^*a\|^2=\|a\|^4$，同样归纳。(2) $a^*a$ 自伴，所以 $r(a^*a)=\|a^*a\|=\|a\|^2$。(3) 设 $a$ 自伴，$\alpha+i\beta\in\sigma(a)$。对实数 $t$，$\alpha+i(\beta+t)\in\sigma(a+it)$，于是

$$\alpha^2+(\beta+t)^2\le\|a+it\|^2=\|(a-it)(a+it)\|=\|a^2+t^2\|\le\|a\|^2+t^2,$$

即 $\alpha^2+\beta^2+2\beta t\le\|a\|^2$ 对一切实数 $t$ 成立，只能 $\beta=0$。酉元满足 $\|u\|=\|u^{-1}\|=1$，所以 $\sigma(u)$ 与 $\sigma(u^{-1})=\sigma(u)^{-1}$ 都在闭单位圆盘里。(4) 同态把可逆元映成可逆元，故 $\sigma(\pi(b))\subset\sigma(b)$，于是 $\|\pi(a)\|^2=r(\pi(a^*a))\le r(a^*a)=\|a\|^2$。

第 2 条说明：C\*-范数完全由“哪些元素可逆”决定，同一个 \*-代数上不会有两个不同的 C\*-范数。

**谱不依赖于子代数。** 设 $B\subset A$ 是含有 $A$ 的单位元的 C\*-子代数，$b\in B$，则 $\sigma_B(b)=\sigma_A(b)$。这与一般 Banach 代数的情形（圆盘代数里谱会变大）形成对照，是下面函数演算能够成立的前提。

## 交换情形：Gelfand–Naimark 定理

**定理 2（交换 Gelfand–Naimark）** 设 $A$ 是交换的含幺 C\*-代数，$\Delta(A)$ 是它的特征标空间。则 Gelfand 变换

$$\Gamma:A\to C(\Delta(A)),\qquad \hat a(\varphi)=\varphi(a)$$

是等距的 \*-同构。

证明分三步。

- 保持对合。对自伴元 $x$，$\varphi(x)\in\sigma(x)\subset\R$；把 $a$ 写成 $x+iy$ 即得 $\varphi(a^*)=\overline{\varphi(a)}$。
- 等距。交换代数里每个元素都正规，所以 $\|\hat a\|_\infty=r(a)=\|a\|$。
- 满射。像集是 $C(\Delta(A))$ 的闭 \*-子代数（等距像完备），含常数，并且分离点（两个不同的特征标总在某个 $a$ 上取值不同）。由 Stone–Weierstrass 定理，它是全部 $C(\Delta(A))$。

于是每个交换含幺 C\*-代数都是某个紧 Hausdorff 空间上的连续函数代数，而且空间在同胚意义下唯一。拓扑概念可以逐条翻译成代数概念：

| 空间 $X$ | 代数 $C(X)$ |
| --- | --- |
| 点 | 特征标（极大理想） |
| 连续映射 $X\to Y$ | 保单位元的 \*-同态 $C(Y)\to C(X)$ |
| 闭子集 $F$ | 闭理想 $\{f:f\vert_F=0\}$，商代数同构于 $C(F)$ |
| $X$ 连通 | 除 $0$、$1$ 外没有投影 |
| 概率 Radon 测度 | 态 |
| 非紧的局部紧空间 | 不含幺的代数 $C_0(X)$ |

把右边一列里的“交换”二字去掉，就是“非交换拓扑”的出发点。

## 连续函数演算

**定理 3** 设 $a$ 是含幺 C\*-代数 $A$ 中的正规元，$C^*(a,1)$ 是由 $a$ 与 $1$ 生成的 C\*-子代数。存在唯一的保单位元 \*-同态

$$\Phi_a:C(\sigma(a))\to A,\qquad \Phi_a(\mathrm{id})=a,$$

其中 $\mathrm{id}(z)=z$。记 $f(a)=\Phi_a(f)$，则

1. $\Phi_a$ 是等距的，像集恰为 $C^*(a,1)$，即 $\|f(a)\|=\max_{\lambda\in\sigma(a)}|f(\lambda)|$；
2. （谱映射）$\sigma(f(a))=f(\sigma(a))$；
3. （复合）若 $g$ 在 $f(\sigma(a))$ 上连续，则 $g(f(a))=(g\circ f)(a)$；
4. 对多项式 $p(z,\bar z)$，$p(a)$ 就是把 $z$、$\bar z$ 换成 $a$、$a^*$。

证明梗概：$a$ 正规，所以 $B=C^*(a,1)$ 交换。映射 $\Delta(B)\to\sigma(a)$，$\varphi\mapsto\varphi(a)$ 连续，是满射（Gelfand 理论，加上谱不依赖于子代数），也是单射（$\varphi$ 在 $a$、$a^*$ 的多项式上的取值由 $\varphi(a)$ 决定，而这些多项式在 $B$ 中稠密）。紧空间到 Hausdorff 空间的连续双射是同胚，于是 $B\cong C(\Delta(B))\cong C(\sigma(a))$，取这个同构的逆就是 $\Phi_a$。唯一性来自 Stone–Weierstrass 定理：$z$、$\bar z$ 的多项式在 $C(\sigma(a))$ 中稠密，而 \*-同态连续。

函数演算最常见的用途：

- **正元。** 称 $a$ 为正元（记 $a\ge0$），如果 $a$ 自伴且 $\sigma(a)\subset[0,\infty)$。正元有唯一的正平方根 $a^{1/2}$。下列三条等价：(i) $a\ge0$；(ii) $a=b^2$，$b$ 自伴；(iii) $a=c^*c$，$c\in A$。其中 (iii)$\Rightarrow$(i) 是真正的定理。正元全体 $A_+$ 是闭凸锥，且 $A_+\cap(-A_+)=\{0\}$；由此定义自伴元之间的偏序 $a\le b\iff b-a\ge0$。若 $a\le b$，则对任意 $c$ 有 $c^*ac\le c^*bc$。
- **正负部与绝对值。** 自伴元可写成 $a=a_+-a_-$，其中 $a_\pm\ge0$ 且 $a_+a_-=0$（对 $t_\pm=\max(\pm t,0)$ 用函数演算）。对任意元素定义 $|a|=(a^*a)^{1/2}$。
- **酉元张成整个代数。** 若 $a$ 自伴且 $\|a\|\le1$，则 $u=a+i(1-a^2)^{1/2}$ 是酉元，且 $a=\frac{u+u^*}{2}$。所以每个元素都是四个酉元的线性组合。
- **单同态必等距。** 设 $\pi:A\to B$ 是单的 \*-同态。若有 $a$ 使 $\|\pi(a)\|<\|a\|$，换成 $a^*a$ 后可设 $a\ge0$，此时 $\|a\|\in\sigma(a)$ 而 $\|a\|\notin\sigma(\pi(a))$。取 $[0,\|a\|]$ 上的连续函数 $f$，在 $[0,\|\pi(a)\|]$ 上为 $0$ 而 $f(\|a\|)=1$，则 $f(a)\ne0$，但 $\pi(f(a))=f(\pi(a))=0$，与单射矛盾。

## 态与 GNS 构造

线性泛函 $\varphi:A\to\C$ 称为**正的**，如果 $\varphi(a^*a)\ge0$ 对一切 $a$ 成立；若还有 $\varphi(1)=1$，称为**态**。正泛函满足 Cauchy–Schwarz 不等式

$$|\varphi(b^*a)|^2\le\varphi(a^*a)\,\varphi(b^*b),$$

并且自动有界，$\|\varphi\|=\varphi(1)$。反过来，满足 $\|\varphi\|=\varphi(1)$ 的有界线性泛函一定是正的。

- 在 $B(H)$ 上，单位向量 $\xi$ 给出**向量态** $\omega_\xi(T)=\langle T\xi,\xi\rangle$。
- 在 $C(X)$ 上，态恰好是对概率 Radon 测度的积分（Riesz 表示定理）。
- 在 $M_n(\C)$ 上，态恰好是 $a\mapsto\mathrm{tr}(\rho a)$，其中 $\rho\ge0$、$\mathrm{tr}\rho=1$（密度矩阵）。

**定理 4（GNS 构造）** 设 $\varphi$ 是含幺 C\*-代数 $A$ 上的态。存在 Hilbert 空间 $H_\varphi$、保单位元的 \*-同态 $\pi_\varphi:A\to B(H_\varphi)$ 和单位向量 $\xi_\varphi$，使得

$$\varphi(a)=\langle\pi_\varphi(a)\xi_\varphi,\xi_\varphi\rangle\quad(a\in A),\qquad \overline{\pi_\varphi(A)\xi_\varphi}=H_\varphi.$$

满足这两条的三元组在酉等价意义下唯一。

构造：

1. 在 $A$ 上令 $\langle a,b\rangle_\varphi=\varphi(b^*a)$，这是半正定的 Hermite 形式。
2. 令 $N_\varphi=\{a:\varphi(a^*a)=0\}$。由 Cauchy–Schwarz 不等式，$N_\varphi=\{a:\varphi(b^*a)=0\ \text{对一切}\ b\}$，它是 $A$ 的闭**左理想**。
3. $A/N_\varphi$ 上有良定的内积，完备化得到 $H_\varphi$。
4. 令 $\pi_\varphi(a)[b]=[ab]$。$N_\varphi$ 是左理想保证良定；由 $a^*a\le\|a\|^2$ 得 $b^*a^*ab\le\|a\|^2\,b^*b$，所以 $\|[ab]\|^2=\varphi(b^*a^*ab)\le\|a\|^2\|[b]\|^2$，$\pi_\varphi(a)$ 可延拓为有界算子。
5. $\xi_\varphi=[1]$。则 $\langle\pi_\varphi(a)\xi_\varphi,\xi_\varphi\rangle=\varphi(1^*a)=\varphi(a)$，而 $\pi_\varphi(A)\xi_\varphi=A/N_\varphi$ 稠密。

单个态给出的表示不一定是单射，但态足够多：对每个 $a\in A$，存在态 $\varphi$ 使 $\varphi(a^*a)=\|a\|^2$。（在 $C^*(a^*a,1)\cong C(\sigma(a^*a))$ 上取“在点 $\|a\|^2$ 处取值”这个泛函，用 Hahn–Banach 定理保范延拓到 $A$；延拓满足 $\|\varphi\|=\varphi(1)=1$，所以是态。）

**定理 5（Gelfand–Naimark）** 每个 C\*-代数都等距 \*-同构于某个 Hilbert 空间 $H$ 上 $B(H)$ 的按范数闭的 \*-子代数。

证明（含幺情形）：取所有态的 GNS 表示的直和 $\pi=\bigoplus_\varphi\pi_\varphi$。对给定的 $a$ 取上面那个态，则 $\|\pi_\varphi(a)\xi_\varphi\|^2=\varphi(a^*a)=\|a\|^2$，所以 $\|\pi(a)\|\ge\|a\|$；命题 1 给出反向不等式。

补充一句：态空间是凸集，它的端点叫**纯态**。$\pi_\varphi$ 不可约（没有非平凡的闭不变子空间）当且仅当 $\varphi$ 是纯态。在 $C(X)$ 上纯态就是点 $x\in X$ 处的取值。

# 例题

## 例 1：用函数演算开平方

在 $M_2(\C)$ 中令 $a=\begin{pmatrix}5&4\\4&5\end{pmatrix}$。求 $a^{1/2}$，并说明为什么 $\begin{pmatrix}1&2\\2&1\end{pmatrix}$ 不是答案。

### 解

**第一步，求谱和谱投影。** $a$ 自伴，特征值是 $9$ 和 $1$，对应的单位特征向量是 $\frac{1}{\sqrt2}(1,1)$ 和 $\frac{1}{\sqrt2}(1,-1)$。到两个特征子空间的投影为

$$P_9=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix},\qquad P_1=\frac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix},$$

$a=9P_9+P_1$，$\sigma(a)=\{1,9\}\subset[0,\infty)$，所以 $a\ge0$。

**第二步，写出函数演算。** $C(\sigma(a))$ 就是两点集上的函数，$\Phi_a(f)=f(9)P_9+f(1)P_1$ 是保单位元的 \*-同态，且把 $\mathrm{id}$ 送到 $a$，由唯一性它就是函数演算。取 $f(t)=\sqrt t$：

$$a^{1/2}=3P_9+P_1=\begin{pmatrix}2&1\\1&2\end{pmatrix}.$$

验算：$\begin{pmatrix}2&1\\1&2\end{pmatrix}^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}$。

**第三步，辨析。** $b=\begin{pmatrix}1&2\\2&1\end{pmatrix}=3P_9-P_1$ 也满足 $b^2=a$，但它的谱是 $\{3,-1\}$，不是正元。$a^{1/2}$ 指的是唯一的**正**平方根。一般地，$M_n(\C)$ 中的正规矩阵 $a=\sum_i\lambda_iP_i$ 满足 $f(a)=\sum_if(\lambda_i)P_i$。

## 例 2：$C[0,1]$ 上两个态的 GNS 表示

对 $A=C[0,1]$，分别求态 $\varphi(f)=\int_0^1f(x)\,\dd x$ 和 $\psi(f)=f(x_0)$（$x_0\in[0,1]$ 固定）的 GNS 表示。

### 解

**对 $\varphi$。** $\langle f,g\rangle_\varphi=\int_0^1f\bar g\,\dd x$。若 $\varphi(f^*f)=\int_0^1|f|^2\,\dd x=0$，$f$ 连续，只能 $f=0$，所以 $N_\varphi=\{0\}$。$A$ 关于这个内积的完备化是 $L^2[0,1]$。$\pi_\varphi(f)$ 把 $[g]$ 送到 $[fg]$，即乘法算子 $M_f$；循环向量是常函数 $1$。因为 $\|M_f\|=\|f\|_\infty$，这个表示是等距的，它把 $C[0,1]$ 实现为 $B(L^2[0,1])$ 的子代数。

**对 $\psi$。** $\psi(f^*f)=|f(x_0)|^2$，所以 $N_\psi=\{f:f(x_0)=0\}$，这是极大理想，$A/N_\psi\cong\C$。于是 $H_\psi=\C$，$\pi_\psi(f)=f(x_0)$，一维表示，当然不可约，与“$\psi$ 是纯态”相符。它远不是单射。

两个表示的对比说明 GNS 表示的“大小”取决于态的支撑：$\varphi$ 的支撑是整个区间，看得见所有函数；$\psi$ 只看得见一个点。

## 例 3：$M_2(\C)$ 上的纯态与迹态

对 $A=M_2(\C)$，求 $\omega(a)=a_{11}$ 与 $\tau(a)=\frac12\mathrm{tr}(a)$ 的 GNS 空间的维数，并判断表示是否不可约。

### 解

**对 $\omega$。** $\omega(a)=\langle ae_1,e_1\rangle$ 是向量态，$\omega(a^*a)=\|ae_1\|^2$，所以 $N_\omega=\{a:ae_1=0\}$，即第一列为零的矩阵，维数是 $2$。映射 $[a]\mapsto ae_1$ 把 $A/N_\omega$ 等距地等同于 $\C^2$，在这个等同下 $\pi_\omega(a)$ 就是 $a$ 本身作用在 $\C^2$ 上。$H_\omega$ 是 $2$ 维的，表示不可约，$\omega$ 是纯态。

**对 $\tau$。** $\tau(a^*a)=\frac12\sum_{i,j}|a_{ij}|^2$，只在 $a=0$ 时为零，$N_\tau=\{0\}$。$H_\tau=M_2(\C)$ 配上内积 $\langle a,b\rangle=\frac12\mathrm{tr}(b^*a)$，是 $4$ 维的，$\pi_\tau$ 是左乘。第一列全为零的矩阵构成 $\pi_\tau$ 的不变子空间，所以表示可约（它是 $\C^2$ 上恒等表示的两份拷贝的直和）。相应地 $\tau=\frac12(\omega_{e_1}+\omega_{e_2})$ 是两个不同态的平均，不是纯态。

# 易错点

- 把“对合等距”当成 C\*-条件。$\|a^*\|=\|a\|$ 远弱于 $\|a^*a\|=\|a\|^2$；$\ell^1(\Z)$ 满足前者而不满足后者。
- 对非正规元使用 $r(a)=\|a\|$ 或连续函数演算。幂零矩阵 $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 的谱半径是 $0$、范数是 $1$。一般元素的范数要通过 $\|a\|=\sqrt{r(a^*a)}$ 来算。
- 只看谱判断正元。$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 的谱是 $\{1\}$，但它不自伴，不是正元。正元的定义里“自伴”不能省。
- 以为 $0\le a\le b$ 蕴含 $a^2\le b^2$。$a$、$b$ 不交换时这是错的，例如 $a=\begin{pmatrix}1&1\\1&1\end{pmatrix}$，$b=\begin{pmatrix}2&1\\1&1\end{pmatrix}$：$b-a\ge0$，但 $b^2-a^2=\begin{pmatrix}3&1\\1&0\end{pmatrix}$ 的行列式为负。成立的是 $a^{1/2}\le b^{1/2}$。
- 以为单个态的 GNS 表示就能嵌入整个代数。$N_\varphi$ 只是左理想，$\pi_\varphi$ 的核可以很大（例 2 中的点取值）。Gelfand–Naimark 定理用的是所有态的直和。

# 题库

## [choice] 难度1
下列哪一条是 C\*-恒等式？

- ( ) $\|a^*\|=\|a\|$
- (x) $\|a^*a\|=\|a\|^2$
- ( ) $\|ab\|=\|a\|\,\|b\|$
- ( ) $\|a+a^*\|=2\|a\|$

### 解析
C\*-代数的定义性条件是 $\|a^*a\|=\|a\|^2$。$\|a^*\|=\|a\|$ 是它的推论，但本身不足以保证是 C\*-代数。范数一般只是次可乘的，$\|ab\|=\|a\|\|b\|$ 不成立；$\|a+a^*\|=2\|a\|$ 对 $a=i$ 就不对。

## [tf] 难度1
在含幺 C\*-代数中，自伴元的谱半径等于它的范数。

= 对

### 解析
$a=a^*$ 时 $\|a^2\|=\|a^*a\|=\|a\|^2$，反复平方得 $\|a^{2^k}\|=\|a\|^{2^k}$，代入谱半径公式即得 $r(a)=\|a\|$。这个结论对正规元也成立，对一般元素不成立。

## [choice] 难度2
在 $M_2(\C)$（算子范数）中，$a=\begin{pmatrix}3&4\\0&0\end{pmatrix}$ 的范数等于

- ( ) $3$
- (x) $5$
- ( ) $7$
- ( ) $25$

### 解析
$a$ 不正规，要用 $\|a\|=\sqrt{r(a^*a)}$。$a^*a=\begin{pmatrix}9&12\\12&16\end{pmatrix}$，迹为 $25$、行列式为 $0$，特征值是 $0$ 和 $25$，所以 $\|a\|=5$。$3$ 是 $a$ 的谱半径（特征值为 $3$ 和 $0$），$25$ 是忘了开方，$7$ 是把矩阵元加起来。

## [tf] 难度2
设 $a$ 是含幺 C\*-代数的元素，且 $\sigma(a)\subset[0,\infty)$，则 $a$ 是正元。

= 错

### 解析
正元要求自伴。$a=\begin{pmatrix}1&1\\0&1\end{pmatrix}\in M_2(\C)$ 的谱是 $\{1\}$，但 $a\ne a^*$，不是正元；它也写不成 $c^*c$ 的形式，因为 $c^*c$ 总是自伴的。

## [fill] 难度2
设 $a$ 是含幺 C\*-代数中的自伴元，$\sigma(a)=\{-2,1,3\}$。则 $\|a^2-2a\|=$ ____

= 8

### 解析
令 $f(t)=t^2-2t$。由连续函数演算，$\|f(a)\|=\max_{\lambda\in\sigma(a)}|f(\lambda)|$。$f(-2)=8$，$f(1)=-1$，$f(3)=3$，最大模是 $8$。用 $\|a\|^2+2\|a\|=15$ 只能得到一个上界。

## [multi] 难度3
下列带对合的赋范代数中，哪些是 C\*-代数？

- (x) $C_0(\R)$：在无穷远处趋于零的连续函数，上确界范数，对合为复共轭
- (x) 可分无穷维 Hilbert 空间上的紧算子全体 $K(H)$，算子范数，对合为伴随
- ( ) 卷积代数 $\ell^1(\Z)$，范数 $\|a\|_1$，对合为 $(a^*)_n=\overline{a_{-n}}$
- ( ) $M_2(\C)$，范数取 $\|a\|_2=\sqrt{\mathrm{tr}(a^*a)}$，对合为共轭转置

### 解析
$C_0(\R)$ 中 $\|\bar ff\|_\infty=\|f\|_\infty^2$；$K(H)$ 是 $B(H)$ 的按范数闭的 \*-子代数。这两个都是 C\*-代数（都不含幺，定义并不要求含幺）。$\ell^1(\Z)$ 中取 $a=\delta_0+\delta_1-\delta_2$，$\|a^**a\|_1=5\ne9$。$M_2(\C)$ 配 Hilbert–Schmidt 范数时，单位阵满足 $\|1^*1\|_2=\sqrt2$ 而 $\|1\|_2^2=2$，恒等式不成立；$M_2(\C)$ 上唯一的 C\*-范数是算子范数。

## [tf] 难度3
C\*-代数之间单的 \*-同态一定保持范数。

= 对

### 解析
\*-同态总是压缩的。若它是单射而在某个 $a$ 上范数严格变小，可设 $a\ge0$，取连续函数 $f$ 在 $\sigma(\pi(a))$ 上为零、在 $\|a\|\in\sigma(a)$ 处为 $1$，则 $f(a)\ne0$ 而 $\pi(f(a))=f(\pi(a))=0$，与单射矛盾。这是“C\*-范数由代数结构决定”的又一种表现。

## [choice] 难度3
设 $a$ 是含幺 C\*-代数中的自伴元，$\sigma(a)=[0,1]\cup\{2\}$。由 $a$ 和 $1$ 生成的 C\*-子代数 $C^*(a,1)$ 中共有多少个投影（包括 $0$ 和 $1$）？

- ( ) $2$
- (x) $4$
- ( ) $3$
- ( ) 无穷多个

### 解析
$C^*(a,1)\cong C(\sigma(a))$。$C(X)$ 中的投影是只取 $0$、$1$ 两个值的连续函数，即既开又闭子集的示性函数。$[0,1]\cup\{2\}$ 有两个连通分支，既开又闭的子集只有 $\emptyset$、$[0,1]$、$\{2\}$ 和全集，共 $4$ 个。对应的投影是 $0$、$1$、以及 $\{2\}$ 的示性函数作用在 $a$ 上得到的谱投影 $p$ 和 $1-p$。

## [fill] 难度4
在 $M_3(\C)$ 上取态 $\varphi(a)=\frac12(a_{11}+a_{22})$。它的 GNS 空间 $H_\varphi$ 的维数是 ____

= 6

### 解析
$\varphi(a^*a)=\frac12\left(\|ae_1\|^2+\|ae_2\|^2\right)$，所以 $N_\varphi$ 由前两列全为零的矩阵组成，维数是 $3$。$M_3(\C)$ 是 $9$ 维的，有限维时不需要再完备化，$\dim H_\varphi=9-3=6$。一般地，$M_n(\C)$ 上的态 $a\mapsto\mathrm{tr}(\rho a)$ 的 GNS 空间维数是 $n\cdot\mathrm{rank}\,\rho$。

## [open] 难度4
设 $\varphi$ 是含幺 C\*-代数 $A$ 上的正线性泛函。证明 $\varphi$ 有界，且 $\|\varphi\|=\varphi(1)$。（可以使用：正元都形如 $c^*c$；Cauchy–Schwarz 不等式。）

### 解析
**第一步，自伴元。** 设 $x$ 自伴且 $\|x\|\le1$，则 $\sigma(x)\subset[-1,1]$，由谱映射 $1\pm x$ 的谱在 $[0,2]$ 中，都是正元，可写成 $c^*c$，于是 $\varphi(1\pm x)\ge0$。这说明 $\varphi(x)=\varphi(1)-\varphi(1-x)$ 是实数，且 $|\varphi(x)|\le\varphi(1)$。

**第二步，一般元素。** 设 $\|a\|\le1$。$a^*a$ 自伴且 $\|a^*a\|\le1$，由第一步 $\varphi(a^*a)\le\varphi(1)$。在 Cauchy–Schwarz 不等式中取 $b=1$：

$$|\varphi(a)|^2=|\varphi(1^*a)|^2\le\varphi(a^*a)\,\varphi(1)\le\varphi(1)^2.$$

所以 $\|\varphi\|\le\varphi(1)$。又 $\|1\|=1$，$\|\varphi\|\ge\varphi(1)$。合起来 $\|\varphi\|=\varphi(1)$。

## [open] 难度5
设 $A$ 是含幺 C\*-代数，$a,b\in A$ 满足 $0\le a\le b$，且 $a$ 可逆。证明 $b$ 可逆，并且 $b^{-1}\le a^{-1}$。

### 解析
**$b$ 可逆。** $a\ge0$ 且可逆，$\sigma(a)$ 是 $(0,\infty)$ 的紧子集，所以存在 $\varepsilon>0$ 使 $\sigma(a)\subset[\varepsilon,\infty)$，即 $a-\varepsilon\ge0$。正元之和仍是正元，故 $b-\varepsilon=(b-a)+(a-\varepsilon)\ge0$，$\sigma(b)\subset[\varepsilon,\infty)$，$0\notin\sigma(b)$。

**把 $a$ 化成 $1$。** $a^{-1/2}$ 由函数演算定义，是自伴元。对 $a\le b$ 两边用 $c=a^{-1/2}$ 做共轭（$x\le y$ 蕴含 $c^*xc\le c^*yc$）：

$$1=a^{-1/2}\,a\,a^{-1/2}\le a^{-1/2}\,b\,a^{-1/2}=:d.$$

**对 $d$ 用函数演算。** $d\ge1$ 即 $\sigma(d)\subset[1,\infty)$，由谱映射 $\sigma(d^{-1})\subset(0,1]$，所以 $d^{-1}\le1$，即

$$a^{1/2}\,b^{-1}\,a^{1/2}\le1.$$

**共轭回去。** 再用 $a^{-1/2}$ 做一次共轭，得 $b^{-1}\le a^{-1/2}\cdot1\cdot a^{-1/2}=a^{-1}$。

这说明 $t\mapsto t^{-1}$ 在正可逆元上是“算子单调递减”的；而 $t\mapsto t^2$ 不是算子单调的，证明里不能随手把不等式两边平方。
