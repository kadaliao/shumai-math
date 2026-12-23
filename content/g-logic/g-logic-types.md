---
id: g-logic-types
summary: λ 演算把计算归结为函数的替换；Curry–Howard 对应把证明看作程序，切消对应于程序的归约。
---

# 直觉

图灵机把计算想象成纸带上的读写；Church 的 λ 演算给出另一幅图景：世界上只有函数，计算就是把参数代入函数体。整个系统只有两种构造——“造一个函数” $\lambda x.M$ 和“把函数作用于参数” $M\,N$——以及一条计算规则。如此简陋的系统居然和图灵机一样强：自然数、布尔值、递归都可以用纯函数编码出来。

无类型的 λ 演算太自由了，允许把函数作用于自身，于是有永不终止的计算。给项加上**类型**（“这是一个从 $A$ 到 $B$ 的函数”）可以排除这些病态。接下来的发现是二十世纪逻辑学最漂亮的巧合之一：给程序定类型的规则，与自然演绎中证明命题的规则，**是同一套规则**。类型就是命题，程序就是证明，运行程序就是化简证明。这就是 Curry–Howard 对应，今天的证明助手 Coq（2025 年起改名 Rocq）、Lean、Agda 都建立在它之上。

证明论则从另一端出发：把证明本身当作数学对象来研究。Gentzen 的切消定理说，任何证明都可以改写成不绕弯路、不借助引理的“直接”证明；这样的证明形状受到严格限制，一致性等元性质因而可以被直接读出。

# 讲解

## 无类型 λ 演算

**项**由下面的文法生成：变量 $x$；抽象 $\lambda x.M$；应用 $M\,N$。约定应用左结合（$MNP=(MN)P$），抽象的作用域尽量向右延伸。$\lambda x.M$ 中 $x$ 是约束变量；只相差约束变量改名的项视为相同（$\alpha$ 等价）。$M[x:=N]$ 表示把 $M$ 中自由出现的 $x$ 替换为 $N$，必要时先给约束变量改名以免“捕获” $N$ 中的自由变量。

**$\beta$ 归约**是唯一的计算规则：

$$(\lambda x.M)\,N\ \to_\beta\ M[x:=N].$$

形如 $(\lambda x.M)N$ 的子项称为 $\beta$-可约式；不含可约式的项称为**范式**。记 $\twoheadrightarrow$ 为多步归约。

- 并非每个项都有范式：$\Omega=(\lambda x.xx)(\lambda x.xx)\to_\beta\Omega\to_\beta\cdots$。
- **定理（Church–Rosser，合流性）** 若 $M\twoheadrightarrow N_1$ 且 $M\twoheadrightarrow N_2$，则存在 $P$ 使 $N_1\twoheadrightarrow P$、$N_2\twoheadrightarrow P$。推论：范式若存在则唯一；$\beta$ 等价不会把所有项都等同起来。
- **归约策略有影响。** 最左最外（正规序）归约只要范式存在就一定能到达；先归约参数的策略（应用序）可能在有范式的项上永不终止。

**编码数据。** Church 数 $c_n=\lambda f.\lambda x.f^n x$（“把 $f$ 迭代 $n$ 次”）。例如

$$\mathsf{SUCC}=\lambda n.\lambda f.\lambda x.f(nfx),\quad\mathsf{PLUS}=\lambda m.\lambda n.\lambda f.\lambda x.mf(nfx),\quad\mathsf{MULT}=\lambda m.\lambda n.\lambda f.m(nf).$$

布尔值 $\mathsf T=\lambda x.\lambda y.x$，$\mathsf F=\lambda x.\lambda y.y$，条件分支就是应用本身。递归来自**不动点组合子**

$$Y=\lambda f.(\lambda x.f(xx))(\lambda x.f(xx)),\qquad YF=_\beta F(YF).$$

**定理（Church、Kleene、Turing）** 自然数上的函数可用 λ 项定义，当且仅当它是图灵可计算的。因此“一个项是否有范式”是不可判定的。

## 简单类型 λ 演算

**类型**：基本类型 $o$ 以及函数类型 $A\to B$（$\to$ 右结合）。**定型判断** $\Gamma\vdash M:A$ 表示在上下文 $\Gamma$（变量的类型声明）下项 $M$ 有类型 $A$，由三条规则生成：

$$\dfrac{}{\Gamma,x:A\vdash x:A}\qquad\dfrac{\Gamma,x:A\vdash M:B}{\Gamma\vdash\lambda x.M:A\to B}\qquad\dfrac{\Gamma\vdash M:A\to B\quad\Gamma\vdash N:A}{\Gamma\vdash MN:B}$$

**定理**

- *主体归约*：若 $\Gamma\vdash M:A$ 且 $M\to_\beta N$，则 $\Gamma\vdash N:A$。
- *强正规化*（Tait）：可定型的项不存在无穷的归约序列；每条归约路径都在有限步后到达范式。

强正规化的代价是表达力：$\Omega$、$Y$、自应用 $\lambda x.xx$ 都不可定型，简单类型 λ 演算不是图灵完备的。

## Curry–Howard 对应

把类型读作命题，把 $\to$ 读作蕴含。上面三条定型规则抹去项之后，正是自然演绎中的假设规则、蕴含引入和蕴含消去（肯定前件）。于是一个类型有闭项（“被居留”），当且仅当相应的命题在**直觉主义**逻辑中可证。

| 逻辑 | 类型论 |
| --- | --- |
| 命题 $A$ | 类型 $A$ |
| $A$ 的证明 | 类型为 $A$ 的项（程序） |
| 蕴含 $A\to B$ | 函数类型 $A\to B$ |
| 合取 $A\wedge B$ | 积类型 $A\times B$（序对） |
| 析取 $A\vee B$ | 和类型 $A+B$（带标签的并） |
| 假命题 $\bot$ | 空类型 |
| 否定 $\neg A$ | $A\to\bot$ |
| 化简证明中的迂回 | $\beta$ 归约（运行程序） |
| 全称量词 $\forall x{:}A.\,P(x)$ | 依赖积 $\Pi_{x:A}P(x)$ |
| 存在量词 $\exists x{:}A.\,P(x)$ | 依赖和 $\Sigma_{x:A}P(x)$ |

对应的逻辑是构造性的：排中律 $A\vee\neg A$、双重否定消去 $\neg\neg A\to A$、Peirce 律 $((A\to B)\to A)\to A$ 都是经典重言式，却没有对应的闭项。正规化还给出一致性的一个证明：$\bot$ 没有闭的范式项，所以没有闭项，即矛盾不可证。

## 依赖类型

在依赖类型论中，类型可以依赖于项。例如 $\mathrm{Vec}(A,n)$ 是长度恰为 $n$ 的 $A$ 元素列表的类型。

- **依赖积** $\Pi_{x:A}B(x)$：函数 $f$ 的返回类型随输入变化，$f(a):B(a)$。当 $B$ 不依赖 $x$ 时退化为 $A\to B$。
- **依赖和** $\Sigma_{x:A}B(x)$：序对 $(a,b)$，其中 $b:B(a)$。当 $B$ 不依赖 $x$ 时退化为 $A\times B$。
- **恒等类型** $\mathrm{Id}_A(a,b)$：“$a$ 等于 $b$”这个命题；其典范证明是 $\mathrm{refl}_a:\mathrm{Id}_A(a,a)$。

在 Curry–Howard 对应下，$\Pi$ 是全称量词，$\Sigma$ 是构造性的存在量词（存在性证明携带见证）。于是数学命题本身成为类型，证明成为程序，**检查证明就是类型检查**。Martin-Löf 类型论与构造演算是 Coq、Lean、Agda 等系统的基础。为避免悖论，类型的类型分成层级 $\mathrm{Type}_0:\mathrm{Type}_1:\cdots$；若允许 $\mathrm{Type}:\mathrm{Type}$，系统不一致（Girard 悖论）。

## 证明论：矢列演算与切消定理

Gentzen 的**矢列** $\Gamma\vdash\Delta$（$\Gamma,\Delta$ 是有限的公式列）读作“$\Gamma$ 中公式的合取蕴含 $\Delta$ 中公式的析取”。经典矢列演算 LK 的规则分为：公理 $A\vdash A$；结构规则（弱化、收缩、交换）；每个联结词和量词的左、右引入规则；以及**切割规则**

$$\dfrac{\Gamma\vdash\Delta,A\qquad A,\Gamma'\vdash\Delta'}{\Gamma,\Gamma'\vdash\Delta,\Delta'}\ (\text{cut})$$

切割就是“使用引理 $A$”：先证明 $A$，再用 $A$ 推出结论。直觉主义系统 LJ 要求矢列右边至多一个公式。

**定理（Gentzen 切消定理，Hauptsatz）** 在 LK（以及 LJ）中，任何可证的矢列都有不使用切割规则的证明。

**推论。**

- *子公式性质*：无切割的证明中出现的公式都是结论矢列中公式的子公式（约定 $\forall x\,A$、$\exists x\,A$ 的代入实例 $A[x:=t]$ 也算它们的子公式）。证明搜索因而可以“自下而上”进行。
- *一致性*：空矢列（表示矛盾）没有无切割证明，因为除切割外每条规则的结论都非空；所以它不可证。
- *析取性质*（对 LJ）：若 $\vdash A\vee B$ 可证，则 $\vdash A$ 或 $\vdash B$ 可证。

代价是证明的长度：消去切割可能使一阶证明的规模超指数（非初等地）膨胀。“引理”在逻辑上可有可无，在篇幅上却不可或缺。

在 Curry–Howard 对应下，切割对应于“函数遇到参数”形成的可约式，切消过程对应于归约到范式。Gentzen 还用切消技术加上直到序数 $\varepsilon_0$ 的超限归纳证明了 Peano 算术的一致性；由第二不完备定理，这个超限归纳原理本身不可能在 Peano 算术内证明。

# 例题

## 例 1：用 Church 数做加法

验证 $\mathsf{PLUS}\,c_1\,c_2\twoheadrightarrow c_3$，其中 $c_n=\lambda f.\lambda x.f^nx$。

### 解

$\mathsf{PLUS}=\lambda m.\lambda n.\lambda f.\lambda x.\,mf(nfx)$。先代入两个参数（两步 $\beta$ 归约）：

$$\mathsf{PLUS}\,c_1\,c_2\twoheadrightarrow\lambda f.\lambda x.\,c_1f(c_2fx).$$

**内层。** $c_2fx=(\lambda f.\lambda x.f(fx))\,f\,x\twoheadrightarrow f(fx)$：“把 $f$ 作用两次”。

**外层。** $c_1f=(\lambda f.\lambda x.fx)f\to_\beta\lambda x.fx$，再作用于 $f(fx)$：

$$c_1f\bigl(f(fx)\bigr)\twoheadrightarrow f\bigl(f(fx)\bigr).$$

所以 $\mathsf{PLUS}\,c_1\,c_2\twoheadrightarrow\lambda f.\lambda x.f(f(fx))=c_3$。

直观上：$c_n$ 是“迭代 $n$ 次”的算子，$mf(nfx)$ 先把 $f$ 迭代 $n$ 次，再迭代 $m$ 次，共 $m+n$ 次。同理 $\mathsf{MULT}\,c_m\,c_n=\lambda f.c_m(c_nf)$ 把“迭代 $n$ 次”这个操作本身迭代 $m$ 次，得到 $c_{mn}$。

## 例 2：给 $S$ 组合子定型

求 $S=\lambda x.\lambda y.\lambda z.\,xz(yz)$ 的类型，并解释它在 Curry–Howard 对应下是哪个命题的证明。

### 解

设 $z:A$。子项 $yz$ 要求 $y:A\to B$（某个 $B$），于是 $yz:B$。子项 $xz$ 要求 $x:A\to D$，而 $xz$ 又要作用于 $yz:B$，所以 $D=B\to C$，$xz(yz):C$。在上下文 $x:A\to B\to C,\ y:A\to B,\ z:A$ 下逐条使用规则：

- 应用：$xz:B\to C$，$yz:B$，所以 $xz(yz):C$；
- 三次抽象：$\lambda z.\,xz(yz):A\to C$，再得 $\lambda y.\cdots:(A\to B)\to A\to C$，最后

$$S:(A\to B\to C)\to(A\to B)\to A\to C .$$

读作命题：“若 $A$ 蕴含（$B$ 蕴含 $C$），且 $A$ 蕴含 $B$，则 $A$ 蕴含 $C$。”这正是 Hilbert 式命题演算的一条公理模式；另一条公理 $A\to B\to A$ 的证明项是 $K=\lambda x.\lambda y.x$。项 $SKK$ 归约为恒等函数 $\lambda z.z$，对应于用这两条公理和肯定前件推出 $A\to A$ 的那个著名的五行证明。

## 例 3：构造性地证明 $\neg\neg(A\vee\neg A)$

排中律 $A\vee\neg A$ 没有证明项，但它的双重否定有。写出类型 $\bigl((A+(A\to\bot))\to\bot\bigr)\to\bot$ 的一个闭项。

### 解

设 $k:(A+(A\to\bot))\to\bot$，目标是造出 $\bot$ 的一个元素。记 $\mathsf{inl},\mathsf{inr}$ 为和类型的两个注入。

**第一步：造一个 $\neg A$ 的证明。** 假设 $a:A$，则 $\mathsf{inl}\,a:A+(A\to\bot)$，于是 $k(\mathsf{inl}\,a):\bot$。抽象掉 $a$：

$$\lambda a.\,k(\mathsf{inl}\,a):A\to\bot .$$

**第二步：把它注入右边再喂给 $k$。** $\mathsf{inr}(\lambda a.\,k(\mathsf{inl}\,a)):A+(A\to\bot)$，所以

$$k\bigl(\mathsf{inr}(\lambda a.\,k(\mathsf{inl}\,a))\bigr):\bot .$$

**结论。** 所求的项是 $\lambda k.\,k\bigl(\mathsf{inr}(\lambda a.\,k(\mathsf{inl}\,a))\bigr)$。

注意 $k$ 被用了两次。这个程序的“计算含义”是：先声称“$\neg A$ 成立”，一旦对方拿出 $A$ 的证据 $a$ 来反驳，就回到过去改口说“$A$ 成立”。这解释了为什么排中律本身没有构造性内容，而它的双重否定有。

# 易错点

- 替换时不改名造成变量捕获。$(\lambda x.\lambda y.x)\,y$ 的结果是 $\lambda y'.y$（常值函数），不是 $\lambda y.y$（恒等函数）。
- 认为“有一个子项不终止，整个项就没有范式”。$(\lambda x.\lambda y.y)\,\Omega$ 一步归约到 $\lambda y.y$；是否到达范式取决于归约策略。
- 把 Curry–Howard 对应的逻辑当成经典逻辑。能找到证明项的是直觉主义可证的命题；Peirce 律、排中律是经典重言式却没有（纯 λ 演算的）证明项。
- 把 Church 数的应用 $c_m\,c_n$ 当成乘法。$c_mc_n=c_{n^m}$（$m\ge1$）是幂；乘法是复合 $\lambda f.c_m(c_nf)$。
- 把切消定理理解为“切割规则是错的”或“无切割的证明更短”。切割是可靠的、可容许的规则，消去它不改变可证的矢列，但证明可能变得长得多。

# 题库

## [fill] 难度2
设 $c_n=\lambda f.\lambda x.f^nx$ 为 Church 数。项 $c_2\,c_3$（把 $c_2$ 作用于 $c_3$）的范式是 Church 数 $c_k$，其中 $k=$ ____

= 9

### 解析
$c_2\,c_3=(\lambda f.\lambda x.f(fx))\,c_3\to_\beta\lambda x.\,c_3(c_3x)$。$c_3x$ 是“把 $x$ 迭代 $3$ 次”的函数；$c_3(c_3x)$ 把这个函数再迭代 $3$ 次，即把 $x$ 迭代 $3\times3=9$ 次。所以 $c_2c_3=c_9=c_{3^2}$。一般地，$m\ge1$ 时 $c_mc_n=c_{n^m}$。答 $6$ 是当成了乘法，答 $8$ 是把底数和指数弄反了。

## [choice] 难度2
设 $K=\lambda x.\lambda y.x$，$I=\lambda z.z$，$\Omega=(\lambda x.xx)(\lambda x.xx)$。关于项 $K\,I\,\Omega$，下列说法正确的是

- (x) 它有范式 $I$：最左最外归约两步到达；若坚持先归约参数 $\Omega$，则永不终止
- ( ) 它没有范式，因为它含有没有范式的子项 $\Omega$
- ( ) 无论采用哪种归约策略，它都在有限步内到达范式
- ( ) 它有两个不同的范式，取决于归约策略

### 解析
最左最外：$K\,I\,\Omega\to_\beta(\lambda y.I)\,\Omega\to_\beta I$，参数 $\Omega$ 被直接丢弃。若先归约 $\Omega$，因为 $\Omega\to_\beta\Omega$，会无限循环。由 Church–Rosser 定理，范式若存在必唯一，所以不可能有两个不同的范式。

## [tf] 难度2
不动点组合子 $Y=\lambda f.(\lambda x.f(xx))(\lambda x.f(xx))$ 在简单类型 λ 演算中可以被赋予类型。

= 错

### 解析
$Y$ 含有自应用 $xx$：若 $x:C$，则需要 $C=C\to B$，在有限的简单类型中不可能。另一个角度：简单类型 λ 演算强正规化，而 $Y$ 没有范式（$Y\to_\beta\lambda f.f((\lambda x.f(xx))(\lambda x.f(xx)))\to_\beta\cdots$，可约式永远存在），可定型的项不会如此。带递归的类型化语言是把不动点算子作为**额外的常量**加入的，代价是失去正规化（并且在 Curry–Howard 对应下使逻辑不一致）。

## [choice] 难度3
设 $A,B$ 是两个不同的基本类型。下列类型中，在简单类型 λ 演算里存在闭项的是

- (x) $A\to(B\to A)$
- ( ) $(A\to B)\to A$
- ( ) $((A\to B)\to A)\to A$
- ( ) $A\to B$

### 解析
$\lambda x.\lambda y.x:A\to(B\to A)$。由 Curry–Howard 对应，有闭项当且仅当命题在直觉主义逻辑中可证。$(A\to B)\to A$ 与 $A\to B$ 连经典重言式都不是：前者在 $A$ 假时为假，后者在 $A$ 真、$B$ 假时为假。$((A\to B)\to A)\to A$ 是 Peirce 律：经典重言式，但直觉主义不可证，所以没有闭项。

## [multi] 难度3
在 Curry–Howard 对应中，下列配对正确的有

- (x) 蕴含 $A\to B$ —— 函数类型
- (x) 合取 $A\wedge B$ —— 积类型 $A\times B$
- ( ) 析取 $A\vee B$ —— 函数类型 $A\to B$
- (x) 全称量词 —— 依赖积类型 $\Pi$
- ( ) 证明的正规化（切消） —— 给程序添加类型标注

### 解析
析取对应和类型 $A+B$：一个证明要么是 $A$ 的证明、要么是 $B$ 的证明，并带有说明是哪一种的标签。证明的正规化对应的是程序的**归约（执行）**，不是类型标注。其余三项见对应表。

## [tf] 难度3
在矢列演算 LK 的一个不使用切割规则的证明中，出现的每个公式都是结论矢列中某个公式的子公式（量词公式 $\forall x\,A$、$\exists x\,A$ 的代入实例 $A[x:=t]$ 也算作它的子公式）。

= 对

### 解析
这是子公式性质。除切割外，每条规则的前提中的公式都是结论中公式的子公式（量词规则中是代入实例）；从结论往上追溯，不会出现“凭空”的公式。切割规则是唯一让公式 $A$ 在结论中消失的规则，所以含切割的证明没有这个性质。

## [choice] 难度3
Gentzen 切消定理的内容是

- (x) 凡是能用切割规则证明的矢列，都有不使用切割规则的证明
- ( ) 含切割规则的系统能证明更多的矢列，但去掉切割后系统才是一致的
- ( ) 不使用切割的证明总比使用切割的证明短
- ( ) 切割规则是不可靠的，必须从系统中删除

### 解析
切消定理说切割规则是“可容许的”：加不加它，可证的矢列完全一样。切割本身可靠（它就是使用引理）。消去切割通常使证明**变长**，一阶逻辑中甚至是非初等的膨胀。

## [fill] 难度4
设 $A$ 是基本类型。在简单类型 λ 演算中，类型为 $A\to A\to A$ 的闭的 $\beta$-范式项（不计约束变量改名）共有 ____ 个。

= 2

### 解析
闭的范式项若不是抽象，就形如“变量作用于若干参数”，但闭项没有自由变量，所以它是 $\lambda x.N$，其中 $x:A\vdash N:A\to A$。$N$ 是范式：若不是抽象，其头变量只能是 $x$，而 $x:A$ 不是函数、也不具有类型 $A\to A$，不行；所以 $N=\lambda y.M$，$x:A,y:A\vdash M:A$。$M$ 是基本类型的范式，头变量是 $x$ 或 $y$ 且不能带参数，所以 $M=x$ 或 $M=y$。恰有两个：$\lambda x.\lambda y.x$ 与 $\lambda x.\lambda y.y$，即 Church 布尔值。对应到逻辑：命题 $A\to A\to A$ 恰有两个正规证明。

## [open] 难度3
证明：自应用项 $\lambda x.xx$ 在简单类型 λ 演算中不可定型。

### 解析
假设存在上下文 $\Gamma$ 和类型 $T$ 使 $\Gamma\vdash\lambda x.xx:T$。定型规则是语法制导的：抽象只能由抽象规则得到，所以 $T=A\to B$ 且

$$\Gamma,x:A\vdash xx:B .$$

应用 $xx$ 只能由应用规则得到，所以存在类型 $C$ 使

$$\Gamma,x:A\vdash x:C\to B\qquad\text{且}\qquad\Gamma,x:A\vdash x:C .$$

变量的类型由上下文唯一确定（变量规则），上下文中 $x:A$，所以 $A=C\to B$ 且 $A=C$，即

$$C=C\to B .$$

但简单类型是有限的表达式，$C\to B$ 中箭头的个数比 $C$ 多一个，两者不可能相同。矛盾。所以 $\lambda x.xx$ 不可定型，进而 $\Omega=(\lambda x.xx)(\lambda x.xx)$ 与 $Y$ 也不可定型。

## [open] 难度4
利用切消定理证明矢列演算 LK 的一致性：不存在公式 $A$ 使得 $\vdash A$ 与 $\vdash\neg A$ 都可证。

### 解析
**化归为空矢列。** 假设 $\vdash A$ 与 $\vdash\neg A$ 都可证。由公理 $A\vdash A$ 用否定左规则得 $\neg A,A\vdash$。对 $\vdash\neg A$ 与 $\neg A,A\vdash$ 关于 $\neg A$ 作切割，得 $A\vdash$；再对 $\vdash A$ 与 $A\vdash$ 关于 $A$ 作切割，得到空矢列 $\vdash$（左右两边都没有公式）。

**空矢列没有无切割证明。** 考察 LK 中除切割以外的每条规则的结论：

- 公理 $A\vdash A$ 非空；
- 弱化的结论含有新添的公式，收缩的结论含有被收缩的公式，交换不改变公式的多少；
- 每条逻辑规则（联结词或量词的左、右引入）的结论都含有被引入的那个主公式。

所以任何以公理或非切割规则结尾的证明，其结论都至少含一个公式，不可能是空矢列。

**用切消定理。** 若空矢列可证，由切消定理它有无切割的证明，与上一段矛盾。所以空矢列不可证，从而不存在 $A$ 使 $\vdash A$ 与 $\vdash\neg A$ 同时可证。

注意这个论证的全部分量都在切消定理上。对纯逻辑，切消的证明只用到有穷的组合归纳；而要对带归纳公理的算术系统完成类似的论证，就需要直到 $\varepsilon_0$ 的超限归纳。
