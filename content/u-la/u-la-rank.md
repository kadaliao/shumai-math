---
id: u-la-rank
summary: 矩阵的行秩等于列秩，统称为秩；用秩判别方程组是否有解，用基础解系写出齐次与非齐次方程组的通解。
---

# 直觉

三个方程不一定意味着三个约束。看系数矩阵

$$A=\begin{pmatrix}1&2&3\\2&4&6\\1&1&1\end{pmatrix}.$$

第二行是第一行的 $2$ 倍，对应的方程没有带来新的信息，真正起作用的行只有两个。再竖着看：三列满足 $\alpha_1-2\alpha_2+\alpha_3=0$，第三列可以由前两列表出，真正“独立”的列也只有两个。

这不是巧合。任何矩阵，无论行数和列数差多少，独立的行的个数总是等于独立的列的个数。这个共同的数叫矩阵的**秩**。它正是高斯消元后主元的个数，第一篇里“主元个数与消元过程无关”的断言到这里才得到解释。

秩回答了关于方程组 $Ax=b$ 的全部定性问题。方程组有没有解，要看添上 $b$ 这一列以后秩有没有变大。有解的时候，解里有几个自由参数，要看未知数的个数 $n$ 比秩 $r$ 多多少：$r$ 个独立的约束每个“吃掉”一个自由度，剩下 $n-r$ 个。把这句话说准确，就是本篇的**基础解系**。

# 讲解

设 $A$ 是数域 $\F$ 上的 $m\times n$ 矩阵。

## 行空间、列空间

- $A$ 的 $m$ 个行向量生成的 $\F^n$ 的子空间叫**行空间**，它的维数叫 $A$ 的**行秩**。
- $A$ 的 $n$ 个列向量生成的 $\F^m$ 的子空间叫**列空间**，它的维数叫 $A$ 的**列秩**。

因为 $Ax$ 是 $A$ 的各列的线性组合，所以列空间就是 $\{Ax\mid x\in \F^n\}$。行秩、列秩分别等于行向量组、列向量组的极大线性无关组所含向量的个数。

## 行秩等于列秩

**定理。** 任何矩阵的行秩与列秩相等。

证明分三步，核心是考察初等行变换对两种秩的影响。

**第一步：初等行变换不改变行空间。** 变换后的每一行都是变换前各行的线性组合，所以新的行空间包含在旧的行空间里；行变换可逆，反过来也成立。行空间不变，行秩当然不变。

**第二步：初等行变换不改变列秩。** 设 $A$ 经行变换变为 $B$。方程组 $Ax=0$ 与 $Bx=0$ 同解，而 $Ax=0$ 的每个解就是 $A$ 的各列之间的一个线性关系。所以 $A$ 的某几列线性无关，当且仅当 $B$ 的相应几列线性无关，两者的列秩相同。要注意列空间本身一般**会**改变，不变的只是列之间的线性关系。

**第三步：行最简形的行秩与列秩都等于主元个数 $r$。** 行最简形的 $r$ 个主元列恰好是 $e_1,\dots,e_r$（第 $i$ 个分量为 $1$、其余为 $0$ 的列），它们线性无关；其余各列在第 $r$ 行以下全是 $0$，都能由 $e_1,\dots,e_r$ 表出，所以列秩是 $r$。它的 $r$ 个非零行线性无关（只看主元所在的那些分量就知道），零行没有贡献，所以行秩也是 $r$。

三步合起来：$A$ 的行秩 $=r=A$ 的列秩。

**定义。** 这个共同的值叫 $A$ 的**秩**，记作 $\operatorname{rank}(A)$（也常写作 $r(A)$）。

从证明中可以直接读出：

- $\operatorname{rank}(A)$ 等于 $A$ 化成行阶梯形后非零行的个数，即主元的个数；
- 阶梯形的非零行是行空间的一组基；
- **原矩阵 $A$** 中主元所在的列是列空间的一组基；
- $\operatorname{rank}(A^{\mathrm T})=\operatorname{rank}(A)$，$0\leq\operatorname{rank}(A)\le\min\{m,n\}$。

## 秩的性质

1. $\operatorname{rank}(A)=0\iff A=O$。
2. **乘可逆矩阵不改变秩**：若 $P$、$Q$ 可逆，则 $\operatorname{rank}(PA)=\operatorname{rank}(AQ)=\operatorname{rank}(PAQ)=\operatorname{rank}(A)$。因为可逆矩阵是初等矩阵的乘积，左乘相当于做行变换，右乘相当于做列变换。
3. $\operatorname{rank}(AB)\leq\min\{\operatorname{rank}(A),\operatorname{rank}(B)\}$。
4. $\operatorname{rank}(A+B)\le\operatorname{rank}(A)+\operatorname{rank}(B)$。
5. 对 $n$ 阶方阵：$\operatorname{rank}(A)=n\iff A$ 可逆 $\iff\det A\neq0$。此时称 $A$ **满秩**。
6. **秩与子式**：任取 $A$ 的 $k$ 行 $k$ 列，交叉处的元素构成的 $k$ 阶行列式叫 $A$ 的一个 $k$ 阶子式。$\operatorname{rank}(A)$ 等于 $A$ 的非零子式的最高阶数。
7. **标准形**：秩为 $r$ 的矩阵可以经初等行变换和列变换化为 $\begin{pmatrix}I_r&O\\O&O\end{pmatrix}$，即存在可逆矩阵 $P$、$Q$ 使 $PAQ=\begin{pmatrix}I_r&O\\O&O\end{pmatrix}$。

性质 3 的证明：$AB$ 的每一列是 $A$ 的各列的线性组合，所以 $AB$ 的列空间包含在 $A$ 的列空间中，$\operatorname{rank}(AB)\leq\operatorname{rank}(A)$；$AB$ 的每一行是 $B$ 的各行的线性组合，所以 $\operatorname{rank}(AB)\le\operatorname{rank}(B)$。

性质 4 的证明：$A+B$ 的每一列是 $A$ 的一列与 $B$ 的一列之和，所以 $A+B$ 的列空间包含在“$A$ 的列空间 $+$ $B$ 的列空间”中，后者的维数不超过两个维数之和。

## 方程组有解的判别

**定理。** 设 $A$ 是 $m\times n$ 矩阵，$(A\mid b)$ 是方程组 $Ax=b$ 的增广矩阵。

1. $Ax=b$ 有解 $\iff\operatorname{rank}(A)=\operatorname{rank}(A\mid b)$；
2. 有解时，$\operatorname{rank}(A)=n$ 则解唯一，$\operatorname{rank}(A)<n$ 则有无穷多解。

理由：$Ax=b$ 有解，就是 $b$ 能由 $A$ 的各列线性表出，也就是把 $b$ 添进去以后列空间没有变大，即秩不变。添一列最多让秩增加 $1$，所以无解的情形恰好是 $\operatorname{rank}(A\mid b)=\operatorname{rank}(A)+1$，这对应第一篇中阶梯形出现矛盾行 $(0\ \cdots\ 0\mid d)$、$d\neq0$。

一个常用的特例：若 $\operatorname{rank}(A)=m$（行满秩），则对任何 $b$ 都有解，因为 $(A\mid b)$ 只有 $m$ 行，秩不可能超过 $m$。

## 齐次方程组：解空间与基础解系

齐次方程组 $Ax=0$ 的解集 $N(A)=\{x\in \F^n\mid Ax=0\}$ 是 $\F^n$ 的子空间，称为**解空间**。

**定理。** $\dim N(A)=n-\operatorname{rank}(A)$，其中 $n$ 是未知数的个数（$A$ 的列数）。

解空间的一组基叫方程组的一个**基础解系**。所以基础解系由 $n-r$ 个线性无关的解构成（$r=\operatorname{rank}(A)$），而且任意 $n-r$ 个线性无关的解都是基础解系。$r=n$ 时解空间只有零向量，没有基础解系。

**求法与证明。** 把 $A$ 化为行最简形，有 $r$ 个主未知量和 $n-r$ 个自由未知量。依次让一个自由未知量取 $1$、其余自由未知量取 $0$，解出主未知量，得到 $n-r$ 个解 $\xi_1,\dots,\xi_{n-r}$。

- 它们线性无关：只看自由未知量所在的分量，$\xi_1,\dots,\xi_{n-r}$ 在这些分量上恰好是 $(1,0,\dots,0),(0,1,\dots,0),\dots$。
- 它们生成解空间：设 $\eta$ 是任意一个解，它的自由未知量取值为 $c_1,\dots,c_{n-r}$。那么 $c_1\xi_1+\cdots+c_{n-r}\xi_{n-r}$ 也是解，并且自由未知量的取值与 $\eta$ 相同；而自由未知量取定后主未知量唯一确定，所以它就是 $\eta$。

于是 $Ax=0$ 的通解是

$$x=k_1\xi_1+k_2\xi_2+\cdots+k_{n-r}\xi_{n-r}\qquad(k_i\in \F\text{ 任意}).$$

## 非齐次方程组解的结构

设 $b\neq0$，$Ax=b$ 有解，$\eta^*$ 是它的一个解（**特解**），$\xi_1,\dots,\xi_{n-r}$ 是对应齐次方程组 $Ax=0$（称为**导出组**）的基础解系。则 $Ax=b$ 的通解是

$$x=\eta^*+k_1\xi_1+\cdots+k_{n-r}\xi_{n-r}.$$

即：**非齐次通解 $=$ 一个特解 $+$ 导出组的通解。** 依据是两条简单的事实：

- $Ax=b$ 的两个解之差是 $Ax=0$ 的解：$A(\eta_1-\eta_2)=b-b=0$；
- $Ax=b$ 的解加上 $Ax=0$ 的解仍是 $Ax=b$ 的解：$A(\eta+\xi)=b+0=b$。

非齐次方程组的解集不是子空间（不含零向量），它是解空间 $N(A)$ 沿特解 $\eta^*$ 的一个平移。对 $Ax=b$ 的若干个解 $\eta_1,\dots,\eta_s$ 做线性组合时，$A(c_1\eta_1+\cdots+c_s\eta_s)=(c_1+\cdots+c_s)b$，所以组合系数之和为 $1$ 时得到 $Ax=b$ 的解，系数之和为 $0$ 时得到 $Ax=0$ 的解。

# 例题

## 例 1：求秩以及行空间、列空间的基

设 $A=\begin{pmatrix}1&2&1&3\\2&4&3&8\\1&2&2&5\\3&6&4&11\end{pmatrix}$。求 $\operatorname{rank}(A)$，并各求行空间、列空间的一组基。

### 解

做初等行变换：

$$A\xrightarrow[r_3-r_1,\ r_4-3r_1]{r_2-2r_1}\begin{pmatrix}1&2&1&3\\0&0&1&2\\0&0&1&2\\0&0&1&2\end{pmatrix}\xrightarrow[r_4-r_2]{r_3-r_2}\begin{pmatrix}1&2&1&3\\0&0&1&2\\0&0&0&0\\0&0&0&0\end{pmatrix}$$

阶梯形有 $2$ 个非零行，主元在第 1、3 列，所以 $\operatorname{rank}(A)=2$。

**行空间的基**：阶梯形的两个非零行 $(1,2,1,3)$、$(0,0,1,2)$。

**列空间的基**：回到原矩阵取第 1、3 列，$(1,2,1,3)^{\mathrm T}$、$(1,3,2,4)^{\mathrm T}$。不能取阶梯形的第 1、3 列 $(1,0,0,0)^{\mathrm T}$、$(1,1,0,0)^{\mathrm T}$，它们根本不在 $A$ 的列空间里：列空间中的向量形如 $a(1,2,1,3)^{\mathrm T}+b(1,3,2,4)^{\mathrm T}$，后两个分量 $a+2b$ 与 $3a+4b$ 同时为零只能是 $a=b=0$。

再化到行最简形（$r_1-r_2$）：$\begin{pmatrix}1&2&0&1\\0&0&1&2\\0&0&0&0\\0&0&0&0\end{pmatrix}$。从中读出其余两列的表示：第 2 列 $=2\times$ 第 1 列，第 4 列 $=$ 第 1 列 $+2\times$ 第 3 列。在原矩阵中检验：$(1,2,1,3)+2(1,3,2,4)=(3,8,5,11)$，正是 $A$ 的第 4 列。

## 例 2：基础解系与通解

求方程组

$$\begin{cases}x_1+x_2-x_3+2x_4=1\\2x_1+2x_2-x_3+5x_4=4\\x_1+x_2+3x_4=3\end{cases}$$

的通解，并指出导出组的一个基础解系。

### 解

对增广矩阵做行变换：

$$\left(\begin{array}{cccc|c}1&1&-1&2&1\\2&2&-1&5&4\\1&1&0&3&3\end{array}\right)\xrightarrow[r_3-r_1]{r_2-2r_1}\left(\begin{array}{cccc|c}1&1&-1&2&1\\0&0&1&1&2\\0&0&1&1&2\end{array}\right)\xrightarrow[r_1+r_2]{r_3-r_2}\left(\begin{array}{cccc|c}1&1&0&3&3\\0&0&1&1&2\\0&0&0&0&0\end{array}\right)$$

$\operatorname{rank}(A)=\operatorname{rank}(A\mid b)=2<4$，方程组有无穷多解，导出组的基础解系含 $4-2=2$ 个向量。主未知量是 $x_1,x_3$，自由未知量是 $x_2,x_4$，同解方程组为

$$x_1=3-x_2-3x_4,\qquad x_3=2-x_4.$$

**特解。** 令 $x_2=x_4=0$，得 $\eta^*=(3,0,2,0)^{\mathrm T}$。

**基础解系。** 导出组是把常数项换成 $0$：$x_1=-x_2-3x_4$，$x_3=-x_4$。

- 令 $x_2=1$，$x_4=0$：$\xi_1=(-1,1,0,0)^{\mathrm T}$；
- 令 $x_2=0$，$x_4=1$：$\xi_2=(-3,0,-1,1)^{\mathrm T}$。

**通解。**

$$x=\begin{pmatrix}3\\0\\2\\0\end{pmatrix}+k_1\begin{pmatrix}-1\\1\\0\\0\end{pmatrix}+k_2\begin{pmatrix}-3\\0\\-1\\1\end{pmatrix}\qquad(k_1,k_2\text{ 为任意常数}).$$

检验：$\eta^*$ 代入第二个方程，$6+0-2+0=4$，成立；$\xi_2$ 代入第二个方程的左边，$-6+0+1+5=0$，成立。求特解时自由未知量取 $0$，求基础解系时常数项要先换成 $0$，这两件事不要混在一起。

## 例 3：$AB=O$ 时秩的不等式

设 $A$ 是 $m\times n$ 矩阵，$B$ 是 $n\times p$ 矩阵，且 $AB=O$。证明 $\operatorname{rank}(A)+\operatorname{rank}(B)\leq n$。并由此证明：若 $n$ 阶方阵 $A$ 满足 $A^2=A$，则 $\operatorname{rank}(A)+\operatorname{rank}(A-I)=n$。

### 解

**不等式。** 把 $B$ 按列分块，$B=(\beta_1,\dots,\beta_p)$，则 $AB=(A\beta_1,\dots,A\beta_p)=O$ 说明每个 $\beta_j$ 都是 $Ax=0$ 的解。所以 $B$ 的列空间包含在解空间 $N(A)$ 中，

$$\operatorname{rank}(B)\leq\dim N(A)=n-\operatorname{rank}(A),$$

移项即得 $\operatorname{rank}(A)+\operatorname{rank}(B)\le n$。

**应用。** 由 $A^2=A$ 得 $A(A-I)=O$。两个因子都是 $n$ 阶方阵，由刚证的不等式，

$$\operatorname{rank}(A)+\operatorname{rank}(A-I)\leq n.$$

另一方面 $I=A+(I-A)$，由和的秩不等式，并注意 $I-A=-(A-I)$ 与 $A-I$ 的秩相同，

$$n=\operatorname{rank}(I)\le\operatorname{rank}(A)+\operatorname{rank}(I-A)=\operatorname{rank}(A)+\operatorname{rank}(A-I).$$

两个方向的不等式合起来就是等式。

# 易错点

- **从阶梯形里取列空间的基。** 行变换保持行空间，但会改变列空间。阶梯形只用来确定主元在哪几列，基要到**原矩阵**里取这几列。
- **基础解系的向量个数算成 $m-r$。** 个数是 $n-r$，$n$ 是未知数个数（列数），与方程个数 $m$ 无关。
- **把非齐次方程组的解当成子空间来运算。** $Ax=b$（$b\ne0$）的两个解之和不是解，$\eta_1+\eta_2$ 对应的是 $2b$。通解里特解只加一次，系数是 $1$，不带任意常数。
- **想当然的秩公式。** $\operatorname{rank}(A+B)$ 一般不等于 $\operatorname{rank}(A)+\operatorname{rank}(B)$；$\operatorname{rank}(AB)$ 一般也不等于 $\min\{\operatorname{rank}(A),\operatorname{rank}(B)\}$，这两处都只有不等式。
- **判别有解时拿秩和方程个数比。** 判别式是 $\operatorname{rank}(A)=\operatorname{rank}(A\mid b)$；判别唯一性时是把秩和未知数个数 $n$ 比较。
- **以为基础解系唯一。** 解空间的基有无穷多组，不同人求出的基础解系可以不同，但所含向量的个数一定是 $n-r$，生成的解空间也相同。

# 题库

## [fill] 难度1
矩阵 $\begin{pmatrix}1&2&3\\2&4&6\\1&0&1\end{pmatrix}$ 的秩是 ____

= 2

### 解析
第二行是第一行的 $2$ 倍，$r_2-2r_1$ 后变为零行；第一行与第三行不成比例，线性无关。所以行秩是 $2$。用行变换验证：$r_3-r_1$ 得 $(0,-2,-2)$，阶梯形有两个非零行。

## [tf] 难度1
任何矩阵 $A$ 与它的转置 $A^{\mathrm T}$ 的秩相等。

= 对

### 解析
$A^{\mathrm T}$ 的行就是 $A$ 的列，所以 $A^{\mathrm T}$ 的行秩等于 $A$ 的列秩；而 $A$ 的列秩等于 $A$ 的行秩。因此 $\operatorname{rank}(A^{\mathrm T})=\operatorname{rank}(A)$。

## [fill] 难度2
设 $A$ 是 $4\times7$ 矩阵，$\operatorname{rank}(A)=3$，则齐次方程组 $Ax=0$ 的基础解系含有 ____ 个向量。

= 4

### 解析
基础解系所含向量的个数是 $n-r$，其中 $n=7$ 是未知数个数（$A$ 的列数），$r=3$，所以是 $7-3=4$。用行数去减得到 $4-3=1$ 是典型错误。

## [tf] 难度2
对任意两个 $m\times n$ 矩阵 $A$、$B$，都有 $\operatorname{rank}(A+B)=\operatorname{rank}(A)+\operatorname{rank}(B)$。

= 错

### 解析
只有不等式 $\operatorname{rank}(A+B)\le\operatorname{rank}(A)+\operatorname{rank}(B)$。取 $A=I_2$，$B=-I_2$：$\operatorname{rank}(A+B)=\operatorname{rank}(O)=0$，而右边是 $2+2=4$。

## [choice] 难度2
设 $A$ 是 $m\times n$ 矩阵。线性方程组 $Ax=b$ 有解的充分必要条件是

- (x) $\operatorname{rank}(A)=\operatorname{rank}(A\mid b)$
- ( ) $\operatorname{rank}(A)=n$
- ( ) $\operatorname{rank}(A)=m$
- ( ) $\operatorname{rank}(A\mid b)=n$

### 解析
有解等价于 $b$ 在 $A$ 的列空间中，等价于添上 $b$ 后秩不变。$\operatorname{rank}(A)=n$ 只管“如果有解则唯一”，不保证有解；$\operatorname{rank}(A)=m$ 能保证有解，但不是必要条件（例如 $x+y=1$、$2x+2y=2$ 有解而秩为 $1<2$）；$\operatorname{rank}(A\mid b)=n$ 与有解没有直接关系。

## [tf] 难度3
设 $A$ 是 $m\times n$ 矩阵，且 $\operatorname{rank}(A)=m$。则对任意的 $m$ 维列向量 $b$，方程组 $Ax=b$ 都有解。

= 对

### 解析
增广矩阵 $(A\mid b)$ 只有 $m$ 行，所以 $\operatorname{rank}(A\mid b)\leq m$；它又包含 $A$ 的全部列，所以 $\operatorname{rank}(A\mid b)\ge\operatorname{rank}(A)=m$。因此 $\operatorname{rank}(A\mid b)=m=\operatorname{rank}(A)$，方程组有解。也可以这样看：列空间是 $\F^m$ 的 $m$ 维子空间，只能是整个 $\F^m$。

## [tf] 难度3
初等行变换不改变矩阵的列空间。

= 错

### 解析
初等行变换保持的是行空间，以及各列之间的线性关系（因而列秩不变），但列空间本身一般会变。例如 $\begin{pmatrix}1\\1\end{pmatrix}$ 经 $r_2-r_1$ 变为 $\begin{pmatrix}1\\0\end{pmatrix}$：前者的列空间是直线 $y=x$，后者的列空间是 $x$ 轴。

## [fill] 难度3
已知矩阵 $\begin{pmatrix}1&1&1\\1&2&3\\1&3&t\end{pmatrix}$ 的秩为 $2$，则 $t=$ ____

= 5

### 解析
$r_2-r_1$ 得 $(0,1,2)$，$r_3-r_1$ 得 $(0,2,t-1)$，再做 $r_3-2r_2$ 得 $(0,0,t-5)$。秩为 $2$ 要求第三行化为零行，即 $t=5$；$t\neq5$ 时有三个主元，秩为 $3$。

## [choice] 难度3
设 $\eta_1$、$\eta_2$ 是非齐次线性方程组 $Ax=b$（$b\neq0$）的两个不同的解。下列向量中，一定是 $Ax=b$ 的解的是

- (x) $\frac13\eta_1+\frac23\eta_2$
- ( ) $\eta_1+\eta_2$
- ( ) $\eta_1-\eta_2$
- ( ) $2\eta_1+\eta_2$

### 解析
$A(c_1\eta_1+c_2\eta_2)=(c_1+c_2)b$，它等于 $b$ 当且仅当 $c_1+c_2=1$（因为 $b\ne0$）。$\frac13+\frac23=1$，所以 $\frac13\eta_1+\frac23\eta_2$ 是解。$\eta_1+\eta_2$ 对应 $2b$，$2\eta_1+\eta_2$ 对应 $3b$，都不是 $Ax=b$ 的解；$\eta_1-\eta_2$ 对应 $0$，是导出组 $Ax=0$ 的解。

## [multi] 难度3
设 $A$ 是 $m\times n$ 矩阵，$B$ 是 $n\times p$ 矩阵。下列结论**一定成立**的有

- (x) $\operatorname{rank}(AB)\leq\operatorname{rank}(A)$
- (x) $\operatorname{rank}(AB)\le\operatorname{rank}(B)$
- (x) $\operatorname{rank}(A)\leq\min\{m,n\}$
- ( ) $\operatorname{rank}(AB)=\operatorname{rank}(A)\cdot\operatorname{rank}(B)$
- ( ) $\operatorname{rank}(AB)=\min\{\operatorname{rank}(A),\operatorname{rank}(B)\}$

### 解析
$AB$ 的列是 $A$ 的列的线性组合，行是 $B$ 的行的线性组合，所以 $\operatorname{rank}(AB)$ 既不超过 $\operatorname{rank}(A)$ 也不超过 $\operatorname{rank}(B)$。秩既是行秩又是列秩，不超过行数也不超过列数。两个等式的反例：$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，$B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$，两者的秩都是 $1$，但 $AB=O$ 的秩是 $0$，既不等于 $1\times1$ 也不等于 $\min\{1,1\}$。

## [choice] 难度3
设 $A=(\alpha_1,\alpha_2,\alpha_3,\alpha_4)$ 是 $3\times4$ 矩阵，经初等行变换化为

$$\begin{pmatrix}1&2&0&1\\0&0&1&2\\0&0&0&0\end{pmatrix}.$$

下列说法一定正确的是

- (x) $\alpha_1,\alpha_3$ 是 $A$ 的列空间的一组基，且 $\alpha_4=\alpha_1+2\alpha_3$
- ( ) $(1,0,0)^{\mathrm T},\ (0,1,0)^{\mathrm T}$ 是 $A$ 的列空间的一组基
- ( ) $\alpha_1,\alpha_2$ 是 $A$ 的列空间的一组基
- ( ) $\operatorname{rank}(A)=3$

### 解析
主元在第 1、3 列，秩为 $2$，原矩阵的第 1、3 列 $\alpha_1,\alpha_3$ 是列空间的基。行变换保持列之间的线性关系：行最简形的第 4 列等于第 1 列加上第 3 列的 $2$ 倍，所以 $\alpha_4=\alpha_1+2\alpha_3$；同理 $\alpha_2=2\alpha_1$，因此 $\alpha_1,\alpha_2$ 线性相关，不是基。行最简形的主元列 $(1,0,0)^{\mathrm T}$、$(0,1,0)^{\mathrm T}$ 不一定在 $A$ 的列空间里，因为行变换会改变列空间。

## [choice] 难度4
设 $4$ 元非齐次线性方程组 $Ax=b$ 的系数矩阵的秩为 $3$，$\eta_1,\eta_2,\eta_3$ 是它的三个解，其中

$$\eta_1=(1,2,3,4)^{\mathrm T},\qquad\eta_2+\eta_3=(0,1,2,3)^{\mathrm T}.$$

则 $Ax=b$ 的通解是（$k$ 为任意常数）

- (x) $(1,2,3,4)^{\mathrm T}+k(2,3,4,5)^{\mathrm T}$
- ( ) $(1,2,3,4)^{\mathrm T}+k(1,1,1,1)^{\mathrm T}$
- ( ) $(0,1,2,3)^{\mathrm T}+k(2,3,4,5)^{\mathrm T}$
- ( ) $(1,2,3,4)^{\mathrm T}+k(0,1,2,3)^{\mathrm T}$

### 解析
未知数 $4$ 个，秩为 $3$，导出组的基础解系只含 $4-3=1$ 个向量，只需找到 $Ax=0$ 的一个非零解。组合系数之和为 $0$ 的组合给出导出组的解：$2\eta_1-(\eta_2+\eta_3)=(2,3,4,5)^{\mathrm T}$，$A$ 作用后得 $2b-2b=0$，且它非零。特解取 $\eta_1$，通解为 $\eta_1+k(2,3,4,5)^{\mathrm T}$。$(1,1,1,1)^{\mathrm T}=\eta_1-(\eta_2+\eta_3)$ 对应 $b-2b=-b\neq0$，不是导出组的解；$(0,1,2,3)^{\mathrm T}=\eta_2+\eta_3$ 对应 $2b$，既不是 $Ax=b$ 的特解，也不是导出组的解。

## [fill] 难度4
设 $A$ 是 $4$ 阶方阵，$\operatorname{rank}(A)=3$，$A^*$ 是 $A$ 的伴随矩阵，则 $\operatorname{rank}(A^*)=$ ____

= 1

### 解析
$\operatorname{rank}(A)=3<4$，所以 $\det A=0$，$AA^*=(\det A)I=O$。由“$AB=O$ 时 $\operatorname{rank}(A)+\operatorname{rank}(B)\leq n$”得 $\operatorname{rank}(A^*)\le4-3=1$。另一方面，$\operatorname{rank}(A)=3$ 说明 $A$ 有一个非零的 $3$ 阶子式，而 $A^*$ 的元素正是各个 $3$ 阶子式（带符号），所以 $A^*\neq O$，$\operatorname{rank}(A^*)\geq1$。因此 $\operatorname{rank}(A^*)=1$。

## [open] 难度3
设 $A$ 是 $m\times n$ 矩阵，$\eta^*$ 是非齐次方程组 $Ax=b$ 的一个解，$N(A)$ 是导出组 $Ax=0$ 的解空间。证明：$Ax=b$ 的解集恰好是

$$\{\eta^*+\xi\mid\xi\in N(A)\}.$$

### 解析
要证两个集合互相包含。

**右边的每个向量都是解。** 设 $\xi\in N(A)$，则 $A(\eta^*+\xi)=A\eta^*+A\xi=b+0=b$，所以 $\eta^*+\xi$ 是 $Ax=b$ 的解。

**每个解都在右边的集合里。** 设 $\eta$ 是 $Ax=b$ 的任意一个解。令 $\xi=\eta-\eta^*$，则 $A\xi=A\eta-A\eta^*=b-b=0$，所以 $\xi\in N(A)$，并且 $\eta=\eta^*+\xi$。

两方面合起来，解集等于 $\{\eta^*+\xi\mid\xi\in N(A)\}$。把 $N(A)$ 用基础解系 $\xi_1,\dots,\xi_{n-r}$ 表示，就得到通解公式 $x=\eta^*+k_1\xi_1+\cdots+k_{n-r}\xi_{n-r}$。

## [open] 难度4
设 $A$ 是 $m\times n$ **实**矩阵。证明 $\operatorname{rank}(A^{\mathrm T}A)=\operatorname{rank}(A)$。

### 解析
$A^{\mathrm T}A$ 与 $A$ 都有 $n$ 列。由 $\dim N(\cdot)=n-\operatorname{rank}(\cdot)$，只需证明两个齐次方程组 $Ax=0$ 与 $A^{\mathrm T}Ax=0$ 同解，即 $N(A)=N(A^{\mathrm T}A)$。

**$N(A)\subseteq N(A^{\mathrm T}A)$。** 若 $Ax=0$，则 $A^{\mathrm T}Ax=A^{\mathrm T}0=0$。

**$N(A^{\mathrm T}A)\subseteq N(A)$。** 设 $A^{\mathrm T}Ax=0$，其中 $x$ 是实向量。两边左乘 $x^{\mathrm T}$：

$$0=x^{\mathrm T}A^{\mathrm T}Ax=(Ax)^{\mathrm T}(Ax).$$

记 $y=Ax$，它是实的 $m$ 维列向量，$y^{\mathrm T}y=y_1^2+\cdots+y_m^2$。实数的平方和为零，只能每个 $y_i=0$，所以 $Ax=0$。

于是两个解空间相同，维数相同：$n-\operatorname{rank}(A^{\mathrm T}A)=n-\operatorname{rank}(A)$，即 $\operatorname{rank}(A^{\mathrm T}A)=\operatorname{rank}(A)$。

“实矩阵”的条件不能去掉：对复矩阵 $A=\begin{pmatrix}1\\\mathrm i\end{pmatrix}$，$A^{\mathrm T}A=(1+\mathrm i^2)=(0)$，秩为 $0$，而 $\operatorname{rank}(A)=1$。
