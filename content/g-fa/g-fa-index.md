---
id: g-fa-index
summary: Fredholm 指标在扰动下不变；Toeplitz 算子的指标是卷绕数，Atiyah–Singer 定理处理椭圆算子。
---

# 直觉

线性代数里有一个容易被忽略的事实。对线性映射 $T:\C^n\to\C^m$，核的维数会随 $T$ 变化，余核（值域的补）的维数也会变化，但两者之差

$$\dim\ker T-\dim\mathrm{coker}\,T=n-m$$

与 $T$ 无关，这就是秩—零化度定理。换成方程的语言：“齐次方程解的自由度”减去“非齐次方程可解所需的约束个数”只取决于未知数与方程的个数。

到了无穷维，$n-m$ 成了没有意义的 $\infty-\infty$。但只要核与余核都是有限维的（这样的算子叫 Fredholm 算子），左边的差仍然有定义，称为指标。它保留了有限维时的刚性：把算子稍微扰动一下，核的维数可能跳变，余核的维数也跟着跳，差却不动。一个取整数值而又连续依赖于算子的量只能是局部常数，所以指标是一个**同伦不变量**。

无穷维真正的新现象是指标可以不为零。$\ell^2$ 上的右移位是单射，值域却差了一维，指标是 $-1$，任何小扰动和紧扰动都改变不了这一点。指标不为零是拓扑上的障碍。最干净的例子是 Toeplitz 算子：它的指标等于符号函数绕原点的圈数的相反数。左边是分析量（解空间的维数），右边是拓扑量（卷绕数）。Atiyah–Singer 指标定理说的是同一件事的终极版本：紧流形上椭圆微分算子的指标，等于由它的主符号决定的一个拓扑不变量，可以用示性类积分出来。Gauss–Bonnet 公式、Riemann–Roch 定理、Hirzebruch 符号差定理都是它的特例。

# 讲解

本篇中 $H$ 是可分的无穷维复 Hilbert 空间，$K(H)$ 是紧算子全体，$S$ 是 $\ell^2(\N)$ 上的单向移位 $Se_k=e_{k+1}$（$k\ge0$）。

## Fredholm 算子与指标

**定义** 有界算子 $T:H_1\to H_2$ 称为 **Fredholm 算子**，如果 $\ker T$ 有限维，且值域 $\mathrm{Ran}\,T$ 是余维数有限的闭子空间。它的**指标**是

$$\mathrm{ind}\,T=\dim\ker T-\dim\mathrm{coker}\,T=\dim\ker T-\dim\ker T^*,$$

其中 $\mathrm{coker}\,T=H_2/\mathrm{Ran}\,T\cong(\mathrm{Ran}\,T)^\perp=\ker T^*$。

| 算子 | $\dim\ker$ | $\dim\mathrm{coker}$ | 指标 |
| --- | --- | --- | --- |
| $T:\C^n\to\C^m$ | $n-\mathrm{rank}\,T$ | $m-\mathrm{rank}\,T$ | $n-m$ |
| $I+K$，$K$ 紧 | $k$ | $k$ | $0$（Fredholm 择一） |
| $S^n$ | $0$ | $n$ | $-n$ |
| $(S^*)^n$ | $n$ | $0$ | $n$ |

无穷维空间上的紧算子不是 Fredholm 算子；$L^2[0,1]$ 上乘以 $x$ 的算子是单射、值域稠密，但值域不闭，也不是。

**定理 1（Atkinson）** $T\in B(H)$ 是 Fredholm 算子，当且仅当它“模紧算子可逆”：存在 $R\in B(H)$ 使 $RT-I$ 与 $TR-I$ 都是紧算子。

换句话说，记 **Calkin 代数** $Q(H)=B(H)/K(H)$，商映射为 $\pi$，则 $T$ 是 Fredholm 算子当且仅当 $\pi(T)$ 在 $Q(H)$ 中可逆。$\pi(T)$ 在 $Q(H)$ 中的谱叫 $T$ 的**本质谱** $\sigma_{\mathrm{ess}}(T)$。

**定理 2（指标的性质）** 设 $T,T'$ 是 Fredholm 算子。

1. （可加性）$T'T$ 是 Fredholm 算子，$\mathrm{ind}(T'T)=\mathrm{ind}\,T'+\mathrm{ind}\,T$；$\mathrm{ind}\,T^*=-\mathrm{ind}\,T$。
2. （小扰动）存在 $\varepsilon>0$，使得 $\|A-T\|<\varepsilon$ 时 $A$ 也是 Fredholm 算子，且 $\mathrm{ind}\,A=\mathrm{ind}\,T$。即 Fredholm 算子全体 $\mathcal F$ 是开集，指标在其上局部常值。
3. （紧扰动）对任意紧算子 $K$，$\mathrm{ind}(T+K)=\mathrm{ind}\,T$。
4. （同伦不变性）若 $t\mapsto T_t$（$0\le t\le1$）是按范数连续的一族 Fredholm 算子，则 $\mathrm{ind}\,T_0=\mathrm{ind}\,T_1$。

第 2 条的证明把问题化成有限维的秩—零化度定理。按 $H_1=(\ker T)^\perp\oplus\ker T$ 与 $H_2=\mathrm{Ran}\,T\oplus(\mathrm{Ran}\,T)^\perp$ 把算子写成分块矩阵，$T=\begin{pmatrix}T_{11}&0\\0&0\end{pmatrix}$，$T_{11}$ 可逆。与 $T$ 充分接近的 $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ 中 $a$ 仍可逆，于是

$$\begin{pmatrix}1&0\\-ca^{-1}&1\end{pmatrix}\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}1&-a^{-1}b\\0&1\end{pmatrix}=\begin{pmatrix}a&0\\0&d-ca^{-1}b\end{pmatrix}.$$

两侧乘的都是可逆算子，不改变核与余核的维数。右边的指标等于 $d-ca^{-1}b:\ker T\to(\mathrm{Ran}\,T)^\perp$ 的指标，这是两个有限维空间之间的线性映射，指标是 $\dim\ker T-\dim(\mathrm{Ran}\,T)^\perp=\mathrm{ind}\,T$，与 $A$ 无关。

第 4 条由第 2 条和区间的连通性得出。第 3 条：由 Atkinson 定理，$T+tK$（$0\le t\le1$）是一条 Fredholm 算子的连续道路。

事实上 $\mathrm{ind}$ 给出 $\mathcal F$ 的道路连通分支与 $\Z$ 的一一对应：两个 Fredholm 算子可以用 Fredholm 算子的连续道路相连，当且仅当它们指标相同。更进一步（Atiyah–Jänich 定理），对紧 Hausdorff 空间 $X$，一族 Fredholm 算子 $x\mapsto T_x$ 的“指标丛” $[\ker T_x]-[\mathrm{coker}\,T_x]$（核的维数随 $x$ 跳变时，先作有限秩修正使它成为向量丛）给出同构

$$[X,\mathcal F]\cong K(X),$$

即 $\mathcal F$ 是拓扑 K 理论的分类空间。$X$ 为一点时这就是 $\pi_0(\mathcal F)\cong\Z$。指标理论与 K 理论的联系由此而来。

## Toeplitz 算子

**Hardy 空间** $H^2(\mathbb T)$ 是 $L^2(\mathbb T)$ 中由 $\{z^n:n\ge0\}$ 张成的闭子空间，$P$ 是到它上面的正交投影。对 $f\in C(\mathbb T)$，**Toeplitz 算子**是

$$T_f:H^2(\mathbb T)\to H^2(\mathbb T),\qquad T_fg=P(fg),$$

$f$ 称为它的**符号**。在基 $\{z^n\}_{n\ge0}$ 下，$T_f$ 的矩阵元是 $\langle T_fz^n,z^m\rangle=\hat f(m-n)$，沿每条对角线为常数。特别地 $T_z=S$，$T_{\bar z}=S^*$。

基本性质：$f\mapsto T_f$ 线性，$T_f^*=T_{\bar f}$，$\|T_f\|=\|f\|_\infty$。它不保持乘法（$T_{\bar z}T_z=I$ 而 $T_zT_{\bar z}=I-p_0\ne I$，$p_0$ 是到常数上的投影），但对连续符号，

$$T_fT_g-T_{fg}\in K(H^2).$$

所以 $f\mapsto\pi(T_f)$ 是 $C(\mathbb T)$ 到 Calkin 代数的单的 \*-同态：Toeplitz 算子“模紧算子”构成一份 $C(\mathbb T)$ 的拷贝。

对在圆周上处处不为零的连续函数 $f$，记 $\mathrm{wind}(f)$ 为闭曲线 $\theta\mapsto f(e^{i\theta})$ 绕原点的**卷绕数**。$f$ 光滑时

$$\mathrm{wind}(f)=\frac{1}{2\pi i}\oint_{\mathbb T}\frac{f'(z)}{f(z)}\,\dd z;$$

若 $f$ 是某个在闭圆盘上解析的函数的边界值，由辐角原理它等于 $f$ 在开圆盘内的零点个数（计重数）。

**定理 3（Gohberg–Krein）** 设 $f\in C(\mathbb T)$。则 $T_f$ 是 Fredholm 算子当且仅当 $f$ 在 $\mathbb T$ 上没有零点，此时

$$\mathrm{ind}\,T_f=-\mathrm{wind}(f).$$

证明梗概：

- 若 $f$ 无零点，$1/f$ 连续，$T_fT_{1/f}$ 与 $T_{1/f}T_f$ 都等于 $I$ 加紧算子，由 Atkinson 定理 $T_f$ 是 Fredholm 算子。反过来，若 $T_f$ 是 Fredholm 算子，$\pi(T_f)$ 可逆；由于 $f\mapsto\pi(T_f)$ 是单的 \*-同态，谱不变，$f$ 在 $C(\mathbb T)$ 中可逆，即无零点。
- 设 $\mathrm{wind}(f)=n$。因为 $\pi_1(\C\setminus\{0\})\cong\Z$ 由卷绕数分类，存在连续的一族无零点函数 $f_t$ 连接 $f_0=f$ 与 $f_1=z^n$。$\|T_{f_t}-T_{f_s}\|=\|f_t-f_s\|_\infty$，所以 $t\mapsto T_{f_t}$ 是 Fredholm 算子的连续道路，$\mathrm{ind}\,T_f=\mathrm{ind}\,T_{z^n}$。而 $T_{z^n}$ 在 $n\ge0$ 时是 $S^n$，在 $n<0$ 时是 $(S^*)^{|n|}$，指标都是 $-n$。

定理还给出 $\sigma_{\mathrm{ess}}(T_f)=f(\mathbb T)$。再加上 Coburn 引理（$f\ne0$ 时 $T_f$ 与 $T_f^*$ 至少有一个是单射），可知 $T_f$ 可逆当且仅当 $f$ 无零点且卷绕数为零，于是

$$\sigma(T_f)=f(\mathbb T)\cup\{\lambda\notin f(\mathbb T):\mathrm{wind}(f-\lambda)\ne0\}.$$

这个定理是指标定理的原型：指标只依赖于符号的同伦类，并由一个拓扑不变量算出。对矩阵值符号 $f:\mathbb T\to GL_n(\C)$ 结论是 $\mathrm{ind}\,T_f=-\mathrm{wind}(\det f)$，符号的同伦类正是 $K^1(\mathbb T)\cong\Z$ 的元素。

## 椭圆算子与 Atiyah–Singer 指标定理

设 $M$ 是 $n$ 维闭流形（紧、无边），$E,F$ 是其上的复向量丛，$D:\Gamma(E)\to\Gamma(F)$ 是 $m$ 阶线性微分算子。在局部坐标里把最高阶项中的 $\frac{\partial}{\partial x_j}$ 换成 $i\xi_j$，得到**主符号**

$$\sigma_D(x,\xi):E_x\to F_x,\qquad(x,\xi)\in T^*M,$$

它关于 $\xi$ 是 $m$ 次齐次的。若对一切 $\xi\ne0$，$\sigma_D(x,\xi)$ 都可逆，称 $D$ 为**椭圆算子**。例如 Laplace 算子的主符号是 $|\xi|^2$，$d+d^*$ 的主符号的平方也是 $|\xi|^2$，它们是椭圆的；波动算子不是。

**定理 4（椭圆算子的 Fredholm 性）** 闭流形上的椭圆算子，看成适当的 Sobolev 空间之间的有界算子，是 Fredholm 算子。$\ker D$ 与 $\ker D^*$ 都由光滑截面组成，维数有限。**解析指标**

$$\mathrm{ind}\,D=\dim\ker D-\dim\ker D^*$$

只依赖于主符号在椭圆符号中的同伦类。

最后一句话来自定理 2：低阶项是紧扰动，符号的同伦给出 Fredholm 算子的连续道路。在零截面之外 $\sigma_D$ 是丛 $\pi^*E$ 与 $\pi^*F$ 之间的同构（$\pi:T^*M\to M$），这样的数据定义了紧支 K 理论的一个类 $[\sigma_D]\in K_c(T^*M)$，指标只依赖于这个类。

**定理 5（Atiyah–Singer，1963）** 对闭流形 $M$ 上的椭圆算子 $D$，

$$\mathrm{ind}\,D=\mathrm{t\text{-}ind}\,[\sigma_D].$$

右边的**拓扑指标**是一个纯拓扑地定义的同态 $K_c(T^*M)\to\Z$：把 $M$ 嵌入 $\R^N$，用 Thom 同构把 $K_c(T^*M)$ 推到 $K_c(T^*\R^N)=K_c(\R^{2N})$，再用 Bott 周期性 $K_c(\R^{2N})\cong\Z$。经过陈特征，拓扑指标可以写成上同调公式：它等于 $\mathrm{ch}[\sigma_D]$ 与 $\pi^*\mathrm{Td}(TM\otimes\C)$ 的乘积在 $T^*M$ 上的积分（整体符号取决于 $T^*M$ 的定向约定）。对几何中最重要的几类算子，公式化成 $M$ 上的示性类积分：

| 算子 | 解析指标 | 拓扑公式 | 经典名称 |
| --- | --- | --- | --- |
| $d+d^*:\Omega^{\text{偶}}\to\Omega^{\text{奇}}$ | Euler 示性数 $\chi(M)$ | $\int_Me(TM)$ | Chern–Gauss–Bonnet |
| 符号差算子（$\dim M=4k$，定向） | 符号差 $\mathrm{sign}(M)$ | $\int_ML(TM)$ | Hirzebruch 符号差定理 |
| $\bar\partial+\bar\partial^*$，系数在全纯丛 $E$ 中 | $\sum_q(-1)^q\dim H^q(M,E)$ | $\int_M\mathrm{ch}(E)\,\mathrm{Td}(TM)$ | Hirzebruch–Riemann–Roch |
| 自旋流形上的 Dirac 算子 $D^+$ | $\dim\ker D^+-\dim\ker D^-$ | $\int_M\hat A(TM)$ | $\hat A$ 亏格的整性 |

几点说明：

- 第一行用 Hodge 理论就能验证（例 3）。在曲面上 $e(TM)=\frac{K}{2\pi}\,\dd A$，得到 Gauss–Bonnet 公式 $\chi(M)=\frac{1}{2\pi}\int_MK\,\dd A$。
- 第三行在紧 Riemann 面（亏格 $g$）和次数为 $d$ 的全纯线丛 $L$ 上就是 Riemann–Roch 定理：$\dim H^0(M,L)-\dim H^1(M,L)=d+1-g$。
- 第四行右边的 $\hat A$ 亏格按定义只是有理数；指标定理说明在自旋流形上它是整数，因为它是某个算子的指标。
- 奇数维闭流形上椭圆**微分**算子的指标总是零。圆周上非平凡的例子来自零阶拟微分算子，定理 3 正是 $M=S^1$ 时的指标定理。
- 定理要求 $M$ 紧且无边。带边流形需要合适的边界条件，公式里会多出边界修正项。

# 例题

## 例 1：移位算子与指标的刚性

(1) 求 $S^n$ 与 $(S^*)^n$ 的指标。(2) 证明：对任何紧算子 $K$，$S+K$ 都不可逆。(3) 说明核的维数本身不具备这种稳定性。

### 解

**(1)** $S^n$ 是等距，核为零；值域是 $\{e_0,\dots,e_{n-1}\}$ 的正交补，闭且余维数为 $n$。所以 $\mathrm{ind}\,S^n=0-n=-n$。$(S^*)^n$ 的核是 $\mathrm{span}\{e_0,\dots,e_{n-1}\}$，它是满射，$\mathrm{ind}\,(S^*)^n=n$。这与可加性一致：$S^*S=I$ 的指标是 $1+(-1)=0$。

**(2)** 紧扰动不改变指标，$\mathrm{ind}(S+K)=\mathrm{ind}\,S=-1$。可逆算子的核与余核都是零，指标为 $0$。所以 $S+K$ 不可逆。换个说法：$\pi(S)$ 是 Calkin 代数里的酉元（$S^*S=I$，$SS^*=I-p_0$，两者模紧算子都是单位），但它不能提升为 $B(H)$ 中的可逆元，更不能提升为酉算子，指标就是提升的障碍。

**(3)** 取 $T_t=\mathrm{diag}(t,1,1,\dots)$。$t\ne0$ 时 $T_t$ 可逆，$\dim\ker=\dim\mathrm{coker}=0$；$t=0$ 时两者都跳到 $1$。指标始终是 $0$。核与余核总是成对地出现或消失。

## 例 2：一族 Toeplitz 算子的指标跳变

对 $\varepsilon\in\C$，令 $f_\varepsilon(z)=\bar z^2+\varepsilon z$，$T_\varepsilon=T_{f_\varepsilon}=(S^*)^2+\varepsilon S$。讨论 $T_\varepsilon$ 何时是 Fredholm 算子并求指标；对 $0<|\varepsilon|<1$ 直接算出核与余核加以验证。

### 解

**符号的零点。** 在 $|z|=1$ 上 $\bar z=z^{-1}$，$f_\varepsilon(z)=z^{-2}(1+\varepsilon z^3)$。它在圆周上有零点当且仅当 $z^3=-1/\varepsilon$ 在圆周上有解，即 $|\varepsilon|=1$。所以 $T_\varepsilon$ 是 Fredholm 算子当且仅当 $|\varepsilon|\ne1$。

**卷绕数。**

- $|\varepsilon|<1$ 时，$1+\varepsilon z^3$ 的值落在以 $1$ 为心、半径小于 $1$ 的圆盘里，不绕原点，卷绕数为 $0$；$z^{-2}$ 的卷绕数是 $-2$。所以 $\mathrm{wind}(f_\varepsilon)=-2$，$\mathrm{ind}\,T_\varepsilon=2$。
- $|\varepsilon|>1$ 时，写成 $f_\varepsilon(z)=\varepsilon z\left(1+\varepsilon^{-1}z^{-3}\right)$，同理后一个因子不绕原点，$\mathrm{wind}(f_\varepsilon)=1$，$\mathrm{ind}\,T_\varepsilon=-1$。

**直接验证（$0<|\varepsilon|<1$）。** 对 $x=(x_0,x_1,\dots)$，

$$T_\varepsilon x=(x_2,\ x_3+\varepsilon x_0,\ x_4+\varepsilon x_1,\ x_5+\varepsilon x_2,\ \dots).$$

$T_\varepsilon x=0$ 等价于 $x_2=0$ 且 $x_{k+3}=-\varepsilon x_k$（$k\ge0$）。于是 $x_2=x_5=x_8=\dots=0$，而 $x_{3j}=(-\varepsilon)^jx_0$，$x_{3j+1}=(-\varepsilon)^jx_1$。因为 $|\varepsilon|<1$，这些序列平方可和，$x_0,x_1$ 可任取，$\dim\ker T_\varepsilon=2$。

伴随 $T_\varepsilon^*=S^2+\bar\varepsilon S^*$，

$$T_\varepsilon^*x=(\bar\varepsilon x_1,\ \bar\varepsilon x_2,\ x_0+\bar\varepsilon x_3,\ x_1+\bar\varepsilon x_4,\ \dots).$$

$T_\varepsilon^*x=0$ 给出 $x_1=x_2=0$ 以及 $x_{k+3}=-x_k/\bar\varepsilon$，所以 $x_{3j+1}=x_{3j+2}=0$，$x_{3j}=(-1/\bar\varepsilon)^jx_0$。$|1/\varepsilon|>1$，要平方可和只能 $x_0=0$。$\ker T_\varepsilon^*=\{0\}$。

指标是 $2-0=2$，与卷绕数的计算一致。

**小结。** $\varepsilon$ 在圆盘 $|\varepsilon|<1$ 内连续变动时指标恒为 $2$；要让指标变成 $-1$，道路必须穿过 $|\varepsilon|=1$，在那里算子不再是 Fredholm 算子。同伦不变性要求整条道路都留在 $\mathcal F$ 内。

## 例 3：de Rham 算子的指标与 Euler 示性数

设 $M$ 是定向闭 Riemann 流形，$D=d+d^*:\Omega^{\text{偶}}(M)\to\Omega^{\text{奇}}(M)$。证明 $\mathrm{ind}\,D=\chi(M)$，并对球面 $S^2$、环面 $T^2$ 写出核与余核。

### 解

**第一步，核是调和形式。** 设 $\omega$ 是偶次形式（各偶数次分量之和）。因为 $d^2=0$，$\langle d\omega,d^*\omega\rangle=\langle d^2\omega,\omega\rangle=0$，所以

$$\|(d+d^*)\omega\|^2=\|d\omega\|^2+\|d^*\omega\|^2.$$

$D\omega=0$ 当且仅当 $d\omega=0$ 且 $d^*\omega=0$，即 $\omega$ 的每个分量都是调和形式。于是 $\ker D=\bigoplus_k\mathcal H^{2k}(M)$。

**第二步，余核。** $D$ 的伴随是 $d+d^*:\Omega^{\text{奇}}\to\Omega^{\text{偶}}$，同理 $\ker D^*=\bigoplus_k\mathcal H^{2k+1}(M)$。

**第三步，用 Hodge 定理。** $\mathcal H^p(M)\cong H^p_{\mathrm{dR}}(M)$，维数是 Betti 数 $b_p$。所以

$$\mathrm{ind}\,D=\sum_kb_{2k}-\sum_kb_{2k+1}=\sum_p(-1)^pb_p=\chi(M).$$

**两个曲面。**

- $S^2$：$b_0=1,b_1=0,b_2=1$。$\ker D$ 由常数函数和面积形式的常数倍张成，是 $2$ 维的；没有非零的调和 $1$-形式，$\ker D^*=0$。指标为 $2$。
- $T^2$：$b_0=1,b_1=2,b_2=1$。$\ker D$ 是 $2$ 维的，$\ker D^*$ 由 $\dd x$、$\dd y$ 张成，也是 $2$ 维的。指标为 $0$。

指标定理把左边的 $\chi(M)$ 表示成曲率的积分 $\frac{1}{2\pi}\int_MK\,\dd A$：球面上 $K=1$、面积 $4\pi$，给出 $2$；平坦环面上 $K=0$，给出 $0$。

# 易错点

- 把指标当成核的维数。$\dim\ker T$ 在扰动下会跳变，稳定的只是 $\dim\ker T-\dim\mathrm{coker}\,T$。
- 以为“单射加值域稠密”就是 Fredholm 算子。值域必须是余维数有限的闭子空间；紧算子、乘以 $x$ 的乘法算子都不是。
- 符号弄反。按本篇的约定（$H^2$ 由 $z^n$，$n\ge0$ 张成），$\mathrm{ind}\,T_f=-\mathrm{wind}(f)$，右移位 $S=T_z$ 的指标是 $-1$ 而不是 $+1$。
- 以为 $T_fT_g=T_{fg}$。这只在模紧算子的意义下成立；$T_{\bar z}T_z=I$，$T_zT_{\bar z}\ne I$。
- 滥用同伦不变性。指标对按范数的小扰动和紧扰动稳定，对强收敛不稳定；连接两个算子的道路必须全程由 Fredholm 算子组成。

# 题库

## [fill] 难度1
设 $T:\C^5\to\C^3$ 是任意线性映射，则 $\mathrm{ind}\,T=\dim\ker T-\dim\mathrm{coker}\,T=$ ____

= 2

### 解析
由秩—零化度定理，$\dim\ker T=5-\mathrm{rank}\,T$，$\dim\mathrm{coker}\,T=3-\mathrm{rank}\,T$，相减得 $5-3=2$，与 $T$ 无关。

## [tf] 难度1
无穷维 Hilbert 空间上的紧算子可以是 Fredholm 算子。

= 错

### 解析
若紧算子 $K$ 是 Fredholm 算子，由 Atkinson 定理存在 $R$ 使 $RK-I$ 紧；而 $RK$ 也紧，于是 $I$ 是紧算子，这只在有限维空间里成立。

## [fill] 难度2
设 $S$ 是 $\ell^2(\N)$ 上的单向移位。则 $\mathrm{ind}\left(S^3(S^*)^5\right)=$ ____

= 2

### 解析
指标对乘积可加：$\mathrm{ind}\,S=-1$，$\mathrm{ind}\,S^*=1$，所以 $\mathrm{ind}\left(S^3(S^*)^5\right)=3\times(-1)+5\times1=2$。

## [tf] 难度2
设 $T$ 是 Fredholm 算子，$K$ 是紧算子。若 $\dim\ker(T+K)=\dim\ker T+2$，则 $\dim\mathrm{coker}\,(T+K)=\dim\mathrm{coker}\,T+2$。

= 对

### 解析
紧扰动不改变 Fredholm 性，也不改变指标：$\dim\ker(T+K)-\dim\mathrm{coker}\,(T+K)=\dim\ker T-\dim\mathrm{coker}\,T$。核多出 $2$ 维，余核必须同时多出 $2$ 维。要注意保持不变的只是这个差，核的维数本身可以改变：取 $T=I$，$K=-(p_0+p_1)$（到 $e_0,e_1$ 张成的平面上的投影的相反数），核与余核都从 $0$ 维变成 $2$ 维，指标始终是 $0$。

## [choice] 难度3
设 $f(z)=(z-2)\left(z-\frac12\right)$，$T_f$ 是 $H^2(\mathbb T)$ 上以 $f$ 为符号的 Toeplitz 算子。则 $\mathrm{ind}\,T_f$ 等于

- (x) $-1$
- ( ) $-2$
- ( ) $1$
- ( ) $0$

### 解析
$f$ 在圆周上无零点，$T_f$ 是 Fredholm 算子。$f$ 是多项式，由辐角原理卷绕数等于它在单位圆盘内的零点个数：$\frac12$ 在圆盘内，$2$ 在圆盘外，所以 $\mathrm{wind}(f)=1$，$\mathrm{ind}\,T_f=-1$。答 $-2$ 是把圆外的零点也算了进去，答 $1$ 是丢了负号。

## [multi] 难度3
下列符号 $f\in C(\mathbb T)$ 中，使 $T_f$ 是指标为 $0$ 的 Fredholm 算子的有

- (x) $f(z)=z+2$
- ( ) $f(z)=2z+1$
- (x) $f(z)=e^{z}$
- ( ) $f(z)=z-1$

### 解析
$z+2$ 的零点 $-2$ 在圆外，卷绕数为 $0$。$e^z$ 处处非零，且有连续的对数 $z$，卷绕数为 $0$。$2z+1$ 的零点 $-\frac12$ 在圆内，卷绕数为 $1$，指标为 $-1$。$z-1$ 在圆周上的点 $z=1$ 处为零，$T_f$ 不是 Fredholm 算子。

## [choice] 难度3
设 $M$ 是亏格为 $2$ 的定向闭曲面，$D=d+d^*:\Omega^{\text{偶}}(M)\to\Omega^{\text{奇}}(M)$。则 $\mathrm{ind}\,D$ 等于

- (x) $-2$
- ( ) $2$
- ( ) $0$
- ( ) $4$

### 解析
$\mathrm{ind}\,D=\chi(M)=2-2g=-2$。具体地，$b_0=b_2=1$，$b_1=4$：核是 $2$ 维的，余核（调和 $1$-形式）是 $4$ 维的。答 $2$ 是球面的情形，$4$ 是把 $b_1$ 当成了指标。

## [tf] 难度3
设 Fredholm 算子列 $T_n$ 按强算子拓扑收敛到 Fredholm 算子 $T$，则当 $n$ 充分大时 $\mathrm{ind}\,T_n=\mathrm{ind}\,T$。

= 错

### 解析
令 $V_n$ 为酉算子：$V_ne_k=e_{k+1}$（$0\le k<n$），$V_ne_n=e_0$，$V_ne_k=e_k$（$k>n$）。$V_n$ 可逆，指标为 $0$；对每个固定的 $k$，当 $n>k$ 时 $V_ne_k=Se_k$，又 $\|V_n\|=1$，所以 $V_n\to S$（强收敛）。但 $\mathrm{ind}\,S=-1$。指标的稳定性要求按范数接近。

## [fill] 难度3
设 $M$ 是亏格 $g=3$ 的紧 Riemann 面，$L$ 是次数 $d=7$ 的全纯线丛。则 $\dim H^0(M,L)-\dim H^1(M,L)=$ ____

= 5

### 解析
这是 $\bar\partial$ 算子（系数在 $L$ 中）的指标。由 Riemann–Roch 定理（Atiyah–Singer 定理在 Riemann 面上的特例），它等于 $d+1-g=7+1-3=5$。

## [choice] 难度4
设 $S$ 是单向移位，$|\lambda|<1$。关于 $S-\lambda$，下列哪一项正确？

- (x) 它是 Fredholm 算子，指标为 $-1$
- ( ) 它是 Fredholm 算子，指标为 $0$，因而可逆
- ( ) 它是 Fredholm 算子，指标为 $1$
- ( ) 它不是 Fredholm 算子

### 解析
$S-\lambda=T_{z-\lambda}$，符号 $z-\lambda$ 在圆周上无零点，在圆盘内恰有一个零点，卷绕数为 $1$，指标为 $-1$。直接看：$S-\lambda$ 是单射，而 $\ker(S^*-\bar\lambda)$ 由 $(1,\bar\lambda,\bar\lambda^2,\dots)$ 张成。所以整个开圆盘都在 $\sigma(S)$ 里，尽管 $S$ 没有特征值；只有 $|\lambda|=1$ 时 $S-\lambda$ 才不是 Fredholm 算子，$\sigma_{\mathrm{ess}}(S)=\mathbb T$。

## [open] 难度4
设 $T\in B(H)$ 是指标为 $0$ 的 Fredholm 算子。证明存在有限秩算子 $F$ 使 $T+F$ 可逆。并说明反过来，“可逆算子加紧算子”一定是指标为 $0$ 的 Fredholm 算子。

### 解析
**构造。** 指标为 $0$ 说明 $\dim\ker T=\dim(\mathrm{Ran}\,T)^\perp=k<\infty$。取线性同构 $F_0:\ker T\to(\mathrm{Ran}\,T)^\perp$，令 $F=F_0P$，$P$ 是到 $\ker T$ 上的正交投影。$F$ 的秩为 $k$。

**单射。** 设 $(T+F)x=0$，则 $Tx=-Fx\in\mathrm{Ran}\,T\cap(\mathrm{Ran}\,T)^\perp=\{0\}$。于是 $Tx=0$，$x\in\ker T$，$Fx=F_0x=0$，$x=0$。

**满射。** 任取 $y=y_1+y_2$，$y_1\in\mathrm{Ran}\,T$，$y_2\in(\mathrm{Ran}\,T)^\perp$。取 $x_1\in(\ker T)^\perp$ 使 $Tx_1=y_1$，取 $x_2\in\ker T$ 使 $F_0x_2=y_2$。则 $(T+F)(x_1+x_2)=Tx_1+F_0x_2=y$（用到 $Fx_1=0$，$Tx_2=0$）。

有界的双射由开映射定理有有界逆，所以 $T+F$ 可逆。

**反过来。** 设 $A$ 可逆、$K$ 紧。$A$ 是指标为 $0$ 的 Fredholm 算子，紧扰动不改变 Fredholm 性和指标，所以 $A+K$ 是指标为 $0$ 的 Fredholm 算子。

综上：指标为 $0$ 恰好刻画了“可以用紧（甚至有限秩）扰动变成可逆”的 Fredholm 算子。

## [open] 难度5
设 $f,g\in C(\mathbb T)$，$P$ 是 $L^2(\mathbb T)$ 到 $H^2(\mathbb T)$ 的正交投影。

(1) 证明 $T_{fg}-T_fT_g=PM_f(I-P)M_g\big|_{H^2}$。

(2) 证明 $(I-P)M_gP$ 是紧算子，从而 $T_fT_g-T_{fg}$ 是紧算子。

(3) 由此证明：若 $f$ 在 $\mathbb T$ 上无零点，则 $T_f$ 是 Fredholm 算子。

### 解析
**(1)** 对 $h\in H^2$，$T_{fg}h=P(fgh)$，$T_fT_gh=P(f\,P(gh))$。相减：

$$T_{fg}h-T_fT_gh=P\left(f\,(gh-P(gh))\right)=PM_f(I-P)M_gh.$$

**(2)** 先看单项式。若 $g=z^n$（$n\ge0$），$M_g$ 把 $H^2$ 映入 $H^2$，所以 $(I-P)M_gP=0$。若 $g=\bar z^n$（$n\ge1$），$M_g$ 把 $z^k$ 映到 $z^{k-n}$，只有 $k<n$ 时落在 $H^2$ 之外，所以 $(I-P)M_gP$ 的值域含于 $\mathrm{span}\{z^{-1},\dots,z^{-n}\}$，是有限秩的。由线性，对三角多项式 $g$，$(I-P)M_gP$ 是有限秩算子。

对一般的连续函数 $g$，取三角多项式 $g_k$ 一致逼近 $g$（Weierstrass 逼近定理）。则

$$\|(I-P)M_gP-(I-P)M_{g_k}P\|\le\|M_{g-g_k}\|=\|g-g_k\|_\infty\to0.$$

有限秩算子的范数极限是紧算子，所以 $(I-P)M_gP$ 紧。由 (1)，$T_{fg}-T_fT_g$ 是有界算子与紧算子的乘积，也紧。

**(3)** $f$ 无零点时 $1/f\in C(\mathbb T)$。由 (2)，

$$T_fT_{1/f}=T_1+K_1=I+K_1,\qquad T_{1/f}T_f=I+K_2,$$

$K_1,K_2$ 紧。即 $T_{1/f}$ 是 $T_f$ 模紧算子的逆，由 Atkinson 定理 $T_f$ 是 Fredholm 算子。

注意 $T_{1/f}$ 一般不是 $T_f$ 的真逆：对 $f=z$，$T_zT_{\bar z}=I-p_0$。差出来的紧算子里正藏着指标。
