---
id: u-alg-galois
summary: 用根的对称群研究方程：有限 Galois 扩张的中间域与子群一一对应，特征 0 时根式可解等价于 Galois 群可解。
---

# 直觉

$x^4-10x^2+1=0$ 的四个根是 $\pm\sqrt2\pm\sqrt3$。站在有理数的立场上看，$\sqrt2$ 与 $-\sqrt2$ 没有区别：凡是 $\sqrt2$ 满足的有理系数方程，$-\sqrt2$ 也满足。所以可以把所有式子里的 $\sqrt2$ 统统换成 $-\sqrt2$，一切有理关系保持不变；$\sqrt3$ 也一样。这样的“替换”一共有 $4$ 种，它们构成一个群，就是这个方程的 **Galois 群**。一般地，Galois 群是方程的根之间全体“不被有理关系察觉”的置换。

Galois 的发现是：这个群包含了方程的关键信息。域扩张 $K/F$ 里有哪些中间域，本来是一个难以下手的问题，因为 $K$ 有无穷多个元素；而 Galois 群是一个有限群，它的子群可以一个个数出来。**基本定理说两者一一对应**，域的问题就变成了群的问题。

最著名的应用是求根公式。开一次 $n$ 次方，对应群上去掉一层交换的商。能用根式解的方程，它的群必须能一层层拆成交换的小块，也就是可解群。$S_5$ 拆不动，因为里面有非交换单群 $A_5$，于是有的五次方程没有根式解。这不是因为我们还没有找到公式，而是可以证明公式不存在。

# 讲解

## Galois 群

设 $K/F$ 是域扩张。$K$ 到自身的域同构 $\sigma$，如果满足 $\sigma(a)=a$ 对所有 $a\in F$ 成立，就称为 $K$ 的 **$F$-自同构**。它们在复合下构成群

$$\operatorname{Gal}(K/F)=\{\sigma:K\to K\ \text{的自同构}\mid\sigma|_F=\mathrm{id}\}.$$

两个基本事实：

- **根变成根。** 设 $f\in F[x]$，$f(\alpha)=0$。把 $\sigma$ 作用到等式两边，系数不动，得 $f(\sigma(\alpha))=0$。
- **由生成元决定。** 若 $K=F(\alpha_1,\dots,\alpha_n)$，则 $\sigma$ 由 $\sigma(\alpha_1),\dots,\sigma(\alpha_n)$ 完全决定。

所以当 $K$ 是 $f\in F[x]$ 的分裂域，$f$ 有 $n$ 个不同的根时，$\sigma$ 是这 $n$ 个根的一个置换，$\operatorname{Gal}(K/F)$ 是 $S_n$ 的子群，也称为**多项式 $f$ 在 $F$ 上的 Galois 群**。

两个对比鲜明的例子：

- $\Q(\sqrt2)/\Q$：$\sqrt2$ 只能变成 $\pm\sqrt2$，两种都可以，群是 $\{\mathrm{id},\ a+b\sqrt2\mapsto a-b\sqrt2\}$，阶为 $2$，等于扩张次数。
- $\Q(\sqrt[3]2)/\Q$：$\sqrt[3]2$ 必须变成 $x^3-2$ 的根，但另外两个根不是实数，不在这个域里。所以群是平凡群，阶为 $1$，小于扩张次数 $3$。

第二个扩张“缺根”，对称性因此残缺。要让理论成立，必须排除这种情形。

## Galois 扩张：有限、正规、可分

设 $K/F$ 是有限扩张。

- **正规**：$F[x]$ 中的不可约多项式只要在 $K$ 中有一个根，就在 $K$ 中分裂成一次因式之积。（根要有就全有。）
- **可分**：$K$ 中每个元素在 $F$ 上的极小多项式都没有重根。

可分性在特征 $0$ 时自动成立。（域的**特征**是使 $p\cdot1=0$ 的最小正整数 $p$，没有这样的正整数时规定为 $0$；$\Q$ 及其扩域的特征都是 $0$。）理由：重根是 $m$ 与形式导数 $m'$ 的公共根；$m$ 不可约，而特征为 $0$ 时 $m'\ne0$ 且次数更低，所以 $m,m'$ 互素，没有公共根。特征 $p$ 时 $m'$ 可能恒为零，例如 $F=\F_p(t)$ 上的不可约多项式 $x^p-t$，在扩域中等于 $(x-\sqrt[p]t)^p$，只有一个 $p$ 重根，$F(\sqrt[p]t)/F$ 不可分。

> **定义** **有限、正规且可分**的扩张 $K/F$ 称为**有限 Galois 扩张**。

**定理 1** 对有限扩张 $K/F$，下列条件等价：

1. $K/F$ 是 Galois 扩张（正规且可分）；
2. $K$ 是 $F[x]$ 中某个没有重根的多项式在 $F$ 上的分裂域；
3. $|\operatorname{Gal}(K/F)|=[K:F]$；
4. 被 $\operatorname{Gal}(K/F)$ 的所有元素固定的元素只有 $F$ 中的元素。

对任何有限扩张都有 $|\operatorname{Gal}(K/F)|\le[K:F]$，条件 3 说的是对称性达到最大。特征 $0$ 时条件 2 简化为“$K$ 是 $F$ 上某个多项式的分裂域”：把它的重复因式去掉就没有重根了。

证明思路：

- $1\Rightarrow2,3$：用**本原元定理**（有限可分扩张都是单扩张）写 $K=F(\theta)$，$\theta$ 的极小多项式 $m$ 是 $n=[K:F]$ 次的。由正规与可分，$m$ 在 $K$ 中有 $n$ 个不同的根 $\theta_1,\dots,\theta_n$，$K$ 是它的分裂域。对每个 $i$，$F(\theta)\cong F[x]/(m)\cong F(\theta_i)=K$ 给出一个把 $\theta$ 变成 $\theta_i$ 的 $F$-自同构，恰好 $n$ 个。
- $2\Rightarrow3$：逐个添加根来延拓恒等映射。每添一个根 $\alpha$，已有的同构恰有“$\alpha$ 当前的极小多项式的次数”那么多种延拓方式，全部乘起来就是 $[K:F]$。
- $3\Rightarrow4$：设 $G=\operatorname{Gal}(K/F)$ 固定的元素构成的域为 $L\supseteq F$。$G\subseteq\operatorname{Gal}(K/L)$，所以 $[K:F]=|G|\le|\operatorname{Gal}(K/L)|\le[K:L]$，只能 $L=F$。
- $4\Rightarrow1$：任取 $\alpha\in K$，设它在 $G$ 作用下的轨道是 $\{\alpha_1,\dots,\alpha_r\}$。$g=\prod(x-\alpha_i)$ 的系数在 $G$ 作用下不变，所以 $g\in F[x]$。$\alpha$ 的极小多项式整除 $g$，因而在 $K$ 中分裂并且没有重根。

最后一段还说明：**Galois 扩张中，$\alpha$ 的极小多项式的根恰是 $\alpha$ 在 $G$ 作用下的轨道**。

## Galois 理论基本定理

对子群 $H\le\operatorname{Gal}(K/F)$，记 $K^H=\{a\in K\mid\sigma(a)=a,\ \forall\sigma\in H\}$，称为 $H$ 的**不动域**。

**定理 2（基本定理）** 设 $K/F$ 是有限 Galois 扩张，$G=\operatorname{Gal}(K/F)$。

1. **一一对应。** 映射 $L\mapsto\operatorname{Gal}(K/L)$ 与 $H\mapsto K^H$ 是中间域 $F\subseteq L\subseteq K$ 的全体与 $G$ 的子群全体之间互逆的双射。
2. **反转包含关系。** $L_1\subseteq L_2\iff\operatorname{Gal}(K/L_1)\supseteq\operatorname{Gal}(K/L_2)$。
3. **次数与指数。** $[K:L]=|\operatorname{Gal}(K/L)|$，$[L:F]=[G:\operatorname{Gal}(K/L)]$。
4. **正规对应正规。** $K/L$ 总是 Galois 扩张。$L/F$ 是 Galois 扩张，当且仅当 $\operatorname{Gal}(K/L)\trianglelefteq G$；这时限制映射 $\sigma\mapsto\sigma|_L$ 给出

$$\operatorname{Gal}(L/F)\cong G/\operatorname{Gal}(K/L).$$

证明思路：

- $K$ 是某个无重根的 $f\in F[x]$ 的分裂域，它也是 $f$ 在 $L$ 上的分裂域，所以 $K/L$ 是 Galois 扩张，由定理 1 的条件 4，$K^{\operatorname{Gal}(K/L)}=L$。
- 反过来设 $H\le G$，$L=K^H$，写 $K=L(\theta)$。多项式 $\prod_{\tau\in H}(x-\tau(\theta))$ 的系数被 $H$ 固定，属于 $L[x]$，并以 $\theta$ 为根，所以 $[K:L]\le|H|$。又 $H\subseteq\operatorname{Gal}(K/L)$，$|\operatorname{Gal}(K/L)|=[K:L]$，只能 $H=\operatorname{Gal}(K/L)$。
- 对 $\sigma\in G$，直接验证 $\operatorname{Gal}(K/\sigma(L))=\sigma\operatorname{Gal}(K/L)\sigma^{-1}$。$L$ 中元素的极小多项式的根就是它在 $G$ 下的轨道，所以 $L/F$ 正规 $\iff\sigma(L)=L$ 对所有 $\sigma\in G$ 成立 $\iff\operatorname{Gal}(K/L)$ 与它的所有共轭相同。这时限制映射的核是 $\operatorname{Gal}(K/L)$，像的阶是 $\frac{|G|}{[K:L]}=[L:F]$，所以是满射。

一个推论：有限 Galois 扩张只有有限多个中间域。

## 分圆域与正多边形

设 $\zeta_n=e^{2\pi\mathrm i/n}$。$\Q(\zeta_n)$ 是 $x^n-1$ 的分裂域，是 $\Q$ 的 Galois 扩张。自同构 $\sigma$ 把 $\zeta_n$ 变成另一个 $n$ 次本原单位根 $\zeta_n^a$，$\gcd(a,n)=1$，这给出单同态 $\operatorname{Gal}(\Q(\zeta_n)/\Q)\to(\Z/n)^\times$。可以证明 $[\Q(\zeta_n):\Q]=\varphi(n)$（$n$ 为素数时就是 $x^{n-1}+\dots+x+1$ 的不可约性），所以

$$\operatorname{Gal}(\Q(\zeta_n)/\Q)\cong(\Z/n)^\times.$$

现在可以补上正 $n$ 边形作图定理中“当”的方向。设 $n\ge3$，$\varphi(n)=2^k$，$L=\Q(\cos\frac{2\pi}n)$。$L\subseteq\Q(\zeta_n)$，而 $(\Z/n)^\times$ 交换，每个子群都正规，所以 $L/\Q$ 是 Galois 扩张，$G=\operatorname{Gal}(L/\Q)$ 是阶为 $2$ 的幂的阿贝尔群。这样的群有一列子群 $G=G_0\supset G_1\supset\dots\supset\{e\}$，相邻两项的指数都是 $2$。由基本定理，它们的不动域构成一串二次扩张 $\Q=L_0\subset L_1\subset\dots\subset L\subseteq\R$，这正是 $\cos\frac{2\pi}n$ 可作的充要条件。

## 根式可解性

> **定义** 设 $F$ 是特征 $0$ 的域，$f\in F[x]$，$K$ 是 $f$ 的分裂域。如果存在一串域
>
> $$F=F_0\subseteq F_1\subseteq\dots\subseteq F_s,\qquad F_{i+1}=F_i(a_i),\quad a_i^{n_i}\in F_i\ (n_i\ge1),$$
>
> 使 $K\subseteq F_s$，就称 $f$ 在 $F$ 上**可用根式求解**。

每一步添加的 $a_i$ 是前一个域中某个元素的 $n_i$ 次方根。定义要表达的就是：$f$ 的每个根都能从 $F$ 的元素出发，经有限次加减乘除和开方得到。

**定理 3（Galois）** 设 $F$ 的**特征为 $0$**，$f\in F[x]$，$K$ 是 $f$ 在 $F$ 上的分裂域。则 $f$ 可用根式求解，当且仅当 $\operatorname{Gal}(K/F)$ 是可解群。

定理的核心是“开 $n$ 次方”与“循环群”之间的联系，前提是单位根已经在域里。

**引理** 设 $M$ 的特征为 $0$，含有 $n$ 次本原单位根 $\zeta$。

- (a) 若 $\beta^n\in M$，则 $M(\beta)/M$ 是 Galois 扩张，群是循环群，阶整除 $n$。
- (b) 若 $n=p$ 是素数，$E/M$ 是 $p$ 次 Galois 扩张，则存在 $\beta\in E$ 使 $E=M(\beta)$，$\beta^p\in M$。

证明。(a) 不妨设 $\beta\ne0$。$x^n-\beta^n$ 的根是 $\zeta^j\beta$，都在 $M(\beta)$ 中。$\sigma(\beta)=\zeta^{j}\beta$，$\sigma\mapsto j$ 是到 $\Z/n$ 的单同态（因为 $\sigma(\zeta)=\zeta$）。

(b) $\operatorname{Gal}(E/M)$ 是 $p$ 阶群，设由 $\sigma$ 生成。取 $\alpha\in E$，$\alpha\notin M$，对 $j=0,1,\dots,p-1$ 令

$$\beta_j=\sum_{i=0}^{p-1}\zeta^{ij}\sigma^i(\alpha).$$

（称为 **Lagrange 预解式**。）直接计算得 $\sigma(\beta_j)=\zeta^{-j}\beta_j$，所以 $\beta_j^p$ 被 $\sigma$ 固定，$\beta_j^p\in M$，并且 $\beta_0\in M$。把所有 $\beta_j$ 相加，$i\ne0$ 的项系数 $\sum_j\zeta^{ij}=0$，得 $\sum_j\beta_j=p\alpha\notin M$。所以至少有一个 $j\ne0$ 使 $\beta_j\notin M$。$[E:M]=p$ 是素数，没有真的中间域，$E=M(\beta_j)$。

**定理 3 的证明思路。**

- **根式可解 $\Rightarrow$ 群可解。** 先添加足够高次的单位根，再把每一步的 $a_i$ 连同它的共轭元的方根一起添进来，可以把根式塔扩大成一个包含 $K$ 的 Galois 扩张 $E/F$。塔的每一层，或者是添加单位根（群是 $(\Z/n)^\times$ 的子群），或者是在有单位根时添加方根（引理 (a)），群都交换。由基本定理，这串域对应 $\operatorname{Gal}(E/F)$ 的一列子群，相邻的商都交换，所以 $\operatorname{Gal}(E/F)$ 可解；$\operatorname{Gal}(K/F)$ 是它的商群，也可解。
- **群可解 $\Rightarrow$ 根式可解。** 设 $n=|\operatorname{Gal}(K/F)|$。先添加 $\zeta_n$（它本身就是 $1$ 的 $n$ 次方根）。$\operatorname{Gal}(K(\zeta_n)/F(\zeta_n))$ 通过限制到 $K$ 嵌入 $\operatorname{Gal}(K/F)$，仍可解。它的合成列中每个因子都是素数阶循环群，阶整除 $n$；对应的每一层扩张由引理 (b) 都是添加一个 $p$ 次方根。

**特征 $0$ 的条件不能省。** 特征为 $p$ 时，对 $x^p-1=(x-1)^p$ 没有 $p$ 次本原单位根，引理 (b) 失效。例如 $\F_p(t)$ 上的 $x^p-x-t$ 的 Galois 群是 $p$ 阶循环群，当然可解，但它不能用上述意义的根式求解。

理由如下。设 $\theta$ 是一个根，其余的根是 $\theta+1,\dots,\theta+p-1$；所以对任何含有 $t$ 的域 $M$，$\theta\notin M$ 时 $M(\theta)/M$ 是 $p$ 次 Galois 扩张。假设 $\theta$ 在某个根式塔的顶上。先把用到的单位根都添进来，底域变成 $k(t)$，$k$ 是 $\F_p$ 的有限扩张；再把每一步拆成添加素数次方根，得到 $k(t)=M_0\subseteq M_1\subseteq\dots\subseteq M_s\ni\theta$。

- $\theta\notin M_0$：$x^p-x-t$ 首一，它在 $k(t)$ 中的根必是多项式 $u\in k[t]$，而 $u^p-u$ 是常数或者次数为 $p\deg u$，不会等于 $t$。
- 若 $M_{i+1}$ 是添加 $\ell$ 次方根（素数 $\ell\ne p$）得到的，由引理 (a) 的论证 $[M_{i+1}:M_i]$ 是 $1$ 或 $\ell$，不能被 $p$ 整除，所以 $\theta\notin M_i$ 时 $\theta\notin M_{i+1}$。
- 若 $M_{i+1}$ 是添加 $p$ 次方根得到的，由 $(a+b)^p=a^p+b^p$，$M_{i+1}$ 中每个元素的 $p$ 次幂都在 $M_i$ 中。于是 $\theta\in M_{i+1}$ 推出 $\theta=\theta^p-t\in M_i$。

逐层上推，$\theta$ 不在任何一个 $M_i$ 中，矛盾。

## 二、三、四次与五次

$S_2,S_3,S_4$ 都是可解群，可解群的子群也可解，所以**特征 $0$ 时次数不超过 $4$ 的多项式都可用根式求解**，这解释了二、三、四次求根公式为什么存在。

$n\ge5$ 时 $S_n$ 不可解，因为它含有非交换单群 $A_5$。于是只要找到一个 Galois 群为 $S_5$ 的五次多项式，就证明了它不能用根式求解，也就不可能存在适用于所有五次方程的根式求根公式（Abel–Ruffini 定理）。例 3 给出 $x^5-4x+2$。

要分清三句话：

- 一般五次方程没有根式求根公式：对；
- 每个五次方程都不能用根式求解：错，$x^5-2$ 就可以；
- 不能用根式求解的方程没有根：错，$x^5-4x+2$ 有五个复根，可以算到任意精度，只是写不成有限次加减乘除和开方。

# 例题

## 例 1：$x^3-2$ 的完整对应

设 $K=\Q(\sqrt[3]2,\omega)$ 是 $x^3-2$ 在 $\Q$ 上的分裂域，$\omega=e^{2\pi\mathrm i/3}$。求 $\operatorname{Gal}(K/\Q)$，列出全部中间域，并指出哪些是 $\Q$ 的 Galois 扩张。

### 解

**求群。** 已知 $[K:\Q]=6$。$K$ 是分裂域，特征为 $0$，所以 $K/\Q$ 是 Galois 扩张，群 $G$ 的阶是 $6$。记三个根为

$$\alpha_1=\sqrt[3]2,\quad\alpha_2=\sqrt[3]2\,\omega,\quad\alpha_3=\sqrt[3]2\,\omega^2.$$

$G$ 作为根的置换群是 $S_3$ 的子群，而 $|S_3|=6$，所以 $G=S_3$。

**列出子群和不动域。** $S_3$ 有 $6$ 个子群：$\{e\}$、三个 $2$ 阶子群、$A_3$、$S_3$。

- $\langle(2\ 3)\rangle$ 固定 $\alpha_1$，所以不动域包含 $\Q(\alpha_1)$。不动域在 $\Q$ 上的次数是指数 $[S_3:\langle(2\ 3)\rangle]=3$，而 $[\Q(\alpha_1):\Q]=3$，两者相等。另外两个 $2$ 阶子群同理。
- $A_3$ 的不动域在 $\Q$ 上的次数是 $2$。$3$-轮换 $(1\ 2\ 3)$ 把 $\omega=\frac{\alpha_2}{\alpha_1}$ 变成 $\frac{\alpha_3}{\alpha_2}=\omega$，所以 $\omega$ 不动，不动域是 $\Q(\omega)$。

| 子群 $H$ | 阶 | 不动域 $K^H$ | $[K^H:\Q]$ | $H$ 是否正规 |
| --- | --- | --- | --- | --- |
| $\{e\}$ | $1$ | $K$ | $6$ | 是 |
| $\langle(2\ 3)\rangle$ | $2$ | $\Q(\sqrt[3]2)$ | $3$ | 否 |
| $\langle(1\ 3)\rangle$ | $2$ | $\Q(\sqrt[3]2\,\omega)$ | $3$ | 否 |
| $\langle(1\ 2)\rangle$ | $2$ | $\Q(\sqrt[3]2\,\omega^2)$ | $3$ | 否 |
| $A_3$ | $3$ | $\Q(\omega)$ | $2$ | 是 |
| $S_3$ | $6$ | $\Q$ | $1$ | 是 |

**结论。** 中间域恰好这 $6$ 个，不会再有别的。其中 $\Q$、$\Q(\omega)$、$K$ 是 $\Q$ 的 Galois 扩张；三个三次域不是，它们互相共轭，正如三个 $2$ 阶子群互相共轭。又 $\operatorname{Gal}(\Q(\omega)/\Q)\cong S_3/A_3\cong\Z/2$，与直接计算一致。

## 例 2：从群里找出 $\sqrt5$

设 $\zeta=e^{2\pi\mathrm i/5}$。求 $\Q(\zeta)/\Q$ 的全部中间域。

### 解

$\operatorname{Gal}(\Q(\zeta)/\Q)\cong(\Z/5)^\times$，$a$ 对应 $\zeta\mapsto\zeta^a$。$2$ 是模 $5$ 的原根，所以群是由 $\sigma:\zeta\mapsto\zeta^2$ 生成的 $4$ 阶循环群。

$4$ 阶循环群恰有三个子群：$\{e\}$、$\langle\sigma^2\rangle$、整个群。所以真的中间域恰有一个，它是 $\langle\sigma^2\rangle$ 的不动域，在 $\Q$ 上的次数为 $[G:\langle\sigma^2\rangle]=2$。

**写出生成元。** $\sigma^2(\zeta)=\zeta^4=\zeta^{-1}$，所以 $t=\zeta+\zeta^{-1}$ 被 $\sigma^2$ 固定；$\sigma(t)=\zeta^2+\zeta^{-2}\ne t$，所以 $t\notin\Q$，中间域就是 $\Q(t)$。计算

$$t+\sigma(t)=\zeta+\zeta^{-1}+\zeta^2+\zeta^{-2}=-1,\qquad t\,\sigma(t)=\zeta^3+\zeta^{-1}+\zeta+\zeta^{-3}=-1,$$

所以 $t$ 是 $x^2+x-1$ 的根，$t=\frac{-1+\sqrt5}{2}$（$t=2\cos72^\circ>0$）。中间域是 $\Q(\sqrt5)$，并且

$$\sqrt5=2t+1=\zeta-\zeta^2-\zeta^3+\zeta^4.$$

$\Q(\zeta)$ 恰好通过一层二次扩张 $\Q(\sqrt5)$ 再加一层二次扩张得到，这就是正五边形可以用尺规作出的群论解释。

## 例 3：不能用根式求解的五次方程

证明 $f=x^5-4x+2$ 在 $\Q$ 上的 Galois 群是 $S_5$，因此 $f$ 不能用根式求解。

### 解

设 $K\subseteq\C$ 是 $f$ 的分裂域，$G=\operatorname{Gal}(K/\Q)$，看成 $f$ 的五个根的置换群。

**第一步：$G$ 含有 $5$-轮换。** 取 $p=2$ 用 Eisenstein 判别法：首项系数 $1$ 不被 $2$ 整除，其余系数 $0,0,0,-4,2$ 都被 $2$ 整除，$2$ 不被 $4$ 整除。所以 $f$ 在 $\Q$ 上不可约，它的任何一个根 $\alpha$ 满足 $[\Q(\alpha):\Q]=5$，于是 $5\mid[K:\Q]=|G|$。由 Cauchy 定理 $G$ 中有 $5$ 阶元，而 $S_5$ 中的 $5$ 阶元只有 $5$-轮换。

**第二步：$f$ 恰有三个实根。** 计算

$$f(-2)=-22,\quad f(-1)=5,\quad f(0)=2,\quad f(1)=-1,\quad f(2)=26.$$

$f$ 在 $(-2,-1)$、$(0,1)$、$(1,2)$ 中各至少有一个根，所以至少有三个实根。另一方面 $f'=5x^4-4$ 只有两个实零点 $\pm\sqrt[4]{4/5}$；由 Rolle 定理，$f$ 的两个相邻实根之间至少有 $f'$ 的一个零点，所以 $f$ 至多有三个不同的实根。$f$ 不可约且特征为 $0$，没有重根，因此恰有三个实根和两个互为共轭的非实根。

**第三步：$G$ 含有对换。** 复共轭 $c$ 是 $\C$ 的自同构，它把 $f$ 的根变成根，所以把 $K$ 映到 $K$。$c|_K\in G$，它固定三个实根，交换两个非实根，是一个对换。

**第四步：$5$-轮换和对换生成 $S_5$。** 给根编号，使对换为 $(1\ 2)$。设 $\rho\in G$ 是 $5$-轮换。$\rho$ 的幂 $\rho^k$（$1\le k\le4$）把 $1$ 分别变成其余四个元素，所以有某个 $k$ 使 $\rho^k(1)=2$；$5$ 是素数，$\rho^k$ 仍是 $5$-轮换，形如 $(1\ 2\ a\ b\ c)$。把 $a,b,c$ 重新编号为 $3,4,5$，得 $\tau=(1\ 2\ 3\ 4\ 5)\in G$。于是

$$\tau(1\ 2)\tau^{-1}=(2\ 3),\quad\tau(2\ 3)\tau^{-1}=(3\ 4),\quad\tau(3\ 4)\tau^{-1}=(4\ 5)$$

都在 $G$ 中。相邻的对换生成 $S_5$，所以 $G=S_5$。

**第五步：下结论。** $S_5$ 含有不可解的子群 $A_5$（$A_5$ 是非交换单群，$A_5'=A_5$），所以 $S_5$ 不可解。由定理 3，$f$ 不能用根式求解。

第四步用到了 $5$ 是素数。同样的论证适用于素数次的不可约有理多项式，只要它恰有两个非实根。

# 易错点

- **对不是 Galois 扩张的扩张套用基本定理。** $\Q(\sqrt[3]2)/\Q$ 的群是平凡群，却有 $\Q$ 和 $\Q(\sqrt[3]2)$ 两个中间域。使用前先检查“有限、正规且可分”。
- **弄反包含方向。** 子群越大，要固定它的条件越多，不动域越小。整个群 $G$ 对应 $F$，平凡子群对应 $K$。
- **弄混次数。** $|H|=[K:K^H]$，而 $[K^H:F]$ 是指数 $[G:H]$。
- **以为正规性可以传递。** $\Q\subset\Q(\sqrt2)\subset\Q(\sqrt[4]2)$ 中每一步都是二次扩张，都是 Galois 扩张，但 $\Q(\sqrt[4]2)/\Q$ 不正规：$x^4-2$ 的根 $\sqrt[4]2\,\mathrm i$ 不在其中。
- **根的置换不是随便哪个都行。** $x^4-10x^2+1$ 有四个根，Galois 群的阶却是 $4$ 而不是 $24$，因为根之间有代数关系（例如 $\alpha$ 与 $-\alpha$ 必须同时变成相反数）。
- **把“五次方程不可解”说过头。** 定理否定的是适用于一切五次方程的根式公式，以及某些具体方程的根式解；并没有说五次方程没有根，也没有说所有五次方程都不能用根式解。

# 题库

## [tf] 难度1
$\Q(\sqrt[3]2)/\Q$ 是 Galois 扩张。

= 错

### 解析
$x^3-2$ 在 $\Q$ 上不可约，在 $\Q(\sqrt[3]2)$ 中有根 $\sqrt[3]2$，但另外两个根不是实数，不在 $\Q(\sqrt[3]2)\subseteq\R$ 中，所以扩张不正规。也可以看群：$|\operatorname{Gal}(\Q(\sqrt[3]2)/\Q)|=1\ne3$。

## [fill] 难度1
$\operatorname{Gal}(\Q(\sqrt2,\sqrt3)/\Q)$ 的阶是 ____

= 4

### 解析
$\Q(\sqrt2,\sqrt3)$ 是 $(x^2-2)(x^2-3)$ 的分裂域，是 $\Q$ 的 Galois 扩张，群的阶等于次数 $4$。四个自同构由 $\sqrt2\mapsto\pm\sqrt2$、$\sqrt3\mapsto\pm\sqrt3$ 的四种搭配给出，群同构于 $\Z/2\times\Z/2$。

## [choice] 难度2
下列域中，是 $\Q$ 的 Galois 扩张的是

- ( ) $\Q(\sqrt[4]2)$
- (x) $\Q(\sqrt[4]2,\mathrm i)$
- ( ) $\Q(\sqrt2,\sqrt[3]2)$
- ( ) $\Q(\sqrt[5]3)$

### 解析
$\Q(\sqrt[4]2,\mathrm i)$ 含有 $x^4-2$ 的四个根 $\pm\sqrt[4]2,\pm\sqrt[4]2\,\mathrm i$，并由它们生成，是分裂域。$\Q(\sqrt[4]2)$、$\Q(\sqrt2,\sqrt[3]2)$、$\Q(\sqrt[5]3)$ 都含于 $\R$，而 $x^4-2$、$x^3-2$、$x^5-3$ 分别在其中有根，却各有非实根不在其中，都不正规。

## [tf] 难度2
设 $K/F$ 是有限 Galois 扩张，$H_1\subseteq H_2$ 是 $\operatorname{Gal}(K/F)$ 的子群，则 $K^{H_2}\subseteq K^{H_1}$。

= 对

### 解析
对应反转包含关系。被较大的群 $H_2$ 中所有元素固定的元素，当然也被 $H_1$ 固定，所以 $K^{H_2}\subseteq K^{H_1}$：群越大，不动域越小。极端情形：$K^{\{e\}}=K$，$K^G=F$。

## [choice] 难度2
$\operatorname{Gal}(\Q(\zeta_8)/\Q)$（$\zeta_8=e^{2\pi\mathrm i/8}$）同构于

- ( ) $\Z/8$
- ( ) $\Z/4$
- (x) $\Z/2\times\Z/2$
- ( ) $\Z/7$

### 解析
群同构于 $(\Z/8)^\times=\{1,3,5,7\}$，$3^2=9$、$5^2=25$、$7^2=49$ 模 $8$ 都余 $1$，每个非单位元的阶都是 $2$，所以是 $\Z/2\times\Z/2$。答 $\Z/4$ 只看了阶，没有检查是否循环；答 $\Z/8$ 把 $(\Z/8)^\times$ 当成了加法群；答 $\Z/7$ 是误以为次数总是 $n-1$，那只在 $n$ 为素数时成立。具体地，$\Q(\zeta_8)=\Q(\sqrt2,\mathrm i)$。

## [fill] 难度3
设 $\zeta=e^{2\pi\mathrm i/13}$。$\Q(\zeta)/\Q$ 的中间域（包括 $\Q$ 和 $\Q(\zeta)$ 本身）共有 ____ 个。

= 6

### 解析
Galois 群 $(\Z/13)^\times$ 是 $12$ 阶循环群。循环群的子群与阶的正因数一一对应，$12$ 的正因数有 $1,2,3,4,6,12$，共 $6$ 个。由基本定理，中间域也恰有 $6$ 个，次数分别是 $12,6,4,3,2,1$。

## [choice] 难度3
三次多项式 $x^3+px+q$ 的判别式是 $D=-4p^3-27q^2=\bigl((\alpha_1-\alpha_2)(\alpha_1-\alpha_3)(\alpha_2-\alpha_3)\bigr)^2$，其中 $\alpha_i$ 是三个根。$x^3-3x+1$ 在 $\Q$ 上的 Galois 群是

- ( ) 平凡群
- ( ) $\Z/2$
- (x) $A_3$
- ( ) $S_3$

### 解析
$\pm1$ 都不是根，所以它在 $\Q$ 上不可约，群的阶被 $3$ 整除，只能是 $A_3$ 或 $S_3$。令 $\delta=(\alpha_1-\alpha_2)(\alpha_1-\alpha_3)(\alpha_2-\alpha_3)$，偶置换固定 $\delta$，奇置换把 $\delta$ 变成 $-\delta$。这里 $D=-4\cdot(-27)-27=81$，$\delta=\pm9\in\Q$，被整个群固定，所以群里没有奇置换，是 $A_3$。对比 $x^3-2$：$D=-108$ 不是有理数的平方，群是 $S_3$。平凡群和 $\Z/2$ 只出现在有有理根的情形。

## [multi] 难度3
下列多项式中，在 $\Q$ 上可用根式求解的有

- (x) $x^4+x+1$
- (x) $x^5-2$
- ( ) $x^5-6x+3$
- (x) $x^6-4x^3+1$

### 解析
四次多项式的 Galois 群是 $S_4$ 的子群，$S_4$ 可解，所以 $x^4+x+1$ 可用根式求解。$x^5-2$ 的根是 $\sqrt[5]2\,\zeta^j$（$\zeta=e^{2\pi\mathrm i/5}$），显然是根式。$x^6-4x^3+1$ 是 $x^3$ 的二次式，$x^3=2\pm\sqrt3$，再开立方即可。$x^5-6x+3$ 由 Eisenstein 判别法（$p=3$）不可约；$f(-2)=-17$，$f(0)=3$，$f(1)=-2$，$f(2)=23$，导数 $5x^4-6$ 只有两个实零点，所以恰有三个实根，与例 3 同样的论证给出 Galois 群 $S_5$，不可解。

## [tf] 难度3
若 $L/F$ 与 $K/L$ 都是有限 Galois 扩张，则 $K/F$ 也是 Galois 扩张。

= 错

### 解析
反例：$F=\Q$，$L=\Q(\sqrt2)$，$K=\Q(\sqrt[4]2)$。$L/F$ 是 $x^2-2$ 的分裂域，$K/L$ 是 $x^2-\sqrt2$ 的分裂域，都是 Galois 扩张。但 $x^4-2$ 在 $K$ 中有根而不分裂（非实根 $\sqrt[4]2\,\mathrm i\notin K$），$K/F$ 不正规。这与群论中“正规子群的正规子群未必正规”是同一个现象。

## [choice] 难度3
设 $K/F$ 是有限扩张。下列条件中，与“$K/F$ 是 Galois 扩张”等价的是

- ( ) $\operatorname{Gal}(K/F)$ 不是平凡群
- ( ) $K/F$ 是可分扩张
- ( ) $K$ 中每个元素在 $F$ 上都是代数元
- (x) $|\operatorname{Gal}(K/F)|=[K:F]$

### 解析
由定理 1，群的阶达到上界 $[K:F]$ 等价于正规且可分。群不平凡是不够的：$\Q(\sqrt[4]2)/\Q$ 有非平凡自同构 $\sqrt[4]2\mapsto-\sqrt[4]2$，群的阶为 $2$，小于次数 $4$。可分只是一半条件，$\Q(\sqrt[3]2)/\Q$ 可分而不正规。有限扩张都是代数扩张，“每个元素都是代数元”没有提供任何信息。

## [fill] 难度4
$x^5-2$ 在 $\Q$ 上的 Galois 群的阶是 ____

= 20

### 解析
分裂域是 $K=\Q(\sqrt[5]2,\zeta)$，$\zeta=e^{2\pi\mathrm i/5}$。$[\Q(\sqrt[5]2):\Q]=5$，$[\Q(\zeta):\Q]=4$，两个次数互素，都整除 $[K:\Q]$，而 $[K:\Q]\le5\times4$，所以 $[K:\Q]=20$。$K/\Q$ 是 Galois 扩张，群的阶是 $20$。它是 $S_5$ 的真子群，而且可解：$\Q(\zeta)$ 对应一个 $5$ 阶正规子群，商是 $4$ 阶循环群。

## [fill] 难度4
设 $K/\Q$ 是 Galois 扩张，$\operatorname{Gal}(K/\Q)\cong S_4$。满足 $\Q\subseteq L\subseteq K$ 并且 $L/\Q$ 是 Galois 扩张的域 $L$ 共有 ____ 个。

= 4

### 解析
由基本定理，$L/\Q$ 是 Galois 扩张当且仅当对应的子群在 $S_4$ 中正规。$S_4$ 的正规子群恰有 $\{e\}$、$V=\{e,(1\ 2)(3\ 4),(1\ 3)(2\ 4),(1\ 4)(2\ 3)\}$、$A_4$、$S_4$，共 $4$ 个。正规子群是共轭类的并，$S_4$ 的共轭类大小为 $1,3,6,6,8$，含单位元且阶整除 $24$ 的并只有 $1$、$1+3=4$、$1+3+8=12$、$24$。对应的域在 $\Q$ 上的次数分别是 $24,6,2,1$。

## [open] 难度3
设 $F$ 是特征 $0$ 的域，$f\in F[x]$ 次数至少为 $1$ 且没有重根，$K$ 是 $f$ 的分裂域，$G=\operatorname{Gal}(K/F)$。证明：$f$ 在 $F$ 上不可约，当且仅当 $G$ 在 $f$ 的根的集合上的作用可迁（即对任意两个根 $\alpha,\beta$，存在 $\sigma\in G$ 使 $\sigma(\alpha)=\beta$）。

### 解析
$K/F$ 是分裂域，特征为 $0$，所以是 Galois 扩张。

**必要性。** 设 $f$ 不可约，$\alpha$ 是一个根，它在 $G$ 作用下的轨道是 $\{\alpha_1,\dots,\alpha_r\}$。令 $g=\prod_{i=1}^r(x-\alpha_i)$。$G$ 的每个元素只是把 $\alpha_1,\dots,\alpha_r$ 重新排列，所以 $g$ 的系数被 $G$ 固定，$g\in F[x]$。$\alpha$ 是 $g$ 与 $f$ 的公共根，$f$ 不可约，与 $\alpha$ 的极小多项式只差常数倍，所以 $f\mid g$。因此 $f$ 的每个根都在 $\alpha$ 的轨道里，作用可迁。

**充分性。** 设作用可迁，$\alpha$ 是 $f$ 的一个根，$m$ 是它的极小多项式，$m\mid f$。对 $f$ 的任何一个根 $\beta$，取 $\sigma\in G$ 使 $\sigma(\alpha)=\beta$，则 $m(\beta)=\sigma(m(\alpha))=0$。所以 $f$ 的全部根都是 $m$ 的根。$f$ 没有重根，故 $\deg f\le\deg m$，与 $m\mid f$ 合起来得 $f$ 是 $m$ 的常数倍，不可约。

## [open] 难度4
设 $\alpha=\sqrt{2+\sqrt2}$。证明 $\Q(\alpha)/\Q$ 是 Galois 扩张，并且 $\operatorname{Gal}(\Q(\alpha)/\Q)$ 是 $4$ 阶循环群。求出它的全部中间域。

### 解析
**极小多项式。** $\alpha^2-2=\sqrt2$，平方得 $\alpha^4-4\alpha^2+2=0$。$m=x^4-4x^2+2$ 由 Eisenstein 判别法（$p=2$）不可约，是 $\alpha$ 的极小多项式，$[\Q(\alpha):\Q]=4$。

**正规。** $m$ 的四个根是 $\pm\alpha,\pm\beta$，$\beta=\sqrt{2-\sqrt2}$。由 $\alpha\beta=\sqrt{4-2}=\sqrt2=\alpha^2-2$ 得

$$\beta=\frac{\alpha^2-2}{\alpha}\in\Q(\alpha).$$

所以 $\Q(\alpha)$ 是 $m$ 的分裂域，$\Q(\alpha)/\Q$ 是 Galois 扩张，群 $G$ 的阶为 $4$。

**循环。** 由定理 1 的证明，存在 $\sigma\in G$ 使 $\sigma(\alpha)=\beta$。先算

$$\sigma(\sqrt2)=\sigma(\alpha^2-2)=\beta^2-2=-\sqrt2,$$

于是

$$\sigma^2(\alpha)=\sigma(\beta)=\sigma\!\left(\frac{\sqrt2}{\alpha}\right)=\frac{-\sqrt2}{\beta}=-\alpha.$$

所以 $\sigma^2\ne\mathrm{id}$，$\sigma$ 的阶不是 $1$ 或 $2$；它整除 $4$，只能是 $4$。$G=\langle\sigma\rangle\cong\Z/4$。

**中间域。** $4$ 阶循环群的子群是 $\{e\}$、$\langle\sigma^2\rangle$、$G$，对应三个中间域：$\Q(\alpha)$、一个二次域、$\Q$。$\sigma^2(\sqrt2)=\sqrt2$，所以二次域是 $\Q(\sqrt2)$。

对比 $\Q(\sqrt2,\sqrt3)$：同样是 $4$ 次 Galois 扩张，但群是 $\Z/2\times\Z/2$，有三个二次中间域。群的结构决定了中间域的多少。
