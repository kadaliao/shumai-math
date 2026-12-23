---
id: g-ca-local
summary: 通过添加分母把环“聚焦”到一个素理想附近，得到局部环，并用局部-整体原理与 Nakayama 引理研究模。
---

# 直觉

研究函数在一点 $a$ 附近的性质时，凡是在 $a$ 处不为零的函数都应当允许作分母：$\frac{1}{x-1}$ 在 $0$ 附近是个好函数，尽管它在整条直线上不是多项式。代数上，这就是从 $k[x]$ 走到

$$k[x]_{(x)}=\left\{\frac{f}{g}:\ g(0)\neq 0\right\}.$$

同样的操作在算术里早就出现过：只关心“被 $p$ 整除”的问题时，与 $p$ 互素的整数都可以当分母，得到 $\Z_{(p)}=\{\frac ab:\ p\nmid b\}$。在这个环里，除了 $p$ 以外的素数全都变成了单位，整除性只剩下“$p$ 的多少次幂”这一个问题。

这种“添加分母”的构造叫**局部化**。它是从整环造分式域的推广：分母可以只取一部分，环也可以有零因子。局部化之后的环往往只有一个极大理想，结构简单得多；而许多性质（模是否为零、映射是否单、环是否约化）恰恰可以“逐点检验后拼回整体”。本节约定环都是含幺交换环。

# 讲解

## 分式环的构造

$S\subseteq A$ 称为**乘法集**，如果 $1\in S$ 且 $S$ 对乘法封闭。在 $A\times S$ 上定义

$$(a,s)\sim(b,t)\iff \exists\,u\in S,\ u(at-bs)=0,$$

等价类记作 $\frac as$，全体等价类 $S^{-1}A$ 按分数的加法、乘法成为环，称为 $A$ 关于 $S$ 的**分式环**。多出来的因子 $u$ 是为了在有零因子时保证传递性。

- 自然同态 $\iota\colon A\to S^{-1}A$，$a\mapsto\frac a1$，它的核是 $\{a:\ \exists s\in S,\ sa=0\}$。所以 $\iota$ 是单射当且仅当 $S$ 中没有零因子；$S^{-1}A=0$ 当且仅当 $0\in S$。
- **泛性质**：若 $g\colon A\to B$ 把 $S$ 中每个元素映成单位，则 $g$ 唯一地经过 $S^{-1}A$ 分解。

三类最常用的乘法集：

| 乘法集 $S$ | 记号 | 含义 |
| --- | --- | --- |
| $\{1,f,f^2,\dots\}$ | $A_f$ | 只允许 $f$ 的幂作分母，对应开集 $D(f)$ |
| $A\setminus\mathfrak p$（$\mathfrak p$ 素） | $A_{\mathfrak p}$ | 在点 $\mathfrak p$ 处局部化 |
| 整环的 $A\setminus\{0\}$ | $\operatorname{Frac}A$ | 分式域 |

对 $A$-模 $M$ 可同样定义 $S^{-1}M$，它是 $S^{-1}A$-模。**局部化是正合函子**：若 $M'\to M\to M''$ 正合，则 $S^{-1}M'\to S^{-1}M\to S^{-1}M''$ 正合。于是局部化与取子模、商模、有限交、有限和都交换。

## 理想的对应与局部环

理想 $I\subseteq A$ 生成 $S^{-1}A$ 的理想 $S^{-1}I$，并且 $S^{-1}A$ 的每个理想都是这种形式。对素理想有精确的对应：

**定理.** $\mathfrak q\mapsto S^{-1}\mathfrak q$ 给出一一对应

$$\{\mathfrak q\in\operatorname{Spec}A:\ \mathfrak q\cap S=\varnothing\}\ \longleftrightarrow\ \operatorname{Spec}(S^{-1}A),$$

逆映射是沿 $\iota$ 取原像。于是 $\operatorname{Spec}A_f=D(f)$，而

$$\operatorname{Spec}A_{\mathfrak p}=\{\mathfrak q\in\operatorname{Spec}A:\ \mathfrak q\subseteq\mathfrak p\}.$$

**局部环**是恰有一个极大理想的环，常记作 $(A,\mathfrak m,k)$，$k=A/\mathfrak m$ 是**剩余域**。等价刻画：$A$ 的全体非单位构成一个理想。由上面的对应，$A_{\mathfrak p}$ 是局部环，极大理想为 $\mathfrak pA_{\mathfrak p}$，剩余域 $\kappa(\mathfrak p)=A_{\mathfrak p}/\mathfrak pA_{\mathfrak p}=\operatorname{Frac}(A/\mathfrak p)$。“商掉 $\mathfrak p$”只保留 $\mathfrak p$ 上方的素理想，“在 $\mathfrak p$ 处局部化”只保留 $\mathfrak p$ 下方的素理想，两者方向相反。

## 局部-整体原理

**命题.** 对 $A$-模 $M$，下列等价：(1) $M=0$；(2) 对所有素理想 $\mathfrak p$，$M_{\mathfrak p}=0$；(3) 对所有极大理想 $\mathfrak m$，$M_{\mathfrak m}=0$。

证明 (3)$\Rightarrow$(1)：若有 $0\ne x\in M$，零化子 $\operatorname{Ann}(x)$ 是真理想，含于某个极大理想 $\mathfrak m$；由 $\frac x1=0\in M_{\mathfrak m}$ 知存在 $s\notin\mathfrak m$ 使 $sx=0$，即 $s\in\operatorname{Ann}(x)\subseteq\mathfrak m$，矛盾。

结合局部化的正合性（它与核、余核交换），得到一批**局部性质**：模同态 $\varphi$ 是单射（满射、同构）当且仅当每个 $\varphi_{\mathfrak m}$ 是；模序列正合当且仅当在每个极大理想处局部化后正合；$A$ 约化当且仅当每个 $A_{\mathfrak p}$ 约化。对整环 $A$ 还有 $A=\bigcap_{\mathfrak m}A_{\mathfrak m}$（在分式域中取交）。但“是整环”不是局部性质：$k\times k$ 的每个局部化都是域。

## Nakayama 引理

**定理（Nakayama）.** 设 $M$ 是**有限生成** $A$-模，理想 $I\subseteq\mathfrak J(A)$（Jacobson 根）。若 $IM=M$，则 $M=0$。

证明：若 $M\ne0$，取一组个数最少的生成元 $x_1,\dots,x_n$。由 $x_n\in IM$ 可写 $x_n=a_1x_1+\dots+a_nx_n$，$a_i\in I$，即 $(1-a_n)x_n=a_1x_1+\dots+a_{n-1}x_{n-1}$。因为 $a_n\in\mathfrak J(A)$，$1-a_n$ 是单位，$x_n$ 可由其余生成元表出，与个数最少矛盾。

最常用的是局部环 $(A,\mathfrak m,k)$ 上的推论：

- 若 $N\subseteq M$，$M$ 有限生成且 $M=N+\mathfrak mM$，则 $M=N$（对 $M/N$ 用引理）。
- 若 $M$ 有限生成，则 $x_1,\dots,x_n\in M$ 生成 $M$，当且仅当它们的像张成 $k$-线性空间 $M/\mathfrak mM$。于是 $M$ 的最少生成元个数等于 $\dim_k M/\mathfrak mM$，并且任意两组极小生成元个数相同。

这把局部环上的模论问题化成了剩余域上的线性代数。“有限生成”不可去掉：$A=\Z_{(p)}$，$M=\Q$ 满足 $pM=M$ 而 $M\ne0$。

# 例题

## 例 1：有零因子的环的局部化

设 $A=\Z/6\Z$，求 $A$ 在素理想 $\mathfrak p=(2)$ 处的局部化 $A_{\mathfrak p}$。

### 解

乘法集 $S=A\setminus(2)=\{1,3,5\}$。先求 $\iota\colon A\to A_{\mathfrak p}$ 的核：$a$ 在核中当且仅当存在 $s\in S$ 使 $sa=0$。因为 $3\cdot 2=6=0$，所以 $2$（进而 $(2)=\{0,2,4\}$）在核中；而当 $a=1,3,5$ 时，$sa=0$ 迫使 $s$ 是偶数的剩余类，不在 $S$ 中，所以 $1,3,5$ 不在核中。故 $\ker\iota=(2)$。

像 $A/(2)\cong\F_2$ 是域，$S$ 的像 $\{1\}$ 已经可逆，再局部化不改变什么。所以

$$A_{\mathfrak p}\cong\F_2.$$

同理在 $(3)$ 处局部化得 $\F_3$。这与 $\Z/6\cong\F_2\times\F_3$ 一致：在一个分量对应的点处局部化，另一个分量被“分母”$3$ 杀掉了。局部化不是单射的典型情形就是这样：远离该点的东西全部消失。

## 例 2：两条相交直线的局部环

设 $A=k[x,y]/(xy)$（坐标轴的并）。求 $A$ 在素理想 $\mathfrak p=(x)$ 处的局部化，并说明 $A$ 在 $\mathfrak m=(x,y)$ 处的局部化不是整环。

### 解

$A/(x)\cong k[y]$ 是整环，所以 $\mathfrak p=(x)$ 是素理想，它对应直线 $x=0$（$y$ 轴）的泛点。

在 $A_{\mathfrak p}$ 中，$y\notin\mathfrak p$ 成为单位，于是由 $xy=0$ 得 $x=0$。因此 $A_{\mathfrak p}$ 等于 $A/(x)=k[y]$ 在素理想 $(0)$ 处的局部化，即

$$A_{\mathfrak p}\cong k(y).$$

几何上：在 $y$ 轴的“一般点”附近，$x$ 轴已经看不见了，剩下的只是 $y$ 轴上的有理函数域。

在原点 $\mathfrak m=(x,y)$ 处则不同：$x,y\in\mathfrak m$ 都不是分母。若 $\frac x1=0$，则存在 $s\notin\mathfrak m$ 使 $sx=0$ 于 $A$，即 $xy\mid sx$ 于 $k[x,y]$，从而 $y\mid s$，$s\in\mathfrak m$，矛盾。同理 $\frac y1\ne0$。但 $\frac x1\cdot\frac y1=0$，所以 $A_{\mathfrak m}$ 有零因子。它有两个极小素理想 $(x)$、$(y)$，对应过原点的两条直线：局部环记住了“这一点有两个分支经过”。

## 例 3：用 Nakayama 引理数生成元

设 $A=k[x,y]_{(x,y)}$，$\mathfrak m=(x,y)A$。证明 $\mathfrak m$ 不是主理想，并求 $\mathfrak m^2$ 的最少生成元个数。

### 解

由 Nakayama 引理的推论，有限生成模 $M$ 的最少生成元个数是 $\dim_k M/\mathfrak mM$。

对 $M=\mathfrak m$：$\mathfrak m/\mathfrak m^2$ 由 $x,y$ 的像张成，并且它们线性无关（若 $ax+by\in\mathfrak m^2$，$a,b\in k$，比较一次项得 $a=b=0$）。所以 $\dim_k\mathfrak m/\mathfrak m^2=2$，$\mathfrak m$ 至少需要 $2$ 个生成元，不是主理想。

对 $M=\mathfrak m^2=(x^2,xy,y^2)$：$\mathfrak m^2/\mathfrak m^3$ 以二次单项式 $x^2,xy,y^2$ 的像为基，维数为 $3$。所以 $\mathfrak m^2$ 的最少生成元个数是 $3$。

# 易错点

- 认为 $A\to S^{-1}A$ 总是单射。只要 $S$ 含零因子它就不单；$\frac a1=0$ 的含义是“存在 $s\in S$ 使 $sa=0$”，不是 $a=0$。
- 把 $A_f$（只以 $f$ 的幂为分母）与 $A_{(f)}$（在素理想 $(f)$ 处局部化，分母是 $(f)$ **以外**的元素）混为一谈。例如 $\Z_2$ 这种写法有歧义，$\Z[\frac12]$ 与 $\Z_{(2)}$ 是完全不同的环。
- 用 Nakayama 引理时忘记“有限生成”。$\Z_{(p)}$-模 $\Q$ 满足 $\mathfrak m\Q=\Q$ 却非零。
- 以为局部环的局部化还是它自己。$A_{\mathfrak p}$ 对 $A$ 的非极大素理想 $\mathfrak p$ 仍然是新的环，例如 $(\Z_{(p)})_{(0)}=\Q$。
- 把“每个局部化都具有性质 P”直接当成“$A$ 具有性质 P”。这只对局部性质成立；整环、局部环本身这类性质都不是局部性质。

# 题库

## [tf] 难度1
对任意交换环 $A$ 和乘法集 $S$，自然同态 $A\to S^{-1}A$ 都是单射。

= 错

### 解析
核是 $\{a:\ \exists s\in S,\ sa=0\}$。只要 $S$ 中有零因子就不单。例如 $A=\Z/6$，$S=\{1,3,5\}$，$3\cdot2=0$，所以 $2\mapsto0$。当 $A$ 是整环且 $0\notin S$ 时才总是单射。

## [fill] 难度2
环 $\Z/12\Z$ 在素理想 $(2)$ 处的局部化共有 ____ 个元素。

= 4

### 解析
$S$ 由奇数的剩余类组成。$a$ 映为 $0$ 当且仅当存在奇数 $s$ 使 $12\mid sa$，即 $4\mid a$，所以核是 $(4)=\{0,4,8\}$，像是 $\Z/4$。在 $\Z/4$ 中奇数类 $1,3$ 已经是单位，所以局部化就是 $\Z/4$，有 $4$ 个元素。也可以由 $\Z/12\cong\Z/4\times\Z/3$ 看出：在 $(2)$ 处局部化杀掉 $\Z/3$ 分量。答 $2$ 是误以为局部化等于剩余域 $\F_2$。

## [choice] 难度2
设 $k$ 是域。下列环中是局部环的是

- ( ) $\Z$
- ( ) $k[x]$
- (x) $k[[x]]$
- ( ) $\Z/6\Z$

### 解析
$k[[x]]$ 中常数项非零的幂级数都可逆，非单位全体恰是理想 $(x)$，所以它是局部环。$\Z$ 有无穷多个极大理想 $(p)$；$k[x]$ 至少有 $(x)$ 与 $(x-1)$ 两个极大理想；$\Z/6$ 有 $(2)$、$(3)$ 两个极大理想。

## [multi] 难度3
设 $A$ 是交换环，$M$ 是 $A$-模，$\varphi\colon M\to N$ 是 $A$-模同态。下列说法正确的有

- (x) 若对每个极大理想 $\mathfrak m$ 都有 $M_{\mathfrak m}=0$，则 $M=0$
- (x) 若对每个极大理想 $\mathfrak m$，$\varphi_{\mathfrak m}$ 都是单射，则 $\varphi$ 是单射
- ( ) 若对每个极大理想 $\mathfrak m$，$A_{\mathfrak m}$ 都是整环，则 $A$ 是整环
- (x) 若对每个素理想 $\mathfrak p$，$A_{\mathfrak p}$ 都是约化环，则 $A$ 是约化环

### 解析
“每个 $M_{\mathfrak m}=0$ 推出 $M=0$”就是局部-整体原理。单射：局部化正合，$(\ker\varphi)_{\mathfrak m}=\ker(\varphi_{\mathfrak m})=0$ 对所有 $\mathfrak m$ 成立，故 $\ker\varphi=0$。约化：幂零根与局部化交换，$\mathfrak N(A)_{\mathfrak p}=\mathfrak N(A_{\mathfrak p})=0$，故 $\mathfrak N(A)=0$。“是整环”则不是局部性质：$A=k\times k$ 有两个极大理想，在每一个处的局部化都是域 $k$，但 $(1,0)(0,1)=0$，$A$ 不是整环。

## [choice] 难度3
设 $A=k[x,y]/(xy)$，$\mathfrak q=(y)$。局部化 $A_{\mathfrak q}$ 同构于

- (x) $k(x)$
- ( ) $k(y)$
- ( ) $k[x]_{(x)}$
- ( ) $k[x]$

### 解析
$\mathfrak q=(y)$ 是素理想，$A/\mathfrak q\cong k[x]$。在 $A_{\mathfrak q}$ 中 $x\notin\mathfrak q$ 可逆，由 $xy=0$ 得 $y=0$，于是 $A_{\mathfrak q}$ 是 $k[x]$ 在 $(0)$ 处的局部化，即 $k(x)$。选 $k(y)$ 是把哪个变量可逆弄反了：那是在 $(x)$ 处局部化的结果。

## [tf] 难度3
设 $(A,\mathfrak m)$ 是局部环，$M$ 是 $A$-模。若 $\mathfrak mM=M$，则 $M=0$。

= 错

### 解析
Nakayama 引理需要 $M$ 有限生成。反例：$A=\Z_{(p)}$，$\mathfrak m=(p)$，$M=\Q$。任何有理数都可以被 $p$ 除，所以 $p\Q=\Q$，但 $\Q\neq0$。$\Q$ 不是有限生成 $\Z_{(p)}$-模：有限个分数的分母中 $p$ 的幂次有界。

## [fill] 难度3
设 $A=k[x,y]_{(x,y)}$，$\mathfrak m$ 是它的极大理想。理想 $\mathfrak m^3$ 的最少生成元个数是 ____。

= 4

### 解析
由 Nakayama 引理，最少生成元个数等于 $\dim_k\mathfrak m^3/\mathfrak m^4$。$\mathfrak m^3/\mathfrak m^4$ 以三次单项式 $x^3,x^2y,xy^2,y^3$ 的像为基，维数为 $4$。一般地 $\mathfrak m^n$ 需要 $n+1$ 个生成元。

## [open] 难度4
设 $A$ 是交换环，$\mathfrak p$ 是素理想。证明：$A_{\mathfrak p}$ 是局部环，其唯一的极大理想是 $\mathfrak pA_{\mathfrak p}=\{\frac as:\ a\in\mathfrak p,\ s\notin\mathfrak p\}$。

### 解析
记 $\mathfrak n=\{\frac as:\ a\in\mathfrak p,\ s\notin\mathfrak p\}$。

**$\mathfrak n$ 是理想.** 对加法：$\frac as+\frac bt=\frac{at+bs}{st}$，分子在 $\mathfrak p$ 中，分母不在 $\mathfrak p$ 中（$\mathfrak p$ 素）。对乘以任意 $\frac ct$ 显然封闭。

**$\mathfrak n$ 是真理想.** 若 $\frac11=\frac as$，$a\in\mathfrak p$，$s\notin\mathfrak p$，则存在 $u\notin\mathfrak p$ 使 $u(s-a)=0$，即 $us=ua\in\mathfrak p$。但 $u,s\notin\mathfrak p$，由素性 $us\notin\mathfrak p$，矛盾。同样的论证表明：$\frac bt\in\mathfrak n$ 当且仅当 $b\in\mathfrak p$。

**$\mathfrak n$ 以外的元素都是单位.** 若 $\frac bt\notin\mathfrak n$，则 $b\notin\mathfrak p$，于是 $\frac tb\in A_{\mathfrak p}$ 是它的逆。

所以 $A_{\mathfrak p}$ 的非单位全体恰好是真理想 $\mathfrak n$。任何真理想都由非单位组成，故含于 $\mathfrak n$；因此 $\mathfrak n$ 是唯一的极大理想，$A_{\mathfrak p}$ 是局部环。
