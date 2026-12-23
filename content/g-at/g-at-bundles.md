---
id: g-at-bundles
summary: 向量丛由到分类空间的映射分类；示性类把丛的扭曲程度记成底空间的上同调类，可以计算和比较。
---

# 直觉

向量丛局部都是乘积，差别全在整体的拧法上。圆柱和 Möbius 带是 $S^1$ 上仅有的两个实线丛，一眼能分清；可是 $\C P^2$ 的切丛拧成什么样？$S^4$ 的切丛能不能变成复向量丛？直接去找整体标架或者证明它不存在，通常无从下手。

出路是给每个丛 $E\to B$ 指定 $B$ 的一个上同调类，要求它与拉回相容：$c(f^*E)=f^*c(E)$。这样的指定称为**示性类**。平凡丛是从一点拉回的，所以它的正次数示性类全为零；于是示性类非零就证明了丛不平凡。更进一步，示性类有加法公式，可以像算多项式那样算出来。

这些不变量从哪里来？关键事实是：每个秩 $k$ 的丛都是**同一个**万有丛的拉回，差别只在于用哪个映射去拉。万有丛的底空间叫**分类空间**，丛的分类变成映射的同伦分类；示性类不多不少，就是分类空间的上同调类。对复线丛，分类空间是 $\C P^\infty$，它的上同调环 $\Z[x]$ 只有一个生成元，所以复线丛只有一个基本不变量 $c_1$；球面上它数的就是丛拧了几圈。

# 讲解

约定：底空间 $B$ 是仿紧 Hausdorff 空间（CW 复形、流形都是），向量丛只要求连续。每个向量丛都可以用单位分解配上内积（复情形用 Hermite 内积），所以转移函数可以取在 $O(k)$ 或 $U(k)$ 中，子丛都有正交补。

## 纤维丛、结构群与主丛

**纤维丛** $F\to E\xrightarrow{p}B$：$B$ 的每点有邻域 $U$ 使 $p^{-1}(U)\cong U\times F$，与到 $U$ 的投影相容。若转移函数取值于作用在 $F$ 上的拓扑群 $G$，称它有**结构群** $G$。纤维为 $\R^k$（$\C^k$）、结构群为 $GL_k(\R)$（$GL_k(\C)$）的就是实（复）向量丛。

**主 $G$-丛**是纤维为 $G$ 自身、转移函数以左乘作用的丛 $P\to B$；等价地，$G$ 从右边自由作用在 $P$ 上，$B=P/G$，且局部平凡。向量丛 $E$ 的全体标架构成主 $GL_k$-丛，反过来 $E=P\times_{GL_k}\R^k$。所以研究向量丛与研究主 $GL_k$-丛（或 $O(k)$-丛、$U(k)$-丛）是一回事。向量丛 $E$ 还派生出单位球面丛 $S(E)$（纤维 $S^{k-1}$）和射影丛 $P(E)$（纤维是 $E_b$ 中全体直线）。

**球面上的丛.** $S^n=D^n_+\cup D^n_-$，丛在两个半球上都平凡，全部信息在赤道的转移函数 $S^{n-1}\to GL_k$（称为**粘合函数**）里。对复向量丛，秩 $k$ 的丛的同构类与 $S^{n-1}\to U(k)$ 的同伦类（$n\ge2$，不计基点）一一对应。例如 $S^2$ 上的复线丛对应 $S^1\to U(1)$ 的度，一个整数。

## 同伦不变性与分类空间

**定理.** 设 $E\to B$ 是向量丛，$f_0,f_1\colon A\to B$ 同伦，$A$ 仿紧。则 $f_0^*E\cong f_1^*E$。特别地，可缩空间上的丛都平凡。

证明的核心是：$A\times I$ 上的丛限制到 $A\times\{0\}$ 与 $A\times\{1\}$ 同构，因为沿 $I$ 方向可以把平凡化一小段一小段地接过去。

设 $G_k(\R^\infty)$ 是 $\R^\infty=\bigcup_n\R^n$ 中 $k$ 维线性子空间的空间（无穷 Grassmann 流形），$\gamma^k=\{(V,v):v\in V\}$ 是它上面的**重言丛**。

**定理（分类）.** 对仿紧空间 $B$，$f\mapsto f^*\gamma^k$ 给出一一对应

$$[B,G_k(\R^\infty)]\ \longleftrightarrow\ \{B\text{ 上秩 }k\text{ 实向量丛}\}/\cong.$$

复情形同样成立，换成 $G_k(\C^\infty)$。

**证明梗概.** 给出同构 $E\cong f^*\gamma^k$，等价于给出一个映射 $g\colon E\to\R^\infty$，它在每根纤维上是线性单射（令 $f(b)=g(E_b)$）。用局部平凡化和单位分解可以造出这样的 $g$，所以对应是满的。若有两个这样的映射 $g_0,g_1$，先把它们分别推到 $\R^\infty$ 的奇数号坐标和偶数号坐标里，再取 $(1-t)g_0+tg_1$，过程中始终逐纤维单，得到两个 $f$ 之间的同伦，所以对应是单的。

对一般的拓扑群 $G$，也有**万有主丛** $EG\to BG$，刻画性质是 $EG$ 弱可缩（球面到 $EG$ 的映射都能延拓到圆盘上）；对 CW 复形 $B$，主 $G$-丛的同构类与 $[B,BG]$ 一一对应。$BO(k)=G_k(\R^\infty)$，$BU(k)=G_k(\C^\infty)$。最简单的几个是：

| $G$ | $EG\to BG$ | 分类的对象 |
| --- | --- | --- |
| $\Z$ | $\R\to S^1$ | 无穷循环覆叠 |
| $\Z/2=O(1)$ | $S^\infty\to\R P^\infty$ | 实线丛、二叶覆叠 |
| $S^1=U(1)$ | $S^\infty\to\C P^\infty$ | 复线丛 |

**定义.** 秩 $k$ 实向量丛的（系数为 $R$ 的）**示性类**是对每个 $E\to B$ 指定 $\kappa(E)\in H^n(B;R)$，满足 $\kappa(f^*E)=f^*\kappa(E)$。由分类定理，它由 $\kappa(\gamma^k)\in H^n(BO(k);R)$ 唯一决定，任取一个类都可以。所以示性类的全体就是 $H^*(BO(k);R)$，复情形是 $H^*(BU(k);R)$。

## 第一陈类与符号约定

$H^*(\C P^\infty;\Z)=\Z[x]$，$x\in H^2$。取生成元 $x$ 使它在复直线 $\C P^1$（用复结构定向）上的值为 $\langle x,[\C P^1]\rangle=1$。记 $\gamma\to\C P^n$（$1\le n\le\infty$）为重言线丛，$\gamma^*$ 为它的对偶丛。约定

$$c_1(\gamma)=-x,\qquad c_1(\gamma^*)=x.$$

于是 $\langle c_1(\gamma),[\C P^1]\rangle=-1$。这与曲率定义 $c_1=\frac{i}{2\pi}\operatorname{tr}F$ 一致，也保证定向曲面的切丛满足 $\langle c_1(TM),[M]\rangle=\chi(M)$。一般的复线丛 $L=f^*\gamma$ 令 $c_1(L)=f^*(-x)$。

**定理.** 对 CW 复形 $B$，$L\mapsto c_1(L)$ 给出同构 $\{\text{复线丛}\}/\cong\ \to H^2(B;\Z)$，其中左边的群运算是张量积：$c_1(L\otimes L')=c_1(L)+c_1(L')$，$c_1(L^*)=-c_1(L)$。同样，$w_1$ 给出 $\{\text{实线丛}\}/\cong\ \to H^1(B;\Z/2)$ 的同构，$w_1$ 在 $\R P^\infty$ 的重言线丛上取非零值 $a\in H^1(\R P^\infty;\Z/2)$。

## Stiefel–Whitney 类与 Chern 类

**定理.** 存在唯一的一族示性类 $c_i(E)\in H^{2i}(B;\Z)$（$E$ 是复向量丛，$i\ge0$），满足

1. $c_0(E)=1$，$i>\operatorname{rank}E$ 时 $c_i(E)=0$；
2. （自然性）$c_i(f^*E)=f^*c_i(E)$；
3. （Whitney 公式）记 $c(E)=\sum_ic_i(E)$，则 $c(E\oplus F)=c(E)\smile c(F)$；
4. （规范化）$c_1(\gamma)=-x$，$\gamma\to\C P^\infty$ 是重言线丛。

对实向量丛，存在唯一的一族 $w_i(E)\in H^i(B;\Z/2)$ 满足同样的四条，规范化条件是 $w_1(\gamma)=a$。$c(E)$、$w(E)$ 分别称为**全 Chern 类**、**全 Stiefel–Whitney 类**。

**构造.** 工具是下面的定理，它把 Künneth 公式从乘积推广到纤维丛。

**定理（Leray–Hirsch）.** 设 $F\to E\xrightarrow{p}B$ 是纤维丛，每个 $H^n(F;R)$ 是有限生成自由 $R$-模，且存在 $e_j\in H^*(E;R)$，它们限制到每根纤维上都构成 $H^*(F;R)$ 的基。则 $H^*(E;R)$ 是以 $\{e_j\}$ 为基的自由 $H^*(B;R)$-模。

设 $E$ 是秩 $k$ 复丛，$\pi\colon P(E)\to B$ 的纤维是 $\C P^{k-1}$。$P(E)$ 上有重言线丛 $\gamma_E\subseteq\pi^*E$，令 $x_E=c_1(\gamma_E^*)\in H^2(P(E))$。$1,x_E,\dots,x_E^{k-1}$ 限制到每根纤维上是 $H^*(\C P^{k-1})$ 的基，所以 $H^*(P(E))$ 是以它们为基的自由 $H^*(B)$-模。把 $x_E^k$ 用这组基表示，系数就**定义**为 Chern 类：

$$x_E^k+c_1(E)\,x_E^{k-1}+\cdots+c_k(E)=0.$$

（$k=1$ 时 $P(E)=B$，$\gamma_E=E$，等式成为 $-c_1(E)+c_1(E)=0$，与规范化一致。）实情形用 $\R P^{k-1}$ 丛和 $w_1(\gamma_E)$ 逐字照做。

**分裂原理.** 对任意 $E\to B$，存在 $q\colon B'\to B$ 使 $q^*$ 在上同调上是单射，而 $q^*E$ 是线丛的直和。做法是反复用 $\pi\colon P(E)\to B$：$\pi^*E=\gamma_E\oplus\gamma_E^\perp$ 每次分出一个线丛，而由 Leray–Hirsch 定理 $\pi^*$ 单。所以证明 Chern 类的恒等式时，可以假装 $E=L_1\oplus\cdots\oplus L_k$，$c(E)=\prod(1+x_i)$，$x_i=c_1(L_i)$ 称为 **Chern 根**。例如 $c_i(E^*)=(-1)^ic_i(E)$，$c_1(\det E)=c_1(E)$。

**定理.** $H^*(BU(k);\Z)=\Z[c_1,\dots,c_k]$，$H^*(BO(k);\Z/2)=(\Z/2)[w_1,\dots,w_k]$。所以复丛的整系数示性类、实丛的模 $2$ 示性类都是这些类的多项式，没有别的。

## 示性类说明什么

- **平凡性.** 平凡丛的 $w=1$，$c=1$。由 Whitney 公式，$w(E\oplus\R^m)=w(E)$，$c(E\oplus\C^m)=c(E)$：这两族类只看丛的**稳定**类（加上平凡丛之后的同构类）。
- **截面.** 若 $E$ 有 $r$ 个处处线性无关的截面，则 $E\cong E'\oplus\R^r$，于是 $w_i(E)=0$（$i>k-r$）；复情形 $c_i(E)=0$（$i>k-r$）。
- **定向.** $w_1(E)=0$ 当且仅当 $E$ 可定向，即转移函数可取在 $SO(k)$ 中。在此基础上，$w_2(E)=0$ 当且仅当结构群能进一步提升到 $SO(k)$ 的二重覆叠 $\mathrm{Spin}(k)$（自旋结构存在）。
- **浸入.** 若 $M^n$ 能浸入 $\R^{n+m}$，法丛 $\nu$ 满足 $TM\oplus\nu\cong\R^{n+m}$，所以 $w(\nu)=w(TM)^{-1}$，它在 $m$ 次以上必须为零。

实向量丛还有整系数的 **Pontryagin 类** $p_i(E)=(-1)^ic_{2i}(E\otimes\C)\in H^{4i}(B;\Z)$。

## Euler 类

设 $E$ 是秩 $k$ 的**定向**实丛，$E_0$ 是去掉零截面的部分。**Thom 同构定理**：存在唯一的 $u\in H^k(E,E_0;\Z)$，它在每根纤维上限制为 $H^k(E_b,E_b\setminus0)\cong\Z$ 的由定向选出的生成元，并且 $H^i(B)\to H^{i+k}(E,E_0)$，$\alpha\mapsto p^*\alpha\smile u$ 是同构。用零截面 $s\colon B\to E$ 拉回，得到 **Euler 类**

$$e(E)=s^*u\in H^k(B;\Z).$$

性质：

- 自然性；$e(E\oplus F)=e(E)\smile e(F)$；反转定向则变号。
- $E$ 有处处非零的截面时 $e(E)=0$：零截面可以推离自己，推到 $E_0$ 里，而 $u$ 在那里为零。
- $k$ 为奇数时 $2e(E)=0$，因为纤维上的 $-1$ 是反转定向的丛自同构。
- $e(E)$ 模 $2$ 是 $w_k(E)$；复秩 $k$ 的丛（按 $v_1,iv_1,\dots,v_k,iv_k$ 定向）满足 $e(E)=c_k(E)$。
- 对闭的定向流形 $M$，$\langle e(TM),[M]\rangle=\chi(M)$。

Euler 类**不稳定**：$e(E\oplus\R)=0$。它能看见 $w$ 看不见的东西，例如 $TS^2\oplus\R\cong\R^3$ 平凡，$w(TS^2)=1$，但 $e(TS^2)$ 是生成元的 $2$ 倍，$TS^2$ 不平凡。

**Gysin 序列.** 设 $\pi\colon S(E)\to B$ 是秩 $k$ 定向丛的单位球面丛。把 Thom 同构代入 $(E,E_0)$ 的长正合列，并注意 $E_0\simeq S(E)$，$E\simeq B$，得

$$\cdots\to H^{i-k}(B)\xrightarrow{\ \smile e\ }H^i(B)\xrightarrow{\ \pi^*\ }H^i(S(E))\to H^{i-k+1}(B)\xrightarrow{\ \smile e\ }H^{i+1}(B)\to\cdots$$

它说明球面丛的上同调由底空间的上同调和 $e$ 决定。

# 例题

## 例 1：$\C P^n$ 的切丛

证明 $T\C P^n\oplus\C\cong(\gamma^*)^{\oplus(n+1)}$，由此求 $c(T\C P^n)$ 和 $\chi(\C P^n)$。

### 解

**切空间.** 设 $\ell\subset\C^{n+1}$ 是一条直线，$\ell^\perp$ 是正交补。$\ell$ 附近的直线恰是线性映射 $\ell\to\ell^\perp$ 的图像，所以 $T_\ell\C P^n\cong\operatorname{Hom}(\ell,\ell^\perp)$，即 $T\C P^n\cong\operatorname{Hom}(\gamma,\gamma^\perp)$，这是复丛的同构。

**补上一个平凡丛.** $\operatorname{Hom}(\gamma,\gamma)$ 有处处非零的截面 $\mathrm{id}$，是平凡线丛 $\C$。所以

$$T\C P^n\oplus\C\cong\operatorname{Hom}(\gamma,\gamma^\perp\oplus\gamma)=\operatorname{Hom}(\gamma,\C^{n+1})\cong(\gamma^*)^{\oplus(n+1)}.$$

**全 Chern 类.** $c_1(\gamma^*)=x$，$\langle x,[\C P^1]\rangle=1$。由 Whitney 公式

$$c(T\C P^n)=(1+x)^{n+1},\qquad c_i(T\C P^n)=\binom{n+1}ix^i.$$

（$x^{n+1}=0$，展开式自动在 $x^n$ 处截断。）

**Euler 示性数.** $e(T\C P^n)=c_n(T\C P^n)=(n+1)x^n$。按复定向 $\langle x^n,[\C P^n]\rangle=1$，所以 $\chi(\C P^n)=n+1$，与胞腔个数 $1+1+\dots+1$ 一致。

例如 $n=1$ 时 $c_1(T\C P^1)=2x$，在球面上的值为 $2=\chi(S^2)$；$n=2$ 时 $c(T\C P^2)=1+3x+3x^2$，$\chi(\C P^2)=3$。如果把符号约定弄反，写成 $c_1(\gamma^*)=-x$，就会得到 $\chi(S^2)=-2$，可以用来检查记忆。

## 例 2：$\R P^4$ 不能浸入 $\R^6$

求 $w(T\R P^n)$，并对 $n=4$ 说明 $\R P^4$ 不能浸入 $\R^6$。

### 解

**切丛.** 与例 1 相同，$T\R P^n\oplus\R\cong\operatorname{Hom}(\gamma,\R^{n+1})\cong\gamma^{\oplus(n+1)}$（实线丛用内积有 $\gamma^*\cong\gamma$）。记 $a=w_1(\gamma)$，$H^*(\R P^n;\Z/2)=(\Z/2)[a]/(a^{n+1})$，

$$w(T\R P^n)=(1+a)^{n+1}.$$

**$n=4$.** $\binom5i$ 模 $2$ 依次为 $1,1,0,0,1$，所以 $w(T\R P^4)=1+a+a^4$。特别地 $w_1\ne0$，$\R P^4$ 不可定向。

**法丛.** 若 $\R P^4$ 浸入 $\R^{4+m}$，法丛的秩为 $m$，$w(\nu)=w(T\R P^4)^{-1}=(1+a)^{-5}$。在 $\Z/2$ 系数下 $(1+a)^8=1+a^8=1$，所以

$$(1+a)^{-5}=(1+a)^{8-5}=(1+a)^3=1+a+a^2+a^3.$$

$w_3(\nu)=a^3\ne0$，而秩 $m$ 的丛在 $m$ 次以上没有 Stiefel–Whitney 类，所以 $m\ge3$，$\R P^4$ 不能浸入 $\R^6$。

验算：$(1+a+a^4)(1+a+a^2+a^3)=1+2a+2a^2+2a^3+(a^4+a^4)+\cdots=1$（模 $2$，且 $a^5=0$）。

## 例 3：$S^2$ 上圆周丛的上同调

设 $L_m\to S^2=\C P^1$ 是满足 $\langle c_1(L_m),[S^2]\rangle=m$ 的复线丛，$S(L_m)$ 是它的单位圆周丛。求 $H^*(S(L_m);\Z)$，并辨认 $m=0,-1,2$ 的情形。

### 解

$L_m$ 是秩 $2$ 的定向实丛，$e(L_m)=c_1(L_m)=mx$。Gysin 序列（$k=2$）中非平凡的部分是

$$0\to H^1(S^2)\to H^1(S(L_m))\to H^0(S^2)\xrightarrow{\ \smile mx\ }H^2(S^2)\to H^2(S(L_m))\to H^1(S^2)\to\cdots$$

其中 $H^1(S^2)=0$，中间的映射是 $\Z\xrightarrow{m}\Z$。再往后，$H^3(S(L_m))\cong H^2(S^2)\cong\Z$。所以

| | $H^0$ | $H^1$ | $H^2$ | $H^3$ |
| --- | --- | --- | --- | --- |
| $m\ne0$ | $\Z$ | $0$ | $\Z/\lvert m\rvert$ | $\Z$ |
| $m=0$ | $\Z$ | $\Z$ | $\Z$ | $\Z$ |

- $m=0$：$L_0$ 平凡，$S(L_0)=S^2\times S^1$，与表格一致。
- $m=-1$：$L_{-1}=\gamma$ 是重言丛，$S(\gamma)=\{(\ell,v):v\in\ell,|v|=1\}$ 就是 $\C^2$ 的单位球面 $S^3$，投影 $S^3\to S^2$ 是 Hopf 映射。$H^2(S^3)=0$，$m=-1$ 正相符。
- $m=2$：$L_2=T S^2$，$S(TS^2)$ 是单位切向量的空间。给出单位向量 $u\in S^2$ 和与它垂直的单位向量 $v$，等于给出旋转矩阵 $(u,v,u\times v)$，所以 $S(TS^2)\cong SO(3)\cong\R P^3$，$H^2(\R P^3)\cong\Z/2$，也相符。

由于 $S(L_m)$ 的 $H^2$ 随 $\lvert m\rvert$ 变化，$\lvert m\rvert$ 不同的 $L_m$ 的单位圆周丛互不同伦等价。

# 易错点

- 把 $c_1$ 的符号约定混用。这里复射影直线上的重言线丛 $\gamma$ 的第一陈数是 $-1$，$\gamma^*$ 是 $+1$。检验方法是 $\langle c_1(T\C P^1),[\C P^1]\rangle=+2$。
- 认为示性类全为零就平凡。$TS^2$ 的 $w=1$；$w$、$c$、$p$ 都是稳定不变量，看不见 $E$ 与 $E\oplus\R^m$ 的区别。示性类为零只是必要条件。
- 把 Whitney 公式写成 $c_i(E\oplus F)=c_i(E)+c_i(F)$。只有 $c_1$（和 $w_1$）对直和可加，一般有交叉项，如 $c_2(E\oplus F)=c_2(E)+c_1(E)c_1(F)+c_2(F)$。
- 对不可定向的丛谈整系数 Euler 类。没有定向就没有整系数的 Thom 类，只有模 $2$ 的 $w_k$。
- 把 $G_k(\R^\infty)$ 的重言丛与其他万有丛混淆。分类对应是拉回 $f\mapsto f^*\gamma^k$，同伦的映射给出同构的丛；不同伦的映射给出不同构的丛。

# 题库

## [tf] 难度1
设 $B$ 是可缩的 CW 复形，则 $B$ 上的每个实向量丛都平凡。

= 对

### 解析
$\mathrm{id}_B$ 同伦于常值映射 $c$，由同伦不变性 $E=\mathrm{id}^*E\cong c^*E$，而常值映射的拉回是平凡丛。用分类空间说：$[B,G_k(\R^\infty)]$ 只有一个元素，因为 $G_k(\R^\infty)$ 道路连通。

## [choice] 难度2
$\gamma\to\C P^1$ 是重言线丛，$\C P^1$ 用复结构定向。$\langle c_1(\gamma\otimes\gamma),[\C P^1]\rangle$ 等于

- ( ) $2$
- ( ) $1$
- (x) $-2$
- ( ) $-1$

### 解析
$c_1$ 对张量积可加，$c_1(\gamma\otimes\gamma)=2c_1(\gamma)$，而 $\langle c_1(\gamma),[\C P^1]\rangle=-1$，所以是 $-2$。答 $2$ 是把重言线丛与它的对偶弄反了；答 $-1$ 或 $1$ 是忘了加倍（例如误以为 $c_1$ 对张量积相乘：$(-1)\cdot(-1)=1$）。

## [fill] 难度2
$\ell\cong\C P^1$ 是 $\C P^2$ 中的一条复直线。则 $\langle c_1(T\C P^2),[\ell]\rangle=$ ____。

= 3

### 解析
$c(T\C P^2)=(1+x)^3$，$c_1=3x$，$x$ 在复直线上的值为 $1$。也可以分解来看：$T\C P^2|_\ell=T\ell\oplus\nu$，$T\ell$ 贡献 $2$，法丛 $\nu\cong\gamma^*$ 贡献 $1$。

## [tf] 难度2
对任意复线丛 $L$，记 $\bar L$ 为共轭丛，则 $c_1(\bar L)=c_1(L)$。

= 错

### 解析
用 Hermite 内积得 $\bar L\cong L^*$，而 $L\otimes L^*$ 平凡，所以 $c_1(\bar L)=c_1(L^*)=-c_1(L)$。只有 $2c_1(L)=0$ 时两者才相等。一般地 $c_i(\bar E)=(-1)^ic_i(E)$。

## [choice] 难度3
$T\R P^5$ 的全 Stiefel–Whitney 类是（$a$ 是 $H^1(\R P^5;\Z/2)$ 的非零元）

- ( ) $1+a+a^4+a^5$
- (x) $1+a^2+a^4$
- ( ) $1+a+a^2+a^3+a^4+a^5$
- ( ) $1$

### 解析
$w(T\R P^5)=(1+a)^6=(1+a^2)(1+a^4)=1+a^2+a^4+a^6$，而 $a^6=0$。$w_1=0$，与 $\R P^5$ 可定向相符。$1+a+a^4+a^5$ 是 $(1+a)^5$，指数少算了一（应为 $n+1$）；所有系数都是 $1$ 的那个是 $(1+a)^7$ 截断的结果；$1$ 会推出 $w_2=0$，不对。

## [multi] 难度3
下列说法正确的有

- (x) 实向量丛 $E$ 可定向，当且仅当 $w_1(E)=0$
- (x) 若秩 $k$ 的复向量丛 $E$ 有处处非零的截面，则 $c_k(E)=0$
- ( ) 若秩 $k$ 的复向量丛 $E$ 满足 $c_k(E)=0$，则 $E$ 有处处非零的截面
- (x) 对每个 $n\ge1$，$w(TS^n)=1$
- ( ) 若两个秩相同的实向量丛有相同的 Stiefel–Whitney 类，则它们同构

### 解析
有处处非零截面时 $E\cong E'\oplus\C$，$c_k(E)=c_k(E')=0$。反过来不成立：$S^5$ 上秩 $2$ 复丛由 $\pi_4(U(2))\cong\pi_4(S^3)\cong\Z/2$ 分类，非平凡的那个满足 $c_2\in H^4(S^5)=0$，但若有处处非零截面，它就是一个线丛加平凡线丛，而 $H^2(S^5)=0$ 迫使线丛平凡，矛盾。$TS^n\oplus\R\cong\R^{n+1}$ 给出 $w(TS^n)=1$；由此 $TS^2$ 与平凡丛 $\R^2$ 的 Stiefel–Whitney 类相同却不同构，所以“Stiefel–Whitney 类相同则同构”不对。

## [fill] 难度3
设 $x=c_1(\gamma^*)\in H^2(\C P^2;\Z)$，记 $\mathcal O(d)$ 为满足 $c_1=dx$ 的复线丛，$E=\mathcal O(2)\oplus\mathcal O(-3)\oplus\mathcal O(1)$。则 $\langle c_2(E),[\C P^2]\rangle=$ ____。

= -7

### 解析
$c(E)=(1+2x)(1-3x)(1+x)$，$c_2$ 是三个一次系数的两两乘积之和：$2\cdot(-3)+2\cdot1+(-3)\cdot1=-6+2-3=-7$，乘以 $x^2$，而 $\langle x^2,[\C P^2]\rangle=1$。漏掉交叉项、以为 $c_2$ 对直和可加会得到 $0$。

## [fill] 难度4
用 Stiefel–Whitney 类可以证明：若 $\R P^8$ 能浸入 $\R^N$，则 $N\ge$ ____（写出这种方法给出的最好下界）。

= 15

### 解析
$w(T\R P^8)=(1+a)^9$。$(1+a)^{16}=1+a^{16}=1$，所以法丛满足 $w(\nu)=(1+a)^{16-9}=(1+a)^7=1+a+a^2+\cdots+a^7$，每个 $\binom7i$ 都是奇数。$w_7(\nu)=a^7\ne0$，法丛的秩至少为 $7$，$N\ge8+7=15$。由 Whitney 的定理，$n$ 维闭流形（$n\ge2$）总能浸入 $\R^{2n-1}$，所以对 $\R P^8$ 这个下界恰好达到。

## [choice] 难度4
设 $\Sigma$ 是亏格 $3$ 的定向闭曲面，$S(T\Sigma)$ 是它的单位切向量丛。$H^2(S(T\Sigma);\Z)$ 同构于

- ( ) $\Z^6$
- ( ) $\Z^6\oplus\Z/2$
- ( ) $\Z^7$
- (x) $\Z^6\oplus\Z/4$

### 解析
$e(T\Sigma)$ 是生成元的 $\chi(\Sigma)=2-6=-4$ 倍。Gysin 序列给出

$$H^0(\Sigma)\xrightarrow{-4}H^2(\Sigma)\to H^2(S(T\Sigma))\to H^1(\Sigma)\to H^3(\Sigma)=0.$$

所以 $0\to\Z/4\to H^2(S(T\Sigma))\to\Z^6\to0$ 正合，右边自由，序列分裂。答 $\Z^6$ 是漏了 $\smile e$ 的余核；答 $\Z^7$ 是把丛当成了平凡丛 $\Sigma\times S^1$。

## [open] 难度3
设 $E\to B$ 是秩 $k$ 复向量丛，有 $r$ 个截面在每点处 $\C$-线性无关。证明 $c_i(E)=0$ 对所有 $i>k-r$ 成立。并由此说明 $T\C P^n$（$n\ge1$）没有处处非零的截面。

### 解析
$r$ 个处处线性无关的截面张成平凡子丛 $\C^r\subseteq E$。取 $E$ 的一个 Hermite 内积，令 $E'$ 为它的正交补，$E\cong E'\oplus\C^r$，$\operatorname{rank}E'=k-r$。由 Whitney 公式 $c(E)=c(E')\smile c(\C^r)=c(E')$，而 $E'$ 的 Chern 类在 $i>k-r$ 时为零，得证。

对 $T\C P^n$：若有处处非零的截面，取 $r=1$ 得 $c_n(T\C P^n)=0$。但由 $c(T\C P^n)=(1+x)^{n+1}$，$c_n(T\C P^n)=(n+1)x^n\ne0$，矛盾。（截面是连续的切向量场，不要求全纯。所以 $\C P^n$ 上每个连续切向量场都有零点。）

## [open] 难度4
证明：若 $\R P^n$ 的切丛平凡，则 $n+1$ 是 $2$ 的幂。

### 解析
切丛平凡则 $w(T\R P^n)=1$，即在 $(\Z/2)[a]/(a^{n+1})$ 中 $(1+a)^{n+1}=1$。

写 $n+1=2^rm$，$m$ 为奇数。模 $2$ 有 $(1+a)^2=1+a^2$，反复平方得 $(1+a)^{2^r}=1+a^{2^r}$，所以

$$(1+a)^{n+1}=(1+a^{2^r})^m=1+m\,a^{2^r}+\binom m2a^{2\cdot2^r}+\cdots.$$

假设 $m>1$。则 $2^r<n+1$，即 $2^r\le n$，$a^{2^r}\ne0$；它的系数 $m$ 是奇数，所以 $w_{2^r}(T\R P^n)=a^{2^r}\ne0$，矛盾。因此 $m=1$，$n+1=2^r$。

（这只是必要条件。实际上 $\R P^n$ 可平行化只有 $n=1,3,7$，$n=15$ 就已经不行，但 Stiefel–Whitney 类在 $n=2^r-1$ 时全为零，看不出来。）

## [open] 难度5
证明 $S^4$ 的切丛不能赋予复向量丛的结构，即不存在秩 $2$ 复丛 $E$，使它的底层实丛 $E_\R$ 同构于 $TS^4$。可以使用：$E_\R\otimes_\R\C\cong E\oplus\bar E$，$p_1(V)=-c_2(V\otimes\C)$。

### 解析
**用 $E$ 计算 $p_1$.** 设 $E$ 存在。$c_1(\bar E)=-c_1(E)$，$c_2(\bar E)=c_2(E)$，由 Whitney 公式

$$c_2(E\oplus\bar E)=c_2(E)+c_1(E)c_1(\bar E)+c_2(\bar E)=2c_2(E)-c_1(E)^2,$$

所以 $p_1(E_\R)=c_1(E)^2-2c_2(E)$。因为 $H^2(S^4;\Z)=0$，$c_1(E)=0$，$p_1(E_\R)=-2c_2(E)$。

**用 $TS^4$ 计算 $p_1$.** $TS^4\oplus\R\cong\R^5$ 平凡，复化后 $(TS^4\otimes\C)\oplus\C$ 平凡，由 Whitney 公式 $c(TS^4\otimes\C)=1$，$p_1(TS^4)=0$。

**比较.** 于是 $2c_2(E)=0$，而 $H^4(S^4;\Z)\cong\Z$ 无挠，$c_2(E)=0$。另一方面，$c_2(E)=e(E_\R)$（用复结构给出的定向）。$E_\R\cong TS^4$，$S^4$ 单连通，$TS^4$ 恰有两个定向，对应的 Euler 类相差一个符号，所以

$$\langle c_2(E),[S^4]\rangle=\pm\chi(S^4)=\pm2\ne0.$$

矛盾。所以 $S^4$ 没有殆复结构。

（对比 $S^2$：$H^2(S^2)\ne0$，$c_1$ 不必为零，论证不适用，而 $S^2=\C P^1$ 确实是复流形。）
