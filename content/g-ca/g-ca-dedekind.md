---
id: g-ca-dedekind
summary: 离散赋值环用一个整数度量“零点阶数”；Dedekind 整环中理想唯一分解为素理想之积，类群度量主理想的缺失。
---

# 直觉

一个有理函数在一点处要么有 $n$ 阶零点，要么有 $n$ 阶极点，要么非零有限——一个整数就说清了它在这点附近的全部“大小”信息。一个有理数相对于素数 $p$ 也是如此：$\frac{12}{40}=2^{-1}\cdot\frac{3}{5}$，它“在 $2$ 处有一阶极点”。把这种“取阶数”的映射 $v$ 公理化，就得到离散赋值；阶数非负的元素构成的环就是离散赋值环（DVR）。它是除了域以外最简单的环：只有一个非零素理想，所有理想排成一条链 $(t)\supset(t^2)\supset(t^3)\supset\cdots$。

把许多个点（或许多个素数）拼在一起，每一点处都是 DVR 的 Noether 整环就是 Dedekind 整环，例如 $\Z$、$k[x]$、代数数域的整数环、光滑仿射曲线的坐标环。Kummer 和 Dedekind 发现，在 $\Z[\sqrt{-5}]$ 中虽然 $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$ 破坏了元素的唯一分解，但只要把“数”换成“理想”，唯一分解就恢复了：

$$(6)=\mathfrak p^2\,\mathfrak q\,\mathfrak q'.$$

两种元素分解只是这四个素理想的两种不同配对。“理想”（ideal）一词正来自 Kummer 的“理想数”。本节的环都是含幺交换环。

# 讲解

## 离散赋值与离散赋值环

设 $K$ 是域。$K$ 上的**离散赋值**是满射 $v\colon K^\times\to\Z$，满足

$$v(xy)=v(x)+v(y),\qquad v(x+y)\ge\min\{v(x),v(y)\},$$

并约定 $v(0)=+\infty$。它的**赋值环**是 $A=\{x\in K:\ v(x)\ge0\}$，这样得到的环称为**离散赋值环**。

- $A$ 是局部环，极大理想 $\mathfrak m=\{v>0\}$，单位群 $A^\times=\{v=0\}$。
- 取 $t$ 使 $v(t)=1$，称为**一致化元**。每个 $x\in K^\times$ 唯一地写成 $x=ut^{v(x)}$，$u\in A^\times$。所以 $A$ 的非零理想恰为 $(t^n)$，$n\ge0$；$\operatorname{Spec}A=\{(0),\mathfrak m\}$。
- 若 $v(x)\ne v(y)$，则 $v(x+y)=\min\{v(x),v(y)\}$。

| 域 $K$ | 赋值 | 赋值环 |
| --- | --- | --- |
| $\Q$ | $v_p$：分解式中 $p$ 的指数 | $\Z_{(p)}$ |
| $k(x)$ | 在 $x=a$ 处的零点阶数 | $k[x]_{(x-a)}$ |
| $k(x)$ | $v_\infty(f/g)=\deg g-\deg f$ | $k[x^{-1}]_{(x^{-1})}$ |
| $k((t))$ | Laurent 级数的最低次数 | $k[[t]]$ |

## DVR 的等价刻画

**定理.** 设 $(A,\mathfrak m,k)$ 是一维 Noether 局部整环。下列条件等价：

1. $A$ 是离散赋值环；
2. $A$ 整闭；
3. $\mathfrak m$ 是主理想；
4. $\dim_k\mathfrak m/\mathfrak m^2=1$（即 $A$ 是正则局部环）；
5. 每个非零理想都是 $\mathfrak m$ 的幂；
6. 存在 $t\in A$，使每个非零理想都形如 $(t^n)$。

证明要点：

- $(1)\Rightarrow(2)$：若 $x\in K$ 整而 $v(x)<0$，由 $x^n=-(a_1x^{n-1}+\dots+a_n)$，左边赋值为 $nv(x)$，右边赋值 $\ge(n-1)v(x)$，矛盾。
- $(2)\Rightarrow(3)$ 是关键：取 $0\ne a\in\mathfrak m$。$A/(a)$ 是零维的，存在 $n$ 使 $\mathfrak m^n\subseteq(a)$ 而 $\mathfrak m^{n-1}\nsubseteq(a)$。取 $b\in\mathfrak m^{n-1}\setminus(a)$，令 $x=\frac ab\in K$。则 $x^{-1}\notin A$ 而 $x^{-1}\mathfrak m\subseteq A$。若 $x^{-1}\mathfrak m\subseteq\mathfrak m$，由行列式技巧 $x^{-1}$ 在 $A$ 上整，与整闭矛盾；所以 $x^{-1}\mathfrak m=A$，$\mathfrak m=(x)$。
- $(3)\Leftrightarrow(4)$ 是 Nakayama 引理；$(3)\Rightarrow(6)$ 用 $\bigcap_n\mathfrak m^n=0$；$(6)\Rightarrow(1)$ 令 $v(ut^n)=n$。
- $(6)\Rightarrow(5)$：此时 $\mathfrak m=(t)$，$(t^n)=\mathfrak m^n$。$(5)\Rightarrow(3)$：由 Nakayama 引理 $\mathfrak m\ne\mathfrak m^2$，取 $t\in\mathfrak m\setminus\mathfrak m^2$，$(t)$ 是 $\mathfrak m$ 的幂，只能是 $\mathfrak m$ 本身。

所以对一维的情形，“正则 $=$ 整闭 $=$ 极大理想是主理想”三件事合而为一。尖点曲线 $y^2=x^3$ 在原点的局部环一维但不整闭，$\mathfrak m=(x,y)$ 需要两个生成元，不是 DVR。

## Dedekind 整环

整环 $A$（不是域）称为 **Dedekind 整环**，如果它是 Noether 的、整闭的、一维的（每个非零素理想都极大）。等价地：$A$ 是 Noether 整环，且对每个非零素理想 $\mathfrak p$，局部化 $A_{\mathfrak p}$ 是 DVR（整闭性与维数都可以逐点检验）。于是每个非零素理想 $\mathfrak p$ 给出 $K=\operatorname{Frac}A$ 上的一个离散赋值 $v_{\mathfrak p}$。

- 主理想整环（不是域）是 Dedekind 整环。
- 数域 $K$ 的**整数环** $\mathcal O_K$（$\Z$ 在 $K$ 中的整闭包）是 Dedekind 整环。更一般地，Dedekind 整环在其分式域的有限扩张中的整闭包仍是 Dedekind 整环。
- 光滑不可约仿射曲线的坐标环是 Dedekind 整环。
- 反例：$\Z[\sqrt{-3}]$、$\Z[\sqrt5]$、$k[t^2,t^3]$ 不整闭；$k[x,y]$、$\Z[x]$ 是二维的。

## 理想的唯一分解

**定理.** 设 $A$ 是 Dedekind 整环。每个非零理想 $I$ 可以唯一地（不计次序）写成素理想的乘积

$$I=\mathfrak p_1^{e_1}\cdots\mathfrak p_r^{e_r},\qquad e_i=v_{\mathfrak p_i}(I):=\min\{v_{\mathfrak p_i}(a):\ a\in I\}.$$

证明梗概：$A/I$ 是零维 Noether 环，包含 $I$ 的素理想只有有限个 $\mathfrak p_1,\dots,\mathfrak p_r$。在每个 DVR $A_{\mathfrak p}$ 中，$IA_{\mathfrak p}=(\mathfrak pA_{\mathfrak p})^{e_{\mathfrak p}}$。理想 $I$ 与 $\prod\mathfrak p_i^{e_i}$ 在每个极大理想处的局部化都相同，由局部-整体原理它们相等。唯一性也由逐点比较得到。

由此，理想的整除性与包含关系变成指数的比较：

$$I\supseteq J\iff I\mid J\iff v_{\mathfrak p}(I)\le v_{\mathfrak p}(J)\ \ (\forall\mathfrak p).$$

“包含即整除”。于是 $I+J$ 是最大公因子（指数取 $\min$），$I\cap J$ 是最小公倍（指数取 $\max$）。此外，Dedekind 整环的每个理想至多由两个元素生成。

## 分式理想与理想类群

$K$ 的非零 $A$-子模 $I$ 称为**分式理想**，如果存在 $0\ne d\in A$ 使 $dI\subseteq A$。分式理想可以相乘；令 $I^{-1}=\{x\in K:\ xI\subseteq A\}$。

**定理.** Dedekind 整环的全体分式理想在乘法下构成群，它是以非零素理想为基的自由阿贝尔群：$I=\prod_{\mathfrak p}\mathfrak p^{v_{\mathfrak p}(I)}$，指数可以为负，$I\cdot I^{-1}=A$。

主分式理想 $xA$（$x\in K^\times$）构成子群，商群

$$\operatorname{Cl}(A)=\{\text{分式理想}\}/\{\text{主分式理想}\}$$

称为**理想类群**。它恰好度量了“理想不是主理想”的程度：

**定理.** 对 Dedekind 整环 $A$：$A$ 是唯一分解整环 $\iff$ $A$ 是主理想整环 $\iff$ $\operatorname{Cl}(A)=0$。

数域整数环的类群是有限群（阶称为类数）。例如 $\operatorname{Cl}(\Z[i])=0$，$\operatorname{Cl}(\Z[\sqrt{-5}])\cong\Z/2$。

# 例题

## 例 1：圆上一点处的赋值

设 $k$ 的特征不为 $2$，$A=k[x,y]/(x^2+y^2-1)$，$P=(1,0)$。证明 $A$ 在 $P$ 处的局部环 $A_P$ 是 DVR，并求 $v_P(y)$ 与 $v_P(x-1)$。

### 解

$P$ 对应极大理想 $\mathfrak m_P=(x-1,\ y)$。$A$ 是一维 Noether 整环，$A_P$ 是一维 Noether 局部整环。只需证明 $\mathfrak m_PA_P$ 是主理想。

在 $A$ 中，

$$y^2=1-x^2=-(x-1)(x+1).$$

函数 $x+1$ 在 $P$ 处取值 $2\ne0$，不在 $\mathfrak m_P$ 中，在 $A_P$ 里是单位。所以

$$x-1=-\frac{y^2}{x+1}\in(y)\subseteq A_P.$$

于是 $\mathfrak m_PA_P=(x-1,y)=(y)$ 是主理想，$A_P$ 是 DVR，$y$ 是一致化元：

$$v_P(y)=1,\qquad v_P(x-1)=2v_P(y)-v_P(x+1)=2-0=2.$$

几何解释：圆在 $(1,0)$ 处的切线是 $x=1$。函数 $y$ 沿圆横截地穿过零（一阶零点）；函数 $x-1$ 的零点集是切线，它与圆相切，所以有二阶零点。

## 例 2：在 $\Z[\sqrt{-5}]$ 中分解 $(6)$

记 $A=\Z[\sqrt{-5}]$，$\delta=\sqrt{-5}$，范数 $N(a+b\delta)=a^2+5b^2$。令

$$\mathfrak p=(2,\ 1+\delta),\qquad\mathfrak q=(3,\ 1+\delta),\qquad\mathfrak q'=(3,\ 1-\delta).$$

证明它们是素理想，$\mathfrak p$ 不是主理想，并且 $(2)=\mathfrak p^2$，$(3)=\mathfrak q\mathfrak q'$，$(1+\delta)=\mathfrak p\mathfrak q$，$(1-\delta)=\mathfrak p\mathfrak q'$。

### 解

**素性.** $A\cong\Z[x]/(x^2+5)$。$A/\mathfrak p\cong\F_2[x]/(x+1,\ x^2+5)$；在 $\F_2$ 上 $x^2+5=(x+1)^2$，所以商是 $\F_2[x]/(x+1)=\F_2$。同理在 $\F_3$ 上 $x^2+5=x^2-1=(x+1)(x-1)$，$A/\mathfrak q\cong\F_3[x]/(x+1)=\F_3$，$A/\mathfrak q'\cong\F_3$。三个商都是域，三个理想都是极大理想。

**$\mathfrak p^2=(2)$.** $\mathfrak p^2=(4,\ 2(1+\delta),\ (1+\delta)^2)=(4,\ 2+2\delta,\ -4+2\delta)$。三个生成元都是 $2$ 的倍数，故 $\mathfrak p^2\subseteq(2)$。反之 $(2+2\delta)-(-4+2\delta)=6\in\mathfrak p^2$，$6-4=2\in\mathfrak p^2$。

**$\mathfrak q\mathfrak q'=(3)$.** $\mathfrak q\mathfrak q'=(9,\ 3(1-\delta),\ 3(1+\delta),\ 6)$，生成元都是 $3$ 的倍数，且 $9-6=3$ 在其中。

**$\mathfrak p\mathfrak q=(1+\delta)$.** $\mathfrak p\mathfrak q=(6,\ 2(1+\delta),\ 3(1+\delta),\ (1+\delta)^2)$。因为 $6=(1+\delta)(1-\delta)$，生成元都是 $1+\delta$ 的倍数；而 $3(1+\delta)-2(1+\delta)=1+\delta$ 在其中。同理 $\mathfrak p\mathfrak q'=(1-\delta)$（注意 $\mathfrak p=(2,1-\delta)$）。

**$\mathfrak p$ 不是主理想.** 若 $\mathfrak p=(\alpha)$，则 $\alpha\mid2$ 且 $\alpha\mid1+\delta$，于是 $N(\alpha)$ 整除 $N(2)=4$ 与 $N(1+\delta)=6$，$N(\alpha)\in\{1,2\}$。$a^2+5b^2=2$ 无整数解；$N(\alpha)=1$ 则 $\alpha$ 是单位，$\mathfrak p=A$，矛盾。

**结论.**

$$(6)=(2)(3)=\mathfrak p^2\mathfrak q\mathfrak q'=(\mathfrak p\mathfrak q)(\mathfrak p\mathfrak q')=(1+\delta)(1-\delta).$$

两种元素分解对应同一组素理想 $\mathfrak p,\mathfrak p,\mathfrak q,\mathfrak q'$ 的两种配对。$\mathfrak p$ 不是主理想而 $\mathfrak p^2$ 是，所以 $[\mathfrak p]$ 是类群中的 $2$ 阶元。

## 例 3：包含即整除

在 Dedekind 整环 $\Z$ 中，用素理想分解计算 $(12)+(18)$ 与 $(12)\cap(18)$。

### 解

$(12)=(2)^2(3)$，$(18)=(2)(3)^2$。

- 和是最大公因子，指数逐个取 $\min$：$(12)+(18)=(2)^1(3)^1=(6)$。
- 交是最小公倍，指数逐个取 $\max$：$(12)\cap(18)=(2)^2(3)^2=(36)$。

检验“包含即整除”：$(6)\supseteq(12)$，而 $(6)\mid(12)$，因为 $(12)=(6)(2)$。在一般的 Dedekind 整环中，同样的指数运算对非主理想也成立，例如例 2 中 $(2)+(1+\delta)=\mathfrak p^2+\mathfrak p\mathfrak q=\mathfrak p$。

# 易错点

- 把“理想唯一分解”误当成“元素唯一分解”。Dedekind 整环一般不是唯一分解整环；两者相差的正是类群。
- 认为二次整环 $\Z[\sqrt d]$ 都是 Dedekind 整环。$d\equiv1\pmod4$ 时它不整闭（如 $\Z[\sqrt{-3}]$、$\Z[\sqrt5]$），理想的唯一分解会失败。
- 忘记 DVR 定理的前提“一维 Noether 局部整环”。二维的 $k[x,y]_{(x,y)}$ 整闭却不是 DVR。
- 把赋值的不等式记成等式。$v(x+y)\ge\min$，只有当 $v(x)\ne v(y)$ 时才保证取等；$v_3(3+6)=2>1$。
- 在分解理想时把包含方向弄反。理想越大，“数”越小：$\mathfrak p\supseteq(2)$ 意味着 $\mathfrak p$ 整除 $(2)$。

# 题库

## [tf] 难度1
$\Z[\sqrt{-5}]$ 是 Dedekind 整环，但不是唯一分解整环。

= 对

### 解析
$-5\equiv3\pmod4$，$\Z[\sqrt{-5}]$ 是 $\Q(\sqrt{-5})$ 的整数环，Noether、整闭、一维，是 Dedekind 整环。$6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$ 是两种本质不同的不可约分解，所以不是唯一分解整环；等价地，$(2,1+\sqrt{-5})$ 不是主理想。

## [fill] 难度2
设 $v_2$ 是 $\Q$ 上的 $2$-进赋值。$v_2\left(\frac{12}{40}\right)=$ ____。

= -1

### 解析
$\frac{12}{40}=\frac{3}{10}=2^{-1}\cdot\frac35$，所以 $v_2=-1$。也可以算 $v_2(12)-v_2(40)=2-3=-1$。负值表示它不在赋值环 $\Z_{(2)}$ 中。

## [choice] 难度2
设 $k$ 是域。下列环中是离散赋值环的是

- (x) $\Z_{(5)}$
- ( ) $\Z$
- ( ) $k[x,y]_{(x,y)}$
- ( ) $\left(k[x,y]/(y^2-x^3)\right)_{(x,y)}$

### 解析
$\Z_{(5)}$ 是一维局部整环，极大理想 $(5)$ 是主理想，是 DVR。$\Z$ 不是局部环。$k[x,y]_{(x,y)}$ 是二维的，极大理想需要两个生成元。尖点曲线的局部环一维但 $\mathfrak m/\mathfrak m^2$ 是二维的（方程没有一次项），不正则，也不整闭。

## [multi] 难度3
设 $k$ 是域。下列环中是 Dedekind 整环的有

- (x) $\Z[i]$
- ( ) $\Z[\sqrt{-3}]$
- (x) $\Z\left[\frac{1+\sqrt{-3}}{2}\right]$
- ( ) $k[x,y]$

### 解析
$\Z[i]$ 是主理想整环。$\Z[\sqrt{-3}]$ 不整闭：$\frac{1+\sqrt{-3}}{2}$ 满足 $x^2-x+1=0$，在分式域中却不在环中。加入它得到 $\Q(\sqrt{-3})$ 的整数环 $\Z\left[\frac{1+\sqrt{-3}}{2}\right]$，是 Dedekind 整环。$k[x,y]$ 是二维的，素理想 $(x)$ 非零却不极大。

## [fill] 难度3
设 $k$ 是域，$C$ 是曲线 $y^3=x^4+x$，$A_P$ 是它的坐标环在原点 $P=(0,0)$ 处的局部环。已知 $A_P$ 是离散赋值环，$v_P$ 是相应的赋值，则 $v_P(x)=$ ____。

= 3

### 解析
方程写成 $x(1+x^3)=y^3$。$1+x^3$ 在原点取值 $1$，是 $A_P$ 中的单位，所以 $x=\frac{y^3}{1+x^3}$，极大理想 $(x,y)=(y)$，$y$ 是一致化元，$v_P(y)=1$。于是 $v_P(x)=3v_P(y)-v_P(1+x^3)=3$。几何上原点处的切线是 $x=0$，它与曲线在原点处三重相切。答 $1$ 是误把 $x$ 当成了一致化元。

## [tf] 难度3
Dedekind 整环的每个理想都是主理想。

= 错

### 解析
$\Z[\sqrt{-5}]$ 中 $(2,1+\sqrt{-5})$ 不是主理想（范数为 $2$ 的元素不存在）。Dedekind 整环是主理想整环当且仅当类群平凡。正确的弱化结论是：每个理想至多由两个元素生成，且在每个素理想处局部化后是主理想。

## [choice] 难度4
在 $A=\Z[\sqrt{-5}]$ 中，下列哪个有理素数 $p$ 生成的理想 $(p)$ 仍是素理想？

- ( ) $p=2$
- ( ) $p=3$
- ( ) $p=7$
- (x) $p=11$

### 解析
$A/(p)\cong\F_p[x]/(x^2+5)$，$(p)$ 是素理想当且仅当 $x^2+5$ 在 $\F_p$ 上不可约，即 $-5$ 不是模 $p$ 的平方。$p=2$：$x^2+5=(x+1)^2$；$p=3$：$x^2+5=(x+1)(x-1)$；$p=7$：$-5\equiv2\equiv3^2$，$x^2+5=(x-3)(x+3)$。$p=11$：$-5\equiv6$，而模 $11$ 的非零平方是 $1,4,9,5,3$，不含 $6$，所以 $x^2+5$ 不可约，$(11)$ 是素理想。

## [open] 难度4
设 $A$ 是 Dedekind 整环。证明：若 $A$ 是唯一分解整环，则 $A$ 是主理想整环。

### 解析
**第一步：每个非零素理想是主理想.** 设 $\mathfrak p\ne0$ 是素理想，取 $0\ne a\in\mathfrak p$。$a$ 不是单位，在唯一分解整环中 $a=\pi_1\cdots\pi_s$，各 $\pi_i$ 不可约。$\mathfrak p$ 是素理想，所以某个 $\pi=\pi_i\in\mathfrak p$。唯一分解整环中不可约元是素元，$(\pi)$ 是非零素理想，且 $(\pi)\subseteq\mathfrak p$。Dedekind 整环是一维的，非零素理想都极大，所以 $(\pi)=\mathfrak p$。

**第二步：每个理想是主理想.** 零理想是主理想。设 $I\ne0$。由 Dedekind 整环中理想的分解定理，$I=\mathfrak p_1^{e_1}\cdots\mathfrak p_r^{e_r}$。由第一步 $\mathfrak p_i=(\pi_i)$，于是

$$I=(\pi_1)^{e_1}\cdots(\pi_r)^{e_r}=(\pi_1^{e_1}\cdots\pi_r^{e_r})$$

是主理想。

注：反方向“主理想整环是唯一分解整环”对任何整环成立。因此对 Dedekind 整环，唯一分解整环与主理想整环是一回事，二者都等价于类群平凡。
