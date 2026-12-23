---
id: g-lie-weights
summary: 复半单李代数的有限维不可约表示由支配整的最高权分类；Weyl 公式给出它们的特征标与维数。
---

# 直觉

有限群的表示靠特征标——共轭类上的一张数表——就能完全掌握。对 $\mathfrak{sl}_n$ 这样的半单李代数，起同样作用的是**权**：让 Cartan 子代数 $\mathfrak h$ 在表示空间上同时对角化，空间就裂成若干公共特征子空间，“特征值”是 $\mathfrak h$ 上的线性函数，这就是权。伴随表示的非零权正是上一节的根。

最简单的 $\mathfrak{sl}_2$ 已经包含了全部想法（物理里这叫角动量的量子化）。$h$ 的特征值只能是整数，而且总是排成 $m,m-2,\dots,-m$ 这样一串；$e$ 把特征值升高 $2$，$f$ 把它降低 $2$；从特征值最高的那个向量出发，不断用 $f$ 往下降，就走遍整个不可约表示。所以 $\mathfrak{sl}_2$ 的不可约表示由一个非负整数 $m$（最高权）决定。

一般的半单李代数里，每个根都带着一份 $\mathfrak{sl}_2$。把这些 $\mathfrak{sl}_2$ 的结论拼起来就得到：不可约表示由它的最高权——权格里一个“支配”的格点——决定，而且每个这样的格点都会出现。更妙的是有一个封闭的公式（Weyl 特征标公式）直接写出每个权出现多少次，由它还能推出维数公式。例如 $\mathfrak{sl}_3$ 的不可约表示由两个非负整数 $a,b$ 标记，维数是 $\frac12(a+1)(b+1)(a+b+2)$：$1,3,3,6,8,10,\dots$

# 讲解

全节约定：$\mathfrak g$ 是复半单李代数，沿用上一节的记号：Cartan 子代数 $\mathfrak h$，根系 $\Phi$，单根 $\alpha_1,\dots,\alpha_l$，余根 $h_i=h_{\alpha_i}$，$\langle\lambda,\alpha^\vee\rangle=\lambda(h_\alpha)$，Cartan 矩阵 $a_{ij}=\alpha_j(h_i)$，Weyl 群 $W$。**表示**指李代数同态 $\mathfrak g\to\mathfrak{gl}(V)$，$V$ 是有限维复向量空间。由 Weyl 完全可约性定理，每个表示都是不可约表示的直和，所以只需弄清不可约表示。

## $\mathfrak{sl}_2$ 的表示

取标准基 $e,h,f$：$[h,e]=2e$，$[h,f]=-2f$，$[e,f]=h$。

**定理** 对每个整数 $m\ge0$，$\mathfrak{sl}_2$ 恰有一个（同构意义下）$m+1$ 维不可约表示 $V(m)$。它有一组基 $v_0,v_1,\dots,v_m$，使得

$$hv_k=(m-2k)v_k,\qquad fv_k=v_{k+1},\qquad ev_k=k(m-k+1)v_{k-1}$$

（约定 $v_{-1}=v_{m+1}=0$）。

**证明梗概。** 设 $V$ 不可约。取 $h$ 的一个特征向量 $v_0$，使特征值 $\lambda$ 的实部最大。由 $h(ev_0)=(\lambda+2)ev_0$ 知 $ev_0=0$。令 $v_k=f^kv_0$，则 $hv_k=(\lambda-2k)v_k$，并归纳得 $ev_k=k(\lambda-k+1)v_{k-1}$。这些 $v_k$ 张成不变子空间，故张成 $V$。$V$ 有限维，取最小的 $m$ 使 $v_{m+1}=0$；于是 $0=ev_{m+1}=(m+1)(\lambda-m)v_m$，而 $v_m\ne0$，所以 $\lambda=m$。

具体实现：$V(m)\cong\operatorname{Sym}^m\C^2$，即 $x,y$ 的 $m$ 次齐次多项式，$e=x\,\partial_y$，$f=y\,\partial_x$，$h=x\,\partial_x-y\,\partial_y$。

对任意表示 $V$，记 $V_k$ 为 $h$ 的特征值 $k$ 的特征子空间。把 $V$ 分解成若干 $V(m)$ 的直和，立刻读出：

- $h$ 可对角化，特征值都是**整数**，且 $\dim V_k=\dim V_{-k}$；
- $V(m)$ 在 $V$ 中出现的重数是 $\dim V_m-\dim V_{m+2}$；
- 不可约直和项的总个数是 $\dim V_0+\dim V_1$。

所以 $\mathfrak{sl}_2$ 的表示完全由 $h$ 的特征值（连同重数）决定。一个常用的推论是 **Clebsch–Gordan 公式**：对 $m\ge n$，

$$V(m)\otimes V(n)\cong V(m+n)\oplus V(m+n-2)\oplus\cdots\oplus V(m-n).$$

## 权与权格

设 $V$ 是 $\mathfrak g$ 的表示。对 $\mu\in\mathfrak h^*$，令

$$V_\mu=\{v\in V:\ hv=\mu(h)v,\ \forall h\in\mathfrak h\}.$$

$V_\mu\ne0$ 时称 $\mu$ 为 $V$ 的**权**，$\dim V_\mu$ 为它的**重数**。把 $V$ 限制到每个 $\mathfrak{sl}_2$-三元组 $\{e_\alpha,h_\alpha,f_\alpha\}$ 上，由上一小节 $h_\alpha$ 可对角化、特征值是整数；$h_\alpha$ 张成 $\mathfrak h$ 且两两交换，于是：

- **权空间分解**：$V=\bigoplus_\mu V_\mu$；
- **整性**：每个权 $\mu$ 满足 $\langle\mu,\alpha^\vee\rangle\in\Z$（对一切根 $\alpha$）；
- 根向量移动权：$\mathfrak g_\alpha V_\mu\subseteq V_{\mu+\alpha}$；
- **Weyl 群对称性**：$\dim V_{w\mu}=\dim V_\mu$（$w\in W$）。

例如伴随表示的权是全体根（重数 $1$）和 $0$（重数等于秩）。

**定义** **权格**是

$$P=\{\lambda\in\mathfrak h^*:\ \langle\lambda,\alpha_i^\vee\rangle\in\Z,\ i=1,\dots,l\}.$$

满足 $\langle\omega_i,\alpha_j^\vee\rangle=\delta_{ij}$ 的 $\omega_1,\dots,\omega_l$ 称为**基本权**，$P=\bigoplus_i\Z\omega_i$。一个权 $\lambda$ 在这组基下的坐标就是 $\lambda(h_i)$。全体 $\langle\lambda,\alpha_i^\vee\rangle\ge0$ 的权称为**支配整权**，记作 $P^+=\bigoplus_i\Z_{\ge0}\,\omega_i$。每个 $W$-轨道恰好含一个支配整权。

**根格** $Q=\bigoplus_i\Z\alpha_i$ 包含于 $P$。由定义 $\alpha_j=\sum_ia_{ij}\omega_i$，即 Cartan 矩阵的第 $j$ 列是 $\alpha_j$ 在基本权下的坐标；因此 $P/Q$ 是有限群，阶为 $\det A$。在 $\mathfrak h^*$ 上规定偏序：$\mu\le\lambda$ 当且仅当 $\lambda-\mu$ 是单根的非负整系数组合。

一个特别重要的权是

$$\rho=\frac12\sum_{\alpha\in\Phi^+}\alpha=\omega_1+\cdots+\omega_l.$$

（单反射 $s_i$ 置换 $\Phi^+\setminus\{\alpha_i\}$ 并把 $\alpha_i$ 变号，故 $s_i\rho=\rho-\alpha_i$，即 $\langle\rho,\alpha_i^\vee\rangle=1$。）

例：$\mathfrak{sl}_3$ 中 $\alpha_1=2\omega_1-\omega_2$，$\alpha_2=-\omega_1+2\omega_2$，反解得 $\omega_1=\frac13(2\alpha_1+\alpha_2)$，$\omega_2=\frac13(\alpha_1+2\alpha_2)$，$P/Q\cong\Z/3$，$\rho=\omega_1+\omega_2=\alpha_1+\alpha_2$。用对角元的函数 $\epsilon_i$ 表示，$\omega_1=\epsilon_1$，$\omega_2=\epsilon_1+\epsilon_2=-\epsilon_3$。

## 最高权定理

记 $\mathfrak n^+=\bigoplus_{\alpha\in\Phi^+}\mathfrak g_\alpha$，$\mathfrak n^-=\bigoplus_{\alpha\in\Phi^+}\mathfrak g_{-\alpha}$，则 $\mathfrak g=\mathfrak n^-\oplus\mathfrak h\oplus\mathfrak n^+$。取 $e_i\in\mathfrak g_{\alpha_i}$、$f_i\in\mathfrak g_{-\alpha_i}$ 使 $[e_i,f_i]=h_i$；$\mathfrak g$ 由 $e_i,f_i$ 生成。

**定义** 表示 $V$ 中的非零向量 $v$ 称为权 $\lambda$ 的**最高权向量**，如果 $v\in V_\lambda$ 且 $\mathfrak n^+v=0$（等价地，$e_iv=0$ 对一切 $i$）。

**定理（最高权定理）**

1. 每个不可约表示 $V$ 都有最高权向量 $v$，在相差非零常数的意义下唯一。它的权 $\lambda$ 称为 $V$ 的**最高权**：$\dim V_\lambda=1$，$V$ 的每个权 $\mu$ 都满足 $\mu\le\lambda$，并且 $V$ 由形如 $f_{i_1}\cdots f_{i_k}v$ 的向量张成。
2. 最高权是支配整权：$\lambda\in P^+$。
3. 最高权相同的两个不可约表示同构。
4. 对每个 $\lambda\in P^+$，存在最高权为 $\lambda$ 的有限维不可约表示 $L(\lambda)$。

于是 $\lambda\mapsto L(\lambda)$ 给出 $P^+$ 与有限维不可约表示同构类之间的一一对应。

**证明梗概。**

- *存在最高权向量。* $V$ 只有有限个权，取一个在偏序 $\le$ 下极大的权 $\lambda$ 和 $0\ne v\in V_\lambda$。对正根 $\alpha$，$\mathfrak g_\alpha v\subseteq V_{\lambda+\alpha}=0$。（也可以对可解子代数 $\mathfrak b=\mathfrak h\oplus\mathfrak n^+$ 用 Lie 定理。）
- *第 1、2 条。* 由 $f_{i_1}\cdots f_{i_k}v$ 张成的子空间在 $f_j$、$\mathfrak h$ 下显然不变，利用 $[e_j,f_i]=\delta_{ij}h_i$ 把 $e_j$ 逐个换到右边可知它在 $e_j$ 下也不变，所以是子表示，等于 $V$。这些向量的权是 $\lambda-\alpha_{i_1}-\cdots-\alpha_{i_k}$，只有 $k=0$ 时等于 $\lambda$。支配性来自 $\mathfrak{sl}_2$：$v$ 被 $e_i$ 零化，是三元组 $\{e_i,h_i,f_i\}$ 的最高权向量，故 $\lambda(h_i)\in\Z_{\ge0}$。（细节见题库。）
- *第 3 条。* 设 $V,V'$ 的最高权向量为 $v,v'$，权相同。在 $V\oplus V'$ 中由 $(v,v')$ 生成的子表示 $U$ 向两个分量的投影都是满射；可以验证 $U$ 不可约，于是两个投影都是同构。
- *第 4 条。* 对任意 $\lambda\in\mathfrak h^*$，有一个“万有”的最高权表示（Verma 模，无限维），它有唯一的不可约商 $L(\lambda)$；关键的一步是证明 $\lambda\in P^+$ 时 $L(\lambda)$ 有限维。对具体的李代数也可以直接构造，见下面的例子。

**例（$\mathfrak{sl}_n$）** 标准表示 $\C^n$ 的权是 $\epsilon_1,\dots,\epsilon_n$，最高权 $\epsilon_1=\omega_1$。一般地 $\omega_k=\epsilon_1+\cdots+\epsilon_k$，并且

$$L(\omega_k)=\Lambda^k\C^n,\qquad L(m\omega_1)=\operatorname{Sym}^m\C^n,\qquad\text{伴随表示}=L(\omega_1+\omega_{n-1}).$$

$\mathfrak g$ 单时伴随表示不可约，它的最高权就是最高根，对 $\mathfrak{sl}_n$ 是 $\epsilon_1-\epsilon_n$。对偶表示的最高权是 $-w_0\lambda$（$w_0$ 是 $W$ 的最长元）；对 $\mathfrak{sl}_n$，$L(\omega_k)^*\cong L(\omega_{n-k})$。

## 特征标与 Weyl 公式

引入形式符号 $e^\mu$（$\mu\in P$），规定 $e^\mu e^\nu=e^{\mu+\nu}$；它们的整系数有限线性组合构成群环 $\Z[P]$。

**定义** 表示 $V$ 的（形式）**特征标**是

$$\operatorname{ch}V=\sum_{\mu}\dim V_\mu\;e^\mu\in\Z[P].$$

它与有限群的特征标是一回事：对 $h\in\mathfrak h$，把 $e^\mu$ 换成数 $e^{\mu(h)}$，$\operatorname{ch}V$ 就变成 $\operatorname{tr}_V(\exp h)$。基本性质：

- $\operatorname{ch}(V\oplus V')=\operatorname{ch}V+\operatorname{ch}V'$，$\operatorname{ch}(V\otimes V')=\operatorname{ch}V\cdot\operatorname{ch}V'$；
- $\operatorname{ch}V$ 在 $W$ 的作用 $w\cdot e^\mu=e^{w\mu}$ 下不变；
- 各个 $\operatorname{ch}L(\lambda)$（$\lambda\in P^+$）线性无关，因为 $\operatorname{ch}L(\lambda)=e^\lambda+(\text{更低的项})$。所以**表示由特征标决定**（同构意义下）。

**定理（Weyl 特征标公式）** 对 $\lambda\in P^+$，

$$\operatorname{ch}L(\lambda)=\frac{\sum_{w\in W}\varepsilon(w)\,e^{w(\lambda+\rho)}}{\sum_{w\in W}\varepsilon(w)\,e^{w\rho}},\qquad\varepsilon(w)=\det w=(-1)^{\ell(w)}.$$

分母有乘积形式（**Weyl 分母公式**，即 $\lambda=0$ 的情形）：

$$\sum_{w\in W}\varepsilon(w)\,e^{w\rho}=e^{\rho}\prod_{\alpha\in\Phi^+}\big(1-e^{-\alpha}\big)=\prod_{\alpha\in\Phi^+}\big(e^{\alpha/2}-e^{-\alpha/2}\big).$$

公式右边看起来是分式，其实分子能被分母整除，商落在 $\Z[P]$ 中。对 $\mathfrak{sl}_2$：$P=\Z\omega$，$\alpha=2\omega$，$\rho=\omega$，$W=\{1,s\}$。记 $x=e^{\omega}$，公式成为

$$\operatorname{ch}V(m)=\frac{x^{m+1}-x^{-(m+1)}}{x-x^{-1}}=x^m+x^{m-2}+\cdots+x^{-m},$$

与第一小节一致。

**定理（Weyl 维数公式）** 对 $\lambda\in P^+$，

$$\dim L(\lambda)=\prod_{\alpha\in\Phi^+}\frac{\langle\lambda+\rho,\alpha^\vee\rangle}{\langle\rho,\alpha^\vee\rangle}=\prod_{\alpha\in\Phi^+}\frac{(\lambda+\rho,\alpha)}{(\rho,\alpha)}.$$

**由特征标公式推出维数公式。** 维数是把所有 $e^\mu$ 换成 $1$ 的结果，但此时分子分母都是 $0$，要取极限。对实数 $t$，把 $e^\mu$ 换成 $e^{t(\mu,\rho)}$。分母公式中把 $e^{\nu}$ 换成 $e^{t(\nu,\mu)}$ 给出 $\sum_w\varepsilon(w)e^{t(w\rho,\mu)}=\prod_{\alpha>0}\big(e^{t(\alpha,\mu)/2}-e^{-t(\alpha,\mu)/2}\big)$，而 $(w\rho,\mu)=(\rho,w^{-1}\mu)$、$\varepsilon(w)=\varepsilon(w^{-1})$，所以

$$\sum_{w}\varepsilon(w)\,e^{t(w\mu,\rho)}=\prod_{\alpha>0}\big(e^{t(\mu,\alpha)/2}-e^{-t(\mu,\alpha)/2}\big)\sim t^{|\Phi^+|}\prod_{\alpha>0}(\mu,\alpha)\qquad(t\to0).$$

对 $\mu=\lambda+\rho$ 和 $\mu=\rho$ 各用一次，相除并令 $t\to0$ 即得。

**例（$\mathfrak{sl}_3$）** 正根是 $\alpha_1,\alpha_2,\alpha_1+\alpha_2$，余根是 $h_1,h_2,h_1+h_2$。对 $\lambda=a\omega_1+b\omega_2$，$\lambda+\rho$ 在三个余根上的值是 $a+1$、$b+1$、$a+b+2$，$\rho$ 的值是 $1,1,2$，所以

$$\dim L(a\omega_1+b\omega_2)=\frac{(a+1)(b+1)(a+b+2)}2.$$

| $(a,b)$ | $(0,0)$ | $(1,0)$ | $(0,1)$ | $(2,0)$ | $(1,1)$ | $(3,0)$ | $(2,1)$ | $(2,2)$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 维数 | $1$ | $3$ | $3$ | $6$ | $8$ | $10$ | $15$ | $27$ |

特征标公式是整个理论的计算核心：它给出各个权的重数，配合“表示由特征标决定”，可以分解张量积、计算限制到子代数后的分解。

# 例题

## 例 1：用权分解 $\mathfrak{sl}_2$ 的张量积

把 $\mathfrak{sl}_2$ 的表示 $V(2)\otimes V(2)$ 分解成不可约表示的直和。

### 解

**列出权。** $V(2)$ 中 $h$ 的特征值是 $2,0,-2$。$h$ 在张量积上的作用是 $h(u\otimes w)=hu\otimes w+u\otimes hw$，所以张量积中 $h$ 的特征值是两组数两两相加：

$$\{2,0,-2\}+\{2,0,-2\}:\qquad4,\ 2,\ 2,\ 0,\ 0,\ 0,\ -2,\ -2,\ -4.$$

即 $\dim V_4=1$，$\dim V_2=2$，$\dim V_0=3$。

**读出重数。** $V(m)$ 的重数是 $\dim V_m-\dim V_{m+2}$：$V(4)$ 出现 $1-0=1$ 次，$V(2)$ 出现 $2-1=1$ 次，$V(0)$ 出现 $3-2=1$ 次。

**结论。** $V(2)\otimes V(2)\cong V(4)\oplus V(2)\oplus V(0)$。检查维数：$3\times3=9=5+3+1$；直和项个数 $3=\dim V_0+\dim V_1=3+0$。这是 Clebsch–Gordan 公式在 $m=n=2$ 的情形。用特征标的语言，这就是恒等式 $(x^2+1+x^{-2})^2=(x^4+x^2+1+x^{-2}+x^{-4})+(x^2+1+x^{-2})+1$。

## 例 2：$\mathfrak{sl}_3$ 的三个基本例子

求 $\mathfrak{sl}_3$ 的标准表示 $\C^3$、对偶表示 $(\C^3)^*$ 和伴随表示的最高权，并用维数公式核对。

### 解

取 $e_1=E_{12}$，$e_2=E_{23}$，$\omega_1=\epsilon_1$，$\omega_2=\epsilon_1+\epsilon_2=-\epsilon_3$。

**标准表示。** 标准基向量 $u_1,u_2,u_3$ 的权是 $\epsilon_1,\epsilon_2,\epsilon_3$。$E_{12}u_1=E_{23}u_1=0$，所以 $u_1$ 是最高权向量，最高权 $\epsilon_1=\omega_1$，即 $(a,b)=(1,0)$。公式给出 $\frac{2\cdot1\cdot3}2=3$。

**对偶表示。** 对偶表示的权是原表示的权的相反数：$-\epsilon_1,-\epsilon_2,-\epsilon_3$。写成基本权：$-\epsilon_3=\omega_2$，$-\epsilon_2=\omega_1-\omega_2$，$-\epsilon_1=-\omega_1$。其中只有 $\omega_2$ 是支配的，它就是最高权，$(a,b)=(0,1)$，维数 $\frac{1\cdot2\cdot3}2=3$。$\C^3$ 与 $(\C^3)^*$ 最高权不同，所以不同构。

**伴随表示。** 权是六个根和 $0$（重数 $2$）。最高权向量是 $E_{13}$（$[E_{12},E_{13}]=[E_{23},E_{13}]=0$），最高权是最高根 $\alpha_1+\alpha_2=(2\omega_1-\omega_2)+(-\omega_1+2\omega_2)=\omega_1+\omega_2$，$(a,b)=(1,1)$，维数 $\frac{2\cdot2\cdot4}2=8=\dim\mathfrak{sl}_3$。

三个结果都与维数公式一致。注意伴随表示里权 $0$ 的重数是 $2$：不可约表示的权空间不必是一维的，只有最高权（及其 $W$-轨道上的权）保证重数为 $1$。

## 例 3：分解 $\C^3\otimes\C^3$

把 $\mathfrak{sl}_3$ 的表示 $\C^3\otimes\C^3$ 分解成不可约表示的直和。

### 解

**权。** $\C^3$ 的特征标是 $e^{\epsilon_1}+e^{\epsilon_2}+e^{\epsilon_3}$，平方得 $\C^3\otimes\C^3$ 的 $9$ 个权：$2\epsilon_i$（$i=1,2,3$）各一次，$\epsilon_i+\epsilon_j$（$i<j$）各两次。

**剥掉最高的。** 在偏序下最高的权是 $2\epsilon_1=2\omega_1$，重数 $1$，所以 $L(2\omega_1)$ 恰出现一次。由维数公式 $\dim L(2\omega_1)=\frac{3\cdot1\cdot4}2=6$。这份 $L(2\omega_1)$ 就是由最高权向量 $u_1\otimes u_1$ 生成的子表示；它含于对称张量 $\operatorname{Sym}^2\C^3$，而后者也是 $6$ 维的，所以 $L(2\omega_1)=\operatorname{Sym}^2\C^3$，它的权是 $\epsilon_i+\epsilon_j$（$i\le j$），各一次。

**剩下的部分。** 从全部权中去掉这 $6$ 个，剩下 $\epsilon_1+\epsilon_2,\ \epsilon_1+\epsilon_3,\ \epsilon_2+\epsilon_3$ 各一次。利用 $\epsilon_1+\epsilon_2+\epsilon_3=0$，它们是 $-\epsilon_3,-\epsilon_2,-\epsilon_1$，恰为 $(\C^3)^*=L(\omega_2)$ 的权。表示由特征标决定，所以

$$\C^3\otimes\C^3\cong L(2\omega_1)\oplus L(\omega_2)=\operatorname{Sym}^2\C^3\oplus\Lambda^2\C^3,\qquad9=6+3.$$

顺便得到 $\Lambda^2\C^3\cong(\C^3)^*$。物理文献把这个分解写成 $\mathbf3\otimes\mathbf3=\mathbf6\oplus\bar{\mathbf3}$。

# 易错点

- 以为权格里每个权都能当最高权。最高权必须是**支配**整权（在基本权下坐标全非负）；$\mathfrak{sl}_3$ 的 $\omega_1-\omega_2$ 是权，但不是任何有限维不可约表示的最高权。
- 以为不可约表示的权重数都是 $1$。只有最高权及其 Weyl 群轨道上的权保证重数为 $1$；伴随表示中权 $0$ 的重数等于秩。
- 把 $\rho$ 记成单根之和的一半。$\rho$ 是**全体正根**之和的一半，等于基本权之和；维数公式里的乘积也是对全体正根，不只是单根。
- 在特征标公式里直接代入 $e^\mu=1$ 求维数。分子分母同时为零，必须先约分或取极限，维数公式就是这样得来的。
- 把 $V(m)\otimes V(n)$ 的最高权 $m+n$ 当成全部答案。张量积一般可约，$V(m+n)$ 只是其中最高的一项。

# 题库

## [fill] 难度1
$\mathfrak{sl}_2(\C)$ 的不可约表示 $V(4)$ 的维数是 ____。

= 5

### 解析
$V(m)$ 的维数是 $m+1$：$h$ 的特征值为 $m,m-2,\dots,-m$，共 $m+1$ 个，各出现一次。$m=4$ 时特征值是 $4,2,0,-2,-4$，维数为 $5$。

## [tf] 难度2
在 $\mathfrak{sl}_2(\C)$ 的任何有限维表示中，$h=\operatorname{diag}(1,-1)$ 的特征值都是整数。

= 对

### 解析
有限维表示完全可约，是若干 $V(m)$ 的直和；$V(m)$ 中 $h$ 可对角化，特征值为 $m,m-2,\dots,-m$，都是整数。这个“整性”正是一般半单李代数的权落在权格 $P$ 中的原因。

## [fill] 难度2
$\mathfrak{sl}_4(\C)$ 的伴随表示中，权 $0$ 的重数是 ____。

= 3

### 解析
伴随表示的权空间分解就是根空间分解 $\mathfrak g=\mathfrak h\oplus\bigoplus_\alpha\mathfrak g_\alpha$：非零权是根，重数为 $1$；权 $0$ 的权空间是 $\mathfrak h$，重数等于秩。$\mathfrak{sl}_4$ 的秩是 $3$。

## [choice] 难度2
$\mathfrak{sl}_2(\C)$ 的表示 $V(3)\otimes V(2)$ 同构于

- ( ) $V(5)$
- (x) $V(5)\oplus V(3)\oplus V(1)$
- ( ) $V(5)\oplus V(4)\oplus V(3)\oplus V(2)\oplus V(1)$
- ( ) $V(3)\oplus V(2)$

### 解析
由 Clebsch–Gordan 公式，$V(3)\otimes V(2)=V(5)\oplus V(3)\oplus V(1)$，最高权每次降 $2$，从 $m+n=5$ 降到 $m-n=1$。核对维数：$4\times3=12=6+4+2$。只写 $V(5)$ 是只看了最高权；每次降 $1$ 的那个选项维数是 $20$；$V(3)\oplus V(2)$ 是把张量积当成了直和。

## [fill] 难度2
$\mathfrak{sl}_3(\C)$ 的最高权为 $2\omega_1+\omega_2$ 的不可约表示的维数是 ____。

= 15

### 解析
用 $\dim L(a\omega_1+b\omega_2)=\frac{(a+1)(b+1)(a+b+2)}2$，$a=2$，$b=1$：$\frac{3\times2\times5}2=15$。

## [choice] 难度3
$\mathfrak{sl}_3(\C)$ 的伴随表示的最高权是

- (x) $\omega_1+\omega_2$
- ( ) $2\omega_1$
- ( ) $2\omega_1-\omega_2$
- ( ) $3\omega_1$

### 解析
伴随表示的最高权是最高根 $\alpha_1+\alpha_2$。由 $\alpha_1=2\omega_1-\omega_2$，$\alpha_2=-\omega_1+2\omega_2$ 得 $\alpha_1+\alpha_2=\omega_1+\omega_2$，维数公式给出 $8$，正确。$2\omega_1-\omega_2$ 就是 $\alpha_1$，它是伴随表示的权但不支配，不可能是最高权。$2\omega_1$、$3\omega_1$ 对应的表示维数分别是 $6$ 和 $10$。

## [multi] 难度3
设 $\mathfrak g$ 是复半单李代数。下列结论正确的有

- (x) 有限维不可约表示的同构类与支配整权一一对应
- (x) 不可约表示 $L(\lambda)$ 中，最高权 $\lambda$ 的权空间是一维的
- ( ) 不可约表示的每个权空间都是一维的
- (x) $\rho=\frac12\sum_{\alpha\in\Phi^+}\alpha$ 等于全体基本权之和

### 解析
“与支配整权一一对应”和“最高权的权空间一维”都是最高权定理的内容。关于 $\rho$：$s_i\rho=\rho-\alpha_i$ 说明 $\langle\rho,\alpha_i^\vee\rangle=1$ 对每个 $i$ 成立，即 $\rho=\sum_i\omega_i$。“每个权空间都是一维”不对：$\mathfrak{sl}_3$ 的伴随表示不可约，但权 $0$ 的权空间是二维的 Cartan 子代数。

## [fill] 难度3
设 $V$ 是 $\mathfrak{sl}_2(\C)$ 的 $8$ 维表示，$h$ 在 $V$ 上的特征值（计重数）为 $3,\ 1,\ 1,\ 1,\ -1,\ -1,\ -1,\ -3$。则不可约表示 $V(1)$ 在 $V$ 中出现的重数是 ____。

= 2

### 解析
$V(m)$ 的重数是 $\dim V_m-\dim V_{m+2}$。这里 $\dim V_3=1$，$\dim V_1=3$，所以 $V(3)$ 出现 $1$ 次，$V(1)$ 出现 $3-1=2$ 次：$V\cong V(3)\oplus V(1)\oplus V(1)$，维数 $4+2+2=8$。直接数“特征值 $1$ 出现 $3$ 次”会多算，因为其中一个 $1$ 属于 $V(3)$。

## [choice] 难度3
对 $\mathfrak{sl}_3(\C)$，商群 $P/Q$（权格模根格）的阶是

- ( ) $1$
- ( ) $2$
- (x) $3$
- ( ) $6$

### 解析
$|P/Q|=\det A=\det\begin{pmatrix}2&-1\\-1&2\end{pmatrix}=3$。具体地，$\omega_1=\frac13(2\alpha_1+\alpha_2)\notin Q$，而 $3\omega_1\in Q$，$\omega_2\equiv2\omega_1\pmod Q$，所以 $P/Q\cong\Z/3$。$6$ 是 Weyl 群的阶，与此无关。

## [tf] 难度4
$\mathfrak{sl}_3(\C)$ 有 $7$ 维的不可约表示。

= 错

### 解析
不可约表示的维数是 $\frac{pq(p+q)}2$，其中 $p=a+1\ge1$，$q=b+1\ge1$。要它等于 $7$，需要 $pq(p+q)=14$。枚举：$(1,1)\to2$，$(1,2)\to6$，$(1,3)\to12$，$(2,2)\to16$，$(1,4)\to20$，此后更大，取不到 $14$。所以没有 $7$ 维不可约表示（$7$ 维表示当然有，但都可约）。

## [choice] 难度4
$\mathfrak{so}_5(\C)$（$B_2$ 型）有四个正根，它们的余根用单余根表示依次是 $h_1,\ h_2,\ 2h_1+h_2,\ h_1+h_2$，基本权满足 $\omega_i(h_j)=\delta_{ij}$。最高权为 $\omega_1+\omega_2$ 的不可约表示的维数是

- ( ) $4$
- ( ) $10$
- (x) $16$
- ( ) $20$

### 解析
$\rho=\omega_1+\omega_2$ 在四个余根上的值是 $1,1,3,2$；$\lambda+\rho=2\omega_1+2\omega_2$ 的值是 $2,2,6,4$。由 Weyl 维数公式，$\dim L(\lambda)=\frac21\cdot\frac21\cdot\frac63\cdot\frac42=16$。只对两个单根做乘积会得到 $4$；$20=5\times4$ 是 $L(\omega_1)\otimes L(\omega_2)$ 的维数，这个张量积可约，$L(\omega_1+\omega_2)$ 只是其中最高的一项；$10$ 是伴随表示的维数。

## [open] 难度4
用特征标证明 Clebsch–Gordan 公式：对整数 $m\ge n\ge0$，$\mathfrak{sl}_2(\C)$ 的表示满足 $V(m)\otimes V(n)\cong\bigoplus_{j=0}^{n}V(m+n-2j)$。

### 解析
记 $x=e^{\omega}$，$\chi_k=\operatorname{ch}V(k)=\dfrac{x^{k+1}-x^{-(k+1)}}{x-x^{-1}}=\sum_{j=0}^kx^{k-2j}$。张量积的特征标是特征标的乘积。对 $\chi_m$ 用分式形式，对 $\chi_n$ 用求和形式：

$$\chi_m\chi_n=\frac1{x-x^{-1}}\sum_{j=0}^n\Big(x^{m+n-2j+1}-x^{-m-1+n-2j}\Big).$$

第二项中把求和指标 $j$ 换成 $n-j$：$-m-1+n-2(n-j)=-(m+n-2j)-1$。于是

$$\chi_m\chi_n=\sum_{j=0}^n\frac{x^{(m+n-2j)+1}-x^{-(m+n-2j)-1}}{x-x^{-1}}=\sum_{j=0}^n\chi_{m+n-2j}.$$

因为 $j\le n\le m$，每个 $m+n-2j\ge0$，右边确实是表示 $\bigoplus_jV(m+n-2j)$ 的特征标。$\mathfrak{sl}_2$ 的有限维表示完全可约，而各个 $\chi_k$ 线性无关（最高次项不同），所以特征标相同的表示同构，公式得证。

## [open] 难度5
设 $V$ 是复半单李代数 $\mathfrak g$ 的有限维不可约表示，$v\in V_\lambda$ 是最高权向量（$e_iv=0$ 对一切 $i$）。利用 $\mathfrak g$ 由 $e_i,f_i$ 生成以及 $[e_j,f_i]=\delta_{ij}h_i$，证明：(1) $V$ 由全体 $f_{i_1}\cdots f_{i_k}v$（$k\ge0$）张成；(2) $\dim V_\lambda=1$，且 $V$ 的每个权 $\mu$ 满足 $\mu\le\lambda$；(3) $\lambda(h_i)$ 是非负整数。

### 解析
(1) 令 $U$ 为这些向量张成的子空间，$U\ni v$ 非零。

- $U$ 在每个 $f_j$ 下不变：显然。
- 每个 $u=f_{i_1}\cdots f_{i_k}v$ 是权向量，权为 $\lambda-\alpha_{i_1}-\cdots-\alpha_{i_k}$（$f_i\in\mathfrak g_{-\alpha_i}$ 把权降低 $\alpha_i$），所以 $U$ 在 $\mathfrak h$ 下不变。
- $U$ 在每个 $e_j$ 下不变：对 $k$ 归纳证明 $e_ju\in U$。$k=0$ 时 $e_jv=0$。对 $u=f_{i_1}u'$，其中 $u'=f_{i_2}\cdots f_{i_k}v$，

$$e_ju=f_{i_1}(e_ju')+[e_j,f_{i_1}]u'=f_{i_1}(e_ju')+\delta_{j,i_1}h_ju'.$$

由归纳假设 $e_ju'\in U$，从而 $f_{i_1}(e_ju')\in U$；$h_ju'$ 是 $u'$ 的倍数，也在 $U$ 中。

$\mathfrak g$ 由 $e_j,f_j$ 生成，所以 $U$ 是非零子表示。$V$ 不可约，故 $U=V$。

(2) 由 (1)，$V$ 的权都形如 $\lambda-\sum_jk_j\alpha_j$（$k_j\ge0$ 为整数），即 $\mu\le\lambda$。单根线性无关，所以张成向量 $f_{i_1}\cdots f_{i_k}v$ 的权等于 $\lambda$ 当且仅当 $k=0$。因此 $V_\lambda=\C v$，一维。

(3) 固定 $i$，记 $c=\lambda(h_i)$，$w_k=f_i^kv$。归纳可得

$$e_iw_k=k(c-k+1)\,w_{k-1}\qquad(k\ge1):$$

$e_iw_k=f_i(e_iw_{k-1})+h_iw_{k-1}=(k-1)(c-k+2)w_{k-1}+(c-2(k-1))w_{k-1}$，化简即 $k(c-k+1)w_{k-1}$。各 $w_k$ 的权 $\lambda-k\alpha_i$ 互不相同，$V$ 有限维，所以存在最小的 $m\ge0$ 使 $w_{m+1}=0$，而 $w_m\ne0$。于是

$$0=e_iw_{m+1}=(m+1)(c-m)\,w_m,$$

得 $c=m$，即 $\lambda(h_i)=m\in\Z_{\ge0}$。所以最高权是支配整权。
