---
id: u-la-matrix
summary: 矩阵的加法、数乘、乘法与转置及其运算律，乘法不交换、没有消去律，以及分块矩阵的算法。
---

# 直觉

上一篇里矩阵只是方程组系数的“记录表”。这一篇要让表格自己能做运算。加法和数乘没有悬念，对应位置相加、每个数同乘就行。乘法的定义乍看很怪，为什么不是对应位置相乘？看一个记账问题就明白了。

两家工厂甲、乙生产三种产品，一个月的产量（件）记成 $2\times3$ 的表 $A$；三种产品每件的售价和成本（元）记成 $3\times2$ 的表 $B$：

$$A=\begin{pmatrix}10&20&30\\15&5&25\end{pmatrix},\qquad B=\begin{pmatrix}5&3\\8&6\\4&2\end{pmatrix}.$$

甲厂的总收入是 $10\times5+20\times8+30\times4=330$，也就是“$A$ 的第 1 行”与“$B$ 的第 1 列”对应相乘再相加；甲厂的总成本是 $A$ 的第 1 行配 $B$ 的第 2 列，得 $210$。乙厂同理。四个结果排成一张 $2\times2$ 的表 $\begin{pmatrix}330&210\\215&125\end{pmatrix}$，行是工厂，列是收入和成本。这张表就是矩阵乘积 $AB$。能这样乘的前提是 $A$ 的列和 $B$ 的行说的是同一件事（三种产品），所以 $A$ 的列数必须等于 $B$ 的行数。

另一个来源是变量代换。如果 $y$ 由 $x$ 线性表示，$y_1=a_{11}x_1+a_{12}x_2$，$y_2=a_{21}x_1+a_{22}x_2$，而 $x$ 又由 $z$ 线性表示，$x_1=b_{11}z_1+b_{12}z_2$，$x_2=b_{21}z_1+b_{22}z_2$，代入整理得 $y_1=(a_{11}b_{11}+a_{12}b_{21})z_1+(a_{11}b_{12}+a_{12}b_{22})z_2$。新系数还是“行乘列”。矩阵乘法就是为了描述“接连做两次线性代换”而定义的，这也预示了它不满足交换律：先做哪一步代换，结果一般不同。

# 讲解

## 矩阵的概念

由 $m\times n$ 个数排成的 $m$ 行 $n$ 列的数表

$$A=\begin{pmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{pmatrix}$$

叫 $m\times n$ **矩阵**，简记为 $A=(a_{ij})_{m\times n}$，$a_{ij}$ 是第 $i$ 行第 $j$ 列的元素。两个矩阵**相等**，是指它们行数相同、列数相同，并且对应位置的元素全都相等。

常见的特殊矩阵：

| 名称 | 含义 |
| --- | --- |
| 零矩阵 $O$ | 元素全为 $0$ |
| 行向量、列向量 | $1\times n$ 矩阵、$n\times1$ 矩阵 |
| $n$ 阶方阵 | 行数与列数都是 $n$ |
| 对角矩阵 | 方阵，主对角线以外全为 $0$，记作 $\operatorname{diag}(d_1,\dots,d_n)$ |
| 单位矩阵 $I$（也记作 $E$） | 对角线全为 $1$ 的对角矩阵 |
| 数量矩阵 | $kI$ |
| 上（下）三角矩阵 | 方阵，主对角线下方（上方）全为 $0$ |

## 加法与数乘

行数、列数都相同的两个矩阵才能相加，$A+B$ 的元素是 $a_{ij}+b_{ij}$。数 $k$ 与矩阵 $A$ 的乘积 $kA$ 的元素是 $ka_{ij}$，每个元素都要乘。$-A=(-1)A$，$A-B=A+(-B)$。

这两种运算和数的运算一样听话：$A+B=B+A$，$(A+B)+C=A+(B+C)$，$A+O=A$，$A+(-A)=O$，$k(A+B)=kA+kB$，$(k+l)A=kA+lA$，$(kl)A=k(lA)$，$1A=A$。

## 乘法

设 $A=(a_{ij})$ 是 $m\times s$ 矩阵，$B=(b_{ij})$ 是 $s\times n$ 矩阵。乘积 $AB$ 是 $m\times n$ 矩阵，它的第 $i$ 行第 $j$ 列元素是 $A$ 的第 $i$ 行与 $B$ 的第 $j$ 列对应元素乘积之和：

$$(AB)_{ij}=\sum_{k=1}^{s}a_{ik}b_{kj}=a_{i1}b_{1j}+a_{i2}b_{2j}+\cdots+a_{is}b_{sj}.$$

只有 $A$ 的列数等于 $B$ 的行数时 $AB$ 才有意义，形状的规律是 $(m\times s)(s\times n)=m\times n$。

**按列看乘法。** 设 $A$ 的各列为 $\alpha_1,\dots,\alpha_n$，$x$ 是分量依次为 $x_1,\dots,x_n$ 的列向量，则

$$Ax=x_1\alpha_1+x_2\alpha_2+\cdots+x_n\alpha_n,$$

即 $Ax$ 是把 $A$ 的各列按 $x$ 的分量为系数加起来。于是线性方程组可以整个写成一个矩阵等式 $Ax=b$，其中 $A$ 是系数矩阵，$b$ 是常数项列。一般地，$AB$ 的第 $j$ 列等于 $A$ 乘以 $B$ 的第 $j$ 列。

**成立的运算律**（假定式中的运算都有意义）：

- 结合律：$(AB)C=A(BC)$；
- 分配律：$A(B+C)=AB+AC$，$(A+B)C=AC+BC$；
- $k(AB)=(kA)B=A(kB)$；
- 对 $m\times n$ 矩阵 $A$：$I_mA=A=AI_n$，$OA=O$，$AO=O$。

结合律的验证：$(AB)C$ 与 $A(BC)$ 的第 $i$ 行第 $j$ 列元素都等于 $\sum_k\sum_l a_{ik}b_{kl}c_{lj}$，只是求和的先后顺序不同。

**不成立的三件事。** 取 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，$B=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，计算得

$$AB=\begin{pmatrix}0&0\\0&0\end{pmatrix},\qquad BA=\begin{pmatrix}0&1\\0&0\end{pmatrix}.$$

1. **没有交换律**：一般 $AB\neq BA$。$AB$ 有意义时 $BA$ 甚至可能没有意义，或者两者形状不同。若恰好 $AB=BA$，称 $A$ 与 $B$ **可交换**。
2. **有零因子**：$AB=O$ 推不出 $A=O$ 或 $B=O$。
3. **没有消去律**：由 $AB=AC$ 且 $A\ne O$ 推不出 $B=C$。上面的例子中 $AB=O=AO$，但 $B\neq O$。

## 方阵的幂

对 $n$ 阶方阵 $A$，定义 $A^0=I$，$A^k=\underbrace{AA\cdots A}_{k\text{ 个}}$。由结合律，$A^kA^l=A^{k+l}$，$(A^k)^l=A^{kl}$。把多项式 $f(x)=c_mx^m+\cdots+c_1x+c_0$ 中的 $x$ 换成 $A$、常数项换成 $c_0I$，得到矩阵多项式 $f(A)=c_mA^m+\cdots+c_1A+c_0I$。

因为乘法不交换，含两个矩阵的公式要小心：

$$(A+B)^2=A^2+AB+BA+B^2,\qquad(A+B)(A-B)=A^2-AB+BA-B^2,$$

一般 $(AB)^k\neq A^kB^k$。只有当 $AB=BA$ 时，完全平方、平方差和二项式定理才照常成立。$A$ 与 $I$、$A$ 与 $A$ 的幂总是可交换的，所以 $(A+I)^2=A^2+2A+I$ 这类式子可以放心用。

## 转置

把 $m\times n$ 矩阵 $A$ 的行与列互换，得到 $n\times m$ 矩阵 $A^{\mathrm T}$，称为 $A$ 的**转置**：$(A^{\mathrm T})_{ij}=a_{ji}$。运算律：

- $(A^{\mathrm T})^{\mathrm T}=A$；
- $(A+B)^{\mathrm T}=A^{\mathrm T}+B^{\mathrm T}$，$(kA)^{\mathrm T}=kA^{\mathrm T}$；
- $(AB)^{\mathrm T}=B^{\mathrm T}A^{\mathrm T}$（顺序颠倒）。

最后一条的验证：$(AB)^{\mathrm T}$ 的第 $i$ 行第 $j$ 列元素是 $(AB)_{ji}=\sum_ka_{jk}b_{ki}$；$B^{\mathrm T}A^{\mathrm T}$ 的同一位置是 $\sum_k(B^{\mathrm T})_{ik}(A^{\mathrm T})_{kj}=\sum_kb_{ki}a_{jk}$，两者相等。形状也只有这样写才对得上：$A$ 是 $m\times s$、$B$ 是 $s\times n$ 时，$B^{\mathrm T}A^{\mathrm T}$ 是 $(n\times s)(s\times m)$。

满足 $A^{\mathrm T}=A$ 的方阵叫**对称矩阵**（$a_{ij}=a_{ji}$）；满足 $A^{\mathrm T}=-A$ 的方阵叫**反对称矩阵**（$a_{ij}=-a_{ji}$，于是对角线元素全为 $0$）。对任意矩阵 $A$，$A^{\mathrm T}A$ 与 $AA^{\mathrm T}$ 都是对称矩阵。

对列向量 $x=(x_1,\dots,x_n)^{\mathrm T}$，$x^{\mathrm T}x=x_1^2+\cdots+x_n^2$ 是一个数（$1\times1$ 矩阵），而 $xx^{\mathrm T}$ 是 $n$ 阶方阵，两者不要混淆。

## 分块矩阵

用几条横线和竖线把矩阵分成若干小块，把每一块看成一个“元素”，就得到**分块矩阵**。例如

$$A=\left(\begin{array}{cc|cc}1&0&1&2\\0&1&3&4\\\hline0&0&2&0\\0&0&0&2\end{array}\right)=\begin{pmatrix}I&B\\O&2I\end{pmatrix},\qquad B=\begin{pmatrix}1&2\\3&4\end{pmatrix}.$$

分块的好处是让矩阵的结构一目了然，并且可以**把块当作数来运算**：

- 加法、数乘：两个矩阵的分法相同时，对应的块相加；数乘每一块。
- 乘法：若 $A$ 的列的分法与 $B$ 的行的分法相同，则 $AB$ 可以按块做“行乘列”，$(AB)_{ij}=\sum_kA_{ik}B_{kj}$。每一项里 $A$ 的块必须写在左边、$B$ 的块写在右边，顺序不能换。
- 转置：既要把块的位置行列互换，每一块本身也要转置，$\begin{pmatrix}A&B\\C&D\end{pmatrix}^{\mathrm T}=\begin{pmatrix}A^{\mathrm T}&C^{\mathrm T}\\B^{\mathrm T}&D^{\mathrm T}\end{pmatrix}$。

两类常用的形状（对角块都是方阵，且相乘的两个矩阵分法相同）：

$$\begin{pmatrix}A_1&O\\O&A_2\end{pmatrix}\begin{pmatrix}B_1&O\\O&B_2\end{pmatrix}=\begin{pmatrix}A_1B_1&O\\O&A_2B_2\end{pmatrix},\qquad\begin{pmatrix}A&B\\O&D\end{pmatrix}\begin{pmatrix}A'&B'\\O&D'\end{pmatrix}=\begin{pmatrix}AA'&AB'+BD'\\O&DD'\end{pmatrix}.$$

前一类叫**分块对角矩阵**，它的 $k$ 次幂就是各对角块分别取 $k$ 次幂。

最常用的分块是把矩阵按列分：$B=(\beta_1,\dots,\beta_n)$，则 $AB=(A\beta_1,\dots,A\beta_n)$。由此，$AB=O$ 等价于 $B$ 的每一列都是齐次方程组 $Ax=0$ 的解。

# 例题

## 例 1：$AB$ 与 $BA$

设 $A=\begin{pmatrix}1&2&-1\\0&1&3\end{pmatrix}$，$B=\begin{pmatrix}2&1\\1&0\\-1&2\end{pmatrix}$，求 $AB$ 与 $BA$。

### 解

$A$ 是 $2\times3$ 矩阵，$B$ 是 $3\times2$ 矩阵，所以 $AB$ 是 $2\times2$ 矩阵，$BA$ 是 $3\times3$ 矩阵，两者都有意义但形状不同。

$AB$ 的每个元素是 $A$ 的一行与 $B$ 的一列对应相乘再相加：

$$AB=\begin{pmatrix}1\cdot2+2\cdot1+(-1)(-1)&1\cdot1+2\cdot0+(-1)\cdot2\\0\cdot2+1\cdot1+3\cdot(-1)&0\cdot1+1\cdot0+3\cdot2\end{pmatrix}=\begin{pmatrix}5&-1\\-2&6\end{pmatrix}.$$

$BA$ 用 $B$ 的行去乘 $A$ 的列。例如第 1 行第 2 列是 $2\cdot2+1\cdot1=5$，第 3 行第 3 列是 $(-1)(-1)+2\cdot3=7$。全部算出：

$$BA=\begin{pmatrix}2&5&1\\1&2&-1\\-1&0&7\end{pmatrix}.$$

$AB$ 与 $BA$ 连形状都不一样，更谈不上相等。

## 例 2：利用可交换性求幂

设 $A=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$，求 $A^n$（$n\ge2$）。

### 解

把 $A$ 拆成 $A=I+N$，其中

$$N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix},\qquad N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix},\qquad N^3=O.$$

$I$ 与任何矩阵可交换，所以对 $(I+N)^n$ 可以用二项式定理；又因为 $N^3=O$，展开式中 $N$ 的三次及以上的项全部消失：

$$A^n=(I+N)^n=I+nN+\frac{n(n-1)}{2}N^2=\begin{pmatrix}1&n&\frac{n(n-1)}{2}\\0&1&n\\0&0&1\end{pmatrix}.$$

用 $n=2$ 检验：直接相乘得 $A^2=\begin{pmatrix}1&2&1\\0&1&2\\0&0&1\end{pmatrix}$，与公式一致。

这里能用二项式定理，关键在于 $I$ 与 $N$ 可交换。对一般的 $A=B+C$，$BC\neq CB$ 时不能这样展开。

## 例 3：分块相乘

设 $A=\begin{pmatrix}1&0&1&2\\0&1&3&4\\0&0&2&0\\0&0&0&2\end{pmatrix}$，求 $A^2$，并求 $A^n$。

### 解

按讲解中的分法，$A=\begin{pmatrix}I&B\\O&2I\end{pmatrix}$，其中 $I$ 是 $2$ 阶单位矩阵，$B=\begin{pmatrix}1&2\\3&4\end{pmatrix}$。按块相乘：

$$A^2=\begin{pmatrix}I&B\\O&2I\end{pmatrix}\begin{pmatrix}I&B\\O&2I\end{pmatrix}=\begin{pmatrix}I\cdot I+B\cdot O&I\cdot B+B\cdot2I\\O&2I\cdot2I\end{pmatrix}=\begin{pmatrix}I&3B\\O&4I\end{pmatrix}=\begin{pmatrix}1&0&3&6\\0&1&9&12\\0&0&4&0\\0&0&0&4\end{pmatrix}.$$

猜想 $A^n=\begin{pmatrix}I&c_nB\\O&2^nI\end{pmatrix}$。由 $A^{n+1}=A^nA$：

$$\begin{pmatrix}I&c_nB\\O&2^nI\end{pmatrix}\begin{pmatrix}I&B\\O&2I\end{pmatrix}=\begin{pmatrix}I&B+2c_nB\\O&2^{n+1}I\end{pmatrix},$$

所以 $c_{n+1}=2c_n+1$，$c_1=1$，解得 $c_n=2^n-1$（$c_2=3$ 与上面一致）。因此

$$A^n=\begin{pmatrix}I&(2^n-1)B\\O&2^nI\end{pmatrix}=\begin{pmatrix}1&0&2^n-1&2(2^n-1)\\0&1&3(2^n-1)&4(2^n-1)\\0&0&2^n&0\\0&0&0&2^n\end{pmatrix}.$$

# 易错点

- **默认乘法可交换。** $(A+B)^2=A^2+2AB+B^2$ 和 $(A+B)(A-B)=A^2-B^2$ 成立当且仅当 $AB=BA$；$(AB)^2=A^2B^2$ 在 $AB=BA$ 时成立，一般不成立。解矩阵方程时“左乘”和“右乘”也要分清：由 $AX=B$ 两边左乘 $C$ 得到的是 $CAX=CB$，不是 $ACX=BC$。
- **把数的消去律搬过来。** $AB=O$ 不能推出 $A=O$ 或 $B=O$；$A^2=O$ 不能推出 $A=O$；$AB=AC$ 且 $A\neq O$ 不能推出 $B=C$。
- **转置公式顺序写反。** $(AB)^{\mathrm T}=B^{\mathrm T}A^{\mathrm T}$，写成 $A^{\mathrm T}B^{\mathrm T}$ 时形状常常都对不上。
- **不检查形状。** 加法要求形状相同；乘法要求左边的列数等于右边的行数。$x^{\mathrm T}x$ 是数，$xx^{\mathrm T}$ 是方阵。
- **数乘只乘一行。** $kA$ 是每个元素都乘 $k$。初等行变换里“某一行乘 $k$”是另一回事，变换前后的矩阵并不相等，只是对应的方程组同解。
- **分块乘法调换块的顺序。** $\begin{pmatrix}A&B\\O&D\end{pmatrix}^2$ 的右上角是 $AB+BD$，不是 $2AB$ 或 $BA+DB$。

# 题库

## [choice] 难度1
设 $A$ 是 $2\times3$ 矩阵，$B$ 是 $3\times2$ 矩阵，$C$ 是 $2\times2$ 矩阵。下列乘积中**没有意义**的是

- ( ) $AB$
- ( ) $BA$
- ( ) $CA$
- (x) $AC$

### 解析
乘积有意义的条件是左边矩阵的列数等于右边矩阵的行数。$AC$ 中 $A$ 有 $3$ 列而 $C$ 只有 $2$ 行，不能相乘。$AB$ 是 $2\times2$，$BA$ 是 $3\times3$，$CA$ 是 $2\times3$，都有意义。

## [fill] 难度1
设 $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$，$B=\begin{pmatrix}2&-1\\1&3\end{pmatrix}$，则 $AB$ 的第 $2$ 行第 $1$ 列的元素是 ____

= 10

### 解析
取 $A$ 的第 $2$ 行 $(3,4)$ 与 $B$ 的第 $1$ 列 $(2,1)^{\mathrm T}$ 对应相乘再相加：$3\times2+4\times1=10$。若取成 $A$ 的第 $1$ 行与 $B$ 的第 $2$ 列，会得到 $1\times(-1)+2\times3=5$，那是第 $1$ 行第 $2$ 列的元素。

## [tf] 难度1
对任意两个 $n$ 阶方阵 $A$、$B$，都有 $(A+B)^2=A^2+2AB+B^2$。

= 错

### 解析
$(A+B)^2=A^2+AB+BA+B^2$。只有当 $AB=BA$ 时才能把 $AB+BA$ 合并成 $2AB$。例如 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，$B=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ 时 $AB=O$ 而 $BA\ne O$，等式不成立。

## [tf] 难度2
对任意 $m\times n$ 矩阵 $A$，$A^{\mathrm T}A$ 都是对称矩阵。

= 对

### 解析
$A^{\mathrm T}$ 是 $n\times m$ 矩阵，$A^{\mathrm T}A$ 是 $n$ 阶方阵。由转置的运算律，$(A^{\mathrm T}A)^{\mathrm T}=A^{\mathrm T}(A^{\mathrm T})^{\mathrm T}=A^{\mathrm T}A$，所以它是对称矩阵。

## [tf] 难度2
设 $A$、$B$、$C$ 都是 $n$ 阶方阵。若 $AB=AC$ 且 $A\neq O$，则 $B=C$。

= 错

### 解析
矩阵乘法没有消去律。取 $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，$B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$，$C=\begin{pmatrix}0&0\\0&2\end{pmatrix}$，则 $AB=AC=O$，$A\ne O$，但 $B\ne C$。

## [choice] 难度2
设 $A$、$B$、$C$ 都是 $n$ 阶方阵，则 $(ABC)^{\mathrm T}$ 等于

- (x) $C^{\mathrm T}B^{\mathrm T}A^{\mathrm T}$
- ( ) $A^{\mathrm T}B^{\mathrm T}C^{\mathrm T}$
- ( ) $C^{\mathrm T}A^{\mathrm T}B^{\mathrm T}$
- ( ) $B^{\mathrm T}A^{\mathrm T}C^{\mathrm T}$

### 解析
两次使用 $(XY)^{\mathrm T}=Y^{\mathrm T}X^{\mathrm T}$：$(ABC)^{\mathrm T}=\big((AB)C\big)^{\mathrm T}=C^{\mathrm T}(AB)^{\mathrm T}=C^{\mathrm T}B^{\mathrm T}A^{\mathrm T}$。乘积的转置要把因子的顺序整个倒过来。

## [choice] 难度2
设 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，$B=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，则

- (x) $AB=O$ 且 $BA\neq O$
- ( ) $AB=O$ 且 $BA=O$
- ( ) $AB\neq O$ 且 $BA=O$
- ( ) $AB=BA\neq O$

### 解析
$AB$ 的每个元素：第 1 行是 $(0\cdot1+1\cdot0,\ 0\cdot0+1\cdot0)=(0,0)$，第 2 行显然为零，所以 $AB=O$。$BA$ 的第 1 行是 $(1\cdot0+0\cdot0,\ 1\cdot1+0\cdot0)=(0,1)$，所以 $BA=\begin{pmatrix}0&1\\0&0\end{pmatrix}\neq O$。这个例子同时说明乘法不交换、两个非零矩阵的乘积可以是零矩阵。

## [fill] 难度3
设 $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$，则 $A^{10}$ 的第 $1$ 行第 $2$ 列的元素是 ____

= 20

### 解析
$A=I+N$，其中 $N=\begin{pmatrix}0&2\\0&0\end{pmatrix}$，$N^2=O$。$I$ 与 $N$ 可交换，所以 $A^n=(I+N)^n=I+nN=\begin{pmatrix}1&2n\\0&1\end{pmatrix}$。取 $n=10$ 得右上角元素为 $20$。也可以直接算 $A^2=\begin{pmatrix}1&4\\0&1\end{pmatrix}$、$A^3=\begin{pmatrix}1&6\\0&1\end{pmatrix}$ 看出规律。

## [choice] 难度3
设列向量 $\alpha=(1,2,3)^{\mathrm T}$。下列说法正确的是

- (x) $\alpha^{\mathrm T}\alpha=14$，而 $\alpha\alpha^{\mathrm T}$ 是一个 $3$ 阶方阵
- ( ) $\alpha^{\mathrm T}\alpha$ 与 $\alpha\alpha^{\mathrm T}$ 都等于 $14$
- ( ) $\alpha^{\mathrm T}\alpha$ 是一个 $3$ 阶方阵，而 $\alpha\alpha^{\mathrm T}=14$
- ( ) $\alpha^{\mathrm T}\alpha=14$，而 $\alpha\alpha^{\mathrm T}$ 没有意义

### 解析
$\alpha^{\mathrm T}$ 是 $1\times3$ 矩阵，$\alpha$ 是 $3\times1$ 矩阵。$\alpha^{\mathrm T}\alpha$ 是 $(1\times3)(3\times1)=1\times1$，值为 $1^2+2^2+3^2=14$。$\alpha\alpha^{\mathrm T}$ 是 $(3\times1)(1\times3)=3\times3$，等于 $\begin{pmatrix}1&2&3\\2&4&6\\3&6&9\end{pmatrix}$。

## [multi] 难度3
设 $A$、$B$ 都是 $n$ 阶方阵（$n\geq2$）。下列结论**一定成立**的有

- (x) $(A+B)^{\mathrm T}=A^{\mathrm T}+B^{\mathrm T}$
- (x) $(A+I)(A-I)=A^2-I$
- (x) 若 $AB=BA$，则 $(A+B)(A-B)=A^2-B^2$
- ( ) $(AB)^2=A^2B^2$
- ( ) 若 $A^2=O$，则 $A=O$

### 解析
转置对加法可以逐项做。$A$ 与 $I$ 可交换，$(A+I)(A-I)=A^2-AI+IA-I=A^2-I$。一般地 $(A+B)(A-B)=A^2-AB+BA-B^2$，当 $AB=BA$ 时中间两项抵消。$(AB)^2=ABAB$，要变成 $AABB$ 需要交换中间的 $B$ 和 $A$，一般不成立。$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 满足 $A^2=O$ 但 $A\ne O$（$n>2$ 时把它放在左上角、其余位置补 $0$ 即可）。

## [choice] 难度3
设 $A$、$B$ 都是 $n$ 阶方阵，$M=\begin{pmatrix}A&B\\O&A\end{pmatrix}$ 是 $2n$ 阶分块矩阵，则 $M^2$ 等于

- (x) $\begin{pmatrix}A^2&AB+BA\\O&A^2\end{pmatrix}$
- ( ) $\begin{pmatrix}A^2&2AB\\O&A^2\end{pmatrix}$
- ( ) $\begin{pmatrix}A^2&B^2\\O&A^2\end{pmatrix}$
- ( ) $\begin{pmatrix}A^2&AB\\O&A^2\end{pmatrix}$

### 解析
按块做“行乘列”：左上角是 $A\cdot A+B\cdot O=A^2$；右上角是 $A\cdot B+B\cdot A$；左下角是 $O$；右下角是 $O\cdot B+A\cdot A=A^2$。右上角的两项中块的左右顺序不同，$A$、$B$ 不一定可交换，不能合并成 $2AB$。把每一块各自平方（得到 $B^2$）是把分块乘法当成了对应位置相乘。

## [fill] 难度4
设列向量 $\alpha=(1,2,3)^{\mathrm T}$，$A=\alpha\alpha^{\mathrm T}$。已知 $A^3=kA$，则常数 $k=$ ____

= 196

### 解析
利用结合律重新加括号：$A^2=\alpha\alpha^{\mathrm T}\alpha\alpha^{\mathrm T}=\alpha(\alpha^{\mathrm T}\alpha)\alpha^{\mathrm T}$。中间的 $\alpha^{\mathrm T}\alpha=1+4+9=14$ 是一个数，可以提到前面，所以 $A^2=14A$。于是 $A^3=A^2A=14A^2=14^2A=196A$。直接把 $3$ 阶方阵 $A$ 连乘三次也能得到同样的结果，但计算量大得多。

## [open] 难度3
设 $A$、$B$ 都是 $n$ 阶对称矩阵。证明：$AB$ 是对称矩阵的充分必要条件是 $AB=BA$。

### 解析
因为 $A^{\mathrm T}=A$，$B^{\mathrm T}=B$，所以

$$(AB)^{\mathrm T}=B^{\mathrm T}A^{\mathrm T}=BA.$$

若 $AB=BA$，则 $(AB)^{\mathrm T}=BA=AB$，$AB$ 对称。反之若 $AB$ 对称，则 $AB=(AB)^{\mathrm T}=BA$。

这说明两个对称矩阵的乘积一般不是对称矩阵，例如 $A=\begin{pmatrix}1&0\\0&2\end{pmatrix}$，$B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ 时 $AB=\begin{pmatrix}0&1\\2&0\end{pmatrix}$ 不对称。

## [open] 难度5
证明：如果 $n$ 阶方阵 $A$ 与所有 $n$ 阶方阵都可交换，那么 $A$ 是数量矩阵，即存在数 $k$ 使 $A=kI$。

### 解析
记 $E_{ij}$ 为第 $i$ 行第 $j$ 列元素是 $1$、其余元素全为 $0$ 的 $n$ 阶方阵。设 $A=(a_{kl})$。

先算两个乘积。$AE_{ij}$ 的第 $l$ 列等于 $A$ 乘以 $E_{ij}$ 的第 $l$ 列；$E_{ij}$ 只有第 $j$ 列非零，且这一列是第 $i$ 个分量为 $1$ 的单位列向量，所以 $AE_{ij}$ 只有第 $j$ 列可能非零，这一列恰好是 $A$ 的第 $i$ 列 $(a_{1i},a_{2i},\dots,a_{ni})^{\mathrm T}$。同理，$E_{ij}A$ 只有第 $i$ 行可能非零，这一行恰好是 $A$ 的第 $j$ 行 $(a_{j1},a_{j2},\dots,a_{jn})$。

由假设 $AE_{ij}=E_{ij}A$ 对所有 $i,j$ 成立。比较两边：

- 第 $i$ 行第 $j$ 列的元素：左边是 $a_{ii}$，右边是 $a_{jj}$，所以 $a_{ii}=a_{jj}$ 对所有 $i,j$ 成立，即对角线元素全相等，设为 $k$。
- 取 $l\neq i$，看第 $l$ 行第 $j$ 列的元素：左边是 $a_{li}$；右边矩阵只有第 $i$ 行非零，所以这个位置是 $0$。于是 $a_{li}=0$ 对所有 $l\neq i$ 成立，即 $A$ 的非对角元素全为 $0$。

综上 $A=kI$。反过来，数量矩阵 $kI$ 与任何方阵 $X$ 可交换：$(kI)X=kX=X(kI)$。所以与全体 $n$ 阶方阵可交换的矩阵恰好是全体数量矩阵。
