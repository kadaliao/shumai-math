---
id: u-num-iter
summary: 用 Jacobi、Gauss–Seidel 迭代和共轭梯度法求解大型线性方程组，并用谱半径判断收敛。
---

# 直觉

把一块金属板划分成 $1000\times1000$ 的网格来模拟温度分布，未知数就有 $10^6$ 个，系数矩阵是 $10^6$ 阶的。好在每个格点只和上下左右四个邻居有关系，矩阵每行只有 $5$ 个非零元，其余全是零。这种矩阵叫稀疏矩阵。如果对它做 $LU$ 分解，工作量按 $\dfrac{n^3}{3}$ 计是 $10^{17}$ 量级，而且消元过程会把大量的零“填”成非零，内存根本装不下。直接法在这里走不通。

换个思路：稀疏矩阵乘一个向量很便宜，只需要大约 $5\times10^6$ 次乘法。能不能只靠“矩阵乘向量”这一种操作，从一个猜测出发，一步步把解改进到够用？这就是迭代法。最朴素的改进方式是：从第 $i$ 个方程里把 $x_i$ 解出来，用其他分量的当前值去更新它。全部用旧值更新叫 Jacobi 迭代；算出一个新分量就立刻用上，叫 Gauss–Seidel 迭代。

这样的迭代不一定收敛，收敛了也可能很慢。本节前半部分回答“什么时候收敛、收敛多快”，答案藏在迭代矩阵的特征值里。后半部分介绍一种思路完全不同的方法：当 $A$ 对称正定时，解方程组等价于求一个二次函数的最小值，可以沿着精心挑选的方向逐步下降。共轭梯度法就是这样做的，它是求解大型稀疏对称正定方程组的首选方法。

# 讲解

## 矩阵分裂与基本迭代格式

把 $A$ 分裂成 $A=M-N$，其中 $M$ 可逆且容易求解。则 $Ax=b$ 等价于 $Mx=Nx+b$，由此构造迭代

$$x^{(k+1)}=Bx^{(k)}+f,\qquad B=M^{-1}N=I-M^{-1}A,\quad f=M^{-1}b.$$

$B$ 称为**迭代矩阵**。记 $A=D+L+U$，其中 $D$ 是 $A$ 的对角部分，$L$、$U$ 分别是严格下三角和严格上三角部分（假定对角元 $a_{ii}\ne0$）。

**Jacobi 迭代**取 $M=D$：

$$x_i^{(k+1)}=\frac{1}{a_{ii}}\Big(b_i-\sum_{j\ne i}a_{ij}x_j^{(k)}\Big),\qquad B_J=-D^{-1}(L+U).$$

**Gauss–Seidel 迭代**取 $M=D+L$，即计算 $x_i^{(k+1)}$ 时，前面已经算出的新分量立即投入使用：

$$x_i^{(k+1)}=\frac{1}{a_{ii}}\Big(b_i-\sum_{j<i}a_{ij}x_j^{(k+1)}-\sum_{j>i}a_{ij}x_j^{(k)}\Big),\qquad B_{GS}=-(D+L)^{-1}U.$$

实际计算时用分量形式，不需要真的求出 $B$；$B$ 只用于理论分析。在 Gauss–Seidel 迭代的基础上引入松弛因子 $\omega$，取 $x_i^{(k+1)}=(1-\omega)x_i^{(k)}+\omega\,\hat x_i$（$\hat x_i$ 是 Gauss–Seidel 给出的值），就得到 SOR 方法；它收敛的必要条件是 $0<\omega<2$，选好 $\omega$ 可以大幅加速。

## 收敛的充要条件

设 $x^*$ 是精确解，则 $x^*=Bx^*+f$。记误差 $e^{(k)}=x^{(k)}-x^*$，两式相减得

$$e^{(k+1)}=Be^{(k)},\qquad e^{(k)}=B^ke^{(0)}.$$

所以收敛与否完全取决于 $B^k$ 是否趋于零。记 $\rho(B)=\max|\lambda_i(B)|$ 为 $B$ 的**谱半径**。

**定理。** 迭代 $x^{(k+1)}=Bx^{(k)}+f$ 对任意初值 $x^{(0)}$ 都收敛的充要条件是 $\rho(B)<1$。

必要性容易看出：若 $B$ 有特征值 $|\lambda|\ge1$，取 $e^{(0)}$ 为对应的特征向量，则 $e^{(k)}=\lambda^ke^{(0)}$ 不趋于零。充分性在 $B$ 可对角化时也很直接：把 $e^{(0)}$ 按特征向量展开，每个分量乘以 $\lambda_i^k\to0$。一般情形的结论同样成立。

谱半径越小收敛越快：误差大致按 $\rho(B)^k$ 衰减，要把误差缩小到原来的 $10^{-s}$，大约需要 $\dfrac{s\ln10}{-\ln\rho(B)}$ 步。

**一个方便的充分条件。** 对任意诱导范数有 $\rho(B)\le\|B\|$。所以只要某个诱导范数满足 $\|B\|<1$，迭代就收敛，并且有误差估计

$$\|x^{(k)}-x^*\|\le\frac{\|B\|^k}{1-\|B\|}\,\|x^{(1)}-x^{(0)}\|.$$

注意这只是充分条件：$\|B\|\ge1$ 时迭代仍可能收敛，最终的判据是谱半径。

## 由系数矩阵直接判断

计算谱半径并不容易，下面的判别法只看 $A$ 本身。

- 若 $A$ **严格对角占优**，即每一行都有 $|a_{ii}|>\sum_{j\ne i}|a_{ij}|$，则 Jacobi 迭代和 Gauss–Seidel 迭代都收敛。
- 若 $A$ **对称正定**，则 Gauss–Seidel 迭代收敛；Jacobi 迭代此时不一定收敛（若 $2D-A$ 也正定则收敛）。

Jacobi 和 Gauss–Seidel 的收敛性没有必然的蕴含关系。对

$$A_1=\begin{pmatrix}1&2&-2\\1&1&1\\2&2&1\end{pmatrix},\qquad A_2=\begin{pmatrix}2&-1&1\\1&1&1\\1&1&-2\end{pmatrix},$$

$A_1$ 的 Jacobi 迭代矩阵满足 $B_J^3=0$，谱半径为 $0$，三步就得到精确解，而 Gauss–Seidel 迭代矩阵的谱半径是 $2$，发散；$A_2$ 正好相反，$\rho(B_J)=\dfrac{\sqrt5}{2}>1$ 而 $\rho(B_{GS})=\dfrac12$。

## 共轭梯度法

以下设 $A$ 是 $n$ 阶**对称正定**矩阵。考虑二次函数

$$\varphi(x)=\frac12x^{\mathsf T}Ax-b^{\mathsf T}x.$$

设 $x^*=A^{-1}b$，直接展开可得

$$\varphi(x)-\varphi(x^*)=\frac12(x-x^*)^{\mathsf T}A(x-x^*)\ge0,$$

等号仅当 $x=x^*$ 时成立。所以**解方程组 $Ax=b$ 等价于求 $\varphi$ 的最小值点**。$\varphi$ 的梯度是 $Ax-b$，它的相反数恰好是残量 $r=b-Ax$。

**沿一个方向的最优步长。** 从点 $x$ 出发沿方向 $p$ 前进，$\varphi(x+\alpha p)$ 是 $\alpha$ 的二次函数，在

$$\alpha=\frac{p^{\mathsf T}r}{p^{\mathsf T}Ap}$$

处取最小值。若每一步都取 $p=r$（负梯度方向），就得到最速下降法。它每一步都是“局部最优”的，但相邻两步的方向互相垂直，迭代点呈锯齿状前进，当 $A$ 的条件数很大时极慢。

**共轭方向。** 若非零向量 $p_0,p_1,\dots$ 满足 $p_i^{\mathsf T}Ap_j=0$（$i\ne j$），就称它们是 $A$-共轭的。沿一组 $A$-共轭的方向依次做精确的一维极小化，每一步的成果不会被后面的步骤破坏，$n$ 步之后恰好到达最小值点。共轭梯度法（CG）在迭代过程中用当前残量和上一个方向现场构造出下一个共轭方向。取初值 $x_0$，令 $r_0=b-Ax_0$，$p_0=r_0$，对 $k=0,1,2,\dots$：

1. $\alpha_k=\dfrac{r_k^{\mathsf T}r_k}{p_k^{\mathsf T}Ap_k}$；
2. $x_{k+1}=x_k+\alpha_kp_k$；
3. $r_{k+1}=r_k-\alpha_kAp_k$；
4. $\beta_k=\dfrac{r_{k+1}^{\mathsf T}r_{k+1}}{r_k^{\mathsf T}r_k}$；
5. $p_{k+1}=r_{k+1}+\beta_kp_k$。

每步只需一次矩阵乘向量（$Ap_k$）和几次内积，只需保存 $x,r,p,Ap$ 四个向量。

**性质。**

- 残量两两正交：$r_i^{\mathsf T}r_j=0$（$i\ne j$）；方向两两 $A$-共轭：$p_i^{\mathsf T}Ap_j=0$（$i\ne j$）。
- 有限步终止：在精确算术下至多 $n$ 步得到精确解（$\R^n$ 中至多有 $n$ 个两两正交的非零向量）；更精细地，若 $A$ 只有 $m$ 个互不相同的特征值，则至多 $m$ 步。
- 收敛速度：记 $\|v\|_A=\sqrt{v^{\mathsf T}Av}$，$\kappa=\dfrac{\lambda_{\max}(A)}{\lambda_{\min}(A)}$，则

$$\|x_k-x^*\|_A\le2\left(\frac{\sqrt\kappa-1}{\sqrt\kappa+1}\right)^k\|x_0-x^*\|_A.$$

最速下降法相应的收缩因子是 $\dfrac{\kappa-1}{\kappa+1}$。$\kappa=10^4$ 时，前者每步约为 $0.98$，后者约为 $0.9998$，相差百倍。实际计算中由于舍入误差，CG 被当作迭代法使用：对大型问题远不到 $n$ 步就达到所需精度。特征值越集中、条件数越小，收敛越快，这也是“预条件”技术的出发点。

# 例题

## 例 1：Jacobi 与 Gauss–Seidel 的比较

对方程组 $\begin{cases}2x_1+x_2=3,\\x_1+2x_2=3\end{cases}$（精确解 $x^*=(1,1)^{\mathsf T}$），取 $x^{(0)}=(0,0)^{\mathsf T}$，分别用 Jacobi 迭代和 Gauss–Seidel 迭代计算，并求两个迭代矩阵的谱半径。

### 解

**Jacobi 迭代：** $x_1^{(k+1)}=\dfrac{3-x_2^{(k)}}{2}$，$x_2^{(k+1)}=\dfrac{3-x_1^{(k)}}{2}$。依次得到

$$\left(\tfrac32,\tfrac32\right),\quad\left(\tfrac34,\tfrac34\right),\quad\left(\tfrac98,\tfrac98\right),\quad\left(\tfrac{15}{16},\tfrac{15}{16}\right),\ \dots$$

每个分量的误差依次是 $\dfrac12,-\dfrac14,\dfrac18,-\dfrac1{16}$，每步乘以 $-\dfrac12$。

**Gauss–Seidel 迭代：** $x_1^{(k+1)}=\dfrac{3-x_2^{(k)}}{2}$，$x_2^{(k+1)}=\dfrac{3-x_1^{(k+1)}}{2}$（用刚算出的 $x_1$）。依次得到

$$\left(\tfrac32,\tfrac34\right),\quad\left(\tfrac98,\tfrac{15}{16}\right),\quad\left(\tfrac{33}{32},\tfrac{63}{64}\right),\ \dots$$

误差依次是 $\left(\dfrac12,-\dfrac14\right)$、$\left(\dfrac18,-\dfrac1{16}\right)$、$\left(\dfrac1{32},-\dfrac1{64}\right)$，每步乘以 $\dfrac14$。

**谱半径。** $D=\begin{pmatrix}2&0\\0&2\end{pmatrix}$，$L=\begin{pmatrix}0&0\\1&0\end{pmatrix}$，$U=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，于是

$$B_J=-D^{-1}(L+U)=\begin{pmatrix}0&-\frac12\\-\frac12&0\end{pmatrix},\qquad B_{GS}=-(D+L)^{-1}U=\begin{pmatrix}0&-\frac12\\0&\frac14\end{pmatrix}.$$

$B_J$ 的特征值是 $\pm\dfrac12$，$\rho(B_J)=\dfrac12$；$B_{GS}$ 是上三角矩阵，特征值是 $0$ 和 $\dfrac14$，$\rho(B_{GS})=\dfrac14$。这与上面观察到的误差衰减速度完全吻合：Gauss–Seidel 迭代一步相当于 Jacobi 迭代两步。

## 例 2：范数大于 1 但仍然收敛

设迭代 $x^{(k+1)}=Bx^{(k)}+f$ 的迭代矩阵为 $B=\begin{pmatrix}0.5&1\\0&0.6\end{pmatrix}$。判断它是否对任意初值收敛。

### 解

先试范数：$\|B\|_\infty=\max\{1.5,\ 0.6\}=1.5$，$\|B\|_1=\max\{0.5,\ 1.6\}=1.6$，都大于 $1$，充分条件“$\|B\|<1$”用不上，但这不能说明发散。

再看谱半径：$B$ 是上三角矩阵，特征值就是对角元 $0.5$ 和 $0.6$，所以 $\rho(B)=0.6<1$。由充要条件，迭代对任意初值收敛，误差最终大致按 $0.6^k$ 衰减。

这里可以看到范数判据的局限：误差在开头几步可能先增大（因为 $\|B\|>1$），但长期行为由谱半径决定。

## 例 3：手算共轭梯度法

用共轭梯度法解 $\begin{pmatrix}4&1\\1&3\end{pmatrix}x=\begin{pmatrix}1\\2\end{pmatrix}$，取 $x_0=(0,0)^{\mathsf T}$。

### 解

系数矩阵对称，顺序主子式 $4>0$、$11>0$，是正定的，可以用 CG。

**第 0 步。** $r_0=b-Ax_0=(1,2)^{\mathsf T}$，$p_0=r_0$。$Ap_0=(6,7)^{\mathsf T}$，$r_0^{\mathsf T}r_0=5$，$p_0^{\mathsf T}Ap_0=6+14=20$，所以

$$\alpha_0=\frac{5}{20}=\frac14,\qquad x_1=\left(\tfrac14,\tfrac12\right)^{\mathsf T},\qquad r_1=r_0-\tfrac14Ap_0=\left(-\tfrac12,\tfrac14\right)^{\mathsf T}.$$

检查：$r_1^{\mathsf T}r_0=-\dfrac12+\dfrac12=0$，残量正交。

**第 1 步。** $r_1^{\mathsf T}r_1=\dfrac14+\dfrac1{16}=\dfrac5{16}$，$\beta_0=\dfrac{5/16}{5}=\dfrac1{16}$，

$$p_1=r_1+\tfrac1{16}p_0=\left(-\tfrac7{16},\tfrac38\right)^{\mathsf T},\qquad Ap_1=\left(-\tfrac{11}{8},\tfrac{11}{16}\right)^{\mathsf T}.$$

检查共轭性：$p_0^{\mathsf T}Ap_1=-\dfrac{11}{8}+\dfrac{11}{8}=0$。再算

$$p_1^{\mathsf T}Ap_1=\frac{77}{128}+\frac{33}{128}=\frac{55}{64},\qquad \alpha_1=\frac{5/16}{55/64}=\frac{4}{11},$$

$$x_2=x_1+\tfrac4{11}p_1=\left(\tfrac14-\tfrac7{44},\ \tfrac12+\tfrac3{22}\right)^{\mathsf T}=\left(\tfrac1{11},\tfrac7{11}\right)^{\mathsf T}.$$

代回验证：$4\cdot\dfrac1{11}+\dfrac7{11}=1$，$\dfrac1{11}+3\cdot\dfrac7{11}=2$。两步就得到了精确解，正是“$n$ 阶方程组至多 $n$ 步”的体现。

# 易错点

- 用 $\|B\|\ge1$ 断定迭代发散。范数小于 $1$ 只是充分条件，收敛的充要条件是谱半径 $\rho(B)<1$。
- 认为 Gauss–Seidel 迭代总比 Jacobi 迭代好。存在 Jacobi 收敛而 Gauss–Seidel 发散的方程组，反之亦然；只是在常见的情形（如严格对角占优、对称正定的某些矩阵）中 Gauss–Seidel 更快。
- 把严格对角占优当成收敛的必要条件。它只是充分条件，不满足时要回到谱半径去判断；有时交换方程的次序就能变成对角占优。
- 对不对称或不正定的矩阵直接套用共轭梯度法。CG 的推导依赖于 $A$ 对称正定，否则 $\varphi$ 没有最小值点，分母 $p_k^{\mathsf T}Ap_k$ 还可能为零。
- 把 CG 的搜索方向说成“两两正交”。两两正交的是残量 $r_k$；搜索方向 $p_k$ 满足的是 $A$-共轭 $p_i^{\mathsf T}Ap_j=0$。

# 题库

## [tf] 难度1
若系数矩阵 $A$ 严格对角占优，则用 Jacobi 迭代解 $Ax=b$ 时，对任意初值都收敛。

= 对

### 解析
严格对角占优时，$B_J=-D^{-1}(L+U)$ 第 $i$ 行元素绝对值之和为 $\dfrac{\sum_{j\ne i}|a_{ij}|}{|a_{ii}|}<1$，所以 $\|B_J\|_\infty<1$，从而 $\rho(B_J)<1$，迭代对任意初值收敛。此时 Gauss–Seidel 迭代同样收敛。

## [fill] 难度2
用 Gauss–Seidel 迭代解方程组 $4x_1+x_2=6$，$x_1+2x_2=5$，取初值 $x^{(0)}=(0,0)^{\mathsf T}$。迭代一步后，第二个分量 $x_2^{(1)}=$ ____

= 7/4

### 解析
先算 $x_1^{(1)}=\dfrac{6-x_2^{(0)}}{4}=\dfrac32$，再用这个**新值**算 $x_2^{(1)}=\dfrac{5-x_1^{(1)}}{2}=\dfrac{5-\frac32}{2}=\dfrac74$。如果用旧值 $x_1^{(0)}=0$ 去算，得到 $\dfrac52$，那是 Jacobi 迭代的结果。

## [fill] 难度2
设 $A=\begin{pmatrix}4&1\\1&1\end{pmatrix}$。解 $Ax=b$ 的 Jacobi 迭代矩阵 $B_J$ 的谱半径 $\rho(B_J)=$ ____

= 1/2

### 解析
$B_J=-D^{-1}(L+U)=-\begin{pmatrix}\frac14&0\\0&1\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}0&-\frac14\\-1&0\end{pmatrix}$。特征方程是 $\lambda^2-\dfrac14=0$，$\lambda=\pm\dfrac12$，所以 $\rho(B_J)=\dfrac12$，Jacobi 迭代收敛。注意这个 $A$ 的第二行并不严格对角占优（$1\not>1$），可见严格对角占优不是必要条件。

## [choice] 难度3
迭代 $x^{(k+1)}=Bx^{(k)}+f$ 的迭代矩阵为 $B=\begin{pmatrix}0.9&2\\0&-0.5\end{pmatrix}$。下列判断正确的是

- ( ) 因为 $\|B\|_\infty=2.9>1$，所以迭代发散
- (x) 因为 $\rho(B)=0.9<1$，所以迭代对任意初值都收敛
- ( ) 因为 $\rho(B)=2.9>1$，所以迭代发散
- ( ) 迭代只对充分接近精确解的初值收敛

### 解析
$B$ 是上三角矩阵，特征值为对角元 $0.9$ 和 $-0.5$，谱半径 $\rho(B)=0.9<1$，所以对任意初值收敛。$\|B\|_\infty=2.9>1$ 只说明“范数小于 $1$”这个充分条件用不上，不能推出发散。线性迭代的收敛性与初值无关：要么对所有初值收敛，要么存在使它不收敛的初值，没有“局部收敛”一说。

## [multi] 难度3
设 $A$ 是 $n$ 阶对称正定矩阵，用共轭梯度法解 $Ax=b$。下列说法正确的有

- (x) 在精确算术下，至多迭代 $n$ 步就得到精确解
- (x) 各步的残量 $r_0,r_1,\dots$ 两两正交
- ( ) 各步的搜索方向 $p_0,p_1,\dots$ 两两正交
- (x) 每一步迭代只需要做一次矩阵与向量的乘法

### 解析
CG 的残量两两正交，$\R^n$ 中至多有 $n$ 个两两正交的非零向量，所以至多 $n$ 步残量变为零。搜索方向满足的是 $A$-共轭 $p_i^{\mathsf T}Ap_j=0$，一般并不正交（例 3 中 $p_0^{\mathsf T}p_1=-\dfrac7{16}+\dfrac34\ne0$）。每步只需计算一次 $Ap_k$，其余都是向量的内积与线性组合。

## [fill] 难度3
用共轭梯度法解 $\begin{pmatrix}3&1\\1&2\end{pmatrix}x=\begin{pmatrix}1\\0\end{pmatrix}$，取 $x_0=(0,0)^{\mathsf T}$，则第一步的步长 $\alpha_0=\dfrac{r_0^{\mathsf T}r_0}{p_0^{\mathsf T}Ap_0}=$ ____

= 1/3

### 解析
$r_0=b-Ax_0=(1,0)^{\mathsf T}$，$p_0=r_0$。$Ap_0=(3,1)^{\mathsf T}$，$p_0^{\mathsf T}Ap_0=3$，$r_0^{\mathsf T}r_0=1$，所以 $\alpha_0=\dfrac13$，$x_1=\left(\dfrac13,0\right)^{\mathsf T}$。继续算下去：$r_1=\left(0,-\dfrac13\right)^{\mathsf T}$，再走一步得到精确解 $\left(\dfrac25,-\dfrac15\right)^{\mathsf T}$。

## [tf] 难度3
对同一个方程组 $Ax=b$，如果 Jacobi 迭代收敛，那么 Gauss–Seidel 迭代也一定收敛。

= 错

### 解析
两者的收敛性没有蕴含关系。反例：$A=\begin{pmatrix}1&2&-2\\1&1&1\\2&2&1\end{pmatrix}$。此时 $B_J=\begin{pmatrix}0&-2&2\\-1&0&-1\\-2&-2&0\end{pmatrix}$ 的特征多项式是 $\lambda^3$，谱半径为 $0$，Jacobi 迭代收敛；而 $B_{GS}=\begin{pmatrix}0&-2&2\\0&2&-3\\0&0&2\end{pmatrix}$ 的特征值是 $0,2,2$，谱半径为 $2$，Gauss–Seidel 迭代发散。

## [choice] 难度4
设 $A$ 是 $1000$ 阶对称正定矩阵，它恰好有 $3$ 个互不相同的特征值。在精确算术下，用共轭梯度法从任意初值出发解 $Ax=b$，至多需要迭代多少步就能得到精确解？

- (x) $3$ 步
- ( ) $500$ 步
- ( ) $1000$ 步
- ( ) 由条件数决定，无法给出与条件数无关的界

### 解析
CG 第 $k$ 步的误差可以写成 $e_k=q_k(A)e_0$，其中 $q_k$ 是满足 $q_k(0)=1$ 的 $k$ 次多项式，并且 CG 在所有这样的多项式中使 $\|e_k\|_A$ 最小。若 $A$ 只有 $3$ 个互异特征值 $\lambda_1,\lambda_2,\lambda_3$，取 $q_3(t)=\prod_{i=1}^3\left(1-\dfrac{t}{\lambda_i}\right)$，它在每个特征值处为零，所以 $q_3(A)=0$（$A$ 可正交对角化），第 $3$ 步误差为零。$1000$ 步是只用到“阶数”的一般上界；条件数给出的是另一种（与特征值个数无关的）估计，并不是这里最好的结论。

## [open] 难度5
设 $A=(a_{ij})$ 是 $n$ 阶严格对角占优矩阵，即 $|a_{ii}|>\sum_{j\ne i}|a_{ij}|$（$i=1,\dots,n$）。

（1）证明 Jacobi 迭代矩阵 $B_J$ 满足 $\|B_J\|_\infty<1$。

（2）设矩阵 $B$ 在某个诱导范数下满足 $\|B\|<1$。证明 $I-B$ 可逆，并且迭代 $x^{(k+1)}=Bx^{(k)}+f$ 对任意初值都收敛到方程 $x=Bx+f$ 的唯一解。由此说明 Jacobi 迭代收敛。

（3）证明 Gauss–Seidel 迭代矩阵 $B_{GS}=-(D+L)^{-1}U$ 的每个特征值 $\lambda$ 都满足 $|\lambda|<1$，从而 Gauss–Seidel 迭代也收敛。

### 解析
（1）严格对角占优保证 $a_{ii}\ne0$。$B_J=-D^{-1}(L+U)$ 的 $(i,j)$ 元素在 $j\ne i$ 时为 $-\dfrac{a_{ij}}{a_{ii}}$，对角元为 $0$。所以第 $i$ 行的绝对值之和是 $\dfrac{1}{|a_{ii}|}\sum_{j\ne i}|a_{ij}|<1$，对各行取最大值得 $\|B_J\|_\infty<1$。

（2）若 $(I-B)x=0$，则 $x=Bx$，$\|x\|=\|Bx\|\le\|B\|\,\|x\|$。因为 $\|B\|<1$，只能 $\|x\|=0$，即 $x=0$。所以 $I-B$ 可逆，方程 $x=Bx+f$ 有唯一解 $x^*$。令 $e^{(k)}=x^{(k)}-x^*$，由 $x^{(k+1)}=Bx^{(k)}+f$ 与 $x^*=Bx^*+f$ 相减得 $e^{(k+1)}=Be^{(k)}$，于是

$$\|e^{(k)}\|\le\|B\|\,\|e^{(k-1)}\|\le\cdots\le\|B\|^k\|e^{(0)}\|\to0.$$

对 Jacobi 迭代，$x=B_Jx+D^{-1}b$ 等价于 $Dx=-(L+U)x+b$，即 $Ax=b$；由（1）$\|B_J\|_\infty<1$，所以 Jacobi 迭代对任意初值收敛到 $Ax=b$ 的解（同时证明了严格对角占优矩阵可逆）。

（3）设 $\lambda$ 是 $B_{GS}$ 的特征值，$x\ne0$ 是对应的特征向量，则 $-Ux=\lambda(D+L)x$。把 $x$ 规范化使 $\|x\|_\infty=1$，并取下标 $i$ 使 $|x_i|=1$。上式的第 $i$ 个分量是

$$-\sum_{j>i}a_{ij}x_j=\lambda\Big(a_{ii}x_i+\sum_{j<i}a_{ij}x_j\Big).$$

左边的绝对值不超过 $\sum_{j>i}|a_{ij}|$（因为 $|x_j|\le1$）；右边括号的绝对值不小于 $|a_{ii}|-\sum_{j<i}|a_{ij}|$，由严格对角占优它是正数。所以

$$|\lambda|\le\frac{\sum_{j>i}|a_{ij}|}{|a_{ii}|-\sum_{j<i}|a_{ij}|}<1,$$

最后的不等号正是 $|a_{ii}|>\sum_{j<i}|a_{ij}|+\sum_{j>i}|a_{ij}|$。因此 $\rho(B_{GS})<1$，由收敛的充要条件，Gauss–Seidel 迭代对任意初值收敛。
