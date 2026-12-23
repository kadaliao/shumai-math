---
id: g-logic-model
summary: 研究一阶理论与其模型的关系：紧致性的应用、Löwenheim–Skolem 定理、超积与量词消去。
---

# 直觉

写下一组一阶公理，本意是描述某一个结构——比如用 Peano 公理描述自然数，用有序域公理加完备性描述实数。模型论的第一个发现是：一阶逻辑做不到这一点。可数语言的一阶理论只要有无限模型，就有每个无限基数的模型；自然数的全部一阶真理仍然有带“无穷大自然数”的非标准模型。一阶语句看不出“有限”与“任意大”的区别，也数不清无穷基数。

这种“表达力的不足”恰恰是模型论的力量所在。紧致性定理让我们凭空造出新结构：给实数添上无穷小，就得到非标准分析；把“对充分大的素数 $p$ 成立”的性质搬到特征 $0$，就得到代数里的转移原理（例如：$\C^n\to\C^n$ 的多项式单射必为满射）。另一方面，对于“驯顺”的理论，量词消去告诉我们可定义集合长什么样：代数闭域里是可构造集，实闭域里是半代数集。模型论于是成为连接逻辑与代数、几何的桥梁。

# 讲解

## 初等等价与初等子结构

固定一阶语言 $L$。$L$-结构 $\mathcal M$ 的**理论** $\operatorname{Th}(\mathcal M)$ 是在 $\mathcal M$ 中成立的全体 $L$-语句。

- $\mathcal M\equiv\mathcal N$（**初等等价**）：$\operatorname{Th}(\mathcal M)=\operatorname{Th}(\mathcal N)$。
- $\mathcal M\preccurlyeq\mathcal N$（**初等子结构**）：$\mathcal M$ 是 $\mathcal N$ 的子结构，且对每个公式 $\varphi(\bar x)$ 和 $\mathcal M$ 中的元组 $\bar a$，有 $\mathcal M\models\varphi(\bar a)\iff\mathcal N\models\varphi(\bar a)$。

同构 $\Rightarrow$ 初等等价，反之不然：$(\Q,<)\equiv(\R,<)$ 但基数不同。初等子结构比“子结构且初等等价”强：$(2\Z,<)\subseteq(\Z,<)$，两者同构，但公式 $\exists x\,(0<x\wedge x<2)$ 带着参数 $0,2$ 在 $\Z$ 中真、在 $2\Z$ 中假。

**定理（Tarski–Vaught 判别法）** 设 $\mathcal M$ 是 $\mathcal N$ 的子结构。$\mathcal M\preccurlyeq\mathcal N$ 当且仅当：对每个公式 $\varphi(x,\bar y)$ 和 $\mathcal M$ 中的 $\bar a$，若 $\mathcal N\models\exists x\,\varphi(x,\bar a)$，则存在 $b\in\mathcal M$ 使 $\mathcal N\models\varphi(b,\bar a)$。

## 紧致性定理的应用

**紧致性定理** 语句集 $T$ 有模型，当且仅当 $T$ 的每个有限子集有模型。

典型用法是“添加新常元，写下无穷多条要求，验证任意有限多条可以同时满足”。

- **有限性不可公理化。** 若 $T$ 有任意大的有限模型，则 $T$ 有无限模型。因此“有限群”“有限域”“有限图”都不是一阶可公理化的类。
- **非标准模型。** 在算术语言中添加常元 $c$，考虑 $\operatorname{Th}(\N)\cup\{c>\underline n:n\in\N\}$（$\underline n$ 为表示 $n$ 的项）。任意有限子集在 $\N$ 中可满足（把 $c$ 解释得足够大），所以整体有模型：一个与 $\N$ 初等等价、却含有“无穷大”元素的结构。
- **特征的转移。** 环的语言中的语句 $\varphi$ 在 $\C$ 中成立，当且仅当对所有充分大的素数 $p$，$\varphi$ 在特征 $p$ 的代数闭域中成立。
- **连通性不可公理化**（见例 1）；“良序”“挠群”“阿基米德有序域”同理。

## Löwenheim–Skolem 定理

**定理（下行）** 设 $\mathcal M$ 是 $L$-结构，$A\subseteq M$。则存在 $\mathcal N\preccurlyeq\mathcal M$ 使 $A\subseteq N$ 且 $|N|\le|A|+|L|+\aleph_0$。

**定理（上行）** 设 $\mathcal M$ 是无限 $L$-结构，$\kappa\ge|M|+|L|$。则存在初等扩张 $\mathcal N\succcurlyeq\mathcal M$ 使 $|N|=\kappa$。

下行定理的证明是取“Skolem 壳”：对每个公式 $\exists x\,\varphi(x,\bar y)$ 用选择公理选定一个见证函数，把 $A$ 在这些函数下封闭，再用 Tarski–Vaught 判别法。上行定理由紧致性（添加 $\kappa$ 个两两不等的新常元）加下行定理得到。

**推论** 可数语言的理论只要有无限模型，就有每个无限基数的模型。所以一阶理论不可能在同构意义下刻画任何无限结构。

**Skolem 佯谬。** 若 ZFC 一致，它有可数模型 $\mathcal M$，而 ZFC 证明“存在不可数集”。并不矛盾：$\mathcal M$ 认为某集合 $x$ 不可数，意思是 $\mathcal M$ **内部**没有从 $\omega$ 到 $x$ 的满射；从外部看 $x$ 只有可数多个元素，但见证这一点的双射不属于 $\mathcal M$。“可数”不是绝对的概念。

## 完全性与范畴性

一致的理论 $T$ 称为**完全**的，如果对每个语句 $\varphi$，$T\models\varphi$ 或 $T\models\neg\varphi$；等价地，$T$ 的任意两个模型初等等价。$T$ 称为 **$\kappa$-范畴**的，如果它的基数为 $\kappa$ 的模型两两同构。

**定理（Łoś–Vaught 判别法）** 设一致的理论 $T$ 没有有限模型，且对某个无限基数 $\kappa\ge|L|$ 是 $\kappa$-范畴的，则 $T$ 完全。

| 理论 | $\aleph_0$-范畴 | 不可数范畴 | 说明 |
| --- | --- | --- | --- |
| 无端点稠密线序 DLO | 是 | 否 | Cantor 的往返论证：可数模型都同构于 $(\Q,<)$ |
| 特征 $p$ 的代数闭域 $\mathrm{ACF}_p$（$p$ 为 $0$ 或素数） | 否 | 是 | 模型由超越次数决定 |
| $\Q$ 上的非零向量空间 | 否 | 是 | 模型由维数决定 |

三者都满足判别法的条件，因而都是完全的。**Morley 定理**：可数语言的理论若对某一个不可数基数范畴，则对所有不可数基数范畴。这是稳定性理论的起点。

## 超积

指标集 $I$ 上的**超滤** $\mathcal U$ 是 $I$ 的一族子集，满足：$I\in\mathcal U$，$\varnothing\notin\mathcal U$；对有限交和超集封闭；对每个 $A\subseteq I$，$A$ 与 $I\setminus A$ 恰有一个属于 $\mathcal U$。形如 $\{A:i_0\in A\}$ 的超滤称为**主超滤**。由 Zorn 引理，任何无限集上都存在**非主超滤**；非主超滤包含所有余有限集。

设 $(\mathcal M_i)_{i\in I}$ 是一族 $L$-结构。在 $\prod_iM_i$ 上定义 $f\sim g\iff\{i:f(i)=g(i)\}\in\mathcal U$，商集上按“在 $\mathcal U$ 中的指标集上成立”解释关系与函数，得到**超积** $\prod_{\mathcal U}\mathcal M_i$。所有 $\mathcal M_i$ 相同时称为**超幂**。

**定理（Łoś）** 对任意公式 $\varphi(x_1,\dots,x_n)$ 和 $f_1,\dots,f_n\in\prod_iM_i$，

$$\prod_{\mathcal U}\mathcal M_i\models\varphi([f_1],\dots,[f_n])\iff\{i\in I:\mathcal M_i\models\varphi(f_1(i),\dots,f_n(i))\}\in\mathcal U .$$

证明对公式的构造归纳：否定用到“$A$ 与补集恰有一个在 $\mathcal U$ 中”，存在量词用到选择公理。

- 超幂 $\mathcal M^I/\mathcal U$ 是 $\mathcal M$ 的初等扩张（对角嵌入是初等的）。$\R^{\N}/\mathcal U$（$\mathcal U$ 非主）就是超实数域，$[(1,\frac12,\frac13,\dots)]$ 是一个正无穷小。
- 超积给出紧致性定理的一个不经过形式证明的直接证法：取 $I$ 为 $T$ 的全体有限子集，$\mathcal M_\Delta\models\Delta$，选取包含所有 $\{\Delta:\varphi\in\Delta\}$ 的超滤。

## 量词消去

**定义** 理论 $T$ 有**量词消去**，如果每个公式 $\varphi(\bar x)$ 都在 $T$ 下等价于一个无量词公式 $\psi(\bar x)$，即 $T\models\forall\bar x\,(\varphi\leftrightarrow\psi)$。（约定恒真 $\top$ 与恒假 $\bot$ 也算无量词公式；语言里没有常元时，语句的量词消去要用到它们。）

只需对形如 $\exists x\,(\theta_1\wedge\dots\wedge\theta_m)$（$\theta_i$ 为原子公式或其否定）的公式验证。

- **DLO**（语言 $\{<\}$）有量词消去。
- **代数闭域 ACF**（环的语言）有量词消去（Tarski）。几何意义是 Chevalley 定理：可构造集在多项式映射下的像仍可构造。推论：一元可定义集只能是有限集或余有限集。
- **实闭域 RCF**（有序环的语言 $\{+,-,\cdot,0,1,<\}$）有量词消去（Tarski–Seidenberg）。可定义集恰是半代数集；一元可定义集是有限个点与区间的并。若去掉 $<$，量词消去不成立：$\exists y\,(y^2=x)$ 定义了 $[0,\infty)$，而环语言的无量词公式在 $\R$ 中只能定义有限或余有限的一元集。
- **Presburger 算术** $\operatorname{Th}(\Z,+,<,0,1)$ 在添加“模 $n$ 同余”谓词后有量词消去，因而可判定。

量词消去的收获：可定义集有清晰的描述；常常立刻推出理论的完全性与可判定性。与之对照，$\operatorname{Th}(\N,+,\cdot)$ 不可判定，其可定义集极其复杂。

# 例题

## 例 1：连通性不是一阶可公理化的

证明：在图的语言 $\{E\}$ 中，不存在语句集 $T$ 使得 $T$ 的模型恰好是全体连通图。

### 解

假设这样的 $T$ 存在。在语言中添加两个新常元 $a,b$，对每个 $n\ge1$ 令 $\varphi_n$ 为语句“不存在从 $a$ 到 $b$ 的长度不超过 $n$ 的途径”：

$$\varphi_n:\quad a\ne b\ \wedge\ \neg\exists x_1\cdots\exists x_{n-1}\,\bigvee_{k=1}^{n}\bigl(E(a,x_1)\wedge E(x_1,x_2)\wedge\dots\wedge E(x_{k-1},b)\bigr)$$

（第 $k$ 个析取项表达“有长为 $k$ 的途径”，$k=1$ 时就是 $E(a,b)$）。令 $T'=T\cup\{\varphi_n:n\ge1\}$。

**有限可满足。** $T'$ 的任一有限子集只涉及有限多个 $\varphi_n$，设其中最大的下标为 $N$。取一条足够长的路（它是连通图，满足 $T$），把 $a,b$ 解释为距离大于 $N$ 的两个顶点，就满足这个有限子集。

**用紧致性。** 于是 $T'$ 有模型 $\mathcal G$。它满足 $T$，按假设是连通图；但它满足所有 $\varphi_n$，$a$ 与 $b$ 之间没有任何有限长度的途径，即它们不在同一连通分支中。矛盾。

这个论证的模式（添加常元，表达“越来越远”）同样说明“每个元素有有限阶”“序是良序”等性质都不可一阶公理化。

## 例 2：DLO 中的量词消去

在无端点稠密线序的理论 DLO 中，把公式 $\exists x\,(a<x\wedge x<b\wedge x<c\wedge x\ne d)$ 化为等价的无量词公式。

### 解

**去掉不等式 $x\ne d$。** 在线序中 $x\ne d\iff(x<d\vee d<x)$，把合取对析取分配后，原公式等价于两个存在公式的析取；也可以直接论证：只要开区间 $\bigl(a,\min(b,c)\bigr)$ 非空，由稠密性它含无穷多个点，总能避开 $d$。所以 $x\ne d$ 这个条件可以直接删去。

**处理上下界。** 剩下 $\exists x\,(a<x\wedge x<b\wedge x<c)$。若 $a<b$ 且 $a<c$，令 $m=\min(b,c)$，则 $a<m$，由稠密性存在 $x$ 使 $a<x<m$。反之，若这样的 $x$ 存在，由传递性 $a<b$、$a<c$。所以

$$\mathrm{DLO}\models\exists x\,(a<x\wedge x<b\wedge x<c\wedge x\ne d)\ \leftrightarrow\ (a<b\wedge a<c).$$

**一般规律。** $\exists x\bigl(\bigwedge_ia_i<x\wedge\bigwedge_jx<b_j\bigr)$ 等价于 $\bigwedge_{i,j}a_i<b_j$；当没有下界或没有上界时，用“无端点”得到恒真。含 $x=t$ 的合取项则直接把 $x$ 代换成 $t$。这就完成了 DLO 的量词消去。

## 例 3：有限域的超积

设 $\mathcal U$ 是全体素数集合上的非主超滤，$K=\prod_{\mathcal U}\F_p$。证明 $K$ 是特征 $0$ 的域，并判断“每个元素都是平方”在 $K$ 中是否成立。

### 解

**是域。** 域的公理是有限多条一阶语句，在每个 $\F_p$ 中成立；成立的指标集是全集，属于 $\mathcal U$。由 Łoś 定理它们在 $K$ 中成立。

**特征为 $0$。** 对固定的素数 $q$，令 $\chi_q$ 为语句 $\underbrace{1+\dots+1}_{q}=0$。它在 $\F_p$ 中成立当且仅当 $p=q$，成立的指标集 $\{q\}$ 是有限集。非主超滤包含所有余有限集，所以 $\{q\}\notin\mathcal U$，由 Łoś 定理 $K\models\neg\chi_q$。这对每个素数 $q$ 成立，故 $K$ 的特征为 $0$。

**平方。** 语句 $\forall x\exists y\,(y^2=x)$ 在 $\F_p$ 中成立当且仅当平方映射是满射，即 $p=2$（$p$ 为奇素数时恰有一半的非零元是平方）。成立的指标集 $\{2\}$ 不属于 $\mathcal U$，所以在 $K$ 中不成立：$K$ 中有非平方元。

$K$ 是一个无限域，却满足一切“对几乎所有有限域成立”的一阶语句——这类域称为伪有限域。

# 易错点

- 把初等等价当成同构。$(\Q,<)$ 与 $(\R,<)$ 初等等价而不同构；一阶理论至多把模型确定到初等等价。
- 把“子结构且初等等价”当成初等子结构。$(2\Z,<)\subseteq(\Z,<)$ 是反例；初等子结构要求带参数的公式在两边真值一致。
- 用紧致性时忘记验证“任意有限子集可满足”，或者忘记最后得到的模型是在**扩充后的语言**里，需要取约化才回到原语言。
- 把 Skolem 佯谬理解为矛盾。“不可数”是相对于模型而言的：可数模型内部缺少见证可数性的双射。
- 认为量词消去是理论本身的性质而与语言无关。实闭域在有序环的语言中有量词消去，在纯环语言中没有；往语言里添加可定义的谓词可以“制造”量词消去。
- 认为主超滤上的超积有新内容。主超滤 $\{A:i_0\in A\}$ 上的超积同构于 $\mathcal M_{i_0}$；有意思的现象都来自非主超滤。

# 题库

## [tf] 难度2
在群的语言中，存在一个一阶语句集 $T$，使得 $T$ 的模型恰好是全体有限群。

= 错

### 解析
假设存在。对每个 $n$ 令 $\lambda_n$ 为“至少有 $n$ 个不同的元素”。$T\cup\{\lambda_n:n\ge1\}$ 的任意有限子集被足够大的有限群（如 $\Z_N$）满足，由紧致性整体有模型，这是 $T$ 的一个无限模型，矛盾。一般地，有任意大有限模型的理论必有无限模型。

## [choice] 难度2
下列理论中，$\aleph_0$-范畴的（即可数无限模型在同构意义下唯一）是

- (x) 无端点稠密线序的理论 DLO
- ( ) 特征 $0$ 的代数闭域的理论 $\mathrm{ACF}_0$
- ( ) 自然数的完全理论 $\operatorname{Th}(\N,+,\cdot)$
- ( ) 特征 $0$ 的域的理论

### 解析
Cantor 的往返论证表明任何可数的无端点稠密线序都同构于 $(\Q,<)$。$\mathrm{ACF}_0$ 的可数模型按超越次数 $0,1,2,\dots,\aleph_0$ 分成可数无穷多个同构类（它是不可数范畴的）。$\operatorname{Th}(\N,+,\cdot)$ 有可数的非标准模型（事实上有 $2^{\aleph_0}$ 个互不同构的可数模型）。特征 $0$ 的域的理论连完全都不是，$\Q$ 与 $\Q(\sqrt2)$ 就不同构也不初等等价。

## [choice] 难度3
在实闭域的理论 RCF（有序环的语言）中，公式 $\exists y\,(y^2+ay+b=0)$ 等价于无量词公式

- (x) $a^2-4b\ge0$
- ( ) $a^2-4b>0$
- ( ) $b\le0$
- ( ) $a=a$（恒真）

### 解析
在实闭域中，非负元都有平方根，配方 $\bigl(y+\frac a2\bigr)^2=\frac{a^2-4b}{4}$ 表明方程有解当且仅当判别式 $a^2-4b\ge0$（$\ge$ 可用 $<$ 的否定表达）。严格大于漏掉了重根；$b\le0$ 只是充分条件；“恒真”是代数闭域 ACF 中的答案，因为那里每个非常数多项式都有根。

## [tf] 难度3
设 $\mathcal U$ 是全体素数集合上的非主超滤，则超积 $\prod_{\mathcal U}\F_p$ 是特征 $0$ 的域。

= 对

### 解析
域公理在每个 $\F_p$ 中成立，由 Łoś 定理在超积中成立。对每个素数 $q$，语句“$q\cdot1=0$”只在指标 $p=q$ 处成立，单点集不属于非主超滤，所以超积中 $q\cdot1\ne0$。特征不是任何素数，故为 $0$。（若 $\mathcal U$ 是由素数 $p_0$ 生成的主超滤，超积就同构于 $\F_{p_0}$，结论不成立——“非主”是必需的。）

## [choice] 难度3
设 ZFC 一致，$\mathcal M$ 是 ZFC 的一个可数模型。$\mathcal M$ 满足语句“实数集不可数”。对此现象的正确解释是

- (x) $\mathcal M$ 内部不存在从它的 $\omega$ 到它的实数集的满射；这样的映射在 $\mathcal M$ 之外存在，但不是 $\mathcal M$ 的元素
- ( ) 这说明 ZFC 是不一致的
- ( ) Löwenheim–Skolem 定理不适用于 ZFC，因为 ZFC 有无穷多条公理
- ( ) $\mathcal M$ 中的“实数集”从外部看是有限集

### 解析
这是 Skolem 佯谬。“$x$ 不可数”是说“不存在从 $\omega$ 到 $x$ 的满射”，而量词只管 $\mathcal M$ 的元素。外部的枚举不在 $\mathcal M$ 中，所以不矛盾。Löwenheim–Skolem 定理对任何可数语言的理论都适用，与公理条数无关；$\mathcal M$ 的实数集从外部看是可数无限的，不是有限的。

## [multi] 难度3
下列说法正确的有

- (x) 可数语言的理论若有无限模型，则有可数无限模型
- (x) 有序域 $(\R,+,\cdot,<)$ 有可数的初等子结构
- ( ) 若 $\mathcal M\equiv\mathcal N$，则 $\mathcal M\cong\mathcal N$
- (x) $(\R,+,\cdot,<)$ 有含无穷大元素的初等扩张
- ( ) Peano 算术 PA 的可数模型都同构于 $(\N,+,\cdot)$

### 解析
“有可数无限模型”和“$\R$ 有可数的初等子结构”都来自下行 Löwenheim–Skolem 定理（取 $A$ 为模型的任一可数无限子集）。含无穷大元素的初等扩张：对 $\R$ 的带参数的完全理论用紧致性，添加常元 $c$ 与公理 $c>\underline n$，或取非主超幂 $\R^{\N}/\mathcal U$。初等等价推不出同构：$(\Q,<)\equiv(\R,<)$ 但不同构。PA 的可数模型不唯一：由紧致性与下行 Löwenheim–Skolem，PA 有可数的非标准模型。

## [fill] 难度4
DLO 有量词消去。在 DLO 下互不等价的、自由变元只含 $x,y$ 的公式 $\varphi(x,y)$ 共有 ____ 个等价类（含恒真与恒假）。

= 8

### 解析
由量词消去，每个 $\varphi(x,y)$ 等价于原子公式 $x<y$、$y<x$、$x=y$ 的布尔组合（$x<x$ 恒假，$x=x$ 恒真）。在任何线序中这三者恰有一个成立，它们把 $M^2$ 分成三块，而且每一块在 DLO 的模型中都非空。无量词公式定义的集合正是这三块中若干块的并，所以共有 $2^3=8$ 个等价类：恒假、$x<y$、$x=y$、$y<x$、$x\le y$、$x\ne y$、$y\le x$、恒真。

## [open] 难度3
用紧致性定理证明：若理论 $T$ 对每个正整数 $n$ 都有元素个数不少于 $n$ 的有限模型，则 $T$ 有无限模型。

### 解析
对每个 $n\ge2$，令 $\lambda_n$ 为语句

$$\exists x_1\cdots\exists x_n\bigwedge_{1\le i<j\le n}x_i\ne x_j ,$$

它表达“论域中至少有 $n$ 个元素”。令 $T'=T\cup\{\lambda_n:n\ge2\}$。

**有限可满足。** 设 $\Delta\subseteq T'$ 有限，其中出现的 $\lambda_n$ 的最大下标为 $N$（若没有出现则任取）。由假设，$T$ 有一个至少含 $N$ 个元素的模型 $\mathcal M$。$\mathcal M\models T$，且对所有 $n\le N$ 有 $\mathcal M\models\lambda_n$，所以 $\mathcal M\models\Delta$。

**紧致性。** 于是 $T'$ 有模型 $\mathcal N$。$\mathcal N\models T$，并且对每个 $n$ 满足 $\lambda_n$，即至少有 $n$ 个元素。所以 $\mathcal N$ 是 $T$ 的无限模型。

推论：不存在一阶语句集恰好刻画“有限”——否则把它加到任何具有任意大有限模型的理论（如群论）上就得到矛盾。

## [open] 难度4
证明 Łoś–Vaught 判别法：设 $L$ 是可数语言，一致的 $L$-理论 $T$ 没有有限模型，且对某个无限基数 $\kappa$ 是 $\kappa$-范畴的，则 $T$ 是完全的。

### 解析
反证。假设 $T$ 不完全，则存在语句 $\varphi$ 使 $T\not\models\varphi$ 且 $T\not\models\neg\varphi$。于是 $T\cup\{\neg\varphi\}$ 与 $T\cup\{\varphi\}$ 都有模型，分别记为 $\mathcal M_1,\mathcal M_2$。因为 $T$ 没有有限模型，它们都是无限的。

**调整基数。** 对 $i=1,2$，构造 $\mathcal N_i\equiv\mathcal M_i$ 且 $|N_i|=\kappa$：

- 若 $|M_i|\le\kappa$，由上行 Löwenheim–Skolem 定理（$\kappa\ge|M_i|+|L|$），存在初等扩张 $\mathcal N_i\succcurlyeq\mathcal M_i$，$|N_i|=\kappa$；
- 若 $|M_i|>\kappa$，取 $A\subseteq M_i$，$|A|=\kappa$，由下行定理存在 $\mathcal N_i\preccurlyeq\mathcal M_i$ 包含 $A$ 且 $|N_i|\le\kappa+|L|+\aleph_0=\kappa$，从而 $|N_i|=\kappa$。

初等子结构与初等扩张都保持所有语句，所以 $\mathcal N_1\models T\cup\{\neg\varphi\}$，$\mathcal N_2\models T\cup\{\varphi\}$。

**用范畴性。** $\mathcal N_1,\mathcal N_2$ 都是 $T$ 的基数为 $\kappa$ 的模型，由 $\kappa$-范畴性 $\mathcal N_1\cong\mathcal N_2$，同构的结构满足相同的语句。但 $\mathcal N_1\models\neg\varphi$ 而 $\mathcal N_2\models\varphi$，矛盾。所以 $T$ 完全。

“没有有限模型”不可少：只含等号的空语言中的空理论，模型就是任意非空集合，每个基数下恰有一个同构类，所以对所有 $\kappa$ 范畴；但它有有限模型，并且不完全——语句“至少有两个元素”在单点集中假、在其他模型中真。
