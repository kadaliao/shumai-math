---
id: g-nt-ideals
summary: $\mathcal{O}_K$ 中元素的唯一分解可能失败，但理想总能唯一分解成素理想；类群度量失败的程度。
---

# 直觉

在 $\Z[\sqrt{-5}]$ 里，$6$ 有两种分解：
$$6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5}),$$
四个因子都不可约，而且彼此不相伴（单位只有 $\pm1$）。算术基本定理在这里失效了。

Kummer 的想法是：这些“不可约元”其实还没有分到底，只是更小的零件不在这个环里。假想有“理想数” $\mathfrak p,\mathfrak q,\mathfrak q'$，使得 $2=\mathfrak p^2$，$3=\mathfrak q\mathfrak q'$，$1+\sqrt{-5}=\mathfrak p\mathfrak q$，$1-\sqrt{-5}=\mathfrak p\mathfrak q'$。那么两种分解都是 $\mathfrak p^2\mathfrak q\mathfrak q'$，只是配对方式不同，矛盾就消失了。就像在只含 $1,5,9,13,\dots$（模 $4$ 余 $1$ 的正整数）的乘法世界里，$441=21\cdot21=9\cdot49$ 看起来是两种分解，一旦放回 $\Z$ 里看到 $3$ 和 $7$，就明白了。

Dedekind 把“理想数”变成了实实在在的对象：一个数由它的全体倍数决定，那么“理想数”就用它“应当有的全体倍数”这个集合来代替，这就是**理想**。$\mathfrak p$ 对应 $(2,1+\sqrt{-5})$：同时被 $\mathfrak p$ “整除”的那些数。主理想对应真实的数，非主理想对应环里缺失的数。**类群**把理想按“相差一个真实的数”分类，它的大小 $h_K$ 就是唯一分解失败程度的度量。

# 讲解

## $\mathcal{O}_K$ 是 Dedekind 整环

设 $K$ 是 $n$ 次数域。$\mathcal{O}_K$ 具有三条性质：

1. **Noether**：$\mathcal{O}_K\cong\Z^n$ 是有限生成 $\Z$-模，它的理想作为子群都有限生成。
2. **整闭**：按定义它是 $\Z$ 在 $K$ 中的整闭包。
3. **一维**：每个非零素理想都是极大理想。原因：非零理想 $\mathfrak a$ 含有非零整数 $m$（例如某个 $0\ne\alpha\in\mathfrak a$ 的范数），所以 $\mathcal{O}_K/\mathfrak a$ 是 $\mathcal{O}_K/m\mathcal{O}_K\cong(\Z/m)^n$ 的商，是有限环；有限整环必为域。

满足这三条的整环称为 **Dedekind 整环**。

## 理想的唯一分解

**定理** Dedekind 整环的每个非零理想都能写成素理想的乘积
$$\mathfrak a=\mathfrak p_1^{e_1}\cdots\mathfrak p_r^{e_r},$$
且在不计次序的意义下唯一。

*证明梗概*：

- 第一步（Noether 归纳）：每个非零理想都包含若干非零素理想的乘积。
- 第二步（关键）：对非零素理想 $\mathfrak p$，令 $\mathfrak p^{-1}=\{x\in K:x\mathfrak p\subseteq\mathcal{O}_K\}$。用第一步和“一维”证明 $\mathfrak p^{-1}\supsetneq\mathcal{O}_K$；再用“整闭”证明 $\mathfrak p\mathfrak p^{-1}=\mathcal{O}_K$（否则 $\mathfrak p\mathfrak p^{-1}=\mathfrak p$，$\mathfrak p^{-1}$ 的元素保持有限生成模 $\mathfrak p$，从而在 $\mathcal{O}_K$ 上整，落在 $\mathcal{O}_K$ 中，矛盾）。
- 第三步：存在性——若 $\mathfrak a\ne\mathcal{O}_K$，取极大理想 $\mathfrak p\supseteq\mathfrak a$，则 $\mathfrak a\mathfrak p^{-1}\supsetneq\mathfrak a$ 仍是整理想，对它归纳。唯一性——由素理想的性质 $\mathfrak p\supseteq\mathfrak a\mathfrak b\Rightarrow\mathfrak p\supseteq\mathfrak a$ 或 $\mathfrak p\supseteq\mathfrak b$，再用 $\mathfrak p^{-1}$ 消去。

由此得到理想的“算术”：

- **包含即整除**：$\mathfrak a\supseteq\mathfrak b\iff\mathfrak a\mid\mathfrak b$（即存在理想 $\mathfrak c$ 使 $\mathfrak b=\mathfrak a\mathfrak c$）。
- $\gcd(\mathfrak a,\mathfrak b)=\mathfrak a+\mathfrak b$，$\operatorname{lcm}(\mathfrak a,\mathfrak b)=\mathfrak a\cap\mathfrak b$；互素（$\mathfrak a+\mathfrak b=\mathcal{O}_K$）时有中国剩余定理。
- 每个理想至多由两个元素生成。

## 理想的范数

非零理想 $\mathfrak a$ 的**范数**定义为 $N(\mathfrak a)=|\mathcal{O}_K/\mathfrak a|$。

- 乘性：$N(\mathfrak a\mathfrak b)=N(\mathfrak a)N(\mathfrak b)$。
- 与元素范数相容：$N((\alpha))=|N_{K/\Q}(\alpha)|$。
- $N(\mathfrak a)\in\mathfrak a$（商群的阶零化每个元素），所以 $\mathfrak a\mid(N(\mathfrak a))$。
- 素理想 $\mathfrak p$ 含唯一的素数 $p$，$\mathcal{O}_K/\mathfrak p$ 是 $\F_p$ 的有限扩张，$N(\mathfrak p)=p^f$。反过来，范数为素数的理想必是素理想。

## 怎样分解 $(p)$：Kummer–Dedekind 定理

设 $\mathcal{O}_K=\Z[\alpha]$（或更一般地 $p\nmid[\mathcal{O}_K:\Z[\alpha]]$），$f$ 是 $\alpha$ 的极小多项式。把 $f$ 模 $p$ 分解：
$$f\equiv g_1^{e_1}\cdots g_r^{e_r}\pmod p,$$
其中 $g_i\in\Z[x]$ 首一，模 $p$ 后是 $\F_p[x]$ 中两两不同的不可约多项式。那么
$$p\mathcal{O}_K=\mathfrak p_1^{e_1}\cdots\mathfrak p_r^{e_r},\qquad\mathfrak p_i=(p,\,g_i(\alpha)),\qquad N(\mathfrak p_i)=p^{\deg g_i}.$$
道理是 $\mathcal{O}_K/p\mathcal{O}_K\cong\F_p[x]/(\bar f)$，右边的素理想由 $\bar f$ 的不可约因子给出。

在 $\Z[\sqrt{-5}]$ 中（$f=x^2+5$）：

| $p$ | $x^2+5\bmod p$ | $(p)$ 的分解 |
| --- | --- | --- |
| $2$ | $(x+1)^2$ | $\mathfrak p_2^2$，$\mathfrak p_2=(2,1+\sqrt{-5})$ |
| $3$ | $(x+1)(x-1)$ | $\mathfrak p_3\mathfrak p_3'$，$\mathfrak p_3=(3,1+\sqrt{-5})$，$\mathfrak p_3'=(3,1-\sqrt{-5})$ |
| $5$ | $x^2$ | $(\sqrt{-5})^2$ |
| $11$ | 不可约 | $(11)$ 本身是素理想 |

## 分式理想与类群

**分式理想**是 $K$ 的非零有限生成 $\mathcal{O}_K$-子模，等价地是形如 $\frac1d\mathfrak a$（$d\in\Z\setminus\{0\}$，$\mathfrak a$ 为整理想）的集合。由 $\mathfrak p\mathfrak p^{-1}=\mathcal{O}_K$ 和唯一分解，全体分式理想在乘法下构成群 $I_K$，它是以全体非零素理想为基的自由阿贝尔群。主分式理想 $(\alpha)=\alpha\mathcal{O}_K$（$\alpha\in K^\times$）构成子群 $P_K$。

**理想类群**定义为 $\operatorname{Cl}(K)=I_K/P_K$，其阶 $h_K$ 称为**类数**。它们装进一个正合列
$$1\to\mathcal{O}_K^\times\to K^\times\to I_K\to\operatorname{Cl}(K)\to1,$$
两端分别是“单位”和“类群”，是数域算术的两个基本不变量。下一节将证明 $h_K$ 有限。

**定理** 对数域 $K$，下列等价：$h_K=1$；$\mathcal{O}_K$ 是主理想整环；$\mathcal{O}_K$ 是唯一分解整环。

前两条等价是定义；PID 总是 UFD；UFD $\Rightarrow$ PID 在一般的环里不成立（$\Z[x]$），但对 Dedekind 整环成立（见题库）。例如 $\operatorname{Cl}(\Q(i))$ 平凡，而 $\operatorname{Cl}(\Q(\sqrt{-5}))\cong\Z/2$，由 $\mathfrak p_2$ 的类生成。

# 例题

## 例 1：一个非主理想

在 $R=\Z[\sqrt{-5}]$ 中，令 $\mathfrak p_2=(2,1+\sqrt{-5})$。证明 $\mathfrak p_2$ 是范数为 $2$ 的素理想，不是主理想，且 $\mathfrak p_2^2=(2)$。

### 解

**范数。** 模 $\mathfrak p_2$ 时 $\sqrt{-5}\equiv-1$，$2\equiv0$，所以 $a+b\sqrt{-5}\equiv a-b$，$R/\mathfrak p_2$ 至多两个元素。又 $\mathfrak p_2\ne R$：$\mathfrak p_2$ 的元素形如 $2(u+v\sqrt{-5})+(1+\sqrt{-5})(s+t\sqrt{-5})$，展开得 $(2u+s-5t)+(2v+s+t)\sqrt{-5}$，两个系数之差为 $2u-2v-6t$，恒为偶数，所以 $1\notin\mathfrak p_2$。因此 $R/\mathfrak p_2\cong\F_2$，$N(\mathfrak p_2)=2$，$\mathfrak p_2$ 是素理想。

**非主。** 若 $\mathfrak p_2=(\alpha)$，则 $|N(\alpha)|=N(\mathfrak p_2)=2$，即 $a^2+5b^2=2$，无整数解。

**平方。** $\mathfrak p_2^2$ 由 $4$、$2(1+\sqrt{-5})$、$(1+\sqrt{-5})^2=-4+2\sqrt{-5}$ 生成。三个生成元都是 $2$ 的倍数，所以 $\mathfrak p_2^2\subseteq(2)$。反过来，
$$2(1+\sqrt{-5})-(-4+2\sqrt{-5})-4=2\in\mathfrak p_2^2,$$
所以 $(2)\subseteq\mathfrak p_2^2$。故 $\mathfrak p_2^2=(2)$：$\mathfrak p_2$ 在类群里是一个 $2$ 阶元。

## 例 2：修复 $6$ 的两种分解

把 $\Z[\sqrt{-5}]$ 中的理想 $(6)$ 分解成素理想，并解释 $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$。

### 解

由上面的表，$(2)=\mathfrak p_2^2$，$(3)=\mathfrak p_3\mathfrak p_3'$，所以
$$(6)=\mathfrak p_2^2\,\mathfrak p_3\,\mathfrak p_3'.$$
再看 $(1+\sqrt{-5})$：它的范数是 $6$，所以是一个范数 $2$ 的素理想与一个范数 $3$ 的素理想之积。范数 $2$ 的素理想只有 $\mathfrak p_2$；$1+\sqrt{-5}\in\mathfrak p_3=(3,1+\sqrt{-5})$，而 $1+\sqrt{-5}\notin\mathfrak p_3'$（否则 $\mathfrak p_3'$ 含 $(1+\sqrt{-5})+(1-\sqrt{-5})=2$ 和 $3$，从而含 $1$）。于是
$$(1+\sqrt{-5})=\mathfrak p_2\mathfrak p_3,\qquad(1-\sqrt{-5})=\mathfrak p_2\mathfrak p_3'.$$
两种分解只是把同一串素理想 $\mathfrak p_2,\mathfrak p_2,\mathfrak p_3,\mathfrak p_3'$ 按不同方式两两配成主理想：$(\mathfrak p_2\mathfrak p_2)(\mathfrak p_3\mathfrak p_3')$ 与 $(\mathfrak p_2\mathfrak p_3)(\mathfrak p_2\mathfrak p_3')$。在理想层面，分解是唯一的。

顺带得到：$\mathfrak p_2\mathfrak p_3$ 是主理想，所以在类群中 $[\mathfrak p_3]=[\mathfrak p_2]^{-1}=[\mathfrak p_2]$。

## 例 3：用 Kummer–Dedekind 定理分解素数

在 $\Z[\sqrt{-5}]$ 中分解 $(7)$，并写出素因子的生成元。

### 解

模 $7$：$x^2+5\equiv x^2-2\equiv(x-3)(x+3)$（因为 $3^2=9\equiv2$）。两个因子不同，所以
$$(7)=\mathfrak q\mathfrak q',\qquad\mathfrak q=(7,\sqrt{-5}-3),\quad\mathfrak q'=(7,\sqrt{-5}+3),$$
两者范数都是 $7$。它们都不是主理想，因为 $a^2+5b^2=7$ 无整数解。但 $\mathfrak q'\mathfrak p_2$ 是主理想：$3+\sqrt{-5}$ 的范数是 $14$，它属于 $\mathfrak q'$，也属于 $\mathfrak p_2$（$3+\sqrt{-5}=2+(1+\sqrt{-5})$），所以 $(3+\sqrt{-5})\subseteq\mathfrak q'\cap\mathfrak p_2=\mathfrak q'\mathfrak p_2$；两边范数都是 $14$，故相等。再次看到两个非主理想相乘变成主理想。

# 易错点

- 把“不可约元”和“素元”混为一谈。在 $\Z[\sqrt{-5}]$ 中 $2$ 不可约，但 $2\mid(1+\sqrt{-5})(1-\sqrt{-5})$ 而 $2$ 不整除任何一个因子，所以 $2$ 不是素元，$(2)$ 也不是素理想。
- 认为素理想的范数一定是素数。范数是 $p^f$；例如 $(11)\subset\Z[\sqrt{-5}]$ 是素理想，范数为 $121$。反方向才对：范数为素数的理想是素理想。
- 由“不存在范数为 $N(\mathfrak a)$ 的元素”可以推出 $\mathfrak a$ 非主；但反过来，存在范数相同的元素并不能说明 $\mathfrak a$ 是主理想，还要检查那个元素确实生成 $\mathfrak a$。
- 把理想的乘积 $\mathfrak a\mathfrak b$ 当成 $\{ab\}$。它是所有有限和 $\sum a_ib_i$ 的集合；生成元两两相乘得到乘积的一组生成元。
- 以为 UFD 与 PID 对一般的环等价。$\Z[x]$、$k[x,y]$ 是 UFD 而非 PID；等价性依赖 Dedekind 整环的“一维”性质。

# 题库

## [tf] 难度1
$\Z[\sqrt{-5}]$ 是唯一分解整环。

= 错

### 解析
$6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$ 是两种本质不同的不可约分解：四个因子的范数分别为 $4,9,6,6$，而环中没有范数为 $2$ 或 $3$ 的元素，所以它们都不可约，且单位只有 $\pm1$，两组因子互不相伴。

## [fill] 难度2
在 $\Z[\sqrt{-5}]$ 中，理想 $(3,\,1+\sqrt{-5})$ 的范数是 ____

= 3

### 解析
模这个理想有 $3\equiv0$、$\sqrt{-5}\equiv-1$，所以商环是 $\Z/3$ 的商；又该理想不是整个环（它是 $x^2+5\equiv(x+1)(x-1)\pmod3$ 中因子 $x+1$ 对应的素理想），故商环恰为 $\F_3$，范数为 $3$。

## [tf] 难度2
设 $\mathfrak a$ 是 $\mathcal{O}_K$ 的理想。若 $N(\mathfrak a)$ 是素数，则 $\mathfrak a$ 是素理想。

= 对

### 解析
$\mathcal{O}_K/\mathfrak a$ 是阶为素数 $p$ 的环，其加法群只能是 $\Z/p$，于是 $\mathcal{O}_K/\mathfrak a\cong\F_p$ 是域，$\mathfrak a$ 是极大理想，当然是素理想。也可以用范数的乘性：若 $\mathfrak a=\mathfrak b\mathfrak c$ 则 $N(\mathfrak b)N(\mathfrak c)=p$，必有一个因子范数为 $1$，即等于 $\mathcal{O}_K$。

## [choice] 难度3
在 $\Z[\sqrt{-5}]$ 中记 $\mathfrak p_2=(2,1+\sqrt{-5})$，$\mathfrak p_3=(3,1+\sqrt{-5})$，$\mathfrak p_3'=(3,1-\sqrt{-5})$。主理想 $(1+\sqrt{-5})$ 的素理想分解是

- (x) $\mathfrak p_2\,\mathfrak p_3$
- ( ) $\mathfrak p_2\,\mathfrak p_3'$
- ( ) $\mathfrak p_2^2$
- ( ) $\mathfrak p_3\,\mathfrak p_3'$

### 解析
$N(1+\sqrt{-5})=6=2\cdot3$，所以它是范数 $2$ 与范数 $3$ 的素理想各一个的乘积，排除 $\mathfrak p_2^2=(2)$（范数 $4$）和 $\mathfrak p_3\mathfrak p_3'=(3)$（范数 $9$）。$1+\sqrt{-5}$ 显然属于 $\mathfrak p_2$ 和 $\mathfrak p_3$；它不属于 $\mathfrak p_3'$，否则 $\mathfrak p_3'$ 含 $(1+\sqrt{-5})+(1-\sqrt{-5})=2$ 与 $3$，从而含 $1$。

## [multi] 难度3
设 $K$ 是数域。下列关于 $\mathcal{O}_K$ 的命题中，正确的有

- (x) 每个非零素理想都是极大理想
- (x) 对非零理想 $\mathfrak a,\mathfrak b$：$\mathfrak a\supseteq\mathfrak b$ 当且仅当存在理想 $\mathfrak c$ 使 $\mathfrak b=\mathfrak a\mathfrak c$
- ( ) 每个理想都是主理想
- (x) 每个非零理想 $\mathfrak a$ 的商环 $\mathcal{O}_K/\mathfrak a$ 是有限环

### 解析
非零理想 $\mathfrak a$ 含非零整数 $m$，所以商环 $\mathcal{O}_K/\mathfrak a$ 是 $(\Z/m)^n$ 的商，有限；素理想的商环是有限整环，必为域，所以非零素理想都是极大理想。“$\mathfrak a\supseteq\mathfrak b$ 当且仅当 $\mathfrak b=\mathfrak a\mathfrak c$”就是“包含即整除”，由 $\mathfrak a$ 可逆得到（取 $\mathfrak c=\mathfrak a^{-1}\mathfrak b$）。“每个理想都是主理想”是错的：$\Z[\sqrt{-5}]$ 中 $(2,1+\sqrt{-5})$ 不是主理想；这句话成立当且仅当类数为 $1$。

## [choice] 难度4
在 $\Z[\sqrt{-5}]$ 中，$\mathfrak p_3=(3,1+\sqrt{-5})$，$\mathfrak p_3'=(3,1-\sqrt{-5})$。下列说法正确的是

- (x) $\mathfrak p_3$ 不是主理想，但 $\mathfrak p_3^2=(2-\sqrt{-5})$ 是主理想
- ( ) $\mathfrak p_3^2=(3)$
- ( ) $\mathfrak p_3=(1+\sqrt{-5})$ 是主理想
- ( ) $\mathfrak p_3$ 与 $\mathfrak p_3^2$ 都不是主理想

### 解析
$N(\mathfrak p_3)=3$，而 $a^2+5b^2=3$ 无解，所以 $\mathfrak p_3$ 非主；$(1+\sqrt{-5})$ 的范数是 $6$，不可能等于 $\mathfrak p_3$。$(3)=\mathfrak p_3\mathfrak p_3'$ 且 $\mathfrak p_3\ne\mathfrak p_3'$，由唯一分解 $\mathfrak p_3^2\ne(3)$。最后，$2-\sqrt{-5}=3-(1+\sqrt{-5})\in\mathfrak p_3$，范数为 $9$，且它不被 $3$ 整除，所以 $(2-\sqrt{-5})$ 不含因子 $\mathfrak p_3'$（否则它含 $\mathfrak p_3\mathfrak p_3'=(3)$ 作因子），只能是 $\mathfrak p_3^2$。

## [open] 难度4
设 $R$ 是 Dedekind 整环。证明：若 $R$ 是唯一分解整环，则 $R$ 是主理想整环。

### 解析
由理想的唯一分解，每个非零理想都是素理想的乘积，而主理想的乘积仍是主理想，所以只需证明每个非零素理想 $\mathfrak p$ 是主理想。

取非零元 $\alpha\in\mathfrak p$。$\alpha$ 不是单位（否则 $\mathfrak p=R$），在 UFD 中可写成不可约元的乘积 $\alpha=\pi_1\cdots\pi_r$。因为 $\mathfrak p$ 是素理想，某个 $\pi_i\in\mathfrak p$，即 $(\pi_i)\subseteq\mathfrak p$。

在 UFD 中不可约元都是素元，所以 $(\pi_i)$ 是非零素理想。Dedekind 整环的非零素理想都是极大理想，于是 $(\pi_i)$ 极大，由 $(\pi_i)\subseteq\mathfrak p\subsetneq R$ 得 $\mathfrak p=(\pi_i)$。证毕。

注：证明中只用到“一维”，这正是 $\Z[x]$（二维）成为反例的原因：$(2,x)\supsetneq(2)$。

## [open] 难度5
已知 $\Q(\sqrt{-5})$ 的类数为 $2$。证明方程 $x^2+5=y^3$ 没有整数解。

### 解析
设 $(x,y)$ 是整数解，$R=\Z[\sqrt{-5}]$。

**第一步：$y$ 是奇数且 $5\nmid y$。** 若 $x$ 为奇数，则 $x^2+5\equiv2\pmod4$，但立方数模 $4$ 不可能余 $2$；所以 $x$ 为偶数，$y$ 为奇数。若 $5\mid y$，则 $5\mid x$，于是 $25\mid y^3-x^2=5$，矛盾。

**第二步：理想 $(x+\sqrt{-5})$ 与 $(x-\sqrt{-5})$ 互素。** 若素理想 $\mathfrak p$ 同时整除二者，则 $\mathfrak p\ni(x+\sqrt{-5})-(x-\sqrt{-5})=2\sqrt{-5}$，所以 $N(\mathfrak p)\mid N(2\sqrt{-5})=20$。又 $\mathfrak p\supseteq(y)^3$，由素性 $y\in\mathfrak p$，所以 $N(\mathfrak p)\mid N(y)=y^2$。但 $\gcd(20,y^2)=1$，而 $N(\mathfrak p)>1$，矛盾。

**第三步：$(x+\sqrt{-5})$ 是某个理想的立方。** 在理想的等式 $(x+\sqrt{-5})(x-\sqrt{-5})=(y)^3$ 中，右边每个素理想的指数是 $3$ 的倍数，左边两个因子互素，由唯一分解，$(x+\sqrt{-5})=\mathfrak a^3$。

**第四步：用类数。** $[\mathfrak a]^3=1$，又 $h=2$ 给出 $[\mathfrak a]^2=1$，所以 $[\mathfrak a]=1$，$\mathfrak a=(a+b\sqrt{-5})$ 是主理想。单位只有 $\pm1$，都是立方，可以吸收进生成元，于是
$$x+\sqrt{-5}=(a+b\sqrt{-5})^3=(a^3-15ab^2)+(3a^2b-5b^3)\sqrt{-5}.$$

**第五步：比较系数。** $1=b(3a^2-5b^2)$，所以 $b=\pm1$。$b=1$ 时 $3a^2=6$；$b=-1$ 时 $3a^2=4$，都没有整数解。矛盾，所以原方程无整数解。

这里类数与 $3$ 互素是关键：它让“理想的立方是主理想”推出“理想本身是主理想”。
