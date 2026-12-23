---
id: f-nt-shimura
summary: 志村簇让 Galois 表示与自守表示同台；Fargues–Fontaine 曲线把局部朗兰兹变成几何。
---

# 直觉

朗兰兹纲领断言两类对象互相对应：一边是 Galois 群的表示，一边是约化群（如 $\operatorname{GL}_n$）的自守表示。它们的定义毫无共同之处，怎样才能让它们见面？最有效的办法是找一个**同时带有两种作用的空间**。

模曲线就是这样的空间。它的方程有理系数，所以 Galois 群作用在它的上同调上；它又是 $\operatorname{GL}_2$ 的商空间，Hecke 算子也作用在上面。两种作用互相交换，于是上同调按 Hecke 特征值分解以后，每一块自动带上一个 Galois 表示。把 $\operatorname{GL}_2$ 换成更一般的群，模曲线就推广成**志村簇**。

这个办法是整体的，而且只对一部分群有效。局部的问题——$p$ 进群 $G(E)$ 的一个不可约表示对应 $E$ 的哪个 Galois 参数——能不能直接用几何来回答？Fargues 在 2014 年前后提出一个大胆的设想：几何朗兰兹纲领研究的是曲线上的 $G$ 丛，而 $p$ 进 Hodge 理论中恰好藏着一条“曲线”，即 **Fargues–Fontaine 曲线** $X$。它的基本群正是局部域的 Galois 群，它上面平凡 $G$ 丛的自同构群正是 $G(E)$。只要在 $X$ 上做几何朗兰兹，就能得到算术的局部朗兰兹。Fargues 与 Scholze 在 2021 年公布的长文实现了这个设想的基础部分。

# 讲解

## 志村簇

**志村数据** $(G,X)$ 由 $\Q$ 上的连通约化群 $G$ 和实代数群的同态 $h:\C^\times\to G(\R)$ 的一个 $G(\R)$ 共轭类 $X$ 组成，满足 Deligne 的几条公理。公理的作用是保证 $X$ 是有限个 Hermite 对称域的并，从而带有复结构。取紧开子群 $K\subset G(\mathbb A_f)$（$\mathbb A_f$ 是有限阿代尔环），令

$$\operatorname{Sh}_K(G,X)(\C)=G(\Q)\backslash X\times G(\mathbb A_f)/K.$$

| $G$ | $X$ | 得到的簇 | 维数 |
| --- | --- | --- | --- |
| $\operatorname{GL}_2$ | $\C\setminus\R$ | 模曲线，分类带级结构的椭圆曲线 | $1$ |
| $\operatorname{GSp}_{2g}$ | Siegel 上、下半空间 | Siegel 模簇，分类主极化阿贝尔簇 | $\frac{g(g+1)}2$ |
| $\operatorname{U}(n-1,1)$ 型酉群 | 复单位球 | 球商，分类带额外自同态的阿贝尔簇 | $n-1$ |
| 虚二次域 $F$ 的环面 $\operatorname{Res}_{F/\Q}\mathbb G_m$ | 一个点 | 有限个点，与类群有关 | $0$ |

三条基本事实：

- **它是代数簇（Baily–Borel）**：$K$ 充分小时，$\operatorname{Sh}_K$ 是光滑拟射影簇。
- **它有典范模型（志村、Deligne、Milne、Borovoi 等）**：$\operatorname{Sh}_K$ 可以定义在一个由 $(G,X)$ 决定的数域上，称为**反射域** $E(G,X)$。模型由 **CM 点**（特殊点）上的 Galois 作用唯一确定，那里的作用由类域论明确写出。
- **Hecke 作用**：$K$ 变小时得到一座塔，$G(\mathbb A_f)$ 作用在整座塔上。

所以 $\varinjlim_KH^i_{\text{ét}}(\operatorname{Sh}_{K,\overline\Q},\overline\Q_\ell)$ 同时带有 $G(\mathbb A_f)$ 与 $\operatorname{Gal}(\overline\Q/E(G,X))$ 的作用，两者交换。从中取出自守表示 $\pi_f$ 对应的那一块，就得到 Galois 表示。Eichler–志村对权 $2$ 模形式的构造、Harris–Taylor（2001）对 $\operatorname{GL}_n$ 局部朗兰兹对应的证明，都走这条路。

**不是每个群都有志村簇。** $\operatorname{SL}_3(\R)/\operatorname{SO}(3)$ 的实维数是 $5$，是奇数，不可能有复结构，所以 $\operatorname{GL}_n$（$n\ge3$）没有志村簇，只能绕道酉群或辛群。这是整体方法的一个根本限制。

## 无穷级别与 Hodge–Tate 周期映射

固定 $p$ 之外的级 $K^p$，让 $p$ 处的级 $K_p$ 缩到平凡。

**定理（Scholze，2015）**：对 Hodge 型的志村簇，$p$ 进的极限 $\mathcal S_{K^p}\sim\varprojlim_{K_p}\operatorname{Sh}_{K^pK_p}$ 是状似完备空间，并且有 $G(\Q_p)$ 等变的 **Hodge–Tate 周期映射** $\pi_{\mathrm{HT}}:\mathcal S_{K^p}\to\mathscr{F}\ell$，目标是旗簇。

对模曲线，$\mathcal S_{K^p}$ 的点是椭圆曲线 $E/\C_p$ 连同基 $T_pE\cong\Z_p^2$，$\pi_{\mathrm{HT}}$ 记录 Hodge–Tate 分解给出的直线

$$\operatorname{Lie}E\,(1)\subset T_pE\otimes\C_p\cong\C_p^2,$$

是 $\mathbb P^1(\C_p)$ 的一个点（$V_pE$ 的权为 $0,1$，这条直线是权 $1$ 的部分，约定同“$p$ 进 Hodge 理论”一篇）。Scholze 由此证明局部对称空间的挠上同调类也带有 Galois 表示，这是后来证明 CM 域上潜在自守性的关键输入。

## Fargues–Fontaine 曲线

设 $E$ 是 $\Q_p$ 的有限扩张，为简单取 $E=\Q_p$；$C$ 是特征 $0$ 的代数闭状似完备域，$F=C^\flat$。“状似完备空间与棱镜上同调”一篇说过，$F$ 有许多反倾斜。把它们排成一个空间，再除以 Frobenius，得到 $X=X_F$。代数的写法是

$$X=\operatorname{Proj}\bigoplus_{d\ge0}B^{\varphi=p^d},$$

$B$ 是由 $W(\mathcal O_F)$ 造出的周期环。

**定理（Fargues–Fontaine）**：

- $X$ 是 $\Q_p$ 上的一维 Noether 正则概形，像一条完备曲线（主除子的次数为 $0$），但不是有限型的。
- $X$ 的闭点与 $F$ 的特征 $0$ 反倾斜的 Frobenius 等价类一一对应。
- $C$ 对应的点记作 $\infty$，剩余域是 $C$，完备局部环是 $B_{\mathrm{dR}}^+$，并且 $X\setminus\{\infty\}=\operatorname{Spec}B_{\mathrm{cris}}^{\varphi=1}$。
- $H^0(X,\mathcal O)=\Q_p$，$H^1(X,\mathcal O)=0$；$X\otimes\overline{\Q}_p$ 没有非平凡的有限 étale 覆盖，所以 $\pi_1^{\text{ét}}(X)\cong G_{\Q_p}$。

于是 $p$ 进 Hodge 理论的基本正合列 $0\to\Q_p\to B_{\mathrm{cris}}^{\varphi=1}\to B_{\mathrm{dR}}/B_{\mathrm{dR}}^+\to0$ 只是在说这条曲线的 $H^0(\mathcal O)=\Q_p$、$H^1(\mathcal O)=0$。周期环是同一条曲线在不同开集和点上的函数环。

**向量丛的分类**：对每个有理数 $\lambda=\frac rs$（既约，$s\ge1$）有一个稳定丛 $\mathcal O(\lambda)$，秩为 $s$，次数为 $r$。每个向量丛都同构于 $\bigoplus_i\mathcal O(\lambda_i)$，$\lambda_i$ 唯一确定。这与 $\mathbb P^1$ 上的 Grothendieck 分裂定理相似，只是斜率可以是分数。

斜率分数从哪里来？$\breve\Q_p$（$\Q_p$ 的最大非分歧扩张的完备化）上的**同晶体** $(D,\varphi)$ 由 Dieudonné–Manin 定理按斜率分类；每个同晶体给出一个向量丛，**斜率 $\lambda$ 的同晶体对应 $\mathcal O(-\lambda)$**（注意负号，有的文献用相反的规范化）。两边的同构类一一对应，但向量丛之间的态射更多。

## $\operatorname{Bun}_G$：一个同时装下许多群的空间

设 $G$ 是 $E$ 上的约化群，$\operatorname{Bun}_G$ 是 $X$ 上 $G$ 丛的模叠（把 $F$ 换成任意特征 $p$ 的状似完备空间 $S$，考虑 $X_S$ 上的 $G$ 丛）。

- **点**：$|\operatorname{Bun}_G|=B(G)$，即 $G(\breve E)$ 的 $\sigma$ 共轭类。$G=\operatorname{GL}_n$ 时，就是上面的斜率数据。
- **开层**：平凡丛的自同构群是 $G(E)$，它给出开子叠 $[*/G(E)]\subset\operatorname{Bun}_G$，上面的 $\ell$ 进层就是 $G(E)$ 的光滑表示。
- **其他层**：$b\in B(G)$ 对应的层给出另一个群 $G_b(E)$ 的光滑表示。例如 $\operatorname{GL}_n$ 的稳定丛 $\mathcal O(\frac1n)$ 给出不变量为 $\pm\frac1n$ 的可除代数的乘法群。所以 $\operatorname{GL}_n(E)$ 与可除代数的 Jacquet–Langlands 对应，在这里成了同一个空间上两层之间的关系。

于是“$G(E)$ 的表示论”嵌进了“$\operatorname{Bun}_G$ 上层的几何”。几何朗兰兹的工具也随之可用：在 $X$ 的一点处修改 $G$ 丛，得到 Hecke 算子；几何 Satake 等价把 Hecke 算子用对偶群 $\widehat G$ 的表示来标记。

**定理（Fargues–Scholze，2021 年公布）**：设 $E$ 是非 Archimedes 局部域，剩余特征为 $p$，$\ell\ne p$，$G$ 是 $E$ 上任意的约化群。对每个不可约光滑 $\overline\Q_\ell$ 表示 $\pi$，存在典范的**半单** $L$ 参数

$$\varphi_\pi:W_E\to\widehat G(\overline\Q_\ell)\rtimes W_E,$$

与扭转、对偶、抛物诱导相容，对环面给出局部类域论，对 $\operatorname{GL}_n$ 给出已知对应的半单化。此外，$L$ 参数的模叠上的完美复形范畴作用在 $D(\operatorname{Bun}_G,\overline\Q_\ell)$ 上（**谱作用**）。

构造的思路来自 V. Lafforgue 对函数域整体情形的工作：让 Hecke 算子的“腿”沿着曲线走，$W_E$（曲线基本群的翻版）便通过单值作用出现。

要看清这个定理没有说什么：参数是半单的，丢掉了单值算子 $N$，所以 $\operatorname{GL}_2$ 的平凡表示与 Steinberg 表示得到相同的参数；它没有断言每个参数都出现，也没有断言每个参数只对应有限个表示。

**范畴局部朗兰兹猜想（Fargues–Scholze）**：$G$ 拟分裂时，选定 Whittaker 数据，存在与谱作用相容的范畴等价

$$D(\operatorname{Bun}_G,\overline\Q_\ell)^\omega\cong D^{b,\mathrm{qc}}_{\mathrm{coh}}\bigl(Z^1(W_E,\widehat G)/\widehat G\bigr),$$

左边是紧对象，右边是 $L$ 参数模叠上（拟紧支集）凝聚层的有界导出范畴。它比表示与参数之间的双射强得多。

## 局部与整体的重逢

志村簇与 $\operatorname{Bun}_G$ 之间还有直接的联系：沿 $\pi_{\mathrm{HT}}$ 的目标旗簇有映射 $\mathscr F\ell\to\operatorname{Bun}_G$（用一个点处的修改造出 $G$ 丛，见例 2），而志村簇（取 $p$ 处的无穷级别）本身可以写成旗簇与一个 **Igusa 叠**在 $\operatorname{Bun}_G$ 上的纤维积。M. Zhang 在 PEL 型的情形、Daniels–van Hoften–Kim–Zhang 在更一般的情形建立了这种描述。由此，志村簇的上同调可以改写成 $\operatorname{Bun}_G$ 上的层的计算，整体问题与局部几何重新接上。

## 现状（截至 2026 年 12 月）

| 命题 | 状态 |
| --- | --- |
| $\operatorname{GL}_n$ 的局部朗兰兹对应 | 定理（Harris–Taylor 2001，Henniart 2000；Scholze 2013 年给出新证明） |
| Fargues–Scholze 的半单参数与谱作用 | 定理，2026 年 7 月正式发表（*Astérisque* 第 466 卷） |
| André–Oort 猜想：志村簇的子簇若含有 Zariski 稠密的特殊点集，则它是特殊子簇 | Pila、Shankar、Tsimerman 于 2021 年公布一般情形的证明，被普遍接受 |
| 范畴局部朗兰兹猜想 | 一般情形**未解决**。Hansen–Mann 的预印本（2026 年 5 月 31 日）对 $\operatorname{GL}_n$ 把它归结为一条相容性假设，结论是有条件的；另有几篇预印本处理“一般位置”的参数 |
| 一般约化群的（非范畴的）局部朗兰兹对应 | Mishra 的预印本（2026 年 12 月 11 日）声称：对 $p$ 进域（特征零）上的任意连通约化群 $G$，当 $p$ 相对于 $G$ 充分大时，构造出 Kaletha 形式的完整对应。**已公布，核对尚未完成** |
| Zilber–Pink 猜想（André–Oort 的推广，讨论“不太可能的相交”） | 2026 年 12 月有两批 AI 完成的证明声明，见下 |

关于 Zilber–Pink：Alpöge 与一位匿名合作者借助 Claude，在 12 月 7 日公布了一批 Lean 陈述，其中包括（纯与混合）志村簇的 Zilber–Pink 猜想；Sutherland 在 12 月 12 日收到证明，12 至 14 日独立编译并检验了全部证明，确认只依赖三条标准公理（15 至 16 日又对改回可读名字的版本重做了一遍，陈述没有变化）。OpenAI 于 12 月 12 日公布了另一篇手稿，声称对混合志村簇给出有效的版本，也附有 Lean 代码；Sutherland 的上述核查不覆盖这一份，截至 12 月下旬也没有查到其他第三方对它的公开核查。两者都没有经过同行评议，形式化陈述是否忠实于文献中的猜想还有待核对，也还没有人写出供人阅读并被专家认可的证明，所以都归在“已公布、核对尚未完成”一档。

这里还要留意形式化能保证什么。Lean 检查的是“从定义到结论的推理无误”。Mathlib 里没有现成的志村簇理论，上述陈述用 Lie 代数、Hermite 域和自守形式从头写了一套定义，这套定义是否等同于文献中的志村簇和特殊子簇，要由人来核对，核查者也声明不对此作判断。所以这项声明目前只能归入“形式化证明已独立编译、但没有同行评议和可读证明”的一档。

# 例题

## 例 1：两个志村簇的点数

（1）$G=\operatorname{GL}_2$，$K(N)=\ker\bigl(\operatorname{GL}_2(\widehat\Z)\to\operatorname{GL}_2(\Z/N)\bigr)$。求 $\operatorname{Sh}_{K(N)}$ 的几何连通分支数，并计算 $N=12$ 的情形。（2）$F=\Q(\sqrt{-23})$，$T=\operatorname{Res}_{F/\Q}\mathbb G_m$，$K=\widehat{\mathcal O}_F^\times$。求 $\operatorname{Sh}_K(T)$ 的点数。

### 解

**（1）** $X=\C\setminus\R$ 有两个连通分支，$\operatorname{GL}_2(\Q)$ 中行列式为负的元素把它们互换，所以

$$\pi_0(\operatorname{Sh}_K)=\operatorname{GL}_2(\Q)^+\backslash\operatorname{GL}_2(\mathbb A_f)/K.$$

$\operatorname{SL}_2$ 满足强逼近，所以取行列式得到双射

$$\pi_0(\operatorname{Sh}_K)\cong\Q_{>0}\backslash\mathbb A_f^\times/\det K.$$

由 $\mathbb A_f^\times=\Q_{>0}\cdot\widehat\Z^\times$、$\Q_{>0}\cap\widehat\Z^\times=\{1\}$，右边等于 $\widehat\Z^\times/\det K$。$\det K(N)=\{u\in\widehat\Z^\times:u\equiv1\ (\mathrm{mod}\ N)\}$，商是 $(\Z/N)^\times$，分支数为 $\varphi(N)$。$N=12$ 时 $\varphi(12)=4$。

每个分支都同构于 $\Gamma(N)\backslash\mathbb H$。整个 $\operatorname{Sh}_{K(N)}$ 定义在 $\Q$ 上，各个分支却只定义在 $\Q(\zeta_N)$ 上，Galois 群通过 $\operatorname{Gal}(\Q(\zeta_N)/\Q)\cong(\Z/N)^\times$ 把它们轮换。已经能看到 Galois 作用由 $G(\mathbb A_f)$ 一侧的数据写出来了：这是 $\Q$ 的类域论。

**（2）** $X$ 是一个点，

$$\operatorname{Sh}_K(T)=F^\times\backslash\mathbb A_{F,f}^\times/\widehat{\mathcal O}_F^\times\cong\operatorname{Cl}(F),$$

因为有限阿代尔模去局部单位就是分式理想，再模去 $F^\times$ 就是模去主理想。判别式为 $-23$ 的既约二次型有 $x^2+xy+6y^2$、$2x^2\pm xy+3y^2$，所以类数是 $3$，$\operatorname{Sh}_K(T)$ 有 $3$ 个点。$\operatorname{Gal}(\overline F/F)$ 通过 Artin 映射作用在这三个点上，它们的定义域是 $F$ 的 Hilbert 类域。这些点映到模曲线，就是有 $\mathcal O_F$ 复乘的三条椭圆曲线。

## 例 2：在一点处修改平凡丛

设 $X$ 是（$E=\Q_p$ 的）Fargues–Fontaine 曲线，$\infty\in X$ 的剩余域为 $C$。对直线 $L\subset C^2$，令 $\mathcal E_L\supset\mathcal O^2$ 为“允许在 $\infty$ 处有一阶极点、且极点的首项系数落在 $L$ 中”的截面组成的向量丛。证明：$L$ 是 $\Q_p$ 有理的直线（$L\in\mathbb P^1(\Q_p)$）时，$\mathcal E_L\cong\mathcal O\oplus\mathcal O(1)$；否则 $\mathcal E_L\cong\mathcal O(\tfrac12)$。

### 解

**第一步，秩与次数。** $\mathcal E_L/\mathcal O^2$ 是 $\infty$ 处长度为 $1$ 的摩天层，所以 $\mathcal E_L$ 的秩为 $2$，次数为 $1$。

**第二步，列出可能的类型。** 由分类定理，$\mathcal E_L$ 是 $\mathcal O(\frac12)$（秩 $2$、次数 $1$），或 $\mathcal O(a)\oplus\mathcal O(1-a)$，$a\ge1$。因为 $\mathcal E_L\subset\mathcal O(1)^2$，它的线丛子丛 $\mathcal O(a)$ 有到 $\mathcal O(1)$ 的非零映射，所以 $a\le1$。只剩 $\mathcal O(\frac12)$ 与 $\mathcal O\oplus\mathcal O(1)$。

**第三步，判断何时含有 $\mathcal O(1)$。** 非零映射 $\mathcal O(1)\to\mathcal O(1)^2$ 由 $H^0(X,\mathcal O)^2=\Q_p^2$ 中的非零向量 $v$ 给出。它的像落在 $\mathcal E_L$ 中，当且仅当极点的首项系数方向 $C\cdot v$ 就是 $L$。所以 $\mathcal O(1)$ 能嵌入 $\mathcal E_L$，当且仅当 $L$ 由 $\Q_p^2$ 中的向量张成。$\mathcal O(\frac12)$ 是斜率 $\frac12$ 的稳定丛，不含次数为 $1$ 的线丛。结论成立。

**第四步，与椭圆曲线对照。** 取 $L=\operatorname{Lie}E(1)\subset T_pE\otimes C$，即 $\pi_{\mathrm{HT}}$ 的值，$\mathcal E_L$ 就是 $E$ 的 $p$ 可除群的特殊纤维所对应的丛。好约化时：

- **普通**：$E[p^\infty]$ 含有 $\mu_{p^\infty}$ 型的子群，它的 Tate 模张成的正是 $L$，所以 $L\in\mathbb P^1(\Q_p)$，丛是 $\mathcal O\oplus\mathcal O(1)$；
- **超奇异**：$L\in\mathbb P^1(C)\setminus\mathbb P^1(\Q_p)$（Drinfeld 上半平面），丛是 $\mathcal O(\frac12)$，自同构群是 $\Q_p$ 上四元数可除代数的乘法群，与超奇异椭圆曲线的有理自同态代数在 $p$ 处的完备化一致。

$\mathbb P^1$ 分成两块，对应 $\operatorname{Bun}_{\operatorname{GL}_2}$ 的两层，也对应模曲线约化的两种类型。这就是映射 $\mathscr F\ell\to\operatorname{Bun}_G$ 最简单的例子。

# 易错点

- **以为志村簇总是连通的。** $\operatorname{Sh}_{K(N)}$ 有 $\varphi(N)$ 个几何连通分支。定义在反射域上的是整体，单个分支往往只定义在更大的阿贝尔扩张上。
- **以为任何约化群都有志村簇。** $X$ 必须有复结构，$\operatorname{GL}_n$（$n\ge3$）就没有。Fargues–Scholze 的局部构造则没有这个限制。
- **把 Fargues–Fontaine 曲线当成普通的代数曲线。** 它在 $\Q_p$ 上不是有限型的，闭点的剩余域是 $C$ 这样的大域；$H^1(X,\mathcal O(-1))=C/\Q_p\ne0$，而 $\mathbb P^1$ 上 $H^1(\mathcal O(-1))=0$。
- **弄错斜率的符号。** 本文中斜率 $\lambda$ 的同晶体对应 $\mathcal O(-\lambda)$。
- **夸大 Fargues–Scholze 定理。** 它给出半单参数，不给出单值算子 $N$，也没有证明一般群的局部朗兰兹对应，更没有证明范畴版本的猜想。
- **混淆两种系数。** 本篇的局部朗兰兹用 $\ell$ 进系数，$\ell\ne p$。$\ell=p$ 的“$p$ 进局部朗兰兹”是另一个理论，目前主要限于 $\operatorname{GL}_2(\Q_p)$。

# 题库

## [fill] 难度1
主极化三维阿贝尔簇的模空间（$\operatorname{GSp}_6$ 的 Siegel 模簇）的复维数是 ____

= 6

### 解析
维数是 $\frac{g(g+1)}2$，$g=3$ 时为 $6$：Siegel 上半空间由 $3\times3$ 对称复矩阵组成，有 $6$ 个独立的元素。

## [fill] 难度2
$\operatorname{GL}_2$ 在满级结构 $K(15)$ 下的志村簇 $\operatorname{Sh}_{K(15)}$ 的几何连通分支数是 ____

= 8

### 解析
分支集合是 $\widehat\Z^\times/\det K(15)\cong(\Z/15)^\times$，元素个数为 $\varphi(15)=2\times4=8$。若误以为 $\operatorname{Sh}_K$ 就是一条连通的 $\Gamma(15)\backslash\mathbb H$，会答 $1$。

## [tf] 难度2
对任意 $n\ge1$，都可以给 $\operatorname{GL}_n$ 配上一个满足 Deligne 公理的 $X$，使 $(\operatorname{GL}_n,X)$ 成为志村数据。

= 错

### 解析
志村数据的 $X$ 必须是 Hermite 对称域的并。$n\ge3$ 时 $\operatorname{SL}_n(\R)/\operatorname{SO}(n)$ 不是 Hermite 的，例如 $n=3$ 时实维数是 $5$，为奇数，不可能带复结构。只有 $n=1$（环面）和 $n=2$（模曲线）可以。

## [fill] 难度2
设 $F=\Q(\sqrt{-47})$，$T=\operatorname{Res}_{F/\Q}\mathbb G_m$。级为 $\widehat{\mathcal O}_F^\times$ 的零维志村簇的点数是 ____

= 5

### 解析
点集是 $F^\times\backslash\mathbb A_{F,f}^\times/\widehat{\mathcal O}_F^\times\cong\operatorname{Cl}(F)$。判别式 $-47$ 的既约二次型 $(a,b,c)$ 有 $(1,1,12)$、$(2,\pm1,6)$、$(3,\pm1,4)$，共 $5$ 个，所以类数为 $5$。

## [choice] 难度3
Fargues–Fontaine 曲线 $X_F$（$F$ 是特征 $p$ 的代数闭状似完备域，$E=\Q_p$）的闭点与下列哪一个集合一一对应？

- ( ) $F$ 的元素
- (x) $F$ 的特征 $0$ 反倾斜的 Frobenius 等价类
- ( ) $\Q_p$ 的有限扩张的同构类
- ( ) $\overline{\Q}_p$ 的 Galois 轨道

### 解析
$X_F$ 是“特征 $0$ 反倾斜组成的空间”除以 Frobenius 得到的，闭点就是反倾斜的等价类，剩余域就是对应的反倾斜。$\Q_p$ 的有限扩张对应的是 $X_F$ 的有限 étale 覆盖，不是闭点。$\overline\Q_p$ 的 Galois 轨道是 $\Q_p$ 上仿射直线的闭点，那是普通的有限型曲线。

## [fill] 难度2
Fargues–Fontaine 曲线上的向量丛 $\mathcal E=\mathcal O(\tfrac12)\oplus\mathcal O(-\tfrac13)\oplus\mathcal O(2)$ 的斜率（次数除以秩）是 ____

= 1/3

### 解析
$\mathcal O(\frac rs)$ 的秩为 $s$、次数为 $r$。秩为 $2+3+1=6$，次数为 $1-1+2=2$，斜率为 $\frac26=\frac13$。把三个斜率直接平均会得到 $\frac{13}{18}$，这是错的，因为各项的秩不同。

## [fill] 难度3
采用“斜率 $\lambda$ 的同晶体对应 $\mathcal O(-\lambda)$”的约定。五维同晶体 $D$ 的斜率为 $\frac12$（二维部分）和 $1$（三维部分），它对应的向量丛的次数是 ____

= -4

### 解析
二维、斜率 $\frac12$ 的部分对应 $\mathcal O(-\frac12)$，次数 $-1$；三维、斜率 $1$ 的部分对应 $\mathcal O(-1)^3$，次数 $-3$。合计 $-4$，也等于 $-v_p(\det\varphi)=-(2\cdot\frac12+3\cdot1)$。

## [choice] 难度3
$\operatorname{Bun}_{\operatorname{GL}_2}$ 中，平凡丛 $\mathcal O^2$ 与稳定丛 $\mathcal O(\frac12)$ 所在的层，分别记录了哪两个群的光滑表示？

- ( ) 都是 $\operatorname{GL}_2(E)$
- ( ) $\operatorname{GL}_2(E)$ 与 $E^\times\times E^\times$
- ( ) $\widehat G=\operatorname{GL}_2(\overline\Q_\ell)$ 与 Weil 群 $W_E$
- (x) $\operatorname{GL}_2(E)$ 与 $E$ 上四元数可除代数的乘法群

### 解析
层 $b$ 记录的是 $G_b(E)$ 的表示，$G_b(E)$ 是对应同晶体的自同构群。平凡丛给出 $\operatorname{GL}_2(E)$，$\mathcal O(\frac12)$ 给出四元数可除代数的乘法群 $D^\times$。$E^\times\times E^\times$ 出现在 $\mathcal O(a)\oplus\mathcal O(b)$（$a\ne b$ 为整数）的层。$\widehat G$ 与 $W_E$ 属于谱的一侧，不出现在 $\operatorname{Bun}_G$ 的层里。

## [multi] 难度3
下列哪些是 Fargues–Scholze 的论文对一般约化群 $G/E$ 证明了的结论（$\ell\ne p$）？

- (x) 每个不可约光滑表示都有一个典范的半单 $L$ 参数
- (x) 这个构造与抛物诱导相容
- ( ) 每个半单 $L$ 参数都来自某个不可约光滑表示，并且只来自有限个
- ( ) 范畴局部朗兰兹猜想

### 解析
论文构造了半单参数，并证明它与扭转、对偶、抛物诱导等相容。“每个参数都出现”和“纤维有限”对一般的 $G$ 没有在那里得到证明，它们属于完整的局部朗兰兹对应。范畴版本是同一篇论文提出的猜想，截至 2026 年 12 月，一般情形仍未解决。

## [tf] 难度3
在 Fargues–Scholze 的构造下，$\operatorname{GL}_2(E)$ 的平凡表示与 Steinberg 表示有相同的半单 $L$ 参数。

= 对

### 解析
两者都是同一个非正规抛物诱导表示的合成因子，构造与抛物诱导相容，所以半单参数相同，都是 $|\cdot|^{1/2}\oplus|\cdot|^{-1/2}$。完整的局部朗兰兹对应用单值算子 $N$ 区分它们：平凡表示 $N=0$，Steinberg 表示 $N\ne0$。半单化丢掉了 $N$。

## [choice] 难度4
在（$E=\Q_p$ 的）Fargues–Fontaine 曲线上，设点 $\infty$ 的剩余域为 $C$。对直线 $L\subset C^2$，令 $\mathcal E_L\supset\mathcal O^2$ 为允许在 $\infty$ 处有一阶极点、且极点首项系数落在 $L$ 中的截面组成的秩 $2$ 向量丛。使 $\mathcal E_L$ 为**半稳定**丛的 $L\in\mathbb P^1(C)$ 的集合是

- ( ) 整个 $\mathbb P^1(C)$
- ( ) $\mathbb P^1(\Q_p)$
- (x) $\mathbb P^1(C)\setminus\mathbb P^1(\Q_p)$
- ( ) 空集

### 解析
$\mathcal E_L$ 的斜率是 $\frac12$。$\mathcal O\oplus\mathcal O(1)$ 含有斜率 $1>\frac12$ 的子丛，不半稳定；$\mathcal O(\frac12)$ 稳定。前一种情形恰好发生在 $L\in\mathbb P^1(\Q_p)$ 时，所以半稳定的 $L$ 是它的补集，即 Drinfeld 上半平面。它是非空的，因为 $C\ne\Q_p$。

## [open] 难度4
设 $X$ 是（$E=\Q_p$ 的）Fargues–Fontaine 曲线，$\infty$ 是剩余域为 $C$ 的点，$B_e=B_{\mathrm{cris}}^{\varphi=1}=H^0(X\setminus\infty,\mathcal O)$，$\infty$ 处的完备局部环是 $B_{\mathrm{dR}}^+$，一致化参数为 $t$。已知 $H^0(X,\mathcal O)=\Q_p$、$H^1(X,\mathcal O)=0$。（1）由此推出基本正合列 $0\to\Q_p\to B_e\to B_{\mathrm{dR}}/B_{\mathrm{dR}}^+\to0$；（2）把 $\mathcal O(-1)$ 看作在 $\infty$ 处为零的函数层，计算 $H^0$ 和 $H^1$，并与 $\mathbb P^1$ 比较。

### 解析
参考解答：（1）用 $X\setminus\infty$ 与 $\infty$ 的形式邻域覆盖 $X$（Beauville–Laszlo 粘合），$\mathcal O$ 的上同调由两项复形 $B_e\oplus B_{\mathrm{dR}}^+\to B_{\mathrm{dR}}$，$(f,g)\mapsto f-g$ 计算。核是 $B_e\cap B_{\mathrm{dR}}^+=H^0(X,\mathcal O)=\Q_p$，余核是 $B_{\mathrm{dR}}/(B_e+B_{\mathrm{dR}}^+)=H^1(X,\mathcal O)=0$。第一条说明 $B_e\to B_{\mathrm{dR}}/B_{\mathrm{dR}}^+$ 的核是 $\Q_p$，第二条说明它是满射，合起来就是基本正合列。

（2）把 $B_{\mathrm{dR}}^+$ 换成 $tB_{\mathrm{dR}}^+$。$H^0(X,\mathcal O(-1))=B_e\cap tB_{\mathrm{dR}}^+\subset\Q_p\cap tB_{\mathrm{dR}}^+=0$，因为非零的 $\Q_p$ 元素在 $\infty$ 处的值不为零。

$H^1(X,\mathcal O(-1))=B_{\mathrm{dR}}/(B_e+tB_{\mathrm{dR}}^+)$。由（1）$B_{\mathrm{dR}}=B_e+B_{\mathrm{dR}}^+$，所以 $B_{\mathrm{dR}}^+$ 满射到这个商。核是 $B_{\mathrm{dR}}^+\cap(B_e+tB_{\mathrm{dR}}^+)$：若 $b=f+ty$，$b,y\in B_{\mathrm{dR}}^+$，$f\in B_e$，则 $f=b-ty\in B_e\cap B_{\mathrm{dR}}^+=\Q_p$，所以核等于 $\Q_p+tB_{\mathrm{dR}}^+$。因此

$$H^1(X,\mathcal O(-1))\cong B_{\mathrm{dR}}^+/(\Q_p+tB_{\mathrm{dR}}^+)\cong C/\Q_p\ne0.$$

在 $\mathbb P^1$ 上，对应的计算把 $C$ 换成点 $\infty$ 的剩余域，它等于基域，商为零，所以 $H^1(\mathbb P^1,\mathcal O(-1))=0$。Fargues–Fontaine 曲线在 $H^1(\mathcal O)=0$ 这一点上像亏格 $0$ 的曲线，但剩余域 $C$ 远大于“常数域” $\Q_p$，于是出现了非零的 $H^1(\mathcal O(-1))$。
