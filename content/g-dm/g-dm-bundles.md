---
id: g-dm-bundles
summary: 把各点的向量空间光滑地捆成向量丛，用截面与转移函数描述它，并把张量场刻画为函数线性的多重线性映射。
---

# 直觉

流形 $M$ 的每一点 $p$ 都有一个切空间 $T_pM$。这些向量空间彼此不同——北极的切向量和赤道上的切向量无法直接相加——但它们又显然“连续地连在一起”。把所有切空间捆成一个整体 $TM=\bigsqcup_pT_pM$，就得到一个新的流形：切丛。向量场不过是这个丛的一个**截面**：在每根纤维上光滑地挑一个点。

局部看，任何向量丛都像乘积 $U\times\R^k$；整体看却可能拧了一下。纸带粘成圆柱还是 Möbius 带，局部毫无区别，整体截然不同：圆柱上可以画一条绕行一圈就闭合、处处不碰中心线的曲线，Möbius 带上画不出来（绕一圈回来时已经到了中心线的另一侧）。同样，$S^2$ 的切丛也是拧着的——“毛球定理”说球面上梳不平头发，任何切向量场必有零点，所以 $TS^2\not\cong S^2\times\R^2$。丛的“拧法”记录了流形的整体拓扑。

物理和几何里真正关心的量——度量、曲率、电磁场、应力——都是**张量场**：每点处的一个多重线性映射。判断一个表达式是不是张量有个极其好用的判据：它对函数是否线性。Lie 括号不是，协变导数不是，而曲率是；这个判据会在后面反复出现。

# 讲解

## 向量丛的定义

**定义** 流形 $M$ 上秩 $k$ 的（实）光滑**向量丛**是光滑流形 $E$ 连同光滑满射 $\pi:E\to M$，满足：

1. 每根**纤维** $E_p=\pi^{-1}(p)$ 带有 $k$ 维实向量空间结构；
2. （局部平凡性）每点有开邻域 $U$ 和微分同胚 $\Phi:\pi^{-1}(U)\to U\times\R^k$，使 $\mathrm{pr}_1\circ\Phi=\pi$，且 $\Phi$ 限制在每根纤维上是线性同构 $E_q\to\{q\}\times\R^k$。

$\Phi$ 称为**局部平凡化**。在两个平凡化的公共定义域上，

$$\Phi_\alpha\circ\Phi_\beta^{-1}(p,v)=(p,\ g_{\alpha\beta}(p)v),\qquad g_{\alpha\beta}:U_\alpha\cap U_\beta\to GL(k,\R)\ \text{光滑}.$$

$g_{\alpha\beta}$ 称为**转移函数**，满足**余圈条件**

$$g_{\alpha\beta}\,g_{\beta\gamma}=g_{\alpha\gamma}\quad(\text{在 }U_\alpha\cap U_\beta\cap U_\gamma\text{ 上}),\qquad g_{\alpha\alpha}=I.$$

反过来，给定开覆盖和满足余圈条件的一族 $g_{\alpha\beta}$，可以把各片 $U_\alpha\times\R^k$ 粘成一个向量丛（丛的构造引理）。所以“向量丛 = 余圈”。把 $\R$ 换成 $\C$、$GL(k,\R)$ 换成 $GL(k,\C)$ 就得到复向量丛。

## 切丛与余切丛

**切丛** $TM=\bigsqcup_pT_pM$。图卡 $(U,(x^i))$ 给出平凡化 $v^i\partial_i|_p\mapsto(p,(v^1,\dots,v^n))$，于是 $TM$ 是 $2n$ 维流形。由 $\tilde v^j=\frac{\partial y^j}{\partial x^i}v^i$，转移函数正是坐标变换的 **Jacobi 矩阵** $\left(\partial y^j/\partial x^i\right)$。

**余切丛** $T^*M=\bigsqcup_pT_p^*M$，纤维是切空间的对偶。函数 $f$ 的微分 $\dd f_p\in T_p^*M$ 定义为 $\dd f_p(v)=v(f)$。坐标函数的微分 $\{\dd x^i|_p\}$ 是 $\{\partial_i|_p\}$ 的对偶基，且

$$\dd f=\frac{\partial f}{\partial x^i}\,\dd x^i,\qquad\dd y^j=\frac{\partial y^j}{\partial x^i}\,\dd x^i.$$

余切向量 $\omega=\omega_i\,\dd x^i=\tilde\omega_j\,\dd y^j$ 的分量按 $\tilde\omega_j=\frac{\partial x^i}{\partial y^j}\omega_i$ 变换——用的是 Jacobi 矩阵的逆（转置），与切向量分量的变换“相反”。这就是“逆变”与“协变”两个名字的来历。

## 截面、标架与平凡性

向量丛 $E$ 的光滑**截面**是光滑映射 $s:M\to E$ 满足 $\pi\circ s=\mathrm{id}$。全体截面 $\Gamma(E)$ 是 $C^\infty(M)$-模。$\Gamma(TM)=\mathfrak X(M)$ 是向量场，$\Gamma(T^*M)=\Omega^1(M)$ 是 $1$-形式（余向量场）。每个向量丛都有零截面，所以截面总存在；问题在于有没有**处处非零**的截面。

$U$ 上的**局部标架**是 $k$ 个截面 $s_1,\dots,s_k\in\Gamma(E|_U)$，在每点构成纤维的基。局部标架与局部平凡化一一对应。

**命题** $E$ 是平凡丛（同构于 $M\times\R^k$）当且仅当存在整体标架。

切丛平凡的流形称为**可平行化**的。

| 丛 | 是否平凡 | 原因 |
| --- | --- | --- |
| $TS^1$ | 平凡 | $\partial/\partial\theta$ 处处非零 |
| $TS^3$ | 平凡 | 把 $S^3$ 视为单位四元数，$x\mapsto ix,jx,kx$ 给出整体标架 |
| 任何 Lie 群的切丛 | 平凡 | 左不变向量场给出整体标架 |
| $TS^2$ | 非平凡 | 毛球定理：$S^2$ 上的向量场必有零点 |
| Möbius 线丛 | 非平凡 | 任何截面必有零点（例 1） |

球面中只有 $S^1,S^3,S^7$ 可平行化，这是一个深刻的定理（与实可除代数 $\C$、四元数、八元数相关）。

## 丛的运算

线性代数里对向量空间做的自然运算都可以逐纤维地做，转移函数作相应的变换：

| 新丛 | 纤维 | 转移函数 |
| --- | --- | --- |
| 对偶丛 $E^*$ | $E_p^*$ | $(g_{\alpha\beta}^{-1})^{\mathsf T}$ |
| 直和 $E\oplus F$ | $E_p\oplus F_p$ | 分块对角 $g\oplus h$ |
| 张量积 $E\otimes F$ | $E_p\otimes F_p$ | $g\otimes h$ |
| 外幂 $\Lambda^rE$ | $\Lambda^rE_p$ | $\Lambda^rg$ |
| 拉回丛 $f^*E$（$f:N\to M$） | $(f^*E)_q=E_{f(q)}$ | $g_{\alpha\beta}\circ f$ |

**丛映射**是保持纤维且逐纤维线性的光滑映射；同一底空间上（覆盖恒等映射）的丛映射，若秩处处相同，则核与像是子丛。

## 张量场

约定：$(r,s)$ 型张量丛为

$$T^{(r,s)}M=\underbrace{TM\otimes\cdots\otimes TM}_{r}\otimes\underbrace{T^*M\otimes\cdots\otimes T^*M}_{s},$$

它的截面称为 $(r,s)$ 型**张量场**（$r$ 个逆变指标写在上面，$s$ 个协变指标写在下面）。在坐标下

$$A=A^{i_1\cdots i_r}{}_{j_1\cdots j_s}\,\partial_{i_1}\otimes\cdots\otimes\partial_{i_r}\otimes\dd x^{j_1}\otimes\cdots\otimes\dd x^{j_s},$$

共 $n^{r+s}$ 个分量函数。换坐标时每个上指标乘一个 $\partial y/\partial x$，每个下指标乘一个 $\partial x/\partial y$。例如 $(0,2)$ 型：$\tilde A_{kl}=\frac{\partial x^i}{\partial y^k}\frac{\partial x^j}{\partial y^l}A_{ij}$。

等价地，$A_p$ 是 $T_p^*M$ 的 $r$ 份与 $T_pM$ 的 $s$ 份上的多重线性函数。把它作用在 $1$-形式和向量场上，得到映射

$$\mathcal A:\Omega^1(M)^r\times\mathfrak X(M)^s\to C^\infty(M).$$

**定理（张量刻画引理）** 一个映射 $\mathcal A:\Omega^1(M)^r\times\mathfrak X(M)^s\to C^\infty(M)$ 由某个光滑 $(r,s)$ 型张量场诱导，当且仅当它对每个变元都是 **$C^\infty(M)$-线性**的。

**证明梗概** 必要性显然。充分性的核心是“函数线性 $\Rightarrow$ 逐点性”：若 $X_p=0$，要证 $\mathcal A(\dots,X,\dots)(p)=0$。先用鼓包函数说明 $\mathcal A$ 是局部的（$X$ 在 $p$ 附近为零时，写 $X=\psi X$，$\psi(p)=0$）；再在图卡内写 $X=X^i\partial_i$，由函数线性 $\mathcal A(X)(p)=X^i(p)\mathcal A(\partial_i)(p)=0$。于是 $\mathcal A$ 在 $p$ 的值只依赖各变元在 $p$ 的值，定义出 $A_p$。

同理，$C^\infty(M)$-多线性映射 $\mathfrak X(M)^s\to\mathfrak X(M)$ 对应 $(1,s)$ 型张量场。

**常见操作**：张量积、缩并（一个上指标与一个下指标求和，如 $(1,1)$ 张量的迹 $A^i{}_i$）、对称化与反对称化。协变张量场可以沿任意光滑映射 $F:M\to N$ **拉回**：

$$(F^*A)_p(v_1,\dots,v_s)=A_{F(p)}(\dd F_p v_1,\dots,\dd F_pv_s);$$

而向量场一般只能沿微分同胚推前。对称正定的 $(0,2)$ 张量场是黎曼度量，全反对称的 $(0,k)$ 张量场是微分 $k$-形式。

# 例题

## 例 1：Möbius 丛不平凡

把 $S^1$ 写成 $[0,1]$ 粘合两端，令 $E=[0,1]\times\R/\big((0,v)\sim(1,-v)\big)$，$\pi[(t,v)]=[t]$。证明 $E$ 是秩 $1$ 的非平凡向量丛。

### 解

**是向量丛。** 用两个弧 $U_1=S^1\setminus\{[0]\}$、$U_2=S^1\setminus\{[\tfrac12]\}$ 覆盖 $S^1$。$U_1\cap U_2$ 有两个连通分支 $(0,\tfrac12)$ 与 $(\tfrac12,1)$。在 $U_1$ 上用 $[(t,v)]\mapsto(t,v)$ 平凡化；在 $U_2$ 上对 $t>\tfrac12$ 用 $v$，对 $t<\tfrac12$ 用 $-v$（这样跨过粘合点时连续）。转移函数在一个分支上为 $+1$，在另一个分支上为 $-1$，光滑且取值于 $GL(1,\R)$。

**非平凡。** 秩 $1$ 的丛平凡当且仅当有处处非零的截面。$E$ 的截面等同于连续函数 $s:[0,1]\to\R$ 满足 $s(1)=-s(0)$。若 $s(0)\ne0$，则 $s(0)$ 与 $s(1)$ 异号，由介值定理 $s$ 在 $(0,1)$ 内有零点；若 $s(0)=0$ 本身就是零点。所以任何截面都有零点，$E$ 没有整体标架，不平凡。

## 例 2：余向量场的坐标变换

把 $\R^2\setminus\{0\}$ 上的 $1$-形式 $\omega=x\,\dd y-y\,\dd x$ 和对称 $(0,2)$ 张量 $g=\dd x\otimes\dd x+\dd y\otimes\dd y$ 用极坐标表示。

### 解

由 $x=r\cos\theta$，$y=r\sin\theta$ 得

$$\dd x=\cos\theta\,\dd r-r\sin\theta\,\dd\theta,\qquad\dd y=\sin\theta\,\dd r+r\cos\theta\,\dd\theta.$$

**$1$-形式。**

$$\begin{aligned}x\,\dd y-y\,\dd x&=r\cos\theta(\sin\theta\,\dd r+r\cos\theta\,\dd\theta)-r\sin\theta(\cos\theta\,\dd r-r\sin\theta\,\dd\theta)\\&=r^2(\cos^2\theta+\sin^2\theta)\,\dd\theta=r^2\,\dd\theta.\end{aligned}$$

**度量。** $\dd x\otimes\dd x+\dd y\otimes\dd y$ 中 $\dd r\otimes\dd r$ 的系数是 $\cos^2\theta+\sin^2\theta=1$；交叉项系数 $-r\cos\theta\sin\theta+r\sin\theta\cos\theta=0$；$\dd\theta\otimes\dd\theta$ 的系数是 $r^2$。所以

$$g=\dd r\otimes\dd r+r^2\,\dd\theta\otimes\dd\theta.$$

这里没有背任何“变换律”，只是把 $\dd x,\dd y$ 代入——协变张量的变换律就是代入法的结果。

## 例 3：用函数线性判别张量

设 $\omega\in\Omega^1(M)$。判断下列映射 $\mathfrak X(M)\times\mathfrak X(M)\to C^\infty(M)$ 是否定义 $(0,2)$ 张量场：(a) $B(X,Y)=\omega([X,Y])$；(b) $C(X,Y)=X(\omega(Y))-Y(\omega(X))-\omega([X,Y])$。

### 解

**(a)** 把 $Y$ 换成 $fY$：$[X,fY]=f[X,Y]+(Xf)Y$，所以

$$B(X,fY)=f\,B(X,Y)+(Xf)\,\omega(Y).$$

多出导数项 $(Xf)\omega(Y)$，不是函数线性的，$B$ 不是张量。

**(b)** 逐项计算 $C(X,fY)$：

$$\begin{aligned}X(\omega(fY))&=X(f\omega(Y))=(Xf)\omega(Y)+f\,X(\omega(Y)),\\-fY(\omega(X))&=-f\,Y(\omega(X)),\\-\omega([X,fY])&=-f\omega([X,Y])-(Xf)\omega(Y).\end{aligned}$$

相加后 $(Xf)\omega(Y)$ 抵消，$C(X,fY)=f\,C(X,Y)$。又 $C$ 反对称，故对 $X$ 也是函数线性的。所以 $C$ 定义一个反对称 $(0,2)$ 张量场——它正是 $\omega$ 的外微分 $\dd\omega$。修正项 $-\omega([X,Y])$ 的作用就是抵消非张量的部分。

# 易错点

- 把 Christoffel 符号、Lie 括号这类带指标或多变元的对象都当成张量。判据是函数线性（或等价的分量变换律）；$[X,fY]=f[X,Y]+(Xf)Y$ 多出导数项，所以括号不是张量。
- 把切向量和余切向量的变换律弄反。$\tilde v^j=\frac{\partial y^j}{\partial x^i}v^i$，而 $\tilde\omega_j=\frac{\partial x^i}{\partial y^j}\omega_i$；两者互逆，才能保证配对 $\omega(v)=\omega_iv^i$ 与坐标无关。
- 认为向量丛局部平凡就整体平凡。$TS^2$、Möbius 丛都是局部乘积而整体不是；平凡性等价于存在整体标架。
- 以为向量场可以沿任意光滑映射推前。一般只有协变张量（函数、$1$-形式、度量……）能拉回；向量场的推前需要微分同胚。
- 混淆“截面存在”和“非零截面存在”。零截面总存在；丛的拓扑信息藏在处处非零的截面（或处处线性无关的几个截面）是否存在之中。

# 题库

## [fill] 难度1
在 $3$ 维流形的一个坐标卡里，一个 $(1,2)$ 型张量场有 ____ 个分量函数。

= 27

### 解析
$(r,s)$ 型张量在 $n$ 维流形上有 $n^{r+s}$ 个分量 $A^{i}{}_{jk}$，每个指标独立地取 $1,\dots,n$。这里 $n=3$，$r+s=3$，共 $3^3=27$ 个。

## [tf] 难度2
$S^3$ 的切丛是平凡丛。

= 对

### 解析
把 $S^3$ 看作单位四元数。对 $x\in S^3$，右乘单位四元数 $x$ 是保持内积的线性变换，所以 $\langle qx,x\rangle=\langle q,1\rangle=\mathrm{Re}(q)$ 对纯虚的 $q=i,j,k$ 为零，即 $ix,jx,kx$ 都与 $x$ 正交；同理 $\langle ix,jx\rangle=\langle i,j\rangle=0$ 等，它们两两正交，于是给出 $T_xS^3$ 的一组基。这三个处处线性无关的向量场构成整体标架，所以 $TS^3\cong S^3\times\R^3$。一般地，任何 Lie 群都可平行化。

## [tf] 难度2
任何秩 $k\ge1$ 的光滑向量丛都有处处非零的整体光滑截面。

= 错

### 解析
Möbius 线丛的任何截面都有零点（介值定理），$TS^2$ 的任何截面——即 $S^2$ 上的向量场——也必有零点（毛球定理）。总是存在的只有零截面。处处非零截面的存在性是一个拓扑条件。

## [choice] 难度3
设 $(x^i)$、$(y^j)$ 是同一区域上的两组坐标，余向量场 $\omega=\omega_i\,\dd x^i=\tilde\omega_j\,\dd y^j$。则

- (x) $\tilde\omega_j=\dfrac{\partial x^i}{\partial y^j}\,\omega_i$
- ( ) $\tilde\omega_j=\dfrac{\partial y^j}{\partial x^i}\,\omega_i$
- ( ) $\tilde\omega_j=\dfrac{\partial y^i}{\partial x^j}\,\omega_i$
- ( ) $\tilde\omega_j=\omega_j$

### 解析
把 $\dd x^i=\frac{\partial x^i}{\partial y^j}\dd y^j$ 代入 $\omega=\omega_i\,\dd x^i$，得 $\omega=\omega_i\frac{\partial x^i}{\partial y^j}\dd y^j$，所以 $\tilde\omega_j=\frac{\partial x^i}{\partial y^j}\omega_i$。含 $\partial y/\partial x$ 的两个选项是切向量分量的变换方式（方向相反）；分量不变只在坐标变换为恒等时成立。

## [multi] 难度3
设 $\omega$ 是 $1$-形式，$f$ 是光滑函数，$g$ 是 $(0,2)$ 张量场。下列映射中，对所有变元都是 $C^\infty(M)$-线性的（因而定义张量场）有

- (x) $X\mapsto Xf$
- (x) $(X,Y)\mapsto X(\omega(Y))-Y(\omega(X))-\omega([X,Y])$
- ( ) $(X,Y)\mapsto[X,Y]$
- ( ) $(X,Y)\mapsto X(\omega(Y))$
- (x) $(X,Y)\mapsto g(X,Y)$

### 解析
$X\mapsto Xf=\dd f(X)$ 对 $X$ 函数线性，它就是 $1$-形式 $\dd f$。$X(\omega(Y))-Y(\omega(X))-\omega([X,Y])$ 是 $\dd\omega(X,Y)$，例 3 已验证导数项恰好抵消。$g$ 本身是张量，当然函数线性。$[X,fY]=f[X,Y]+(Xf)Y$ 多出导数项，不是张量。$X(\omega(fY))=fX(\omega(Y))+(Xf)\omega(Y)$，对 $Y$ 不是函数线性的（虽然对 $X$ 是），也不是张量。

## [fill] 难度3
在 $4$ 维流形 $M$ 上，对称 $2$ 阶协变张量丛 $S^2T^*M$ 的秩是 ____。

= 10

### 解析
纤维是 $4$ 维向量空间上的对称双线性型空间，维数为 $\frac{n(n+1)}2=\frac{4\times5}2=10$（对称矩阵的独立元素个数）。这也是 $4$ 维时空度量的独立分量数。对比：反对称部分 $\Lambda^2T^*M$ 的秩是 $\binom42=6$，两者之和为 $16=4^2$。

## [choice] 难度3
下列切丛中，**不是**平凡丛的是

- ( ) $TS^1$
- (x) $TS^2$
- ( ) $TS^3$
- ( ) $T(S^1\times S^1)$

### 解析
$S^1$、$S^3$ 与环面 $S^1\times S^1$ 都是 Lie 群，左不变向量场给出切丛的整体标架，所以切丛平凡。$S^2$ 上任何光滑向量场都有零点（毛球定理），连一个处处非零的截面都没有，更不会有整体标架。

## [open] 难度4
设 $\pi:E\to M$ 是秩 $k$ 的光滑向量丛。证明：$E$ 同构于平凡丛 $M\times\R^k$ 当且仅当存在 $k$ 个整体光滑截面 $s_1,\dots,s_k$，在每点 $p$ 处 $s_1(p),\dots,s_k(p)$ 线性无关。

### 解析
**必要性。** 设 $\Phi:E\to M\times\R^k$ 是丛同构（微分同胚，保持纤维，逐纤维线性）。令 $s_i(p)=\Phi^{-1}(p,e_i)$，其中 $e_i$ 是 $\R^k$ 的标准基。$s_i$ 光滑且 $\pi\circ s_i=\mathrm{id}$，是截面；因 $\Phi$ 在每根纤维上是线性同构，$s_1(p),\dots,s_k(p)$ 是 $E_p$ 的基。

**充分性。** 定义 $\Psi:M\times\R^k\to E$，$\Psi(p,(v^1,\dots,v^k))=\sum_iv^is_i(p)$。它保持纤维、逐纤维线性；因为 $s_i(p)$ 是 $E_p$ 的基，它在每根纤维上是线性同构，于是 $\Psi$ 是双射。$\Psi$ 光滑，因为截面与纤维上的线性运算都光滑。剩下验证 $\Psi^{-1}$ 光滑：在 $E$ 的任一局部平凡化 $\Phi_U:\pi^{-1}(U)\to U\times\R^k$ 下，$\Phi_U\circ\Psi(p,v)=(p,A(p)v)$，其中 $A(p)$ 的列是 $s_i(p)$ 在该平凡化下的坐标，$A:U\to GL(k,\R)$ 光滑。于是 $\Psi^{-1}\circ\Phi_U^{-1}(p,w)=(p,A(p)^{-1}w)$；矩阵求逆是光滑运算，故 $\Psi^{-1}$ 光滑。所以 $\Psi$ 是丛同构。

## [open] 难度4
设 $\mathcal A:\mathfrak X(M)\to C^\infty(M)$ 是 $C^\infty(M)$-线性映射。证明：若向量场 $X$ 在点 $p$ 处为零，则 $\mathcal A(X)(p)=0$。（这是张量刻画引理的核心一步。）

### 解析
**第一步：局部性。** 先证若 $X$ 在 $p$ 的某邻域 $U$ 上恒为零，则 $\mathcal A(X)(p)=0$。取光滑函数 $\psi$ 满足 $\psi(p)=0$ 且在 $M\setminus U$ 上 $\psi\equiv1$（例如 $1$ 减去一个支在 $U$ 内、在 $p$ 处为 $1$ 的鼓包函数）。则 $\psi X=X$（在 $U$ 上两边都为零，在 $U$ 外 $\psi=1$），于是 $\mathcal A(X)(p)=\mathcal A(\psi X)(p)=\psi(p)\mathcal A(X)(p)=0$。由线性性，在 $p$ 附近相等的两个向量场给出相同的 $\mathcal A(\cdot)(p)$。

**第二步：逐点性。** 取 $p$ 处图卡 $(U,(x^i))$，在 $U$ 上 $X=X^i\partial_i$，$X^i(p)=0$。取鼓包函数 $\chi$，在 $p$ 的一个邻域上为 $1$、支在 $U$ 内。则 $\chi\partial_i$ 与 $\chi X^i$ 可用零延拓成 $M$ 上的整体光滑向量场 $E_i$ 与整体光滑函数 $f^i$，且在 $p$ 附近 $X=\sum_if^iE_i$。由第一步与函数线性，

$$\mathcal A(X)(p)=\mathcal A\Big(\sum_if^iE_i\Big)(p)=\sum_if^i(p)\,\mathcal A(E_i)(p)=\sum_iX^i(p)\,\mathcal A(E_i)(p)=0.$$

因此 $\mathcal A(X)(p)$ 只依赖于 $X_p$，$\mathcal A$ 由一个余向量场给出。
