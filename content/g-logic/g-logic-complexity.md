---
id: g-logic-complexity
summary: 按时间、空间资源给问题分类：P、NP、归约与 NP 完全性，以及 Cook–Levin 定理。
---

# 直觉

可计算性理论问的是“能不能算”；复杂性理论问的是“算得起吗”。一个需要 $2^n$ 步的算法，对 $n=100$ 的输入要走约 $10^{30}$ 步，每秒运算 $10^{18}$ 次的超级计算机也要算大约四万年——它在原则上可计算，在现实中等于不可计算。于是人们把“多项式时间”当作“可行”的数学定义，这就是类 P。

有成千上万的实际问题——排课表、装箱、布线、给地图三染色、判断布尔公式能否满足——共有一个特点：给你一个答案，**验证**它很容易；但要**找到**答案，没有人知道多项式时间的办法。这类“易验证”的问题构成类 NP。找答案真的比验证答案难吗？这就是 P 与 NP 问题。

Cook 和 Levin 在 1970 年代初发现了一件惊人的事：NP 中存在“最难的问题”。布尔可满足性问题 SAT 就是一个——NP 中任何问题都可以高效地翻译成 SAT。此后人们发现上千个自然的问题都与 SAT 等价。它们要么全都有多项式时间算法，要么全都没有；半个世纪过去，没有人能确定是哪一种。

# 讲解

## 资源与复杂性类

判定问题等同于语言 $L\subseteq\{0,1\}^*$。称图灵机 $M$ 在时间 $T(n)$ 内判定 $L$，如果对每个长度为 $n$ 的输入，$M$ 在至多 $T(n)$ 步内停机并正确回答。$\mathrm{TIME}(T(n))$ 是能在 $O(T(n))$ 时间内判定的语言类；$\mathrm{SPACE}(S(n))$ 类似地限制工作带用掉的格数；$\mathrm{NTIME}$、$\mathrm{NSPACE}$ 是非确定型图灵机的对应类。

$$\mathrm P=\bigcup_k\mathrm{TIME}(n^k),\qquad\mathrm{EXP}=\bigcup_k\mathrm{TIME}(2^{n^k}),\qquad\mathrm{PSPACE}=\bigcup_k\mathrm{SPACE}(n^k),$$

$$\mathrm L=\mathrm{SPACE}(\log n),\qquad\mathrm{NL}=\mathrm{NSPACE}(\log n).$$

**定义（NP）** $L\in\mathrm{NP}$，如果存在多项式 $p$ 和多项式时间的**验证器** $V$，使得对所有 $x$，

$$x\in L\iff\exists w\ \bigl(|w|\le p(|x|)\ \wedge\ V(x,w)=1\bigr).$$

$w$ 称为**证书**。等价地，$\mathrm{NP}=\bigcup_k\mathrm{NTIME}(n^k)$：非确定型机器“猜出”证书再验证。$\mathrm{coNP}$ 是补集属于 NP 的语言类（“不属于”有短证书）。

| 问题 | 所在的类 | 证书 / 算法 |
| --- | --- | --- |
| 图中 $s$ 到 $t$ 是否有路 | P | 广度优先搜索 |
| 图是否可 $2$-染色 | P | 搜索并交替染色 |
| 整数是否为素数 | P | AKS 算法 |
| 布尔公式是否可满足（SAT） | NP | 一个满足赋值 |
| 图是否有 Hamilton 圈 | NP | 圈本身 |
| 公式是否为重言式 | coNP | 反例是一个使它为假的赋值 |

“多项式时间”的定义对合理的确定型计算模型是稳健的：单带、多带图灵机与随机存取机之间的模拟只有多项式的开销。

## 已证明的关系

$$\mathrm L\subseteq\mathrm{NL}\subseteq\mathrm P\subseteq\mathrm{NP}\subseteq\mathrm{PSPACE}\subseteq\mathrm{EXP}.$$

- $\mathrm{NP}\subseteq\mathrm{PSPACE}$：逐个枚举证书，空间可以重复使用。$\mathrm{PSPACE}\subseteq\mathrm{EXP}$：使用多项式空间的机器只有 $2^{n^{O(1)}}$ 种格局。
- **层次定理**（对角线法）：给更多的时间（空间）确实能判定更多的语言。时间层次定理推出 $\mathrm P\subsetneq\mathrm{EXP}$；空间层次定理推出 $\mathrm L\subsetneq\mathrm{PSPACE}$，再结合下面的 Savitch 定理（$\mathrm{NL}\subseteq\mathrm{SPACE}(\log^2n)$）还得到 $\mathrm{NL}\subsetneq\mathrm{PSPACE}$。
- **Savitch 定理**：对 $s(n)\ge\log n$，$\mathrm{NSPACE}(s(n))\subseteq\mathrm{SPACE}(s(n)^2)$。因此 $\mathrm{PSPACE}=\mathrm{NPSPACE}$：非确定性对多项式空间没有帮助。
- **Immerman–Szelepcsényi 定理**：$\mathrm{NL}=\mathrm{coNL}$。

由 $\mathrm P\ne\mathrm{EXP}$，链 $\mathrm P\subseteq\mathrm{NP}\subseteq\mathrm{PSPACE}\subseteq\mathrm{EXP}$ 中至少有一个包含是真包含，但**没有一个**被证明是真包含。$\mathrm P$ 与 $\mathrm{NP}$、$\mathrm{NP}$ 与 $\mathrm{coNP}$、$\mathrm P$ 与 $\mathrm{PSPACE}$、$\mathrm L$ 与 $\mathrm{NL}$ 是否相等，都是公开问题。

## 归约与 NP 完全性

**定义** 语言 $A$ **多项式时间（多一）归约**到 $B$，记作 $A\le_pB$，如果存在多项式时间可计算的函数 $f$ 使得对所有 $x$：$x\in A\iff f(x)\in B$。

直观上“$A$ 不比 $B$ 难”。归约是传递的；若 $A\le_pB$ 且 $B\in\mathrm P$，则 $A\in\mathrm P$。

**定义** $B$ 是 **NP 困难**的，如果每个 $A\in\mathrm{NP}$ 都有 $A\le_pB$；$B$ 是 **NP 完全**的，如果 $B\in\mathrm{NP}$ 且 $B$ 是 NP 困难的。

**命题** 若某个 NP 完全问题属于 P，则 $\mathrm P=\mathrm{NP}$。若 $A$ 是 NP 困难的且 $A\le_pB$，则 $B$ 也是 NP 困难的。

所以证明新问题 $B$ 是 NP 完全的标准步骤是：(1) 说明 $B\in\mathrm{NP}$；(2) 选一个**已知的** NP 完全问题 $A$，构造归约 $A\le_pB$。方向千万不能反。

## Cook–Levin 定理

**定理（Cook 1971；Levin 1973）** SAT 是 NP 完全的。

**证明梗概。** SAT $\in$ NP 是显然的。设 $L\in\mathrm{NP}$，验证器 $V$ 在输入 $(x,w)$ 上运行至多 $T=n^k$ 步。$V$ 的一次计算可以记录成一张 $T\times T$ 量级的**表格**：第 $i$ 行是第 $i$ 步时的格局（带内容、读写头位置与状态）。对每个格子 $(i,j)$ 和每个可能的符号 $s$ 引入布尔变量 $y_{i,j,s}$，表示“格子 $(i,j)$ 中是 $s$”。给定 $x$，写出公式

$$\varphi_x=\varphi_{\text{格子}}\wedge\varphi_{\text{初始}}\wedge\varphi_{\text{转移}}\wedge\varphi_{\text{接受}},$$

四部分分别表达：每个格子恰有一个符号；第一行是以 $x$ 开头的初始格局（证书 $w$ 的位置不加限制）；每个 $2\times3$ 的小窗口都符合 $V$ 的转移规则；表格中出现接受状态。$\varphi_x$ 的大小是 $O(T^2)$，可在多项式时间内写出，并且

$$\varphi_x\text{ 可满足}\iff\exists w\ V(x,w)=1\iff x\in L .$$

关键在于**计算是局部的**：一行格局是否正确地演化到下一行，只需逐个检查常数大小的窗口，所以“存在一个接受计算”可以写成许多小的局部约束的合取。

**从 SAT 出发。** 把长子句用新变量拆开可得 $\mathrm{SAT}\le_p3\mathrm{SAT}$。Karp（1972）由此出发证明了 21 个经典问题的 NP 完全性，如今已知的有上千个：

$$3\mathrm{SAT}\le_p\text{独立集}\le_p\text{顶点覆盖},\ \text{团};\qquad3\mathrm{SAT}\le_p3\text{-染色},\ \text{Hamilton 圈},\ \text{子集和}.$$

“容易”与“困难”的分界常常微妙：$2$SAT、$2$-染色、Euler 回路、二部图匹配、最短路、线性规划在 P 中；$3$SAT、$3$-染色、Hamilton 圈、三维匹配、最长路、整数规划是 NP 完全的。

## P 与 NP 问题的现状

- **$\mathrm P\ne\mathrm{NP}$ 是被普遍相信的猜想，至今未被证明。** 它是 Clay 数学研究所的千禧年问题之一。
- **Ladner 定理**：若 $\mathrm P\ne\mathrm{NP}$，则 NP 中存在既不属于 P 也不是 NP 完全的问题。候选者有整数分解与图同构（Babai 证明了图同构有拟多项式时间算法）。
- 若 $\mathrm{NP}\ne\mathrm{coNP}$，则 $\mathrm P\ne\mathrm{NP}$（因为 P 对补封闭）。若某个 NP 完全问题属于 coNP，则 $\mathrm{NP}=\mathrm{coNP}$。
- **证明的障碍。** Baker–Gill–Solovay 定理：存在谕示 $A,B$ 使 $\mathrm P^A=\mathrm{NP}^A$ 而 $\mathrm P^B\ne\mathrm{NP}^B$。所以任何“相对化”的论证（包括单纯的对角线法和模拟）都不可能解决 P 与 NP 问题。此外还有“自然证明”障碍和“代数化”障碍。
- 多项式空间也有完全问题：带量词的布尔公式的真值问题 TQBF 是 PSPACE 完全的。

# 例题

## 例 1：把 3SAT 归约到独立集

独立集问题：给定图 $G$ 和整数 $k$，$G$ 是否有 $k$ 个两两不相邻的顶点？证明 $3\mathrm{SAT}\le_p$ 独立集，并对公式

$$\varphi=(x_1\vee x_2\vee\neg x_3)\wedge(\neg x_1\vee x_2\vee x_3)\wedge(\neg x_1\vee\neg x_2\vee\neg x_3)$$

写出归约的结果。

### 解

**构造。** 设 $\varphi$ 有 $m$ 个子句，每个子句 $3$ 个文字。为每个子句的每个文字造一个顶点，共 $3m$ 个。连两类边：

- *子句边*：同一子句的三个顶点两两相连（一个三角形）；
- *冲突边*：分属不同子句的两个顶点，若它们的文字互为否定（$x_i$ 与 $\neg x_i$），则相连。

令 $k=m$。构造显然是多项式时间的。

**正确性。** ($\Rightarrow$) 若 $\varphi$ 有满足赋值，在每个子句中选一个为真的文字，对应的 $m$ 个顶点分属不同三角形，且不会既选 $x_i$ 又选 $\neg x_i$，所以两两不相邻。($\Leftarrow$) 若有 $m$ 个顶点的独立集，每个三角形至多贡献一个，故恰好每个三角形一个；令被选中的文字为真（冲突边保证不矛盾，未涉及的变量任意赋值），每个子句都有一个真文字。

**具体例子。** $m=3$，图有 $9$ 个顶点，$k=3$。子句边 $3\times3=9$ 条。冲突边：$x_1$（子句 1）与两个 $\neg x_1$（子句 2、3）；$x_2$（子句 1、2）分别与 $\neg x_2$（子句 3）；$x_3$（子句 2）与两个 $\neg x_3$（子句 1、3）；共 $2+2+2=6$ 条。总共 $15$ 条边。

赋值 $x_1=\text{假},x_2=\text{真},x_3=\text{假}$ 满足 $\varphi$，对应的独立集可取：子句 1 的 $x_2$、子句 2 的 $\neg x_1$、子句 3 的 $\neg x_3$。这三个文字两两不互为否定，确实是独立集。

## 例 2：把长子句拆成 3 个文字的子句

把子句 $C=(a\vee b\vee c\vee d\vee e)$ 改写成一组各含 $3$ 个文字的子句，使得两者“同可满足”。

### 解

引入新变量 $y_1,y_2$，令

$$C'=(a\vee b\vee y_1)\wedge(\neg y_1\vee c\vee y_2)\wedge(\neg y_2\vee d\vee e).$$

**若某赋值满足 $C$**，设为真的文字是第一个子句中的（$a$ 或 $b$），取 $y_1=y_2=\text{假}$；是 $c$，取 $y_1=\text{真},y_2=\text{假}$；是 $d$ 或 $e$，取 $y_1=y_2=\text{真}$。逐个检查，三个子句都被满足。

**若某赋值满足 $C'$**，假设 $a,b,c,d,e$ 全假。第一个子句迫使 $y_1$ 真，第二个子句迫使 $y_2$ 真，第三个子句变成 $\neg y_2$，为假。矛盾。所以 $a,\dots,e$ 中至少一个为真，$C$ 被满足。

一般地，含 $k\ge4$ 个文字的子句被替换为 $k-2$ 个三文字子句，用 $k-3$ 个新变量。对公式中每个长子句各用一套新变量，就得到多项式时间的归约 $\mathrm{SAT}\le_p3\mathrm{SAT}$（若输入是一般的布尔公式，先给每个子公式引入一个新变量，化成同可满足的合取范式；直接用分配律展开，长度可能指数增长。少于 $3$ 个文字的子句可以重复文字补足）。注意 $C$ 与 $C'$ 并不逻辑等价（变量集都不同），归约只需要保持“是否可满足”。

## 例 3：为什么 NP 包含于 EXP

设 $L\in\mathrm{NP}$，验证器运行时间为 $n^k$，证书长度至多 $n^c$。给出判定 $L$ 的确定型算法并估计时间。

### 解

算法：对输入 $x$（$|x|=n$），依次枚举所有长度不超过 $n^c$ 的二进制串 $w$，对每个 $w$ 运行 $V(x,w)$；只要有一次接受就接受，全部拒绝则拒绝。

正确性直接来自 NP 的定义。候选证书共 $\sum_{i\le n^c}2^i<2^{n^c+1}$ 个，每个验证用时 $n^k$，总时间

$$2^{n^c+1}\cdot n^k=2^{O(n^c)},$$

所以 $L\in\mathrm{TIME}(2^{n^{c+1}})\subseteq\mathrm{EXP}$。

同一个算法只需要多项式空间（存放当前的 $w$ 和一次验证的工作区，验证完就擦掉重用），这就是 $\mathrm{NP}\subseteq\mathrm{PSPACE}$。P 与 NP 问题问的正是：这种穷举能否被本质上更聪明的方法取代。

# 易错点

- 把 NP 读成“非多项式”（non-polynomial）。NP 是“非确定型多项式时间”（nondeterministic polynomial），$\mathrm P\subseteq\mathrm{NP}$；NP 中的问题是“易验证”的，并不都是难的。
- 把归约的方向弄反。要证明 $B$ 难，应把已知的难问题 $A$ 归约**到** $B$。把 $B$ 归约到 SAT 只说明 $B\in\mathrm{NP}$ 一类的“上界”。
- 把“NP 困难”与“NP 完全”混为一谈。NP 困难的问题不必在 NP 中（停机问题是 NP 困难的，但不可判定）。
- 把“普遍相信”说成“已经证明”。$\mathrm P\ne\mathrm{NP}$、$\mathrm{NP}\ne\mathrm{coNP}$ 都未被证明；在 $\mathrm L\subseteq\mathrm{NL}\subseteq\mathrm P\subseteq\mathrm{NP}\subseteq\mathrm{PSPACE}\subseteq\mathrm{EXP}$ 这条链上，已证明的分离都来自层次定理（如 $\mathrm P\ne\mathrm{EXP}$）。
- 认为 NP 完全意味着“所有实例都难”或“需要指数时间”。NP 完全性是最坏情形的相对难度；它说的是“若有多项式时间算法则 $\mathrm P=\mathrm{NP}$”，并不是指数下界的证明。“3SAT 没有 $2^{o(n)}$ 时间的算法”（$n$ 为变量个数）是一个更强的假设，称为指数时间假设 ETH。2026 年 10 月，OpenAI 与 Anthropic 各自公布了声称否定 ETH 的证明（3SAT 的 $2^{o(n)}$ 时间算法），并附 Lean 形式化；截至 2026 年 12 月它们尚未经过同行评议。这类算法仍远慢于多项式时间，即使成立也推不出 $\mathrm P=\mathrm{NP}$，不影响 NP 完全性理论。

# 题库

## [tf] 难度1
NP 是“non-polynomial”的缩写，指那些不能在多项式时间内求解的问题。

= 错

### 解析
NP 是 nondeterministic polynomial time：解可以在多项式时间内**验证**的判定问题。$\mathrm P\subseteq\mathrm{NP}$，例如“图是否连通”既在 P 中也在 NP 中。NP 中是否存在不能在多项式时间内求解的问题，正是未解决的 P 与 NP 问题。

## [tf] 难度2
如果某一个 NP 完全问题有多项式时间算法，那么 $\mathrm P=\mathrm{NP}$。

= 对

### 解析
设 $B$ 是 NP 完全的且 $B\in\mathrm P$。任取 $A\in\mathrm{NP}$，由 NP 困难性 $A\le_pB$；先计算归约 $f(x)$ 再运行 $B$ 的算法，就在多项式时间内判定了 $A$。所以 $\mathrm{NP}\subseteq\mathrm P$，结合 $\mathrm P\subseteq\mathrm{NP}$ 得相等。

## [choice] 难度2
要证明一个新问题 $X$ 是 NP 困难的，正确的做法是

- (x) 把一个已知的 NP 完全问题多项式时间归约到 $X$
- ( ) 把 $X$ 多项式时间归约到一个已知的 NP 完全问题
- ( ) 证明 $X$ 的解可以在多项式时间内验证
- ( ) 说明至今没有人找到 $X$ 的多项式时间算法

### 解析
$A\le_pX$ 表示“$X$ 至少和 $A$ 一样难”；若 $A$ 是 NP 困难的，由传递性 $X$ 也是。反方向 $X\le_pA$ 只说明 $X$ 不比 $A$ 难（由此可得 $X\in\mathrm{NP}$）。解可验证说明 $X\in\mathrm{NP}$，是“完全性”的另一半，与困难性无关。没人找到算法不是数学证明。

## [choice] 难度2
下列问题中，已知存在多项式时间算法的是

- (x) $2$SAT（每个子句至多两个文字的合取范式的可满足性）
- ( ) $3$SAT
- ( ) 图的 $3$-染色
- ( ) Hamilton 圈问题

### 解析
$2$SAT 可以化为蕴含图上的强连通分支问题，线性时间可解。其余三个都是 NP 完全的；它们是否有多项式时间算法等价于 $\mathrm P=\mathrm{NP}$，目前未知。从 $2$ 到 $3$ 的跳跃是复杂性理论中常见的现象。

## [fill] 难度2
用例 1 的归约把一个含 $5$ 个子句、$4$ 个变量的 3CNF 公式（每个子句恰 $3$ 个文字）变成独立集问题的实例，所得的图有 ____ 个顶点。

= 15

### 解析
每个子句的每个文字对应一个顶点，共 $3\times5=15$ 个，与变量个数无关；目标独立集的大小是子句数 $k=5$。

## [fill] 难度3
用例 2 的方法把一个含 $7$ 个文字的子句拆成若干个各含 $3$ 个文字的子句，得到 ____ 个子句。

= 5

### 解析
含 $k$ 个文字的子句拆成 $k-2$ 个三文字子句，用 $k-3$ 个新变量。$k=7$ 时是 $5$ 个子句、$4$ 个新变量：$(\ell_1\vee\ell_2\vee y_1)\wedge(\neg y_1\vee\ell_3\vee y_2)\wedge(\neg y_2\vee\ell_4\vee y_3)\wedge(\neg y_3\vee\ell_5\vee y_4)\wedge(\neg y_4\vee\ell_6\vee\ell_7)$。

## [fill] 难度3
由 Savitch 定理，$\mathrm{NSPACE}(n^3)\subseteq\mathrm{SPACE}(n^k)$，其中定理直接给出的 $k=$ ____

= 6

### 解析
Savitch 定理：$\mathrm{NSPACE}(s(n))\subseteq\mathrm{SPACE}(s(n)^2)$。$s(n)=n^3$ 时 $s(n)^2=n^6$。平方的来源是递归地判定“格局 $u$ 能否在 $2^i$ 步内到达格局 $v$”：递归深度 $O(s)$，每层存 $O(s)$ 位。多项式的平方仍是多项式，所以 $\mathrm{NPSPACE}=\mathrm{PSPACE}$。

## [multi] 难度3
下列陈述中，属于**已经被证明**的定理的有

- (x) $\mathrm P\subseteq\mathrm{NP}\subseteq\mathrm{PSPACE}\subseteq\mathrm{EXP}$
- (x) $\mathrm P\ne\mathrm{EXP}$
- ( ) $\mathrm P\ne\mathrm{NP}$
- (x) $\mathrm{PSPACE}=\mathrm{NPSPACE}$
- ( ) $\mathrm{NP}\ne\mathrm{coNP}$

### 解析
包含链由定义与简单的模拟得到；$\mathrm P\ne\mathrm{EXP}$ 来自时间层次定理；$\mathrm{PSPACE}=\mathrm{NPSPACE}$ 来自 Savitch 定理。$\mathrm P\ne\mathrm{NP}$ 与 $\mathrm{NP}\ne\mathrm{coNP}$ 被普遍相信，但都没有被证明。

## [choice] 难度4
整数分解的判定形式“给定正整数 $N$ 和 $k$，$N$ 是否有满足 $1<d\le k$ 的因子 $d$”已知同时属于 NP 和 coNP。如果这个问题是 NP 完全的，那么可以推出

- (x) $\mathrm{NP}=\mathrm{coNP}$
- ( ) $\mathrm P=\mathrm{NP}$
- ( ) $\mathrm P=\mathrm{PSPACE}$
- ( ) 整数分解有多项式时间算法

### 解析
设该问题为 $F$。若 $F$ 是 NP 完全的，则每个 $A\in\mathrm{NP}$ 满足 $A\le_pF$；而 $F\in\mathrm{coNP}$，coNP 对多项式时间归约向下封闭，所以 $A\in\mathrm{coNP}$，即 $\mathrm{NP}\subseteq\mathrm{coNP}$，取补得 $\mathrm{coNP}\subseteq\mathrm{NP}$，于是相等。这被认为不太可能，所以人们相信整数分解不是 NP 完全的。其余三项都推不出来：$\mathrm{NP}=\mathrm{coNP}$ 并不蕴含 $\mathrm P=\mathrm{NP}$（至少目前不知道如何推出）。

## [open] 难度3
证明：(1) 若 $A\le_pB$ 且 $B\le_pC$，则 $A\le_pC$；(2) 若 $A\le_pB$ 且 $B\in\mathrm P$，则 $A\in\mathrm P$。

### 解析
(1) 设 $f$ 是 $A$ 到 $B$ 的归约，可在时间 $p(n)$ 内计算；$g$ 是 $B$ 到 $C$ 的归约，可在时间 $q(n)$ 内计算，$p,q$ 为多项式（不妨设单调不减）。令 $h=g\circ f$。

*正确性*：$x\in A\iff f(x)\in B\iff g(f(x))\in C$。

*时间*：计算 $f(x)$ 用时至多 $p(n)$，$n=|x|$。图灵机每步至多写一个符号，所以输出长度 $|f(x)|\le p(n)$。再计算 $g(f(x))$ 用时至多 $q(|f(x)|)\le q(p(n))$。总时间 $p(n)+q(p(n))$，是 $n$ 的多项式。所以 $A\le_pC$。

(2) 设 $M_B$ 在时间 $r(n)$ 内判定 $B$（$r$ 为多项式）。判定 $A$ 的算法：对输入 $x$，先算 $y=f(x)$，再运行 $M_B(y)$ 并输出其结果。正确性由 $x\in A\iff f(x)\in B$ 保证；时间至多 $p(n)+r(p(n))$，是多项式。所以 $A\in\mathrm P$。

两个证明的要点相同：**多项式的复合仍是多项式**，以及归约的输出长度受其运行时间限制。这也是为什么“多项式时间”是定义归约的自然选择。

## [open] 难度4
顶点覆盖问题：给定图 $G$ 和整数 $k$，是否存在至多 $k$ 个顶点使得每条边至少有一个端点在其中？已知独立集问题是 NP 完全的，证明顶点覆盖问题是 NP 完全的。

### 解析
**属于 NP。** 证书是一个顶点集 $C$。验证器检查 $|C|\le k$ 并逐条检查每条边至少有一个端点在 $C$ 中，用时是图的大小的多项式。

**关键引理。** 对图 $G=(V,E)$ 和 $S\subseteq V$：$S$ 是独立集当且仅当 $V\setminus S$ 是顶点覆盖。

证明：$S$ 是独立集 $\iff$ 没有边的两个端点都在 $S$ 中 $\iff$ 每条边至少有一个端点在 $V\setminus S$ 中 $\iff$ $V\setminus S$ 是顶点覆盖。

**归约。** 把独立集的实例 $(G,k)$ 映为顶点覆盖的实例 $(G,|V|-k)$。这个映射显然多项式时间可计算。

*正确性*：若 $G$ 有大小至少为 $k$ 的独立集 $S$（不妨取恰好 $k$ 个顶点的子集，独立集的子集仍独立），则 $V\setminus S$ 是大小为 $|V|-k$ 的顶点覆盖。反之，若 $G$ 有大小至多为 $|V|-k$ 的顶点覆盖 $C$，则 $V\setminus C$ 是独立集，大小至少为 $k$。所以

$$(G,k)\in\text{独立集}\iff(G,|V|-k)\in\text{顶点覆盖}.$$

**结论。** 独立集是 NP 困难的且 独立集 $\le_p$ 顶点覆盖，由归约的传递性，顶点覆盖是 NP 困难的；又它属于 NP，所以是 NP 完全的。
