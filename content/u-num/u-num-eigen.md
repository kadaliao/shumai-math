---
id: u-num-eigen
summary: 用幂法、反幂法和 QR 算法数值计算矩阵的特征值与特征向量，理解它们的收敛速度由什么决定。
---

# 直觉

线性代数课上求特征值的标准流程是：写出特征多项式 $\det(\lambda I-A)$，求它的根。这个流程对 $2$ 阶、$3$ 阶矩阵没问题，到了实际计算里却行不通，原因有两个。第一，五次及更高次的一般多项式方程没有根式解，所以**任何**求特征值的算法都不可能在有限步内给出精确答案，只能是迭代法。第二，多项式的根对系数的扰动可以极端敏感，先算系数再求根，等于把一个可能很良态的问题变成病态问题。

那么该怎么迭代？一个朴素的观察：把一个向量反复乘以 $A$，会发生什么？把向量按特征向量展开，每乘一次 $A$，各个分量分别被放大 $\lambda_i$ 倍。乘的次数多了，模最大的特征值对应的分量就会“一家独大”，向量的方向越来越接近那个特征向量。这就是幂法，谷歌早期的网页排序算法 PageRank 本质上就是对一个巨大的矩阵做幂法。

幂法只能求出模最大的那个特征值。想求别的特征值，可以先对矩阵做一点手脚：把 $A$ 换成 $(A-\sigma I)^{-1}$，离 $\sigma$ 最近的特征值就变成了模最大的，这是反幂法。想一次求出全部特征值，则要靠二十世纪最重要的算法之一——QR 算法，它可以看作同时对一整组向量做幂法并不断正交化。

# 讲解

## 特征值的粗略定位：Gershgorin 圆盘定理

迭代之前，往往需要对特征值的位置有个大概的了解。

**定理（Gershgorin）。** 设 $A=(a_{ij})$ 是 $n$ 阶复矩阵，记 $R_i=\sum_{j\ne i}|a_{ij}|$。则 $A$ 的每个特征值都落在某个圆盘

$$D_i=\{z\in\C:\ |z-a_{ii}|\le R_i\}$$

之中，即全部特征值都在 $D_1\cup\cdots\cup D_n$ 内。

证明：设 $Ax=\lambda x$，$x\ne0$，取 $x$ 的绝对值最大的分量 $x_i$。第 $i$ 个方程给出 $(\lambda-a_{ii})x_i=\sum_{j\ne i}a_{ij}x_j$，两边取绝对值再除以 $|x_i|$ 即得 $|\lambda-a_{ii}|\le R_i$。这个定理只用到矩阵的元素，就能给出特征值的范围，常用来选位移或估计谱半径。

## 幂法

**假设。** $A$ 是 $n$ 阶实矩阵，可对角化，特征值按模排列为

$$|\lambda_1|>|\lambda_2|\ge\cdots\ge|\lambda_n|,$$

对应的特征向量为 $v_1,\dots,v_n$。$\lambda_1$ 称为主特征值。

把初始向量展开为 $x_0=c_1v_1+\cdots+c_nv_n$，并假定 $c_1\ne0$。则

$$A^kx_0=\lambda_1^k\left[c_1v_1+\sum_{i=2}^{n}c_i\left(\frac{\lambda_i}{\lambda_1}\right)^kv_i\right].$$

方括号里除第一项外都趋于零，所以 $A^kx_0$ 的方向趋于 $v_1$ 的方向，偏差的量级是 $\left|\dfrac{\lambda_2}{\lambda_1}\right|^k$。

为避免 $\lambda_1^k$ 造成上溢或下溢，每步都要归一化。**算法**（取 $x_0\ne0$，对 $k=1,2,\dots$）：

1. $y_k=Ax_{k-1}$；
2. 取 $\mu_k$ 为 $y_k$ 中绝对值最大的分量（带符号）；
3. $x_k=\dfrac{y_k}{\mu_k}$。

**结论。** 在上述假设下，$\mu_k\to\lambda_1$，$x_k$ 收敛到 $\lambda_1$ 的一个特征向量，误差按 $O\left(\left|\dfrac{\lambda_2}{\lambda_1}\right|^k\right)$ 衰减，是线性收敛。

几点说明：

- 收敛速度取决于比值 $\left|\dfrac{\lambda_2}{\lambda_1}\right|$，它接近 $1$ 时收敛很慢。
- 若模最大的特征值不止一个（如 $\lambda_1=-\lambda_2$，或一对共轭复特征值），上述结论不成立，向量序列会来回摆动。
- 这里还默认 $v_1$ 中绝对值最大的分量只有一个，或者有几个但符号相同。若它们符号相反（如 $v_1=(1,-1)^{\mathsf T}$），“绝对值最大的分量”可能在它们之间来回跳动，$\mu_k$ 与 $\lambda_1$ 会差一个负号，例如 $A=\begin{pmatrix}1&-2\\-2&1\end{pmatrix}$，$\lambda_1=3$，取 $x_0=(1,0)^{\mathsf T}$ 却得到 $\mu_k\to-3$。补救办法是始终用同一个下标的分量归一化，或者用下面的 Rayleigh 商估计特征值。
- 条件 $c_1\ne0$ 在实际计算中不必担心：即使初始向量恰好没有 $v_1$ 方向的分量，舍入误差也会把它引进来。
- 每步只需一次矩阵乘向量，特别适合大型稀疏矩阵。

**Rayleigh 商。** 对非零向量 $x$，定义 $R(x)=\dfrac{x^{\mathsf T}Ax}{x^{\mathsf T}x}$。若 $x$ 恰是特征向量，则 $R(x)$ 就是对应的特征值。当 $A$ **对称**时，Rayleigh 商有一个很好的性质：若 $x$ 与特征向量的偏差是 $\varepsilon$ 量级，$R(x)$ 与特征值的偏差只有 $\varepsilon^2$ 量级。所以对称矩阵的幂法若用 $R(x_k)$ 作为特征值的估计，收敛比率是 $\left|\dfrac{\lambda_2}{\lambda_1}\right|^2$。

## 位移与反幂法

两个简单的事实是一切加速技巧的基础：

- $A-\sigma I$ 的特征值是 $\lambda_i-\sigma$，特征向量不变；
- 若 $A$ 可逆，$A^{-1}$ 的特征值是 $\dfrac{1}{\lambda_i}$，特征向量不变。

合起来，$(A-\sigma I)^{-1}$ 的特征值是 $\dfrac{1}{\lambda_i-\sigma}$。对它作幂法，“模最大”的就是离 $\sigma$ **最近**的那个特征值 $\lambda_J$ 对应的 $\dfrac{1}{\lambda_J-\sigma}$。这就是带位移的**反幂法**：

1. 解方程组 $(A-\sigma I)y_k=x_{k-1}$；
2. 取 $\mu_k$ 为 $y_k$ 中绝对值最大的分量，$x_k=\dfrac{y_k}{\mu_k}$。

则 $x_k$ 收敛到 $\lambda_J$ 的特征向量，$\mu_k\to\dfrac{1}{\lambda_J-\sigma}$，于是 $\lambda_J\approx\sigma+\dfrac{1}{\mu_k}$。设 $\lambda_K$ 是离 $\sigma$ 第二近的特征值，收敛比率为

$$\left|\frac{\lambda_J-\sigma}{\lambda_K-\sigma}\right|.$$

$\sigma$ 取得越接近 $\lambda_J$，这个比率越小，收敛越快。实现时不求逆矩阵，而是对 $A-\sigma I$ 作一次 $LU$ 分解，以后每步只做前代和回代。取 $\sigma=0$ 就是求模最小特征值的（不带位移的）反幂法。反幂法是已知特征值的近似值后求特征向量的标准方法。如果每一步都用当前的 Rayleigh 商更新位移，就得到 Rayleigh 商迭代，对对称矩阵它是三阶收敛的，代价是每步都要重新分解。

## QR 算法

任何实方阵都可以分解为 $A=QR$，其中 $Q$ 是正交矩阵，$R$ 是上三角矩阵（$A$ 可逆时，对列向量作 Gram–Schmidt 正交化即得）。**基本 QR 迭代**是：令 $A_0=A$，对 $k=0,1,2,\dots$

$$A_k=Q_kR_k\ (\text{作 QR 分解}),\qquad A_{k+1}=R_kQ_k\ (\text{把两个因子倒过来相乘}).$$

因为 $R_k=Q_k^{\mathsf T}A_k$，所以

$$A_{k+1}=Q_k^{\mathsf T}A_kQ_k,$$

每个 $A_k$ 都与 $A$ 正交相似，特征值完全相同；若 $A$ 对称，则每个 $A_k$ 都对称。

**收敛定理（基本形式）。** 设 $A$ 的特征值满足 $|\lambda_1|>|\lambda_2|>\cdots>|\lambda_n|>0$。则在一般情形下，$A_k$ 对角线以下的元素趋于零，对角元依次趋于 $\lambda_1,\dots,\lambda_n$；位置 $(i,j)$（$i>j$）上的元素按 $\left|\dfrac{\lambda_i}{\lambda_j}\right|^k$ 的速度衰减。特别地，$A$ 对称时 $A_k$ 趋于对角矩阵。

直接这样做每步要 $O(n^3)$ 的工作量，而且当相邻特征值的模接近时收敛很慢。实用的 QR 算法有三个关键改进：

- **预处理**：先用正交相似变换把 $A$ 化为上 Hessenberg 形（次对角线以下全为零；对称时就是三对角形），只做一次，工作量 $O(n^3)$。QR 迭代保持这种形状，而对 Hessenberg 矩阵做一步 QR 迭代只需 $O(n^2)$（三对角时 $O(n)$）。
- **位移**：改为 $A_k-\sigma_kI=Q_kR_k$，$A_{k+1}=R_kQ_k+\sigma_kI$，仍然是正交相似变换。位移取在右下角元素附近时，最后一行的次对角元收敛极快，道理与带位移的反幂法相同。
- **收缩**：一旦某个次对角元小到可以忽略，矩阵就分裂成两个较小的问题，分别处理。

经过这些改进，求出一个 $n$ 阶稠密矩阵的全部特征值总共只需 $O(n^3)$ 的工作量，这是目前稠密矩阵特征值计算的标准算法。

| 方法 | 求什么 | 每步工作 | 收敛速度 |
| --- | --- | --- | --- |
| 幂法 | 模最大的特征值及特征向量 | 一次矩阵乘向量 | 线性，比率 $\lvert\lambda_2/\lambda_1\rvert$ |
| 反幂法（位移 $\sigma$） | 离 $\sigma$ 最近的特征值及特征向量 | 解一次方程组 | 线性，比率 $\lvert\lambda_J-\sigma\rvert/\lvert\lambda_K-\sigma\rvert$ |
| QR 算法 | 全部特征值 | 一次 QR 分解 | 带位移时通常二阶或更高 |

# 例题

## 例 1：幂法

用幂法求 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ 的主特征值，取 $x_0=(1,0)^{\mathsf T}$。

### 解

精确的特征值是 $3$ 和 $1$，主特征向量是 $(1,1)^{\mathsf T}$，预计收敛比率为 $\dfrac13$。按算法逐步计算：

| $k$ | $y_k=Ax_{k-1}$ | $\mu_k$ | $x_k$ | $3-\mu_k$ |
| --- | --- | --- | --- | --- |
| 1 | $(2,\ 1)$ | $2$ | $\left(1,\ \frac12\right)$ | $1$ |
| 2 | $\left(\frac52,\ 2\right)$ | $\frac52=2.5$ | $\left(1,\ \frac45\right)$ | $0.5$ |
| 3 | $\left(\frac{14}{5},\ \frac{13}{5}\right)$ | $\frac{14}{5}=2.8$ | $\left(1,\ \frac{13}{14}\right)$ | $0.2$ |
| 4 | $\left(\frac{41}{14},\ \frac{40}{14}\right)$ | $\frac{41}{14}\approx2.929$ | $\left(1,\ \frac{40}{41}\right)$ | $0.071$ |
| 5 | $\left(\frac{122}{41},\ \frac{121}{41}\right)$ | $\frac{122}{41}\approx2.976$ | $\left(1,\ \frac{121}{122}\right)$ | $0.024$ |

误差 $1,\ 0.5,\ 0.2,\ 0.071,\ 0.024$ 相邻之比趋于 $\dfrac13$，与理论一致；$x_k$ 趋于 $(1,1)^{\mathsf T}$。

再看 Rayleigh 商。对 $x_2=\left(1,\dfrac45\right)^{\mathsf T}$：

$$R(x_2)=\frac{2\cdot1+2\cdot1\cdot\frac45+2\cdot\frac{16}{25}}{1+\frac{16}{25}}=\frac{4.88}{1.64}=\frac{122}{41}\approx2.976.$$

只迭代了两步的向量，Rayleigh 商就达到了 $\mu_5$ 的精度。这是因为 $A$ 对称，Rayleigh 商的误差按 $\left(\dfrac13\right)^2=\dfrac19$ 的比率缩小。

## 例 2：带位移的反幂法

对同一个矩阵 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$，取位移 $\sigma=2.9$，$x_0=(1,0)^{\mathsf T}$，作两步反幂法。

### 解

离 $\sigma=2.9$ 最近的特征值是 $3$，另一个是 $1$，收敛比率为 $\dfrac{|3-2.9|}{|1-2.9|}=\dfrac{0.1}{1.9}\approx0.053$，远小于幂法的 $\dfrac13$。

$A-\sigma I=\begin{pmatrix}-0.9&1\\1&-0.9\end{pmatrix}$，行列式为 $0.81-1=-0.19$，所以

$$(A-\sigma I)^{-1}=\frac{1}{-0.19}\begin{pmatrix}-0.9&-1\\-1&-0.9\end{pmatrix}=\frac{1}{0.19}\begin{pmatrix}0.9&1\\1&0.9\end{pmatrix}.$$

（这里为了手算直接写出了逆矩阵；实际程序中是解方程组。）

**第 1 步：** $y_1=\dfrac{1}{0.19}(0.9,\ 1)^{\mathsf T}\approx(4.737,\ 5.263)^{\mathsf T}$，$\mu_1=5.263$，$x_1=(0.9,\ 1)^{\mathsf T}$。特征值的估计：$\sigma+\dfrac{1}{\mu_1}=2.9+0.19=3.09$。

**第 2 步：** $y_2=\dfrac{1}{0.19}(0.81+1,\ 0.9+0.9)^{\mathsf T}=\dfrac{1}{0.19}(1.81,\ 1.8)^{\mathsf T}\approx(9.526,\ 9.474)^{\mathsf T}$，$\mu_2=9.526$，$x_2\approx(1,\ 0.9945)^{\mathsf T}$。特征值的估计：$2.9+\dfrac{1}{9.526}\approx3.0050$。

两步之后特征向量的误差已降到 $0.006$ 左右，而例 1 中幂法走了 $5$ 步误差还有 $0.008$。位移离目标越近，效果越明显。

## 例 3：一步 QR 迭代

对 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ 作一步基本 QR 迭代，求 $A_1$。

### 解

**QR 分解。** 第一列 $a_1=(2,1)^{\mathsf T}$，长度 $\sqrt5$，单位化得 $q_1=\dfrac{1}{\sqrt5}(2,1)^{\mathsf T}$；与它正交的单位向量取 $q_2=\dfrac{1}{\sqrt5}(-1,2)^{\mathsf T}$。于是

$$Q=\frac{1}{\sqrt5}\begin{pmatrix}2&-1\\1&2\end{pmatrix},\qquad R=Q^{\mathsf T}A=\frac{1}{\sqrt5}\begin{pmatrix}2&1\\-1&2\end{pmatrix}\begin{pmatrix}2&1\\1&2\end{pmatrix}=\frac{1}{\sqrt5}\begin{pmatrix}5&4\\0&3\end{pmatrix}.$$

**倒过来相乘。**

$$A_1=RQ=\frac15\begin{pmatrix}5&4\\0&3\end{pmatrix}\begin{pmatrix}2&-1\\1&2\end{pmatrix}=\frac15\begin{pmatrix}14&3\\3&6\end{pmatrix}=\begin{pmatrix}2.8&0.6\\0.6&1.2\end{pmatrix}.$$

检验：$A_1$ 仍对称，迹 $2.8+1.2=4$、行列式 $3.36-0.36=3$ 都与 $A$ 相同，所以特征值不变。非对角元从 $1$ 减小到 $0.6$，对角元 $2.8$、$1.2$ 向特征值 $3$、$1$ 靠拢。继续迭代，非对角元依次为 $0.2195,\ 0.0740,\ 0.0247,\dots$，每步约乘以 $\dfrac{|\lambda_2|}{|\lambda_1|}=\dfrac13$。

# 易错点

- 认为可以“先求特征多项式再求根”来数值计算特征值。多项式求根对系数扰动可能极其敏感，这条路数值上不可取；实际做法恰恰相反，求多项式的根常常转化为求友矩阵的特征值。
- 忽视幂法的前提。主特征值必须在模的意义下严格占优；遇到 $\lambda_1=-\lambda_2$ 或共轭复特征值时，幂法的向量序列不收敛。
- 把反幂法理解成“先求 $A^{-1}$ 再做幂法”。实际是每步解一个线性方程组，系数矩阵只分解一次。
- 以为位移取得离特征值很近时 $A-\sigma I$ 接近奇异，反幂法会失效。事实上这时解方程组的误差主要落在所求特征向量的方向上，反而有利于收敛。
- 混淆 QR 分解与 QR 算法。QR 分解是一次矩阵分解；QR 算法是反复“分解、交换次序相乘”的迭代过程，每一步都是正交相似变换。

# 题库

## [fill] 难度1
设 $A=\begin{pmatrix}2&1\\1&3\end{pmatrix}$，$x=(1,1)^{\mathsf T}$，则 Rayleigh 商 $R(x)=\dfrac{x^{\mathsf T}Ax}{x^{\mathsf T}x}=$ ____

= 7/2

### 解析
$Ax=(3,4)^{\mathsf T}$，$x^{\mathsf T}Ax=3+4=7$，$x^{\mathsf T}x=2$，所以 $R(x)=\dfrac72=3.5$。$A$ 的最大特征值是 $\dfrac{5+\sqrt5}{2}\approx3.618$，Rayleigh 商给出了它的一个不错的近似。

## [fill] 难度2
用幂法求 $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$ 的主特征值，取 $x_0=(1,0)^{\mathsf T}$，每步令 $y_k=Ax_{k-1}$，$\mu_k$ 为 $y_k$ 中绝对值最大的分量，$x_k=\dfrac{y_k}{\mu_k}$。则 $\mu_2=$ ____

= 9/2

### 解析
第 $1$ 步：$y_1=Ax_0=(4,2)^{\mathsf T}$，$\mu_1=4$，$x_1=\left(1,\dfrac12\right)^{\mathsf T}$。第 $2$ 步：$y_2=Ax_1=\left(4+\dfrac12,\ 2+\dfrac32\right)^{\mathsf T}=\left(\dfrac92,\dfrac72\right)^{\mathsf T}$，$\mu_2=\dfrac92$。$A$ 的特征值是 $5$ 和 $2$，$\mu_k$ 依次为 $4,\ 4.5,\ 4.78,\dots$，逐渐趋于 $5$。

## [choice] 难度2
设 $A=\begin{pmatrix}5&1&0\\1&0&1\\0&1&-5\end{pmatrix}$。仅根据 Gershgorin 圆盘定理，就可以断定下列哪个数不是 $A$ 的特征值？

- ( ) $4.5$
- (x) $3$
- ( ) $-1$
- ( ) $-5.2$

### 解析
三个圆盘分别是 $|z-5|\le1$、$|z|\le2$、$|z+5|\le1$。$A$ 是实对称矩阵，特征值都是实数，所以它们落在区间 $[4,6]$、$[-2,2]$、$[-6,-4]$ 的并集里。$3$ 不在其中，一定不是特征值；$4.5$、$-1$、$-5.2$ 都落在某个圆盘内，仅凭这个定理无法排除。（实际的特征值是 $0$ 和 $\pm3\sqrt3\approx\pm5.196$。）

## [fill] 难度3
设 $3$ 阶矩阵 $A$ 的特征值为 $1$、$4$、$10$。用位移 $\sigma=3.5$ 的反幂法（即对 $(A-\sigma I)^{-1}$ 作幂法）求 $\lambda=4$ 对应的特征向量，其线性收敛的比率 $\left|\dfrac{\lambda_J-\sigma}{\lambda_K-\sigma}\right|$ 等于 ____

= 1/5

### 解析
三个特征值到 $\sigma=3.5$ 的距离分别是 $2.5$、$0.5$、$6.5$。最近的是 $\lambda_J=4$，第二近的是 $\lambda_K=1$，所以比率为 $\dfrac{0.5}{2.5}=\dfrac15$。等价地，$(A-\sigma I)^{-1}$ 的特征值为 $-0.4$、$2$、$\dfrac{1}{6.5}$，模第二大与模最大的比是 $\dfrac{0.4}{2}=\dfrac15$。注意第二近的是 $1$ 而不是 $10$。

## [tf] 难度3
设实矩阵 $A$ 可对角化，模最大的特征值恰有两个：$\lambda_1=2$ 与 $\lambda_2=-2$，其余特征值的模都小于 $2$。那么对一般的初始向量，幂法产生的归一化向量序列 $x_k$ 仍然收敛到 $\lambda_1=2$ 的特征向量。

= 错

### 解析
幂法收敛的前提是主特征值在模的意义下严格占优。这里 $A^kx_0\approx2^k\left[c_1v_1+(-1)^kc_2v_2\right]$，方括号内随 $k$ 的奇偶来回切换，方向不收敛。例如 $A=\begin{pmatrix}1&3\\1&-1\end{pmatrix}$（特征值 $\pm2$），取 $x_0=(1,0)^{\mathsf T}$：$x_1=(1,1)^{\mathsf T}$，$x_2=(1,0)^{\mathsf T}$，此后在这两个向量之间循环。补救办法是对 $A^2$ 或带位移的 $A-\sigma I$ 作幂法。

## [multi] 难度3
设 $A$ 可逆、可对角化，且按模最小的特征值只有一个。下列说法正确的有

- (x) 对 $A^{-1}$ 作幂法（即不带位移的反幂法），可以求出 $A$ 的按模最小的特征值
- (x) 带位移的反幂法中，位移 $\sigma$ 越接近目标特征值，收敛越快
- ( ) 使用固定位移的反幂法时，每一步迭代都必须重新对 $A-\sigma I$ 作一次 $LU$ 分解
- (x) 实用的 QR 算法先把矩阵正交相似地约化为上 Hessenberg 形，目的是降低每步迭代的工作量

### 解析
$A^{-1}$ 的特征值是 $\dfrac{1}{\lambda_i}$，其中模最大的对应 $A$ 的模最小特征值。反幂法的收敛比率是 $\left|\dfrac{\lambda_J-\sigma}{\lambda_K-\sigma}\right|$，$\sigma$ 越接近 $\lambda_J$ 分子越小。位移固定时系数矩阵 $A-\sigma I$ 不变，$LU$ 分解只需做一次，以后每步只做前代和回代。对 Hessenberg 矩阵作一步 QR 迭代只需 $O(n^2)$ 的工作量，而对一般矩阵需要 $O(n^3)$。

## [choice] 难度4
对 $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ 作不带位移的基本 QR 迭代 $A_k=Q_kR_k$，$A_{k+1}=R_kQ_k$（约定 $R_k$ 的对角元为正）。下列结论正确的是

- (x) 对所有 $k$ 都有 $A_k=A$，迭代不收敛到对角矩阵
- ( ) $A_1=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$，一步就得到全部特征值
- ( ) $A_k$ 逐渐趋于 $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$，但需要无穷多步
- ( ) $A$ 没有 QR 分解，迭代无法进行

### 解析
$A$ 本身就是正交矩阵，它的 QR 分解是 $Q_0=A$，$R_0=I$。于是 $A_1=R_0Q_0=A$，迭代原地不动。原因在于 $A$ 的两个特征值 $1$ 和 $-1$ 的模相等，不满足基本 QR 迭代收敛定理的条件 $|\lambda_1|>|\lambda_2|$。引入位移可以打破这种对称：例如取 $\sigma=1$，对 $A-I$ 作一步带位移的 QR 迭代，就能分离出特征值。

## [open] 难度4
（1）证明 Gershgorin 圆盘定理：设 $\lambda$ 是 $n$ 阶复矩阵 $A=(a_{ij})$ 的特征值，则存在 $i$ 使得 $|\lambda-a_{ii}|\le\sum_{j\ne i}|a_{ij}|$。

（2）利用（1）证明：严格对角占优矩阵（每行都有 $|a_{ii}|>\sum_{j\ne i}|a_{ij}|$）一定可逆。

（3）设 $A$ 是严格对角占优的实对称矩阵，且对角元全为正。证明 $A$ 的特征值全为正数。

### 解析
（1）设 $Ax=\lambda x$，$x\ne0$。取下标 $i$ 使 $|x_i|=\max_j|x_j|$，则 $|x_i|>0$。$Ax=\lambda x$ 的第 $i$ 个分量是 $\sum_ja_{ij}x_j=\lambda x_i$，移项得

$$(\lambda-a_{ii})x_i=\sum_{j\ne i}a_{ij}x_j.$$

取绝对值并利用 $|x_j|\le|x_i|$：

$$|\lambda-a_{ii}|\,|x_i|\le\sum_{j\ne i}|a_{ij}|\,|x_j|\le|x_i|\sum_{j\ne i}|a_{ij}|.$$

两边除以 $|x_i|$ 即得结论。

（2）若 $A$ 不可逆，则 $0$ 是 $A$ 的特征值。由（1），存在 $i$ 使 $|0-a_{ii}|\le\sum_{j\ne i}|a_{ij}|$，即 $|a_{ii}|\le\sum_{j\ne i}|a_{ij}|$，与严格对角占优矛盾。所以 $A$ 可逆。

（3）实对称矩阵的特征值都是实数。设 $\lambda$ 是 $A$ 的特征值，由（1）存在 $i$ 使 $|\lambda-a_{ii}|\le\sum_{j\ne i}|a_{ij}|$，于是

$$\lambda\ge a_{ii}-\sum_{j\ne i}|a_{ij}|=|a_{ii}|-\sum_{j\ne i}|a_{ij}|>0,$$

这里用到 $a_{ii}>0$ 和严格对角占优。所以特征值全为正，即这样的矩阵是正定的。

## [open] 难度5
设 $A$ 是 $n$ 阶实对称矩阵，最小、最大特征值分别为 $\lambda_{\min}$、$\lambda_{\max}$；$\lambda$ 是 $A$ 的一个特征值，$v$ 是对应的单位特征向量。设 $x=v+\varepsilon w$，其中 $w$ 是与 $v$ 正交的单位向量，$\varepsilon$ 是实数。证明 Rayleigh 商 $R(x)=\dfrac{x^{\mathsf T}Ax}{x^{\mathsf T}x}$ 满足

$$R(x)-\lambda=\frac{\varepsilon^2\,(w^{\mathsf T}Aw-\lambda)}{1+\varepsilon^2},\qquad\text{从而}\quad|R(x)-\lambda|\le(\lambda_{\max}-\lambda_{\min})\,\varepsilon^2.$$

### 解析
**计算分母。** 因为 $v^{\mathsf T}v=w^{\mathsf T}w=1$，$v^{\mathsf T}w=0$，所以 $x^{\mathsf T}x=1+\varepsilon^2$。

**计算分子。** 展开

$$x^{\mathsf T}Ax=v^{\mathsf T}Av+\varepsilon\,v^{\mathsf T}Aw+\varepsilon\,w^{\mathsf T}Av+\varepsilon^2w^{\mathsf T}Aw.$$

由 $Av=\lambda v$ 得 $v^{\mathsf T}Av=\lambda$，$w^{\mathsf T}Av=\lambda\,w^{\mathsf T}v=0$。又因为 $A$ 对称，$v^{\mathsf T}Aw=(Av)^{\mathsf T}w=\lambda\,v^{\mathsf T}w=0$。两个交叉项都消失了，所以 $x^{\mathsf T}Ax=\lambda+\varepsilon^2w^{\mathsf T}Aw$。

**相除并相减。**

$$R(x)-\lambda=\frac{\lambda+\varepsilon^2w^{\mathsf T}Aw}{1+\varepsilon^2}-\lambda=\frac{\varepsilon^2\,(w^{\mathsf T}Aw-\lambda)}{1+\varepsilon^2}.$$

**估计。** 由谱定理，$A$ 有一组标准正交的特征向量 $u_1,\dots,u_n$，对应特征值 $\lambda_1,\dots,\lambda_n$。把单位向量 $w$ 展开为 $w=\sum t_iu_i$，则 $\sum t_i^2=1$，$w^{\mathsf T}Aw=\sum\lambda_it_i^2$ 是各特征值的加权平均，所以 $\lambda_{\min}\le w^{\mathsf T}Aw\le\lambda_{\max}$。而 $\lambda$ 本身也在 $[\lambda_{\min},\lambda_{\max}]$ 内，故 $|w^{\mathsf T}Aw-\lambda|\le\lambda_{\max}-\lambda_{\min}$。再由 $\dfrac{1}{1+\varepsilon^2}\le1$ 得

$$|R(x)-\lambda|\le(\lambda_{\max}-\lambda_{\min})\,\varepsilon^2.$$

结论的意义：特征向量有 $\varepsilon$ 量级的误差时，Rayleigh 商给出的特征值只有 $\varepsilon^2$ 量级的误差。证明中关键的一步是对称性使交叉项 $v^{\mathsf T}Aw$ 消失；对非对称矩阵这一项一般不为零，Rayleigh 商的误差只有 $\varepsilon$ 量级。
