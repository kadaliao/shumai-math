---
id: g-ca-ideals
summary: 把交换环的全体素理想做成拓扑空间 Spec A，并用幂零根与 Jacobson 根刻画两类“小”元素。
---

# 直觉

多项式环 $\C[x]$ 里的元素可以看成复直线上的函数：$f$ 在点 $a$ 处取值 $f(a)$，而“在 $a$ 处取值”就是模掉极大理想 $(x-a)$ 的商映射 $\C[x]\to\C[x]/(x-a)\cong\C$。于是点 $a$ 与极大理想 $(x-a)$ 一一对应，环记住了空间。交换代数的出发点是把这句话反过来读：**任给一个交换环 $A$，把它的元素当作“函数”，把它的理想当作“点”，硬造出一个空间。**

只用极大理想当点会出问题。空间之间的映射应当对应环同态 $f\colon A\to B$ 的“原像”运算 $\mathfrak q\mapsto f^{-1}(\mathfrak q)$，但极大理想的原像不一定极大：含入 $\Z\hookrightarrow\Q$ 下，$\Q$ 的极大理想 $(0)$ 的原像是 $\Z$ 的 $(0)$，它是素理想却不是极大理想。素理想的原像永远是素理想，所以正确的“点集”是全体素理想，记作 $\operatorname{Spec}A$。

这样一来，$\operatorname{Spec}\Z$ 的点就是 $(2),(3),(5),\dots$ 再加上一个特别的点 $(0)$；整数 $n$ 是它上面的“函数”，在点 $(p)$ 处的“值”是 $n \bmod p\in\F_p$。$n$ 在 $(p)$ 处“取零”恰好意味着 $p\mid n$。几何语言与算术语言从这里开始合流。本节约定：**环都是含幺交换环，同态保持 $1$。**

# 讲解

## 素理想与极大理想

设 $\mathfrak p\subsetneq A$ 是真理想。

- $\mathfrak p$ 是**素理想**：$ab\in\mathfrak p\Rightarrow a\in\mathfrak p$ 或 $b\in\mathfrak p$；等价地，$A/\mathfrak p$ 是整环。
- $\mathfrak m$ 是**极大理想**：不存在理想 $I$ 使 $\mathfrak m\subsetneq I\subsetneq A$；等价地，$A/\mathfrak m$ 是域。

域是整环，所以极大理想都是素理想，反之不然（$\Z$ 中的 $(0)$，$\Z[x]$ 中的 $(x)$）。

**定理（Krull）.** 非零环 $A$ 的每个真理想 $I$ 都包含在某个极大理想中。

证明用 Zorn 引理：包含 $I$ 的真理想全体按包含关系成偏序集，一条链的并仍是理想，并且不含 $1$，故仍是真理想，是这条链的上界。极大元就是所求的极大理想。推论：$a\in A$ 是单位当且仅当 $a$ 不属于任何极大理想。

**收缩.** 若 $f\colon A\to B$ 是环同态，$\mathfrak q\subset B$ 是素理想，则 $A/f^{-1}(\mathfrak q)\hookrightarrow B/\mathfrak q$ 是整环的子环，故 $f^{-1}(\mathfrak q)$ 是素理想。

## 素谱与 Zariski 拓扑

$\operatorname{Spec}A$ 是 $A$ 的全体素理想的集合。对子集（或理想）$I\subseteq A$ 令

$$V(I)=\{\mathfrak p\in\operatorname{Spec}A:\ \mathfrak p\supseteq I\},\qquad D(f)=\{\mathfrak p:\ f\notin\mathfrak p\}=\operatorname{Spec}A\setminus V(f).$$

$V(I)$ 是“$I$ 中函数的公共零点集”。直接验证可得：

| 性质 | 说明 |
| --- | --- |
| $V(0)=\operatorname{Spec}A$，$V(1)=\varnothing$ | 全空间与空集 |
| $V\left(\sum_i I_i\right)=\bigcap_i V(I_i)$ | 任意交 |
| $V(IJ)=V(I\cap J)=V(I)\cup V(J)$ | 有限并（这里用到素性） |
| $V(I)=V(\sqrt I)$ | 只依赖于根理想 |

因此 $\{V(I)\}$ 满足闭集公理，定义出 **Zariski 拓扑**；$\{D(f)\}_{f\in A}$ 是它的一组拓扑基，且 $D(f)\cap D(g)=D(fg)$。这个拓扑的几个特点与分析中的空间很不一样：

- 单点集 $\{\mathfrak p\}$ 的闭包是 $V(\mathfrak p)$，所以**闭点恰好是极大理想**；整环中的点 $(0)$ 的闭包是整个空间，称为**泛点**。除非每个素理想都极大，否则 $\operatorname{Spec}A$ 不是 Hausdorff 空间，甚至不是 $T_1$ 的。
- $\operatorname{Spec}A$ 是**拟紧**的：若 $\bigcup_i D(f_i)=\operatorname{Spec}A$，则 $(f_i)$ 生成单位理想，$1$ 可写成有限个 $f_i$ 的组合，这有限个 $D(f_i)$ 已经盖住全空间。
- 环同态 $f\colon A\to B$ 诱导连续映射 $f^*\colon\operatorname{Spec}B\to\operatorname{Spec}A$，$\mathfrak q\mapsto f^{-1}(\mathfrak q)$，因为 $(f^*)^{-1}(D(a))=D(f(a))$。商映射 $A\to A/I$ 把 $\operatorname{Spec}(A/I)$ 同胚地等同于闭子集 $V(I)$。

## 幂零根

$A$ 的全体幂零元构成理想 $\mathfrak N(A)$，称为**幂零根**。理想 $I$ 的**根**是 $\sqrt I=\{a:\ \exists n\ge 1,\ a^n\in I\}$，于是 $\mathfrak N(A)=\sqrt{(0)}$。

**定理.** $\mathfrak N(A)=\bigcap_{\mathfrak p\in\operatorname{Spec}A}\mathfrak p$；更一般地，$\sqrt I=\bigcap_{\mathfrak p\supseteq I}\mathfrak p$。

证明思路：幂零元属于每个素理想是显然的。反过来设 $f$ 不幂零，考虑与乘法集 $\{1,f,f^2,\dots\}$ 不相交的理想全体，它非空（含 $(0)$），由 Zorn 引理有极大元 $\mathfrak p$；可以验证这样的极大元必是素理想，而 $f\notin\mathfrak p$（完整论证见题库）。几何含义：**函数 $f$ 在 $\operatorname{Spec}A$ 的每一点取值为零，当且仅当 $f$ 幂零。** 推论：

$$V(I)\subseteq V(J)\iff \sqrt I\supseteq\sqrt J,\qquad D(f)=\varnothing\iff f\ \text{幂零}.$$

所以闭子集与根理想一一对应，其中**不可约闭子集与素理想一一对应**（$\mathfrak p\leftrightarrow V(\mathfrak p)$）。特别地，$\operatorname{Spec}A$ 不可约当且仅当 $\mathfrak N(A)$ 是素理想。$\mathfrak N(A)=0$ 的环称为**约化环**。

## Jacobson 根

**Jacobson 根** $\mathfrak J(A)$ 是全体极大理想的交。显然 $\mathfrak N(A)\subseteq\mathfrak J(A)$。

**命题.** $x\in\mathfrak J(A)$ 当且仅当对任意 $y\in A$，$1-xy$ 是单位。

若 $x\in\mathfrak J(A)$ 而 $1-xy$ 不是单位，则它落在某个极大理想 $\mathfrak m$ 中，又 $xy\in\mathfrak m$，得 $1\in\mathfrak m$，矛盾。反之若 $x\notin\mathfrak m$，则 $\mathfrak m+(x)=A$，有 $m+xy=1$，于是 $1-xy=m\in\mathfrak m$ 不是单位。

两个根可以不同：在形式幂级数环 $k[[x]]$ 中，常数项非零的级数都可逆，唯一的极大理想是 $(x)$，所以 $\mathfrak J=(x)$，但环是整环，$\mathfrak N=0$。只有一个极大理想的环称为**局部环**。而对 $\Z$、$k[x]$ 以及域上的有限生成代数，两个根总相等（后者是 Hilbert 零点定理的内容）。

# 例题

## 例 1：有限环的素谱与两个根

求 $A=\Z/12\Z$ 的全部素理想、幂零根与 Jacobson 根，并描述 $\operatorname{Spec}A$ 的拓扑。

### 解

$A$ 的理想与 $\Z$ 中包含 $(12)$ 的理想一一对应，即 $(d)$，$d\mid 12$。其中商环 $\Z/d\Z$ 是整环的只有 $d=2,3$，所以

$$\operatorname{Spec}A=\{(2),(3)\}.$$

两个都是极大理想（商是域 $\F_2$、$\F_3$）。于是 $\mathfrak N(A)=\mathfrak J(A)=(2)\cap(3)=(6)$。验证：$6^2=36\equiv 0\pmod{12}$，$6$ 确实幂零；而 $2^n$、$3^n$ 永远不被 $12$ 整除，$2$、$3$ 不幂零。

拓扑：$\{(2)\}=V(2)$ 与 $\{(3)\}=V(3)$ 都是闭集，所以空间是两点离散空间。这与中国剩余定理 $\Z/12\cong\Z/4\times\Z/3$ 吻合：环分解成直积，谱分解成不交并。注意 $\Z/4$ 这一块虽然不是域，却只贡献一个点——幂零元 $2\in\Z/4$ 是“在每一点都取零的非零函数”，拓扑空间看不见它。

## 例 2：一个只有两个点的非 Hausdorff 空间

设 $k$ 是域，$A=k[[x]]$。求 $\operatorname{Spec}A$ 及其全部开集。

### 解

**第一步，求理想。** 任一非零幂级数可唯一写成 $x^n u$，其中 $u$ 的常数项非零，因而可逆（逐项解出逆级数的系数）。所以非零理想只有 $(x^n)$，$n\ge 0$。

**第二步，挑出素理想。** $(0)$ 是素理想（$A$ 是整环）；$(x)$ 是极大理想（商为 $k$）；$n\ge 2$ 时 $x\cdot x^{n-1}\in(x^n)$ 而两个因子都不在其中，不是素理想。故

$$\operatorname{Spec}A=\{\eta=(0),\ \mathfrak m=(x)\}.$$

**第三步，求闭集。** $V(0)$ 是全空间，$V(x^n)=\{\mathfrak m\}$（$n\ge1$），$V(1)=\varnothing$。所以闭集是 $\varnothing,\{\mathfrak m\}$ 和全空间；开集是 $\varnothing,\{\eta\}$ 和全空间。

点 $\mathfrak m$ 是闭点，点 $\eta$ 是开点并且稠密（闭包是全空间）。两点不能用不相交的开集分开，空间不是 Hausdorff 的。这个空间可以想成“一个点 $\mathfrak m$ 连同它周围无穷小的一圈 $\eta$”。

## 例 3：计算一个根理想

在 $k[x,y]$ 中求 $I=(x^2,xy)$ 的根 $\sqrt I$，并说明 $V(I)$ 是什么。

### 解

一方面 $x^2\in I$，所以 $x\in\sqrt I$，$(x)\subseteq\sqrt I$。另一方面 $I\subseteq(x)$，而 $(x)$ 是素理想（商 $k[y]$ 是整环），素理想等于自己的根，所以 $\sqrt I\subseteq\sqrt{(x)}=(x)$。因此 $\sqrt I=(x)$。

于是 $V(I)=V(x)$：作为集合它就是“直线 $x=0$”对应的那些素理想，与 $\operatorname{Spec}k[y]$ 同胚。$I\ne(x)$，但它们定义同一个闭集，差别藏在 $k[x,y]/I$ 的幂零元 $x$ 里。

# 易错点

- 以为“点就是极大理想”。$\operatorname{Spec}A$ 包含所有素理想，非极大的素理想是非闭点；只取极大理想，环同态就不再诱导映射。
- 以为极大理想的原像极大。反例是 $\Z\hookrightarrow\Q$。素理想的原像才总是素理想；反方向，素理想的**像**一般连理想都不是。
- 把 $V(I)=V(J)$ 误当成 $I=J$。正确结论是 $\sqrt I=\sqrt J$，例如 $V(x^2)=V(x)$。
- 混淆幂零根与 Jacobson 根。前者是全体**素**理想的交，后者是全体**极大**理想的交；$k[[x]]$ 中前者为 $0$，后者为 $(x)$。
- 把 $\operatorname{Spec}A$ 当成 Hausdorff 空间来想象。它几乎从不 Hausdorff，但总是拟紧的；“紧”在这里不带分离性。

# 题库

## [tf] 难度1
设 $f\colon A\to B$ 是环同态，$\mathfrak n$ 是 $B$ 的极大理想，则 $f^{-1}(\mathfrak n)$ 一定是 $A$ 的极大理想。

= 错

### 解析
取含入 $\Z\hookrightarrow\Q$，$\mathfrak n=(0)$ 是域 $\Q$ 的极大理想，但原像 $(0)\subset\Z$ 不是极大理想（它是素理想）。一般只能保证素理想的原像是素理想，这正是用素理想而不是极大理想定义谱的原因。

## [choice] 难度2
下列 $\Z[x]$ 的理想中，是素理想但不是极大理想的是

- (x) $(x)$
- ( ) $(2,x)$
- ( ) $(4,x)$
- ( ) $(x^2-1)$

### 解析
逐个看商环。$\Z[x]/(x)\cong\Z$ 是整环但不是域，所以 $(x)$ 是素理想而非极大理想。$\Z[x]/(2,x)\cong\F_2$ 是域，$(2,x)$ 是极大理想。$\Z[x]/(4,x)\cong\Z/4$ 有零因子 $2$，不是素理想。$x^2-1=(x-1)(x+1)$，两个因子都不在 $(x^2-1)$ 中，也不是素理想。

## [fill] 难度2
环 $\R[x]/(x^4-1)$ 的素谱有 ____ 个点。

= 3

### 解析
$\R[x]/(x^4-1)$ 的素理想对应 $\R[x]$ 中包含 $(x^4-1)$ 的素理想。$\R[x]$ 是主理想整环，这样的素理想由 $x^4-1$ 的不可约因子生成。在 $\R$ 上 $x^4-1=(x-1)(x+1)(x^2+1)$，其中 $x^2+1$ 不可约，所以恰有 $3$ 个点。答 $4$ 是按复数域分解了；答 $2$ 是漏掉了 $(x^2+1)$ 这个没有实根的点。

## [multi] 难度3
设 $A$ 是非零交换环，下列关于 $\operatorname{Spec}A$ 的说法正确的有

- (x) $\operatorname{Spec}A$ 的闭点恰好是 $A$ 的极大理想
- (x) $D(f)=\varnothing$ 当且仅当 $f$ 是幂零元
- ( ) 若 $A$ 是整环，则 $\operatorname{Spec}A$ 是 Hausdorff 空间
- (x) $\operatorname{Spec}A$ 是拟紧的
- ( ) 若 $V(I)=V(J)$，则 $I=J$

### 解析
$\overline{\{\mathfrak p\}}=V(\mathfrak p)$，它等于 $\{\mathfrak p\}$ 当且仅当 $\mathfrak p$ 极大，所以闭点恰好是极大理想。$D(f)=\varnothing$ 即 $f$ 属于所有素理想，即 $f\in\mathfrak N(A)$，也就是 $f$ 幂零。整环不是域时，泛点 $(0)$ 的闭包是全空间，任何非空开集都含 $(0)$，不可能 Hausdorff（如 $\operatorname{Spec}\Z$），所以“整环的谱是 Hausdorff 空间”不对。拟紧性由“$1$ 是有限个生成元的组合”得到。$V(x^2)=V(x)$ 但 $(x^2)\neq(x)$，所以由 $V(I)=V(J)$ 只能推出 $\sqrt I=\sqrt J$，推不出 $I=J$。

## [choice] 难度3
设 $k$ 是域。下列环中，幂零根与 Jacobson 根**不相等**的是

- ( ) $\Z$
- ( ) $k[x]$
- (x) $k[[x]]$
- ( ) $\Z/12\Z$

### 解析
$k[[x]]$ 是整环，幂零根为 $0$；它只有一个极大理想 $(x)$，Jacobson 根为 $(x)\ne0$。$\Z$ 有无穷多个素数，一个非零整数只能被有限个素数整除，所以全体 $(p)$ 的交为 $0$，两个根都是 $0$。$k[x]$ 同理（不可约多项式有无穷多个）。$\Z/12$ 中每个素理想都极大，两个根都是 $(6)$。

## [tf] 难度3
若 $\operatorname{Spec}A$ 是不可约拓扑空间，则 $A$ 是整环。

= 错

### 解析
$\operatorname{Spec}A$ 不可约等价于幂零根 $\mathfrak N(A)$ 是素理想，并不要求 $\mathfrak N(A)=0$。例如 $A=k[x]/(x^2)$ 只有一个素理想 $(x)$，谱是一个点，当然不可约，但 $x\cdot x=0$，$A$ 不是整环。正确的说法是：$A$ 是整环当且仅当 $\operatorname{Spec}A$ 不可约且 $A$ 约化。

## [open] 难度4
证明：交换环 $A$ 的幂零根等于它的全体素理想的交。

### 解析
**（$\subseteq$）** 设 $f^n=0$，$\mathfrak p$ 是任一素理想。$f^n=0\in\mathfrak p$，由素性反复使用得 $f\in\mathfrak p$。

**（$\supseteq$）** 设 $f$ 不幂零，要找一个不含 $f$ 的素理想。令 $S=\{1,f,f^2,\dots\}$，由假设 $0\notin S$。令 $\Sigma$ 为所有满足 $I\cap S=\varnothing$ 的理想 $I$ 的集合。$(0)\in\Sigma$，故 $\Sigma$ 非空；$\Sigma$ 中一条链的并仍是理想且与 $S$ 不交，是链的上界。由 Zorn 引理，$\Sigma$ 有极大元 $\mathfrak p$。

断言 $\mathfrak p$ 是素理想。首先 $1\in S$，故 $1\notin\mathfrak p$，$\mathfrak p$ 是真理想。设 $a,b\notin\mathfrak p$，则 $\mathfrak p+(a)$ 与 $\mathfrak p+(b)$ 都严格大于 $\mathfrak p$，由极大性它们都不在 $\Sigma$ 中，即存在 $m,n$ 使

$$f^m\in\mathfrak p+(a),\qquad f^n\in\mathfrak p+(b).$$

两式相乘得 $f^{m+n}\in\mathfrak p+(ab)$。若 $ab\in\mathfrak p$，则 $f^{m+n}\in\mathfrak p$，与 $\mathfrak p\cap S=\varnothing$ 矛盾。所以 $ab\notin\mathfrak p$，$\mathfrak p$ 是素理想，并且 $f\notin\mathfrak p$。因此 $f$ 不在全体素理想的交中。

## [open] 难度4
设 $A$ 是交换环，$a\in A$。证明：$a$ 是单位当且仅当 $a$ 不属于任何极大理想；并由此证明：若 $x$ 是幂零元，则 $1+x$ 是单位。

### 解析
**第一部分.** 若 $a$ 是单位而 $a\in\mathfrak m$，则 $1=a^{-1}a\in\mathfrak m$，与 $\mathfrak m$ 是真理想矛盾。反之若 $a$ 不是单位，则 $(a)$ 不含 $1$，是真理想；由 Krull 定理（Zorn 引理）存在极大理想 $\mathfrak m\supseteq(a)$，于是 $a\in\mathfrak m$。

**第二部分.** 设 $x$ 幂零。幂零元属于每个素理想，特别地属于每个极大理想 $\mathfrak m$。若 $1+x\in\mathfrak m$，则 $1=(1+x)-x\in\mathfrak m$，矛盾。所以 $1+x$ 不属于任何极大理想，由第一部分它是单位。

也可以直接写出逆元：若 $x^n=0$，则 $(1+x)(1-x+x^2-\dots+(-x)^{n-1})=1-(-x)^n=1$。两种证法对照，可以看到“属于所有极大理想”这一条件（即 $x\in\mathfrak J(A)$）已经足以保证 $1+x$ 可逆，幂零只是特例。
