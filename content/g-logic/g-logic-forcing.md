---
id: g-logic-forcing
summary: 用内模型 $L$ 与力迫扩张 $M[G]$ 两种方法构造集合论的模型，证明连续统假设独立于 ZFC。
---

# 直觉

Cantor 证明了实数比自然数多，随即问：有没有大小严格介于两者之间的实数集？他猜没有，这就是连续统假设 CH：$2^{\aleph_0}=\aleph_1$。Hilbert 把它列为二十三个问题之首。最终的答案出乎所有人的意料：ZFC 既不能证明 CH，也不能否证 CH。

要说明一个命题 $\varphi$ 不能从 ZFC 证出，办法是造一个 ZFC 的模型，在其中 $\varphi$ 为假。集合论的模型有两种造法。一种是**往里缩**：从全体集合中只留下“非有不可”的那些——能用公式逐层定义出来的集合，得到 Gödel 的可构造宇宙 $L$；在这个精瘦的宇宙里子集尽可能少，CH 成立。另一种是**往外扩**：像给域添加一个多项式的根那样，给模型 $M$ 添加一个新集合 $G$，得到 $M[G]$；Cohen 发明的力迫法用精心选择的“脱殊”的 $G$ 一次添进 $\aleph_2$ 个新实数，同时不破坏 ZFC，也不让 $\aleph_2$ 塌缩，于是 CH 失败。

力迫法的精髓在于：$M$ 中的人虽然看不到 $G$，却可以用“条件”逐步逼近它，并在 $M$ 内部精确地讨论“哪些条件迫使 $M[G]$ 中的哪些命题成立”。

# 讲解

## 独立性与相对一致性

称语句 $\varphi$ **独立于**理论 $T$，如果 $T\nvdash\varphi$ 且 $T\nvdash\neg\varphi$。由第二不完备定理，ZFC 的一致性不能在 ZFC 内证明，所以独立性结果都是**相对一致性**的形式。

**定理（Gödel，1938）** 若 ZF 一致，则 ZFC + GCH 一致。

**定理（Cohen，1963）** 若 ZF 一致，则 ZFC + $\neg$CH 一致；ZF + $\neg$AC 也一致。

合起来：若 ZF 一致，则 CH 独立于 ZFC，选择公理独立于 ZF。这些都是关于“可证性”的已证明的数学定理；它们本身不回答“CH 是否为真”这个哲学问题。

## 可构造宇宙 $L$

对集合 $X$，令 $\operatorname{Def}(X)$ 为 $X$ 的所有可由带 $X$ 中参数的一阶公式在结构 $(X,\in)$ 上定义的子集。**可构造分层**为

$$L_0=\varnothing,\qquad L_{\alpha+1}=\operatorname{Def}(L_\alpha),\qquad L_\lambda=\bigcup_{\alpha<\lambda}L_\alpha\ (\lambda\text{ 为极限序数}),\qquad L=\bigcup_{\alpha}L_\alpha .$$

对比累积分层 $V_{\alpha+1}=\mathcal P(V_\alpha)$：$V$ 每一步取**全部**子集，$L$ 每一步只取**可定义**的子集。

基本事实：每个 $L_\alpha$ 是传递集，$L_\alpha\subseteq L_\beta$（$\alpha\le\beta$），$L_\alpha\subseteq V_\alpha$，$L_\alpha\cap\mathrm{Ord}=\alpha$；对 $n\le\omega$ 有 $L_n=V_n$；对无限序数 $\alpha$ 有 $|L_\alpha|=|\alpha|$。

**定理（Gödel）**

1. $L$ 是 ZF 的模型（一个包含所有序数的传递类模型，即“内模型”），并且是最小的内模型。
2. $L$ 满足**可构造性公理** $V=L$（“每个集合都是可构造的”）。这依赖于 $\alpha\mapsto L_\alpha$ 的定义对传递模型是绝对的。
3. ZF + $V=L$ 可以证明选择公理与广义连续统假设 GCH。

**证明思想。** 选择公理：可构造集可以按“最早出现的层数，再按定义它的公式与参数”排成一个可定义的良序。GCH 的关键是**凝聚引理**：若 $\alpha$ 是极限序数且 $X\prec L_\alpha$（初等子模型），则 $X$ 的传递塌缩恰是某个 $L_\beta$（$\beta\le\alpha$）。由此，对无限基数 $\kappa$ 的任一可构造子集 $A$，取含有 $A$ 的某个 $L_\alpha$（$\alpha$ 为极限序数）的一个包含 $\kappa\cup\{A\}$、基数为 $\kappa$ 的初等子模型并塌缩（塌缩映射保持传递集 $\kappa$ 的元素不动，因而保持 $A$ 不动），得到 $A\in L_\beta$ 且 $|\beta|=\kappa$，即 $\beta<\kappa^+$。于是 $\mathcal P(\kappa)\cap L\subseteq L_{\kappa^+}$，而 $|L_{\kappa^+}|=\kappa^+$，所以在 $L$ 中 $2^\kappa=\kappa^+$。

$V=L$ 与 ZFC 相对一致，但不能由 ZFC 证明（力迫可以添加不可构造的集合）；它还与大基数冲突：若存在可测基数，则 $V\ne L$（Scott）。

内模型方法无法证明 $\neg$CH 的一致性：若 $V=L$，就不存在真正更小的内模型。要让 CH 失败，必须把模型扩大。

## 力迫的框架

设 $M$ 是 ZFC 的**可数传递模型**。（ZFC 不能证明这样的 $M$ 存在；严格的处理是对 ZFC 的任意有限片段使用反射原理，或改用布尔值模型。这不影响相对一致性结论。）

**力迫偏序。** $(\mathbb P,\le,\mathbb 1)\in M$ 是带最大元 $\mathbb 1$ 的偏序集，元素称为**条件**。$p\le q$ 读作“$p$ 比 $q$ 强”（$p$ 包含更多信息）。若 $p,q$ 没有公共的更强条件，称它们**不相容**，记 $p\perp q$。

- $D\subseteq\mathbb P$ **稠密**：对每个 $p$ 存在 $q\le p$，$q\in D$。
- $G\subseteq\mathbb P$ 是**滤子**：非空，向上封闭，且 $G$ 中任意两个元素在 $G$ 中有公共的更强条件。
- 滤子 $G$ 是 **$M$-脱殊**的：对每个属于 $M$ 的稠密集 $D$，$G\cap D\ne\varnothing$。

**引理（存在性）** 因为 $M$ 可数，对每个 $p\in\mathbb P$ 都存在包含 $p$ 的 $M$-脱殊滤子。

**引理（新颖性）** 若 $\mathbb P$ 中每个条件都有两个不相容的扩张，则 $M$-脱殊滤子 $G\notin M$。

**名字与扩张。** $\mathbb P$-**名字**递归地定义为由形如 $(\sigma,p)$（$\sigma$ 是名字，$p\in\mathbb P$）的对组成的集合。给定 $G$，名字 $\tau$ 的**解释**为 $\tau_G=\{\sigma_G:\exists p\in G,\ (\sigma,p)\in\tau\}$。令

$$M[G]=\{\tau_G:\tau\in M\text{ 是 }\mathbb P\text{-名字}\}.$$

**定理（脱殊扩张）** $M[G]$ 是 ZFC 的可数传递模型，$M\subseteq M[G]$，$G\in M[G]$，$M[G]$ 与 $M$ 有相同的序数，并且 $M[G]$ 是包含 $M\cup\{G\}$ 的最小的 ZF 传递模型。

**力迫关系。** 定义 $p\Vdash\varphi(\tau_1,\dots,\tau_n)$ 为：对每个包含 $p$ 的 $M$-脱殊滤子 $G$，都有 $M[G]\models\varphi((\tau_1)_G,\dots,(\tau_n)_G)$。

**定理（力迫定理）**

- *真理性*：$M[G]\models\varphi$ 当且仅当存在 $p\in G$ 使 $p\Vdash\varphi$。
- *可定义性*：对每个公式 $\varphi$，关系“$p\Vdash\varphi(\tau_1,\dots,\tau_n)$”在 $M$ 中可定义。

这两条使得 $M[G]$ 中的一切真理都可以在 $M$ 内部通过条件来分析，是整个方法的支柱。

## Cohen 模型：让 CH 失败

取 $\kappa=\omega_2^M$，令 $\mathbb P=\operatorname{Fn}(\kappa\times\omega,2)$ 为从 $\kappa\times\omega$ 到 $\{0,1\}$ 的全体**有限**部分函数，$p\le q\iff p\supseteq q$。

**第一步：添加 $\kappa$ 个实数。** 设 $G$ 是 $M$-脱殊的，$F=\bigcup G$。由稠密性，$F$ 是 $\kappa\times\omega$ 上的全函数；令 $c_\alpha(n)=F(\alpha,n)$。对 $\alpha\ne\beta$，集合 $\{p:\exists n\ p(\alpha,n)\ne p(\beta,n)\}$ 稠密且属于 $M$，所以 $c_\alpha\ne c_\beta$。于是 $M[G]$ 中有 $\kappa$ 个互不相同的实数。

**第二步：基数不塌缩。** 危险在于 $\kappa=\omega_2^M$ 在 $M[G]$ 中可能不再是 $\omega_2$。称 $\mathbb P$ 满足**可数链条件**（ccc），如果它的每个反链（两两不相容的条件组成的集合）都可数。

**引理** $\operatorname{Fn}(I,2)$ 满足 ccc（由 $\Delta$-系统引理）。

**定理** 若 $\mathbb P$ 在 $M$ 中满足 ccc，则 $M$ 与 $M[G]$ 有相同的基数和共尾度。

所以 $\omega_2^{M[G]}=\omega_2^M=\kappa$，$M[G]\models2^{\aleph_0}\ge\aleph_2$，CH 在 $M[G]$ 中失败。

**连续统可以是什么。** 更精细的计数表明：若 $M\models$ GCH，则上述 $M[G]\models2^{\aleph_0}=\aleph_2$。一般地，若 $M\models$ GCH，对 $M$ 中任何共尾度不可数的基数 $\kappa$，用 $\operatorname{Fn}(\kappa\times\omega,2)$ 力迫都得到 $2^{\aleph_0}=\kappa$（Solovay）。ZFC 对 $2^{\aleph_0}$ 的唯一限制来自 König 定理：$\operatorname{cf}(2^{\aleph_0})>\aleph_0$。因此 $2^{\aleph_0}$ 可以是 $\aleph_1,\aleph_2,\aleph_{17},\aleph_{\omega+1}$，但不可能是 $\aleph_\omega$。

**也可以力迫出 CH。** 用从 $\omega_1$ 到实数集的**可数**部分函数作条件。这个偏序是可数闭的，不添加新的实数，也不塌缩 $\omega_1$；脱殊滤子给出从 $\omega_1$ 到全体实数的满射，所以扩张中 CH 成立。

力迫法此后成为集合论的基本工具，用来证明 Suslin 假设、Whitehead 问题等大量命题的独立性。

# 例题

## 例 1：$L$ 的最初几层

求 $|L_n|$（$n=0,1,\dots,5$），并比较 $L_{\omega+1}$ 与 $V_{\omega+1}$。这是否说明 $V\ne L$？

### 解

**有限层。** 归纳证明 $L_n=V_n$：若 $L_n=V_n$ 是有限集，它的任何子集 $\{a_1,\dots,a_k\}$ 都可用公式 $x=a_1\vee\dots\vee x=a_k$ 带参数定义，所以 $\operatorname{Def}(L_n)=\mathcal P(L_n)=V_{n+1}$。于是 $|L_{n+1}|=2^{|L_n|}$：

$$|L_0|=0,\quad|L_1|=1,\quad|L_2|=2,\quad|L_3|=4,\quad|L_4|=16,\quad|L_5|=65536 .$$

**第 $\omega$ 层。** $L_\omega=\bigcup_nL_n=V_\omega$，即全体遗传有限集，可数。

**第 $\omega+1$ 层。** $L_{\omega+1}=\operatorname{Def}(L_\omega)$：公式可数多个，参数取自可数集 $L_\omega$，所以 $L_{\omega+1}$ 可数。而 $V_{\omega+1}=\mathcal P(V_\omega)$ 的基数是 $2^{\aleph_0}$。所以 $L_{\omega+1}\subsetneq V_{\omega+1}$。

**这不说明 $V\ne L$。** $V_\omega$ 的某个子集不在 $L_{\omega+1}$ 中，不等于它不可构造——它可能在更高的层 $L_\alpha$ 才出现。事实上，若 $V=L$，每个 $\omega$ 的子集都出现在某个 $L_\alpha$（$\alpha<\omega_1$）中，而且新的子集会在任意高的可数层上不断出现。$L$ 的层次比 $V$ 的层次“长得慢”，这不妨碍最终长成同一个宇宙。

## 例 2：Cohen 实数是新的

设 $M$ 是 ZFC 的可数传递模型，$\mathbb P=\operatorname{Fn}(\omega,2)$（有限部分函数，$p\le q\iff p\supseteq q$），$G$ 是 $M$-脱殊滤子，$c=\bigcup G$。证明 $c$ 是 $\omega\to\{0,1\}$ 的全函数，且 $c\notin M$。

### 解

**$c$ 是函数。** $G$ 中任意两个条件 $p,q$ 有公共扩张 $r\supseteq p\cup q$，所以 $p,q$ 在公共定义域上取值相同，$\bigcup G$ 是函数。

**$c$ 是全函数。** 对每个 $n\in\omega$，令 $D_n=\{p\in\mathbb P:n\in\operatorname{dom}p\}$。它稠密：任给 $p$，若 $n\notin\operatorname{dom}p$ 就取 $q=p\cup\{(n,0)\}\le p$。$D_n$ 由 $M$ 中的参数定义，属于 $M$。所以 $G\cap D_n\ne\varnothing$，即 $n\in\operatorname{dom}c$。

**$c\notin M$。** 任取 $x\in M$，$x:\omega\to\{0,1\}$。令

$$E_x=\{p\in\mathbb P:\exists n\in\operatorname{dom}p,\ p(n)\ne x(n)\}.$$

$E_x\in M$（因为 $x\in M$）。它稠密：任给 $p$，$\operatorname{dom}p$ 有限，取 $n\notin\operatorname{dom}p$，令 $q=p\cup\{(n,1-x(n))\}$，则 $q\le p$ 且 $q\in E_x$。于是存在 $p\in G\cap E_x$，$c(n)=p(n)\ne x(n)$ 对某个 $n$ 成立，$c\ne x$。

$x$ 是 $M$ 中任意的 $0$-$1$ 序列，所以 $c\notin M$。这个 $c$ 称为 $M$ 上的 **Cohen 实数**。直观地说：$M$ 中每一个具体的实数都被某个“$M$ 看得见的稠密要求”排除掉了，而脱殊性保证 $c$ 满足所有这些要求。

# 易错点

- 把“CH 独立于 ZFC”说成“CH 既不真也不假”或“Cohen 证明了 CH 是假的”。独立性是关于 ZFC 中**可证性**的定理，并且是在“ZFC 一致”的前提下。
- 把力迫序的方向记反。约定 $p\le q$ 表示 $p$ **更强**（信息更多）；对 $\operatorname{Fn}(I,2)$，这意味着 $p\supseteq q$。
- 以为脱殊滤子要与**所有**稠密集相交。只要求与 $M$ 中的稠密集相交；对非平凡的 $\mathbb P$，没有滤子能与全部稠密集（例如 $\mathbb P\setminus G$）相交。也正因为 $M$ 可数，脱殊滤子才存在。
- 认为“添加 $\omega_2^M$ 个新实数”就已经否定了 CH。还必须证明 $\omega_1^M$、$\omega_2^M$ 在 $M[G]$ 中仍是 $\omega_1$、$\omega_2$；这是可数链条件的作用。
- 由 $L_{\omega+1}\ne V_{\omega+1}$ 推断 $V\ne L$。两个分层逐层不同并不意味着并集不同；$V=L$ 与 ZFC 是相对一致的。

# 题库

## [tf] 难度1
Cohen 的力迫法证明了 ZFC $\vdash\neg$CH，即连续统假设在 ZFC 中可以被否证。

= 错

### 解析
Cohen 证明的是：若 ZF 一致，则 ZFC + $\neg$CH 一致，即 ZFC **不能证明** CH。与 Gödel 的结果（ZFC 不能否证 CH）合起来，CH 独立于 ZFC。如果 ZFC $\vdash\neg$CH，那么 Gödel 的模型 $L$ 就给出矛盾。

## [choice] 难度2
关于连续统假设 CH 在 ZFC 中的地位，下列说法正确的是

- (x) 若 ZFC 一致，则 CH 在 ZFC 中既不能被证明，也不能被否证
- ( ) CH 可以在 ZFC 中证明，但证明必须用到选择公理
- ( ) CH 可以在 ZFC 中被否证
- ( ) CH 是否独立于 ZFC 至今仍是未解决的问题

### 解析
Gödel（1938）用可构造宇宙 $L$ 证明 ZFC + CH 相对一致，Cohen（1963）用力迫法证明 ZFC + $\neg$CH 相对一致。这是已经完全证明的定理，不是公开问题。仍在讨论的是另一类问题：是否有令人信服的新公理能够判定 CH。

## [fill] 难度2
可构造分层中，$L_4$ 有 ____ 个元素。

= 16

### 解析
对有限的 $n$ 有 $L_n=V_n$，且 $|V_{n+1}|=2^{|V_n|}$：$|V_0|=0$，$|V_1|=1$，$|V_2|=2$，$|V_3|=4$，$|V_4|=2^4=16$。

## [multi] 难度3
在 ZF + $V=L$ 中可以证明的命题有

- (x) 选择公理
- (x) 广义连续统假设 GCH
- (x) 连续统假设 CH
- ( ) $2^{\aleph_0}=\aleph_2$
- ( ) 存在可测基数

### 解析
Gödel 定理：$V=L$ 蕴含 AC 与 GCH，CH 是 GCH 在 $\aleph_0$ 处的特例。于是 $2^{\aleph_0}=\aleph_1\ne\aleph_2$。可测基数的存在蕴含 $V\ne L$（Scott 定理），所以在 $V=L$ 下不存在可测基数。

## [choice] 难度3
下列基数中，ZFC 可以证明 $2^{\aleph_0}$ **不**等于它的是

- ( ) $\aleph_1$
- ( ) $\aleph_2$
- (x) $\aleph_\omega$
- ( ) $\aleph_{\omega+1}$

### 解析
König 定理给出 $\operatorname{cf}(2^{\aleph_0})>\aleph_0$。而 $\aleph_\omega=\sup_n\aleph_n$ 的共尾度是 $\omega$，所以 $2^{\aleph_0}\ne\aleph_\omega$。其余三个都是正则基数（后继基数），共尾度不可数，力迫法表明 $2^{\aleph_0}$ 等于它们中任何一个都与 ZFC 相对一致。

## [choice] 难度3
在 Cohen 的构造中，用 $\operatorname{Fn}(\omega_2^M\times\omega,2)$ 力迫后，保证 $\omega_2^M$ 在 $M[G]$ 中仍然是 $\omega_2$ 的关键性质是

- (x) 该偏序满足可数链条件，因而保持所有基数
- ( ) 该偏序是可数闭的，因而不添加新的实数
- ( ) $M$ 是可数的
- ( ) $G$ 与 $M$ 中每个稠密集相交

### 解析
ccc 力迫保持基数与共尾度，这正是 $\Delta$-系统引理在证明中的用处。有限条件的 Cohen 偏序**不是**可数闭的（它恰恰要添加新实数）；可数闭性是“力迫出 CH”的那个偏序的性质。$M$ 可数保证脱殊滤子存在，脱殊性保证 $M[G]\models$ ZFC 并给出 $\omega_2^M$ 个不同的实数，但它们都不涉及基数是否塌缩。

## [tf] 难度3
设 $M$ 是 ZFC 的可数传递模型，$\mathbb P\in M$ 中每个条件都有两个不相容的扩张，$G$ 是 $M$-脱殊滤子。则 $G\notin M$。

= 对

### 解析
若 $G\in M$，则 $D=\mathbb P\setminus G\in M$。$D$ 稠密：任给 $p$，取不相容的 $q,r\le p$，滤子中的元素两两相容，所以 $q,r$ 不能都在 $G$ 中，至少一个在 $D$ 中。于是脱殊性要求 $G\cap D\ne\varnothing$，而 $G\cap(\mathbb P\setminus G)=\varnothing$，矛盾。这说明脱殊扩张 $M[G]$ 真正大于 $M$。

## [tf] 难度3
在 Cohen 偏序 $\operatorname{Fn}(\omega,2)$ 中，“$p\le q$（$p$ 比 $q$ 强）”意味着 $p$ 作为函数是 $q$ 的限制，即 $p\subseteq q$。

= 错

### 解析
方向反了。更强的条件携带更多信息：$p\le q\iff p\supseteq q$，即 $p$ 是 $q$ 的扩张。最大元 $\mathbb 1$ 是空函数（不含任何信息）。按这个约定，“稠密”才对应于“任何条件都能进一步扩张到满足某要求”。

## [open] 难度3
设 $M$ 是可数集，$\mathbb P\in M$ 是偏序集，$p_0\in\mathbb P$。证明存在滤子 $G\subseteq\mathbb P$，$p_0\in G$，且 $G$ 与每个属于 $M$ 的稠密集相交。

### 解析
因为 $M$ 可数，属于 $M$ 的 $\mathbb P$ 的稠密子集至多可数个，把它们枚举为 $D_0,D_1,D_2,\dots$（这个枚举是在 $M$ 之外做的）。

**递归构造。** 已有 $p_0$。设 $p_n$ 已定义，由 $D_n$ 的稠密性，存在 $q\le p_n$，$q\in D_n$；取 $p_{n+1}$ 为这样的一个 $q$。得到下降链 $p_0\ge p_1\ge p_2\ge\cdots$，且 $p_{n+1}\in D_n$。

**定义 $G$。** 令 $G=\{q\in\mathbb P:\exists n,\ p_n\le q\}$。

- 向上封闭：若 $q\in G$，$q\le q'$，则 $p_n\le q\le q'$，$q'\in G$。
- 相容性：若 $q,q'\in G$，设 $p_n\le q$，$p_m\le q'$，令 $k=\max(n,m)$，则 $p_k\le p_n\le q$，$p_k\le p_m\le q'$，且 $p_k\in G$。
- $p_0\in G$，$G$ 非空。

所以 $G$ 是滤子。对每个 $n$，$p_{n+1}\in G\cap D_n$，故 $G$ 与 $M$ 中每个稠密集相交。

注意证明完全依赖“稠密集只有可数多个”；对不可数的模型，脱殊滤子一般不存在。

## [open] 难度4
设 $M$ 是 ZFC 的可数传递模型，$G$ 是 $\operatorname{Fn}(\omega_2^M\times\omega,2)$ 的 $M$-脱殊滤子，$F=\bigcup G$，$c_\alpha(n)=F(\alpha,n)$。证明：对任意 $\alpha<\beta<\omega_2^M$，$c_\alpha\ne c_\beta$。并说明为什么仅凭这一点还不能断言 $M[G]\models\neg$CH。

### 解析
**稠密集。** 固定 $\alpha<\beta<\omega_2^M$，令

$$E_{\alpha,\beta}=\{p:\exists n\ \bigl((\alpha,n),(\beta,n)\in\operatorname{dom}p\ \wedge\ p(\alpha,n)\ne p(\beta,n)\bigr)\}.$$

它由 $M$ 中的参数 $\alpha,\beta$ 定义，属于 $M$。它稠密：任给条件 $p$，$\operatorname{dom}p$ 是有限集，取 $n$ 使 $(\alpha,n)$ 与 $(\beta,n)$ 都不在 $\operatorname{dom}p$ 中，令 $q=p\cup\{((\alpha,n),0),((\beta,n),1)\}$，则 $q\le p$ 且 $q\in E_{\alpha,\beta}$。

**应用脱殊性。** 取 $p\in G\cap E_{\alpha,\beta}$，对相应的 $n$ 有 $c_\alpha(n)=p(\alpha,n)\ne p(\beta,n)=c_\beta(n)$，所以 $c_\alpha\ne c_\beta$。于是 $\alpha\mapsto c_\alpha$ 是 $M[G]$ 中从 $\omega_2^M$ 到 $\{0,1\}^\omega$ 的单射。

**为什么还不够。** 上面只说明 $M[G]\models|\omega_2^M|\le2^{\aleph_0}$。要得到 $2^{\aleph_0}\ge\aleph_2$，需要序数 $\omega_2^M$ 在 $M[G]$ 中仍然是第二个不可数基数，即 $\omega_1^{M[G]}=\omega_1^M$ 且 $\omega_2^{M[G]}=\omega_2^M$。扩张中多出来的函数原则上可能把 $\omega_2^M$ 双射到 $\omega_1^M$ 甚至 $\omega$ 上（确实有偏序会这样塌缩基数），那样 $\omega_2^M$ 个实数在 $M[G]$ 看来只是 $\aleph_1$ 个或可数个。排除这种情况的是可数链条件：$\operatorname{Fn}(I,2)$ 满足 ccc，而 ccc 力迫保持所有基数。
