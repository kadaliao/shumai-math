---
id: g-lie-compact
summary: Haar 测度让紧群可以“求平均”；Peter–Weyl 定理分解 $L^2(G)$，极大环面参数化共轭类。
---

# 直觉

有限群表示论里，几乎每个定理都靠同一个动作：对群求平均 $\frac1{|G|}\sum_{g\in G}$。Maschke 定理是平均一个内积，Schur 正交关系是平均一个线性映射。换成 $SO(3)$、$U(n)$ 这样的连续群，元素有无穷多个，求和失去了意义。但只要群是**紧**的，就可以把求和换成积分：群上存在唯一的“均匀”概率测度，在平移下不变，称为 Haar 测度。圆周上它就是 $\frac{\dd\theta}{2\pi}$。

有了它，有限群的结论几乎原封不动地搬过来：表示可以酉化，完全可约，特征标两两正交。新现象是不可约表示有无穷多个，于是需要一点分析。Peter–Weyl 定理说：$L^2(G)$ 分解成所有不可约表示的直和，每个出现的次数等于它自己的维数。对 $G=S^1$，这句话就是 Fourier 级数——$e^{in\theta}$ 构成 $L^2(S^1)$ 的标准正交基。所以 Peter–Weyl 定理可以看作非交换群上的 Fourier 分析。

另一个工具来自线性代数里熟悉的事实：酉矩阵都能酉对角化。换句话说，$U(n)$ 的每个元素都共轭于一个对角酉矩阵，而对角酉矩阵构成环面 $(S^1)^n$。特征标这样的类函数只要在环面上知道就够了。这对一切紧连通李群都成立：非交换群上的问题可以搬到一个交换的环面上去算。

# 讲解

## Haar 测度

**定理（Haar）** 设 $G$ 是局部紧 Hausdorff 拓扑群。则 $G$ 上存在非零的**左不变** Radon 测度 $\mu$，即对一切 $h\in G$ 和紧支集连续函数 $f$，

$$\int_Gf(hg)\,\dd\mu(g)=\int_Gf(g)\,\dd\mu(g);$$

并且这样的测度在相差一个正常数倍的意义下唯一。称为 $G$ 的（左）**Haar 测度**。

对李群，Haar 测度可以直接造出来：在单位元处取一个体积元，用左平移搬到每一点，得到左不变的体积形式，对它积分即可。

**左与右。** 把左 Haar 测度右平移一下，得到的仍是左 Haar 测度，由唯一性它只差一个常数：$\mu(Eg)=\Delta(g)\mu(E)$。$\Delta:G\to\R_{>0}$ 是连续同态，称为模函数。$\Delta\equiv1$（左 Haar 测度也右不变）的群称为**幺模**的。

**命题** 紧群是幺模的。把总测度归一化为 $1$ 后，紧群的 Haar 测度唯一，并且左不变、右不变、在取逆下不变：

$$\int_Gf(hg)\,\dd g=\int_Gf(gh)\,\dd g=\int_Gf(g^{-1})\,\dd g=\int_Gf(g)\,\dd g.$$

证明：$\Delta(G)$ 是 $(\R_{>0},\times)$ 的紧子群，只能是 $\{1\}$。$f\mapsto\int f(g^{-1})\dd g$ 给出另一个归一化的不变测度，由唯一性它等于原来的测度。

| 群 | Haar 测度 | 幺模 |
| --- | --- | --- |
| 有限群 | $\frac1{\lvert G\rvert}\sum_g$（归一化的计数测度） | 是 |
| $(\R^n,+)$ | Lebesgue 测度 $\dd x$ | 是 |
| $S^1=\{e^{i\theta}\}$ | $\frac{\dd\theta}{2\pi}$ | 是 |
| $(\R_{>0},\times)$ | $\frac{\dd x}{x}$ | 是 |
| $GL_n(\R)$ | $\lvert\det g\rvert^{-n}\prod_{i,j}\dd g_{ij}$ | 是 |
| $SU(2)\cong S^3$ | 归一化的球面面积测度 | 是 |
| 仿射群 $\{x\mapsto ax+b:\ a>0\}$ | 左：$\frac{\dd a\,\dd b}{a^2}$；右：$\frac{\dd a\,\dd b}{a}$ | 否 |

第一行说明：下面关于紧群的一切结论，都把有限群的表示论作为特例包含在内。

## 酉化、完全可约与正交关系

紧群 $G$ 的（有限维）**表示**指连续同态 $\pi:G\to GL(V)$，$V$ 是有限维复向量空间。

**定理（酉化）** 紧群的有限维表示 $(\pi,V)$ 上存在 $G$-不变的 Hermite 内积；于是每个 $\pi(g)$ 是酉变换，并且 $V$ **完全可约**。

证明就是“对群求平均”：任取内积 $(\cdot,\cdot)$，令 $\langle u,v\rangle=\int_G(\pi(g)u,\pi(g)v)\,\dd g$。它正定（被积函数连续且对 $u=v\ne0$ 恒正），由右不变性它是 $G$-不变的。不变子空间的正交补仍不变，对维数归纳就得到完全可约性。

紧性不能去掉：$\R$ 的表示 $t\mapsto\begin{pmatrix}1&t\\0&1\end{pmatrix}$ 不完全可约（例 2）。

Schur 引理照旧成立：不可约表示之间的 $G$-等变线性映射或者是零、或者是同构；不可约表示到自身的等变映射是数乘。由此得到：

**定理（Schur 正交关系）** 设 $\pi,\sigma$ 是紧群 $G$ 的不可约酉表示，$\pi_{ij}(g)=\langle\pi(g)e_j,e_i\rangle$ 是 $\pi$ 在一组标准正交基下的矩阵元，$d_\pi=\dim\pi$。则

$$\int_G\pi_{ij}(g)\overline{\sigma_{kl}(g)}\,\dd g=0\ \ (\pi\not\cong\sigma),\qquad\int_G\pi_{ij}(g)\overline{\pi_{kl}(g)}\,\dd g=\frac1{d_\pi}\delta_{ik}\delta_{jl}.$$

证明思路：对任意线性映射 $A:V_\sigma\to V_\pi$，平均 $\tilde A=\int_G\pi(g)A\sigma(g)^{-1}\dd g$ 是等变的。由 Schur 引理，$\pi\not\cong\sigma$ 时 $\tilde A=0$；$\pi=\sigma$ 时 $\tilde A=\frac{\operatorname{tr}A}{d_\pi}I$。取 $A$ 为矩阵单位，逐个读出矩阵元即得。

对**特征标** $\chi_\pi(g)=\operatorname{tr}\pi(g)$，记 $\langle\phi,\psi\rangle=\int_G\phi\,\overline\psi\,\dd g$，正交关系给出 $\langle\chi_\pi,\chi_\sigma\rangle=\delta_{\pi\sigma}$。和有限群一样：$\pi$ 在表示 $V$ 中的重数是 $\langle\chi_V,\chi_\pi\rangle$；$V$ 不可约当且仅当 $\langle\chi_V,\chi_V\rangle=1$；表示由特征标决定；不动点空间的维数是 $\dim V^G=\int_G\chi_V\,\dd g$。

## Peter–Weyl 定理

$L^2(G)$ 是关于 Haar 测度平方可积的函数构成的 Hilbert 空间。$G$ 通过右平移 $(R_gf)(x)=f(xg)$ 作用在它上面，由测度的不变性这是酉表示，称为**右正则表示**；左平移 $(L_gf)(x)=f(g^{-1}x)$ 给出左正则表示。

形如 $g\mapsto\langle\pi(g)u,v\rangle$ 的函数称为表示 $\pi$ 的**矩阵系数**。记 $\hat G$ 为 $G$ 的不可约酉表示的同构类的集合，$\mathcal M_\pi$ 为 $\pi$ 的矩阵系数张成的空间（$\dim\mathcal M_\pi=d_\pi^2$），$\mathcal M=\bigoplus_{\pi\in\hat G}\mathcal M_\pi$。

**定理（Peter–Weyl）** 设 $G$ 是紧群。

1. **稠密性**：$\mathcal M$ 在 $C(G)$ 中按一致范数稠密，从而在 $L^2(G)$ 中稠密。
2. **正交基**：$\{\sqrt{d_\pi}\,\pi_{ij}:\ \pi\in\hat G,\ 1\le i,j\le d_\pi\}$ 是 $L^2(G)$ 的标准正交基。等价地，

$$L^2(G)=\widehat{\bigoplus_{\pi\in\hat G}}\ \mathcal M_\pi\qquad(\text{Hilbert 空间直和}),$$

在右正则表示下，$\mathcal M_\pi$ 同构于 $d_\pi$ 份 $\pi$：**每个不可约表示出现的重数等于它的维数**。
3. **类函数**：不可约特征标 $\{\chi_\pi\}$ 是 $L^2$ 类函数空间的标准正交基。
4. $G$ 在 Hilbert 空间上的每个酉表示都是有限维不可约子表示的 Hilbert 直和。特别地，紧群的不可约酉表示都是**有限维**的。

第 2 条中的正交性就是 Schur 正交关系，真正的内容是完备性（第 1 条）。对有限群，第 2 条化为 $|G|=\sum_\pi d_\pi^2$。对 $f\in L^2(G)$ 有展开式和 Parseval 等式

$$f=\sum_{\pi}d_\pi\sum_{i,j}\langle f,\pi_{ij}\rangle\,\pi_{ij},\qquad\|f\|^2=\sum_\pi d_\pi\sum_{i,j}|\langle f,\pi_{ij}\rangle|^2,$$

级数按 $L^2$ 范数收敛。

**证明思路。** 需要用到紧自伴算子的谱定理（属于泛函分析中紧算子的内容），这里只说想法。

1. 取连续函数 $\phi$ 满足 $\phi(g^{-1})=\overline{\phi(g)}$，考虑卷积算子 $(T_\phi f)(x)=\int_G\phi(xy^{-1})f(y)\,\dd y$。它的积分核连续，所以是 $L^2(G)$ 上的紧自伴算子；并且它与所有右平移 $R_g$ 交换。
2. 由谱定理，$T_\phi$ 的每个非零特征值的特征子空间 $E_\lambda$ 是有限维的，又在右平移下不变。有限维右不变子空间里的函数都是矩阵系数：若 $f_1,\dots,f_n$ 是一组基，$f_i(xg)=\sum_jc_{ji}(g)f_j(x)$，取 $x=e$ 得 $f_i(g)=\sum_jf_j(e)c_{ji}(g)$。
3. 让 $\phi$ 取成集中在 $e$ 附近、积分为 $1$ 的非负函数，$T_\phi f$ 就一致逼近连续函数 $f$；而 $T_\phi f$ 可以用各 $E_\lambda$ 中的函数逼近。

**推论** 紧李群有忠实的有限维表示，因而同构于某个 $U(n)$ 的闭子群。也就是说，紧李群都是矩阵李群。

**两个例子。**

- $G=S^1$：交换群的不可约表示都是一维的，即特征 $\chi_n(e^{i\theta})=e^{in\theta}$（$n\in\Z$）。Peter–Weyl 定理断言 $\{e^{in\theta}\}$ 是 $L^2(S^1)$ 的标准正交基（Fourier 级数），三角多项式在连续函数中一致稠密（Weierstrass 逼近定理）。
- $G=SU(2)$：不可约表示是 $V_n=\operatorname{Sym}^n\C^2$（$n=0,1,2,\dots$），$\dim V_n=n+1$，所以 $L^2(SU(2))=\widehat\bigoplus_n\mathcal M_n$，$\dim\mathcal M_n=(n+1)^2$。

定理的第 3 条还给出判断“不可约表示找全了没有”的办法：一族不可约表示是全部，当且仅当它们的特征标张成的空间在类函数中稠密。

## 极大环面

同构于 $T^k=(S^1)^k$ 的李群称为**环面**；紧连通的交换李群都是环面。设 $G$ 是**紧连通**李群，$G$ 中在包含关系下极大的环面子群称为**极大环面**。

**定理（极大环面定理，Cartan）** 设 $G$ 是紧连通李群，$T$ 是一个极大环面。

1. $G$ 的每个元素都共轭于 $T$ 中的某个元素：$G=\bigcup_{x\in G}xTx^{-1}$。
2. 任意两个极大环面共轭。因此 $\dim T$ 不依赖于选取，称为 $G$ 的**秩**。

对 $G=U(n)$、$T=$ 对角酉矩阵，第 1 条就是“酉矩阵可以酉对角化”。一般情形的证明需要拓扑：结论等价于 $G$ 的每个元素左乘在齐性空间 $G/T$ 上有不动点（$gxT=xT$ 即 $x^{-1}gx\in T$）。$G$ 连通，所以左乘 $g$ 同伦于恒等映射，由 Lefschetz 不动点定理，只要 $G/T$ 的 Euler 示性数非零，不动点就存在。要算出这个示性数，取 $t\in T$ 使它的幂在 $T$ 中稠密：左乘 $t$ 的不动点恰是有限集 $N_G(T)/T$ 中的点，每个点的指标都是 $1$，所以 $\chi(G/T)=|N_G(T)/T|>0$。

**推论**

- 紧连通李群的指数映射 $\exp:\mathfrak g\to G$ 是满射（环面上 $\exp$ 满，而每个元素都在某个极大环面里）。
- $T$ 的中心化子就是 $T$ 自己；$G$ 的中心 $Z(G)$ 含于每个极大环面。
- 连续类函数由它在 $T$ 上的限制决定。

**Weyl 群。** $W=N_G(T)/T$ 是有限群，通过共轭作用在 $T$ 上。$T$ 中两个元素在 $G$ 中共轭，当且仅当它们在同一个 $W$-轨道里。所以 $G$ 的共轭类与轨道空间 $T/W$ 一一对应，$G$ 上的连续类函数与 $T$ 上的 $W$-不变连续函数一一对应。

| $G$ | 极大环面 $T$ | 秩 | $W$ |
| --- | --- | --- | --- |
| $U(n)$ | $\operatorname{diag}(e^{i\theta_1},\dots,e^{i\theta_n})$ | $n$ | $S_n$（置换对角元） |
| $SU(n)$ | 同上，且 $\theta_1+\cdots+\theta_n\in2\pi\Z$ | $n-1$ | $S_n$ |
| $SO(2n)$ | $n$ 个 $2\times2$ 旋转块 | $n$ | 阶为 $2^{n-1}n!$ |
| $SO(2n+1)$ | $n$ 个 $2\times2$ 旋转块，再加一个 $1$ | $n$ | 阶为 $2^{n}n!$ |

**Weyl 积分公式。** 类函数在 $G$ 上的积分可以化到 $T$ 上，代价是一个密度因子。对 $U(n)$，

$$\int_{U(n)}f(g)\,\dd g=\frac1{n!}\int_{T}f(t)\prod_{j<k}\big|e^{i\theta_j}-e^{i\theta_k}\big|^2\,\dd t,$$

其中 $\dd t$ 是 $T$ 的归一化 Haar 测度。对 $SU(2)$，记 $t_\theta=\operatorname{diag}(e^{i\theta},e^{-i\theta})$，公式成为

$$\int_{SU(2)}f(g)\,\dd g=\frac2\pi\int_0^\pi f(t_\theta)\sin^2\theta\,\dd\theta.$$

这可以直接看出：在 $SU(2)\cong S^3$ 中，$t_\theta$ 的共轭类是迹等于 $2\cos\theta$ 的元素，即半径为 $\sin\theta$ 的二维球面，面积 $4\pi\sin^2\theta$；而 $S^3$ 的总体积是 $2\pi^2$。

把 Peter–Weyl 定理（特征标是类函数的正交基）与 Weyl 积分公式（类函数的内积可以在 $T$ 上算）合起来，就能在环面上用 Fourier 分析把不可约特征标全部求出来。对 $SU(2)$ 的做法见例 1 和题库；一般情形的结果就是 Weyl 特征标公式。

# 例题

## 例 1：$SU(2)$ 的特征标

设 $V_n=\operatorname{Sym}^n\C^2$ 是 $SU(2)$ 在 $n$ 次齐次二元多项式上的表示。(1) 求特征标 $\chi_n$ 在 $t_\theta=\operatorname{diag}(e^{i\theta},e^{-i\theta})$ 处的值；(2) 验证 $\langle\chi_m,\chi_n\rangle=\delta_{mn}$；(3) 分解 $V_1\otimes V_2$。

### 解

**(1)** 设 $x,y$ 是 $\C^2$ 的坐标基，$t_\theta$ 把 $x\mapsto e^{i\theta}x$，$y\mapsto e^{-i\theta}y$。单项式 $x^{n-k}y^k$（$0\le k\le n$）是特征向量，特征值 $e^{i(n-2k)\theta}$。所以

$$\chi_n(t_\theta)=\sum_{k=0}^ne^{i(n-2k)\theta}=\frac{e^{i(n+1)\theta}-e^{-i(n+1)\theta}}{e^{i\theta}-e^{-i\theta}}=\frac{\sin(n+1)\theta}{\sin\theta}.$$

$SU(2)$ 的每个元素都共轭于某个 $t_\theta$，所以这就决定了 $\chi_n$。

**(2)** $\chi_n$ 取实值。由 Weyl 积分公式，

$$\langle\chi_m,\chi_n\rangle=\frac2\pi\int_0^\pi\frac{\sin(m+1)\theta}{\sin\theta}\cdot\frac{\sin(n+1)\theta}{\sin\theta}\cdot\sin^2\theta\,\dd\theta=\frac2\pi\int_0^\pi\sin(m+1)\theta\,\sin(n+1)\theta\,\dd\theta=\delta_{mn},$$

最后一步用了 $\int_0^\pi\sin k\theta\sin l\theta\,\dd\theta=\frac\pi2\delta_{kl}$（$k,l\ge1$）。密度 $\sin^2\theta$ 恰好消掉分母。于是每个 $V_n$ 不可约（$\langle\chi_n,\chi_n\rangle=1$），并且两两不同构。

**(3)** 张量积的特征标是乘积。$\chi_1(t_\theta)=2\cos\theta$，由积化和差 $2\cos\theta\sin3\theta=\sin4\theta+\sin2\theta$，

$$\chi_1\chi_2=\frac{2\cos\theta\,\sin3\theta}{\sin\theta}=\frac{\sin4\theta}{\sin\theta}+\frac{\sin2\theta}{\sin\theta}=\chi_3+\chi_1.$$

表示由特征标决定，所以 $V_1\otimes V_2\cong V_3\oplus V_1$；维数 $2\times3=4+2$。

## 例 2：紧性不可少

考虑加法群 $\R$ 的二维表示 $\rho(t)=\begin{pmatrix}1&t\\0&1\end{pmatrix}$。证明它不完全可约、$\C^2$ 上不存在 $\rho$-不变的内积，并指出“求平均”的论证在哪里失效。

### 解

**不完全可约。** $\rho(s)\rho(t)=\rho(s+t)$，确是表示。一维不变子空间由所有 $\rho(t)$ 的公共特征向量张成。$t\ne0$ 时 $\rho(t)$ 只有特征值 $1$，特征向量只有 $e_1$ 的倍数。所以 $\C e_1$ 是唯一的一维不变子空间，它没有不变的补空间，$\rho$ 可约但不是不可约表示的直和。

**没有不变内积。** 若有不变内积，$\C e_1$ 的正交补就是不变的补空间，矛盾。换个说法：不变内积下 $\rho(1)$ 是酉变换，酉变换可对角化，但 $\rho(1)$ 是非平凡的 Jordan 块。

**平均为什么失败。** $\R$ 的 Haar 测度是 Lebesgue 测度，总测度无穷，不能归一化。形式地写出 $\langle u,v\rangle=\int_{\R}(\rho(t)u,\rho(t)v)\,\dd t$，取 $u=v=e_2$：$\rho(t)e_2=(t,1)^{\mathsf T}$，被积函数是 $t^2+1$，积分发散。

对比：紧群 $S^1$ 的每个有限维表示都是若干特征 $e^{in\theta}$ 的直和。$\R$ 与 $S^1$ 的李代数相同，表示论的差别完全来自紧性。

## 例 3：$SO(3)$ 的极大环面与共轭类

求 $SO(3)$ 的一个极大环面 $T$、秩、Weyl 群，并描述共轭类。

### 解

**极大环面。** 取 $T=\{R_z(\theta)\}$ 为绕 $z$ 轴的旋转全体，$T\cong S^1$。它是极大的：与所有 $R_z(\theta)$ 交换的旋转必须保持 $z$ 轴这条直线，且不能把它反向（绕水平轴转 $\pi$ 的旋转把 $R_z(\theta)$ 共轭成 $R_z(-\theta)$，不与之交换），所以仍是绕 $z$ 轴的旋转。于是 $T$ 的中心化子是 $T$，$T$ 不含于更大的连通交换子群。秩为 $1$。

**每个元素共轭于 $T$ 的元素。** 每个旋转都有转轴（$1$ 是特征值）。取 $x\in SO(3)$ 把 $z$ 轴转到这条转轴，则 $x^{-1}gx$ 是绕 $z$ 轴的旋转。这正是极大环面定理的第 1 条。

**Weyl 群。** $N(T)$ 由保持 $z$ 轴这条直线的旋转组成：除了 $T$，还有绕水平轴转 $\pi$ 的旋转，它们把 $z$ 轴反向。$N(T)/T\cong\Z/2$，非平凡元在 $T$ 上的作用是 $R_z(\theta)\mapsto R_z(-\theta)$。

**共轭类。** $T/W$ 就是 $\theta\in[0,\pi]$：共轭类由转角 $\theta\in[0,\pi]$ 决定，等价地由迹 $1+2\cos\theta$ 决定。转角相同、转轴不同的旋转彼此共轭。

顺带一提，对角矩阵 $\{I,\operatorname{diag}(1,-1,-1),\operatorname{diag}(-1,1,-1),\operatorname{diag}(-1,-1,1)\}$ 是 $SO(3)$ 的极大交换子群，但它不连通，不是环面，也不含于任何一个极大环面（$S^1$ 中只有一个二阶元）。

# 易错点

- 默认 Haar 测度左右都不变。一般的局部紧群只保证左不变测度存在唯一；左右一致（幺模）是额外的性质，紧群、交换群有，仿射群 $ax+b$ 就没有。
- 以为每个不可约表示在 $L^2(G)$ 里只出现一次。重数等于维数 $d_\pi$；只有交换群（$d_\pi$ 全为 $1$）才各出现一次。
- 把 Peter–Weyl 展开当成一致收敛。展开式按 $L^2$ 范数收敛；“在 $C(G)$ 中稠密”只说连续函数可以被矩阵系数的某些线性组合一致逼近，不是说展开式的部分和一致收敛——Fourier 级数已经如此。
- 把极大环面等同于极大交换子群。极大环面是极大交换子群，反过来不对：$SO(3)$ 中的四元对角子群是极大交换的，但不是环面。
- 忘记“紧”和“连通”。完全可约性、不可约酉表示有限维都依赖紧性；“每个元素落在某个极大环面里”“$\exp$ 是满射”还依赖连通性，$O(2)$ 中的反射就不在任何环面里。

# 题库

## [tf] 难度1
紧群的每个有限维连续复表示都是不可约表示的直和。

= 对

### 解析
对任意内积关于归一化 Haar 测度求平均，得到 $G$-不变的内积；不变子空间的正交补仍不变，对维数归纳即得完全可约。这是 Maschke 定理的直接推广，把 $\frac1{|G|}\sum_g$ 换成了 $\int_G\dd g$。

## [choice] 难度2
乘法群 $(\R_{>0},\times)$ 上的 Haar 测度是（相差常数倍）

- ( ) $\dd x$
- (x) $\dfrac{\dd x}{x}$
- ( ) $\dfrac{\dd x}{x^2}$
- ( ) $x\,\dd x$

### 解析
要求对任意 $a>0$ 有 $\int_0^\infty f(ax)\,\dd\mu(x)=\int_0^\infty f(x)\,\dd\mu(x)$。令 $u=ax$，$\frac{\dd x}{x}=\frac{\dd u}{u}$，所以 $\frac{\dd x}{x}$ 不变。Lebesgue 测度 $\dd x$ 在伸缩下会多出因子 $\frac1a$，它是加法群的 Haar 测度，不是乘法群的。也可以用同构 $\exp:(\R,+)\to(\R_{>0},\times)$ 把 $\dd t$ 搬过来：$x=e^t$，$\dd t=\frac{\dd x}{x}$。

## [fill] 难度2
$SO(5)$ 的秩（极大环面的维数）是 ____。

= 2

### 解析
$SO(2n+1)$ 的极大环面由 $n$ 个 $2\times2$ 旋转块再加一个 $1$ 组成，维数为 $n$。$5=2\times2+1$，所以秩为 $2$：极大环面是 $\operatorname{diag}(R(\theta_1),R(\theta_2),1)$。

## [fill] 难度2
$SU(2)$ 的 $3$ 维不可约表示在右正则表示 $L^2(SU(2))$ 中出现的重数是 ____。

= 3

### 解析
由 Peter–Weyl 定理，每个不可约表示 $\pi$ 在正则表示中的重数等于它的维数 $d_\pi$：$\pi$ 的矩阵系数空间 $\mathcal M_\pi$ 是 $d_\pi^2$ 维的，在右平移下分解成 $d_\pi$ 份 $\pi$。这里 $d_\pi=3$。

## [tf] 难度3
紧李群的每个元素都落在某个极大环面中。

= 错

### 解析
这个结论需要群**连通**。反例：$O(2)$ 是紧李群，但环面是连通的、含单位元，所以 $O(2)$ 的环面都含于单位分支 $SO(2)$；行列式为 $-1$ 的反射不在任何环面里。对紧连通李群，结论成立（极大环面定理）。

## [choice] 难度3
设 $\dd g$ 是 $SU(2)$ 的归一化 Haar 测度。$\displaystyle\int_{SU(2)}|\operatorname{tr}g|^2\,\dd g$ 等于

- ( ) $\dfrac12$
- (x) $1$
- ( ) $2$
- ( ) $4$

### 解析
$\operatorname{tr}g$ 是标准表示 $\C^2=V_1$ 的特征标 $\chi_1$，而 $V_1$ 不可约，所以 $\int|\chi_1|^2\dd g=\langle\chi_1,\chi_1\rangle=1$。用 Weyl 积分公式验算：$\frac2\pi\int_0^\pi4\cos^2\theta\sin^2\theta\,\dd\theta=\frac2\pi\int_0^\pi\sin^22\theta\,\dd\theta=1$。$4$ 是被积函数在单位元处的值，$2$ 是表示的维数，都不是平均值。

## [multi] 难度3
设 $G$ 是**非交换**的紧李群。下列结论正确的有

- (x) $G$ 的每个不可约酉表示都是有限维的
- (x) 矩阵系数张成的空间在 $C(G)$ 中按一致范数稠密
- ( ) 每个不可约表示在右正则表示 $L^2(G)$ 中都恰好出现一次
- (x) $G$ 同构于某个酉群 $U(n)$ 的闭子群

### 解析
“不可约酉表示有限维”和“矩阵系数稠密”是 Peter–Weyl 定理的内容；由稠密性可得忠实的有限维酉表示，于是 $G$ 嵌入某个 $U(n)$ 成为闭子群。“恰好出现一次”不对：重数等于维数 $d_\pi$，而非交换的紧群一定有维数大于 $1$ 的不可约表示（否则一个忠实表示分解成一维表示的直和，$G$ 就同构于对角矩阵群的子群，是交换的）。

## [choice] 难度3
$U(n)$ 取极大环面 $T$ 为对角酉矩阵全体。Weyl 群 $N(T)/T$ 同构于

- (x) 对称群 $S_n$
- ( ) 循环群 $\Z/n$
- ( ) $(\Z/2)^n$
- ( ) 平凡群

### 解析
$N(T)$ 由“每行每列恰有一个非零元”的酉矩阵（置换矩阵乘以对角酉矩阵）组成，模去 $T$ 后剩下置换，$W\cong S_n$，它在 $T$ 上的作用是置换对角元。这对应于线性代数的事实：酉矩阵的共轭类由特征值的**无序**组决定。

## [tf] 难度3
仿射群 $G=\{x\mapsto ax+b:\ a>0,\ b\in\R\}$ 上的左 Haar 测度同时也是右不变的。

= 错

### 解析
用 $(a,b)$ 作坐标，乘法是 $(a,b)(a',b')=(aa',ab'+b)$。左乘 $(a,b)$ 把 $(a',b')$ 变成 $(aa',ab'+b)$，Jacobi 行列式为 $a^2$，所以左 Haar 测度是 $\frac{\dd a\,\dd b}{a^2}$。右乘 $(a',b')$ 把 $(a,b)$ 变成 $(aa',ab'+b)$，Jacobi 行列式为 $a'$，右 Haar 测度是 $\frac{\dd a\,\dd b}{a}$。两者不成比例，这个群不是幺模的。

## [fill] 难度4
设 $\dd g$ 是 $SU(2)$ 的归一化 Haar 测度。$\displaystyle\int_{SU(2)}|\operatorname{tr}g|^4\,\dd g=$ ____。

= 2

### 解析
$\operatorname{tr}g=\chi_1$ 取实值，$|\chi_1|^4=|\chi_1^2|^2$。$\chi_1^2$ 是 $V_1\otimes V_1$ 的特征标，而 $V_1\otimes V_1\cong V_2\oplus V_0$，所以 $\chi_1^2=\chi_2+\chi_0$，由正交关系 $\langle\chi_1^2,\chi_1^2\rangle=1+1=2$。直接积分验算：$\frac2\pi\int_0^\pi16\cos^4\theta\sin^2\theta\,\dd\theta=\frac{32}\pi\cdot\frac\pi{16}=2$。

## [choice] 难度4
下列 $SO(3)$ 的子群中，是极大交换子群但**不是**极大环面的是

- ( ) 绕 $z$ 轴的全体旋转
- ( ) $\{I,\ \operatorname{diag}(-1,-1,1)\}$
- (x) $\{I,\ \operatorname{diag}(1,-1,-1),\ \operatorname{diag}(-1,1,-1),\ \operatorname{diag}(-1,-1,1)\}$
- ( ) 绕 $z$ 轴转 $0^\circ$、$120^\circ$、$240^\circ$ 的三个旋转

### 解析
四元对角子群是交换的。与 $\operatorname{diag}(1,-1,-1)$ 和 $\operatorname{diag}(-1,1,-1)$ 都交换的矩阵必须保持它们的每个特征子空间，即三条坐标轴，所以是对角矩阵；$SO(3)$ 中的对角矩阵恰是这四个。因此它是极大交换子群，但它是有限群，不是环面。绕 $z$ 轴的全体旋转是极大环面。二元群和三元群都含于“绕 $z$ 轴的全体旋转”这个更大的交换子群，不是极大交换的。

## [open] 难度4
设 $(\pi,V)$ 是紧群 $G$ 的有限维连续复表示。证明：(1) $V$ 上存在 $G$-不变的 Hermite 内积；(2) $V$ 的每个不变子空间都有不变的补空间，从而 $V$ 是不可约表示的直和。

### 解析
(1) 任取 $V$ 上的一个 Hermite 内积 $(\cdot,\cdot)$，令

$$\langle u,v\rangle=\int_G\big(\pi(g)u,\pi(g)v\big)\,\dd g,$$

其中 $\dd g$ 是归一化 Haar 测度。被积函数关于 $g$ 连续，$G$ 紧，积分有意义。它对 $u$ 线性、对 $v$ 共轭线性、Hermite 对称，因为被积函数逐点如此。正定性：若 $u\ne0$，则 $\pi(g)u\ne0$，$g\mapsto(\pi(g)u,\pi(g)u)$ 是恒正的连续函数，积分为正。不变性：对 $h\in G$，

$$\langle\pi(h)u,\pi(h)v\rangle=\int_G\big(\pi(gh)u,\pi(gh)v\big)\,\dd g=\int_G\big(\pi(g)u,\pi(g)v\big)\,\dd g=\langle u,v\rangle,$$

第二个等号用了 Haar 测度的右不变性（紧群幺模）。

(2) 设 $U\subseteq V$ 是不变子空间，$U^\perp$ 是它关于 $\langle\cdot,\cdot\rangle$ 的正交补，则 $V=U\oplus U^\perp$。对 $w\in U^\perp$、$u\in U$、$g\in G$，

$$\langle\pi(g)w,u\rangle=\langle w,\pi(g^{-1})u\rangle=0,$$

因为 $\pi(g^{-1})u\in U$。所以 $U^\perp$ 不变。对 $\dim V$ 归纳：若 $V$ 不可约则已完成；否则取非零的真不变子空间 $U$，$V=U\oplus U^\perp$，两个直和项维数都更小，由归纳假设各自是不可约表示的直和。

## [open] 难度5
已知 $SU(2)$ 的表示 $V_n=\operatorname{Sym}^n\C^2$（$n\ge0$）的特征标为 $\chi_n(t_\theta)=\dfrac{\sin(n+1)\theta}{\sin\theta}$，且类函数的积分满足 $\int_{SU(2)}f\,\dd g=\frac2\pi\int_0^\pi f(t_\theta)\sin^2\theta\,\dd\theta$。证明：$\{V_n\}_{n\ge0}$ 是 $SU(2)$ 的全部不可约表示（在同构意义下）。

### 解析
**每个 $V_n$ 不可约，且两两不同构。** 由积分公式，

$$\langle\chi_m,\chi_n\rangle=\frac2\pi\int_0^\pi\sin(m+1)\theta\,\sin(n+1)\theta\,\dd\theta=\delta_{mn}.$$

$\langle\chi_n,\chi_n\rangle=1$ 说明 $V_n$ 不可约（把 $V_n$ 分解成不可约表示 $\bigoplus_im_i\pi_i$，则 $\langle\chi_n,\chi_n\rangle=\sum_im_i^2$）；$m\ne n$ 时 $\langle\chi_m,\chi_n\rangle=0$ 说明 $V_m\not\cong V_n$。

**没有别的不可约表示。** 反设 $\pi$ 是不可约表示，不同构于任何 $V_n$，特征标为 $\chi$。由正交关系，$\langle\chi,\chi_n\rangle=0$ 对一切 $n\ge0$ 成立。令 $F(\theta)=\chi(t_\theta)\sin\theta$，它是 $[0,\pi]$ 上的连续函数。$\chi_n$ 取实值，于是

$$0=\langle\chi,\chi_n\rangle=\frac2\pi\int_0^\pi\chi(t_\theta)\,\frac{\sin(n+1)\theta}{\sin\theta}\,\sin^2\theta\,\dd\theta=\frac2\pi\int_0^\pi F(\theta)\sin(n+1)\theta\,\dd\theta.$$

即 $F$ 关于正弦系 $\{\sin k\theta\}_{k\ge1}$ 的 Fourier 系数全为零。正弦系是 $L^2[0,\pi]$ 的完备正交系，所以 $F=0$ 几乎处处成立；$F$ 连续，故 $F\equiv0$。于是 $\chi(t_\theta)=0$ 对 $\theta\in(0,\pi)$ 成立，由连续性在 $\theta=0$ 处也有 $\chi(I)=0$。但 $\chi(I)=\dim\pi\ge1$，矛盾。

这个论证正是 Peter–Weyl 定理第 3 条的用法：特征标 $\chi_n$ 已经张成类函数空间的稠密子空间，就不可能再有与它们全都正交的不可约特征标。
