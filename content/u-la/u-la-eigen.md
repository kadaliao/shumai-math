---
id: u-la-eigen
summary: 特征向量是被线性变换只伸缩不改方向的向量；用特征多项式求特征值，并区分代数重数与几何重数。
---

# 直觉

一个线性变换作用在平面上，绝大多数向量都会被“又拉又转”。取 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$：向量 $x=(1,0)^{\mathrm T}$ 被送到 $Ax=(2,1)^{\mathrm T}$，方向变了。但有些向量很特别：$v=(1,1)^{\mathrm T}$ 被送到 $(3,3)^{\mathrm T}=3v$，只是被拉长到 $3$ 倍；$w=(1,-1)^{\mathrm T}$ 被送到 $(1,-1)^{\mathrm T}=w$，原地不动。

```geo
点: O(0,0) p(1,0) q(2,1) r(1,1) s(3,3)
箭头: O-p O-q O-r O-s
文字: (1.1,-0.3) x
文字: (2.4,0.8) Ax
文字: (0.5,1.1) v
文字: (2.2,3.2) Av = 3v
```

沿着这两个特殊方向看，$A$ 的作用简单到只剩“乘一个数”。如果改用 $v,w$ 作基，任何向量 $x=av+bw$ 的像就是 $Ax=3av+bw$，连 $A^{100}x=3^{100}av+bw$ 都能直接写出来。一个看起来搅在一起的变换，被拆成了几个互不干扰的一维伸缩。

找出这样的方向（特征向量）和对应的伸缩倍数（特征值），就是这一节要做的事。对角化、线性微分方程组、振动的固有频率、马尔可夫链的稳态，都从这里出发。

# 讲解

## 定义

设 $V$ 是域 $\F$（可以先想成 $\R$ 或 $\C$）上的向量空间，$T:V\to V$ 是线性变换。若存在**非零**向量 $v\in V$ 和数 $\lambda\in\F$，使

$$Tv=\lambda v,$$

则称 $\lambda$ 是 $T$ 的一个**特征值**，$v$ 是属于 $\lambda$ 的一个**特征向量**。对 $n$ 阶矩阵 $A$，把它看成 $\F^n$ 上的线性变换 $x\mapsto Ax$，定义相同：$Av=\lambda v$ 且 $v\ne0$。

两点说明：

- 必须要求 $v\ne0$。否则 $A0=\lambda0$ 对任何 $\lambda$ 都成立，定义就没有内容了。
- 特征值本身可以是 $0$：$0$ 是 $A$ 的特征值，当且仅当 $Av=0$ 有非零解，即 $A$ 不可逆。

对固定的特征值 $\lambda$，集合

$$E_\lambda=\{v\in\F^n:Av=\lambda v\}=\ker(A-\lambda I)$$

是一个子空间，称为 $\lambda$ 的**特征子空间**（$I$ 表示单位矩阵）。它由属于 $\lambda$ 的全部特征向量再添上零向量组成。所以特征向量从不唯一：它的任何非零倍数、同一特征子空间里任何非零的线性组合，都还是特征向量。

## 特征多项式

$Av=\lambda v$ 可以改写成 $(\lambda I-A)v=0$。这个齐次线性方程组有非零解，当且仅当系数矩阵不可逆，即

$$\det(\lambda I-A)=0.$$

把 $\lambda$ 看成未知量，$p_A(\lambda)=\det(\lambda I-A)$ 是一个 $n$ 次首一多项式，称为 $A$ 的**特征多项式**。于是：

> $\lambda\in\F$ 是 $A$ 的特征值 $\iff$ $\lambda$ 是 $p_A$ 在 $\F$ 中的根。

展开行列式时，只有主对角线元素的乘积 $(\lambda-a_{11})\cdots(\lambda-a_{nn})$ 能贡献 $\lambda^n$ 和 $\lambda^{n-1}$ 项；常数项是 $p_A(0)=\det(-A)$。因此

$$p_A(\lambda)=\lambda^n-\operatorname{tr}(A)\,\lambda^{n-1}+\cdots+(-1)^n\det A,$$

其中 $\operatorname{tr}(A)=a_{11}+\cdots+a_{nn}$ 是 $A$ 的迹。二阶矩阵时就是 $\lambda^2-\operatorname{tr}(A)\lambda+\det A$。

在 $\C$ 上，$p_A$ 恰有 $n$ 个根（计重数）$\lambda_1,\dots,\lambda_n$，由 $p_A(\lambda)=(\lambda-\lambda_1)\cdots(\lambda-\lambda_n)$ 比较系数得

$$\lambda_1+\cdots+\lambda_n=\operatorname{tr}(A),\qquad \lambda_1\cdots\lambda_n=\det A.$$

这两个等式是检查计算的好工具。

**特征值与基的选取无关。** 同一个线性变换在两组基下的矩阵 $A$、$B$ 满足 $B=P^{-1}AP$，而

$$\det(\lambda I-P^{-1}AP)=\det\bigl(P^{-1}(\lambda I-A)P\bigr)=\det(\lambda I-A).$$

所以可以谈论线性变换 $T$ 的特征多项式，不必指明用的是哪组基。

**域很重要。** 旋转 $90^\circ$ 的矩阵 $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ 的特征多项式是 $\lambda^2+1$，在 $\R$ 中没有根，所以在 $\R$ 上没有特征值（平面上没有哪个方向在旋转 $90^\circ$ 后保持不变）；在 $\C$ 上它有特征值 $\pm i$。

## 计算步骤

1. 写出 $p_A(\lambda)=\det(\lambda I-A)$，求出它的全部根。
2. 对每个根 $\lambda_0$，解齐次方程组 $(A-\lambda_0I)x=0$，它的基础解系就是 $E_{\lambda_0}$ 的一组基。

注意不能先对 $A$ 做行变换再求特征值：行变换保持方程组 $Ax=0$ 的解，但会改变特征值。

## 代数重数与几何重数

对特征值 $\lambda_0$ 有两种“重数”：

- **代数重数** $a(\lambda_0)$：$\lambda_0$ 作为 $p_A$ 的根的重数；
- **几何重数** $g(\lambda_0)=\dim E_{\lambda_0}=n-\operatorname{rank}(A-\lambda_0I)$：属于 $\lambda_0$ 的线性无关特征向量的最大个数。

**定理.** 对每个特征值 $\lambda_0$，有 $1\le g(\lambda_0)\le a(\lambda_0)$。

证明思路：记 $g=g(\lambda_0)$，取 $E_{\lambda_0}$ 的一组基 $v_1,\dots,v_g$，扩充成 $\F^n$ 的基。在这组基下，变换的矩阵形如

$$\begin{pmatrix}\lambda_0I_g&*\\0&C\end{pmatrix},$$

因为前 $g$ 个基向量都被乘以 $\lambda_0$。它的特征多项式是 $(\lambda-\lambda_0)^g\,p_C(\lambda)$，而特征多项式与基无关，所以 $(\lambda-\lambda_0)^g$ 整除 $p_A$，即 $g\le a(\lambda_0)$。

两者可以不相等。$A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ 的特征多项式是 $(\lambda-2)^2$，所以 $a(2)=2$；但 $A-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 的秩是 $1$，$g(2)=1$，只有 $(1,0)^{\mathrm T}$ 这一个方向的特征向量。几何重数“不够”的矩阵正是下一节里不能对角化的矩阵。

## 不同特征值的特征向量线性无关

**定理.** 设 $\lambda_1,\dots,\lambda_k$ 是 $A$ 的互不相同的特征值，$v_i$ 是属于 $\lambda_i$ 的特征向量，则 $v_1,\dots,v_k$ 线性无关。

证明：对 $k$ 归纳。$k=1$ 时 $v_1\ne0$，成立。设 $c_1v_1+\cdots+c_kv_k=0$。两边用 $A$ 作用，得 $c_1\lambda_1v_1+\cdots+c_k\lambda_kv_k=0$；原式两边乘 $\lambda_k$，得 $c_1\lambda_kv_1+\cdots+c_k\lambda_kv_k=0$。相减：

$$c_1(\lambda_1-\lambda_k)v_1+\cdots+c_{k-1}(\lambda_{k-1}-\lambda_k)v_{k-1}=0.$$

由归纳假设 $c_i(\lambda_i-\lambda_k)=0$，而 $\lambda_i\ne\lambda_k$，故 $c_1=\cdots=c_{k-1}=0$，代回得 $c_kv_k=0$，$c_k=0$。

特别地，$n$ 阶矩阵至多有 $n$ 个不同的特征值；若恰有 $n$ 个，对应的特征向量就构成 $\F^n$ 的一组基。

## 常用性质

设 $Av=\lambda v$，$v\ne0$。

| 矩阵 | 特征值 | 特征向量 |
| --- | --- | --- |
| $A^k$（$k$ 为正整数） | $\lambda^k$ | $v$ |
| $f(A)$（$f$ 为多项式） | $f(\lambda)$ | $v$ |
| $A^{-1}$（$A$ 可逆，此时 $\lambda\ne0$） | $\lambda^{-1}$ | $v$ |
| $A^{\mathrm T}$ | $\lambda$ | 一般不再是 $v$ |

- 上（下）三角矩阵的特征值就是对角线元素，因为 $\det(\lambda I-A)=\prod(\lambda-a_{ii})$。
- $A$ 与 $A^{\mathrm T}$ 的特征多项式相同：$\det(\lambda I-A^{\mathrm T})=\det\bigl((\lambda I-A)^{\mathrm T}\bigr)=\det(\lambda I-A)$。
- 一般来说，$A+B$、$AB$ 的特征值不能由 $A$、$B$ 各自的特征值算出来。

# 例题

## 例 1：二阶矩阵的特征值与特征向量

求 $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$ 的全部特征值和特征向量。

### 解

**第一步，求特征多项式。** $\operatorname{tr}(A)=7$，$\det A=12-2=10$，所以

$$p_A(\lambda)=\lambda^2-7\lambda+10=(\lambda-2)(\lambda-5),$$

特征值为 $\lambda_1=2$，$\lambda_2=5$。

**第二步，对每个特征值解齐次方程组。**

$\lambda=2$：$A-2I=\begin{pmatrix}2&1\\2&1\end{pmatrix}$，方程是 $2x_1+x_2=0$，取 $v_1=(1,-2)^{\mathrm T}$。属于 $2$ 的全部特征向量是 $cv_1$（$c\ne0$）。

$\lambda=5$：$A-5I=\begin{pmatrix}-1&1\\2&-2\end{pmatrix}$，方程是 $x_1=x_2$，取 $v_2=(1,1)^{\mathrm T}$。属于 $5$ 的全部特征向量是 $cv_2$（$c\ne0$）。

**第三步，检验。** $Av_1=(4-2,\,2-6)^{\mathrm T}=(2,-4)^{\mathrm T}=2v_1$，$Av_2=(5,5)^{\mathrm T}=5v_2$，都对。

## 例 2：比较代数重数与几何重数

求 $A=\begin{pmatrix}3&1&-1\\0&2&0\\1&1&1\end{pmatrix}$ 的特征值，以及每个特征值的代数重数和几何重数。

### 解

第二行只有一个非零元素，把行列式按第二行展开：

$$p_A(\lambda)=\begin{vmatrix}\lambda-3&-1&1\\0&\lambda-2&0\\-1&-1&\lambda-1\end{vmatrix}=(\lambda-2)\begin{vmatrix}\lambda-3&1\\-1&\lambda-1\end{vmatrix}=(\lambda-2)(\lambda^2-4\lambda+4)=(\lambda-2)^3.$$

唯一的特征值是 $2$，代数重数 $a(2)=3$。（检验：$\operatorname{tr}(A)=6=2+2+2$。）

再看特征子空间：

$$A-2I=\begin{pmatrix}1&1&-1\\0&0&0\\1&1&-1\end{pmatrix},$$

秩为 $1$，所以 $g(2)=3-1=2$。方程 $x_1+x_2-x_3=0$ 的一个基础解系是 $(1,0,1)^{\mathrm T}$、$(-1,1,0)^{\mathrm T}$，它们张成 $E_2$。

结论：$a(2)=3$，$g(2)=2$。$A$ 只有两个线性无关的特征向量，凑不成 $\R^3$ 的一组基。

## 例 3：由矩阵方程限制特征值

设方阵 $A$ 满足 $A^2=A$。证明 $A$ 的特征值只可能是 $0$ 或 $1$，并举例说明两者都可能出现。

### 解

设 $Av=\lambda v$，$v\ne0$。则 $A^2v=A(\lambda v)=\lambda^2v$。由 $A^2=A$ 得 $\lambda^2v=\lambda v$，即 $(\lambda^2-\lambda)v=0$。因为 $v\ne0$，所以 $\lambda^2-\lambda=0$，$\lambda=0$ 或 $1$。

例如 $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ 满足 $A^2=A$，它的特征值是 $1$ 和 $0$。而 $A=I$ 只有特征值 $1$，$A=0$ 只有特征值 $0$。所以这个结论说的是“只可能”，不是“都出现”。

同样的推理适用于任何多项式关系：若 $f(A)=0$，则 $A$ 的每个特征值都是 $f$ 的根。

# 易错点

- 把零向量当成特征向量。特征向量按定义非零；但特征**值**可以是 $0$，它恰好对应 $A$ 不可逆。
- 先把 $A$ 用初等行变换化简，再去求特征值。行变换会改变特征值，例如 $\begin{pmatrix}1&1\\1&1\end{pmatrix}$ 的特征值是 $0,2$，化成 $\begin{pmatrix}1&1\\0&0\end{pmatrix}$ 后变成 $0,1$。
- 以为代数重数是几，就有几个线性无关的特征向量。$\begin{pmatrix}2&1\\0&2\end{pmatrix}$ 的特征值 $2$ 是二重根，却只有一个方向的特征向量。
- 忽略所在的域。实矩阵可以没有实特征值（如旋转矩阵），题目问“实特征值”还是“复特征值”，答案可能不同。
- 以为 $A+B$ 的特征值是 $A$、$B$ 的特征值之和。只有当两者有公共的特征向量时，才能在这个向量上把特征值相加。

# 题库

## [choice] 难度1
矩阵 $A=\begin{pmatrix}1&2\\3&2\end{pmatrix}$ 的特征值是

- (x) $4$ 和 $-1$
- ( ) $1$ 和 $2$
- ( ) $-4$ 和 $1$
- ( ) $3$ 和 $-4$

### 解析
$\operatorname{tr}(A)=3$，$\det A=2-6=-4$，特征多项式为 $\lambda^2-3\lambda-4=(\lambda-4)(\lambda+1)$，特征值是 $4$ 和 $-1$。“$1$ 和 $2$”是把对角线元素当成特征值，这只对三角矩阵成立；“$-4$ 和 $1$”是把一次项的符号写反；“$3$ 和 $-4$”是迹和行列式，不是特征值。

## [tf] 难度1
若 $v$ 是矩阵 $A$ 的属于特征值 $\lambda$ 的特征向量，则 $3v$ 也是 $A$ 的属于 $\lambda$ 的特征向量。

= 对

### 解析
$A(3v)=3Av=3\lambda v=\lambda(3v)$，且 $3v\ne0$。特征向量的任何非零倍数仍是属于同一特征值的特征向量。

## [choice] 难度2
设 $A$ 是 $n$ 阶矩阵。“$0$ 是 $A$ 的特征值”等价于

- ( ) $\operatorname{tr}(A)=0$
- (x) $\det A=0$
- ( ) $A$ 是零矩阵
- ( ) $A$ 可逆

### 解析
$0$ 是特征值，就是 $Av=0$ 有非零解，也就是 $A$ 不可逆，即 $\det A=0$。迹为 $0$ 只说明特征值之和为 $0$，例如 $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ 的迹为 $0$，但特征值是 $\pm1$。零矩阵的特征值确实是 $0$，但反过来不对，$\begin{pmatrix}1&0\\0&0\end{pmatrix}$ 也有特征值 $0$。

## [fill] 难度2
矩阵 $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ 的特征值 $2$ 的几何重数是 ____

= 1

### 解析
$A-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 的秩是 $1$，所以特征子空间的维数是 $2-1=1$。它的代数重数是 $2$，但几何重数只有 $1$。

## [choice] 难度3
关于矩阵 $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ 的特征值，正确的说法是

- ( ) 特征值是 $0$（二重）
- ( ) 特征值是 $1$ 和 $-1$
- (x) 在 $\R$ 上没有特征值，在 $\C$ 上的特征值是 $i$ 和 $-i$
- ( ) 特征值是 $1$（二重）

### 解析
$p_A(\lambda)=\lambda^2+1$，没有实根，复根是 $\pm i$。$A$ 是旋转 $90^\circ$ 的矩阵，平面上没有被它保持方向的非零向量。把对角线元素 $0,0$ 当作特征值，或把 $\lambda^2+1$ 错写成 $\lambda^2-1$，会得到另外几个错误选项。

## [choice] 难度3
矩阵 $A=\begin{pmatrix}1&1&0\\0&1&0\\0&0&1\end{pmatrix}$ 的特征值 $1$ 的代数重数 $a$ 与几何重数 $g$ 分别是

- ( ) $a=3$，$g=3$
- (x) $a=3$，$g=2$
- ( ) $a=3$，$g=1$
- ( ) $a=2$，$g=1$

### 解析
$A$ 是上三角矩阵，$p_A(\lambda)=(\lambda-1)^3$，所以 $a=3$。$A-I$ 只有第一行第二列的元素是 $1$，其余为 $0$，秩为 $1$，于是 $g=3-1=2$。

## [multi] 难度3
设 $\lambda$ 是可逆矩阵 $A$ 的特征值，$v$ 是属于 $\lambda$ 的特征向量。下列结论一定成立的有

- (x) $\lambda\ne0$
- (x) $v$ 是 $A^{-1}$ 的属于特征值 $\lambda^{-1}$ 的特征向量
- (x) $v$ 是 $A^2+I$ 的属于特征值 $\lambda^2+1$ 的特征向量
- ( ) $v$ 是 $A^{\mathrm T}$ 的属于特征值 $\lambda$ 的特征向量

### 解析
若 $\lambda=0$，则 $Av=0$，与 $A$ 可逆矛盾。在 $Av=\lambda v$ 两边左乘 $A^{-1}$ 并除以 $\lambda$，得 $A^{-1}v=\lambda^{-1}v$。$(A^2+I)v=\lambda^2v+v=(\lambda^2+1)v$。关于 $A^{\mathrm T}$ 的那个结论不一定成立：$A^{\mathrm T}$ 与 $A$ 有相同的特征值，但特征向量一般不同，例如 $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ 的属于 $1$ 的特征向量是 $(1,0)^{\mathrm T}$，而 $A^{\mathrm T}(1,0)^{\mathrm T}=(1,1)^{\mathrm T}$，不是 $(1,0)^{\mathrm T}$ 的倍数。

## [tf] 难度3
设 $v_1$、$v_2$ 是矩阵 $A$ 的属于两个不同特征值的特征向量，则 $v_1+v_2$ 也是 $A$ 的特征向量。

= 错

### 解析
设 $Av_1=\lambda_1v_1$，$Av_2=\lambda_2v_2$，$\lambda_1\ne\lambda_2$。如果 $A(v_1+v_2)=\mu(v_1+v_2)$，就有 $(\lambda_1-\mu)v_1+(\lambda_2-\mu)v_2=0$。$v_1,v_2$ 线性无关，所以 $\lambda_1=\mu=\lambda_2$，矛盾。因此 $v_1+v_2$ 一定不是特征向量。只有属于同一个特征值的特征向量，它们的非零线性组合才仍是特征向量。

## [fill] 难度3
已知 $3$ 阶矩阵 $A$ 的迹为 $6$，行列式为 $6$，且 $1$ 是 $A$ 的一个特征值。则 $A$ 的最大特征值是 ____

= 3

### 解析
设另外两个特征值为 $\lambda_2,\lambda_3$。由特征值之和等于迹、之积等于行列式，$1+\lambda_2+\lambda_3=6$，$1\cdot\lambda_2\lambda_3=6$，即 $\lambda_2+\lambda_3=5$，$\lambda_2\lambda_3=6$。它们是 $t^2-5t+6=0$ 的两个根 $2$ 和 $3$。最大特征值是 $3$。

## [fill] 难度3
已知 $3$ 阶矩阵 $A$ 的特征值为 $1,\,-2,\,3$，则 $\det(A^2+A)=$ ____

= 48

### 解析
$A^2+A=A(A+I)$，所以 $\det(A^2+A)=\det A\cdot\det(A+I)$。$\det A=1\cdot(-2)\cdot3=-6$。$A+I$ 的特征值是 $\lambda+1$，即 $2,-1,4$，所以 $\det(A+I)=-8$。乘积为 $48$。也可以直接用“$A^2+A$ 的特征值是 $\lambda^2+\lambda$，即 $2,2,12$”，同样得到 $48$。

## [open] 难度4
设 $A$、$B$ 都是 $n$ 阶矩阵。证明：$AB$ 与 $BA$ 有相同的特征值。

### 解析
设 $\lambda$ 是 $AB$ 的特征值，$ABv=\lambda v$，$v\ne0$。分两种情况。

**$\lambda\ne0$。** 令 $w=Bv$。若 $w=0$，则 $\lambda v=A(Bv)=0$，与 $\lambda\ne0$、$v\ne0$ 矛盾，所以 $w\ne0$。又

$$BAw=B(ABv)=B(\lambda v)=\lambda Bv=\lambda w,$$

所以 $\lambda$ 是 $BA$ 的特征值，$w$ 是对应的特征向量。

**$\lambda=0$。** 此时 $AB$ 不可逆，$\det(AB)=0$。而 $\det(BA)=\det B\det A=\det(AB)=0$，所以 $BA$ 也不可逆，$0$ 也是 $BA$ 的特征值。

把 $A$、$B$ 的角色互换，同样可知 $BA$ 的每个特征值都是 $AB$ 的特征值。所以两者的特征值相同。

注意 $\lambda=0$ 的情形不能用第一种办法：这时 $Bv$ 可能就是零向量，必须单独处理。

## [open] 难度5
设 $A=(a_{ij})$ 是 $n$ 阶实矩阵，所有元素非负，且每一行的元素之和都等于 $1$。证明：

（1）$1$ 是 $A$ 的特征值；

（2）$A$ 的任何复特征值 $\lambda$ 都满足 $|\lambda|\le1$。

### 解析
（1）取 $\mathbf 1=(1,1,\dots,1)^{\mathrm T}$。$A\mathbf 1$ 的第 $i$ 个分量是第 $i$ 行元素之和，等于 $1$，所以 $A\mathbf 1=\mathbf 1$。$\mathbf 1\ne0$，故 $1$ 是特征值。

（2）设 $Av=\lambda v$，$v=(v_1,\dots,v_n)^{\mathrm T}\in\C^n$，$v\ne0$。取下标 $k$ 使 $|v_k|$ 在所有分量中最大，则 $|v_k|>0$。比较 $Av=\lambda v$ 的第 $k$ 个分量：

$$\lambda v_k=\sum_{j=1}^na_{kj}v_j.$$

取模，利用三角不等式、$a_{kj}\ge0$ 以及 $|v_j|\le|v_k|$：

$$|\lambda|\,|v_k|\le\sum_{j=1}^na_{kj}|v_j|\le\Bigl(\sum_{j=1}^na_{kj}\Bigr)|v_k|=|v_k|.$$

两边除以 $|v_k|>0$，得 $|\lambda|\le1$。

关键的一步是挑出模最大的分量：只有在这一个分量上，才能把其余分量统一地放大成 $|v_k|$。这类矩阵称为（行）随机矩阵，结论说明它的特征值全部落在单位圆盘内，且 $1$ 一定在其中。
