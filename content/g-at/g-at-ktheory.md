---
id: g-at-ktheory
summary: 把空间上的向量丛作成环 K(X)；Bott 周期性使它可算，Adams 运算用几行代数解决了 Hopf 不变量一问题。
---

# 直觉

普通上同调用胞腔和上链去量一个空间，K 理论换一把尺子：看这个空间上有哪些向量丛。复向量丛可以做直和，也可以做张量积，像自然数一样能加能乘，只差减法。补上减法的办法和从 $\mathbb N$ 造出 $\Z$ 一样：引入形式差 $E-F$，得到一个环 $K(X)$。

这样做的好处有两层。第一层，$K(X)$ 可算，而且比想象的简单。Bott 在 1950 年代末发现了一个惊人的规律：把球面升两维，它上面的（稳定）复向量丛没有任何变化。球面的同伦群杂乱无章，而酉群 $U$ 的同伦群只是 $0,\Z,0,\Z,\dots$ 的重复。这条**周期性**使 K 理论成为一个完整的上同调理论，长正合列只要六项就首尾相接，闭合成一个六边形。

第二层，向量丛身上有普通上同调没有的运算：张量幂、外幂。把它们组合成的 **Adams 运算**极有约束力。一个典型的战果是这个问题：在哪些 $\R^n$ 上能定义没有零因子的乘法？$n=1,2,4,8$ 有实数、复数、四元数、八元数，还有没有别的？1960 年 Adams 证明没有，原来的证明很长；几年后他与 Atiyah 用 K 理论重新证明，核心只剩一个初等的整除问题：$2^n$ 何时整除 $3^n-1$。

# 讲解

约定：空间都是紧 Hausdorff 空间，需要时假定是有限 CW 复形；向量丛是复向量丛，秩允许在不同连通分支上不同。记 $n$ 为秩 $n$ 平凡丛 $\C^n$。

## 群 $K(X)$ 与 $\tilde K(X)$

$X$ 上复向量丛的同构类对直和构成交换幺半群。$K(X)$（也记作 $K^0(X)$）是它的 **Grothendieck 群**：元素是形式差 $E-F$，规定

$$E-F=E'-F'\iff\text{存在 }G\ \text{使}\ E\oplus F'\oplus G\cong E'\oplus F\oplus G.$$

$G$ 不能省，因为向量丛的直和没有消去律。

**引理.** 紧 Hausdorff 空间上每个向量丛 $E$ 都有**补丛** $E'$，使 $E\oplus E'\cong\C^N$ 平凡。（证明见题库。）

由此，上面的 $G$ 可以取成平凡丛，而且每个元素都能写成 $E-n$ 的形式：$E-F=(E\oplus F')-N$。张量积使 $K(X)$ 成为交换环，单位元是平凡线丛 $1$。$f\colon X\to Y$ 用拉回诱导环同态 $f^*\colon K(Y)\to K(X)$，只依赖于 $f$ 的同伦类。

取基点 $x_0$，定义**约化群** $\tilde K(X)=\ker\big(K(X)\to K(x_0)=\Z\big)$，于是 $K(X)\cong\tilde K(X)\oplus\Z$。$X$ 连通时，$\tilde K(X)$ 就是向量丛的**稳定等价类**：$E\sim F$ 指存在 $m,n$ 使 $E\oplus\C^m\cong F\oplus\C^n$。用分类空间说，$K(X)=[X,\Z\times BU]$，$BU=\bigcup_kBU(k)$。

**球面.** 由粘合函数，$S^n$ 上的稳定类对应 $S^{n-1}\to U=\bigcup_kU(k)$ 的同伦类，$\tilde K(S^n)\cong\pi_{n-1}(U)$，其中 $\pi_i(U)$ 是带基点映射 $S^i\to U$ 的同伦类群。例如 $\tilde K(S^1)=\pi_0(U)=0$（$U(k)$ 连通），$\tilde K(S^2)=\pi_1(U)\cong\Z$（由行列式给出）。

## 正合列与高阶群

**定理.** 设 $A\subseteq X$ 是非空闭子集。则 $\tilde K(X/A)\to\tilde K(X)\to\tilde K(A)$ 在中间处正合。

想法：$X$ 上的丛限制到 $A$ 上平凡，选定一个平凡化后就能把 $A$ 上的纤维全部粘成一根，得到 $X/A$ 上的丛。

记 $\Sigma$ 为约化纬悬，定义 $\tilde K^{-n}(X)=\tilde K(\Sigma^nX)$，$K^{-n}(X)=\tilde K^{-n}(X\sqcup\text{pt})$。反复使用上面的正合列（对映射锥），得到向左无限延伸的长正合列

$$\cdots\to\tilde K^{-1}(X)\to\tilde K^{-1}(A)\to\tilde K^0(X/A)\to\tilde K^0(X)\to\tilde K^0(A).$$

## Bott 周期性

记 $H$ 为 $\C P^1=S^2$ 上重言线丛的**对偶**，$\langle c_1(H),[S^2]\rangle=1$。

**定理（Bott 周期性）.**

1. $K(S^2)\cong\Z[H]/\big((H-1)^2\big)$，$\tilde K(S^2)\cong\Z$ 由 **Bott 类** $\beta=H-1$ 生成；
2. 外积 $K(X)\otimes K(S^2)\to K(X\times S^2)$ 是同构；等价地，乘以 $\beta$ 给出同构

$$\tilde K(X)\xrightarrow{\ \cong\ }\tilde K(\Sigma^2X).$$

**证明思路.** $X\times S^2$ 上的丛由 $X\times S^1$ 上的粘合函数 $f(x,z)$ 给出。先用关于 $z$ 的 Laurent 多项式逼近 $f$，乘以 $z$ 的幂（对应张量上 $H$ 的幂）化为多项式；再增加秩，把高次多项式化为一次式 $a(x)z+b(x)$；最后按一次式的“特征值”在单位圆内还是圆外，把丛分成两部分，两部分的粘合函数分别同伦于 $z$ 和 $1$。于是 $X\times S^2$ 上的丛都由 $X$ 上的丛和 $H$ 组合而成。

关系 $(H-1)^2=0$ 的来历见例 1。周期性的直接后果：

$$\tilde K(S^n)\cong\begin{cases}\Z,&n\text{ 为偶数},\\0,&n\text{ 为奇数},\end{cases}\qquad\pi_i(U)\cong\begin{cases}\Z,&i\text{ 为奇数},\\0,&i\text{ 为偶数}.\end{cases}$$

$\tilde K(S^{2n})$ 由 $\beta^n$（$n$ 个 $\beta$ 的外积）生成，它在环 $K(S^{2n})$ 中的平方为零。

有了周期性，令 $K^{n+2}(X)=K^n(X)$，就能对所有整数 $n$ 定义 $K^n$，它满足上同调理论的全部性质，唯一的区别是**一点的 K 群不集中在 $0$ 次**：$K^{2j}(\text{pt})=\Z$，$K^{2j+1}(\text{pt})=0$。长正合列闭合成六项正合列

$$K^0(X,A)\to K^0(X)\to K^0(A)\to K^1(X,A)\to K^1(X)\to K^1(A)\to K^0(X,A),$$

其中 $K^n(X,A)=\tilde K^n(X/A)$。若有限 CW 复形 $X$ 只有偶数维胞腔，逐个添加胞腔就得到：$K^1(X)=0$，$K^0(X)$ 是秩等于胞腔个数的自由阿贝尔群。例如

$$K(\C P^n)\cong\Z[H]/\big((H-1)^{n+1}\big).$$

**实情形.** 对实向量丛同样定义 $KO(X)$，此时周期是 $8$：$\widetilde{KO}(S^n)$ 在 $n=1,2,\dots,8$ 时依次为 $\Z/2,\ \Z/2,\ 0,\ \Z,\ 0,\ 0,\ 0,\ \Z$。

## Chern 特征

K 理论与普通上同调由 **Chern 特征**联系。对线丛令 $\operatorname{ch}(L)=e^{c_1(L)}$；一般地用 Chern 根 $x_1,\dots,x_k$，

$$\operatorname{ch}(E)=\sum_{i=1}^ke^{x_i}=\operatorname{rank}E+c_1+\tfrac12(c_1^2-2c_2)+\cdots\in H^{\text{偶}}(X;\Q).$$

$c_1(L\otimes L')=c_1(L)+c_1(L')$ 保证 $\operatorname{ch}$ 把张量积变成杯积，所以 $\operatorname{ch}\colon K^0(X)\to H^{\text{偶}}(X;\Q)$ 是环同态。

**定理.** 对有限 CW 复形 $X$，$\operatorname{ch}$ 诱导同构

$$K^0(X)\otimes\Q\cong\bigoplus_iH^{2i}(X;\Q),\qquad K^1(X)\otimes\Q\cong\bigoplus_iH^{2i+1}(X;\Q).$$

所以两种理论的区别全在挠和整性上。**整性**的例子：在 $S^2$ 上 $\operatorname{ch}(\beta)=e^{c_1(H)}-1=c_1(H)$，是整生成元；取外积得，$\operatorname{ch}$ 把 $\tilde K(S^{2n})$ 同构地映到 $H^{2n}(S^{2n};\Z)$。另一方面，$S^{2n}$ 上 $c_1=\dots=c_{n-1}=0$，由 Newton 恒等式 $\sum x_i^n=(-1)^{n-1}n\,c_n$，

$$\operatorname{ch}(E)=\operatorname{rank}E+\frac{(-1)^{n-1}}{(n-1)!}\,c_n(E).$$

**推论.** $S^{2n}$ 上任何复向量丛 $E$ 的 $\langle c_n(E),[S^{2n}]\rangle$ 都是 $(n-1)!$ 的倍数，并且每个倍数都能取到。

## Adams 运算

**定理（Adams）.** 对每个整数 $k\ge1$，存在唯一的自然环同态 $\psi^k\colon K(X)\to K(X)$，满足 $\psi^k(L)=L^{\otimes k}$（$L$ 为线丛）。并且

1. $\psi^k\psi^l=\psi^{kl}=\psi^l\psi^k$；
2. $p$ 为素数时 $\psi^p(x)\equiv x^p\pmod{p\,K(X)}$；
3. $\psi^k$ 在 $\tilde K(S^{2n})\cong\Z$ 上是乘以 $k^n$。

若 $E=L_1\oplus\cdots\oplus L_m$，则 $\psi^k(E)=\sum L_i^k$，它是 $L_i$ 的对称多项式，可以用 $E$ 的外幂 $\Lambda^jE$ 表示，例如 $\psi^2(E)=E^{\otimes2}-2\Lambda^2E$；一般情形以此为定义，再用分裂原理验证性质。第 2 条来自 $\big(\sum L_i\big)^p\equiv\sum L_i^p\pmod p$。第 3 条：在 $S^2$ 上 $\psi^k(H-1)=H^k-1=(1+\beta)^k-1=k\beta$（因为 $\beta^2=0$），再用外积的乘法性。

## Hopf 不变量一

设 $f\colon S^{4n-1}\to S^{2n}$（$n\ge1$），$C_f=S^{2n}\cup_fe^{4n}$。$H^{2n}(C_f)$、$H^{4n}(C_f)$ 都是 $\Z$，取生成元 $a$、$b$，则 $a^2=H(f)\,b$，整数 $H(f)$（差一个符号）称为 $f$ 的 **Hopf 不变量**。它只依赖于 $f$ 的同伦类。复、四元数、八元数的 Hopf 映射 $S^3\to S^2$、$S^7\to S^4$、$S^{15}\to S^8$ 的映射锥是三种射影平面，$H(f)=\pm1$。

**定理（Adams）.** 若存在 $f\colon S^{4n-1}\to S^{2n}$ 使 $H(f)$ 为奇数，则 $n=1,2,4$。

**证明（Adams–Atiyah）.** 由六项正合列得短正合列

$$0\to\tilde K(S^{4n})\to\tilde K(C_f)\to\tilde K(S^{2n})\to0.$$

设 $\alpha\in\tilde K(C_f)$ 是 $\tilde K(S^{4n})$ 生成元的像，$\beta\in\tilde K(C_f)$ 是 $\tilde K(S^{2n})$ 生成元的一个原像（这里的 $\beta$ 不再指 Bott 类）。$\beta^2$ 在 $\tilde K(S^{2n})$ 中为零，所以 $\beta^2=h\alpha$；用 $\operatorname{ch}$ 比较得 $h=\pm H(f)$。

由 Adams 运算的第 3 条，

$$\psi^k(\alpha)=k^{2n}\alpha,\qquad\psi^k(\beta)=k^n\beta+\mu_k\alpha\quad(\mu_k\in\Z).$$

于是 $\psi^k\psi^l(\beta)=k^nl^n\beta+(k^{2n}\mu_l+l^n\mu_k)\alpha$。由 $\psi^k\psi^l=\psi^l\psi^k$ 比较 $\alpha$ 的系数：

$$(k^{2n}-k^n)\,\mu_l=(l^{2n}-l^n)\,\mu_k.$$

取 $k=2$，$l=3$：

$$2^n(2^n-1)\,\mu_3=3^n(3^n-1)\,\mu_2.$$

又由第 2 条，$2^n\beta+\mu_2\alpha=\psi^2(\beta)\equiv\beta^2=h\alpha\pmod2$，所以 $\mu_2\equiv h\pmod2$。$h$ 为奇数时 $\mu_2$ 是奇数，$3^n$ 也是奇数，于是 $2^n\mid3^n-1$。初等数论表明这只在 $n=1,2,4$ 时成立（见题库）。$\square$

**推论.** 下列各条都只在 $n=1,2,4,8$ 时成立：

- $\R^n$ 上存在双线性的、没有零因子的乘法（有限维实可除代数，不要求结合）；
- $S^{n-1}$ 可平行化；
- $S^{n-1}$ 上存在带单位元的连续乘法（H-空间）。

前两条都能推出第三条。而由 $S^{2m-1}$ 上的乘法 $\mu$ 可以造出 $f\colon S^{4m-1}\to S^{2m}$，$H(f)=\pm1$，所以 $m=1,2,4$；正偶数维球面上没有这样的乘法，可由 $K(S^{2m}\times S^{2m})$ 的环结构直接排除。

## 向外的联系

**Serre–Swan 定理**：$X$ 紧 Hausdorff 时，取截面 $E\mapsto\Gamma(E)$ 给出 $X$ 上的复向量丛与 $C(X)$ 上有限生成投射模的等价。于是 $K(X)$ 完全由环 $C(X)$ 决定，这个说法可以搬到任意环上，成为代数 K 理论的起点。在分析中，一族 Fredholm 算子的指标自然落在参数空间的 K 群里，这是 Atiyah–Singer 指标定理的语言。

# 例题

## 例 1：$K(S^2)$ 与 $K(\C P^2)$ 中的运算

（1）证明在 $K(S^2)$ 中 $(H-1)^2=0$。（2）在 $K(\C P^2)=\Z[x]/(x^3)$（$x=H-1$）中计算 $H^{-1}$，并用 Chern 特征检验。

### 解

**（1）** $H$ 的粘合函数可取为 $S^1\to U(1)$，$z\mapsto z$（换一种定向则为 $z^{-1}$，论证不变）。$H\oplus H$ 的粘合函数是 $\operatorname{diag}(z,z)$，$H^2\oplus1$ 的是 $\operatorname{diag}(z^2,1)$。写

$$\operatorname{diag}(z,z)=\operatorname{diag}(z,1)\cdot\operatorname{diag}(1,z),\qquad\operatorname{diag}(1,z)=J\operatorname{diag}(z,1)J^{-1},\quad J=\begin{pmatrix}0&1\\1&0\end{pmatrix}.$$

$U(2)$ 道路连通，取道路 $J_t$ 从 $J$ 到单位矩阵，$\operatorname{diag}(z,1)J_t\operatorname{diag}(z,1)J_t^{-1}$ 就是从 $\operatorname{diag}(z,z)$ 到 $\operatorname{diag}(z^2,1)$ 的同伦。粘合函数同伦，丛同构：$H\oplus H\cong H^2\oplus1$。在 $K(S^2)$ 中 $2H=H^2+1$，即 $(H-1)^2=0$。

**（2）** $H=1+x$，$x^3=0$，所以 $H^{-1}=1-x+x^2$。验算：$(1+x)(1-x+x^2)=1+x^3=1$。

用 Chern 特征：记 $t=c_1(H)\in H^2(\C P^2)$，$t^3=0$。$\operatorname{ch}(x)=e^t-1=t+\frac{t^2}2$，$\operatorname{ch}(x^2)=t^2$，所以

$$\operatorname{ch}(1-x+x^2)=1-t-\tfrac{t^2}2+t^2=1-t+\tfrac{t^2}2=e^{-t}=\operatorname{ch}(H^{-1}).$$

而 $K(\C P^2)$ 无挠，$\operatorname{ch}$ 单，等式得到确认。注意 $\operatorname{ch}(x)$ 有分母 $2$：$K(\C P^2)$ 在有理上同调里的像不是 $H^*(\C P^2;\Z)$，而是另一个格。

## 例 2：$\R P^2$ 与环面的 K 群

求 $\tilde K^0$ 与 $\tilde K^{-1}$。

### 解

两个空间都是在一维骨架 $A$ 上粘一个二维胞腔，$X/A=S^2$。用长正合列

$$\tilde K^{-1}(S^2)\to\tilde K^{-1}(X)\to\tilde K^{-1}(A)\xrightarrow{\ \delta\ }\tilde K^0(S^2)\to\tilde K^0(X)\to\tilde K^0(A).$$

已知 $\tilde K^{-1}(S^2)=\tilde K(S^3)=0$，$\tilde K^0(S^2)=\Z$，$\tilde K^0(S^1)=0$，$\tilde K^{-1}(S^1)=\tilde K(S^2)=\Z$。连接同态 $\delta$ 由粘贴映射的纬悬 $\Sigma\varphi\colon\Sigma S^1\to\Sigma A$ 诱导（差一个符号）。

**$\R P^2$.** $A=S^1$，$\varphi$ 的度为 $2$，$\Sigma\varphi\colon S^2\to S^2$ 的度也为 $2$，在 $\tilde K(S^2)\cong\Z$ 上（用 $c_1$ 看出）是乘以 $2$。所以

$$\tilde K^0(\R P^2)\cong\Z/2,\qquad\tilde K^{-1}(\R P^2)=\ker(2)=0.$$

生成元是 $L_\C-1$，$L$ 是重言实线丛，$L_\C$ 是它的复化：$c_1(L_\C)$ 是 $H^2(\R P^2;\Z)\cong\Z/2$ 的非零元。

**$T^2$.** $A=S^1\vee S^1$，$\varphi$ 是换位子 $aba^{-1}b^{-1}$。纬悬之后映射类群可交换，$\Sigma\varphi$ 零伦，$\delta=0$。所以

$$\tilde K^0(T^2)\cong\Z,\qquad\tilde K^{-1}(T^2)\cong\tilde K^{-1}(S^1\vee S^1)\cong\Z^2,$$

$K^0(T^2)\cong\Z^2$，$K^1(T^2)\cong\Z^2$，与 Chern 特征给出的秩（偶数 Betti 数之和 $1+1$、奇数 Betti 数之和 $2$）一致。

## 例 3：在 $\C P^2$ 上看 Adams 的论证

$\C P^2$ 是 Hopf 映射 $\eta\colon S^3\to S^2$ 的映射锥。用 $K(\C P^2)=\Z[x]/(x^3)$ 算出证明中的 $h,\mu_2,\mu_3$，并验证关系式。

### 解

此时 $n=1$，$4n=4$。$\tilde K(\C P^2)$ 有基 $x,x^2$。$x$ 限制到 $S^2=\C P^1$ 上是生成元，取 $\beta=x$；$x^2$ 限制到 $\C P^1$ 上为零，它生成 $\tilde K(S^4)$ 的像，取 $\alpha=x^2$。

- $\beta^2=x^2=1\cdot\alpha$，所以 $h=1$，Hopf 映射的 Hopf 不变量是 $1$。
- $\psi^2(x)=\psi^2(H)-1=(1+x)^2-1=2x+x^2$，所以 $\mu_2=1$。
- $\psi^3(x)=(1+x)^3-1=3x+3x^2$（$x^3=0$），所以 $\mu_3=3$。

检验：$\psi^2(\beta)=2^1\beta+\mu_2\alpha$、$\psi^3(\beta)=3^1\beta+\mu_3\alpha$，形状正确；$\mu_2\equiv h\pmod2$ 成立；关系式 $2^n(2^n-1)\mu_3=3^n(3^n-1)\mu_2$ 成为 $2\cdot1\cdot3=6=3\cdot2\cdot1$，成立。

再看为什么 $n=3$ 不行：关系式要求 $8\cdot7\,\mu_3=27\cdot26\,\mu_2$，即 $28\mu_3=351\mu_2$。$351$ 是奇数，所以 $4\mid\mu_2$，$\mu_2$ 是偶数，$h$ 也只能是偶数。$S^{11}\to S^6$ 没有奇数 Hopf 不变量的映射，$\R^6$ 上没有可除代数结构。

# 易错点

- 从 $[E]=[F]$ 推出 $E\cong F$。$K(X)$ 里的相等只是稳定同构：加上某个平凡丛之后同构。
- 把 $\tilde K(S^n)$ 的周期性误解成“$S^n$ 上秩 $k$ 的丛有周期性”。周期性是稳定现象；固定秩时要看 $\pi_{n-1}(U(k))$，它在 $n-1\ge2k$ 之后不再稳定，十分复杂。
- 混用符号约定。这里 $H$ 是重言线丛的对偶，$c_1(H)$ 在 $\C P^1$ 上取值 $+1$。改用重言丛 $H^{-1}$ 时，在 $S^2$ 上 $H^{-1}-1=-(H-1)$，生成元变号，周期性不受影响。
- 以为 $\operatorname{ch}$ 取值于整系数上同调。它有分母；只有在球面这类特殊情形像才恰好是整的，而这正是 $c_n$ 被 $(n-1)!$ 整除的来源。
- 把 $\psi^k(E)$ 当成 $E^{\otimes k}$。两者只在 $E$ 是线丛时相等；$\psi^k$ 可加而张量幂不可加，例如 $\psi^2(E)=E^{\otimes2}-2\Lambda^2E$。

# 题库

## [choice] 难度1
$\tilde K(S^5)$（复 K 理论）同构于

- ( ) $\Z$
- ( ) $\Z/2$
- (x) $0$
- ( ) $\Z^2$

### 解析
由 Bott 周期性 $\tilde K(S^5)\cong\tilde K(S^3)\cong\tilde K(S^1)=\pi_0(U)=0$，因为 $U(k)$ 道路连通。偶数维球面才是 $\Z$。$\Z/2$ 会出现在实 K 理论里，例如 $\widetilde{KO}(S^1)$。

## [tf] 难度2
设 $E,F$ 是紧 Hausdorff 空间 $X$ 上的复向量丛，在 $K(X)$ 中 $[E]=[F]$，则 $E\cong F$。

= 错

### 解析
$[E]=[F]$ 只说明存在平凡丛 $\C^m$ 使 $E\oplus\C^m\cong F\oplus\C^m$。例如 $S^5$ 上秩 $2$ 复丛由 $\pi_4(U(2))\cong\pi_4(S^3)\cong\Z/2$ 分类，有非平凡的 $E$；但 $\tilde K(S^5)=0$，所以 $[E]=[\C^2]$。

## [fill] 难度2
Adams 运算 $\psi^3$ 在 $\tilde K(S^4)\cong\Z$ 上的作用是乘以整数 ____。

= 9

### 解析
$\psi^k$ 在 $\tilde K(S^{2n})$ 上是乘以 $k^n$。$S^4$ 对应 $n=2$，所以是 $3^2=9$。写成 $3^4=81$ 是把球面的维数 $2n$ 当成了 $n$。

## [choice] 难度2
$\R^n$ 上存在双线性且没有零因子的乘法（不要求结合、交换），当且仅当 $n$ 属于

- ( ) $\{1,2,4\}$
- (x) $\{1,2,4,8\}$
- ( ) $\{1,2,4,8,16\}$
- ( ) 全体 $2$ 的幂

### 解析
实数、复数、四元数、八元数给出 $1,2,4,8$；Adams 的 Hopf 不变量一定理说明没有别的。$\{1,2,4\}$ 是要求结合律时的答案（Frobenius 定理）。$16$ 维的“十六元数”有零因子。较早的上同调方法只能证明 $n$ 必须是 $2$ 的幂。

## [fill] 难度3
在 $K(\C P^2)=\Z[x]/(x^3)$ 中，$x=H-1$。把 $H^5$ 写成 $1+5x+m\,x^2$，则 $m=$ ____。

= 10

### 解析
$H^5=(1+x)^5=1+5x+\binom52x^2$，$x^3=0$，所以 $m=10$。用 Chern 特征核对二次项：$\operatorname{ch}(H^5)=e^{5t}$ 的 $t^2$ 系数是 $\frac{25}2$；右边是 $5\cdot\frac12+10=\frac{25}2$，相符。

## [multi] 难度3
设 $X$ 是有限 CW 复形。下列说法正确的有

- (x) $K^0(X)\otimes\Q\cong\bigoplus_iH^{2i}(X;\Q)$
- ( ) $K^0(X)$ 总是无挠的
- (x) $\tilde K(\Sigma^2X)\cong\tilde K(X)$
- ( ) Adams 运算 $\psi^k$ 可加但不保持乘法
- (x) 对线丛 $L$ 有 $\psi^k(L)=L^{\otimes k}$

### 解析
Chern 特征给出有理同构，第二重纬悬的同构是 Bott 周期性。“无挠”不对：$\tilde K(\R P^2)\cong\Z/2$。“不保持乘法”不对：$\psi^k$ 是环同态，这一点在 Hopf 不变量的论证里也用到（$\psi^k$ 在 $\tilde K(S^{2n})$ 上是乘以 $k^n$ 就来自乘法性）。

## [fill] 难度3
$K^0(T^3)$（$T^3$ 是三维环面）的秩是 ____。

= 4

### 解析
$K^0(T^3)\otimes\Q\cong H^0\oplus H^2$，秩为 $1+3=4$。同样 $K^1(T^3)$ 的秩是 $b_1+b_3=3+1=4$。只数 $H^0$ 会漏掉由 $T^3\to T^2$ 拉回的线丛；把所有 Betti 数相加得 $8$，那是 $K^0$ 与 $K^1$ 的秩之和。

## [tf] 难度3
若有限 CW 复形 $X$ 只有偶数维胞腔，则 $K^1(X)=0$，且 $K^0(X)$ 是自由阿贝尔群，秩等于胞腔个数。

= 对

### 解析
对胞腔个数归纳。设 $X=A\cup e^{2m}$，$X/A=S^{2m}$。六项正合列中 $\tilde K^1(S^{2m})\cong\tilde K(S^{2m+1})=0$，$K^1(A)=0$，所以 $K^1(X)=0$，并有短正合列 $0\to\Z\to K^0(X)\to K^0(A)\to0$（左边单是因为 $K^{-1}(A)\cong K^1(A)=0$），$K^0(A)$ 自由，序列分裂，秩增加 $1$。复射影空间、复 Grassmann 流形都属于这种情形。

## [choice] 难度4
$S^6$ 上的复向量丛 $E$ 的 $\langle c_3(E),[S^6]\rangle$ 的全部可能值是

- ( ) 所有整数
- ( ) 所有 $3$ 的倍数
- ( ) 所有 $6$ 的倍数
- (x) 所有偶数

### 解析
$\operatorname{ch}$ 把 $\tilde K(S^{2n})$ 同构地映到 $H^{2n}(S^{2n};\Z)$，而球面上 $\operatorname{ch}(E)=\operatorname{rank}E\pm\frac{c_n(E)}{(n-1)!}$。$n=3$ 时 $c_3(E)/2$ 恰好取遍所有整数，所以 $c_3$ 取遍所有偶数。答 $6$ 的倍数是把 $(n-1)!$ 误记成 $n!$。$TS^6$ 有殆复结构，$c_3=\chi(S^6)=2$，说明 $3$ 的倍数和 $6$ 的倍数都不对。

## [open] 难度3
证明：紧 Hausdorff 空间 $X$ 上的每个复向量丛 $E$ 都同构于某个平凡丛 $\C^N$ 的子丛，从而有补丛 $E'$ 使 $E\oplus E'\cong\C^N$。

### 解析
不妨设 $E$ 的秩为常数 $k$（$X$ 紧，秩局部常值，只有有限个取值，可以分块处理）。

**造映射.** 由紧性，存在有限开覆盖 $U_1,\dots,U_r$ 和局部平凡化 $\Phi_i\colon E|_{U_i}\to U_i\times\C^k$；记 $g_i\colon E|_{U_i}\to\C^k$ 为第二个分量，它在每根纤维上是线性同构。取从属于 $\{U_i\}$ 的单位分解 $\{\rho_i\}$。$\rho_ig_i$ 用零延拓成 $E\to\C^k$ 的连续映射，逐纤维线性。令

$$g=(\rho_1g_1,\dots,\rho_rg_r)\colon E\to(\C^k)^r=\C^N,\qquad N=kr.$$

**逐纤维单射.** 对 $b\in X$，存在 $i$ 使 $\rho_i(b)>0$，此时 $\rho_i(b)g_i|_{E_b}$ 是单射，所以 $g|_{E_b}$ 是单射。

**得到子丛.** $E\to X\times\C^N$，$v\mapsto(\pi(v),g(v))$ 是逐纤维单的丛映射，秩为常数，所以它的像是平凡丛的子丛，且与 $E$ 同构。

**取补.** 用 $\C^N$ 的标准 Hermite 内积，令 $E'_b=g(E_b)^\perp$。在局部标架上做 Gram–Schmidt 正交化可知 $E'=\bigsqcup E'_b$ 是子丛，$E\oplus E'\cong\C^N$。

（紧性不能去掉：无穷维射影空间 $\C P^\infty$ 上的重言线丛没有有限秩的补丛，否则由 Whitney 公式，$c(E')=(1-x)^{-1}=1+x+x^2+\cdots$ 有无穷多项非零，与 $E'$ 的秩有限矛盾。）

## [open] 难度4
设 $n\ge1$。证明 $2^n\mid3^n-1$ 当且仅当 $n\in\{1,2,4\}$。

### 解析
记 $v(m)$ 为 $m$ 中 $2$ 的指数。

**$n$ 为奇数.** $3^n\equiv3\pmod8$（因为 $3^2\equiv1\pmod8$），所以 $3^n-1\equiv2\pmod8$，$v(3^n-1)=1$。$2^n\mid3^n-1$ 要求 $n\le1$，即 $n=1$。

**$n$ 为偶数.** 写 $n=2^sm$，$s\ge1$，$m$ 为奇数。先看 $3^{2m}-1=(3^m-1)(3^m+1)$：$3^m\equiv3\pmod8$，两个因子模 $8$ 分别为 $2$ 和 $4$，所以 $v(3^{2m}-1)=1+2=3$。每再平方一次，

$$3^{2^{j+1}m}-1=\big(3^{2^jm}-1\big)\big(3^{2^jm}+1\big),\qquad j\ge1,$$

第二个因子中 $3^{2^jm}\equiv1\pmod8$，所以它 $\equiv2\pmod8$，指数恰好增加 $1$。因此 $v(3^n-1)=3+(s-1)=s+2$。

**比较.** 需要 $n\le s+2$，即 $2^sm\le s+2$。$s=1$：$2m\le3$，$m=1$，$n=2$。$s=2$：$4m\le4$，$m=1$，$n=4$。$s\ge3$：$2^s\ge s+5>s+2$（$s=3$ 时 $8=8$，此后左边增长更快），无解。

所以恰有 $n=1,2,4$。直接验证：$3-1=2$，$9-1=8$，$81-1=80=16\cdot5$，分别被 $2,4,16$ 整除。

## [open] 难度5
证明：若球面 $S^{2n}$（$n\ge1$）的切丛有复向量丛结构，则 $n\le3$。再结合 $S^4$ 的情形说明可能的球面只有 $S^2$ 和 $S^6$。

### 解析
**整除条件.** 设 $E$ 是秩 $n$ 复丛，$E_\R\cong TS^{2n}$。$c_n(E)=e(E_\R)$（用复结构给出的定向），$S^{2n}$ 上 $TS^{2n}$ 的两个定向的 Euler 类只差符号，所以

$$\langle c_n(E),[S^{2n}]\rangle=\pm\chi(S^{2n})=\pm2.$$

另一方面，由 $\operatorname{ch}$ 的整性，$\frac{c_n(E)}{(n-1)!}$ 是整类，$(n-1)!\mid2$，所以 $n-1\le2$，$n\le3$。

（整性的理由：$\operatorname{ch}(E)-n\in H^{2n}(S^{2n};\Q)$ 落在 $\operatorname{ch}(\tilde K(S^{2n}))=H^{2n}(S^{2n};\Z)$ 中。因为 $\tilde K(S^{2n})$ 由 $\beta$ 的 $n$ 重外积生成，$\operatorname{ch}$ 保持外积，而 $\operatorname{ch}(\beta)=c_1(H)$ 是整生成元。再由 Newton 恒等式，$c_1=\dots=c_{n-1}=0$ 时 $\operatorname{ch}_n=\frac1{n!}\sum x_i^n=\frac{(-1)^{n-1}}{(n-1)!}c_n$。）

**排除 $S^4$.** $n=2$ 时整除条件自动满足，要换别的办法。若 $E$ 存在，$c_1(E)=0$（$H^2(S^4)=0$），第一 Pontryagin 类 $p_1(E_\R)=c_1(E)^2-2c_2(E)=-2c_2(E)$，在 $[S^4]$ 上的值是 $\mp4\ne0$；但 $TS^4\oplus\R$ 平凡，$p_1(TS^4)=0$，矛盾。

**结论.** 只剩 $n=1,3$。$S^2=\C P^1$ 是复流形；$S^6$ 可以看成单位纯虚八元数，用八元数乘法给出切丛的复结构（殆复结构）。所以恰好是 $S^2$ 和 $S^6$。（$S^6$ 是否有真正的复流形结构是另一个问题，比这里困难得多。）
