---
id: u-la-diag
summary: 判定矩阵何时相似于对角矩阵，用对角化计算矩阵的幂，并认识 Cayley–Hamilton 定理。
---

# 直觉

某地区的居民分住在城区和郊区。每过一年，城区居民中有 $10\%$ 搬到郊区，郊区居民中有 $20\%$ 搬到城区。用 $x_k=(c_k,s_k)^{\mathrm T}$ 记第 $k$ 年城区、郊区人口所占的比例，那么

$$x_{k+1}=Ax_k,\qquad A=\begin{pmatrix}0.9&0.2\\0.1&0.8\end{pmatrix},$$

五十年后的分布是 $x_{50}=A^{50}x_0$。老老实实把 $A$ 自乘五十次显然不是办法。

换个角度看。$A$ 有两个特征向量：$v_1=(2,1)^{\mathrm T}$ 满足 $Av_1=v_1$，$v_2=(1,-1)^{\mathrm T}$ 满足 $Av_2=0.7v_2$。把初始分布写成 $x_0=av_1+bv_2$，则

$$A^kx_0=a\,v_1+0.7^k\,b\,v_2.$$

$A$ 乘多少次都只是在两个方向上各自乘一个数。$0.7^k$ 很快趋于 $0$，所以不管开始怎么分布，最后都趋向 $v_1$ 的方向：城区与郊区人口之比为 $2:1$。

这就是对角化的想法：换一组由特征向量组成的基，矩阵就变成对角矩阵，而对角矩阵的幂、多项式都可以逐个对角元素去算。剩下的问题是，什么样的矩阵找得到这样一组基。

# 讲解

## 相似

设 $A$、$B$ 是 $n$ 阶矩阵。若存在可逆矩阵 $P$ 使

$$B=P^{-1}AP,$$

则称 $A$ 与 $B$ **相似**，记作 $A\sim B$。相似是等价关系（自反、对称、传递）。从线性映射的观点看，相似的矩阵是同一个线性变换在不同基下的矩阵，$P$ 是基变换矩阵。

既然是同一个变换，凡是属于变换本身的量都相同。相似矩阵有相同的：

- 特征多项式，从而有相同的特征值（连同代数重数）、迹、行列式；
- 秩；
- 每个特征值的几何重数（若 $Av=\lambda v$，则 $B(P^{-1}v)=\lambda P^{-1}v$，$v\mapsto P^{-1}v$ 把 $A$ 的特征子空间一一对应到 $B$ 的特征子空间）。

特征向量本身不是相似不变量，它从 $v$ 变成了 $P^{-1}v$。另外，这些不变量相同**不能**反推相似：$I=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ 与 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 的特征多项式都是 $(\lambda-1)^2$，但与 $I$ 相似的矩阵只有 $P^{-1}IP=I$ 自己。

## 可对角化

若 $A$ 相似于某个对角矩阵，即存在可逆矩阵 $P$ 使 $P^{-1}AP=D=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$，则称 $A$ **可对角化**。

把 $P^{-1}AP=D$ 写成 $AP=PD$，并把 $P$ 按列写成 $(p_1,\dots,p_n)$。比较两边的第 $i$ 列：

$$Ap_i=\lambda_ip_i\qquad(i=1,\dots,n).$$

所以 $P$ 的各列是 $A$ 的特征向量，$D$ 的对角元是对应的特征值；$P$ 可逆等价于这些列线性无关。于是：

**定理 1.** $n$ 阶矩阵 $A$ 在域 $\F$ 上可对角化，当且仅当 $A$ 有 $n$ 个线性无关的特征向量（即 $\F^n$ 有一组由 $A$ 的特征向量组成的基）。

不同特征值的特征向量线性无关，所以把各个特征子空间的基合在一起仍然线性无关。能凑出的线性无关特征向量的最大个数，就是各特征值几何重数之和。由此得到便于检验的判别法：

**定理 2.** 设 $A$ 的互不相同的特征值为 $\lambda_1,\dots,\lambda_s$，则下列条件等价：

1. $A$ 在 $\F$ 上可对角化；
2. 几何重数之和 $g(\lambda_1)+\cdots+g(\lambda_s)=n$；
3. 特征多项式在 $\F$ 上能分解成一次因式的乘积，并且每个特征值的几何重数等于代数重数。

（2 与 3 等价是因为 $g(\lambda_i)\le a(\lambda_i)$ 且 $\sum a(\lambda_i)\le n$，要想几何重数之和达到 $n$，只能处处取等号。）

**推论.** 若 $A$ 有 $n$ 个互不相同的特征值，则 $A$ 可对角化。这是充分条件，不是必要条件：单位矩阵只有一个特征值，却已经是对角矩阵。

## 对角化的步骤

1. 求特征多项式和全部特征值。
2. 对每个特征值 $\lambda_i$ 解 $(A-\lambda_iI)x=0$，求出特征子空间的一组基。
3. 如果得到的特征向量总共不足 $n$ 个，$A$ 不可对角化；如果恰有 $n$ 个，把它们作为列排成 $P$，把对应的特征值按同样的顺序排成 $D$，则 $P^{-1}AP=D$。

$P$ 不唯一（特征向量可以换倍数、换顺序），但 $D$ 的对角元除了顺序以外是确定的。

## 矩阵的幂

若 $A=PDP^{-1}$，则

$$A^k=(PDP^{-1})(PDP^{-1})\cdots(PDP^{-1})=PD^kP^{-1},\qquad D^k=\operatorname{diag}(\lambda_1^k,\dots,\lambda_n^k),$$

中间的 $P^{-1}P$ 全部消掉。同理，对任何多项式 $f$ 有 $f(A)=P\,f(D)\,P^{-1}$，其中 $f(D)=\operatorname{diag}(f(\lambda_1),\dots,f(\lambda_n))$。递推数列、马尔可夫链、线性微分方程组的求解，用的都是这个公式。

## Cayley–Hamilton 定理

**定理 3（Cayley–Hamilton）.** 设 $A$ 是任意 $n$ 阶矩阵，$p_A(\lambda)=\det(\lambda I-A)$ 是它的特征多项式，则

$$p_A(A)=O.$$

也就是说，把特征多项式里的 $\lambda^k$ 换成 $A^k$、常数项 $c_0$ 换成 $c_0I$，得到的是零矩阵。

**可对角化的情形**一眼可见：$p_A(A)=P\,p_A(D)\,P^{-1}$，而 $p_A(D)$ 的对角元是 $p_A(\lambda_i)=0$。

**一般情形的证明梗概。** 记 $p_A(\lambda)=\lambda^n+c_{n-1}\lambda^{n-1}+\cdots+c_0$。$\lambda I-A$ 的伴随矩阵的元素是 $\lambda$ 的次数不超过 $n-1$ 的多项式，可以写成 $B_{n-1}\lambda^{n-1}+\cdots+B_1\lambda+B_0$，其中 $B_i$ 是常数矩阵。由伴随矩阵的基本性质，

$$(\lambda I-A)(B_{n-1}\lambda^{n-1}+\cdots+B_0)=p_A(\lambda)\,I.$$

比较两边 $\lambda^k$ 的系数：$B_{n-1}=I$；$B_{k-1}-AB_k=c_kI$（$1\le k\le n-1$）；$-AB_0=c_0I$。把 $\lambda^k$ 对应的等式左乘 $A^k$ 后全部相加，左边逐项抵消得 $O$，右边恰好是 $A^n+c_{n-1}A^{n-1}+\cdots+c_0I=p_A(A)$。

这个定理不要求 $A$ 可对角化。它有两个直接用途：

- **降次。** $A^n$ 可以用 $I,A,\dots,A^{n-1}$ 线性表示，于是 $A$ 的任何高次幂、任何多项式都能化成次数不超过 $n-1$ 的多项式。二阶时就是 $A^2=\operatorname{tr}(A)A-\det(A)I$。
- **求逆。** 若 $A$ 可逆，则 $c_0=(-1)^n\det A\ne0$，由 $p_A(A)=O$ 可解出 $A^{-1}=-\dfrac1{c_0}\left(A^{n-1}+c_{n-1}A^{n-2}+\cdots+c_1I\right)$，即 $A^{-1}$ 是 $A$ 的多项式。

# 例题

## 例 1：对角化与矩阵的幂

对直觉部分的矩阵 $A=\begin{pmatrix}0.9&0.2\\0.1&0.8\end{pmatrix}$，求可逆矩阵 $P$ 使 $P^{-1}AP$ 为对角矩阵，求 $A^n$，并求 $n\to\infty$ 时 $A^n$ 的极限。

### 解

**求特征值。** $\operatorname{tr}(A)=1.7$，$\det A=0.72-0.02=0.7$，$p_A(\lambda)=\lambda^2-1.7\lambda+0.7=(\lambda-1)(\lambda-0.7)$。特征值 $\lambda_1=1$，$\lambda_2=0.7$，互不相同，所以 $A$ 可对角化。

**求特征向量。** $A-I=\begin{pmatrix}-0.1&0.2\\0.1&-0.2\end{pmatrix}$，解得 $v_1=(2,1)^{\mathrm T}$。$A-0.7I=\begin{pmatrix}0.2&0.2\\0.1&0.1\end{pmatrix}$，解得 $v_2=(1,-1)^{\mathrm T}$。

**写出 $P$、$D$。**

$$P=\begin{pmatrix}2&1\\1&-1\end{pmatrix},\quad D=\begin{pmatrix}1&0\\0&0.7\end{pmatrix},\quad P^{-1}=\frac13\begin{pmatrix}1&1\\1&-2\end{pmatrix},\quad P^{-1}AP=D.$$

**求幂。**

$$A^n=PD^nP^{-1}=\frac13\begin{pmatrix}2&1\\1&-1\end{pmatrix}\begin{pmatrix}1&0\\0&0.7^n\end{pmatrix}\begin{pmatrix}1&1\\1&-2\end{pmatrix}=\frac13\begin{pmatrix}2+0.7^n&2-2\cdot0.7^n\\1-0.7^n&1+2\cdot0.7^n\end{pmatrix}.$$

检验：$n=1$ 时右边是 $\frac13\begin{pmatrix}2.7&0.6\\0.3&2.4\end{pmatrix}=A$，$n=0$ 时是 $I$，都对。

**求极限。** $0.7^n\to0$，所以 $A^n\to\dfrac13\begin{pmatrix}2&2\\1&1\end{pmatrix}$。对任何满足 $c_0+s_0=1$ 的初始分布，$A^nx_0\to\left(\frac23,\frac13\right)^{\mathrm T}$：长期来看三分之二的人住在城区，与初始分布无关。

## 例 2：含参数的可对角化判定

设 $A=\begin{pmatrix}1&a&1\\0&1&0\\0&0&2\end{pmatrix}$。$a$ 取何值时 $A$ 可对角化？可对角化时求出 $P$ 和对角矩阵。

### 解

$A$ 是上三角矩阵，特征值为 $1$（代数重数 $2$）和 $2$（代数重数 $1$）。特征值 $2$ 的几何重数夹在 $1$ 和代数重数 $1$ 之间，必为 $1$，没有问题。关键是看特征值 $1$ 的几何重数是否等于 $2$。

$$A-I=\begin{pmatrix}0&a&1\\0&0&0\\0&0&1\end{pmatrix}.$$

当 $a\ne0$ 时，第一、三行线性无关，秩为 $2$，$g(1)=3-2=1<2$，$A$ 不可对角化。当 $a=0$ 时秩为 $1$，$g(1)=2$，$A$ 可对角化。

所以 $A$ 可对角化当且仅当 $a=0$。此时：

- $\lambda=1$：$(A-I)x=0$ 即 $x_3=0$，取 $p_1=(1,0,0)^{\mathrm T}$，$p_2=(0,1,0)^{\mathrm T}$；
- $\lambda=2$：$A-2I=\begin{pmatrix}-1&0&1\\0&-1&0\\0&0&0\end{pmatrix}$，解得 $x_1=x_3$，$x_2=0$，取 $p_3=(1,0,1)^{\mathrm T}$。

$$P=\begin{pmatrix}1&0&1\\0&1&0\\0&0&1\end{pmatrix},\qquad P^{-1}AP=\operatorname{diag}(1,1,2).$$

这个例子说明：有重特征值时，能否对角化不能只看特征多项式，必须逐个检查几何重数。

## 例 3：用 Cayley–Hamilton 定理求逆和高次幂

设 $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$。用 Cayley–Hamilton 定理求 $A^{-1}$ 和 $A^3$。

### 解

$\operatorname{tr}(A)=5$，$\det A=-2$，特征多项式为 $\lambda^2-5\lambda-2$，所以

$$A^2-5A-2I=O.$$

**求逆。** 改写成 $A(A-5I)=2I$，于是

$$A^{-1}=\frac12(A-5I)=\frac12\begin{pmatrix}-4&2\\3&-1\end{pmatrix}=\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}.$$

**求 $A^3$。** 由 $A^2=5A+2I$，

$$A^3=A\cdot A^2=5A^2+2A=5(5A+2I)+2A=27A+10I=\begin{pmatrix}37&54\\81&118\end{pmatrix}.$$

检验：直接计算 $A^2=\begin{pmatrix}7&10\\15&22\end{pmatrix}$，$A^3=A^2A=\begin{pmatrix}37&54\\81&118\end{pmatrix}$，一致。

# 易错点

- 以为特征多项式（或特征值）相同的矩阵就相似。$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 与单位矩阵的特征值都是 $1,1$，但不相似。特征多项式相同只是相似的必要条件。
- 把“有 $n$ 个不同特征值”当成可对角化的充要条件。它只是充分条件；有重特征值时要检查每个特征值的几何重数是否等于代数重数。
- 混淆“可逆”与“可对角化”。两者互不蕴含：$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 可逆但不可对角化，零矩阵可对角化但不可逆。
- $P$ 的列与 $D$ 的对角元顺序不对应，或者把 $A=PDP^{-1}$ 写成 $A=P^{-1}DP$。$P$ 的第 $i$ 列必须是属于 $D$ 的第 $i$ 个对角元的特征向量。
- 这样“证明”Cayley–Hamilton 定理：把 $\lambda=A$ 代入 $\det(\lambda I-A)$ 得 $\det(A-A)=0$。这是错的：$p_A(A)$ 是一个矩阵，$\det(O)$ 是一个数，两者不是一回事；代入必须在行列式展开成多项式之后进行。

# 题库

## [tf] 难度1
可逆矩阵一定可对角化。

= 错

### 解析
$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 的行列式是 $1$，可逆；但它唯一的特征值 $1$ 的几何重数是 $1$，只有一个方向的特征向量，不可对角化。可逆只说明 $0$ 不是特征值，与特征向量够不够没有关系。

## [choice] 难度1
设矩阵 $A$ 与 $B$ 相似，下列各项中**不一定**相同的是

- ( ) 行列式
- ( ) 迹
- ( ) 特征值
- (x) 特征向量

### 解析
相似矩阵有相同的特征多项式，所以特征值、迹、行列式都相同。但若 $B=P^{-1}AP$ 且 $Av=\lambda v$，则 $B$ 的对应特征向量是 $P^{-1}v$，一般不等于 $v$。

## [choice] 难度2
下列矩阵中，在复数域上**不可**对角化的是

- ( ) $\begin{pmatrix}1&1\\0&2\end{pmatrix}$
- (x) $\begin{pmatrix}1&1\\0&1\end{pmatrix}$
- ( ) $\begin{pmatrix}0&1\\1&0\end{pmatrix}$
- ( ) $\begin{pmatrix}2&0\\0&2\end{pmatrix}$

### 解析
$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 的特征值 $1$ 的代数重数是 $2$，而 $A-I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 的秩是 $1$，几何重数只有 $1$。其余三个：$\begin{pmatrix}1&1\\0&2\end{pmatrix}$ 有两个不同的特征值 $1,2$；$\begin{pmatrix}0&1\\1&0\end{pmatrix}$ 有两个不同的特征值 $\pm1$；$\begin{pmatrix}2&0\\0&2\end{pmatrix}$ 本身就是对角矩阵。

## [fill] 难度2
设 $A=\begin{pmatrix}2&1\\1&3\end{pmatrix}$。由 Cayley–Hamilton 定理，$A^2-5A+cI=O$，其中常数 $c=$ ____

= 5

### 解析
二阶矩阵的特征多项式是 $\lambda^2-\operatorname{tr}(A)\lambda+\det A$。这里 $\operatorname{tr}(A)=5$，$\det A=6-1=5$，所以 $A^2-5A+5I=O$，$c=5$。

## [multi] 难度3
设 $A$ 是 $n$ 阶复矩阵。下列条件中，能保证 $A$ 可对角化的有

- (x) $A$ 有 $n$ 个互不相同的特征值
- (x) $A$ 有 $n$ 个线性无关的特征向量
- (x) $A$ 的每个特征值的几何重数都等于代数重数
- ( ) $A$ 可逆

### 解析
“有 $n$ 个线性无关的特征向量”就是可对角化的定义的等价说法。$n$ 个不同特征值各取一个特征向量，它们线性无关，所以可对角化。复数域上特征多项式总能分解成一次因式，代数重数之和为 $n$，几何重数处处等于代数重数时几何重数之和也是 $n$，可对角化。可逆与可对角化无关，$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 是反例。

## [choice] 难度3
实矩阵 $A=\begin{pmatrix}1&1\\a&1\end{pmatrix}$ 在**实数域**上可对角化，当且仅当

- (x) $a>0$
- ( ) $a\ge0$
- ( ) $a\ne0$
- ( ) $a$ 为任意实数

### 解析
$p_A(\lambda)=(\lambda-1)^2-a$。$a>0$ 时有两个不同的实特征值 $1\pm\sqrt a$，可对角化。$a=0$ 时 $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$，特征值 $1$ 的几何重数为 $1$，不可对角化。$a<0$ 时没有实特征值，在实数域上不可对角化（在复数域上可以，所以如果题目问的是复数域，答案才是 $a\ne0$）。

## [fill] 难度3
设 $A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$，则 $A^5$ 的第一行第二列的元素是 ____

= 242

### 解析
特征值为 $1$、$3$，对应特征向量 $(1,0)^{\mathrm T}$、$(1,1)^{\mathrm T}$。取 $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$，$P^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$，则

$$A^n=P\begin{pmatrix}1&0\\0&3^n\end{pmatrix}P^{-1}=\begin{pmatrix}1&3^n-1\\0&3^n\end{pmatrix}.$$

$n=5$ 时右上角是 $3^5-1=242$。可以用 $n=1,2$ 检验公式：$A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$，$A^2=\begin{pmatrix}1&8\\0&9\end{pmatrix}$。

## [tf] 难度3
设 $A$ 是 $2$ 阶实矩阵且 $\det A<0$，则 $A$ 在实数域上可对角化。

= 对

### 解析
$p_A(\lambda)=\lambda^2-\operatorname{tr}(A)\lambda+\det A$ 的判别式是 $\operatorname{tr}(A)^2-4\det A$。$\det A<0$ 时判别式为正，$A$ 有两个不同的实特征值（一正一负，因为乘积为负），所以在实数域上可对角化。

## [tf] 难度3
若 $A^2$ 可对角化，则 $A$ 也可对角化。

= 错

### 解析
取 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，则 $A^2=O$ 是对角矩阵，但 $A$ 的特征值 $0$ 的几何重数是 $1$，不可对角化。反过来的命题是对的：若 $A=PDP^{-1}$，则 $A^2=PD^2P^{-1}$。

## [choice] 难度4
设 $A$ 是 $2$ 阶矩阵，$\operatorname{tr}(A)=3$，$\det A=2$。则 $A^4$ 等于

- (x) $15A-14I$
- ( ) $15A+14I$
- ( ) $7A-6I$
- ( ) $16A-15I$

### 解析
由 Cayley–Hamilton 定理，$A^2=3A-2I$。逐步降次：$A^3=3A^2-2A=3(3A-2I)-2A=7A-6I$，$A^4=7A^2-6A=7(3A-2I)-6A=15A-14I$。可以用特征值检验：$A$ 的特征值是 $1$ 和 $2$，$15\lambda-14$ 在这两点的值是 $1$ 和 $16$，正好是 $1^4$ 和 $2^4$。$7A-6I$ 是 $A^3$；$16A-15I$ 在 $\lambda=2$ 处取 $17\ne16$。

## [open] 难度4
设 $n$ 阶矩阵 $A$ 满足 $A^2=A$。证明 $A$ 可对角化。

### 解析
对任意 $v\in\F^n$，写

$$v=Av+(v-Av).$$

记 $u=Av$，$w=v-Av$。则 $Au=A^2v=Av=u$，所以 $u\in E_1=\ker(A-I)$；$Aw=Av-A^2v=0$，所以 $w\in E_0=\ker A$。这说明 $\F^n=E_1+E_0$。

取 $E_1$ 的一组基 $u_1,\dots,u_r$ 和 $E_0$ 的一组基 $w_1,\dots,w_s$（其中一个空间为零时相应的那组基为空）。它们合起来张成 $\F^n$。再证线性无关：若 $\sum a_iu_i+\sum b_jw_j=0$，两边用 $A$ 作用得 $\sum a_iu_i=0$，故 $a_i$ 全为 $0$，进而 $b_j$ 全为 $0$。

于是这 $r+s=n$ 个向量是 $\F^n$ 的一组基，并且全是 $A$ 的特征向量（特征值为 $1$ 或 $0$）。所以 $A$ 可对角化，且相似于 $\operatorname{diag}(1,\dots,1,0,\dots,0)$，其中 $1$ 的个数是 $r=\operatorname{rank}A$。

## [open] 难度4
斐波那契数列由 $F_0=0$，$F_1=1$，$F_{n+1}=F_n+F_{n-1}$ 定义。用矩阵对角化的方法证明

$$F_n=\frac{\varphi^n-\psi^n}{\sqrt5},\qquad \varphi=\frac{1+\sqrt5}{2},\ \psi=\frac{1-\sqrt5}{2}.$$

### 解析
递推关系可以写成

$$\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=A\begin{pmatrix}F_n\\F_{n-1}\end{pmatrix},\qquad A=\begin{pmatrix}1&1\\1&0\end{pmatrix},$$

所以 $\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=A^n\begin{pmatrix}1\\0\end{pmatrix}$。

$A$ 的特征多项式是 $\lambda^2-\lambda-1$，两个根正是 $\varphi$ 和 $\psi$，它们满足 $\lambda^2=\lambda+1$。对这样的 $\lambda$，

$$A\begin{pmatrix}\lambda\\1\end{pmatrix}=\begin{pmatrix}\lambda+1\\\lambda\end{pmatrix}=\begin{pmatrix}\lambda^2\\\lambda\end{pmatrix}=\lambda\begin{pmatrix}\lambda\\1\end{pmatrix},$$

所以 $v_1=(\varphi,1)^{\mathrm T}$、$v_2=(\psi,1)^{\mathrm T}$ 分别是属于 $\varphi$、$\psi$ 的特征向量。

把初始向量用特征向量表示。因为 $\varphi-\psi=\sqrt5$，

$$\begin{pmatrix}1\\0\end{pmatrix}=\frac1{\sqrt5}(v_1-v_2).$$

于是

$$A^n\begin{pmatrix}1\\0\end{pmatrix}=\frac1{\sqrt5}\left(\varphi^nv_1-\psi^nv_2\right).$$

比较第二个分量，得 $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$。这里没有显式写出 $P$ 和 $P^{-1}$，但“把向量按特征向量分解，再在每个方向上乘 $\lambda^n$”与 $A^n=PD^nP^{-1}$ 是同一件事。

## [open] 难度5
设 $n$ 阶矩阵 $A$ 有 $n$ 个互不相同的特征值，矩阵 $B$ 满足 $AB=BA$。证明：存在可逆矩阵 $P$，使 $P^{-1}AP$ 与 $P^{-1}BP$ 同时为对角矩阵。

### 解析
设 $A$ 的特征值为 $\lambda_1,\dots,\lambda_n$，互不相同，$v_i$ 是属于 $\lambda_i$ 的特征向量。$v_1,\dots,v_n$ 线性无关，令 $P=(v_1,\dots,v_n)$，则 $P^{-1}AP=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$。

由于 $n$ 个特征值各占至少一维、几何重数之和不超过 $n$，每个特征子空间 $E_{\lambda_i}$ 恰好是一维的，$E_{\lambda_i}=\{cv_i\}$。

现在看 $Bv_i$。由 $AB=BA$，

$$A(Bv_i)=B(Av_i)=\lambda_iBv_i,$$

所以 $Bv_i\in E_{\lambda_i}$，从而存在数 $\mu_i$ 使 $Bv_i=\mu_iv_i$（$Bv_i=0$ 时取 $\mu_i=0$）。这说明每个 $v_i$ 同时也是 $B$ 的特征向量，于是

$$BP=(\mu_1v_1,\dots,\mu_nv_n)=P\operatorname{diag}(\mu_1,\dots,\mu_n),$$

即 $P^{-1}BP=\operatorname{diag}(\mu_1,\dots,\mu_n)$。同一个 $P$ 把 $A$、$B$ 同时对角化。

证明中用到“特征子空间是一维的”，这正是“特征值互不相同”这个条件起作用的地方；没有这个条件时结论需要另外的假设（例如 $B$ 本身可对角化）和更细的论证。
