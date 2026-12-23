---
id: u-la-svd
summary: 任何矩阵都能分解为“旋转—伸缩—旋转”：奇异值分解，以及由它导出的伪逆、低秩逼近和最小二乘解。
---

# 直觉

谱定理很漂亮，但只适用于对称方阵。现实中的矩阵大多不是这样：一张数据表有 $1000$ 行 $20$ 列，根本不是方阵；一般的方阵也未必能对角化，特征向量更谈不上互相垂直。

转机在于放宽要求。对角化要求输入和输出用**同一组**基；如果允许输入空间和输出空间各用一组标准正交基，那么**任何**矩阵都能变成“对角”的。几何上看，矩阵 $A$ 把单位球面映成一个椭球面（可能被压扁）。椭球的各条半轴方向 $u_1,u_2,\dots$ 两两垂直，它们的原像方向 $v_1,v_2,\dots$ 居然也两两垂直，半轴的长度 $\sigma_1\ge\sigma_2\ge\cdots$ 就是奇异值。于是 $A$ 的作用被拆成三步：先转一下（把 $v_i$ 转到坐标轴上），沿坐标轴各自伸缩 $\sigma_i$ 倍，再转一下（把坐标轴转到 $u_i$ 上）。严格地说，前后两次“转”都是正交变换，可能带有反射。

这个分解回答了两类很实际的问题。第一，矩阵里哪些“方向”最重要？奇异值大的方向承载了矩阵的主要信息，丢掉小的那些就得到低秩逼近，图像压缩、主成分分析靠的就是它。第二，方程组 $Ax=b$ 无解（比如想用一条直线穿过三个不共线的点）或者解不唯一时，怎样给出一个“最合理”的 $x$？这就是最小二乘和伪逆。

# 讲解

## 奇异值

设 $A$ 是 $m\times n$ 实矩阵。$A^{\mathrm T}A$ 是 $n$ 阶实对称矩阵，并且它的特征值都非负：若 $A^{\mathrm T}Av=\lambda v$，$\|v\|=1$，则

$$\lambda=v^{\mathrm T}A^{\mathrm T}Av=\|Av\|^2\ge0.$$

把 $A^{\mathrm T}A$ 的特征值从大到小排成 $\lambda_1\ge\lambda_2\ge\cdots\ge\lambda_n\ge0$，称

$$\sigma_i=\sqrt{\lambda_i}$$

为 $A$ 的**奇异值**。

$A^{\mathrm T}A$ 与 $A$ 有相同的零空间（$A^{\mathrm T}Ax=0$ 推出 $\|Ax\|^2=x^{\mathrm T}A^{\mathrm T}Ax=0$），因而有相同的秩 $r$。所以**非零奇异值恰有 $r=\operatorname{rank}A$ 个**：$\sigma_1\ge\cdots\ge\sigma_r>0=\sigma_{r+1}=\cdots=\sigma_n$。

## 奇异值分解

**定理（SVD）.** 设 $A$ 是秩为 $r$ 的 $m\times n$ 实矩阵，则存在 $m$ 阶正交矩阵 $U$ 和 $n$ 阶正交矩阵 $V$，使

$$A=U\Sigma V^{\mathrm T},$$

其中 $\Sigma$ 是 $m\times n$ 矩阵，$(i,i)$ 位置为 $\sigma_i$（$i=1,\dots,r$），其余元素全为 $0$。

记 $U=(u_1,\dots,u_m)$，$V=(v_1,\dots,v_n)$，把 $AV=U\Sigma$ 逐列写出来：

$$Av_i=\sigma_iu_i\ (i\le r),\qquad Av_i=0\ (i>r).$$

$u_i$ 称为左奇异向量，$v_i$ 称为右奇异向量。

**构造（也是证明）.**

1. 由谱定理，取 $A^{\mathrm T}A$ 的一组标准正交的特征向量 $v_1,\dots,v_n$，对应特征值 $\sigma_1^2\ge\cdots\ge\sigma_n^2$。
2. 对 $i\le r$，令 $u_i=\dfrac{1}{\sigma_i}Av_i$。它们是标准正交的，因为
$$\langle Av_i,Av_j\rangle=v_i^{\mathrm T}A^{\mathrm T}Av_j=\sigma_j^2\langle v_i,v_j\rangle,$$
$i\ne j$ 时为 $0$，$i=j$ 时为 $\sigma_i^2$。
3. 把 $u_1,\dots,u_r$ 扩充成 $\R^m$ 的标准正交基 $u_1,\dots,u_m$。
4. 对 $i>r$，$\|Av_i\|^2=\sigma_i^2=0$，所以 $Av_i=0$。

于是 $AV=U\Sigma$，右乘 $V^{\mathrm T}$ 即得 $A=U\Sigma V^{\mathrm T}$。

奇异值由 $A$ 唯一确定；$U$、$V$ 不唯一（至少可以同时把 $u_i,v_i$ 变号）。

**外积形式.** 把 $U\Sigma V^{\mathrm T}$ 按列乘开，得到

$$A=\sigma_1u_1v_1^{\mathrm T}+\sigma_2u_2v_2^{\mathrm T}+\cdots+\sigma_ru_rv_r^{\mathrm T},$$

$A$ 被写成 $r$ 个秩为 $1$ 的矩阵之和，按重要程度从大到小排列。

## 从 SVD 能读出什么

- **四个子空间的标准正交基。** $u_1,\dots,u_r$ 张成 $A$ 的列空间；$v_{r+1},\dots,v_n$ 张成 $A$ 的零空间；$v_1,\dots,v_r$ 张成行空间；$u_{r+1},\dots,u_m$ 张成 $A^{\mathrm T}$ 的零空间。
- **最大伸长倍数。** $\max\limits_{\|x\|=1}\|Ax\|=\sigma_1$，在 $x=v_1$ 处取到。这个数称为 $A$ 的谱范数，记作 $\|A\|_2$。（把 $x$ 写成 $\sum c_iv_i$，则 $\|Ax\|^2=\sum\sigma_i^2c_i^2\le\sigma_1^2\sum c_i^2$。）
- **Frobenius 范数.** $\|A\|_F=\sqrt{\sum_{i,j}a_{ij}^2}$ 满足 $\|A\|_F^2=\operatorname{tr}(A^{\mathrm T}A)=\sigma_1^2+\cdots+\sigma_r^2$。
- **与特征值的关系。** 奇异值一般**不是**特征值的绝对值。对称矩阵有这个关系（更一般地，满足 $A^{\mathrm T}A=AA^{\mathrm T}$ 的正规矩阵也有），一般的方阵没有；特征值全非负的对称矩阵的谱分解 $Q\Lambda Q^{\mathrm T}$ 本身就是一个 SVD。对一般的 $n$ 阶方阵，只有乘积上的联系：$\sigma_1\sigma_2\cdots\sigma_n=|\det A|$。
- $A^{\mathrm T}=V\Sigma^{\mathrm T}U^{\mathrm T}$ 是 $A^{\mathrm T}$ 的 SVD，所以 $A$ 与 $A^{\mathrm T}$ 的非零奇异值相同。

## 低秩逼近

对 $k<r$，只保留外积形式的前 $k$ 项：

$$A_k=\sigma_1u_1v_1^{\mathrm T}+\cdots+\sigma_ku_kv_k^{\mathrm T}.$$

$A_k$ 的秩是 $k$。

**定理（Eckart–Young）.** 在所有秩不超过 $k$ 的 $m\times n$ 矩阵 $B$ 中，$A_k$ 离 $A$ 最近：

$$\|A-B\|_2\ge\|A-A_k\|_2=\sigma_{k+1},\qquad\|A-B\|_F\ge\|A-A_k\|_F=\sqrt{\sigma_{k+1}^2+\cdots+\sigma_r^2}.$$

对谱范数的证明思路：$B$ 的秩不超过 $k$，它的零空间至少 $n-k$ 维；$\operatorname{span}(v_1,\dots,v_{k+1})$ 是 $k+1$ 维的。两者维数之和超过 $n$，所以有公共的单位向量 $x$。对它 $(A-B)x=Ax$，而 $x$ 是 $v_1,\dots,v_{k+1}$ 的组合，$\|Ax\|\ge\sigma_{k+1}$。

存储 $A_k$ 只需要 $k$ 个奇异值和 $2k$ 个向量，共 $k(m+n+1)$ 个数，而不是 $mn$ 个。如果奇异值衰减得快，很小的 $k$ 就能抓住 $A$ 的大部分信息。

## 最小二乘

方程个数多于未知数时，$Ax=b$ 往往无解。退而求其次，找使误差 $\|Ax-b\|$ 最小的 $\hat x$，称为**最小二乘解**。

$x$ 取遍 $\R^n$ 时，$Ax$ 取遍 $A$ 的列空间。由正交投影的最佳逼近性质，$\|Ax-b\|$ 最小当且仅当 $A\hat x$ 是 $b$ 在列空间上的正交投影，也就是残差 $b-A\hat x$ 与 $A$ 的每一列正交：

$$A^{\mathrm T}(b-A\hat x)=0\quad\Longleftrightarrow\quad A^{\mathrm T}A\hat x=A^{\mathrm T}b.$$

这个方程组称为**正规方程**。

- 正规方程总有解（投影总存在）。
- 解唯一当且仅当 $A$ 的各列线性无关，此时 $A^{\mathrm T}A$ 可逆，$\hat x=(A^{\mathrm T}A)^{-1}A^{\mathrm T}b$。
- 列线性相关时最小二乘解有无穷多个，彼此相差 $A$ 的零空间中的向量。

## 伪逆

把 $\Sigma$ 转置，并把其中非零的 $\sigma_i$ 换成 $\dfrac1{\sigma_i}$，得到 $n\times m$ 矩阵 $\Sigma^+$。定义 $A$ 的**伪逆**（Moore–Penrose 广义逆）为

$$A^+=V\Sigma^+U^{\mathrm T}=\sum_{i=1}^r\frac{1}{\sigma_i}v_iu_i^{\mathrm T}.$$

**定理.** $x^+=A^+b$ 是 $Ax=b$ 的最小二乘解，并且是所有最小二乘解中长度 $\|x\|$ 最小的那一个。

所以不论 $Ax=b$ 有唯一解、无解还是有无穷多解，$A^+b$ 总给出一个确定的、合理的答案。常见的特殊情形：

| 情形 | 伪逆 | $A^+b$ 的含义 |
| --- | --- | --- |
| $A$ 可逆 | $A^+=A^{-1}$ | 唯一解 |
| 各列线性无关 | $A^+=(A^{\mathrm T}A)^{-1}A^{\mathrm T}$ | 唯一的最小二乘解 |
| 各行线性无关 | $A^+=A^{\mathrm T}(AA^{\mathrm T})^{-1}$ | 长度最小的解 |

另外，$AA^+=\sum_{i\le r}u_iu_i^{\mathrm T}$ 是到列空间上的正交投影矩阵，$A^+A=\sum_{i\le r}v_iv_i^{\mathrm T}$ 是到行空间上的正交投影矩阵。

# 例题

## 例 1：求一个 $3\times2$ 矩阵的奇异值分解

求 $A=\begin{pmatrix}1&0\\1&1\\0&1\end{pmatrix}$ 的奇异值分解。

### 解

**第一步，算 $A^{\mathrm T}A$ 的特征值和特征向量。**

$$A^{\mathrm T}A=\begin{pmatrix}2&1\\1&2\end{pmatrix},$$

特征值为 $3$ 和 $1$，对应的单位特征向量为 $v_1=\frac1{\sqrt2}(1,1)^{\mathrm T}$，$v_2=\frac1{\sqrt2}(1,-1)^{\mathrm T}$。所以 $\sigma_1=\sqrt3$，$\sigma_2=1$，$r=2$。

**第二步，由 $u_i=Av_i/\sigma_i$ 求左奇异向量。**

$$Av_1=\frac1{\sqrt2}(1,2,1)^{\mathrm T},\quad u_1=\frac1{\sqrt6}(1,2,1)^{\mathrm T};\qquad Av_2=\frac1{\sqrt2}(1,0,-1)^{\mathrm T},\quad u_2=\frac1{\sqrt2}(1,0,-1)^{\mathrm T}.$$

**第三步，补全 $U$。** 需要一个与 $u_1,u_2$ 都正交的单位向量，取 $u_3=\frac1{\sqrt3}(1,-1,1)^{\mathrm T}$（验证：$1-2+1=0$，$1+0-1=0$）。

**结果。**

$$A=U\Sigma V^{\mathrm T},\quad U=\begin{pmatrix}\frac1{\sqrt6}&\frac1{\sqrt2}&\frac1{\sqrt3}\\\frac2{\sqrt6}&0&-\frac1{\sqrt3}\\\frac1{\sqrt6}&-\frac1{\sqrt2}&\frac1{\sqrt3}\end{pmatrix},\quad\Sigma=\begin{pmatrix}\sqrt3&0\\0&1\\0&0\end{pmatrix},\quad V=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}.$$

**检验（用外积形式）。**

$$\sigma_1u_1v_1^{\mathrm T}+\sigma_2u_2v_2^{\mathrm T}=\frac12\begin{pmatrix}1&1\\2&2\\1&1\end{pmatrix}+\frac12\begin{pmatrix}1&-1\\0&0\\-1&1\end{pmatrix}=\begin{pmatrix}1&0\\1&1\\0&1\end{pmatrix}.$$

其中第一项的系数是 $\sqrt3\cdot\frac1{\sqrt6}\cdot\frac1{\sqrt2}=\frac12$。

## 例 2：伪逆与最佳秩 $1$ 逼近

对例 1 的矩阵 $A$，求伪逆 $A^+$ 和最佳秩 $1$ 逼近 $A_1$，并用 $A^+$ 求 $Ax=b$ 的最小二乘解，其中 $b=(1,1,2)^{\mathrm T}$。

### 解

**伪逆。** 用 $A^+=\dfrac1{\sigma_1}v_1u_1^{\mathrm T}+\dfrac1{\sigma_2}v_2u_2^{\mathrm T}$：

$$A^+=\frac1{\sqrt3}\cdot\frac1{\sqrt2}\cdot\frac1{\sqrt6}\begin{pmatrix}1\\1\end{pmatrix}(1,2,1)+\frac12\begin{pmatrix}1\\-1\end{pmatrix}(1,0,-1)=\frac16\begin{pmatrix}1&2&1\\1&2&1\end{pmatrix}+\frac12\begin{pmatrix}1&0&-1\\-1&0&1\end{pmatrix}=\frac13\begin{pmatrix}2&1&-1\\-1&1&2\end{pmatrix}.$$

$A$ 的两列线性无关，也可以用 $(A^{\mathrm T}A)^{-1}A^{\mathrm T}=\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix}$ 验算，结果相同。

**最小二乘解。**

$$\hat x=A^+b=\frac13\begin{pmatrix}2+1-2\\-1+1+4\end{pmatrix}=\begin{pmatrix}\frac13\\\frac43\end{pmatrix}.$$

残差 $b-A\hat x=(1,1,2)^{\mathrm T}-\left(\frac13,\frac53,\frac43\right)^{\mathrm T}=\frac23(1,-1,1)^{\mathrm T}$，正好沿 $u_3$ 方向，与列空间正交。原方程组无解，最小的误差是 $\|b-A\hat x\|=\frac{2}{\sqrt3}$。

**秩 $1$ 逼近。** 保留最大的奇异值对应的一项：

$$A_1=\sigma_1u_1v_1^{\mathrm T}=\frac12\begin{pmatrix}1&1\\2&2\\1&1\end{pmatrix}.$$

误差矩阵 $A-A_1=\sigma_2u_2v_2^{\mathrm T}=\frac12\begin{pmatrix}1&-1\\0&0\\-1&1\end{pmatrix}$，它的谱范数和 Frobenius 范数都等于 $\sigma_2=1$（直接算 Frobenius 范数：$\sqrt{4\cdot\frac14}=1$）。按 Eckart–Young 定理，没有哪个秩 $1$ 矩阵能比 $A_1$ 更接近 $A$。

## 例 3：用最小二乘法拟合直线

求直线 $y=c+dx$，使它在最小二乘意义下最好地拟合三个数据点 $(0,1)$、$(1,2)$、$(2,4)$。

### 解

如果直线恰好通过三个点，就要 $c=1$，$c+d=2$，$c+2d=4$。写成矩阵形式：

$$A\begin{pmatrix}c\\d\end{pmatrix}=b,\qquad A=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix},\quad b=\begin{pmatrix}1\\2\\4\end{pmatrix}.$$

三个点不共线，方程组无解。列正规方程 $A^{\mathrm T}A\hat x=A^{\mathrm T}b$：

$$A^{\mathrm T}A=\begin{pmatrix}3&3\\3&5\end{pmatrix},\qquad A^{\mathrm T}b=\begin{pmatrix}7\\10\end{pmatrix}.$$

即 $3c+3d=7$，$3c+5d=10$。两式相减得 $2d=3$，$d=\frac32$，代回得 $c=\frac73-\frac32=\frac56$。

所求直线为 $y=\dfrac56+\dfrac32x$。

**检验。** 三个点处的残差（实际值减去直线上的值）是 $1-\frac56=\frac16$，$2-\frac73=-\frac13$，$4-\frac{23}{6}=\frac16$。残差向量 $\left(\frac16,-\frac13,\frac16\right)$ 与 $A$ 的两列 $(1,1,1)$、$(0,1,2)$ 的内积都是 $0$，符合“残差与列空间正交”。

# 易错点

- 把奇异值当成特征值，或者忘了开平方。奇异值是 $A^{\mathrm T}A$ 的特征值的**算术平方根**，总是非负实数；它们一般不是 $A$ 的特征值（非方阵根本没有特征值）。
- 分别从 $A^{\mathrm T}A$ 和 $AA^{\mathrm T}$ 独立地求 $V$ 和 $U$。特征向量的正负号是任意的，各取各的会使 $U\Sigma V^{\mathrm T}$ 不等于 $A$。应当先求 $v_i$，再用 $u_i=Av_i/\sigma_i$ 配对。
- 求 $\Sigma^+$ 时把 $0$ 也取“倒数”，或者忘了转置形状。只有非零奇异值取倒数，$\Sigma$ 是 $m\times n$ 的，$\Sigma^+$ 是 $n\times m$ 的。
- 在正规方程 $A^{\mathrm T}A\hat x=A^{\mathrm T}b$ 两边“约去” $A^{\mathrm T}$ 得到 $A\hat x=b$。$A^{\mathrm T}$ 一般不是可逆方阵，不能约。同样，$A$ 不是可逆方阵时不能把 $(A^{\mathrm T}A)^{-1}$ 拆成 $A^{-1}(A^{\mathrm T})^{-1}$。
- 以为最小二乘解满足原方程组。它只保证 $\|Ax-b\|$ 最小，残差一般不为零，只是与 $A$ 的各列正交。

# 题库

## [fill] 难度1
矩阵 $A=\begin{pmatrix}3&0\\0&-4\end{pmatrix}$ 的最大奇异值是 ____

= 4

### 解析
$A^{\mathrm T}A=\begin{pmatrix}9&0\\0&16\end{pmatrix}$，特征值为 $16$ 和 $9$，奇异值为 $4$ 和 $3$。奇异值非负，特征值 $-4$ 对应的奇异值是它的绝对值 $4$。

## [tf] 难度1
任何 $m\times n$ 实矩阵都有奇异值分解，不要求它是方阵，也不要求可对角化。

= 对

### 解析
奇异值分解的构造只用到 $A^{\mathrm T}A$ 是实对称矩阵这一事实，而这对任何实矩阵 $A$ 都成立。这正是 SVD 比特征值分解适用面更广的原因。

## [tf] 难度2
方阵 $A$ 的奇异值等于它的特征值的绝对值。

= 错

### 解析
取 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，特征值是 $0,0$；而 $A^{\mathrm T}A=\begin{pmatrix}0&0\\0&1\end{pmatrix}$，奇异值是 $1,0$。这个关系只对对称矩阵（更一般地，正规矩阵）成立。

## [choice] 难度2
矩阵 $A=\begin{pmatrix}1&1\\0&0\end{pmatrix}$ 的奇异值是

- ( ) $1$ 和 $0$
- ( ) $2$ 和 $0$
- (x) $\sqrt2$ 和 $0$
- ( ) $1$ 和 $1$

### 解析
$A^{\mathrm T}A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$，特征值为 $2$ 和 $0$，奇异值为 $\sqrt2$ 和 $0$。“$1$ 和 $0$”是 $A$ 的特征值；“$2$ 和 $0$”是 $A^{\mathrm T}A$ 的特征值，忘了开平方。

## [choice] 难度2
设 $A$ 是 $m\times n$ 实矩阵，$b\in\R^m$。$Ax=b$ 的最小二乘解 $\hat x$ 满足的方程是

- ( ) $A\hat x=b$
- ( ) $AA^{\mathrm T}\hat x=b$
- ( ) $A^{\mathrm T}A\hat x=b$
- (x) $A^{\mathrm T}A\hat x=A^{\mathrm T}b$

### 解析
最小二乘解的特征是残差 $b-A\hat x$ 与 $A$ 的各列正交，即 $A^{\mathrm T}(b-A\hat x)=0$，整理得正规方程 $A^{\mathrm T}A\hat x=A^{\mathrm T}b$。$A\hat x=b$ 一般无解；$A^{\mathrm T}A\hat x=b$ 两边的维数都对不上（左边在 $\R^n$，右边在 $\R^m$）。

## [fill] 难度2
已知 $5\times4$ 矩阵 $A$ 的奇异值为 $3,2,2,0$，则 $\operatorname{rank}A=$ ____

= 3

### 解析
矩阵的秩等于非零奇异值的个数（重复的要重复计数）。非零奇异值有 $3,2,2$ 共三个，秩为 $3$。

## [fill] 难度3
只有一个未知数的方程组 $x=1$，$x=2$，$x=6$ 的最小二乘解是 $x=$ ____

= 3

### 解析
写成 $Ax=b$，$A=(1,1,1)^{\mathrm T}$，$b=(1,2,6)^{\mathrm T}$。正规方程 $A^{\mathrm T}Ax=A^{\mathrm T}b$ 是 $3x=9$，$x=3$。最小二乘解就是三个数的平均值：平均值是使 $(x-1)^2+(x-2)^2+(x-6)^2$ 最小的数。

## [fill] 难度3
设 $A$ 是 $2$ 阶实矩阵，$\det A=-6$，最大奇异值是 $3$。则另一个奇异值是 ____

= 2

### 解析
由 $A=U\Sigma V^{\mathrm T}$ 取行列式，$\det U$、$\det V$ 都是 $\pm1$，所以 $|\det A|=\sigma_1\sigma_2$。于是 $3\sigma_2=6$，$\sigma_2=2$。

## [choice] 难度3
设矩阵 $A$ 的奇异值为 $5,3,1$，$A_1$ 是它的最佳秩 $1$ 逼近。则 $\|A-A_1\|_F$ 等于

- ( ) $3$
- ( ) $4$
- (x) $\sqrt{10}$
- ( ) $\sqrt{35}$

### 解析
$A-A_1$ 的奇异值是剩下的 $3$ 和 $1$，Frobenius 范数是 $\sqrt{3^2+1^2}=\sqrt{10}$。$3$ 是谱范数 $\|A-A_1\|_2=\sigma_2$；$\sqrt{35}=\sqrt{25+9+1}$ 是 $\|A\|_F$；$4=3+1$ 是把奇异值直接相加。

## [choice] 难度3
把列向量 $a=(1,2,2)^{\mathrm T}$ 看成 $3\times1$ 矩阵，它的伪逆 $a^+$ 是

- (x) $\frac19(1,2,2)$
- ( ) $\frac13(1,2,2)$
- ( ) $\left(1,\frac12,\frac12\right)$
- ( ) 不存在，因为 $a$ 不是方阵

### 解析
$a$ 只有一列，且非零，列线性无关，所以 $a^+=(a^{\mathrm T}a)^{-1}a^{\mathrm T}=\frac19(1,2,2)$。检验：$a^+a=\frac19(1+4+4)=1$。$\frac13(1,2,2)$ 是只除以了长度而不是长度的平方；$\left(1,\frac12,\frac12\right)$ 是逐个元素取倒数，这不是伪逆；伪逆对任何形状的矩阵都存在。

## [multi] 难度3
设 $A$ 是 $m\times n$ 实矩阵，$A=U\Sigma V^{\mathrm T}$ 是它的奇异值分解。下列说法正确的有

- (x) $\operatorname{rank}A$ 等于非零奇异值的个数
- (x) $A$ 与 $A^{\mathrm T}$ 的非零奇异值相同
- (x) $A^{\mathrm T}A$ 的非零特征值恰好是 $A$ 的非零奇异值的平方
- ( ) 正交矩阵 $U$、$V$ 由 $A$ 唯一确定

### 解析
关于秩、关于 $A^{\mathrm T}$、关于 $A^{\mathrm T}A$ 的三个说法都是 SVD 的基本性质：奇异值按定义是 $A^{\mathrm T}A$ 的特征值的平方根，非零的个数等于秩；$A^{\mathrm T}=V\Sigma^{\mathrm T}U^{\mathrm T}$ 是 $A^{\mathrm T}$ 的奇异值分解，非零奇异值不变。“$U$、$V$ 唯一确定”不对：把某一对 $u_i,v_i$ 同时变号，分解仍然成立；有重复的奇异值或 $U$、$V$ 需要补全时自由度更大。唯一确定的只有奇异值。

## [choice] 难度4
用最小二乘法以直线 $y=c+dx$ 拟合三个数据点 $(0,0)$、$(1,1)$、$(2,4)$，得到的直线是

- ( ) $y=2x$
- (x) $y=2x-\frac13$
- ( ) $y=2x+\frac13$
- ( ) $y=\frac95x$

### 解析
$A=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix}$，$b=(0,1,4)^{\mathrm T}$。$A^{\mathrm T}A=\begin{pmatrix}3&3\\3&5\end{pmatrix}$，$A^{\mathrm T}b=(5,9)^{\mathrm T}$。正规方程 $3c+3d=5$，$3c+5d=9$，解得 $d=2$，$c=-\frac13$。$y=2x$ 是只连接首尾两点的直线；$y=\frac95x$ 是强行要求过原点时的最小二乘直线；$y=2x+\frac13$ 是截距符号弄错。可以验证正确答案的残差 $\left(\frac13,-\frac23,\frac13\right)$ 之和为 $0$。

## [open] 难度4
设 $A$ 是 $m\times n$ 实矩阵，$b\in\R^m$。已知正规方程 $A^{\mathrm T}Ax=A^{\mathrm T}b$ 总有解。证明：

（1）$A^{\mathrm T}A$ 与 $A$ 有相同的零空间；

（2）正规方程的解唯一，当且仅当 $A$ 的各列线性无关。

### 解析
（1）若 $Ax=0$，显然 $A^{\mathrm T}Ax=0$。反过来，若 $A^{\mathrm T}Ax=0$，左乘 $x^{\mathrm T}$ 得

$$0=x^{\mathrm T}A^{\mathrm T}Ax=(Ax)^{\mathrm T}(Ax)=\|Ax\|^2,$$

所以 $Ax=0$。两个零空间互相包含，因而相等。

（2）设 $\hat x$ 是正规方程的一个解。$x$ 也是解，当且仅当 $A^{\mathrm T}A(x-\hat x)=0$，即 $x-\hat x$ 属于 $A^{\mathrm T}A$ 的零空间，由（1）也就是属于 $A$ 的零空间。所以解集是

$$\{\hat x+z:Az=0\}.$$

解唯一当且仅当 $A$ 的零空间只有零向量，即 $Az=0$ 只有零解。而 $Az=z_1a_1+\cdots+z_na_n$ 是各列的线性组合，$Az=0$ 只有零解正是各列 $a_1,\dots,a_n$ 线性无关的定义。

## [open] 难度5
设 $A=U\Sigma V^{\mathrm T}$ 是秩为 $r$ 的 $m\times n$ 实矩阵的奇异值分解，$b\in\R^m$。证明：$x^+=A^+b$ 是 $Ax=b$ 的最小二乘解，并且在所有最小二乘解中长度最小。

### 解析
$u_1,\dots,u_m$ 是 $\R^m$ 的标准正交基，$v_1,\dots,v_n$ 是 $\R^n$ 的标准正交基。把 $b$ 和 $x$ 分别展开：

$$b=\sum_{i=1}^m\beta_iu_i\ (\beta_i=u_i^{\mathrm T}b),\qquad x=\sum_{j=1}^n\xi_jv_j.$$

由 $Av_j=\sigma_ju_j$（$j\le r$）和 $Av_j=0$（$j>r$），

$$Ax=\sum_{i=1}^r\sigma_i\xi_iu_i.$$

在标准正交基下长度的平方等于坐标的平方和，所以

$$\|Ax-b\|^2=\sum_{i=1}^r(\sigma_i\xi_i-\beta_i)^2+\sum_{i=r+1}^m\beta_i^2.$$

第二个和式与 $x$ 无关。第一个和式非负，当且仅当

$$\xi_i=\frac{\beta_i}{\sigma_i}\quad(i=1,\dots,r)$$

时取到最小值 $0$。因此全体最小二乘解是：前 $r$ 个坐标取上述值，后 $n-r$ 个坐标 $\xi_{r+1},\dots,\xi_n$ 任意。

再看长度：$\|x\|^2=\sum_{j=1}^n\xi_j^2$。前 $r$ 个坐标已经固定，要使长度最小，只能取 $\xi_{r+1}=\cdots=\xi_n=0$。所以长度最小的最小二乘解唯一，它是

$$x^+=\sum_{i=1}^r\frac{u_i^{\mathrm T}b}{\sigma_i}v_i=\Bigl(\sum_{i=1}^r\frac1{\sigma_i}v_iu_i^{\mathrm T}\Bigr)b=A^+b.$$

证明的关键在于：换到奇异向量构成的两组标准正交基之后，方程组变成了互不相干的 $r$ 个一元方程 $\sigma_i\xi_i=\beta_i$，其余的方程要么与 $x$ 无关，要么对 $x$ 没有约束。
