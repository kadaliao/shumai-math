---
id: u-la-spectral
summary: 实对称矩阵总能用正交矩阵对角化，特征值全为实数；复数域上的对应物是正规矩阵与酉矩阵。
---

# 直觉

对角化那一节留下了两个遗憾。一是有的矩阵根本不能对角化；二是即使能，特征向量往往是歪斜的，$P$ 只是一个普通的可逆矩阵，换基之后长度和角度全变了样，$P^{-1}$ 也得老老实实去求。

对称矩阵把这两个遗憾一并消除了。再看 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$：它的特征向量 $(1,1)^{\mathrm T}$ 和 $(1,-1)^{\mathrm T}$ 恰好互相垂直。于是 $A$ 的作用有一个非常干净的几何描述：沿 $(1,1)$ 方向拉伸到 $3$ 倍，沿与之垂直的 $(1,-1)$ 方向保持不动。单位圆在 $A$ 的作用下变成一个椭圆，两条对称轴就落在这两个方向上，半轴长是 $3$ 和 $1$。

这不是巧合。谱定理说：**每个**实对称矩阵都是“沿 $n$ 个两两垂直的方向各自伸缩”，特征值全是实数，而且一定能对角化。对称矩阵在应用里随处可见——二次型的矩阵、多元函数的二阶导数矩阵、协方差矩阵、任何形如 $B^{\mathrm T}B$ 的矩阵——所以谱定理是线性代数里用得最多的定理之一。二次型的主轴、主成分分析、奇异值分解都建立在它上面。

# 讲解

## 正交矩阵

满足 $Q^{\mathrm T}Q=I$ 的实方阵 $Q$ 称为**正交矩阵**。下面几条互相等价：

1. $Q^{\mathrm T}Q=I$，即 $Q^{-1}=Q^{\mathrm T}$；
2. $Q$ 的各列构成 $\R^n$（标准内积）的一组标准正交基；
3. $Q$ 保持内积：$\langle Qx,Qy\rangle=\langle x,y\rangle$ 对所有 $x,y$ 成立；
4. $Q$ 保持长度：$\|Qx\|=\|x\|$ 对所有 $x$ 成立。

1 与 2 等价，是因为 $Q^{\mathrm T}Q$ 的 $(i,j)$ 元素正是第 $i$ 列与第 $j$ 列的内积。1 推 3：$\langle Qx,Qy\rangle=(Qx)^{\mathrm T}Qy=x^{\mathrm T}Q^{\mathrm T}Qy=x^{\mathrm T}y$。

正交矩阵的行列式只能是 $\pm1$（对 $Q^{\mathrm T}Q=I$ 取行列式）；正交矩阵的乘积、逆、转置仍是正交矩阵。平面上的旋转 $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$（行列式 $1$）和反射 $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$（行列式 $-1$）是典型例子。用正交矩阵换基，就是从一组标准正交基换到另一组标准正交基，长度和角度都不变。

## 实对称矩阵的三个性质

设 $A$ 是实对称矩阵。所有结论都来自一个恒等式：对任意 $x,y\in\R^n$，

$$\langle Ax,y\rangle=(Ax)^{\mathrm T}y=x^{\mathrm T}A^{\mathrm T}y=x^{\mathrm T}Ay=\langle x,Ay\rangle.$$

**性质 1：特征值都是实数。** 设 $\lambda\in\C$ 是特征值，$v\in\C^n$ 是特征向量，$Av=\lambda v$。考察数 $\bar v^{\mathrm T}Av$。一方面它等于 $\lambda\,\bar v^{\mathrm T}v$。另一方面，对 $Av=\lambda v$ 取共轭（$A$ 是实的）得 $A\bar v=\bar\lambda\bar v$，再取转置（$A$ 对称）得 $\bar v^{\mathrm T}A=\bar\lambda\,\bar v^{\mathrm T}$，所以它又等于 $\bar\lambda\,\bar v^{\mathrm T}v$。于是

$$(\lambda-\bar\lambda)\,\bar v^{\mathrm T}v=0,\qquad\bar v^{\mathrm T}v=|v_1|^2+\cdots+|v_n|^2>0,$$

故 $\lambda=\bar\lambda$，$\lambda$ 是实数。$\lambda$ 是实数时，$(A-\lambda I)x=0$ 是实系数的奇异方程组，有非零实解，所以特征向量也可以取成实向量。

**性质 2：属于不同特征值的特征向量互相正交。** 设 $Au=\lambda u$，$Av=\mu v$，$\lambda\ne\mu$。则

$$\lambda\langle u,v\rangle=\langle Au,v\rangle=\langle u,Av\rangle=\mu\langle u,v\rangle,$$

所以 $(\lambda-\mu)\langle u,v\rangle=0$，$\langle u,v\rangle=0$。

**性质 3（谱定理）.** 设 $A$ 是 $n$ 阶实对称矩阵，则存在正交矩阵 $Q$，使

$$Q^{\mathrm T}AQ=Q^{-1}AQ=\operatorname{diag}(\lambda_1,\dots,\lambda_n),$$

其中 $\lambda_i$ 是 $A$ 的全部特征值（都是实数）。等价的说法是：$\R^n$ 有一组由 $A$ 的特征向量组成的标准正交基。

证明思路：对 $n$ 归纳。由性质 1，$A$ 有实特征值 $\lambda_1$ 和单位实特征向量 $q_1$。令 $W=\{w:\langle w,q_1\rangle=0\}$，它是 $n-1$ 维子空间。关键的观察是 $A$ 把 $W$ 映到 $W$ 里：若 $w\perp q_1$，则

$$\langle Aw,q_1\rangle=\langle w,Aq_1\rangle=\lambda_1\langle w,q_1\rangle=0.$$

$A$ 限制在 $W$ 上仍满足 $\langle Ax,y\rangle=\langle x,Ay\rangle$，因而在 $W$ 的任何一组标准正交基下的矩阵是 $n-1$ 阶实对称矩阵。由归纳假设，$W$ 有一组由特征向量组成的标准正交基，添上 $q_1$ 就得到 $\R^n$ 的。

反过来，能被正交矩阵对角化的实矩阵一定对称：若 $A=Q\Lambda Q^{\mathrm T}$，则 $A^{\mathrm T}=Q\Lambda^{\mathrm T}Q^{\mathrm T}=A$。所以在实数范围内，“可正交对角化”与“对称”是一回事。

谱定理还说明：实对称矩阵每个特征值的几何重数都等于代数重数。

## 正交对角化的步骤

1. 求出 $A$ 的全部特征值。
2. 对每个特征值求特征子空间的一组基。如果某个特征子空间的维数大于 $1$，在**这个子空间内部**做 Gram–Schmidt 正交化；不同特征子空间之间由性质 2 自动正交。
3. 把所有向量单位化，作为列排成 $Q$。则 $Q^{\mathrm T}AQ$ 是对角矩阵，对角元按列的顺序排列。

## 谱分解

把 $A=Q\Lambda Q^{\mathrm T}$ 按列展开，$Q=(q_1,\dots,q_n)$，得到

$$A=\lambda_1q_1q_1^{\mathrm T}+\lambda_2q_2q_2^{\mathrm T}+\cdots+\lambda_nq_nq_n^{\mathrm T}.$$

每个 $q_iq_i^{\mathrm T}$ 是到直线 $\operatorname{span}(q_i)$ 上的正交投影矩阵。这个式子把直觉里的话写成了公式：把 $x$ 分解到各个特征方向上，第 $i$ 个分量乘以 $\lambda_i$，再加起来。它也让“对矩阵求函数”变得很自然，比如 $A^k=\sum\lambda_i^kq_iq_i^{\mathrm T}$；当所有 $\lambda_i\ge0$ 时，$\sum\sqrt{\lambda_i}\,q_iq_i^{\mathrm T}$ 是一个平方等于 $A$ 的对称矩阵。

**Rayleigh 商的范围.** 设 $\lambda_{\min}$、$\lambda_{\max}$ 是实对称矩阵 $A$ 的最小、最大特征值，则对任意非零 $x\in\R^n$，

$$\lambda_{\min}\le\frac{x^{\mathrm T}Ax}{x^{\mathrm T}x}\le\lambda_{\max},$$

两端分别在对应的特征向量处取到。证明：令 $x=Qy$，则 $x^{\mathrm T}Ax=\sum\lambda_iy_i^2$，$x^{\mathrm T}x=\sum y_i^2$。

## 复矩阵：Hermite 矩阵、酉矩阵与正规矩阵

在 $\C^n$ 上，内积是 $\langle x,y\rangle=x_1\overline{y_1}+\cdots+x_n\overline{y_n}$，转置的角色由**共轭转置** $A^{\mathrm H}=\overline{A}^{\mathrm T}$ 代替（不少书把它记作 $A^*$，要注意与伴随矩阵区分）。对实矩阵，$A^{\mathrm H}=A^{\mathrm T}$。对应的概念是：

| 名称 | 条件 | 实矩阵中的对应物 | 特征值的位置 |
| --- | --- | --- | --- |
| Hermite 矩阵 | $A^{\mathrm H}=A$ | 对称矩阵 | 实轴上 |
| 反 Hermite 矩阵 | $A^{\mathrm H}=-A$ | 反对称矩阵 | 虚轴上 |
| 酉矩阵 | $A^{\mathrm H}A=I$ | 正交矩阵 | 单位圆 $\lvert\lambda\rvert=1$ 上 |

酉矩阵的各列是 $\C^n$ 的标准正交基，它保持复内积和长度。这三类矩阵有一个共同点，它们都与自己的共轭转置可交换。

满足 $A^{\mathrm H}A=AA^{\mathrm H}$ 的复方阵称为**正规矩阵**。

**定理（复数域上的谱定理）.** 复方阵 $A$ 能被酉矩阵对角化（存在酉矩阵 $U$ 使 $U^{\mathrm H}AU$ 为对角矩阵），当且仅当 $A$ 是正规矩阵。

“仅当”很容易：若 $A=UDU^{\mathrm H}$，则 $A^{\mathrm H}=UD^{\mathrm H}U^{\mathrm H}$，$AA^{\mathrm H}=UDD^{\mathrm H}U^{\mathrm H}=UD^{\mathrm H}DU^{\mathrm H}=A^{\mathrm H}A$，因为对角矩阵彼此可交换。“当”的证明思路：先用与上面相同的归纳法证明任何复方阵都酉相似于一个上三角矩阵 $T$（Schur 三角化定理）；$A$ 正规则 $T$ 也正规；再比较 $T^{\mathrm H}T$ 与 $TT^{\mathrm H}$ 的对角元，可以推出正规的上三角矩阵必为对角矩阵。

Hermite 矩阵是正规矩阵，所以谱定理对它成立，并且特征值是实数（证明与性质 1 相同）。要注意的是，实的正规矩阵如果不对称，就只能在**复数域**上用酉矩阵对角化。例如旋转矩阵 $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ 是正交矩阵，因而正规，但它没有实特征值。

# 例题

## 例 1：有重特征值的正交对角化

求正交矩阵 $Q$，使 $Q^{\mathrm T}AQ$ 为对角矩阵，其中 $A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$。

### 解

**求特征值。**

$$p_A(\lambda)=\begin{vmatrix}\lambda&-1&-1\\-1&\lambda&-1\\-1&-1&\lambda\end{vmatrix}=\lambda(\lambda^2-1)-(\lambda+1)-(\lambda+1)=\lambda^3-3\lambda-2=(\lambda-2)(\lambda+1)^2.$$

特征值为 $2$（单重）和 $-1$（二重）。检验：和为 $0=\operatorname{tr}(A)$。

**求特征向量。** $\lambda=2$：解 $(A-2I)x=0$ 得 $x_1=x_2=x_3$，取 $v_1=(1,1,1)^{\mathrm T}$。

$\lambda=-1$：$A+I$ 的元素全是 $1$，方程为 $x_1+x_2+x_3=0$，特征子空间是二维的，取一组基 $v_2=(1,-1,0)^{\mathrm T}$，$v_3=(1,0,-1)^{\mathrm T}$。

**正交化。** $v_1$ 与 $v_2,v_3$ 自动正交（属于不同特征值）。但 $\langle v_2,v_3\rangle=1\ne0$，需要在特征子空间内部做 Gram–Schmidt：

$$u_2=v_2=(1,-1,0)^{\mathrm T},\qquad u_3=v_3-\frac{\langle v_3,u_2\rangle}{\langle u_2,u_2\rangle}u_2=(1,0,-1)^{\mathrm T}-\frac12(1,-1,0)^{\mathrm T}=\left(\frac12,\frac12,-1\right)^{\mathrm T}.$$

$u_3$ 仍满足 $x_1+x_2+x_3=0$，还是属于 $-1$ 的特征向量。

**单位化并组装。**

$$Q=\begin{pmatrix}\frac1{\sqrt3}&\frac1{\sqrt2}&\frac1{\sqrt6}\\\frac1{\sqrt3}&-\frac1{\sqrt2}&\frac1{\sqrt6}\\\frac1{\sqrt3}&0&-\frac2{\sqrt6}\end{pmatrix},\qquad Q^{\mathrm T}AQ=\operatorname{diag}(2,-1,-1).$$

## 例 2：谱分解与矩阵的平方根

写出 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ 的谱分解，并求一个对称矩阵 $B$ 使 $B^2=A$。

### 解

$p_A(\lambda)=\lambda^2-4\lambda+3=(\lambda-1)(\lambda-3)$。单位特征向量：$q_1=\frac1{\sqrt2}(1,1)^{\mathrm T}$（属于 $3$），$q_2=\frac1{\sqrt2}(1,-1)^{\mathrm T}$（属于 $1$）。

$$q_1q_1^{\mathrm T}=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix},\qquad q_2q_2^{\mathrm T}=\frac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}.$$

谱分解为

$$A=3\cdot\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}+1\cdot\frac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}.$$

两个投影矩阵 $P_1=q_1q_1^{\mathrm T}$、$P_2=q_2q_2^{\mathrm T}$ 满足 $P_i^2=P_i$，$P_1P_2=O$，$P_1+P_2=I$。因此把系数换成平方根，令

$$B=\sqrt3\,P_1+P_2=\frac12\begin{pmatrix}\sqrt3+1&\sqrt3-1\\\sqrt3-1&\sqrt3+1\end{pmatrix},$$

就有 $B^2=3P_1^2+2\sqrt3P_1P_2+P_2^2=3P_1+P_2=A$。

直接验算左上角：$\frac14\left[(\sqrt3+1)^2+(\sqrt3-1)^2\right]=\frac14\cdot8=2$；右上角：$\frac14\cdot2(\sqrt3+1)(\sqrt3-1)=\frac14\cdot4=1$。与 $A$ 相符。

## 例 3：正规但不对称的矩阵

验证 $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ 是正规矩阵，并求酉矩阵 $U$ 使 $U^{\mathrm H}AU$ 为对角矩阵。

### 解

$A$ 是实矩阵，$A^{\mathrm H}=A^{\mathrm T}=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$，直接计算 $A^{\mathrm H}A=I=AA^{\mathrm H}$，所以 $A$ 正规（它其实是正交矩阵）。

$p_A(\lambda)=\lambda^2+1$，特征值为 $i$ 和 $-i$。

$\lambda=i$：$(A-iI)x=0$ 的第一个方程是 $-ix_1-x_2=0$，取 $x=(1,-i)^{\mathrm T}$。

$\lambda=-i$：第一个方程是 $ix_1-x_2=0$，取 $x=(1,i)^{\mathrm T}$。

这两个向量在复内积下正交：$\langle(1,-i),(1,i)\rangle=1\cdot\overline1+(-i)\cdot\overline{i}=1+(-i)(-i)=1-1=0$。它们的长度都是 $\sqrt{1+1}=\sqrt2$。单位化后

$$U=\frac1{\sqrt2}\begin{pmatrix}1&1\\-i&i\end{pmatrix},\qquad U^{\mathrm H}AU=\begin{pmatrix}i&0\\0&-i\end{pmatrix}.$$

注意计算复内积时第二个向量要取共轭；如果误用 $x^{\mathrm T}y$，会得到 $1+(-i)(i)=2$，错误地认为它们不正交。

# 易错点

- 重特征值对应的特征子空间里，随手取的基一般不正交，必须先做 Gram–Schmidt；只把各个向量单位化是不够的。
- 忘记单位化。列只是两两正交而长度不为 $1$ 时，$Q^{\mathrm T}Q$ 是对角矩阵但不是 $I$，$Q^{\mathrm T}\ne Q^{-1}$，$Q^{\mathrm T}AQ$ 就不是 $A$ 的相似对角形。
- 把“特征值是实数、可对角化”的结论套到**复对称**矩阵上。$\begin{pmatrix}1&i\\i&-1\end{pmatrix}$ 对称但不是 Hermite 矩阵，它的平方是零矩阵而本身非零，所以不可对角化。复数域上该看的条件是 $A^{\mathrm H}=A$，不是 $A^{\mathrm T}=A$。
- 认为“可对角化”就“可正交对角化”。$\begin{pmatrix}1&1\\0&2\end{pmatrix}$ 可对角化，但它的特征向量 $(1,0)^{\mathrm T}$、$(1,1)^{\mathrm T}$ 不正交，它不是正规矩阵。
- 以为行列式为 $\pm1$ 的矩阵就是正交矩阵。$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 的行列式是 $1$，但它的列既不单位也不正交。

# 题库

## [tf] 难度1
实对称矩阵的特征值都是实数。

= 对

### 解析
这是实对称矩阵的基本性质。设 $Av=\lambda v$，$v\in\C^n$ 非零，分别从两边计算 $\bar v^{\mathrm T}Av$，得到 $\lambda\bar v^{\mathrm T}v=\bar\lambda\bar v^{\mathrm T}v$，而 $\bar v^{\mathrm T}v>0$，所以 $\lambda=\bar\lambda$。

## [choice] 难度1
下列矩阵中是正交矩阵的是

- ( ) $\begin{pmatrix}1&1\\-1&1\end{pmatrix}$
- (x) $\frac15\begin{pmatrix}3&-4\\4&3\end{pmatrix}$
- ( ) $\begin{pmatrix}1&1\\0&1\end{pmatrix}$
- ( ) $\begin{pmatrix}2&0\\0&\frac12\end{pmatrix}$

### 解析
正交矩阵的各列必须是两两正交的**单位**向量。$\frac15\begin{pmatrix}3&-4\\4&3\end{pmatrix}$ 的两列 $\left(\frac35,\frac45\right)$、$\left(-\frac45,\frac35\right)$ 长度为 $1$ 且内积为 $0$。$\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ 的两列正交但长度是 $\sqrt2$；$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 和 $\begin{pmatrix}2&0\\0&\frac12\end{pmatrix}$ 的行列式都是 $1$，但列不是标准正交的。

## [tf] 难度2
正交矩阵的行列式一定等于 $1$。

= 错

### 解析
由 $Q^{\mathrm T}Q=I$ 取行列式得 $(\det Q)^2=1$，所以 $\det Q=\pm1$，两种情况都会出现。反射矩阵 $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ 是正交矩阵，行列式为 $-1$。

## [fill] 难度2
设 $A$ 是 $2$ 阶实对称矩阵，$(1,2)^{\mathrm T}$ 是属于特征值 $3$ 的特征向量，$(2,t)^{\mathrm T}$ 是属于特征值 $-2$ 的特征向量，则 $t=$ ____

= -1

### 解析
实对称矩阵属于不同特征值的特征向量互相正交，所以 $1\cdot2+2\cdot t=0$，$t=-1$。

## [choice] 难度2
设 $Q$ 是实正交矩阵，$\lambda$ 是它的一个复特征值。下列结论中一定成立的是

- ( ) $\lambda=1$
- ( ) $\lambda=1$ 或 $\lambda=-1$
- ( ) $\lambda$ 是实数
- (x) $|\lambda|=1$

### 解析
设 $Qv=\lambda v$，$v\in\C^n$ 非零。$Q$ 保持长度（对复向量同样成立，因为 $Q^{\mathrm H}Q=Q^{\mathrm T}Q=I$），所以 $\|v\|=\|Qv\|=|\lambda|\,\|v\|$，$|\lambda|=1$。特征值不必是实数：旋转矩阵 $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ 的特征值是 $\pm i$。只有当特征值是实数时，才能进一步断定它是 $\pm1$。

## [multi] 难度3
下列实矩阵中是正规矩阵的有

- (x) $\begin{pmatrix}1&2\\2&3\end{pmatrix}$
- (x) $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$
- (x) $\begin{pmatrix}1&-1\\1&1\end{pmatrix}$
- ( ) $\begin{pmatrix}1&1\\0&1\end{pmatrix}$

### 解析
实矩阵正规的条件是 $A^{\mathrm T}A=AA^{\mathrm T}$。对称矩阵 $\begin{pmatrix}1&2\\2&3\end{pmatrix}$ 自然满足。$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ 是正交矩阵，两边都是 $I$。$\begin{pmatrix}1&-1\\1&1\end{pmatrix}$：$A^{\mathrm T}A=AA^{\mathrm T}=2I$。而对 $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$：$A^{\mathrm T}A=\begin{pmatrix}1&1\\1&2\end{pmatrix}$，$AA^{\mathrm T}=\begin{pmatrix}2&1\\1&1\end{pmatrix}$，不相等，它不是正规矩阵（它连对角化都做不到）。

## [choice] 难度3
设 $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$。下列哪个矩阵 $Q$ 是正交矩阵，并且满足 $Q^{\mathrm T}AQ=\operatorname{diag}(3,-1)$？

- ( ) $\begin{pmatrix}1&1\\1&-1\end{pmatrix}$
- ( ) $\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$
- (x) $\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$
- ( ) $\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$

### 解析
$p_A(\lambda)=\lambda^2-2\lambda-3$，特征值 $3$、$-1$，对应特征向量 $(1,1)^{\mathrm T}$、$(1,-1)^{\mathrm T}$。$Q$ 的第一列应是属于 $3$ 的单位特征向量，第二列是属于 $-1$ 的，所以 $Q=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$。不带系数或系数为 $\frac12$ 的矩阵列长度不是 $1$，不是正交矩阵；$\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ 是正交矩阵，但两列的顺序反了，得到的是 $\operatorname{diag}(-1,3)$。

## [tf] 难度3
若实矩阵 $A$ 可对角化且特征值全为实数，则 $A$ 是对称矩阵。

= 错

### 解析
$A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ 有两个不同的实特征值 $1,2$，可对角化，但不对称。对称等价的是“可用**正交**矩阵对角化”，即特征向量能选成两两正交；这个 $A$ 的特征向量 $(1,0)^{\mathrm T}$ 与 $(1,1)^{\mathrm T}$ 不正交。

## [fill] 难度3
设 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$。当 $x$ 取遍 $\R^2$ 中所有单位向量时，$x^{\mathrm T}Ax$ 的最大值是 ____

= 3

### 解析
对单位向量，$x^{\mathrm T}Ax$ 就是 Rayleigh 商，其最大值是最大特征值。$A$ 的特征值是 $1$ 和 $3$，最大值为 $3$，在 $x=\frac1{\sqrt2}(1,1)^{\mathrm T}$ 处取到。也可以直接算：$x^{\mathrm T}Ax=2x_1^2+2x_1x_2+2x_2^2=2+2x_1x_2$，而 $x_1x_2\le\frac12(x_1^2+x_2^2)=\frac12$。

## [choice] 难度4
设 $A$ 是 $3$ 阶实对称矩阵，特征值为 $1,1,4$，且 $(1,1,1)^{\mathrm T}$ 是属于特征值 $4$ 的特征向量。则 $A$ 等于

- ( ) $\begin{pmatrix}4&1&1\\1&4&1\\1&1&4\end{pmatrix}$
- ( ) $\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}$
- ( ) $\begin{pmatrix}2&-1&-1\\-1&2&-1\\-1&-1&2\end{pmatrix}$
- (x) $\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$

### 解析
令 $q=\frac1{\sqrt3}(1,1,1)^{\mathrm T}$。属于 $1$ 的特征子空间是 $q$ 的正交补，到它上面的投影矩阵是 $I-qq^{\mathrm T}$。由谱分解，

$$A=4qq^{\mathrm T}+1\cdot(I-qq^{\mathrm T})=I+3qq^{\mathrm T}=I+J,$$

其中 $J=3qq^{\mathrm T}$ 是元素全为 $1$ 的矩阵。所以 $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$。其余三个矩阵也都以 $(1,1,1)^{\mathrm T}$ 为特征向量，但特征值不对。注意 $J$ 的特征值是 $3,0,0$：对角元为 $4$、其余为 $1$ 的矩阵是 $3I+J$，特征值为 $6,3,3$；元素全为 $1$ 的矩阵是 $J$ 本身，特征值为 $3,0,0$；对角元为 $2$、其余为 $-1$ 的矩阵是 $3I-J$，特征值为 $0,3,3$。

## [open] 难度4
设 $A$ 是实对称矩阵，且存在正整数 $k$ 使 $A^k=O$。证明 $A=O$。

### 解析
由谱定理，存在正交矩阵 $Q$ 使 $A=Q\Lambda Q^{\mathrm T}$，$\Lambda=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$。于是

$$O=A^k=Q\Lambda^kQ^{\mathrm T},$$

两边左乘 $Q^{\mathrm T}$、右乘 $Q$，得 $\Lambda^k=O$，即每个 $\lambda_i^k=0$，所以 $\lambda_i=0$，$\Lambda=O$，从而 $A=Q\,O\,Q^{\mathrm T}=O$。

这个结论依赖于对称性：$\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 的平方是零矩阵，但它本身非零。差别在于它不可对角化。

## [open] 难度4
设 $A$ 是实反对称矩阵（$A^{\mathrm T}=-A$）。证明：

（1）$A$ 的复特征值都是纯虚数或 $0$；

（2）$I+A$ 可逆。

### 解析
（1）设 $Av=\lambda v$，$v\in\C^n$，$v\ne0$。令 $s=\bar v^{\mathrm T}Av$，则 $s=\lambda\,\bar v^{\mathrm T}v$，其中 $\bar v^{\mathrm T}v=\sum|v_i|^2>0$ 是正实数。

计算 $s$ 的共轭。$A$ 是实矩阵，所以 $\bar s=v^{\mathrm T}A\bar v$。一个数的转置等于自己，于是

$$\bar s=\left(v^{\mathrm T}A\bar v\right)^{\mathrm T}=\bar v^{\mathrm T}A^{\mathrm T}v=-\bar v^{\mathrm T}Av=-s.$$

$\bar s=-s$ 说明 $s$ 的实部为 $0$。因此 $\lambda=\dfrac{s}{\bar v^{\mathrm T}v}$ 的实部也是 $0$，即 $\lambda$ 是纯虚数或 $0$。

（2）$I+A$ 不可逆当且仅当存在非零 $v$ 使 $(I+A)v=0$，即 $Av=-v$，也就是 $-1$ 是 $A$ 的特征值。但由（1），$A$ 的特征值实部都是 $0$，$-1$ 不可能是特征值。所以 $I+A$ 可逆。

## [open] 难度5
设 $T=(t_{ij})$ 是 $n$ 阶复上三角矩阵（$i>j$ 时 $t_{ij}=0$），并且 $T^{\mathrm H}T=TT^{\mathrm H}$。证明 $T$ 是对角矩阵。

### 解析
先写出两个乘积的对角元。$T^{\mathrm H}T$ 的第 $k$ 个对角元是 $T$ 的第 $k$ **列**各元素模的平方和；$TT^{\mathrm H}$ 的第 $k$ 个对角元是 $T$ 的第 $k$ **行**各元素模的平方和。由于 $T$ 是上三角矩阵，

$$(T^{\mathrm H}T)_{kk}=\sum_{i\le k}|t_{ik}|^2,\qquad(TT^{\mathrm H})_{kk}=\sum_{j\ge k}|t_{kj}|^2.$$

对 $k$ 归纳证明：$T$ 的第 $k$ 行除对角元外全为 $0$。

$k=1$：第 $1$ 列只有 $t_{11}$ 可能非零，所以 $(T^{\mathrm H}T)_{11}=|t_{11}|^2$；而 $(TT^{\mathrm H})_{11}=|t_{11}|^2+\sum_{j>1}|t_{1j}|^2$。两者相等，所以 $t_{1j}=0$（$j>1$）。

设第 $1,\dots,k-1$ 行除对角元外全为 $0$。那么第 $k$ 列中位于对角线上方的元素 $t_{ik}$（$i<k$）都是前 $k-1$ 行的非对角元，全为 $0$，于是 $(T^{\mathrm H}T)_{kk}=|t_{kk}|^2$。而 $(TT^{\mathrm H})_{kk}=|t_{kk}|^2+\sum_{j>k}|t_{kj}|^2$。两者相等，所以 $t_{kj}=0$（$j>k$）。

归纳完成，$T$ 的所有非对角元都是 $0$，$T$ 是对角矩阵。

这正是“正规矩阵可酉对角化”证明的最后一步：正规矩阵酉相似于一个上三角矩阵，而这个上三角矩阵仍然正规，所以只能是对角的。
