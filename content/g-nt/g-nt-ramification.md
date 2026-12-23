---
id: g-nt-ramification
summary: 素数在扩域中怎样分解：$\sum e_if_i=n$，以及分解群、惯性群与 Frobenius 元。
---

# 直觉

把通常的素数放到 Gauss 整数环 $\Z[i]$ 里看，会发生三种不同的事：

- $2=-i(1+i)^2$：变成一个素元的平方（差一个单位）；
- $5=(2+i)(2-i)$，$13=(3+2i)(3-2i)$：裂成两个不同的素元；
- $3,7,11$：仍然是素元。

试几个就会发现规律只取决于 $p$ 模 $4$ 的余数：$p\equiv1$ 时分裂，$p\equiv3$ 时保持为素。Fermat 的二平方和定理（$p\equiv1\pmod4$ 的素数能写成 $a^2+b^2$）就是这条规律的另一种说法。

对一般的数域，问题变成：素数 $p$ 生成的理想 $p\mathcal{O}_K$ 怎样分解为素理想？每个素因子带两个数：指数 $e$（分歧指数）和剩余域的次数 $f$。它们受到一条守恒律 $\sum e_if_i=n$ 的约束。更深一层的问题是“分解方式由什么决定”。当扩张是 Galois 扩张时，答案藏在群里：每个不分歧的素数对应 Galois 群中的一个 Frobenius 元，它的阶就是 $f$。“$p$ 在 $\Q(i)$ 中怎样分解只看 $p\bmod4$”正是因为 $\Q(i)=\Q(\zeta_4)$ 的 Galois 群是 $(\Z/4)^\times$，而 $p$ 的 Frobenius 元就是 $p\bmod4$。

# 讲解

## 基本恒等式

设 $L/K$ 是数域的 $n$ 次扩张，$\mathfrak p$ 是 $\mathcal{O}_K$ 的非零素理想。在 $\mathcal{O}_L$ 中
$$\mathfrak p\mathcal{O}_L=\mathfrak P_1^{e_1}\cdots\mathfrak P_g^{e_g}.$$
$e_i=e(\mathfrak P_i\mid\mathfrak p)$ 称为**分歧指数**；剩余域 $k(\mathfrak P_i)=\mathcal{O}_L/\mathfrak P_i$ 是 $k(\mathfrak p)=\mathcal{O}_K/\mathfrak p$ 的有限扩张，次数 $f_i=f(\mathfrak P_i\mid\mathfrak p)$ 称为**剩余次数**。

**定理（基本恒等式）** $\displaystyle\sum_{i=1}^ge_if_i=n$。

*证明思路*（$K=\Q$ 的情形）：$\mathcal{O}_L\cong\Z^n$，所以 $\mathcal{O}_L/p\mathcal{O}_L$ 是 $n$ 维 $\F_p$-向量空间。由中国剩余定理 $\mathcal{O}_L/p\mathcal{O}_L\cong\prod\mathcal{O}_L/\mathfrak P_i^{e_i}$，而 $\mathcal{O}_L/\mathfrak P_i^{e_i}$ 有一串长为 $e_i$ 的滤过，每层商都是 $k(\mathfrak P_i)$ 上的一维空间，所以它的 $\F_p$-维数是 $e_if_i$。

术语：

| 名称 | 条件 |
| --- | --- |
| 不分歧 | 所有 $e_i=1$ |
| 分歧 | 某个 $e_i>1$ |
| 完全分裂 | $g=n$，即所有 $e_i=f_i=1$ |
| 惯性 | $g=1$，$e=1$，$f=n$，即 $\mathfrak p\mathcal{O}_L$ 仍是素理想 |
| 完全分歧 | $g=1$，$e=n$，$f=1$ |

**定理（Dedekind）** 素数 $p$ 在数域 $K$ 中分歧当且仅当 $p\mid d_K$。所以只有有限个素数分歧；结合 Minkowski 的结论 $|d_K|>1$，每个 $K\ne\Q$ 至少有一个分歧的素数。

实际计算用上一节的 Kummer–Dedekind 定理：$\mathcal{O}_K=\Z[\alpha]$ 时，$f\bmod p$ 的分解 $\prod\bar g_i^{e_i}$ 直接给出 $e_i$ 与 $f_i=\deg g_i$。

## 二次域中的分解律

设 $K=\Q(\sqrt d)$，$d$ 无平方因子。对奇素数 $p$：

- $p\mid d$：分歧，$(p)=\mathfrak p^2$；
- $\left(\frac dp\right)=1$：分裂，$(p)=\mathfrak p\mathfrak p'$；
- $\left(\frac dp\right)=-1$：惯性。

对 $p=2$：$d\equiv2,3\pmod4$ 时分歧；$d\equiv1\pmod8$ 时分裂；$d\equiv5\pmod8$ 时惯性。

这是 Kummer–Dedekind 定理的直接推论：看 $x^2-d$（或 $x^2-x+\frac{1-d}{4}$）模 $p$ 有重根、有两个不同的根，还是不可约。

## Galois 扩张：$efg=n$

设 $L/K$ 是 Galois 扩张，$G=\operatorname{Gal}(L/K)$。$G$ 置换 $\mathfrak p$ 上方的素理想。

**定理** $G$ 在 $\{\mathfrak P_1,\dots,\mathfrak P_g\}$ 上的作用是传递的。因此所有 $e_i$ 相等、所有 $f_i$ 相等，基本恒等式化为
$$efg=n.$$

*证明梗概*：若 $\mathfrak P'$ 不在 $\mathfrak P$ 的轨道里，用中国剩余定理取 $x\in\mathfrak P'$ 且 $x\notin\sigma\mathfrak P$（对一切 $\sigma\in G$）。则 $N_{L/K}(x)=\prod_\sigma\sigma(x)\in\mathfrak P'\cap\mathcal{O}_K=\mathfrak p\subseteq\mathfrak P$，由素性某个 $\sigma(x)\in\mathfrak P$，即 $x\in\sigma^{-1}\mathfrak P$，矛盾。

## 分解群、惯性群与 Frobenius 元

固定 $\mathfrak P\mid\mathfrak p$。

- **分解群** $D_{\mathfrak P}=\{\sigma\in G:\sigma\mathfrak P=\mathfrak P\}$。由轨道–稳定子定理 $|D_{\mathfrak P}|=n/g=ef$。
- $D_{\mathfrak P}$ 的元素诱导剩余域的自同构，得到满同态 $D_{\mathfrak P}\to\operatorname{Gal}(k(\mathfrak P)/k(\mathfrak p))$。它的核是**惯性群** $I_{\mathfrak P}=\{\sigma:\sigma(x)\equiv x\pmod{\mathfrak P}\ \forall x\in\mathcal{O}_L\}$，$|I_{\mathfrak P}|=e$。

对应的不动域给出一座塔 $K\subseteq L^{D}\subseteq L^{I}\subseteq L$：在第一层 $\mathfrak P$ 下方的素理想满足 $e=f=1$，第二层是惯性的（次数 $f$），第三层完全分歧（次数 $e$）。三种现象被分离到了三层。

当 $\mathfrak p$ 不分歧时 $I_{\mathfrak P}=1$，$D_{\mathfrak P}\cong\operatorname{Gal}(k(\mathfrak P)/k(\mathfrak p))$ 是有限域扩张的 Galois 群，由 $x\mapsto x^q$（$q=N(\mathfrak p)$）生成的 $f$ 阶循环群。它在 $D_{\mathfrak P}$ 中的原像是唯一满足
$$\sigma(x)\equiv x^{q}\pmod{\mathfrak P}\quad(\forall x\in\mathcal{O}_L)$$
的元素，称为 **Frobenius 元** $\operatorname{Frob}_{\mathfrak P}$。性质：

- $\operatorname{Frob}_{\mathfrak P}$ 的阶等于 $f$；特别地，$\mathfrak p$ 完全分裂当且仅当 $\operatorname{Frob}_{\mathfrak P}=1$。
- $\operatorname{Frob}_{\tau\mathfrak P}=\tau\operatorname{Frob}_{\mathfrak P}\tau^{-1}$。所以 $\mathfrak p$ 决定 $G$ 的一个共轭类；$G$ 交换时它是一个确定的元素，记作 $\left(\frac{L/K}{\mathfrak p}\right)$（Artin 符号）。
- 若 $K\subseteq M\subseteq L$ 且 $M/K$ 也是 Galois 扩张，则 $\operatorname{Frob}_{\mathfrak P}$ 在 $M$ 上的限制是 $M/K$ 中相应的 Frobenius 元。

**Chebotarev 密度定理**（陈述）：对 $G$ 的每个共轭类 $C$，Frobenius 类等于 $C$ 的素理想的密度是 $|C|/|G|$。特别地，完全分裂的素理想的密度是 $1/|G|$。

## 分圆域

设 $L=\Q(\zeta_m)$，$G\cong(\Z/m)^\times$（$a$ 对应 $\zeta_m\mapsto\zeta_m^a$）。

- $p\nmid m$ 时 $p$ 不分歧，且 $\operatorname{Frob}_p$ 就是 $\zeta_m\mapsto\zeta_m^p$，即 $p\bmod m$。理由：$\operatorname{Frob}_p(\zeta_m)$ 是某个 $\zeta_m^a$ 且模 $\mathfrak P$ 同余于 $\zeta_m^p$，而 $x^m-1$ 模 $p$ 无重根，$m$ 次单位根模 $\mathfrak P$ 两两不同。
- 所以 $f$ 等于 $p$ 在 $(\Z/m)^\times$ 中的阶，$g=\varphi(m)/f$；$p$ 完全分裂当且仅当 $p\equiv1\pmod m$。
- $m=p^k$ 时 $p$ 完全分歧：$(p)=(1-\zeta_m)^{\varphi(m)}$。

# 例题

## 例 1：Gauss 整数中的素数

确定每个素数 $p$ 在 $\Z[i]$ 中的分解，并推出 Fermat 二平方和定理。

### 解

$\Z[i]=\Z[x]/(x^2+1)$，用 Kummer–Dedekind 定理看 $x^2+1$ 模 $p$：

- $p=2$：$x^2+1\equiv(x+1)^2$，所以 $(2)=(2,i+1)^2=(1+i)^2$，分歧。
- $p\equiv1\pmod4$：$-1$ 是模 $p$ 的平方剩余，$x^2+1\equiv(x-a)(x+a)$，$a\not\equiv-a$，所以 $(p)=\mathfrak p\mathfrak p'$，分裂。
- $p\equiv3\pmod4$：$-1$ 是非剩余，$x^2+1$ 不可约，$(p)$ 是素理想，惯性。

$\Z[i]$ 是主理想整环。$p\equiv1\pmod4$ 时 $\mathfrak p=(a+bi)$ 的范数为 $p$，即 $p=a^2+b^2$。反过来 $p\equiv3\pmod4$ 时 $a^2+b^2\equiv3\pmod4$ 无解。例如 $(13)=(3+2i)(3-2i)$，$13=3^2+2^2$。

用 Galois 的语言：$G=\operatorname{Gal}(\Q(i)/\Q)\cong(\Z/4)^\times=\{1,3\}$，奇素数 $p$ 的 Frobenius 元是 $p\bmod4$；它平凡（$p\equiv1$）时 $f=1$、分裂，非平凡（$p\equiv3$）时 $f=2$、惯性。

## 例 2：$\Q(\zeta_7)$ 中的素数

求 $p=7,2,3,13,29$ 在 $L=\Q(\zeta_7)$ 中的 $(e,f,g)$。

### 解

$[L:\Q]=6$，$G\cong(\Z/7)^\times$ 是 $6$ 阶循环群。

- $p=7$：完全分歧，$(7)=(1-\zeta_7)^6$，$(e,f,g)=(6,1,1)$。
- $p=2$：$2^3=8\equiv1\pmod7$，阶为 $3$，$(e,f,g)=(1,3,2)$。对应 $\Phi_7\equiv(x^3+x+1)(x^3+x^2+1)\pmod2$。
- $p=3$：$3$ 是模 $7$ 的原根，阶为 $6$，$(e,f,g)=(1,6,1)$，惯性。
- $p=13$：$13\equiv-1\pmod7$，阶为 $2$，$(e,f,g)=(1,2,3)$。
- $p=29$：$29\equiv1\pmod7$，$(e,f,g)=(1,1,6)$，完全分裂。

再看分解域：$p=2$ 的分解群是 $\{1,2,4\}\subset(\Z/7)^\times$，它的不动域是 $L$ 唯一的二次子域 $\Q(\sqrt{-7})$。按理论，$2$ 应当在这个二次域中分裂；确实 $-7\equiv1\pmod8$。

## 例 3：非 Galois 的三次域 $\Q(\sqrt[3]{2})$

设 $K=\Q(\sqrt[3]{2})$，$\mathcal{O}_K=\Z[\sqrt[3]{2}]$。求 $p=5,7,31$ 的分解型。

### 解

把 $x^3-2$ 模 $p$ 分解。

- $p=5$：$3^3=27\equiv2$，所以 $x^3-2\equiv(x-3)(x^2+3x+4)$。二次因子的判别式 $9-16=-7\equiv3$ 不是模 $5$ 的平方剩余，不可约。故 $(5)=\mathfrak P_1\mathfrak P_2$，$f_1=1$，$f_2=2$，$1\cdot1+1\cdot2=3$。
- $p=7$：模 $7$ 的立方只有 $0,1,6$，$2$ 不是立方，$x^3-2$ 不可约，$(7)$ 惯性，$f=3$。
- $p=31$：$4^3=64\equiv2$，$7^3=343\equiv2$，$20^3=8000\equiv2$，所以 $x^3-2\equiv(x-4)(x-7)(x-20)$，$31$ 完全分裂。

$p=5$ 上方两个素理想的 $f$ 不相等，这在 Galois 扩张中不可能发生，说明 $K/\Q$ 不是 Galois 扩张。在它的 Galois 闭包 $\Q(\sqrt[3]{2},\zeta_3)$（群为 $S_3$）中，$x^3-2$ 模 $p$ 的分解型正是 $\operatorname{Frob}_p$ 作用在三个根上的轮换型：$5$ 对应对换，$7$ 对应 $3$-轮换，$31$ 对应恒等。Chebotarev 定理预言三类素数的密度分别是 $\frac12,\frac13,\frac16$。

# 易错点

- 在非 Galois 扩张中套用 $efg=n$。一般情形只有 $\sum e_if_i=n$，不同素因子的 $e_i,f_i$ 可以不同（例 3 中 $p=5$）。
- 把“惯性”和“不分歧”混为一谈。不分歧只要求 $e=1$；惯性还要求 $g=1$。完全分裂的素数也是不分歧的。
- 认为惯性的素数总存在。若 $\operatorname{Gal}(L/K)$ 不是循环群，则没有素理想惯性，因为不分歧时分解群是循环群。
- Frobenius 元依赖于 $\mathfrak P$ 的选取，只有共轭类由 $\mathfrak p$ 决定；在非交换扩张里写“$\operatorname{Frob}_p$ 是某个元素”是不严格的。
- 用 Kummer–Dedekind 定理时忽略条件 $p\nmid[\mathcal{O}_K:\Z[\alpha]]$。例如在 $\Q(\sqrt5)$ 中用 $x^2-5$ 判断 $p=2$ 会得到错误的“分歧”，正确做法是用 $x^2-x-1$，结论是惯性。

# 题库

## [choice] 难度1
素数 $13$ 在 $\Z[i]$ 中

- (x) 分裂为两个不同素理想的乘积
- ( ) 保持为素（惯性）
- ( ) 分歧，是某个素理想的平方
- ( ) 分裂为四个素理想的乘积

### 解析
$13\equiv1\pmod4$，$-1$ 是模 $13$ 的平方剩余（$5^2=25\equiv-1$），所以 $(13)$ 分裂：$13=(3+2i)(3-2i)$。二次扩张中 $\sum e_if_i=2$，不可能有四个素因子；唯一分歧的素数是 $2$。

## [tf] 难度2
素数 $p$ 在数域 $K$ 中分歧，当且仅当 $p$ 整除域判别式 $d_K$。

= 对

### 解析
这是 Dedekind 的判别式定理。直观上，$p$ 分歧相当于 $\mathcal{O}_K/p\mathcal{O}_K$ 含有幂零元，相当于迹型模 $p$ 退化，也就是 $d_K\equiv0\pmod p$。例如 $\Q(i)$ 的 $d_K=-4$，只有 $2$ 分歧。

## [fill] 难度2
在分圆域 $\Q(\zeta_{13})$ 中，素数 $3$ 上方共有 ____ 个素理想。

= 4

### 解析
$3^3=27\equiv1\pmod{13}$，所以 $3$ 在 $(\Z/13)^\times$ 中的阶是 $3$，剩余次数 $f=3$。$3\nmid13$，$e=1$。于是 $g=\varphi(13)/f=12/3=4$。

## [choice] 难度3
下列素数中，在 $\Q(\sqrt{-5})$ 中惯性（$(p)$ 仍为素理想）的是

- ( ) $3$
- ( ) $5$
- ( ) $7$
- (x) $11$

### 解析
对奇素数 $p\nmid5$，看 Legendre 符号 $\left(\frac{-5}{p}\right)$。$p=3$：$-5\equiv1$，是平方剩余，分裂。$p=7$：$-5\equiv2\equiv3^2$，分裂。$p=11$：$-5\equiv6$，模 $11$ 的平方剩余是 $1,3,4,5,9$，$6$ 不在其中，惯性。$p=5$ 整除 $d_K=-20$，分歧。

## [multi] 难度3
设 $L/K$ 是数域的 Galois 扩张，$G=\operatorname{Gal}(L/K)$，$\mathfrak P$ 是 $\mathfrak p$ 上方的素理想。下列说法正确的有

- (x) $\mathfrak p$ 上方所有素理想的分歧指数相同、剩余次数相同
- (x) 分解群 $D_{\mathfrak P}$ 的阶是 $ef$
- (x) 惯性群 $I_{\mathfrak P}$ 平凡当且仅当 $\mathfrak p$ 在 $L$ 中不分歧
- ( ) 分解群 $D_{\mathfrak P}$ 总是 $G$ 的正规子群

### 解析
$G$ 在 $\mathfrak p$ 上方的素理想上传递地作用，所以各素理想的 $e$、$f$ 相同；由轨道–稳定子定理，$|D_{\mathfrak P}|=|G|/g=ef$；又 $|I_{\mathfrak P}|=e$，所以惯性群平凡当且仅当 $e=1$，即不分歧。“分解群总是正规子群”是错的：不同素理想的分解群互相共轭，$D_{\tau\mathfrak P}=\tau D_{\mathfrak P}\tau^{-1}$，一般不正规。例如 $S_3$ 扩张 $\Q(\sqrt[3]{2},\zeta_3)/\Q$ 中 $p=5$ 的分解群是由一个对换生成的 $2$ 阶子群。

## [tf] 难度3
在 $K=\Q(\sqrt[3]{2})$ 中，$5$ 上方的素理想具有相同的剩余次数。

= 错

### 解析
$x^3-2\equiv(x-3)(x^2+3x+4)\pmod5$，二次因子不可约，所以 $5$ 上方有两个素理想，剩余次数分别为 $1$ 和 $2$。“$e,f$ 都相同”只对 Galois 扩张成立，而 $K/\Q$ 不是 Galois 扩张。

## [open] 难度4
证明：没有素数在 $L=\Q(\zeta_8)=\Q(i,\sqrt2)$ 中惯性。

### 解析
$G=\operatorname{Gal}(L/\Q)\cong(\Z/8)^\times=\{1,3,5,7\}$，每个元素的平方都是 $1$，所以 $G\cong\Z/2\times\Z/2$，不是循环群。

假设素数 $p$ 惯性，即 $g=1,e=1,f=4$。则分解群 $D=G$（阶为 $ef=4$），惯性群 $I$ 平凡，于是 $G=D\cong D/I\cong\operatorname{Gal}(k(\mathfrak P)/\F_p)$。右边是有限域扩张的 Galois 群，是循环群，矛盾。

也可以直接算：$p=2$ 在 $L$ 中完全分歧（$8=2^3$）；奇素数 $p$ 满足 $p^2\equiv1\pmod8$，所以 $p$ 在 $(\Z/8)^\times$ 中的阶 $f\le2$，$g=4/f\ge2$，不惯性。

## [open] 难度5
设 $p,q$ 是不同的奇素数，$p^*=(-1)^{(p-1)/2}p$。已知 $\Q(\zeta_p)$ 中只有 $p$ 分歧。用 Frobenius 元证明 $\left(\frac{p^*}{q}\right)=\left(\frac qp\right)$，并由此推出二次互反律。

### 解析
**第一步：$\Q(\zeta_p)$ 的二次子域是 $\Q(\sqrt{p^*})$。** $G=\operatorname{Gal}(\Q(\zeta_p)/\Q)\cong(\Z/p)^\times$ 是 $p-1$ 阶循环群，有唯一的指数为 $2$ 的子群 $H$（平方元构成），对应唯一的二次子域 $K$。$K$ 中分歧的素数在 $\Q(\zeta_p)$ 中也分歧，所以只可能是 $p$。写 $K=\Q(\sqrt d)$，$d$ 无平方因子。$d_K$ 等于 $d$ 或 $4d$ 且只被 $p$ 整除，故 $d=\pm p$ 且 $d_K=d\equiv1\pmod4$，即 $d=p^*$。

**第二步：用两种方式判断 $q$ 在 $K$ 中是否分裂。** $q\ne p$ 在 $\Q(\zeta_p)$ 中不分歧，Frobenius 元是 $q\bmod p\in(\Z/p)^\times$。它在 $K$ 上的限制是 $K/\Q$ 中 $q$ 的 Frobenius 元，于是
$$q\text{ 在 }K\text{ 中分裂}\iff\operatorname{Frob}_q|_K=1\iff q\bmod p\in H\iff\left(\frac qp\right)=1.$$
另一方面，由二次域的分解律（$q$ 是奇素数且 $q\nmid p^*$），
$$q\text{ 在 }\Q(\sqrt{p^*})\text{ 中分裂}\iff\left(\frac{p^*}{q}\right)=1.$$
两个符号都只取 $\pm1$，所以 $\left(\frac{p^*}{q}\right)=\left(\frac qp\right)$。

**第三步：推出互反律。** 由 Euler 判别法 $\left(\frac{-1}{q}\right)=(-1)^{(q-1)/2}$，所以
$$\left(\frac qp\right)=\left(\frac{p^*}{q}\right)=\left(\frac{-1}{q}\right)^{\frac{p-1}{2}}\left(\frac pq\right)=(-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}\left(\frac pq\right).$$
这就是二次互反律。它的本质是：$q$ 在 $\Q(\sqrt{p^*})$ 中的分解方式只依赖于 $q$ 模 $p$ 的同余类。
