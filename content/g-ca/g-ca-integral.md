---
id: g-ca-integral
summary: 整元是首一多项式的根；整扩张下素理想可以“上升”，Noether 正规化把有限生成代数变成多项式环的有限扩张。
---

# 直觉

$\sqrt2$ 和 $\frac12$ 都是有理系数多项式的根，但我们只把前者叫“代数整数”。区别在于：$\sqrt2$ 满足**首一**的整系数方程 $x^2-2=0$，而 $\frac12$ 满足的 $2x-1=0$ 首项系数不可逆。首一这个条件看似技术性，其实正是“不引入新分母”的精确表述：$\Z[\sqrt2]=\Z+\Z\sqrt2$ 是有限生成 $\Z$-模，而 $\Z[\frac12]$ 中分母越来越大，不是有限生成 $\Z$-模。

几何上有一幅对应的图像。把抛物线 $y^2=x$ 投影到 $x$ 轴：每个 $x$ 上方都有点（在代数闭域上），而且只有有限个，没有点“跑到无穷远”——环扩张 $k[x]\subset k[x,y]/(y^2-x)$ 中 $y$ 满足首一方程。把双曲线 $xy=1$ 投影到 $x$ 轴：$x\to0$ 时点逃向无穷，$x=0$ 上方是空的——$k[x]\subset k[x,y]/(xy-1)$ 中 $y$ 满足的 $xy-1=0$ 首项系数 $x$ 不可逆。**有限生成的整扩张，就是“纤维有限、非空、不逃逸”的映射的代数形式。**

Noether 正规化引理说：任何由多项式方程定义的图形，适当选取坐标后，都能这样“有限地”铺在某个仿射空间 $k^d$ 上。本节约定环都是含幺交换环，$A\subseteq B$ 表示 $A$ 是 $B$ 的子环。

# 讲解

## 整元与行列式技巧

设 $A\subseteq B$。$b\in B$ 称为在 $A$ 上**整**，如果存在首一多项式 $f\in A[x]$ 使 $f(b)=0$。$B$ 的每个元素都在 $A$ 上整，则称 $A\subseteq B$ 是**整扩张**。

**命题.** 对 $b\in B$，下列等价：

1. $b$ 在 $A$ 上整；
2. 子环 $A[b]$ 是有限生成 $A$-模；
3. 存在子环 $C$，$A[b]\subseteq C\subseteq B$，$C$ 是有限生成 $A$-模。

$(1)\Rightarrow(2)$：若 $b^n+a_1b^{n-1}+\dots+a_n=0$，则 $A[b]$ 由 $1,b,\dots,b^{n-1}$ 生成。$(3)\Rightarrow(1)$ 是**行列式技巧**：设 $C=\sum_{i=1}^nAc_i$，写 $bc_i=\sum_ja_{ij}c_j$，即矩阵 $bI-(a_{ij})$ 零化列向量 $(c_1,\dots,c_n)^{\mathsf T}$。左乘伴随矩阵得 $\det(bI-(a_{ij}))\cdot c_i=0$ 对所有 $i$ 成立，而 $1\in C$，所以 $\det(bI-(a_{ij}))=0$，展开就是 $b$ 的首一方程。

推论：

- 整元的和、积仍是整元（$A[b,b']$ 是有限生成 $A$-模），所以 $B$ 中在 $A$ 上整的元素构成子环，称为 $A$ 在 $B$ 中的**整闭包**。
- **传递性**：$A\subseteq B$ 整、$B\subseteq C$ 整，则 $A\subseteq C$ 整。
- $B$ 是有限生成 $A$-模（称 $B$ 在 $A$ 上**有限**）$\iff$ $B$ 在 $A$ 上整且作为 $A$-代数有限生成。

## 整闭整环

整环 $A$ 称为**整闭**的（或**正规**的），如果它在分式域 $\operatorname{Frac}A$ 中的整闭包就是 $A$。

- **唯一分解整环都整闭**（有理根定理的推广）。所以 $\Z$、$k[x_1,\dots,x_n]$ 整闭。
- $\Z[\sqrt5]$ 不整闭：$\frac{1+\sqrt5}{2}$ 满足 $x^2-x-1=0$，在分式域 $\Q(\sqrt5)$ 中而不在 $\Z[\sqrt5]$ 中。一般地，对无平方因子的整数 $d\ne1$，$\Z$ 在 $\Q(\sqrt d)$ 中的整闭包是

$$\begin{cases}\Z[\sqrt d], & d\equiv2,3\pmod 4,\\ \Z\left[\frac{1+\sqrt d}{2}\right], & d\equiv1\pmod4.\end{cases}$$

- 整闭不蕴含唯一分解：$\Z[\sqrt{-5}]$ 整闭（$-5\equiv3\pmod4$），但 $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$。
- 判断代数数是否为代数整数：$\alpha$ 在 $\Z$ 上整，当且仅当它在 $\Q$ 上的首一极小多项式系数都是整数（Gauss 引理）。

## 素理想的提升：上升与下降

**引理.** 设 $A\subseteq B$ 是整环的整扩张。则 $A$ 是域当且仅当 $B$ 是域。

**定理（Cohen–Seidenberg）.** 设 $A\subseteq B$ 是整扩张。

1. **卧上（lying over）**：对每个素理想 $\mathfrak p\subset A$，存在素理想 $\mathfrak q\subset B$ 使 $\mathfrak q\cap A=\mathfrak p$。
2. **不可比**：若 $\mathfrak q\subseteq\mathfrak q'$ 都卧于同一个 $\mathfrak p$ 之上，则 $\mathfrak q=\mathfrak q'$。
3. **上升（going up）**：给定 $\mathfrak p\subseteq\mathfrak p'$ 与卧于 $\mathfrak p$ 之上的 $\mathfrak q$，存在 $\mathfrak q'\supseteq\mathfrak q$ 卧于 $\mathfrak p'$ 之上。
4. $\mathfrak q$ 是极大理想当且仅当 $\mathfrak q\cap A$ 是极大理想。

第 4 条就是引理用于 $A/(\mathfrak q\cap A)\subseteq B/\mathfrak q$。卧上的证明思路：先用行列式技巧证明 $\mathfrak pB\cap A=\mathfrak p$，再用 Zorn 引理，在包含 $\mathfrak pB$ 且与乘法集 $A\setminus\mathfrak p$ 不交的理想中取一个极大者 $\mathfrak q$（它未必是 $B$ 的极大理想），它是素理想且 $\mathfrak q\cap A=\mathfrak p$。上升则是对 $A/\mathfrak p\subseteq B/\mathfrak q$ 用卧上。

几何解读：$\operatorname{Spec}B\to\operatorname{Spec}A$ 是满射、把闭集映成闭集，纤维中的点互不包含；$A$ 与 $B$ 中素理想严格升链的最大长度相同（即后面要讲的 Krull 维数相等）。

**下降（going down）** 需要更强的假设：设 $A\subseteq B$ 是**整环**的整扩张，且 $A$ **整闭**。给定 $\mathfrak p'\subseteq\mathfrak p$ 与卧于 $\mathfrak p$ 之上的 $\mathfrak q$，存在 $\mathfrak q'\subseteq\mathfrak q$ 卧于 $\mathfrak p'$ 之上。$A$ 不整闭时下降可以失败。

## Noether 正规化引理

**定理.** 设 $k$ 是域，$A\ne0$ 是有限生成 $k$-代数。则存在在 $k$ 上代数无关的 $y_1,\dots,y_d\in A$，使 $A$ 是 $k[y_1,\dots,y_d]$ 上的有限生成模。

证明梗概：对生成元个数 $n$ 归纳。设 $A=k[x_1,\dots,x_n]$。若 $x_i$ 代数无关则已完成；否则有非零多项式关系 $f(x_1,\dots,x_n)=0$。作变量替换 $z_i=x_i-x_n^{r^i}$（$1\le i<n$），$r$ 大于 $f$ 的次数，则 $f(z_1+x_n^{r},\dots,z_{n-1}+x_n^{r^{n-1}},x_n)$ 中各单项式贡献的 $x_n$ 的最高次幂两两不同，于是它关于 $x_n$ 的首项系数是 $k$ 中非零常数。所以 $x_n$ 在 $k[z_1,\dots,z_{n-1}]$ 上整，对后者用归纳假设，再用传递性。$k$ 是无限域时，线性替换 $z_i=x_i-c_ix_n$ 就够了。

$d$ 由 $A$ 唯一确定。$A$ 是整环时，$d$ 等于 $\operatorname{Frac}A$ 在 $k$ 上的超越次数。

**推论（Zariski 引理）.** 若域 $K\supseteq k$ 作为 $k$-代数有限生成，则 $[K:k]<\infty$。

证明：$K$ 在某个 $k[y_1,\dots,y_d]$ 上有限，因而整；$K$ 是域，由引理 $k[y_1,\dots,y_d]$ 是域，只能 $d=0$。这是 Hilbert 零点定理的核心。

# 例题

## 例 1：判断代数数是否为代数整数

判断 $\alpha=\frac{1+\sqrt5}{2}$ 与 $\beta=\frac{1}{\sqrt2}$ 是否在 $\Z$ 上整。

### 解

**$\alpha$.** $\alpha+\bar\alpha=1$，$\alpha\bar\alpha=\frac{1-5}{4}=-1$（$\bar\alpha=\frac{1-\sqrt5}{2}$），所以 $\alpha$ 是首一整系数多项式 $x^2-x-1$ 的根，在 $\Z$ 上整。

**$\beta$.** $\beta$ 在 $\Q$ 上的首一极小多项式是 $x^2-\frac12$（$\beta\notin\Q$，故极小多项式次数为 $2$）。它的系数不全是整数，所以 $\beta$ 不在 $\Z$ 上整。

这里用到的判别法值得证明一遍：若 $g\in\Z[x]$ 首一且 $g(\beta)=0$，则极小多项式 $m$ 在 $\Q[x]$ 中整除 $g$，$g=mh$，$m,h$ 首一。由 Gauss 引理，首一整系数多项式在 $\Q[x]$ 中的首一因子必是整系数的，于是 $m\in\Z[x]$。

也可以直接看：若 $\beta$ 整，则 $\beta^2=\frac12$ 也整（整元构成环），但 $\frac12\in\Q$ 而 $\Z$ 整闭，矛盾。

## 例 2：给双曲线做 Noether 正规化

设 $A=k[x,y]/(xy-1)$。说明 $A$ 在 $k[x]$ 上不是整扩张，并找一个 $t\in A$ 使 $A$ 在 $k[t]$ 上有限。

### 解

**$k[x]\subset A$ 不整.** $A\cong k[x,x^{-1}]$。若 $y=x^{-1}$ 在 $k[x]$ 上整，则 $x^{-n}+a_1x^{-(n-1)}+\dots+a_n=0$，$a_i\in k[x]$。乘以 $x^{n-1}$ 得 $x^{-1}=-(a_1+a_2x+\dots+a_nx^{n-1})\in k[x]$，矛盾。换个看法：$k[x]$ 的极大理想 $(x)$ 上方没有 $A$ 的素理想（$x$ 在 $A$ 中可逆），违反卧上定理。

**换坐标.** 令 $t=x+y$，即 $x=t-y$。关系 $xy=1$ 变成

$$(t-y)y=1\iff y^2-ty+1=0.$$

这是 $y$ 在 $k[t]$ 上的首一方程，所以 $y$ 在 $k[t]$ 上整，$x=t-y$ 也整，$A=k[t][y]$ 是有限生成 $k[t]$-模（由 $1,y$ 生成）。$t$ 在 $k$ 上超越（否则 $A$ 是有限维 $k$-空间，而 $k[x,x^{-1}]$ 无限维）。所以 $d=1$，$y_1=t=x+y$ 给出一个 Noether 正规化。

几何上：把双曲线沿“斜方向”投影到直线上，每条纤维 $\{x+y=c\}$ 与双曲线交于 $y^2-cy+1=0$ 的两个根，不再有点逃到无穷远。

## 例 3：尖点曲线的整闭包

设 $A=k[x,y]/(y^2-x^3)$。证明 $A$ 不整闭，并求它在分式域中的整闭包。

### 解

**参数化.** $k$-代数同态 $\varphi\colon A\to k[t]$，$x\mapsto t^2$，$y\mapsto t^3$ 是良定义的。$A$ 作为 $k$-空间由 $x^i$、$x^iy$（$i\ge0$）张成（用 $y^2=x^3$ 消去 $y$ 的高次幂），它们的像 $t^{2i}$、$t^{2i+3}$ 次数两两不同，线性无关。所以 $\varphi$ 是单射，$A\cong k[t^2,t^3]$，这是由所有不含一次项的多项式组成的子环。

**不整闭.** 在分式域中 $t=\frac{t^3}{t^2}=\frac yx$。$t$ 满足首一方程 $T^2-x=0$，在 $A$ 上整；但 $t\notin k[t^2,t^3]$。所以 $A$ 不整闭。

**整闭包.** $\operatorname{Frac}A=k(t)$。$k[t]$ 由在 $A$ 上整的元素 $t$ 生成，在 $A$ 上整；而 $k[t]$ 是唯一分解整环，自身整闭，任何在 $A$ 上整的 $k(t)$ 中元素也在 $k[t]$ 上整，从而属于 $k[t]$。所以整闭包恰为 $k[t]$。

几何上，$\operatorname{Spec}k[t]\to\operatorname{Spec}A$ 就是 $t\mapsto(t^2,t^3)$：直线“有限地”映到尖点曲线上，是双射，但在原点处不是同构。取整闭包消解了这个奇点。

# 易错点

- 忘记“首一”。$\frac12$ 是 $2x-1$ 的根但不在 $\Z$ 上整；整性要求的是首项系数为 $1$（或单位）的多项式。
- 认为 $\Z[\sqrt d]$ 总是 $\Q(\sqrt d)$ 的整数环。$d\equiv1\pmod4$ 时还要加入 $\frac{1+\sqrt d}{2}$。
- 把“整闭”与“唯一分解”等同。UFD $\Rightarrow$ 整闭，反之不然：$\Z[\sqrt{-5}]$。
- 把“有限生成代数”（有限型）与“有限生成模”（有限）混淆。$k[x]$ 是有限生成 $k$-代数，却不是有限生成 $k$-模；整扩张对应的是后者。
- 对任意整扩张使用下降定理。下降需要两边是整环且下面的环整闭；上升与卧上则对所有整扩张成立。

# 题库

## [choice] 难度2
下列各数中，在 $\Z$ 上**不是**整元的是

- ( ) $\frac{1+\sqrt5}{2}$
- ( ) $\sqrt2+\sqrt3$
- (x) $\frac{1+\sqrt3}{2}$
- ( ) $\frac{1+\sqrt{-3}}{2}$

### 解析
$\frac{1+\sqrt3}{2}$ 与共轭的和为 $1$，积为 $\frac{1-3}{4}=-\frac12$，极小多项式 $x^2-x-\frac12$ 不是整系数的，所以它不整（$3\equiv3\pmod4$）。$\frac{1+\sqrt5}{2}$ 满足 $x^2-x-1=0$；$\frac{1+\sqrt{-3}}{2}$ 满足 $x^2-x+1=0$；$\sqrt2$、$\sqrt3$ 都整，整元的和仍整（它满足 $x^4-10x^2+1=0$）。

## [choice] 难度3
设 $k$ 是域。下列环扩张中，**不是**整扩张的是

- ( ) $k[x^2]\subset k[x]$
- ( ) $\Z\subset\Z[\sqrt2]$
- ( ) $k[x]\subset k[x,y]/(y^2-x)$
- (x) $k[x]\subset k[x,y]/(xy-1)$

### 解析
$k[x,y]/(xy-1)\cong k[x,x^{-1}]$，其中 $x^{-1}$ 不在 $k[x]$ 上整：否则由首一方程可解出 $x^{-1}\in k[x]$。也可以用卧上定理：极大理想 $(x)\subset k[x]$ 上方没有素理想。其余三个中，新添的生成元分别满足首一方程 $T^2-x^2=0$、$T^2-2=0$、$T^2-x=0$。

## [choice] 难度3
$\Z$ 在二次域 $\Q(\sqrt{-7})$ 中的整闭包是

- ( ) $\Z[\sqrt{-7}]$
- (x) $\Z\left[\frac{1+\sqrt{-7}}{2}\right]$
- ( ) $\Z\left[\frac{\sqrt{-7}}{2}\right]$
- ( ) $\Q(\sqrt{-7})$

### 解析
$-7\equiv1\pmod4$，所以整闭包是 $\Z\left[\frac{1+\sqrt{-7}}{2}\right]$。验证：$\omega=\frac{1+\sqrt{-7}}{2}$ 的迹为 $1$，范数为 $\frac{1+7}{4}=2$，满足 $x^2-x+2=0$，是整元，却不在 $\Z[\sqrt{-7}]$ 中。$\frac{\sqrt{-7}}{2}$ 的极小多项式是 $x^2+\frac74$，不整。

## [multi] 难度3
设 $k$ 是域。下列整环中整闭的有

- (x) $\Z[i]$
- (x) $k[x,y]$
- ( ) $\Z[\sqrt5]$
- ( ) $k[x,y]/(y^2-x^3)$
- (x) $\Z[\sqrt{-5}]$

### 解析
$\Z[i]$ 是欧氏环，$k[x,y]$ 是唯一分解整环，都整闭。$\Z[\sqrt5]$ 的分式域中有整元 $\frac{1+\sqrt5}{2}$ 不在环中。$k[x,y]/(y^2-x^3)\cong k[t^2,t^3]$ 缺少整元 $t=\frac yx$。$-5\equiv3\pmod4$，$\Z[\sqrt{-5}]$ 正是 $\Q(\sqrt{-5})$ 的整数环，整闭——虽然它不是唯一分解整环。

## [tf] 难度3
设 $A\subseteq B$ 是整扩张，$\mathfrak q_1\ne\mathfrak q_2$ 是 $B$ 的两个不同素理想，则 $\mathfrak q_1\cap A\ne\mathfrak q_2\cap A$。

= 错

### 解析
整扩张下 $\operatorname{Spec}B\to\operatorname{Spec}A$ 是满射，但一般不是单射。例如 $\Z\subset\Z[i]$ 中 $5=(2+i)(2-i)$，素理想 $(2+i)$ 与 $(2-i)$ 不同，但与 $\Z$ 的交都是 $(5)$。“不可比”定理只是说同一纤维中的素理想之间没有包含关系。

## [fill] 难度3
设 $k$ 是域，$A=k[x,y,z]/(xy-z^2)$。由 Noether 正规化，$A$ 是某个多项式子环 $k[y_1,\dots,y_d]$（$y_i$ 代数无关）上的有限生成模，其中 $d=$ ____。

= 2

### 解析
$z$ 满足 $k[x,y]$ 上的首一方程 $T^2-xy=0$，所以 $A=k[x,y]+k[x,y]z$ 在 $k[x,y]$ 上有限。$x,y$ 在 $A$ 中代数无关：$A$ 作为 $k[x,y]$-模以 $1,z$ 为基（对首一多项式 $T^2-xy$ 作带余除法），故 $k[x,y]\to A$ 是单射。所以 $d=2$。答 $3$ 是只数了变元个数而没有减去一个关系。

## [open] 难度4
设 $A\subseteq B$ 是整环的整扩张。证明：$A$ 是域当且仅当 $B$ 是域。

### 解析
**（$\Rightarrow$）** 设 $A$ 是域，$0\ne b\in B$。取 $b$ 满足的次数最低的首一方程

$$b^n+a_1b^{n-1}+\dots+a_{n-1}b+a_n=0,\qquad a_i\in A.$$

若 $a_n=0$，则 $b(b^{n-1}+\dots+a_{n-1})=0$，$B$ 是整环且 $b\ne0$，得到次数更低的首一方程，矛盾。所以 $a_n\ne0$，在域 $A$ 中可逆，于是

$$b\cdot\left(-a_n^{-1}\right)\left(b^{n-1}+a_1b^{n-2}+\dots+a_{n-1}\right)=1,$$

$b$ 在 $B$ 中可逆。

**（$\Leftarrow$）** 设 $B$ 是域，$0\ne a\in A$。则 $a^{-1}\in B$ 在 $A$ 上整：

$$a^{-m}+c_1a^{-(m-1)}+\dots+c_m=0,\qquad c_i\in A.$$

两边乘以 $a^{m-1}$ 得 $a^{-1}=-(c_1+c_2a+\dots+c_ma^{m-1})\in A$。所以 $A$ 是域。

注意两个方向都用到了整性；$(\Rightarrow)$ 还用到 $B$ 是整环。$\Z\subset\Q$ 不整，结论不成立。

## [open] 难度4
证明：唯一分解整环是整闭的。

### 解析
设 $A$ 是唯一分解整环，$K=\operatorname{Frac}A$，$\alpha\in K$ 在 $A$ 上整。把 $\alpha$ 写成既约分数 $\alpha=\frac rs$，$r,s\in A$，$s\ne0$，$r$ 与 $s$ 没有公共的不可约因子（唯一分解保证可以约到这样）。设

$$\alpha^n+a_1\alpha^{n-1}+\dots+a_n=0,\qquad a_i\in A.$$

乘以 $s^n$：

$$r^n=-s\left(a_1r^{n-1}+a_2r^{n-2}s+\dots+a_ns^{n-1}\right).$$

所以 $s\mid r^n$。若 $s$ 不是单位，取 $s$ 的一个不可约因子 $\pi$，则 $\pi\mid r^n$。在唯一分解整环中不可约元是素元，故 $\pi\mid r$，与 $r,s$ 无公共不可约因子矛盾。因此 $s$ 是单位，$\alpha=rs^{-1}\in A$。
