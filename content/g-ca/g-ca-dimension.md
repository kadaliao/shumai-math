---
id: g-ca-dimension
summary: 用素理想链的长度定义环的维数；主理想定理说一个方程至多降一维，正则局部环对应光滑点。
---

# 直觉

三维空间里可以依次放进“点 $\subset$ 曲线 $\subset$ 曲面 $\subset$ 整个空间”这样一条严格上升的不可约图形链，它有 $3$ 步，再长就不行了。维数可以就这样定义：**最长的不可约闭子集链有多少步**。不可约闭子集对应素理想，于是环 $A$ 的维数就是素理想严格升链 $\mathfrak p_0\subsetneq\mathfrak p_1\subsetneq\cdots\subsetneq\mathfrak p_n$ 的最大长度。这个定义完全不提坐标、不提域，对 $\Z$ 也有意义：$(0)\subsetneq(p)$，所以 $\Z$ 是“一维”的——数论学家说“$\operatorname{Spec}\Z$ 是一条曲线”，就是这个意思。

线性代数里，一个线性方程把解空间的维数降低至多 $1$，$r$ 个方程至多降 $r$。非线性的多项式方程也是如此吗？Krull 的主理想定理给出肯定的回答，而且对任何 Noether 环成立：由 $r$ 个元素生成的理想，它上面的极小素理想高度至多是 $r$。

最后是光滑性。曲线 $y^2=x^3$ 在原点处有尖点，那里的切空间是二维的，比曲线本身的维数大。代数上，一点处切空间的对偶是 $\mathfrak m/\mathfrak m^2$；“切空间维数 $=$ 自身维数”的局部环称为正则局部环，它就是光滑点的代数刻画。本节的环都是含幺交换环。

# 讲解

## Krull 维数与高度

环 $A\ne0$ 的 **Krull 维数** $\dim A$ 是素理想严格升链

$$\mathfrak p_0\subsetneq\mathfrak p_1\subsetneq\cdots\subsetneq\mathfrak p_n$$

的长度 $n$ 的上确界。素理想 $\mathfrak p$ 的**高度** $\operatorname{ht}\mathfrak p$ 是以 $\mathfrak p$ 结尾的素理想链长度的上确界；由局部化的素理想对应，$\operatorname{ht}\mathfrak p=\dim A_{\mathfrak p}$。另一方面 $\dim A/\mathfrak p$ 量的是 $\mathfrak p$ 上方的链。总有

$$\operatorname{ht}\mathfrak p+\dim A/\mathfrak p\le\dim A.$$

| 环 | 维数 | 一条最长的链 |
| --- | --- | --- |
| 域 | $0$ | $(0)$ |
| $\Z$，$k[x]$，$k[[x]]$（非域的主理想整环） | $1$ | $(0)\subsetneq(p)$ |
| $k[x_1,\dots,x_n]$ | $n$ | $(0)\subsetneq(x_1)\subsetneq\cdots\subsetneq(x_1,\dots,x_n)$ |
| $\Z[x]$ | $2$ | $(0)\subsetneq(p)\subsetneq(p,x)$ |
| Artin 环 | $0$ | 每个素理想都极大 |

几何上 $\dim A/I$ 是闭集 $V(I)$ 的维数，等于各不可约分支维数的最大值；高度是“余维数”。

## 整扩张与域上的有限生成代数

**命题.** 若 $A\subseteq B$ 是整扩张，则 $\dim A=\dim B$。

（上升定理把 $A$ 的链提升到 $B$；不可比性保证 $B$ 的严格链收缩后仍严格。）

**定理.** 设 $k$ 是域，$A$ 是有限生成 $k$-代数且是整环。则

1. $\dim A=\operatorname{trdeg}_k\operatorname{Frac}A$；
2. $A$ 的每条不可加细的极大素理想链长度都等于 $\dim A$；
3. 对每个素理想 $\mathfrak p$，$\operatorname{ht}\mathfrak p+\dim A/\mathfrak p=\dim A$。

证明的骨架：由 Noether 正规化，$A$ 在多项式环 $k[y_1,\dots,y_d]$ 上有限，化为证明 $\dim k[y_1,\dots,y_d]=d$，对 $d$ 归纳。特别地 $\dim k[x_1,\dots,x_n]=n$。对一般的 Noether 环 $A$ 有 $\dim A[x]=\dim A+1$。

第 3 条在非整环时会失败：$k[x,y,z]/(xy,xz)$ 是平面与直线的并，直线上（原点除外）的点处“局部维数”是 $1$，整体维数是 $2$。

## Krull 主理想定理

**定理（主理想定理，Hauptidealsatz）.** 设 $A$ 是 Noether 环，$x\in A$，$\mathfrak p$ 是包含 $(x)$ 的素理想中的极小者。则 $\operatorname{ht}\mathfrak p\le1$。若 $x$ 还不是零因子，则 $\operatorname{ht}\mathfrak p=1$。

**定理（高度定理）.** 设 $A$ 是 Noether 环，$\mathfrak p$ 是包含 $(x_1,\dots,x_r)$ 的极小素理想。则 $\operatorname{ht}\mathfrak p\le r$。反之，若 $\operatorname{ht}\mathfrak p=r$，则存在 $x_1,\dots,x_r\in\mathfrak p$ 使 $\mathfrak p$ 是包含 $(x_1,\dots,x_r)$ 的极小素理想。

主理想定理的证明要用到符号幂与 Artin 环的降链条件，高度定理再对 $r$ 归纳。它的推论很多：

- Noether 环中每个素理想的高度有限（不超过生成元个数）；因此 **Noether 局部环的维数有限**。
- **超曲面**：$f\in k[x_1,\dots,x_n]$ 非常数，则 $V(f)$ 的每个不可约分支维数都是 $n-1$，$\dim k[x_1,\dots,x_n]/(f)=n-1$。一般地，$r$ 个方程在 $\mathbb A^n$ 中定义的非空闭集，每个不可约分支的维数 $\ge n-r$。（这里的零点集按素谱理解；若只看 $k^n$ 中的点，需要 $k$ 代数闭，例如 $x^2+y^2=0$ 在 $\R^2$ 中只有一个点。）
- Noether 整环是唯一分解整环，当且仅当每个高度为 $1$ 的素理想都是主理想。

两点注意：不等号可以严格，$(xy,xz)\subset k[x,y,z]$ 有极小素理想 $(x)$，高度为 $1<2$；另外 Nagata 构造过维数无穷的 Noether 环（各极大理想的高度无界），所以“维数有限”不是 Noether 性的推论；对 Noether 局部环、域上的有限生成代数这样的环，它才有保证。

## Noether 局部环的维数

设 $(A,\mathfrak m,k)$ 是 Noether 局部环，$d=\dim A=\operatorname{ht}\mathfrak m$。由高度定理及其逆：

$$d=\min\{r:\ \text{存在}\ x_1,\dots,x_r\in\mathfrak m\ \text{使}\ \sqrt{(x_1,\dots,x_r)}=\mathfrak m\}.$$

达到最小值的 $x_1,\dots,x_d$ 称为一组**参数系**。几何上：$d$ 是“把这个点从空间中孤立出来”所需的最少方程个数。$\mathfrak m$ 自己的生成元当然满足条件，而由 Nakayama 引理 $\mathfrak m$ 的最少生成元个数是 $\dim_k\mathfrak m/\mathfrak m^2$，所以

$$\dim A\le\dim_k\mathfrak m/\mathfrak m^2.$$

右边称为**嵌入维数**，$(\mathfrak m/\mathfrak m^2)^*$ 是该点的 **Zariski 切空间**。

## 正则局部环

Noether 局部环 $(A,\mathfrak m,k)$ 称为**正则**的，如果上式取等号：

$$\dim A=\dim_k\mathfrak m/\mathfrak m^2,$$

即 $\mathfrak m$ 可由 $\dim A$ 个元素生成。基本事实：

- 正则局部环是整环，而且整闭；更强地，它是唯一分解整环（Auslander–Buchsbaum）。
- $0$ 维正则局部环是域；$1$ 维正则局部环正是离散赋值环。
- $k[x_1,\dots,x_n]_{(x_1,\dots,x_n)}$、$k[[x_1,\dots,x_n]]$、$\Z_{(p)}$ 都正则。
- **超曲面判别**：$A=\left(k[x_1,\dots,x_n]/(f)\right)_{(x_1,\dots,x_n)}$（$f(0)=0$，$f\neq0$）正则，当且仅当 $f\notin(x_1,\dots,x_n)^2$，即 $f$ 的一次项不为零。因为 $\dim A=n-1$，而 $\mathfrak m/\mathfrak m^2$ 是 $n$ 维空间 $(x_1,\dots,x_n)/(x_1,\dots,x_n)^2$ 模掉 $f$ 的一次项，维数是 $n-1$ 或 $n$。

# 例题

## 例 1：平面与直线的并

求 $A=k[x,y,z]/(xy,xz)$ 的 Krull 维数，并写出一条最长的素理想链。

### 解

**分解.** $(xy,xz)=(x)\cap(y,z)$：右边的元素是 $x$ 的倍数 $xg$ 且 $xg\in(y,z)$，由 $(y,z)$ 素且 $x\notin(y,z)$ 得 $g\in(y,z)$，即 $xg\in(xy,xz)$。所以 $k[x,y,z]$ 中包含 $(xy,xz)$ 的极小素理想是 $(x)$ 和 $(y,z)$，$\operatorname{Spec}A$ 有两个不可约分支：

- $V(x)$：$k[x,y,z]/(x)=k[y,z]$，维数 $2$（平面 $x=0$）；
- $V(y,z)$：$k[x,y,z]/(y,z)=k[x]$，维数 $1$（$x$ 轴）。

**维数.** $A$ 的每条素理想链都从某个极小素理想上方开始，所以 $\dim A=\max(2,1)=2$。

**最长链.** 在平面分支上取 $(x)\subsetneq(x,y)\subsetneq(x,y,z)$，长度为 $2$。

注意经过直线分支的极大链 $(y,z)\subsetneq(x-1,y,z)$ 长度只有 $1$ 且不能加细：点 $(1,0,0)$ 只在直线上。$A$ 不是整环，“所有极大链等长”不成立。

## 例 2：尖点曲线在哪些点正则

设 $k$ 的特征不为 $2,3$，$A=k[x,y]/(y^2-x^3)$。判断 $A$ 在原点 $(0,0)$ 与点 $(1,1)$ 处的局部环是否正则。

### 解

$f=y^2-x^3$ 不可约，$A$ 是整环，$\dim A=2-1=1$，在每个极大理想处的局部环维数都是 $1$。只需计算 $\dim_k\mathfrak m/\mathfrak m^2$，其中 $\mathfrak m$ 是相应点的极大理想。

**原点.** $\mathfrak m=(x,y)$。$f=y^2-x^3\in(x,y)^2$，没有一次项，所以

$$\mathfrak m/\mathfrak m^2=(x,y)/\left((x,y)^2+(f)\right)=(x,y)/(x,y)^2,$$

维数为 $2>1$。原点处不正则：切空间是整个平面。

**点 $(1,1)$.** 令 $u=x-1$，$v=y-1$。$f=(1+v)^2-(1+u)^3=2v-3u+(v^2-3u^2-u^3)$，一次项 $2v-3u\ne0$。所以 $\mathfrak m/\mathfrak m^2$ 是二维空间 $\langle u,v\rangle$ 模掉 $2v-3u$，维数为 $1=\dim$。该点处正则，切线方程是 $2(y-1)=3(x-1)$。

**其他点.** 同样在曲线上的点 $(a,b)$ 处令 $u=x-a$，$v=y-b$，$f$ 的一次项是 $2bv-3a^2u$。特征不为 $2,3$，它为零当且仅当 $a=b=0$。（$k$ 不代数闭时，坐标在 $\bar k$ 中的点可以扩域到 $\bar k$ 上同样验证。）

结论：尖点曲线只在原点处不正则。

## 例 3：高度为 1 却不是主理想

设 $A=k[x,y,z]/(xy-z^2)$，$\mathfrak p=(x,z)$。求 $\operatorname{ht}\mathfrak p$，说明它与主理想定理的关系，并证明 $\mathfrak p$ 不是主理想。

### 解

**高度.** $xy-z^2$ 不可约，$A$ 是整环，$\dim A=3-1=2$。$A/\mathfrak p=k[y]$，$\dim A/\mathfrak p=1$。由 $\operatorname{ht}\mathfrak p+\dim A/\mathfrak p=\dim A$ 得 $\operatorname{ht}\mathfrak p=1$。

**与主理想定理对照.** 包含 $x$ 的素理想必含 $z$（因为 $z^2=xy\in(x)$），从而包含 $\mathfrak p$。所以 $\mathfrak p$ 是包含 $(x)$ 的唯一极小素理想；$x$ 是整环中的非零元，主理想定理给出 $\operatorname{ht}\mathfrak p=1$，与上面一致。注意 $(x)\subsetneq\mathfrak p$：$\mathfrak p$ 只是 $(x)$ 的根。

**不是主理想.** 令 $\mathfrak m=(x,y,z)$。$A$ 是分次环，一次部分以 $x,y,z$ 为基（关系 $xy-z^2$ 是二次的），$\mathfrak m\mathfrak p$ 由二次及以上的元素组成。所以 $x,z$ 在 $\mathfrak p/\mathfrak m\mathfrak p$ 中线性无关，$\dim_k\mathfrak p/\mathfrak m\mathfrak p\ge2$。若 $\mathfrak p=(g)$ 是主理想，则 $\mathfrak p/\mathfrak m\mathfrak p$ 由 $g$ 的像张成，至多 $1$ 维，矛盾。

于是 $A$ 有高度为 $1$ 的非主素理想，$A$ 不是唯一分解整环——这与 $z\cdot z=x\cdot y$ 这一非唯一分解相呼应。$A$ 在 $\mathfrak m$ 处也不正则：$\dim_k\mathfrak m/\mathfrak m^2=3>2$。

# 易错点

- 把维数当成“生成元个数”或“变元个数”。$k[x,y]/(x^2,xy)$ 用两个变元、两个方程，维数却是 $1$。
- 认为由 $r$ 个元素生成的理想高度恰为 $r$。高度定理只给出上界 $\le r$；$(xy,xz)$ 的极小素理想 $(x)$ 高度为 $1$。
- 对非整环使用 $\operatorname{ht}\mathfrak p+\dim A/\mathfrak p=\dim A$。它对域上有限生成的**整环**成立，可约时各分支维数可以不同。
- 以为 Noether 环维数必有限。Nagata 的例子表明不然；对 Noether **局部**环（以及域上的有限生成代数等）有限性才有保证。
- 把 $\mathfrak m/\mathfrak m^2$ 的维数当成环的维数。一般只有 $\dim A\le\dim_k\mathfrak m/\mathfrak m^2$，取等号正是正则的定义。

# 题库

## [fill] 难度2
设 $k$ 是域。$k[x,y,z,w]/(xw-yz)$ 的 Krull 维数是 ____。

= 3

### 解析
$xw-yz$ 是非常数多项式，由主理想定理，超曲面的坐标环维数为 $4-1=3$。（$xw-yz$ 不可约，商环是整环，其分式域的超越次数为 $3$：$w=\frac{yz}{x}$ 由 $x,y,z$ 决定。）答 $4$ 是忘了减去一个方程。

## [choice] 难度2
设 $k$ 是域。$k[x,y]/(x^2,\ xy)$ 的 Krull 维数是

- ( ) $0$
- (x) $1$
- ( ) $2$
- ( ) $3$

### 解析
维数只依赖于素谱，而 $V(x^2,xy)=V(\sqrt{(x^2,xy)})=V(x)$。所以维数等于 $\dim k[x,y]/(x)=\dim k[y]=1$。选 $0$ 是看到“两个变元、两个方程”就以为降了两维：高度定理只说极小素理想的高度**至多**为 $2$，这里 $(x)$ 的高度是 $1$。

## [tf] 难度2
Noether 局部环的 Krull 维数一定是有限的。

= 对

### 解析
设 $\mathfrak m=(x_1,\dots,x_r)$（Noether 环中理想有限生成）。$\mathfrak m$ 是包含它自身的极小素理想，由高度定理 $\dim A=\operatorname{ht}\mathfrak m\le r$。注意去掉“局部”二字结论不成立：Nagata 给出过维数无穷的 Noether 环。

## [choice] 难度3
设 $k$ 是域。下列局部环中是正则局部环的是

- ( ) $\left(k[x,y]/(y^2-x^3)\right)_{(x,y)}$
- ( ) $\left(k[x,y]/(xy)\right)_{(x,y)}$
- (x) $\left(k[x,y]/(y-x^2)\right)_{(x,y)}$
- ( ) $k[x]/(x^2)$

### 解析
用超曲面判别：在原点处正则当且仅当方程有非零的一次项。$y-x^2$ 的一次项是 $y$，正则（其实 $k[x,y]/(y-x^2)\cong k[x]$）。$y^2-x^3$ 与 $xy$ 都没有一次项，$\mathfrak m/\mathfrak m^2$ 是 $2$ 维的而环是 $1$ 维的。$k[x]/(x^2)$ 的维数是 $0$，但 $\mathfrak m/\mathfrak m^2=(x)$ 是 $1$ 维的；它也不是整环，而正则局部环必须是整环。

## [multi] 难度3
下列说法正确的有

- (x) 对 Noether 局部环 $(A,\mathfrak m,k)$，总有 $\dim A\le\dim_k\mathfrak m/\mathfrak m^2$
- (x) 若 $A\subseteq B$ 是整扩张，则 $\dim A=\dim B$
- ( ) Noether 环中，包含一个由 $r$ 个元素生成的理想的极小素理想，高度恰好等于 $r$
- (x) 正则局部环一定是整环

### 解析
$\dim A\le\dim_k\mathfrak m/\mathfrak m^2$ 由高度定理与 Nakayama 引理得到。整扩张保持维数，由上升定理与不可比性得到。“高度恰好等于 $r$”不对：高度定理只给出 $\le r$，例如 $k[x,y,z]$ 中 $(xy,xz)$ 上的极小素理想 $(x)$ 高度为 $1$。“正则局部环是整环”是正则局部环的基本定理。

## [tf] 难度3
在 $k[x,y,z]$ 中，理想 $(xy,\ xz)$ 由两个元素生成，因此包含它的每个极小素理想的高度都等于 $2$。

= 错

### 解析
$(xy,xz)=(x)\cap(y,z)$，极小素理想是 $(x)$ 与 $(y,z)$。$\operatorname{ht}(x)=1$（平面，余维数 $1$），$\operatorname{ht}(y,z)=2$（直线，余维数 $2$）。高度定理只保证高度不超过生成元个数 $2$。

## [open] 难度4
设 $(A,\mathfrak m,k)$ 是 Noether 局部环。利用高度定理和 Nakayama 引理证明 $\dim A\le\dim_k\mathfrak m/\mathfrak m^2$。

### 解析
$A$ 是 Noether 环，$\mathfrak m$ 是有限生成 $A$-模，所以 $\mathfrak m/\mathfrak m^2$ 是有限维 $k$-线性空间。记 $n=\dim_k\mathfrak m/\mathfrak m^2$。

**第一步（Nakayama）.** 取 $x_1,\dots,x_n\in\mathfrak m$，使它们的像构成 $\mathfrak m/\mathfrak m^2$ 的基。令 $N=(x_1,\dots,x_n)\subseteq\mathfrak m$，则 $\mathfrak m=N+\mathfrak m\cdot\mathfrak m$。对有限生成模 $\mathfrak m$ 用 Nakayama 引理的推论（$M=N+\mathfrak mM\Rightarrow M=N$），得 $\mathfrak m=(x_1,\dots,x_n)$。

**第二步（高度定理）.** $\mathfrak m$ 是包含 $(x_1,\dots,x_n)=\mathfrak m$ 的素理想，而且显然是其中极小的。由高度定理 $\operatorname{ht}\mathfrak m\le n$。

**第三步.** 局部环中每条素理想链都可以延长到以 $\mathfrak m$ 结尾（$\mathfrak m$ 是唯一的极大理想），所以 $\dim A=\operatorname{ht}\mathfrak m\le n=\dim_k\mathfrak m/\mathfrak m^2$。

## [open] 难度5
设 $A$ 是 Noether 整环。证明：$A$ 是唯一分解整环，当且仅当 $A$ 的每个高度为 $1$ 的素理想都是主理想。

### 解析
**（$\Rightarrow$）** 设 $A$ 是唯一分解整环，$\operatorname{ht}\mathfrak p=1$。取 $0\ne a\in\mathfrak p$，分解为不可约元的乘积 $a=\pi_1\cdots\pi_s$。$\mathfrak p$ 是素理想，某个 $\pi=\pi_i\in\mathfrak p$。唯一分解整环中不可约元是素元，$(\pi)$ 是非零素理想，且 $(0)\subsetneq(\pi)\subseteq\mathfrak p$。若 $(\pi)\ne\mathfrak p$，则 $(0)\subsetneq(\pi)\subsetneq\mathfrak p$ 是长度为 $2$ 的链，与 $\operatorname{ht}\mathfrak p=1$ 矛盾。故 $\mathfrak p=(\pi)$。

**（$\Leftarrow$）** 分两步。

*分解存在.* 若某个非零非单位元不能写成不可约元的乘积，在这样的元素生成的主理想中取极大者 $(a)$（Noether 条件）。$a$ 自己不是不可约元，$a=bc$，$b,c$ 都不是单位，于是 $(a)\subsetneq(b)$，$(a)\subsetneq(c)$。由极大性 $b,c$ 都能分解，从而 $a$ 也能，矛盾。

*不可约元是素元.* 设 $\pi$ 不可约，取包含 $(\pi)$ 的极小素理想 $\mathfrak p$。$\pi\ne0$ 且 $A$ 是整环，$\pi$ 不是零因子，由主理想定理 $\operatorname{ht}\mathfrak p=1$。由假设 $\mathfrak p=(q)$ 是主理想。$\pi\in(q)$，写 $\pi=qu$；$q$ 不是单位，而 $\pi$ 不可约，所以 $u$ 是单位，$(\pi)=(q)=\mathfrak p$ 是素理想，即 $\pi$ 是素元。

在整环中，“每个非零非单位元都是不可约元之积”加上“不可约元都是素元”就推出分解的唯一性（标准论证：用素性逐个消去因子）。所以 $A$ 是唯一分解整环。
