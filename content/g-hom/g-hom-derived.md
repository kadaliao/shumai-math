---
id: g-hom-derived
summary: 用投射或内射分解定义导出函子；Tor 与 Ext 分别度量张量积与 Hom 偏离正合的程度。
---

# 直觉

$\operatorname{Hom}$ 与 $\otimes$ 只保住短正合列的一半。把 $0\to\Z\xrightarrow{2}\Z\to\Z/2\to0$ 张量上 $\Z/2$，得到的 $\Z/2\xrightarrow{0}\Z/2\to\Z/2\to0$ 左边不再是单射，核是一个 $\Z/2$。这个“多出来的核”不是噪音，而是有规律的：它只依赖于 $\Z/2$ 与 $\Z/2$ 这两个模，与用哪个短正合列去探测无关。导出函子的任务就是给这些缺口起名字、算出来，并把只有一半的正合列续成一条长正合列。

办法是“先换成好对象再作用函子”。自由模（更一般地，投射模）对 $\otimes$ 和 $\operatorname{Hom}(P,-)$ 来说没有任何毛病。一个任意的模 $A$ 可以用一串自由模来逼近：先用自由模 $P_0$ 盖住 $A$，再用 $P_1$ 盖住核，如此下去，得到一个**分解** $\cdots\to P_1\to P_0\to A\to0$。把函子作用在分解上（去掉 $A$ 本身），得到一个不再正合的复形，它的同调就是导出函子。分解的选法很多，但任意两种选法链同伦等价，而加性函子保持链同伦，所以结果不依赖选择。

两个最重要的导出函子的名字直接说出了它们的含义：$\operatorname{Tor}$ 来自 torsion（挠），$\operatorname{Tor}_1^{\Z}(\Z/n,B)$ 恰是 $B$ 中被 $n$ 杀死的元素；$\operatorname{Ext}$ 来自 extension（扩张），$\operatorname{Ext}^1(C,A)$ 恰好分类了所有“以 $A$ 为子对象、$C$ 为商”的 $B$。

# 讲解

## 投射分解与内射分解

模 $A$ 的**投射分解**是一个正合列

$$\cdots\to P_2\xrightarrow{d_2}P_1\xrightarrow{d_1}P_0\xrightarrow{\ \varepsilon\ }A\to0,$$

其中每个 $P_n$ 都是投射模。等价地，复形 $P_\bullet$（不含 $A$）连同拟同构 $\varepsilon\colon P_\bullet\to A$。对偶地，**内射分解**是正合列 $0\to A\to I^0\to I^1\to\cdots$，$I^n$ 内射。

$R\text{-}\mathbf{Mod}$ **有足够多的投射对象**（每个模是自由模的商），所以投射分解总存在；它也**有足够多的内射对象**（每个模可嵌入内射模，由 Baer 判别法推出），所以内射分解总存在。

**比较定理.** 设 $P_\bullet\to A$ 是投射分解，$Q_\bullet\to B$ 是任意分解（正合即可），$f\colon A\to B$ 是同态。则存在链映射 $\tilde f\colon P_\bullet\to Q_\bullet$ 提升 $f$，并且任意两个提升链同伦。

**证明梗概.** 逐次数归纳。$\varepsilon_Q\colon Q_0\to B$ 满，由 $P_0$ 的投射性把 $f\varepsilon_P$ 提升为 $\tilde f_0$。假设已构造到 $\tilde f_{n-1}$，则 $\tilde f_{n-1}d$ 落在 $\ker(Q_{n-1}\to Q_{n-2})=\operatorname{im}(Q_n\to Q_{n-1})$ 中（$Q$ 正合），再用 $P_n$ 的投射性提升。同伦的构造完全类似。

**推论.** $A$ 的任意两个投射分解链同伦等价。

## 导出函子

设 $F$ 是右正合的加性协变函子。它的**左导出函子**定义为

$$L_nF(A)=H_n\bigl(F(P_\bullet)\bigr),\qquad P_\bullet\to A\ \text{是投射分解}.$$

由推论，$F(P_\bullet)$ 在链同伦等价意义下不依赖分解的选取，所以 $L_nF(A)$ 良定义。对左正合协变函子 $G$，**右导出函子**为 $R^nG(A)=H^n(G(I^\bullet))$；对左正合**反变**函子（如 $\operatorname{Hom}(-,B)$），用投射分解：$R^nG(A)=H^n(G(P_\bullet))$。

基本性质：

1. $L_0F\cong F$（$F$ 右正合，$F(P_1)\to F(P_0)\to F(A)\to0$ 正合）；同理 $R^0G\cong G$。
2. 若 $P$ 投射，则 $L_nF(P)=0$（$n\ge1$），因为 $P$ 自己就是分解。
3. **长正合列**：短正合列 $0\to A\to B\to C\to0$ 诱导自然的长正合列

$$\cdots\to L_2F(C)\to L_1F(A)\to L_1F(B)\to L_1F(C)\to F(A)\to F(B)\to F(C)\to0 .$$

证明用**马蹄引理**：给定 $A,C$ 的投射分解 $P_\bullet,Q_\bullet$，可以把 $P_n\oplus Q_n$ 拼成 $B$ 的投射分解，得到逐次数分裂的复形短正合列；作用 $F$ 后仍是短正合列，再取同调长正合列。

## Tor 与 Ext 的定义

设 $P_\bullet\to A$ 是投射分解。

$$\operatorname{Tor}_n^R(A,B)=H_n(P_\bullet\otimes_RB),\qquad\operatorname{Ext}^n_R(A,B)=H^n\bigl(\operatorname{Hom}_R(P_\bullet,B)\bigr).$$

即 $\operatorname{Tor}_n(-,B)$ 是 $-\otimes B$ 的左导出函子，$\operatorname{Ext}^n(-,B)$ 是反变函子 $\operatorname{Hom}(-,B)$ 的右导出函子。

**平衡定理.** 也可以分解另一个变量，结果相同：$\operatorname{Tor}_n(A,B)\cong H_n(A\otimes Q_\bullet)$（$Q_\bullet\to B$ 投射分解）；$\operatorname{Ext}^n(A,B)\cong H^n(\operatorname{Hom}(A,I^\bullet))$（$B\to I^\bullet$ 内射分解）。

于是 $\operatorname{Tor}_0=\otimes$，$\operatorname{Ext}^0=\operatorname{Hom}$，并且对两个变量都有长正合列，例如对 $0\to A\to B\to C\to0$ 与任意 $M$：

$$0\to\operatorname{Hom}(C,M)\to\operatorname{Hom}(B,M)\to\operatorname{Hom}(A,M)\to\operatorname{Ext}^1(C,M)\to\operatorname{Ext}^1(B,M)\to\operatorname{Ext}^1(A,M)\to\operatorname{Ext}^2(C,M)\to\cdots$$

**判别法.** 下列各组条件等价：

- $P$ 投射 $\iff\operatorname{Ext}^1(P,B)=0$ 对所有 $B$ $\iff\operatorname{Ext}^n(P,B)=0$ 对所有 $B$ 及 $n\ge1$；
- $I$ 内射 $\iff\operatorname{Ext}^1(A,I)=0$ 对所有 $A$；
- $F$ 平坦 $\iff\operatorname{Tor}_1(F,B)=0$ 对所有 $B$。

## 整数环上的计算

$\Z$（以及任何主理想整环）上，自由模的子模仍自由，所以每个模都有长度为 $1$ 的自由分解 $0\to P_1\to P_0\to A\to0$。因此

$$\operatorname{Tor}_n^{\Z}=0,\quad\operatorname{Ext}^n_{\Z}=0\qquad(n\ge2).$$

对 $A=\Z/m$ 取分解 $0\to\Z\xrightarrow{m}\Z\to\Z/m\to0$。张量 $B$ 得复形 $B\xrightarrow{m}B$；作用 $\operatorname{Hom}(-,B)$ 得复形 $B\xrightarrow{m}B$（次数升高）。记 $B[m]=\{b:mb=0\}$，于是

$$\Z/m\otimes B=B/mB,\quad\operatorname{Tor}_1(\Z/m,B)=B[m];\qquad\operatorname{Hom}(\Z/m,B)=B[m],\quad\operatorname{Ext}^1(\Z/m,B)=B/mB .$$

| $A$ | $B$ | $A\otimes B$ | $\operatorname{Tor}_1(A,B)$ | $\operatorname{Hom}(A,B)$ | $\operatorname{Ext}^1(A,B)$ |
| --- | --- | --- | --- | --- | --- |
| $\Z$ | 任意 $B$ | $B$ | $0$ | $B$ | $0$ |
| $\Z/m$ | $\Z$ | $\Z/m$ | $0$ | $0$ | $\Z/m$ |
| $\Z/m$ | $\Z/n$ | $\Z/d$ | $\Z/d$ | $\Z/d$ | $\Z/d$ |
| $\Z/m$ | $\Q$ | $0$ | $0$ | $0$ | $0$ |
| $\Z/m$ | $\Q/\Z$ | $0$ | $\Z/m$ | $\Z/m$ | $0$ |
| $\Q$ | $\Z$ | $\Q$ | $0$ | $0$ | 非零 |

其中 $d=\gcd(m,n)$。$\operatorname{Tor}$ 与直和交换；$\operatorname{Ext}^n(\bigoplus A_i,B)\cong\prod\operatorname{Ext}^n(A_i,B)$，$\operatorname{Ext}^n(A,\prod B_i)\cong\prod\operatorname{Ext}^n(A,B_i)$。结合有限生成阿贝尔群的结构定理，有限生成情形都可以算出来。两条值得记住的规律：$\Q$ 平坦且内射，所以 $\operatorname{Tor}_1(-,\Q)=0$、$\operatorname{Ext}^1(-,\Q)=0$；$\operatorname{Tor}_1^{\Z}(A,B)$ 永远是挠群，且 $\operatorname{Tor}_1(\Q/\Z,B)$ 同构于 $B$ 的挠子群。

## $\operatorname{Ext}^1$ 与扩张

$C$ 被 $A$ 的一个**扩张**是短正合列 $0\to A\to B\to C\to0$。两个扩张**等价**，若存在同态 $B\to B'$ 与 $A$、$C$ 上的恒等映射一起构成交换图（由短五引理，这样的同态自动是同构）。

**定理.** $C$ 被 $A$ 的扩张的等价类与 $\operatorname{Ext}^1_R(C,A)$ 的元素一一对应，分裂扩张对应 $0$。

对应方式：取 $0\to K\to P\to C\to0$（$P$ 投射），长正合列给出 $\operatorname{Hom}(P,A)\to\operatorname{Hom}(K,A)\to\operatorname{Ext}^1(C,A)\to0$；给定 $\varphi\colon K\to A$，沿 $\varphi$ 作推出 $B=(A\oplus P)/\{(\varphi(k),-k)\}$ 得到扩张，能延拓到 $P$ 的 $\varphi$ 给出分裂扩张。

例如 $\operatorname{Ext}^1_{\Z}(\Z/p,\Z/p)\cong\Z/p$（$p$ 为素数）：共有 $p$ 个等价类。$0$ 对应 $\Z/p\oplus\Z/p$；其余 $p-1$ 个类的中间项都是 $\Z/p^2$，它们互不等价，只是中间的群同构。**等价比“中间项同构”更细。**

## 无穷长的分解

主理想整环之外，分解可以无穷长。设 $R=\Z/4$，$M=\Z/2$。$M$ 不是投射 $R$-模，它有周期的自由分解

$$\cdots\xrightarrow{2}\Z/4\xrightarrow{2}\Z/4\xrightarrow{2}\Z/4\to\Z/2\to0$$

（乘 $2$ 的核与像都是 $\{0,2\}$）。由此 $\operatorname{Tor}_n^{\Z/4}(\Z/2,\Z/2)\cong\Z/2$、$\operatorname{Ext}^n_{\Z/4}(\Z/2,\Z/2)\cong\Z/2$ 对所有 $n\ge0$ 成立（例 2）。同样的现象出现在 $k[x]/(x^2)$ 上。使所有模都有长度不超过 $d$ 的投射分解的最小 $d$ 称为环的**整体维数**：域为 $0$，$\Z$ 为 $1$，$k[x_1,\dots,x_n]$ 为 $n$（Hilbert 合冲定理），$\Z/4$ 为 $\infty$。

# 例题

## 例 1：有限循环群之间的 Tor 与 Ext

计算 $\operatorname{Tor}_n^{\Z}(\Z/4,\Z/6)$ 与 $\operatorname{Ext}^n_{\Z}(\Z/4,\Z/6)$（所有 $n\ge0$）。

### 解

取自由分解 $0\to\Z\xrightarrow{4}\Z\to\Z/4\to0$，即 $P_1=P_0=\Z$，$d_1=4$。

**Tor。** $P_\bullet\otimes\Z/6$ 是复形 $\Z/6\xrightarrow{4}\Z/6$（次数 $1\to0$）。

- $\operatorname{Tor}_0=\operatorname{coker}=(\Z/6)/4(\Z/6)$。$4(\Z/6)=\{0,4,2\}$，商的阶为 $2$，所以 $\operatorname{Tor}_0=\Z/4\otimes\Z/6\cong\Z/2$。
- $\operatorname{Tor}_1=\ker=\{x\in\Z/6:4x=0\}=\{0,3\}\cong\Z/2$。
- $n\ge2$ 时为 $0$。

**Ext。** $\operatorname{Hom}(P_\bullet,\Z/6)$ 是复形 $\Z/6\xrightarrow{4}\Z/6$（次数 $0\to1$），因为 $\operatorname{Hom}(\Z,\Z/6)\cong\Z/6$ 且 $d_1^*$ 仍是乘 $4$。

- $\operatorname{Ext}^0=\ker=\{0,3\}\cong\Z/2$，即 $\operatorname{Hom}(\Z/4,\Z/6)$。
- $\operatorname{Ext}^1=\operatorname{coker}\cong\Z/2$。
- $n\ge2$ 时为 $0$。

四个群都是 $\Z/\gcd(4,6)=\Z/2$，与表格一致。

## 例 2：环 $\Z/4$ 上的无穷多个 Ext

设 $R=\Z/4$。证明 $\Z/2$ 不是投射 $R$-模，并计算 $\operatorname{Ext}^n_R(\Z/2,\Z/2)$ 与 $\operatorname{Tor}_n^R(\Z/2,\Z/2)$。

### 解

**分解。** 满射 $\varepsilon\colon\Z/4\to\Z/2$ 的核是 $\{0,2\}\cong\Z/2$，它又被 $\Z/4\xrightarrow{2}\Z/4$ 盖住，核还是 $\{0,2\}$。如此重复得到周期分解 $\cdots\xrightarrow{2}\Z/4\xrightarrow{2}\Z/4\xrightarrow{\varepsilon}\Z/2\to0$。

**Ext。** $\operatorname{Hom}_R(\Z/4,\Z/2)\cong\Z/2$（由 $1$ 的像决定）。微分 $2^*$ 把 $\varphi$ 送到 $\varphi\circ2=2\varphi=0$。所以 $\operatorname{Hom}_R(P_\bullet,\Z/2)$ 是

$$\Z/2\xrightarrow{0}\Z/2\xrightarrow{0}\Z/2\xrightarrow{0}\cdots,$$

每个次数的上同调都是 $\Z/2$：$\operatorname{Ext}^n_R(\Z/2,\Z/2)\cong\Z/2$，$n\ge0$。

**Tor。** $\Z/4\otimes_R\Z/2\cong\Z/2$，微分是乘 $2$，为零。同理 $\operatorname{Tor}_n^R(\Z/2,\Z/2)\cong\Z/2$，$n\ge0$。

**结论。** 因为 $\operatorname{Ext}^1_R(\Z/2,\Z/2)\ne0$，$\Z/2$ 不是投射 $R$-模（也可直接看：$\Z/4\to\Z/2$ 不分裂）。对比 $\Z$ 上的结果 $\operatorname{Ext}^n_{\Z}(\Z/2,\Z/2)=0$（$n\ge2$）：Ext 与 Tor 依赖于基环。

## 例 3：用内射分解计算 $\operatorname{Ext}^1_{\Z}(A,\Z)$

证明：对有限阿贝尔群 $A$，$\operatorname{Ext}^1_{\Z}(A,\Z)\cong\operatorname{Hom}(A,\Q/\Z)$，并由此重新得到 $\operatorname{Ext}^1(\Z/m,\Z)\cong\Z/m$。

### 解

$\Q$ 与 $\Q/\Z$ 都是可除群，因而是内射 $\Z$-模。所以 $0\to\Z\to\Q\to\Q/\Z\to0$ 是 $\Z$ 的一个内射分解：$I^0=\Q$，$I^1=\Q/\Z$。由平衡定理，

$$\operatorname{Ext}^n(A,\Z)=H^n\bigl(\operatorname{Hom}(A,\Q)\to\operatorname{Hom}(A,\Q/\Z)\bigr).$$

$A$ 有限时，$\operatorname{Hom}(A,\Q)=0$（$\Q$ 无挠）。于是 $\operatorname{Ext}^0(A,\Z)=\operatorname{Hom}(A,\Z)=0$，$\operatorname{Ext}^1(A,\Z)\cong\operatorname{Hom}(A,\Q/\Z)$。

对 $A=\Z/m$：同态 $\Z/m\to\Q/\Z$ 由 $1$ 的像决定，像必须被 $m$ 杀死，即属于 $\{0,\tfrac1m,\dots,\tfrac{m-1}m\}\cong\Z/m$。所以 $\operatorname{Ext}^1(\Z/m,\Z)\cong\Z/m$，与用投射分解算出的 $\Z/m\Z$ 一致。两种分解殊途同归，正是平衡定理的内容。

# 易错点

- 把分解中的 $A$ 留在复形里再作用函子。应当对**去掉 $A$ 的** $P_\bullet$ 作用函子再取同调；留着 $A$ 的话，在次数 $0$ 处得到的是 $0$ 而不是 $F(A)$。
- 混淆 $\operatorname{Ext}^1(\Z/m,\Z)$ 与 $\operatorname{Ext}^1(\Z,\Z/m)$。前者是 $\Z/m$，后者是 $0$（$\Z$ 投射）。$\operatorname{Ext}$ 对两个变量不对称。
- 以为 $\operatorname{Ext}^n$、$\operatorname{Tor}_n$ 在 $n\ge2$ 时总为零。这只在主理想整环等整体维数不超过 $1$ 的环上成立；$\Z/4$、$k[x]/(x^2)$、$k[x,y]$ 上都有非零的高阶项。
- 认为“中间项同构的两个扩张等价”。$\operatorname{Ext}^1(\Z/3,\Z/3)$ 有 $3$ 个元素，但中间项只有 $\Z/3\oplus\Z/3$ 和 $\Z/9$ 两种。
- 用内射分解去算左导出函子或用投射分解去算协变 Hom 的导出函子。规则：协变右正合用投射分解；协变左正合用内射分解；反变左正合（如 $\operatorname{Hom}(-,B)$）用投射分解。

# 题库

## [fill] 难度2
阿贝尔群 $\operatorname{Tor}_1^{\Z}(\Z/10,\Z/4)$ 的阶是 ____。

= 2

### 解析
用分解 $0\to\Z\xrightarrow{10}\Z\to\Z/10\to0$，$\operatorname{Tor}_1(\Z/10,\Z/4)=\{x\in\Z/4:10x=0\}=\{x:2x=0\}=\{0,2\}$，阶为 $2$。一般地 $\operatorname{Tor}_1(\Z/m,\Z/n)\cong\Z/\gcd(m,n)$。答成 $40$ 或 $20$ 是把它与直积或最小公倍数混淆了。

## [choice] 难度2
对正整数 $n\ge2$，$\operatorname{Ext}^1_{\Z}(\Z/n,\Z)$ 同构于

- ( ) $0$
- (x) $\Z/n$
- ( ) $\Z$
- ( ) $\Q/\Z$

### 解析
对分解 $0\to\Z\xrightarrow{n}\Z\to\Z/n\to0$ 作用 $\operatorname{Hom}(-,\Z)$ 得 $\Z\xrightarrow{n}\Z$，余核 $\Z/n\Z$ 就是 $\operatorname{Ext}^1$。它非零说明 $\Z$ 不是内射 $\Z$-模，对应的非平凡扩张是 $0\to\Z\xrightarrow{n}\Z\to\Z/n\to0$ 本身。答 $0$ 往往是与 $\operatorname{Ext}^1(\Z,\Z/n)=0$ 记混了。

## [fill] 难度3
阿贝尔群 $\operatorname{Ext}^1_{\Z}(\Z/4\oplus\Z/6,\ \Z/12)$ 的阶是 ____。

= 24

### 解析
$\operatorname{Ext}$ 把第一个变量的有限直和变成直和：$\operatorname{Ext}^1(\Z/4,\Z/12)\oplus\operatorname{Ext}^1(\Z/6,\Z/12)\cong\Z/\gcd(4,12)\oplus\Z/\gcd(6,12)=\Z/4\oplus\Z/6$，阶为 $4\times6=24$。若先把 $\Z/4\oplus\Z/6$ 错当成循环群 $\Z/24$，会得到 $\gcd(24,12)=12$。

## [tf] 难度3
对任意阿贝尔群 $A$，都有 $\operatorname{Ext}^1_{\Z}(A,\Q)=0$。

= 对

### 解析
$\Q$ 是可除群，因而是内射 $\Z$-模，$\operatorname{Hom}(-,\Q)$ 是正合函子，它的高阶导出函子 $\operatorname{Ext}^n(-,\Q)$（$n\ge1$）恒为零。注意两个变量不能交换：$\operatorname{Ext}^1(\Q,A)=0$ 对所有 $A$ 成立等价于 $\Q$ 是投射（即自由）$\Z$-模，而 $\Q$ 不自由，事实上 $\operatorname{Ext}^1(\Q,\Z)\ne0$。

## [multi] 难度3
关于 $\Z$-模，下列断言正确的有

- (x) $\Q$ 是平坦模，但不是投射模
- (x) $\Q/\Z$ 是内射模
- ( ) $\Z/2$ 是平坦模
- ( ) $\Z$ 是内射模

### 解析
$\Z$ 上平坦等价于无挠，$\Q$ 无挠故平坦；投射等价于自由，$\Q$ 不自由。内射等价于可除，$\Q/\Z$ 可除。$\Z/2$ 有挠，不平坦：$\operatorname{Tor}_1(\Z/2,\Z/2)=\Z/2\ne0$。$\Z$ 不可除，不内射：$\operatorname{Ext}^1(\Z/2,\Z)=\Z/2\ne0$。

## [choice] 难度4
设 $R=\Z/4$，把 $\Z/2$ 看作 $R$-模。关于 $\operatorname{Ext}^n_R(\Z/2,\Z/2)$（$n\ge1$），正确的是

- ( ) 对所有 $n\ge1$ 都为零
- ( ) 只有 $n=1$ 时非零
- ( ) 只有 $n$ 为奇数时非零
- (x) 对所有 $n\ge1$ 都同构于 $\Z/2$

### 解析
$\Z/2$ 在 $\Z/4$ 上有周期自由分解 $\cdots\xrightarrow{2}\Z/4\xrightarrow{2}\Z/4\to\Z/2\to0$。作用 $\operatorname{Hom}_R(-,\Z/2)$ 后每项是 $\Z/2$，微分是乘 $2$ 诱导的零映射，所以每个次数的上同调都是 $\Z/2$。“只有 $n=1$ 时非零”是照搬了 $\Z$ 上的结论；在 $\Z/4$ 上 $\Z/2$ 没有有限长的投射分解。

## [open] 难度4
设 $P$ 是 $R$-模。证明：$P$ 是投射模当且仅当对所有 $R$-模 $B$ 都有 $\operatorname{Ext}^1_R(P,B)=0$。

### 解析
**必要性。** 若 $P$ 投射，则 $\cdots\to0\to P\xrightarrow{\mathrm{id}}P\to0$ 是 $P$ 的投射分解（$P_0=P$，其余为 $0$）。于是 $\operatorname{Hom}(P_\bullet,B)$ 只在次数 $0$ 处非零，$\operatorname{Ext}^n(P,B)=0$ 对所有 $n\ge1$ 成立。

**充分性。** 设 $\operatorname{Ext}^1(P,B)=0$ 对所有 $B$ 成立。要证 $\operatorname{Hom}(P,-)$ 正合；它总是左正合的，只需证它把满射变成满射。设 $g\colon M\to N$ 是满射，$K=\ker g$，则 $0\to K\to M\to N\to0$ 正合。$\operatorname{Ext}^\bullet(P,-)$ 的长正合列给出

$$\operatorname{Hom}(P,M)\xrightarrow{\ g_*\ }\operatorname{Hom}(P,N)\to\operatorname{Ext}^1(P,K)=0,$$

所以 $g_*$ 是满射：每个 $P\to N$ 都能提升到 $M$。这正是投射模的定义。

（等价的说法：取满射 $F\to P$，$F$ 自由，核为 $K$；由 $\operatorname{Ext}^1(P,K)=0$ 得 $\mathrm{id}_P$ 可提升为截面 $P\to F$，$P$ 是自由模的直和项。）

## [open] 难度5
证明 $\operatorname{Ext}^1_{\Z}(\Q,\Z)\ne0$。（提示：用 $\Z$ 的内射分解 $0\to\Z\to\Q\to\Q/\Z\to0$，并比较 $\operatorname{Hom}(\Q,\Q)$ 与 $\operatorname{Hom}(\Q,\Q/\Z)$ 的基数。）

### 解析
因为 $\Q$、$\Q/\Z$ 可除，$0\to\Z\to\Q\xrightarrow{\pi}\Q/\Z\to0$ 是 $\Z$ 的内射分解，所以

$$\operatorname{Ext}^1(\Q,\Z)=\operatorname{coker}\bigl(\pi_*\colon\operatorname{Hom}(\Q,\Q)\to\operatorname{Hom}(\Q,\Q/\Z)\bigr).$$

**$\operatorname{Hom}(\Q,\Q)$ 可数。** 同态 $\varphi\colon\Q\to\Q$ 由 $\varphi(1)$ 决定：$n\varphi(1/n)=\varphi(1)$ 在 $\Q$ 中有唯一解，故 $\varphi(x)=\varphi(1)x$。所以 $\operatorname{Hom}(\Q,\Q)\cong\Q$ 是可数集。

**$\operatorname{Hom}(\Q,\Q/\Z)$ 不可数。** $\Q$ 是子群链 $\Z\subset\tfrac1{2!}\Z\subset\tfrac1{3!}\Z\subset\cdots$ 的并，所以给出同态 $\psi\colon\Q\to\Q/\Z$ 等价于给出一列元素 $y_n=\psi(1/n!)\in\Q/\Z$（$n\ge1$），满足 $(n+1)\,y_{n+1}=y_n$。在可除群 $\Q/\Z$ 中，方程 $(n+1)y=y_n$ 恰有 $n+1$ 个解（任意两个解相差 $\Q/\Z$ 中被 $n+1$ 杀死的元素，共 $n+1$ 个）。于是每一步都有至少 $2$ 种独立的选择，不同的选择序列给出不同的同态，同态总数至少为 $2^{\aleph_0}$，不可数。

可数集的像不可能盖住不可数集，所以 $\pi_*$ 不是满射，$\operatorname{Ext}^1(\Q,\Z)\ne0$（事实上它不可数）。这也再次说明 $\Q$ 不是投射 $\Z$-模。
