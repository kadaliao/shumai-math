---
id: g-hom-categories
summary: 用对象、态射、函子与自然变换统一描述各分支的结构，并用泛性质刻画构造。
---

# 直觉

学过群、环、向量空间、拓扑空间之后，你会发现同一套话被重复了很多遍：每种结构都有“保持结构的映射”（同态、线性映射、连续映射），都有“同构”，都有“积”，而且关于它们的定理长得几乎一样。范畴论把这种重复提炼成一门语言：**不去看对象内部有什么元素，只看对象之间有哪些态射、态射怎样复合**。

这套语言能把一些原本说不清的话说清楚。线性代数里，有限维空间 $V$ 与对偶空间 $V^*$ 同构，也与二次对偶 $V^{**}$ 同构；但人人都觉得 $V\cong V^{**}$ 是“自然的”（$v\mapsto(\varphi\mapsto\varphi(v))$，不必选基），而 $V\cong V^*$ 要先选一组基，“不自然”。“自然”到底是什么意思？Eilenberg 与 Mac Lane 在 1945 年正是为了回答这个问题才引入范畴、函子与自然变换：自然性是一族映射与**所有**态射都交换的性质。

另一个核心想法是**泛性质**：一个构造（积、商、自由群、张量积）往往可以完全由“它与其他对象之间的态射满足什么”来刻画，而与具体搭建方式无关。由泛性质定义的对象在唯一同构的意义下唯一，这让我们可以放心地说“那个”积、“那个”自由群。

# 讲解

## 范畴

一个**范畴** $\mathcal{C}$ 由下列数据组成：

- 一族**对象** $\operatorname{Ob}(\mathcal{C})$；
- 对每对对象 $A,B$，一个**态射集** $\operatorname{Hom}_{\mathcal{C}}(A,B)$，其元素写作 $f\colon A\to B$；
- **复合** $\operatorname{Hom}(B,C)\times\operatorname{Hom}(A,B)\to\operatorname{Hom}(A,C)$，$(g,f)\mapsto g\circ f$；
- 每个对象的**恒等态射** $\mathrm{id}_A\in\operatorname{Hom}(A,A)$；

满足结合律 $h\circ(g\circ f)=(h\circ g)\circ f$ 与单位律 $f\circ\mathrm{id}_A=f=\mathrm{id}_B\circ f$。对象全体通常只是一个类（例如“所有集合”不构成集合）；本课程要求每个 $\operatorname{Hom}(A,B)$ 是集合（局部小范畴）。

| 范畴 | 对象 | 态射 |
| --- | --- | --- |
| $\mathbf{Set}$ | 集合 | 映射 |
| $\mathbf{Grp}$、$\mathbf{Ab}$ | 群、阿贝尔群 | 群同态 |
| $\mathbf{Ring}$ | 含幺环 | 保持 $1$ 的环同态 |
| $R\text{-}\mathbf{Mod}$、$\mathbf{Vect}_k$ | 左 $R$-模、$k$-向量空间 | 模同态、线性映射 |
| $\mathbf{Top}$ | 拓扑空间 | 连续映射 |
| 偏序集 $(P,\le)$ | $P$ 的元素 | $x\le y$ 时恰有一个态射 $x\to y$ |
| $\mathbf{B}G$（$G$ 是群） | 单个对象 $\ast$ | $\operatorname{Hom}(\ast,\ast)=G$，复合即乘法 |

最后两行说明态射不必是“映射”。把所有箭头反向得到**对偶范畴** $\mathcal{C}^{\mathrm{op}}$：$\operatorname{Hom}_{\mathcal{C}^{\mathrm{op}}}(A,B)=\operatorname{Hom}_{\mathcal{C}}(B,A)$。范畴论中每个概念、每条定理都有对偶版本。

## 同构、单态射与满态射

态射 $f\colon A\to B$ 称为

- **同构**：存在 $g\colon B\to A$ 使 $g\circ f=\mathrm{id}_A$，$f\circ g=\mathrm{id}_B$；
- **单态射**：可左消去，即 $f\circ u=f\circ v\Rightarrow u=v$；
- **满态射**：可右消去，即 $u\circ f=v\circ f\Rightarrow u=v$。

这些定义不提元素。在 $\mathbf{Set}$、$\mathbf{Grp}$、$R\text{-}\mathbf{Mod}$ 中，单 $=$ 单射，满 $=$ 满射，既单又满 $=$ 同构。但一般不成立：$\mathbf{Top}$ 中的连续双射既单又满，却未必是同胚（例如 $[0,2\pi)\to S^1$，$t\mapsto e^{it}$）；$\mathbf{Ring}$ 中 $\Z\hookrightarrow\Q$ 既单又满却不是同构（例 1）。

## 函子

**（协变）函子** $F\colon\mathcal{C}\to\mathcal{D}$ 把对象 $A$ 映为对象 $F(A)$，把态射 $f\colon A\to B$ 映为 $F(f)\colon F(A)\to F(B)$，并且 $F(\mathrm{id}_A)=\mathrm{id}_{F(A)}$，$F(g\circ f)=F(g)\circ F(f)$。**反变函子**是函子 $\mathcal{C}^{\mathrm{op}}\to\mathcal{D}$，它把箭头反向：$F(g\circ f)=F(f)\circ F(g)$。

- **遗忘函子** $\mathbf{Grp}\to\mathbf{Set}$、$\mathbf{Top}\to\mathbf{Set}$：忘掉结构。
- **自由函子** $\mathbf{Set}\to\mathbf{Grp}$：$S\mapsto F(S)$（由 $S$ 生成的自由群）。
- **Hom 函子**：$\operatorname{Hom}(A,-)\colon\mathcal{C}\to\mathbf{Set}$ 协变，$\operatorname{Hom}(-,B)$ 反变。
- **对偶空间** $V\mapsto V^*$ 是 $\mathbf{Vect}_k$ 上的反变函子，$f\mapsto f^*$（转置）。
- **阿贝尔化** $G\mapsto G^{\mathrm{ab}}=G/[G,G]$ 是函子 $\mathbf{Grp}\to\mathbf{Ab}$。
- **基本群** $\pi_1$ 是从带基点空间范畴到 $\mathbf{Grp}$ 的函子，这正是“同胚的空间基本群同构”的原因。
- 函子 $\mathbf{B}G\to\mathbf{B}H$ 就是群同态 $G\to H$；函子 $\mathbf{B}G\to\mathbf{Set}$ 就是一个 $G$-集合（$G$ 在集合上的作用）；偏序集之间的函子就是保序映射。

函子保持同构：若 $g\circ f=\mathrm{id}$，$f\circ g=\mathrm{id}$，施加 $F$ 即得 $F(f)$ 可逆。因此函子值是同构不变量。并非每个“构造”都是函子：取中心 $G\mapsto Z(G)$ 就无法扩充为 $\mathbf{Grp}\to\mathbf{Grp}$ 的函子（见题库）。

函子 $F$ 称为**忠实的**（**全的**），若对任意 $A,B$，映射 $\operatorname{Hom}(A,B)\to\operatorname{Hom}(FA,FB)$ 是单射（满射）；称为**本质满的**，若 $\mathcal{D}$ 的每个对象都同构于某个 $F(A)$。

## 自然变换

设 $F,G\colon\mathcal{C}\to\mathcal{D}$ 是两个函子。**自然变换** $\eta\colon F\Rightarrow G$ 是一族态射 $\eta_A\colon F(A)\to G(A)$（$A$ 取遍 $\mathcal{C}$ 的对象），使得对每个 $f\colon A\to B$ 都有

$$\eta_B\circ F(f)=G(f)\circ\eta_A .$$

即“先变换再沿 $G(f)$ 走”与“先沿 $F(f)$ 走再变换”结果相同。若每个 $\eta_A$ 都是同构，称 $\eta$ 为**自然同构**，记 $F\cong G$。

- 嵌入 $\mathrm{ev}_V\colon V\to V^{**}$ 是恒等函子到二次对偶函子的自然变换：对线性映射 $f\colon V\to W$ 有 $f^{**}\circ\mathrm{ev}_V=\mathrm{ev}_W\circ f$。在有限维空间范畴上它是自然同构。而 $V\cong V^*$ 连自然变换都谈不上：$V\mapsto V$ 协变，$V\mapsto V^*$ 反变。
- 行列式 $\det\colon GL_n(R)\to R^\times$ 是两个函子 $\mathbf{CRing}\to\mathbf{Grp}$（$GL_n$ 与单位群）之间的自然变换，其中 $\mathbf{CRing}$ 是交换环范畴。
- 商映射 $G\to G^{\mathrm{ab}}$ 是恒等函子到（阿贝尔化后再包含回 $\mathbf{Grp}$ 的）函子的自然变换。

固定 $\mathcal{C},\mathcal{D}$，函子作对象、自然变换作态射，构成**函子范畴** $\operatorname{Fun}(\mathcal{C},\mathcal{D})$。

## 范畴等价

要求两个范畴“同构”（存在互逆的函子）太苛刻。正确的概念是：函子 $F\colon\mathcal{C}\to\mathcal{D}$ 称为**等价**，若存在 $G\colon\mathcal{D}\to\mathcal{C}$ 与自然同构 $G\circ F\cong\mathrm{id}_{\mathcal{C}}$、$F\circ G\cong\mathrm{id}_{\mathcal{D}}$。

**定理.** $F$ 是范畴等价当且仅当 $F$ 全、忠实且本质满。

“仅当”是直接验证：例如由 $F(f)=F(f')$ 得 $GF(f)=GF(f')$，再用自然同构 $GF\cong\mathrm{id}$ 把两边共轭回去即得 $f=f'$，所以 $F$ 忠实；全与本质满类似。“当”的方向要对每个 $D\in\mathcal{D}$ 选定 $G(D)\in\mathcal{C}$ 及同构 $F(G(D))\cong D$（需要选择公理），再用全忠实性定义 $G$ 在态射上的作用。

典型例子：设 $\mathbf{Mat}_k$ 的对象是自然数，$\operatorname{Hom}(m,n)$ 是 $n\times m$ 矩阵，复合为矩阵乘法。函子 $n\mapsto k^n$ 把它等价地映到有限维向量空间范畴 $\mathbf{FinVect}_k$：全忠实是“矩阵 $\leftrightarrow$ 线性映射”，本质满是“每个有限维空间都有基”。前者只有可数个对象，后者的对象构成真类，所以它们绝不同构。

## 泛性质

对象 $I$ 称为**始对象**，若对每个对象 $A$ 恰有一个态射 $I\to A$；$T$ 称为**终对象**，若对每个 $A$ 恰有一个态射 $A\to T$；既始又终的对象称为**零对象**。$\mathbf{Set}$ 中始对象是 $\varnothing$，终对象是单点集；$\mathbf{Grp}$ 中平凡群是零对象；$\mathbf{Ring}$ 中 $\Z$ 是始对象，零环是终对象。

**命题.** 始对象若存在，则在唯一同构的意义下唯一。

**泛性质**就是说“某对象是某个辅助范畴里的始对象或终对象”。例如：

- **自由群**：$F(S)$ 连同映射 $\iota\colon S\to F(S)$ 满足——对任意群 $G$ 和任意映射 $\varphi\colon S\to G$，存在唯一群同态 $\tilde\varphi\colon F(S)\to G$ 使 $\tilde\varphi\circ\iota=\varphi$。
- **商群**：$\pi\colon G\to G/N$ 满足——任何在 $N$ 上平凡的同态 $G\to H$ 都唯一地经 $\pi$ 分解。
- **积** $A\times B$（带两个投影）满足——给定 $f\colon X\to A$、$g\colon X\to B$，存在唯一 $h\colon X\to A\times B$ 使两个投影与 $h$ 的复合分别为 $f,g$。

泛性质把“存在唯一态射”转化成 Hom 集之间的双射，例如 $\operatorname{Hom}_{\mathbf{Grp}}(F(S),G)\cong\operatorname{Hom}_{\mathbf{Set}}(S,UG)$（$U$ 为遗忘函子）。下一个知识点将把它系统化为极限与伴随函子。

# 例题

## 例 1：既单又满却不是同构

证明含幺环范畴 $\mathbf{Ring}$ 中的包含映射 $i\colon\Z\hookrightarrow\Q$ 既是单态射又是满态射，但不是同构。

### 解

**单态射。** $i$ 是单射，所以 $i\circ u=i\circ v$ 推出 $u=v$。

**满态射。** 设 $u,v\colon\Q\to R$ 是环同态且 $u\circ i=v\circ i$，即 $u,v$ 在整数上一致。对非零整数 $n$，$u(n)$ 在 $R$ 中可逆，逆元为 $u(1/n)$；同理 $v(1/n)$ 也是 $v(n)=u(n)$ 的逆元。环中逆元唯一，故 $u(1/n)=v(1/n)$，于是

$$u\!\left(\tfrac{m}{n}\right)=u(m)\,u\!\left(\tfrac1n\right)=v(m)\,v\!\left(\tfrac1n\right)=v\!\left(\tfrac{m}{n}\right),$$

即 $u=v$。所以 $i$ 可右消去。

**不是同构。** 同构必是双射，而 $i$ 不是满射；也可以直接说：不存在环同态 $\Q\to\Z$，因为 $2$ 在 $\Q$ 中可逆而其像 $2$ 在 $\Z$ 中不可逆。

这个例子说明“满态射”是用消去律定义的，与“满射”不是一回事。

## 例 2：群同态之间的自然变换

把群 $G,H$ 看作单对象范畴 $\mathbf{B}G,\mathbf{B}H$，两个群同态 $\varphi,\psi\colon G\to H$ 看作函子。求所有自然变换 $\eta\colon\varphi\Rightarrow\psi$。

### 解

$\mathbf{B}G$ 只有一个对象 $\ast$，所以自然变换只有一个分量 $\eta_\ast\in\operatorname{Hom}_{\mathbf{B}H}(\ast,\ast)=H$，记为 $h$。自然性条件要对 $\mathbf{B}G$ 的每个态射 $g\in G$ 成立：

$$h\cdot\varphi(g)=\psi(g)\cdot h,\qquad\text{即}\qquad\psi(g)=h\,\varphi(g)\,h^{-1}\quad(\forall g\in G).$$

所以自然变换 $\varphi\Rightarrow\psi$ 恰是把 $\varphi$ 共轭成 $\psi$ 的元素 $h\in H$；由于 $H$ 中每个元素可逆，这样的自然变换自动是自然同构。结论：**两个同态作为函子自然同构，当且仅当它们相差 $H$ 的一个内自同构。** 特别地，取 $\varphi=\psi=\mathrm{id}_G$，恒等函子到自身的自然变换就是与所有元素交换的 $h$，即中心 $Z(G)$。

## 例 3：等价不必是对象上的双射

说明等价 $F\colon\mathbf{Mat}_k\to\mathbf{FinVect}_k$，$n\mapsto k^n$ 的拟逆 $G$ 如何构造，并指出为什么 $G\circ F=\mathrm{id}$ 可以成立而 $F\circ G$ 只是自然同构于恒等。

### 解

对每个有限维空间 $V$ 选定一组基，即选定同构 $\theta_V\colon k^{\dim V}\to V$（对 $V=k^n$ 取标准基，$\theta=\mathrm{id}$）。令 $G(V)=\dim V$；对线性映射 $f\colon V\to W$，令 $G(f)$ 为 $\theta_W^{-1}\circ f\circ\theta_V$ 的矩阵。函子性由 $\theta$ 的相消得到。

于是 $G(F(n))=n$ 且 $G(F(A))=A$，即 $G\circ F=\mathrm{id}$。另一方面 $F(G(V))=k^{\dim V}$，它一般不等于 $V$，但 $\theta_V\colon F(G(V))\to V$ 是同构，并且由 $G(f)$ 的定义恰好有 $f\circ\theta_V=\theta_W\circ F(G(f))$，所以 $\theta\colon F\circ G\Rightarrow\mathrm{id}$ 是自然同构。“选基”这个不自然的操作被封装进了自然同构 $\theta$ 里。

# 易错点

- 把“满态射”等同于“满射”、把“既单又满”等同于“同构”。它们在 $\mathbf{Set}$、$\mathbf{Grp}$、模范畴中一致，但在 $\mathbf{Ring}$（$\Z\hookrightarrow\Q$）和 $\mathbf{Top}$（连续双射）中都不一致。
- 以为任何“对每个对象的构造”都是函子。函子必须同时规定态射的去向并保持复合；取中心 $G\mapsto Z(G)$、取自同构群 $G\mapsto\operatorname{Aut}(G)$ 都不是 $\mathbf{Grp}$ 上的函子。
- 以为“对每个 $A$ 都有 $F(A)\cong G(A)$”就是自然同构。自然性要求这些同构与所有态射交换；有限维空间总有 $V\cong V^*$，但不存在自然的选法。
- 把范畴等价与范畴同构混淆。等价的范畴可以有完全不同“数量”的对象，等价只保证同构类与态射集一一对应。
- 忘记泛性质中的“唯一”。只有存在性而没有唯一性，就推不出对象在同构意义下唯一。

# 题库

## [tf] 难度2
在含幺环范畴 $\mathbf{Ring}$ 中，一个既是单态射又是满态射的态射一定是同构。

= 错

### 解析
反例是包含映射 $\Z\hookrightarrow\Q$：它是单射所以是单态射；又因为从 $\Q$ 出发的环同态由它在 $\Z$ 上的取值完全决定（$u(1/n)$ 必须是 $u(n)$ 的逆），所以它可右消去，是满态射。但它不是双射，不是同构。“单 $+$ 满 $=$ 同构”只在某些范畴（如 $\mathbf{Set}$、$\mathbf{Grp}$、模范畴）中成立。

## [choice] 难度2
把群 $G$ 看作只有一个对象的范畴 $\mathbf{B}G$。给出一个函子 $\mathbf{B}G\to\mathbf{Set}$ 相当于给出

- ( ) $G$ 的一个子群
- (x) 一个集合 $X$ 连同 $G$ 在 $X$ 上的一个作用
- ( ) $G$ 的一个共轭类
- ( ) 一个从 $G$ 到 $\Z$ 的群同态

### 解析
函子把唯一的对象 $\ast$ 映为一个集合 $X$，把每个态射 $g\in G$ 映为映射 $F(g)\colon X\to X$，并满足 $F(e)=\mathrm{id}_X$、$F(gh)=F(g)\circ F(h)$。这正是群作用的定义（等价地，一个同态 $G\to\operatorname{Sym}(X)$）。子群、共轭类只是 $G$ 内部的子集，不带函子所需的数据。

## [fill] 难度2
把偏序集 $(\{1,2,3,6\},\ \mid)$（“整除”关系）看作范畴：$a\mid b$ 时恰有一个态射 $a\to b$。这个范畴中态射的总数（包括恒等态射）是 ____。

= 9

### 解析
态射与满足 $a\mid b$ 的有序对 $(a,b)$ 一一对应：$1$ 整除 $1,2,3,6$（4 个）；$2$ 整除 $2,6$（2 个）；$3$ 整除 $3,6$（2 个）；$6$ 整除 $6$（1 个）。共 $4+2+2+1=9$ 个，其中 4 个是恒等态射。容易漏掉恒等态射而答成 5。

## [multi] 难度3
下列范畴中，哪些有零对象（即始对象与终对象同构）？

- (x) 群范畴 $\mathbf{Grp}$
- (x) 域 $k$ 上的向量空间范畴 $\mathbf{Vect}_k$
- ( ) 集合范畴 $\mathbf{Set}$
- ( ) 含幺环范畴 $\mathbf{Ring}$（同态保持 $1$）

### 解析
$\mathbf{Grp}$ 中平凡群既是始对象又是终对象；$\mathbf{Vect}_k$ 中零空间同理。$\mathbf{Set}$ 的始对象是空集、终对象是单点集，二者不同构。$\mathbf{Ring}$ 的始对象是 $\Z$（到任何环恰有一个保 $1$ 的同态），终对象是零环，二者不同构；并且零环到非零环没有保持 $1$ 的同态。

## [choice] 难度3
设 $G$ 是群，$\mathbf{B}G$ 是对应的单对象范畴。恒等函子 $\mathrm{id}_{\mathbf{B}G}$ 到自身的自然变换全体与下列哪个集合一一对应？

- ( ) $G$ 的全部元素
- (x) $G$ 的中心 $Z(G)$
- ( ) $G$ 的自同构群 $\operatorname{Aut}(G)$
- ( ) $G$ 的共轭类的集合

### 解析
自然变换只有一个分量 $h\in\operatorname{Hom}(\ast,\ast)=G$，自然性条件是对所有 $g\in G$ 有 $h\cdot g=g\cdot h$。满足它的 $h$ 恰是中心的元素。若忘了自然性条件，就会误选“全部元素”。

## [multi] 难度3
关于下列函子，正确的说法有

- (x) 包含函子 $\mathbf{Ab}\to\mathbf{Grp}$ 是全且忠实的
- (x) 遗忘函子 $\mathbf{Grp}\to\mathbf{Set}$ 是忠实的，但不是全的
- ( ) 遗忘函子 $\mathbf{Top}\to\mathbf{Set}$ 是全的
- ( ) 遗忘函子 $\mathbf{Grp}\to\mathbf{Set}$ 把不同构的群映为不等势的集合

### 解析
两个阿贝尔群之间的群同态就是 $\mathbf{Ab}$ 中的态射，所以包含函子在 Hom 集上是双射。不同的群同态是不同的映射（忠实），但并非每个映射都是同态（不全）。同理，并非每个映射都连续，所以 $\mathbf{Top}\to\mathbf{Set}$ 不全。“把不同构的群映为不等势的集合”是错的：$\Z/4$ 与 $\Z/2\times\Z/2$ 不同构，但底集合都是 4 元集。

## [open] 难度3
证明：若 $I$ 与 $I'$ 都是范畴 $\mathcal{C}$ 的始对象，则存在唯一的同构 $I\to I'$。

### 解析
因为 $I$ 是始对象，存在唯一态射 $f\colon I\to I'$；因为 $I'$ 是始对象，存在唯一态射 $g\colon I'\to I$。复合 $g\circ f$ 是 $I\to I$ 的态射；但 $I$ 是始对象，$I\to I$ 的态射只有一个，而 $\mathrm{id}_I$ 就是这样的态射，所以 $g\circ f=\mathrm{id}_I$。同理 $f\circ g=\mathrm{id}_{I'}$。于是 $f$ 是同构。唯一性：$I\to I'$ 的态射本来就只有 $f$ 一个。

对偶地，终对象也在唯一同构意义下唯一。所有“由泛性质定义的对象唯一”的论断都是这个论证的特例。

## [open] 难度4
证明：不存在函子 $F\colon\mathbf{Grp}\to\mathbf{Grp}$ 使得对每个群 $G$ 都有 $F(G)=Z(G)$（$G$ 的中心）。

### 解析
考虑对称群 $S_3$ 及其二阶子群 $C=\langle(1\,2)\rangle\cong\Z/2$。设 $i\colon C\hookrightarrow S_3$ 为包含，$s\colon S_3\to C$ 为把偶置换映到单位元、奇置换映到 $(1\,2)$ 的同态（即符号同态，把 $\{\pm1\}$ 与 $C$ 等同）。因为 $(1\,2)$ 是奇置换，$s\circ i=\mathrm{id}_C$。

假设这样的函子 $F$ 存在。由函子性，

$$F(s)\circ F(i)=F(s\circ i)=F(\mathrm{id}_C)=\mathrm{id}_{F(C)} .$$

而 $F(C)=Z(C)=C\cong\Z/2$（阿贝尔群的中心是自身），$F(S_3)=Z(S_3)=\{e\}$（$S_3$ 的中心平凡）。于是 $\mathrm{id}_{\Z/2}$ 分解为 $\Z/2\to\{e\}\to\Z/2$，这个复合只能是平凡同态，与它等于恒等矛盾。故这样的函子不存在。

注意证明只用到 $F$ 在对象上的取值，没有对 $F$ 在态射上的取法作任何假设。根源在于群同态不必把中心映进中心。
