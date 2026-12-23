---
id: g-fa-vn
summary: 在强算子拓扑下封闭的算子代数：二次交换子定理、投影的比较与因子的三种类型、迹。
---

# 直觉

C\*-代数是“非交换的连续函数代数”，它的交换原型是 $C(X)$。但连续函数有一个局限：$C[0,1]$ 里除了 $0$ 和 $1$ 没有别的投影，示性函数 $\chi_{[0,1/2]}$ 不连续。测度论里的原型是 $L^\infty[0,1]$，那里的投影正是可测集的示性函数，多到足以张成整个代数。von Neumann 代数就是“非交换的 $L^\infty$”：把算子代数在比范数更弱的拓扑下取闭包，让 $\chi_{[0,1/2]}$ 这样的逐点极限也进来。

这门理论的第一个定理就出人意料。“在强算子拓扑下封闭”是分析条件，“等于自己的二次交换子”是纯代数条件，von Neumann 证明了两者是一回事。换句话说，要知道一族算子的弱闭包里有什么，只需问：哪些算子与“和这族算子都交换的所有算子”交换。

第二个意外来自投影。在 $M_n(\C)$ 里，投影按秩分类，“维数”取值于 $\{0,1,\dots,n\}$；在 $B(H)$ 里取值于 $\{0,1,2,\dots,\infty\}$。Murray 与 von Neumann 发现，存在这样的代数：它的中心平凡（和矩阵代数一样“不可再分”），投影的“维数”却取遍区间 $[0,1]$ 中的每一个实数。在这种代数里，一个投影可以被平分成两个互相等价的子投影，再平分，无穷无尽，而整个单位元仍然是“有限”的。给这些“连续维数”赋值的工具是迹。

# 讲解

本篇中 $H$ 是复 Hilbert 空间，内积对第一个变量线性；除非特别说明，$H$ 可分。

## 三种算子拓扑

在 $B(H)$ 上除了范数拓扑，还有两种更弱的拓扑：

| 拓扑 | $T_i\to T$ 的含义 |
| --- | --- |
| 范数拓扑 | $\|T_i-T\|\to0$ |
| 强算子拓扑（SOT） | 对每个 $\xi\in H$，$\|T_i\xi-T\xi\|\to0$ |
| 弱算子拓扑（WOT） | 对每对 $\xi,\eta\in H$，$\langle T_i\xi,\eta\rangle\to\langle T\xi,\eta\rangle$ |

范数收敛推出强收敛，强收敛推出弱收敛，反向都不成立。标准的例子是 $\ell^2(\N)$ 上的单向移位 $Se_k=e_{k+1}$：

- $(S^*)^n\xi=(\xi_n,\xi_{n+1},\dots)$，所以 $(S^*)^n\to0$（SOT），但 $\|(S^*)^n\|=1$；
- $\langle S^n\xi,\eta\rangle=\sum_k\xi_k\overline{\eta_{k+n}}\to0$，所以 $S^n\to0$（WOT），但 $\|S^n\xi\|=\|\xi\|$，不强收敛。

这个例子同时说明：取伴随在 SOT 下不连续；乘法在 WOT 下不是联合连续的（$(S^*)^nS^n=1$）。需要记住的几条正面结论：

- 乘法对每个变量分别是 SOT 连续和 WOT 连续的；在有界集上乘法是联合 SOT 连续的。
- **凸集**的 SOT 闭包与 WOT 闭包相同（两种拓扑的连续线性泛函一样）。
- $B(H)$ 的闭单位球是 WOT 紧的（这是 Banach–Alaoglu 定理的一种表现）。
- 有上界的递增自伴算子网按 SOT 收敛到它的上确界。

## 交换子与二次交换子定理

对子集 $\mathcal S\subset B(H)$，它的**交换子**是

$$\mathcal S'=\{T\in B(H):TS=ST\ \text{对一切}\ S\in\mathcal S\}.$$

直接验证：$\mathcal S'$ 总是含 $1$ 的 WOT 闭子代数；若 $\mathcal S$ 对取伴随封闭，$\mathcal S'$ 也是；$\mathcal S\subset\mathcal S''$；$\mathcal S_1\subset\mathcal S_2$ 推出 $\mathcal S_2'\subset\mathcal S_1'$；由后两条得 $\mathcal S'=\mathcal S'''$。

**定义** $B(H)$ 的含 $1$ 的 \*-子代数 $M$ 称为 **von Neumann 代数**，如果 $M=M''$。

**定理 1（von Neumann 二次交换子定理）** 设 $A\subset B(H)$ 是含 $1$ 的 \*-子代数。则

$$A''=\overline{A}^{\,\mathrm{SOT}}=\overline{A}^{\,\mathrm{WOT}}.$$

特别地，对含 $1$ 的 \*-子代数，“$M=M''$”“SOT 闭”“WOT 闭”三者等价。

证明梗概：$A''$ 是 WOT 闭的且包含 $A$，所以 $\overline A^{\,\mathrm{SOT}}\subset\overline A^{\,\mathrm{WOT}}\subset A''$。反过来要证：任给 $T\in A''$、向量 $\xi_1,\dots,\xi_n$ 和 $\varepsilon>0$，存在 $a\in A$ 使 $\|(T-a)\xi_j\|<\varepsilon$ 对每个 $j$ 成立。

- $n=1$。令 $K=\overline{A\xi}$，它在 $A$ 下不变。$A$ 对伴随封闭，所以 $K^\perp$ 也不变，到 $K$ 的正交投影 $P$ 与 $A$ 交换，即 $P\in A'$。于是 $T$ 与 $P$ 交换。因为 $1\in A$，$\xi\in K$，所以 $T\xi=TP\xi=PT\xi\in K=\overline{A\xi}$。
- 一般的 $n$。让 $A$ 对角地作用在 $H^n=H\oplus\dots\oplus H$ 上，记作 $A^{(n)}$。算一下交换子：$(A^{(n)})'$ 是元素取自 $A'$ 的 $n\times n$ 矩阵全体，于是 $(A^{(n)})''=(A'')^{(n)}$。对 $T^{(n)}$ 和向量 $(\xi_1,\dots,\xi_n)\in H^n$ 用 $n=1$ 的情形即可。

最基本的例子：

- $B(H)'=\C1$，$(\C1)'=B(H)$，两者都是 von Neumann 代数。
- 设 $\mu$ 是 $\sigma$-有限测度，$L^\infty(X,\mu)$ 以乘法算子 $M_f$ 作用在 $L^2(X,\mu)$ 上。则 $L^\infty(X,\mu)'=L^\infty(X,\mu)$（例 2），它是**极大交换**的 von Neumann 代数。可分 Hilbert 空间上的交换 von Neumann 代数都 \*-同构于某个 $L^\infty(X,\mu)$。
- $C[0,1]$ 作用在 $L^2[0,1]$ 上是 C\*-代数，但不是 von Neumann 代数：$C[0,1]''=L^\infty[0,1]$。
- 设 $\Gamma$ 是可数离散群，**左正则表示** $\lambda$ 作用在 $\ell^2(\Gamma)$ 上，$\lambda_g\delta_h=\delta_{gh}$。**群 von Neumann 代数**是 $L(\Gamma)=\{\lambda_g:g\in\Gamma\}''$。

von Neumann 代数里投影很多。若 $T\in M$ 自伴，则它的谱投影 $\chi_{(t,\infty)}(T)$ 属于 $M$：它是 $f_n(T)$ 的强极限，其中 $f_n$ 是递增地逐点趋于 $\chi_{(t,\infty)}$ 的连续函数。由此可得：von Neumann 代数是它的投影的线性张成的范数闭包；算子的极分解 $T=U|T|$ 中的部分等距 $U$ 也留在 $M$ 里。这两条对一般的 C\*-代数都不成立。

## 投影的比较与因子

von Neumann 代数 $M$ 的**中心**是 $Z(M)=M\cap M'$。中心只有标量的 $M$ 称为**因子**。因子是基本构件：可分空间上的 von Neumann 代数总能分解成因子的“直积分”。

记 $P(M)$ 为 $M$ 中投影全体。**Murray–von Neumann 等价**：

$$p\sim q\iff\text{存在}\ v\in M\ \text{使}\ v^*v=p,\ vv^*=q.$$

这样的 $v$ 是从 $pH$ 到 $qH$ 的部分等距，关键是要求 $v$ 属于 $M$。记 $p\preceq q$，如果 $p$ 等价于 $q$ 的某个子投影。在 $B(H)$ 中 $p\sim q$ 当且仅当 $\dim pH=\dim qH$。

- 若 $p\preceq q$ 且 $q\preceq p$，则 $p\sim q$（Schröder–Bernstein 型定理）。
- **比较定理**：在因子中，任意两个投影 $p,q$ 必有 $p\preceq q$ 或 $q\preceq p$。

于是因子中投影的等价类是全序的，可以像基数一样比较大小。称投影 $p$ **有限**，如果 $p\sim q\le p$ 蕴含 $q=p$（不与自己的真子投影等价）；否则称**无限**。称非零投影 $p$ **极小**，如果它在 $M$ 中没有非平凡的子投影。

**因子的类型**（每个因子恰属一类）：

| 类型 | 定义 | 维数函数 $D$ 的值域 | 例子 |
| --- | --- | --- | --- |
| $\mathrm{I}_n$ | 有极小投影，$1$ 是 $n$ 个极小投影之和 | $\{0,1,\dots,n\}$ | $M_n(\C)$ |
| $\mathrm{I}_\infty$ | 有极小投影，$1$ 无限 | $\{0,1,2,\dots,\infty\}$ | $B(H)$，$\dim H=\infty$ |
| $\mathrm{II}_1$ | 无极小投影，$1$ 有限 | $[0,1]$ | $L(\Gamma)$，$\Gamma$ 是无限 ICC 群 |
| $\mathrm{II}_\infty$ | 无极小投影，有非零有限投影，$1$ 无限 | $[0,\infty]$ | $\mathrm{II}_1$ 因子与 $B(H)$（$\dim H=\infty$）的张量积 |
| $\mathrm{III}$ | 非零投影都无限 | $\{0,\infty\}$ | 来自非保测群作用、量子场论 |

这里的**维数函数** $D:P(M)\to[0,\infty]$ 满足：$D(p)=D(q)$ 当且仅当 $p\sim q$；$p\perp q$ 时 $D(p+q)=D(p)+D(q)$；$D(p)<\infty$ 当且仅当 $p$ 有限。它在相差一个正常数倍的意义下唯一，表中是适当规范化后的值域。$\mathrm{I}$ 型因子都同构于某个 $B(K)$，所以新东西全在 $\mathrm{II}$、$\mathrm{III}$ 型里。

## 迹

$M$ 上的**迹态**是满足 $\tau(ab)=\tau(ba)$ 的态 $\tau$。称它**忠实**，如果 $\tau(a^*a)=0$ 蕴含 $a=0$；称它**正规**，如果对有上界的递增自伴网 $a_i\uparrow a$ 有 $\tau(a_i)\to\tau(a)$（这是可数可加性的非交换版本）。迹态在等价的投影上取值相同：$\tau(v^*v)=\tau(vv^*)$。

**定理 2** 因子 $M$ 是有限的（即 $\mathrm{I}_n$ 型或 $\mathrm{II}_1$ 型）当且仅当它有忠实的正规迹态。这时迹态唯一，并且限制在投影上就是规范化的维数函数：

$$p\preceq q\iff\tau(p)\le\tau(q).$$

对 $\mathrm{II}_1$ 因子，$\{\tau(p):p\in P(M)\}=[0,1]$。

无限维的 $B(H)$ 没有迹态：把 $H$ 分成两个与 $H$ 同维数的正交子空间，$1=p_1+p_2$，$p_1\sim p_2\sim1$，则 $\tau(1)=\tau(p_1)+\tau(p_2)=2\tau(1)$。通常的 $\mathrm{Tr}$ 只定义在正算子上并且可以取 $+\infty$，是“半有限迹”；$\mathrm{II}_\infty$ 因子也有这样的迹，$\mathrm{III}$ 型因子则没有任何非平凡的迹。

**群 von Neumann 代数上的迹。** 在 $L(\Gamma)$ 上令 $\tau(T)=\langle T\delta_e,\delta_e\rangle$。它是向量态，WOT 连续。在生成元上

$$\tau(\lambda_g\lambda_h)=\langle\delta_{gh},\delta_e\rangle=\begin{cases}1,&gh=e\\0,&gh\ne e\end{cases}=\tau(\lambda_h\lambda_g),$$

由线性和连续性延拓到整个 $L(\Gamma)$，所以 $\tau$ 是迹态。它还是忠实的：右正则表示 $\rho_g\delta_h=\delta_{hg^{-1}}$ 与 $L(\Gamma)$ 交换，若 $T\delta_e=0$，则 $T\delta_{g}=T\rho_{g^{-1}}\delta_e=\rho_{g^{-1}}T\delta_e=0$ 对每个 $g$ 成立，$T=0$。

称群 $\Gamma$ 为 **ICC 群**，如果除单位元外每个共轭类都是无限集。**$L(\Gamma)$ 是因子当且仅当 $\Gamma$ 是 ICC 群**（例 3 与题库）。无限 ICC 群的例子：$\N$ 的有限支撑置换群 $S_\infty$、自由群 $\F_n$（$n\ge2$）。这样得到的都是 $\mathrm{II}_1$ 因子。

展望：$\mathrm{II}_1$ 因子中有一个最“小”的，叫超有限 $\mathrm{II}_1$ 因子 $R$，可由矩阵代数 $M_{2^n}(\C)$ 的递增并逼近，$L(S_\infty)\cong R$；而 $L(\F_2)$ 与 $R$ 不同构。$L(\F_2)$ 与 $L(\F_3)$ 是否同构，几十年里一直是这个领域最著名的未解决问题；2026 年秋有预印本给出了二者同构的证明（截至 2026 年底未经同行评议）。

# 例题

## 例 1：有限维情形的交换子

在 $M_3(\C)=B(\C^3)$ 中令 $M=\{\mathrm{diag}(x,x,y):x,y\in\C\}$。求 $M'$、$M''$，并判断 $M$ 与 $M'$ 是否是因子。

### 解

**求 $M'$。** $M$ 由投影 $p=\mathrm{diag}(1,1,0)$ 和 $1-p$ 张成，所以 $T\in M'$ 当且仅当 $Tp=pT$，即 $T$ 保持 $p\C^3$ 和它的正交补。于是

$$M'=\left\{\begin{pmatrix}B&0\\0&c\end{pmatrix}:B\in M_2(\C),\ c\in\C\right\}\cong M_2(\C)\oplus\C,$$

维数是 $5$。

**求 $M''$。** 设 $T\in M''$。$p\in M'$，所以 $T$ 与 $p$ 交换，$T=B'\oplus c'$。再要求它与所有 $B\oplus c$ 交换，即 $B'$ 与整个 $M_2(\C)$ 交换，只能是标量。所以 $M''=\{x1_2\oplus y\}=M$，与二次交换子定理相符（有限维时任何子空间都是闭的）。

**是否是因子。** $M$ 交换，$Z(M)=M$ 是 $2$ 维的，不是因子。$Z(M')=M'\cap M''=M$，$M'$ 也不是因子。中心里的投影 $p$ 把 $M'$ 分解成两个因子 $M_2(\C)$ 与 $\C$ 的直和。

对照：$M_2(\C)\otimes1$ 作用在 $\C^2\otimes\C^2$ 上，交换子是 $1\otimes M_2(\C)$，两者都是 $\mathrm{I}_2$ 型因子。同一个抽象代数 $M_2(\C)$，放进不同的 $B(H)$，交换子完全不同。

## 例 2：$L^\infty$ 是极大交换的

证明：在 $L^2[0,1]$ 上，$\{M_f:f\in L^\infty[0,1]\}'=\{M_f:f\in L^\infty[0,1]\}$。并由此说明 $C[0,1]''=L^\infty[0,1]$。

### 解

乘法算子彼此交换，所以只需证“$\subset$”。设 $T$ 与所有 $M_f$ 交换。

**第一步，找出候选函数。** 令 $g=T1\in L^2[0,1]$。对 $f\in L^\infty$，

$$Tf=TM_f1=M_fT1=fg.$$

**第二步，证明 $g$ 本性有界。** 取 $\varepsilon>0$，令 $E=\{x:|g(x)|>\|T\|+\varepsilon\}$。则

$$(\|T\|+\varepsilon)^2\mu(E)\le\int_E|g|^2\,\dd x=\|T\chi_E\|^2\le\|T\|^2\mu(E),$$

只能 $\mu(E)=0$。所以 $\|g\|_\infty\le\|T\|$。

**第三步，延拓。** $T$ 与 $M_g$ 都是有界算子，在稠密子空间 $L^\infty\subset L^2$ 上相等，所以 $T=M_g$。

**关于 $C[0,1]$。** 每个 $f\in L^\infty$ 都是一列一致有界的连续函数 $f_n$ 的几乎处处极限，由控制收敛定理 $M_{f_n}\to M_f$（SOT）。与所有 $M_{f_n}$ 交换的算子也与强极限 $M_f$ 交换，所以 $C[0,1]'=(L^\infty)'=L^\infty$，再取一次交换子得 $C[0,1]''=L^\infty$。范数闭包里的 $C[0,1]$ 没有非平凡投影，强闭包里则有全部可测集的示性函数。

## 例 3：ICC 群给出 $\mathrm{II}_1$ 因子

设 $\Gamma$ 是无限的 ICC 群。证明 $L(\Gamma)$ 是 $\mathrm{II}_1$ 因子。

### 解

**第一步，中心元由 $\ell^2$ 函数刻画。** 设 $T\in Z(L(\Gamma))$，记 $T\delta_e=\sum_gc_g\delta_g$，$c\in\ell^2(\Gamma)$。对 $h\in\Gamma$，$\lambda_hT\lambda_h^{-1}=T$。计算左边作用在 $\delta_e$ 上（用 $\delta_{h^{-1}}=\rho_h\delta_e$ 以及 $\rho_h$ 与 $T$ 交换）：

$$\lambda_hT\lambda_{h^{-1}}\delta_e=\lambda_hT\rho_h\delta_e=\lambda_h\rho_hT\delta_e=\sum_gc_g\delta_{hgh^{-1}}.$$

与 $T\delta_e=\sum_gc_g\delta_g$ 比较系数：$c_{hgh^{-1}}=c_g$，即 $c$ 在每个共轭类上是常数。

**第二步，用 ICC 条件。** $g\ne e$ 的共轭类是无限集，而 $\sum_g|c_g|^2<\infty$，所以 $c_g=0$（$g\ne e$）。于是 $(T-c_e)\delta_e=0$。$T-c_e\in L(\Gamma)$，由迹 $\tau$ 的忠实性（$\tau(S^*S)=\|S\delta_e\|^2$）得 $T=c_e1$。中心平凡，$L(\Gamma)$ 是因子。

**第三步，定类型。** $L(\Gamma)$ 有忠实的正规迹态 $\tau$，由定理 2 它是有限因子，即 $\mathrm{I}_n$ 型或 $\mathrm{II}_1$ 型。$\Gamma$ 无限，$\{\lambda_g\}$ 线性无关（$\lambda_g\delta_e=\delta_g$ 两两正交），所以 $L(\Gamma)$ 无限维，不可能是 $M_n(\C)$。因此是 $\mathrm{II}_1$ 型。

# 易错点

- 把 C\*-代数与 von Neumann 代数混为一谈。von Neumann 代数一定是 C\*-代数（强闭推出范数闭），反过来不对：$C[0,1]$、$K(H)+\C1$ 都不是强闭的。
- 认为交换子只与代数的同构类有关。$M'$ 取决于 $M$ 怎样放在 $B(H)$ 里：$M_2(\C)$ 作用在 $\C^2$ 上交换子是 $\C$，作用在 $\C^2\otimes\C^2$ 上交换子是 $M_2(\C)$。
- 把“有限”理解成“有限维”。$\mathrm{II}_1$ 因子是无限维的，“有限”指的是 $1$ 不与自己的真子投影等价。
- 以为 $B(H)$ 上的 $\mathrm{Tr}$ 是迹态。$\dim H=\infty$ 时 $\mathrm{Tr}(1)=\infty$，$B(H)$ 上根本不存在满足 $\tau(ab)=\tau(ba)$ 的态。
- 把因子与“$M'=\C1$”混淆。因子只要求 $M\cap M'=\C1$；$M'=\C1$ 等价于 $M=B(H)$。

# 题库

## [tf] 难度1
$B(H)$ 中的每个 von Neumann 代数都按算子范数闭，因而是 C\*-代数。

= 对

### 解析
范数收敛推出强收敛，所以 SOT 闭的集合一定范数闭。von Neumann 代数是一类特殊的 C\*-代数；反过来不成立，例如作用在 $L^2[0,1]$ 上的 $C[0,1]$。

## [tf] 难度2
设 $H$ 是无穷维 Hilbert 空间，则 $K(H)+\C1$（紧算子加上标量）是 von Neumann 代数。

= 错

### 解析
与所有有限秩算子交换的算子只有标量，所以 $(K(H)+\C1)'=\C1$，二次交换子是 $B(H)$，严格大于 $K(H)+\C1$（例如单向移位不是“紧算子加标量”）。$K(H)+\C1$ 范数闭但不强闭：有限秩投影可以强收敛到任何投影。

## [choice] 难度2
设 $S$ 是 $\ell^2(\N)$ 上的单向移位，$Se_k=e_{k+1}$。下列哪一项正确？

- (x) $(S^*)^n$ 按强算子拓扑趋于 $0$，但不按范数趋于 $0$
- ( ) $S^n$ 按强算子拓扑趋于 $0$
- ( ) $S^n$ 按范数趋于 $0$
- ( ) $S^n$ 不按弱算子拓扑趋于 $0$

### 解析
$(S^*)^n\xi=(\xi_n,\xi_{n+1},\dots)$ 的范数是 $\ell^2$ 级数的尾项，趋于 $0$；而 $(S^*)^ne_n=e_0$，所以 $\|(S^*)^n\|=1$。$S^n$ 是等距，$\|S^n\xi\|=\|\xi\|$，不可能强收敛或依范数收敛到 $0$；但 $\langle S^n\xi,\eta\rangle=\sum_k\xi_k\overline{\eta_{k+n}}\to0$，它弱收敛到 $0$。

## [fill] 难度2
在 $M_4(\C)$ 中，$M=\{\mathrm{diag}(x,x,x,y):x,y\in\C\}$ 的交换子 $M'$ 作为复向量空间的维数是 ____

= 10

### 解析
$M$ 由投影 $p=\mathrm{diag}(1,1,1,0)$ 与 $1-p$ 张成，$M'$ 是与 $p$ 交换的矩阵全体，即分块对角矩阵 $B\oplus c$，$B\in M_3(\C)$，$c\in\C$。维数是 $9+1=10$。

## [choice] 难度2
某个因子（作用在可分 Hilbert 空间上）经规范化后，投影的维数函数的值域是整个区间 $[0,1]$。这个因子的类型是

- ( ) $\mathrm{I}_\infty$
- (x) $\mathrm{II}_1$
- ( ) $\mathrm{II}_\infty$
- ( ) $\mathrm{III}$

### 解析
值域连续说明没有极小投影（不是 $\mathrm{I}$ 型）；值域有界说明 $1$ 是有限投影。这正是 $\mathrm{II}_1$ 型。$\mathrm{I}_\infty$ 的值域是 $\{0,1,2,\dots,\infty\}$，$\mathrm{II}_\infty$ 是 $[0,\infty]$，$\mathrm{III}$ 是 $\{0,\infty\}$。

## [multi] 难度3
下列代数中，存在迹态（满足 $\tau(ab)=\tau(ba)$ 的态）的有

- (x) $M_n(\C)$
- ( ) $B(H)$，$H$ 是可分无穷维 Hilbert 空间
- (x) 自由群的群 von Neumann 代数 $L(\F_2)$
- (x) $L^\infty[0,1]$

### 解析
$M_n(\C)$ 上有 $\frac1n\mathrm{tr}$；$L(\F_2)$ 上有 $\tau(T)=\langle T\delta_e,\delta_e\rangle$；$L^\infty[0,1]$ 是交换代数，任何态（例如对 Lebesgue 测度积分）都自动满足 $\tau(ab)=\tau(ba)$。无穷维 $B(H)$ 中 $1=p_1+p_2$，$p_1\sim p_2\sim1$，迹态会给出 $1=2$，所以不存在。

## [choice] 难度3
下列哪个群 $\Gamma$ 的群 von Neumann 代数 $L(\Gamma)$ 是因子？

- ( ) $\Z$
- (x) 自由群 $\F_2$
- ( ) $\Z/2\times\F_2$
- ( ) 对称群 $S_3$

### 解析
$L(\Gamma)$ 是因子当且仅当 $\Gamma$ 的每个非平凡共轭类都是无限集。$\F_2$ 满足这个条件。$\Z$ 交换，每个共轭类只有一个元素（$L(\Z)\cong L^\infty(\mathbb T)$ 是交换的）。$\Z/2\times\F_2$ 中 $(1,e)$ 是中心元，它的共轭类只有自己。$S_3$ 是有限群，所有共轭类都有限，$L(S_3)=\C[S_3]\cong\C\oplus\C\oplus M_2(\C)$ 的中心是 $3$ 维的。

## [tf] 难度3
若 $M\subset B(H)$ 是因子，则它的交换子 $M'$ 也是因子。

= 对

### 解析
$M'$ 的中心是 $M'\cap(M')'=M'\cap M''=M'\cap M$，正是 $M$ 的中心。所以 $M$ 与 $M'$ 的中心相同，一个是因子当且仅当另一个是因子。

## [fill] 难度3
设 $M$ 是 $\mathrm{II}_1$ 因子，$\tau$ 是它的迹态。若 $1=p_1+p_2+p_3$，其中 $p_1,p_2,p_3$ 是两两正交且两两 Murray–von Neumann 等价的投影，则 $\tau(p_1+p_2)=$ ____

= 2/3

### 解析
等价的投影迹相同：$\tau(v^*v)=\tau(vv^*)$。所以 $\tau(p_1)=\tau(p_2)=\tau(p_3)$，又三者之和为 $\tau(1)=1$，每个都是 $\frac13$，$\tau(p_1+p_2)=\frac23$。在 $\mathrm{II}_1$ 因子里，对任意正整数 $n$ 都能把 $1$ 这样 $n$ 等分，这是矩阵代数 $M_k(\C)$ 做不到的（除非 $n$ 整除 $k$）。

## [open] 难度4
(1) 证明 $M_n(\C)$ 上的迹态唯一，就是 $\frac1n\mathrm{tr}$。

(2) 设 $H$ 是可分无穷维 Hilbert 空间，证明 $B(H)$ 上不存在迹态。

### 解析
**(1)** 设 $\tau$ 是迹态，$e_{ij}$ 是矩阵单位。$i\ne j$ 时 $\tau(e_{ij})=\tau(e_{i1}e_{1j})=\tau(e_{1j}e_{i1})=0$，因为 $e_{1j}e_{i1}=0$。又 $\tau(e_{ii})=\tau(e_{i1}e_{1i})=\tau(e_{1i}e_{i1})=\tau(e_{11})$。由 $\sum_i\tau(e_{ii})=\tau(1)=1$ 得 $\tau(e_{ii})=\frac1n$。于是 $\tau(a)=\sum_{i,j}a_{ij}\tau(e_{ij})=\frac1n\sum_ia_{ii}$。

**(2)** 取标准正交基 $\{e_k\}_{k\ge0}$，定义等距 $v_1e_k=e_{2k}$，$v_2e_k=e_{2k+1}$。则 $v_1^*v_1=v_2^*v_2=1$，而 $p_i=v_iv_i^*$ 分别是到偶数项、奇数项张成的闭子空间上的投影，$p_1+p_2=1$。若 $\tau$ 是迹态，则 $\tau(p_i)=\tau(v_iv_i^*)=\tau(v_i^*v_i)=\tau(1)=1$，于是 $1=\tau(1)=\tau(p_1)+\tau(p_2)=2$，矛盾。

对比两问：有限维时 $v^*v=1$ 蕴含 $vv^*=1$，上面的构造做不出来；无穷维时 $1$ 与自己的真子投影等价，即 $1$ 是无限投影，这正是迹态不存在的原因。

## [open] 难度4
设离散群 $\Gamma$ 有一个有限的共轭类 $C\ne\{e\}$。证明 $L(\Gamma)$ 不是因子。

### 解析
令 $z=\sum_{g\in C}\lambda_g\in L(\Gamma)$（有限和）。对任意 $h\in\Gamma$，共轭 $g\mapsto hgh^{-1}$ 是 $C$ 到自身的双射，所以

$$\lambda_hz\lambda_h^{-1}=\sum_{g\in C}\lambda_{hgh^{-1}}=z.$$

即 $z\in\{\lambda_h:h\in\Gamma\}'$。而 $\{\lambda_h\}'=\{\lambda_h\}'''=L(\Gamma)'$，所以 $z\in L(\Gamma)\cap L(\Gamma)'$ 是中心元。

$z$ 不是标量：$z\delta_e=\sum_{g\in C}\delta_g$，其中 $e\notin C$（单位元自成一个共轭类），所以 $z\delta_e\ne0$ 且与 $\delta_e$ 正交，不可能是 $\delta_e$ 的倍数。中心非平凡，$L(\Gamma)$ 不是因子。

## [open] 难度5
设 $D$ 是 $\ell^2(\N)$ 上的对角算子，$De_n=d_ne_n$，其中 $(d_n)$ 是有界的、两两不同的实数列。

(1) 证明 $\{D\}'$ 恰为全体有界对角算子（记作 $\ell^\infty$），并求由 $D$ 与 $1$ 生成的 von Neumann 代数 $\{D\}''$。

(2) 取 $d_n=\frac{1}{n+1}$。说明由 $D$ 与 $1$ 生成的 C\*-代数严格小于 $\{D\}''$。

### 解析
**(1)** 设 $TD=DT$，记 $t_{mn}=\langle Te_n,e_m\rangle$。比较 $\langle TDe_n,e_m\rangle=d_nt_{mn}$ 与 $\langle DTe_n,e_m\rangle=d_mt_{mn}$（后者用到 $D$ 自伴、$d_m$ 为实数），得 $(d_n-d_m)t_{mn}=0$。$d_n$ 两两不同，所以 $m\ne n$ 时 $t_{mn}=0$，$T$ 是对角算子。反之对角算子都与 $D$ 交换。故 $\{D\}'=\ell^\infty$。

再求 $(\ell^\infty)'$：$\ell^\infty$ 含有到各个 $\C e_n$ 的投影 $p_n$，与所有 $p_n$ 交换的算子保持每个 $\C e_n$，必为对角算子；对角算子彼此交换。所以 $(\ell^\infty)'=\ell^\infty$，$\{D\}''=\ell^\infty$。$D$ 自伴，$\{D\}''$ 就是由 $D$ 与 $1$ 生成的 von Neumann 代数。

**(2)** $D$ 自伴，$\sigma(D)=\{0\}\cup\{\frac{1}{n+1}:n\ge0\}$。由连续函数演算 $C^*(D,1)=\{f(D):f\in C(\sigma(D))\}$，而 $f(D)$ 是对角元为 $f(d_n)$ 的对角算子。$f$ 在 $0$ 处连续，所以对角元序列 $f(d_n)$ 收敛到 $f(0)$。于是 $C^*(D,1)$ 只含对角元**收敛**的对角算子。对角元为 $(1,0,1,0,\dots)$ 的投影属于 $\ell^\infty=\{D\}''$，但不在 $C^*(D,1)$ 中。

这是“C\*-代数对应连续函数、von Neumann 代数对应有界可测函数”的一个最小的例子：强闭包把所有谱投影 $p_n$ 的任意组合都收了进来。
