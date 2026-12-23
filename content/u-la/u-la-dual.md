---
id: u-la-dual
summary: 线性函数构成对偶空间；再往上是双线性型、张量积与外积，它们是描述“多个向量的线性函数”的统一语言。
---

# 直觉

去市场买 $n$ 种货物，各买多少可以记成一个向量 $x=(x_1,\dots,x_n)$。一张价目表 $p=(p_1,\dots,p_n)$ 做的事情，是给每一种买法算出总价 $p_1x_1+\cdots+p_nx_n$，这是 $x$ 的一个线性函数。价目表之间也可以相加、乘以倍数，所以全体价目表自己也构成一个 $n$ 维向量空间。

但“数量”和“价格”不是同一类东西。把重量单位从千克改成克，数量的数值变成原来的 $1000$ 倍，单价的数值变成原来的 $\frac1{1000}$，两者一个变大一个变小，总价才能保持不变。数量向量住在空间 $V$ 里，价目表住在另一个空间里，叫做 $V$ 的**对偶空间**。写成坐标，一个是列向量，一个是行向量，“求值”就是行乘列。

线性函数只吃一个向量。还有很多量要吃两个或更多向量，并且对每一个都是线性的：数量积吃两个向量给出一个数，平行四边形的有向面积吃两条边，行列式吃 $n$ 个列向量。这一节在对偶空间之后依次介绍三样工具：双线性型（吃两个向量的线性函数）、张量积（把“多重线性”统一变回“线性”的办法）和外积（专门处理面积、体积这类交换两个向量就变号的量）。它们是微分形式、广义相对论、量子力学里描述复合系统时用的基本语言。

# 讲解

## 对偶空间与对偶基

设 $V$ 是域 $\F$ 上的向量空间。从 $V$ 到 $\F$ 的线性映射称为 $V$ 上的**线性函数**（线性泛函）。全体线性函数按“逐点相加、逐点数乘”构成一个向量空间，称为 $V$ 的**对偶空间**，记作 $V^*$。

设 $\dim V=n$，$e_1,\dots,e_n$ 是一组基。线性函数由它在基上的取值唯一确定，所以可以定义 $e^1,\dots,e^n\in V^*$：

$$e^i(e_j)=\delta_{ij}=\begin{cases}1,&i=j,\\0,&i\ne j.\end{cases}$$

$e^i$ 的作用就是“读出第 $i$ 个坐标”：$e^i(x_1e_1+\cdots+x_ne_n)=x_i$。

**定理.** $e^1,\dots,e^n$ 是 $V^*$ 的一组基，称为 $e_1,\dots,e_n$ 的**对偶基**。因而 $\dim V^*=\dim V$，并且对任意 $f\in V^*$、$v\in V$，

$$f=\sum_{i=1}^nf(e_i)\,e^i,\qquad v=\sum_{i=1}^ne^i(v)\,e_i.$$

用坐标来说：$v$ 的坐标排成列向量 $x=(x_1,\dots,x_n)^{\mathrm T}$，$f$ 在对偶基下的坐标 $a_i=f(e_i)$ 排成行向量 $a=(a_1,\dots,a_n)$，则 $f(v)=ax=a_1x_1+\cdots+a_nx_n$。

**怎样算对偶基.** 在 $\F^n$ 中，如果把基向量 $b_1,\dots,b_n$ 作为列排成矩阵 $B$，那么对偶基 $b^1,\dots,b^n$ 就是 $B^{-1}$ 的各行（看成行向量）。因为 $B^{-1}B=I$ 的 $(i,j)$ 元素正是“$B^{-1}$ 的第 $i$ 行乘 $B$ 的第 $j$ 列”，等于 $\delta_{ij}$。

要注意 $e^i$ 是由**整组基**决定的，而不是由 $e_i$ 一个向量决定的：换掉别的基向量，$e^i$ 也会跟着变。

## 基变换下的两种变法

设新基 $e'_j=\sum_ip_{ij}e_i$，过渡矩阵 $P=(p_{ij})$。

- 向量的坐标列：$x=Px'$，即 $x'=P^{-1}x$，与基的变化方向相反（“逆变”）。
- 线性函数的坐标行：$a'_j=f(e'_j)=\sum_ia_ip_{ij}$，即 $a'=aP$，与基的变化方式相同（“协变”）。

两者配合，$a'x'=aPP^{-1}x=ax$，函数值与基无关。直觉里“数量乘 $1000$、单价除以 $1000$”就是这件事。

## 对偶映射与二次对偶

设 $T:V\to W$ 是线性映射。把 $W$ 上的线性函数 $g$ 与 $T$ 复合，就得到 $V$ 上的线性函数 $g\circ T$。这定义了**对偶映射**

$$T^*:W^*\to V^*,\qquad T^*(g)=g\circ T.$$

注意方向反过来了。若 $T$ 在 $V$、$W$ 的一组基下的矩阵是 $A$，则 $T^*$ 在相应对偶基下的矩阵是 $A^{\mathrm T}$。矩阵的转置就是“对偶”在坐标里的样子。

$V^*$ 也是向量空间，它的对偶空间 $V^{**}$ 称为二次对偶。每个 $v\in V$ 给出 $V^*$ 上的一个线性函数“在 $v$ 处求值”：

$$\iota(v):V^*\to\F,\qquad\iota(v)(f)=f(v).$$

$V$ 有限维时，$\iota:V\to V^{**}$ 是同构。这个同构的定义没有用到任何基，是“自然”的；相比之下，$e_i\mapsto e^i$ 给出的同构 $V\to V^*$ 依赖于基的选取，换一组基得到的是另一个同构。（无限维时 $\iota$ 仍是单射，但不再是满射。）

## 双线性型

映射 $B:V\times V\to\F$ 如果对每个变量都是线性的（固定一个变量时，对另一个变量是线性函数），就称为 $V$ 上的**双线性型**。

取定基 $e_1,\dots,e_n$，令 $g_{ij}=B(e_i,e_j)$，$G=(g_{ij})$ 称为 $B$ 在这组基下的**度量矩阵**（Gram 矩阵）。由双线性，对坐标为 $x$、$y$ 的两个向量，

$$B(u,v)=\sum_{i,j}x_ig_{ij}y_j=x^{\mathrm T}Gy.$$

反过来每个 $n$ 阶矩阵都这样给出一个双线性型，所以 $V$ 上全体双线性型构成一个 $n^2$ 维的向量空间。

**基变换.** 换基 $x=Px'$，$y=Py'$ 后，$B=x'^{\mathrm T}(P^{\mathrm T}GP)y'$，所以

$$G'=P^{\mathrm T}GP.$$

同样是 $n$ 阶矩阵，表示线性变换时换基是 $P^{-1}AP$，表示双线性型时换基是 $P^{\mathrm T}GP$。矩阵只是坐标表示，它代表哪一种对象，要看它在换基时怎么变。

**对称与反对称.** 若 $B(u,v)=B(v,u)$ 恒成立，称 $B$ 对称，等价于 $G^{\mathrm T}=G$；若 $B(u,v)=-B(v,u)$ 恒成立，称 $B$ 反对称，等价于 $G^{\mathrm T}=-G$。在 $\R$ 或 $\C$ 上，每个双线性型都能唯一地写成一个对称型与一个反对称型之和：

$$B(u,v)=\frac12\bigl(B(u,v)+B(v,u)\bigr)+\frac12\bigl(B(u,v)-B(v,u)\bigr).$$

**非退化.** 固定第一个变量，$B(u,\cdot)$ 是 $V$ 上的线性函数，于是 $B$ 给出一个线性映射 $V\to V^*$，$u\mapsto B(u,\cdot)$。若它是同构（等价于 $G$ 可逆），称 $B$ **非退化**。平面和空间里的数量积就是一个对称、非退化的双线性型，它把每个向量 $u$ 对应到线性函数“与 $u$ 作数量积”，这正是在欧氏空间里人们常常不区分向量与线性函数的原因。

更一般地，对每个变量都线性的映射 $\beta:V\times W\to U$ 称为**双线性映射**。

## 张量积

双线性映射不是 $V\times W$ 上的线性映射：$\beta(2v,2w)=4\beta(v,w)$，而不是 $2\beta(v,w)$。张量积的想法是造一个新的向量空间 $V\otimes W$，让“$V\times W$ 上的双线性映射”恰好变成“$V\otimes W$ 上的线性映射”。

**构造.** 设 $e_1,\dots,e_m$ 是 $V$ 的基，$f_1,\dots,f_n$ 是 $W$ 的基。$V\otimes W$ 是以 $mn$ 个符号 $e_i\otimes f_j$ 为基的向量空间。对 $v=\sum x_ie_i$，$w=\sum y_jf_j$，规定

$$v\otimes w=\sum_{i,j}x_iy_j\,e_i\otimes f_j.$$

于是 $\otimes$ 是双线性的：

$$(v+v')\otimes w=v\otimes w+v'\otimes w,\quad v\otimes(w+w')=v\otimes w+v\otimes w',\quad(cv)\otimes w=c\,(v\otimes w)=v\otimes(cw).$$

**泛性质.** 对任何双线性映射 $\beta:V\times W\to U$，存在唯一的线性映射 $\tilde\beta:V\otimes W\to U$，使 $\tilde\beta(v\otimes w)=\beta(v,w)$ 对所有 $v,w$ 成立。（在基上令 $\tilde\beta(e_i\otimes f_j)=\beta(e_i,f_j)$ 即可。）这条性质在同构的意义下唯一地刻画了 $V\otimes W$，所以上面的构造其实与基的选取无关。

几个要点：

- $\dim(V\otimes W)=\dim V\cdot\dim W$。对比直和：$\dim(V\oplus W)=\dim V+\dim W$。
- 一般元素是 $\sum_{i,j}t_{ij}\,e_i\otimes f_j$，可以用 $m\times n$ 矩阵 $(t_{ij})$ 记录。形如 $v\otimes w$ 的元素称为**纯张量**（可分解张量），它对应的矩阵是 $xy^{\mathrm T}$，秩不超过 $1$。所以**大多数张量不是纯张量**；每个张量都是若干纯张量之和，至少需要的个数就是对应矩阵的秩。
- $V^*\otimes W$ 可以等同于 $V$ 到 $W$ 的全体线性映射：$f\otimes w$ 对应 $v\mapsto f(v)w$。
- $V^*\otimes V^*$ 可以等同于 $V$ 上的全体双线性型：$(f\otimes g)(u,v)=f(u)g(v)$。在对偶基下，度量矩阵为 $(g_{ij})$ 的双线性型就是 $\sum_{i,j}g_{ij}\,e^i\otimes e^j$。

一般地，$r$ 个 $V$ 和 $s$ 个 $V^*$ 的张量积中的元素称为 **$(r,s)$ 型张量**。向量是 $(1,0)$ 型，线性函数是 $(0,1)$ 型，线性变换是 $(1,1)$ 型，双线性型是 $(0,2)$ 型。前面看到的各种换基公式，是同一条规律在不同类型上的体现：每个 $V$ 因子按逆变方式变，每个 $V^*$ 因子按协变方式变。

## 外积

张量积里 $u\otimes v$ 与 $v\otimes u$ 一般不同，也没有特别的关系。**外积**（楔积）$u\wedge v$ 是它的“反对称版本”，除了双线性之外还要求

$$v\wedge v=0\quad\text{对所有}\ v\in V.$$

把 $(u+v)\wedge(u+v)=0$ 展开，立刻得到 $u\wedge v=-v\wedge u$。

具体构造与张量积类似：$\Lambda^2V$ 是以符号 $e_i\wedge e_j$（$i<j$）为基的向量空间，规定 $e_j\wedge e_i=-e_i\wedge e_j$，$e_i\wedge e_i=0$，再按双线性把 $\wedge$ 扩展到任意两个向量上。所以 $\dim\Lambda^2V=\binom n2$。

在 $\R^2$ 中算一下：

$$(ae_1+be_2)\wedge(ce_1+de_2)=ad\,e_1\wedge e_2+bc\,e_2\wedge e_1=(ad-bc)\,e_1\wedge e_2.$$

系数 $ad-bc$ 正是二阶行列式，即两个向量张成的平行四边形的有向面积。

推广到 $k$ 个向量：$v_1\wedge\cdots\wedge v_k$ 对每个因子线性，交换任意两个因子变号（因而有两个因子相同时为 $0$）。它们张成的空间记作 $\Lambda^kV$，以 $e_{i_1}\wedge\cdots\wedge e_{i_k}$（$i_1<\cdots<i_k$）为基，

$$\dim\Lambda^kV=\binom nk,\qquad k>n\ \text{时}\ \Lambda^kV=0.$$

三个基本事实：

- $v_1\wedge\cdots\wedge v_k=0$ 当且仅当 $v_1,\dots,v_k$ 线性相关。
- $\Lambda^nV$ 是一维的。若 $v_j$ 的坐标列排成矩阵 $X$，则 $v_1\wedge\cdots\wedge v_n=\det(X)\;e_1\wedge\cdots\wedge e_n$。行列式就是“$n$ 个向量的外积相对于基本体积元的倍数”，它的多重线性和交错性都来自外积。
- 在 $\R^3$ 中，$u\wedge v$ 关于 $e_2\wedge e_3$、$e_3\wedge e_1$、$e_1\wedge e_2$ 的三个系数，恰好是向量积 $u\times v$ 的三个分量。

把外积用到对偶空间上，就得到微分形式，它是把格林公式、高斯公式、斯托克斯公式统一起来的语言。

# 例题

## 例 1：求对偶基，并把线性函数用对偶基表示

在 $\R^2$ 中取基 $b_1=(1,1)^{\mathrm T}$，$b_2=(1,2)^{\mathrm T}$。求对偶基 $b^1,b^2$，并把线性函数 $f(x,y)=3x+y$ 表示成 $b^1,b^2$ 的线性组合。

### 解

**求对偶基。** 把基向量作为列排成矩阵并求逆：

$$B=\begin{pmatrix}1&1\\1&2\end{pmatrix},\qquad B^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}.$$

对偶基是 $B^{-1}$ 的两行：

$$b^1(x,y)=2x-y,\qquad b^2(x,y)=-x+y.$$

检验：$b^1(b_1)=2-1=1$，$b^1(b_2)=2-2=0$，$b^2(b_1)=-1+1=0$，$b^2(b_2)=-1+2=1$。

**表示 $f$。** 系数就是 $f$ 在基向量上的值：$f(b_1)=3+1=4$，$f(b_2)=3+2=5$，所以

$$f=4b^1+5b^2.$$

检验：$4(2x-y)+5(-x+y)=3x+y$。

用换基公式也能得到同样的结果：$f$ 在标准基的对偶基下的坐标行是 $a=(3,1)$，过渡矩阵是 $P=B$，新坐标行 $a'=aP=(3,1)\begin{pmatrix}1&1\\1&2\end{pmatrix}=(4,5)$。

注意虽然 $b^1$ 是“与 $b_1$ 配对”的，但它并不是“与 $b_1$ 作数量积”：$b_1=(1,1)$，而 $b^1$ 的系数是 $(2,-1)$。对偶基由整组基决定。

## 例 2：双线性型的度量矩阵与基变换

在 $\R^2$ 上定义 $B(x,y)=x_1y_1+2x_1y_2+3x_2y_2$。

（1）写出它在标准基下的度量矩阵，并把它分解成对称部分与反对称部分；

（2）求它在基 $b_1=(1,1)^{\mathrm T}$，$b_2=(1,2)^{\mathrm T}$ 下的度量矩阵。

### 解

（1）$g_{ij}$ 是 $x_iy_j$ 的系数：

$$G=\begin{pmatrix}1&2\\0&3\end{pmatrix},\qquad B(x,y)=x^{\mathrm T}Gy.$$

$G$ 不对称，所以 $B$ 不是对称双线性型，例如 $B(e_1,e_2)=2$ 而 $B(e_2,e_1)=0$。分解：

$$G=\frac12(G+G^{\mathrm T})+\frac12(G-G^{\mathrm T})=\begin{pmatrix}1&1\\1&3\end{pmatrix}+\begin{pmatrix}0&1\\-1&0\end{pmatrix}.$$

（2）过渡矩阵 $P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$。

$$G'=P^{\mathrm T}GP=\begin{pmatrix}1&1\\1&2\end{pmatrix}\begin{pmatrix}1&2\\0&3\end{pmatrix}\begin{pmatrix}1&1\\1&2\end{pmatrix}=\begin{pmatrix}1&1\\1&2\end{pmatrix}\begin{pmatrix}3&5\\3&6\end{pmatrix}=\begin{pmatrix}6&11\\9&17\end{pmatrix}.$$

**直接验证。** 按定义 $g'_{ij}=B(b_i,b_j)$：

- $B(b_1,b_1)=1+2+3=6$；
- $B(b_1,b_2)=1\cdot1+2\cdot1\cdot2+3\cdot1\cdot2=11$；
- $B(b_2,b_1)=1\cdot1+2\cdot1\cdot1+3\cdot2\cdot1=9$；
- $B(b_2,b_2)=1+2\cdot1\cdot2+3\cdot2\cdot2=17$。

与 $P^{\mathrm T}GP$ 一致。如果错用线性变换的换基公式 $P^{-1}GP$，结果会完全不同。

## 例 3：纯张量的判别与外积的计算

（1）证明 $\R^2\otimes\R^2$ 中的元素 $t=e_1\otimes e_1+e_2\otimes e_2$ 不是纯张量。

（2）在 $\R^3$ 中，$u=e_1+2e_2$，$v=e_2+3e_3$。计算 $u\wedge v$，并与向量积 $u\times v$ 比较。

### 解

（1）设 $t=v\otimes w$，其中 $v=ae_1+be_2$，$w=ce_1+de_2$。展开：

$$v\otimes w=ac\,e_1\otimes e_1+ad\,e_1\otimes e_2+bc\,e_2\otimes e_1+bd\,e_2\otimes e_2.$$

四个 $e_i\otimes e_j$ 是基，比较系数得 $ac=1$，$bd=1$，$ad=0$，$bc=0$。前两个式子相乘得 $abcd=1$，后两个式子相乘得 $abcd=0$，矛盾。所以 $t$ 不是纯张量。

用矩阵的语言说：$t$ 的系数矩阵是单位矩阵，秩为 $2$；纯张量的系数矩阵 $\begin{pmatrix}ac&ad\\bc&bd\end{pmatrix}$ 的行列式恒为 $0$，秩至多为 $1$。

（2）按双线性展开，并用 $e_2\wedge e_2=0$：

$$u\wedge v=(e_1+2e_2)\wedge(e_2+3e_3)=e_1\wedge e_2+3\,e_1\wedge e_3+6\,e_2\wedge e_3.$$

改用 $e_2\wedge e_3$、$e_3\wedge e_1$、$e_1\wedge e_2$ 来写（注意 $e_1\wedge e_3=-e_3\wedge e_1$）：

$$u\wedge v=6\,e_2\wedge e_3-3\,e_3\wedge e_1+1\,e_1\wedge e_2.$$

而 $u=(1,2,0)$，$v=(0,1,3)$ 的向量积是

$$u\times v=(2\cdot3-0\cdot1,\ 0\cdot0-1\cdot3,\ 1\cdot1-2\cdot0)=(6,-3,1),$$

三个分量与上面的三个系数完全一致。

# 易错点

- 以为对偶基向量 $e^i$ 只由 $e_i$ 决定。$e^i$ 要在**其余所有**基向量上取 $0$，换掉任何一个基向量都可能改变它。
- 把双线性型的换基公式写成 $P^{-1}GP$。线性变换是 $P^{-1}AP$（相似），双线性型是 $P^{\mathrm T}GP$（合同），只有 $P$ 是正交矩阵时两者才一样。
- 把 $V\otimes W$ 与 $V\times W$（即 $V\oplus W$）混为一谈。前者的维数是 $mn$，后者是 $m+n$；$\otimes$ 是双线性的，$(2v)\otimes(2w)=4\,v\otimes w$，而在 $V\times W$ 里 $(2v,2w)=2(v,w)$。
- 以为 $V\otimes W$ 的元素都形如 $v\otimes w$。纯张量只占很小一部分，一般的张量是纯张量的**和**，不能合并成一项。
- 外积漏掉符号：$u\wedge v=-v\wedge u$，$v\wedge v=0$。展开时遇到 $e_2\wedge e_1$ 要改写成 $-e_1\wedge e_2$ 再合并。
- 认为 $V$ 与 $V^*$“就是同一个空间”。有限维时它们同构，但同构依赖于基（或依赖于额外给定的内积）；不依赖任何选择的自然同构是 $V$ 与 $V^{**}$ 之间的那一个。

# 题库

## [fill] 难度1
设 $e_1,e_2,e_3$ 是 $V$ 的一组基，$e^1,e^2,e^3$ 是对偶基，$v=2e_1-e_2+5e_3$。则 $e^3(v)=$ ____

= 5

### 解析
$e^3$ 是线性的，且 $e^3(e_1)=e^3(e_2)=0$，$e^3(e_3)=1$，所以 $e^3(v)=2\cdot0-1\cdot0+5\cdot1=5$。对偶基中的 $e^i$ 就是“读出第 $i$ 个坐标”。

## [fill] 难度1
设 $\dim V=3$，$\dim W=4$，则 $\dim(V\otimes W)=$ ____

= 12

### 解析
若 $e_1,e_2,e_3$ 与 $f_1,\dots,f_4$ 分别是 $V$、$W$ 的基，则 $e_i\otimes f_j$ 共 $3\times4=12$ 个，构成 $V\otimes W$ 的基。不要与直和的维数 $3+4=7$ 混淆。

## [tf] 难度2
$V\otimes W$ 中的每个元素都可以写成 $v\otimes w$ 的形式，其中 $v\in V$，$w\in W$。

= 错

### 解析
形如 $v\otimes w$ 的只是纯张量。例如在 $\R^2\otimes\R^2$ 中，$e_1\otimes e_1+e_2\otimes e_2$ 的系数矩阵是单位矩阵，秩为 $2$，而纯张量的系数矩阵秩至多为 $1$，所以它不是纯张量。正确的说法是：每个元素都是有限个纯张量的**和**。

## [choice] 难度2
在 $\R^2$ 中取基 $b_1=(1,0)^{\mathrm T}$，$b_2=(1,1)^{\mathrm T}$。对偶基中的 $b^1$ 是下列哪个线性函数？

- ( ) $b^1(x,y)=x$
- (x) $b^1(x,y)=x-y$
- ( ) $b^1(x,y)=x+y$
- ( ) $b^1(x,y)=y$

### 解析
$b^1$ 要满足 $b^1(b_1)=1$，$b^1(b_2)=0$。设 $b^1(x,y)=px+qy$，则 $p=1$，$p+q=0$，得 $q=-1$，即 $b^1(x,y)=x-y$。也可以用 $B=\begin{pmatrix}1&1\\0&1\end{pmatrix}$，$B^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$ 的第一行读出。选 $x$ 是误以为 $b_1=e_1$ 就有 $b^1=e^1$，但 $x$ 在 $b_2$ 上的值是 $1$ 而不是 $0$；$y$ 是 $b^2$。

## [choice] 难度2
设线性映射 $T:V\to W$ 在 $V$、$W$ 的一组基下的矩阵是 $A$。则对偶映射 $T^*:W^*\to V^*$ 在相应对偶基下的矩阵是

- ( ) $A$
- ( ) $A^{-1}$
- (x) $A^{\mathrm T}$
- ( ) $(A^{\mathrm T})^{-1}$

### 解析
设 $Te_j=\sum_ia_{ij}w_i$。对 $W^*$ 的对偶基向量 $w^k$，$T^*(w^k)(e_j)=w^k(Te_j)=a_{kj}$，所以 $T^*(w^k)=\sum_ja_{kj}e^j$，即 $T^*$ 的矩阵的第 $k$ 列是 $A$ 的第 $k$ 行，这就是 $A^{\mathrm T}$。$T$ 不必可逆，$A$ 甚至不必是方阵，所以含逆矩阵的写法谈不上。

## [fill] 难度2
$\dim\Lambda^2(\R^4)=$ ____

= 6

### 解析
$\Lambda^2(\R^4)$ 以 $e_i\wedge e_j$（$1\le i<j\le4$）为基，个数是 $\binom42=6$。不是 $4^2=16$（那是 $\R^4\otimes\R^4$ 的维数），因为 $e_i\wedge e_i=0$，而 $e_j\wedge e_i=-e_i\wedge e_j$ 不是新的基向量。

## [choice] 难度3
在 $\Lambda^2(\R^2)$ 中，$(2e_1+e_2)\wedge(e_1+3e_2)$ 等于

- ( ) $7\,e_1\wedge e_2$
- ( ) $-5\,e_1\wedge e_2$
- (x) $5\,e_1\wedge e_2$
- ( ) $0$

### 解析
按双线性展开：$2\cdot1\,e_1\wedge e_1+2\cdot3\,e_1\wedge e_2+1\cdot1\,e_2\wedge e_1+1\cdot3\,e_2\wedge e_2$。其中 $e_1\wedge e_1=e_2\wedge e_2=0$，$e_2\wedge e_1=-e_1\wedge e_2$，所以结果是 $(6-1)\,e_1\wedge e_2=5\,e_1\wedge e_2$，系数就是行列式 $\begin{vmatrix}2&1\\1&3\end{vmatrix}$。得到 $7$ 是忘了 $e_2\wedge e_1$ 要变号；两个向量线性无关，结果不会是 $0$。

## [multi] 难度3
对 $x=(x_1,x_2)$，$y=(y_1,y_2)\in\R^2$，下列 $B(x,y)$ 中是 $\R^2$ 上的双线性型的有

- (x) $B(x,y)=x_1y_2-x_2y_1$
- (x) $B(x,y)=x_1y_1+2x_2y_1$
- ( ) $B(x,y)=x_1+y_1$
- ( ) $B(x,y)=x_1x_2+y_1y_2$

### 解析
双线性型的每一项必须恰好含一个 $x$ 的坐标和一个 $y$ 的坐标，即形如 $\sum g_{ij}x_iy_j$。$x_1y_2-x_2y_1$ 与 $x_1y_1+2x_2y_1$ 都是这种形式。$x_1+y_1$ 不是：把 $x$ 换成 $2x$，值变成 $2x_1+y_1$，不等于原来的 $2$ 倍（它是 $(x,y)$ 整体的线性函数，但不是双线性的）。$x_1x_2+y_1y_2$ 也不是：把 $x$ 换成 $2x$，$x_1x_2$ 变成 $4$ 倍而 $y_1y_2$ 不变。

## [choice] 难度3
$\R^2$ 上的双线性型 $B(x,y)=x_1y_2$ 在基 $b_1=(1,1)^{\mathrm T}$，$b_2=(1,-1)^{\mathrm T}$ 下的度量矩阵是

- ( ) $\begin{pmatrix}0&1\\0&0\end{pmatrix}$
- ( ) $\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$
- (x) $\begin{pmatrix}1&-1\\1&-1\end{pmatrix}$
- ( ) $\frac12\begin{pmatrix}1&-1\\1&-1\end{pmatrix}$

### 解析
直接按定义算 $g'_{ij}=B(b_i,b_j)$，即“$b_i$ 的横坐标乘 $b_j$ 的纵坐标”：$B(b_1,b_1)=1$，$B(b_1,b_2)=-1$，$B(b_2,b_1)=1$，$B(b_2,b_2)=-1$，所以是 $\begin{pmatrix}1&-1\\1&-1\end{pmatrix}$。用公式 $P^{\mathrm T}GP$（$G=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，$P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$）结果相同。$\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 是标准基下的矩阵；带系数 $\frac12$ 的是误用 $P^{-1}GP$ 的结果；$\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$ 是把行列的角色弄反。

## [tf] 难度3
设 $V$ 是有限维向量空间。取一组基 $e_1,\dots,e_n$，把 $e_i$ 对应到对偶基中的 $e^i$，这样得到的同构 $V\to V^*$ 与基的选取无关。

= 错

### 解析
以一维空间 $V=\R$ 为例。取基 $e_1=1$，对偶基 $e^1$ 是函数 $x\mapsto x$，同构把 $1$ 送到这个函数。改取基 $e'_1=2$，对偶基 $e'^1$ 满足 $e'^1(2)=1$，是函数 $x\mapsto\frac x2$；这个同构把 $2$ 送到 $x\mapsto\frac x2$，从而把 $1$ 送到 $x\mapsto\frac x4$。两个同构不一样。与基无关的自然同构存在于 $V$ 与二次对偶 $V^{**}$ 之间。

## [tf] 难度3
设 $v_1,v_2\in V$。若 $v_1\wedge v_2=0$，则 $v_1,v_2$ 线性相关。

= 对

### 解析
设 $v_1=\sum a_ie_i$，$v_2=\sum b_ie_i$，则 $v_1\wedge v_2=\sum_{i<j}(a_ib_j-a_jb_i)\,e_i\wedge e_j$。它为 $0$ 意味着所有 $a_ib_j-a_jb_i=0$，即两个坐标向量成比例（或其中一个为零），也就是线性相关。反过来线性相关时外积显然为 $0$。所以“外积为零”正是“线性相关”的判别式。

## [choice] 难度4
在 $\R^2\otimes\R^2$ 中，下列哪个元素是纯张量（能写成 $v\otimes w$）？

- ( ) $e_1\otimes e_1+e_2\otimes e_2$
- ( ) $e_1\otimes e_2-e_2\otimes e_1$
- ( ) $e_1\otimes e_1+e_1\otimes e_2+e_2\otimes e_1$
- (x) $e_1\otimes e_1+e_1\otimes e_2+e_2\otimes e_1+e_2\otimes e_2$

### 解析
把 $\sum t_{ij}\,e_i\otimes e_j$ 的系数排成矩阵 $(t_{ij})$，纯张量恰好对应秩不超过 $1$ 的矩阵。四个元素的系数矩阵依次看：四项都出现的那个是 $\begin{pmatrix}1&1\\1&1\end{pmatrix}$，秩为 $1$，它等于 $(e_1+e_2)\otimes(e_1+e_2)$；$e_1\otimes e_1+e_2\otimes e_2$ 对应单位矩阵，行列式为 $1$；$e_1\otimes e_2-e_2\otimes e_1$ 对应 $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$，行列式为 $1$；只有三项的那个对应 $\begin{pmatrix}1&1\\1&0\end{pmatrix}$，行列式为 $-1$。后三者秩都是 $2$，不是纯张量。

## [open] 难度3
设 $e_1,\dots,e_n$ 是 $V$ 的一组基，$e^1,\dots,e^n\in V^*$ 由 $e^i(e_j)=\delta_{ij}$ 定义。证明 $e^1,\dots,e^n$ 是 $V^*$ 的一组基。

### 解析
**线性无关。** 设 $c_1e^1+\cdots+c_ne^n=0$（零函数）。把两边作用在 $e_j$ 上：

$$0=\sum_ic_ie^i(e_j)=c_j.$$

对每个 $j$ 都成立，所以 $c_1=\cdots=c_n=0$。

**张成 $V^*$。** 任取 $f\in V^*$，令 $g=\sum_if(e_i)\,e^i$。$g$ 是线性函数，且对每个基向量

$$g(e_j)=\sum_if(e_i)\,e^i(e_j)=f(e_j).$$

$f$ 与 $g$ 都是线性的，又在一组基上取值相同，所以 $f=g$。即 $f$ 是 $e^1,\dots,e^n$ 的线性组合。

两条合起来，$e^1,\dots,e^n$ 是 $V^*$ 的基，同时得到展开式 $f=\sum f(e_i)e^i$ 和 $\dim V^*=n$。

## [open] 难度4
设 $V$ 是有限维向量空间。对 $v\in V$ 定义 $\iota(v)\in V^{**}$ 为 $\iota(v)(f)=f(v)$（$f\in V^*$）。证明 $\iota:V\to V^{**}$ 是线性同构。

### 解析
**$\iota(v)$ 确实属于 $V^{**}$。** 对 $f,g\in V^*$ 和数 $a,b$，$\iota(v)(af+bg)=(af+bg)(v)=af(v)+bg(v)=a\,\iota(v)(f)+b\,\iota(v)(g)$，所以 $\iota(v)$ 是 $V^*$ 上的线性函数。

**$\iota$ 是线性的。** 对 $u,v\in V$、数 $a,b$ 和任意 $f\in V^*$，

$$\iota(au+bv)(f)=f(au+bv)=af(u)+bf(v)=\bigl(a\,\iota(u)+b\,\iota(v)\bigr)(f),$$

所以 $\iota(au+bv)=a\,\iota(u)+b\,\iota(v)$。

**$\iota$ 是单射。** 设 $v\ne0$。把 $v$ 扩充成 $V$ 的一组基 $e_1=v,e_2,\dots,e_n$，取对偶基中的 $e^1$，则 $\iota(v)(e^1)=e^1(v)=1\ne0$，所以 $\iota(v)\ne0$。即 $\ker\iota=\{0\}$。

**比较维数。** $\dim V^{**}=\dim V^*=\dim V$。$\iota$ 是两个维数相同的有限维空间之间的单射线性映射，由秩—零化度定理，$\dim\operatorname{im}\iota=\dim V-0=\dim V^{**}$，所以 $\iota$ 也是满射。

因此 $\iota$ 是同构。整个定义和证明中 $\iota$ 本身没有依赖于基的选取（基只在证明单射时临时用了一下），这就是“自然同构”的含义。

## [open] 难度5
设 $e_1,\dots,e_n$ 是 $V$ 的一组基，已知 $e_i\wedge e_j$（$i<j$）构成 $\Lambda^2V$ 的一组基。证明：对 $u,v\in V$，$u\wedge v=0$ 当且仅当 $u,v$ 线性相关。

### 解析
设 $u=\sum_ia_ie_i$，$v=\sum_jb_je_j$。按双线性展开，并用 $e_i\wedge e_i=0$、$e_j\wedge e_i=-e_i\wedge e_j$ 合并同类项：

$$u\wedge v=\sum_{i,j}a_ib_j\,e_i\wedge e_j=\sum_{i<j}(a_ib_j-a_jb_i)\,e_i\wedge e_j.$$

因为 $e_i\wedge e_j$（$i<j$）是基，所以

$$u\wedge v=0\iff a_ib_j-a_jb_i=0\ \text{对所有}\ i<j\ \text{成立}.\qquad(\ast)$$

注意 $(\ast)$ 中的等式对 $i=j$ 自动成立，对 $i>j$ 只差一个符号，所以 $(\ast)$ 等价于 $a_ib_j=a_jb_i$ 对**所有** $i,j$ 成立。

**若 $u,v$ 线性相关。** 则 $u=0$，或者存在数 $c$ 使 $v=cu$。$u=0$ 时所有 $a_i=0$，$(\ast)$ 成立。$v=cu$ 时 $b_j=ca_j$，$a_ib_j-a_jb_i=c(a_ia_j-a_ja_i)=0$，$(\ast)$ 也成立。所以 $u\wedge v=0$。

**若 $u\wedge v=0$。** 若 $u=0$，$u,v$ 自然线性相关。设 $u\ne0$，则存在下标 $k$ 使 $a_k\ne0$。在 $a_kb_j=a_jb_k$ 中解出

$$b_j=\frac{b_k}{a_k}\,a_j\qquad(j=1,\dots,n),$$

即 $v=cu$，其中 $c=\dfrac{b_k}{a_k}$。所以 $u,v$ 线性相关。

系数 $a_ib_j-a_jb_i$ 是由 $u,v$ 的坐标排成的 $n\times2$ 矩阵的各个二阶子式。这个结论用矩阵的话说就是：两列线性相关，当且仅当所有二阶子式都为零。
