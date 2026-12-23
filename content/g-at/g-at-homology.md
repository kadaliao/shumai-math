---
id: g-at-homology
summary: 用全体连续单形定义同调群，证明它是同伦不变量，并借助相对同调的长正合列算出球面的同调。
---

# 直觉

单纯同调算起来很具体，但它留下两个尴尬的问题。其一，它是对一个选定的三角剖分定义的，同一个空间换一种剖分，凭什么得到同构的群？其二，连续映射 $f\colon X\to Y$ 一般不会把三角形映成三角形，那它怎样诱导同调群之间的同态？没有诱导同态，同调就没法用来研究映射。

奇异同调的解决办法出人意料地粗暴：不选剖分，把**所有**连续映射 $\Delta^n\to X$ 统统拿来当作“$n$ 维单形”。这样的东西多得不可数，允许折叠、退化甚至是常值映射（所以叫“奇异”），链群大得吓人。可是好处立刻出现：定义里没有任何选择，所以它显然是拓扑不变量；连续映射复合上去就把奇异单形变成奇异单形，诱导同态也是显然的。

代价是无法再靠数单形来计算。要算出哪怕是球面的同调，都得先建立几条一般性质：同伦的映射诱导相同的同态；子空间、全空间与“相对”同调由一条长正合列串起来；好的子空间可以捏成一点。有了这些，$H_k(S^n)$ 用归纳法几行就能算出，并且立刻得到维数不变性和任意维的 Brouwer 不动点定理。

# 讲解

## 奇异链复形

**标准 $n$ 维单形**是 $\Delta^n=\{(t_0,\dots,t_n)\in\R^{n+1}:t_i\ge0,\ \sum t_i=1\}$，顶点记为 $v_0,\dots,v_n$。空间 $X$ 中的**奇异 $n$ 维单形**是一个连续映射 $\sigma\colon\Delta^n\to X$。以全体奇异 $n$ 维单形为基的自由阿贝尔群记作 $C_n(X)$，其元素（有限整系数线性组合）称为奇异 $n$ 维链。边缘同态定义为

$$\partial_n\sigma=\sum_{i=0}^n(-1)^i\,\sigma|_{[v_0,\dots,\widehat{v_i},\dots,v_n]},$$

其中第 $i$ 项是 $\sigma$ 在第 $i$ 个面上的限制（把这个面与 $\Delta^{n-1}$ 按顶点次序等同）。与单纯情形同样的计算给出 $\partial\circ\partial=0$，所以 $(C_\bullet(X),\partial)$ 是链复形，它的同调

$$H_n(X)=\ker\partial_n/\operatorname{im}\partial_{n+1}$$

称为 $X$ 的**奇异同调群**。

连续映射 $f\colon X\to Y$ 诱导 $f_\#\colon C_n(X)\to C_n(Y)$，$\sigma\mapsto f\circ\sigma$。它与 $\partial$ 交换，是链映射，从而诱导 $f_*\colon H_n(X)\to H_n(Y)$，并且 $(g\circ f)_*=g_*\circ f_*$，$\mathrm{id}_*=\mathrm{id}$。于是每个 $H_n$ 都是从拓扑空间范畴到阿贝尔群范畴的函子，同胚的空间同调群同构。

## 最初的计算

- **单点.** $\Delta^n\to\mathrm{pt}$ 只有一个，所以 $C_n(\mathrm{pt})\cong\Z$ 对每个 $n\ge0$ 成立。$\partial_n$ 把生成元映为 $\sum_{i=0}^n(-1)^i$ 倍的生成元：$n$ 为奇数时是 $0$，$n$ 为正偶数时是同构。因此 $H_0(\mathrm{pt})\cong\Z$，$H_n(\mathrm{pt})=0$（$n>0$）。
- **道路连通分支.** 单形道路连通，每个奇异单形落在一个道路连通分支里，故 $H_n(X)\cong\bigoplus_\alpha H_n(X_\alpha)$，$X_\alpha$ 取遍道路连通分支。
- **$H_0$.** 若 $X$ 非空且道路连通，则 $H_0(X)\cong\Z$：增广同态 $\varepsilon\colon C_0(X)\to\Z$，$\sum n_ix_i\mapsto\sum n_i$ 是满射，核恰为 $\operatorname{im}\partial_1$。一般地 $H_0(X)$ 是以道路连通分支为基的自由阿贝尔群。
- **约化同调.** 在链复形末尾接上 $\varepsilon$：$\cdots\to C_1(X)\to C_0(X)\xrightarrow{\varepsilon}\Z\to0$，其同调记作 $\tilde H_n(X)$（$X\ne\varnothing$）。于是 $\tilde H_n=H_n$（$n>0$），$H_0(X)\cong\tilde H_0(X)\oplus\Z$；单点的约化同调全为零。
- **$H_1$ 与基本群.** 若 $X$ 道路连通，把回路看成奇异 $1$ 维闭链给出满同态 $\pi_1(X)\to H_1(X)$，其核是换位子群，即 $H_1(X)\cong\pi_1(X)^{\mathrm{ab}}$。

## 同伦不变性

**定理.** 若 $f\simeq g\colon X\to Y$，则 $f_*=g_*\colon H_n(X)\to H_n(Y)$ 对所有 $n$ 成立。

**证明梗概.** 设 $F\colon X\times[0,1]\to Y$ 是从 $f$ 到 $g$ 的同伦。棱柱 $\Delta^n\times[0,1]$ 的底面顶点记为 $v_i$、顶面顶点记为 $w_i$，它可以剖分成 $n+1$ 个 $(n+1)$ 维单形 $[v_0,\dots,v_i,w_i,\dots,w_n]$。定义**棱柱算子** $P\colon C_n(X)\to C_{n+1}(Y)$：

$$P(\sigma)=\sum_{i=0}^n(-1)^i\,F\circ(\sigma\times\mathrm{id})|_{[v_0,\dots,v_i,w_i,\dots,w_n]}.$$

直接计算得 $\partial P=g_\#-f_\#-P\partial$：棱柱的边缘等于顶面减底面再减去侧面，而侧面正是“边缘的棱柱”。这说明 $P$ 是 $f_\#$ 与 $g_\#$ 之间的链同伦，而链同伦的链映射在同调上诱导相同的同态。

**推论.** 同伦等价诱导所有同调群的同构。可缩空间的约化同调全为零。

## 相对同调与长正合列

设 $A\subseteq X$。$C_n(A)$ 是 $C_n(X)$ 的子群且 $\partial$ 保持它，令 $C_n(X,A)=C_n(X)/C_n(A)$，商复形的同调 $H_n(X,A)$ 称为**相对同调群**。相对闭链是“边缘落在 $A$ 里”的链；相对边缘是“差一个 $A$ 中的链之后是边缘”的链。

链复形的短正合列 $0\to C_\bullet(A)\to C_\bullet(X)\to C_\bullet(X,A)\to0$ 给出

**定理（空间对的长正合列）.** 有自然的长正合列

$$\cdots\to H_n(A)\xrightarrow{i_*}H_n(X)\xrightarrow{j_*}H_n(X,A)\xrightarrow{\ \partial\ }H_{n-1}(A)\xrightarrow{i_*}H_{n-1}(X)\to\cdots\to H_0(X,A)\to0,$$

其中连接同态把相对闭链 $\alpha$ 的类映为 $[\partial\alpha]\in H_{n-1}(A)$。

$A\ne\varnothing$ 时，把 $H$ 换成 $\tilde H$（相对项不变）序列仍然正合。取 $A=\{x_0\}$ 得 $H_n(X,x_0)\cong\tilde H_n(X)$。映射 $f\colon(X,A)\to(Y,B)$（即 $f(A)\subseteq B$）诱导相对同调之间的同态，并与长正合列相容；同伦不变性对空间对的同伦同样成立。

## 好对与球面的同调

相对同调几何上应当是“把 $A$ 捏成一点后的同调”。在温和的条件下这是对的：称 $(X,A)$ 为**好对**，若 $A$ 是 $X$ 的非空闭子集，并且是它在 $X$ 中某个邻域的形变收缩核（CW 复形与它的子复形总构成好对）。

**定理.** 对好对 $(X,A)$，商映射 $q\colon(X,A)\to(X/A,A/A)$ 诱导同构 $H_n(X,A)\cong\tilde H_n(X/A)$。于是有长正合列

$$\cdots\to\tilde H_n(A)\to\tilde H_n(X)\to\tilde H_n(X/A)\to\tilde H_{n-1}(A)\to\cdots.$$

它的证明要用到切除定理，那是下一个知识点的内容；这里先承认它。

**定理（球面的同调）.** 对 $n\ge0$，

$$\tilde H_k(S^n)\cong\begin{cases}\Z,&k=n,\\0,&k\ne n.\end{cases}$$

**证明.** 对 $n$ 归纳。$S^0$ 是两个点，$\tilde H_0(S^0)\cong\Z$，其余为零。对 $n\ge1$，$(D^n,S^{n-1})$ 是好对，$D^n/S^{n-1}\cong S^n$，而 $D^n$ 可缩，约化同调为零。长正合列中

$$0=\tilde H_k(D^n)\to\tilde H_k(S^n)\to\tilde H_{k-1}(S^{n-1})\to\tilde H_{k-1}(D^n)=0,$$

所以 $\tilde H_k(S^n)\cong\tilde H_{k-1}(S^{n-1})$，由归纳假设即得。

**推论.**

- $m\ne n$ 时 $S^m$ 与 $S^n$ 不同伦等价，$\R^m$ 与 $\R^n$ 不同胚。
- $S^{n-1}$ 不是 $D^n$ 的收缩核；任意连续映射 $D^n\to D^n$ 有不动点（例 2）。

## 与单纯同调的比较

设 $X$ 是 $\Delta$-复形。每个 $n$ 维单形带着它的特征映射 $\Delta^n\to X$，本身就是一个奇异单形，这给出链映射 $\Delta_\bullet(X)\to C_\bullet(X)$。

**定理.** 它诱导同构 $H_n^\Delta(X)\cong H_n(X)$。

证明是对骨架归纳，用长正合列和五引理。于是先前用三角形算出来的群（环面的 $\Z,\Z^2,\Z$；射影平面的 $\Z,\Z/2,0$ 等）都是空间的同伦不变量，与剖分无关；Euler 示性数 $\sum(-1)^n\operatorname{rank}H_n$ 也只依赖于同伦型。

# 例题

## 例 1：圆盘相对于边界的同调

对 $n\ge1$ 计算 $H_k(D^n,S^{n-1})$，并在 $n=1$ 时写出一个生成元。

### 解

用空间对 $(D^n,S^{n-1})$ 的约化长正合列：

$$\tilde H_k(D^n)\to H_k(D^n,S^{n-1})\xrightarrow{\ \partial\ }\tilde H_{k-1}(S^{n-1})\to\tilde H_{k-1}(D^n).$$

$D^n$ 可缩，两端为零，所以 $\partial$ 是同构：

$$H_k(D^n,S^{n-1})\cong\tilde H_{k-1}(S^{n-1})\cong\begin{cases}\Z,&k=n,\\0,&k\ne n.\end{cases}$$

$n=1$ 时 $D^1=[-1,1]$，$S^0=\{-1,1\}$。取奇异 $1$ 维单形 $\sigma\colon\Delta^1\to[-1,1]$ 为从 $-1$ 到 $1$ 的线性道路。$\partial\sigma=[1]-[-1]$ 落在 $C_0(S^0)$ 中，所以 $\sigma$ 是相对闭链；而 $[1]-[-1]$ 的系数和为零，它正是 $\tilde H_0(S^0)\cong\Z$ 的生成元。由于 $\partial$ 是同构，$[\sigma]$ 生成 $H_1(D^1,S^0)$。

这个例子体现了相对闭链的含义：$\sigma$ 在 $D^1$ 里不是闭链，但它的边缘藏在 $S^0$ 中，相对地看就闭了。

## 例 2：Brouwer 不动点定理

证明：对 $n\ge1$，（1）不存在连续映射 $r\colon D^n\to S^{n-1}$ 使 $r|_{S^{n-1}}=\mathrm{id}$；（2）任意连续映射 $f\colon D^n\to D^n$ 有不动点。

### 解

**（1）** 假设有这样的 $r$，记 $i\colon S^{n-1}\to D^n$ 为包含映射，则 $r\circ i=\mathrm{id}$。作用函子 $\tilde H_{n-1}$：

$$\tilde H_{n-1}(S^{n-1})\xrightarrow{i_*}\tilde H_{n-1}(D^n)\xrightarrow{r_*}\tilde H_{n-1}(S^{n-1}),\qquad r_*\circ i_*=\mathrm{id}.$$

但 $\tilde H_{n-1}(S^{n-1})\cong\Z$，$\tilde H_{n-1}(D^n)=0$，$\Z$ 上的恒等映射不可能经过零群分解，矛盾。

**（2）** 假设 $f(x)\ne x$ 对所有 $x$ 成立。从 $f(x)$ 出发经过 $x$ 作射线，射线从 $x$ 起往前的部分（含 $x$）与 $S^{n-1}$ 交于唯一一点，记为 $r(x)$。$r$ 连续（写成 $r(x)=x+t\,(x-f(x))$，$t\ge0$ 是一个二次方程的较大根，判别式恒正），且当 $x\in S^{n-1}$ 时 $r(x)=x$。这样的 $r$ 与（1）矛盾。

二维情形原先靠基本群证明，而 $\pi_1(S^{n-1})$ 在 $n\ge3$ 时平凡，那个证法失效；同调在每个维数都有一个“看得见 $S^{n-1}$”的群，所以论证对所有 $n$ 一视同仁。

## 例 3：Möbius 带的边界不是收缩核

设 $M$ 是 Möbius 带，$\partial M$ 是它的边界圆周。证明不存在收缩 $r\colon M\to\partial M$（即 $r|_{\partial M}=\mathrm{id}$ 的连续映射）。

### 解

$M$ 形变收缩到中心圆，所以 $H_1(M)\cong\Z$；$H_1(\partial M)\cong\Z$。包含映射 $i\colon\partial M\to M$ 诱导的 $i_*\colon\Z\to\Z$ 是乘以 $\pm2$：边界圆周绕中心圆两圈（在单纯同调里已经算过，边界闭链等于生成元的 $2$ 倍）。

若有收缩 $r$，则 $r\circ i=\mathrm{id}$，于是 $r_*\circ i_*=\mathrm{id}$ 作用在 $H_1(\partial M)\cong\Z$ 上。设 $r_*(1)=m$，则 $r_*(i_*(1))=\pm2m=1$，在整数中无解。矛盾。

这里用到的一般原则是：若 $A$ 是 $X$ 的收缩核，则 $i_*\colon H_n(A)\to H_n(X)$ 必是单射，并且它的像是直和项。本例中 $i_*$ 是单射，但像 $2\Z$ 不是 $\Z$ 的直和项。

# 易错点

- 以为奇异单形是嵌入的小三角形。奇异单形只是连续映射，可以退化成一条线或一个点；因此 $C_n(X)$ 对每个 $n$ 都非零，即使 $X$ 是单点。“超过空间维数的链群为零”是错的，为零的是同调群，而且这需要证明。
- 把 $H_n(X,A)$ 当成 $H_n(X)/H_n(A)$。相对同调是商**复形**的同调，不是同调群的商。例如 $H_2(D^2,S^1)\cong\Z$，而 $H_2(D^2)=0$。
- 不加条件地使用 $H_n(X,A)\cong\tilde H_n(X/A)$。它需要 $(X,A)$ 是好对；对很坏的子集不成立。
- 混淆 $H_0$ 与 $\tilde H_0$。$H_0(S^0)\cong\Z^2$，$\tilde H_0(S^0)\cong\Z$；归纳计算球面时用的是约化同调，起点才对得上。
- 把同伦不变性读反。同伦的映射诱导相同的同态；反过来，诱导相同同态的映射不一定同伦，同调群同构的空间也不一定同伦等价（$T^2$ 与 $S^1\vee S^1\vee S^2$ 的各阶同调群相同，基本群一个交换一个不交换）。

# 题库

## [fill] 难度1
设 $X$ 是平面上 $4$ 个互不相交的闭圆盘的并。$H_0(X)$ 的秩是 ____。

= 4

### 解析
$H_0(X)$ 是以道路连通分支为基的自由阿贝尔群。$X$ 有 $4$ 个道路连通分支，所以 $H_0(X)\cong\Z^4$。每个圆盘可缩，更高次的同调群都为零。

## [tf] 难度1
对单点空间 $\mathrm{pt}$，奇异链群 $C_5(\mathrm{pt})$ 是零群。

= 错

### 解析
$\Delta^5\to\mathrm{pt}$ 的连续映射恰有一个（常值映射），它是一个奇异 $5$ 维单形，所以 $C_5(\mathrm{pt})\cong\Z$。为零的是同调群 $H_5(\mathrm{pt})$：$\partial_6$ 是同构，$\partial_5=0$，$\ker\partial_5=\operatorname{im}\partial_6$。

## [choice] 难度2
$H_n(\R^5\setminus\{0\})$ 不为零的全部 $n$ 是

- ( ) 只有 $n=0$
- (x) $n=0$ 和 $n=4$
- ( ) $n=0$ 和 $n=5$
- ( ) $n=0,4,5$

### 解析
$\R^5\setminus\{0\}$ 形变收缩到 $S^4$，由同伦不变性 $H_n(\R^5\setminus\{0\})\cong H_n(S^4)$，它在 $n=0,4$ 时为 $\Z$，其余为零。答 $n=5$ 是把球面的维数弄错了：$\R^5$ 中的单位球面是 $4$ 维的。

## [choice] 难度2
在单点空间的奇异链复形中，$\partial_n\colon C_n(\mathrm{pt})\to C_{n-1}(\mathrm{pt})$（$n\ge1$）是同构当且仅当

- ( ) $n$ 是奇数
- (x) $n$ 是偶数
- ( ) 对所有 $n\ge1$
- ( ) 对任何 $n$ 都不是

### 解析
记 $\sigma_n$ 为唯一的奇异 $n$ 维单形。它的 $n+1$ 个面都是 $\sigma_{n-1}$，所以 $\partial_n\sigma_n=\left(\sum_{i=0}^n(-1)^i\right)\sigma_{n-1}$。$n$ 为偶数时求和有奇数项，等于 $1$，$\partial_n$ 是同构；$n$ 为奇数时等于 $0$。由此得 $H_n(\mathrm{pt})=0$（$n>0$）。

## [tf] 难度2
若 $A$ 是 $X$ 的形变收缩核，则 $H_n(X,A)=0$ 对所有 $n$ 成立。

= 对

### 解析
此时包含映射 $i\colon A\to X$ 是同伦等价，$i_*$ 在每个次数都是同构。长正合列 $H_n(A)\xrightarrow{i_*}H_n(X)\to H_n(X,A)\to H_{n-1}(A)\xrightarrow{i_*}H_{n-1}(X)$ 中，左边的 $i_*$ 满，所以 $H_n(X)\to H_n(X,A)$ 是零映射；右边的 $i_*$ 单，所以 $H_n(X,A)\to H_{n-1}(A)$ 是零映射。由正合性 $H_n(X,A)=0$。

## [choice] 难度2
$H_k(D^3,S^2)\cong\Z$ 当且仅当

- ( ) $k=0$
- ( ) $k=2$
- (x) $k=3$
- ( ) $k=0$ 或 $k=3$

### 解析
$D^3$ 可缩，长正合列给出 $H_k(D^3,S^2)\cong\tilde H_{k-1}(S^2)$，它在 $k-1=2$ 即 $k=3$ 时为 $\Z$，其余为零。也可以用 $D^3/S^2\cong S^3$ 和好对定理：$H_k(D^3,S^2)\cong\tilde H_k(S^3)$。注意 $H_0(D^3,S^2)=0$，因为相对同调对应的是约化同调。

## [tf] 难度3
设 $f,g\colon X\to Y$ 是连续映射。若 $f_*=g_*\colon H_n(X)\to H_n(Y)$ 对所有 $n$ 成立，则 $f$ 与 $g$ 同伦。

= 错

### 解析
反例：$Y=S^1\vee S^1$，两个圈记为 $a,b$；$f\colon S^1\to Y$ 是回路 $aba^{-1}b^{-1}$，$g$ 是常值映射。$H_1(Y)\cong\pi_1(Y)^{\mathrm{ab}}=\Z^2$，换位子在其中为零，所以 $f_*=0=g_*$ 作用在 $H_1$ 上；在 $H_0$ 上二者都是同构，更高次都是零群。但 $f$ 不零伦，因为 $aba^{-1}b^{-1}$ 在自由群 $F_2$ 中不是单位元。同伦不变性只有一个方向。

## [multi] 难度3
下列说法正确的有

- (x) $S^2$ 不是 $D^3$ 的收缩核
- (x) 若 $A$ 是 $X$ 的收缩核，则包含映射诱导的 $i_*\colon H_n(A)\to H_n(X)$ 是单射
- ( ) 对任意子空间 $A\subseteq X$，$i_*\colon H_n(A)\to H_n(X)$ 是单射
- ( ) 对任意空间对，$H_n(X,A)\cong H_n(X)/i_*H_n(A)$
- (x) 可缩空间的约化同调群全为零

### 解析
收缩 $r$ 满足 $r\circ i=\mathrm{id}$，故 $r_*\circ i_*=\mathrm{id}$，$i_*$ 单；$\tilde H_2(S^2)\cong\Z$ 不能单射进 $\tilde H_2(D^3)=0$，所以 $S^2$ 不是 $D^3$ 的收缩核。去掉“收缩核”的条件，$i_*$ 就不必单：$S^1\subset D^2$ 时 $H_1(S^1)\cong\Z\to H_1(D^2)=0$。“$H_n(X,A)\cong H_n(X)/i_*H_n(A)$”的反例是 $(D^2,S^1)$：$H_2(D^2,S^1)\cong\Z$，而 $H_2(D^2)=0$。可缩空间与单点同伦等价，约化同调为零。

## [fill] 难度3
设 $M$ 是 Möbius 带，$\partial M$ 是边界圆周。已知在适当的生成元下，$i_*\colon H_1(\partial M)\to H_1(M)$ 是 $\Z\to\Z$ 的乘 $2$ 映射。则 $H_1(M,\partial M)$ 的阶是 ____。

= 2

### 解析
长正合列的一段是 $H_1(\partial M)\xrightarrow{\times2}H_1(M)\to H_1(M,\partial M)\to\tilde H_0(\partial M)$。$\partial M$ 道路连通，$\tilde H_0(\partial M)=0$，所以 $H_1(M,\partial M)$ 是乘 $2$ 映射的余核 $\Z/2\Z$，阶为 $2$。

## [choice] 难度4
设 $X=S^1\times D^2$ 是实心环，$A=S^1\times S^1$ 是它的边界环面。则 $H_2(X,A)$ 同构于

- ( ) $0$
- (x) $\Z$
- ( ) $\Z^2$
- ( ) $\Z/2$

### 解析
$X\simeq S^1$，所以 $H_2(X)=0$，$H_1(X)\cong\Z$。长正合列给出 $0=H_2(X)\to H_2(X,A)\to H_1(A)\xrightarrow{i_*}H_1(X)$，故 $H_2(X,A)\cong\ker i_*$。$H_1(A)\cong\Z^2$ 由经圈 $S^1\times\{\mathrm{pt}\}$ 和纬圈 $\{\mathrm{pt}\}\times S^1$ 生成；经圈映到 $H_1(X)$ 的生成元，纬圈是圆盘 $\{\mathrm{pt}\}\times D^2$ 的边界，映到零。所以 $\ker i_*\cong\Z$，生成元对应的相对闭链正是那张横截圆盘。答 $\Z^2$ 是把 $H_1(A)$ 整个搬了过来，忘了 $i_*$ 不是零映射。

## [open] 难度3
设 $A\subseteq X$，$r\colon X\to A$ 是收缩（$r|_A=\mathrm{id}_A$）。证明对每个 $n$ 有 $H_n(X)\cong H_n(A)\oplus H_n(X,A)$。

### 解析
记 $i\colon A\to X$ 为包含映射。$r\circ i=\mathrm{id}_A$，由函子性 $r_*\circ i_*=\mathrm{id}$，所以 $i_*\colon H_n(A)\to H_n(X)$ 在每个次数都是单射。

看长正合列

$$H_n(A)\xrightarrow{i_*}H_n(X)\xrightarrow{j_*}H_n(X,A)\xrightarrow{\ \partial\ }H_{n-1}(A)\xrightarrow{i_*}H_{n-1}(X).$$

由正合性 $\operatorname{im}\partial=\ker(i_*\colon H_{n-1}(A)\to H_{n-1}(X))=0$，所以 $\partial=0$，从而 $j_*$ 是满射。于是长正合列断成短正合列

$$0\to H_n(A)\xrightarrow{i_*}H_n(X)\xrightarrow{j_*}H_n(X,A)\to0.$$

$r_*$ 是 $i_*$ 的左逆，所以这个短正合列分裂：映射 $H_n(X)\to H_n(A)\oplus H_n(X,A)$，$x\mapsto(r_*x,\ j_*x)$ 是同构。（单：若 $r_*x=0$ 且 $j_*x=0$，则 $x=i_*a$，$a=r_*i_*a=r_*x=0$。满：给定 $(a,c)$，取 $x_0$ 使 $j_*x_0=c$，令 $x=x_0+i_*(a-r_*x_0)$。）

## [open] 难度4
利用球面的同调证明：当 $m\ne n$（$m,n\ge1$）时，$\R^m$ 与 $\R^n$ 不同胚。

### 解析
假设有同胚 $h\colon\R^m\to\R^n$。去掉一点：$h$ 限制为同胚 $\R^m\setminus\{0\}\to\R^n\setminus\{h(0)\}$。

$\R^m\setminus\{0\}$ 形变收缩到单位球面 $S^{m-1}$；$\R^n\setminus\{h(0)\}$ 经平移同胚于 $\R^n\setminus\{0\}$，形变收缩到 $S^{n-1}$。同胚和同伦等价都诱导同调群的同构，所以对所有 $k$，

$$\tilde H_k(S^{m-1})\cong\tilde H_k(\R^m\setminus\{0\})\cong\tilde H_k(\R^n\setminus\{h(0)\})\cong\tilde H_k(S^{n-1}).$$

取 $k=m-1$：左边是 $\Z$；而 $m-1\ne n-1$，右边是 $0$。矛盾。

（$m=1$ 或 $n=1$ 时出现的是 $S^0$，论证照样成立：$\tilde H_0(S^0)\cong\Z$，而 $\tilde H_0(S^{n-1})=0$ 对 $n\ge2$ 成立。这也是使用约化同调的方便之处。）
