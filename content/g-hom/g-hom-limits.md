---
id: g-hom-limits
summary: 用泛性质统一积、拉回等极限构造，掌握 Yoneda 引理与伴随函子及“右伴随保持极限”。
---

# 直觉

集合的笛卡儿积、群的直积、拓扑空间的乘积空间，搭建方式各不相同，却满足同一句话：“给出到 $A\times B$ 的一个态射，等于分别给出到 $A$ 和到 $B$ 的态射”。把这句话当作定义，积就成了一个纯粹用箭头描述的概念；把箭头全部反向，得到的是余积——在集合里是不交并，在群里却是自由积，在阿贝尔群里是直和。同一个泛性质在不同范畴里“长”出不同的对象，这正是范畴语言的威力。**极限**与**余极限**把积、拉回、核、逆向极限等统一成“一个图表的最佳逼近”。

第二个主题是 **Yoneda 引理**：一个对象 $A$ 被“所有对象到它的态射”$\operatorname{Hom}(-,A)$ 完全决定。这是“看一个人只需看他的全部社会关系”的精确版本，也是泛性质之所以能定义对象的根本原因。

第三个主题是**伴随函子**。“自由群”与“遗忘群结构”不是互逆的，但有一种精确的对偶：从自由群 $F(S)$ 出发的同态，恰好对应从 $S$ 出发的映射。这种关系在数学中无处不在（自由与遗忘、张量与 Hom、离散拓扑与遗忘），并带来一个极其好用的定理：**右伴随保持极限，左伴随保持余极限**。

# 讲解

## 积与余积

对象 $A,B$ 的**积**是对象 $P$ 连同投影 $p_1\colon P\to A$、$p_2\colon P\to B$，使得对任意 $f\colon X\to A$、$g\colon X\to B$ 存在唯一 $h\colon X\to P$ 满足 $p_1h=f$、$p_2h=g$。等价地，有对 $X$ 自然的双射

$$\operatorname{Hom}(X,A\times B)\cong\operatorname{Hom}(X,A)\times\operatorname{Hom}(X,B).$$

**余积** $A\sqcup B$ 是对偶概念：带两个“含入” $A\to A\sqcup B\leftarrow B$，并且 $\operatorname{Hom}(A\sqcup B,X)\cong\operatorname{Hom}(A,X)\times\operatorname{Hom}(B,X)$。

| 范畴 | 积 | 余积 |
| --- | --- | --- |
| $\mathbf{Set}$ | 笛卡儿积 | 不交并 |
| $\mathbf{Top}$ | 乘积拓扑 | 不交并拓扑 |
| $\mathbf{Grp}$ | 直积 | 自由积 $G\ast H$ |
| $\mathbf{Ab}$、$R\text{-}\mathbf{Mod}$ | 直积 | 直和（有限个时与直积相同） |
| 交换环 $\mathbf{CRing}$ | 环的直积 | 张量积 $A\otimes_{\Z}B$ |
| 偏序集 | 下确界 $a\wedge b$ | 上确界 $a\vee b$ |

## 拉回、推出与等化子

给定 $f\colon X\to Z$、$g\colon Y\to Z$，**拉回**（纤维积）$X\times_ZY$ 是带态射 $p\colon X\times_ZY\to X$、$q\colon X\times_ZY\to Y$ 且 $fp=gq$ 的对象，并且在所有这样的对象中是泛的（终的）。在 $\mathbf{Set}$ 中

$$X\times_ZY=\{(x,y)\in X\times Y: f(x)=g(y)\}.$$

对偶地，给定 $X\leftarrow W\to Y$，**推出** $X\sqcup_WY$ 是使方块交换的泛对象；在 $\mathbf{Set}$ 中是 $X\sqcup Y$ 按“$W$ 中同一点的两个像粘在一起”生成的等价关系作商，在 $\mathbf{Top}$ 中是粘合空间，在 $\mathbf{Grp}$ 中是融合自由积。

平行态射 $f,g\colon A\rightrightarrows B$ 的**等化子**是泛的 $e\colon E\to A$ 使 $fe=ge$；在 $\mathbf{Set}$ 中 $E=\{a: f(a)=g(a)\}$。对偶是**余等化子**（$B$ 按 $f(a)\sim g(a)$ 作商）。在阿贝尔群中，$f$ 与零映射的等化子就是 $\ker f$，余等化子是 $\operatorname{coker}f$。

## 一般的极限与余极限

一个**图表**是函子 $D\colon J\to\mathcal{C}$（$J$ 是小范畴，称为指标范畴）。$D$ 上的一个**锥**是对象 $L$ 连同态射 $\lambda_j\colon L\to D(j)$，使得对 $J$ 中每个 $u\colon i\to j$ 有 $D(u)\lambda_i=\lambda_j$。**极限** $\varprojlim D$ 是泛的锥：任何其他锥 $(X,\mu_j)$ 都经唯一态射 $X\to\varprojlim D$ 分解。等价地

$$\operatorname{Hom}(X,\varprojlim D)\cong\varprojlim_{j}\operatorname{Hom}(X,D(j))\quad(\text{右边是 }\mathbf{Set}\text{ 中的极限}).$$

**余极限** $\varinjlim D$ 对偶，满足 $\operatorname{Hom}(\varinjlim D,X)\cong\varprojlim_j\operatorname{Hom}(D(j),X)$。

- $J$ 是两个点（无非恒等态射）：积与余积。$J$ 为空：终对象与始对象。
- $J=(\bullet\to\bullet\leftarrow\bullet)$：拉回；$J=(\bullet\leftarrow\bullet\to\bullet)$：推出。
- $J=(\cdots\to 3\to 2\to 1)$：逆向极限，如 $p$ 进整数 $\Z_p=\varprojlim\Z/p^n$。
- $J=(1\to2\to3\to\cdots)$：正向极限，如 $\Q=\varinjlim\left(\Z\xrightarrow{2}\Z\xrightarrow{3}\Z\xrightarrow{4}\cdots\right)$。

**定理.** 若范畴 $\mathcal{C}$ 有所有（小）积和等化子，则它有所有小极限：$\varprojlim D$ 是两个态射 $\prod_{j}D(j)\rightrightarrows\prod_{u\colon i\to j}D(j)$ 的等化子（一个取第 $j$ 个坐标，一个取第 $i$ 个坐标再作用 $D(u)$）。

因此 $\mathbf{Set}$、$\mathbf{Grp}$、$\mathbf{Top}$、$R\text{-}\mathbf{Mod}$ 都有全部小极限，对偶地也有全部小余极限。

## Yoneda 引理

**Yoneda 引理.** 设 $F\colon\mathcal{C}^{\mathrm{op}}\to\mathbf{Set}$ 是函子，$A$ 是 $\mathcal{C}$ 的对象。则映射

$$\operatorname{Nat}\bigl(\operatorname{Hom}(-,A),F\bigr)\longrightarrow F(A),\qquad\alpha\mapsto\alpha_A(\mathrm{id}_A)$$

是双射，并且对 $A$ 与 $F$ 自然。协变版本：对 $F\colon\mathcal{C}\to\mathbf{Set}$ 有 $\operatorname{Nat}(\operatorname{Hom}(A,-),F)\cong F(A)$。

**证明梗概.** 关键是自然性把 $\alpha$ 完全“钉死”在一个元素上。对任意 $f\colon B\to A$，把自然性条件用在 $f$ 上并在 $\mathrm{id}_A$ 处取值：

$$\alpha_B(f)=\alpha_B(\mathrm{id}_A\circ f)=F(f)\bigl(\alpha_A(\mathrm{id}_A)\bigr).$$

所以 $\alpha$ 由 $x=\alpha_A(\mathrm{id}_A)$ 决定（单射）；反过来对任意 $x\in F(A)$，公式 $\alpha_B(f):=F(f)(x)$ 确实定义了一个自然变换（满射）。

**推论.**

- 取 $F=\operatorname{Hom}(-,B)$：$\operatorname{Nat}(\operatorname{Hom}(-,A),\operatorname{Hom}(-,B))\cong\operatorname{Hom}(A,B)$。即 **Yoneda 嵌入** $A\mapsto\operatorname{Hom}(-,A)$ 是全忠实函子 $\mathcal{C}\to\operatorname{Fun}(\mathcal{C}^{\mathrm{op}},\mathbf{Set})$。
- $\operatorname{Hom}(-,A)\cong\operatorname{Hom}(-,B)$（自然同构）当且仅当 $A\cong B$。

函子 $F$ 称为**可表的**，若 $F\cong\operatorname{Hom}(A,-)$（或反变情形 $\operatorname{Hom}(-,A)$）；由推论，表示对象 $A$ 在同构意义下唯一。例如遗忘函子 $\mathbf{Grp}\to\mathbf{Set}$ 由 $\Z$ 表示（同态 $\Z\to G$ 由 $1$ 的像决定），遗忘函子 $\mathbf{CRing}\to\mathbf{Set}$ 由 $\Z[x]$ 表示，单位群函子 $R\mapsto R^\times$ 由 $\Z[x,x^{-1}]$ 表示。“泛性质定义对象”就是“指定它表示哪个函子”。

## 伴随函子

设 $F\colon\mathcal{C}\to\mathcal{D}$，$G\colon\mathcal{D}\to\mathcal{C}$。称 $F$ 是 $G$ 的**左伴随**、$G$ 是 $F$ 的**右伴随**，记 $F\dashv G$，若存在对 $X\in\mathcal{C}$、$Y\in\mathcal{D}$ 都自然的双射

$$\operatorname{Hom}_{\mathcal{D}}(FX,Y)\cong\operatorname{Hom}_{\mathcal{C}}(X,GY).$$

在双射中取 $Y=FX$，$\mathrm{id}_{FX}$ 对应**单位** $\eta_X\colon X\to GFX$；取 $X=GY$，$\mathrm{id}_{GY}$ 对应**余单位** $\varepsilon_Y\colon FGY\to Y$。它们满足三角恒等式 $\varepsilon_{FX}\circ F(\eta_X)=\mathrm{id}_{FX}$、$G(\varepsilon_Y)\circ\eta_{GY}=\mathrm{id}_{GY}$；反过来，满足三角恒等式的一对自然变换 $(\eta,\varepsilon)$ 也决定一个伴随。由 Yoneda 引理，伴随函子若存在则在自然同构意义下唯一。

| 左伴随 $F$ | 右伴随 $G$ | 双射的含义 |
| --- | --- | --- |
| 自由群 $\mathbf{Set}\to\mathbf{Grp}$ | 遗忘 $\mathbf{Grp}\to\mathbf{Set}$ | 同态由生成元的像决定 |
| 阿贝尔化 $\mathbf{Grp}\to\mathbf{Ab}$ | 包含 $\mathbf{Ab}\to\mathbf{Grp}$ | 到阿贝尔群的同态经 $G^{\mathrm{ab}}$ 分解 |
| $-\otimes_RB$ | $\operatorname{Hom}_R(B,-)$ | 双线性映射的柯里化（$R$ 交换） |
| 离散拓扑 $\mathbf{Set}\to\mathbf{Top}$ | 遗忘 $\mathbf{Top}\to\mathbf{Set}$ | 离散空间出发的映射都连续 |
| 遗忘 $\mathbf{Top}\to\mathbf{Set}$ | 平凡拓扑 $\mathbf{Set}\to\mathbf{Top}$ | 到平凡拓扑空间的映射都连续 |
| $-\times A$（$\mathbf{Set}$ 中） | $\operatorname{Map}(A,-)$ | $f(x,a)\leftrightarrow x\mapsto f(x,-)$ |

**定理（右伴随保持极限）.** 若 $F\dashv G$，则 $G$ 保持 $\mathcal{D}$ 中存在的所有极限，$F$ 保持 $\mathcal{C}$ 中存在的所有余极限。

**证明.** 对任意 $X\in\mathcal{C}$，

$$\operatorname{Hom}(X,G(\varprojlim D))\cong\operatorname{Hom}(FX,\varprojlim D)\cong\varprojlim_j\operatorname{Hom}(FX,D_j)\cong\varprojlim_j\operatorname{Hom}(X,GD_j),$$

各步对 $X$ 自然。这说明 $G(\varprojlim D)$（带上 $G$ 作用于极限锥得到的锥）满足 $\varprojlim(G\circ D)$ 的泛性质。余极限情形对偶。

这个定理既能用来计算（自由群 $F(S\sqcup T)\cong F(S)\ast F(T)$；$(\bigoplus_iM_i)\otimes N\cong\bigoplus_i(M_i\otimes N)$），也能用来否定伴随的存在：不保持余极限的函子没有右伴随。

# 例题

## 例 1：阿贝尔群范畴中的拉回与推出

在 $\mathbf{Ab}$ 中计算：（1）沿两个模 $2$ 约化 $\Z/4\to\Z/2\leftarrow\Z/4$ 的拉回；（2）图表 $\Z\xleftarrow{\,2\,}\Z\xrightarrow{\,3\,}\Z$ 的推出。

### 解

**（1）** $\mathbf{Ab}$ 中的拉回与 $\mathbf{Set}$ 中算法相同（遗忘函子是右伴随，保持极限）：

$$P=\{(a,b)\in\Z/4\times\Z/4: a\equiv b\pmod 2\}.$$

$\Z/4\times\Z/4\to\Z/2$，$(a,b)\mapsto a-b$ 是满同态，$P$ 是它的核，所以 $|P|=16/2=8$。$(1,1)$ 的阶为 $4$；$(0,2)\in P$ 的阶为 $2$ 且不在 $\langle(1,1)\rangle=\{(0,0),(1,1),(2,2),(3,3)\}$ 中。因此 $P=\langle(1,1)\rangle\oplus\langle(0,2)\rangle\cong\Z/4\oplus\Z/2$。

**（2）** $\mathbf{Ab}$ 中推出是直和模掉“两条路走出的像之差”：

$$Q=(\Z\oplus\Z)/\{(2n,-3n):n\in\Z\}.$$

考虑同态 $\Z\oplus\Z\to\Z$，$(x,y)\mapsto 3x+2y$。因为 $\gcd(3,2)=1$，它是满射；它的核是 $\{(x,y):3x=-2y\}=\{(2n,-3n)\}$。由同构定理 $Q\cong\Z$，两个结构映射分别是乘 $3$ 与乘 $2$。检验交换性：$3\cdot2=2\cdot3=6$。

## 例 2：用 Yoneda 引理求所有“自然运算”

设 $U\colon\mathbf{Grp}\to\mathbf{Set}$ 是遗忘函子。求所有自然变换 $U\Rightarrow U$，即对所有群同时定义、且与一切同态交换的一元运算 $\alpha_G\colon G\to G$。

### 解

**第一步，$U$ 可表。** 同态 $\varphi\colon\Z\to G$ 由 $\varphi(1)$ 唯一决定，且 $\varphi(1)$ 可任取，所以 $\operatorname{Hom}_{\mathbf{Grp}}(\Z,G)\cong U(G)$，对 $G$ 自然。即 $U\cong\operatorname{Hom}(\Z,-)$。

**第二步，用 Yoneda 引理。** $\operatorname{Nat}(U,U)\cong\operatorname{Nat}(\operatorname{Hom}(\Z,-),U)\cong U(\Z)=\Z$，对应关系是 $\alpha\mapsto n:=\alpha_{\Z}(1)$。

**第三步，还原运算。** 对 $g\in G$，令 $\varphi_g\colon\Z\to G$，$1\mapsto g$。自然性给出 $\alpha_G(g)=\alpha_G(\varphi_g(1))=\varphi_g(\alpha_{\Z}(1))=\varphi_g(n)=g^n$。

所以群上的自然一元运算恰是 $g\mapsto g^n$（$n\in\Z$），别无其他；$n=1$ 是恒等，$n=-1$ 是取逆，$n=0$ 是常值单位元。

## 例 3：用伴随判断函子保持什么

说明遗忘函子 $U\colon\mathbf{Top}\to\mathbf{Set}$ 同时保持极限与余极限，而 $U\colon\mathbf{Grp}\to\mathbf{Set}$ 保持极限但不保持余积。

### 解

$\mathbf{Top}\to\mathbf{Set}$ 有左伴随（离散拓扑 $D$：$\operatorname{Hom}_{\mathbf{Top}}(DS,X)=\operatorname{Hom}_{\mathbf{Set}}(S,UX)$，因为离散空间上的任何映射都连续）也有右伴随（平凡拓扑 $I$：$\operatorname{Hom}_{\mathbf{Set}}(UX,S)=\operatorname{Hom}_{\mathbf{Top}}(X,IS)$）。作为右伴随它保持极限，作为左伴随它保持余极限。这解释了为什么乘积空间的底集合是笛卡儿积、商空间的底集合是商集、不交并空间的底集合是不交并。

$\mathbf{Grp}\to\mathbf{Set}$ 有左伴随（自由群），所以保持极限：直积的底集合是笛卡儿积，核、拉回都可以在集合层面计算。但它不保持余积：$\Z/2\ast\Z/2$ 是无限群，而 $U(\Z/2)\sqcup U(\Z/2)$ 只有 $4$ 个元素。于是 $U$ 不可能是左伴随，即它没有右伴随。

# 易错点

- 记反“谁保持什么”。口诀：**右**伴随保持极**限**（Right adjoints preserve limits），左伴随保持余极限。遗忘函子通常是右伴随，所以积、核可以在底集合上算，而余积、商一般不行。
- 以为余积总是“不交并”或“直和”。$\mathbf{Grp}$ 中余积是自由积，$\mathbf{CRing}$ 中余积是张量积；必须回到泛性质。
- 把伴随写反。$F\dashv G$ 指 $\operatorname{Hom}(FX,Y)\cong\operatorname{Hom}(X,GY)$：左伴随出现在 Hom 的**左边**。“自由 $\dashv$ 遗忘”而不是反过来。
- 认为 Yoneda 引理中的自然变换可以随意选取。自然性使得 $\alpha$ 完全由单个元素 $\alpha_A(\mathrm{id}_A)$ 决定。
- 忘记极限是“对象连同一族态射（锥）”。只说“$P$ 同构于 $A\times B$”而不指明投影，泛性质无从谈起。

# 题库

## [fill] 难度2
把正整数集按整除关系看作范畴（$a\mid b$ 时恰有一个态射 $a\to b$）。在这个范畴中，$12$ 与 $18$ 的积是 ____。

= 6

### 解析
积 $P$ 要有态射 $P\to12$、$P\to18$，即 $P\mid12$ 且 $P\mid18$；泛性质要求任何公因数 $Q$ 都有 $Q\to P$，即 $Q\mid P$。所以 $P$ 是最大公因数 $\gcd(12,18)=6$。对偶地，余积是最小公倍数 $36$。答成 $36$ 是把积与余积弄反了。

## [choice] 难度2
在交换环范畴 $\mathbf{CRing}$ 中，$\Z[x]$ 与 $\Z[y]$ 的余积是

- ( ) $\Z[x]\times\Z[y]$
- (x) $\Z[x,y]$
- ( ) $\Z$
- ( ) 零环

### 解析
交换环的余积是 $\Z$ 上的张量积，$\Z[x]\otimes_{\Z}\Z[y]\cong\Z[x,y]$。也可直接验证泛性质：环同态 $\Z[x,y]\to R$ 由 $x,y$ 的像任意决定，即 $\operatorname{Hom}(\Z[x,y],R)\cong R\times R\cong\operatorname{Hom}(\Z[x],R)\times\operatorname{Hom}(\Z[y],R)$。直积 $\Z[x]\times\Z[y]$ 是它们的**积**而非余积。

## [tf] 难度2
遗忘函子 $U\colon\mathbf{Grp}\to\mathbf{Set}$ 保持余积，即 $U(G\ast H)$ 与不交并 $U(G)\sqcup U(H)$ 之间的典范映射是双射。

= 错

### 解析
$\mathbf{Grp}$ 中的余积是自由积。取 $G=H=\Z/2$：自由积 $\Z/2\ast\Z/2$ 是无限群（含无限阶元 $ab$），而不交并只有 $4$ 个元素。$U$ 是右伴随，只保证保持极限（如直积），不保证保持余极限。

## [fill] 难度3
在 $\mathbf{Ab}$ 中，沿自然投影 $\Z/6\to\Z/2\leftarrow\Z/4$（都是模 $2$ 约化）的拉回是一个有限群，它的阶是 ____。

= 12

### 解析
拉回是 $P=\{(a,b)\in\Z/6\times\Z/4:a\equiv b\pmod2\}$。同态 $\Z/6\times\Z/4\to\Z/2$，$(a,b)\mapsto a-b\bmod2$ 是满射，$P$ 是其核，所以 $|P|=24/2=12$。答成 $24$ 是把拉回当成了直积，答成 $2$ 是把它当成了公共的商。

## [choice] 难度3
遗忘函子 $U\colon\mathbf{CRing}\to\mathbf{Set}$（把交换环映为其底集合）是可表函子，表示它的对象是

- ( ) $\Z$
- (x) $\Z[x]$
- ( ) $\Q$
- ( ) $\Z\times\Z$

### 解析
环同态 $\varphi\colon\Z[x]\to R$ 由 $\varphi(x)\in R$ 唯一决定，且 $\varphi(x)$ 可任取，所以 $\operatorname{Hom}(\Z[x],R)\cong U(R)$，对 $R$ 自然。$\Z$ 是始对象，$\operatorname{Hom}(\Z,R)$ 恒为单点集，表示的是常值函子而不是 $U$。由 Yoneda 引理还可得：$U$ 上的自然一元运算与 $U(\Z[x])$ 的元素即整系数多项式一一对应。

## [multi] 难度3
下列各对函子中，哪些构成伴随对 $F\dashv G$（前者为左伴随，后者为右伴随）？

- (x) 自由群函子 $\mathbf{Set}\to\mathbf{Grp}$ 与遗忘函子 $\mathbf{Grp}\to\mathbf{Set}$
- (x) 阿贝尔化 $\mathbf{Grp}\to\mathbf{Ab}$ 与包含函子 $\mathbf{Ab}\to\mathbf{Grp}$
- ( ) 遗忘函子 $\mathbf{Top}\to\mathbf{Set}$ 与离散拓扑函子 $\mathbf{Set}\to\mathbf{Top}$
- (x) $-\otimes_RB$ 与 $\operatorname{Hom}_R(B,-)$（$R$ 为交换环，$B$ 为 $R$-模）

### 解析
“自由群与遗忘”“阿贝尔化与包含”“$-\otimes_RB$ 与 $\operatorname{Hom}_R(B,-)$”这三对都是伴随，对应的双射分别是 $\operatorname{Hom}(F(S),G)\cong\operatorname{Hom}(S,UG)$、$\operatorname{Hom}(G^{\mathrm{ab}},A)\cong\operatorname{Hom}(G,A)$、$\operatorname{Hom}(A\otimes B,C)\cong\operatorname{Hom}(A,\operatorname{Hom}(B,C))$。“遗忘函子 $\mathbf{Top}\to\mathbf{Set}$ 与离散拓扑函子”这一对方向写反了：离散拓扑函子 $D$ 是遗忘函子的**左**伴随（$\operatorname{Hom}_{\mathbf{Top}}(DS,X)\cong\operatorname{Hom}_{\mathbf{Set}}(S,UX)$）；遗忘函子的右伴随是平凡拓扑函子。

## [open] 难度3
证明遗忘函子 $U\colon\mathbf{Grp}\to\mathbf{Set}$ 没有右伴随。

### 解析
假设 $U$ 有右伴随，则 $U$ 是左伴随，从而保持所有余极限，特别是保持始对象（空图表的余极限）。$\mathbf{Grp}$ 的始对象是平凡群 $\{e\}$，$U(\{e\})$ 是单点集；而 $\mathbf{Set}$ 的始对象是空集。单点集不是始对象（到任何两元集有两个映射），矛盾。

也可以用余积：$U(\Z/2\ast\Z/2)$ 是无限集，而 $U(\Z/2)\sqcup U(\Z/2)$ 只有 $4$ 个元素，$U$ 不保持余积。

## [open] 难度4
设 $F\colon\mathcal{C}\to\mathcal{D}$ 是 $G\colon\mathcal{D}\to\mathcal{C}$ 的左伴随，$A,B$ 是 $\mathcal{D}$ 中的对象且积 $A\times B$ 存在（投影为 $p_1,p_2$）。证明 $G(A\times B)$ 连同 $G(p_1),G(p_2)$ 是 $G(A)$ 与 $G(B)$ 在 $\mathcal{C}$ 中的积。

### 解析
记伴随双射为 $\Phi_{X,Y}\colon\operatorname{Hom}_{\mathcal{D}}(FX,Y)\to\operatorname{Hom}_{\mathcal{C}}(X,GY)$。它对 $Y$ 自然意味着：对 $u\colon Y\to Y'$ 和 $t\colon FX\to Y$ 有 $\Phi(u\circ t)=G(u)\circ\Phi(t)$。

要验证泛性质：给定 $X\in\mathcal{C}$ 及 $f\colon X\to GA$、$g\colon X\to GB$，要证存在唯一 $h\colon X\to G(A\times B)$ 使 $G(p_1)h=f$、$G(p_2)h=g$。

**存在性。** 令 $f'=\Phi^{-1}(f)\colon FX\to A$，$g'=\Phi^{-1}(g)\colon FX\to B$。由 $A\times B$ 的泛性质，存在唯一 $h'\colon FX\to A\times B$ 使 $p_1h'=f'$、$p_2h'=g'$。令 $h=\Phi(h')$。由自然性，$G(p_1)\circ h=G(p_1)\circ\Phi(h')=\Phi(p_1\circ h')=\Phi(f')=f$，同理 $G(p_2)\circ h=g$。

**唯一性。** 若 $k\colon X\to G(A\times B)$ 也满足 $G(p_1)k=f$、$G(p_2)k=g$，令 $k'=\Phi^{-1}(k)$。由自然性 $\Phi(p_1k')=G(p_1)\Phi(k')=G(p_1)k=f$，故 $p_1k'=f'$；同理 $p_2k'=g'$。由积的唯一性 $k'=h'$，于是 $k=h$。

同样的论证逐字适用于任意图表的极限，这就是“右伴随保持极限”。
