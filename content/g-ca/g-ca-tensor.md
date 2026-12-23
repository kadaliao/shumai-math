---
id: g-ca-tensor
summary: 张量积把双线性映射线性化，平坦模保持单射，完备化与 Hensel 引理把“模 m 的近似解”提升为真解。
---

# 直觉

线性代数里，$V\otimes W$ 是“让 $v\otimes w$ 对两个变量分别线性”的最自由的空间，维数相乘。把域换成环以后，同样的构造威力大得多，因为它同时是三件事的统一语言：**换系数**（实多项式看成复多项式，$\C\otimes_\R\R[x]=\C[x]$）、**取商**（$A/I\otimes_AM=M/IM$）、**局部化**（$S^{-1}A\otimes_AM=S^{-1}M$）。代价是直觉会失灵：$\Z/2\otimes_\Z\Z/3=0$，两个非零模的张量积可以是零。

张量积会不会破坏单射？如果 $-\otimes N$ 把单射变成单射，就称 $N$ 平坦。平坦是“没有挠”这一想法的精确化，几何上它保证一族图形“连续地”变化，不会在某个参数处突然多出一块。

完备化则是另一种“聚焦到一点”的办法，比局部化更狠：不仅允许分母，还允许无穷级数。$\Z$ 沿素数 $p$ 完备化得到 $p$-进整数 $\Z_p$，$k[x]$ 沿 $(x)$ 完备化得到 $k[[x]]$。在完备的环里可以做 Newton 迭代：一个方程只要“模 $p$ 有单根”，就一定有真正的根。这就是 Hensel 引理。本节的环都是含幺交换环；**Noether 环**指每个理想都有限生成的环。

# 讲解

## 张量积的泛性质

设 $M,N,P$ 是 $A$-模。映射 $\beta\colon M\times N\to P$ 称为 **$A$-双线性**的，如果它对每个变量分别是 $A$-线性的。

**定理.** 存在 $A$-模 $M\otimes_AN$ 和双线性映射 $(x,y)\mapsto x\otimes y$，使得任何双线性映射 $\beta\colon M\times N\to P$ 都唯一地分解为 $\beta(x,y)=\tilde\beta(x\otimes y)$，其中 $\tilde\beta\colon M\otimes_AN\to P$ 是 $A$-线性的。它在唯一同构意义下唯一。

构造：取以 $M\times N$ 为基的自由模，模掉双线性关系生成的子模。$M\otimes_AN$ 由**纯张量** $x\otimes y$ 生成，一般元素是纯张量的有限和，表示法不唯一。

基本同构（都用泛性质证明）：

| 同构 | 说明 |
| --- | --- |
| $A\otimes_AM\cong M$ | 单位 |
| $M\otimes N\cong N\otimes M$，$(M\otimes N)\otimes P\cong M\otimes(N\otimes P)$ | 交换、结合 |
| $\left(\bigoplus_iM_i\right)\otimes N\cong\bigoplus_i(M_i\otimes N)$ | 与直和交换，故 $A^m\otimes A^n\cong A^{mn}$ |
| $(A/I)\otimes_AM\cong M/IM$ | 取商 |
| $S^{-1}A\otimes_AM\cong S^{-1}M$ | 局部化 |
| $\operatorname{Hom}_A(M\otimes N,P)\cong\operatorname{Hom}_A(M,\operatorname{Hom}_A(N,P))$ | 伴随性 |

由伴随性得到**右正合性**：若 $M'\to M\to M''\to0$ 正合，则 $M'\otimes N\to M\otimes N\to M''\otimes N\to0$ 正合。但左端的单射一般不保持。

**代数的张量积.** 若 $B,C$ 是 $A$-代数，$B\otimes_AC$ 按 $(b\otimes c)(b'\otimes c')=bb'\otimes cc'$ 成为 $A$-代数。**基变换**公式：

$$B\otimes_AA[x_1,\dots,x_n]/(f_1,\dots,f_r)\cong B[x_1,\dots,x_n]/(f_1,\dots,f_r).$$

例如 $k[x]\otimes_kk[y]\cong k[x,y]$。

## 平坦模

$A$-模 $N$ 称为**平坦**的，如果函子 $-\otimes_AN$ 正合；由右正合性，这等价于：对任何单射 $M'\hookrightarrow M$，$M'\otimes N\to M\otimes N$ 仍是单射。

- 自由模平坦；投射模（自由模的直和项）平坦；分式环 $S^{-1}A$ 是平坦 $A$-模（局部化正合）。
- **理想判别法**：$N$ 平坦，当且仅当对每个有限生成理想 $I\subseteq A$，乘法映射 $I\otimes_AN\to N$ 是单射。
- 若 $N$ 平坦，$a\in A$ 不是零因子，则 $a$ 在 $N$ 上的乘法是单射。所以**整环上平坦模无挠**。在主理想整环（更一般地 Dedekind 整环）上，**平坦 $\iff$ 无挠**。
- 平坦是局部性质：$N$ 平坦当且仅当每个 $N_{\mathfrak m}$ 是平坦 $A_{\mathfrak m}$-模。
- Noether 局部环上的**有限生成**平坦模是自由模。

对照：$\Q$ 是平坦 $\Z$-模（无挠），但不是自由模；$\Z/n$（$n\ge2$）不平坦；$k[x,y]$ 的理想 $(x,y)$ 无挠却不平坦（例 2），说明“平坦 $\iff$ 无挠”在二维时失效。

## $I$-进完备化

设 $I\subseteq A$ 是理想。商环构成逆向系统 $\cdots\to A/I^3\to A/I^2\to A/I$，它的逆向极限

$$\widehat A=\varprojlim_nA/I^n=\left\{(a_n)_{n\ge1}:\ a_n\in A/I^n,\ a_{n+1}\equiv a_n\ (\mathrm{mod}\ I^n)\right\}$$

称为 $A$ 的 **$I$-进完备化**。自然映射 $A\to\widehat A$ 的核是 $\bigcap_nI^n$。对模同样有 $\widehat M=\varprojlim M/I^nM$。若 $A\to\widehat A$ 是同构，称 $A$ 是 $I$-进完备的。

- $\Z$ 的 $(p)$-进完备化是 $p$-进整数环 $\Z_p$：元素是相容的剩余类序列，或形式和 $\sum_{i\ge0}c_ip^i$，$0\le c_i<p$。
- $k[x_1,\dots,x_n]$ 沿 $(x_1,\dots,x_n)$ 的完备化是 $k[[x_1,\dots,x_n]]$。

**定理.** 设 $A$ 是 Noether 环。

1. （Krull 交定理）若 $I$ 含于 Jacobson 根（例如 $A$ 是局部环，$I\ne A$），则 $\bigcap_nI^n=0$，$A\hookrightarrow\widehat A$。
2. $\widehat A$ 是 Noether 环，且是平坦 $A$-代数。
3. 对有限生成模 $M$，$\widehat M\cong\widehat A\otimes_AM$；完备化在有限生成模上是正合的（证明依赖 Artin–Rees 引理）。
4. 若 $(A,\mathfrak m)$ 是局部环，则 $\mathfrak m$-进完备化 $\widehat A$ 是局部环，极大理想为 $\mathfrak m\widehat A$，$\widehat A/\mathfrak m^n\widehat A\cong A/\mathfrak m^n$，$\dim\widehat A=\dim A$，且 $A$ 正则当且仅当 $\widehat A$ 正则。

完备化看到的是“形式邻域”，比局部环更细：结点曲线 $y^2=x^2(1+x)$ 在原点的局部环是整环，而完备化 $k[[x,y]]/(y^2-x^2(1+x))$ 中（特征不为 $2$）$\sqrt{1+x}$ 是幂级数，方程分解为 $(y-x\sqrt{1+x})(y+x\sqrt{1+x})=0$，两个分支被分开了。

## Hensel 引理

**定理（Hensel）.** 设 $(A,\mathfrak m,k)$ 是 $\mathfrak m$-进完备的局部环，$f\in A[x]$ 是首一多项式，$\bar f\in k[x]$ 是它模 $\mathfrak m$ 的像。

1. **单根形式**：若 $a_0\in A$ 满足 $f(a_0)\in\mathfrak m$ 且 $f'(a_0)\notin\mathfrak m$，则存在唯一的 $a\in A$ 使 $f(a)=0$ 且 $a\equiv a_0\pmod{\mathfrak m}$。
2. **分解形式**：若 $\bar f=\bar g\bar h$，$\bar g,\bar h\in k[x]$ 首一且互素，则存在首一的 $g,h\in A[x]$ 使 $f=gh$，且 $g,h$ 模 $\mathfrak m$ 分别为 $\bar g,\bar h$。

单根形式的证明就是 Newton 迭代 $a_{n+1}=a_n-\frac{f(a_n)}{f'(a_n)}$：由 Taylor 展开 $f(a_n+h)=f(a_n)+f'(a_n)h+h^2(\cdots)$，取 $h=-f(a_n)/f'(a_n)$ 得 $f(a_{n+1})\in(f(a_n))^2$，于是 $f(a_n)\in\mathfrak m^{2^n}$，序列 $(a_n)$ 是 Cauchy 列，由完备性收敛到一个根。

典型应用：$p$ 为奇素数时，$p$-进单位 $u\in\Z_p^\times$ 是平方当且仅当 $u\bmod p$ 是 $\F_p$ 中的平方；$\Z_p$ 含有全部 $p-1$ 次单位根（$x^{p-1}-1$ 在 $\F_p$ 上有 $p-1$ 个单根）。

# 例题

## 例 1：三个张量积的计算

计算 (1) $\Z/4\otimes_\Z\Z/6$；(2) $\Q\otimes_\Z\Z/n$；(3) $\C\otimes_\R\C$（作为环）。

### 解

**(1)** 用 $(A/I)\otimes M\cong M/IM$：$\Z/4\otimes\Z/6\cong(\Z/6)/4(\Z/6)$。在 $\Z/6$ 中 $4$ 生成的子群是 $\{0,4,2\}=2\Z/6$（因为 $\gcd(4,6)=2$），商是 $\Z/2$。一般地

$$\Z/m\otimes_\Z\Z/n\cong\Z/\gcd(m,n).$$

**(2)** 对任意纯张量，$q\otimes x=\frac qn\cdot n\otimes x=\frac qn\otimes nx=\frac qn\otimes0=0$。纯张量生成整个模，所以 $\Q\otimes_\Z\Z/n=0$。“可除”与“挠”相遇，张量积消失。

**(3)** 写 $\C=\R[x]/(x^2+1)$，用基变换公式：

$$\C\otimes_\R\C\cong\C[x]/(x^2+1)=\C[x]/\big((x-i)(x+i)\big)\cong\C\times\C,$$

最后一步是中国剩余定理。所以两个域的张量积不一定是域，甚至不是整环：$(1\otimes i-i\otimes1)(1\otimes i+i\otimes1)=1\otimes(-1)-(-1)\otimes1=0$。

## 例 2：无挠而不平坦的模

设 $A=k[x,y]$，$\mathfrak m=(x,y)$。证明 $\mathfrak m$ 是无挠 $A$-模，但不是平坦 $A$-模。

### 解

**无挠.** $\mathfrak m\subseteq A$，$A$ 是整环，非零元乘以非零元不为零。

**不平坦.** 若 $\mathfrak m$ 平坦，对单射 $\mathfrak m\hookrightarrow A$ 作 $-\otimes_A\mathfrak m$，得到的乘法映射

$$\mu\colon\mathfrak m\otimes_A\mathfrak m\to A\otimes_A\mathfrak m=\mathfrak m,\qquad a\otimes b\mapsto ab$$

应当是单射。考虑 $\xi=x\otimes y-y\otimes x$，显然 $\mu(\xi)=xy-yx=0$。下面证明 $\xi\ne0$。

令 $V=\mathfrak m/\mathfrak m^2$，它是 $k=A/\mathfrak m$ 上以 $\bar x,\bar y$ 为基的二维空间。映射 $\mathfrak m\times\mathfrak m\to V\otimes_kV$，$(a,b)\mapsto\bar a\otimes\bar b$ 是 $A$-双线性的（$A$ 通过 $A\to k$ 作用在右边），由泛性质诱导 $A$-线性映射 $\pi\colon\mathfrak m\otimes_A\mathfrak m\to V\otimes_kV$。于是

$$\pi(\xi)=\bar x\otimes\bar y-\bar y\otimes\bar x.$$

$V\otimes_kV$ 是四维的，$\bar x\otimes\bar y$ 与 $\bar y\otimes\bar x$ 是其中两个不同的基向量，所以 $\pi(\xi)\ne0$，从而 $\xi\ne0$。

$\mu$ 不是单射，$\mathfrak m$ 不平坦。注意这里不能把 $x\otimes y$ 写成 $xy\otimes1$：$1\notin\mathfrak m$，标量只能在 $A$ 的元素与 $\mathfrak m$ 的元素之间挪动。

## 例 3：用 Hensel 引理在 $\Z_5$ 中开方

证明 $-1$ 在 $\Z_5$ 中有平方根，并求满足 $a\equiv2\pmod5$ 的那个平方根 $a$ 模 $125$ 的值。

### 解

令 $f(x)=x^2+1$。$f(2)=5\equiv0\pmod5$，$f'(2)=4\not\equiv0\pmod5$。$\Z_5$ 是完备局部环，由 Hensel 引理存在唯一的 $a\in\Z_5$，$a^2=-1$，$a\equiv2\pmod5$。

**提升到模 $25$.** 设 $a\equiv2+5t\pmod{25}$。

$$(2+5t)^2+1=5+20t+25t^2\equiv5(1+4t)\pmod{25}.$$

需要 $1+4t\equiv0\pmod5$，即 $t\equiv1$。所以 $a\equiv7\pmod{25}$。检验：$7^2+1=50$。

**提升到模 $125$.** 设 $a\equiv7+25s\pmod{125}$。

$$(7+25s)^2+1=50+350s+625s^2\equiv25(2+14s)\pmod{125}.$$

需要 $2+14s\equiv0\pmod5$，即 $4s\equiv3$，$s\equiv2$。所以 $a\equiv57\pmod{125}$。检验：$57^2+1=3250=26\times125$。

每一步都是解一个模 $5$ 的**一次**同余方程，可解性正来自 $f'(a_0)=2a_0\not\equiv0\pmod5$。继续下去得到 $a=2+1\cdot5+2\cdot5^2+\cdots\in\Z_5$。

# 易错点

- 以为张量积的元素都是纯张量 $x\otimes y$。一般元素是纯张量的有限和；定义映射时要用泛性质，不能只在纯张量上“指定取值”而不验证双线性。
- 脱离所在的模谈“$x\otimes y=0$”。$2\otimes1$ 在 $\Z\otimes\Z/2$ 中等于 $1\otimes2=0$，但在 $2\Z\otimes\Z/2$ 中不为零（$2\Z\cong\Z$，$2\Z\otimes\Z/2\cong\Z/2$，$2\otimes1$ 是生成元）。
- 认为无挠就平坦。这对主理想整环和 Dedekind 整环成立，对一般整环不成立：$(x,y)\subset k[x,y]$ 是反例。
- 把完备化与局部化混淆。$\Z_{(p)}\subsetneq\Z_p$：前者是可数的、由分数组成，后者不可数；$\sqrt{-1}\in\Z_5$ 但 $\sqrt{-1}\notin\Z_{(5)}\subset\Q$。
- 用 Hensel 引理时不检查导数。$x^2-5$ 模 $5$ 有根 $0$，但 $f'(0)=0$，引理不适用；事实上 $5$ 在 $\Z_5$ 中没有平方根。

# 题库

## [fill] 难度1
$\Z/12\otimes_\Z\Z/18$ 的元素个数是 ____。

= 6

### 解析
$\Z/m\otimes_\Z\Z/n\cong\Z/\gcd(m,n)$，$\gcd(12,18)=6$，所以张量积是 $\Z/6$，有 $6$ 个元素。答 $216$ 是把张量积当成了直积（把阶相乘）；答 $36$ 是用了最小公倍数。

## [tf] 难度2
$\Q\otimes_\Z\Z/5\Z=0$。

= 对

### 解析
对任意 $q\in\Q$，$x\in\Z/5$：$q\otimes x=\frac q5\cdot5\otimes x=\frac q5\otimes5x=0$。纯张量全为零，所以张量积为零。也可以用局部化：$\Q\otimes M=S^{-1}M$，$S=\Z\setminus\{0\}$，而 $5\in S$ 零化 $\Z/5$。

## [choice] 难度2
环 $\Q(i)\otimes_\Q\Q(\sqrt2)$ 同构于

- (x) 域 $\Q(\sqrt2,\ i)$
- ( ) $\Q(\sqrt2)\times\Q(\sqrt2)$
- ( ) $\Q(i)\times\Q(i)$
- ( ) 零环

### 解析
$\Q(i)=\Q[x]/(x^2+1)$，由基变换 $\Q(i)\otimes_\Q\Q(\sqrt2)\cong\Q(\sqrt2)[x]/(x^2+1)$。$\Q(\sqrt2)\subset\R$ 中 $-1$ 没有平方根，$x^2+1$ 不可约，商是域 $\Q(\sqrt2,i)$，在 $\Q$ 上是 $4$ 维的。对比 $\C\otimes_\R\C\cong\C\times\C$：那里 $x^2+1$ 在另一个因子 $\C$ 上分裂，这里 $x^2+1$ 在 $\Q(\sqrt2)$ 上不分裂。

## [multi] 难度3
下列 $\Z$-模中平坦的有

- (x) $\Q$
- ( ) $\Z/6\Z$
- (x) $\Z\left[\frac12\right]$
- (x) $\Z\oplus\Z$
- ( ) $\Q/\Z$

### 解析
$\Z$ 是主理想整环，平坦等价于无挠。$\Q$、$\Z[\frac12]$（都是 $\Z$ 的分式环）与自由模 $\Z\oplus\Z$ 无挠，平坦。$\Z/6$ 的每个元素被 $6$ 零化；$\Q/\Z$ 中 $\frac12+\Z$ 被 $2$ 零化，都有挠，不平坦。

## [tf] 难度3
设 $A$ 是整环，则每个无挠 $A$-模都是平坦的。

= 错

### 解析
反例：$A=k[x,y]$，$N=(x,y)$。它是整环的理想，无挠；但 $N\otimes_AN\to N$ 把非零元 $x\otimes y-y\otimes x$ 映成 $0$，不单，所以 $N$ 不平坦。命题对主理想整环和 Dedekind 整环成立，对一般整环不成立；反方向“平坦 $\Rightarrow$ 无挠”则对所有整环成立。

## [fill] 难度3
由 Hensel 引理，$\Z_7$ 中存在唯一的 $a$ 满足 $a^2=2$ 且 $a\equiv3\pmod7$。$a$ 模 $49$ 的最小非负剩余是 ____。

= 10

### 解析
设 $a\equiv3+7t\pmod{49}$。$(3+7t)^2-2=7+42t+49t^2\equiv7(1+6t)\pmod{49}$，需要 $1+6t\equiv0\pmod7$，即 $t\equiv1$。所以 $a\equiv10\pmod{49}$。检验：$10^2-2=98=2\times49$。另一个平方根 $-a\equiv39\pmod{49}$ 模 $7$ 余 $4$，不符合条件。

## [choice] 难度4
下列多项式中，在 $5$-进整数环 $\Z_5$ 中有根的是

- ( ) $x^2-2$
- (x) $x^2+1$
- ( ) $x^2-5$
- ( ) $x^2-3$

### 解析
$x^2+1$：$2^2+1=5\equiv0\pmod5$，导数 $2\cdot2=4\not\equiv0$，由 Hensel 引理有根。$x^2-2$ 与 $x^2-3$：模 $5$ 的平方只有 $0,1,4$，方程模 $5$ 已无解，在 $\Z_5$ 中更无解。$x^2-5$：若 $a^2=5$，取 $5$-进赋值得 $2v_5(a)=1$，不可能；这里模 $5$ 有根 $0$ 但导数为零，Hensel 引理不适用。

## [open] 难度4
设 $N$ 是平坦 $A$-模，$a\in A$ 不是 $A$ 的零因子。证明：$a$ 在 $N$ 上的乘法 $N\to N$，$y\mapsto ay$ 是单射。并由此说明 $\Z/n$（$n\ge2$）不是平坦 $\Z$-模。

### 解析
**证明.** $a$ 不是零因子，意味着乘法映射 $\mu_a\colon A\to A$，$b\mapsto ab$ 是单射，而且它是 $A$-模同态。$N$ 平坦，所以

$$\mu_a\otimes\mathrm{id}_N\colon A\otimes_AN\to A\otimes_AN$$

仍是单射。在标准同构 $A\otimes_AN\cong N$，$b\otimes y\mapsto by$ 之下，$\mu_a\otimes\mathrm{id}_N$ 把 $b\otimes y$ 映到 $ab\otimes y$，对应 $N$ 中的 $by\mapsto aby$，即它就是 $N$ 上乘以 $a$ 的映射。所以乘以 $a$ 在 $N$ 上是单射。

**应用.** 取 $A=\Z$，$a=n\ge2$，它不是零因子。若 $\Z/n$ 平坦，则乘以 $n$ 在 $\Z/n$ 上是单射；但 $n\cdot1=0$ 而 $1\ne0$，矛盾。所以 $\Z/n$ 不平坦。

同样的论证表明：整环上的平坦模无挠（每个非零元 $a$ 都不是零因子，于是 $ay=0\Rightarrow y=0$）。
