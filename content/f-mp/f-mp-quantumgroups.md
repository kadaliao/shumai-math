---
id: f-mp-quantumgroups
summary: Yang–Baxter 方程的解从哪里来：Hopf 代数、量子群的 R 矩阵、辫子范畴与晶体基。
---

# 直觉

三个粒子在一条直线上相向运动，两两碰撞。先碰哪一对，取决于初始位置的细节；如果理论是“可解”的，最终结果就不应依赖于这个次序。把两体散射记成矩阵 $R$，这个要求写出来是

$$R_{12}R_{13}R_{23}=R_{23}R_{13}R_{12},$$

称为 **Yang–Baxter 方程**。它在 1967 年出现于杨振宁对一维多体问题的求解，1970 年代初又出现在 Baxter 对二维格点统计模型的精确解中。同一个方程还有一副拓扑面孔：把三个粒子的世界线画成三股绳，方程说的是一股绳可以从另外两股的交叉点上方滑过去——这正是扭结理论中的第三种 Reidemeister 移动。

问题是：这样的 $R$ 到哪里去找？它是关于 $N^2\times N^2$ 矩阵的三次方程组，硬解毫无希望。1985 年前后，Drinfeld 与 Jimbo 发现了一个系统的来源：把李代数的包络代数 $U(\mathfrak g)$ 沿一个参数 $q$“变形”，得到的代数 $U_q(\mathfrak g)$ 的每一对表示之间都自带一个满足 Yang–Baxter 方程的 $R$ 矩阵。Drinfeld 把这类对象称为**量子群**。

名字有些误导：量子群不是群，而是一种 Hopf 代数；“量子”指的是 $q=e^{\hbar}$ 像普朗克常数一样控制着非交换的程度，$q\to1$ 时回到经典的李代数。它的重要性在于，对称性这个概念本身被推广了——表示的张量积 $V\otimes W$ 与 $W\otimes V$ 仍然同构，但同构不再是简单的对换。

# 讲解

## Yang–Baxter 方程的几种写法

设 $R\in\operatorname{End}(V\otimes V)$，$R_{ij}$ 表示 $R$ 作用在 $V\otimes V\otimes V$ 的第 $i$、$j$ 个因子上。令 $P$ 为对换 $P(v\otimes w)=w\otimes v$，$\check R=P\circ R$。则 Yang–Baxter 方程等价于**辫子关系**

$$\check R_1\check R_2\check R_1=\check R_2\check R_1\check R_2,\qquad\check R_1=\check R\otimes\mathrm{id},\ \check R_2=\mathrm{id}\otimes\check R.$$

可积模型里常用带**谱参数**的版本：$R_{12}(u-v)R_{13}(u)R_{23}(v)=R_{23}(v)R_{13}(u)R_{12}(u-v)$。最简单的非平凡解是杨振宁的 $R(u)=u\cdot\mathrm{id}+P$（见题库）。有了这样的 $R(u)$，就能造出一族相互对易的转移矩阵 $[T(u),T(v)]=0$，即无穷多个守恒量——这是格点模型与量子自旋链可解的根源。

## Hopf 代数：张量积从哪里来

群 $G$ 的两个表示 $V$、$W$ 的张量积上，$g$ 作用为 $g\otimes g$；李代数的元素 $x$ 作用为 $x\otimes1+1\otimes x$。抽象出来，要在代数 $A$ 的表示上定义张量积、平凡表示和对偶表示，需要三个结构映射：

- **余乘** $\Delta:A\to A\otimes A$（代数同态，满足余结合律）；
- **余单位** $\varepsilon:A\to k$；
- **对极** $S:A\to A$。

带有这些结构并满足相容条件的代数称为 **Hopf 代数**。群代数 $k[G]$（$\Delta g=g\otimes g$）与包络代数 $U(\mathfrak g)$（$\Delta x=x\otimes1+1\otimes x$）是两个经典例子，它们都是**余交换**的：$\tau\circ\Delta=\Delta$，其中 $\tau$ 交换两个张量因子。余交换保证对换 $P:V\otimes W\to W\otimes V$ 是表示的同构。

量子群不余交换，对换 $P$ 不再与作用相容。代替它的是 Drinfeld 提出的**拟三角结构**：存在可逆元 $\mathcal R\in A\otimes A$（一般需适当完备化），使得

$$\tau\circ\Delta(x)=\mathcal R\,\Delta(x)\,\mathcal R^{-1},\qquad(\Delta\otimes\mathrm{id})\mathcal R=\mathcal R_{13}\mathcal R_{23},\qquad(\mathrm{id}\otimes\Delta)\mathcal R=\mathcal R_{13}\mathcal R_{12}.$$

第一条说 $\check R_{V,W}=P\circ\mathcal R$ 是 $V\otimes W\to W\otimes V$ 的表示同构；三条合起来可以推出 $\mathcal R$ 满足 Yang–Baxter 方程（见题库）。于是：**每个拟三角 Hopf 代数的每个表示都给出 Yang–Baxter 方程的一个解。**

## $U_q(\mathfrak{sl}_2)$

设 $q\in\C$ 不是 $0$ 也不是单位根。$U_q(\mathfrak{sl}_2)$ 由 $E,F,K,K^{-1}$ 生成，关系为

$$KEK^{-1}=q^2E,\qquad KFK^{-1}=q^{-2}F,\qquad[E,F]=\frac{K-K^{-1}}{q-q^{-1}},$$

余乘为（约定因文献而异）

$$\Delta(E)=E\otimes K+1\otimes E,\qquad\Delta(F)=F\otimes1+K^{-1}\otimes F,\qquad\Delta(K)=K\otimes K.$$

形式上令 $K=q^H$ 并让 $q\to1$，就回到 $\mathfrak{sl}_2$ 的关系 $[H,E]=2E$、$[H,F]=-2F$、$[E,F]=H$。整数 $n$ 的 $q$-类比是

$$[n]=\frac{q^n-q^{-n}}{q-q^{-1}}=q^{n-1}+q^{n-3}+\cdots+q^{1-n}\ \xrightarrow{\ q\to1\ }\ n.$$

**表示论**（$q$ 非单位根）与 $\mathfrak{sl}_2$ 的最高权理论平行：对每个 $n\ge0$ 有一个 $n+1$ 维不可约表示 $V_n$，$K$ 的本征值为 $q^n,q^{n-2},\dots,q^{-n}$（另有一族只差符号的表示，通常略去）；有限维表示完全可约；张量积按经典的 Clebsch–Gordan 规则分解，$V_m\otimes V_n\cong\bigoplus_{k=0}^{\min(m,n)}V_{m+n-2k}$。经典公式中的整数处处换成 $q$-整数。

**二维表示与 R 矩阵。** $V=V_1$ 有基 $e_1,e_2$，$Ee_2=e_1$，$Fe_1=e_2$，$Ke_1=qe_1$，$Ke_2=q^{-1}e_2$，其余为零。在 $V\otimes V$ 上，

$$\check R(e_i\otimes e_i)=q\,e_i\otimes e_i,\qquad\check R(e_1\otimes e_2)=e_2\otimes e_1,\qquad\check R(e_2\otimes e_1)=e_1\otimes e_2+(q-q^{-1})\,e_2\otimes e_1.$$

按基 $e_1\otimes e_1,\ e_1\otimes e_2,\ e_2\otimes e_1,\ e_2\otimes e_2$ 写成矩阵：

$$\check R=\begin{pmatrix}q&0&0&0\\0&0&1&0\\0&1&q-q^{-1}&0\\0&0&0&q\end{pmatrix}.$$

它与 $U_q(\mathfrak{sl}_2)$ 的作用交换，满足辫子关系，并且满足二次的 **Hecke 关系** $(\check R-q)(\check R+q^{-1})=0$（整体常数因子的选取因文献而异）。$q=1$ 时 $\check R=P$。矩阵中的元素 $q,\ 1,\ q-q^{-1}$ 正是六顶点模型的 Boltzmann 权——可解统计模型就这样从表示论里长了出来。

对一般的半单李代数 $\mathfrak g$（乃至 Kac–Moody 代数），Drinfeld–Jimbo 量子群 $U_q(\mathfrak g)$ 对每个单根有一组 $E_i,F_i,K_i^{\pm1}$，满足 $q$-变形的 Serre 关系。仿射情形 $U_q(\widehat{\mathfrak g})$ 与 Yangian 给出带谱参数的 R 矩阵。

## 辫子范畴与扭结不变量

用范畴的语言：**辫子张量范畴**是带有一族自然同构 $c_{V,W}:V\otimes W\to W\otimes V$ 的张量范畴，满足两条六边形公理（Joyal–Street）；由此自动推出 Yang–Baxter 方程。如果还有 $c_{W,V}\circ c_{V,W}=\mathrm{id}$，就称为对称的。

| 范畴 | 辫子 $c_{V,W}$ | 作用在 $V^{\otimes n}$ 上的群 |
| --- | --- | --- |
| 群或李代数的表示 | 对换 $P$，$P^2=\mathrm{id}$（对称） | 对称群 $S_n$ |
| $U_q(\mathfrak g)$ 的表示 | $P\circ\mathcal R$，平方一般不是恒等 | 辫群 $B_n$ |

辫群 $B_n$ 的生成元 $\sigma_i$ 映到 $\check R_{i,i+1}$。每个链环都是某个辫子的闭包，对辫子的表示取适当的“量子迹”就得到链环不变量（Reshetikhin–Turaev，约 1990 年）：$U_q(\mathfrak{sl}_2)$ 的二维表示给出 Jones 多项式，其他李代数和表示给出一大族“量子不变量”。Hecke 关系等价于 $\check R-\check R^{-1}=(q-q^{-1})\,\mathrm{id}$，这就是 Jones 多项式的拆接关系在代数上的来源。当 $q$ 是单位根时，表示范畴经过适当的半单化成为模张量范畴，进而给出三维流形不变量（见“拓扑量子场论”）。

量子群与共形场论的联系同样深刻：Knizhnik–Zamolodchikov 方程的单值表示由量子群的 R 矩阵给出（Drinfeld–Kohno 定理）；仿射李代数的一类表示范畴与量子群的表示范畴作为辫子张量范畴等价（Kazhdan–Lusztig）。

## 晶体基

$q\to1$ 回到经典，那么 $q\to0$ 呢？柏原正树（Kashiwara，约 1990 年）发现，量子群的表示在 $q=0$ 处有一组特别好的基，称为**晶体基**：在这组基上，（适当修正的）升降算子 $\tilde e_i,\tilde f_i$ 把基向量映到基向量或零。表示于是退化为一个纯组合对象——**晶体**：一个有限集合，加上标有颜色 $i$ 的箭头 $b\xrightarrow{\ i\ }\tilde f_ib$。

晶体最大的好处是张量积有简单的组合规则。以 $\mathfrak{sl}_2$ 为例，$V_1$ 的晶体是 $u\to v$。按 Kashiwara 的规则，$V_1\otimes V_1$ 的晶体是

$$u\otimes u\ \to\ v\otimes u\ \to\ v\otimes v,\qquad u\otimes v\ \text{（孤立点）},$$

一条含 $3$ 个顶点的链加一个孤立点，正好读出 $V_1\otimes V_1\cong V_2\oplus V_0$。对一般的 $\mathfrak g$，张量积分解的重数、Littlewood–Richardson 规则等，都变成了在图上数连通分支。

几乎同时，Lusztig 用箭图表示空间上的反常层构造了**典范基**，它与 Kashiwara 的整体晶体基一致，并在 Cartan 矩阵对称的情形（例如 ADE 型）具有显著的正性：结构常数是 $q$ 的非负整系数 Laurent 多项式。对这种正性的追问催生了丛代数（见“丛代数与全正性”）与范畴化。

## 已知与未知

- **已证明**：$U_q(\mathfrak g)$ 的构造及其拟三角结构；$q$ 非单位根时有限维表示的分类与经典情形平行；晶体基与典范基的存在唯一性；Reshetikhin–Turaev 不变量；Drinfeld–Kohno 定理与 Kazhdan–Lusztig 等价。
- **活跃的方向与未解决的问题**：单位根处的量子群以及与之平行的正特征代数群的表示论（特征标公式在何种范围内成立，远比早年预期的微妙）；量子仿射代数有限维表示范畴的结构及其与丛代数的关系；典范基的显式描述；把量子不变量提升为同调理论的“范畴化”纲领。

# 例题

## 例 1：$V\otimes V$ 的分解与 $q$-整数的出现

设 $V$ 是 $U_q(\mathfrak{sl}_2)$ 的二维表示。用余乘把 $V\otimes V$ 分解为不可约表示的直和，并求出 $F$ 在三维分量上的作用。

### 解

**第一步，找最高权向量。** 最高权向量是被 $\Delta(E)=E\otimes K+1\otimes E$ 零化的向量。显然 $\Delta(E)(e_1\otimes e_1)=0$，且 $\Delta(K)(e_1\otimes e_1)=q^2e_1\otimes e_1$，这是 $V_2$ 的最高权向量 $v_0$。在 $K\otimes K$ 的本征值为 $1$ 的子空间里：

$$\Delta(E)(e_1\otimes e_2)=e_1\otimes Ee_2=e_1\otimes e_1,\qquad\Delta(E)(e_2\otimes e_1)=Ee_2\otimes Ke_1=q\,e_1\otimes e_1.$$

所以 $\Delta(E)(a\,e_1\otimes e_2+b\,e_2\otimes e_1)=(a+qb)\,e_1\otimes e_1$，零化的条件是 $a=-qb$。取

$$s=e_1\otimes e_2-q^{-1}e_2\otimes e_1.$$

**第二步，验证 $s$ 张成平凡表示。** $\Delta(F)=F\otimes1+K^{-1}\otimes F$：

$$\Delta(F)(e_1\otimes e_2)=e_2\otimes e_2,\qquad\Delta(F)(e_2\otimes e_1)=K^{-1}e_2\otimes Fe_1=q\,e_2\otimes e_2,$$

所以 $\Delta(F)s=(1-q^{-1}\cdot q)\,e_2\otimes e_2=0$。$s$ 被 $E$、$F$ 零化且 $K$ 作用为 $1$，张成一维表示 $V_0$。$q=1$ 时 $s$ 就是反对称张量 $e_1\otimes e_2-e_2\otimes e_1$。

**第三步，三维分量。** 从 $v_0=e_1\otimes e_1$ 出发反复作用 $F$：

$$v_1=\Delta(F)v_0=e_2\otimes e_1+K^{-1}e_1\otimes Fe_1=e_2\otimes e_1+q^{-1}e_1\otimes e_2,$$

$$\Delta(F)v_1=q\,e_2\otimes e_2+q^{-1}e_2\otimes e_2=(q+q^{-1})\,e_2\otimes e_2=[2]\,v_2,\qquad v_2=e_2\otimes e_2.$$

所以 $V\otimes V=V_2\oplus V_0$，其中 $V_2=\operatorname{span}(v_0,v_1,v_2)$，$Fv_0=v_1$，$Fv_1=[2]v_2$，$Fv_2=0$。经典公式 $Fv_1=2v_2$ 里的 $2$ 变成了 $[2]=q+q^{-1}$。

## 例 2：$\check R$ 的本征值、Hecke 关系与经典极限

沿用例 1 的记号，验证 $\check R$ 在 $V_2$ 上是数乘 $q$、在 $V_0$ 上是数乘 $-q^{-1}$；由此推出 Hecke 关系，并说明当 $q^2\ne1$ 时对换 $P$ 不是表示同态。

### 解

**在 $V_0$ 上。** 由 $\check R(e_1\otimes e_2)=e_2\otimes e_1$ 与 $\check R(e_2\otimes e_1)=e_1\otimes e_2+(q-q^{-1})e_2\otimes e_1$，

$$\check Rs=e_2\otimes e_1-q^{-1}e_1\otimes e_2-q^{-1}(q-q^{-1})e_2\otimes e_1=-q^{-1}e_1\otimes e_2+q^{-2}e_2\otimes e_1=-q^{-1}s.$$

**在 $V_2$ 上。** $\check Rv_0=qv_0$，$\check Rv_2=qv_2$，而

$$\check Rv_1=e_1\otimes e_2+(q-q^{-1})e_2\otimes e_1+q^{-1}e_2\otimes e_1=e_1\otimes e_2+q\,e_2\otimes e_1=q\,v_1.$$

**Hecke 关系。** $\check R$ 可对角化，本征值只有 $q$（三重）与 $-q^{-1}$（一重），所以 $(\check R-q)(\check R+q^{-1})=0$，即 $\check R^2=(q-q^{-1})\check R+1$。两边乘 $\check R^{-1}$ 得 $\check R-\check R^{-1}=(q-q^{-1})\,\mathrm{id}$。特别地，$q^2\ne1$ 时 $\check R^2\ne\mathrm{id}$：交换两次不等于没动，这是“辫子”而非“置换”。

**经典极限。** $q=1$ 时本征值成为 $+1$（对称张量）与 $-1$（反对称张量），$\check R=P$。

**$P$ 为何不行。** 表示同态必须保持不变子空间 $V_0=\C s$。但 $Ps=e_2\otimes e_1-q^{-1}e_1\otimes e_2$，它与 $s=e_1\otimes e_2-q^{-1}e_2\otimes e_1$ 成比例当且仅当 $q^{-2}=1$。所以 $q^2\ne1$ 时 $P$ 不是表示同态——这是余乘不余交换的直接后果，而 $\check R$ 正是对 $P$ 的修正。

# 易错点

- 望文生义，以为量子群是某种群。它是 Hopf 代数，是包络代数 $U(\mathfrak g)$ 的变形，没有“群元素”构成的底集合；说它是“群”，是因为它的表示范畴像群的表示范畴一样有张量积和对偶。
- 混淆 $R$ 与 $\check R=PR$。Yang–Baxter 方程 $R_{12}R_{13}R_{23}=R_{23}R_{13}R_{12}$ 是对 $R$ 写的，辫子关系 $\check R_1\check R_2\check R_1=\check R_2\check R_1\check R_2$ 是对 $\check R$ 写的；与量子群的作用交换的是 $\check R$。
- 认为交换两次等于恒等。在辫子范畴中 $c_{W,V}\circ c_{V,W}$ 一般不是恒等，所以作用在 $V^{\otimes n}$ 上的是辫群而不是对称群，这正是能得到扭结不变量的原因。
- 以为 $q$ 取任何值时表示论都与经典情形平行。$q$ 是单位根时 $[n]$ 可能为零，完全可约性失效，表示论性质完全不同——而这恰好是与共形场论和三维拓扑最相关的情形。
- 把晶体基当作 $q\to1$ 的极限。经典极限是 $q\to1$；晶体出现在 $q\to0$，那里表示“冻结”成组合对象。

# 题库

## [fill] 难度2
$q$-整数定义为 $[n]=\frac{q^n-q^{-n}}{q-q^{-1}}$。当 $q=2$ 时，$[3]=$ ____

= 21/4

### 解析
$[3]=q^2+1+q^{-2}=4+1+\frac14=\frac{21}{4}$。也可直接代入：$\frac{8-\frac18}{2-\frac12}=\frac{63/8}{3/2}=\frac{21}{4}$。注意 $[3]\ne3$，只有 $q\to1$ 时 $[n]\to n$。

## [choice] 难度2
李代数 $\mathfrak g$ 的包络代数 $U(\mathfrak g)$ 是 Hopf 代数，其中 $x\in\mathfrak g$ 的余乘为

- ( ) $\Delta(x)=x\otimes x$
- (x) $\Delta(x)=x\otimes1+1\otimes x$
- ( ) $\Delta(x)=x\otimes1$
- ( ) $\Delta(x)=1\otimes1$

### 解析
余乘规定元素怎样作用在张量积表示上。李代数元素按莱布尼茨法则作用：$x(v\otimes w)=xv\otimes w+v\otimes xw$，即 $\Delta(x)=x\otimes1+1\otimes x$。$\Delta(g)=g\otimes g$ 是群元素的余乘规则，不适用于李代数元素。

## [tf] 难度2
量子群 $U_q(\mathfrak{sl}_2)$ 是一个李群，参数 $q$ 是它的一个群元素。

= 错

### 解析
$U_q(\mathfrak{sl}_2)$ 是一个非交换、非余交换的 Hopf 代数，是包络代数 $U(\mathfrak{sl}_2)$ 的单参数变形；$q$ 是变形参数（一个复数），不是群元素。“量子群”只是沿用下来的名称。

## [choice] 难度3
$U_q(\mathfrak{sl}_2)$ 的二维表示 $V$ 上，$\check R\in\operatorname{End}(V\otimes V)$（按正文的归一化）的本征值及其重数是

- ( ) $1$（三重）与 $-1$（一重）
- ( ) $q$（二重）与 $q^{-1}$（二重）
- (x) $q$（三重）与 $-q^{-1}$（一重）
- ( ) $q$（一重）与 $-q^{-1}$（三重）

### 解析
$V\otimes V=V_2\oplus V_0$，$\check R$ 与量子群作用交换，在每个不可约分量上是数乘：在三维的 $V_2$ 上为 $q$，在一维的 $V_0$ 上为 $-q^{-1}$。$1$ 与 $-1$ 是 $q=1$ 时对换 $P$ 在对称与反对称张量上的本征值；重数 $3$ 与 $1$ 来自分量的维数，不能颠倒。

## [tf] 难度3
$U_q(\mathfrak{sl}_2)$（$q^2\ne1$）是余交换的，因此对换 $P:V\otimes W\to W\otimes V$ 是表示之间的同构。

= 错

### 解析
$\Delta(E)=E\otimes K+1\otimes E$，交换两个因子得 $K\otimes E+E\otimes1\ne\Delta(E)$，所以不余交换。相应地 $P$ 不是表示同态（例 2 中 $P$ 不保持平凡子表示 $\C s$）。取代它的是 $\check R=P\circ\mathcal R$。

## [multi] 难度4
设 $q$ 不是单位根，$V$ 是 $U_q(\mathfrak{sl}_2)$ 的二维表示。下列说法正确的有

- (x) $V_m\otimes V_n$ 的不可约分解与经典 $\mathfrak{sl}_2$ 的 Clebsch–Gordan 规则相同
- (x) 令 $\sigma_i$ 作用为第 $i$、$i+1$ 个因子上的 $\check R$，就得到辫群 $B_n$ 在 $V^{\otimes n}$ 上的表示
- (x) $q\to1$ 时 $\check R$ 退化为对换 $P$，上述辫群表示经由对称群 $S_n$ 分解
- ( ) 对所有 $q$ 都有 $\check R^2=\mathrm{id}$
- ( ) 晶体基是表示在 $q\to1$ 时的极限

### 解析
$q$ 非单位根时表示论与经典平行，所以 Clebsch–Gordan 规则不变；辫子关系保证 $\sigma_i\mapsto\check R_{i,i+1}$ 是辫群表示；$q=1$ 时 $\check R=P$，$P^2=\mathrm{id}$，表示降到 $S_n$ 上。“$\check R^2=\mathrm{id}$ 总成立”是错的：由 Hecke 关系 $\check R^2=(q-q^{-1})\check R+1$，只有 $q^2=1$ 时才是恒等。把晶体基说成 $q\to1$ 的极限也错：晶体基出现在 $q\to0$。

## [open] 难度4
设 $P$ 是 $V\otimes V$ 上的对换，$R(u)=u\cdot\mathrm{id}+P$。证明它满足带谱参数的 Yang–Baxter 方程

$$R_{12}(u-v)\,R_{13}(u)\,R_{23}(v)=R_{23}(v)\,R_{13}(u)\,R_{12}(u-v).$$

### 解析
记 $P_{ij}$ 为交换 $V^{\otimes3}$ 第 $i$、$j$ 个因子的算子，它们给出对称群 $S_3$ 的表示，$P_{ij}$ 对应对换 $(ij)$。先记下 $S_3$ 中的恒等式。两个三轮换：

$$C:=P_{13}P_{23}=P_{12}P_{13}=P_{23}P_{12},\qquad C^{-1}=P_{23}P_{13}=P_{13}P_{12}=P_{12}P_{23},$$

以及 $P_{12}P_{13}P_{23}=P_{23}P_{13}P_{12}=P_{13}$。（都可以通过追踪 $1,2,3$ 的去向直接验证；例如 $P_{13}P_{23}$ 与 $P_{12}P_{13}$ 都把基向量 $a\otimes b\otimes c$ 映为同一个向量。）

展开左边，令 $w=u-v$：

$$(w+P_{12})(u+P_{13})(v+P_{23})=wuv+wu\,P_{23}+wv\,P_{13}+uv\,P_{12}+w\,P_{13}P_{23}+u\,P_{12}P_{23}+v\,P_{12}P_{13}+P_{12}P_{13}P_{23}.$$

展开右边：

$$(v+P_{23})(u+P_{13})(w+P_{12})=wuv+wu\,P_{23}+wv\,P_{13}+uv\,P_{12}+w\,P_{23}P_{13}+u\,P_{23}P_{12}+v\,P_{13}P_{12}+P_{23}P_{13}P_{12}.$$

常数项、含单个 $P_{ij}$ 的项、三重乘积项分别相等。剩下的二重乘积项之差为

$$w\,(C-C^{-1})+u\,(C^{-1}-C)+v\,(C-C^{-1})=(w-u+v)(C-C^{-1})=0,$$

因为 $w=u-v$。所以两边相等。注意这里恰好用到了谱参数以“差”的形式出现：若三个参数任意，等式不成立。这个有理 R 矩阵对应的代数结构是 Yangian，对应的可解模型是海森堡自旋链。

## [open] 难度5
设 $(A,\Delta,\mathcal R)$ 是拟三角 Hopf 代数，即 $\mathcal R\in A\otimes A$ 可逆，且

$$\Delta^{\mathrm{op}}(x)\,\mathcal R=\mathcal R\,\Delta(x)\ (\forall x\in A),\qquad(\Delta\otimes\mathrm{id})\mathcal R=\mathcal R_{13}\mathcal R_{23},$$

其中 $\Delta^{\mathrm{op}}=\tau\circ\Delta$。证明 $\mathcal R$ 满足 Yang–Baxter 方程 $\mathcal R_{12}\mathcal R_{13}\mathcal R_{23}=\mathcal R_{23}\mathcal R_{13}\mathcal R_{12}$，并说明它对表示的含义。

### 解析
写 $\mathcal R=\sum_ia_i\otimes b_i$。

**第一步。** 由第二个条件，

$$\mathcal R_{12}\mathcal R_{13}\mathcal R_{23}=\mathcal R_{12}\cdot(\Delta\otimes\mathrm{id})(\mathcal R)=\sum_i\mathcal R\,\Delta(a_i)\otimes b_i.$$

**第二步。** 对每个 $a_i$ 用第一个条件 $\mathcal R\,\Delta(a_i)=\Delta^{\mathrm{op}}(a_i)\,\mathcal R$：

$$\sum_i\mathcal R\,\Delta(a_i)\otimes b_i=\sum_i\Delta^{\mathrm{op}}(a_i)\,\mathcal R\otimes b_i=(\Delta^{\mathrm{op}}\otimes\mathrm{id})(\mathcal R)\cdot\mathcal R_{12}.$$

**第三步。** $(\Delta^{\mathrm{op}}\otimes\mathrm{id})(\mathcal R)$ 是把 $(\Delta\otimes\mathrm{id})(\mathcal R)=\mathcal R_{13}\mathcal R_{23}$ 的前两个张量因子对调的结果。对调前两个因子把 $\mathcal R_{13}$ 变成 $\mathcal R_{23}$、把 $\mathcal R_{23}$ 变成 $\mathcal R_{13}$，且对调是代数同态，保持乘积的次序，所以

$$(\Delta^{\mathrm{op}}\otimes\mathrm{id})(\mathcal R)=\mathcal R_{23}\mathcal R_{13}.$$

合起来：$\mathcal R_{12}\mathcal R_{13}\mathcal R_{23}=\mathcal R_{23}\mathcal R_{13}\mathcal R_{12}$。

**含义。** 对 $A$ 的任意表示 $V$，把 $\mathcal R$ 在 $V\otimes V$ 上的作用记为 $R$，则 $R$ 满足 Yang–Baxter 方程，$\check R=PR$ 满足辫子关系；而第一个条件恰好说明 $\check R$ 与 $A$ 的作用交换：对 $x\in A$，$P\,\mathcal R\,\Delta(x)=P\,\Delta^{\mathrm{op}}(x)\,\mathcal R=\Delta(x)\,P\,\mathcal R$。于是不必再去解三次方程组——Yang–Baxter 方程的解由 Hopf 代数的结构自动给出，这就是 Drinfeld“量子群”观点的力量。
