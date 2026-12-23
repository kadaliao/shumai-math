---
id: u-ode-systems
summary: 线性方程组 $x'=Ax$ 的解由基解矩阵给出；常系数时就是矩阵指数 $e^{At}$，可用特征值与特征向量计算。
---

# 直觉

现实中的量很少单独变化。两个连通的水箱，各自的水位变化率取决于两边的水位；两个用弹簧连起来的质点，每个的加速度都与另一个的位置有关。把所有状态量排成一个向量 $x(t)$，“各分量的变化率是各分量的线性组合”就写成

$$x'=Ax.$$

只有一个未知函数时，$x'=ax$ 的解是 $x(t)=e^{at}x_0$。一个大胆的想法是：对方程组照抄这个答案，写 $x(t)=e^{At}x_0$。这需要回答“矩阵放在指数上是什么意思”。答案是用幂级数来定义：$e^{At}=I+At+\dfrac{(At)^2}{2!}+\cdots$。这个定义不只是形式上好看，它确实给出了解，而且把解方程组的问题彻底变成了线性代数问题。

计算 $e^{At}$ 的关键是找对坐标。如果 $v$ 是 $A$ 的特征向量，$Av=\lambda v$，那么从 $v$ 出发的解始终留在 $v$ 的方向上，只是长度按 $e^{\lambda t}$ 伸缩：$x(t)=e^{\lambda t}v$。$A$ 可对角化时，沿 $n$ 个特征方向分解初值，各方向互不干扰地各自演化，再合起来就是全部答案。高阶方程也在这个框架之内：令 $x_1=y,\ x_2=y'$，二阶方程 $y''+py'+qy=0$ 就变成一个二维的一阶方程组。

# 讲解

## 线性方程组与基解矩阵

一阶线性方程组的一般形式为

$$x'=A(t)x+f(t),$$

其中 $x(t)\in\R^n$，$A(t)$ 是 $n\times n$ 矩阵，$A(t)$、$f(t)$ 的各元素在区间 $I$ 上连续。与高阶线性方程一样：对任意 $t_0\in I$、$x_0\in\R^n$，满足 $x(t_0)=x_0$ 的解存在唯一，且在整个 $I$ 上有定义；齐次方程组 $x'=A(t)x$ 的解集是 $n$ 维线性空间。

**定义** 以齐次方程组的 $n$ 个线性无关的解 $\varphi_1,\dots,\varphi_n$ 为列构成的矩阵 $\Phi(t)=(\varphi_1,\dots,\varphi_n)$ 称为**基解矩阵**。

- $\Phi'(t)=A(t)\Phi(t)$，且 $\det\Phi(t)\ne0$ 对所有 $t\in I$ 成立。
- 齐次通解为 $x=\Phi(t)c$（$c$ 为任意常向量）；满足 $x(t_0)=x_0$ 的解是 $x=\Phi(t)\Phi(t_0)^{-1}x_0$。
- **Liouville 公式**：$\det\Phi(t)=\det\Phi(t_0)\exp\left(\displaystyle\int_{t_0}^t\operatorname{tr}A(s)\,\dd s\right)$。所以行列式一点非零则处处非零。

**高阶方程化为方程组**：对 $y''+p(t)y'+q(t)y=g(t)$，令 $x_1=y$，$x_2=y'$，得

$$\begin{pmatrix}x_1\\x_2\end{pmatrix}'=\begin{pmatrix}0&1\\-q&-p\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}+\begin{pmatrix}0\\g\end{pmatrix}.$$

## 矩阵指数

对常数矩阵 $A$，定义

$$e^{At}=\sum_{k=0}^{\infty}\frac{t^kA^k}{k!}=I+tA+\frac{t^2}{2!}A^2+\cdots.$$

由 $\lVert A^k\rVert\le\lVert A\rVert^k$，级数的每个元素都被 $e^{\lVert A\rVert|t|}$ 的展开式控制，所以对任意 $A$ 和 $t$ 绝对收敛，并且在 $t$ 的任何有界区间上一致收敛，可以逐项求导。

**基本性质**

1. $\dfrac{\dd}{\dd t}e^{At}=Ae^{At}=e^{At}A$，$e^{A\cdot0}=I$。所以 $e^{At}$ 是 $x'=Ax$ 的基解矩阵，且是满足 $\Phi(0)=I$ 的那一个；初值问题 $x(0)=x_0$ 的解是 $x(t)=e^{At}x_0$。
2. $e^{A(t+s)}=e^{At}e^{As}$；特别地 $e^{At}$ 可逆，$(e^{At})^{-1}=e^{-At}$。
3. 若 $AB=BA$，则 $e^{A+B}=e^Ae^B$。**不交换时一般不成立。**
4. $e^{PBP^{-1}}=Pe^{B}P^{-1}$。
5. $\det e^{At}=e^{t\operatorname{tr}A}$（Liouville 公式的特例）。
6. 若 $\Phi(t)$ 是 $x'=Ax$ 的任一基解矩阵，则 $e^{At}=\Phi(t)\Phi(0)^{-1}$。

## 计算 $e^{At}$ 的方法

**方法一：对角化。** 若 $A=PDP^{-1}$，$D=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$，则

$$e^{At}=P\,\operatorname{diag}(e^{\lambda_1t},\dots,e^{\lambda_nt})\,P^{-1}.$$

等价的说法：若 $v_1,\dots,v_n$ 是线性无关的特征向量，则 $e^{\lambda_1t}v_1,\dots,e^{\lambda_nt}v_n$ 是基本解组，通解为 $x=\sum C_ie^{\lambda_it}v_i$。

**方法二：拆出幂零部分。** 若 $A=\lambda I+N$ 且 $N^m=0$，由于 $\lambda I$ 与 $N$ 交换，

$$e^{At}=e^{\lambda t}e^{Nt}=e^{\lambda t}\left(I+tN+\cdots+\frac{t^{m-1}}{(m-1)!}N^{m-1}\right),$$

级数只有有限项。二阶矩阵有二重特征值 $\lambda$ 时，由 Cayley–Hamilton 定理 $(A-\lambda I)^2=0$，所以总有 $e^{At}=e^{\lambda t}\big(I+t(A-\lambda I)\big)$。这解释了重根时解中出现的 $te^{\lambda t}$。一般的不可对角化矩阵用 Jordan 标准形化归到这种情形。

**方法三：复特征值取实部虚部。** 实矩阵 $A$ 有特征值 $\alpha\pm\mathrm i\beta$、特征向量 $u\pm\mathrm iw$ 时，复解 $e^{(\alpha+\mathrm i\beta)t}(u+\mathrm iw)$ 的实部与虚部

$$e^{\alpha t}(u\cos\beta t-w\sin\beta t),\qquad e^{\alpha t}(u\sin\beta t+w\cos\beta t)$$

是两个线性无关的实解。

无论哪种情形，解的每个分量都是形如 $t^ke^{\alpha t}\cos\beta t$、$t^ke^{\alpha t}\sin\beta t$ 的函数的线性组合，其中 $\alpha+\mathrm i\beta$ 取遍 $A$ 的特征值。特征值的实部决定了解是增长还是衰减，这是稳定性理论的出发点。

## 非齐次方程组：常数变易公式

对 $x'=Ax+f(t)$，$x(0)=x_0$，令 $x=e^{At}c(t)$ 代入，得 $e^{At}c'=f$，即 $c'=e^{-At}f$。积分得

$$x(t)=e^{At}x_0+\int_0^te^{A(t-s)}f(s)\,\dd s.$$

第一项是初值的自由演化，第二项把每个时刻 $s$ 的外力 $f(s)$ 当作一个“小初值”，让它再演化 $t-s$ 的时间后叠加起来。

# 例题

## 例 1：可对角化的情形

设 $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$，求 $e^{At}$ 及 $x'=Ax$ 的通解。

### 解

**特征值与特征向量。** $\det(A-\lambda I)=(1-\lambda)^2-4=(\lambda-3)(\lambda+1)$。$\lambda_1=3$ 对应 $v_1=(1,1)^{\mathsf T}$；$\lambda_2=-1$ 对应 $v_2=(1,-1)^{\mathsf T}$。

**通解。** $x(t)=C_1e^{3t}\begin{pmatrix}1\\1\end{pmatrix}+C_2e^{-t}\begin{pmatrix}1\\-1\end{pmatrix}$。

**矩阵指数。** $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$，$P^{-1}=\dfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$，

$$e^{At}=P\begin{pmatrix}e^{3t}&0\\0&e^{-t}\end{pmatrix}P^{-1}=\frac12\begin{pmatrix}e^{3t}+e^{-t}&e^{3t}-e^{-t}\\e^{3t}-e^{-t}&e^{3t}+e^{-t}\end{pmatrix}.$$

**检验。** $t=0$ 时得单位矩阵；对 $t$ 求导后令 $t=0$ 得 $\dfrac12\begin{pmatrix}2&4\\4&2\end{pmatrix}=A$，与 $\dfrac{\dd}{\dd t}e^{At}\Big|_{t=0}=A$ 一致。

## 例 2：不可对角化的情形

设 $A=\begin{pmatrix}3&1\\-1&1\end{pmatrix}$，求 $e^{At}$，并解初值问题 $x'=Ax$，$x(0)=(1,0)^{\mathsf T}$。

### 解

**特征值。** $\det(A-\lambda I)=\lambda^2-4\lambda+4=(\lambda-2)^2$，二重特征值 $\lambda=2$。$A-2I=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$ 的秩为 $1$，只有一个线性无关的特征向量，$A$ 不可对角化。

**拆出幂零部分。** 记 $N=A-2I$，直接计算

$$N^2=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}\begin{pmatrix}1&1\\-1&-1\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}.$$

所以 $e^{Nt}=I+tN$，

$$e^{At}=e^{2t}(I+tN)=e^{2t}\begin{pmatrix}1+t&t\\-t&1-t\end{pmatrix}.$$

**初值问题。** $x(t)=e^{At}\begin{pmatrix}1\\0\end{pmatrix}=e^{2t}\begin{pmatrix}1+t\\-t\end{pmatrix}$。解中出现了 $te^{2t}$，正是特征向量“不够”的表现。

## 例 3：复特征值与旋转

设 $A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$，用定义计算 $e^{At}$。

### 解

$A$ 的特征值是 $\pm\mathrm i$，没有实特征向量。直接用级数更简单：$A^2=-I$，于是 $A^3=-A$，$A^4=I$，循环往复。把级数按 $I$ 和 $A$ 归并：

$$e^{At}=\left(1-\frac{t^2}{2!}+\frac{t^4}{4!}-\cdots\right)I+\left(t-\frac{t^3}{3!}+\frac{t^5}{5!}-\cdots\right)A=\cos t\,I+\sin t\,A=\begin{pmatrix}\cos t&\sin t\\-\sin t&\cos t\end{pmatrix}.$$

这是顺时针转过角 $t$ 的旋转矩阵：$x'=Ax$ 的轨线是以原点为圆心的圆。这个方程组就是 $y''+y=0$（$x_1=y$，$x_2=y'$），第一行 $x_1=x_1(0)\cos t+x_2(0)\sin t$ 正是熟悉的通解。

# 易错点

- **把 $e^{At}$ 当成“每个元素取指数”。** $e^{At}$ 是矩阵幂级数的和，不是把 $A$ 的元素 $a_{ij}$ 换成 $e^{a_{ij}t}$。例如零元素的位置按后者会变成 $1$，明显不对。只有对角矩阵才能逐个对角元取指数。
- **滥用 $e^{A+B}=e^Ae^B$。** 只在 $AB=BA$ 时成立。拆成 $\lambda I+N$ 之所以可行，是因为数量矩阵与任何矩阵交换。
- **重特征值就写 $te^{\lambda t}$。** 是否出现 $t$ 的幂取决于特征向量够不够：$A=2I$ 的特征值也是二重的，但 $e^{At}=e^{2t}I$，没有 $t$。
- **复特征值的两个实解取自同一个复解。** 一对共轭特征值只需取其中一个，把对应复解的实部和虚部分开，就得到两个实解；对另一个共轭特征值重复操作得不到新东西。
- **常数变易公式中写成 $e^{At}\int_0^te^{As}f(s)\,\dd s$。** 积分号里应是 $e^{-As}$（即整体为 $e^{A(t-s)}$）。

# 题库

## [tf] 难度1
对任意两个同阶实方阵 $A$、$B$，都有 $e^{A+B}=e^{A}e^{B}$。

= 错

### 解析
这个等式在 $AB=BA$ 时成立，一般不成立。例如 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，$B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$：$e^Ae^B=\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}1&0\\1&1\end{pmatrix}=\begin{pmatrix}2&1\\1&1\end{pmatrix}$，而 $e^{A+B}=\begin{pmatrix}\cosh1&\sinh1\\\sinh1&\cosh1\end{pmatrix}$，左上角 $\cosh1\approx1.54\ne2$。

## [fill] 难度2
设 $A=\begin{pmatrix}1&5\\7&-1\end{pmatrix}$，则 $\det\left(e^{A}\right)=$ ____

= 1

### 解析
由 $\det e^{A}=e^{\operatorname{tr}A}$，而 $\operatorname{tr}A=1+(-1)=0$，所以 $\det e^A=e^0=1$。不需要真的把 $e^A$ 算出来。这个公式来自 Liouville 公式：$\det e^{At}$ 满足 $w'=(\operatorname{tr}A)w$，$w(0)=1$。

## [choice] 难度2
设 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，则 $e^{At}$ 等于

- (x) $\begin{pmatrix}1&t\\0&1\end{pmatrix}$
- ( ) $\begin{pmatrix}1&e^{t}\\1&1\end{pmatrix}$
- ( ) $\begin{pmatrix}e^{t}&te^{t}\\0&e^{t}\end{pmatrix}$
- ( ) $\begin{pmatrix}1&t\\t&1\end{pmatrix}$

### 解析
$A^2=0$，级数只剩两项：$e^{At}=I+tA=\begin{pmatrix}1&t\\0&1\end{pmatrix}$。$\begin{pmatrix}1&e^t\\1&1\end{pmatrix}$ 是把每个元素分别取指数（$e^0=1$），这是最典型的错误；$e^t\begin{pmatrix}1&t\\0&1\end{pmatrix}$ 是特征值为 $1$ 的 Jordan 块 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 的结果，而这里特征值是 $0$；对称的那个矩阵在 $t=0$ 处的导数是 $\begin{pmatrix}0&1\\1&0\end{pmatrix}\neq A$。

## [choice] 难度3
方程组 $x'=Ax$，$A=\begin{pmatrix}1&2\\3&2\end{pmatrix}$ 的通解是

- (x) $x=C_1e^{4t}\begin{pmatrix}2\\3\end{pmatrix}+C_2e^{-t}\begin{pmatrix}1\\-1\end{pmatrix}$
- ( ) $x=C_1e^{4t}\begin{pmatrix}1\\-1\end{pmatrix}+C_2e^{-t}\begin{pmatrix}2\\3\end{pmatrix}$
- ( ) $x=C_1e^{4t}\begin{pmatrix}3\\2\end{pmatrix}+C_2e^{-t}\begin{pmatrix}1\\-1\end{pmatrix}$
- ( ) $x=C_1e^{-4t}\begin{pmatrix}2\\3\end{pmatrix}+C_2e^{t}\begin{pmatrix}1\\-1\end{pmatrix}$

### 解析
特征多项式 $\lambda^2-3\lambda-4=(\lambda-4)(\lambda+1)$。$\lambda=4$：$(A-4I)v=\begin{pmatrix}-3&2\\3&-2\end{pmatrix}v=0$，$v=(2,3)^{\mathsf T}$。$\lambda=-1$：$(A+I)v=\begin{pmatrix}2&2\\3&3\end{pmatrix}v=0$，$v=(1,-1)^{\mathsf T}$。其余选项分别是把两个特征向量配错了特征值、把 $(2,3)$ 的分量写反、把特征值的符号弄反。检验的办法：$A\begin{pmatrix}2\\3\end{pmatrix}=\begin{pmatrix}8\\12\end{pmatrix}=4\begin{pmatrix}2\\3\end{pmatrix}$。

## [multi] 难度3
对任意实方阵 $A$，下列关于 $e^{At}$ 的结论中正确的有

- (x) $e^{At}$ 对每个 $t$ 都可逆，且逆矩阵是 $e^{-At}$
- (x) $\dfrac{\dd}{\dd t}e^{At}=Ae^{At}=e^{At}A$
- ( ) $e^{At}$ 的 $(i,j)$ 元素等于 $e^{a_{ij}t}$
- (x) $\det e^{At}=e^{t\operatorname{tr}A}$

### 解析
$At$ 与 $-At$ 交换，所以 $e^{At}e^{-At}=e^{0}=I$，$e^{At}$ 总可逆（即使 $A$ 本身不可逆）。逐项求导得 $\dfrac{\dd}{\dd t}e^{At}=\sum\dfrac{t^{k-1}A^k}{(k-1)!}$，把一个 $A$ 提到左边或右边都可以。行列式公式是 Liouville 公式。“逐元素取指数”是错误的：例如 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 时 $e^{At}=\begin{pmatrix}1&t\\0&1\end{pmatrix}$，右上角是 $t$ 而不是 $e^t$。

## [fill] 难度3
设 $x(t)=(x_1(t),x_2(t))^{\mathsf T}$ 是初值问题 $x'=\begin{pmatrix}0&1\\-4&0\end{pmatrix}x$，$x(0)=(1,0)^{\mathsf T}$ 的解，则 $x_2\left(\dfrac\pi4\right)=$ ____

= -2

### 解析
方程组即 $x_1'=x_2$，$x_2'=-4x_1$，所以 $x_1''=-4x_1$，$x_1(0)=1$，$x_1'(0)=x_2(0)=0$，解得 $x_1=\cos2t$，$x_2=x_1'=-2\sin2t$。于是 $x_2\left(\dfrac\pi4\right)=-2\sin\dfrac\pi2=-2$。也可以用特征值 $\pm2\mathrm i$ 直接写出 $e^{At}=\begin{pmatrix}\cos2t&\frac12\sin2t\\-2\sin2t&\cos2t\end{pmatrix}$。

## [choice] 难度4
设 $A=\begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix}$，则 $e^{At}$ 的第 $1$ 行第 $3$ 列的元素是

- (x) $\dfrac{t^2}{2}e^{2t}$
- ( ) $t^2e^{2t}$
- ( ) $0$
- ( ) $te^{2t}$

### 解析
$A=2I+N$，$N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$，$N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$，$N^3=0$。所以 $e^{At}=e^{2t}\left(I+tN+\dfrac{t^2}{2}N^2\right)$，$(1,3)$ 元素为 $\dfrac{t^2}{2}e^{2t}$。漏掉 $\dfrac1{2!}$ 得 $t^2e^{2t}$；以为“$A$ 的这个位置是 $0$，结果也是 $0$”是逐元素思维；$te^{2t}$ 是 $(1,2)$ 和 $(2,3)$ 位置的元素。

## [open] 难度4
(1) 推导非齐次方程组 $x'=Ax+f(t)$，$x(0)=x_0$ 的常数变易公式。(2) 用它求解

$$x'=\begin{pmatrix}0&1\\-1&0\end{pmatrix}x+\begin{pmatrix}0\\1\end{pmatrix},\qquad x(0)=\begin{pmatrix}0\\0\end{pmatrix}.$$

### 解析
**(1)** 设 $x(t)=e^{At}c(t)$，其中 $c(t)$ 是待定的向量函数。求导：$x'=Ae^{At}c+e^{At}c'=Ax+e^{At}c'$。与方程比较得 $e^{At}c'=f$，即 $c'(t)=e^{-At}f(t)$。由 $x(0)=c(0)=x_0$，积分得 $c(t)=x_0+\displaystyle\int_0^te^{-As}f(s)\,\dd s$，所以

$$x(t)=e^{At}x_0+\int_0^te^{A(t-s)}f(s)\,\dd s.$$

**(2)** 这里 $e^{At}=\begin{pmatrix}\cos t&\sin t\\-\sin t&\cos t\end{pmatrix}$，$x_0=0$，$f=(0,1)^{\mathsf T}$。

$$e^{A(t-s)}f=\begin{pmatrix}\sin(t-s)\\\cos(t-s)\end{pmatrix},\qquad x(t)=\int_0^t\begin{pmatrix}\sin(t-s)\\\cos(t-s)\end{pmatrix}\dd s=\begin{pmatrix}1-\cos t\\\sin t\end{pmatrix}.$$

**检验**：$x_1'=\sin t=x_2$；$x_2'=\cos t=-x_1+1=-(1-\cos t)+1$。初值 $x(0)=(0,0)^{\mathsf T}$ 也满足。这个方程组就是 $y''+y=1$，$y(0)=y'(0)=0$，解为 $y=1-\cos t$。

## [open] 难度5
设 $A$、$B$ 是同阶方阵且 $AB=BA$。(1) 证明 $e^{At}B=Be^{At}$。(2) 利用线性方程组初值问题解的唯一性证明 $e^{(A+B)t}=e^{At}e^{Bt}$。(3) 说明条件 $AB=BA$ 在证明的哪一步被用到。

### 解析
**(1)** 由 $AB=BA$ 归纳得 $A^kB=BA^k$ 对所有 $k\ge0$ 成立。于是级数的部分和满足 $\left(\sum_{k=0}^m\dfrac{t^kA^k}{k!}\right)B=B\left(\sum_{k=0}^m\dfrac{t^kA^k}{k!}\right)$，令 $m\to\infty$ 得 $e^{At}B=Be^{At}$。

**(2)** 令 $\Phi(t)=e^{At}e^{Bt}$。由乘积求导法则和 $\dfrac{\dd}{\dd t}e^{Bt}=Be^{Bt}$，

$$\Phi'(t)=Ae^{At}e^{Bt}+e^{At}Be^{Bt}=Ae^{At}e^{Bt}+Be^{At}e^{Bt}=(A+B)\Phi(t),$$

其中第二个等号用了 (1)。又 $\Phi(0)=I$。另一方面 $\Psi(t)=e^{(A+B)t}$ 也满足 $\Psi'=(A+B)\Psi$，$\Psi(0)=I$。矩阵方程 $X'=(A+B)X$ 按列看就是 $n$ 个线性方程组 $x'=(A+B)x$，初值相同则解相同，所以 $\Phi(t)=\Psi(t)$ 对所有 $t$ 成立。取 $t=1$ 即 $e^{A+B}=e^Ae^B$。

**(3)** 条件只在把 $e^{At}B$ 换成 $Be^{At}$ 时用到。若 $A,B$ 不交换，$\Phi'=Ae^{At}e^{Bt}+e^{At}Be^{Bt}$ 无法写成 $(A+B)\Phi$，结论一般不成立。例如 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，$B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$，$AB=\begin{pmatrix}1&0\\0&0\end{pmatrix}\ne\begin{pmatrix}0&0\\0&1\end{pmatrix}=BA$，此时 $e^Ae^B=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ 而 $e^{A+B}=\begin{pmatrix}\cosh1&\sinh1\\\sinh1&\cosh1\end{pmatrix}$，两者不等。

这种“验证两边满足同一个初值问题，再用唯一性”的论证方式，是处理矩阵指数恒等式的标准手法。
