---
id: g-at-mv
summary: 切除定理让同调可以分块计算；由它得到 Mayer–Vietoris 序列、映射度和胞腔同调三件计算工具。
---

# 直觉

基本群有 van Kampen 定理：把空间拆成两块，由两块和交集的基本群拼出整体。同调需要同样的“分而治之”的工具，否则奇异同调永远停留在定义上。

障碍在哪里？设 $X=A\cup B$。一个奇异单形可以很大，横跨 $A$ 和 $B$，既不在 $A$ 里也不在 $B$ 里，所以 $C_n(X)$ 比 $C_n(A)+C_n(B)$ 大得多。出路是**细分**：把每个单形反复作重心重分，切得足够小之后，每个小单形都落进 $A$ 或 $B$ 之一，而细分不改变同调类。这就是切除定理背后的全部想法——同调类总可以用“小链”代表，所以同调是可以局部计算的。

切除定理的字面意思是：相对同调 $H_n(X,A)$ 只关心 $A$ 之外发生的事，把 $A$ 深处的一块 $Z$ 整个挖掉不影响它。由此立刻得到一串推论：Mayer–Vietoris 序列（van Kampen 定理的同调版本），球面自映射的度（绕数的高维推广），以及胞腔同调——它说 CW 复形的同调可以用“每个胞腔一个生成元”的小复形来算，边缘系数就是粘贴映射的度。至此同调才真正变得可算。

# 讲解

## 切除定理

**定理（切除）.** 设 $Z\subseteq A\subseteq X$，且 $Z$ 的闭包含于 $A$ 的内部。则包含映射 $(X\setminus Z,A\setminus Z)\hookrightarrow(X,A)$ 诱导同构

$$H_n(X\setminus Z,A\setminus Z)\xrightarrow{\ \cong\ }H_n(X,A)\qquad(\text{对所有 }n).$$

等价的说法：若 $A,B\subseteq X$ 的内部覆盖 $X$，则 $(B,A\cap B)\hookrightarrow(X,A)$ 诱导同调的同构（取 $B=X\setminus Z$ 即可互相转换）。

**证明梗概.** 设 $X=\operatorname{int}A\cup\operatorname{int}B$，记 $C_n(A+B)=C_n(A)+C_n(B)\subseteq C_n(X)$ 为每一项都落在 $A$ 或 $B$ 中的链。关键命题：包含映射 $C_\bullet(A+B)\hookrightarrow C_\bullet(X)$ 是链同伦等价。它的证明用重心重分算子 $S\colon C_n(X)\to C_n(X)$：$S$ 是链映射并且链同伦于恒等；由 Lebesgue 数引理，对每个奇异单形 $\sigma$，$S^m\sigma$ 在 $m$ 足够大时每一项都落在 $A$ 或 $B$ 中。有了关键命题，商去 $C_\bullet(A)$ 即得 $C_\bullet(B)/C_\bullet(A\cap B)\to C_\bullet(X)/C_\bullet(A)$ 诱导同调同构。

**推论.**

- **好对.** 若 $A$ 是非空闭集且是某邻域 $V$ 的形变收缩核，则 $H_n(X,A)\cong\tilde H_n(X/A)$。证明：$H_n(X,A)\cong H_n(X,V)$，切去 $A$ 得 $H_n(X\setminus A,V\setminus A)$；在商空间中做同样的事，而 $X\setminus A\to X/A\setminus(A/A)$ 是同胚。
- **楔和.** 若各基点 $x_\alpha\in X_\alpha$ 与 $X_\alpha$ 构成好对，则 $\tilde H_n\left(\bigvee_\alpha X_\alpha\right)\cong\bigoplus_\alpha\tilde H_n(X_\alpha)$。
- **局部同调.** 对 $x\in X$ 和 $x$ 的任意邻域 $U$，$H_n(X,X\setminus\{x\})\cong H_n(U,U\setminus\{x\})$。若 $X$ 是 $m$ 维流形，这个群是 $H_n(\R^m,\R^m\setminus\{0\})\cong\tilde H_{n-1}(S^{m-1})$，只在 $n=m$ 时为 $\Z$。所以流形的维数是拓扑不变量，而且可以在一点附近读出。

## Mayer–Vietoris 序列

**定理.** 设 $X=\operatorname{int}A\cup\operatorname{int}B$，记 $i\colon A\cap B\to A$、$j\colon A\cap B\to B$、$k\colon A\to X$、$l\colon B\to X$ 为包含映射。则有自然的长正合列

$$\cdots\to H_n(A\cap B)\xrightarrow{(i_*,\,j_*)}H_n(A)\oplus H_n(B)\xrightarrow{k_*-l_*}H_n(X)\xrightarrow{\ \partial\ }H_{n-1}(A\cap B)\to\cdots\to H_0(X)\to0.$$

$A\cap B\ne\varnothing$ 时，把所有群换成约化同调，序列仍然正合。

它来自链复形的短正合列 $0\to C_n(A\cap B)\to C_n(A)\oplus C_n(B)\to C_n(A+B)\to0$（$x\mapsto(x,x)$，$(a,b)\mapsto a-b$），再用切除定理证明中的关键命题把 $C_\bullet(A+B)$ 的同调换成 $H_n(X)$。连接同态的几何含义：把 $X$ 中的闭链 $z$ 细分后写成 $z=a+b$，$a$ 在 $A$ 中、$b$ 在 $B$ 中，则 $\partial a=-\partial b$ 是 $A\cap B$ 中的闭链，$\partial[z]=[\partial a]$。

若 $A$、$B$ 是闭子集而不是开集，只要它们各自是某个开邻域的形变收缩核、且邻域的交形变收缩到 $A\cap B$（例如 CW 复形的两个子复形），序列照样成立。

## 映射度

对 $n\ge1$，$\tilde H_n(S^n)\cong\Z$。连续映射 $f\colon S^n\to S^n$ 诱导的 $f_*\colon\Z\to\Z$ 是乘以某个整数，称为 $f$ 的**度** $\deg f$。它与生成元的选取无关。

基本性质：

1. $\deg\mathrm{id}=1$；$\deg(f\circ g)=\deg f\cdot\deg g$；同伦的映射度相同。
2. 若 $f$ 不是满射，则 $\deg f=0$（$f$ 经过可缩的 $S^n\setminus\{\text{pt}\}$ 分解）。
3. 关于一个超平面的反射的度为 $-1$；对径映射 $x\mapsto-x$ 是 $n+1$ 个反射的复合，度为 $(-1)^{n+1}$。
4. 若 $f$ 没有不动点，则 $f$ 同伦于对径映射，$\deg f=(-1)^{n+1}$；若 $f(x)\ne-x$ 对所有 $x$ 成立，则 $f\simeq\mathrm{id}$，$\deg f=1$。两个同伦都是把线段 $(1-t)f(x)+t\,(\mp x)$ 归一化得到的，条件保证线段不过原点。
5. $S^1$ 上 $z\mapsto z^k$ 的度是 $k$。

**局部度公式.** 设某点 $y$ 的原像是有限集 $\{x_1,\dots,x_m\}$。在每个 $x_i$ 附近，$f$ 诱导局部同调之间的同态 $H_n(U_i,U_i\setminus\{x_i\})\to H_n(V,V\setminus\{y\})$，两边都是 $\Z$，它是乘以整数 $\deg f|_{x_i}$（局部度）。则

$$\deg f=\sum_{i=1}^m\deg f|_{x_i}.$$

若 $f$ 在 $x_i$ 附近是局部同胚，局部度就是 $\pm1$，取决于它保持还是反转定向。

事实上度是完全的同伦不变量：两个映射 $S^n\to S^n$ 同伦当且仅当度相同（Hopf）。

## 胞腔同调

设 $X$ 是 CW 复形，$X^n$ 是 $n$ 维骨架。$(X^n,X^{n-1})$ 是好对，$X^n/X^{n-1}$ 是 $n$ 维球面的楔和（每个 $n$ 维胞腔一个），所以

$$H_k(X^n,X^{n-1})\cong\begin{cases}\text{以 }n\text{ 维胞腔为基的自由阿贝尔群},&k=n,\\0,&k\ne n.\end{cases}$$

令 $C_n^{CW}(X)=H_n(X^n,X^{n-1})$，定义 $d_n\colon C_n^{CW}\to C_{n-1}^{CW}$ 为复合

$$H_n(X^n,X^{n-1})\xrightarrow{\ \partial\ }H_{n-1}(X^{n-1})\to H_{n-1}(X^{n-1},X^{n-2}).$$

相邻两个 $d$ 的复合里夹着同一个空间对的长正合列中相邻的两个映射，所以 $d_{n-1}d_n=0$。

**定理.** $H_n(C_\bullet^{CW}(X),d)\cong H_n(X)$。

**胞腔边缘公式.** 对 $n\ge2$，$d_n(e^n_\alpha)=\sum_\beta d_{\alpha\beta}\,e^{n-1}_\beta$，其中 $d_{\alpha\beta}$ 是下面这个球面自映射的度：

$$S^{n-1}\xrightarrow{\ \varphi_\alpha\ }X^{n-1}\to X^{n-1}/(X^{n-1}\setminus e^{n-1}_\beta)\cong S^{n-1},$$

即“$e^n_\alpha$ 的粘贴映射带符号地绕过 $e^{n-1}_\beta$ 多少次”。$d_1$ 就是通常的“终点减起点”。

直接的推论：

- 没有 $n$ 维胞腔则 $H_n(X)=0$；有 $k$ 个 $n$ 维胞腔则 $H_n(X)$ 可由至多 $k$ 个元素生成。
- 若相邻维数不同时有胞腔（例如只有偶数维胞腔），则 $d=0$。于是 $H_k(\C P^n)\cong\Z$（$k=0,2,\dots,2n$），其余为零。
- 有限 CW 复形的 $\sum(-1)^nc_n=\sum(-1)^n\operatorname{rank}H_n(X)$，所以 Euler 示性数只依赖于同伦型。
- 闭曲面：亏格 $g$ 的可定向曲面沿 $\prod[a_i,b_i]$ 粘贴，每条棱正反各走一次，$d_2=0$，同调为 $\Z,\Z^{2g},\Z$；$h$ 个射影平面的连通和沿 $a_1^2\cdots a_h^2$ 粘贴，$d_2(e^2)=2(a_1+\dots+a_h)$，同调为 $\Z,\ \Z^{h-1}\oplus\Z/2,\ 0$。

# 例题

## 例 1：用 Mayer–Vietoris 序列算 Klein 瓶

Klein 瓶 $K$ 可以看成两个 Möbius 带 $A$、$B$ 沿边界圆周粘合。求 $H_n(K)$。

### 解

**准备.** 把 $A$、$B$ 各自稍微加厚成开集，仍记作 $A$、$B$；它们形变收缩到各自的中心圆，交集 $A\cap B$ 是一个环带，同伦等价于公共的边界圆周。所以 $A$、$B$、$A\cap B$ 的同调都与 $S^1$ 相同。

**关键的映射.** $H_1(A\cap B)\cong\Z$ 的生成元是边界圆周；它在 Möbius 带里绕中心圆两圈，所以适当选取生成元后

$$\Phi=(i_*,j_*)\colon H_1(A\cap B)\cong\Z\to H_1(A)\oplus H_1(B)\cong\Z^2,\qquad1\mapsto(2,2).$$

**读序列.** 约化的 Mayer–Vietoris 序列中有一段

$$0=H_2(A)\oplus H_2(B)\to H_2(K)\to H_1(A\cap B)\xrightarrow{\ \Phi\ }H_1(A)\oplus H_1(B)\to H_1(K)\to\tilde H_0(A\cap B)=0.$$

- $\Phi$ 是单射，所以 $H_2(K)=\ker\Phi=0$。
- $H_1(K)\cong\Z^2/\langle(2,2)\rangle$。取 $\Z^2$ 的基 $(1,1)$、$(0,1)$，则 $(2,2)=2\cdot(1,1)$，商群是 $\Z/2\oplus\Z$。
- $n\ge3$ 时 $H_n(A)\oplus H_n(B)$ 与 $H_{n-1}(A\cap B)$ 都是零，所以 $H_n(K)=0$。$K$ 连通，$H_0(K)\cong\Z$。

结论：$H_0(K)\cong\Z$，$H_1(K)\cong\Z\oplus\Z/2$，$H_2(K)=0$，与单纯同调的计算一致。（若生成元的选取使 $\Phi(1)=(2,-2)$，核与余核不变。）

## 例 2：偶数维球面上的映射与毛球定理

设 $n$ 是正偶数。证明：（1）对任意连续映射 $f\colon S^n\to S^n$，存在 $x$ 使 $f(x)=x$ 或 $f(x)=-x$；（2）$S^n$ 上每个连续切向量场都有零点。

### 解

**（1）** 用反证法。若 $f(x)\ne x$ 对所有 $x$ 成立，由性质 4，$f$ 同伦于对径映射，$\deg f=(-1)^{n+1}=-1$（$n$ 为偶数）。若又有 $f(x)\ne-x$ 对所有 $x$ 成立，同样由性质 4，$f\simeq\mathrm{id}$，$\deg f=1$。两个结论矛盾，所以两种情形不能同时发生。

**（2）** 设 $v$ 是 $S^n$ 上处处非零的连续切向量场，即 $v(x)\ne0$ 且 $v(x)\perp x$。令 $f(x)=v(x)/|v(x)|\in S^n$。因为 $f(x)\perp x$ 而 $x\ne0$，$f(x)$ 既不等于 $x$ 也不等于 $-x$，与（1）矛盾。

反过来，奇数维球面 $S^{2k-1}\subset\R^{2k}$ 上有处处非零的切向量场 $v(x_1,x_2,\dots,x_{2k-1},x_{2k})=(-x_2,x_1,\dots,-x_{2k},x_{2k-1})$。所以 $S^n$ 上存在处处非零的连续切向量场当且仅当 $n$ 是奇数。

## 例 3：实射影空间的胞腔同调

用胞腔同调计算 $H_k(\R P^n)$，并写出 $\R P^3$ 的结果。

### 解

**胞腔复形.** $\R P^n$ 在每个维数 $0\le k\le n$ 恰有一个胞腔，$C_k^{CW}\cong\Z$。

**边缘系数.** $e^k$ 的粘贴映射是二叶覆叠 $\varphi\colon S^{k-1}\to\R P^{k-1}$。要算的是复合 $S^{k-1}\to\R P^{k-1}\to\R P^{k-1}/\R P^{k-2}\cong S^{k-1}$ 的度。去掉赤道 $S^{k-2}$ 后，$S^{k-1}$ 的两个开半球各自同胚地映到 $\R P^{k-1}\setminus\R P^{k-2}$ 上，而这两个同胚相差一个 $S^{k-1}$ 的对径映射，它的度是 $(-1)^k$。由局部度公式，

$$d_k=\pm\big(1+(-1)^k\big)=\begin{cases}\pm2,&k\text{ 为偶数},\\0,&k\text{ 为奇数}.\end{cases}$$

**同调.** 复形是 $\cdots\xrightarrow{2}\Z\xrightarrow{0}\Z\xrightarrow{2}\Z\xrightarrow{0}\Z\to0$（最右边是 $C_0$），在次数 $n$ 处截断。于是

$$H_k(\R P^n)\cong\begin{cases}\Z,&k=0,\ \text{或 }k=n\text{ 且 }n\text{ 为奇数},\\\Z/2,&k\text{ 为奇数且 }0<k<n,\\0,&\text{其余情形}.\end{cases}$$

对 $\R P^3$：复形为 $0\to\Z\xrightarrow{0}\Z\xrightarrow{2}\Z\xrightarrow{0}\Z\to0$，所以 $H_0\cong\Z$，$H_1\cong\Z/2$，$H_2=0$，$H_3\cong\Z$。顶维同调的有无（$n$ 奇数时为 $\Z$，偶数时为 $0$）反映了 $\R P^n$ 恰在 $n$ 为奇数时可定向。

# 易错点

- 对任意两块 $A\cup B=X$ 套用 Mayer–Vietoris 序列。定理要求 $A$、$B$ 的**内部**覆盖 $X$；闭的两块要先验证可以加厚成开邻域而不改变同伦型。
- 把序列读成“$H_n(X)$ 等于 $H_n(A)\oplus H_n(B)$ 商去 $H_n(A\cap B)$”。那只是余核的部分，$H_n(X)$ 里还有来自 $\ker\big(H_{n-1}(A\cap B)\to H_{n-1}(A)\oplus H_{n-1}(B)\big)$ 的贡献——环面的 $H_2$ 和 $H_1$ 的一半就是这样来的。
- 忘记切除定理的条件“$Z$ 的闭包含于 $A$ 的内部”。不能把 $A$ 整个切掉。
- 认为满射的度一定非零，或者度为零的映射一定不是满射。把球面对折再捏起来的映射是满射，度为零。
- 把胞腔边缘系数当成“粘贴映射经过某条棱的次数”而不计符号。环面的 $2$ 维胞腔沿 $aba^{-1}b^{-1}$ 粘贴，$a$ 走了两次但方向相反，系数是 $0$；Klein 瓶沿 $abab^{-1}$ 粘贴，$a$ 的系数是 $2$。

# 题库

## [fill] 难度1
对径映射 $S^4\to S^4$，$x\mapsto-x$ 的度是 ____。

= -1

### 解析
$S^n$ 上对径映射的度是 $(-1)^{n+1}$：它是 $\R^{n+1}$ 中 $n+1$ 个坐标反射的复合，每个反射的度为 $-1$。$n=4$ 时为 $(-1)^5=-1$。

## [choice] 难度2
把 $S^1$ 看作单位复数，映射 $f\colon S^1\to S^1$，$f(z)=\bar z^{\,3}$ 的度是

- ( ) $3$
- (x) $-3$
- ( ) $1$
- ( ) $0$

### 解析
在单位圆上 $\bar z=z^{-1}$，所以 $f(z)=z^{-3}$，度为 $-3$。也可以看成 $z\mapsto z^3$（度 $3$）与复共轭（一个反射，度 $-1$）的复合，度相乘得 $-3$。

## [choice] 难度2
设 $M$ 是 $3$ 维流形，$x\in M$。局部同调群 $H_k(M,M\setminus\{x\})$ 同构于 $\Z$ 当且仅当

- ( ) $k=0$
- ( ) $k=2$
- (x) $k=3$
- ( ) $k=0$ 或 $k=3$

### 解析
取 $x$ 的同胚于 $\R^3$ 的邻域 $U$，由切除 $H_k(M,M\setminus\{x\})\cong H_k(\R^3,\R^3\setminus\{0\})$。$\R^3$ 可缩，长正合列给出它同构于 $\tilde H_{k-1}(\R^3\setminus\{0\})\cong\tilde H_{k-1}(S^2)$，只在 $k=3$ 时为 $\Z$。答 $k=2$ 是把 $S^2$ 的同调次数直接搬来，忘了连接同态降一次。

## [tf] 难度2
若连续映射 $f\colon S^n\to S^n$ 是满射，则 $\deg f\ne0$。

= 错

### 解析
反例：先把球面沿赤道对折到上半球面 $(x_1,\dots,x_n,x_{n+1})\mapsto(x_1,\dots,x_n,|x_{n+1}|)$，再把上半球面的边界捏成一点得到 $S^n$。复合映射是满射，但它经过可缩的半球面分解，在 $\tilde H_n$ 上诱导零映射，度为 $0$。正确的是它的逆命题：度不为零的映射必是满射，也就是说不满的映射度为零。

## [choice] 难度3
下列同调群中，不是零群的是

- ( ) $H_2(\R P^2)$
- (x) $H_3(\R P^3)$
- ( ) $H_2(\R P^3)$
- ( ) $H_4(\R P^4)$

### 解析
$\R P^n$ 的胞腔复形中 $d_k$ 在 $k$ 为偶数时是乘 $2$，在 $k$ 为奇数时是零。顶维 $H_n=\ker d_n$：$n$ 为奇数时是 $\Z$，$n$ 为偶数时是 $0$，所以 $H_3(\R P^3)\cong\Z$，$H_2(\R P^2)=H_4(\R P^4)=0$。$H_2(\R P^3)=\ker d_2/\operatorname{im}d_3=0/0=0$。

## [fill] 难度3
在圆周 $S^1$ 上粘两个 $2$ 维胞腔，粘贴映射分别是 $z\mapsto z^6$ 和 $z\mapsto z^4$，得到 CW 复形 $X$。$H_1(X)$ 的阶是 ____。

= 2

### 解析
胞腔复形是 $\Z^2\xrightarrow{d_2}\Z\xrightarrow{0}\Z$，$d_2(x,y)=6x+4y$。像是 $6\Z+4\Z=2\Z$，所以 $H_1(X)\cong\Z/2$，阶为 $2$。顺带 $H_2(X)=\ker d_2\cong\Z$，由 $(2,-3)$ 生成。

## [choice] 难度3
设 $X$ 是非空空间，$SX$ 是它的双角锥（把 $X\times[-1,1]$ 的两端 $X\times\{1\}$、$X\times\{-1\}$ 各捏成一点）。把 $SX$ 分成上下两个开的锥形邻域，由 Mayer–Vietoris 序列可得 $\tilde H_n(SX)$ 同构于

- ( ) $\tilde H_n(X)$
- (x) $\tilde H_{n-1}(X)$
- ( ) $\tilde H_{n+1}(X)$
- ( ) $\tilde H_n(X)\oplus\tilde H_n(X)$

### 解析
取 $A$ 为 $SX$ 去掉下顶点、$B$ 为去掉上顶点，二者都是开集且可缩（各自收缩到一个锥顶），$A\cap B=X\times(-1,1)\simeq X$。约化序列中 $\tilde H_n(A)\oplus\tilde H_n(B)=0\to\tilde H_n(SX)\to\tilde H_{n-1}(X)\to0$，所以 $\tilde H_n(SX)\cong\tilde H_{n-1}(X)$：取双角锥把同调整体上移一次。$S^n$ 是 $S^{n-1}$ 的双角锥，这又给出球面同调的归纳计算。

## [multi] 难度3
关于连续映射 $f,g\colon S^n\to S^n$（$n\ge1$）的度，下列说法正确的有

- (x) $\deg(f\circ g)=\deg f\cdot\deg g$
- (x) 若 $f$ 不是满射，则 $\deg f=0$
- ( ) 若 $\deg f=0$，则 $f$ 不是满射
- (x) 关于赤道超平面的反射的度是 $-1$
- ( ) 对径映射的度总是 $-1$

### 解析
乘性来自 $(f\circ g)_*=f_*\circ g_*$；反射的度为 $-1$ 是基本性质。$f$ 不满时，它漏掉一点，经过可缩空间分解，度为零；但逆命题“度为零则不满”不成立（对折再捏合的映射满而度为零）。对径映射的度是 $(-1)^{n+1}$，$n$ 为奇数时等于 $1$（此时它与恒等映射同伦），所以“总是 $-1$”是错的。

## [tf] 难度3
$S^6$ 上的每个连续切向量场都至少有一个零点。

= 对

### 解析
若有处处非零的切向量场 $v$，令 $f(x)=v(x)/|v(x)|$，则 $f(x)\perp x$，既无不动点也不把任何点映到对径点。前者推出 $\deg f=(-1)^{7}=-1$，后者推出 $\deg f=1$，矛盾。这个论证对所有偶数维球面成立；奇数维球面上则有处处非零的切向量场。

## [choice] 难度4
CW 复形 $X$ 由一个 $0$ 维胞腔、两个 $1$ 维胞腔 $a,b$ 和一个沿字 $a^2ba^{-2}b^2$ 粘贴的 $2$ 维胞腔构成。则 $H_1(X)$ 同构于

- ( ) $\Z$
- ( ) $\Z^2$
- (x) $\Z\oplus\Z/3$
- ( ) $\Z/3$

### 解析
只有一个 $0$ 维胞腔，$d_1=0$。$d_2(e^2)$ 中 $a$、$b$ 的系数是它们在字中的指数和：$a$ 为 $2-2=0$，$b$ 为 $1+2=3$，即 $d_2(e^2)=3b$。所以 $H_1=\Z\langle a,b\rangle/\langle3b\rangle\cong\Z\oplus\Z/3$。答 $\Z$ 是不计符号地数次数（$a$ 四次、$b$ 三次，$\gcd=1$）；答 $\Z/3$ 是忘了 $a$ 仍然生成一个自由的直和项。

## [open] 难度4
把环面 $T^2=S^1\times S^1$ 写成两个开圆柱的并，用 Mayer–Vietoris 序列计算 $H_n(T^2)$。

### 解析
把第二个因子 $S^1$ 写成两段开弧 $U_1\cup U_2$，$U_1\cap U_2$ 是两段不相交的小开弧 $I_1\sqcup I_2$。令 $A=S^1\times U_1$，$B=S^1\times U_2$，它们是开集，$A\simeq B\simeq S^1$，$A\cap B=S^1\times(I_1\sqcup I_2)\simeq S^1\sqcup S^1$。

**映射 $\Phi$.** $H_1(A\cap B)\cong\Z^2$，两个生成元是两个分支里的圆周 $S^1\times\{\mathrm{pt}\}$；它们在 $A$ 中、在 $B$ 中都同伦于生成圆周。所以 $\Phi_1\colon\Z^2\to\Z^2$，$(x,y)\mapsto(x+y,x+y)$。同理 $H_0(A\cap B)\cong\Z^2$，$\Phi_0\colon\Z^2\to\Z^2$，$(x,y)\mapsto(x+y,x+y)$。两者的核都是 $\{(x,-x)\}\cong\Z$，余核都是 $\Z^2/\{(m,m)\}\cong\Z$。

**读序列.**

$$0\to H_2(T^2)\to H_1(A\cap B)\xrightarrow{\Phi_1}H_1(A)\oplus H_1(B)\to H_1(T^2)\to H_0(A\cap B)\xrightarrow{\Phi_0}H_0(A)\oplus H_0(B)\to H_0(T^2)\to0.$$

- 左端为零是因为 $H_2(A)\oplus H_2(B)=0$。于是 $H_2(T^2)\cong\ker\Phi_1\cong\Z$。
- $H_1(T^2)$ 位于短正合列 $0\to\operatorname{coker}\Phi_1\to H_1(T^2)\to\ker\Phi_0\to0$ 中，即 $0\to\Z\to H_1(T^2)\to\Z\to0$。右端的 $\Z$ 是自由的，序列分裂，$H_1(T^2)\cong\Z^2$。
- $H_0(T^2)\cong\operatorname{coker}\Phi_0\cong\Z$。
- $n\ge3$ 时 $H_n(A)\oplus H_n(B)=0$ 且 $H_{n-1}(A\cap B)=0$，所以 $H_n(T^2)=0$。

$H_1$ 的两个生成元来源不同：一个是圆柱里的圆周 $S^1\times\{\mathrm{pt}\}$（来自余核），另一个是横穿两块的圆周 $\{\mathrm{pt}\}\times S^1$，它被连接同态映到 $A\cap B$ 的两个分支之差（来自核）。

## [open] 难度5
设 $n$ 是正偶数，群 $G$ 通过同胚自由地作用在 $S^n$ 上（即每个非单位元都没有不动点）。证明 $G$ 是平凡群或 $\Z/2$。

### 解析
每个 $g\in G$ 给出同胚 $g\colon S^n\to S^n$。由度的乘性，$\deg(g)\deg(g^{-1})=\deg(\mathrm{id})=1$，所以 $\deg g=\pm1$；并且

$$d\colon G\to\{\pm1\},\qquad g\mapsto\deg g$$

满足 $d(gh)=d(g)d(h)$，是群同态。

设 $g\ne e$。作用自由意味着 $g$ 没有不动点，于是 $g$ 同伦于对径映射（把 $(1-t)g(x)-tx$ 归一化，$g(x)\ne x$ 保证它不为零），$\deg g=(-1)^{n+1}=-1$，因为 $n$ 是偶数。

这说明 $\ker d=\{e\}$，$d$ 是单同态，$G$ 同构于 $\{\pm1\}\cong\Z/2$ 的一个子群，所以 $G$ 平凡或 $G\cong\Z/2$。

（$\Z/2$ 确实可以实现：对径作用，商空间是 $\R P^n$。$n$ 为奇数时结论不成立，例如 $\Z/m$ 通过乘以单位根自由地作用在 $S^{2k-1}\subset\C^k$ 上。）
