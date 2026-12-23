---
id: f-nt-perfectoid
summary: Scholze 的倾斜把特征 $0$ 换成特征 $p$；棱镜上同调把各种 $p$ 进上同调统一起来。
---

# 直觉

数论里有一条反复出现的经验：特征 $p$ 的世界更容易。那里有 Frobenius 映射 $x\mapsto x^p$，它是环同态，可以拿来当“对称”用；有限域上曲线的 Riemann 假设早已是定理，Riemann 自己提出的那一个却难得多。特征 $0$ 的 $p$ 进域没有 Frobenius，许多问题就卡住了。

看两个域：$\Q_p$ 的元素写成 $\sum a_np^n$，$\F_p((t))$ 的元素写成 $\sum a_nt^n$。写法一样，区别只在加法要不要进位。进位来自 $p\ne0$，而且总是把误差推到更高次的地方去。现在把 $p$ 的所有 $p$ 幂次根 $p^{1/p},p^{1/p^2},\dots$ 添进 $\Q_p$，把 $t$ 的所有 $p$ 幂次根添进 $\F_p((t))$。Fontaine 和 Wintenberger 在 1979 年发现，这样加深到无穷层之后，**两个域的绝对 Galois 群完全相同**。

Scholze 在 2011 年前后把这个现象从域推广到空间，得到**状似完备空间**（perfectoid space，也译“完美胚空间”）。它有一个**倾斜**（tilt）操作，把特征 $0$ 的空间变成特征 $p$ 的空间，同时保持拓扑和 étale 层的信息。于是可以把题目搬到特征 $p$，用 Frobenius 解决，再搬回来。

第二条主线是统一。对一个 $p$ 进的几何对象，手里有 étale、de Rham、晶体、Hodge–Tate 等好几套上同调，“$p$ 进 Hodge 理论”一篇说明了它们把 $p$ 可逆化之后可以互相换算。那么有没有**一套**带整系数的上同调，其他几套都是它的“特殊值”？Bhatt 与 Scholze 的**棱镜上同调**（prismatic cohomology）就是答案：像一束白光通过棱镜，在不同位置看到不同颜色。

# 讲解

## 状似完备域

设 $K$ 是关于非 Archimedes 绝对值完备的域，$\mathcal O_K$ 是赋值环，剩余特征为 $p$（即 $|p|<1$）。$K$ 称为**状似完备域**，如果

1. 值群 $|K^\times|$ 在 $\R_{>0}$ 中不离散；
2. Frobenius $\mathcal O_K/p\to\mathcal O_K/p$，$x\mapsto x^p$ 是满射。

| 域 | 是否状似完备 | 原因 |
| --- | --- | --- |
| $\Q_p$ 及其有限扩张 | 否 | 值群离散 |
| $\Q_p(p^{1/p^\infty})$ 的完备化 | 是 | |
| $\Q_p(\zeta_{p^\infty})$ 的完备化 | 是 | |
| $\C_p$ | 是 | 代数闭，任何元素都能开 $p$ 次方 |
| $\Q_p(p^{1/\ell^\infty})$ 的完备化，$\ell\ne p$ | 否 | 值群不离散，但 $p^{1/\ell}$ 模 $p$ 不是 $p$ 次幂 |
| $\F_p((t^{1/p^\infty}))$ | 是 | 特征 $p$ 时，条件等价于“完备、非平凡赋值、完全域” |

直观上，状似完备域是“在 $p$ 方向上无限分歧、而且分歧得足够均匀”的域。它不是 Noether 的（$\mathcal O_K$ 的极大理想 $\mathfrak m$ 满足 $\mathfrak m^2=\mathfrak m$），这看似病态，却正是理论好用的原因。

## 倾斜

令

$$K^\flat=\varprojlim_{x\mapsto x^p}K=\{(x^{(0)},x^{(1)},x^{(2)},\dots):(x^{(n+1)})^p=x^{(n)}\}.$$

乘法逐项进行，加法要取极限：

$$(x+y)^{(n)}=\lim_{m\to\infty}\bigl(x^{(n+m)}+y^{(n+m)}\bigr)^{p^m}.$$

**定理**：$K^\flat$ 是特征 $p$ 的状似完备域。记 $x^\sharp=x^{(0)}$，则 $|x|=|x^\sharp|$ 给出 $K^\flat$ 的绝对值，$K$ 与 $K^\flat$ 有相同的值群，并且 $\mathcal O_{K^\flat}/t\cong\mathcal O_K/p$，其中 $t\in K^\flat$ 满足 $|t^\sharp|=|p|$。

映射 $x\mapsto x^\sharp$ 保持乘法，**不保持加法**。例如 $K=\Q_p(p^{1/p^\infty})$ 的完备化，取 $t=(p,p^{1/p},p^{1/p^2},\dots)$，则 $t^\sharp=p$，$K^\flat=\F_p((t^{1/p^\infty}))$：“把 $p$ 换成 $t$”这句口号就这样成了定理。

若 $K=\Q_p(\zeta_{p^\infty})$ 的完备化，取 $\varepsilon=(1,\zeta_p,\zeta_{p^2},\dots)$，则 $K^\flat=\F_p(((\varepsilon-1)^{1/p^\infty}))$，与上一个域的倾斜同构。所以**倾斜会丢信息**：不同的特征 $0$ 域可以有相同的倾斜。给定特征 $p$ 的状似完备域 $F$，它的所有“反倾斜”（untilt）由 $W(\mathcal O_F)$ 中的一类主理想来参数化；这族反倾斜排成一条“曲线”，就是 Fargues–Fontaine 曲线的来源。

**定理（Fontaine–Wintenberger 的推广，Scholze；Kedlaya–Liu 独立得到类似结果）**：$L\mapsto L^\flat$ 给出 $K$ 的有限可分扩张与 $K^\flat$ 的有限可分扩张之间的等价，保持次数。因此 $\operatorname{Gal}(\overline K/K)\cong\operatorname{Gal}(\overline{K^\flat}/K^\flat)$。

## 从域到空间

把 $K$ 换成**状似完备 $K$ 代数** $R$（完备、一致，且 $R^\circ/p$ 上 Frobenius 是满射，$R^\circ$ 是幂有界元组成的子环），用 Huber 的 adic 空间把它们粘起来，就得到状似完备空间 $X$ 和它的倾斜 $X^\flat$。

**定理（Scholze，2012）**：固定状似完备域 $K$。倾斜给出 $K$ 上的状似完备空间与 $K^\flat$ 上的状似完备空间之间的范畴等价；对应的拓扑空间同胚 $|X|\cong|X^\flat|$，étale 景等价 $X_{\text{ét}}\cong X^\flat_{\text{ét}}$。

基本例子是射影空间。令 $\varphi:(x_0:\dots:x_n)\mapsto(x_0^p:\dots:x_n^p)$，它在特征 $0$ 也有定义（只是不再是 Frobenius）。在拓扑空间的层面

$$|\mathbb P^n_{K^\flat}|\cong\varprojlim_\varphi|\mathbb P^n_K|.$$

特征 $p$ 的射影空间等于特征 $0$ 的射影空间沿 $\varphi$ 取无穷塔。

## 几乎纯性

**定理（几乎纯性；Faltings 证明了重要的特殊情形，Scholze、Kedlaya–Liu 证明一般情形）**：$R$ 是状似完备 $K$ 代数，$S/R$ 是有限 étale 代数，则 $S$ 也是状似完备的，并且 $S^\circ$ 在 $R^\circ$ 上**几乎**有限 étale。

“几乎”是 Faltings 引入的精确术语：忽略一切被 $\mathfrak m$ 零化的模。它的意思是：在有限层会出现的分歧，沿着塔往上走会越来越小，到无穷层只剩下可以忽略的一点。例 1 用一个二次扩张把这件事算出来。

## 第一批应用

- **权–单值猜想**（Deligne）：描述 $p$ 进域上光滑射影簇的 $\ell$ 进上同调（$\ell\ne p$）中单值算子与 Frobenius 权的关系。Deligne 在特征 $p$ 证明了对应的结论，Scholze 用倾斜把它搬到特征 $0$，证明了**射影光滑环面簇中的（集合论意义的）完全交**的情形。一般情形仍是猜想，难点在于特征 $0$ 的方程搬到特征 $p$ 后不再是代数的，需要用代数簇去逼近。
- **刚性解析空间的比较定理**：任何光滑刚性空间局部上都有一个状似完备的“无穷覆盖”（pro-étale 局部地），由此得到 $p$ 进 Hodge 理论的新证明与推广。
- **直和项猜想**（Hochster，1973）：正则环 $R$ 是它的任何有限扩环的直和项。André 在 2016 年用状似完备方法证明了剩下的混合特征情形。
- **无穷级别的志村簇**是状似完备空间，由此构造出大量附在挠类上的 Galois 表示（见“志村簇与局部朗兰兹的几何化”一篇）。

## 从 $A_{\inf}$ 到整系数

设 $C$ 是特征 $0$ 的代数闭状似完备域，$\mathcal O=\mathcal O_C$。令 $A_{\inf}=W(\mathcal O^\flat)$，它的元素唯一地写成 $\sum_{n\ge0}[x_n]p^n$。映射

$$\theta:A_{\inf}\to\mathcal O,\qquad\sum[x_n]p^n\mapsto\sum x_n^\sharp p^n$$

是满同态，核是主理想，由 $\xi=p-[p^\flat]$ 生成，其中 $p^\flat=(p,p^{1/p},\dots)$。$A_{\inf}$ 像一个二维的正则局部环，有两个“变量” $p$ 与 $[p^\flat]$，因此有好几个方向可以取特殊值。

**定理（Bhatt–Morrow–Scholze，2018）**：对 $\mathcal O$ 上的光滑真形式概形 $\mathfrak X$，存在取值于 $A_{\inf}$ 模的上同调 $R\Gamma_{A_{\inf}}(\mathfrak X)$，它的不同特殊值给出一般纤维的 étale 上同调、$\mathfrak X$ 的 de Rham 上同调和特殊纤维的晶体上同调。

由此得到一个用旧方法看不出来的结论。设 $\mathfrak X$ 的一般纤维是 $X_C$，特殊纤维是 $X_k$，则

$$\dim_kH^i_{\mathrm{dR}}(X_k)\ \ge\ \dim_{\F_p}H^i_{\text{ét}}(X_C,\F_p).$$

特征 $0$ 一侧的挠越多，特征 $p$ 一侧的 de Rham 上同调就越大。不等号可以是严格的。

## 棱镜

**$\delta$ 环**是带有映射 $\delta:A\to A$ 的环，使得 $\varphi(x)=x^p+p\,\delta(x)$ 是环同态（$A$ 有 $p$ 挠时，要求 $\delta$ 本身满足由此推出的加法、乘法公式）。$\delta$ 是“Frobenius 提升”的精细写法，可以看成对 $p$ 求“导数”。在 $\Z$ 上 $\varphi=\mathrm{id}$，$\delta(n)=\frac{n-n^p}p$，由 Fermat 小定理它是整数。

**棱镜**是一对 $(A,I)$：$A$ 是 $\delta$ 环，$I\subset A$ 定义一个 Cartier 除子，$A$ 是（导出）$(p,I)$ 完备的，并且 $p\in I+\varphi(I)A$。当 $I=(d)$ 是主理想时，最后一条等价于 $\delta(d)$ 是**单位**。

| 棱镜 | $A$ 与 $\varphi$ | $I$ | $A/I$ | 对应的理论 |
| --- | --- | --- | --- | --- |
| 晶体 | $\Z_p$，$\varphi=\mathrm{id}$ | $(p)$ | $\F_p$ | 晶体上同调 |
| 完全 | $A_{\inf}$ | $(\xi)$ | $\mathcal O_C$ | $A_{\inf}$ 上同调 |
| Breuil–Kisin | $W(k)[[u]]$，$\varphi(u)=u^p$ | $(E(u))$，$E$ 是一致化参数的 Eisenstein 多项式 | $\mathcal O_K$ | Breuil–Kisin 模 |
| $q$-de Rham | $\Z_p[[q-1]]$，$\varphi(q)=q^p$ | $([p]_q)$，$[p]_q=1+q+\dots+q^{p-1}$ | $\Z_p[\zeta_p]$ | $q$-de Rham 上同调 |

状似完备环恰好是**完全棱镜**（$\varphi$ 是同构）的 $A/I$。所以棱镜可以看成状似完备环的“去完全化”：保留了倾斜理论的核心，又允许 Noether 的、可以动手计算的 $A$。

## 棱镜上同调

固定棱镜 $(A,I)$ 和 $A/I$ 上的光滑形式概形 $X$。考虑所有“$(A,I)$ 上的棱镜 $(B,J)$ 连同映射 $\operatorname{Spf}(B/J)\to X$”，它们组成**棱镜景**；对结构层 $(B,J)\mapsto B$ 取上同调，得到 $R\Gamma_{\Delta}(X/A)$，带有 Frobenius $\varphi$。

**定理（Bhatt–Scholze，2022）**：

- **晶体**：$I=(p)$ 时，$\varphi_A^*R\Gamma_{\Delta}(X/A)\cong R\Gamma_{\mathrm{cris}}(X/A)$。
- **Hodge–Tate**：模 $I$ 之后的上同调层是微分形式，$H^i(\overline{\Delta}_{X/A})\cong\Omega^i_{X/(A/I)}\{-i\}$，$\{-i\}$ 是由 $I/I^2$ 给出的扭转。
- **de Rham**：$\varphi_A^*R\Gamma_{\Delta}(X/A)\otimes^L_AA/I\cong R\Gamma_{\mathrm{dR}}(X/(A/I))$（$X$ 为真时）。
- **étale**：$(A,I)$ 为完全棱镜时，$R\Gamma_{\text{ét}}(X_\eta,\Z/p^n)\cong\bigl(R\Gamma_{\Delta}(X/A)/p^n[\tfrac1I]\bigr)^{\varphi=1}$，$X_\eta$ 是一般纤维。

后续的重要结果有：棱镜 $F$ 晶体与晶体表示中的 Galois 稳定格一一对应（Bhatt–Scholze），这把 $p$ 进 Hodge 理论中的弱容许理论提升到整系数；Drinfeld 与 Bhatt–Lurie 的“棱镜化”，把棱镜上同调改写成某个叠上的凝聚层上同调；Antieau–Krause–Nikolaus（2024 年预印本）用棱镜上同调给出 $K_*(\Z/p^n)$ 的算法，并证明足够高的偶数次 $K$ 群为零。

## 现状（截至 2026 年 12 月）

- 倾斜等价、几乎纯性、棱镜比较定理、混合特征的直和项猜想，都是经同行评议并被普遍接受的定理。
- 权–单值猜想的一般情形**未解决**。2026 年 10 月 6 日有一篇预印本（Ito–Zou）声称对 $p$ 进域上的超 Kähler 簇证明了它，尚未经同行评议；它不涉及一般的簇。
- OpenAI 在 2026 年 10 月以来公布的 AI 生成手稿目录里，没有直接针对状似完备空间或棱镜上同调的条目；本篇的定理都不受那些声明影响。

# 例题

## 例 1：看着分歧消失

设 $p$ 是奇素数，$\pi_n=p^{1/p^n}$，$K_n=\Q_p(\pi_n)$，$L_n=K_n(\sqrt p)$。赋值按 $v(p)=1$ 规范化。求 $L_n/K_n$ 的判别式的赋值，并解释它与几乎纯性、倾斜的关系。

### 解

**第一步，换一个好的生成元。** $p=\pi_n^{p^n}$，$p^n$ 是奇数，所以

$$\sqrt p=\pi_n^{(p^n-1)/2}\sqrt{\pi_n},\qquad L_n=K_n(\sqrt{\pi_n}).$$

**第二步，算判别式。** $\pi_n$ 是 $K_n$ 的一致化参数，$x^2-\pi_n$ 是 Eisenstein 多项式，所以 $\mathcal O_{L_n}=\mathcal O_{K_n}[\sqrt{\pi_n}]$，判别式是 $4\pi_n$。$p$ 为奇数，$4$ 是单位，

$$v(\operatorname{disc}(L_n/K_n))=v(\pi_n)=\frac1{p^n}.$$

以 $p=3$ 为例，$n=0,1,2,3$ 时依次是 $1,\frac13,\frac19,\frac1{27}$。

**第三步，解释。** 每一层 $L_n/K_n$ 都是全分歧的，分歧指数总是 $2$，从来没有变成非分歧。但用固定的尺子 $v$ 去量，判别式的大小趋于 $0$。在 $K_\infty$ 的完备化 $K$ 上，$\mathcal O_L$ 相对 $\mathcal O_K$ 的“不 étale 的程度”小于任何正数，即被 $\mathfrak m$ 零化：这就是**几乎** étale。注意不能去掉“几乎”，因为 $\sqrt p$ 的确带来了新的值 $\frac12$，剩余域却没有扩大。

**第四步，倾斜。** $K^\flat=\F_p((t^{1/p^\infty}))$，$t^\sharp=p$。对应的二次扩张是 $L^\flat=K^\flat(\sqrt t)$。特征 $p$ 一侧的理由更直接：$K^\flat$ 是完全域，Frobenius 的逆把判别式的赋值反复除以 $p$，所以它小于任何正数。

## 例 2：$q$ 变形怎样插值几种上同调

令 $A=\Z_p[[q-1]]$，$\varphi(q)=q^p$，$[n]_q=\frac{q^n-1}{q-1}=1+q+\dots+q^{n-1}$。（1）验证 $(A,([p]_q))$ 满足 $\delta([p]_q)$ 是单位；（2）计算复形 $A[x]\xrightarrow{\nabla_q}A[x]\,\dd x$，$x^n\mapsto[n]_qx^{n-1}\dd x$ 的上同调，并看 $q=1$ 和模 $[p]_q$ 时分别得到什么。

### 解

**（1）** 令 $q\mapsto1$ 是 $A\to\Z_p$ 的 $\delta$ 环同态（因为 $q^p\mapsto1$ 与 $\varphi=\mathrm{id}$ 相容）。它把 $[p]_q$ 送到 $p$，所以 $\delta([p]_q)$ 的像是

$$\delta(p)=\frac{p-p^p}p=1-p^{p-1},$$

是 $\Z_p$ 的单位。$A$ 中的元素只要在 $q=1$ 处的值是单位，本身就是单位（$q-1$ 拓扑幂零），所以 $\delta([p]_q)$ 是单位。

以 $p=2$ 直接验算：$[2]_q=1+q$，$\varphi(1+q)=1+q^2$，

$$\delta(1+q)=\frac{(1+q^2)-(1+q)^2}2=-q,$$

确实是单位，而且在 $q=1$ 处的值 $-1$ 等于 $1-2^{2-1}$。

**（2）** 复形按 $x$ 的次数分解。$[n]_q$（$n\ge1$）不是零因子，所以

$$H^0=A,\qquad H^1=\bigoplus_{n\ge1}\bigl(A/[n]_q\bigr)\,x^{n-1}\dd x.$$

- **取 $q=1$**：$[n]_q$ 变成 $n$，复形变成通常的 de Rham 复形，$H^1=\bigoplus_n\Z_p/n$。
- **模 $[p]_q$**：$A/[p]_q=\Z_p[\zeta_p]$，$q$ 变成 $\zeta_p$。$p\nmid n$ 时 $[n]_{\zeta_p}=\frac{\zeta_p^n-1}{\zeta_p-1}$ 是分圆单位，微分在这一次上是同构；$p\mid n$ 时 $[n]_{\zeta_p}=0$，微分为零。于是 $H^0$ 由 $x^{pm}$（$m\ge0$）张成，$H^1$ 由 $x^{pm-1}\dd x$（$m\ge1$）张成。令 $y=x^p$，$H^0=\Z_p[\zeta_p][y]$，$H^1$ 是它上面的秩 $1$ 自由模，恰好是关于 $y$ 的函数与 $1$ 次微分形式。

第二种情形正是 **Hodge–Tate 比较定理**的形状：模 $I$ 之后，上同调本身变成微分形式，而且变量被 Frobenius 扭了一下。同一个复形，在 $q=1$ 处看到 de Rham，在 $[p]_q=0$ 处看到 Hodge–Tate。

# 易错点

- **以为 $x\mapsto x^\sharp$ 是环同态。** 它只保持乘法。加法要通过极限 $\lim(x^{(m)}+y^{(m)})^{p^m}$ 来定义，否则特征 $0$ 与特征 $p$ 的域之间就有了非零同态，这不可能。
- **以为倾斜是可逆的。** 固定 $K$ 时，$K$ 上的对象与 $K^\flat$ 上的对象等价；但从特征 $p$ 的域 $F$ 出发，有许多互不同构的反倾斜。等价的前提是选定了底域 $K$。
- **只检查“无限分歧”。** 值群不离散还不够，$\Q_p(p^{1/\ell^\infty})$（$\ell\ne p$）的完备化就不是状似完备的，关键是模 $p$ 的 Frobenius 要满。
- **去掉“几乎”二字。** 几乎纯性说 $S^\circ/R^\circ$ 几乎有限 étale，不是有限 étale。例 1 中的扩张在每一层都全分歧。
- **夸大权–单值猜想的进展。** Scholze 证明的是环面簇中完全交的情形，一般情形至今没有解决。
- **把 $\delta$ 当成加法映射。** $\delta(x+y)=\delta(x)+\delta(y)-\sum_{0<i<p}\frac1p\binom pix^iy^{p-i}$，多出来的项恰好是进位。

# 题库

## [choice] 难度2
下列哪一个域是状似完备域？

- ( ) $\Q_p$
- ( ) $\Q_p$ 的最大非分歧扩张的完备化
- (x) $\Q_p(p^{1/p^\infty})$ 的完备化
- ( ) $\Q_p(p^{1/\ell^\infty})$ 的完备化，其中 $\ell\ne p$ 是素数

### 解析
$\Q_p(p^{1/p^\infty})$ 的完备化值群是 $p^{\Z[1/p]}$，不离散；$\mathcal O_K/p$ 由 $p^{1/p^n}$ 的幂张成，都是 $p$ 次幂，Frobenius 满。$\Q_p$ 和最大非分歧扩张的值群都是 $p^{\Z}$，离散。添加 $\ell$ 幂次根时，值群是 $p^{\Z[1/\ell]}$，不离散，但 $p^{1/\ell}$ 模 $p$ 若是 $p$ 次幂，就要有赋值为 $\frac1{p\ell}$ 的元素，而 $\frac1{p\ell}\notin\Z[\frac1\ell]$。

## [tf] 难度2
两个不同构的特征 $0$ 状似完备域可以有同构的倾斜。

= 对

### 解析
设 $p$ 为奇数。$\Q_p(p^{1/p^\infty})$ 与 $\Q_p(\zeta_{p^\infty})$ 的完备化的倾斜都同构于 $\F_p((t^{1/p^\infty}))$，但后者含有 $p$ 次本原单位根，前者不含（前者的有限层在 $\Q_p$ 上的次数是 $p$ 的幂，而 $[\Q_p(\zeta_p):\Q_p]=p-1$）。倾斜会丢失“怎样回到特征 $0$”的信息。

## [fill] 难度3
设 $K$ 是 $\Q_3(\zeta_{3^\infty})$ 的完备化，赋值按 $v(3)=1$ 规范化，$\varepsilon=(1,\zeta_3,\zeta_9,\dots)\in K^\flat$。元素 $\varepsilon-1\in K^\flat$ 的赋值 $v((\varepsilon-1)^\sharp)$ 等于 ____（用分数表示）

= 3/2

### 解析
由加法的极限公式，$(\varepsilon-1)^\sharp=\lim_{n\to\infty}(\zeta_{3^n}-1)^{3^n}$。$v(\zeta_{3^n}-1)=\frac1{3^{n-1}\cdot2}$，乘以 $3^n$ 得 $\frac32$，与 $n$ 无关。一般的 $p$ 给出 $\frac p{p-1}$。若误以为 $\sharp$ 保持加法，会得到 $1-1=0$，赋值为无穷大，这是错的。

## [choice] 难度2
$\theta:A_{\inf}=W(\mathcal O_C^\flat)\to\mathcal O_C$ 的核由下面哪个元素生成？其中 $p^\flat=(p,p^{1/p},p^{1/p^2},\dots)$。

- ( ) $p$
- ( ) $[p^\flat]$
- ( ) $1-[p^\flat]$
- (x) $p-[p^\flat]$

### 解析
$\theta([p^\flat])=(p^\flat)^\sharp=p$，所以 $\theta(p-[p^\flat])=p-p=0$，并且它确实生成整个核。$\theta(p)=p\ne0$，$\theta([p^\flat])=p\ne0$，这两个元素都不在核里。$\theta(1-[p^\flat])=1-p$ 是单位，也不在核里。

## [fill] 难度2
在 $\Z$ 上取 $\varphi=\mathrm{id}$，$p=3$。由 $\varphi(x)=x^3+3\delta(x)$ 定义的 $\delta(5)$ 等于 ____

= -40

### 解析
$\delta(5)=\frac{5-5^3}3=\frac{5-125}3=-40$。由 Fermat 小定理，$n-n^p$ 总能被 $p$ 整除。

## [choice] 难度3
下列哪一对 $(A,I)$ **不是**棱镜？

- (x) $(\Z_p,(p^2))$，$\varphi=\mathrm{id}$
- ( ) $(\Z_p,(p))$，$\varphi=\mathrm{id}$
- ( ) $(\Z_p[[u]],(u-p))$，$\varphi(u)=u^p$
- ( ) $(\Z_p[[q-1]],([p]_q))$，$\varphi(q)=q^p$

### 解析
主理想 $I=(d)$ 时要检查 $\delta(d)$ 是否为单位。$\delta(p^2)=\frac{p^2-p^{2p}}p=p-p^{2p-1}$ 被 $p$ 整除，不是单位，所以 $(\Z_p,(p^2))$ 不是棱镜；也可以直接看 $I+\varphi(I)A=(p^2)$ 不含 $p$。$\delta(p)=1-p^{p-1}$ 是单位。$u-p$ 是 $\Z_p$ 的一致化参数 $p$ 的 Eisenstein 多项式，给出 Breuil–Kisin 棱镜。$[p]_q$ 在 $q=1$ 处化为 $p$，$\delta$ 值的像为 $1-p^{p-1}$，也是单位。

## [fill] 难度3
取 $p=2$，在 $\Z_2[[u]]$ 上令 $\varphi(u)=u^2$。计算 $\delta(u-2)$，它是关于 $u$ 的多项式，其常数项等于 ____

= -3

### 解析
$\varphi(u-2)=u^2-2$，$(u-2)^2=u^2-4u+4$，所以 $\delta(u-2)=\frac{(u^2-2)-(u^2-4u+4)}2=\frac{4u-6}2=2u-3$，常数项为 $-3$。它是 $\Z_2$ 的单位，所以 $2u-3$ 是 $\Z_2[[u]]$ 的单位，$(\Z_2[[u]],(u-2))$ 是棱镜。

## [multi] 难度3
关于光滑真形式概形的棱镜上同调 $R\Gamma_{\Delta}(X/A)$，下列说法哪些正确？

- (x) $I=(p)$ 时，经 Frobenius 扭转后得到晶体上同调
- (x) 模 $I$ 之后，上同调层与微分形式（带扭转）同构
- ( ) 对任何棱镜，直接取 $\varphi$ 的不动点就得到一般纤维的 étale 上同调，无需其他条件
- (x) 经 Frobenius 扭转再模 $I$，得到 de Rham 上同调

### 解析
晶体、Hodge–Tate、de Rham 三个比较定理分别对应这三条正确的陈述。étale 比较需要条件：$(A,I)$ 是完全棱镜，先模 $p^n$、再把 $I$ 可逆化，然后取 $\varphi=1$ 的（导出）不动点。不把 $I$ 可逆化，得到的不是一般纤维的上同调。

## [fill] 难度4
设 $\mathfrak X$ 是 $\mathcal O_C$ 上的光滑真形式概形，一般纤维满足 $H^2_{\text{ét}}(X_C,\Z_p)\cong\Z_p^2\oplus\Z/p$，$H^3_{\text{ét}}(X_C,\Z_p)\cong\Z_p\oplus\Z/p^2$。由 Bhatt–Morrow–Scholze 的不等式，特殊纤维的 $\dim_kH^2_{\mathrm{dR}}(X_k)$ 至少是 ____

= 4

### 解析
由万有系数正合列 $0\to H^2(\Z_p)/p\to H^2(\F_p)\to H^3(\Z_p)[p]\to0$：$H^2(\Z_p)/p$ 的维数是 $2+1=3$，$H^3(\Z_p)[p]$ 是 $\Z/p^2$ 的 $p$ 挠部分，维数是 $1$。所以 $\dim_{\F_p}H^2_{\text{ét}}(X_C,\F_p)=4$，下界是 $4$。只数自由部分会得到 $2$，漏掉 $H^3$ 的挠会得到 $3$。

## [tf] 难度3
设 $K$ 是状似完备域，$L/K$ 是有限可分扩张，则 $\mathcal O_L$ 在 $\mathcal O_K$ 上总是有限 étale 的。

= 错

### 解析
定理只保证**几乎**有限 étale。例如 $p$ 为奇数，$K$ 是 $\Q_p(p^{1/p^\infty})$ 的完备化，$L=K(\sqrt p)$：剩余域没有扩大，值群却多出了 $\frac12$，$\mathcal O_L/\mathcal O_K$ 不可能是真正的 étale 扩张，只是“不 étale 的部分”被极大理想零化。

## [choice] 难度3
Scholze 2012 年的论文对权–单值猜想证明了什么？

- ( ) $p$ 进域上所有光滑射影簇的情形
- ( ) 只有曲线和阿贝尔簇的情形
- ( ) 特征 $p$ 局部域上所有光滑射影簇的情形，这在当时是新结果
- (x) $p$ 进域上，射影光滑环面簇中完全交的情形

### 解析
Scholze 用倾斜把问题搬到特征 $p$，再用代数簇逼近，这一步目前只对环面簇中的（集合论意义的）完全交做得到。一般情形仍未解决。曲线和阿贝尔簇的情形更早就由 Grothendieck 等人知道。特征 $p$ 局部域上的情形由 Deligne 的工作得到，是 Scholze 证明的输入，不是新结果。

## [open] 难度4
设 $A=\Z_p[[u]]$，$\varphi(u)=u^p$，$E=u-p$。（1）证明 $\delta(E)$ 是 $A$ 的单位；（2）由此推出 $p\in(E,\varphi(E))$；（3）说明 $u\mapsto0$ 给出棱镜的同态 $(A,(E))\to(\Z_p,(p))$，并解释它在几何上的含义。

### 解析
参考解答：（1）$\varphi(E)=u^p-p$，所以 $\delta(E)=\frac{u^p-p-(u-p)^p}p$。$A$ 中的幂级数是单位，当且仅当常数项是 $\Z_p$ 的单位。令 $u=0$，常数项是 $\frac{-p-(-p)^p}p=-1-(-1)^pp^{p-1}$。$p$ 为奇数时它等于 $-1+p^{p-1}$，$p=2$ 时等于 $-3$，都不被 $p$ 整除，是单位。

（2）由定义 $\varphi(E)=E^p+p\,\delta(E)$，所以 $p=\delta(E)^{-1}\bigl(\varphi(E)-E^p\bigr)\in(E,\varphi(E))$。这说明“$\delta(E)$ 是单位”推出棱镜定义中的条件 $p\in I+\varphi(I)A$。

（3）映射 $f:A\to\Z_p$，$u\mapsto0$ 与 Frobenius 相容：$f(\varphi(u))=f(u^p)=0=\varphi(f(u))$。两边都没有 $p$ 挠，所以 $f$ 也与 $\delta$ 相容。$f(E)=-p$ 生成 $(p)$，因此它是棱镜的同态。模去各自的理想，得到 $A/E=\Z_p\to\F_p$，$u=p\mapsto0$，就是约化映射。几何上，设 $X$ 是 $\Z_p$ 上的光滑真形式概形，棱镜上同调与基变换相容，所以 $R\Gamma_{\Delta}(X/A)$ 沿 $u\mapsto0$ 特殊化，得到特殊纤维 $X_{\F_p}$ 相对于 $(\Z_p,(p))$ 的棱镜上同调，再经 Frobenius 扭转（这里 $\varphi$ 是恒等）就是晶体上同调。换句话说，$X_{\F_p}$ 的晶体上同调是 $X$ 的棱镜上同调在 $u=0$ 处的值，而 $u=p$ 处的值（经 Frobenius 扭转后）是 $X$ 的 de Rham 上同调。
